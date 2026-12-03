import { d as D, o as E, Q as I, y as d, r as u, A as s, l as w, c as g, E as c, z as b, a3 as S, K as N, D as x, F as V, P as F, u as M, B as l, C as O } from "./vendor-vue-mZacBF33.js";
import { _ as L, aj as C, ak as R, I as U } from "./index-BTWvRt85.js";
import { u as $ } from "./vendor-i18n-1r-cM2kS.js"; /* empty css                                                                       */
const j = ["disabled", "title"],
  A = {
    class: "text-base"
  },
  K = {
    class: "hidden sm:inline"
  },
  P = {
    key: 0,
    class: "absolute right-0 z-50 mt-1 w-32 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg dark:border-dark-700 dark:bg-dark-800"
  },
  Q = ["disabled", "onClick"],
  q = {
    class: "text-base"
  },
  G = D({
    __name: "LocaleSwitcher",
    setup(e) {
      const {
          locale: a
        } = $(),
        t = u(!1),
        m = u(null),
        n = u(!1),
        f = g(() => a.value),
        p = g(() => C.find(r => r.code === a.value));
      function T() {
        t.value = !t.value;
      }
      async function B(r) {
        if (n.value || r === f.value) {
          t.value = !1;
          return;
        }
        n.value = !0;
        try {
          await R(r), t.value = !1, window.location.reload();
        } finally {
          n.value = !1;
        }
      }
      function h(r) {
        m.value && !m.value.contains(r.target) && (t.value = !1);
      }
      return E(() => {
        document.addEventListener("click", h);
      }), I(() => {
        document.removeEventListener("click", h);
      }), (r, W) => {
        var k, y, _;
        return l(), d("div", {
          class: "relative",
          ref_key: "dropdownRef",
          ref: m
        }, [s("button", {
          onClick: T,
          disabled: n.value,
          class: "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700",
          title: (k = p.value) == null ? void 0 : k.name
        }, [s("span", A, c((y = p.value) == null ? void 0 : y.flag), 1), s("span", K, c((_ = p.value) == null ? void 0 : _.code.toUpperCase()), 1), w(L, {
          name: "chevronDown",
          size: "xs",
          class: b(["text-gray-400 transition-transform duration-200", {
            "rotate-180": t.value
          }])
        }, null, 8, ["class"])], 8, j), w(S, {
          name: "dropdown"
        }, {
          default: N(() => [t.value ? (l(), d("div", P, [(l(!0), d(V, null, F(M(C), o => (l(), d("button", {
            key: o.code,
            disabled: n.value,
            onClick: X => B(o.code),
            class: b(["flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-dark-700", {
              "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400": o.code === f.value
            }])
          }, [s("span", q, c(o.flag), 1), s("span", null, c(o.name), 1), o.code === f.value ? (l(), O(L, {
            key: 0,
            name: "check",
            size: "sm",
            class: "ml-auto text-primary-500"
          })) : x("", !0)], 10, Q))), 128))])) : x("", !0)]),
          _: 1
        })], 512);
      };
    }
  }),
  te = U(G, [["__scopeId", "data-v-d7d560d3"]]),
  i = u("light");
let z = !1;
function H() {
  var a;
  if (typeof window > "u" || typeof document > "u") return "light";
  const e = window.localStorage.getItem("theme");
  return e === "dark" || e === "light" ? e : (a = window.matchMedia) != null && a.call(window, "(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function v(e, a = !0) {
  i.value = e, typeof document < "u" && document.documentElement.classList.toggle("dark", e === "dark"), a && typeof window < "u" && window.localStorage.setItem("theme", e);
}
function J() {
  return z || (v(H(), !1), z = !0), i.value;
}
function re() {
  return J(), {
    theme: i,
    isDark: g(() => i.value === "dark"),
    setTheme(e) {
      v(e);
    },
    toggleTheme() {
      v(i.value === "dark" ? "light" : "dark");
    }
  };
}
export { te as L, re as u };
