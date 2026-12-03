import { d as M, y as u, D as k, A as s, E as l, u as o, l as v, c as x, G as h, L as T, M as B, r as _, Z as A, F as D, P as J, B as b, z as L } from "./vendor-vue-mZacBF33.js";
import { _ as P, I as U } from "./index-BTWvRt85.js";
import { S as C } from "./Select-Cc9QzODT.js";
import { a as E, n as $, s as F } from "./usePersistedPageSize-x0WpaIWh.js";
import { u as K } from "./vendor-i18n-1r-cM2kS.js";
const N = {
    key: 0,
    class: "flex min-w-0 shrink-0 flex-wrap items-center justify-end gap-x-2 gap-y-1 overflow-visible",
    "data-pagination-compact": ""
  },
  q = {
    key: 0,
    class: "flex shrink-0 items-center gap-1.5 whitespace-nowrap",
    "data-pagination-page-size": ""
  },
  G = {
    class: "text-[10px] font-mono text-[var(--ink-3)]"
  },
  R = {
    class: "page-size-select w-16 shrink-0"
  },
  Z = ["disabled", "aria-label"],
  H = ["aria-label"],
  Q = ["disabled", "aria-label"],
  W = {
    key: 1,
    class: "console-pagination flex items-center justify-between border-t border-gray-200 bg-white px-3 py-2 dark:border-dark-700 dark:bg-dark-800"
  },
  X = {
    class: "flex flex-1 items-center justify-between sm:hidden"
  },
  Y = ["disabled"],
  ee = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  ae = ["disabled"],
  te = {
    class: "hidden min-w-0 flex-wrap gap-x-3 gap-y-2 sm:flex sm:flex-1 sm:items-center sm:justify-between"
  },
  ne = {
    class: "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2"
  },
  ie = {
    class: "whitespace-nowrap text-xs tabular-nums text-gray-700 dark:text-gray-300"
  },
  oe = {
    class: "font-medium"
  },
  se = {
    class: "font-medium"
  },
  le = {
    class: "font-medium"
  },
  re = {
    key: 0,
    class: "flex items-center space-x-2"
  },
  de = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  pe = {
    class: "page-size-select w-20"
  },
  ge = {
    key: 1,
    class: "flex items-center space-x-2"
  },
  ce = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  ue = ["max", "placeholder", "aria-label"],
  be = ["aria-label"],
  me = ["disabled", "aria-label"],
  xe = ["onClick", "disabled", "aria-label", "aria-current"],
  fe = ["disabled", "aria-label"],
  ve = M({
    __name: "Pagination",
    props: {
      total: {},
      page: {},
      pageSize: {},
      pageSizeOptions: {
        default: () => E()
      },
      showPageSizeSelector: {
        type: Boolean,
        default: !0
      },
      showJump: {
        type: Boolean,
        default: !1
      },
      compact: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:page", "update:pageSize"],
    setup(a, {
      emit: j
    }) {
      const {
          t: i
        } = K(),
        r = a,
        S = j,
        d = x(() => Math.max(1, Math.ceil(r.total / r.pageSize))),
        O = x(() => r.total === 0 ? 0 : (r.page - 1) * r.pageSize + 1),
        V = x(() => {
          const t = r.page * r.pageSize;
          return t > r.total ? r.total : t;
        }),
        y = x(() => Array.from(new Set([...r.pageSizeOptions, $(r.pageSize)])).sort((n, e) => n - e).map(n => ({
          value: n,
          label: String(n)
        }))),
        f = _(""),
        I = x(() => {
          const t = [],
            e = d.value;
          if (e <= 7) for (let g = 1; g <= e; g++) t.push(g);else {
            t.push(1);
            const g = Math.max(2, r.page - 2),
              m = Math.min(e - 1, r.page + 2);
            g > 2 && t.push("...");
            for (let p = g; p <= m; p++) t.push(p);
            m < e - 1 && t.push("..."), t.push(e);
          }
          return t;
        }),
        c = t => {
          t >= 1 && t <= d.value && t !== r.page && S("update:page", t);
        },
        w = t => {
          if (t === null || typeof t == "boolean") return;
          const n = typeof t == "string" ? parseInt(t, 10) : t,
            m = y.value.map(p => Number(p.value)).filter(p => Number.isInteger(p) && p > 0).find(p => p === n) ?? $(n);
          F(m), S("update:pageSize", m);
        },
        z = () => {
          const t = String(f.value).trim();
          if (!t) return;
          const n = Number.parseInt(t, 10);
          if (Number.isNaN(n)) return;
          const e = Math.min(Math.max(n, 1), d.value);
          f.value = "", c(e);
        };
      return (t, n) => a.compact ? (b(), u("div", N, [a.showPageSizeSelector ? (b(), u("div", q, [s("span", G, l(o(i)("pagination.perPage")), 1), s("div", R, [v(C, {
        "model-value": a.pageSize,
        options: y.value,
        "aria-label": o(i)("pagination.perPage"),
        "onUpdate:modelValue": w
      }, null, 8, ["model-value", "options", "aria-label"])])])) : k("", !0), s("button", {
        type: "button",
        class: "btn btn-ghost btn-sm inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--ink-2)] transition-colors hover:bg-[var(--rule-2)] disabled:cursor-not-allowed disabled:opacity-50",
        disabled: a.page <= 1,
        "aria-label": o(i)("pagination.previous"),
        onClick: n[0] || (n[0] = e => c(a.page - 1))
      }, l(o(i)("pagination.previous")), 9, Z), s("span", {
        class: "text-xs tabular-nums text-[var(--ink-2)]",
        "aria-label": o(i)("pagination.pageOf", {
          page: a.page,
          total: d.value
        }),
        "data-pagination-position": ""
      }, l(a.page) + " / " + l(d.value), 9, H), s("button", {
        type: "button",
        class: "btn btn-ghost btn-sm inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--ink-2)] transition-colors hover:bg-[var(--rule-2)] disabled:cursor-not-allowed disabled:opacity-50",
        disabled: a.page >= d.value,
        "aria-label": o(i)("pagination.next"),
        onClick: n[1] || (n[1] = e => c(a.page + 1))
      }, l(o(i)("pagination.next")), 9, Q)])) : (b(), u("div", W, [s("div", X, [s("button", {
        onClick: n[2] || (n[2] = e => c(a.page - 1)),
        disabled: a.page === 1,
        class: "btn btn-secondary btn-sm pagination-mobile-button"
      }, l(o(i)("pagination.previous")), 9, Y), s("span", ee, l(o(i)("pagination.pageOf", {
        page: a.page,
        total: d.value
      })), 1), s("button", {
        onClick: n[3] || (n[3] = e => c(a.page + 1)),
        disabled: a.page === d.value,
        class: "btn btn-secondary btn-sm pagination-mobile-button ml-3"
      }, l(o(i)("pagination.next")), 9, ae)]), s("div", te, [s("div", ne, [s("p", ie, [h(l(o(i)("pagination.showing")) + " ", 1), s("span", oe, l(O.value), 1), h(" " + l(o(i)("pagination.to")) + " ", 1), s("span", se, l(V.value), 1), h(" " + l(o(i)("pagination.of")) + " ", 1), s("span", le, l(a.total), 1), h(" " + l(o(i)("pagination.results")), 1)]), a.showPageSizeSelector ? (b(), u("div", re, [s("span", de, l(o(i)("pagination.perPage")) + ":", 1), s("div", pe, [v(C, {
        "model-value": a.pageSize,
        options: y.value,
        "aria-label": o(i)("pagination.perPage"),
        "onUpdate:modelValue": w
      }, null, 8, ["model-value", "options", "aria-label"])])])) : k("", !0), a.showJump ? (b(), u("div", ge, [s("span", ce, l(o(i)("pagination.jumpTo")), 1), T(s("input", {
        "onUpdate:modelValue": n[4] || (n[4] = e => f.value = e),
        type: "number",
        min: "1",
        max: d.value,
        class: "input w-20 text-sm",
        placeholder: o(i)("pagination.jumpPlaceholder"),
        "aria-label": o(i)("pagination.jumpTo"),
        onKeyup: A(z, ["enter"])
      }, null, 40, ue), [[B, f.value]]), s("button", {
        type: "button",
        class: "btn btn-ghost btn-sm",
        onClick: z
      }, l(o(i)("pagination.jumpAction")), 1)])) : k("", !0)]), s("nav", {
        class: "relative z-0 inline-flex shrink-0 -space-x-px rounded-md",
        "aria-label": o(i)("pagination.pageOf", {
          page: a.page,
          total: d.value
        })
      }, [s("button", {
        onClick: n[5] || (n[5] = e => c(a.page - 1)),
        disabled: a.page === 1,
        class: "btn btn-secondary btn-sm pagination-nav-button pagination-nav-button-prev",
        "aria-label": o(i)("pagination.previous")
      }, [v(P, {
        name: "chevronLeft",
        size: "md"
      })], 8, me), (b(!0), u(D, null, J(I.value, (e, g) => (b(), u("button", {
        key: `${e}-${g}`,
        onClick: m => typeof e == "number" && c(e),
        disabled: typeof e != "number",
        class: L(["btn btn-secondary btn-sm pagination-page-button", ["relative inline-flex items-center", e === a.page ? "z-10 border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600", typeof e != "number" && "cursor-default"]]),
        "aria-label": typeof e == "number" ? o(i)("pagination.goToPage", {
          page: e
        }) : void 0,
        "aria-current": e === a.page ? "page" : void 0
      }, l(e), 11, xe))), 128)), s("button", {
        onClick: n[6] || (n[6] = e => c(a.page + 1)),
        disabled: a.page === d.value,
        class: "btn btn-secondary btn-sm pagination-nav-button pagination-nav-button-next",
        "aria-label": o(i)("pagination.next")
      }, [v(P, {
        name: "chevronRight",
        size: "md"
      })], 8, fe)], 8, be)])]));
    }
  }),
  ze = U(ve, [["__scopeId", "data-v-a1718a21"]]);
export { ze as P };
