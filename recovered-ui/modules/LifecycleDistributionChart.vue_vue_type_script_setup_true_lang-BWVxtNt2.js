import { d as P, p as $, w, y as d, A as t, L as p, E as l, u as s, a0 as g, F as v, P as V, M as f, B as r, D as h, c as k, l as C } from "./vendor-vue-mZacBF33.js";
import { u as F } from "./vendor-i18n-1r-cM2kS.js";
import { C as D, A as S, c as N, d as U, D as A } from "./vendor-chart-Epv1-fSD.js";
const O = {
    class: "card flex flex-wrap items-end gap-3 p-4",
    "data-testid": "lifecycle-analytics-filters"
  },
  R = {
    class: "flex min-w-[120px] flex-1 flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  j = {
    value: ""
  },
  B = ["value"],
  E = {
    class: "flex min-w-[120px] flex-1 flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  L = {
    value: ""
  },
  M = {
    value: "active"
  },
  I = {
    value: "error"
  },
  z = {
    value: "disabled"
  },
  T = {
    class: "flex min-w-[180px] flex-[1.5] flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  W = ["placeholder"],
  q = {
    class: "flex min-w-[110px] flex-1 flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  G = ["placeholder"],
  H = {
    class: "flex min-w-[110px] flex-1 flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  J = {
    class: "flex min-w-[110px] flex-1 flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  K = ["placeholder"],
  Q = {
    class: "flex min-w-[150px] flex-1 flex-col gap-1 text-xs text-gray-500 dark:text-dark-400"
  },
  X = {
    value: "billable"
  },
  Y = {
    value: "inclusive"
  },
  Z = {
    class: "ml-auto flex gap-2"
  },
  Pt = P({
    __name: "LifecycleAnalyticsFilters",
    props: {
      modelValue: {},
      platformOptions: {
        default: () => ["openai", "anthropic", "gemini", "antigravity", "grok", "deepseek", "kimi"]
      }
    },
    emits: ["apply", "update:modelValue"],
    setup(m, {
      emit: x
    }) {
      const o = m,
        u = x,
        {
          t: c
        } = F(),
        i = $({
          platform: o.modelValue.platform ?? "",
          type: o.modelValue.type ?? "",
          status: o.modelValue.status ?? "",
          search: o.modelValue.search ?? "",
          vendor_id: o.modelValue.vendor_id,
          group_id: o.modelValue.group_id != null ? String(o.modelValue.group_id) : "",
          min_cost: o.modelValue.min_cost != null ? String(o.modelValue.min_cost) : "",
          max_cost: o.modelValue.max_cost != null ? String(o.modelValue.max_cost) : "",
          cost_mode: o.modelValue.cost_mode ?? "billable"
        });
      w(() => o.modelValue, e => Object.assign(i, {
        platform: e.platform ?? "",
        type: e.type ?? "",
        status: e.status ?? "",
        search: e.search ?? "",
        vendor_id: e.vendor_id,
        group_id: e.group_id != null ? String(e.group_id) : "",
        min_cost: e.min_cost != null ? String(e.min_cost) : "",
        max_cost: e.max_cost != null ? String(e.max_cost) : "",
        cost_mode: e.cost_mode ?? "billable"
      }), {
        deep: !0
      });
      function y() {
        var n;
        return {
          platform: i.platform || void 0,
          status: i.status || void 0,
          search: ((n = i.search) == null ? void 0 : n.trim()) || void 0,
          group_id: i.group_id ? Number(i.group_id) : void 0,
          min_cost: i.min_cost ? Number(i.min_cost) : void 0,
          max_cost: i.max_cost ? Number(i.max_cost) : void 0,
          cost_mode: i.cost_mode || "billable"
        };
      }
      function _() {
        const e = y();
        u("update:modelValue", e), u("apply", e);
      }
      function b() {
        const e = {
          cost_mode: "billable"
        };
        Object.assign(i, {
          group_id: "",
          min_cost: "",
          max_cost: "",
          cost_mode: "billable",
          platform: "",
          status: "",
          search: ""
        }), u("update:modelValue", e), u("apply", e);
      }
      return (e, n) => (r(), d("div", O, [t("label", R, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.platform")), 1), p(t("select", {
        "onUpdate:modelValue": n[0] || (n[0] = a => i.platform = a),
        class: "input",
        "data-testid": "lifecycle-platform"
      }, [t("option", j, l(s(c)("admin.adminPolicies.lifecycleFilters.allPlatforms")), 1), (r(!0), d(v, null, V(m.platformOptions, a => (r(), d("option", {
        key: a,
        value: a
      }, l(a), 9, B))), 128))], 512), [[g, i.platform]])]), t("label", E, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.status")), 1), p(t("select", {
        "onUpdate:modelValue": n[1] || (n[1] = a => i.status = a),
        class: "input",
        "data-testid": "lifecycle-status"
      }, [t("option", L, l(s(c)("admin.adminPolicies.lifecycleFilters.allStatuses")), 1), t("option", M, l(s(c)("admin.adminPolicies.lifecycleFilters.statusActive")), 1), t("option", I, l(s(c)("admin.adminPolicies.lifecycleFilters.statusError")), 1), t("option", z, l(s(c)("admin.adminPolicies.lifecycleFilters.statusDisabled")), 1)], 512), [[g, i.status]])]), t("label", T, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.accountSearch")), 1), p(t("input", {
        "onUpdate:modelValue": n[2] || (n[2] = a => i.search = a),
        class: "input",
        placeholder: s(c)("admin.adminPolicies.lifecycleFilters.searchPlaceholder"),
        "data-testid": "lifecycle-search"
      }, null, 8, W), [[f, i.search]])]), t("label", q, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.groupId")), 1), p(t("input", {
        "onUpdate:modelValue": n[3] || (n[3] = a => i.group_id = a),
        class: "input",
        inputmode: "numeric",
        placeholder: s(c)("admin.adminPolicies.lifecycleFilters.groupPlaceholder"),
        "data-testid": "lifecycle-group"
      }, null, 8, G), [[f, i.group_id]])]), t("label", H, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.minCost")), 1), p(t("input", {
        "onUpdate:modelValue": n[4] || (n[4] = a => i.min_cost = a),
        class: "input",
        inputmode: "decimal",
        placeholder: "$0",
        "data-testid": "lifecycle-min-cost"
      }, null, 512), [[f, i.min_cost]])]), t("label", J, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.maxCost")), 1), p(t("input", {
        "onUpdate:modelValue": n[5] || (n[5] = a => i.max_cost = a),
        class: "input",
        inputmode: "decimal",
        placeholder: s(c)("admin.adminPolicies.lifecycleFilters.maxCostPlaceholder"),
        "data-testid": "lifecycle-max-cost"
      }, null, 8, K), [[f, i.max_cost]])]), t("label", Q, [t("span", null, l(s(c)("admin.adminPolicies.lifecycleFilters.costMode")), 1), p(t("select", {
        "onUpdate:modelValue": n[6] || (n[6] = a => i.cost_mode = a),
        class: "input",
        "data-testid": "lifecycle-cost-mode"
      }, [t("option", X, l(s(c)("admin.adminPolicies.lifecycleFilters.billable")), 1), t("option", Y, l(s(c)("admin.adminPolicies.lifecycleFilters.inclusive")), 1)], 512), [[g, i.cost_mode]])]), t("div", Z, [t("button", {
        type: "button",
        class: "btn btn-secondary px-3 text-xs",
        "data-testid": "lifecycle-reset",
        onClick: b
      }, l(s(c)("admin.adminPolicies.lifecycleFilters.reset")), 1), t("button", {
        type: "button",
        class: "btn btn-primary px-3 text-xs",
        "data-testid": "lifecycle-apply",
        onClick: _
      }, l(s(c)("admin.adminPolicies.lifecycleFilters.apply")), 1)])]));
    }
  }),
  tt = {
    class: "card p-4",
    "data-testid": "lifecycle-distribution-card"
  },
  et = {
    class: "mb-4 flex items-start justify-between gap-3"
  },
  lt = {
    class: "text-sm font-semibold text-gray-900 dark:text-white"
  },
  it = {
    key: 0,
    class: "mt-1 text-xs text-gray-500 dark:text-dark-400"
  },
  st = {
    class: "rounded-full bg-primary-50 px-2 py-1 text-[10px] font-medium text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
  },
  at = {
    key: 0,
    class: "grid gap-4 md:grid-cols-[180px_1fr] md:items-center"
  },
  ot = {
    class: "mx-auto h-44 w-44"
  },
  ct = {
    class: "max-h-52 overflow-auto"
  },
  nt = {
    class: "w-full text-xs"
  },
  dt = {
    class: "border-b border-gray-100 text-gray-500 dark:border-dark-700 dark:text-dark-400"
  },
  rt = {
    class: "px-2 py-2 text-left"
  },
  mt = {
    class: "px-2 py-2 text-right"
  },
  ut = {
    class: "px-2 py-2 text-right"
  },
  pt = {
    key: 0,
    class: "px-2 py-2 text-right"
  },
  xt = {
    class: "px-2 py-2 font-medium text-gray-800 dark:text-dark-100"
  },
  _t = {
    class: "px-2 py-2 text-right tabular-nums text-gray-600 dark:text-dark-300"
  },
  ft = {
    class: "px-2 py-2 text-right tabular-nums text-gray-600 dark:text-dark-300"
  },
  yt = {
    key: 0,
    class: "px-2 py-2 text-right tabular-nums text-primary-600 dark:text-primary-300"
  },
  bt = {
    key: 1,
    class: "flex h-44 items-center justify-center text-sm text-gray-500 dark:text-dark-400"
  },
  vt = P({
    __name: "LifecycleDistributionChart",
    props: {
      title: {},
      description: {
        default: ""
      },
      mode: {},
      bands: {}
    },
    setup(m) {
      D.register(S, N, U);
      const x = m,
        {
          t: o
        } = F(),
        u = k(() => x.bands),
        c = k(() => ({
          labels: u.value.map(e => e.label),
          datasets: [{
            data: u.value.map(e => x.mode === "cost" ? e.total_cost : e.account_count),
            backgroundColor: ["#0f766e", "#14b8a6", "#22c55e", "#f59e0b", "#f97316", "#ef4444"],
            borderWidth: 2,
            borderColor: "rgba(255,255,255,0.9)"
          }]
        })),
        i = {
          responsive: !0,
          maintainAspectRatio: !1,
          plugins: {
            legend: {
              display: !1
            },
            tooltip: {
              enabled: !0
            }
          }
        };
      function y(e) {
        return new Intl.NumberFormat().format(e);
      }
      function _(e) {
        return e == null || !Number.isFinite(e) ? "—" : `${(e * 100).toFixed(1)}%`;
      }
      function b(e) {
        return "cost_ratio" in e ? e.cost_ratio : null;
      }
      return (e, n) => (r(), d("section", tt, [t("div", et, [t("div", null, [t("h3", lt, l(m.title), 1), m.description ? (r(), d("p", it, l(m.description), 1)) : h("", !0)]), t("span", st, l(m.mode === "cost" ? s(o)("admin.adminPolicies.lifecycleDistribution.byCost") : s(o)("admin.adminPolicies.lifecycleDistribution.byCount")), 1)]), u.value.length ? (r(), d("div", at, [t("div", ot, [C(s(A), {
        data: c.value,
        options: i
      }, null, 8, ["data"])]), t("div", ct, [t("table", nt, [t("thead", null, [t("tr", dt, [t("th", rt, l(s(o)("admin.adminPolicies.lifecycleDistribution.colRange")), 1), t("th", mt, l(s(o)("admin.adminPolicies.lifecycleDistribution.colCount")), 1), t("th", ut, l(s(o)("admin.adminPolicies.lifecycleDistribution.colRatio")), 1), m.mode === "cost" ? (r(), d("th", pt, l(s(o)("admin.adminPolicies.lifecycleDistribution.colCostRatio")), 1)) : h("", !0)])]), t("tbody", null, [(r(!0), d(v, null, V(u.value, a => (r(), d("tr", {
        key: a.label,
        class: "border-b border-gray-50 last:border-0 dark:border-dark-700/70"
      }, [t("td", xt, l(a.label), 1), t("td", _t, l(y(a.account_count)), 1), t("td", ft, l(_(a.ratio)), 1), m.mode === "cost" ? (r(), d("td", yt, l(_(b(a))), 1)) : h("", !0)]))), 128))])])])])) : (r(), d("div", bt, l(s(o)("admin.adminPolicies.lifecycleDistribution.noData")), 1))]));
    }
  });
export { Pt as _, vt as a };
