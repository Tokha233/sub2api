import { _ as V, a as $t, q as Ct, as as ye, aK as St, J as Tt } from "./index-BTWvRt85.js";
import { h as ee } from "./usageCosts-BmMZdH4W.js";
import { d as Se, y as c, A as e, l as B, E as t, u as s, D as g, c as M, B as r, F as z, C as Ze, z as T, r as j, K as S, W as Mt, G as U, P as pe, S as Ye, V as ve, n as Bt } from "./vendor-vue-mZacBF33.js";
import { u as Te } from "./vendor-i18n-1r-cM2kS.js";
import { f as be, a as Xe } from "./EndpointDistributionChart.vue_vue_type_script_setup_true_lang-Ca82HStm.js";
import { f as ge, p as me, b as Qe, a as zt, c as Lt } from "./usagePricing-EFfMOfrW.js";
import { D as jt } from "./DataTable-CubB2AM0.js";
import { _ as Ft } from "./EmptyState.vue_vue_type_script_setup_true_lang-DN9SkiJj.js";
import { a as Pt, f as It, g as Rt } from "./errorBadges-D1JwYEWI.js";
import { C as qt, A as Ot, c as wt, d as At, D as Dt } from "./vendor-chart-Epv1-fSD.js";
import { L as Et } from "./LoadingSpinner-QBNI-TwV.js";
import { _ as Nt } from "./ModelDistributionChart.vue_vue_type_script_setup_true_lang-A7QzygIc.js";
const Ut = {
    class: "grid grid-cols-2 gap-4 lg:grid-cols-4"
  },
  Vt = {
    class: "card p-4 flex items-center gap-3"
  },
  Gt = {
    class: "rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30 text-blue-600"
  },
  Kt = {
    class: "text-xs font-medium text-gray-500"
  },
  Ht = {
    class: "text-xl font-bold"
  },
  Wt = {
    class: "text-xs text-gray-400"
  },
  Zt = {
    class: "card p-4 flex items-center gap-3"
  },
  Yt = {
    class: "text-xs font-medium text-gray-500"
  },
  Xt = {
    class: "text-xl font-bold"
  },
  Qt = {
    class: "flex flex-wrap items-center gap-x-1 text-xs text-gray-500"
  },
  Jt = {
    class: "group relative inline-flex cursor-help items-center gap-0.5",
    tabindex: "0"
  },
  es = {
    class: "pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden w-56 -translate-x-1/2 rounded-lg border border-gray-200 bg-white p-3 text-left text-xs text-gray-700 shadow-lg group-hover:block group-focus:block dark:border-dark-600 dark:bg-dark-800 dark:text-dark-200"
  },
  ts = {
    class: "mb-2 block font-medium text-gray-900 dark:text-white"
  },
  ss = {
    class: "flex items-center justify-between gap-3"
  },
  as = {
    class: "tabular-nums"
  },
  ns = {
    class: "mt-1 flex items-center justify-between gap-3"
  },
  os = {
    class: "tabular-nums"
  },
  is = {
    class: "card p-4 flex items-center gap-3"
  },
  rs = {
    class: "rounded-lg bg-green-100 p-2 dark:bg-green-900/30 text-green-600"
  },
  cs = {
    class: "min-w-0 flex-1"
  },
  ls = {
    class: "text-xs font-medium text-gray-500"
  },
  ds = ["title"],
  us = {
    class: "text-[10px] leading-tight text-gray-400"
  },
  _s = {
    key: 0,
    "data-testid": "zero-output-observed-cost",
    class: "flex min-w-0 items-center gap-1.5 text-[10px] leading-tight text-gray-400"
  },
  gs = {
    class: "inline-flex shrink-0 items-center rounded-full border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-medium dark:border-dark-600 dark:bg-dark-800"
  },
  ms = ["title"],
  ps = {
    class: "sr-only"
  },
  hs = {
    key: 0
  },
  xs = {
    key: 1
  },
  fs = {
    key: 2
  },
  ks = {
    class: "card p-4 flex items-center gap-3"
  },
  ys = {
    class: "rounded-lg bg-purple-100 p-2 dark:bg-purple-900/30 text-purple-600"
  },
  vs = {
    class: "text-xs font-medium text-gray-500"
  },
  bs = {
    class: "text-xl font-bold"
  },
  xc = Se({
    __name: "UsageStatsCards",
    props: {
      stats: {},
      showAccountCost: {
        type: Boolean,
        default: !0
      },
      strikeStandardCost: {
        type: Boolean,
        default: !1
      }
    },
    setup(a) {
      const _ = a,
        {
          t: d
        } = Te(),
        $ = M(() => {
          const p = _.stats;
          return (p == null ? void 0 : p.total_account_cost) ?? null;
        }),
        R = M(() => _.stats ?? null),
        o = M(() => {
          var p;
          return (p = R.value) == null ? void 0 : p.total_cost_including_zero_output;
        }),
        F = M(() => {
          var p;
          return (p = R.value) == null ? void 0 : p.total_actual_cost_including_zero_output;
        }),
        v = M(() => {
          var p;
          return (p = R.value) == null ? void 0 : p.total_account_cost_including_zero_output;
        }),
        q = M(() => F.value),
        J = M(() => [w.value ? `${d("usage.standardCost")} $${I(o.value)}` : "", G.value ? `${d("usage.actualCost")} $${I(F.value)}` : "", P.value ? `${d("usage.accountCost")} $${I(v.value)}` : ""].filter(Boolean).join(" · ")),
        w = M(() => {
          var p;
          return ee((p = _.stats) == null ? void 0 : p.total_cost, o.value);
        }),
        G = M(() => {
          var p;
          return ee((p = _.stats) == null ? void 0 : p.total_actual_cost, F.value);
        }),
        P = M(() => ee($.value, v.value)),
        K = M(() => G.value),
        I = p => (p ?? 0).toFixed(4),
        Z = p => p < 1e3 ? `${p.toFixed(0)}ms` : `${(p / 1e3).toFixed(2)}s`,
        A = p => p >= 1e9 ? (p / 1e9).toFixed(2) + "B" : p >= 1e6 ? (p / 1e6).toFixed(2) + "M" : p >= 1e3 ? (p / 1e3).toFixed(2) + "K" : p.toLocaleString(),
        te = () => d("usage.cacheTotal"),
        L = () => d("usage.cacheBreakdown");
      return (p, h) => {
        var x, f, O, Y, X, Q, l, D, H, se;
        return r(), c("div", Ut, [e("div", Vt, [e("div", Gt, [B(V, {
          name: "document",
          size: "md"
        })]), e("div", null, [e("p", Kt, t(s(d)("usage.totalRequests")), 1), e("p", Ht, t(((f = (x = a.stats) == null ? void 0 : x.total_requests) == null ? void 0 : f.toLocaleString()) || "0"), 1), e("p", Wt, t(s(d)("usage.inSelectedRange")), 1)])]), e("div", Zt, [h[3] || (h[3] = e("div", {
          class: "rounded-lg bg-amber-100 p-2 dark:bg-amber-900/30 text-amber-600"
        }, [e("svg", {
          class: "h-5 w-5",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": "2",
          d: "m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
        })])], -1)), e("div", null, [e("p", Yt, t(s(d)("usage.totalTokens")), 1), e("p", Xt, t(A(((O = a.stats) == null ? void 0 : O.total_tokens) || 0)), 1), e("p", Qt, [e("span", null, t(s(d)("usage.in")) + ": " + t(A(((Y = a.stats) == null ? void 0 : Y.total_input_tokens) || 0)), 1), h[1] || (h[1] = e("span", null, "/", -1)), e("span", null, t(s(d)("usage.out")) + ": " + t(A(((X = a.stats) == null ? void 0 : X.total_output_tokens) || 0)), 1), h[2] || (h[2] = e("span", null, "/", -1)), e("span", Jt, [e("span", null, t(te()) + ": " + t(A(((Q = a.stats) == null ? void 0 : Q.total_cache_tokens) || 0)), 1), h[0] || (h[0] = e("svg", {
          class: "h-3.5 w-3.5 text-gray-400",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": "2",
          d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        })], -1)), e("span", es, [e("span", ts, t(L()), 1), e("span", ss, [e("span", null, t(s(d)("usage.cacheCreationTokensLabel")), 1), e("span", as, t(A(((l = a.stats) == null ? void 0 : l.total_cache_creation_tokens) || 0)), 1)]), e("span", ns, [e("span", null, t(s(d)("usage.cacheReadTokensLabel")), 1), e("span", os, t(A(((D = a.stats) == null ? void 0 : D.total_cache_read_tokens) || 0)), 1)])])])])])]), e("div", is, [e("div", rs, [B(V, {
          name: "dollar",
          size: "md"
        })]), e("div", cs, [e("p", ls, t(s(d)("admin.dashboard.consumerSpending")), 1), e("p", {
          class: "text-xl font-bold text-green-600",
          title: s(d)("usage.excludingZeroOutput")
        }, " $" + t((((H = a.stats) == null ? void 0 : H.total_actual_cost) || 0).toFixed(4)), 9, ds), e("p", us, t(s(d)("usage.excludingZeroOutput")), 1), K.value ? (r(), c("p", _s, [e("span", gs, t(s(d)("usage.zeroOutputObserved")), 1), e("span", {
          class: "truncate",
          title: J.value
        }, "$" + t(I(q.value)), 9, ms), e("span", ps, [w.value ? (r(), c("span", hs, t(s(d)("usage.standardCost")) + " $" + t(I(o.value)), 1)) : g("", !0), G.value ? (r(), c("span", xs, t(s(d)("usage.actualCost")) + " $" + t(I(F.value)), 1)) : g("", !0), P.value ? (r(), c("span", fs, t(s(d)("usage.accountCost")) + " $" + t(I(v.value)), 1)) : g("", !0)])])) : g("", !0)])]), e("div", ks, [e("div", ys, [B(V, {
          name: "clock",
          size: "md"
        })]), e("div", null, [e("p", vs, t(s(d)("usage.avgDuration")), 1), e("p", bs, t(Z(((se = a.stats) == null ? void 0 : se.average_duration_ms) || 0)), 1)])])]);
      };
    }
  });
function $s(a) {
  const _ = a == null ? void 0 : a.trim().toLowerCase();
  return _ ? _ === "fast" ? "priority" : _ === "default" || _ === "standard" ? "standard" : _ : null;
}
function Cs(a) {
  const _ = $s(a);
  return _ || "standard";
}
function Ss(a, _) {
  const d = Cs(a);
  return d === "priority" ? _("usage.serviceTierPriority") : d === "ultrafast" ? _("usage.serviceTierUltrafast") : d === "flex" ? _("usage.serviceTierFlex") : d === "standard" ? _("usage.serviceTierStandard") : d;
}
const Ts = new Set(["unknown", "sync", "stream", "ws_v2", "cyber", "live"]),
  Ms = a => typeof a == "string" && Ts.has(a),
  Je = a => Ms(a.request_type) ? a.request_type : a.openai_ws_mode ? "ws_v2" : a.stream ? "stream" : "sync",
  fc = a => !a || a === "unknown" || a === "cyber" || a === "live" ? null : a !== "sync",
  Bs = {
    warn: 1e4,
    slow: 3e4,
    critical: 6e4
  },
  zs = {
    warn: 6e4,
    slow: 18e4,
    critical: 3e5
  },
  ot = (a, _) => a >= _.critical ? "critical" : a >= _.slow ? "slow" : a >= _.warn ? "warn" : "good",
  et = a => ot(a, Bs),
  $e = a => ot(a, zs),
  tt = {
    good: "text-emerald-600 dark:text-emerald-400",
    warn: "text-amber-600 dark:text-amber-400",
    slow: "text-orange-600 dark:text-orange-400",
    critical: "text-red-600 dark:text-red-400"
  },
  Ls = {
    good: "bg-emerald-500",
    warn: "bg-amber-400",
    slow: "bg-orange-500",
    critical: "bg-red-500"
  },
  js = {
    good: "from-emerald-500",
    warn: "from-amber-400",
    slow: "from-orange-500",
    critical: "from-red-500"
  },
  Fs = {
    good: "to-emerald-500",
    warn: "to-amber-400",
    slow: "to-orange-500",
    critical: "to-red-500"
  },
  Ps = a => {
    const {
      output_tokens: _,
      duration_ms: d
    } = a;
    return a.image_count > 0 || a.image_output_tokens > 0 || a.billing_mode === "image" || a.request_type && !["sync", "stream", "ws_v2", "cyber"].includes(a.request_type) || !Number.isFinite(_) || _ <= 0 || d == null || !Number.isFinite(d) || d <= 0 ? "—" : `${(_ * 1e3 / d).toFixed(1)} tok/s`;
  },
  Me = "token",
  it = "per_request",
  Be = "image",
  he = "video";
function Is(a, _) {
  switch (a) {
    case it:
      return _("admin.usage.billingModePerRequest");
    case Be:
      return _("admin.usage.billingModeImage");
    case he:
      return _("admin.usage.billingModeVideo");
    default:
      return _("admin.usage.billingModeToken");
  }
}
function Rs(a) {
  switch (a) {
    case it:
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
    case Be:
      return "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300";
    case he:
      return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300";
    default:
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
  }
}
function Ce(a) {
  return ((a == null ? void 0 : a.image_count) ?? 0) > 0 && (a == null ? void 0 : a.billing_mode) !== Me && (a == null ? void 0 : a.billing_mode) !== he;
}
function st(a) {
  return (a == null ? void 0 : a.billing_mode) === he || (a == null ? void 0 : a.billing_mode) === Me ? a.billing_mode : ((a == null ? void 0 : a.image_count) ?? 0) > 0 && !(a != null && a.billing_mode) ? Be : a == null ? void 0 : a.billing_mode;
}
function qs(a) {
  if (!a || a.image_count <= 0) return 0;
  const d = (a.total_cost ?? 0) / a.image_count;
  return Number.isFinite(d) ? d : 0;
}
const ce = a => ((a == null ? void 0 : a.image_output_tokens) ?? 0) > 0,
  le = a => Math.max(0, ((a == null ? void 0 : a.output_tokens) ?? 0) - ((a == null ? void 0 : a.image_output_tokens) ?? 0)),
  Os = a => ((a == null ? void 0 : a.image_output_cost) ?? 0) > 0,
  de = a => ((a == null ? void 0 : a.image_input_tokens) ?? 0) > 0,
  ue = a => Math.max(0, ((a == null ? void 0 : a.input_tokens) ?? 0) - ((a == null ? void 0 : a.image_input_tokens) ?? 0)),
  ws = a => ((a == null ? void 0 : a.image_input_cost) ?? 0) > 0,
  As = new Set(["output", "input", "default", "legacy"]),
  Ds = new Set(["1K", "2K", "4K", "mixed"]),
  _e = a => (a == null ? void 0 : a.trim()) ?? "",
  at = (a, _) => {
    const d = _e(a == null ? void 0 : a.image_size);
    return d ? Ds.has(d) ? d : `${_("usage.imageSizeLegacyUnstandardized")}: ${d}` : _("usage.imageSizeNotRecorded");
  },
  Es = (a, _) => _e(a == null ? void 0 : a.image_input_size) || _("usage.imageSizeUnknown"),
  Ns = (a, _) => _e(a == null ? void 0 : a.image_output_size) || _("usage.imageSizeUnknown"),
  Us = (a, _) => {
    const d = _e(a == null ? void 0 : a.image_size_source).toLowerCase();
    return As.has(d) ? _(`usage.imageSizeSource${d.charAt(0).toUpperCase()}${d.slice(1)}`) : _e(a == null ? void 0 : a.image_size) ? _("usage.imageSizeSourceLegacy") : _("usage.imageSizeSourceMissing");
  },
  nt = a => {
    const _ = a == null ? void 0 : a.image_size_breakdown;
    return !_ || Object.keys(_).length === 0 ? "" : ["1K", "2K", "4K"].filter(d => (_[d] ?? 0) > 0).map(d => `${d} x ${_[d]}`).join(", ");
  };
function Vs(a, _, d, $, R = 8, o = 12) {
  const F = a.right + R + _.width <= d - o,
    v = a.left - R - _.width >= o,
    q = F || !v && d - a.right >= a.left ? "right" : "left",
    J = q === "right" ? a.right + R : a.left - R - _.width,
    w = Math.max(o, d - o - _.width),
    G = Math.min(w, Math.max(o, J)),
    P = a.top + a.height / 2,
    K = o + _.height / 2,
    I = Math.max(K, $ - o - _.height / 2),
    Z = Math.min(I, Math.max(K, P));
  return {
    x: G,
    y: Z,
    side: q
  };
}
const Gs = {
    key: 0,
    class: "flex items-center justify-end gap-2 border-b border-gray-200 px-4 py-2 dark:border-dark-700"
  },
  Ks = {
    key: 0,
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  Hs = ["disabled"],
  Ws = {
    class: "overflow-auto"
  },
  Zs = {
    class: "text-sm"
  },
  Ys = ["onClick", "title"],
  Xs = {
    key: 1,
    class: "font-medium text-gray-900 dark:text-white"
  },
  Qs = {
    key: 2,
    class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
  },
  Js = {
    class: "ml-1 text-gray-500 dark:text-gray-400"
  },
  ea = {
    class: "text-sm text-gray-900 dark:text-white"
  },
  ta = {
    key: 0,
    class: "space-y-0.5 text-sm"
  },
  sa = {
    class: "text-gray-900 dark:text-white"
  },
  aa = {
    key: 0,
    class: "font-mono text-[11px] text-gray-500 dark:text-gray-400"
  },
  na = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  oa = {
    class: "space-y-0.5 text-xs"
  },
  ia = {
    key: 0,
    class: "space-y-0.5"
  },
  ra = {
    key: 0,
    class: "mr-0.5"
  },
  ca = {
    key: 1,
    class: "space-y-0.5"
  },
  la = {
    class: "break-all font-medium text-gray-900 dark:text-white"
  },
  da = {
    class: "break-all text-gray-500 dark:text-gray-400"
  },
  ua = {
    key: 2,
    class: "font-medium text-gray-900 dark:text-white"
  },
  _a = ["title"],
  ga = {
    class: "mr-1"
  },
  ma = {
    key: 0,
    "data-testid": "reasoning-effort-cell",
    class: "space-y-0.5 text-xs"
  },
  pa = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  ha = {
    class: "text-gray-500 dark:text-gray-400"
  },
  xa = {
    key: 1,
    "data-testid": "reasoning-effort-cell",
    class: "text-sm text-gray-900 dark:text-white"
  },
  fa = {
    class: "max-w-[320px] space-y-1 text-xs"
  },
  ka = {
    class: "break-all text-gray-700 dark:text-gray-300"
  },
  ya = {
    class: "font-medium text-gray-500 dark:text-gray-400"
  },
  va = {
    class: "ml-1"
  },
  ba = {
    key: 0,
    class: "break-all text-gray-700 dark:text-gray-300"
  },
  $a = {
    class: "font-medium text-gray-500 dark:text-gray-400"
  },
  Ca = {
    class: "ml-1"
  },
  Sa = {
    key: 0,
    class: "space-y-0.5"
  },
  Ta = {
    key: 0,
    class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
  },
  Ma = {
    key: 1,
    class: "font-mono text-[11px] text-gray-500 dark:text-gray-400"
  },
  Ba = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  za = {
    class: "flex flex-wrap items-center gap-1"
  },
  La = {
    key: 0,
    "data-testid": "native-compaction-badge",
    class: "inline-flex items-center rounded bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800 dark:bg-teal-900 dark:text-teal-200"
  },
  ja = {
    key: 0,
    class: "flex items-center gap-1.5"
  },
  Fa = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  Pa = {
    class: "text-gray-400"
  },
  Ia = {
    key: 1,
    class: "flex items-center gap-1.5"
  },
  Ra = {
    class: "space-y-1 text-sm"
  },
  qa = {
    class: "flex items-center gap-2"
  },
  Oa = {
    class: "inline-flex items-center gap-1"
  },
  wa = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  Aa = {
    class: "inline-flex items-center gap-1"
  },
  Da = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  Ea = {
    key: 0,
    class: "flex items-center gap-2"
  },
  Na = {
    key: 0,
    class: "inline-flex items-center gap-1"
  },
  Ua = {
    class: "font-medium text-sky-600 dark:text-sky-400"
  },
  Va = {
    key: 1,
    class: "inline-flex items-center gap-1"
  },
  Ga = {
    class: "font-medium text-amber-600 dark:text-amber-400"
  },
  Ka = {
    key: 0,
    class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-orange-100 text-orange-600 ring-1 ring-inset ring-orange-200 dark:bg-orange-500/20 dark:text-orange-400 dark:ring-orange-500/30"
  },
  Ha = {
    key: 1,
    class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-orange-100 text-orange-600 ring-1 ring-inset ring-orange-200 dark:bg-orange-500/20 dark:text-orange-400 dark:ring-orange-500/30"
  },
  Wa = ["title"],
  Za = {
    key: 1,
    class: "flex items-center gap-2"
  },
  Ya = {
    class: "inline-flex items-center gap-1"
  },
  Xa = {
    class: "font-medium text-fuchsia-600 dark:text-fuchsia-400"
  },
  Qa = {
    key: 2,
    class: "flex items-center gap-2"
  },
  Ja = {
    class: "inline-flex items-center gap-1"
  },
  en = {
    class: "font-medium text-pink-600 dark:text-pink-400"
  },
  tn = ["onMouseenter"],
  sn = {
    class: "flex h-4 w-4 cursor-help items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-blue-100 dark:bg-gray-700 dark:group-hover:bg-blue-900/50"
  },
  an = {
    class: "text-sm"
  },
  nn = {
    class: "flex items-center gap-1.5"
  },
  on = {
    class: "font-medium text-green-600 dark:text-green-400"
  },
  rn = ["title"],
  cn = ["onMouseenter", "onClick"],
  ln = {
    class: "flex h-4 w-4 cursor-help items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-blue-100 dark:bg-gray-700 dark:group-hover:bg-blue-900/50"
  },
  dn = {
    key: 0,
    class: "mt-0.5 text-[11px] text-orange-500 dark:text-orange-400"
  },
  un = {
    class: "flex items-stretch gap-2"
  },
  _n = {
    class: "grid grid-cols-[max-content_max-content] items-baseline gap-x-2 gap-y-0.5 text-xs"
  },
  gn = {
    class: "text-gray-400 dark:text-gray-500"
  },
  mn = {
    key: 1,
    class: "text-gray-400 dark:text-gray-500"
  },
  pn = {
    class: "text-gray-400 dark:text-gray-500"
  },
  hn = ["title"],
  xn = {
    "data-testid": "output-tps",
    class: "font-medium tabular-nums text-gray-700 dark:text-gray-300"
  },
  fn = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  kn = {
    key: 0,
    class: "flex max-w-[160px] items-center gap-1.5"
  },
  yn = ["title"],
  vn = ["title", "onClick"],
  bn = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  $n = {
    key: 0,
    class: "flex max-w-[160px] items-center gap-1.5"
  },
  Cn = ["title"],
  Sn = ["title", "onClick"],
  Tn = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  Mn = {
    key: 0,
    class: "flex max-w-[180px] items-center gap-1.5"
  },
  Bn = ["title"],
  zn = ["title", "onClick"],
  Ln = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  jn = {
    key: 0,
    class: "flex max-w-[180px] items-center gap-1.5"
  },
  Fn = ["title"],
  Pn = ["title", "onClick"],
  In = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  Rn = ["title"],
  qn = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  On = {
    key: 0
  },
  wn = {
    class: "text-sm font-mono text-gray-600 dark:text-gray-400"
  },
  An = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  Dn = {
    class: "w-max max-w-[calc(100vw-24px)] whitespace-normal break-words rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-xs text-white shadow-xl dark:border-gray-600 dark:bg-gray-800"
  },
  En = {
    class: "space-y-1.5"
  },
  Nn = {
    class: "text-xs font-semibold text-gray-300 mb-1"
  },
  Un = {
    key: 0,
    class: "flex items-center justify-between gap-4"
  },
  Vn = {
    class: "text-gray-400"
  },
  Gn = {
    class: "font-medium text-white"
  },
  Kn = {
    key: 1,
    class: "flex items-center justify-between gap-4"
  },
  Hn = {
    class: "text-gray-400"
  },
  Wn = {
    class: "font-medium text-white"
  },
  Zn = {
    key: 2,
    class: "flex items-center justify-between gap-4"
  },
  Yn = {
    class: "text-gray-400"
  },
  Xn = {
    class: "font-medium text-fuchsia-300"
  },
  Qn = {
    key: 3,
    class: "flex items-center justify-between gap-4"
  },
  Jn = {
    class: "text-gray-400"
  },
  eo = {
    class: "font-medium text-white"
  },
  to = {
    key: 4,
    class: "flex items-center justify-between gap-4"
  },
  so = {
    class: "text-gray-400"
  },
  ao = {
    class: "font-medium text-white"
  },
  no = {
    key: 5,
    class: "flex items-center justify-between gap-4"
  },
  oo = {
    class: "text-gray-400"
  },
  io = {
    class: "font-medium text-pink-300"
  },
  ro = {
    key: 6
  },
  co = {
    key: 0,
    class: "flex items-center justify-between gap-4"
  },
  lo = {
    class: "text-gray-400 flex items-center gap-1.5"
  },
  uo = {
    class: "font-medium text-white"
  },
  _o = {
    key: 1,
    class: "flex items-center justify-between gap-4"
  },
  go = {
    class: "text-gray-400 flex items-center gap-1.5"
  },
  mo = {
    class: "font-medium text-white"
  },
  po = {
    key: 0,
    class: "flex items-center justify-between gap-4"
  },
  ho = {
    class: "text-gray-400 flex items-center gap-1.5"
  },
  xo = {
    class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-amber-500/20 text-amber-400 ring-1 ring-inset ring-amber-500/30"
  },
  fo = {
    class: "font-medium text-white"
  },
  ko = {
    key: 1,
    class: "flex items-center justify-between gap-4"
  },
  yo = {
    class: "text-gray-400"
  },
  vo = {
    class: "font-medium text-white"
  },
  bo = {
    key: 7,
    class: "flex items-center justify-between gap-4"
  },
  $o = {
    class: "text-gray-400 flex items-center gap-1.5"
  },
  Co = {
    class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-500/20 text-rose-400 ring-1 ring-inset ring-rose-500/30"
  },
  So = {
    class: "font-medium text-rose-400"
  },
  To = {
    key: 8,
    class: "flex items-center justify-between gap-4"
  },
  Mo = {
    class: "text-gray-400"
  },
  Bo = {
    class: "font-medium text-white"
  },
  zo = {
    class: "flex items-center justify-between gap-6 border-t border-gray-700 pt-1.5"
  },
  Lo = {
    class: "text-gray-400"
  },
  jo = {
    class: "font-semibold text-blue-400"
  },
  Fo = {
    class: "w-max max-w-[calc(100vw-24px)] whitespace-normal break-words rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-xs text-white shadow-xl dark:border-gray-600 dark:bg-gray-800"
  },
  Po = {
    class: "space-y-1.5"
  },
  Io = {
    class: "mb-2 border-b border-gray-700 pb-1.5"
  },
  Ro = {
    class: "text-xs font-semibold text-gray-300 mb-1"
  },
  qo = {
    key: 0,
    class: "flex items-center justify-between gap-4"
  },
  Oo = {
    class: "text-gray-400"
  },
  wo = {
    class: "font-medium text-white"
  },
  Ao = {
    key: 1,
    class: "flex items-center justify-between gap-4"
  },
  Do = {
    class: "text-gray-400"
  },
  Eo = {
    class: "font-medium text-fuchsia-300"
  },
  No = {
    key: 2,
    class: "flex items-center justify-between gap-4"
  },
  Uo = {
    class: "text-gray-400"
  },
  Vo = {
    class: "font-medium text-white"
  },
  Go = {
    key: 3,
    class: "flex items-center justify-between gap-4"
  },
  Ko = {
    class: "text-gray-400"
  },
  Ho = {
    class: "font-medium text-pink-300"
  },
  Wo = {
    class: "mb-2 max-w-[380px] whitespace-normal text-[10px] leading-4 text-gray-500 dark:text-gray-400"
  },
  Zo = {
    class: "text-gray-400"
  },
  Yo = {
    class: "text-right font-medium text-sky-300"
  },
  Xo = {
    class: "text-gray-500"
  },
  Qo = {
    class: "text-gray-500"
  },
  Jo = {
    class: "mb-2 max-w-[360px] whitespace-normal text-[10px] leading-4 text-gray-500 dark:text-gray-400"
  },
  ei = {
    key: 0,
    class: "flex items-center justify-between gap-4"
  },
  ti = {
    class: "text-gray-400"
  },
  si = {
    class: "font-medium text-sky-300"
  },
  ai = {
    key: 1,
    class: "flex items-center justify-between gap-4"
  },
  ni = {
    class: "text-gray-400"
  },
  oi = {
    class: "font-medium text-fuchsia-300"
  },
  ii = {
    key: 2,
    class: "flex items-center justify-between gap-4"
  },
  ri = {
    class: "text-gray-400"
  },
  ci = {
    class: "font-medium text-violet-300"
  },
  li = {
    key: 3,
    class: "flex items-center justify-between gap-4"
  },
  di = {
    class: "text-gray-400"
  },
  ui = {
    class: "font-medium text-pink-300"
  },
  _i = {
    class: "flex items-center justify-between gap-4"
  },
  gi = {
    class: "text-gray-400"
  },
  mi = {
    class: "font-medium text-amber-300"
  },
  pi = {
    class: "flex items-center justify-between gap-4"
  },
  hi = {
    class: "text-gray-400"
  },
  xi = {
    class: "font-medium text-orange-300"
  },
  fi = {
    key: 1,
    class: "flex items-center justify-between gap-4"
  },
  ki = {
    class: "text-gray-400"
  },
  yi = {
    class: "font-medium text-amber-300"
  },
  vi = {
    key: 2,
    class: "flex items-center justify-between gap-4"
  },
  bi = {
    class: "text-gray-400"
  },
  $i = {
    class: "font-medium text-sky-300"
  },
  Ci = {
    class: "flex items-center justify-between gap-4"
  },
  Si = {
    class: "text-gray-400"
  },
  Ti = {
    class: "font-medium text-white"
  },
  Mi = {
    class: "flex items-center justify-between gap-4"
  },
  Bi = {
    class: "text-gray-400"
  },
  zi = {
    class: "font-medium text-white"
  },
  Li = {
    class: "flex items-center justify-between gap-4"
  },
  ji = {
    class: "text-gray-400"
  },
  Fi = {
    class: "font-medium text-white"
  },
  Pi = {
    class: "flex items-center justify-between gap-4"
  },
  Ii = {
    class: "text-gray-400"
  },
  Ri = {
    class: "font-medium text-white"
  },
  qi = {
    class: "flex items-center justify-between gap-4"
  },
  Oi = {
    class: "text-gray-400"
  },
  wi = {
    class: "font-medium text-white"
  },
  Ai = {
    key: 0,
    class: "flex items-center justify-between gap-4"
  },
  Di = {
    class: "text-gray-400"
  },
  Ei = {
    class: "font-medium text-white"
  },
  Ni = {
    class: "flex items-center justify-between gap-4"
  },
  Ui = {
    class: "text-gray-400"
  },
  Vi = {
    class: "font-medium text-sky-300"
  },
  Gi = {
    class: "flex items-center justify-between gap-4"
  },
  Ki = {
    class: "text-gray-400"
  },
  Hi = {
    class: "font-medium text-white"
  },
  Wi = {
    key: 6,
    class: "flex items-center justify-between gap-4"
  },
  Zi = {
    class: "text-gray-400"
  },
  Yi = {
    class: "font-medium text-sky-300"
  },
  Xi = {
    class: "flex items-center justify-between gap-4"
  },
  Qi = {
    class: "text-gray-400"
  },
  Ji = {
    class: "font-medium text-white"
  },
  er = {
    class: "flex items-center justify-between gap-4"
  },
  tr = {
    class: "text-gray-400"
  },
  sr = {
    class: "font-medium text-white"
  },
  ar = {
    key: 8,
    class: "flex items-center justify-between gap-4"
  },
  nr = {
    class: "text-gray-400"
  },
  or = {
    class: "font-medium text-white"
  },
  ir = {
    key: 9,
    class: "flex items-center justify-between gap-4"
  },
  rr = {
    class: "text-gray-400"
  },
  cr = {
    class: "font-medium text-white"
  },
  lr = {
    class: "flex items-center justify-between gap-6"
  },
  dr = {
    class: "text-gray-400"
  },
  ur = {
    class: "font-semibold text-cyan-300"
  },
  _r = {
    class: "flex items-center justify-between gap-6"
  },
  gr = {
    class: "text-gray-400"
  },
  mr = {
    class: "font-semibold text-blue-400"
  },
  pr = {
    class: "flex items-center justify-between gap-6"
  },
  hr = {
    class: "text-gray-400"
  },
  xr = {
    class: "font-medium text-white"
  },
  fr = {
    class: "flex items-center justify-between gap-6"
  },
  kr = {
    class: "text-gray-400"
  },
  yr = {
    class: "font-semibold text-green-400"
  },
  vr = {
    class: "flex items-center justify-between gap-6 border-t border-gray-700 pt-1.5"
  },
  br = {
    class: "text-gray-400"
  },
  $r = {
    class: "font-semibold text-blue-400"
  },
  Cr = {
    class: "flex items-center justify-between gap-6"
  },
  Sr = {
    class: "text-gray-400"
  },
  Tr = {
    class: "font-semibold text-green-400"
  },
  kc = Se({
    __name: "UsageTable",
    props: {
      data: {},
      loading: {
        type: Boolean,
        default: !1
      },
      columns: {},
      serverSideSort: {
        type: Boolean,
        default: !1
      },
      defaultSortKey: {
        default: ""
      },
      defaultSortOrder: {
        default: "asc"
      },
      showAccountBilling: {
        type: Boolean,
        default: !0
      },
      showUpstreamEndpoint: {
        type: Boolean,
        default: !0
      },
      flat: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["userClick", "sort", "ipGeoBatchFailed"],
    setup(a, {
      emit: _
    }) {
      function d(i) {
        const k = (i.account_stats_cost != null ? i.account_stats_cost : i.total_cost ?? 0) * (i.account_rate_multiplier ?? 1);
        return Number.isNaN(k) ? 0 : k;
      }
      const $ = a,
        R = _,
        {
          t: o
        } = Te(),
        F = $t(),
        v = j(null),
        q = $.showAccountBilling,
        J = $.showUpstreamEndpoint,
        w = j(!1),
        G = M(() => $.columns.some(i => i.key === "ip_address")),
        P = i => {
          var C, W;
          const u = ((C = i.reasoning_effort) == null ? void 0 : C.trim()) || "",
            k = ((W = i.upstream_reasoning_effort) == null ? void 0 : W.trim()) || "";
          return u !== "" && k !== "" && !St(u, k);
        },
        K = i => {
          var u, k;
          return ((u = i.upstream_model) == null ? void 0 : u.trim()) || ((k = i.model) == null ? void 0 : k.trim()) || "";
        },
        I = i => i.trim().toLowerCase().replace(/-latest$/, "").replace(/-\d{4}-\d{2}-\d{2}$/, "").replace(/-\d{8}$/, ""),
        Z = i => {
          var C;
          const u = K(i),
            k = ((C = i.upstream_response_model) == null ? void 0 : C.trim()) || "";
          return u !== "" && k !== "" && I(u) === I(k);
        },
        A = i => [`${o("usage.requestedModel")}: ${i.model || "-"}`, `${o("usage.sentUpstreamModel")}: ${K(i) || "-"}`, `${o("usage.upstreamResponseModel")}: ${i.upstream_response_model || "-"}`].join(`
`),
        te = M(() => Array.from(new Set($.data.map(i => i.ip_address).filter(i => !!i)))),
        L = M(() => G.value ? te.value.filter(i => {
          const u = Rt(i).status;
          return u === "idle" || u === "error";
        }).length : 0),
        p = async () => {
          w.value = !0;
          try {
            (await It(te.value)) || R("ipGeoBatchFailed");
          } finally {
            w.value = !1;
          }
        },
        h = async (i, u) => {
          try {
            await navigator.clipboard.writeText(i), v.value = i, F.showSuccess(u), window.setTimeout(() => {
              v.value === i && (v.value = null);
            }, 2e3);
          } catch {
            F.showError(o("common.copyFailed"));
          }
        },
        x = i => h(i, o("admin.usage.requestIdCopied")),
        f = i => h(i, o("admin.usage.upstreamRequestIdCopied")),
        O = i => h(i, o("admin.usage.mrTraceIdCopied")),
        Y = i => h(i, o("admin.usage.mrRequestIdCopied")),
        X = j(!1),
        Q = j({
          x: 0,
          y: 0
        }),
        l = j(null),
        D = j(null),
        H = j("right"),
        se = j(!1),
        xe = j({
          x: 0,
          y: 0
        }),
        m = j(null),
        ze = j(null),
        Le = j("right"),
        rt = i => {
          const u = Je(i);
          return o(u === "cyber" ? "usage.cyber" : u === "live" ? "usage.live" : u === "ws_v2" ? "usage.ws" : u === "stream" ? "usage.stream" : u === "sync" ? "usage.sync" : "usage.unknown");
        },
        ct = i => {
          const u = Je(i);
          return u === "cyber" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" : u === "live" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200" : u === "ws_v2" ? "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200" : u === "stream" ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" : u === "sync" ? "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200" : "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
        },
        lt = i => i,
        E = i => typeof i == "number" && Number.isFinite(i) ? i : 0,
        dt = (i, u) => E(u === "5m" ? i.cache_creation_5m_tokens : i.cache_creation_1h_tokens),
        ut = (i, u) => u === "5m" ? i.cache_creation_5m_cost : i.cache_creation_1h_cost,
        je = (i, u) => typeof i == "number" && Number.isFinite(i) && ((u ?? 0) > 0 || i !== 0),
        ae = i => typeof i == "number" && Number.isFinite(i) ? `$${i.toFixed(6)}` : "-",
        oe = i => E(i.cache_creation_tokens) > 0 || E(i.cache_creation_5m_tokens) > 0 || E(i.cache_creation_1h_tokens) > 0 || typeof i.cache_creation_cost == "number" && Number.isFinite(i.cache_creation_cost) && i.cache_creation_cost !== 0,
        fe = i => E(i.cache_read_tokens) > 0 || typeof i.cache_read_cost == "number" && Number.isFinite(i.cache_read_cost) && i.cache_read_cost !== 0,
        _t = i => oe(i) && (i.cache_creation_5m_cost != null || i.cache_creation_1h_cost != null),
        gt = i => oe(i) || fe(i),
        mt = i => E(i.cache_creation_5m_tokens) > 0 || E(i.cache_creation_1h_tokens) > 0,
        pt = i => {
          const u = i.pricing_snapshot;
          return u ? ["input", "output", "cache_write_5m", "cache_write_1h", "cache_read"].some(k => me(u, "standard", k) != null || me(u, "effective", k) != null) : !1;
        },
        ht = [["inputTokenPrice", "input"], ["outputTokenPrice", "output"], ["cacheWrite5mPrice", "cache_write_5m"], ["cacheWrite1hPrice", "cache_write_1h"], ["cacheReadPrice", "cache_read"]],
        Fe = (i, u, k) => me(i.pricing_snapshot, u, k) == null ? "-" : `${zt(me(i.pricing_snapshot, u, k))} ${o("usage.perMillionTokens")}`,
        xt = (i, u) => {
          const k = E(i.cache_creation_5m_tokens) > 0,
            C = E(i.cache_creation_1h_tokens) > 0,
            W = dt(i, u),
            N = k !== C && W > 0;
          return Lt(ut(i, u), W, i.cache_creation_cost, N);
        },
        ke = i => i == null || !Number.isFinite(i) ? "-" : `$${i.toFixed(4)} ${o("usage.perMillionTokens")}`,
        Pe = (i, u) => ke(xt(i, u)),
        ft = i => ke(Qe(i.cache_creation_cost, E(i.cache_creation_tokens))),
        kt = i => ke(Qe(i.cache_read_cost, E(i.cache_read_tokens))),
        Ie = i => {
          if (i == null) return "-";
          if (i < 1e3) return `${i}ms`;
          if (i < 6e4) return `${(i / 1e3).toFixed(2)}s`;
          const u = Math.round(i / 1e3);
          return u < 3600 ? `${Math.floor(u / 60)}m ${u % 60}s` : `${Math.floor(u / 3600)}h ${Math.floor(u % 3600 / 60)}m`;
        },
        Re = async (i, u, k, C) => {
          var ie;
          const W = i.getBoundingClientRect();
          await Bt();
          const N = (ie = u.value) == null ? void 0 : ie.getBoundingClientRect(),
            ne = Vs(W, {
              width: (N == null ? void 0 : N.width) || 320,
              height: (N == null ? void 0 : N.height) || 240
            }, window.innerWidth, window.innerHeight);
          k({
            x: ne.x,
            y: ne.y
          }), C(ne.side);
        },
        qe = (i, u) => {
          const k = i.currentTarget;
          l.value = u, X.value = !0, Re(k, D, C => {
            Q.value = C;
          }, C => {
            H.value = C;
          });
        },
        yt = () => {
          X.value = !1, l.value = null;
        },
        vt = (i, u) => {
          const k = i.currentTarget;
          m.value = u, se.value = !0, Re(k, ze, C => {
            xe.value = C;
          }, C => {
            Le.value = C;
          });
        },
        bt = () => {
          se.value = !1, m.value = null;
        };
      return (i, u) => {
        var k, C, W, N, ne, ie, Oe, we, Ae, De, Ee, Ne, Ue, Ve, Ge, Ke, He;
        return r(), c(z, null, [e("div", {
          class: T(a.flat ? "" : "card overflow-hidden")
        }, [G.value ? (r(), c("div", Gs, [L.value > 0 ? (r(), c("span", Ks, t(s(o)("usage.ipGeo.pending", {
          count: L.value
        })), 1)) : g("", !0), e("button", {
          type: "button",
          class: "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-primary-400 dark:hover:bg-primary-900/30",
          disabled: w.value || L.value === 0,
          onClick: p
        }, t(w.value ? s(o)("usage.ipGeo.batchFetching") : s(o)("usage.ipGeo.batchFetch")), 9, Hs)])) : g("", !0), e("div", Ws, [B(jt, {
          columns: a.columns,
          data: a.data,
          loading: a.loading,
          "server-side-sort": a.serverSideSort,
          "default-sort-key": a.defaultSortKey,
          "default-sort-order": a.defaultSortOrder,
          onSort: u[0] || (u[0] = (n, y) => i.$emit("sort", n, y))
        }, {
          "cell-user": S(({
            row: n
          }) => {
            var y, b;
            return [e("div", Zs, [(y = n.user) != null && y.email ? (r(), c("button", {
              key: 0,
              class: "font-medium text-primary-600 underline decoration-dashed underline-offset-2 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
              onClick: re => {
                var We;
                return i.$emit("userClick", n.user_id, (We = n.user) == null ? void 0 : We.email);
              },
              title: s(o)("admin.usage.clickToViewBalance")
            }, t(n.user.email), 9, Ys)) : (r(), c("span", Xs, "-")), (b = n.user) != null && b.deleted_at ? (r(), c("span", Qs, t(s(o)("admin.usage.userDeletedBadge")), 1)) : g("", !0), e("span", Js, "#" + t(n.user_id), 1)])];
          }),
          "cell-api_key": S(({
            row: n
          }) => {
            var y;
            return [e("span", ea, t(((y = n.api_key) == null ? void 0 : y.name) || "-"), 1)];
          }),
          "cell-account": S(({
            row: n
          }) => {
            var y, b, re;
            return [n.account || n.account_id ? (r(), c("div", ta, [e("div", sa, t(((y = n.account) == null ? void 0 : y.name) || `#${n.account_id}`), 1), (b = n.account) != null && b.id || n.account_id ? (r(), c("div", aa, "#" + t(((re = n.account) == null ? void 0 : re.id) || n.account_id), 1)) : g("", !0)])) : (r(), c("span", na, "-"))];
          }),
          "cell-model": S(({
            row: n
          }) => [e("div", oa, [n.model_mapping_chain && n.model_mapping_chain.includes("→") ? (r(), c("div", ia, [(r(!0), c(z, null, pe(n.model_mapping_chain.split("→"), (y, b) => (r(), c("div", {
            key: b,
            class: T(["break-all", b === 0 ? "font-medium text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"]),
            style: ve(b > 0 ? `padding-left: ${b * .75}rem` : "")
          }, [b > 0 ? (r(), c("span", ra, "↳")) : g("", !0), U(t(y), 1)], 6))), 128))])) : n.upstream_model && n.upstream_model !== n.model ? (r(), c("div", ca, [e("div", la, t(n.model), 1), e("div", da, [u[1] || (u[1] = e("span", {
            class: "mr-0.5"
          }, "↳", -1)), U(t(n.upstream_model), 1)])])) : (r(), c("span", ua, t(n.model), 1)), n.upstream_model_mismatch === !0 && n.upstream_response_model ? (r(), c("div", {
            key: 3,
            class: T(["break-all pl-3 text-[11px]", Z(n) ? "text-amber-600 dark:text-amber-400" : "text-orange-600 dark:text-orange-400"]),
            title: A(n)
          }, [e("span", ga, "↳ " + t(s(o)("usage.upstreamResponseModel")) + ":", 1), U(t(n.upstream_response_model) + " ", 1), e("span", {
            class: T(["ml-1 inline-flex rounded px-1 py-px text-[10px] font-medium ring-1 ring-inset", Z(n) ? "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30" : "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-500/10 dark:text-orange-300 dark:ring-orange-500/30"])
          }, t(Z(n) ? s(o)("usage.modelVariant") : s(o)("usage.modelMismatch")), 3)], 10, _a)) : g("", !0)])]),
          "cell-reasoning_effort": S(({
            row: n
          }) => [P(n) ? (r(), c("div", ma, [e("div", pa, t(s(ye)(n.reasoning_effort)), 1), e("div", ha, [u[2] || (u[2] = e("span", {
            class: "mr-0.5"
          }, "↳", -1)), U(t(s(ye)(n.upstream_reasoning_effort)), 1)])])) : (r(), c("span", xa, t(s(ye)(n.reasoning_effort)), 1))]),
          "cell-endpoint": S(({
            row: n
          }) => {
            var y, b;
            return [e("div", fa, [e("div", ka, [e("span", ya, t(s(o)("usage.inbound")) + ":", 1), e("span", va, t(((y = n.inbound_endpoint) == null ? void 0 : y.trim()) || "-"), 1)]), s(J) ? (r(), c("div", ba, [e("span", $a, t(s(o)("usage.upstream")) + ":", 1), e("span", Ca, t(((b = n.upstream_endpoint) == null ? void 0 : b.trim()) || "-"), 1)])) : g("", !0)])];
          }),
          "cell-group": S(({
            row: n
          }) => {
            var y, b;
            return [n.group || n.group_id ? (r(), c("div", Sa, [n.group ? (r(), c("span", Ta, t(n.group.name), 1)) : g("", !0), (y = n.group) != null && y.id || n.group_id ? (r(), c("div", Ma, "#" + t(((b = n.group) == null ? void 0 : b.id) || n.group_id), 1)) : g("", !0)])) : (r(), c("span", Ba, "-"))];
          }),
          "cell-stream": S(({
            row: n
          }) => [e("div", za, [e("span", {
            "data-testid": "request-type-badge",
            class: T(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", ct(n)])
          }, t(rt(n)), 3), n.native_compaction_v2 ? (r(), c("span", La, t(s(o)("usage.nativeCompactionV2")), 1)) : g("", !0)])]),
          "cell-billing_mode": S(({
            row: n
          }) => [e("span", {
            class: T(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", s(Rs)(s(st)(n))])
          }, t(s(Is)(s(st)(n), s(o))), 3)]),
          "cell-tokens": S(({
            row: n
          }) => {
            var y, b;
            return [s(Ce)(n) ? (r(), c("div", ja, [u[3] || (u[3] = e("svg", {
              class: "h-4 w-4 text-indigo-500",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            })], -1)), e("span", Fa, t(n.image_count) + t(s(o)("usage.imageUnit")), 1), e("span", Pa, "(" + t(s(at)(n, s(o))) + ")", 1)])) : (r(), c("div", Ia, [e("div", Ra, [e("div", qa, [e("div", Oa, [B(V, {
              name: "arrowDown",
              size: "sm",
              class: "h-3.5 w-3.5 text-emerald-500"
            }), e("span", wa, t(((y = n.input_tokens) == null ? void 0 : y.toLocaleString()) || 0), 1)]), e("div", Aa, [B(V, {
              name: "arrowUp",
              size: "sm",
              class: "h-3.5 w-3.5 text-violet-500"
            }), e("span", Da, t(((b = n.output_tokens) == null ? void 0 : b.toLocaleString()) || 0), 1)])]), n.cache_read_tokens > 0 || n.cache_creation_tokens > 0 ? (r(), c("div", Ea, [n.cache_read_tokens > 0 ? (r(), c("div", Na, [u[4] || (u[4] = e("svg", {
              class: "h-3.5 w-3.5 text-sky-500",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
            })], -1)), e("span", Ua, t(s(be)(n.cache_read_tokens)), 1)])) : g("", !0), n.cache_creation_tokens > 0 ? (r(), c("div", Va, [u[5] || (u[5] = e("svg", {
              class: "h-3.5 w-3.5 text-amber-500",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            })], -1)), e("span", Ga, t(s(be)(n.cache_creation_tokens)), 1), n.cache_creation_1h_tokens > 0 ? (r(), c("span", Ka, "1h")) : g("", !0), (n.cache_creation_12h_tokens ?? 0) > 0 ? (r(), c("span", Ha, "12h")) : g("", !0), n.cache_ttl_overridden ? (r(), c("span", {
              key: 2,
              title: s(o)("usage.cacheTtlOverriddenHint"),
              class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30 cursor-help"
            }, "R", 8, Wa)) : g("", !0)])) : g("", !0)])) : g("", !0), s(de)(n) ? (r(), c("div", Za, [e("div", Ya, [u[6] || (u[6] = e("svg", {
              class: "h-3.5 w-3.5 text-fuchsia-500",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            })], -1)), e("span", Xa, t(n.image_input_tokens.toLocaleString()), 1)])])) : g("", !0), s(ce)(n) ? (r(), c("div", Qa, [e("div", Ja, [u[7] || (u[7] = e("svg", {
              class: "h-3.5 w-3.5 text-pink-500",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            })], -1)), e("span", en, t(n.image_output_tokens.toLocaleString()), 1)])])) : g("", !0)]), e("div", {
              class: "group relative",
              onMouseenter: re => vt(re, n),
              onMouseleave: bt
            }, [e("div", sn, [B(V, {
              name: "infoCircle",
              size: "xs",
              class: "text-gray-400 group-hover:text-blue-500 dark:text-gray-500 dark:group-hover:text-blue-400"
            })])], 40, tn)]))];
          }),
          "cell-cost": S(({
            row: n
          }) => {
            var y;
            return [e("div", an, [e("div", nn, [e("span", on, "$" + t(((y = n.actual_cost) == null ? void 0 : y.toFixed(6)) || "0.000000"), 1), n.long_context_billing_applied ? (r(), c("span", {
              key: 0,
              "data-testid": "long-context-billing-marker",
              title: s(o)("admin.usage.longContextPricingTooltip"),
              class: "inline-flex items-center rounded px-1 py-px text-[10px] font-semibold leading-tight bg-amber-100 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-500/30"
            }, t(s(o)("admin.usage.longContext")), 9, rn)) : g("", !0), e("div", {
              class: "group relative",
              onMouseenter: b => qe(b, n),
              onMouseleave: yt,
              onClick: Mt(b => qe(b, n), ["stop"])
            }, [e("div", ln, [B(V, {
              name: "infoCircle",
              size: "xs",
              class: "text-gray-400 group-hover:text-blue-500 dark:text-gray-500 dark:group-hover:text-blue-400"
            })])], 40, cn)]), s(q) && n.account_rate_multiplier != null ? (r(), c("div", dn, " A $" + t(d(n).toFixed(6)), 1)) : g("", !0)])];
          }),
          "cell-latency": S(({
            row: n
          }) => [e("div", un, [e("span", {
            class: T(["w-1 shrink-0 rounded-full", n.first_token_ms != null ? ["bg-gradient-to-b from-40% to-60%", s(js)[s(et)(n.first_token_ms)], s(Fs)[s($e)(n.duration_ms ?? 0)]] : s(Ls)[s($e)(n.duration_ms ?? 0)]]),
            "aria-hidden": "true"
          }, null, 2), e("div", _n, [e("span", gn, t(s(o)("usage.latencyFirstToken")), 1), n.first_token_ms != null ? (r(), c("span", {
            key: 0,
            class: T(["font-medium tabular-nums", s(tt)[s(et)(n.first_token_ms)]])
          }, t(Ie(n.first_token_ms)), 3)) : (r(), c("span", mn, "-")), e("span", pn, t(s(o)("usage.latencyDuration")), 1), e("span", {
            class: T(["font-medium tabular-nums", s(tt)[s($e)(n.duration_ms ?? 0)]])
          }, t(Ie(n.duration_ms)), 3), e("span", {
            class: "text-gray-400 dark:text-gray-500",
            title: s(o)("usage.outputTpsHint")
          }, t(s(o)("usage.outputTps")), 9, hn), e("span", xn, t(s(Ps)(n)), 1)])])]),
          "cell-created_at": S(({
            value: n
          }) => [e("span", fn, t(s(Ct)(n)), 1)]),
          "cell-request_id": S(({
            row: n
          }) => [n.request_id ? (r(), c("div", kn, [e("span", {
            class: "truncate font-mono text-xs text-gray-500 dark:text-gray-400",
            title: n.request_id
          }, t(n.request_id), 9, yn), e("button", {
            type: "button",
            class: T(["shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700 dark:hover:text-gray-300", v.value === n.request_id ? "text-green-500 hover:text-green-500" : ""]),
            title: v.value === n.request_id ? s(o)("keys.copied") : s(o)("keys.copyToClipboard"),
            onClick: y => x(n.request_id)
          }, [B(V, {
            name: v.value === n.request_id ? "check" : "copy",
            size: "sm",
            class: "h-3.5 w-3.5"
          }, null, 8, ["name"])], 10, vn)])) : (r(), c("span", bn, "-"))]),
          "cell-upstream_request_id": S(({
            row: n
          }) => [n.upstream_request_id ? (r(), c("div", $n, [e("span", {
            class: "truncate font-mono text-xs text-gray-500 dark:text-gray-400",
            title: n.upstream_request_id
          }, t(n.upstream_request_id), 9, Cn), e("button", {
            type: "button",
            class: T(["shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700 dark:hover:text-gray-300", v.value === n.upstream_request_id ? "text-green-500 hover:text-green-500" : ""]),
            title: v.value === n.upstream_request_id ? s(o)("keys.copied") : s(o)("keys.copyToClipboard"),
            onClick: y => f(n.upstream_request_id)
          }, [B(V, {
            name: v.value === n.upstream_request_id ? "check" : "copy",
            size: "sm",
            class: "h-3.5 w-3.5"
          }, null, 8, ["name"])], 10, Sn)])) : (r(), c("span", Tn, "-"))]),
          "cell-mr_trace_id": S(({
            row: n
          }) => [n.mr_trace_id ? (r(), c("div", Mn, [e("span", {
            class: "truncate font-mono text-xs text-gray-500 dark:text-gray-400",
            title: n.mr_trace_id
          }, t(n.mr_trace_id), 9, Bn), e("button", {
            type: "button",
            class: T(["shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700 dark:hover:text-gray-300", v.value === n.mr_trace_id ? "text-green-500 hover:text-green-500" : ""]),
            title: v.value === n.mr_trace_id ? s(o)("keys.copied") : s(o)("keys.copyToClipboard"),
            onClick: y => O(n.mr_trace_id)
          }, [B(V, {
            name: v.value === n.mr_trace_id ? "check" : "copy",
            size: "sm",
            class: "h-3.5 w-3.5"
          }, null, 8, ["name"])], 10, zn)])) : (r(), c("span", Ln, "-"))]),
          "cell-mr_request_id": S(({
            row: n
          }) => [n.mr_request_id ? (r(), c("div", jn, [e("span", {
            class: "truncate font-mono text-xs text-gray-500 dark:text-gray-400",
            title: n.mr_request_id
          }, t(n.mr_request_id), 9, Fn), e("button", {
            type: "button",
            class: T(["shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700 dark:hover:text-gray-300", v.value === n.mr_request_id ? "text-green-500 hover:text-green-500" : ""]),
            title: v.value === n.mr_request_id ? s(o)("keys.copied") : s(o)("keys.copyToClipboard"),
            onClick: y => Y(n.mr_request_id)
          }, [B(V, {
            name: v.value === n.mr_request_id ? "check" : "copy",
            size: "sm",
            class: "h-3.5 w-3.5"
          }, null, 8, ["name"])], 10, Pn)])) : (r(), c("span", In, "-"))]),
          "cell-user_agent": S(({
            row: n
          }) => [n.user_agent ? (r(), c("span", {
            key: 0,
            class: "text-sm text-gray-600 dark:text-gray-400 block max-w-[320px] truncate",
            title: n.user_agent
          }, t(lt(n.user_agent)), 9, Rn)) : (r(), c("span", qn, "-"))]),
          "cell-ip_address": S(({
            row: n
          }) => [n.ip_address ? (r(), c("div", On, [e("span", wn, t(n.ip_address), 1), B(Pt, {
            ip: n.ip_address
          }, null, 8, ["ip"])])) : (r(), c("span", An, "-"))]),
          empty: S(() => [B(Ft, {
            message: s(o)("usage.noRecords")
          }, null, 8, ["message"])]),
          _: 1
        }, 8, ["columns", "data", "loading", "server-side-sort", "default-sort-key", "default-sort-order"])])], 2), (r(), Ze(Ye, {
          to: "body"
        }, [se.value ? (r(), c("div", {
          key: 0,
          "data-testid": "usage-token-tooltip",
          ref_key: "tokenTooltipRef",
          ref: ze,
          class: "fixed z-[9999] pointer-events-none -translate-y-1/2",
          style: ve({
            left: xe.value.x + "px",
            top: xe.value.y + "px"
          })
        }, [e("div", Dn, [e("div", En, [e("div", null, [e("div", Nn, t(s(o)("usage.tokenDetails")), 1), m.value && m.value.input_tokens > 0 && !s(de)(m.value) ? (r(), c("div", Un, [e("span", Vn, t(s(o)("admin.usage.inputTokens")), 1), e("span", Gn, t(m.value.input_tokens.toLocaleString()), 1)])) : g("", !0), m.value && s(de)(m.value) && s(ue)(m.value) > 0 ? (r(), c("div", Kn, [e("span", Hn, t(s(o)("admin.usage.inputTokens")), 1), e("span", Wn, t(s(ue)(m.value).toLocaleString()), 1)])) : g("", !0), m.value && s(de)(m.value) ? (r(), c("div", Zn, [e("span", Yn, t(s(o)("usage.imageInputTokens")), 1), e("span", Xn, t(m.value.image_input_tokens.toLocaleString()), 1)])) : g("", !0), m.value && m.value.output_tokens > 0 && !s(ce)(m.value) ? (r(), c("div", Qn, [e("span", Jn, t(s(o)("admin.usage.outputTokens")), 1), e("span", eo, t(m.value.output_tokens.toLocaleString()), 1)])) : g("", !0), m.value && s(ce)(m.value) && s(le)(m.value) > 0 ? (r(), c("div", to, [e("span", so, t(s(o)("admin.usage.outputTokens")), 1), e("span", ao, t(s(le)(m.value).toLocaleString()), 1)])) : g("", !0), m.value && s(ce)(m.value) ? (r(), c("div", no, [e("span", oo, t(s(o)("usage.imageOutputTokens")), 1), e("span", io, t(m.value.image_output_tokens.toLocaleString()), 1)])) : g("", !0), m.value && oe(m.value) ? (r(), c("div", ro, [m.value.cache_creation_5m_tokens > 0 || m.value.cache_creation_1h_tokens > 0 || (m.value.cache_creation_30m_tokens ?? 0) > 0 || (m.value.cache_creation_12h_tokens ?? 0) > 0 ? (r(), c(z, {
          key: 0
        }, [m.value.cache_creation_5m_tokens > 0 ? (r(), c("div", co, [e("span", lo, [U(t(s(o)("admin.usage.cacheCreation5mTokens")) + " ", 1), u[8] || (u[8] = e("span", {
          class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-amber-500/20 text-amber-400 ring-1 ring-inset ring-amber-500/30"
        }, "5m", -1))]), e("span", uo, t(m.value.cache_creation_5m_tokens.toLocaleString()), 1)])) : g("", !0), m.value.cache_creation_1h_tokens > 0 ? (r(), c("div", _o, [e("span", go, [U(t(s(o)("admin.usage.cacheCreation1hTokens")) + " ", 1), u[9] || (u[9] = e("span", {
          class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-orange-500/20 text-orange-400 ring-1 ring-inset ring-orange-500/30"
        }, "1h", -1))]), e("span", mo, t(m.value.cache_creation_1h_tokens.toLocaleString()), 1)])) : g("", !0), (r(!0), c(z, null, pe([{
          ttl: "30m",
          tokens: m.value.cache_creation_30m_tokens ?? 0
        }, {
          ttl: "12h",
          tokens: m.value.cache_creation_12h_tokens ?? 0
        }], n => (r(), c(z, {
          key: n.ttl
        }, [n.tokens > 0 ? (r(), c("div", po, [e("span", ho, [U(t(s(o)("admin.usage.cacheCreationTokens")) + " ", 1), e("span", xo, t(n.ttl), 1)]), e("span", fo, t(n.tokens.toLocaleString()), 1)])) : g("", !0)], 64))), 128))], 64)) : (r(), c("div", ko, [e("span", yo, t(s(o)("admin.usage.cacheCreationTokens")), 1), e("span", vo, t(s(be)(m.value.cache_creation_tokens)), 1)]))])) : g("", !0), m.value && m.value.cache_ttl_overridden ? (r(), c("div", bo, [e("span", $o, [U(t(s(o)("usage.cacheTtlOverriddenLabel")) + " ", 1), e("span", Co, "R-" + t(m.value.cache_creation_1h_tokens > 0 ? "5m" : "1H"), 1)]), e("span", So, t(m.value.cache_creation_1h_tokens > 0 ? s(o)("usage.cacheTtlOverridden1h") : s(o)("usage.cacheTtlOverridden5m")), 1)])) : g("", !0), m.value && m.value.cache_read_tokens > 0 ? (r(), c("div", To, [e("span", Mo, t(s(o)("admin.usage.cacheReadTokens")), 1), e("span", Bo, t(m.value.cache_read_tokens.toLocaleString()), 1)])) : g("", !0)]), e("div", zo, [e("span", Lo, t(s(o)("usage.totalTokens")), 1), e("span", jo, t(((((k = m.value) == null ? void 0 : k.input_tokens) || 0) + (((C = m.value) == null ? void 0 : C.output_tokens) || 0) + (((W = m.value) == null ? void 0 : W.cache_creation_tokens) || 0) + (((N = m.value) == null ? void 0 : N.cache_read_tokens) || 0)).toLocaleString()), 1)])]), e("div", {
          class: T(["absolute top-1/2 h-0 w-0 -translate-y-1/2 border-b-[6px] border-t-[6px] border-b-transparent border-t-transparent", Le.value === "right" ? "right-full border-r-[6px] border-r-gray-900 dark:border-r-gray-800" : "left-full border-l-[6px] border-l-gray-900 dark:border-l-gray-800"])
        }, null, 2)])], 4)) : g("", !0)])), (r(), Ze(Ye, {
          to: "body"
        }, [X.value ? (r(), c("div", {
          key: 0,
          "data-testid": "usage-cost-tooltip",
          ref_key: "tooltipRef",
          ref: D,
          class: "fixed z-[9999] pointer-events-none -translate-y-1/2",
          style: ve({
            left: Q.value.x + "px",
            top: Q.value.y + "px"
          })
        }, [e("div", Fo, [e("div", Po, [e("div", Io, [e("div", Ro, t(s(o)("usage.costDetails")), 1), l.value && je(l.value.input_cost, s(ue)(l.value)) ? (r(), c("div", qo, [e("span", Oo, t(s(o)("admin.usage.inputCost")), 1), e("span", wo, t(ae(l.value.input_cost)), 1)])) : g("", !0), l.value && s(ws)(l.value) ? (r(), c("div", Ao, [e("span", Do, t(s(o)("usage.imageInputCost")), 1), e("span", Eo, "$" + t(l.value.image_input_cost.toFixed(8)), 1)])) : g("", !0), l.value && je(l.value.output_cost, s(le)(l.value)) ? (r(), c("div", No, [e("span", Uo, t(s(o)("admin.usage.outputCost")), 1), e("span", Vo, t(ae(l.value.output_cost)), 1)])) : g("", !0), l.value && s(Os)(l.value) ? (r(), c("div", Go, [e("span", Ko, t(s(o)("usage.imageOutputCost")), 1), e("span", Ho, "$" + t(l.value.image_output_cost.toFixed(8)), 1)])) : g("", !0), l.value && !s(Ce)(l.value) && (!l.value.billing_mode || l.value.billing_mode === s(Me)) ? (r(), c(z, {
          key: 4
        }, [pt(l.value) ? (r(), c(z, {
          key: 0
        }, [e("div", Wo, t(s(o)("usage.officialPrice")) + " / " + t(s(o)("usage.effectivePrice")), 1), (r(), c(z, null, pe(ht, n => e("div", {
          key: n[1],
          class: "flex items-center justify-between gap-4"
        }, [e("span", Zo, t(s(o)(`usage.${n[0]}`)), 1), e("span", Yo, [e("span", Xo, t(s(o)("usage.officialPrice")), 1), U(t(Fe(l.value, "standard", n[1])) + " ", 1), e("span", Qo, " · " + t(s(o)("usage.effectivePrice")), 1), U(t(Fe(l.value, "effective", n[1])), 1)])])), 64))], 64)) : (r(), c(z, {
          key: 1
        }, [e("div", Jo, t(s(o)("usage.effectivePriceHint")), 1), l.value && s(ue)(l.value) > 0 ? (r(), c("div", ei, [e("span", ti, t(s(o)("usage.inputTokenPrice")), 1), e("span", si, t(s(ge)(l.value.input_cost, s(ue)(l.value))) + " " + t(s(o)("usage.perMillionTokens")), 1)])) : g("", !0), l.value && s(de)(l.value) ? (r(), c("div", ai, [e("span", ni, t(s(o)("usage.imageInputTokenPrice")), 1), e("span", oi, t(s(ge)(l.value.image_input_cost ?? 0, l.value.image_input_tokens)) + " " + t(s(o)("usage.perMillionTokens")), 1)])) : g("", !0), l.value && s(le)(l.value) > 0 ? (r(), c("div", ii, [e("span", ri, t(s(o)("usage.outputTokenPrice")), 1), e("span", ci, t(s(ge)(l.value.output_cost, s(le)(l.value))) + " " + t(s(o)("usage.perMillionTokens")), 1)])) : g("", !0), l.value && s(ce)(l.value) ? (r(), c("div", li, [e("span", di, t(s(o)("usage.imageOutputTokenPrice")), 1), e("span", ui, t(s(ge)(l.value.image_output_cost ?? 0, l.value.image_output_tokens)) + " " + t(s(o)("usage.perMillionTokens")), 1)])) : g("", !0), l.value && gt(l.value) ? (r(), c(z, {
          key: 4
        }, [mt(l.value) ? (r(), c(z, {
          key: 0
        }, [e("div", _i, [e("span", gi, t(s(o)("usage.cacheWrite5mPrice")), 1), e("span", mi, t(Pe(l.value, "5m")), 1)]), e("div", pi, [e("span", hi, t(s(o)("usage.cacheWrite1hPrice")), 1), e("span", xi, t(Pe(l.value, "1h")), 1)])], 64)) : oe(l.value) ? (r(), c("div", fi, [e("span", ki, t(s(o)("usage.cacheWriteAggregatePrice")), 1), e("span", yi, t(ft(l.value)), 1)])) : g("", !0), fe(l.value) ? (r(), c("div", vi, [e("span", bi, t(s(o)("usage.cacheReadPrice")), 1), e("span", $i, t(kt(l.value)), 1)])) : g("", !0)], 64)) : g("", !0)], 64))], 64)) : l.value && s(Ce)(l.value) ? (r(), c(z, {
          key: 5
        }, [e("div", Ci, [e("span", Si, t(s(o)("usage.imageCount")), 1), e("span", Ti, t(l.value.image_count) + t(s(o)("usage.imageUnit")), 1)]), e("div", Mi, [e("span", Bi, t(s(o)("usage.imageBillingSize")), 1), e("span", zi, t(s(at)(l.value, s(o))), 1)]), e("div", Li, [e("span", ji, t(s(o)("usage.imageSizeSource")), 1), e("span", Fi, t(s(Us)(l.value, s(o))), 1)]), e("div", Pi, [e("span", Ii, t(s(o)("usage.imageInputSize")), 1), e("span", Ri, t(s(Es)(l.value, s(o))), 1)]), e("div", qi, [e("span", Oi, t(s(o)("usage.imageOutputSize")), 1), e("span", wi, t(s(Ns)(l.value, s(o))), 1)]), s(nt)(l.value) ? (r(), c("div", Ai, [e("span", Di, t(s(o)("usage.imageSizeBreakdown")), 1), e("span", Ei, t(s(nt)(l.value)), 1)])) : g("", !0), e("div", Ni, [e("span", Ui, t(s(o)("usage.imageUnitPrice")), 1), e("span", Vi, "$" + t(s(qs)(l.value).toFixed(8)), 1)]), e("div", Gi, [e("span", Ki, t(s(o)("usage.imageTotalPrice")), 1), e("span", Hi, "$" + t(((ne = l.value.total_cost) == null ? void 0 : ne.toFixed(8)) || "0.00000000"), 1)])], 64)) : (r(), c("div", Wi, [e("span", Zi, t(s(o)("usage.unitPrice")), 1), e("span", Yi, "$" + t(((Oe = (ie = l.value) == null ? void 0 : ie.total_cost) == null ? void 0 : Oe.toFixed(8)) || "0.00000000"), 1)])), l.value && _t(l.value) ? (r(), c(z, {
          key: 7
        }, [e("div", Xi, [e("span", Qi, t(s(o)("admin.usage.cacheCreation5mCost")), 1), e("span", Ji, t(ae(l.value.cache_creation_5m_cost)), 1)]), e("div", er, [e("span", tr, t(s(o)("admin.usage.cacheCreation1hCost")), 1), e("span", sr, t(ae(l.value.cache_creation_1h_cost)), 1)])], 64)) : l.value && oe(l.value) ? (r(), c("div", ar, [e("span", nr, t(s(o)("admin.usage.cacheCreationCost")), 1), e("span", or, t(ae(l.value.cache_creation_cost)), 1)])) : g("", !0), l.value && fe(l.value) ? (r(), c("div", ir, [e("span", rr, t(s(o)("admin.usage.cacheReadCost")), 1), e("span", cr, t(ae(l.value.cache_read_cost)), 1)])) : g("", !0)]), e("div", lr, [e("span", dr, t(s(o)("usage.serviceTier")), 1), e("span", ur, t(s(Ss)((we = l.value) == null ? void 0 : we.service_tier, s(o))), 1)]), e("div", _r, [e("span", gr, t(s(o)("usage.rate")), 1), e("span", mr, t(s(Xe)(((Ae = l.value) == null ? void 0 : Ae.rate_multiplier) ?? 1)) + "x", 1)]), e("div", pr, [e("span", hr, t(s(o)("usage.original")), 1), e("span", xr, "$" + t(((Ee = (De = l.value) == null ? void 0 : De.total_cost) == null ? void 0 : Ee.toFixed(8)) || "0.00000000"), 1)]), e("div", fr, [e("span", kr, t(s(o)("usage.userBilled")), 1), e("span", yr, "$" + t(((Ue = (Ne = l.value) == null ? void 0 : Ne.actual_cost) == null ? void 0 : Ue.toFixed(8)) || "0.00000000"), 1)]), s(q) ? (r(), c(z, {
          key: 0
        }, [e("div", vr, [e("span", br, t(s(o)("usage.accountMultiplier")), 1), e("span", $r, t(s(Xe)(((Ve = l.value) == null ? void 0 : Ve.account_rate_multiplier) ?? 1)) + "x", 1)]), e("div", Cr, [e("span", Sr, t(s(o)("usage.accountBilled")), 1), e("span", Tr, " $" + t(d({
          total_cost: (Ge = l.value) == null ? void 0 : Ge.total_cost,
          account_stats_cost: (Ke = l.value) == null ? void 0 : Ke.account_stats_cost,
          account_rate_multiplier: (He = l.value) == null ? void 0 : He.account_rate_multiplier
        }).toFixed(8)), 1)])], 64)) : g("", !0)]), e("div", {
          class: T(["absolute top-1/2 h-0 w-0 -translate-y-1/2 border-b-[6px] border-t-[6px] border-b-transparent border-t-transparent", H.value === "right" ? "right-full border-r-[6px] border-r-gray-900 dark:border-r-gray-800" : "left-full border-l-[6px] border-l-gray-900 dark:border-l-gray-800"])
        }, null, 2)])], 4)) : g("", !0)]))], 64);
      };
    }
  }),
  Mr = {
    class: "card min-w-0 p-4"
  },
  Br = {
    class: "mb-4 flex flex-wrap items-center justify-between gap-2"
  },
  zr = {
    class: "shrink-0 text-sm font-semibold text-gray-900 dark:text-white"
  },
  Lr = {
    key: 0,
    class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
  },
  jr = {
    key: 0,
    class: "flex h-48 items-center justify-center"
  },
  Fr = {
    key: 1,
    class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
  },
  Pr = {
    class: "h-48 w-48 shrink-0"
  },
  Ir = {
    class: "max-h-48 w-full min-w-0 flex-1 overflow-auto"
  },
  Rr = {
    class: "w-full text-xs"
  },
  qr = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Or = {
    class: "pb-2 text-left"
  },
  wr = {
    class: "pb-2 text-right"
  },
  Ar = {
    class: "pb-2 text-right"
  },
  Dr = {
    class: "pb-2 text-right"
  },
  Er = {
    key: 0,
    class: "pb-2 text-right"
  },
  Nr = {
    class: "pb-2 text-right"
  },
  Ur = ["onClick"],
  Vr = ["title"],
  Gr = {
    class: "inline-flex items-center gap-1"
  },
  Kr = {
    key: 0,
    class: "h-3 w-3 shrink-0",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  },
  Hr = {
    key: 1,
    class: "h-3 w-3 shrink-0",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  },
  Wr = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  Zr = {
    class: "py-1.5 text-right text-gray-600 dark:text-gray-400"
  },
  Yr = {
    class: "py-1.5 text-right text-green-600 dark:text-green-400"
  },
  Xr = ["title"],
  Qr = {
    key: 0,
    class: "py-1.5 text-right text-orange-500 dark:text-orange-400"
  },
  Jr = ["title"],
  ec = {
    class: "py-1.5 text-right text-gray-400 dark:text-gray-500"
  },
  tc = ["title"],
  sc = {
    key: 0
  },
  ac = ["colspan"],
  nc = {
    key: 2,
    class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  yc = Se({
    __name: "GroupDistributionChart",
    props: {
      groupStats: {},
      loading: {
        type: Boolean,
        default: !1
      },
      metric: {
        default: "tokens"
      },
      showMetricToggle: {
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
    emits: ["update:metric"],
    setup(a, {
      emit: _
    }) {
      qt.register(Ot, wt, At);
      const {
          t: d
        } = Te(),
        $ = a,
        R = _,
        o = j(null),
        F = j([]),
        v = j(!1),
        q = M(() => $.showAccountCost),
        J = M(() => q.value ? 6 : 5),
        w = async (h, x) => {
          const f = `${h}-${x}`;
          if (o.value === f) {
            o.value = null;
            return;
          }
          o.value = f, v.value = !0, F.value = [];
          try {
            const O = await Tt({
              ...$.filters,
              start_date: $.startDate,
              end_date: $.endDate,
              group_id: Number(x)
            });
            F.value = O.users || [];
          } catch {
            F.value = [];
          } finally {
            v.value = !1;
          }
        },
        G = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16"],
        P = M(() => {
          var x;
          if (!((x = $.groupStats) != null && x.length)) return [];
          const h = $.metric === "actual_cost" ? "actual_cost" : "total_tokens";
          return [...$.groupStats].sort((f, O) => L(O[h]) - L(f[h]));
        }),
        K = M(() => {
          var h;
          return (h = $.groupStats) != null && h.length ? {
            labels: P.value.map(x => x.group_name || String(x.group_id)),
            datasets: [{
              data: P.value.map(x => L($.metric === "actual_cost" ? x.actual_cost : x.total_tokens)),
              backgroundColor: G.slice(0, P.value.length),
              borderWidth: 0
            }]
          } : null;
        }),
        I = h => {
          const x = L(h.raw),
            f = h.dataset.data.reduce((D, H) => D + L(H), 0),
            O = f > 0 ? (x / f * 100).toFixed(1) : "0.0",
            Y = P.value[h.dataIndex];
          if ($.metric !== "actual_cost" || !Y || !ee(Y.actual_cost, Y.actual_cost_including_zero_output)) {
            const D = $.metric === "actual_cost" ? `$${p(x)}` : A(x);
            return `${h.label}: ${D} (${O}%)`;
          }
          const X = L(Y.actual_cost_including_zero_output),
            Q = P.value.reduce((D, H) => D + L(H.actual_cost_including_zero_output ?? H.actual_cost), 0),
            l = Q > 0 ? (X / Q * 100).toFixed(1) : "0.0";
          return [`${h.label} - ${d("usage.excludingZeroOutput")}: $${p(x)} (${O}%)`, `${d("usage.includingZeroOutput")}: $${p(X)} (${l}%)`];
        },
        Z = M(() => ({
          responsive: !0,
          maintainAspectRatio: !1,
          plugins: {
            legend: {
              display: !1
            },
            tooltip: {
              callbacks: {
                label: I
              }
            }
          }
        })),
        A = h => h >= 1e9 ? `${(h / 1e9).toFixed(2)}B` : h >= 1e6 ? `${(h / 1e6).toFixed(2)}M` : h >= 1e3 ? `${(h / 1e3).toFixed(2)}K` : h.toLocaleString(),
        te = h => L(h).toLocaleString(),
        L = h => {
          const x = Number(h);
          return Number.isFinite(x) ? x : 0;
        },
        p = h => {
          const x = L(h);
          return x >= 1e3 ? (x / 1e3).toFixed(2) + "K" : x >= 1 ? x.toFixed(2) : x >= .01 ? x.toFixed(3) : x.toFixed(4);
        };
      return (h, x) => (r(), c("div", Mr, [e("div", Br, [e("h3", zr, t(s(d)("admin.dashboard.groupDistribution")), 1), a.showMetricToggle ? (r(), c("div", Lr, [e("button", {
        type: "button",
        class: T(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", a.metric === "tokens" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: x[0] || (x[0] = f => R("update:metric", "tokens"))
      }, t(s(d)("admin.dashboard.metricTokens")), 3), e("button", {
        type: "button",
        class: T(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", a.metric === "actual_cost" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
        onClick: x[1] || (x[1] = f => R("update:metric", "actual_cost"))
      }, t(s(d)("admin.dashboard.metricActualCost")), 3)])) : g("", !0)]), a.loading ? (r(), c("div", jr, [B(Et)])) : P.value.length > 0 && K.value ? (r(), c("div", Fr, [e("div", Pr, [B(s(Dt), {
        data: K.value,
        options: Z.value
      }, null, 8, ["data", "options"])]), e("div", Ir, [e("table", Rr, [e("thead", null, [e("tr", qr, [e("th", Or, t(s(d)("admin.dashboard.group")), 1), e("th", wr, t(s(d)("admin.dashboard.requests")), 1), e("th", Ar, t(s(d)("admin.dashboard.tokens")), 1), e("th", Dr, t(s(d)("admin.dashboard.actual")), 1), q.value ? (r(), c("th", Er, t(s(d)("admin.dashboard.accountCost")), 1)) : g("", !0), e("th", Nr, t(s(d)("admin.dashboard.standard")), 1)])]), e("tbody", null, [(r(!0), c(z, null, pe(P.value, f => (r(), c(z, {
        key: f.group_id
      }, [e("tr", {
        class: T(["border-t border-gray-100 transition-colors dark:border-dark-700", a.enableBreakdown && f.group_id > 0 ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40" : ""]),
        onClick: O => a.enableBreakdown && f.group_id > 0 && w("group", f.group_id)
      }, [e("td", {
        class: T(["max-w-[100px] truncate py-1.5 font-medium", a.enableBreakdown && f.group_id > 0 ? "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" : "text-gray-900 dark:text-white"]),
        title: f.group_name || String(f.group_id)
      }, [e("span", Gr, [a.enableBreakdown && f.group_id > 0 && o.value === `group-${f.group_id}` ? (r(), c("svg", Kr, [...(x[2] || (x[2] = [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M19 9l-7 7-7-7"
      }, null, -1)]))])) : a.enableBreakdown && f.group_id > 0 ? (r(), c("svg", Hr, [...(x[3] || (x[3] = [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M9 5l7 7-7 7"
      }, null, -1)]))])) : g("", !0), U(" " + t(f.group_name || s(d)("admin.dashboard.noGroup")), 1)])], 10, Vr), e("td", Wr, t(te(f.requests)), 1), e("td", Zr, t(A(f.total_tokens)), 1), e("td", Yr, [e("div", null, "$" + t(p(f.actual_cost)), 1), s(ee)(f.actual_cost, f.actual_cost_including_zero_output) ? (r(), c("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: s(d)("usage.includingZeroOutput")
      }, t(s(d)("usage.includingZeroOutput")) + " $" + t(p(f.actual_cost_including_zero_output)), 9, Xr)) : g("", !0)]), q.value ? (r(), c("td", Qr, [e("div", null, "$" + t(p(f.account_cost)), 1), s(ee)(f.account_cost, f.account_cost_including_zero_output) ? (r(), c("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: s(d)("usage.includingZeroOutput")
      }, t(s(d)("usage.includingZeroOutput")) + " $" + t(p(f.account_cost_including_zero_output)), 9, Jr)) : g("", !0)])) : g("", !0), e("td", ec, [e("div", null, "$" + t(p(f.cost)), 1), s(ee)(f.cost, f.cost_including_zero_output) ? (r(), c("div", {
        key: 0,
        class: "text-[10px] font-normal text-gray-400 dark:text-gray-500",
        title: s(d)("usage.includingZeroOutput")
      }, t(s(d)("usage.includingZeroOutput")) + " $" + t(p(f.cost_including_zero_output)), 9, tc)) : g("", !0)])], 10, Ur), o.value === `group-${f.group_id}` ? (r(), c("tr", sc, [e("td", {
        colspan: J.value,
        class: "p-0"
      }, [B(Nt, {
        items: F.value,
        loading: v.value,
        "show-account-cost": q.value
      }, null, 8, ["items", "loading", "show-account-cost"])], 8, ac)])) : g("", !0)], 64))), 128))])])])])) : (r(), c("div", nc, t(s(d)("admin.dashboard.noDataAvailable")), 1))]));
    }
  });
export { xc as _, yc as a, kc as b, st as c, fc as d, Is as g, Je as r };
