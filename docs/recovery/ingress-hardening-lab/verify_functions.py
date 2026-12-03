"""Compare two named Linux/amd64 Go 1.27 functions, including their referenced values."""

import argparse
import hashlib
import json
import struct
from pathlib import Path

from capstone import Cs, CS_ARCH_X86, CS_MODE_64
from capstone.x86 import X86_OP_IMM, X86_OP_MEM, X86_REG_RIP, X86_REG_R8D, X86_REG_EDI
from elftools.elf.elffile import ELFFile

PACKAGE = "github.com/Wei-Shaw/sub2api/internal/server/middleware."
FUNCTIONS = ("IngressHardening.func1", "IsSensitiveProbePath")


def inspect(path):
    with path.open("rb") as stream:
        elf = ELFFile(stream)
        assert elf.get_machine_arch() == "x64" and elf.little_endian
        text = elf.get_section_by_name(".text")
        text_addr, text_file = text["sh_addr"], text["sh_offset"]
        rodata = elf.get_section_by_name(".rodata")
        table = elf.get_section_by_name(".gopclntab").data()
        assert table[7] == 8
        count, _, _, names_offset, _, _, _, funcs_offset = struct.unpack_from(
            "<8Q", table, 8
        )
        names = {}
        bounds = {}
        targets = {PACKAGE + name for name in FUNCTIONS}
        for i in range(count):
            offset, meta = struct.unpack_from("<II", table, funcs_offset + i * 8)
            (name_offset,) = struct.unpack_from("<I", table, funcs_offset + meta + 4)
            pos = names_offset + name_offset
            name = table[pos : table.index(0, pos)].decode()
            names[text_addr + offset] = name
            if name in targets:
                (end,) = struct.unpack_from("<I", table, funcs_offset + (i + 1) * 8)
                bounds[name] = offset, end
        decoder = Cs(CS_ARCH_X86, CS_MODE_64)
        decoder.detail = True
        result = {}
        for fn in FUNCTIONS:
            offset, end = bounds[PACKAGE + fn]
            stream.seek(text_file + offset)
            raw = stream.read(end - offset)
            instructions = list(decoder.disasm(raw, text_addr + offset))
            assert sum(i.size for i in instructions) == len(raw)
            normalized = []
            relocations = 0
            for j, ins in enumerate(instructions):
                encoded = bytearray(ins.bytes)
                reference = None
                if ins.mnemonic == "call" and ins.operands[0].type == X86_OP_IMM:
                    reference = ["callee", names[ins.operands[0].imm]]
                    off, length = ins.imm_offset, ins.imm_size
                else:
                    for operand in ins.operands:
                        if (
                            operand.type != X86_OP_MEM
                            or operand.mem.base != X86_REG_RIP
                        ):
                            continue
                        # These handlers reference only Go string constants this way.
                        # The adjacent MOV supplies length in the Go register ABI.
                        assert ins.mnemonic == "lea" and reference is None
                        following = instructions[j + 1]
                        assert following.mnemonic == "mov"
                        if following.operands[1].type == X86_OP_IMM:
                            size = following.operands[1].imm
                        else:
                            assert (
                                following.operands[0].reg == X86_REG_R8D
                                and following.operands[1].reg == X86_REG_EDI
                            )
                            prev = instructions[j - 1]
                            assert (
                                prev.mnemonic == "mov"
                                and prev.operands[0].reg == X86_REG_EDI
                                and prev.operands[1].type == X86_OP_IMM
                            )
                            size = prev.operands[1].imm
                        address = ins.address + ins.size + operand.mem.disp
                        rel = address - rodata["sh_addr"]
                        assert 0 < size <= 128 and 0 <= rel <= rodata["sh_size"] - size
                        stream.seek(rodata["sh_offset"] + rel)
                        reference = ["literal", stream.read(size).hex()]
                        off, length = ins.disp_offset, ins.disp_size
                if reference is not None:
                    assert length == 4
                    encoded[off : off + length] = bytes(length)
                    relocations += 1
                normalized.append([encoded.hex(), reference])
            digest = hashlib.sha256(
                json.dumps(normalized, separators=(",", ":")).encode()
            ).hexdigest()
            result[fn] = dict(
                code_bytes=len(raw),
                instructions=len(instructions),
                relocations=relocations,
                normalized_sha256=digest,
                raw_sha256=hashlib.sha256(raw).hexdigest(),
            )
    return result


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    for arg in ("deployed", "restored", "report"):
        p.add_argument(arg, type=Path)
    args = p.parse_args()
    baseline, restored = inspect(args.deployed), inspect(args.restored)
    for fn in FUNCTIONS:
        assert baseline[fn]["normalized_sha256"] == restored[fn]["normalized_sha256"], (
            fn
        )
    args.report.write_text(
        json.dumps(dict(deployed=baseline, restored=restored), indent=2) + "\n"
    )
