import { D as z } from "./DateRangePicker-BjHyxIR4.js";
import { S as L } from "./Select-Cc9QzODT.js";
import { s as A, _ as G } from "./index-BTWvRt85.js";
import { d as q, w as M, a as Q, y, l as k, r as F, u as o, c as B, K as R, D as O, E as u, G as K, A as l, W as P, Z as W, B as v, o as Z, Q as H, C as J, F as X } from "./vendor-vue-mZacBF33.js";
import { u as j } from "./vendor-i18n-1r-cM2kS.js";
const Y = {
    class: "min-w-52"
  },
  _ = {
    key: 0,
    role: "status",
    class: "px-3 py-2 text-xs text-gray-500"
  },
  ee = {
    key: 1,
    role: "alert",
    class: "px-3 py-2 text-xs text-red-600"
  },
  ae = {
    key: 2,
    role: "status",
    class: "px-3 py-2 text-xs text-gray-500"
  },
  te = q({
    __name: "UsageUserSelect",
    props: {
      modelValue: {},
      selectedLabel: {}
    },
    emits: ["update:modelValue", "change"],
    setup(n, {
      emit: E
    }) {
      const r = n,
        i = E,
        {
          t: e
        } = j(),
        p = F([]),
        c = F(null),
        f = F(!1),
        I = F(!1),
        C = F("");
      let w = 0,
        S = 0;
      const V = B(() => {
        const d = [...p.value];
        return c.value && !d.some(s => {
          var h;
          return s.id === ((h = c.value) == null ? void 0 : h.id);
        }) && d.unshift(c.value), [{
          value: null,
          label: e("admin.dashboard.allConsumers")
        }, ...d.map(s => ({
          value: s.id,
          label: s.email,
          user: s
        }))];
      });
      M(() => [r.modelValue, r.selectedLabel], async ([d, s]) => {
        const h = ++S;
        if (d == null) {
          c.value = null;
          return;
        }
        const g = p.value.find(b => b.id === d);
        if (c.value = g ?? {
          id: d,
          email: s || `#${d}`,
          deleted: !1
        }, !(g || s)) try {
          const b = await A.users.getById(d, !0);
          h === S && r.modelValue === d && (c.value = {
            id: d,
            email: b.email || `#${d}`,
            deleted: !!b.deleted_at
          });
        } catch {}
      }, {
        immediate: !0
      });
      function x() {
        ++w, f.value = !1, I.value = !1;
      }
      function T(d) {
        x(), C.value = d.trim(), p.value = [], f.value = !0;
      }
      async function $(d) {
        T(d);
        const s = w;
        try {
          const h = await A.usage.searchUsers(C.value);
          if (s !== w) return;
          p.value = [...h].sort((g, b) => Number(g.deleted) - Number(b.deleted));
        } catch {
          s === w && (I.value = !0);
        } finally {
          s === w && (f.value = !1);
        }
      }
      function U(d) {
        var g;
        const s = typeof d == "number" && Number.isInteger(d) && d > 0 ? d : null,
          h = s == null ? null : p.value.find(b => b.id === s) ?? (((g = c.value) == null ? void 0 : g.id) === s ? c.value : null);
        x(), ++S, c.value = h, i("update:modelValue", s), i("change", s, h);
      }
      return Q(() => {
        w++, S++;
      }), (d, s) => (v(), y("div", Y, [k(L, {
        "model-value": n.modelValue,
        options: V.value,
        "aria-label": o(e)("admin.dashboard.consumerFilter"),
        "search-placeholder": o(e)("admin.usage.searchUserPlaceholder"),
        placeholder: o(e)("admin.dashboard.allConsumers"),
        loading: f.value,
        searchable: !0,
        clearable: "",
        remote: "",
        onOpen: s[2] || (s[2] = h => $("")),
        onClose: x,
        onSearchChange: T,
        onSearch: $,
        onChange: U
      }, {
        footer: R(() => [f.value ? (v(), y("p", _, u(o(e)("common.loading")), 1)) : I.value ? (v(), y("p", ee, [K(u(o(e)("admin.dashboard.scopeOptionsFailed")) + " ", 1), l("button", {
          type: "button",
          class: "ml-1 underline",
          onKeydown: s[0] || (s[0] = W(P(() => {}, ["stop"]), ["enter"])),
          onClick: s[1] || (s[1] = P(h => $(C.value), ["stop"]))
        }, u(o(e)("common.tryAgain")), 33)])) : p.value.length === 0 ? (v(), y("p", ae, u(o(e)("common.noOptionsFound")), 1)) : O("", !0)]),
        _: 1
      }, 8, ["model-value", "options", "aria-label", "search-placeholder", "placeholder", "loading"])]));
    }
  }),
  ne = {
    class: "card space-y-3 p-4"
  },
  oe = ["data-testid"],
  se = {
    class: "flex w-full min-w-0 items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300 sm:w-auto"
  },
  de = {
    class: "flex w-full min-w-0 items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300 sm:w-auto"
  },
  le = ["data-testid"],
  re = {
    class: "flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-gray-300 hover:text-gray-900 dark:border-dark-600 dark:bg-dark-800 dark:text-dark-300 dark:hover:border-dark-500 dark:hover:text-white"
  },
  ie = {
    class: "flex items-center gap-2"
  },
  ce = {
    class: "absolute left-0 top-full z-20 mt-1 flex w-[min(32rem,calc(100vw-2rem))] min-w-0 flex-wrap items-center gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-lg shadow-black/5 dark:border-dark-700 dark:bg-dark-900 dark:shadow-black/20 sm:left-auto sm:right-0"
  },
  ue = ["value", "data-testid", "aria-label"],
  me = {
    key: 0,
    value: "invalid",
    disabled: ""
  },
  pe = {
    value: "all"
  },
  he = {
    value: "admin"
  },
  be = {
    value: "vendor"
  },
  ve = {
    value: "account"
  },
  ge = {
    class: "ml-auto flex min-w-0 items-center gap-2"
  },
  ye = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  fe = {
    class: "w-28"
  },
  we = ["data-testid"],
  xe = ["data-testid", "disabled", "aria-busy"],
  ke = {
    class: "text-xs text-gray-500"
  },
  Oe = ["data-testid"],
  Ie = ["data-testid"],
  $e = q({
    __name: "UsageFilterBar",
    props: {
      startDate: {},
      endDate: {},
      consumerId: {},
      consumerLabel: {
        default: ""
      },
      scopeType: {},
      scopeId: {},
      vendorId: {},
      accountId: {},
      granularity: {},
      adminOptions: {},
      vendorOptions: {},
      accountOptions: {},
      scopeOptionsLoading: {
        type: Boolean
      },
      accountOptionsLoading: {
        type: Boolean
      },
      scopeOptionsError: {
        type: Boolean
      },
      invalidConsumerScope: {
        type: Boolean
      },
      invalidOwnerScope: {
        type: Boolean
      },
      refreshDisabled: {
        type: Boolean
      },
      loading: {
        type: Boolean
      },
      testIdPrefix: {
        default: ""
      }
    },
    emits: ["update:startDate", "update:endDate", "update:consumerId", "update:scopeType", "update:scopeId", "update:vendorId", "update:accountId", "update:granularity", "date-change", "consumer-change", "scope-change", "owner-change", "vendor-change", "account-change", "granularity-change", "reset-scope", "refresh", "retry-scope"],
    setup(n, {
      emit: E
    }) {
      const r = n,
        i = E,
        {
          t: e
        } = j(),
        p = F(null),
        c = t => `${r.testIdPrefix}${t}`;
      function f(t, a, m) {
        return [{
          id: 0,
          name: m
        }, ...(a > 0 && !t.some(D => D.id === a) ? [{
          id: a,
          name: `#${a}`
        }] : []), ...t.map(D => ({
          ...D
        }))];
      }
      const I = B(() => f(r.scopeType === "admin" ? r.adminOptions : r.vendorOptions, r.scopeId, e("admin.dashboard.allOwners"))),
        C = B(() => f(r.vendorOptions, r.vendorId, e("admin.dashboard.allVendors"))),
        w = B(() => f(r.accountOptions, r.accountId, e("admin.dashboard.allAccounts"))),
        S = B(() => {
          var t, a, m;
          return r.invalidOwnerScope || r.scopeType === "invalid" ? e("admin.dashboard.selectScope") : r.scopeType === "account" ? [r.vendorId > 0 ? (t = C.value.find(N => N.id === r.vendorId)) == null ? void 0 : t.name : "", r.accountId > 0 ? (a = w.value.find(N => N.id === r.accountId)) == null ? void 0 : a.name : ""].filter(Boolean).join(" / ") || e("admin.dashboard.allOwners") : ((m = I.value.find(D => D.id === r.scopeId)) == null ? void 0 : m.name) || e("admin.dashboard.allOwners");
        }),
        V = B(() => [{
          value: "day",
          label: e("admin.dashboard.day")
        }, {
          value: "hour",
          label: e("admin.dashboard.hour")
        }]);
      function x(t) {
        const a = typeof t == "number" || typeof t == "string" ? Number(t) : 0;
        return Number.isSafeInteger(a) && a > 0 ? a : 0;
      }
      function T(t, a) {
        i("update:consumerId", t), i("consumer-change", t, a);
      }
      function $(t) {
        i("update:scopeType", t.target.value), i("scope-change");
      }
      function U(t) {
        i("update:scopeId", x(t)), i("owner-change");
      }
      function d(t) {
        i("update:vendorId", x(t)), i("vendor-change");
      }
      function s(t) {
        i("update:accountId", x(t)), i("account-change");
      }
      function h(t) {
        t !== "day" && t !== "hour" || (i("update:granularity", t), i("granularity-change"));
      }
      function g(t) {
        var m;
        const a = t.target;
        !(a instanceof Element) || !((m = p.value) != null && m.open) || p.value.contains(a) || a.closest(".select-dropdown-portal") || (p.value.open = !1);
      }
      function b(t) {
        t.key === "Escape" && p.value && (p.value.open = !1);
      }
      return Z(() => {
        document.addEventListener("click", g, !0), document.addEventListener("keydown", b, !0);
      }), H(() => {
        document.removeEventListener("click", g, !0), document.removeEventListener("keydown", b, !0);
      }), (t, a) => (v(), y("div", ne, [l("div", {
        "data-testid": n.testIdPrefix ? c("filter-row") : "dashboard-filter-row",
        class: "flex flex-wrap items-center gap-3"
      }, [l("label", se, [l("span", null, u(o(e)("admin.dashboard.timeRange")), 1), k(z, {
        "start-date": n.startDate,
        "end-date": n.endDate,
        "include-time": !0,
        "onUpdate:startDate": a[0] || (a[0] = m => i("update:startDate", m)),
        "onUpdate:endDate": a[1] || (a[1] = m => i("update:endDate", m)),
        onChange: a[2] || (a[2] = m => i("date-change", m))
      }, null, 8, ["start-date", "end-date"])]), l("div", de, [l("span", null, u(o(e)("admin.dashboard.consumerFilter")), 1), k(te, {
        "model-value": n.consumerId,
        "data-testid": c("consumer-select"),
        class: "min-w-0 flex-1 sm:w-56 sm:flex-none",
        "selected-label": n.consumerLabel,
        onChange: T
      }, null, 8, ["model-value", "data-testid", "selected-label"])]), l("details", {
        ref_key: "ownerFilterDetails",
        ref: p,
        "data-testid": c("owner-filter-details"),
        class: "group relative w-full min-w-0 sm:w-auto sm:min-w-[180px]"
      }, [l("summary", re, [l("span", ie, [k(G, {
        name: "filter",
        size: "xs",
        class: "text-gray-400"
      }), l("span", null, u(o(e)("admin.dashboard.ownerFilter")) + ": " + u(S.value), 1)]), a[6] || (a[6] = l("span", {
        class: "text-[10px] text-gray-400 transition group-open:rotate-180"
      }, "⌄", -1))]), l("div", ce, [l("select", {
        value: n.scopeType,
        "data-testid": c("scope-type"),
        "aria-label": o(e)("admin.dashboard.ownerFilter"),
        class: "input h-8 min-w-[120px] text-xs",
        onChange: $
      }, [n.scopeType === "invalid" ? (v(), y("option", me, u(o(e)("admin.dashboard.invalidOwnerScope")), 1)) : O("", !0), l("option", pe, u(o(e)("admin.dashboard.allOwners")), 1), l("option", he, u(o(e)("admin.dashboard.adminOwnerFilter")), 1), l("option", be, u(o(e)("admin.dashboard.vendorOwnerFilter")), 1), l("option", ve, u(o(e)("admin.dashboard.vendorAgentFilter")), 1)], 40, ue), n.scopeType === "admin" || n.scopeType === "vendor" ? (v(), J(L, {
        key: 0,
        "model-value": n.scopeId,
        "data-testid": c("scope-owner"),
        class: "min-w-44",
        options: I.value,
        "value-key": "id",
        "label-key": "name",
        placeholder: o(e)("admin.dashboard.selectScope"),
        "aria-label": o(e)("admin.dashboard.selectScope"),
        disabled: n.scopeOptionsLoading,
        searchable: !0,
        clearable: "",
        onChange: U
      }, null, 8, ["model-value", "data-testid", "options", "placeholder", "aria-label", "disabled"])) : O("", !0), n.scopeType === "account" ? (v(), y(X, {
        key: 1
      }, [k(L, {
        "model-value": n.vendorId,
        "data-testid": c("scope-vendor"),
        class: "min-w-40",
        options: C.value,
        "value-key": "id",
        "label-key": "name",
        placeholder: o(e)("admin.dashboard.selectSupplier"),
        "aria-label": o(e)("admin.dashboard.vendorFilter"),
        disabled: n.scopeOptionsLoading,
        searchable: !0,
        clearable: "",
        onChange: d
      }, null, 8, ["model-value", "data-testid", "options", "placeholder", "aria-label", "disabled"]), k(L, {
        "model-value": n.accountId,
        "data-testid": c("scope-account"),
        class: "min-w-40",
        options: w.value,
        "value-key": "id",
        "label-key": "name",
        placeholder: o(e)("admin.dashboard.selectAccount"),
        "aria-label": o(e)("admin.dashboard.vendorAgentFilter"),
        disabled: n.scopeOptionsLoading || n.accountOptionsLoading,
        searchable: !0,
        clearable: "",
        onChange: s
      }, null, 8, ["model-value", "data-testid", "options", "placeholder", "aria-label", "disabled"])], 64)) : O("", !0)])], 8, le), l("div", ge, [l("span", ye, u(o(e)("admin.dashboard.granularity")), 1), l("div", fe, [k(L, {
        "model-value": n.granularity,
        "aria-label": o(e)("admin.dashboard.granularity"),
        options: V.value,
        onChange: h
      }, null, 8, ["model-value", "aria-label", "options"])])]), n.scopeType !== "all" ? (v(), y("button", {
        key: 0,
        type: "button",
        "data-testid": c("scope-reset"),
        class: "btn btn-secondary",
        onClick: a[3] || (a[3] = m => i("reset-scope"))
      }, u(o(e)("admin.dashboard.allOwners")), 9, we)) : O("", !0), l("button", {
        type: "button",
        "data-testid": c("scope-refresh"),
        class: "btn btn-secondary",
        disabled: n.refreshDisabled || n.loading,
        "aria-busy": n.loading,
        onClick: a[4] || (a[4] = m => i("refresh"))
      }, u(o(e)("common.refresh")), 9, xe)], 8, oe), l("p", ke, u(o(e)("admin.dashboard.consumerOwnerScopeNote")), 1), n.invalidConsumerScope || n.invalidOwnerScope || n.scopeType === "invalid" ? (v(), y("p", {
        key: 0,
        "data-testid": c("invalid-scope-error"),
        role: "alert",
        class: "text-sm text-red-600"
      }, u(o(e)("admin.dashboard.invalidScopeFilter")), 9, Oe)) : O("", !0), n.scopeOptionsError ? (v(), y("div", {
        key: 1,
        "data-testid": c("scope-error"),
        role: "alert",
        class: "flex items-center gap-3 text-sm text-red-600"
      }, [K(u(o(e)("admin.dashboard.scopeOptionsFailed")) + " ", 1), l("button", {
        type: "button",
        class: "btn btn-secondary",
        onClick: a[5] || (a[5] = m => i("retry-scope"))
      }, u(o(e)("common.tryAgain")), 1)], 8, Ie)) : O("", !0)]));
    }
  });
export { $e as _ };
