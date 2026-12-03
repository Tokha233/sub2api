import { D as w } from "./DataTable-CubB2AM0.js";
import { _ as f } from "./index-BTWvRt85.js";
import { d as x, C as T, c as k, O as _, K as d, A as s, u as n, l as y, E as o, z as m, y as c, B as i, D as h, I as M, L as $, M as C } from "./vendor-vue-mZacBF33.js";
import { u as v } from "./vendor-i18n-1r-cM2kS.js";
const U = {
    class: "rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-dark-800"
  },
  I = {
    class: "rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-dark-800"
  },
  B = {
    key: 1,
    class: "text-gray-400"
  },
  D = {
    class: "text-xs text-gray-500 dark:text-dark-400"
  },
  V = {
    class: "flex items-center gap-2"
  },
  z = ["title", "onClick"],
  H = ["title", "onClick"],
  N = {
    class: "py-8 text-center text-sm text-gray-500 dark:text-dark-400"
  },
  G = x({
    __name: "ModelMappingsTable",
    props: {
      mappings: {},
      loading: {
        type: Boolean,
        default: !1
      },
      readonly: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["edit", "delete"],
    setup(t) {
      const p = t,
        {
          t: a
        } = v(),
        g = k(() => [{
          key: "id",
          label: "ID",
          sortable: !0,
          class: "w-16"
        }, {
          key: "downstream_model_prefix",
          label: a("sharedUi.modelMappingsTable.columns.downstreamModelPrefix"),
          sortable: !0
        }, {
          key: "upstream_model",
          label: a("sharedUi.modelMappingsTable.columns.upstreamModel"),
          sortable: !0
        }, {
          key: "account_type",
          label: a("sharedUi.modelMappingsTable.columns.accountType"),
          sortable: !0,
          class: "w-28"
        }, {
          key: "effort",
          label: a("sharedUi.modelMappingsTable.columns.effort"),
          sortable: !0,
          class: "w-24"
        }, {
          key: "enabled",
          label: a("common.status"),
          sortable: !0,
          class: "w-20"
        }, ...(p.readonly ? [{
          key: "updated_at",
          label: a("sharedUi.modelMappingsTable.columns.updatedAt"),
          sortable: !0,
          class: "min-w-[10rem]"
        }] : [{
          key: "actions",
          label: a("common.actions"),
          sortable: !1,
          class: "w-20"
        }])]);
      function u(l) {
        if (!l) return "—";
        const r = new Date(String(l));
        return Number.isNaN(r.getTime()) ? String(l) : r.toLocaleString();
      }
      return (l, r) => (i(), T(w, {
        columns: g.value,
        data: t.mappings,
        loading: t.loading,
        "virtualize-threshold": 100
      }, _({
        "cell-downstream_model_prefix": d(({
          row: e
        }) => [s("code", U, o(e.downstream_model_prefix), 1)]),
        "cell-upstream_model": d(({
          row: e
        }) => [s("code", I, o(e.upstream_model), 1)]),
        "cell-account_type": d(({
          row: e
        }) => [s("span", {
          class: m(["badge", e.account_type === "oauth" ? "badge-blue" : "badge-purple"])
        }, o(e.account_type === "oauth" ? "OAuth" : "API Key"), 3)]),
        "cell-effort": d(({
          row: e
        }) => [e.effort ? (i(), c("span", {
          key: 0,
          class: m(["badge", e.effort === "high" ? "badge-orange" : "badge-gray"])
        }, o(e.effort), 3)) : (i(), c("span", B, "—"))]),
        "cell-enabled": d(({
          row: e
        }) => [s("span", {
          class: m(["badge", e.enabled ? "badge-green" : "badge-red"])
        }, o(e.enabled ? n(a)("sharedUi.modelMappingsTable.enabled") : n(a)("sharedUi.modelMappingsTable.disabled")), 3)]),
        "cell-updated_at": d(({
          row: e
        }) => [s("span", D, o(u(e.updated_at)), 1)]),
        empty: d(() => [s("div", N, o(n(a)("sharedUi.modelMappingsTable.empty")), 1)]),
        _: 2
      }, [t.readonly ? void 0 : {
        name: "cell-actions",
        fn: d(({
          row: e
        }) => [s("div", V, [s("button", {
          type: "button",
          class: "btn-icon btn-icon-sm text-blue-600 hover:text-blue-800 dark:text-blue-400",
          title: n(a)("common.edit"),
          onClick: b => l.$emit("edit", e)
        }, [y(f, {
          name: "edit",
          size: "sm"
        })], 8, z), s("button", {
          type: "button",
          class: "btn-icon btn-icon-sm text-red-600 hover:text-red-800 dark:text-red-400",
          title: n(a)("common.delete"),
          onClick: b => l.$emit("delete", e)
        }, [y(f, {
          name: "trash",
          size: "sm"
        })], 8, H)])]),
        key: "0"
      }]), 1032, ["columns", "data", "loading"]));
    }
  }),
  P = {
    class: "text-lg font-semibold tracking-tight text-gray-900 dark:text-white"
  },
  S = {
    key: 0,
    class: "mt-1 text-[13px] text-gray-500 dark:text-dark-400"
  },
  A = {
    class: "flex w-full flex-wrap items-center justify-end gap-3 lg:w-auto"
  },
  j = {
    class: "relative w-full sm:w-64"
  },
  E = ["aria-label", "placeholder", "data-testid"],
  K = ["data-testid"],
  L = ["data-testid"],
  J = x({
    __name: "ResourcePageToolbar",
    props: {
      title: {},
      showHeading: {
        type: Boolean,
        default: !0
      },
      showMobileHeading: {
        type: Boolean,
        default: !0
      },
      description: {
        default: ""
      },
      modelValue: {
        default: ""
      },
      visibleCount: {},
      totalCount: {},
      placeholder: {
        default: void 0
      },
      searchTestId: {
        default: "resource-search"
      },
      resetTestId: {
        default: "resource-reset"
      },
      countTestId: {
        default: void 0
      }
    },
    emits: ["update:modelValue"],
    setup(t, {
      emit: p
    }) {
      const a = t,
        g = p,
        {
          t: u
        } = v(),
        l = k({
          get: () => a.modelValue,
          set: r => g("update:modelValue", r)
        });
      return (r, e) => (i(), c("div", {
        class: m(["flex flex-col gap-4 lg:flex-row lg:items-start", t.showHeading ? "lg:justify-between" : "lg:justify-start"])
      }, [t.showHeading || t.showMobileHeading ? (i(), c("div", {
        key: 0,
        class: m(["min-w-0", t.showHeading ? "" : "lg:hidden"])
      }, [s("h2", P, o(t.title), 1), t.description ? (i(), c("p", S, o(t.description), 1)) : h("", !0)], 2)) : h("", !0), s("div", A, [s("div", j, [y(f, {
        name: "search",
        size: "md",
        class: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
      }), $(s("input", {
        "onUpdate:modelValue": e[0] || (e[0] = b => l.value = b),
        type: "search",
        class: "input pl-10",
        "aria-label": t.title,
        placeholder: t.placeholder ?? n(u)("sharedUi.resourcePageToolbar.searchPlaceholder"),
        "data-testid": t.searchTestId
      }, null, 8, E), [[C, l.value, void 0, {
        trim: !0
      }]])]), s("span", {
        class: "whitespace-nowrap text-xs tabular-nums text-gray-500 dark:text-dark-400",
        "data-testid": t.countTestId
      }, o(n(u)("sharedUi.resourcePageToolbar.count", {
        visible: t.visibleCount,
        total: t.totalCount
      })), 9, K), l.value ? (i(), c("button", {
        key: 0,
        type: "button",
        class: "btn btn-secondary h-9 px-3 text-xs",
        "data-testid": t.resetTestId,
        onClick: e[1] || (e[1] = b => l.value = "")
      }, o(n(u)("common.reset")), 9, L)) : h("", !0), M(r.$slots, "actions")])], 2));
    }
  });
export { G as _, J as a };
