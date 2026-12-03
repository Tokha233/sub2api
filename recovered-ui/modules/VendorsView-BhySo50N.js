import { d as Ve, w as me, C as pe, u as l, K as $, y as d, D as b, r as i, E as o, A as e, F as q, P as F, c as B, L as P, G, a1 as W, W as $e, B as r, M as H, z as Ce, o as dt, l as x, _ as ut } from "./vendor-vue-mZacBF33.js";
import { r as ct, p as vt } from "./usePersistedFilters-XSOzPsgw.js";
import { m as ie, aw as re, j as T, a as mt, _ as D, s as L } from "./index-BTWvRt85.js";
import { _ as pt } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { T as _t } from "./TablePageLayout-DlWhis0a.js";
import { D as ft } from "./DataTable-CubB2AM0.js";
import { P as yt } from "./Pagination-DZro0usr.js";
import { S as gt } from "./Select-Cc9QzODT.js";
import { _ as bt } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-CCJ_15pR.js";
import { u as Ie } from "./vendor-i18n-1r-cM2kS.js";
import { h as Se } from "./usageCosts-BmMZdH4W.js";
import "./vendor-misc-CMkc2-zc.js"; /* empty css                                                                  */
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
import "./usePersistedPageSize-x0WpaIWh.js";
const xt = {
    key: 0,
    class: "py-12 text-center text-sm text-gray-500"
  },
  ht = {
    class: "rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
  },
  kt = {
    class: "grid gap-3 sm:grid-cols-2"
  },
  wt = ["onUpdate:modelValue"],
  Pt = {
    class: "block text-sm"
  },
  St = {
    class: "text-gray-500"
  },
  $t = {
    class: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
  },
  Ct = {
    class: "form-label"
  },
  Vt = ["onUpdate:modelValue", "min"],
  It = {
    class: "grid gap-4 sm:grid-cols-2"
  },
  zt = {
    class: "form-label"
  },
  Ut = {
    class: "grid grid-cols-2 gap-2 rounded-xl border border-gray-200 p-3 dark:border-gray-700"
  },
  Et = ["value"],
  At = {
    class: "form-label"
  },
  Tt = {
    class: "grid grid-cols-2 gap-2 rounded-xl border border-gray-200 p-3 dark:border-gray-700"
  },
  Mt = ["value"],
  Dt = {
    class: "flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm dark:border-blue-800 dark:bg-blue-950/30"
  },
  Lt = {
    key: 0,
    class: "text-sm text-red-600"
  },
  jt = {
    class: "flex justify-end gap-3"
  },
  Ot = ["disabled"],
  Rt = Ve({
    __name: "VendorSelfServicePolicyModal",
    props: {
      show: {
        type: Boolean
      },
      vendorId: {}
    },
    emits: ["close", "saved"],
    setup(K, {
      emit: t
    }) {
      const m = K,
        M = t,
        {
          t: p
        } = Ie(),
        S = i(!1),
        k = i(!1),
        C = i(""),
        _ = i(null),
        w = ["anthropic", "openai", "gemini", "antigravity", "grok", "kimi", "zhipu", "deepseek", "minimax"],
        E = ["oauth", "setup-token", "apikey", "upstream", "bedrock", "service_account"],
        u = ["can_create_accounts", "can_bulk_import", "can_update_credentials", "can_reauthorize_oauth", "can_test_accounts", "can_pause_accounts", "can_request_retire", "can_manage_proxies", "can_manage_groups", "can_manage_policy_templates", "can_manage_cc_templates", "can_view_account_stats", "can_schedule_account_tests", "can_duplicate_accounts", "can_refresh_oauth_tokens", "can_recover_account_state", "can_reset_account_quota", "can_set_account_privacy", "can_create_spark_shadows"],
        I = B(() => u.map(f => ({
          key: f,
          label: p(`admin.adminPolicies.vendorSelfServicePolicy.flags.${f}.label`),
          hint: p(`admin.adminPolicies.vendorSelfServicePolicy.flags.${f}.hint`)
        }))),
        z = [{
          key: "max_accounts",
          min: 0
        }, {
          key: "max_proxies",
          min: 0
        }, {
          key: "max_groups",
          min: 0
        }, {
          key: "max_policy_templates",
          min: 0
        }, {
          key: "max_cc_templates",
          min: 0
        }, {
          key: "max_pending_accounts",
          min: 0
        }, {
          key: "max_concurrency_per_account",
          min: 1
        }, {
          key: "max_priority",
          min: 0
        }, {
          key: "max_bulk_import",
          min: 1
        }],
        j = B(() => z.map(f => ({
          ...f,
          label: p(`admin.adminPolicies.vendorSelfServicePolicy.limits.${f.key}`)
        })));
      async function V() {
        if (m.vendorId) {
          S.value = !0, C.value = "";
          try {
            _.value = await re.getSelfServicePolicy(m.vendorId);
          } catch (f) {
            C.value = T(f, p("admin.adminPolicies.vendorSelfServicePolicy.loadError"));
          } finally {
            S.value = !1;
          }
        }
      }
      async function Q() {
        if (!(!m.vendorId || !_.value)) {
          k.value = !0, C.value = "";
          try {
            _.value = await re.updateSelfServicePolicy(m.vendorId, _.value), M("saved"), M("close");
          } catch (f) {
            C.value = T(f, p("admin.adminPolicies.vendorSelfServicePolicy.saveError"));
          } finally {
            k.value = !1;
          }
        }
      }
      return me(() => [m.show, m.vendorId], ([f]) => {
        f && V();
      }), (f, h) => (r(), pe(ie, {
        show: K.show,
        title: l(p)("admin.adminPolicies.vendorSelfServicePolicy.title"),
        onClose: h[4] || (h[4] = c => f.$emit("close"))
      }, {
        default: $(() => [S.value ? (r(), d("div", xt, o(l(p)("admin.adminPolicies.vendorSelfServicePolicy.loading")), 1)) : _.value ? (r(), d("form", {
          key: 1,
          class: "space-y-5",
          onSubmit: $e(Q, ["prevent"])
        }, [e("div", ht, o(l(p)("admin.adminPolicies.vendorSelfServicePolicy.infoBox")), 1), e("div", kt, [(r(!0), d(q, null, F(I.value, c => (r(), d("label", {
          key: c.key,
          class: "flex items-start gap-3 rounded-xl border border-gray-200 p-3 dark:border-gray-700"
        }, [P(e("input", {
          "onUpdate:modelValue": U => _.value[c.key] = U,
          type: "checkbox",
          class: "mt-1"
        }, null, 8, wt), [[W, _.value[c.key]]]), e("span", null, [e("strong", Pt, o(c.label), 1), e("small", St, o(c.hint), 1)])]))), 128))]), e("div", $t, [(r(!0), d(q, null, F(j.value, c => (r(), d("label", {
          key: c.key,
          class: "block"
        }, [e("span", Ct, o(c.label), 1), P(e("input", {
          "onUpdate:modelValue": U => _.value[c.key] = U,
          type: "number",
          min: c.min,
          class: "input",
          required: ""
        }, null, 8, Vt), [[H, _.value[c.key], void 0, {
          number: !0
        }]])]))), 128))]), e("div", It, [e("fieldset", null, [e("legend", zt, o(l(p)("admin.adminPolicies.vendorSelfServicePolicy.allowedPlatforms")), 1), e("div", Ut, [(r(), d(q, null, F(w, c => e("label", {
          key: c,
          class: "flex items-center gap-2 text-sm"
        }, [P(e("input", {
          "onUpdate:modelValue": h[0] || (h[0] = U => _.value.allowed_platforms = U),
          type: "checkbox",
          value: c
        }, null, 8, Et), [[W, _.value.allowed_platforms]]), G(o(c), 1)])), 64))])]), e("fieldset", null, [e("legend", At, o(l(p)("admin.adminPolicies.vendorSelfServicePolicy.allowedAccountTypes")), 1), e("div", Tt, [(r(), d(q, null, F(E, c => e("label", {
          key: c,
          class: "flex items-center gap-2 text-sm"
        }, [P(e("input", {
          "onUpdate:modelValue": h[1] || (h[1] = U => _.value.allowed_account_types = U),
          type: "checkbox",
          value: c
        }, null, 8, Mt), [[W, _.value.allowed_account_types]]), G(o(c), 1)])), 64))])])]), e("label", Dt, [P(e("input", {
          "onUpdate:modelValue": h[2] || (h[2] = c => _.value.require_account_approval = c),
          type: "checkbox"
        }, null, 512), [[W, _.value.require_account_approval]]), G(" " + o(l(p)("admin.adminPolicies.vendorSelfServicePolicy.requireApprovalLabel")), 1)]), C.value ? (r(), d("p", Lt, o(C.value), 1)) : b("", !0), e("div", jt, [e("button", {
          type: "button",
          class: "btn btn-secondary",
          onClick: h[3] || (h[3] = c => f.$emit("close"))
        }, o(l(p)("admin.adminPolicies.vendorSelfServicePolicy.cancel")), 1), e("button", {
          type: "submit",
          class: "btn btn-primary",
          disabled: k.value
        }, o(k.value ? l(p)("admin.adminPolicies.vendorSelfServicePolicy.saving") : l(p)("admin.adminPolicies.vendorSelfServicePolicy.save")), 9, Ot)])], 32)) : b("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  qt = {
    key: 0,
    class: "py-12 text-center text-sm text-gray-500"
  },
  Ft = {
    key: 1,
    class: "space-y-3"
  },
  Zt = {
    class: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
  },
  Nt = {
    class: "flex items-center gap-2"
  },
  Bt = {
    class: "mt-1 text-xs text-gray-500"
  },
  Gt = {
    key: 0,
    class: "mt-1 text-xs text-red-600"
  },
  Wt = {
    key: 0,
    class: "flex gap-2"
  },
  Ht = ["disabled", "onClick"],
  Kt = ["disabled", "onClick"],
  Qt = {
    key: 0,
    class: "py-12 text-center text-sm text-gray-500"
  },
  Yt = {
    key: 1,
    class: "text-sm text-red-600"
  },
  Jt = Ve({
    __name: "VendorAccountReviewModal",
    props: {
      show: {
        type: Boolean
      },
      vendorId: {}
    },
    emits: ["close"],
    setup(K) {
      const t = K,
        {
          t: m
        } = Ie(),
        M = i([]),
        p = i(!1),
        S = i(null),
        k = i("");
      async function C() {
        if (t.vendorId) {
          p.value = !0, k.value = "";
          try {
            M.value = await re.listReviewAccounts(t.vendorId);
          } catch (w) {
            k.value = T(w, m("vendorPortal.accountReview.loadFailed"));
          } finally {
            p.value = !1;
          }
        }
      }
      async function _(w, E) {
        if (t.vendorId) {
          S.value = w.id, k.value = "";
          try {
            const u = E ? await re.approveAccount(t.vendorId, w.id) : await re.rejectAccount(t.vendorId, w.id),
              I = M.value.findIndex(z => z.id === w.id);
            I >= 0 && (M.value[I] = u);
          } catch (u) {
            k.value = T(u, m("vendorPortal.accountReview.reviewFailed"));
          } finally {
            S.value = null;
          }
        }
      }
      return me(() => [t.show, t.vendorId], ([w]) => {
        w && C();
      }), (w, E) => (r(), pe(ie, {
        show: K.show,
        title: l(m)("vendorPortal.accountReview.title"),
        onClose: E[0] || (E[0] = u => w.$emit("close"))
      }, {
        default: $(() => [p.value ? (r(), d("div", qt, o(l(m)("vendorPortal.accountReview.loading")), 1)) : (r(), d("div", Ft, [(r(!0), d(q, null, F(M.value, u => (r(), d("article", {
          key: u.id,
          class: "rounded-xl border border-gray-200 p-4 dark:border-gray-700"
        }, [e("div", Zt, [e("div", null, [e("div", Nt, [e("strong", null, o(u.name), 1), e("span", {
          class: Ce(["badge", u.review_status === "approved" ? "badge-green" : u.review_status === "pending_review" ? "badge-yellow" : "badge-red"])
        }, o(u.review_status), 3)]), e("p", Bt, "#" + o(u.id) + " · " + o(u.platform) + "/" + o(u.type) + " · " + o(l(m)("vendorPortal.accountReview.concurrency", {
          value: u.concurrency
        })) + " · " + o(l(m)("vendorPortal.accountReview.priority", {
          value: u.priority
        })), 1), u.error_message ? (r(), d("p", Gt, o(u.error_message), 1)) : b("", !0)]), u.review_status === "pending_review" ? (r(), d("div", Wt, [e("button", {
          class: "btn btn-secondary",
          disabled: S.value === u.id,
          onClick: I => _(u, !1)
        }, o(l(m)("vendorPortal.accountReview.reject")), 9, Ht), e("button", {
          class: "btn btn-primary",
          disabled: S.value === u.id,
          onClick: I => _(u, !0)
        }, o(l(m)("vendorPortal.accountReview.approve")), 9, Kt)])) : b("", !0)])]))), 128)), M.value.length ? b("", !0) : (r(), d("div", Qt, o(l(m)("vendorPortal.accountReview.empty")), 1)), k.value ? (r(), d("p", Yt, o(k.value), 1)) : b("", !0)]))]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  Xt = {
    class: "flex flex-wrap items-center gap-3"
  },
  ea = ["placeholder", "aria-label"],
  ta = {
    class: "flex flex-1 flex-wrap items-center justify-end gap-2"
  },
  aa = ["disabled", "title"],
  sa = {
    key: 0,
    role: "alert",
    class: "mb-3 flex items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300"
  },
  la = ["disabled"],
  oa = {
    key: 1,
    role: "alert",
    class: "mb-3 flex items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300"
  },
  na = ["disabled"],
  ia = {
    class: "inline-flex flex-col tabular-nums text-sm"
  },
  ra = ["title"],
  da = ["title"],
  ua = {
    class: "inline-flex flex-col tabular-nums text-sm"
  },
  ca = ["title"],
  va = ["title"],
  ma = {
    class: "inline-flex flex-col tabular-nums text-sm"
  },
  pa = ["title"],
  _a = ["title"],
  fa = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  ya = {
    class: "flex items-center gap-1.5"
  },
  ga = ["onClick", "title"],
  ba = ["onClick", "title"],
  xa = ["onClick", "title"],
  ha = ["onClick", "title"],
  ka = ["onClick", "title"],
  wa = ["onClick", "title"],
  Pa = ["onClick", "title"],
  Sa = {
    class: "form-label"
  },
  $a = {
    class: "form-label"
  },
  Ca = {
    key: 0
  },
  Va = {
    class: "form-label"
  },
  Ia = {
    key: 1
  },
  za = {
    class: "form-label"
  },
  Ua = {
    key: 2,
    role: "alert",
    class: "flex items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300"
  },
  Ea = ["disabled"],
  Aa = {
    key: 3,
    role: "status",
    class: "text-sm text-gray-500"
  },
  Ta = ["disabled"],
  Ma = {
    class: "form-label"
  },
  Da = {
    class: "grid max-h-44 gap-2 overflow-y-auto rounded border border-gray-200 p-3 dark:border-gray-700"
  },
  La = ["value"],
  ja = {
    class: "form-label"
  },
  Oa = {
    class: "grid max-h-44 gap-2 overflow-y-auto rounded border border-gray-200 p-3 dark:border-gray-700"
  },
  Ra = ["value"],
  qa = {
    key: 0
  },
  Fa = {
    class: "form-label"
  },
  Za = {
    class: "grid max-h-44 gap-2 overflow-y-auto rounded border border-gray-200 p-3 dark:border-gray-700"
  },
  Na = ["value"],
  Ba = {
    class: "flex justify-end gap-3 pt-2"
  },
  Ga = ["disabled"],
  Wa = {
    class: "space-y-3"
  },
  Ha = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  Ka = {
    key: 0,
    role: "alert",
    class: "flex items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300"
  },
  Qa = ["disabled"],
  Ya = ["placeholder"],
  Ja = ["disabled"],
  Xa = {
    class: "flex items-center justify-between text-xs text-gray-500"
  },
  es = {
    class: "flex items-center gap-2"
  },
  ts = ["checked", "disabled"],
  as = {
    class: "max-h-64 overflow-y-auto rounded border border-gray-200 dark:border-gray-700"
  },
  ss = ["id", "value", "disabled"],
  ls = ["for"],
  os = {
    key: 0,
    class: "ml-2 text-xs text-gray-400"
  },
  ns = {
    key: 0,
    class: "px-3 py-4 text-center text-sm text-gray-400"
  },
  is = {
    class: "flex items-center justify-end gap-2 text-xs"
  },
  rs = ["disabled"],
  ds = ["disabled"],
  us = {
    class: "flex justify-end gap-3 pt-4"
  },
  cs = ["disabled"],
  vs = {
    class: "space-y-3"
  },
  ms = {
    class: "text-sm text-gray-500"
  },
  ps = ["placeholder"],
  _s = {
    class: "flex justify-end pt-4"
  },
  fs = ["disabled"],
  Ts = Ve({
    __name: "VendorsView",
    setup(K) {
      const {
          t
        } = Ie(),
        m = mt(),
        M = ut(),
        p = i(!1),
        S = i(""),
        k = i(!1),
        C = i(!1),
        _ = i(!1),
        w = i([]),
        E = i(""),
        u = i(1),
        I = i(20),
        z = i([]),
        j = i(!1),
        V = i(null),
        Q = i(""),
        f = i(!1),
        h = i(null),
        c = i([]),
        U = i(!1),
        ee = i(null),
        de = i(!1),
        Y = i(""),
        _e = i(!1),
        ze = i(null),
        fe = i(!1),
        Ue = i(null),
        ye = i([]),
        ge = i([]),
        be = i([]),
        ue = i(""),
        Z = i(1),
        ce = i(0),
        A = i(!1),
        N = i(""),
        O = i(!1),
        R = i("");
      let xe = !1,
        he = !1,
        ke = !1,
        te = !1,
        ae = !1,
        se = !1;
      const Ee = B(() => Math.max(1, Math.ceil(ce.value / 50))),
        Le = B(() => z.value.length > 0 && z.value.every(s => c.value.includes(s.id))),
        ve = B(() => {
          const s = E.value.trim().toLocaleLowerCase();
          return s ? w.value.filter(n => [n.id, n.username, n.email, n.status].some(y => String(y ?? "").toLocaleLowerCase().includes(s))) : w.value;
        }),
        je = ct("admin-vendors-sort-v2", {
          key: "id",
          order: "desc"
        }),
        J = i(je);
      function Oe(s, n) {
        J.value = {
          key: s,
          order: n
        }, u.value = 1, vt("admin-vendors-sort-v2", J.value);
      }
      const Re = B(() => J.value.order === "asc" ? "asc" : "desc"),
        qe = B(() => [...ve.value].sort((s, n) => {
          const y = J.value.key,
            a = s[y],
            g = n[y],
            ne = typeof a == "number" && typeof g == "number" ? a - g : String(a ?? "").localeCompare(String(g ?? ""), void 0, {
              numeric: !0
            });
          return (J.value.order === "asc" ? ne : -ne) || n.id - s.id;
        })),
        Fe = B(() => {
          const s = (u.value - 1) * I.value;
          return qe.value.slice(s, s + I.value);
        });
      function Ze(s) {
        u.value = Math.max(1, s);
      }
      function Ne(s) {
        !Number.isFinite(s) || s <= 0 || (I.value = Math.trunc(s), u.value = 1);
      }
      me(E, () => {
        u.value = 1;
      }), me(() => ve.value.length, s => {
        const n = Math.max(1, Math.ceil(s / I.value));
        u.value > n && (u.value = n);
      });
      const Ae = () => ({
          username: "",
          email: "",
          password: "",
          status: "active",
          policy_template_ids: [],
          cc_template_ids: [],
          group_ids: []
        }),
        v = i(Ae());
      function Te() {
        return ye.value.filter(s => s.is_default).map(s => s.id);
      }
      function Me() {
        return ge.value.filter(s => s.is_default).map(s => s.id);
      }
      function De() {
        const s = be.value.filter(y => y.vendor_assignable !== !1 && y.status !== "inactive"),
          n = s.filter(y => {
            const a = y.name.trim().toLocaleLowerCase().replace(/\s+/g, "-");
            return a === "default" || a === "default-group" || a.endsWith("-default") || a.endsWith("-default-group");
          });
        return (n.length > 0 ? n : s).map(y => y.id);
      }
      const Be = [{
          value: "active",
          label: "Active"
        }, {
          value: "suspended",
          label: "Suspended"
        }],
        Ge = [{
          key: "id",
          label: "ID",
          sortable: !0,
          width: "60px"
        }, {
          key: "username",
          label: t("admin.vendors.username")
        }, {
          key: "email",
          label: t("admin.vendors.email")
        }, {
          key: "status",
          label: t("common.status"),
          width: "90px"
        }, {
          key: "account_count",
          label: t("admin.vendors.accountCount"),
          width: "100px"
        }, {
          key: "proxy_count",
          label: t("admin.vendors.proxyCount"),
          width: "100px"
        }, {
          key: "today_usage",
          label: t("admin.vendors.todayUsage"),
          width: "110px"
        }, {
          key: "usage_7d",
          label: t("admin.vendors.usage7d"),
          width: "110px"
        }, {
          key: "usage_30d",
          label: t("admin.vendors.usage30d"),
          width: "110px"
        }, {
          key: "created_at",
          label: t("common.createdAt"),
          width: "160px"
        }, {
          key: "actions",
          label: t("common.actions"),
          width: "140px"
        }];
      function X(s) {
        if (s == null || typeof s == "string" && !s.trim()) return "—";
        const n = typeof s == "number" || typeof s == "string" ? Number(s) : NaN;
        return Number.isFinite(n) ? `$${n.toFixed(4)}` : "—";
      }
      function We(s) {
        return new Date(s).toLocaleString();
      }
      function He(s) {
        M.push({
          path: "/admin/vendor-usage",
          query: {
            owner_user_id: String(s.id)
          }
        });
      }
      async function le() {
        if (!p.value) {
          p.value = !0, S.value = "";
          try {
            const s = await L.vendors.list();
            w.value = s, u.value = 1;
          } catch (s) {
            S.value = T(s, t("common.unknownError")), m.showError(S.value);
          } finally {
            p.value = !1;
          }
        }
      }
      async function we() {
        if (O.value) return;
        O.value = !0, R.value = "";
        const s = await Promise.allSettled([L.vendors.listPolicyTemplates(), L.vendors.listCCTemplates(), L.vendors.listGroups()]),
          [n, y, a] = s;
        n.status === "fulfilled" && (ye.value = n.value, xe = !0, te && j.value && !V.value && (v.value.policy_template_ids = Te(), te = !1)), y.status === "fulfilled" && (ge.value = y.value, he = !0, ae && j.value && !V.value && (v.value.cc_template_ids = Me(), ae = !1)), a.status === "fulfilled" && (be.value = a.value, ke = !0, se && j.value && !V.value && (v.value.group_ids = De(), se = !1));
        const g = [t("admin.vendors.policyTemplates"), t("admin.vendors.ccTemplates"), t("admin.vendors.groups")];
        R.value = s.flatMap((ne, rt) => ne.status === "rejected" ? [`${g[rt]}: ${T(ne.reason, t("common.unknownError"))}`] : []).join("; "), O.value = !1;
      }
      function Ke() {
        V.value = null, Q.value = "", v.value = Ae(), te = !xe, ae = !he, se = !ke, xe && (v.value.policy_template_ids = Te()), he && (v.value.cc_template_ids = Me()), ke && (v.value.group_ids = De()), j.value = !0;
      }
      function Qe(s) {
        te = !1, ae = !1, se = !1, V.value = s.id, Q.value = s.username, v.value = {
          username: s.username,
          email: s.email,
          password: "",
          status: s.status,
          policy_template_ids: [...(s.policy_template_ids ?? [])],
          cc_template_ids: [...(s.cc_template_ids ?? [])],
          group_ids: [...(s.group_ids ?? [])]
        }, j.value = !0;
      }
      function Pe() {
        j.value = !1, V.value = null, Q.value = "", te = !1, ae = !1, se = !1;
      }
      async function Ye() {
        if (!(O.value || R.value)) {
          k.value = !0;
          try {
            if (V.value) {
              const s = {
                email: v.value.email,
                status: v.value.status,
                policy_template_ids: v.value.policy_template_ids,
                cc_template_ids: v.value.cc_template_ids,
                group_ids: v.value.group_ids,
                ...(v.value.username.trim() !== Q.value.trim() ? {
                  username: v.value.username.trim()
                } : {})
              };
              await L.vendors.update(V.value, s);
            } else await L.vendors.create(v.value);
            m.showSuccess(t("common.savedSuccessfully")), Pe(), await le();
          } catch (s) {
            m.showError(T(s, t("common.unknownError")));
          } finally {
            k.value = !1;
          }
        }
      }
      async function Je(s) {
        h.value = s.id, c.value = [...(s.proxy_ids ?? [])], ue.value = "", Z.value = 1, z.value = [], ce.value = 0, f.value = !0, await oe(1);
      }
      async function oe(s) {
        A.value = !0, N.value = "";
        try {
          const n = await L.vendors.listAssignableProxies({
            page: s,
            limit: 50,
            q: ue.value
          });
          z.value = n.proxies, ce.value = n.total, Z.value = s;
        } catch (n) {
          N.value = T(n, t("common.unknownError"));
        } finally {
          A.value = !1;
        }
      }
      async function Xe() {
        await oe(1);
      }
      function et(s) {
        const n = s.target.checked,
          y = z.value.map(a => a.id);
        c.value = n ? Array.from(new Set([...c.value, ...y])) : c.value.filter(a => !y.includes(a));
      }
      async function tt() {
        if (!(!h.value || A.value || N.value)) {
          C.value = !0;
          try {
            await L.vendors.assignProxies(h.value, c.value), m.showSuccess(t("common.savedSuccessfully")), f.value = !1;
          } catch (s) {
            m.showError(T(s, t("common.unknownError")));
          } finally {
            C.value = !1;
          }
        }
      }
      function at(s) {
        h.value = s.id, Y.value = "", de.value = !0;
      }
      function st(s) {
        ze.value = s.id, _e.value = !0;
      }
      function lt(s) {
        Ue.value = s.id, fe.value = !0;
      }
      async function ot() {
        if (!(!h.value || Y.value.length < 8)) {
          _.value = !0;
          try {
            await L.vendors.setPassword(h.value, Y.value), m.showSuccess(t("common.savedSuccessfully")), de.value = !1;
          } catch (s) {
            m.showError(T(s, t("common.unknownError")));
          } finally {
            _.value = !1;
          }
        }
      }
      function nt(s) {
        ee.value = s, U.value = !0;
      }
      async function it() {
        if (ee.value) try {
          await L.vendors.delete(ee.value.id), m.showSuccess(t("common.deletedSuccessfully")), U.value = !1, ee.value = null, await le();
        } catch (s) {
          m.showError(T(s, t("common.unknownError")));
        }
      }
      return dt(() => {
        le(), we();
      }), (s, n) => (r(), pe(pt, null, {
        default: $(() => {
          var y;
          return [x(_t, null, {
            filters: $(() => [e("div", Xt, [P(e("input", {
              "onUpdate:modelValue": n[0] || (n[0] = a => E.value = a),
              "data-testid": "vendor-search",
              type: "search",
              autocomplete: "off",
              class: "input w-full sm:w-64",
              placeholder: l(t)("admin.vendors.searchPlaceholder"),
              "aria-label": l(t)("admin.vendors.searchPlaceholder")
            }, null, 8, ea), [[H, E.value]]), e("div", ta, [e("button", {
              onClick: le,
              disabled: p.value,
              class: "btn btn-secondary",
              title: l(t)("common.refresh")
            }, [x(D, {
              name: "refresh",
              size: "md",
              class: Ce(p.value ? "animate-spin" : "")
            }, null, 8, ["class"])], 8, aa), e("button", {
              onClick: Ke,
              class: "btn btn-primary"
            }, [x(D, {
              name: "plus",
              size: "md",
              class: "mr-2"
            }), G(" " + o(l(t)("admin.vendors.create")), 1)])])])]),
            table: $(() => [S.value ? (r(), d("div", sa, [e("span", null, o(S.value), 1), e("button", {
              type: "button",
              class: "btn btn-secondary",
              disabled: p.value,
              onClick: le
            }, [x(D, {
              name: "refresh",
              size: "sm",
              class: "mr-2"
            }), G(o(l(t)("common.tryAgain")), 1)], 8, la)])) : b("", !0), R.value ? (r(), d("div", oa, [e("span", null, o(R.value), 1), e("button", {
              type: "button",
              class: "btn btn-secondary",
              disabled: O.value,
              onClick: we
            }, o(l(t)("common.refresh")), 9, na)])) : b("", !0), x(ft, {
              columns: Ge,
              data: Fe.value,
              loading: p.value,
              "row-key": "id",
              "actions-count": 7,
              "default-sort-key": J.value.key,
              "default-sort-order": Re.value,
              "server-side-sort": !0,
              onSort: Oe
            }, {
              "cell-status": $(({
                row: a
              }) => [e("span", {
                class: Ce([a.status === "active" ? "badge-green" : "badge-yellow", "badge"])
              }, o(a.status === "active" ? l(t)("common.active") : l(t)("admin.vendors.suspended")), 3)]),
              "cell-today_usage": $(({
                row: a
              }) => [e("span", ia, [e("span", {
                title: l(t)("usage.excludingZeroOutput")
              }, o(X(a.today_usage)), 9, ra), l(Se)(a.today_usage, a.today_usage_including_zero_output) ? (r(), d("span", {
                key: 0,
                class: "text-[10px] text-gray-400",
                title: l(t)("usage.includingZeroOutput")
              }, o(l(t)("usage.includingZeroOutput")) + " " + o(X(a.today_usage_including_zero_output)), 9, da)) : b("", !0)])]),
              "cell-usage_7d": $(({
                row: a
              }) => [e("span", ua, [e("span", {
                title: l(t)("usage.excludingZeroOutput")
              }, o(X(a.usage_7d)), 9, ca), l(Se)(a.usage_7d, a.usage_7d_including_zero_output) ? (r(), d("span", {
                key: 0,
                class: "text-[10px] text-gray-400",
                title: l(t)("usage.includingZeroOutput")
              }, o(l(t)("usage.includingZeroOutput")) + " " + o(X(a.usage_7d_including_zero_output)), 9, va)) : b("", !0)])]),
              "cell-usage_30d": $(({
                row: a
              }) => [e("span", ma, [e("span", {
                title: l(t)("usage.excludingZeroOutput")
              }, o(X(a.usage_30d)), 9, pa), l(Se)(a.usage_30d, a.usage_30d_including_zero_output) ? (r(), d("span", {
                key: 0,
                class: "text-[10px] text-gray-400",
                title: l(t)("usage.includingZeroOutput")
              }, o(l(t)("usage.includingZeroOutput")) + " " + o(X(a.usage_30d_including_zero_output)), 9, _a)) : b("", !0)])]),
              "cell-created_at": $(({
                row: a
              }) => [e("span", fa, o(We(a.created_at)), 1)]),
              "cell-actions": $(({
                row: a
              }) => [e("div", ya, [e("button", {
                onClick: g => He(a),
                class: "btn-icon btn-icon-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400",
                title: l(t)("admin.vendors.viewUsage")
              }, [x(D, {
                name: "chart",
                size: "sm"
              })], 8, ga), e("button", {
                onClick: g => Je(a),
                class: "btn-icon btn-icon-sm text-blue-600 hover:text-blue-800 dark:text-blue-400",
                title: l(t)("admin.vendors.assignProxies")
              }, [x(D, {
                name: "server",
                size: "sm"
              })], 8, ba), e("button", {
                onClick: g => Qe(a),
                class: "btn-icon btn-icon-sm text-gray-600 hover:text-gray-800 dark:text-gray-400",
                title: l(t)("common.edit")
              }, [x(D, {
                name: "edit",
                size: "sm"
              })], 8, xa), e("button", {
                onClick: g => st(a),
                class: "btn-icon btn-icon-sm text-emerald-600 hover:text-emerald-800 dark:text-emerald-400",
                title: l(t)("admin.adminPages.vendors.selfServicePolicy")
              }, [x(D, {
                name: "shield",
                size: "sm"
              })], 8, ha), e("button", {
                onClick: g => lt(a),
                class: "btn-icon btn-icon-sm text-cyan-600 hover:text-cyan-800 dark:text-cyan-400",
                title: l(t)("admin.adminPages.vendors.accountReview")
              }, [x(D, {
                name: "check",
                size: "sm"
              })], 8, ka), e("button", {
                onClick: g => at(a),
                class: "btn-icon btn-icon-sm text-amber-600 hover:text-amber-800 dark:text-amber-400",
                title: l(t)("admin.vendors.resetPassword")
              }, [x(D, {
                name: "key",
                size: "sm"
              })], 8, wa), e("button", {
                onClick: g => nt(a),
                class: "btn-icon btn-icon-sm text-red-600 hover:text-red-800 dark:text-red-400",
                title: l(t)("common.delete")
              }, [x(D, {
                name: "trash",
                size: "sm"
              })], 8, Pa)])]),
              _: 1
            }, 8, ["data", "loading", "default-sort-key", "default-sort-order"]), ve.value.length > 0 ? (r(), pe(yt, {
              key: 2,
              page: u.value,
              total: ve.value.length,
              "page-size": I.value,
              "show-page-size-selector": !0,
              "onUpdate:page": Ze,
              "onUpdate:pageSize": Ne
            }, null, 8, ["page", "total", "page-size"])) : b("", !0)]),
            _: 1
          }), x(ie, {
            show: j.value,
            title: V.value ? l(t)("admin.vendors.edit") : l(t)("admin.vendors.create"),
            onClose: Pe
          }, {
            default: $(() => [e("form", {
              onSubmit: $e(Ye, ["prevent"]),
              class: "space-y-4"
            }, [e("div", null, [e("label", Sa, o(l(t)("admin.vendors.username")), 1), P(e("input", {
              "onUpdate:modelValue": n[1] || (n[1] = a => v.value.username = a),
              type: "text",
              class: "input",
              required: "",
              autocomplete: "username"
            }, null, 512), [[H, v.value.username]])]), e("div", null, [e("label", $a, o(l(t)("admin.vendors.email")), 1), P(e("input", {
              "onUpdate:modelValue": n[2] || (n[2] = a => v.value.email = a),
              type: "email",
              class: "input",
              required: "",
              autocomplete: "email"
            }, null, 512), [[H, v.value.email]])]), V.value ? b("", !0) : (r(), d("div", Ca, [e("label", Va, o(l(t)("admin.vendors.password")), 1), P(e("input", {
              "onUpdate:modelValue": n[3] || (n[3] = a => v.value.password = a),
              type: "password",
              class: "input",
              required: ""
            }, null, 512), [[H, v.value.password]])])), V.value ? (r(), d("div", Ia, [e("label", za, o(l(t)("common.status")), 1), x(gt, {
              modelValue: v.value.status,
              "onUpdate:modelValue": n[4] || (n[4] = a => v.value.status = a),
              options: Be
            }, null, 8, ["modelValue"])])) : b("", !0), R.value ? (r(), d("div", Ua, [e("span", null, o(R.value), 1), e("button", {
              type: "button",
              class: "btn btn-secondary",
              disabled: O.value,
              onClick: we
            }, o(l(t)("common.refresh")), 9, Ea)])) : b("", !0), O.value ? (r(), d("p", Aa, o(l(t)("common.loading")), 1)) : b("", !0), e("fieldset", {
              disabled: O.value || !!R.value,
              class: "grid gap-4 border-t border-gray-200 pt-4 sm:grid-cols-3 dark:border-gray-700"
            }, [e("div", null, [e("label", Ma, o(l(t)("admin.vendors.policyTemplates")), 1), e("div", Da, [(r(!0), d(q, null, F(ye.value, a => (r(), d("label", {
              key: a.id,
              class: "flex cursor-pointer items-center gap-2 text-sm"
            }, [P(e("input", {
              "onUpdate:modelValue": n[5] || (n[5] = g => v.value.policy_template_ids = g),
              type: "checkbox",
              value: a.id
            }, null, 8, La), [[W, v.value.policy_template_ids]]), e("span", null, o(a.name), 1)]))), 128))])]), e("div", null, [e("label", ja, o(l(t)("admin.vendors.ccTemplates")), 1), e("div", Oa, [(r(!0), d(q, null, F(ge.value, a => (r(), d("label", {
              key: a.id,
              class: "flex cursor-pointer items-center gap-2 text-sm"
            }, [P(e("input", {
              "onUpdate:modelValue": n[6] || (n[6] = g => v.value.cc_template_ids = g),
              type: "checkbox",
              value: a.id
            }, null, 8, Ra), [[W, v.value.cc_template_ids]]), e("span", null, [G(o(a.name), 1), a.is_default ? (r(), d("small", qa, " · " + o(l(t)("admin.vendors.defaultOption")), 1)) : b("", !0)])]))), 128))])]), e("div", null, [e("label", Fa, o(l(t)("admin.vendors.groups")), 1), e("div", Za, [(r(!0), d(q, null, F(be.value, a => (r(), d("label", {
              key: a.id,
              class: "flex cursor-pointer items-center gap-2 text-sm"
            }, [P(e("input", {
              "onUpdate:modelValue": n[7] || (n[7] = g => v.value.group_ids = g),
              type: "checkbox",
              value: a.id
            }, null, 8, Na), [[W, v.value.group_ids]]), e("span", null, o(a.name), 1)]))), 128))])])], 8, Ta), e("div", Ba, [e("button", {
              type: "button",
              onClick: Pe,
              class: "btn btn-secondary"
            }, o(l(t)("common.cancel")), 1), e("button", {
              type: "submit",
              disabled: k.value || O.value || !!R.value,
              class: "btn btn-primary"
            }, o(k.value ? l(t)("common.saving") : l(t)("common.save")), 9, Ga)])], 32)]),
            _: 1
          }, 8, ["show", "title"]), x(ie, {
            show: f.value,
            title: l(t)("admin.vendors.assignProxies"),
            onClose: n[14] || (n[14] = a => f.value = !1)
          }, {
            default: $(() => [e("div", Wa, [e("p", Ha, o(l(t)("admin.vendors.assignProxiesHint")), 1), N.value ? (r(), d("div", Ka, [e("span", null, o(N.value), 1), e("button", {
              type: "button",
              class: "btn btn-secondary",
              disabled: A.value,
              onClick: n[8] || (n[8] = a => oe(Z.value))
            }, o(l(t)("common.refresh")), 9, Qa)])) : b("", !0), e("form", {
              class: "flex gap-2",
              onSubmit: $e(Xe, ["prevent"])
            }, [P(e("input", {
              "onUpdate:modelValue": n[9] || (n[9] = a => ue.value = a),
              class: "input flex-1",
              placeholder: l(t)("admin.vendors.proxySearchPlaceholder")
            }, null, 8, Ya), [[H, ue.value]]), e("button", {
              type: "submit",
              class: "btn btn-secondary",
              disabled: A.value
            }, o(l(t)("common.search")), 9, Ja)], 32), e("div", Xa, [e("span", null, o(l(t)("admin.vendors.proxyMatches", {
              total: ce.value
            })), 1), e("label", es, [e("input", {
              type: "checkbox",
              checked: Le.value,
              disabled: A.value || !z.value.length,
              onChange: et
            }, null, 40, ts), G(o(l(t)("admin.vendors.selectCurrentPage")), 1)])]), e("div", as, [(r(!0), d(q, null, F(z.value, a => (r(), d("div", {
              key: a.id,
              class: "flex items-center gap-3 border-b border-gray-100 px-3 py-2 last:border-0 dark:border-gray-800"
            }, [P(e("input", {
              id: `proxy-${a.id}`,
              "onUpdate:modelValue": n[10] || (n[10] = g => c.value = g),
              value: a.id,
              type: "checkbox",
              disabled: A.value || !!N.value,
              class: "h-4 w-4 rounded border-gray-300"
            }, null, 8, ss), [[W, c.value]]), e("label", {
              for: `proxy-${a.id}`,
              class: "flex-1 cursor-pointer text-sm"
            }, [G(o(a.name || a.host), 1), a.display_url ? (r(), d("span", os, o(a.display_url), 1)) : b("", !0)], 8, ls)]))), 128)), z.value.length === 0 && !N.value ? (r(), d("div", ns, o(A.value ? l(t)("common.loading") : l(t)("admin.vendors.noProxies")), 1)) : b("", !0)]), e("div", is, [e("button", {
              type: "button",
              class: "btn btn-secondary",
              disabled: A.value || Z.value <= 1,
              onClick: n[11] || (n[11] = a => oe(Z.value - 1))
            }, o(l(t)("common.prev")), 9, rs), e("span", null, o(Z.value) + " / " + o(Ee.value), 1), e("button", {
              type: "button",
              class: "btn btn-secondary",
              disabled: A.value || Z.value >= Ee.value,
              onClick: n[12] || (n[12] = a => oe(Z.value + 1))
            }, o(l(t)("common.next")), 9, ds)])]), e("div", us, [e("button", {
              onClick: n[13] || (n[13] = a => f.value = !1),
              class: "btn btn-secondary"
            }, o(l(t)("common.cancel")), 1), e("button", {
              onClick: tt,
              disabled: C.value || A.value || !!N.value,
              class: "btn btn-primary"
            }, o(C.value ? l(t)("common.saving") : l(t)("common.save")), 9, cs)])]),
            _: 1
          }, 8, ["show", "title"]), x(ie, {
            show: de.value,
            title: l(t)("admin.vendors.resetPassword"),
            onClose: n[16] || (n[16] = a => de.value = !1)
          }, {
            default: $(() => [e("div", vs, [e("p", ms, o(l(t)("admin.vendors.newPasswordHint")), 1), P(e("input", {
              "onUpdate:modelValue": n[15] || (n[15] = a => Y.value = a),
              type: "password",
              class: "input",
              placeholder: l(t)("admin.vendors.passwordPlaceholder"),
              minlength: "8",
              required: ""
            }, null, 8, ps), [[H, Y.value]])]), e("div", _s, [e("button", {
              onClick: ot,
              class: "btn btn-primary",
              disabled: _.value || Y.value.length < 8
            }, o(_.value ? l(t)("common.saving") : l(t)("common.save")), 9, fs)])]),
            _: 1
          }, 8, ["show", "title"]), x(bt, {
            show: U.value,
            title: l(t)("admin.vendors.deleteTitle"),
            message: l(t)("admin.vendors.deleteConfirm", {
              username: (y = ee.value) == null ? void 0 : y.username
            }),
            onConfirm: it,
            onCancel: n[17] || (n[17] = a => U.value = !1)
          }, null, 8, ["show", "title", "message"]), x(Rt, {
            show: _e.value,
            "vendor-id": ze.value,
            onClose: n[18] || (n[18] = a => _e.value = !1),
            onSaved: n[19] || (n[19] = a => l(m).showSuccess(l(t)("common.savedSuccessfully")))
          }, null, 8, ["show", "vendor-id"]), x(Jt, {
            show: fe.value,
            "vendor-id": Ue.value,
            onClose: n[20] || (n[20] = a => fe.value = !1)
          }, null, 8, ["show", "vendor-id"])];
        }),
        _: 1
      }));
    }
  });
export { Ts as default };
