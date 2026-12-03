import { d as Q, o as X, r as p, C as A, K as M, A as e, l as _, E as s, u as a, c as Y, W as Z, L as I, M as ee, y as n, G as k, D as x, a3 as D, F as E, P as N, a0 as te, B as l, z as j } from "./vendor-vue-mZacBF33.js";
import { f as W, u as se, a as re, c as ae, at as de, _ as m, q as oe, I as le } from "./index-BTWvRt85.js";
import { _ as ne } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { u as ie } from "./vendor-i18n-1r-cM2kS.js";
import "./vendor-misc-CMkc2-zc.js"; /* empty css                                                                  */
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
async function ce(z) {
  const t = {
      code: z
    },
    {
      data: v
    } = await W.post("/redeem", t);
  return v;
}
async function ue(z = 1, t = 20) {
  const {
    data: v
  } = await W.get("/redeem/history", {
    params: {
      page: z,
      page_size: t
    }
  });
  return v;
}
const L = {
    redeem: ce,
    getHistory: ue
  },
  me = {
    class: "mx-auto max-w-5xl space-y-6"
  },
  pe = {
    class: "relative overflow-hidden rounded-2xl border border-primary-200/70 bg-gradient-to-br from-slate-950 via-slate-900 to-primary-950 shadow-xl shadow-primary-900/10 dark:border-primary-900/60"
  },
  ye = {
    class: "relative px-6 py-8 text-center sm:px-10 sm:py-10"
  },
  _e = {
    class: "mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
  },
  xe = {
    class: "text-sm font-medium text-primary-100"
  },
  ve = {
    class: "mt-2 text-4xl font-bold text-white"
  },
  be = {
    class: "mt-2 text-sm text-primary-100"
  },
  he = {
    class: "card overflow-hidden border-primary-100/80 shadow-sm dark:border-dark-700"
  },
  fe = {
    class: "border-b border-gray-100 bg-gray-50/80 px-6 py-4 dark:border-dark-700 dark:bg-dark-800/70"
  },
  ge = {
    class: "flex items-center gap-3"
  },
  ke = {
    class: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
  },
  we = {
    class: "text-sm font-semibold text-gray-900 dark:text-white"
  },
  Ce = {
    class: "text-xs text-gray-500 dark:text-dark-400"
  },
  Ae = {
    class: "p-6 sm:p-8"
  },
  ze = {
    for: "code",
    class: "input-label"
  },
  Se = {
    class: "relative mt-1"
  },
  $e = {
    class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"
  },
  Re = ["placeholder", "disabled"],
  Fe = {
    class: "input-hint"
  },
  je = ["disabled"],
  Be = {
    key: 0,
    class: "-ml-1 mr-2 h-5 w-5 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  He = {
    key: 0,
    class: "card border-emerald-200 bg-emerald-50 dark:border-emerald-800/50 dark:bg-emerald-900/20"
  },
  Ve = {
    class: "p-6"
  },
  Me = {
    class: "flex items-start gap-4"
  },
  Pe = {
    class: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30"
  },
  Te = {
    class: "flex-1"
  },
  qe = {
    class: "text-sm font-semibold text-emerald-800 dark:text-emerald-300"
  },
  Ie = {
    class: "mt-2 text-sm text-emerald-700 dark:text-emerald-400"
  },
  De = {
    class: "mt-3 space-y-1"
  },
  Ee = {
    key: 0,
    class: "font-medium"
  },
  Ne = {
    key: 1,
    class: "font-medium"
  },
  Le = {
    key: 2,
    class: "font-medium"
  },
  We = {
    key: 0
  },
  Ue = {
    key: 1
  },
  Ge = {
    key: 3
  },
  Ke = {
    class: "font-semibold"
  },
  Je = {
    key: 4
  },
  Oe = {
    class: "font-semibold"
  },
  Qe = {
    key: 0,
    class: "card border-red-200 bg-red-50 dark:border-red-800/50 dark:bg-red-900/20"
  },
  Xe = {
    class: "p-6"
  },
  Ye = {
    class: "flex items-start gap-4"
  },
  Ze = {
    class: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-100 dark:bg-red-900/30"
  },
  et = {
    class: "flex-1"
  },
  tt = {
    class: "text-sm font-semibold text-red-800 dark:text-red-300"
  },
  st = {
    class: "mt-2 text-sm text-red-700 dark:text-red-400"
  },
  rt = {
    class: "card border-primary-200 bg-primary-50 dark:border-primary-800/50 dark:bg-primary-900/20"
  },
  at = {
    class: "p-6"
  },
  dt = {
    class: "flex items-start gap-4"
  },
  ot = {
    class: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/30"
  },
  lt = {
    class: "flex-1"
  },
  nt = {
    class: "text-sm font-semibold text-primary-800 dark:text-primary-300"
  },
  it = {
    class: "mt-2 list-inside list-disc space-y-1 text-sm text-primary-700 dark:text-primary-400"
  },
  ct = {
    key: 0,
    class: "ml-1.5 inline-flex items-center rounded-md bg-primary-200/50 px-2 py-0.5 text-xs font-medium text-primary-800 dark:bg-primary-800/40 dark:text-primary-200"
  },
  ut = {
    class: "card overflow-hidden shadow-sm"
  },
  mt = {
    class: "border-b border-gray-100 bg-gray-50/70 px-6 py-4 dark:border-dark-700 dark:bg-dark-800/60"
  },
  pt = {
    class: "text-base font-semibold text-gray-900 dark:text-white"
  },
  yt = {
    class: "p-6"
  },
  _t = {
    key: 0,
    class: "flex items-center justify-center py-8"
  },
  xt = {
    key: 1,
    class: "space-y-3"
  },
  vt = {
    class: "flex items-center gap-4"
  },
  bt = {
    class: "text-sm font-medium text-gray-900 dark:text-white"
  },
  ht = {
    class: "text-xs text-gray-500 dark:text-dark-400"
  },
  ft = {
    class: "text-right"
  },
  gt = {
    key: 0,
    class: "font-mono text-xs text-gray-400 dark:text-dark-500"
  },
  kt = {
    key: 1,
    class: "text-xs text-gray-400 dark:text-dark-500"
  },
  wt = ["title"],
  Ct = {
    key: 2,
    class: "empty-state py-8"
  },
  At = {
    class: "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-dark-800"
  },
  zt = {
    class: "text-sm text-gray-500 dark:text-dark-400"
  },
  St = {
    class: "mt-4 flex flex-wrap items-center justify-between gap-3 text-sm"
  },
  $t = ["disabled"],
  Rt = ["value"],
  Ft = ["disabled"],
  jt = ["disabled"],
  Bt = Q({
    __name: "RedeemView",
    setup(z) {
      const {
          t
        } = ie(),
        v = se(),
        b = re(),
        U = ae(),
        P = Y(() => v.user),
        h = p(""),
        y = p(!1),
        i = p(null),
        S = p(""),
        B = p([]),
        f = p(!1),
        w = p(1),
        g = p(20),
        H = p(0);
      let $ = 0,
        T = 20;
      const V = p(""),
        R = r => r === "balance" || r === "admin_balance",
        F = r => r === "subscription",
        G = r => r === "admin_balance" || r === "admin_concurrency",
        K = r => r.type === "balance" ? t("redeem.balanceAddedRedeem") : r.type === "admin_balance" ? r.value >= 0 ? t("redeem.balanceAddedAdmin") : t("redeem.balanceDeductedAdmin") : r.type === "concurrency" ? t("redeem.concurrencyAddedRedeem") : r.type === "admin_concurrency" ? r.value >= 0 ? t("redeem.concurrencyAddedAdmin") : t("redeem.concurrencyReducedAdmin") : r.type === "subscription" ? t("redeem.subscriptionAssigned") : t("common.unknown"),
        J = r => {
          var o;
          if (R(r.type)) return `${r.value >= 0 ? "+" : ""}$${r.value.toFixed(2)}`;
          if (F(r.type)) {
            const c = r.validity_days || Math.round(r.value),
              u = ((o = r.group) == null ? void 0 : o.name) || "";
            return u ? `${c}${t("redeem.days")} - ${u}` : `${c}${t("redeem.days")}`;
          } else return `${r.value >= 0 ? "+" : ""}${r.value} ${t("redeem.requests")}`;
        },
        C = async (r = 1) => {
          const o = ++$,
            c = g.value;
          f.value = !0;
          try {
            const u = await L.getHistory(r, c);
            if (o !== $) return;
            B.value = u.items, H.value = u.total, w.value = r, g.value = c, T = c;
          } catch (u) {
            if (o !== $) return;
            g.value = T, b.showError(t("redeem.historyLoadFailed")), console.error("Failed to fetch history:", u);
          } finally {
            o === $ && (f.value = !1);
          }
        },
        O = async () => {
          var r, o;
          if (!h.value.trim()) {
            b.showError(t("redeem.pleaseEnterCode"));
            return;
          }
          y.value = !0, S.value = "", i.value = null;
          try {
            const c = await L.redeem(h.value.trim());
            i.value = c;
            try {
              await v.refreshUser();
            } catch (u) {
              console.error("Failed to refresh user after redeem:", u), b.showWarning(t("redeem.userRefreshFailed"));
            }
            if (c.type === "subscription") try {
              await U.fetchActiveSubscriptions(!0);
            } catch (u) {
              console.error("Failed to refresh subscriptions after redeem:", u), b.showWarning(t("redeem.subscriptionRefreshFailed"));
            }
            h.value = "", await C(), b.showSuccess(t("redeem.codeRedeemSuccess"));
          } catch (c) {
            S.value = ((o = (r = c.response) == null ? void 0 : r.data) == null ? void 0 : o.detail) || t("redeem.failedToRedeem"), b.showError(t("redeem.redeemFailed"));
          } finally {
            y.value = !1;
          }
        };
      return X(async () => {
        C();
        try {
          const r = await de.getPublicSettings();
          V.value = r.contact_info || "";
        } catch (r) {
          console.error("Failed to load contact info:", r);
        }
      }), (r, o) => (l(), A(ne, null, {
        default: M(() => {
          var c, u, q;
          return [e("div", me, [e("div", pe, [o[5] || (o[5] = e("div", {
            class: "pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary-400/20 blur-3xl",
            "aria-hidden": "true"
          }, null, -1)), o[6] || (o[6] = e("div", {
            class: "pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl",
            "aria-hidden": "true"
          }, null, -1)), e("div", ye, [e("div", _e, [_(m, {
            name: "creditCard",
            size: "xl",
            class: "text-white"
          })]), e("p", xe, s(a(t)("redeem.currentBalance")), 1), e("p", ve, " $" + s(((u = (c = P.value) == null ? void 0 : c.balance) == null ? void 0 : u.toFixed(2)) || "0.00"), 1), e("p", be, s(a(t)("redeem.concurrency")) + ": " + s(((q = P.value) == null ? void 0 : q.concurrency) || 0) + " " + s(a(t)("redeem.requests")), 1)])]), e("div", he, [e("div", fe, [e("div", ge, [e("span", ke, [_(m, {
            name: "gift",
            size: "sm"
          })]), e("div", null, [e("h2", we, s(a(t)("redeem.redeemButton")), 1), e("p", Ce, s(a(t)("redeem.redeemCodeHint")), 1)])])]), e("div", Ae, [e("form", {
            onSubmit: Z(O, ["prevent"]),
            class: "space-y-5"
          }, [e("div", null, [e("label", ze, s(a(t)("redeem.redeemCodeLabel")), 1), e("div", Se, [e("div", $e, [_(m, {
            name: "gift",
            size: "md",
            class: "text-gray-400 dark:text-dark-500"
          })]), I(e("input", {
            id: "code",
            "onUpdate:modelValue": o[0] || (o[0] = d => h.value = d),
            type: "text",
            required: "",
            placeholder: a(t)("redeem.redeemCodePlaceholder"),
            disabled: y.value,
            class: "input py-3 pl-12 text-lg"
          }, null, 8, Re), [[ee, h.value]])]), e("p", Fe, s(a(t)("redeem.redeemCodeHint")), 1)]), e("button", {
            type: "submit",
            disabled: !h.value || y.value,
            class: "btn btn-primary w-full py-3"
          }, [y.value ? (l(), n("svg", Be, [...(o[7] || (o[7] = [e("circle", {
            class: "opacity-25",
            cx: "12",
            cy: "12",
            r: "10",
            stroke: "currentColor",
            "stroke-width": "4"
          }, null, -1), e("path", {
            class: "opacity-75",
            fill: "currentColor",
            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          }, null, -1)]))])) : (l(), A(m, {
            key: 1,
            name: "checkCircle",
            size: "md",
            class: "mr-2"
          })), k(" " + s(y.value ? a(t)("redeem.redeeming") : a(t)("redeem.redeemButton")), 1)], 8, je)], 32)])]), _(D, {
            name: "fade"
          }, {
            default: M(() => [i.value ? (l(), n("div", He, [e("div", Ve, [e("div", Me, [e("div", Pe, [_(m, {
              name: "checkCircle",
              size: "md",
              class: "text-emerald-600 dark:text-emerald-400"
            })]), e("div", Te, [e("h3", qe, s(a(t)("redeem.redeemSuccess")), 1), e("div", Ie, [e("p", null, s(i.value.message), 1), e("div", De, [i.value.type === "balance" ? (l(), n("p", Ee, s(a(t)("redeem.added")) + ": $" + s(i.value.value.toFixed(2)), 1)) : i.value.type === "concurrency" ? (l(), n("p", Ne, s(a(t)("redeem.added")) + ": " + s(i.value.value) + " " + s(a(t)("redeem.concurrentRequests")), 1)) : i.value.type === "subscription" ? (l(), n("p", Le, [k(s(a(t)("redeem.subscriptionAssigned")) + " ", 1), i.value.group_name ? (l(), n("span", We, " - " + s(i.value.group_name), 1)) : x("", !0), i.value.validity_days ? (l(), n("span", Ue, " (" + s(a(t)("redeem.subscriptionDays", {
              days: i.value.validity_days
            })) + ")", 1)) : x("", !0)])) : x("", !0), i.value.new_balance !== void 0 ? (l(), n("p", Ge, [k(s(a(t)("redeem.newBalance")) + ": ", 1), e("span", Ke, "$" + s(i.value.new_balance.toFixed(2)), 1)])) : x("", !0), i.value.new_concurrency !== void 0 ? (l(), n("p", Je, [k(s(a(t)("redeem.newConcurrency")) + ": ", 1), e("span", Oe, s(i.value.new_concurrency) + " " + s(a(t)("redeem.requests")), 1)])) : x("", !0)])])])])])])) : x("", !0)]),
            _: 1
          }), _(D, {
            name: "fade"
          }, {
            default: M(() => [S.value ? (l(), n("div", Qe, [e("div", Xe, [e("div", Ye, [e("div", Ze, [_(m, {
              name: "exclamationCircle",
              size: "md",
              class: "text-red-600 dark:text-red-400"
            })]), e("div", et, [e("h3", tt, s(a(t)("redeem.redeemFailed")), 1), e("p", st, s(S.value), 1)])])])])) : x("", !0)]),
            _: 1
          }), e("div", rt, [e("div", at, [e("div", dt, [e("div", ot, [_(m, {
            name: "infoCircle",
            size: "md",
            class: "text-primary-600 dark:text-primary-400"
          })]), e("div", lt, [e("h3", nt, s(a(t)("redeem.aboutCodes")), 1), e("ul", it, [e("li", null, s(a(t)("redeem.codeRule1")), 1), e("li", null, s(a(t)("redeem.codeRule2")), 1), e("li", null, [k(s(a(t)("redeem.codeRule3")) + " ", 1), V.value ? (l(), n("span", ct, s(V.value), 1)) : x("", !0)]), e("li", null, s(a(t)("redeem.codeRule4")), 1)])])])])]), e("div", ut, [e("div", mt, [e("h2", pt, s(a(t)("redeem.recentActivity")), 1)]), e("div", yt, [f.value ? (l(), n("div", _t, [...(o[8] || (o[8] = [e("svg", {
            class: "h-6 w-6 animate-spin text-primary-500",
            fill: "none",
            viewBox: "0 0 24 24"
          }, [e("circle", {
            class: "opacity-25",
            cx: "12",
            cy: "12",
            r: "10",
            stroke: "currentColor",
            "stroke-width": "4"
          }), e("path", {
            class: "opacity-75",
            fill: "currentColor",
            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          })], -1)]))])) : B.value.length > 0 ? (l(), n("div", xt, [(l(!0), n(E, null, N(B.value, d => (l(), n("div", {
            key: d.id,
            class: "group relative flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/40 dark:border-dark-700 dark:bg-dark-800/70 dark:hover:border-primary-800 dark:hover:bg-primary-900/10"
          }, [e("div", vt, [e("div", {
            class: j(["flex h-10 w-10 items-center justify-center rounded-xl", R(d.type) ? d.value >= 0 ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-red-100 dark:bg-red-900/30" : F(d.type) ? "bg-purple-100 dark:bg-purple-900/30" : d.value >= 0 ? "bg-blue-100 dark:bg-blue-900/30" : "bg-orange-100 dark:bg-orange-900/30"])
          }, [R(d.type) ? (l(), A(m, {
            key: 0,
            name: "dollar",
            size: "md",
            class: j(d.value >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")
          }, null, 8, ["class"])) : F(d.type) ? (l(), A(m, {
            key: 1,
            name: "badge",
            size: "md",
            class: "text-purple-600 dark:text-purple-400"
          })) : (l(), A(m, {
            key: 2,
            name: "bolt",
            size: "md",
            class: j(d.value >= 0 ? "text-blue-600 dark:text-blue-400" : "text-orange-600 dark:text-orange-400")
          }, null, 8, ["class"]))], 2), e("div", null, [e("p", bt, s(K(d)), 1), e("p", ht, s(a(oe)(d.used_at)), 1)])]), e("div", ft, [e("p", {
            class: j(["text-sm font-semibold", R(d.type) ? d.value >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400" : F(d.type) ? "text-purple-600 dark:text-purple-400" : d.value >= 0 ? "text-blue-600 dark:text-blue-400" : "text-orange-600 dark:text-orange-400"])
          }, s(J(d)), 3), G(d.type) ? (l(), n("p", kt, s(a(t)("redeem.adminAdjustment")), 1)) : (l(), n("p", gt, s(d.code.slice(0, 8)) + "... ", 1)), d.notes ? (l(), n("p", {
            key: 2,
            class: "mt-1 text-xs text-gray-500 dark:text-dark-400 italic max-w-[200px] truncate",
            title: d.notes
          }, s(d.notes), 9, wt)) : x("", !0)])]))), 128))])) : (l(), n("div", Ct, [e("div", At, [_(m, {
            name: "clock",
            size: "xl",
            class: "text-gray-400 dark:text-dark-500"
          })]), e("p", zt, s(a(t)("redeem.historyWillAppear")), 1)])), e("div", St, [e("span", null, s(a(t)("common.total")) + ": " + s(H.value) + " " + s(a(t)("pagination.results")), 1), e("label", null, [k(s(a(t)("pagination.perPage")) + " ", 1), I(e("select", {
            "onUpdate:modelValue": o[1] || (o[1] = d => g.value = d),
            class: "input w-20",
            disabled: f.value || y.value,
            onChange: o[2] || (o[2] = d => C(1))
          }, [(l(), n(E, null, N([20, 50, 100], d => e("option", {
            key: d,
            value: d
          }, s(d), 9, Rt)), 64))], 40, $t), [[te, g.value]])]), e("button", {
            class: "btn btn-secondary",
            disabled: f.value || y.value || w.value <= 1,
            onClick: o[3] || (o[3] = d => C(w.value - 1))
          }, s(a(t)("pagination.previous")), 9, Ft), e("button", {
            class: "btn btn-secondary",
            disabled: f.value || y.value || w.value * g.value >= H.value,
            onClick: o[4] || (o[4] = d => C(w.value + 1))
          }, s(a(t)("pagination.next")), 9, jt)])])])])];
        }),
        _: 1
      }));
    }
  }),
  Nt = le(Bt, [["__scopeId", "data-v-8eca8902"]]);
export { Nt as default };
