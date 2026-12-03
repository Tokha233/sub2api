import { C as y, a as D, L as v, P as A, b as w, p as R, c as z, d as F, i as B, e as L } from "./vendor-chart-Epv1-fSD.js";
import { L as P } from "./LoadingSpinner-QBNI-TwV.js";
import { h as m } from "./usageCosts-BmMZdH4W.js";
import { u as S } from "./useTheme-1yewvvvG.js";
import { d as I, y as c, A as O, E as b, u as d, l as C, c as p, B as l } from "./vendor-vue-mZacBF33.js";
import { u as T } from "./vendor-i18n-1r-cM2kS.js";
const H = {
    class: "card min-w-0 p-4"
  },
  E = {
    class: "mb-4 text-sm font-semibold text-gray-900 dark:text-white"
  },
  N = {
    key: 0,
    class: "flex h-48 items-center justify-center"
  },
  Z = {
    key: 1,
    class: "relative h-48 min-w-0"
  },
  j = {
    key: 2,
    class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  J = I({
    __name: "TokenUsageTrend",
    props: {
      trendData: {},
      loading: {
        type: Boolean
      },
      showActualCost: {
        type: Boolean,
        default: !0
      }
    },
    setup(u) {
      y.register(D, v, A, w, R, z, F, B);
      const {
          t: n
        } = T(),
        o = u,
        {
          isDark: h
        } = S(),
        a = p(() => ({
          text: h.value ? "#e5e7eb" : "#374151",
          grid: h.value ? "#374151" : "#e5e7eb",
          input: "#3b82f6",
          output: "#10b981",
          cacheCreation: "#f59e0b",
          cacheRead: "#06b6d4",
          cacheHitRate: "#8b5cf6"
        })),
        f = p(() => {
          var t;
          return (t = o.trendData) != null && t.length ? {
            labels: o.trendData.map(e => e.date),
            datasets: [{
              label: "Input",
              data: o.trendData.map(e => e.input_tokens),
              borderColor: a.value.input,
              backgroundColor: `${a.value.input}20`,
              fill: !0,
              tension: .3
            }, {
              label: "Output",
              data: o.trendData.map(e => e.output_tokens),
              borderColor: a.value.output,
              backgroundColor: `${a.value.output}20`,
              fill: !0,
              tension: .3
            }, {
              label: "Cache Creation",
              data: o.trendData.map(e => e.cache_creation_tokens),
              borderColor: a.value.cacheCreation,
              backgroundColor: `${a.value.cacheCreation}20`,
              fill: !0,
              tension: .3
            }, {
              label: "Cache Read",
              data: o.trendData.map(e => e.cache_read_tokens),
              borderColor: a.value.cacheRead,
              backgroundColor: `${a.value.cacheRead}20`,
              fill: !0,
              tension: .3
            }, {
              label: "Cache Hit Rate",
              data: o.trendData.map(e => {
                const s = e.input_tokens + e.cache_read_tokens + e.cache_creation_tokens;
                return s > 0 ? e.cache_read_tokens / s * 100 : 0;
              }),
              borderColor: a.value.cacheHitRate,
              backgroundColor: `${a.value.cacheHitRate}20`,
              borderDash: [5, 5],
              fill: !1,
              tension: .3,
              yAxisID: "yPercent"
            }]
          } : null;
        }),
        k = p(() => ({
          responsive: !0,
          maintainAspectRatio: !1,
          interaction: {
            intersect: !1,
            mode: "index"
          },
          plugins: {
            legend: {
              position: "top",
              labels: {
                color: a.value.text,
                usePointStyle: !0,
                pointStyle: "circle",
                padding: 15,
                font: {
                  size: 11
                }
              }
            },
            tooltip: {
              callbacks: {
                label: t => t.dataset.yAxisID === "yPercent" ? `${t.dataset.label}: ${t.raw.toFixed(1)}%` : `${t.dataset.label}: ${_(t.raw)}`,
                footer: t => {
                  var s;
                  const e = (s = t[0]) == null ? void 0 : s.dataIndex;
                  if (e !== void 0 && o.trendData[e]) {
                    const r = o.trendData[e],
                      $ = o.showActualCost ? `${n("usage.actualCost")} $${i(r.actual_cost)} | ` : "",
                      g = [`${n("usage.excludingZeroOutput")}: ${$}${n("usage.standardCost")} $${i(r.cost)}`];
                    if (o.showActualCost && m(r.actual_cost, r.actual_cost_including_zero_output) || m(r.cost, r.cost_including_zero_output)) {
                      const x = o.showActualCost ? `${n("usage.actualCost")} $${i(r.actual_cost_including_zero_output ?? r.actual_cost)} | ` : "";
                      g.push(`${n("usage.includingZeroOutput")}: ${x}${n("usage.standardCost")} $${i(r.cost_including_zero_output ?? r.cost)}`);
                    }
                    return g;
                  }
                  return "";
                }
              }
            }
          },
          scales: {
            x: {
              grid: {
                color: a.value.grid
              },
              ticks: {
                color: a.value.text,
                font: {
                  size: 10
                }
              }
            },
            y: {
              grid: {
                color: a.value.grid
              },
              ticks: {
                color: a.value.text,
                font: {
                  size: 10
                },
                callback: t => _(Number(t))
              }
            },
            yPercent: {
              position: "right",
              min: 0,
              max: 100,
              grid: {
                drawOnChartArea: !1
              },
              ticks: {
                color: a.value.cacheHitRate,
                font: {
                  size: 10
                },
                callback: t => `${t}%`
              }
            }
          }
        })),
        _ = t => t >= 1e9 ? `${(t / 1e9).toFixed(2)}B` : t >= 1e6 ? `${(t / 1e6).toFixed(2)}M` : t >= 1e3 ? `${(t / 1e3).toFixed(2)}K` : t.toLocaleString(),
        i = t => t >= 1e3 ? (t / 1e3).toFixed(2) + "K" : t >= 1 ? t.toFixed(2) : t >= .01 ? t.toFixed(3) : t.toFixed(4);
      return (t, e) => (l(), c("div", H, [O("h3", E, b(d(n)("admin.dashboard.tokenUsageTrend")), 1), u.loading ? (l(), c("div", N, [C(P)])) : u.trendData.length > 0 && f.value ? (l(), c("div", Z, [C(d(L), {
        data: f.value,
        options: k.value
      }, null, 8, ["data", "options"])])) : (l(), c("div", j, b(d(n)("admin.dashboard.noDataAvailable")), 1))]));
    }
  });
export { J as _ };
