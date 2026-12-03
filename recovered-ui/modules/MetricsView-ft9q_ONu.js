import { _ as Q } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { s as U } from "./index-BTWvRt85.js";
import { d as k, w as Z, o as ee, C as ae, K as A, A as a, y as u, D as f, u as r, P as R, c as v, F as y, r as S, z as V, E as o, G as g, V as q, l as h, h as i, B as c } from "./vendor-vue-mZacBF33.js";
import { u as te } from "./vendor-i18n-1r-cM2kS.js"; /* empty css                                                                  */
import "./vendor-misc-CMkc2-zc.js";
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
const se = ["aria-busy"],
  le = {
    class: "metrics-header"
  },
  re = {
    class: "metrics-header-actions"
  },
  ne = ["aria-label"],
  ie = ["data-testid", "aria-pressed", "onClick"],
  oe = ["aria-label", "disabled"],
  ce = {
    key: 0,
    class: "metrics-range"
  },
  ue = {
    key: 0,
    class: "metrics-error",
    role: "alert"
  },
  de = {
    key: 1,
    class: "metrics-loading",
    role: "status"
  },
  me = {
    class: "metrics-health",
    "data-testid": "metrics-health-summary"
  },
  ve = {
    class: "metrics-health-main"
  },
  he = {
    class: "metrics-health-value"
  },
  ge = {
    class: "metrics-health-caption"
  },
  be = {
    class: "metrics-health-track",
    "aria-hidden": "true"
  },
  pe = {
    class: "metrics-insight-rail"
  },
  ye = ["aria-label"],
  _e = {
    class: "metrics-primary-grid"
  },
  we = {
    class: "metrics-section result-section"
  },
  Pe = {
    class: "metrics-panel result-panel"
  },
  ke = {
    key: 0,
    class: "result-chart"
  },
  fe = ["aria-label"],
  Re = ["x", "y", "width", "height", "fill"],
  Se = {
    class: "result-chart-tooltip-title"
  },
  Me = {
    class: "result-chart-tooltip-total"
  },
  xe = {
    class: "result-chart-legend"
  },
  Ce = {
    key: 1,
    class: "metrics-empty"
  },
  Te = {
    class: "metrics-section reason-section"
  },
  $e = {
    class: "metrics-panel"
  },
  Be = {
    key: 0,
    class: "metrics-table"
  },
  Le = {
    class: "numeric"
  },
  Ve = ["title"],
  qe = {
    key: 1,
    class: "muted"
  },
  Ae = {
    class: "numeric mono"
  },
  Ee = {
    key: 1,
    class: "metrics-empty"
  },
  Fe = {
    class: "metrics-grid-two metrics-detail-grid"
  },
  De = {
    class: "metrics-grid-two metrics-detail-grid"
  },
  Ye = k({
    __name: "MetricsView",
    setup(He) {
      const {
          t
        } = te(),
        j = v(() => [{
          value: "1h",
          label: t("admin.adminPages.metrics.windows.last1h")
        }, {
          value: "24h",
          label: t("admin.adminPages.metrics.windows.last24h")
        }, {
          value: "7d",
          label: t("admin.adminPages.metrics.windows.last7d")
        }]),
        _ = S("24h"),
        l = S(null),
        b = S(!0),
        M = S("");
      let x = 0;
      const d = e => e.toLocaleString(),
        C = e => `${(e * 100).toFixed(2)}%`,
        p = e => e == null ? t("admin.adminPages.metrics.insufficientSamples") : e >= 1e3 ? `${(e / 1e3).toFixed(2)} s` : `${e} ms`,
        E = e => new Date(e).toLocaleString(),
        F = v(() => l.value && l.value.errorRate.total > 0 ? l.value.errorRate.ok / l.value.errorRate.total : 0),
        I = v(() => Math.max(0, Math.min(100, F.value * 100))),
        K = v(() => {
          var e;
          return (e = l.value) != null && e.errorRate.total ? C(F.value) : "—";
        }),
        w = v(() => {
          var e;
          return (e = l.value) != null && e.errorRate.total ? (l.value.errorRate.gw + l.value.errorRate.up) / l.value.errorRate.total : 0;
        }),
        D = v(() => {
          var e;
          return (e = l.value) != null && e.errorRate.total ? w.value > .05 ? "danger" : w.value > .01 ? "warn" : "ok" : "neutral";
        }),
        O = v(() => t(`admin.adminPages.metrics.health.${D.value}`));
      async function T() {
        const e = ++x;
        b.value = !0, M.value = "";
        try {
          const n = await U.metrics.getMetrics(_.value);
          e === x && (l.value = n);
        } catch (n) {
          e === x && (M.value = n && typeof n == "object" && "message" in n ? String(n.message || t("common.loadFailed")) : t("common.loadFailed"));
        } finally {
          e === x && (b.value = !1);
        }
      }
      Z(_, T), ee(T);
      const W = v(() => {
          if (!l.value) return 0;
          const {
            total: e,
            ok: n,
            gw: s,
            up: m
          } = l.value.errorRate;
          return Math.max(0, e - n - s - m);
        }),
        X = e => e === "gw" ? "warn" : e === "up" ? "err" : "info",
        $ = v(() => l.value ? [{
          label: t("admin.adminPages.metrics.series.success"),
          color: "var(--ok)",
          value: l.value.errorRate.ok
        }, {
          label: t("admin.adminPages.metrics.gatewayBlocked"),
          color: "var(--warn)",
          value: l.value.errorRate.gw
        }, {
          label: t("admin.adminPages.metrics.upstreamErrors"),
          color: "var(--err)",
          value: l.value.errorRate.up
        }, {
          label: t("admin.adminPages.metrics.series.other"),
          color: "var(--ink-3)",
          value: W.value
        }] : []),
        H = v(() => $.value.reduce((e, n) => e + n.value, 0)),
        P = S(null),
        Y = v(() => {
          const e = H.value,
            n = e > 0 ? 132 / e : 0;
          let s = 136;
          return $.value.slice().reverse().map(m => {
            const G = m.value * n;
            return s -= G, {
              ...m,
              x: 0,
              y: s,
              width: 598,
              height: G
            };
          });
        });
      function J(e) {
        var m;
        const n = (m = e.currentTarget) == null ? void 0 : m.ownerSVGElement;
        if (!n) return;
        const s = n.getBoundingClientRect();
        P.value = {
          x: e.clientX - s.left,
          y: e.clientY - s.top
        };
      }
      const B = k({
          props: {
            label: String,
            value: String,
            sub: String,
            tone: String
          },
          setup(e) {
            return () => i("div", {
              class: ["metric-card", e.tone ? `tone-${e.tone}` : ""]
            }, [i("div", {
              class: "metric-label"
            }, e.label), i("div", {
              class: "metric-value"
            }, e.value), i("div", {
              class: "metric-sub"
            }, e.sub)]);
          }
        }),
        L = k({
          setup(e, {
            slots: n
          }) {
            return () => {
              var s;
              return i("h2", {
                class: "section-title"
              }, (s = n.default) == null ? void 0 : s.call(n));
            };
          }
        }),
        N = k({
          props: {
            title: String,
            rows: {
              type: Array,
              default: () => []
            },
            emptyLabel: String
          },
          setup(e) {
            return () => i("section", {
              class: "metrics-section"
            }, [i(L, null, {
              default: () => e.title
            }), i("div", {
              class: "metrics-panel"
            }, e.rows.length ? i("table", {
              class: "metrics-table"
            }, [i("thead", [i("tr", [i("th", t("admin.adminPages.metrics.columns.model")), i("th", {
              class: "numeric"
            }, "P50"), i("th", {
              class: "numeric"
            }, "P95"), i("th", {
              class: "numeric"
            }, t("admin.adminPages.metrics.columns.samples"))])]), i("tbody", e.rows.map(n => i("tr", {
              key: n.model
            }, [i("td", {
              class: "mono"
            }, n.model), i("td", {
              class: "numeric mono"
            }, p(n.p50)), i("td", {
              class: "numeric mono"
            }, p(n.p95)), i("td", {
              class: "numeric mono"
            }, d(n.n))])))]) : i("div", {
              class: "metrics-empty"
            }, e.emptyLabel))]);
          }
        }),
        z = k({
          props: {
            title: String,
            hint: String,
            labelHeader: String,
            rows: {
              type: Array,
              default: () => []
            }
          },
          setup(e) {
            return () => {
              const n = Math.max(1, ...e.rows.map(s => s.n));
              return i("section", {
                class: "metrics-section"
              }, [i(L, {
                title: e.hint
              }, {
                default: () => e.title
              }), i("div", {
                class: "metrics-panel volume-panel"
              }, e.rows.length ? i("table", {
                class: "metrics-table"
              }, [i("thead", [i("tr", [i("th", e.labelHeader), i("th", ""), i("th", {
                class: "numeric"
              }, t("admin.adminPages.metrics.columns.count"))])]), i("tbody", e.rows.map((s, m) => i("tr", {
                key: `${s.label}-${m}`
              }, [i("td", {
                class: "mono truncate",
                title: s.label
              }, s.label), i("td", {
                class: "bar-cell"
              }, i("span", {
                class: "volume-track"
              }, i("span", {
                class: "volume-bar",
                style: {
                  width: `${Math.max(2, s.n / n * 100)}%`
                }
              }))), i("td", {
                class: "numeric mono"
              }, d(s.n))])))]) : i("div", {
                class: "metrics-empty"
              }, t("admin.adminPages.metrics.noRequests")))]);
            };
          }
        });
      return (e, n) => (c(), ae(Q, {
        "page-description": r(t)("admin.adminPages.metrics.pageDescription")
      }, {
        default: A(() => [a("div", {
          class: "metrics-page",
          "aria-busy": b.value
        }, [a("header", le, [a("div", re, [a("div", {
          class: "window-switch",
          role: "group",
          "aria-label": r(t)("admin.adminPages.metrics.windowGroupLabel")
        }, [(c(!0), u(y, null, R(j.value, s => (c(), u("button", {
          key: s.value,
          "data-testid": `metrics-window-${s.value}`,
          type: "button",
          class: V(["btn btn-secondary btn-sm", {
            active: _.value === s.value
          }]),
          "aria-pressed": _.value === s.value,
          onClick: m => _.value = s.value
        }, o(s.label), 11, ie))), 128))], 8, ne), a("button", {
          type: "button",
          class: "btn btn-icon metrics-refresh",
          "data-testid": "metrics-refresh",
          "aria-label": r(t)("admin.adminPages.metrics.refresh"),
          disabled: b.value,
          onClick: T
        }, [(c(), u("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          "aria-hidden": "true",
          class: V({
            spinning: b.value
          })
        }, [...(n[1] || (n[1] = [a("path", {
          d: "M20 11a8 8 0 1 0-2.34 5.66M20 4v7h-7",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }, null, -1)]))], 2))], 8, oe)]), l.value ? (c(), u("span", ce, o(E(l.value.since)) + " → " + o(E(l.value.until)), 1)) : f("", !0)]), M.value ? (c(), u("div", ue, [a("span", null, o(M.value), 1), a("button", {
          type: "button",
          class: "btn btn-danger btn-sm",
          onClick: T
        }, o(r(t)("admin.adminPages.metrics.retry")), 1)])) : f("", !0), b.value && !l.value ? (c(), u("div", de, [n[2] || (n[2] = a("span", {
          class: "metrics-loading-pulse"
        }, null, -1)), g(" " + o(r(t)("admin.adminPages.metrics.loading")), 1)])) : f("", !0), l.value ? (c(), u(y, {
          key: 2
        }, [a("section", me, [a("div", ve, [a("div", {
          class: V(["metrics-health-status", `tone-${D.value}`])
        }, [n[3] || (n[3] = a("span", {
          class: "metrics-health-dot"
        }, null, -1)), g(" " + o(O.value), 1)], 2), a("div", he, o(K.value), 1), a("div", ge, [g(o(r(t)("admin.adminPages.metrics.successRateCaption")) + " ", 1), a("span", null, o(r(t)("admin.adminPages.metrics.windowSuffix", {
          window: l.value.window
        })), 1)]), a("div", be, [a("span", {
          style: q({
            width: `${I.value}%`
          })
        }, null, 4)])]), a("div", pe, [a("div", null, [a("span", null, o(r(t)("admin.adminPages.metrics.successRequests")), 1), a("strong", null, o(d(l.value.errorRate.ok)), 1), a("small", null, o(r(t)("admin.adminPages.metrics.totalTimes", {
          count: d(l.value.errorRate.total)
        })), 1)]), a("div", null, [a("span", null, o(r(t)("admin.adminPages.metrics.gatewayBlocked")), 1), a("strong", null, o(C(l.value.errorRate.gwRate)), 1), a("small", null, o(r(t)("admin.adminPages.metrics.times", {
          count: d(l.value.errorRate.gw)
        })), 1)]), a("div", null, [a("span", null, o(r(t)("admin.adminPages.metrics.upstreamErrors")), 1), a("strong", null, o(C(l.value.errorRate.upRate)), 1), a("small", null, o(r(t)("admin.adminPages.metrics.times", {
          count: d(l.value.errorRate.up)
        })), 1)])])]), a("section", {
          class: "metrics-kpi-strip",
          "aria-label": r(t)("admin.adminPages.metrics.kpiLabel")
        }, [h(r(B), {
          label: r(t)("admin.adminPages.metrics.totalRequests"),
          value: d(l.value.errorRate.total),
          sub: r(t)("admin.adminPages.metrics.successSub", {
            count: d(l.value.errorRate.ok)
          })
        }, null, 8, ["label", "value", "sub"]), h(r(B), {
          label: r(t)("admin.adminPages.metrics.latencyP95"),
          value: p(l.value.latency.p95),
          sub: r(t)("admin.adminPages.metrics.latencySub", {
            p50: p(l.value.latency.p50),
            n: d(l.value.latency.n)
          }),
          tone: l.value.latency.p95 != null && l.value.latency.p95 > 1e4 ? "warn" : void 0
        }, null, 8, ["label", "value", "sub", "tone"]), h(r(B), {
          label: r(t)("admin.adminPages.metrics.firstTokenP95"),
          value: p(l.value.firstToken.p95),
          sub: r(t)("admin.adminPages.metrics.firstTokenSub", {
            p50: p(l.value.firstToken.p50),
            n: d(l.value.firstToken.n)
          }),
          tone: l.value.firstToken.p95 != null && l.value.firstToken.p95 > 5e3 ? "warn" : void 0
        }, null, 8, ["label", "value", "sub", "tone"]), h(r(B), {
          label: r(t)("admin.adminPages.metrics.overallErrorRate"),
          value: C(w.value),
          sub: r(t)("admin.adminPages.metrics.errorRateSub", {
            gw: d(l.value.errorRate.gw),
            up: d(l.value.errorRate.up)
          }),
          tone: w.value > .05 ? "err" : w.value > .01 ? "warn" : "ok"
        }, null, 8, ["label", "value", "sub", "tone"])], 8, ye), a("div", _e, [a("section", we, [h(r(L), null, {
          default: A(() => [g(o(r(t)("admin.adminPages.metrics.resultBreakdown")), 1)]),
          _: 1
        }), a("div", Pe, [l.value.errorRate.total > 0 ? (c(), u("div", ke, [(c(), u("svg", {
          class: "result-chart-svg",
          viewBox: "0 0 600 140",
          preserveAspectRatio: "none",
          role: "img",
          "aria-label": r(t)("admin.adminPages.metrics.resultBreakdown"),
          onMouseleave: n[0] || (n[0] = s => P.value = null)
        }, [a("g", {
          onMousemove: J
        }, [(c(!0), u(y, null, R(Y.value, s => (c(), u("rect", {
          key: s.label,
          x: s.x,
          y: s.y,
          width: s.width,
          height: s.height,
          fill: s.color
        }, null, 8, Re))), 128)), n[4] || (n[4] = a("rect", {
          x: "0",
          y: "0",
          width: "600",
          height: "140",
          fill: "transparent",
          style: {
            cursor: "crosshair"
          }
        }, null, -1))], 32)], 40, fe)), P.value ? (c(), u("div", {
          key: 0,
          class: "result-chart-tooltip",
          style: q({
            left: `${P.value.x}px`,
            top: `${P.value.y - 8}px`
          })
        }, [a("div", Se, o(l.value.window), 1), (c(!0), u(y, null, R($.value, s => (c(), u("div", {
          key: s.label,
          class: "result-chart-tooltip-row"
        }, [a("span", {
          class: "result-chart-tooltip-dot",
          style: q({
            background: s.color
          })
        }, null, 4), g(" " + o(s.label) + ": ", 1), a("b", null, o(d(s.value)), 1)]))), 128)), a("div", Me, [n[5] || (n[5] = g("total: ", -1)), a("b", null, o(d(H.value)), 1)])], 4)) : f("", !0), a("div", xe, [(c(!0), u(y, null, R($.value, s => (c(), u("span", {
          key: s.label,
          class: "result-chart-legend-item"
        }, [a("span", {
          class: "result-chart-legend-dot",
          style: q({
            background: s.color
          })
        }, null, 4), g(" " + o(s.label) + " " + o(d(s.value)), 1)]))), 128))])])) : (c(), u("div", Ce, o(r(t)("admin.adminPages.metrics.noRequests")), 1))])]), a("section", Te, [h(r(L), null, {
          default: A(() => [g(o(r(t)("admin.adminPages.metrics.blockReasonsTop")), 1)]),
          _: 1
        }), a("div", $e, [l.value.errorRate.byReason.length ? (c(), u("table", Be, [a("thead", null, [a("tr", null, [a("th", null, o(r(t)("admin.adminPages.metrics.columns.reason")), 1), a("th", null, o(r(t)("admin.adminPages.metrics.columns.source")), 1), a("th", Le, o(r(t)("admin.adminPages.metrics.columns.count")), 1)])]), a("tbody", null, [(c(!0), u(y, null, R(l.value.errorRate.byReason, (s, m) => (c(), u("tr", {
          key: `${s.reason}-${s.source || "none"}-${m}`
        }, [a("td", {
          class: "mono reason-cell",
          title: s.reason
        }, o(s.reason), 9, Ve), a("td", null, [s.source ? (c(), u("span", {
          key: 0,
          class: V(["source-badge", X(s.source)])
        }, o(s.source === "gw" ? r(t)("admin.adminPages.metrics.sources.gateway") : s.source === "up" ? r(t)("admin.adminPages.metrics.sources.upstream") : s.source), 3)) : (c(), u("span", qe, "—"))]), a("td", Ae, o(d(s.n)), 1)]))), 128))])])) : (c(), u("div", Ee, o(r(t)("admin.adminPages.metrics.noBlocks")), 1))])])]), a("div", Fe, [h(r(N), {
          title: r(t)("admin.adminPages.metrics.latencyByModel"),
          rows: l.value.latency.byModel,
          "empty-label": r(t)("admin.adminPages.metrics.noSuccessSamples")
        }, null, 8, ["title", "rows", "empty-label"]), h(r(N), {
          title: r(t)("admin.adminPages.metrics.firstTokenByModel"),
          rows: l.value.firstToken.byModel,
          "empty-label": r(t)("admin.adminPages.metrics.noStreamingSamples")
        }, null, 8, ["title", "rows", "empty-label"])]), a("div", De, [h(r(z), {
          title: r(t)("admin.adminPages.metrics.volumeByModel"),
          "label-header": r(t)("admin.adminPages.metrics.columns.model"),
          rows: l.value.volume.byModel
        }, null, 8, ["title", "label-header", "rows"]), h(r(z), {
          title: r(t)("admin.adminPages.metrics.usageRecordsByAccount"),
          hint: r(t)("admin.adminPages.metrics.usageRecordsHint"),
          "label-header": r(t)("admin.adminPages.metrics.columns.account"),
          rows: l.value.volume.byAccount
        }, null, 8, ["title", "hint", "label-header", "rows"])])], 64)) : f("", !0)], 8, se)]),
        _: 1
      }, 8, ["page-description"]));
    }
  });
export { Ye as default };
