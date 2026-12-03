import { m as Kt, q as Xe, a as Gt, _ as Be, as as jt, af as Ht, X as Wt } from "./index-BTWvRt85.js";
import { _ as Xt, k as Ne } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { g as Yt, u as G } from "./usage-BN25DJCt.js";
import { u as Jt } from "./groups-BD01-wNu.js";
import { P as Ye } from "./Pagination-DZro0usr.js";
import { S as R } from "./Select-Cc9QzODT.js";
import { D as Zt } from "./DateRangePicker-BjHyxIR4.js";
import { _ as Qt, a as ea, b as ta, g as aa, c as sa, r as la, d as oa } from "./GroupDistributionChart.vue_vue_type_script_setup_true_lang-Bo81HT9u.js";
import { a as ra } from "./ModelDistributionChart.vue_vue_type_script_setup_true_lang-A7QzygIc.js";
import { _ as na } from "./EndpointDistributionChart.vue_vue_type_script_setup_true_lang-Ca82HStm.js";
import { _ as ia } from "./TokenUsageTrend.vue_vue_type_script_setup_true_lang-f-dJzewU.js";
import { d as _e, w as Je, C as j, u as n, K as w, y as d, D as T, r as i, A as a, E as o, z as Y, B as u, l as c, W as ua, c as p, p as oe, o as da, a as ca, F as Ke, P as ma } from "./vendor-vue-mZacBF33.js";
import { D as ga } from "./DataTable-CubB2AM0.js";
import { _ as pa } from "./EmptyState.vue_vue_type_script_setup_true_lang-DN9SkiJj.js";
import { u as ye } from "./vendor-i18n-1r-cM2kS.js";
import { _ as va, a as _a, s as ya, n as fa, r as ba, b as ka, m as ha, C as xa } from "./errorBadges-D1JwYEWI.js";
import { g as wa } from "./usePersistedPageSize-x0WpaIWh.js";
import "./vendor-misc-CMkc2-zc.js"; /* empty css                                                                  */
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
import "./usageCosts-BmMZdH4W.js";
import "./usagePricing-EFfMOfrW.js";
import "./pricing-BBOTC-sZ.js";
import "./vendor-chart-Epv1-fSD.js";
import "./LoadingSpinner-QBNI-TwV.js"; /* empty css                                                                       */
const Sa = {
    key: 0,
    class: "flex justify-center py-10"
  },
  Ca = {
    key: 1,
    class: "py-8 text-center text-sm text-red-500"
  },
  $a = {
    key: 2,
    class: "space-y-4 text-sm"
  },
  Ea = {
    class: "grid grid-cols-2 gap-x-6 gap-y-3"
  },
  Da = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Ta = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100"
  },
  Va = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Ra = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100"
  },
  Ma = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Ua = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100"
  },
  Fa = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  qa = {
    class: "mt-0.5"
  },
  Ia = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Oa = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100"
  },
  La = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Pa = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100"
  },
  Aa = {
    key: 0
  },
  za = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Ba = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100"
  },
  Na = {
    key: 0
  },
  Ka = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Ga = {
    class: "mt-0.5 text-gray-900 dark:text-dark-100 break-all"
  },
  ja = {
    key: 1
  },
  Ha = {
    class: "font-medium text-gray-500 dark:text-dark-400"
  },
  Wa = {
    class: "mt-1 overflow-auto max-h-[40vh] whitespace-pre-wrap break-all rounded-lg bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-700 p-3 text-xs text-gray-800 dark:text-dark-200"
  },
  Xa = _e({
    __name: "UserErrorDetailModal",
    props: {
      show: {
        type: Boolean
      },
      errorId: {}
    },
    emits: ["update:show"],
    setup(V, {
      emit: s
    }) {
      const k = V,
        B = s,
        {
          t: h
        } = ye(),
        m = i(!1),
        M = i(!1),
        v = i(null);
      let $ = 0;
      Je(() => [k.show, k.errorId], ([x, b], y, g) => {
        g(() => {
          $++;
        }), x && b != null ? q(b) : x || (v.value = null, M.value = !1);
      });
      async function q(x) {
        const b = ++$;
        m.value = !0, M.value = !1, v.value = null;
        try {
          const y = await Yt(x);
          b === $ && (v.value = y);
        } catch (y) {
          if (b !== $) return;
          console.error("[UserErrorDetailModal] Failed to load error detail:", y), M.value = !0;
        } finally {
          b === $ && (m.value = !1);
        }
      }
      function O(x) {
        return x >= 500 ? "badge-danger" : x === 429 ? "badge-warning" : "badge-gray";
      }
      return (x, b) => (u(), j(Kt, {
        show: V.show,
        title: n(h)("usage.errors.detail.title"),
        width: "wide",
        onClose: b[0] || (b[0] = y => B("update:show", !1))
      }, {
        default: w(() => [m.value ? (u(), d("div", Sa, [...(b[1] || (b[1] = [a("svg", {
          class: "h-7 w-7 animate-spin text-primary-500",
          fill: "none",
          viewBox: "0 0 24 24"
        }, [a("circle", {
          class: "opacity-25",
          cx: "12",
          cy: "12",
          r: "10",
          stroke: "currentColor",
          "stroke-width": "4"
        }), a("path", {
          class: "opacity-75",
          fill: "currentColor",
          d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        })], -1)]))])) : M.value ? (u(), d("div", Ca, o(n(h)("usage.errors.detail.loadFailed")), 1)) : v.value ? (u(), d("div", $a, [a("div", Ea, [a("div", null, [a("span", Da, o(n(h)("usage.errors.time")), 1), a("p", Ta, o(n(Xe)(v.value.created_at)), 1)]), a("div", null, [a("span", Va, o(n(h)("usage.errors.model")), 1), a("p", Ra, o(v.value.model || "-"), 1)]), a("div", null, [a("span", Ma, o(n(h)("usage.errors.endpoint")), 1), a("p", Ua, o(v.value.inbound_endpoint || "-"), 1)]), a("div", null, [a("span", Fa, o(n(h)("usage.errors.status")), 1), a("p", qa, [a("span", {
          class: Y(["badge", O(v.value.status_code)])
        }, o(v.value.status_code || "-"), 3)])]), a("div", null, [a("span", Ia, o(n(h)("usage.errors.category")), 1), a("p", Oa, o(n(h)("usage.errors.categories." + v.value.category)), 1)]), a("div", null, [a("span", La, o(n(h)("usage.errors.platform")), 1), a("p", Pa, o(v.value.platform || "-"), 1)]), v.value.upstream_status_code != null ? (u(), d("div", Aa, [a("span", za, o(n(h)("usage.errors.detail.upstreamStatus")), 1), a("p", Ba, o(v.value.upstream_status_code), 1)])) : T("", !0)]), v.value.message ? (u(), d("div", Na, [a("span", Ka, o(n(h)("usage.errors.message")), 1), a("p", Ga, o(v.value.message), 1)])) : T("", !0), v.value.error_body ? (u(), d("div", ja, [a("span", Ha, o(n(h)("usage.errors.detail.responseBody")), 1), a("pre", Wa, o(v.value.error_body), 1)])) : T("", !0)])) : T("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  Ya = {
    class: "flex min-h-0 flex-1 flex-col"
  },
  Ja = {
    class: "card flex min-h-0 flex-1 flex-col overflow-hidden"
  },
  Za = {
    key: 0,
    class: "text-sm font-medium text-gray-900 dark:text-white"
  },
  Qa = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  es = {
    class: "text-sm"
  },
  ts = {
    class: "text-gray-900 dark:text-white"
  },
  as = {
    key: 0,
    class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
  },
  ss = {
    class: "max-w-[320px] text-xs"
  },
  ls = {
    class: "break-all text-gray-700 dark:text-gray-300"
  },
  os = {
    class: "font-medium text-gray-500 dark:text-gray-400"
  },
  rs = {
    class: "ml-1"
  },
  ns = {
    class: "text-sm text-gray-900 dark:text-white"
  },
  is = ["title"],
  us = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  ds = {
    key: 0,
    class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
  },
  cs = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  ms = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  gs = {
    class: "text-sm text-gray-900 dark:text-white"
  },
  ps = {
    key: 0
  },
  vs = {
    class: "text-sm font-mono text-gray-600 dark:text-gray-400"
  },
  _s = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  ys = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  fs = ["title"],
  bs = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  ks = {
    class: "flex-shrink-0"
  },
  hs = _e({
    __name: "UserErrorRequestsTable",
    props: {
      rows: {},
      total: {},
      loading: {
        type: Boolean
      },
      page: {},
      pageSize: {},
      visibleColumnKeys: {}
    },
    emits: ["update:page", "update:pageSize", "ipGeoBatchFailed", "sort"],
    setup(V, {
      emit: s
    }) {
      const k = V,
        B = s;
      function h(y, g) {
        B("sort", ha(y), g);
      }
      const {
          t: m
        } = ye(),
        M = p(() => [{
          key: "key_name",
          label: m("usage.errors.keyName")
        }, {
          key: "model",
          label: m("usage.errors.model"),
          sortable: !0
        }, {
          key: "endpoint",
          label: m("usage.errors.endpoint")
        }, {
          key: "client_ip",
          label: "IP"
        }, {
          key: "group",
          label: m("admin.usage.group")
        }, {
          key: "type",
          label: m("usage.type")
        }, {
          key: "platform",
          label: m("usage.errors.platform")
        }, {
          key: "category",
          label: m("usage.errors.category")
        }, {
          key: "status",
          label: m("usage.errors.status"),
          sortable: !0
        }, {
          key: "message",
          label: m("usage.errors.message")
        }, {
          key: "created_at",
          label: m("usage.errors.time"),
          sortable: !0
        }, {
          key: "user_agent",
          label: m("usage.userAgent")
        }]),
        v = p(() => k.visibleColumnKeys ? M.value.filter(y => k.visibleColumnKeys.includes(y.key)) : M.value);
      function $(y) {
        const g = fa(y.request_type, y.stream);
        return g ? {
          label: m(ka(g)),
          className: ba(g)
        } : null;
      }
      const q = i(!1),
        O = i(null);
      function x(y) {
        O.value = y, q.value = !0;
      }
      const b = ya;
      return (y, g) => (u(), d("div", Ya, [a("div", Ja, [c(va, {
        ips: V.rows.map(r => r.client_ip),
        onFailed: g[0] || (g[0] = r => B("ipGeoBatchFailed"))
      }, null, 8, ["ips"]), c(ga, {
        columns: v.value,
        data: V.rows,
        loading: V.loading,
        "clickable-rows": "",
        "server-side-sort": "",
        "default-sort-key": "created_at",
        "default-sort-order": "desc",
        onSort: h,
        onRowClick: g[2] || (g[2] = r => x(r.id))
      }, {
        "cell-model": w(({
          row: r
        }) => [r.model ? (u(), d("span", Za, o(r.model), 1)) : (u(), d("span", Qa, "-"))]),
        "cell-key_name": w(({
          row: r
        }) => [a("div", es, [a("span", ts, o(r.key_name || "-"), 1), r.key_deleted ? (u(), d("span", as, o(n(m)("usage.errors.keyDeleted")), 1)) : T("", !0)])]),
        "cell-endpoint": w(({
          row: r
        }) => {
          var L;
          return [a("div", ss, [a("div", ls, [a("span", os, o(n(m)("usage.inbound")) + ":", 1), a("span", rs, o(((L = r.inbound_endpoint) == null ? void 0 : L.trim()) || "-"), 1)])])];
        }),
        "cell-status": w(({
          row: r
        }) => [a("span", {
          class: Y(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", n(b)(r.status_code)])
        }, o(r.status_code || "-"), 3)]),
        "cell-category": w(({
          row: r
        }) => [a("span", ns, o(n(m)("usage.errors.categories." + r.category)), 1)]),
        "cell-message": w(({
          row: r
        }) => [r.message ? (u(), d("span", {
          key: 0,
          class: "block max-w-[280px] truncate text-sm text-gray-600 dark:text-gray-400",
          title: r.message
        }, o(r.message), 9, is)) : (u(), d("span", us, "-"))]),
        "cell-group": w(({
          row: r
        }) => [r.group_name ? (u(), d("span", ds, o(r.group_name), 1)) : (u(), d("span", cs, "-"))]),
        "cell-type": w(({
          row: r
        }) => [$(r) ? (u(), d("span", {
          key: 0,
          class: Y(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", $(r).className])
        }, o($(r).label), 3)) : (u(), d("span", ms, "-"))]),
        "cell-platform": w(({
          row: r
        }) => [a("span", gs, o(r.platform || "-"), 1)]),
        "cell-client_ip": w(({
          row: r
        }) => [a("div", {
          onClick: g[1] || (g[1] = ua(() => {}, ["stop"]))
        }, [r.client_ip ? (u(), d("div", ps, [a("span", vs, o(r.client_ip), 1), c(_a, {
          ip: r.client_ip
        }, null, 8, ["ip"])])) : (u(), d("span", _s, "-"))])]),
        "cell-created_at": w(({
          row: r
        }) => [a("span", ys, o(n(Xe)(r.created_at)), 1)]),
        "cell-user_agent": w(({
          row: r
        }) => [r.user_agent ? (u(), d("span", {
          key: 0,
          class: "block max-w-[320px] truncate text-sm text-gray-600 dark:text-gray-400",
          title: r.user_agent
        }, o(r.user_agent), 9, fs)) : (u(), d("span", bs, "-"))]),
        empty: w(() => [c(pa, {
          message: n(m)("usage.errors.empty")
        }, null, 8, ["message"])]),
        _: 1
      }, 8, ["columns", "data", "loading"])]), a("div", ks, [V.total > 0 ? (u(), j(Ye, {
        key: 0,
        page: V.page,
        "page-size": V.pageSize,
        total: V.total,
        "onUpdate:page": g[3] || (g[3] = r => y.$emit("update:page", r)),
        "onUpdate:pageSize": g[4] || (g[4] = r => y.$emit("update:pageSize", r))
      }, null, 8, ["page", "page-size", "total"])) : T("", !0)]), c(Xa, {
        show: q.value,
        "onUpdate:show": g[5] || (g[5] = r => q.value = r),
        "error-id": O.value
      }, null, 8, ["show", "error-id"])]));
    }
  }),
  xs = {
    class: "space-y-6"
  },
  ws = {
    class: "space-y-4"
  },
  Ss = {
    class: "card p-4"
  },
  Cs = {
    class: "flex flex-wrap items-center gap-4"
  },
  $s = {
    class: "flex items-center gap-2"
  },
  Es = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Ds = {
    class: "ml-auto flex items-center gap-2"
  },
  Ts = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Vs = {
    class: "w-28"
  },
  Rs = {
    class: "grid grid-cols-1 gap-6 lg:grid-cols-2"
  },
  Ms = {
    class: "grid grid-cols-1 gap-6 lg:grid-cols-2"
  },
  Us = {
    class: "card p-6"
  },
  Fs = {
    class: "flex flex-wrap items-end justify-between gap-4"
  },
  qs = {
    key: 0,
    class: "flex flex-1 flex-wrap items-end gap-4"
  },
  Is = {
    class: "w-full sm:w-auto sm:min-w-[220px]"
  },
  Os = {
    class: "input-label"
  },
  Ls = {
    class: "w-full sm:w-auto sm:min-w-[220px]"
  },
  Ps = {
    class: "input-label"
  },
  As = {
    class: "w-full sm:w-auto sm:min-w-[200px]"
  },
  zs = {
    class: "input-label"
  },
  Bs = {
    class: "w-full sm:w-auto sm:min-w-[180px]"
  },
  Ns = {
    class: "input-label"
  },
  Ks = {
    key: 1,
    class: "flex flex-1 flex-wrap items-end gap-4"
  },
  Gs = {
    class: "w-full sm:w-auto sm:min-w-[220px]"
  },
  js = {
    class: "input-label"
  },
  Hs = {
    class: "w-full sm:w-auto sm:min-w-[220px]"
  },
  Ws = {
    class: "input-label"
  },
  Xs = {
    class: "w-full sm:w-auto sm:min-w-[200px]"
  },
  Ys = {
    class: "input-label"
  },
  Js = {
    class: "w-full sm:w-auto sm:min-w-[180px]"
  },
  Zs = {
    class: "input-label"
  },
  Qs = {
    class: "w-full sm:w-auto sm:min-w-[180px]"
  },
  el = {
    class: "input-label"
  },
  tl = {
    key: 0,
    class: "w-full sm:w-auto sm:min-w-[200px]"
  },
  al = {
    class: "input-label"
  },
  sl = {
    class: "w-full sm:w-auto sm:min-w-[200px]"
  },
  ll = {
    class: "input-label"
  },
  ol = {
    class: "flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto"
  },
  rl = ["disabled"],
  nl = ["title"],
  il = {
    class: "hidden md:inline"
  },
  ul = {
    key: 0,
    class: "absolute right-0 top-full z-50 mt-1 max-h-80 w-48 overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  dl = ["data-testid", "onClick"],
  cl = ["disabled"],
  ml = {
    key: 0,
    class: "flex gap-2 border-b border-gray-200 dark:border-dark-700"
  },
  Ge = 1e3,
  gl = 3,
  je = 60,
  He = "user-usage-hidden-columns",
  We = "user-usage-error-hidden-columns",
  Bl = _e({
    __name: "UsageView",
    setup(V) {
      const {
          t: s
        } = ye(),
        k = Gt(),
        B = i(null),
        h = i([]),
        m = i([]),
        M = i([]),
        v = i([]),
        $ = i([]),
        q = i([]),
        O = i([]),
        x = i(!1),
        b = i(!1),
        y = i(!1),
        g = i(!1),
        r = i(!1),
        L = i([]),
        J = i(!1),
        N = i(1),
        re = i(20),
        fe = i("created_at"),
        be = i("desc"),
        ne = i(0),
        E = i({
          model: "",
          category: "",
          api_key_id: null,
          status_code: null
        }),
        Ze = p(() => [{
          value: null,
          label: s("usage.errors.allKeys")
        }, ...de.value.map(e => ({
          value: e.id,
          label: e.name
        }))]),
        Qe = p(() => {
          const e = new Set(),
            t = [];
          for (const l of L.value) l.model && !e.has(l.model) && (e.add(l.model), t.push({
            value: l.model,
            label: l.model
          }));
          return t;
        }),
        et = ["auth", "rate_limit", "quota", "invalid_request", "service_unavailable", "upstream", "internal", "cyber"],
        tt = p(() => [{
          value: "",
          label: s("usage.errors.allCategories")
        }, ...et.map(e => ({
          value: e,
          label: s("usage.errors.categories." + e)
        }))]),
        at = p(() => [{
          value: null,
          label: s("usage.errors.allStatuses")
        }, ...xa.map(e => ({
          value: e,
          label: String(e)
        }))]),
        H = () => {
          N.value = 1, K();
        };
      let P = null,
        Z = 0,
        Q = 0,
        ee = 0;
      const ke = e => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`,
        he = () => {
          const e = new Date(),
            t = new Date(e.getTime() - 24 * 60 * 60 * 1e3);
          return {
            start: ke(t),
            end: ke(e)
          };
        },
        ie = (e, t) => {
          const l = new Date(`${e}T00:00:00`).getTime(),
            D = new Date(`${t}T00:00:00`).getTime();
          return Math.ceil((D - l) / (1e3 * 60 * 60 * 24)) <= 1 ? "hour" : "day";
        },
        xe = he(),
        U = i(xe.start),
        F = i(xe.end),
        W = i(ie(U.value, F.value)),
        we = i("tokens"),
        Se = i("tokens"),
        Ce = i("tokens"),
        ue = i("inbound"),
        S = i("usage"),
        $e = p(() => {
          var e;
          return ((e = k.cachedPublicSettings) == null ? void 0 : e.allow_user_view_error_requests) ?? !1;
        }),
        f = i({
          start_date: U.value,
          end_date: F.value,
          request_type: void 0,
          native_compaction_v2: null,
          billing_type: null,
          billing_mode: null
        }),
        C = oe({
          page: 1,
          page_size: wa(),
          total: 0
        }),
        te = oe({
          sort_by: "created_at",
          sort_order: "desc"
        }),
        st = p(() => [{
          value: "day",
          label: s("admin.dashboard.day")
        }, {
          value: "hour",
          label: s("admin.dashboard.hour")
        }]),
        lt = p(() => [{
          value: null,
          label: s("admin.usage.allTypes")
        }, {
          value: "ws_v2",
          label: s("usage.ws")
        }, {
          value: "live",
          label: s("usage.live")
        }, {
          value: "stream",
          label: s("usage.stream")
        }, {
          value: "sync",
          label: s("usage.sync")
        }]),
        ot = p(() => [{
          value: null,
          label: s("usage.allCompactionTypes")
        }, {
          value: !0,
          label: s("usage.compactionOnly")
        }]),
        rt = p(() => Ht(k.cachedPublicSettings, Wt.subscription)),
        nt = p(() => [{
          value: null,
          label: s("admin.usage.allBillingTypes")
        }, {
          value: 0,
          label: s("admin.usage.billingTypeBalance")
        }, {
          value: 1,
          label: s("admin.usage.billingTypeSubscription")
        }]),
        it = p(() => [{
          value: null,
          label: s("admin.usage.allBillingModes")
        }, {
          value: "token",
          label: s("admin.usage.billingModeToken")
        }, {
          value: "per_request",
          label: s("admin.usage.billingModePerRequest")
        }, {
          value: "image",
          label: s("admin.usage.billingModeImage")
        }, {
          value: "video",
          label: s("admin.usage.billingModeVideo")
        }]),
        de = i([]),
        Ee = i([]),
        ce = i([]),
        ut = p(() => [{
          value: null,
          label: s("usage.allApiKeys")
        }, ...de.value.map(e => ({
          value: e.id,
          label: e.name
        }))]),
        dt = p(() => [{
          value: null,
          label: s("admin.usage.allGroups")
        }, ...Ee.value.map(e => ({
          value: e.id,
          label: e.name
        }))]),
        ct = p(() => [{
          value: null,
          label: s("admin.usage.allModels")
        }, ...ce.value.map(e => ({
          value: e,
          label: e
        }))]),
        ae = p(() => {
          const e = f.value.request_type,
            t = e ? oa(e) : f.value.stream;
          return {
            ...f.value,
            start_date: U.value,
            end_date: F.value,
            stream: t === null ? void 0 : t
          };
        }),
        De = (e, t) => ({
          page: e,
          page_size: t,
          ...ae.value,
          sort_by: te.sort_by,
          sort_order: te.sort_order
        }),
        X = async () => {
          P == null || P.abort();
          const e = new AbortController();
          P = e, x.value = !0;
          try {
            const t = await G.query(De(C.page, C.page_size), {
              signal: e.signal
            });
            e.signal.aborted || (h.value = t.items, C.total = t.total);
          } catch (t) {
            (t == null ? void 0 : t.name) !== "AbortError" && (t == null ? void 0 : t.code) !== "ERR_CANCELED" && k.showError(s("usage.failedToLoad"));
          } finally {
            P === e && (x.value = !1);
          }
        },
        Te = async () => {
          const e = ++Q;
          g.value = !0;
          try {
            const t = await G.getStats(ae.value);
            if (e !== Q) return;
            B.value = t, $.value = t.endpoints || [], q.value = [], O.value = [];
          } catch (t) {
            if (e !== Q) return;
            console.error("Failed to load usage stats:", t), $.value = [], q.value = [], O.value = [];
          } finally {
            e === Q && (g.value = !1);
          }
        },
        Ve = async () => {
          const e = ++ee;
          y.value = !0;
          try {
            const t = await G.getDashboardModels({
              ...ae.value,
              model_source: "requested"
            });
            if (e !== ee) return;
            M.value = t.models || [], mt(t.models || []);
          } catch (t) {
            if (e !== ee) return;
            console.error("Failed to load model stats:", t), M.value = [];
          } finally {
            e === ee && (y.value = !1);
          }
        },
        me = async () => {
          const e = ++Z;
          b.value = !0;
          try {
            const t = await G.getDashboardSnapshotV2({
              ...ae.value,
              granularity: W.value,
              include_trend: !0,
              include_model_stats: !1,
              include_group_stats: !0
            });
            if (e !== Z) return;
            m.value = t.trend || [], v.value = t.groups || [];
          } catch (t) {
            if (e !== Z) return;
            console.error("Failed to load chart data:", t), m.value = [], v.value = [];
          } finally {
            e === Z && (b.value = !1);
          }
        },
        mt = e => {
          const t = f.value.model,
            l = new Set(ce.value);
          e.forEach(D => {
            D.model && l.add(D.model);
          }), t && l.add(t), ce.value = Array.from(l).sort();
        },
        I = () => {
          C.page = 1, X(), Te(), Ve(), me(), Ot();
        },
        Re = () => {
          X(), Te(), Ve(), me(), S.value === "errors" && K();
        },
        gt = () => {
          const e = he();
          U.value = e.start, F.value = e.end, f.value = {
            start_date: e.start,
            end_date: e.end,
            request_type: void 0,
            native_compaction_v2: null,
            billing_type: null,
            billing_mode: null
          }, W.value = ie(e.start, e.end), I(), S.value === "errors" && (E.value = {
            model: "",
            category: "",
            api_key_id: null,
            status_code: null
          }, H());
        },
        pt = e => {
          U.value = e.startDate, F.value = e.endDate, f.value.start_date = e.startDate, f.value.end_date = e.endDate, W.value = ie(e.startDate, e.endDate), I();
        },
        vt = e => {
          C.page = e, X();
        },
        _t = e => {
          C.page_size = e, C.page = 1, X();
        },
        yt = (e, t) => {
          te.sort_by = e, te.sort_order = t, C.page = 1, X();
        },
        Me = () => {
          k.showError(s("usage.ipGeo.batchFailed"));
        },
        ft = e => {
          const t = la(e);
          return t === "cyber" ? "Cyber" : t === "live" ? "Live" : t === "ws_v2" ? "WS" : t === "stream" ? "Stream" : t === "sync" ? "Sync" : "Unknown";
        },
        bt = e => sa(e),
        Ue = e => {
          if (e == null) return "";
          const t = String(e),
            l = t.replace(/"/g, '""');
          return t === "-" ? t : /^[=+\-@\t\r]/.test(t) ? `"'${l}"` : /[,"\n\r]/.test(t) ? `"${l}"` : t;
        },
        kt = async e => {
          for (let t = 0;; t++) try {
            return await G.query(e);
          } catch (l) {
            if ((l == null ? void 0 : l.status) !== 429 || t >= gl) throw l;
            const D = Math.min(Math.max(l.retry_after_seconds ?? je, 1), je);
            k.showInfo(s("usage.exportRateLimited", {
              seconds: D
            })), await new Promise(pe => setTimeout(pe, D * 1e3));
          }
        },
        ht = async () => {
          if (C.total === 0) {
            k.showWarning(s("usage.noDataToExport"));
            return;
          }
          r.value = !0, k.showInfo(s("usage.preparingExport"));
          try {
            const e = [],
              t = De(1, Ge),
              l = Math.ceil(C.total / Ge);
            for (let _ = 1; _ <= l; _++) {
              const le = await kt({
                ...t,
                page: _
              });
              e.push(...le.items);
            }
            if (e.length === 0) {
              k.showWarning(s("usage.noDataToExport"));
              return;
            }
            const D = ["Time", "API Key Name", "Model", "Reasoning Effort", "Inbound Endpoint", "IP Address", "Type", "Billing Mode", "Input Tokens", "Output Tokens", "Cache Read Tokens", "Cache Creation Tokens", "Rate Multiplier", "Billed Cost", "Original Cost", "First Token (ms)", "Duration (ms)"],
              pe = e.map(_ => {
                var le;
                return [_.created_at, ((le = _.api_key) == null ? void 0 : le.name) || "", _.model, jt(_.reasoning_effort), _.inbound_endpoint || "", _.ip_address || "", ft(_), aa(bt(_), s), _.input_tokens, _.output_tokens, _.cache_read_tokens, _.cache_creation_tokens, _.rate_multiplier, _.actual_cost.toFixed(8), _.total_cost.toFixed(8), _.first_token_ms ?? "", _.duration_ms ?? ""].map(Ue);
              }),
              Bt = [D.map(Ue).join(","), ...pe.map(_ => _.join(","))].join(`
`),
              Nt = new Blob(["\uFEFF" + Bt], {
                type: "text/csv;charset=utf-8;"
              }),
              ze = window.URL.createObjectURL(Nt),
              ve = document.createElement("a");
            ve.href = ze, ve.download = `usage_${t.start_date}_to_${t.end_date}.csv`, ve.click(), window.URL.revokeObjectURL(ze), k.showSuccess(s("usage.exportSuccess"));
          } catch (e) {
            console.error("CSV Export failed:", e), k.showError(s("usage.exportFailed"));
          } finally {
            r.value = !1;
          }
        },
        Fe = ["created_at"],
        qe = ["user_agent"],
        Ie = p(() => [{
          key: "api_key",
          label: s("usage.apiKeyFilter"),
          sortable: !1
        }, {
          key: "model",
          label: s("usage.model"),
          sortable: !0
        }, {
          key: "reasoning_effort",
          label: s("usage.reasoningEffort"),
          sortable: !1
        }, {
          key: "endpoint",
          label: s("usage.endpoint"),
          sortable: !1
        }, {
          key: "ip_address",
          label: "IP",
          sortable: !1
        }, {
          key: "group",
          label: s("admin.usage.group"),
          sortable: !1
        }, {
          key: "stream",
          label: s("usage.type"),
          sortable: !1
        }, {
          key: "billing_mode",
          label: s("admin.usage.billingMode"),
          sortable: !1
        }, {
          key: "tokens",
          label: s("usage.tokens"),
          sortable: !1
        }, {
          key: "cost",
          label: s("usage.cost"),
          sortable: !1
        }, {
          key: "latency",
          label: s("usage.latency"),
          sortable: !1
        }, {
          key: "created_at",
          label: s("usage.time"),
          sortable: !0
        }, {
          key: "user_agent",
          label: s("usage.userAgent"),
          sortable: !1
        }]),
        A = oe(new Set()),
        xt = p(() => Ie.value.filter(e => !Fe.includes(e.key))),
        wt = p(() => Ie.value.filter(e => Fe.includes(e.key) || !A.has(e.key))),
        St = e => !A.has(e),
        Ct = e => {
          A.has(e) ? A.delete(e) : A.add(e), localStorage.setItem(He, JSON.stringify([...A]));
        },
        $t = () => {
          try {
            const e = localStorage.getItem(He);
            (e ? JSON.parse(e) : qe).forEach(l => A.add(l));
          } catch {
            qe.forEach(e => A.add(e));
          }
        },
        Oe = ["status", "created_at"],
        Le = ["user_agent"],
        Pe = p(() => [{
          key: "key_name",
          label: s("usage.errors.keyName")
        }, {
          key: "model",
          label: s("usage.errors.model")
        }, {
          key: "endpoint",
          label: s("usage.errors.endpoint")
        }, {
          key: "client_ip",
          label: "IP"
        }, {
          key: "group",
          label: s("admin.usage.group")
        }, {
          key: "type",
          label: s("usage.type")
        }, {
          key: "platform",
          label: s("usage.errors.platform")
        }, {
          key: "category",
          label: s("usage.errors.category")
        }, {
          key: "status",
          label: s("usage.errors.status")
        }, {
          key: "message",
          label: s("usage.errors.message")
        }, {
          key: "created_at",
          label: s("usage.errors.time")
        }, {
          key: "user_agent",
          label: s("usage.userAgent")
        }]),
        z = oe(new Set()),
        Et = p(() => Pe.value.filter(e => !Oe.includes(e.key))),
        Dt = p(() => Pe.value.filter(e => Oe.includes(e.key) || !z.has(e.key)).map(e => e.key)),
        Tt = e => !z.has(e),
        Vt = e => {
          z.has(e) ? z.delete(e) : z.add(e), localStorage.setItem(We, JSON.stringify([...z]));
        },
        Rt = () => {
          try {
            const e = localStorage.getItem(We);
            (e ? JSON.parse(e) : Le).forEach(l => z.add(l));
          } catch {
            Le.forEach(e => z.add(e));
          }
        },
        Mt = p(() => S.value === "errors" ? Et.value : xt.value),
        Ut = e => S.value === "errors" ? Tt(e) : St(e),
        Ft = e => {
          S.value === "errors" ? Vt(e) : Ct(e);
        },
        se = i(!1),
        ge = i(null),
        Ae = e => {
          ge.value && !ge.value.contains(e.target) && (se.value = !1);
        },
        qt = async () => {
          const e = await Ne.list(1, 100),
            t = [...e.items];
          for (let l = 2; l <= e.pages && t.length > 0; l++) {
            const D = await Ne.list(l, 100);
            if (D.items.length === 0) break;
            t.push(...D.items);
          }
          return t;
        },
        It = async () => {
          try {
            const [e, t] = await Promise.all([qt(), Jt.getAvailable()]);
            de.value = e, Ee.value = t;
          } catch (e) {
            console.error("Failed to load usage filter options:", e);
          }
        },
        Ot = () => {
          N.value = 1, S.value === "errors" ? K() : (L.value = [], ne.value = 0);
        },
        K = async () => {
          J.value = !0;
          try {
            const e = await G.listMyErrorRequests({
              page: N.value,
              page_size: re.value,
              start_date: U.value,
              end_date: F.value,
              model: (E.value.model ?? "").trim() || void 0,
              category: E.value.category || void 0,
              api_key_id: E.value.api_key_id ?? void 0,
              status_code: E.value.status_code ?? void 0,
              sort_by: fe.value,
              sort_order: be.value
            });
            L.value = e.items, ne.value = e.total;
          } catch (e) {
            console.error("[UsageView] loadErrors failed:", e), k.showError(s("usage.errors.failedToLoad"));
          } finally {
            J.value = !1;
          }
        },
        Lt = (e, t) => {
          fe.value = e, be.value = t, N.value = 1, K();
        },
        Pt = e => {
          N.value = e, K();
        },
        At = e => {
          re.value = e, N.value = 1, K();
        },
        zt = () => {
          S.value = "errors", L.value.length === 0 && K();
        };
      return da(() => {
        $t(), Rt(), document.addEventListener("click", Ae), It(), Re();
      }), ca(() => {
        P == null || P.abort(), document.removeEventListener("click", Ae);
      }), Je(ue, () => {}), (e, t) => (u(), j(Xt, null, {
        default: w(() => [a("div", xs, [c(Qt, {
          stats: B.value,
          "show-account-cost": !1,
          "strike-standard-cost": !0
        }, null, 8, ["stats"]), a("div", ws, [a("div", Ss, [a("div", Cs, [a("div", $s, [a("span", Es, o(n(s)("admin.dashboard.timeRange")) + ":", 1), c(Zt, {
          "start-date": U.value,
          "onUpdate:startDate": t[0] || (t[0] = l => U.value = l),
          "end-date": F.value,
          "onUpdate:endDate": t[1] || (t[1] = l => F.value = l),
          onChange: pt
        }, null, 8, ["start-date", "end-date"])]), a("div", Ds, [a("span", Ts, o(n(s)("admin.dashboard.granularity")) + ":", 1), a("div", Vs, [c(R, {
          modelValue: W.value,
          "onUpdate:modelValue": t[2] || (t[2] = l => W.value = l),
          options: st.value,
          onChange: me
        }, null, 8, ["modelValue", "options"])])])])]), a("div", Rs, [c(ra, {
          metric: we.value,
          "onUpdate:metric": t[3] || (t[3] = l => we.value = l),
          "model-stats": M.value,
          loading: y.value,
          "show-source-toggle": !1,
          "show-metric-toggle": !0,
          "enable-breakdown": !1,
          "show-account-cost": !1,
          "start-date": U.value,
          "end-date": F.value
        }, null, 8, ["metric", "model-stats", "loading", "start-date", "end-date"]), c(ea, {
          metric: Se.value,
          "onUpdate:metric": t[4] || (t[4] = l => Se.value = l),
          "group-stats": v.value,
          loading: b.value,
          "show-metric-toggle": !0,
          "enable-breakdown": !1,
          "show-account-cost": !1,
          "start-date": U.value,
          "end-date": F.value
        }, null, 8, ["metric", "group-stats", "loading", "start-date", "end-date"])]), a("div", Ms, [c(na, {
          source: ue.value,
          "onUpdate:source": t[5] || (t[5] = l => ue.value = l),
          metric: Ce.value,
          "onUpdate:metric": t[6] || (t[6] = l => Ce.value = l),
          "endpoint-stats": $.value,
          "upstream-endpoint-stats": q.value,
          "endpoint-path-stats": O.value,
          loading: g.value,
          "show-source-toggle": !1,
          "show-metric-toggle": !0,
          "enable-breakdown": !1,
          "show-account-cost": !1,
          title: n(s)("usage.endpointDistribution"),
          "start-date": U.value,
          "end-date": F.value
        }, null, 8, ["source", "metric", "endpoint-stats", "upstream-endpoint-stats", "endpoint-path-stats", "loading", "title", "start-date", "end-date"]), c(ia, {
          "trend-data": m.value,
          loading: b.value
        }, null, 8, ["trend-data", "loading"])])]), a("div", Us, [a("div", Fs, [S.value === "errors" ? (u(), d("div", qs, [a("div", Is, [a("label", Os, o(n(s)("usage.errors.keyName")), 1), c(R, {
          modelValue: E.value.api_key_id,
          "onUpdate:modelValue": t[7] || (t[7] = l => E.value.api_key_id = l),
          options: Ze.value,
          onChange: H
        }, null, 8, ["modelValue", "options"])]), a("div", Ls, [a("label", Ps, o(n(s)("usage.errors.model")), 1), c(R, {
          modelValue: E.value.model,
          "onUpdate:modelValue": t[8] || (t[8] = l => E.value.model = l),
          options: Qe.value,
          searchable: "",
          creatable: "",
          clearable: "",
          placeholder: n(s)("usage.errors.modelPlaceholder"),
          onChange: H
        }, null, 8, ["modelValue", "options", "placeholder"])]), a("div", As, [a("label", zs, o(n(s)("usage.errors.category")), 1), c(R, {
          modelValue: E.value.category,
          "onUpdate:modelValue": t[9] || (t[9] = l => E.value.category = l),
          options: tt.value,
          onChange: H
        }, null, 8, ["modelValue", "options"])]), a("div", Bs, [a("label", Ns, o(n(s)("usage.errors.status")), 1), c(R, {
          modelValue: E.value.status_code,
          "onUpdate:modelValue": t[10] || (t[10] = l => E.value.status_code = l),
          options: at.value,
          onChange: H
        }, null, 8, ["modelValue", "options"])])])) : (u(), d("div", Ks, [a("div", Gs, [a("label", js, o(n(s)("usage.apiKeyFilter")), 1), c(R, {
          modelValue: f.value.api_key_id,
          "onUpdate:modelValue": t[11] || (t[11] = l => f.value.api_key_id = l),
          options: ut.value,
          onChange: I
        }, null, 8, ["modelValue", "options"])]), a("div", Hs, [a("label", Ws, o(n(s)("usage.model")), 1), c(R, {
          modelValue: f.value.model,
          "onUpdate:modelValue": t[12] || (t[12] = l => f.value.model = l),
          options: ct.value,
          searchable: "",
          onChange: I
        }, null, 8, ["modelValue", "options"])]), a("div", Xs, [a("label", Ys, o(n(s)("admin.usage.group")), 1), c(R, {
          modelValue: f.value.group_id,
          "onUpdate:modelValue": t[13] || (t[13] = l => f.value.group_id = l),
          options: dt.value,
          searchable: "",
          onChange: I
        }, null, 8, ["modelValue", "options"])]), a("div", Js, [a("label", Zs, o(n(s)("usage.type")), 1), c(R, {
          modelValue: f.value.request_type,
          "onUpdate:modelValue": t[14] || (t[14] = l => f.value.request_type = l),
          options: lt.value,
          onChange: I
        }, null, 8, ["modelValue", "options"])]), a("div", Qs, [a("label", el, o(n(s)("usage.compactionFilter")), 1), c(R, {
          modelValue: f.value.native_compaction_v2,
          "onUpdate:modelValue": t[15] || (t[15] = l => f.value.native_compaction_v2 = l),
          options: ot.value,
          onChange: I
        }, null, 8, ["modelValue", "options"])]), rt.value ? (u(), d("div", tl, [a("label", al, o(n(s)("admin.usage.billingType")), 1), c(R, {
          modelValue: f.value.billing_type,
          "onUpdate:modelValue": t[16] || (t[16] = l => f.value.billing_type = l),
          options: nt.value,
          onChange: I
        }, null, 8, ["modelValue", "options"])])) : T("", !0), a("div", sl, [a("label", ll, o(n(s)("admin.usage.billingMode")), 1), c(R, {
          modelValue: f.value.billing_mode,
          "onUpdate:modelValue": t[17] || (t[17] = l => f.value.billing_mode = l),
          options: it.value,
          onChange: I
        }, null, 8, ["modelValue", "options"])])])), a("div", ol, [a("button", {
          type: "button",
          onClick: Re,
          disabled: S.value === "errors" ? J.value : x.value,
          class: "btn btn-secondary"
        }, o(n(s)("common.refresh")), 9, rl), a("button", {
          type: "button",
          onClick: gt,
          class: "btn btn-secondary"
        }, o(n(s)("common.reset")), 1), a("div", {
          class: "relative",
          ref_key: "columnDropdownRef",
          ref: ge
        }, [a("button", {
          type: "button",
          "data-testid": "usage-column-settings",
          onClick: t[18] || (t[18] = l => se.value = !se.value),
          class: "btn btn-secondary px-2 md:px-3",
          title: n(s)("admin.users.columnSettings")
        }, [c(Be, {
          name: "grid",
          size: "sm"
        }), a("span", il, o(n(s)("admin.users.columnSettings")), 1)], 8, nl), se.value ? (u(), d("div", ul, [(u(!0), d(Ke, null, ma(Mt.value, l => (u(), d("button", {
          key: l.key,
          type: "button",
          "data-testid": `usage-column-toggle-${l.key}`,
          onClick: D => Ft(l.key),
          class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
        }, [a("span", null, o(l.label), 1), Ut(l.key) ? (u(), j(Be, {
          key: 0,
          name: "check",
          size: "sm",
          class: "text-primary-500"
        })) : T("", !0)], 8, dl))), 128))])) : T("", !0)], 512), S.value !== "errors" ? (u(), d("button", {
          key: 0,
          type: "button",
          onClick: ht,
          disabled: r.value,
          class: "btn btn-primary"
        }, o(r.value ? n(s)("usage.exporting") : n(s)("usage.exportCsv")), 9, cl)) : T("", !0)])])]), $e.value ? (u(), d("div", ml, [a("button", {
          class: Y(["tab", {
            "tab-active": S.value === "usage"
          }]),
          onClick: t[19] || (t[19] = l => S.value = "usage")
        }, o(n(s)("usage.tabs.usage")), 3), a("button", {
          class: Y(["tab", {
            "tab-active": S.value === "errors"
          }]),
          onClick: zt
        }, o(n(s)("usage.tabs.errors")), 3)])) : T("", !0), S.value === "usage" ? (u(), d(Ke, {
          key: 1
        }, [c(ta, {
          data: h.value,
          loading: x.value,
          columns: wt.value,
          "server-side-sort": !0,
          "show-account-billing": !1,
          "show-upstream-endpoint": !1,
          "default-sort-key": "created_at",
          "default-sort-order": "desc",
          onSort: yt,
          onIpGeoBatchFailed: Me
        }, null, 8, ["data", "loading", "columns"]), C.total > 0 ? (u(), j(Ye, {
          key: 0,
          page: C.page,
          total: C.total,
          "page-size": C.page_size,
          "onUpdate:page": vt,
          "onUpdate:pageSize": _t
        }, null, 8, ["page", "total", "page-size"])) : T("", !0)], 64)) : $e.value ? (u(), j(hs, {
          key: 2,
          rows: L.value,
          total: ne.value,
          loading: J.value,
          page: N.value,
          "page-size": re.value,
          "visible-column-keys": Dt.value,
          onSort: Lt,
          "onUpdate:page": Pt,
          "onUpdate:pageSize": At,
          onIpGeoBatchFailed: Me
        }, null, 8, ["rows", "total", "loading", "page", "page-size", "visible-column-keys"])) : T("", !0)])]),
        _: 1
      }));
    }
  });
export { Bl as default };
