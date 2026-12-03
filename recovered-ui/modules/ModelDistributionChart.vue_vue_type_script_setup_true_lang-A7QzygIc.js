import { C as ot, A as nt, c as rt, d as it, D as Q } from "./vendor-chart-Epv1-fSD.js";
import { L as K } from "./LoadingSpinner-QBNI-TwV.js";
import { h as w } from "./usageCosts-BmMZdH4W.js";
import { d as X, y as i, B as l, l as M, E as s, u as n, A as e, F as j, P as E, D as x, c as y, r as V, z as v, G as lt } from "./vendor-vue-mZacBF33.js";
import { u as Y } from "./vendor-i18n-1r-cM2kS.js";
import { J as dt } from "./index-BTWvRt85.js";
const ut = {
    class: "bg-gray-50/50 dark:bg-dark-700/30"
  },
  ct = {
    key: 0,
    class: "flex items-center justify-center py-3"
  },
  gt = {
    key: 1,
    class: "py-2 text-center text-xs text-gray-400"
  },
  ht = {
    key: 2,
    class: "w-full text-xs"
  },
  kt = ["title"],
  xt = {
    class: "py-1 text-right text-gray-500 dark:text-gray-400"
  },
  _t = {
    class: "py-1 text-right text-gray-500 dark:text-gray-400"
  },
  pt = {
    key: 0,
    class: "py-1 text-right text-green-600 dark:text-green-400"
  },
  yt = ["title"],
  mt = {
    key: 1,
    class: "py-1 text-right text-orange-500 dark:text-orange-400"
  },
  bt = ["title"],
  ft = {
    class: "py-1 pr-1 text-right text-gray-400 dark:text-gray-500"
  },
  vt = ["title"],
  wt = X({
    __name: "UserBreakdownSubTable",
    props: {
      items: {},
      loading: {
        type: Boolean,
        default: !1
      },
      showActualCost: {
        type: Boolean,
        default: !0
      },
      showAccountCost: {
        type: Boolean,
        default: !0
      }
    },
    setup(u) {
      const {
          t: $
        } = Y(),
        r = u,
        d = y(() => r.showActualCost),
        z = y(() => r.showAccountCost),
        R = g => g >= 1e9 ? `${(g / 1e9).toFixed(2)}B` : g >= 1e6 ? `${(g / 1e6).toFixed(2)}M` : g >= 1e3 ? `${(g / 1e3).toFixed(2)}K` : g.toLocaleString(),
        f = g => g == null ? "0.0000" : g >= 1e3 ? (g / 1e3).toFixed(2) + "K" : g >= 1 ? g.toFixed(2) : g >= .01 ? g.toFixed(3) : g.toFixed(4);
      return (g, F) => (l(), i("div", ut, [u.loading ? (l(), i("div", ct, [M(K)])) : u.items.length === 0 ? (l(), i("div", gt, s(n($)("admin.dashboard.noDataAvailable")), 1)) : (l(), i("table", ht, [e("tbody", null, [(l(!0), i(j, null, E(u.items, c => (l(), i("tr", {
        key: c.user_id,
        class: "border-t border-gray-100/50 dark:border-dark-700/50"
      }, [e("td", {
        class: "max-w-[120px] truncate py-1 pl-6 text-gray-600 dark:text-gray-300",
        title: c.email
      }, s(c.email || `User #${c.user_id}`), 9, kt), e("td", xt, s(c.requests.toLocaleString()), 1), e("td", _t, s(R(c.total_tokens)), 1), d.value ? (l(), i("td", pt, [e("div", null, "$" + s(f(c.actual_cost)), 1), n(w)(c.actual_cost, c.actual_cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] text-gray-400 dark:text-gray-500",
        title: n($)("usage.includingZeroOutput")
      }, s(n($)("usage.includingZeroOutput")) + " $" + s(f(c.actual_cost_including_zero_output)), 9, yt)) : x("", !0)])) : x("", !0), z.value ? (l(), i("td", mt, [e("div", null, "$" + s(f(c.account_cost)), 1), n(w)(c.account_cost, c.account_cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] text-gray-400 dark:text-gray-500",
        title: n($)("usage.includingZeroOutput")
      }, s(n($)("usage.includingZeroOutput")) + " $" + s(f(c.account_cost_including_zero_output)), 9, bt)) : x("", !0)])) : x("", !0), e("td", ft, [e("div", null, "$" + s(f(c.cost)), 1), n(w)(c.cost, c.cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] text-gray-400 dark:text-gray-500",
        title: n($)("usage.includingZeroOutput")
      }, s(n($)("usage.includingZeroOutput")) + " $" + s(f(c.cost_including_zero_output)), 9, vt)) : x("", !0)])]))), 128))])]))]));
    }
  }),
  $t = {
    class: "card min-w-0 p-4"
  },
  Ct = {
    class: "mb-4 flex flex-wrap items-center justify-between gap-2"
  },
  Ot = {
    class: "shrink-0 text-sm font-semibold text-gray-900 dark:text-white"
  },
  Tt = {
    class: "flex flex-wrap items-center justify-end gap-2"
  },
  At = {
    key: 0,
    class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
  },
  Bt = {
    key: 1,
    class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
  },
  zt = {
    key: 2,
    class: "inline-flex rounded-lg bg-gray-100 p-1 dark:bg-dark-800"
  },
  Ft = {
    key: 0,
    class: "flex h-48 items-center justify-center"
  },
  It = {
    key: 1,
    class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
  },
  Rt = {
    class: "h-48 w-48 shrink-0"
  },
  Zt = {
    class: "max-h-48 w-full min-w-0 flex-1 overflow-auto"
  },
  Mt = {
    class: "w-full text-xs"
  },
  Dt = {
    class: "text-gray-500 dark:text-gray-400"
  },
  St = {
    class: "pb-2 text-left"
  },
  qt = {
    class: "pb-2 text-right"
  },
  Lt = {
    class: "pb-2 text-right"
  },
  Vt = {
    key: 0,
    class: "pb-2 text-right"
  },
  jt = {
    key: 1,
    class: "pb-2 text-right"
  },
  Nt = {
    class: "pb-2 text-right"
  },
  Kt = ["onClick"],
  Et = ["title"],
  Ut = {
    class: "inline-flex items-center gap-1"
  },
  Pt = {
    key: 0,
    class: "h-3 w-3 shrink-0",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  },
  Wt = {
    key: 1,
    class: "h-3 w-3 shrink-0",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  },
  Gt = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  Jt = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  Ht = {
    key: 0,
    class: "py-1.5 text-right text-green-600 dark:text-green-400"
  },
  Qt = ["title"],
  Xt = {
    key: 1,
    class: "py-1.5 text-right text-orange-500 dark:text-orange-400"
  },
  Yt = ["title"],
  te = {
    class: "py-1.5 text-right text-gray-400 dark:text-gray-500"
  },
  ee = ["title"],
  ae = {
    key: 0
  },
  se = ["colspan"],
  oe = {
    key: 2,
    class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  ne = {
    key: 3,
    class: "flex h-48 items-center justify-center"
  },
  re = {
    key: 4,
    class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  ie = {
    key: 5,
    class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
  },
  le = {
    class: "h-48 w-48 shrink-0"
  },
  de = {
    class: "max-h-48 w-full min-w-0 flex-1 overflow-auto"
  },
  ue = {
    class: "w-full text-xs"
  },
  ce = {
    class: "text-gray-500 dark:text-gray-400"
  },
  ge = {
    class: "pb-2 text-left"
  },
  he = {
    class: "pb-2 text-right"
  },
  ke = {
    class: "pb-2 text-right"
  },
  xe = {
    class: "pb-2 text-right"
  },
  _e = ["onClick"],
  pe = {
    class: "py-1.5"
  },
  ye = {
    class: "flex min-w-0 items-center gap-2"
  },
  me = {
    class: "shrink-0 text-[11px] font-semibold text-gray-500 dark:text-gray-400"
  },
  be = ["title"],
  fe = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  ve = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  we = {
    class: "py-1.5 text-right text-green-600 dark:text-green-400"
  },
  $e = ["title"],
  Ce = {
    key: 6,
    class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  Ie = X({
    __name: "ModelDistributionChart",
    props: {
      modelStats: {},
      upstreamModelStats: {
        default: () => []
      },
      mappingModelStats: {
        default: () => []
      },
      source: {
        default: "requested"
      },
      enableRankingView: {
        type: Boolean,
        default: !1
      },
      rankingItems: {
        default: () => []
      },
      rankingTotalActualCost: {
        default: 0
      },
      rankingTotalActualCostIncludingZeroOutput: {},
      rankingTotalRequests: {
        default: 0
      },
      rankingTotalTokens: {
        default: 0
      },
      loading: {
        type: Boolean,
        default: !1
      },
      metric: {
        default: "tokens"
      },
      showSourceToggle: {
        type: Boolean,
        default: !1
      },
      showMetricToggle: {
        type: Boolean,
        default: !1
      },
      enableBreakdown: {
        type: Boolean,
        default: !0
      },
      showActualCost: {
        type: Boolean,
        default: !0
      },
      showAccountCost: {
        type: Boolean,
        default: !0
      },
      rankingLoading: {
        type: Boolean,
        default: !1
      },
      rankingError: {
        type: Boolean,
        default: !1
      },
      startDate: {},
      endDate: {},
      filters: {}
    },
    emits: ["update:metric", "update:source", "ranking-click"],
    setup(u, {
      emit: $
    }) {
      ot.register(nt, rt, it);
      const {
          t: r
        } = Y(),
        d = u,
        z = V(null),
        R = V([]),
        f = V(!1),
        g = async (a, o) => {
          const t = `${a}-${o}`;
          if (z.value === t) {
            z.value = null;
            return;
          }
          z.value = t, f.value = !0, R.value = [];
          try {
            const h = await dt({
              ...d.filters,
              start_date: d.startDate,
              end_date: d.endDate,
              model: o,
              model_source: d.source
            });
            R.value = h.users || [];
          } catch {
            R.value = [];
          } finally {
            f.value = !1;
          }
        },
        F = $,
        c = y(() => d.enableRankingView),
        D = y(() => d.showActualCost),
        S = y(() => d.showAccountCost),
        tt = y(() => 4 + Number(D.value) + Number(S.value)),
        O = V("model_distribution"),
        U = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16", "#06b6d4", "#a855f7"],
        T = y(() => {
          const a = d.source === "upstream" ? d.upstreamModelStats : d.source === "mapping" ? d.mappingModelStats : d.modelStats;
          if (!(a != null && a.length)) return [];
          const o = d.metric === "actual_cost" ? "actual_cost" : "total_tokens";
          return [...a].sort((t, h) => k(h[o]) - k(t[o]));
        }),
        P = y(() => T.value.length ? {
          labels: T.value.map(a => a.model),
          datasets: [{
            data: T.value.map(a => k(d.metric === "actual_cost" ? a.actual_cost : a.total_tokens)),
            backgroundColor: U.slice(0, T.value.length),
            borderWidth: 0
          }]
        } : null),
        et = a => {
          const o = k(a.raw),
            t = a.dataset.data.reduce((m, b) => m + k(b), 0),
            h = t > 0 ? (o / t * 100).toFixed(1) : "0.0",
            _ = T.value[a.dataIndex];
          if (d.metric !== "actual_cost" || !_ || !w(_.actual_cost, _.actual_cost_including_zero_output)) {
            const m = d.metric === "actual_cost" ? `$${p(o)}` : N(o);
            return `${a.label}: ${m} (${h}%)`;
          }
          const A = k(_.actual_cost_including_zero_output),
            C = T.value.reduce((m, b) => m + k(b.actual_cost_including_zero_output ?? b.actual_cost), 0),
            Z = C > 0 ? (A / C * 100).toFixed(1) : "0.0";
          return [`${a.label} - ${r("usage.excludingZeroOutput")}: $${p(o)} (${h}%)`, `${r("usage.includingZeroOutput")}: $${p(A)} (${Z}%)`];
        },
        W = y(() => {
          var h;
          if (!((h = d.rankingItems) != null && h.length)) return null;
          const a = d.rankingItems.map((_, A) => `#${A + 1} ${J(_)}`),
            o = d.rankingItems.map(_ => k(_.actual_cost)),
            t = U.slice(0, d.rankingItems.length);
          return q.value && (a.push(r("admin.dashboard.spendingRankingOther")), o.push(q.value.actual_cost), t.push("#94a3b8")), {
            labels: a,
            datasets: [{
              data: o,
              backgroundColor: t,
              borderWidth: 0
            }]
          };
        }),
        q = y(() => {
          var b;
          if (!((b = d.rankingItems) != null && b.length)) return null;
          const a = d.rankingItems.reduce((I, B) => I + k(B.actual_cost), 0),
            o = d.rankingItems.reduce((I, B) => I + k(B.requests), 0),
            t = d.rankingItems.reduce((I, B) => I + k(B.tokens), 0),
            h = Math.max((d.rankingTotalActualCost || 0) - a, 0),
            _ = d.rankingItems.reduce((I, B) => I + k(B.actual_cost_including_zero_output ?? B.actual_cost), 0),
            C = w(d.rankingTotalActualCost, d.rankingTotalActualCostIncludingZeroOutput) ? Math.max((d.rankingTotalActualCostIncludingZeroOutput || 0) - _, 0) : void 0,
            Z = Math.max((d.rankingTotalRequests || 0) - o, 0),
            m = Math.max((d.rankingTotalTokens || 0) - t, 0);
          return h <= 1e-6 && (C ?? 0) <= 1e-6 && Z <= 0 && m <= 0 ? null : {
            user_id: 0,
            email: "",
            username: "",
            actual_cost: h,
            ...(C !== void 0 ? {
              actual_cost_including_zero_output: C
            } : {}),
            requests: Z,
            tokens: m,
            isOther: !0
          };
        }),
        L = y(() => {
          var a;
          return (a = d.rankingItems) != null && a.length ? q.value ? [...d.rankingItems, q.value] : [...d.rankingItems] : [];
        }),
        at = y(() => ({
          responsive: !0,
          maintainAspectRatio: !1,
          plugins: {
            legend: {
              display: !1
            },
            tooltip: {
              callbacks: {
                label: et
              }
            }
          }
        })),
        st = y(() => ({
          responsive: !0,
          maintainAspectRatio: !1,
          plugins: {
            legend: {
              display: !1
            },
            tooltip: {
              callbacks: {
                label: a => {
                  const o = k(a.raw),
                    t = a.dataset.data.reduce((m, b) => m + k(b), 0),
                    h = t > 0 ? (o / t * 100).toFixed(1) : "0.0",
                    _ = L.value[a.dataIndex];
                  if (!_ || !w(_.actual_cost, _.actual_cost_including_zero_output)) return `${a.label}: $${p(o)} (${h}%)`;
                  const A = k(_.actual_cost_including_zero_output),
                    C = L.value.reduce((m, b) => m + k(b.actual_cost_including_zero_output ?? b.actual_cost), 0),
                    Z = C > 0 ? (A / C * 100).toFixed(1) : "0.0";
                  return [`${a.label} - ${r("usage.excludingZeroOutput")}: $${p(o)} (${h}%)`, `${r("usage.includingZeroOutput")}: $${p(A)} (${Z}%)`];
                }
              }
            }
          }
        })),
        N = a => a >= 1e9 ? `${(a / 1e9).toFixed(2)}B` : a >= 1e6 ? `${(a / 1e6).toFixed(2)}M` : a >= 1e3 ? `${(a / 1e3).toFixed(2)}K` : a.toLocaleString(),
        G = a => k(a).toLocaleString(),
        J = a => {
          var o, t;
          return (o = a.username) != null && o.trim() ? a.username.trim() : (t = a.email) != null && t.trim() ? a.email.trim() : r("admin.redeem.userPrefix", {
            id: a.user_id
          });
        },
        H = a => a.isOther ? r("admin.dashboard.spendingRankingOther") : J(a),
        k = a => {
          const o = Number(a);
          return Number.isFinite(o) ? o : 0;
        },
        p = a => {
          const o = k(a);
          return o >= 1e3 ? (o / 1e3).toFixed(2) + "K" : o >= 1 ? o.toFixed(2) : o >= .01 ? o.toFixed(3) : o.toFixed(4);
        };
      return (a, o) => (l(), i("div", $t, [e("div", Ct, [e("h3", Ot, s(!c.value || O.value === "model_distribution" ? n(r)("admin.dashboard.modelDistribution") : n(r)("admin.dashboard.spendingRankingTitle")), 1), e("div", Tt, [u.showSourceToggle ? (l(), i("div", At, [e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", u.source === "requested" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[0] || (o[0] = t => F("update:source", "requested"))
      }, s(n(r)("usage.requestedModel")), 3), e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", u.source === "upstream" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[1] || (o[1] = t => F("update:source", "upstream"))
      }, s(n(r)("usage.upstreamModel")), 3), e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", u.source === "mapping" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[2] || (o[2] = t => F("update:source", "mapping"))
      }, s(n(r)("usage.mapping")), 3)])) : x("", !0), u.showMetricToggle ? (l(), i("div", Bt, [e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", u.metric === "tokens" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[3] || (o[3] = t => F("update:metric", "tokens"))
      }, s(n(r)("admin.dashboard.metricTokens")), 3), e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", u.metric === "actual_cost" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[4] || (o[4] = t => F("update:metric", "actual_cost"))
      }, s(n(r)("admin.dashboard.metricActualCost")), 3)])) : x("", !0), c.value ? (l(), i("div", zt, [e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", O.value === "model_distribution" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[5] || (o[5] = t => O.value = "model_distribution")
      }, s(n(r)("admin.dashboard.viewModelDistribution")), 3), e("button", {
        type: "button",
        class: v(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", O.value === "spending_ranking" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: o[6] || (o[6] = t => O.value = "spending_ranking")
      }, s(n(r)("admin.dashboard.viewSpendingRanking")), 3)])) : x("", !0)])]), O.value === "model_distribution" && u.loading ? (l(), i("div", Ft, [M(K)])) : O.value === "model_distribution" && T.value.length > 0 && P.value ? (l(), i("div", It, [e("div", Rt, [M(n(Q), {
        data: P.value,
        options: at.value
      }, null, 8, ["data", "options"])]), e("div", Zt, [e("table", Mt, [e("thead", null, [e("tr", Dt, [e("th", St, s(n(r)("admin.dashboard.model")), 1), e("th", qt, s(n(r)("admin.dashboard.requests")), 1), e("th", Lt, s(n(r)("admin.dashboard.tokens")), 1), D.value ? (l(), i("th", Vt, s(n(r)("admin.dashboard.actual")), 1)) : x("", !0), S.value ? (l(), i("th", jt, s(n(r)("admin.dashboard.accountCost")), 1)) : x("", !0), e("th", Nt, s(n(r)("admin.dashboard.standard")), 1)])]), e("tbody", null, [(l(!0), i(j, null, E(T.value, t => (l(), i(j, {
        key: t.model
      }, [e("tr", {
        class: v(["border-t border-gray-100 transition-colors dark:border-dark-700", u.enableBreakdown ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40" : ""]),
        onClick: h => u.enableBreakdown && g("model", t.model)
      }, [e("td", {
        class: v(["max-w-[100px] truncate py-1.5 font-medium", u.enableBreakdown ? "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" : "text-gray-900 dark:text-white"]),
        title: t.model
      }, [e("span", Ut, [u.enableBreakdown && z.value === `model-${t.model}` ? (l(), i("svg", Pt, [...(o[7] || (o[7] = [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M19 9l-7 7-7-7"
      }, null, -1)]))])) : u.enableBreakdown ? (l(), i("svg", Wt, [...(o[8] || (o[8] = [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M9 5l7 7-7 7"
      }, null, -1)]))])) : x("", !0), lt(" " + s(t.model), 1)])], 10, Et), e("td", Gt, s(G(t.requests)), 1), e("td", Jt, s(N(t.total_tokens)), 1), D.value ? (l(), i("td", Ht, [e("div", null, "$" + s(p(t.actual_cost)), 1), n(w)(t.actual_cost, t.actual_cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: n(r)("usage.includingZeroOutput")
      }, s(n(r)("usage.includingZeroOutput")) + " $" + s(p(t.actual_cost_including_zero_output)), 9, Qt)) : x("", !0)])) : x("", !0), S.value ? (l(), i("td", Xt, [e("div", null, "$" + s(p(t.account_cost)), 1), n(w)(t.account_cost, t.account_cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: n(r)("usage.includingZeroOutput")
      }, s(n(r)("usage.includingZeroOutput")) + " $" + s(p(t.account_cost_including_zero_output)), 9, Yt)) : x("", !0)])) : x("", !0), e("td", te, [e("div", null, "$" + s(p(t.cost)), 1), n(w)(t.cost, t.cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: n(r)("usage.includingZeroOutput")
      }, s(n(r)("usage.includingZeroOutput")) + " $" + s(p(t.cost_including_zero_output)), 9, ee)) : x("", !0)])], 10, Kt), z.value === `model-${t.model}` ? (l(), i("tr", ae, [e("td", {
        colspan: tt.value,
        class: "p-0"
      }, [M(wt, {
        items: R.value,
        loading: f.value,
        "show-actual-cost": D.value,
        "show-account-cost": S.value
      }, null, 8, ["items", "loading", "show-actual-cost", "show-account-cost"])], 8, se)])) : x("", !0)], 64))), 128))])])])])) : O.value === "model_distribution" ? (l(), i("div", oe, s(n(r)("admin.dashboard.noDataAvailable")), 1)) : u.rankingLoading ? (l(), i("div", ne, [M(K)])) : u.rankingError ? (l(), i("div", re, s(n(r)("admin.dashboard.failedToLoad")), 1)) : L.value.length > 0 && W.value ? (l(), i("div", ie, [e("div", le, [M(n(Q), {
        data: W.value,
        options: st.value
      }, null, 8, ["data", "options"])]), e("div", de, [e("table", ue, [e("thead", null, [e("tr", ce, [e("th", ge, s(n(r)("admin.dashboard.spendingRankingUser")), 1), e("th", he, s(n(r)("admin.dashboard.spendingRankingRequests")), 1), e("th", ke, s(n(r)("admin.dashboard.spendingRankingTokens")), 1), e("th", xe, s(n(r)("admin.dashboard.spendingRankingSpend")), 1)])]), e("tbody", null, [(l(!0), i(j, null, E(L.value, (t, h) => (l(), i("tr", {
        key: t.isOther ? "others" : `${t.user_id}-${h}`,
        class: v(["border-t border-gray-100 transition-colors dark:border-dark-700", t.isOther ? "bg-gray-50/70 dark:bg-dark-700/20" : "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40"]),
        onClick: _ => t.isOther ? void 0 : F("ranking-click", t)
      }, [e("td", pe, [e("div", ye, [e("span", me, s(t.isOther ? "Σ" : `#${h + 1}`), 1), e("span", {
        class: "block max-w-[140px] truncate font-medium text-gray-900 dark:text-white",
        title: H(t)
      }, s(H(t)), 9, be)])]), e("td", fe, s(G(t.requests)), 1), e("td", ve, s(N(t.tokens)), 1), e("td", we, [e("div", null, "$" + s(p(t.actual_cost)), 1), n(w)(t.actual_cost, t.actual_cost_including_zero_output) ? (l(), i("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: n(r)("usage.includingZeroOutput")
      }, s(n(r)("usage.includingZeroOutput")) + " $" + s(p(t.actual_cost_including_zero_output)), 9, $e)) : x("", !0)])], 10, _e))), 128))])])])])) : (l(), i("div", Ce, s(n(r)("admin.dashboard.noDataAvailable")), 1))]));
    }
  });
export { wt as _, Ie as a };
