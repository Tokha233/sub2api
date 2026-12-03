import { t as v } from "./index-BTWvRt85.js";
import { d as F, o as I, a as V, w as q, y as u, D as m, A as n, E as r, c as e, G as f, F as S, u as C, z as x, V as E, r as P, B as d } from "./vendor-vue-mZacBF33.js";
import { u as R } from "./vendor-i18n-1r-cM2kS.js";
import { a as L } from "./vendor-ui-lAs1tJ1P.js";
const j = {
    key: 0,
    class: "mb-0.5 flex items-center"
  },
  G = {
    class: "flex items-center gap-1.5 text-[9px] text-gray-500 dark:text-gray-400"
  },
  H = {
    class: "rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800"
  },
  O = {
    class: "rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800"
  },
  Z = ["title", "aria-label"],
  J = {
    class: "sr-only"
  },
  K = ["title"],
  Q = {
    class: "flex items-center gap-1"
  },
  X = {
    class: "h-1.5 w-8 shrink-0 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
  },
  Y = {
    key: 0,
    class: "shrink-0 text-[10px] text-gray-400"
  },
  rt = F({
    __name: "UsageProgressBar",
    props: {
      label: {},
      utilization: {},
      utilizationUnknown: {
        type: Boolean
      },
      resetsAt: {},
      color: {},
      windowStats: {},
      estimatedTotalCost: {},
      showNowWhenIdle: {
        type: Boolean
      },
      remainingCapacity: {
        type: Boolean
      },
      labelWidth: {
        default: "fixed"
      }
    },
    setup(o) {
      const t = o,
        {
          t: i
        } = R(),
        g = P(new Date()),
        {
          pause: z,
          resume: p
        } = L(() => {
          g.value = new Date();
        }, 6e4, {
          immediate: !1
        });
      t.resetsAt && p();
      const b = () => {
        !document.hidden && t.resetsAt && (g.value = new Date());
      };
      I(() => document.addEventListener("visibilitychange", b)), V(() => document.removeEventListener("visibilitychange", b)), q(() => t.resetsAt, a => {
        a ? (g.value = new Date(), p()) : z();
      });
      const $ = e(() => ({
          indigo: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
          emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
          purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
          amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
        })[t.color]),
        _ = e(() => t.labelWidth === "auto" ? "max-w-[72px] shrink-0 truncate rounded px-1 text-left text-[10px] font-medium" : "w-[32px] shrink-0 rounded px-1 text-center text-[10px] font-medium"),
        B = e(() => t.remainingCapacity ? t.utilization <= 20 ? "bg-red-500" : t.utilization <= 50 ? "bg-amber-500" : "bg-green-500" : t.utilization >= 90 ? "bg-red-500" : t.utilization >= 75 ? "bg-amber-500" : "bg-green-500"),
        T = e(() => t.remainingCapacity ? t.utilization <= 20 ? "text-red-600 dark:text-red-400" : t.utilization <= 50 ? "text-amber-600 dark:text-amber-400" : "text-gray-600 dark:text-gray-400" : t.utilization >= 90 ? "text-red-600 dark:text-red-400" : t.utilization >= 75 ? "text-amber-600 dark:text-amber-400" : "text-gray-600 dark:text-gray-400"),
        M = e(() => t.utilizationUnknown ? "0%" : `${Math.min(Math.max(t.utilization, 0), 100)}%`),
        A = e(() => {
          if (t.utilizationUnknown) return "—";
          const a = Math.round(t.remainingCapacity ? Math.min(Math.max(t.utilization, 0), 100) : t.utilization);
          return a > 999 ? ">999%" : `${a}%`;
        }),
        N = e(() => t.utilizationUnknown ? !1 : t.resetsAt ? !0 : !!(t.showNowWhenIdle && t.utilization <= 0)),
        W = e(() => {
          if (!t.resetsAt) return t.showNowWhenIdle && t.utilization <= 0 ? i("usage.resetNow") : "-";
          const l = new Date(t.resetsAt).getTime() - g.value.getTime();
          if (l <= 0) return t.utilization > 0 ? i("usage.resetPending") : i("usage.resetNow");
          const s = Math.floor(l / (1e3 * 60 * 60)),
            c = Math.floor(l % (1e3 * 60 * 60) / (1e3 * 60));
          return s >= 24 ? `${Math.floor(s / 24)}d ${s % 24}h` : s > 0 ? `${s}h ${c}m` : `${c}m`;
        }),
        U = e(() => t.windowStats ? v(t.windowStats.requests, {
          allowBillions: !1
        }) : ""),
        D = e(() => t.windowStats ? v(t.windowStats.tokens) : ""),
        w = e(() => t.windowStats ? t.windowStats.cost.toFixed(2) : "0.00"),
        h = e(() => !t.windowStats || t.windowStats.user_cost == null ? "0.00" : t.windowStats.user_cost.toFixed(2)),
        k = e(() => !t.windowStats || t.windowStats.standard_cost == null ? "0.00" : t.windowStats.standard_cost.toFixed(2)),
        y = e(() => {
          var l, s;
          const a = [`${i("usage.accountBilled")}: $${w.value}`];
          return ((l = t.windowStats) == null ? void 0 : l.standard_cost) != null && a.push(`${i("usage.standardCost")}: $${k.value}`), ((s = t.windowStats) == null ? void 0 : s.user_cost) != null && a.push(`${i("usage.userBilled")}: $${h.value}`), `${a.join(" · ")} (${i("usage.excludingZeroOutput")})`;
        });
      return (a, l) => {
        var s, c;
        return d(), u("div", null, [o.windowStats && (o.windowStats.requests > 0 || o.windowStats.tokens > 0) ? (d(), u("div", j, [n("div", G, [n("span", H, r(U.value) + " req ", 1), n("span", O, r(D.value), 1), n("span", {
          class: "rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800",
          title: y.value,
          "aria-label": y.value
        }, " $" + r(w.value), 9, Z), n("span", J, [f(" A $" + r(w.value) + " ", 1), ((s = o.windowStats) == null ? void 0 : s.user_cost) != null ? (d(), u(S, {
          key: 0
        }, [f(" U $" + r(h.value), 1)], 64)) : m("", !0), ((c = o.windowStats) == null ? void 0 : c.standard_cost) != null ? (d(), u(S, {
          key: 1
        }, [f(" S $" + r(k.value), 1)], 64)) : m("", !0)]), o.estimatedTotalCost != null ? (d(), u("span", {
          key: 0,
          "data-test": "estimated-total-cost",
          class: "rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800",
          title: C(i)("admin.accounts.usageWindow.estimatedTotalCostTooltip")
        }, r(C(i)("admin.accounts.usageWindow.estimatedTotalCost", {
          cost: o.estimatedTotalCost.toFixed(2)
        })), 9, K)) : m("", !0)])])) : m("", !0), n("div", Q, [n("span", {
          class: x([_.value, $.value])
        }, r(o.label), 3), n("div", X, [n("div", {
          class: x(["h-full transition-all duration-300", B.value]),
          style: E({
            width: M.value
          })
        }, null, 6)]), n("span", {
          class: x(["w-[32px] shrink-0 text-right text-[10px] font-medium", T.value])
        }, r(A.value), 3), N.value ? (d(), u("span", Y, r(W.value), 1)) : m("", !0)])]);
      };
    }
  });
export { rt as _ };
