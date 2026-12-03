import { d as Je, r as C, o as Se, a as Qe, w as L, c, y as l, F as y, P as m, I as _, D as f, A as o, E as h, u as D, z as p, V as Ce, B as i, l as Ke, W as O, G as re, Z as _e, n as M } from "./vendor-vue-mZacBF33.js";
import { u as Ze, o as Ge } from "./vendor-misc-CMkc2-zc.js";
import { _ as ze, I as Ue } from "./index-BTWvRt85.js";
import { u as Xe } from "./vendor-i18n-1r-cM2kS.js";
const Ye = {
    key: 0,
    class: "space-y-3"
  },
  et = {
    class: "space-y-3"
  },
  tt = {
    key: 0,
    class: "border-t border-gray-200 pt-3 dark:border-dark-700"
  },
  rt = {
    key: 1,
    class: "rounded border border-gray-200 bg-white p-10 text-center dark:border-dark-700 dark:bg-dark-900"
  },
  st = {
    class: "flex flex-col items-center"
  },
  at = {
    class: "text-lg font-medium text-gray-900 dark:text-gray-100"
  },
  nt = {
    key: 0,
    class: "flex items-center justify-end gap-2 px-1"
  },
  lt = {
    class: "flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300"
  },
  ot = ["checked", "indeterminate"],
  it = ["onClick"],
  dt = {
    class: "space-y-3"
  },
  ct = {
    key: 0,
    class: "flex justify-end"
  },
  ut = ["checked", "aria-label", "onChange"],
  yt = ["data-field"],
  kt = {
    class: "text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-dark-400"
  },
  ft = {
    class: "min-w-0 max-w-full text-right text-sm text-gray-900 dark:text-gray-100"
  },
  vt = {
    class: "cursor-pointer text-xs font-medium text-primary-600 dark:text-primary-400"
  },
  bt = {
    class: "mt-2 space-y-2"
  },
  gt = ["data-field"],
  mt = {
    class: "text-xs text-gray-500 dark:text-dark-400"
  },
  ht = {
    class: "min-w-0 max-w-full break-words text-right text-sm"
  },
  pt = {
    key: 2,
    class: "border-t border-gray-200 pt-3 dark:border-dark-700"
  },
  xt = {
    class: "w-full min-w-max border-collapse text-[12px] divide-y divide-gray-200 dark:divide-dark-700"
  },
  wt = {
    class: "table-header bg-gray-50 dark:bg-[#2e2e2e]"
  },
  St = {
    key: 0,
    scope: "col",
    class: "sticky-header-cell w-11 min-w-11 px-3 py-2 text-center"
  },
  Ct = ["checked", "indeterminate", "aria-label"],
  Kt = ["aria-sort", "onClick", "tabindex", "onKeydown"],
  _t = {
    key: 0,
    class: "inline-flex h-5 w-4 flex-col items-center justify-center",
    "aria-hidden": "true"
  },
  zt = {
    class: "table-body divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-900"
  },
  Rt = {
    key: 0,
    class: "w-11 min-w-11 px-3 py-2"
  },
  Et = {
    key: 1
  },
  $t = ["colspan"],
  Lt = {
    class: "flex flex-col items-center"
  },
  Nt = {
    class: "text-lg font-medium text-gray-900 dark:text-gray-100"
  },
  Vt = {
    key: 0,
    "aria-hidden": "true"
  },
  At = ["colspan"],
  It = ["data-row-id", "data-index", "onClick"],
  Dt = {
    key: 0,
    class: "w-11 min-w-11 px-3 py-2 text-center"
  },
  Ot = ["checked", "aria-label", "onChange"],
  Bt = {
    key: 1,
    "aria-hidden": "true"
  },
  Tt = ["colspan"],
  Re = "(min-width: 768px)",
  jt = Je({
    __name: "DataTable",
    props: {
      mobilePrimaryColumns: {},
      columns: {},
      data: {},
      loading: {
        type: Boolean,
        default: !1
      },
      stickyFirstColumn: {
        type: Boolean,
        default: !0
      },
      stickyActionsColumn: {
        type: Boolean,
        default: !0
      },
      expandableActions: {
        type: Boolean,
        default: !0
      },
      actionsCount: {},
      rowKey: {},
      defaultSortKey: {},
      defaultSortOrder: {
        default: "asc"
      },
      sortStorageKey: {},
      serverSideSort: {
        type: Boolean,
        default: !1
      },
      clickableRows: {
        type: Boolean
      },
      estimateRowHeight: {},
      overscan: {},
      virtualizeThreshold: {},
      selectable: {
        type: Boolean,
        default: !1
      },
      selectedKeys: {
        default: () => []
      },
      selectionLabel: {}
    },
    emits: ["sort", "rowClick", "update:selectedKeys", "selectionChange"],
    setup(d, {
      expose: Ee,
      emit: $e
    }) {
      const {
          t: z
        } = Xe(),
        N = C(typeof window > "u" ? !0 : window.matchMedia(Re).matches),
        V = $e,
        v = C(null),
        se = C(!1),
        H = C(!1),
        Le = () => typeof window > "u" ? 600 : Math.max(window.innerHeight - 320, 400),
        Ne = (e, r) => Ge(e, t => {
          t.height > 0 && r(t);
        }),
        A = () => {
          v.value && (se.value = v.value.scrollWidth > v.value.clientWidth);
        },
        B = () => {
          if (!n.expandableActions) {
            H.value = !1, k.value = !1;
            return;
          }
          if (!v.value) return;
          const e = v.value.querySelector("tbody tr:first-child td:last-child");
          if (!e) return;
          const r = e.querySelector("div");
          if (!r) return;
          const t = k.value;
          k.value = !0, M(() => {
            const s = r.querySelectorAll('button, a, [role="button"]');
            if (s.length <= 2) {
              H.value = !1, k.value = t;
              return;
            }
            let a = 0;
            s.forEach(($, te) => {
              a += $.offsetWidth, te < s.length - 1 && (a += 4);
            });
            const S = e.clientWidth - 32;
            H.value = a > S, k.value = t;
          });
        };
      let R = null,
        I = null,
        b = null,
        K = null;
      const ae = () => {
          R == null || R.disconnect(), R = null, I && (window.removeEventListener("resize", I), I = null);
        },
        Ve = () => {
          A(), B(), v.value && typeof ResizeObserver < "u" ? (R = new ResizeObserver(() => {
            A(), B();
          }), R.observe(v.value)) : (I = () => {
            A(), B();
          }, window.addEventListener("resize", I));
        };
      Se(() => {
        typeof window < "u" && (b = window.matchMedia(Re), N.value = b.matches, K = e => {
          N.value = e.matches;
        }, typeof b.addEventListener == "function" ? b.addEventListener("change", K) : b.addListener(K));
      }), Qe(() => {
        ae(), b && K && (typeof b.removeEventListener == "function" ? b.removeEventListener("change", K) : b.removeListener(K), K = null), b = null;
      });
      const n = d,
        u = C(""),
        g = C("asc"),
        k = C(!1),
        Ae = new Intl.Collator(void 0, {
          numeric: !0,
          sensitivity: "base"
        }),
        Ie = () => {
          const e = new Set();
          for (const r of n.columns) r.sortable && e.add(r.key);
          return e;
        },
        T = e => e && Ie().has(e) ? e : "",
        q = e => e === "desc" ? "desc" : "asc",
        De = () => {
          if (!n.sortStorageKey) return null;
          try {
            const e = localStorage.getItem(n.sortStorageKey);
            if (!e) return null;
            const r = JSON.parse(e),
              t = T(typeof r.key == "string" ? r.key : "");
            return t ? {
              key: t,
              order: q(r.order)
            } : null;
          } catch (e) {
            return console.error("[DataTable] Failed to read persisted sort state:", e), null;
          }
        },
        Oe = e => {
          if (n.sortStorageKey) try {
            localStorage.setItem(n.sortStorageKey, JSON.stringify(e));
          } catch (r) {
            console.error("[DataTable] Failed to persist sort state:", r);
          }
        },
        J = () => {
          const e = De();
          if (e) return e;
          const r = T(n.defaultSortKey || "");
          return r ? {
            key: r,
            order: q(n.defaultSortOrder)
          } : null;
        },
        Q = e => {
          e && (u.value = e.key, g.value = e.order);
        },
        ne = (e, r) => u.value === e && g.value === r ? "text-primary-600 dark:text-primary-400" : "text-gray-300 transition-colors dark:text-dark-500",
        Be = e => u.value !== e ? "none" : g.value === "asc" ? "ascending" : "descending",
        Te = e => {
          const r = e.class || "";
          return r.includes("text-center") ? "justify-center" : r.includes("text-right") ? "justify-end" : "justify-start";
        },
        le = e => e == null || e === "",
        oe = e => {
          if (typeof e == "number") return Number.isFinite(e) ? e : null;
          if (typeof e == "boolean") return e ? 1 : 0;
          if (typeof e == "string") {
            const r = e.trim();
            if (!r) return null;
            const t = Number(r);
            return Number.isFinite(t) ? t : null;
          }
          return null;
        },
        ie = e => {
          if (e == null) return "";
          if (typeof e == "string") return e;
          if (typeof e == "number" || typeof e == "boolean") return String(e);
          if (e instanceof Date) return e.toISOString();
          try {
            return JSON.stringify(e);
          } catch {
            return String(e);
          }
        },
        je = (e, r) => {
          const t = le(e),
            s = le(r);
          if (t && s) return 0;
          if (t) return 1;
          if (s) return -1;
          const a = oe(e),
            S = oe(r);
          if (a !== null && S !== null) return a === S ? 0 : a < S ? -1 : 1;
          const $ = ie(e),
            te = ie(r),
            we = Ae.compare($, te);
          return we === 0 ? 0 : we < 0 ? -1 : 1;
        },
        de = e => typeof n.rowKey == "function" ? n.rowKey(e) ?? void 0 : typeof n.rowKey == "string" && n.rowKey ? (e == null ? void 0 : e[n.rowKey]) ?? void 0 : (e == null ? void 0 : e.id) ?? void 0,
        x = (e, r) => de(e) ?? r,
        j = c(() => n.columns.filter(e => e.key !== "actions")),
        Pe = c(() => n.mobilePrimaryColumns ? j.value.filter(e => n.mobilePrimaryColumns.includes(e.key)) : j.value),
        ce = c(() => n.mobilePrimaryColumns ? j.value.filter(e => !n.mobilePrimaryColumns.includes(e.key)) : []),
        ue = c(() => n.columns.map(e => `${e.key}:${e.sortable ? "1" : "0"}`).join("|"));
      L(N, async e => {
        ae(), e && (await M(), Ve());
      }, {
        immediate: !0,
        flush: "post"
      }), L([() => n.data.length, ue], async () => {
        await M(), A(), B();
      }, {
        flush: "post"
      }), L(k, async () => {
        await M(), A();
      });
      const Z = e => {
          let r = "asc";
          u.value === e && (r = g.value === "asc" ? "desc" : "asc"), n.serverSideSort ? (u.value = e, g.value = r, V("sort", e, r)) : (u.value = e, g.value = r);
        },
        w = c(() => {
          if (n.serverSideSort || !u.value || !n.data) return n.data;
          const e = u.value,
            r = g.value;
          return n.data.map((t, s) => ({
            row: t,
            index: s
          })).sort((t, s) => {
            var S, $;
            const a = je((S = t.row) == null ? void 0 : S[e], ($ = s.row) == null ? void 0 : $[e]);
            return a !== 0 ? r === "asc" ? a : -a : t.index - s.index;
          }).map(t => t.row);
        }),
        G = c(() => n.columns.length + (n.selectable ? 1 : 0)),
        U = c(() => new Set(n.selectedKeys)),
        P = c(() => (w.value ?? []).map((e, r) => x(e, r))),
        X = c(() => P.value.length > 0 && P.value.every(e => U.value.has(e))),
        ye = c(() => X.value ? !1 : P.value.some(e => U.value.has(e))),
        ke = e => {
          const r = Array.from(e);
          V("update:selectedKeys", r), V("selectionChange", r);
        },
        W = (e, r) => U.value.has(x(e, r)),
        fe = (e, r) => typeof n.selectionLabel == "function" ? n.selectionLabel(e) : n.selectionLabel ? n.selectionLabel : `${z("common.selectOption")} ${x(e, r)}`,
        ve = (e, r, t) => {
          const s = new Set(n.selectedKeys),
            a = x(e, r);
          t ? s.add(a) : s.delete(a), ke(s);
        },
        be = e => {
          const r = new Set(n.selectedKeys);
          for (const t of P.value) e ? r.add(t) : r.delete(t);
          ke(r);
        },
        Y = c(() => {
          var e;
          return N.value && (((e = w.value) == null ? void 0 : e.length) ?? 0) > (n.virtualizeThreshold ?? 100);
        }),
        E = Ze(c(() => {
          var e;
          return {
            count: Y.value ? ((e = w.value) == null ? void 0 : e.length) ?? 0 : 0,
            getScrollElement: () => v.value,
            getItemKey: r => {
              var s;
              const t = (s = w.value) == null ? void 0 : s[r];
              return t != null ? x(t, r) : r;
            },
            estimateSize: () => n.estimateRowHeight ?? 56,
            overscan: n.overscan ?? 5,
            initialRect: {
              width: 0,
              height: Le()
            },
            observeElementRect: Ne,
            useAnimationFrameWithResizeObserver: !0
          };
        })),
        ee = c(() => E.value.getVirtualItems()),
        ge = c(() => {
          const e = ee.value;
          return e.length > 0 ? e[0].start : 0;
        }),
        me = c(() => {
          const e = ee.value;
          return e.length === 0 ? 0 : E.value.getTotalSize() - e[e.length - 1].end;
        }),
        We = e => {
          e && E.value.measureElement(e);
        },
        Fe = c(() => (w.value ?? []).map(e => {
          const r = de(e);
          return r !== void 0 ? r : e !== null && typeof e == "object" ? e : Symbol("unstable-row");
        })),
        Me = (e, r) => {
          if (e.length !== r.length) return !1;
          const t = new Set(e),
            s = new Set(r);
          return t.size !== e.length || s.size !== r.length ? !1 : [...t].every(a => s.has(a));
        };
      L(Fe, (e, r) => {
        Me(e, r) || (E.value.measureElement(null), E.value.measure());
      }, {
        flush: "post"
      });
      const He = c(() => {
          const e = w.value ?? [];
          return Y.value ? ee.value.map(r => ({
            index: r.index,
            row: e[r.index],
            measure: !0
          })) : e.map((r, t) => ({
            index: t,
            row: r,
            measure: !1
          }));
        }),
        he = c(() => n.columns.some(e => e.key === "actions")),
        qe = c(() => n.columns.length > 0 && n.columns[0].key === "select"),
        pe = (e, r) => {
          const t = [];
          return n.stickyFirstColumn && (qe.value ? r === 0 ? t.push("sticky-col sticky-col-left-first") : r === 1 && t.push("sticky-col sticky-col-left-second") : r === 0 && t.push("sticky-col sticky-col-left")), n.stickyActionsColumn && e.key === "actions" && t.push("sticky-col sticky-col-right"), t.join(" ");
        },
        F = () => "px-3",
        xe = C(!1);
      return Se(() => {
        const e = J();
        Q(e), xe.value = !0;
      }), L(ue, () => {
        const e = T(u.value);
        if (!u.value) {
          const r = J();
          Q(r);
          return;
        }
        if (!e) {
          const r = J();
          r ? Q(r) : (u.value = "", g.value = "asc");
        }
      }, {
        flush: "post"
      }), L([u, g], ([e, r]) => {
        if (!xe.value || !n.sortStorageKey) return;
        const t = T(e);
        t && Oe({
          key: t,
          order: q(r)
        });
      }, {
        flush: "post"
      }), Ee({
        virtualizer: E,
        shouldVirtualize: Y,
        sortedData: w,
        resolveRowKey: x,
        tableWrapperEl: v
      }), (e, r) => N.value ? (i(), l("div", {
        key: 1,
        ref_key: "tableWrapperRef",
        ref: v,
        class: p(["table-wrapper", {
          "actions-expanded": k.value,
          "is-scrollable": se.value
        }])
      }, [o("table", xt, [o("thead", wt, [o("tr", null, [d.selectable ? (i(), l("th", St, [o("input", {
        type: "checkbox",
        class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
        checked: X.value,
        indeterminate: ye.value,
        "aria-label": D(z)("common.selectAll"),
        "data-test": "select-all",
        onChange: r[3] || (r[3] = t => be(t.target.checked))
      }, null, 40, Ct)])) : f("", !0), (i(!0), l(y, null, m(d.columns, (t, s) => (i(), l("th", {
        key: t.key,
        scope: "col",
        "aria-sort": t.sortable ? Be(t.key) : void 0,
        class: p(["sticky-header-cell py-2 text-left text-[11px] font-sans font-medium text-gray-500 dark:text-dark-400", F(), {
          "cursor-pointer hover:bg-gray-100 dark:hover:bg-dark-700": t.sortable
        }, pe(t, s), t.class]),
        onClick: a => t.sortable && Z(t.key),
        tabindex: t.sortable ? 0 : void 0,
        onKeydown: [_e(O(a => t.sortable && Z(t.key), ["prevent"]), ["enter"]), _e(O(a => t.sortable && Z(t.key), ["prevent"]), ["space"])]
      }, [o("div", {
        class: p(["flex items-center space-x-1", Te(t)])
      }, [_(e.$slots, `header-${t.key}`, {
        column: t,
        sortKey: u.value,
        sortOrder: g.value
      }, () => [o("span", null, h(t.label), 1)], !0), t.sortable ? (i(), l("span", _t, [(i(), l("svg", {
        class: p(["h-2.5 w-2.5", ne(t.key, "asc")]),
        fill: "currentColor",
        viewBox: "0 0 10 10"
      }, [...(r[7] || (r[7] = [o("path", {
        d: "M5 2L1.5 6.5h7L5 2z"
      }, null, -1)]))], 2)), (i(), l("svg", {
        class: p(["-mt-0.5 h-2.5 w-2.5", ne(t.key, "desc")]),
        fill: "currentColor",
        viewBox: "0 0 10 10"
      }, [...(r[8] || (r[8] = [o("path", {
        d: "M5 8L1.5 3.5h7L5 8z"
      }, null, -1)]))], 2))])) : f("", !0)], 2)], 42, Kt))), 128))])]), o("tbody", zt, [d.loading ? (i(), l(y, {
        key: 0
      }, m(5, t => o("tr", {
        key: t
      }, [d.selectable ? (i(), l("td", Rt, [...(r[9] || (r[9] = [o("div", {
        class: "mx-auto h-4 w-4 animate-pulse rounded bg-gray-200 dark:bg-dark-700"
      }, null, -1)]))])) : f("", !0), (i(!0), l(y, null, m(d.columns, s => (i(), l("td", {
        key: s.key,
        class: p(["whitespace-nowrap py-2", F()])
      }, [...(r[10] || (r[10] = [o("div", {
        class: "animate-pulse"
      }, [o("div", {
        class: "h-4 w-3/4 rounded bg-gray-200 dark:bg-dark-700"
      })], -1)]))], 2))), 128))])), 64)) : !d.data || d.data.length === 0 ? (i(), l("tr", Et, [o("td", {
        colspan: G.value,
        class: p(["py-12 text-center text-gray-500 dark:text-dark-400", F()])
      }, [_(e.$slots, "empty", {}, () => [o("div", Lt, [Ke(ze, {
        name: "inbox",
        size: "xl",
        class: "mb-4 h-12 w-12 text-gray-400 dark:text-dark-500"
      }), o("p", Nt, h(D(z)("empty.noData")), 1)])], !0)], 10, $t)])) : (i(), l(y, {
        key: 2
      }, [ge.value > 0 ? (i(), l("tr", Vt, [o("td", {
        colspan: G.value,
        style: Ce({
          height: ge.value + "px",
          padding: 0,
          border: "none"
        })
      }, null, 12, At)])) : f("", !0), (i(!0), l(y, null, m(He.value, t => (i(), l("tr", {
        key: x(t.row, t.index),
        "data-row-id": x(t.row, t.index),
        "data-index": t.index,
        ref_for: !0,
        ref: t.measure ? We : void 0,
        class: p(["hover:bg-gray-50 dark:hover:bg-dark-800", {
          "cursor-pointer": d.clickableRows,
          "bg-primary-50/40 dark:bg-primary-900/10": d.selectable && W(t.row, t.index)
        }]),
        onClick: s => d.clickableRows && V("rowClick", t.row)
      }, [d.selectable ? (i(), l("td", Dt, [o("input", {
        type: "checkbox",
        class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
        checked: W(t.row, t.index),
        "aria-label": fe(t.row, t.index),
        "data-test": "select-row",
        onClick: r[4] || (r[4] = O(() => {}, ["stop"])),
        onChange: s => ve(t.row, t.index, s.target.checked)
      }, null, 40, Ot)])) : f("", !0), (i(!0), l(y, null, m(d.columns, (s, a) => (i(), l("td", {
        key: s.key,
        class: p(["whitespace-nowrap py-2 text-[12px] text-gray-900 dark:text-gray-100", F(), pe(s, a), s.class])
      }, [_(e.$slots, `cell-${s.key}`, {
        row: t.row,
        value: t.row[s.key],
        expanded: k.value
      }, () => [re(h(s.formatter ? s.formatter(t.row[s.key], t.row) : t.row[s.key]), 1)], !0)], 2))), 128))], 10, It))), 128)), me.value > 0 ? (i(), l("tr", Bt, [o("td", {
        colspan: G.value,
        style: Ce({
          height: me.value + "px",
          padding: 0,
          border: "none"
        })
      }, null, 12, Tt)])) : f("", !0)], 64))])])], 2)) : (i(), l("div", Ye, [d.loading ? (i(), l(y, {
        key: 0
      }, m(5, t => o("div", {
        key: t,
        class: "rounded border border-gray-200 bg-white p-3 dark:border-dark-700 dark:bg-dark-900"
      }, [o("div", et, [(i(!0), l(y, null, m(j.value, s => (i(), l("div", {
        key: s.key,
        class: "flex justify-between"
      }, [...(r[5] || (r[5] = [o("div", {
        class: "h-4 w-20 animate-pulse rounded bg-gray-200 dark:bg-dark-700"
      }, null, -1), o("div", {
        class: "h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-dark-700"
      }, null, -1)]))]))), 128)), he.value ? (i(), l("div", tt, [...(r[6] || (r[6] = [o("div", {
        class: "h-8 w-full animate-pulse rounded bg-gray-200 dark:bg-dark-700"
      }, null, -1)]))])) : f("", !0)])])), 64)) : !d.data || d.data.length === 0 ? (i(), l("div", rt, [_(e.$slots, "empty", {}, () => [o("div", st, [Ke(ze, {
        name: "inbox",
        size: "xl",
        class: "mb-4 h-12 w-12 text-gray-400 dark:text-dark-500"
      }), o("p", at, h(D(z)("empty.noData")), 1)])], !0)])) : (i(), l(y, {
        key: 2
      }, [d.selectable ? (i(), l("div", nt, [o("label", lt, [o("input", {
        type: "checkbox",
        class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
        checked: X.value,
        indeterminate: ye.value,
        "data-test": "select-all-mobile",
        onChange: r[0] || (r[0] = t => be(t.target.checked))
      }, null, 40, ot), o("span", null, h(D(z)("common.selectAll")), 1)])])) : f("", !0), (i(!0), l(y, null, m(w.value, (t, s) => (i(), l("div", {
        key: x(t, s),
        class: p(["rounded border border-gray-200 bg-white p-3 dark:border-dark-700 dark:bg-dark-900", {
          "cursor-pointer": d.clickableRows,
          "border-primary-300 bg-primary-50/40 dark:border-primary-700 dark:bg-primary-900/10": d.selectable && W(t, s)
        }]),
        onClick: a => d.clickableRows && V("rowClick", t)
      }, [o("div", dt, [d.selectable ? (i(), l("div", ct, [o("input", {
        type: "checkbox",
        class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
        checked: W(t, s),
        "aria-label": fe(t, s),
        "data-test": "select-row",
        onClick: r[1] || (r[1] = O(() => {}, ["stop"])),
        onChange: a => ve(t, s, a.target.checked)
      }, null, 40, ut)])) : f("", !0), (i(!0), l(y, null, m(Pe.value, a => (i(), l("div", {
        key: a.key,
        "data-field": a.key,
        class: "flex min-w-0 items-start justify-between gap-4"
      }, [o("span", kt, h(a.label), 1), o("div", ft, [_(e.$slots, `cell-${a.key}`, {
        row: t,
        value: t[a.key],
        expanded: k.value
      }, () => [re(h(a.formatter ? a.formatter(t[a.key], t) : t[a.key]), 1)], !0)])], 8, yt))), 128)), ce.value.length ? (i(), l("details", {
        key: 1,
        class: "border-t border-gray-200 pt-2 dark:border-dark-700",
        onClick: r[2] || (r[2] = O(() => {}, ["stop"]))
      }, [o("summary", vt, h(D(z)("common.viewDetails")), 1), o("div", bt, [(i(!0), l(y, null, m(ce.value, a => (i(), l("div", {
        key: a.key,
        "data-field": a.key,
        class: "flex min-w-0 items-start justify-between gap-3"
      }, [o("span", mt, h(a.label), 1), o("div", ht, [_(e.$slots, `cell-${a.key}`, {
        row: t,
        value: t[a.key],
        expanded: k.value
      }, () => [re(h(a.formatter ? a.formatter(t[a.key], t) : t[a.key]), 1)], !0)])], 8, gt))), 128))])])) : f("", !0), he.value ? (i(), l("div", pt, [_(e.$slots, "cell-actions", {
        row: t,
        value: t.actions,
        expanded: k.value
      }, void 0, !0)])) : f("", !0)])], 10, it))), 128))], 64))]));
    }
  }),
  Ht = Ue(jt, [["__scopeId", "data-v-ad759d94"]]);
export { Ht as D };
