import { C as K, A as P, c as q, d as G, D as J } from "./vendor-chart-Epv1-fSD.js";
import { L as R } from "./LoadingSpinner-QBNI-TwV.js";
import { _ as U } from "./ModelDistributionChart.vue_vue_type_script_setup_true_lang-A7QzygIc.js";
import { J as W } from "./index-BTWvRt85.js";
import { h as v } from "./usageCosts-BmMZdH4W.js";
import { d as H, y as d, A as a, E as s, u as n, D as g, z as x, l as $, c as C, F as O, P as Q, B as u, G as X, r as B } from "./vendor-vue-mZacBF33.js";
import { u as Y } from "./vendor-i18n-1r-cM2kS.js";
function It(e) {
  return typeof e != "number" || !Number.isFinite(e) ? "0" : e >= 1e6 ? `${(e / 1e6).toFixed(1)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : e.toLocaleString();
}
function Kt(e) {
  return e === 0 ? "0.00" : e < 1e-4 ? e.toPrecision(2) : e.toFixed(4).replace(/(\.\d{2}\d*?)0+$/, "$1");
}
const tt = {
    class: "card min-w-0 p-4"
  },
  et = {
    class: "mb-4 flex flex-wrap items-center justify-between gap-2"
  },
  at = {
    class: "shrink-0 text-sm font-semibold text-gray-900 dark:text-white"
  },
  ot = {
    class: "flex flex-wrap items-center justify-end gap-2"
  },
  rt = {
    key: 0,
    class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
  },
  st = {
    key: 1,
    class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
  },
  nt = {
    key: 0,
    class: "flex h-48 items-center justify-center"
  },
  it = {
    key: 1,
    class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
  },
  dt = {
    class: "h-48 w-48 shrink-0"
  },
  ut = {
    class: "max-h-48 w-full min-w-0 flex-1 overflow-auto"
  },
  lt = {
    class: "w-full text-xs"
  },
  ct = {
    class: "text-gray-500 dark:text-gray-400"
  },
  gt = {
    class: "pb-2 text-left"
  },
  ht = {
    class: "pb-2 text-right"
  },
  xt = {
    class: "pb-2 text-right"
  },
  mt = {
    class: "pb-2 text-right"
  },
  pt = {
    key: 0,
    class: "pb-2 text-right"
  },
  kt = {
    class: "pb-2 text-right"
  },
  ft = ["onClick"],
  yt = ["title"],
  bt = {
    class: "inline-flex items-center gap-1"
  },
  _t = {
    key: 0,
    class: "h-3 w-3 shrink-0",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  },
  wt = {
    key: 1,
    class: "h-3 w-3 shrink-0",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  },
  vt = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  $t = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  Ct = {
    class: "py-1.5 text-right text-green-600 dark:text-green-400"
  },
  Bt = ["title"],
  Ft = {
    key: 0,
    class: "py-1.5 text-right text-orange-500 dark:text-orange-400"
  },
  Nt = {
    key: 1,
    class: "py-1.5 text-right text-orange-500 dark:text-orange-400"
  },
  Dt = {
    class: "py-1.5 text-right text-gray-400 dark:text-gray-500"
  },
  St = ["title"],
  At = {
    key: 0
  },
  Tt = ["colspan"],
  zt = {
    key: 2,
    class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  Pt = H({
    __name: "EndpointDistributionChart",
    props: {
      endpointStats: {},
      upstreamEndpointStats: {
        default: () => []
      },
      endpointPathStats: {
        default: () => []
      },
      loading: {
        type: Boolean,
        default: !1
      },
      title: {
        default: ""
      },
      metric: {
        default: "tokens"
      },
      source: {
        default: "inbound"
      },
      showMetricToggle: {
        type: Boolean,
        default: !1
      },
      showSourceToggle: {
        type: Boolean,
        default: !1
      },
      enableBreakdown: {
        type: Boolean,
        default: !0
      },
      showAccountCost: {
        type: Boolean,
        default: !0
      },
      startDate: {},
      endDate: {},
      filters: {}
    },
    emits: ["update:metric", "update:source"],
    setup(e, {
      emit: V
    }) {
      K.register(P, q, G);
      const {
          t: i
        } = Y(),
        l = e,
        m = V,
        p = B(null),
        b = B([]),
        w = B(!1),
        E = async t => {
          if (p.value === t) {
            p.value = null;
            return;
          }
          p.value = t, w.value = !0, b.value = [];
          try {
            const r = await W({
              ...l.filters,
              start_date: l.startDate,
              end_date: l.endDate,
              endpoint: t,
              endpoint_type: l.source
            });
            b.value = r.users || [];
          } catch {
            b.value = [];
          } finally {
            w.value = !1;
          }
        },
        L = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16", "#06b6d4", "#a855f7"],
        h = C(() => {
          const t = l.source === "upstream" ? l.upstreamEndpointStats : l.source === "path" ? l.endpointPathStats : l.endpointStats;
          if (!(t != null && t.length)) return [];
          const r = l.metric === "actual_cost" ? "actual_cost" : "total_tokens";
          return [...t].sort((o, k) => k[r] - o[r]);
        }),
        F = C(() => {
          var t;
          return (t = h.value) != null && t.length ? {
            labels: h.value.map(r => r.endpoint),
            datasets: [{
              data: h.value.map(r => l.metric === "actual_cost" ? r.actual_cost : r.total_tokens),
              backgroundColor: L.slice(0, h.value.length),
              borderWidth: 0
            }]
          } : null;
        }),
        M = t => {
          const r = Number(t.raw),
            o = Number.isFinite(r) ? r : 0,
            k = t.dataset.data.reduce((f, y) => f + (Number.isFinite(Number(y)) ? Number(y) : 0), 0),
            D = k > 0 ? (o / k * 100).toFixed(1) : "0.0",
            _ = h.value[t.dataIndex];
          if (l.metric !== "actual_cost" || !_ || !v(_.actual_cost, _.actual_cost_including_zero_output)) {
            const f = l.metric === "actual_cost" ? `$${c(o)}` : N(o);
            return `${t.label}: ${f} (${D}%)`;
          }
          const S = Number(_.actual_cost_including_zero_output),
            A = Number.isFinite(S) ? S : 0,
            T = h.value.reduce((f, y) => {
              const z = Number(y.actual_cost_including_zero_output);
              return f + (Number.isFinite(z) ? z : Number(y.actual_cost) || 0);
            }, 0),
            I = T > 0 ? (A / T * 100).toFixed(1) : "0.0";
          return [`${t.label} - ${i("usage.excludingZeroOutput")}: $${c(o)} (${D}%)`, `${i("usage.includingZeroOutput")}: $${c(A)} (${I}%)`];
        },
        Z = C(() => ({
          responsive: !0,
          maintainAspectRatio: !1,
          plugins: {
            legend: {
              display: !1
            },
            tooltip: {
              callbacks: {
                label: M
              }
            }
          }
        })),
        N = t => t >= 1e9 ? `${(t / 1e9).toFixed(2)}B` : t >= 1e6 ? `${(t / 1e6).toFixed(2)}M` : t >= 1e3 ? `${(t / 1e3).toFixed(2)}K` : t.toLocaleString(),
        j = t => t.toLocaleString(),
        c = t => t >= 1e3 ? (t / 1e3).toFixed(2) + "K" : t >= 1 ? t.toFixed(2) : t >= .01 ? t.toFixed(3) : t.toFixed(4);
      return (t, r) => (u(), d("div", tt, [a("div", et, [a("h3", at, s(e.title || n(i)("usage.endpointDistribution")), 1), a("div", ot, [e.showSourceToggle ? (u(), d("div", rt, [a("button", {
        type: "button",
        class: x(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", e.source === "inbound" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: r[0] || (r[0] = o => m("update:source", "inbound"))
      }, s(n(i)("usage.inbound")), 3), a("button", {
        type: "button",
        class: x(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", e.source === "upstream" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: r[1] || (r[1] = o => m("update:source", "upstream"))
      }, s(n(i)("usage.upstream")), 3), a("button", {
        type: "button",
        class: x(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", e.source === "path" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: r[2] || (r[2] = o => m("update:source", "path"))
      }, s(n(i)("usage.path")), 3)])) : g("", !0), e.showMetricToggle ? (u(), d("div", st, [a("button", {
        type: "button",
        class: x(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", e.metric === "tokens" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: r[3] || (r[3] = o => m("update:metric", "tokens"))
      }, s(n(i)("admin.dashboard.metricTokens")), 3), a("button", {
        type: "button",
        class: x(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", e.metric === "actual_cost" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: r[4] || (r[4] = o => m("update:metric", "actual_cost"))
      }, s(n(i)("admin.dashboard.metricActualCost")), 3)])) : g("", !0)])]), e.loading ? (u(), d("div", nt, [$(R)])) : h.value.length > 0 && F.value ? (u(), d("div", it, [a("div", dt, [$(n(J), {
        data: F.value,
        options: Z.value
      }, null, 8, ["data", "options"])]), a("div", ut, [a("table", lt, [a("thead", null, [a("tr", ct, [a("th", gt, s(n(i)("usage.endpoint")), 1), a("th", ht, s(n(i)("admin.dashboard.requests")), 1), a("th", xt, s(n(i)("admin.dashboard.tokens")), 1), a("th", mt, s(n(i)("admin.dashboard.actual")), 1), e.showAccountCost ? (u(), d("th", pt, s(n(i)("admin.dashboard.accountCost")), 1)) : g("", !0), a("th", kt, s(n(i)("admin.dashboard.standard")), 1)])]), a("tbody", null, [(u(!0), d(O, null, Q(h.value, o => (u(), d(O, {
        key: o.endpoint
      }, [a("tr", {
        class: x(["border-t border-gray-100 transition-colors dark:border-dark-700", e.enableBreakdown ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40" : ""]),
        onClick: k => e.enableBreakdown && E(o.endpoint)
      }, [a("td", {
        class: x(["max-w-[180px] truncate py-1.5 font-medium", e.enableBreakdown ? "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" : "text-gray-900 dark:text-white"]),
        title: o.endpoint
      }, [a("span", bt, [e.enableBreakdown && p.value === o.endpoint ? (u(), d("svg", _t, [...(r[5] || (r[5] = [a("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M19 9l-7 7-7-7"
      }, null, -1)]))])) : e.enableBreakdown ? (u(), d("svg", wt, [...(r[6] || (r[6] = [a("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M9 5l7 7-7 7"
      }, null, -1)]))])) : g("", !0), X(" " + s(o.endpoint), 1)])], 10, yt), a("td", vt, s(j(o.requests)), 1), a("td", $t, s(N(o.total_tokens)), 1), a("td", Ct, [a("div", null, "$" + s(c(o.actual_cost)), 1), n(v)(o.actual_cost, o.actual_cost_including_zero_output) ? (u(), d("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: n(i)("usage.includingZeroOutput")
      }, s(n(i)("usage.includingZeroOutput")) + " $" + s(c(o.actual_cost_including_zero_output ?? 0)), 9, Bt)) : g("", !0)]), e.showAccountCost ? (u(), d("td", Ft, " $" + s(c(o.account_cost ?? 0)), 1)) : g("", !0), e.showAccountCost ? (u(), d("td", Nt, " $" + s(c(o.account_cost ?? 0)), 1)) : g("", !0), a("td", Dt, [a("div", null, "$" + s(c(o.cost)), 1), n(v)(o.cost, o.cost_including_zero_output) ? (u(), d("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: n(i)("usage.includingZeroOutput")
      }, s(n(i)("usage.includingZeroOutput")) + " $" + s(c(o.cost_including_zero_output ?? 0)), 9, St)) : g("", !0)])], 10, ft), p.value === o.endpoint ? (u(), d("tr", At, [a("td", {
        colspan: e.showAccountCost ? 6 : 5,
        class: "p-0"
      }, [$(U, {
        items: b.value,
        loading: w.value,
        "show-account-cost": e.showAccountCost
      }, null, 8, ["items", "loading", "show-account-cost"])], 8, Tt)])) : g("", !0)], 64))), 128))])])])])) : (u(), d("div", zt, s(n(i)("admin.dashboard.noDataAvailable")), 1))]));
    }
  });
export { Pt as _, Kt as a, It as f };
