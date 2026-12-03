"""Compare the linked login limiter bodies and decode the subject policy captured by the login route."""

import argparse
import collections
import hashlib
import json
import struct
from pathlib import Path

from capstone import Cs, CS_ARCH_X86, CS_MODE_64
from capstone.x86 import X86_OP_IMM, X86_OP_MEM, X86_REG_RAX, X86_REG_RIP
from elftools.elf.elffile import ELFFile

PREFIX = "github.com/Wei-Shaw/sub2api/internal/"
MIDDLEWARE = PREFIX + "middleware."
CONSTRUCTOR = "(*RateLimiter).LimitJSONFieldWithOptions"
TARGETS = (
    CONSTRUCTOR,
    CONSTRUCTOR + ".func1",
    "readRateLimitJSONField",
    "(*rateLimitRestoredBody).Close",
    "rateLimitRestoredBody.Read",
    "(*rateLimitRestoredBody).Read",
)


def inspect(path):
    with path.open("rb") as f:
        elf = ELFFile(f)
        assert elf.get_machine_arch() == "x64" and elf.little_endian
        sections = [
            (s.name, s["sh_addr"], s["sh_size"], s["sh_offset"])
            for s in elf.iter_sections()
            if s["sh_addr"]
        ]
        text = elf.get_section_by_name(".text")["sh_addr"]
        table = elf.get_section_by_name(".gopclntab").data()
        count, _, _, ns, _, _, _, tab = struct.unpack_from("<8Q", table, 8)
        assert table[7] == 8

        def location(addr):
            return next(
                (n, addr - base, off)
                for n, base, size, off in sections
                if base <= addr < base + size
            )

        def read(addr, size):
            _, rel, off = location(addr)
            f.seek(off + rel)
            result = f.read(size)
            assert len(result) == size
            return result

        names, spans = {}, collections.defaultdict(list)
        for i in range(count):
            start, meta, end = struct.unpack_from("<III", table, tab + i * 8)
            field = ns + struct.unpack_from("<I", table, tab + meta + 4)[0]
            name = table[field : table.index(0, field)].decode()
            names[text + start] = name
            spans[name].append((text + start, end - start))
        cs = Cs(CS_ARCH_X86, CS_MODE_64)
        cs.detail = True
        aliases = {}
        results = []

        def rip(ins):
            return [
                ins.address + ins.size + p.mem.disp
                for p in ins.operands
                if p.type == X86_OP_MEM and p.mem.base == X86_REG_RIP
            ]

        for name in TARGETS:
            # Go emits both a generic closure and one specialized for this route.
            for start, size in sorted(
                spans[MIDDLEWARE + name], key=lambda entry: entry[1]
            ):
                code = read(start, size)
                instructions = list(cs.disasm(code, start))
                assert sum(i.size for i in instructions) == size
                normalized = []
                calls, data_refs = [], 0
                for ins in instructions:
                    encoded = bytearray(ins.bytes)
                    ref = None
                    if (
                        ins.mnemonic in ("call", "jmp")
                        and ins.operands[0].type == X86_OP_IMM
                    ):
                        dest = ins.operands[0].imm
                        if not start <= dest < start + size:
                            ref = ["function", names[dest]]
                            calls.append(names[dest])
                            offset, width = ins.imm_offset, ins.imm_size
                    for addr in rip(ins):
                        assert ref is None
                        if addr in names:
                            ref = ["function-address", names[addr]]
                        else:
                            # Preserve section and alias relationships. This does not compare the data stored there.
                            section, _, _ = location(addr)
                            ref = [
                                "static",
                                section,
                                aliases.setdefault(addr, len(aliases)),
                            ]
                        data_refs += 1
                        offset, width = ins.disp_offset, ins.disp_size
                    if ref is not None:
                        assert width == 4
                        encoded[offset : offset + width] = bytes(width)
                    normalized.append([encoded.hex(), ref])
                results.append(
                    dict(
                        function=name,
                        bytes=size,
                        instructions=len(instructions),
                        padding=sum(i.mnemonic == "int3" for i in instructions),
                        calls=calls,
                        static_refs=data_refs,
                        fingerprint=hashlib.sha256(
                            json.dumps(normalized, separators=(",", ":")).encode()
                        ).hexdigest(),
                    )
                )
        assert len(results) == 7
        start, size = spans[PREFIX + "server/routes.RegisterAuthRoutes"][0]
        instructions = list(cs.disasm(read(start, size), start))
        matches = [
            j
            for j, ins in enumerate(instructions)
            if any(
                names.get(a) == MIDDLEWARE + CONSTRUCTOR + ".func1" for a in rip(ins)
            )
        ]
        assert len(matches) == 1
        writes, values = {}, {}
        for ins in instructions[matches[0] + 1 :]:
            ops = ins.operands
            if ins.mnemonic == "lea" and rip(ins):
                values[ops[0].reg] = rip(ins)[0]
            if ins.mnemonic not in ("mov", "movabs") or len(ops) != 2:
                continue
            left, right = ops
            if left.type != X86_OP_MEM:
                if right.type == X86_OP_IMM:
                    values[left.reg] = right.imm
                else:
                    values.pop(left.reg, None)
            elif left.mem.base == X86_REG_RAX:
                writes[left.mem.disp] = (
                    right.imm if right.type == X86_OP_IMM else values.get(right.reg)
                )
                if left.mem.disp == 64:
                    break
        policy = {
            "field": read(writes[8], writes[16]).decode(),
            "key": read(writes[32], writes[40]).decode(),
            "limit": writes[48],
            "window_ns": writes[56],
            "failure_mode": writes[64],
        }
        assert policy == dict(
            field="email",
            key="auth-login-subject",
            limit=10,
            window_ns=900_000_000_000,
            failure_mode=1,
        )
        return dict(functions=results, login_policy=policy)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    for name in ("deployed", "restored", "output"):
        p.add_argument(name, type=Path)
    args = p.parse_args()
    a, b = inspect(args.deployed), inspect(args.restored)
    args.output.write_text(json.dumps({"deployed": a, "restored": b}, indent=2) + "\n")
    assert a == b, [
        x["function"] for x, y in zip(a["functions"], b["functions"]) if x != y
    ]
