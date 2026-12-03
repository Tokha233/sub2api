import { d as Ye, o as Na, Q as os, y as u, A as e, E as r, r as k, D as f, z as re, l as b, c as A, F as j, P as B, a4 as Ao, B as d, C as _e, n as pr, w as Ce, a as ca, u as o, K as ee, G as O, L as h, M as C, W as at, p as ze, Z as za, a1 as ce } from "./vendor-vue-mZacBF33.js";
import { _ as V, aj as Oo, a as Ha, m as it, s as te, I as ss, q as cr, j as na, u as mr } from "./index-BTWvRt85.js";
import { u as _r, _ as gr } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { G as Lo, C as fr } from "./platforms-CfSp0oX1.js";
import { T as br } from "./TablePageLayout-DlWhis0a.js";
import { D as yr } from "./DataTable-CubB2AM0.js";
import { P as Ka } from "./Pagination-DZro0usr.js";
import { _ as se } from "./Toggle.vue_vue_type_script_setup_true_lang-DRFjkvw7.js";
import { _ as To } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-CCJ_15pR.js";
import { _ as xr } from "./EmptyState.vue_vue_type_script_setup_true_lang-DN9SkiJj.js";
import { S as ue } from "./Select-Cc9QzODT.js";
import { _ as da } from "./PlatformIcon.vue_vue_type_script_setup_true_lang-Drwz3clY.js";
import { b as yt } from "./platformColors-Br0PjGGz.js";
import { h as Ot } from "./usageCosts-BmMZdH4W.js";
import { u as lt } from "./vendor-i18n-1r-cM2kS.js";
import { u as rs, P as qo } from "./PricingEntryCard-DvquOen9.js";
import { c as jo, a as vr, p as We, v as hr, h as kr, t as wr, m as Xe, j as Cr } from "./ModelTagInput.vue_vue_type_script_setup_true_lang-DGc6XDgE.js";
import { l as Mr } from "./vendor-misc-CMkc2-zc.js";
import { c as oa } from "./stableObjectKey-DullU5Fx.js";
import { g as $r } from "./usePersistedPageSize-x0WpaIWh.js";
import { r as Vr, p as Pr } from "./usePersistedFilters-XSOzPsgw.js"; /* empty css                                                                  */
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
import "./channel-SyyoV7lJ.js";
const Rr = {
    class: "mb-1.5 flex items-center justify-between gap-3"
  },
  Er = {
    class: "input-label mb-0"
  },
  Ur = ["aria-expanded"],
  Sr = {
    key: 0,
    class: "dropdown right-0 mt-1 min-w-[10rem]"
  },
  zr = ["data-locale", "onClick"],
  Fr = ["value", "required", "placeholder"],
  Ar = ["value", "required", "placeholder"],
  sa = Ye({
    inheritAttrs: !1,
    __name: "GroupI18nField",
    props: {
      label: {},
      modelValue: {},
      i18n: {},
      field: {},
      multiline: {
        type: Boolean,
        default: !1
      },
      required: {
        type: Boolean,
        default: !1
      },
      placeholder: {
        default: ""
      }
    },
    emits: ["update:modelValue", "update:i18n"],
    setup(p, {
      emit: g
    }) {
      const _ = p,
        y = g,
        {
          t: x
        } = lt(),
        v = k(""),
        s = A(() => [{
          code: "",
          label: x("admin.groups.i18nField.default"),
          active: v.value === ""
        }, ...Oo.map(U => {
          var Y;
          return {
            code: U.code,
            label: x((Y = _.i18n[U.code]) != null && Y[_.field] ? "admin.groups.i18nField.edit" : "admin.groups.i18nField.add", {
              language: U.name
            }),
            active: v.value === U.code
          };
        })]),
        $ = A(() => {
          var U;
          return ((U = Oo.find(Y => Y.code === v.value)) == null ? void 0 : U.name) ?? "";
        }),
        M = A(() => $.value || x("admin.groups.i18nField.default")),
        w = A(() => {
          var U;
          return v.value ? ((U = _.i18n[v.value]) == null ? void 0 : U[_.field]) ?? "" : _.modelValue;
        }),
        H = A(() => v.value ? x("admin.groups.i18nField.placeholder", {
          language: $.value
        }) : _.placeholder);
      function Z(U) {
        const Y = U.target.value;
        if (!v.value) {
          y("update:modelValue", Y);
          return;
        }
        y("update:i18n", {
          ..._.i18n,
          [v.value]: {
            ..._.i18n[v.value],
            [_.field]: Y
          }
        });
      }
      const W = k(null);
      async function q(U) {
        var Y;
        E.value = !1, v.value = U, await pr(), (Y = W.value) == null || Y.focus();
      }
      const E = k(!1),
        F = k(null);
      function D(U) {
        F.value && !F.value.contains(U.target) && (E.value = !1);
      }
      return Na(() => {
        document.addEventListener("click", D);
      }), os(() => {
        document.removeEventListener("click", D);
      }), (U, Y) => (d(), u("div", null, [e("div", Rr, [e("label", Er, r(p.label), 1), e("div", {
        ref_key: "menuRef",
        ref: F,
        class: "relative"
      }, [e("button", {
        type: "button",
        "data-testid": "group-i18n-menu",
        class: re(["flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-colors", v.value ? "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400" : "text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-700 dark:hover:text-gray-200"]),
        "aria-expanded": E.value,
        onClick: Y[0] || (Y[0] = le => E.value = !E.value)
      }, [b(V, {
        name: "globe",
        size: "sm"
      }), e("span", null, r(M.value), 1), b(V, {
        name: "chevronDown",
        size: "xs",
        class: re(["transition-transform duration-200", {
          "rotate-180": E.value
        }])
      }, null, 8, ["class"])], 10, Ur), E.value ? (d(), u("div", Sr, [(d(!0), u(j, null, B(s.value, le => (d(), u("button", {
        key: le.code,
        type: "button",
        "data-locale": le.code || "default",
        class: re(["dropdown-item w-full whitespace-nowrap text-left", {
          "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400": le.active
        }]),
        onClick: be => q(le.code)
      }, [e("span", null, r(le.label), 1), le.active ? (d(), _e(V, {
        key: 0,
        name: "check",
        size: "sm",
        class: "ml-auto text-primary-500"
      })) : f("", !0)], 10, zr))), 128))])) : f("", !0)], 512)]), p.multiline ? (d(), u("textarea", Ao({
        key: 0
      }, U.$attrs, {
        ref_key: "controlRef",
        ref: W,
        class: "input",
        value: w.value,
        required: p.required && !v.value,
        placeholder: H.value,
        onInput: Z
      }), null, 16, Fr)) : (d(), u("input", Ao({
        key: 1
      }, U.$attrs, {
        ref_key: "controlRef",
        ref: W,
        type: "text",
        class: "input",
        value: w.value,
        required: p.required && !v.value,
        placeholder: H.value,
        onInput: Z
      }), null, 16, Ar))]));
    }
  }),
  Or = {
    key: 0,
    class: "space-y-4"
  },
  Lr = {
    class: "flex flex-wrap items-center gap-3 rounded-lg bg-gray-50 px-4 py-2.5 text-sm dark:bg-dark-700"
  },
  Tr = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  qr = {
    class: "text-gray-600 dark:text-gray-400"
  },
  jr = {
    class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600"
  },
  Dr = {
    class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Ir = {
    class: "flex items-end gap-2"
  },
  Gr = {
    class: "relative flex-1"
  },
  Nr = ["placeholder"],
  Hr = {
    key: 0,
    class: "absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-dark-500 dark:bg-dark-700"
  },
  Kr = ["onClick"],
  Br = {
    class: "text-gray-400"
  },
  Zr = {
    class: "text-gray-900 dark:text-white"
  },
  Wr = {
    key: 0,
    class: "text-xs text-gray-400"
  },
  Xr = {
    class: "w-24"
  },
  Yr = ["disabled"],
  Qr = {
    key: 0,
    class: "mt-3 flex items-center gap-3 border-t border-gray-100 pt-3 dark:border-dark-600"
  },
  Jr = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  ei = {
    class: "flex items-center gap-1.5"
  },
  ti = ["disabled"],
  ai = {
    class: "ml-auto"
  },
  oi = {
    key: 0,
    class: "flex justify-center py-6"
  },
  si = {
    key: 1
  },
  ri = {
    class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  ii = {
    key: 0,
    class: "py-6 text-center text-sm text-gray-400 dark:text-gray-500"
  },
  li = {
    key: 1
  },
  ni = {
    class: "overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600"
  },
  di = {
    class: "max-h-[420px] overflow-auto"
  },
  ui = {
    class: "w-full min-w-max text-sm"
  },
  pi = {
    class: "sticky top-0 z-[1]"
  },
  ci = {
    class: "border-b border-gray-200 bg-gray-50 dark:border-dark-600 dark:bg-dark-700"
  },
  mi = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  _i = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  gi = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  fi = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  bi = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  yi = {
    key: 0,
    class: "px-3 py-2 text-left text-xs font-medium text-primary-600 dark:text-primary-400"
  },
  xi = {
    class: "divide-y divide-gray-100 dark:divide-dark-600"
  },
  vi = {
    class: "px-3 py-2 text-gray-600 dark:text-gray-400"
  },
  hi = {
    class: "whitespace-nowrap px-3 py-2 text-gray-400 dark:text-gray-500"
  },
  ki = {
    class: "whitespace-nowrap px-3 py-2 text-gray-900 dark:text-white"
  },
  wi = ["title"],
  Ci = {
    class: "whitespace-nowrap px-3 py-2"
  },
  Mi = {
    class: "whitespace-nowrap px-3 py-2"
  },
  $i = ["value", "placeholder", "onChange"],
  Vi = {
    key: 0,
    class: "whitespace-nowrap px-3 py-2 font-medium text-primary-600 dark:text-primary-400"
  },
  Pi = {
    class: "px-2 py-2"
  },
  Ri = ["onClick"],
  Ei = {
    class: "flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-dark-600"
  },
  Ui = {
    class: "text-xs text-amber-600 dark:text-amber-400"
  },
  Si = {
    class: "ml-auto flex items-center gap-3"
  },
  zi = ["disabled"],
  Fi = Ye({
    __name: "GroupRateMultipliersModal",
    props: {
      show: {
        type: Boolean
      },
      group: {}
    },
    emits: ["close", "success"],
    setup(p, {
      emit: g
    }) {
      const _ = p,
        y = g,
        {
          t: x
        } = lt(),
        v = Ha(),
        s = k(!1),
        $ = k(!1),
        M = k([]),
        w = k([]),
        H = k(""),
        Z = k([]),
        W = k(!1),
        q = k(null),
        E = k(null),
        F = k(1),
        D = k(10),
        U = k(null);
      let Y,
        le = 0;
      const be = A(() => {
          var P;
          switch ((P = _.group) == null ? void 0 : P.platform) {
            case "anthropic":
              return "text-orange-700 dark:text-orange-400";
            case "openai":
              return "text-emerald-700 dark:text-emerald-400";
            case "antigravity":
              return "text-purple-700 dark:text-purple-400";
            default:
              return "text-blue-700 dark:text-blue-400";
          }
        }),
        Me = A(() => U.value != null && U.value > 0 && U.value !== 1),
        Ve = P => {
          var T;
          const R = P ?? ((T = _.group) == null ? void 0 : T.rate_multiplier) ?? 1;
          return U.value ? parseFloat((R * U.value).toFixed(6)) : R;
        },
        J = A(() => {
          if (w.value.length !== M.value.length) return !0;
          const P = new Map(M.value.map(R => [R.user_id, R.rate_multiplier ?? null]));
          return w.value.some(R => P.get(R.user_id) !== (R.rate_multiplier ?? null));
        }),
        ae = A(() => {
          const P = (F.value - 1) * D.value;
          return w.value.slice(P, P + D.value);
        }),
        Q = P => P.map(R => ({
          ...R
        })),
        Pe = async () => {
          if (!_.group) return;
          const P = le;
          s.value = !0, M.value = [], w.value = [];
          try {
            const R = await te.groups.getGroupRateMultipliers(_.group.id);
            if (P !== le) return;
            M.value = R.filter(T => T.rate_multiplier != null), w.value = Q(M.value), Ae();
          } catch (R) {
            if (P !== le) return;
            v.showError(x("admin.groups.failedToLoad")), console.error("Error loading group rate multipliers:", R);
          } finally {
            P === le && (s.value = !1);
          }
        },
        Ae = () => {
          const P = Math.max(1, Math.ceil(w.value.length / D.value));
          F.value > P && (F.value = P);
        };
      Ce([() => _.show, () => {
        var P;
        return (P = _.group) == null ? void 0 : P.id;
      }], ([P]) => {
        le++, P && _.group && (F.value = 1, U.value = null, H.value = "", Z.value = [], q.value = null, E.value = null, Pe());
      });
      const X = P => {
          D.value = P, F.value = 1;
        },
        ie = () => {
          if (clearTimeout(Y), q.value = null, !H.value.trim()) {
            Z.value = [], W.value = !1;
            return;
          }
          Y = setTimeout(async () => {
            try {
              const P = await te.users.list(1, 10, {
                search: H.value.trim()
              });
              Z.value = P.items, W.value = !0;
            } catch {
              Z.value = [];
            }
          }, 300);
        },
        N = P => {
          q.value = P, H.value = P.email, W.value = !1, Z.value = [];
        },
        I = () => {
          if (!q.value || E.value == null || E.value <= 0) return;
          const P = q.value,
            R = w.value.findIndex(ve => ve.user_id === P.id),
            T = {
              user_id: P.id,
              user_name: P.username || "",
              user_email: P.email,
              user_notes: P.notes || "",
              user_status: P.status || "active",
              rate_multiplier: E.value,
              rpm_override: null
            };
          R >= 0 ? w.value[R] = T : w.value.push(T), H.value = "", q.value = null, E.value = null, Ae();
        },
        ne = (P, R) => {
          const T = w.value.find(he => he.user_id === P);
          if (!T) return;
          if (R.trim() === "") {
            T.rate_multiplier = null;
            return;
          }
          const ve = parseFloat(R);
          !Number.isFinite(ve) || ve <= 0 || (T.rate_multiplier = ve);
        },
        Oe = P => {
          w.value = w.value.filter(R => R.user_id !== P), Ae();
        },
        nt = () => {
          if (!(!U.value || U.value <= 0)) {
            for (const P of w.value) P.rate_multiplier != null && (P.rate_multiplier = parseFloat((P.rate_multiplier * U.value).toFixed(6)));
            U.value = null;
          }
        },
        dt = () => {
          w.value = [];
        },
        ut = () => {
          w.value = Q(M.value), U.value = null, Ae();
        },
        z = async () => {
          if (_.group) {
            $.value = !0;
            try {
              const P = w.value.filter(R => R.rate_multiplier != null).map(R => ({
                user_id: R.user_id,
                rate_multiplier: R.rate_multiplier
              }));
              await te.groups.batchSetGroupRateMultipliers(_.group.id, P), v.showSuccess(x("admin.groups.rateSaved")), y("success"), y("close");
            } catch (P) {
              v.showError(x("admin.groups.failedToSave")), console.error("Error saving rate multipliers:", P);
            } finally {
              $.value = !1;
            }
          }
        },
        L = () => {
          J.value && (w.value = Q(M.value)), y("close");
        },
        K = () => {
          W.value = !1;
        };
      return typeof document < "u" && document.addEventListener("click", K), ca(() => {
        le++, clearTimeout(Y), document.removeEventListener("click", K);
      }), (P, R) => (d(), _e(it, {
        show: p.show,
        title: o(x)("admin.groups.rateMultipliersTitle"),
        width: "wide",
        onClose: L
      }, {
        default: ee(() => [p.group ? (d(), u("div", Or, [e("div", Lr, [e("span", {
          class: re(["inline-flex items-center gap-1.5", be.value])
        }, [b(da, {
          platform: p.group.platform,
          size: "sm"
        }, null, 8, ["platform"]), O(" " + r(o(x)("admin.groups.platforms." + p.group.platform, o(yt)(p.group.platform))), 1)], 2), R[5] || (R[5] = e("span", {
          class: "text-gray-400"
        }, "|", -1)), e("span", Tr, r(p.group.name), 1), R[6] || (R[6] = e("span", {
          class: "text-gray-400"
        }, "|", -1)), e("span", qr, r(o(x)("admin.groups.columns.rateMultiplier")) + ": " + r(p.group.rate_multiplier) + "x ", 1)]), e("div", jr, [e("h4", Dr, r(o(x)("admin.groups.addUserRate")), 1), e("div", Ir, [e("div", Gr, [h(e("input", {
          "onUpdate:modelValue": R[0] || (R[0] = T => H.value = T),
          type: "text",
          autocomplete: "off",
          class: "input w-full",
          placeholder: o(x)("admin.groups.searchUserPlaceholder"),
          onInput: ie,
          onFocus: R[1] || (R[1] = T => W.value = !0)
        }, null, 40, Nr), [[C, H.value]]), W.value && Z.value.length > 0 ? (d(), u("div", Hr, [(d(!0), u(j, null, B(Z.value, T => (d(), u("button", {
          key: T.id,
          type: "button",
          class: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-dark-600",
          onClick: ve => N(T)
        }, [e("span", Br, "#" + r(T.id), 1), e("span", Zr, r(T.username || T.email), 1), T.username ? (d(), u("span", Wr, r(T.email), 1)) : f("", !0)], 8, Kr))), 128))])) : f("", !0)]), e("div", Xr, [h(e("input", {
          "onUpdate:modelValue": R[2] || (R[2] = T => E.value = T),
          type: "number",
          step: "0.001",
          min: "0",
          autocomplete: "off",
          class: "hide-spinner input w-full",
          placeholder: "1.0"
        }, null, 512), [[C, E.value, void 0, {
          number: !0
        }]])]), e("button", {
          type: "button",
          class: "btn btn-primary shrink-0",
          disabled: !q.value || E.value == null || E.value <= 0,
          onClick: I
        }, r(o(x)("common.add")), 9, Yr)]), w.value.length > 0 ? (d(), u("div", Qr, [e("span", Jr, r(o(x)("admin.groups.batchAdjust")), 1), e("div", ei, [R[7] || (R[7] = e("span", {
          class: "text-xs text-gray-400"
        }, "×", -1)), h(e("input", {
          "onUpdate:modelValue": R[3] || (R[3] = T => U.value = T),
          type: "number",
          step: "0.1",
          min: "0",
          autocomplete: "off",
          class: "hide-spinner w-20 rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500",
          placeholder: "0.5"
        }, null, 512), [[C, U.value, void 0, {
          number: !0
        }]]), e("button", {
          type: "button",
          class: "btn btn-primary btn-sm shrink-0 px-2.5 py-1 text-xs",
          disabled: !U.value || U.value <= 0,
          onClick: nt
        }, r(o(x)("admin.groups.applyMultiplier")), 9, ti)]), e("div", ai, [e("button", {
          type: "button",
          class: "rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40",
          onClick: dt
        }, r(o(x)("admin.groups.clearAll")), 1)])])) : f("", !0)]), s.value ? (d(), u("div", oi, [...(R[8] || (R[8] = [e("svg", {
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
        })], -1)]))])) : (d(), u("div", si, [e("h4", ri, r(o(x)("admin.groups.rateMultipliers")) + " (" + r(w.value.length) + ") ", 1), w.value.length === 0 ? (d(), u("div", ii, r(o(x)("admin.groups.noRateMultipliers")), 1)) : (d(), u("div", li, [e("div", ni, [e("div", di, [e("table", ui, [e("thead", pi, [e("tr", ci, [e("th", mi, r(o(x)("admin.groups.columns.userEmail")), 1), R[9] || (R[9] = e("th", {
          class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
        }, "ID", -1)), e("th", _i, r(o(x)("admin.groups.columns.userName")), 1), e("th", gi, r(o(x)("admin.groups.columns.userNotes")), 1), e("th", fi, r(o(x)("admin.groups.columns.userStatus")), 1), e("th", bi, r(o(x)("admin.groups.columns.rateMultiplier")), 1), Me.value ? (d(), u("th", yi, r(o(x)("admin.groups.finalRate")), 1)) : f("", !0), R[10] || (R[10] = e("th", {
          class: "w-10 px-2 py-2"
        }, null, -1))])]), e("tbody", xi, [(d(!0), u(j, null, B(ae.value, T => {
          var ve;
          return d(), u("tr", {
            key: T.user_id,
            class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
          }, [e("td", vi, r(T.user_email), 1), e("td", hi, r(T.user_id), 1), e("td", ki, r(T.user_name || "-"), 1), e("td", {
            class: "max-w-[160px] truncate px-3 py-2 text-gray-500 dark:text-gray-400",
            title: T.user_notes
          }, r(T.user_notes || "-"), 9, wi), e("td", Ci, [e("span", {
            class: re(["inline-flex rounded-full px-2 py-0.5 text-xs font-medium", T.user_status === "active" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-gray-100 text-gray-600 dark:bg-dark-600 dark:text-gray-400"])
          }, r(T.user_status), 3)]), e("td", Mi, [e("input", {
            type: "number",
            step: "0.001",
            min: "0.001",
            autocomplete: "off",
            value: T.rate_multiplier ?? "",
            placeholder: String(((ve = _.group) == null ? void 0 : ve.rate_multiplier) ?? 1),
            class: "hide-spinner w-20 rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm font-medium transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500",
            onChange: he => ne(T.user_id, he.target.value)
          }, null, 40, $i)]), Me.value ? (d(), u("td", Vi, r(Ve(T.rate_multiplier)), 1)) : f("", !0), e("td", Pi, [e("button", {
            type: "button",
            class: "rounded p-1 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
            onClick: he => Oe(T.user_id)
          }, [b(V, {
            name: "trash",
            size: "sm"
          })], 8, Ri)])]);
        }), 128))])])])]), b(Ka, {
          total: w.value.length,
          page: F.value,
          "page-size": D.value,
          "onUpdate:page": R[4] || (R[4] = T => F.value = T),
          "onUpdate:pageSize": X
        }, null, 8, ["total", "page", "page-size"])]))])), e("div", Ei, [J.value ? (d(), u(j, {
          key: 0
        }, [e("span", Ui, r(o(x)("admin.groups.unsavedChanges")), 1), e("button", {
          type: "button",
          class: "text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
          onClick: ut
        }, r(o(x)("admin.groups.revertChanges")), 1)], 64)) : f("", !0), e("div", Si, [e("button", {
          type: "button",
          class: "btn btn-sm px-4 py-1.5",
          onClick: L
        }, r(o(x)("common.close")), 1), J.value ? (d(), u("button", {
          key: 0,
          type: "button",
          class: "btn btn-primary btn-sm px-4 py-1.5",
          disabled: $.value,
          onClick: z
        }, [$.value ? (d(), _e(V, {
          key: 0,
          name: "refresh",
          size: "sm",
          class: "mr-1 animate-spin"
        })) : f("", !0), O(" " + r(o(x)("common.save")), 1)], 8, zi)) : f("", !0)])])])) : f("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  Ai = ss(Fi, [["__scopeId", "data-v-4021f3fa"]]),
  Oi = {
    key: 0,
    class: "space-y-4"
  },
  Li = {
    class: "flex flex-wrap items-center gap-3 rounded-lg bg-gray-50 px-4 py-2.5 text-sm dark:bg-dark-700"
  },
  Ti = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  qi = {
    class: "text-gray-600 dark:text-gray-400"
  },
  ji = {
    class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600"
  },
  Di = {
    class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Ii = {
    class: "flex items-end gap-2"
  },
  Gi = {
    class: "relative flex-1"
  },
  Ni = ["placeholder"],
  Hi = {
    key: 0,
    class: "absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-dark-500 dark:bg-dark-700"
  },
  Ki = ["onClick"],
  Bi = {
    class: "text-gray-400"
  },
  Zi = {
    class: "text-gray-900 dark:text-white"
  },
  Wi = {
    key: 0,
    class: "text-xs text-gray-400"
  },
  Xi = {
    class: "w-24"
  },
  Yi = ["disabled"],
  Qi = {
    key: 0,
    class: "mt-3 flex items-center justify-end border-t border-gray-100 pt-3 dark:border-dark-600"
  },
  Ji = ["disabled"],
  el = {
    key: 0,
    class: "flex justify-center py-6"
  },
  tl = {
    key: 1
  },
  al = {
    class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  ol = {
    key: 0,
    class: "py-6 text-center text-sm text-gray-400 dark:text-gray-500"
  },
  sl = {
    key: 1
  },
  rl = {
    class: "overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600"
  },
  il = {
    class: "max-h-[420px] overflow-auto"
  },
  ll = {
    class: "w-full min-w-max text-sm"
  },
  nl = {
    class: "sticky top-0 z-[1]"
  },
  dl = {
    class: "border-b border-gray-200 bg-gray-50 dark:border-dark-600 dark:bg-dark-700"
  },
  ul = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  pl = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  cl = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  ml = {
    class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  _l = ["title"],
  gl = {
    class: "divide-y divide-gray-100 dark:divide-dark-600"
  },
  fl = {
    class: "px-3 py-2 text-gray-600 dark:text-gray-400"
  },
  bl = {
    class: "whitespace-nowrap px-3 py-2 text-gray-400 dark:text-gray-500"
  },
  yl = {
    class: "whitespace-nowrap px-3 py-2 text-gray-900 dark:text-white"
  },
  xl = ["title"],
  vl = {
    class: "whitespace-nowrap px-3 py-2"
  },
  hl = {
    class: "whitespace-nowrap px-3 py-2"
  },
  kl = ["value", "onChange"],
  wl = {
    class: "px-2 py-2"
  },
  Cl = ["onClick"],
  Ml = {
    class: "flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-dark-600"
  },
  $l = {
    class: "text-xs text-amber-600 dark:text-amber-400"
  },
  Vl = {
    class: "ml-auto flex items-center gap-3"
  },
  Pl = ["disabled"],
  Rl = Ye({
    __name: "GroupRPMOverridesModal",
    props: {
      show: {
        type: Boolean
      },
      group: {}
    },
    emits: ["close", "success"],
    setup(p, {
      emit: g
    }) {
      const _ = p,
        y = g,
        {
          t: x
        } = lt(),
        v = Ha(),
        s = k(!1),
        $ = k(!1),
        M = k([]),
        w = k([]),
        H = k(""),
        Z = k([]),
        W = k(!1),
        q = k(null),
        E = k(null),
        F = k(1),
        D = k(10);
      let U,
        Y = 0;
      const le = A(() => {
          var z;
          switch ((z = _.group) == null ? void 0 : z.platform) {
            case "anthropic":
              return "text-orange-700 dark:text-orange-400";
            case "openai":
              return "text-emerald-700 dark:text-emerald-400";
            case "antigravity":
              return "text-purple-700 dark:text-purple-400";
            default:
              return "text-blue-700 dark:text-blue-400";
          }
        }),
        be = A(() => {
          if (w.value.length !== M.value.length) return !0;
          const z = new Map(M.value.map(L => [L.user_id, L.rpm_override]));
          return w.value.some(L => z.get(L.user_id) !== L.rpm_override);
        }),
        Me = A(() => {
          const z = (F.value - 1) * D.value;
          return w.value.slice(z, z + D.value);
        }),
        Ve = z => z.map(L => ({
          ...L
        })),
        J = async () => {
          if (!_.group) return;
          const z = Y;
          s.value = !0, M.value = [], w.value = [];
          try {
            const L = await te.groups.getGroupRPMOverrides(_.group.id);
            if (z !== Y) return;
            M.value = L, w.value = Ve(M.value), ae();
          } catch (L) {
            if (z !== Y) return;
            v.showError(x("admin.groups.failedToLoad")), console.error("Error loading RPM overrides:", L);
          } finally {
            z === Y && (s.value = !1);
          }
        },
        ae = () => {
          const z = Math.max(1, Math.ceil(w.value.length / D.value));
          F.value > z && (F.value = z);
        };
      Ce([() => _.show, () => {
        var z;
        return (z = _.group) == null ? void 0 : z.id;
      }], ([z]) => {
        Y++, z && _.group && (F.value = 1, H.value = "", Z.value = [], q.value = null, E.value = null, J());
      });
      const Q = z => {
          D.value = z, F.value = 1;
        },
        Pe = () => {
          if (clearTimeout(U), q.value = null, !H.value.trim()) {
            Z.value = [], W.value = !1;
            return;
          }
          U = setTimeout(async () => {
            try {
              const z = await te.users.list(1, 10, {
                search: H.value.trim()
              });
              Z.value = z.items, W.value = !0;
            } catch {
              Z.value = [];
            }
          }, 300);
        },
        Ae = z => {
          q.value = z, H.value = z.email, W.value = !1, Z.value = [];
        },
        X = () => {
          if (!q.value || E.value == null || !Number.isInteger(E.value) || E.value < 0) return;
          const z = q.value,
            L = w.value.findIndex(P => P.user_id === z.id),
            K = {
              user_id: z.id,
              user_name: z.username || "",
              user_email: z.email,
              user_notes: z.notes || "",
              user_status: z.status || "active",
              rpm_override: E.value
            };
          L >= 0 ? w.value[L] = K : w.value.push(K), H.value = "", q.value = null, E.value = null, ae();
        },
        ie = (z, L) => {
          if (!L.trim()) return;
          const K = Number(L);
          if (!Number.isInteger(K) || K < 0) return;
          const P = w.value.find(R => R.user_id === z);
          P && (P.rpm_override = K);
        },
        N = z => {
          w.value = w.value.filter(L => L.user_id !== z), ae();
        },
        I = k(!1),
        ne = async () => {
          if (!(!_.group || I.value)) {
            I.value = !0;
            try {
              await te.groups.clearGroupRPMOverrides(_.group.id), w.value = [], M.value = [], v.showSuccess(x("admin.groups.rpmSaved"));
            } catch (z) {
              v.showError(x("admin.groups.failedToSave")), console.error("Error clearing RPM overrides:", z);
            } finally {
              I.value = !1;
            }
          }
        },
        Oe = () => {
          w.value = Ve(M.value), ae();
        },
        nt = async () => {
          if (_.group) {
            $.value = !0;
            try {
              const z = w.value.map(L => ({
                user_id: L.user_id,
                rpm_override: L.rpm_override
              }));
              await te.groups.batchSetGroupRPMOverrides(_.group.id, z), v.showSuccess(x("admin.groups.rpmSaved")), y("success"), y("close");
            } catch (z) {
              v.showError(x("admin.groups.failedToSave")), console.error("Error saving RPM overrides:", z);
            } finally {
              $.value = !1;
            }
          }
        },
        dt = () => {
          be.value && (w.value = Ve(M.value)), y("close");
        },
        ut = () => {
          W.value = !1;
        };
      return typeof document < "u" && document.addEventListener("click", ut), ca(() => {
        Y++, clearTimeout(U), document.removeEventListener("click", ut);
      }), (z, L) => (d(), _e(it, {
        show: p.show,
        title: o(x)("admin.groups.rpmOverridesTitle"),
        width: "wide",
        onClose: dt
      }, {
        default: ee(() => [p.group ? (d(), u("div", Oi, [e("div", Li, [e("span", {
          class: re(["inline-flex items-center gap-1.5", le.value])
        }, [b(da, {
          platform: p.group.platform,
          size: "sm"
        }, null, 8, ["platform"]), O(" " + r(o(x)("admin.groups.platforms." + p.group.platform, o(yt)(p.group.platform))), 1)], 2), L[4] || (L[4] = e("span", {
          class: "text-gray-400"
        }, "|", -1)), e("span", Ti, r(p.group.name), 1), L[5] || (L[5] = e("span", {
          class: "text-gray-400"
        }, "|", -1)), e("span", qi, r(o(x)("admin.groups.groupRpmDefault")) + ": " + r(p.group.rpm_limit || 0), 1)]), e("div", ji, [e("h4", Di, r(o(x)("admin.groups.addUserRpm")), 1), e("div", Ii, [e("div", Gi, [h(e("input", {
          "onUpdate:modelValue": L[0] || (L[0] = K => H.value = K),
          type: "text",
          autocomplete: "off",
          class: "input w-full",
          placeholder: o(x)("admin.groups.searchUserPlaceholder"),
          onInput: Pe,
          onFocus: L[1] || (L[1] = K => W.value = !0)
        }, null, 40, Ni), [[C, H.value]]), W.value && Z.value.length > 0 ? (d(), u("div", Hi, [(d(!0), u(j, null, B(Z.value, K => (d(), u("button", {
          key: K.id,
          type: "button",
          class: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-dark-600",
          onClick: P => Ae(K)
        }, [e("span", Bi, "#" + r(K.id), 1), e("span", Zi, r(K.username || K.email), 1), K.username ? (d(), u("span", Wi, r(K.email), 1)) : f("", !0)], 8, Ki))), 128))])) : f("", !0)]), e("div", Xi, [h(e("input", {
          "onUpdate:modelValue": L[2] || (L[2] = K => E.value = K),
          type: "number",
          step: "1",
          min: "0",
          autocomplete: "off",
          class: "hide-spinner input w-full",
          placeholder: "100"
        }, null, 512), [[C, E.value, void 0, {
          number: !0
        }]])]), e("button", {
          type: "button",
          class: "btn btn-primary shrink-0",
          disabled: !q.value || E.value == null || !Number.isInteger(E.value) || E.value < 0,
          onClick: X
        }, r(o(x)("common.add")), 9, Yi)]), w.value.length > 0 ? (d(), u("div", Qi, [e("button", {
          type: "button",
          disabled: I.value,
          class: "rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40",
          onClick: ne
        }, [I.value ? (d(), _e(V, {
          key: 0,
          name: "refresh",
          size: "sm",
          class: "mr-1 inline animate-spin"
        })) : f("", !0), O(" " + r(o(x)("admin.groups.clearAll")), 1)], 8, Ji)])) : f("", !0)]), s.value ? (d(), u("div", el, [...(L[6] || (L[6] = [e("svg", {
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
        })], -1)]))])) : (d(), u("div", tl, [e("h4", al, r(o(x)("admin.groups.rpmOverrides")) + " (" + r(w.value.length) + ") ", 1), w.value.length === 0 ? (d(), u("div", ol, r(o(x)("admin.groups.noRpmOverrides")), 1)) : (d(), u("div", sl, [e("div", rl, [e("div", il, [e("table", ll, [e("thead", nl, [e("tr", dl, [e("th", ul, r(o(x)("admin.groups.columns.userEmail")), 1), L[7] || (L[7] = e("th", {
          class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
        }, "ID", -1)), e("th", pl, r(o(x)("admin.groups.columns.userName")), 1), e("th", cl, r(o(x)("admin.groups.columns.userNotes")), 1), e("th", ml, r(o(x)("admin.groups.columns.userStatus")), 1), e("th", {
          class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400",
          title: o(x)("admin.groups.columns.rpmOverrideHint")
        }, r(o(x)("admin.groups.columns.rpmOverride")), 9, _l), L[8] || (L[8] = e("th", {
          class: "w-10 px-2 py-2"
        }, null, -1))])]), e("tbody", gl, [(d(!0), u(j, null, B(Me.value, K => (d(), u("tr", {
          key: K.user_id,
          class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
        }, [e("td", fl, r(K.user_email), 1), e("td", bl, r(K.user_id), 1), e("td", yl, r(K.user_name || "-"), 1), e("td", {
          class: "max-w-[160px] truncate px-3 py-2 text-gray-500 dark:text-gray-400",
          title: K.user_notes
        }, r(K.user_notes || "-"), 9, xl), e("td", vl, [e("span", {
          class: re(["inline-flex rounded-full px-2 py-0.5 text-xs font-medium", K.user_status === "active" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-gray-100 text-gray-600 dark:bg-dark-600 dark:text-gray-400"])
        }, r(K.user_status), 3)]), e("td", hl, [e("input", {
          type: "number",
          step: "1",
          min: "0",
          autocomplete: "off",
          value: K.rpm_override,
          class: "hide-spinner w-20 rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm font-medium transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500",
          onChange: P => ie(K.user_id, P.target.value)
        }, null, 40, kl)]), e("td", wl, [e("button", {
          type: "button",
          class: "rounded p-1 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
          onClick: P => N(K.user_id)
        }, [b(V, {
          name: "trash",
          size: "sm"
        })], 8, Cl)])]))), 128))])])])]), b(Ka, {
          total: w.value.length,
          page: F.value,
          "page-size": D.value,
          "onUpdate:page": L[3] || (L[3] = K => F.value = K),
          "onUpdate:pageSize": Q
        }, null, 8, ["total", "page", "page-size"])]))])), e("div", Ml, [be.value ? (d(), u(j, {
          key: 0
        }, [e("span", $l, r(o(x)("admin.groups.unsavedChanges")), 1), e("button", {
          type: "button",
          class: "text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
          onClick: Oe
        }, r(o(x)("admin.groups.revertChanges")), 1)], 64)) : f("", !0), e("div", Vl, [e("button", {
          type: "button",
          class: "btn btn-sm px-4 py-1.5",
          onClick: dt
        }, r(o(x)("common.close")), 1), be.value ? (d(), u("button", {
          key: 0,
          type: "button",
          class: "btn btn-primary btn-sm px-4 py-1.5",
          disabled: $.value,
          onClick: nt
        }, [$.value ? (d(), _e(V, {
          key: 0,
          name: "refresh",
          size: "sm",
          class: "mr-1 animate-spin"
        })) : f("", !0), O(" " + r(o(x)("common.save")), 1)], 8, Pl)) : f("", !0)])])])) : f("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  El = ss(Rl, [["__scopeId", "data-v-45d0f8f7"]]),
  Ul = {
    class: "space-y-4"
  },
  Sl = {
    class: "text-sm font-medium"
  },
  zl = {
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  Fl = {
    class: "min-w-0 flex-1"
  },
  Al = {
    class: "sr-only"
  },
  Ol = ["placeholder"],
  Ll = ["disabled"],
  Tl = {
    key: 0,
    role: "status",
    class: "text-sm text-gray-500"
  },
  ql = {
    key: 1,
    role: "alert",
    class: "rounded border border-red-200 p-3 text-sm text-red-600"
  },
  jl = {
    key: 2,
    class: "text-sm text-gray-500"
  },
  Dl = {
    key: 3,
    class: "text-sm text-gray-500"
  },
  Il = {
    key: 4,
    class: "space-y-2"
  },
  Gl = {
    class: "flex flex-wrap items-center justify-between gap-2"
  },
  Nl = {
    class: "min-w-0 break-all font-mono text-sm"
  },
  Hl = {
    key: 0,
    class: "badge badge-danger"
  },
  Kl = {
    key: 1,
    class: "badge badge-warning"
  },
  Bl = {
    class: "mt-2 text-sm"
  },
  Zl = {
    key: 0,
    class: "mt-2 space-y-1 text-xs text-gray-500 dark:text-gray-400"
  },
  Wl = {
    key: 5,
    class: "text-xs text-gray-500"
  },
  Xl = Ye({
    __name: "GroupModelCapacityModal",
    props: {
      group: {}
    },
    emits: ["close"],
    setup(p) {
      const g = p,
        {
          t: _
        } = lt(),
        y = k(""),
        x = k([]),
        v = k(!0),
        s = k(""),
        $ = k(!1),
        M = k("");
      let w = null;
      const H = {
          account_nil: "accountUnavailable",
          account_inactive: "inactive",
          unschedulable: "unschedulable",
          expired: "expired",
          proxy_health_unavailable: "proxyUnavailable",
          model_rate_limited: "rateLimited",
          overloaded: "overloaded",
          temp_unschedulable: "temporary",
          quota_exceeded: "quotaExceeded",
          model_not_supported: "unsupportedModel"
        },
        Z = q => H[q] ? _(`groupCapacity.reasons.${H[q]}`) : q,
        W = async () => {
          var F;
          w == null || w.abort();
          const q = (F = g.group) == null ? void 0 : F.id;
          if (!q) return;
          const E = new AbortController();
          w = E, $.value = !0, M.value = "", x.value = [], s.value = "";
          try {
            const D = y.value.trim(),
              U = await te.ops.getModelCapacity({
                group_id: q,
                ...(D ? {
                  model: D
                } : {})
              }, {
                signal: E.signal
              });
            if (E.signal.aborted || w !== E) return;
            v.value = U.enabled, x.value = U.capacity, s.value = U.timestamp ?? "";
          } catch (D) {
            !E.signal.aborted && w === E && (M.value = na(D, _("groupCapacity.loadFailed")));
          } finally {
            w === E && ($.value = !1);
          }
        };
      return Ce(() => {
        var q;
        return (q = g.group) == null ? void 0 : q.id;
      }, () => {
        w == null || w.abort(), y.value = "", x.value = [], M.value = "", s.value = "", g.group && W();
      }, {
        immediate: !0
      }), os(() => w == null ? void 0 : w.abort()), (q, E) => (d(), _e(it, {
        show: !!p.group,
        title: o(_)("groupCapacity.title"),
        onClose: E[1] || (E[1] = F => q.$emit("close"))
      }, {
        default: ee(() => {
          var F;
          return [e("div", Ul, [e("p", Sl, r((F = p.group) == null ? void 0 : F.name), 1), e("p", zl, r(o(_)("groupCapacity.hint")), 1), e("form", {
            "data-testid": "group-capacity-filter",
            class: "flex flex-wrap gap-2",
            onSubmit: at(W, ["prevent"])
          }, [e("label", Fl, [e("span", Al, r(o(_)("groupCapacity.model")), 1), h(e("input", {
            "onUpdate:modelValue": E[0] || (E[0] = D => y.value = D),
            "data-testid": "group-capacity-model",
            class: "input w-full",
            placeholder: o(_)("groupCapacity.modelPlaceholder")
          }, null, 8, Ol), [[C, y.value]])]), e("button", {
            type: "submit",
            class: "btn btn-secondary",
            disabled: $.value
          }, r(o(_)("common.refresh")), 9, Ll)], 32), $.value ? (d(), u("p", Tl, r(o(_)("common.loading")), 1)) : M.value ? (d(), u("div", ql, r(M.value), 1)) : v.value ? x.value.length ? (d(), u("div", Il, [(d(!0), u(j, null, B(x.value, D => (d(), u("article", {
            key: `${D.platform}:${D.model}`,
            class: "rounded-lg border border-[var(--rule)] p-3"
          }, [e("div", Gl, [e("span", Nl, r(D.model === "*" ? o(_)("groupCapacity.wildcard") : D.model), 1), D.zero_capacity ? (d(), u("span", Hl, r(o(_)("groupCapacity.zeroCapacity")), 1)) : D.single_account_risk ? (d(), u("span", Kl, r(o(_)("groupCapacity.singleAccountRisk")), 1)) : f("", !0)]), e("p", Bl, [O(r(o(_)("groupCapacity.schedulable")) + ": ", 1), e("strong", null, r(D.schedulable_accounts), 1), O(" / " + r(D.total_accounts), 1)]), Object.keys(D.blocked_reason_counts).length ? (d(), u("ul", Zl, [(d(!0), u(j, null, B(D.blocked_reason_counts, (U, Y) => (d(), u("li", {
            key: Y
          }, r(Z(Y)) + ": " + r(U), 1))), 128))])) : f("", !0)]))), 128))])) : (d(), u("p", Dl, r(o(_)("groupCapacity.empty")), 1)) : (d(), u("p", jl, r(o(_)("groupCapacity.disabled")), 1)), s.value && !$.value ? (d(), u("p", Wl, r(o(_)("groupCapacity.updatedAt")) + ": " + r(o(cr)(s.value)), 1)) : f("", !0)])];
        }),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  Yl = {
    class: "flex flex-col gap-1"
  },
  Ql = {
    class: "flex items-center gap-1"
  },
  Jl = {
    class: "font-mono"
  },
  en = {
    class: "font-mono"
  },
  tn = {
    key: 0,
    class: "flex items-center gap-1"
  },
  an = {
    class: "font-mono"
  },
  on = {
    class: "font-mono"
  },
  sn = {
    key: 1,
    class: "flex items-center gap-1"
  },
  rn = {
    class: "font-mono"
  },
  ln = {
    class: "font-mono"
  },
  nn = Ye({
    __name: "GroupCapacityBadge",
    props: {
      concurrencyUsed: {
        default: 0
      },
      concurrencyMax: {
        default: 0
      },
      sessionsUsed: {
        default: 0
      },
      sessionsMax: {
        default: 0
      },
      rpmUsed: {
        default: 0
      },
      rpmMax: {
        default: 0
      }
    },
    setup(p) {
      function g(_, y) {
        return y > 0 && _ >= y ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : _ > 0 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400";
      }
      return (_, y) => (d(), u("div", Yl, [e("div", Ql, [e("span", {
        class: re(["inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium", g(p.concurrencyUsed, p.concurrencyMax)])
      }, [y[0] || (y[0] = e("svg", {
        class: "h-2.5 w-2.5",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
      })], -1)), e("span", Jl, r(p.concurrencyUsed), 1), y[1] || (y[1] = e("span", {
        class: "text-gray-400 dark:text-gray-500"
      }, "/", -1)), e("span", en, r(p.concurrencyMax), 1)], 2)]), p.sessionsMax > 0 ? (d(), u("div", tn, [e("span", {
        class: re(["inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium", g(p.sessionsUsed, p.sessionsMax)])
      }, [y[2] || (y[2] = e("svg", {
        class: "h-2.5 w-2.5",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
      })], -1)), e("span", an, r(p.sessionsUsed), 1), y[3] || (y[3] = e("span", {
        class: "text-gray-400 dark:text-gray-500"
      }, "/", -1)), e("span", on, r(p.sessionsMax), 1)], 2)])) : f("", !0), p.rpmMax > 0 ? (d(), u("div", sn, [e("span", {
        class: re(["inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium", g(p.rpmUsed, p.rpmMax)])
      }, [y[4] || (y[4] = e("svg", {
        class: "h-2.5 w-2.5",
        fill: "none",
        viewBox: "0 0 24 24",
        "stroke-width": "1.5",
        stroke: "currentColor"
      }, [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      })], -1)), e("span", rn, r(p.rpmUsed), 1), y[5] || (y[5] = e("span", {
        class: "text-gray-400 dark:text-gray-500"
      }, "/", -1)), e("span", ln, r(p.rpmMax), 1)], 2)])) : f("", !0)]));
    }
  }),
  is = ["minimal", "low", "medium", "high", "xhigh", "max"],
  dn = ["none", ...is],
  un = ["low", "medium", "high", "xhigh", "max"],
  pn = ["exact", "prefix", "suffix"],
  qe = "downgrade",
  Ta = "deny",
  jt = "deny",
  ls = p => p === "anthropic" ? un : Fe(p) ? is : [];
function Fe(p) {
  return p === "anthropic" || p === "openai" || p === "composite";
}
function ns(p) {
  return ls(p).map(g => ({
    value: g,
    label: g
  }));
}
function cn(p) {
  return (Fe(p) ? dn : []).map(g => ({
    value: g,
    label: g
  }));
}
function mn(p) {
  const g = ns(p);
  return g.length === 0 ? g : [...g, {
    value: jt,
    label: jt
  }];
}
function qt(p, g) {
  const _ = (g == null ? void 0 : g.trim().toLowerCase()) ?? "";
  return ls(p).some(y => y === _) ? _ : "";
}
function ds(p, g) {
  const _ = (g == null ? void 0 : g.trim().toLowerCase()) ?? "";
  return Fe(p) && _ === "none" ? "none" : qt(p, g);
}
function us(p, g) {
  const _ = (g == null ? void 0 : g.trim().toLowerCase()) ?? "";
  return Fe(p) && _ === jt ? jt : qt(p, g);
}
function xt(p) {
  const g = (p == null ? void 0 : p.trim().toLowerCase()) ?? "";
  return pn.some(_ => _ === g) ? g : "";
}
function Fa(p) {
  return (p == null ? void 0 : p.trim().toLowerCase()) === Ta ? Ta : qe;
}
let ua = 0;
function Ba(p = {}) {
  return ua += 1, {
    id: `reasoning-effort-pair-${ua}`,
    from: p.from ?? "",
    to: p.to ?? ""
  };
}
function ps(p = {}) {
  var g;
  return ua += 1, {
    id: `reasoning-effort-group-${ua}`,
    match_type: xt(p.match_type),
    model: ((g = p.model) == null ? void 0 : g.trim()) ?? "",
    pairs: [Ba({
      from: p.from,
      to: p.to
    })]
  };
}
function cs(p, g) {
  const _ = (g == null ? void 0 : g.trim().toLowerCase()) ?? "";
  return `${_ ? xt(p) || "exact" : ""}\0${_}`;
}
function Aa(p, g = "openai") {
  const _ = [],
    y = new Map();
  return (p ?? []).forEach(x => {
    var W;
    const v = ds(g, x.from),
      s = us(g, x.to);
    if (!v || !s) return;
    const $ = xt(x.match_type),
      M = ((W = x.model) == null ? void 0 : W.trim()) ?? "",
      w = cs($, M),
      H = y.get(w);
    if (H !== void 0) {
      _[H].pairs.push(Ba({
        from: v,
        to: s
      }));
      return;
    }
    const Z = ps({
      from: v,
      to: s,
      match_type: $,
      model: M
    });
    y.set(w, _.length), _.push(Z);
  }), _;
}
function ra(p) {
  return p.flatMap(g => {
    const _ = g.model.trim();
    return g.pairs.map(y => {
      const x = {
        from: y.from.trim(),
        to: y.to.trim()
      };
      return _ && (x.match_type = xt(g.match_type) || "exact", x.model = _), x;
    });
  });
}
function _n(p, g = "openai") {
  const _ = {},
    y = new Map(),
    x = new Map();
  return p.forEach(v => {
    const s = v.match_type.trim().toLowerCase(),
      $ = xt(v.match_type);
    s && !$ && (_[v.id] = {
      ..._[v.id],
      match_type: "unsupportedMatchType"
    });
    const M = cs(v.match_type, v.model);
    y.set(M, [...(y.get(M) ?? []), v]), v.pairs.forEach(w => {
      const H = w.from.trim(),
        Z = w.to.trim();
      if (!H) _[w.id] = {
        ..._[w.id],
        from: "fromRequired"
      };else if (!ds(g, H)) _[w.id] = {
        ..._[w.id],
        from: "unsupportedFrom"
      };else {
        const W = `${M}\0${H.toLowerCase()}`;
        x.set(W, [...(x.get(W) ?? []), w]);
      }
      Z ? us(g, Z) || (_[w.id] = {
        ..._[w.id],
        to: "unsupportedTo"
      }) : _[w.id] = {
        ..._[w.id],
        to: "toRequired"
      };
    });
  }), y.forEach(v => {
    v.length < 2 || v.forEach(s => {
      _[s.id] = {
        ..._[s.id],
        duplicateScope: "duplicateScope"
      };
    });
  }), x.forEach(v => {
    v.length < 2 || v.forEach(s => {
      _[s.id] = {
        ..._[s.id],
        from: "duplicateFrom"
      };
    });
  }), _;
}
const gn = {
    class: "space-y-4"
  },
  fn = ["for"],
  bn = {
    class: "input-hint"
  },
  yn = ["for"],
  xn = {
    class: "input-hint"
  },
  vn = {
    class: "border-t border-gray-200 pt-4 dark:border-dark-600"
  },
  hn = {
    class: "mb-3 flex items-center justify-between gap-3"
  },
  kn = {
    class: "input-label mb-0"
  },
  wn = {
    class: "input-hint mb-0"
  },
  Cn = {
    key: 0,
    class: "space-y-2"
  },
  Mn = {
    class: "grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)_2.75rem]"
  },
  $n = ["for"],
  Vn = {
    key: 0,
    class: "mt-1 text-xs text-red-600 dark:text-red-400",
    role: "alert"
  },
  Pn = ["for"],
  Rn = ["id", "value", "placeholder", "aria-label", "onInput"],
  En = ["title", "aria-label", "onClick"],
  Un = {
    key: 0,
    class: "text-xs text-red-600 dark:text-red-400",
    role: "alert"
  },
  Sn = ["for"],
  zn = {
    key: 0,
    class: "mt-1 text-xs text-red-600 dark:text-red-400",
    role: "alert"
  },
  Fn = {
    class: "hidden h-11 items-center justify-center self-end text-gray-400 md:flex dark:text-dark-400"
  },
  An = ["for"],
  On = {
    key: 0,
    class: "mt-1 text-xs text-red-600 dark:text-red-400",
    role: "alert"
  },
  Ln = ["title", "aria-label", "onClick"],
  Tn = ["onClick"],
  Do = Ye({
    __name: "ReasoningEffortPolicyFields",
    props: {
      idPrefix: {},
      platform: {},
      maxEffort: {},
      overLimit: {},
      mappings: {}
    },
    emits: ["update:maxEffort", "update:overLimit", "update:mappings"],
    setup(p, {
      expose: g,
      emit: _
    }) {
      const y = p,
        x = _,
        {
          t: v
        } = lt(),
        s = k(!1),
        $ = A(() => ns(y.platform)),
        M = A(() => cn(y.platform)),
        w = A(() => mn(y.platform).map(X => X.value === jt ? {
          ...X,
          label: v("admin.groups.form.reasoningEffortToDeny")
        } : X)),
        H = A(() => [{
          value: "exact",
          label: v("admin.groups.form.reasoningEffortMatchExact")
        }, {
          value: "prefix",
          label: v("admin.groups.form.reasoningEffortMatchPrefix")
        }, {
          value: "suffix",
          label: v("admin.groups.form.reasoningEffortMatchSuffix")
        }]),
        Z = A(() => [{
          value: qe,
          label: v("admin.groups.form.maxReasoningEffortOverLimitDowngrade")
        }, {
          value: Ta,
          label: v("admin.groups.form.maxReasoningEffortOverLimitDeny")
        }]),
        W = A(() => _n(y.mappings, y.platform)),
        q = X => X == null ? "" : String(X),
        E = X => W.value[X] ?? {},
        F = X => W.value[X] ?? {},
        D = X => {
          x("update:maxEffort", q(X));
        },
        U = X => {
          x("update:overLimit", q(X) || qe);
        },
        Y = (X, ie, N) => {
          const I = ie === "match_type" ? xt(q(N)) : q(N);
          x("update:mappings", y.mappings.map(ne => ne.id === X ? {
            ...ne,
            [ie]: I
          } : ne));
        },
        le = (X, ie) => {
          const N = ie.target;
          Y(X, "model", (N == null ? void 0 : N.value) ?? "");
        },
        be = (X, ie, N, I) => {
          x("update:mappings", y.mappings.map(ne => ne.id === X ? {
            ...ne,
            pairs: ne.pairs.map(Oe => Oe.id === ie ? {
              ...Oe,
              [N]: q(I)
            } : Oe)
          } : ne));
        },
        Me = () => {
          x("update:mappings", [...y.mappings, ps()]);
        },
        Ve = X => {
          x("update:mappings", y.mappings.filter(ie => ie.id !== X));
        },
        J = X => {
          x("update:mappings", y.mappings.map(ie => ie.id === X ? {
            ...ie,
            pairs: [...ie.pairs, Ba()]
          } : ie));
        },
        ae = (X, ie) => {
          x("update:mappings", y.mappings.flatMap(N => {
            if (N.id !== X) return [N];
            const I = N.pairs.filter(ne => ne.id !== ie);
            return I.length > 0 ? [{
              ...N,
              pairs: I
            }] : [];
          }));
        },
        Q = X => X ? v(`admin.groups.form.${X}`) : "";
      return g({
        validate: () => (s.value = !0, Object.keys(W.value).length === 0),
        resetValidation: () => {
          s.value = !1;
        }
      }), (X, ie) => (d(), u("div", gn, [e("div", null, [e("label", {
        for: `${p.idPrefix}-max-effort`,
        class: "input-label"
      }, r(o(v)("admin.groups.form.maxReasoningEffort")), 9, fn), b(ue, {
        id: `${p.idPrefix}-max-effort`,
        "model-value": p.maxEffort,
        options: $.value,
        placeholder: o(v)("admin.groups.form.maxReasoningEffortUnlimited"),
        "aria-label": o(v)("admin.groups.form.maxReasoningEffort"),
        searchable: !1,
        clearable: "",
        "onUpdate:modelValue": D
      }, null, 8, ["id", "model-value", "options", "placeholder", "aria-label"]), e("p", bn, r(o(v)("admin.groups.form.maxReasoningEffortHint")), 1)]), e("div", null, [e("label", {
        for: `${p.idPrefix}-over-limit`,
        class: "input-label"
      }, r(o(v)("admin.groups.form.maxReasoningEffortOverLimit")), 9, yn), b(ue, {
        id: `${p.idPrefix}-over-limit`,
        "model-value": p.overLimit,
        options: Z.value,
        "aria-label": o(v)("admin.groups.form.maxReasoningEffortOverLimit"),
        searchable: !1,
        disabled: !p.maxEffort,
        "onUpdate:modelValue": U
      }, null, 8, ["id", "model-value", "options", "aria-label", "disabled"]), e("p", xn, r(o(v)("admin.groups.form.maxReasoningEffortOverLimitHint")), 1)]), e("div", vn, [e("div", hn, [e("div", null, [e("label", kn, r(o(v)("admin.groups.form.reasoningEffortMappings")), 1), e("p", wn, r(o(v)("admin.groups.form.reasoningEffortMappingsHint")), 1)]), e("button", {
        type: "button",
        class: "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:text-primary-400 dark:hover:bg-primary-900/20 dark:hover:text-primary-300",
        onClick: Me
      }, [b(V, {
        name: "plus",
        size: "sm"
      }), O(" " + r(o(v)("admin.groups.form.addReasoningEffortMapping")), 1)])]), p.mappings.length > 0 ? (d(), u("div", Cn, [(d(!0), u(j, null, B(p.mappings, N => (d(), u("div", {
        key: N.id,
        class: "space-y-3 rounded-lg border border-gray-200 bg-gray-50/40 p-3 dark:border-dark-600 dark:bg-dark-800/40"
      }, [e("div", Mn, [e("div", null, [e("label", {
        for: `${p.idPrefix}-${N.id}-match-type`,
        class: "input-label"
      }, r(o(v)("admin.groups.form.reasoningEffortMatchType")), 9, $n), b(ue, {
        id: `${p.idPrefix}-${N.id}-match-type`,
        "model-value": N.match_type,
        options: H.value,
        placeholder: o(v)("admin.groups.form.reasoningEffortMatchTypePlaceholder"),
        error: s.value && !!E(N.id).match_type,
        "aria-label": o(v)("admin.groups.form.reasoningEffortMatchType"),
        searchable: !1,
        clearable: "",
        "onUpdate:modelValue": I => Y(N.id, "match_type", I)
      }, null, 8, ["id", "model-value", "options", "placeholder", "error", "aria-label", "onUpdate:modelValue"]), s.value && E(N.id).match_type ? (d(), u("p", Vn, r(Q(E(N.id).match_type)), 1)) : f("", !0)]), ie[0] || (ie[0] = e("div", {
        class: "hidden md:block",
        "aria-hidden": "true"
      }, null, -1)), e("div", null, [e("label", {
        for: `${p.idPrefix}-${N.id}-model`,
        class: "input-label"
      }, r(o(v)("admin.groups.form.reasoningEffortModel")), 9, Pn), e("input", {
        id: `${p.idPrefix}-${N.id}-model`,
        value: N.model,
        type: "text",
        maxlength: "200",
        autocomplete: "off",
        class: "input",
        placeholder: o(v)("admin.groups.form.reasoningEffortModelPlaceholder"),
        "aria-label": o(v)("admin.groups.form.reasoningEffortModel"),
        onInput: I => le(N.id, I)
      }, null, 40, Rn)]), e("button", {
        type: "button",
        class: "flex h-11 w-11 items-center justify-center self-end rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30 dark:hover:bg-red-900/20 dark:hover:text-red-400",
        title: o(v)("admin.groups.form.removeReasoningEffortMapping"),
        "aria-label": o(v)("admin.groups.form.removeReasoningEffortMapping"),
        onClick: I => Ve(N.id)
      }, [b(V, {
        name: "trash",
        size: "sm"
      })], 8, En)]), s.value && E(N.id).duplicateScope ? (d(), u("p", Un, r(Q(E(N.id).duplicateScope)), 1)) : f("", !0), (d(!0), u(j, null, B(N.pairs, I => (d(), u("div", {
        key: I.id,
        class: "grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)_2.75rem]"
      }, [e("div", null, [e("label", {
        for: `${p.idPrefix}-${I.id}-from`,
        class: "input-label"
      }, r(o(v)("admin.groups.form.reasoningEffortFrom")), 9, Sn), b(ue, {
        id: `${p.idPrefix}-${I.id}-from`,
        "model-value": I.from,
        options: M.value,
        placeholder: o(v)("admin.groups.form.reasoningEffortFromPlaceholder"),
        error: s.value && !!F(I.id).from,
        "aria-label": o(v)("admin.groups.form.reasoningEffortFrom"),
        searchable: !1,
        clearable: "",
        "onUpdate:modelValue": ne => be(N.id, I.id, "from", ne)
      }, null, 8, ["id", "model-value", "options", "placeholder", "error", "aria-label", "onUpdate:modelValue"]), s.value && F(I.id).from ? (d(), u("p", zn, r(Q(F(I.id).from)), 1)) : f("", !0)]), e("div", Fn, [b(V, {
        name: "arrowRight",
        size: "sm"
      })]), e("div", null, [e("label", {
        for: `${p.idPrefix}-${I.id}-to`,
        class: "input-label"
      }, r(o(v)("admin.groups.form.reasoningEffortTo")), 9, An), b(ue, {
        id: `${p.idPrefix}-${I.id}-to`,
        "model-value": I.to,
        options: w.value,
        placeholder: o(v)("admin.groups.form.reasoningEffortToPlaceholder"),
        error: s.value && !!F(I.id).to,
        "aria-label": o(v)("admin.groups.form.reasoningEffortTo"),
        searchable: !1,
        clearable: "",
        "onUpdate:modelValue": ne => be(N.id, I.id, "to", ne)
      }, null, 8, ["id", "model-value", "options", "placeholder", "error", "aria-label", "onUpdate:modelValue"]), s.value && F(I.id).to ? (d(), u("p", On, r(Q(F(I.id).to)), 1)) : f("", !0)]), e("button", {
        type: "button",
        class: "flex h-11 w-11 items-center justify-center self-end rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30 dark:hover:bg-red-900/20 dark:hover:text-red-400",
        title: o(v)("admin.groups.form.removeReasoningEffortPair"),
        "aria-label": o(v)("admin.groups.form.removeReasoningEffortPair"),
        onClick: ne => ae(N.id, I.id)
      }, [b(V, {
        name: "trash",
        size: "sm"
      })], 8, Ln)]))), 128)), e("button", {
        type: "button",
        class: "inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:text-primary-400 dark:hover:text-primary-300",
        onClick: I => J(N.id)
      }, [b(V, {
        name: "plus",
        size: "sm"
      }), O(" " + r(o(v)("admin.groups.form.addReasoningEffortPair")), 1)], 8, Tn)]))), 128))])) : f("", !0)])]));
    }
  }),
  qn = {
    class: "border-t border-gray-200 pt-4 mt-4 dark:border-dark-400"
  },
  jn = {
    class: "mb-3 flex items-start justify-between gap-3"
  },
  Dn = {
    class: "min-w-0 flex-1"
  },
  In = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Gn = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  Nn = {
    key: 0
  },
  Hn = {
    key: 0,
    class: "mb-2 text-xs text-gray-500 dark:text-gray-400"
  },
  Kn = {
    class: "input-label"
  },
  Bn = {
    key: 1,
    class: "mb-2 flex flex-wrap gap-1.5",
    "data-testid": "codex-manifest-selected-tags"
  },
  Zn = ["aria-label", "onClick"],
  Wn = ["placeholder"],
  Xn = {
    key: 0,
    class: "absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:border-dark-600 dark:bg-dark-800",
    "data-testid": "codex-manifest-dropdown"
  },
  Yn = {
    key: 0,
    class: "px-3 py-2 text-sm text-gray-400",
    "data-testid": "codex-manifest-search-empty"
  },
  Qn = ["disabled", "onClick"],
  Jn = {
    class: "ml-2 text-xs text-gray-400"
  },
  ed = {
    class: "mt-3 flex items-start justify-between gap-3"
  },
  td = {
    class: "min-w-0 flex-1"
  },
  ad = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  od = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  sd = {
    key: 2,
    class: "mt-2 text-xs text-red-600 dark:text-red-400",
    role: "alert",
    "data-testid": "codex-manifest-validation-error"
  },
  rd = {
    key: 1,
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  id = Ye({
    __name: "CodexManifestAccountsField",
    props: {
      groupId: {},
      modelValue: {},
      accountNames: {}
    },
    emits: ["update:modelValue"],
    setup(p, {
      expose: g,
      emit: _
    }) {
      const y = p,
        x = _,
        {
          t: v
        } = lt(),
        s = k({}),
        $ = A(() => y.modelValue),
        M = J => {
          x("update:modelValue", {
            ...y.modelValue,
            ...J
          });
        },
        w = J => {
          var ae;
          return ((ae = y.accountNames) == null ? void 0 : ae[J]) ?? s.value[J] ?? `#${J}`;
        },
        H = k(""),
        Z = k([]),
        W = k(!1),
        q = k(!1),
        E = k(null),
        F = J => {
          const ae = J.target;
          E.value && !E.value.contains(ae) && (W.value = !1);
        };
      Na(() => {
        document.addEventListener("click", F);
      }), ca(() => {
        document.removeEventListener("click", F);
      });
      const D = rs({
          delay: 300,
          search: async (J, {
            signal: ae
          }) => (await te.accounts.list(1, 20, {
            search: J,
            platform: "openai",
            group: String(y.groupId)
          }, {
            signal: ae
          })).items.map(Pe => ({
            id: Pe.id,
            name: Pe.name
          })),
          onSuccess: (J, ae) => {
            Z.value = ae;
          },
          onError: () => {
            Z.value = [];
          }
        }),
        U = () => {
          D.trigger("codex-manifest", H.value);
        },
        Y = () => {
          W.value = !0, Z.value.length === 0 && U();
        },
        le = J => {
          y.modelValue.account_ids.includes(J.id) || (s.value[J.id] = J.name, M({
            account_ids: [...y.modelValue.account_ids, J.id]
          }), H.value = "", W.value = !1, q.value = !1);
        },
        be = J => {
          M({
            account_ids: y.modelValue.account_ids.filter(ae => ae !== J)
          });
        };
      return g({
        validate: () => y.modelValue.enabled && y.modelValue.account_ids.length === 0 ? (q.value = !0, !1) : (q.value = !1, !0),
        resetValidation: () => {
          q.value = !1;
        }
      }), (J, ae) => (d(), u("div", qn, [e("div", jn, [e("div", Dn, [e("label", In, r(o(v)("admin.groups.codexModelsManifest.title")), 1), e("p", Gn, r(o(v)("admin.groups.codexModelsManifest.hint")), 1)]), b(se, {
        "data-testid": "codex-manifest-toggle",
        "aria-label": o(v)("admin.groups.codexModelsManifest.enable"),
        "model-value": $.value.enabled,
        "onUpdate:modelValue": ae[0] || (ae[0] = Q => M({
          enabled: Q
        }))
      }, null, 8, ["aria-label", "model-value"])]), $.value.enabled ? (d(), u("div", Nn, [$.value.enabled ? (d(), u("p", Hn, r(o(v)("admin.groups.codexModelsManifest.enabledHint")), 1)) : f("", !0), e("label", Kn, r(o(v)("admin.groups.codexModelsManifest.accounts")), 1), $.value.account_ids.length > 0 ? (d(), u("div", Bn, [(d(!0), u(j, null, B($.value.account_ids, Q => (d(), u("span", {
        key: Q,
        class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
      }, [O(r(w(Q)) + " ", 1), e("button", {
        type: "button",
        class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200",
        "aria-label": `remove account ${Q}`,
        onClick: Pe => be(Q)
      }, [b(V, {
        name: "x",
        size: "xs"
      })], 8, Zn)]))), 128))])) : f("", !0), e("div", {
        class: "relative",
        ref_key: "searchContainerRef",
        ref: E
      }, [h(e("input", {
        "onUpdate:modelValue": ae[1] || (ae[1] = Q => H.value = Q),
        type: "text",
        class: "input text-sm",
        "data-testid": "codex-manifest-search",
        placeholder: o(v)("admin.groups.codexModelsManifest.searchPlaceholder"),
        onInput: U,
        onFocus: Y
      }, null, 40, Wn), [[C, H.value]]), W.value && (Z.value.length > 0 || H.value.trim() !== "") ? (d(), u("div", Xn, [Z.value.length === 0 ? (d(), u("p", Yn, r(o(v)("admin.groups.codexModelsManifest.searchEmpty")), 1)) : f("", !0), (d(!0), u(j, null, B(Z.value, Q => (d(), u("button", {
        key: Q.id,
        type: "button",
        class: re(["w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-dark-700", {
          "opacity-50": $.value.account_ids.includes(Q.id)
        }]),
        disabled: $.value.account_ids.includes(Q.id),
        onClick: Pe => le(Q)
      }, [e("span", null, r(Q.name), 1), e("span", Jn, "#" + r(Q.id), 1)], 10, Qn))), 128))])) : f("", !0)], 512), e("div", ed, [e("div", td, [e("label", ad, r(o(v)("admin.groups.codexModelsManifest.fallback")), 1), e("p", od, r(o(v)("admin.groups.codexModelsManifest.fallbackHint")), 1)]), b(se, {
        "data-testid": "codex-manifest-fallback-toggle",
        "aria-label": o(v)("admin.groups.codexModelsManifest.fallback"),
        "model-value": $.value.fallback_to_scheduler,
        "onUpdate:modelValue": ae[2] || (ae[2] = Q => M({
          fallback_to_scheduler: Q
        }))
      }, null, 8, ["aria-label", "model-value"])]), q.value ? (d(), u("p", sd, r(o(v)("admin.groups.codexModelsManifest.selectAtLeastOne")), 1)) : f("", !0)])) : (d(), u("p", rd, r(o(v)("admin.groups.codexModelsManifest.disabledHint")), 1))]));
    }
  });
function Lt(p) {
  return p === "openai" || p === "composite";
}
function pa() {
  return {
    allow_messages_dispatch: !1,
    opus_mapped_model: "gpt-5.4",
    sonnet_mapped_model: "gpt-5.3-codex",
    haiku_mapped_model: "gpt-5.4-mini",
    exact_model_mappings: []
  };
}
function ld(p) {
  var y, x, v;
  const g = pa(),
    _ = Object.entries((p == null ? void 0 : p.exact_model_mappings) || {}).sort(([s], [$]) => s.localeCompare($)).map(([s, $]) => ({
      claude_model: s,
      target_model: $
    }));
  return {
    allow_messages_dispatch: !1,
    opus_mapped_model: ((y = p == null ? void 0 : p.opus_mapped_model) == null ? void 0 : y.trim()) || g.opus_mapped_model,
    sonnet_mapped_model: ((x = p == null ? void 0 : p.sonnet_mapped_model) == null ? void 0 : x.trim()) || g.sonnet_mapped_model,
    haiku_mapped_model: ((v = p == null ? void 0 : p.haiku_mapped_model) == null ? void 0 : v.trim()) || g.haiku_mapped_model,
    exact_model_mappings: _
  };
}
function Io(p) {
  const g = Object.fromEntries(p.exact_model_mappings.map(_ => [_.claude_model.trim(), _.target_model.trim()]).filter(([_, y]) => _ && y));
  return {
    opus_mapped_model: p.opus_mapped_model.trim(),
    sonnet_mapped_model: p.sonnet_mapped_model.trim(),
    haiku_mapped_model: p.haiku_mapped_model.trim(),
    exact_model_mappings: g
  };
}
function ia(p) {
  const g = pa();
  p.allow_messages_dispatch = g.allow_messages_dispatch, p.opus_mapped_model = g.opus_mapped_model, p.sonnet_mapped_model = g.sonnet_mapped_model, p.haiku_mapped_model = g.haiku_mapped_model, p.exact_model_mappings = [];
}
function qa(p) {
  return p === "openai" || p === "composite";
}
function bt(p, g) {
  return qa(p) && g;
}
const Oa = p => ({
    enabled: (p == null ? void 0 : p.enabled) ?? !1,
    savedModels: ja((p == null ? void 0 : p.models) ?? []),
    items: []
  }),
  nd = (p, g) => {
    const _ = ja(g),
      y = new Set(p.items.filter(M => M.selected).map(M => M.id)),
      x = new Set(p.items.map(M => M.id)),
      v = new Set(p.savedModels),
      s = p.items.length > 0,
      $ = ja([...p.items.map(M => M.id), ...p.savedModels, ..._]);
    p.items = $.map(M => {
      const w = s ? y.has(M) : p.savedModels.length > 0 ? v.has(M) : _.includes(M);
      return {
        id: M,
        selected: w && (x.has(M) || v.has(M) || p.savedModels.length === 0)
      };
    });
  },
  Go = p => {
    p.items.forEach(g => {
      g.selected = !0;
    });
  },
  No = p => {
    p.items.forEach(g => {
      g.selected = !g.selected;
    });
  },
  Ho = (p, g, _) => {
    if (g === _ || g < 0 || _ < 0 || g >= p.items.length || _ >= p.items.length) return;
    const [y] = p.items.splice(g, 1);
    p.items.splice(_, 0, y);
  },
  Ko = (p, g) => {
    const _ = g.trim();
    return _ ? p.items.some(y => y.id.toLowerCase() === _.toLowerCase()) || p.savedModels.some(y => y.toLowerCase() === _.toLowerCase()) ? "duplicate" : (p.items.push({
      id: _,
      selected: !0
    }), null) : "empty";
  },
  Bo = p => ({
    enabled: p.enabled,
    models: p.items.length > 0 ? p.items.filter(g => g.selected).map(g => g.id) : [...p.savedModels]
  }),
  ja = p => {
    const g = new Set(),
      _ = [];
    for (const y of p) {
      const x = y.trim();
      !x || g.has(x) || (g.add(x), _.push(x));
    }
    return _;
  },
  dd = () => {
    let p = 0;
    const g = {};
    return {
      next(_) {
        return p += 1, g[_.mode] = {
          id: p,
          request: {
            ..._
          }
        }, p;
      },
      isCurrent(_, y) {
        const x = g[y.mode];
        return (x == null ? void 0 : x.id) === _ && x.request.groupID === y.groupID && x.request.platform === y.platform;
      }
    };
  },
  Zo = (p, g) => p !== "antigravity" ? [] : g ?? [],
  Da = p => {
    const g = Number(p);
    return !Number.isFinite(g) || g <= 0 ? 0 : Math.round(g * 100) / 1e4;
  },
  ud = p => {
    const g = Number(p);
    return !Number.isFinite(g) || g <= 0 ? 0 : Math.round(g * 1e6) / 1e4;
  },
  ot = p => ["openai", "anthropic", "gemini", "grok", "antigravity"].includes(p),
  pd = p => {
    if (!ot(p.platform) || !p.profit_control_enabled) return null;
    const g = Number(p.profit_min_margin_percent || 0),
      _ = Number(p.profit_safety_buffer_percent || 0);
    if (!Number.isFinite(g) || g < 0) return "marginRangeError";
    if (!Number.isFinite(_) || _ < 0) return "bufferRangeError";
    const y = Da(g),
      x = Da(_);
    return y >= 1 ? "marginRangeError" : x >= 1 ? "bufferRangeError" : y + x >= 1 ? "sumTooHigh" : null;
  },
  cd = new Set(["antigravity", "composite", "gemini", "grok", "openai"]),
  Wo = p => cd.has(p),
  md = new Set(["antigravity", "gemini", "grok"]),
  _d = p => md.has(p),
  Xo = p => p === "grok",
  xe = (p, g) => `admin.groups.imagePricing.${g}`,
  $e = p => `admin.groups.videoPricing.${p}`,
  Yo = {
    default: {
      image_price_1k: "0.134",
      image_price_2k: "0.201",
      image_price_4k: "0.268"
    },
    grok: {
      image_price_1k: "0.02",
      image_price_2k: "0.02",
      image_price_4k: "0.02"
    }
  },
  gd = {
    grok: {
      video_price_480p: "0.05",
      video_price_720p: "0.07",
      video_price_1080p: "0.25"
    }
  },
  st = (p, g) => (Yo[p] ?? Yo.default)[g],
  rt = (p, g) => {
    const _ = gd[p];
    return (_ == null ? void 0 : _[g]) ?? "";
  },
  fd = (p, g) => {
    const _ = st(p, g);
    if (_ === "") return null;
    const y = Number(_);
    return Number.isFinite(y) ? y : null;
  },
  bd = (p, g) => {
    const _ = rt(p, g);
    if (_ === "") return null;
    const y = Number(_);
    return Number.isFinite(y) ? y : null;
  },
  Ia = [{
    key: "480p",
    label: "480p"
  }, {
    key: "720p",
    label: "720p"
  }, {
    key: "1080p",
    label: "1080p"
  }],
  Ga = [{
    key: "grok-imagine-video",
    label: "grok-imagine-video"
  }, {
    key: "grok-imagine-video-1.5",
    label: "grok-imagine-video-1.5"
  }];
function Za(p) {
  return p.trim().toLowerCase();
}
function ms(p) {
  if (p == null || p === "") return null;
  const g = Number(p);
  return Number.isFinite(g) && g >= 0 ? g : null;
}
function Qo() {
  return Object.fromEntries(Ia.map(({
    key: p
  }) => [p, null]));
}
function Tt(p) {
  const g = {};
  for (const [_, y] of Object.entries(p ?? {})) {
    const x = Za(_);
    if (!(!x || !y || typeof y != "object")) {
      g[x] = Qo();
      for (const [v, s] of Object.entries(y)) {
        const $ = ms(s);
        $ !== null && (g[x][v.trim().toLowerCase()] = $);
      }
    }
  }
  for (const {
    key: _
  } of Ga) g[_] ?? (g[_] = Qo());
  return g;
}
function Jo(p) {
  const g = {};
  for (const [_, y] of Object.entries(p)) {
    const x = Za(_);
    if (!x || !y || typeof y != "object") continue;
    const v = {};
    for (const [s, $] of Object.entries(y)) {
      const M = s.trim().toLowerCase(),
        w = ms($);
      M && w !== null && (v[M] = w);
    }
    Object.keys(v).length > 0 && (g[x] = v);
  }
  return g;
}
function es(p) {
  const g = new Set(Ga.map(({
      key: y
    }) => y)),
    _ = Object.keys(p).map(Za).filter(y => y && !g.has(y)).sort().map(y => ({
      key: y,
      label: y
    }));
  return [...Ga, ..._];
}
const yd = {
    class: "flex flex-col justify-between gap-4 lg:flex-row lg:items-start"
  },
  xd = {
    class: "flex flex-1 flex-wrap items-center gap-3"
  },
  vd = {
    class: "relative w-full sm:w-64"
  },
  hd = ["placeholder"],
  kd = {
    class: "flex w-full flex-shrink-0 flex-wrap items-center justify-end gap-3 lg:w-auto"
  },
  wd = ["disabled", "title"],
  Cd = ["title"],
  Md = {
    class: "hidden md:inline"
  },
  $d = {
    key: 0,
    class: "absolute right-0 top-full z-50 mt-1 max-h-80 w-48 overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  Vd = ["onClick"],
  Pd = ["title"],
  Rd = ["title"],
  Ed = {
    class: "font-mono text-xs text-gray-500 dark:text-gray-400"
  },
  Ud = {
    class: "space-y-1"
  },
  Sd = {
    key: 0,
    class: "space-y-0.5 text-xs text-gray-500 dark:text-gray-400"
  },
  zd = {
    key: 0,
    class: "flex flex-wrap items-center gap-x-1 gap-y-0.5"
  },
  Fd = {
    key: 0,
    class: "whitespace-nowrap"
  },
  Ad = {
    key: 0,
    class: "font-medium text-gray-400 dark:text-gray-500"
  },
  Od = ["title"],
  Ld = {
    class: "text-gray-400 dark:text-gray-500"
  },
  Td = {
    key: 1,
    class: "mx-1 text-gray-300 dark:text-gray-600"
  },
  qd = {
    key: 2,
    class: "whitespace-nowrap"
  },
  jd = {
    key: 3,
    class: "mx-1 text-gray-300 dark:text-gray-600"
  },
  Dd = {
    key: 4,
    class: "whitespace-nowrap"
  },
  Id = {
    key: 1,
    class: "text-gray-400 dark:text-gray-500"
  },
  Gd = {
    class: "text-gray-400 dark:text-gray-500"
  },
  Nd = {
    class: "ml-1 font-medium text-gray-600 dark:text-gray-300"
  },
  Hd = ["title"],
  Kd = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  Bd = {
    class: "space-y-0.5 text-xs"
  },
  Zd = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Wd = {
    class: "ml-1 font-medium text-emerald-600 dark:text-emerald-400"
  },
  Xd = {
    class: "ml-1 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-300"
  },
  Yd = {
    key: 0
  },
  Qd = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Jd = {
    class: "ml-1 font-medium text-amber-600 dark:text-amber-400"
  },
  eu = {
    class: "ml-1 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-300"
  },
  tu = {
    class: "text-gray-500 dark:text-gray-400"
  },
  au = {
    class: "ml-1 font-medium text-gray-700 dark:text-gray-300"
  },
  ou = {
    class: "ml-1 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-300"
  },
  su = {
    key: 1,
    class: "text-xs text-gray-400"
  },
  ru = ["data-testid", "onClick"],
  iu = {
    key: 0,
    class: "text-xs text-gray-400"
  },
  lu = {
    key: 1,
    class: "space-y-0.5 text-xs"
  },
  nu = {
    class: "text-gray-500 dark:text-gray-400"
  },
  du = ["title"],
  uu = {
    class: "ml-1 font-medium text-gray-700 dark:text-gray-300"
  },
  pu = {
    key: 0,
    class: "text-[10px] text-gray-400 dark:text-dark-500"
  },
  cu = {
    class: "text-gray-500 dark:text-gray-400"
  },
  mu = ["title"],
  _u = {
    class: "ml-1 font-medium text-gray-700 dark:text-gray-300"
  },
  gu = {
    key: 1,
    class: "text-[10px] text-gray-400 dark:text-dark-500"
  },
  fu = {
    class: "text-gray-500 dark:text-gray-400"
  },
  bu = ["title"],
  yu = {
    class: "ml-1 font-medium text-gray-700 dark:text-gray-300"
  },
  xu = {
    key: 2,
    class: "text-[10px] text-gray-400 dark:text-gray-500"
  },
  vu = {
    class: "ml-1"
  },
  hu = ["title", "onClick"],
  ku = {
    class: "flex items-center gap-1"
  },
  wu = ["onClick"],
  Cu = {
    class: "text-xs"
  },
  Mu = ["title", "disabled", "onClick"],
  $u = {
    class: "text-xs"
  },
  Vu = ["onClick"],
  Pu = {
    class: "text-xs"
  },
  Ru = ["onClick"],
  Eu = {
    class: "text-xs"
  },
  Uu = ["onClick"],
  Su = {
    class: "text-xs"
  },
  zu = ["onClick"],
  Fu = {
    class: "text-xs"
  },
  Au = {
    class: "input-label"
  },
  Ou = {
    class: "input-hint"
  },
  Lu = {
    key: 0
  },
  Tu = {
    class: "mb-1.5 flex items-center gap-1"
  },
  qu = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  ju = {
    class: "group relative inline-flex"
  },
  Du = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  Iu = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  Gu = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  Nu = {
    key: 0,
    class: "flex flex-wrap gap-1.5 mb-2"
  },
  Hu = ["onClick"],
  Ku = {
    value: ""
  },
  Bu = ["value", "disabled"],
  Zu = {
    class: "input-hint"
  },
  Wu = {
    class: "input-label"
  },
  Xu = {
    class: "input-hint"
  },
  Yu = {
    class: "input-label"
  },
  Qu = ["placeholder"],
  Ju = {
    class: "input-hint"
  },
  ep = {
    key: 1,
    "data-tour": "group-form-exclusive"
  },
  tp = {
    class: "mb-1.5 flex items-center gap-1"
  },
  ap = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  op = {
    class: "group relative inline-flex"
  },
  sp = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  rp = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  ip = {
    class: "mb-2 text-xs font-medium"
  },
  lp = {
    class: "mb-2 text-xs leading-relaxed text-gray-300"
  },
  np = {
    class: "rounded bg-gray-800 p-2 dark:bg-gray-700"
  },
  dp = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  up = {
    class: "inline-flex items-center gap-1 text-primary-400"
  },
  pp = {
    class: "flex items-center gap-3"
  },
  cp = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  mp = {
    class: "mt-4 border-t pt-4"
  },
  _p = {
    class: "input-label"
  },
  gp = {
    class: "input-hint"
  },
  fp = {
    key: 0,
    class: "space-y-4 border-l-2 border-primary-200 pl-4 dark:border-primary-800"
  },
  bp = {
    class: "input-label"
  },
  yp = ["placeholder"],
  xp = {
    class: "input-label"
  },
  vp = ["placeholder"],
  hp = {
    class: "input-label"
  },
  kp = ["placeholder"],
  wp = {
    class: "border-t pt-4"
  },
  Cp = {
    class: "mb-3 flex items-center justify-between gap-3"
  },
  Mp = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  $p = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  Vp = {
    key: 0,
    class: "overflow-hidden rounded-lg border border-gray-200 bg-gray-50/50 dark:border-dark-600 dark:bg-dark-800/40"
  },
  Pp = {
    key: 0,
    class: "flex items-center justify-between gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 text-xs dark:border-dark-600 dark:bg-dark-800"
  },
  Rp = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Ep = {
    class: "flex items-center gap-1.5"
  },
  Up = {
    class: "max-h-64 space-y-2 overflow-y-auto p-2"
  },
  Sp = {
    key: 0,
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  zp = {
    key: 1,
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  Fp = ["onUpdate:modelValue"],
  Ap = {
    class: "min-w-0 flex-1 break-all text-sm text-gray-700 dark:text-gray-300"
  },
  Op = {
    key: 0,
    class: "ml-1 rounded bg-primary-50 px-1.5 py-0.5 text-[10px] font-medium text-primary-600 dark:bg-primary-900/30 dark:text-primary-400"
  },
  Lp = ["disabled", "onClick"],
  Tp = ["disabled", "onClick"],
  qp = {
    class: "border-t border-gray-200 px-3 py-2 dark:border-dark-600"
  },
  jp = {
    class: "flex items-center gap-2"
  },
  Dp = ["placeholder", "onKeydown"],
  Ip = {
    key: 0,
    class: "mt-1 text-xs text-red-500"
  },
  Gp = {
    key: 2,
    class: "border-t pt-4"
  },
  Np = {
    class: "block mb-2 font-medium text-gray-700 dark:text-gray-300"
  },
  Hp = {
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  Kp = {
    class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-2"
  },
  Bp = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Zp = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Wp = {
    key: 0,
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Xp = {
    key: 0,
    class: "mb-4"
  },
  Yp = {
    class: "input-label"
  },
  Qp = {
    class: "grid grid-cols-3 gap-3"
  },
  Jp = ["placeholder"],
  ec = ["placeholder"],
  tc = ["placeholder"],
  ac = {
    class: "mt-3 text-xs text-gray-500 dark:text-gray-400"
  },
  oc = {
    class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
  },
  sc = {
    class: "mb-1 font-medium"
  },
  rc = {
    class: "grid grid-cols-3 gap-2"
  },
  ic = {
    key: 1,
    class: "mt-4 border-t border-dashed border-gray-200 pt-4 dark:border-dark-700"
  },
  lc = {
    class: "flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  nc = {
    class: "mt-2 text-xs text-gray-500 dark:text-gray-400"
  },
  dc = {
    key: 0,
    class: "mt-3 grid grid-cols-1 gap-3 md:grid-cols-2"
  },
  uc = {
    class: "input-label"
  },
  pc = {
    class: "input-label"
  },
  cc = {
    key: 2,
    class: "mt-4 border-t border-dashed border-gray-200 pt-4 text-xs text-gray-500 dark:border-dark-700 dark:text-gray-400"
  },
  mc = {
    key: 3,
    class: "border-t pt-4"
  },
  _c = {
    class: "block mb-2 font-medium text-gray-700 dark:text-gray-300"
  },
  gc = {
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  fc = {
    class: "mb-4"
  },
  bc = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  yc = {
    key: 0,
    class: "mb-4"
  },
  xc = {
    class: "input-label"
  },
  vc = {
    class: "grid grid-cols-3 gap-3"
  },
  hc = ["placeholder"],
  kc = ["placeholder"],
  wc = ["placeholder"],
  Cc = {
    class: "mt-4 border-t border-dashed border-gray-200 pt-4 dark:border-dark-700",
    "data-testid": "create-grok-video-model-prices"
  },
  Mc = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  $c = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  Vc = {
    class: "mt-3 space-y-3"
  },
  Pc = {
    class: "min-w-0 pb-1 font-mono text-xs text-gray-700 dark:text-gray-300"
  },
  Rc = {
    class: "mb-1 block text-xs text-gray-500 dark:text-gray-400"
  },
  Ec = ["onUpdate:modelValue", "data-testid"],
  Uc = {
    class: "mt-3 text-xs text-gray-500 dark:text-gray-400"
  },
  Sc = {
    class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
  },
  zc = {
    class: "mb-1 font-medium"
  },
  Fc = {
    class: "grid grid-cols-3 gap-2"
  },
  Ac = {
    key: 4,
    class: "border-t pt-4"
  },
  Oc = {
    class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-2"
  },
  Lc = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Tc = {
    key: 0,
    class: "mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
  },
  qc = {
    class: "input-label"
  },
  jc = {
    class: "input-label"
  },
  Dc = {
    class: "input-label"
  },
  Ic = ["title"],
  Gc = {
    key: 5,
    class: "border-t pt-4"
  },
  Nc = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Hc = {
    class: "mb-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400"
  },
  Kc = {
    key: 0,
    class: "mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
  },
  Bc = {
    class: "input-label"
  },
  Zc = ["title"],
  Wc = {
    class: "input-label"
  },
  Xc = ["title"],
  Yc = {
    key: 6,
    class: "border-t pt-4"
  },
  Qc = {
    class: "mb-1.5 flex items-center gap-1"
  },
  Jc = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  em = {
    class: "group relative inline-flex"
  },
  tm = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  am = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  om = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  sm = {
    class: "space-y-2"
  },
  rm = {
    class: "flex items-center gap-2 cursor-pointer"
  },
  im = ["checked"],
  lm = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  nm = {
    class: "flex items-center gap-2 cursor-pointer"
  },
  dm = ["checked"],
  um = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  pm = {
    class: "flex items-center gap-2 cursor-pointer"
  },
  cm = ["checked"],
  mm = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  _m = {
    class: "mt-2 text-xs text-gray-500 dark:text-gray-400"
  },
  gm = {
    key: 7,
    class: "border-t pt-4"
  },
  fm = {
    class: "mb-1.5 flex items-center gap-1"
  },
  bm = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  ym = {
    class: "group relative inline-flex"
  },
  xm = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  vm = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  hm = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  km = {
    class: "flex items-center gap-3"
  },
  wm = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  Cm = {
    key: 8,
    class: "border-t pt-4"
  },
  Mm = {
    class: "mb-1.5 flex items-center gap-1"
  },
  $m = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Vm = {
    class: "group relative inline-flex"
  },
  Pm = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  Rm = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  Em = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  Um = {
    class: "flex items-center gap-3"
  },
  Sm = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  zm = {
    key: 0,
    class: "mt-3"
  },
  Fm = {
    class: "input-label"
  },
  Am = {
    class: "input-hint"
  },
  Om = {
    key: 9,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  Lm = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  Tm = {
    class: "input-label"
  },
  qm = {
    class: "input-hint"
  },
  jm = {
    class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-600 dark:bg-dark-700 dark:text-gray-300"
  },
  Dm = {
    class: "border-t border-gray-200 pt-4 mt-4 dark:border-dark-400"
  },
  Im = {
    class: "flex flex-wrap items-start justify-between gap-3"
  },
  Gm = {
    class: "min-w-0 flex-1"
  },
  Nm = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Hm = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  Km = {
    class: "mt-3 flex items-start gap-2"
  },
  Bm = {
    class: "block text-sm text-gray-700 dark:text-gray-300"
  },
  Zm = {
    class: "block text-xs text-gray-500"
  },
  Wm = {
    class: "mt-3 space-y-2"
  },
  Xm = {
    key: 10,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  Ym = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
  },
  Qm = {
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  Jm = {
    class: "grid grid-cols-1 gap-3 md:grid-cols-3"
  },
  e0 = {
    class: "input-label"
  },
  t0 = ["placeholder"],
  a0 = {
    class: "input-label"
  },
  o0 = ["placeholder"],
  s0 = {
    class: "input-label"
  },
  r0 = ["placeholder"],
  i0 = {
    class: "input-label"
  },
  l0 = ["placeholder"],
  n0 = {
    key: 11,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  d0 = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  u0 = {
    class: "flex items-center justify-between gap-4"
  },
  p0 = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  c0 = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  m0 = {
    class: "flex items-center justify-between gap-4 mt-4"
  },
  _0 = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  g0 = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  f0 = {
    class: "flex items-center justify-between gap-4 mt-4"
  },
  b0 = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  y0 = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  x0 = {
    key: 12,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  v0 = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  h0 = {
    class: "flex items-center justify-between"
  },
  k0 = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  w0 = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  C0 = {
    key: 13,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  M0 = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  $0 = {
    class: "flex items-center justify-between"
  },
  V0 = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  P0 = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  R0 = {
    key: 0,
    class: "mt-3"
  },
  E0 = {
    class: "relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-dark-600 dark:bg-dark-800"
  },
  U0 = {
    class: "border-b border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-dark-700 dark:bg-dark-700/50"
  },
  S0 = {
    class: "flex items-center gap-2"
  },
  z0 = {
    class: "text-sm font-medium text-gray-900 dark:text-white"
  },
  F0 = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  A0 = {
    class: "p-4"
  },
  O0 = {
    class: "grid gap-4 md:grid-cols-3"
  },
  L0 = {
    class: "input-label"
  },
  T0 = ["placeholder"],
  q0 = {
    class: "input-label"
  },
  j0 = ["placeholder"],
  D0 = {
    class: "input-label"
  },
  I0 = ["placeholder"],
  G0 = {
    class: "mt-5 relative overflow-hidden rounded-xl border border-primary-200 bg-white shadow-sm dark:border-primary-900/50 dark:bg-dark-800"
  },
  N0 = {
    class: "border-b border-primary-100 bg-primary-50/80 px-4 py-3 dark:border-primary-900/40 dark:bg-primary-900/20"
  },
  H0 = {
    class: "flex items-start justify-between gap-3"
  },
  K0 = {
    class: "flex items-center gap-2"
  },
  B0 = {
    class: "text-sm font-medium text-primary-900 dark:text-primary-100"
  },
  Z0 = {
    class: "mt-1 text-xs text-primary-600/90 dark:text-primary-400/90"
  },
  W0 = {
    class: "p-4 bg-gray-50/30 dark:bg-dark-800/30"
  },
  X0 = {
    key: 0,
    class: "flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-primary-200 bg-white px-5 py-4 text-sm text-primary-700 transition-colors hover:border-primary-300 dark:border-primary-900/40 dark:bg-dark-800 dark:text-primary-300 dark:hover:border-primary-800"
  },
  Y0 = {
    key: 1,
    class: "space-y-3"
  },
  Q0 = {
    class: "flex items-center gap-4"
  },
  J0 = {
    class: "grid flex-1 gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-start"
  },
  e_ = {
    class: "input-label"
  },
  t_ = ["onUpdate:modelValue", "placeholder"],
  a_ = {
    class: "hidden md:flex md:justify-center md:pt-7 text-primary-300 dark:text-primary-700"
  },
  o_ = {
    class: "input-label"
  },
  s_ = ["onUpdate:modelValue", "placeholder"],
  r_ = ["onClick", "title"],
  i_ = {
    key: 14,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4 space-y-4"
  },
  l_ = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  n_ = {
    class: "flex items-center justify-between"
  },
  d_ = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  u_ = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5"
  },
  p_ = {
    class: "flex items-center justify-between"
  },
  c_ = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  m_ = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5"
  },
  __ = {
    key: 15,
    class: "border-t pt-4"
  },
  g_ = {
    class: "input-label"
  },
  f_ = {
    class: "input-hint"
  },
  b_ = {
    key: 16,
    class: "border-t pt-4"
  },
  y_ = {
    class: "mb-1.5 flex items-center gap-1"
  },
  x_ = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  v_ = {
    class: "group relative inline-flex"
  },
  h_ = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-80 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  k_ = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  w_ = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  C_ = {
    class: "flex items-center gap-3 mb-3"
  },
  M_ = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  $_ = {
    key: 0,
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  V_ = {
    key: 1,
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  P_ = {
    key: 2,
    class: "space-y-3"
  },
  R_ = {
    class: "flex items-start gap-3"
  },
  E_ = {
    class: "flex-1 space-y-2"
  },
  U_ = {
    class: "input-label text-xs"
  },
  S_ = ["onUpdate:modelValue", "placeholder"],
  z_ = {
    class: "input-label text-xs"
  },
  F_ = {
    key: 0,
    class: "flex flex-wrap gap-1.5 mb-2"
  },
  A_ = ["onClick"],
  O_ = {
    class: "relative account-search-container"
  },
  L_ = ["onUpdate:modelValue", "placeholder", "onInput", "onFocus"],
  T_ = {
    key: 0,
    class: "absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  q_ = ["onClick", "disabled"],
  j_ = {
    class: "ml-2 text-xs text-gray-400"
  },
  D_ = {
    class: "text-xs text-gray-400 mt-1"
  },
  I_ = ["onClick", "title"],
  G_ = {
    class: "flex justify-end gap-3 pt-4"
  },
  N_ = ["disabled"],
  H_ = {
    key: 0,
    class: "-ml-1 mr-2 h-4 w-4 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  K_ = {
    class: "input-label"
  },
  B_ = {
    class: "input-hint"
  },
  Z_ = {
    key: 0
  },
  W_ = {
    class: "mb-1.5 flex items-center gap-1"
  },
  X_ = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Y_ = {
    class: "group relative inline-flex"
  },
  Q_ = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  J_ = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  eg = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  tg = {
    key: 0,
    class: "flex flex-wrap gap-1.5 mb-2"
  },
  ag = ["onClick"],
  og = {
    value: ""
  },
  sg = ["value", "disabled"],
  rg = {
    class: "input-hint"
  },
  ig = {
    class: "input-label"
  },
  lg = {
    class: "input-label"
  },
  ng = ["placeholder"],
  dg = {
    class: "input-hint"
  },
  ug = {
    key: 2
  },
  pg = {
    class: "mb-1.5 flex items-center gap-1"
  },
  cg = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  mg = {
    class: "group relative inline-flex"
  },
  _g = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  gg = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  fg = {
    class: "mb-2 text-xs font-medium"
  },
  bg = {
    class: "mb-2 text-xs leading-relaxed text-gray-300"
  },
  yg = {
    class: "rounded bg-gray-800 p-2 dark:bg-gray-700"
  },
  xg = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  vg = {
    class: "inline-flex items-center gap-1 text-primary-400"
  },
  hg = {
    class: "flex items-center gap-3"
  },
  kg = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  wg = {
    class: "input-label"
  },
  Cg = {
    class: "mt-4 border-t pt-4"
  },
  Mg = {
    class: "input-label"
  },
  $g = {
    class: "input-hint"
  },
  Vg = {
    key: 0,
    class: "space-y-4 border-l-2 border-primary-200 pl-4 dark:border-primary-800"
  },
  Pg = {
    class: "input-label"
  },
  Rg = ["placeholder"],
  Eg = {
    class: "input-label"
  },
  Ug = ["placeholder"],
  Sg = {
    class: "input-label"
  },
  zg = ["placeholder"],
  Fg = {
    class: "border-t pt-4"
  },
  Ag = {
    class: "mb-3 flex items-center justify-between gap-3"
  },
  Og = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Lg = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  Tg = {
    key: 0,
    class: "overflow-hidden rounded-lg border border-gray-200 bg-gray-50/50 dark:border-dark-600 dark:bg-dark-800/40"
  },
  qg = {
    key: 0,
    class: "flex items-center justify-between gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 text-xs dark:border-dark-600 dark:bg-dark-800"
  },
  jg = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Dg = {
    class: "flex items-center gap-1.5"
  },
  Ig = {
    class: "max-h-64 space-y-2 overflow-y-auto p-2"
  },
  Gg = {
    key: 0,
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  Ng = {
    key: 1,
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  Hg = ["onUpdate:modelValue"],
  Kg = {
    class: "min-w-0 flex-1 break-all text-sm text-gray-700 dark:text-gray-300"
  },
  Bg = {
    key: 0,
    class: "ml-1 rounded bg-primary-50 px-1.5 py-0.5 text-[10px] font-medium text-primary-600 dark:bg-primary-900/30 dark:text-primary-400"
  },
  Zg = ["disabled", "onClick"],
  Wg = ["disabled", "onClick"],
  Xg = {
    class: "border-t border-gray-200 px-3 py-2 dark:border-dark-600"
  },
  Yg = {
    class: "flex items-center gap-2"
  },
  Qg = ["placeholder", "onKeydown"],
  Jg = {
    key: 0,
    class: "mt-1 text-xs text-red-500"
  },
  ef = {
    key: 3,
    class: "border-t pt-4"
  },
  tf = {
    class: "block mb-2 font-medium text-gray-700 dark:text-gray-300"
  },
  af = {
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  of = {
    class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-2"
  },
  sf = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  rf = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  lf = {
    key: 0,
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  nf = {
    key: 0,
    class: "mb-4"
  },
  df = {
    class: "input-label"
  },
  uf = {
    class: "grid grid-cols-3 gap-3"
  },
  pf = ["placeholder"],
  cf = ["placeholder"],
  mf = ["placeholder"],
  _f = {
    class: "mt-3 text-xs text-gray-500 dark:text-gray-400"
  },
  gf = {
    class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
  },
  ff = {
    class: "mb-1 font-medium"
  },
  bf = {
    class: "grid grid-cols-3 gap-2"
  },
  yf = {
    key: 1,
    class: "mt-4 border-t border-dashed border-gray-200 pt-4 dark:border-dark-700"
  },
  xf = {
    class: "flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  vf = {
    class: "mt-2 text-xs text-gray-500 dark:text-gray-400"
  },
  hf = {
    key: 0,
    class: "mt-3 grid grid-cols-1 gap-3 md:grid-cols-2"
  },
  kf = {
    class: "input-label"
  },
  wf = {
    class: "input-label"
  },
  Cf = {
    key: 2,
    class: "mt-4 border-t border-dashed border-gray-200 pt-4 text-xs text-gray-500 dark:border-dark-700 dark:text-gray-400"
  },
  Mf = {
    key: 4,
    class: "border-t pt-4"
  },
  $f = {
    class: "block mb-2 font-medium text-gray-700 dark:text-gray-300"
  },
  Vf = {
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  Pf = {
    class: "mb-4"
  },
  Rf = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Ef = {
    key: 0,
    class: "mb-4"
  },
  Uf = {
    class: "input-label"
  },
  Sf = {
    class: "grid grid-cols-3 gap-3"
  },
  zf = ["placeholder"],
  Ff = ["placeholder"],
  Af = ["placeholder"],
  Of = {
    class: "mt-4 border-t border-dashed border-gray-200 pt-4 dark:border-dark-700",
    "data-testid": "edit-grok-video-model-prices"
  },
  Lf = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Tf = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  qf = {
    class: "mt-3 space-y-3"
  },
  jf = {
    class: "min-w-0 pb-1 font-mono text-xs text-gray-700 dark:text-gray-300"
  },
  Df = {
    class: "mb-1 block text-xs text-gray-500 dark:text-gray-400"
  },
  If = ["onUpdate:modelValue", "data-testid"],
  Gf = {
    class: "mt-3 text-xs text-gray-500 dark:text-gray-400"
  },
  Nf = {
    class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
  },
  Hf = {
    class: "mb-1 font-medium"
  },
  Kf = {
    class: "grid grid-cols-3 gap-2"
  },
  Bf = {
    key: 5,
    class: "border-t pt-4"
  },
  Zf = {
    class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-2"
  },
  Wf = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  Xf = {
    key: 0,
    class: "mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
  },
  Yf = {
    class: "input-label"
  },
  Qf = {
    class: "input-label"
  },
  Jf = {
    class: "input-label"
  },
  eb = ["title"],
  tb = {
    key: 6,
    class: "border-t pt-4"
  },
  ab = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  ob = {
    class: "mb-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400"
  },
  sb = {
    key: 0,
    class: "mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
  },
  rb = {
    class: "input-label"
  },
  ib = ["title"],
  lb = {
    class: "input-label"
  },
  nb = ["title"],
  db = {
    key: 7,
    class: "border-t pt-4"
  },
  ub = {
    class: "mb-1.5 flex items-center gap-1"
  },
  pb = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  cb = {
    class: "group relative inline-flex"
  },
  mb = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  _b = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  gb = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  fb = {
    class: "space-y-2"
  },
  bb = {
    class: "flex items-center gap-2 cursor-pointer"
  },
  yb = ["checked"],
  xb = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  vb = {
    class: "flex items-center gap-2 cursor-pointer"
  },
  hb = ["checked"],
  kb = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  wb = {
    class: "flex items-center gap-2 cursor-pointer"
  },
  Cb = ["checked"],
  Mb = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  $b = {
    class: "mt-2 text-xs text-gray-500 dark:text-gray-400"
  },
  Vb = {
    key: 8,
    class: "border-t pt-4"
  },
  Pb = {
    class: "mb-1.5 flex items-center gap-1"
  },
  Rb = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Eb = {
    class: "group relative inline-flex"
  },
  Ub = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  Sb = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  zb = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  Fb = {
    class: "flex items-center gap-3"
  },
  Ab = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  Ob = {
    key: 9,
    class: "border-t pt-4"
  },
  Lb = {
    class: "mb-1.5 flex items-center gap-1"
  },
  Tb = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  qb = {
    class: "group relative inline-flex"
  },
  jb = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  Db = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  Ib = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  Gb = {
    class: "flex items-center gap-3"
  },
  Nb = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  Hb = {
    key: 0,
    class: "mt-3"
  },
  Kb = {
    class: "input-label"
  },
  Bb = {
    class: "input-hint"
  },
  Zb = {
    key: 10,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  Wb = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  Xb = {
    class: "input-label"
  },
  Yb = {
    class: "input-hint"
  },
  Qb = {
    class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-600 dark:bg-dark-700 dark:text-gray-300"
  },
  Jb = {
    class: "border-t border-gray-200 pt-4 mt-4 dark:border-dark-400"
  },
  ey = {
    class: "flex flex-wrap items-start justify-between gap-3"
  },
  ty = {
    class: "min-w-0 flex-1"
  },
  ay = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  oy = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  sy = {
    class: "mt-3 flex items-start gap-2"
  },
  ry = {
    class: "block text-sm text-gray-700 dark:text-gray-300"
  },
  iy = {
    class: "block text-xs text-gray-500"
  },
  ly = {
    class: "mt-3 space-y-2"
  },
  ny = {
    key: 12,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  dy = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
  },
  uy = {
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  py = {
    class: "grid grid-cols-1 gap-3 md:grid-cols-3"
  },
  cy = {
    class: "input-label"
  },
  my = ["placeholder"],
  _y = {
    class: "input-label"
  },
  gy = ["placeholder"],
  fy = {
    class: "input-label"
  },
  by = ["placeholder"],
  yy = {
    class: "input-label"
  },
  xy = ["placeholder"],
  vy = {
    key: 13,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  hy = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  ky = {
    class: "flex items-center justify-between gap-4"
  },
  wy = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  Cy = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  My = {
    class: "flex items-center justify-between gap-4 mt-4"
  },
  $y = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  Vy = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  Py = {
    class: "flex items-center justify-between gap-4 mt-4"
  },
  Ry = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  Ey = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  Uy = {
    key: 14,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  Sy = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  zy = {
    class: "flex items-center justify-between"
  },
  Fy = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  Ay = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  Oy = {
    key: 15,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
  },
  Ly = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  Ty = {
    class: "flex items-center justify-between"
  },
  qy = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  jy = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-1"
  },
  Dy = {
    key: 0,
    class: "mt-3"
  },
  Iy = {
    class: "relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-dark-600 dark:bg-dark-800"
  },
  Gy = {
    class: "border-b border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-dark-700 dark:bg-dark-700/50"
  },
  Ny = {
    class: "flex items-center gap-2"
  },
  Hy = {
    class: "text-sm font-medium text-gray-900 dark:text-white"
  },
  Ky = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  By = {
    class: "p-4"
  },
  Zy = {
    class: "grid gap-4 md:grid-cols-3"
  },
  Wy = {
    class: "input-label"
  },
  Xy = ["placeholder"],
  Yy = {
    class: "input-label"
  },
  Qy = ["placeholder"],
  Jy = {
    class: "input-label"
  },
  ex = ["placeholder"],
  tx = {
    class: "mt-5 relative overflow-hidden rounded-xl border border-primary-200 bg-white shadow-sm dark:border-primary-900/50 dark:bg-dark-800"
  },
  ax = {
    class: "border-b border-primary-100 bg-primary-50/80 px-4 py-3 dark:border-primary-900/40 dark:bg-primary-900/20"
  },
  ox = {
    class: "flex items-start justify-between gap-3"
  },
  sx = {
    class: "flex items-center gap-2"
  },
  rx = {
    class: "text-sm font-medium text-primary-900 dark:text-primary-100"
  },
  ix = {
    class: "mt-1 text-xs text-primary-600/90 dark:text-primary-400/90"
  },
  lx = {
    class: "p-4 bg-gray-50/30 dark:bg-dark-800/30"
  },
  nx = {
    key: 0,
    class: "flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-primary-200 bg-white px-5 py-4 text-sm text-primary-700 transition-colors hover:border-primary-300 dark:border-primary-900/40 dark:bg-dark-800 dark:text-primary-300 dark:hover:border-primary-800"
  },
  dx = {
    key: 1,
    class: "space-y-3"
  },
  ux = {
    class: "flex items-center gap-4"
  },
  px = {
    class: "grid flex-1 gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-start"
  },
  cx = {
    class: "input-label"
  },
  mx = ["onUpdate:modelValue", "placeholder"],
  _x = {
    class: "hidden md:flex md:justify-center md:pt-7 text-primary-300 dark:text-primary-700"
  },
  gx = {
    class: "input-label"
  },
  fx = ["onUpdate:modelValue", "placeholder"],
  bx = ["onClick", "title"],
  yx = {
    key: 16,
    class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4 space-y-4"
  },
  xx = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  },
  vx = {
    class: "flex items-center justify-between"
  },
  hx = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  kx = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5"
  },
  wx = {
    class: "flex items-center justify-between"
  },
  Cx = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  Mx = {
    class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5"
  },
  $x = {
    key: 17,
    class: "border-t pt-4"
  },
  Vx = {
    class: "input-label"
  },
  Px = {
    class: "input-hint"
  },
  Rx = {
    key: 18,
    class: "border-t pt-4"
  },
  Ex = {
    class: "mb-1.5 flex items-center gap-1"
  },
  Ux = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  Sx = {
    class: "group relative inline-flex"
  },
  zx = {
    class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-80 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100"
  },
  Fx = {
    class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800"
  },
  Ax = {
    class: "text-xs leading-relaxed text-gray-300"
  },
  Ox = {
    class: "flex items-center gap-3 mb-3"
  },
  Lx = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  Tx = {
    key: 0,
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  qx = {
    key: 1,
    class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
  },
  jx = {
    key: 2,
    class: "space-y-3"
  },
  Dx = {
    class: "flex items-start gap-3"
  },
  Ix = {
    class: "flex-1 space-y-2"
  },
  Gx = {
    class: "input-label text-xs"
  },
  Nx = ["onUpdate:modelValue", "placeholder"],
  Hx = {
    class: "input-label text-xs"
  },
  Kx = {
    key: 0,
    class: "flex flex-wrap gap-1.5 mb-2"
  },
  Bx = ["onClick"],
  Zx = {
    class: "relative account-search-container"
  },
  Wx = ["onUpdate:modelValue", "placeholder", "onInput", "onFocus"],
  Xx = {
    key: 0,
    class: "absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  Yx = ["onClick", "disabled"],
  Qx = {
    class: "ml-2 text-xs text-gray-400"
  },
  Jx = {
    class: "text-xs text-gray-400 mt-1"
  },
  ev = ["onClick", "title"],
  tv = {
    class: "flex justify-end gap-3 pt-4"
  },
  av = ["disabled"],
  ov = {
    key: 0,
    class: "-ml-1 mr-2 h-4 w-4 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  sv = {
    class: "space-y-4"
  },
  rv = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  iv = {
    class: "text-gray-400"
  },
  lv = {
    class: "flex-1"
  },
  nv = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  dv = {
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  uv = {
    class: "text-sm text-gray-400"
  },
  pv = {
    class: "flex justify-end gap-3 pt-4"
  },
  cv = ["disabled"],
  mv = {
    key: 0,
    class: "-ml-1 mr-2 h-4 w-4 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  _v = {
    class: "grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]"
  },
  gv = {
    class: "min-w-0"
  },
  fv = {
    class: "mb-3 flex items-center justify-between gap-3"
  },
  bv = {
    class: "text-sm font-semibold text-gray-900 dark:text-white"
  },
  yv = ["disabled"],
  xv = {
    class: "overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600"
  },
  vv = {
    key: 0,
    class: "flex h-36 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  hv = {
    key: 1,
    class: "flex h-36 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
  },
  kv = {
    key: 2,
    class: "overflow-x-auto"
  },
  wv = {
    class: "min-w-full divide-y divide-gray-200 text-sm dark:divide-dark-600"
  },
  Cv = {
    class: "bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:bg-dark-800 dark:text-gray-400"
  },
  Mv = {
    class: "px-3 py-2"
  },
  $v = {
    class: "px-3 py-2"
  },
  Vv = {
    class: "px-3 py-2"
  },
  Pv = {
    class: "px-3 py-2 text-right"
  },
  Rv = {
    class: "divide-y divide-gray-100 bg-white dark:divide-dark-700 dark:bg-dark-900"
  },
  Ev = {
    class: "max-w-[15rem] px-3 py-2"
  },
  Uv = {
    class: "break-all font-medium text-gray-900 dark:text-white"
  },
  Sv = {
    class: "mt-1 flex flex-wrap items-center gap-1.5"
  },
  zv = {
    class: "badge badge-gray"
  },
  Fv = {
    key: 0,
    class: "badge badge-danger"
  },
  Av = {
    class: "px-3 py-2"
  },
  Ov = {
    class: "flex items-center gap-1.5 text-gray-900 dark:text-white"
  },
  Lv = {
    class: "mt-1 break-all text-xs text-gray-500 dark:text-gray-400"
  },
  Tv = {
    class: "px-3 py-2"
  },
  qv = {
    class: "text-gray-700 dark:text-gray-300"
  },
  jv = {
    class: "text-xs text-gray-500 dark:text-gray-400"
  },
  Dv = {
    class: "px-3 py-2"
  },
  Iv = {
    class: "flex justify-end gap-1"
  },
  Gv = ["title", "onClick"],
  Nv = ["title", "onClick"],
  Hv = {
    class: "space-y-5"
  },
  Kv = {
    class: "flex items-center justify-between gap-3"
  },
  Bv = {
    class: "text-sm font-semibold text-gray-900 dark:text-white"
  },
  Zv = {
    class: "input-label"
  },
  Wv = {
    class: "grid grid-cols-1 gap-3 sm:grid-cols-2"
  },
  Xv = {
    class: "input-label"
  },
  Yv = {
    class: "input-label"
  },
  Qv = {
    class: "grid grid-cols-1 gap-3 sm:grid-cols-2"
  },
  Jv = {
    class: "input-label"
  },
  e1 = {
    class: "input-label"
  },
  t1 = {
    class: "input-label"
  },
  a1 = {
    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
  },
  o1 = {
    class: "input-label"
  },
  s1 = {
    class: "flex items-center justify-between gap-3"
  },
  r1 = {
    class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
  },
  i1 = ["disabled"],
  l1 = {
    class: "border-t border-gray-200 pt-4 dark:border-dark-600"
  },
  n1 = {
    class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white"
  },
  d1 = {
    class: "space-y-3"
  },
  u1 = {
    class: "flex gap-2"
  },
  p1 = ["disabled"],
  c1 = {
    key: 0,
    class: "rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-dark-600 dark:bg-dark-800"
  },
  m1 = {
    class: "mb-2 flex items-center gap-2"
  },
  _1 = {
    class: "badge badge-gray"
  },
  g1 = {
    key: 0,
    class: "space-y-1 text-gray-700 dark:text-gray-300"
  },
  f1 = {
    class: "break-all"
  },
  b1 = {
    key: 1,
    class: "text-gray-500 dark:text-gray-400"
  },
  y1 = {
    class: "flex justify-end pt-4"
  },
  ts = "group-hidden-columns",
  La = "group-column-settings-version",
  la = 3,
  as = "admin-groups-filters-v1",
  x1 = .01,
  K1 = Ye({
    __name: "GroupsView",
    setup(p) {
      const g = i => i === "openai" || i === "composite",
        _ = () => ({
          models: [],
          billing_mode: "token",
          input_price: null,
          output_price: null,
          cache_write_price: null,
          cache_write_1h_price: null,
          cache_write_12h_price: null,
          cache_read_price: null,
          reasoning_effort_multipliers: null,
          image_input_price: null,
          image_output_price: null,
          per_request_price: null,
          intervals: [],
          time_pricing: jo()
        }),
        y = i => i.push(_()),
        x = i => (i || []).map(a => ({
          models: a.models || [],
          billing_mode: a.billing_mode || "token",
          input_price: We(a.input_price),
          output_price: We(a.output_price),
          cache_write_price: We(a.cache_write_price),
          cache_write_1h_price: We(a.cache_write_1h_price),
          cache_write_12h_price: We(a.cache_write_12h_price),
          cache_read_price: We(a.cache_read_price),
          reasoning_effort_multipliers: a.reasoning_effort_multipliers ? {
            ...a.reasoning_effort_multipliers
          } : null,
          image_input_price: We(a.image_input_price),
          image_output_price: We(a.image_output_price),
          per_request_price: a.per_request_price,
          intervals: vr(a.intervals || []),
          time_pricing: jo()
        })),
        v = (i, a) => i.filter(t => t.models.length > 0).map(t => ({
          platform: a,
          models: t.models,
          billing_mode: t.billing_mode,
          input_price: Xe(t.input_price),
          output_price: Xe(t.output_price),
          cache_write_price: Xe(t.cache_write_price),
          cache_write_1h_price: Xe(t.cache_write_1h_price),
          cache_write_12h_price: Xe(t.cache_write_12h_price),
          cache_read_price: Xe(t.cache_read_price),
          reasoning_effort_multipliers: Cr(t.reasoning_effort_multipliers),
          image_input_price: Xe(t.image_input_price),
          image_output_price: Xe(t.image_output_price),
          per_request_price: wr(t.per_request_price),
          intervals: t.billing_mode === "token" ? [] : kr(t.intervals || []),
          time_pricing: null
        })),
        {
          t: s
        } = lt(),
        $ = Ha(),
        M = mr(),
        w = _r(),
        H = new Set(["name", "actions"]),
        Z = ["id", "vendor_assignable"],
        W = {
          2: ["id"],
          3: ["vendor_assignable"]
        },
        q = A(() => {
          const i = [{
            key: "name",
            label: s("admin.groups.columns.name"),
            sortable: !0
          }, {
            key: "id",
            label: s("admin.groups.columns.id"),
            sortable: !0
          }, {
            key: "platform",
            label: s("admin.groups.columns.platform"),
            sortable: !0
          }, {
            key: "account_count",
            label: s("admin.groups.columns.accounts"),
            sortable: !0
          }, {
            key: "status",
            label: s("admin.groups.columns.status"),
            sortable: !0
          }, {
            key: "actions",
            label: s("admin.groups.columns.actions"),
            sortable: !1
          }];
          return M.isSimpleMode ? i : [...i.slice(0, 3), {
            key: "billing_type",
            label: s("admin.groups.columns.billingType"),
            sortable: !0
          }, {
            key: "rate_multiplier",
            label: s("admin.groups.columns.rateMultiplier"),
            sortable: !0
          }, {
            key: "is_exclusive",
            label: s("admin.groups.columns.type"),
            sortable: !0
          }, i[3], {
            key: "capacity",
            label: s("admin.groups.columns.capacity"),
            sortable: !1
          }, {
            key: "usage",
            label: s("admin.groups.columns.usage"),
            sortable: !1
          }, {
            key: "vendor_assignable",
            label: s("admin.groups.columns.vendorAssignable"),
            sortable: !0
          }, ...i.slice(4)];
        }),
        E = A(() => q.value.filter(i => !H.has(i.key))),
        F = ze(new Set()),
        D = k(!1),
        U = k(null),
        Y = () => new Set(E.value.map(i => i.key)),
        le = () => {
          F.clear();
          try {
            const i = localStorage.getItem(ts),
              a = Y();
            if (i) {
              const t = JSON.parse(i);
              Array.isArray(t) && t.filter(m => typeof m == "string" && a.has(m)).forEach(m => F.add(m));
              const c = Number(localStorage.getItem(La) ?? "1");
              if (c < la) {
                let m = !1;
                for (let S = c + 1; S <= la; S++) for (const oe of W[S] ?? []) a.has(oe) && !F.has(oe) && (F.add(oe), m = !0);
                m ? be() : localStorage.setItem(La, String(la));
              }
            } else Z.forEach(t => {
              a.has(t) && F.add(t);
            }), be();
          } catch (i) {
            console.error("Failed to load group column settings:", i), Z.forEach(a => F.add(a));
          }
        },
        be = () => {
          try {
            const i = Y(),
              a = [...F].filter(t => i.has(t));
            localStorage.setItem(ts, JSON.stringify(a)), localStorage.setItem(La, String(la));
          } catch (i) {
            console.error("Failed to save group column settings:", i);
          }
        },
        Me = i => !F.has(i),
        Ve = A(() => !M.isSimpleMode && (Me("usage") || Me("billing_type"))),
        J = A(() => !M.isSimpleMode && Me("capacity")),
        ae = i => {
          if (!Y().has(i)) return;
          const t = F.has(i);
          t ? F.delete(i) : F.add(i), be(), t && (i === "usage" || i === "billing_type") && xo(), t && i === "capacity" && vo();
        },
        Q = A(() => q.value.filter(i => H.has(i.key) || !F.has(i.key)));
      typeof window < "u" && le();
      const Pe = A(() => [{
          value: "",
          label: s("admin.groups.allStatus")
        }, {
          value: "active",
          label: s("admin.accounts.status.active")
        }, {
          value: "inactive",
          label: s("admin.accounts.status.inactive")
        }]),
        Ae = A(() => [{
          value: "",
          label: s("admin.groups.allGroups")
        }, {
          value: "true",
          label: s("admin.groups.exclusive")
        }, {
          value: "false",
          label: s("admin.groups.nonExclusive")
        }]),
        X = A(() => Lo.filter(i => !M.isSimpleMode || i.value !== "composite")),
        ie = A(() => [{
          value: "",
          label: s("admin.groups.allPlatforms")
        }, ...Lo]),
        N = A(() => [...fr]),
        I = A(() => [{
          value: "any",
          label: s("admin.groups.compositeRoutes.endpoints.any")
        }, {
          value: "messages",
          label: s("admin.groups.compositeRoutes.endpoints.messages")
        }, {
          value: "count_tokens",
          label: s("admin.groups.compositeRoutes.endpoints.countTokens")
        }, {
          value: "responses",
          label: s("admin.groups.compositeRoutes.endpoints.responses")
        }, {
          value: "chat_completions",
          label: s("admin.groups.compositeRoutes.endpoints.chatCompletions")
        }, {
          value: "embeddings",
          label: s("admin.groups.compositeRoutes.endpoints.embeddings")
        }, {
          value: "images",
          label: s("admin.groups.compositeRoutes.endpoints.images")
        }, {
          value: "gemini",
          label: s("admin.groups.compositeRoutes.endpoints.gemini")
        }]),
        ne = A(() => [{
          value: "exact",
          label: s("admin.groups.compositeRoutes.match.exact")
        }, {
          value: "prefix",
          label: s("admin.groups.compositeRoutes.match.prefix")
        }]),
        Oe = A(() => [{
          value: "active",
          label: s("admin.accounts.status.active")
        }, {
          value: "inactive",
          label: s("admin.accounts.status.inactive")
        }]),
        nt = A(() => [{
          value: "standard",
          label: s("admin.groups.subscription.standard")
        }, {
          value: "subscription",
          label: s("admin.groups.subscription.subscription")
        }]),
        dt = A(() => {
          const i = [{
            value: null,
            label: s("admin.groups.claudeCode.noFallback")
          }];
          return he.value.filter(t => t.platform === "anthropic" && !t.claude_code_only && t.status === "active").forEach(t => {
            i.push({
              value: t.id,
              label: t.name
            });
          }), i;
        }),
        ut = A(() => {
          var c;
          const i = [{
              value: null,
              label: s("admin.groups.claudeCode.noFallback")
            }],
            a = (c = ye.value) == null ? void 0 : c.id;
          return he.value.filter(m => m.platform === "anthropic" && !m.claude_code_only && m.status === "active" && m.id !== a).forEach(m => {
            i.push({
              value: m.id,
              label: m.name
            });
          }), i;
        }),
        z = A(() => {
          const i = [{
            value: null,
            label: s("admin.groups.invalidRequestFallback.noFallback")
          }];
          return he.value.filter(t => t.platform === "anthropic" && t.status === "active" && t.subscription_type !== "subscription" && t.fallback_group_id_on_invalid_request === null).forEach(t => {
            i.push({
              value: t.id,
              label: t.name
            });
          }), i;
        }),
        L = A(() => {
          var c;
          const i = [{
              value: null,
              label: s("admin.groups.invalidRequestFallback.noFallback")
            }],
            a = (c = ye.value) == null ? void 0 : c.id;
          return he.value.filter(m => m.platform === "anthropic" && m.status === "active" && m.subscription_type !== "subscription" && m.fallback_group_id_on_invalid_request === null && m.id !== a).forEach(m => {
            i.push({
              value: m.id,
              label: m.name
            });
          }), i;
        }),
        K = (i, a) => i === "composite" || a === i,
        P = i => {
          const a = i.account_count || 0,
            t = s("admin.groups.platforms." + i.platform, yt(i.platform));
          return `${i.name} - ${t} (${s("admin.groups.accountsCount", {
            count: a
          })})`;
        },
        R = A(() => he.value.filter(a => K(n.platform, a.platform) && (a.account_count || 0) > 0).map(a => ({
          value: a.id,
          label: P(a)
        }))),
        T = A(() => {
          var t;
          const i = (t = ye.value) == null ? void 0 : t.id;
          return he.value.filter(c => K(l.platform, c.platform) && (c.account_count || 0) > 0 && c.id !== i).map(c => ({
            value: c.id,
            label: P(c)
          }));
        }),
        ve = k(null),
        he = k([]),
        vt = k(!1),
        de = k(new Map()),
        Qe = k(!1),
        je = k(new Map()),
        Dt = Vr(as, {
          search: "",
          platform: "",
          status: "",
          is_exclusive: ""
        }),
        ht = k(Dt.search),
        ge = ze({
          platform: Dt.platform,
          status: Dt.status,
          is_exclusive: Dt.is_exclusive
        });
      Ce([ht, () => ge.platform, () => ge.status, () => ge.is_exclusive], () => Pr(as, {
        search: ht.value,
        platform: ge.platform,
        status: ge.status,
        is_exclusive: ge.is_exclusive
      }), {
        flush: "post"
      });
      const ke = ze({
          page: 1,
          page_size: $r(),
          total: 0,
          pages: 0
        }),
        It = ze({
          sort_by: "sort_order",
          sort_order: "asc"
        });
      let Gt = null;
      const ma = k(!1),
        _a = k(!1),
        Nt = k(!1),
        pt = k(null),
        _s = A(() => pt.value !== null),
        Ht = k(null);
      let Kt = null;
      const ga = k(!1),
        Ee = k(!1),
        kt = k(!1),
        ye = k(null),
        De = k(null),
        ct = ze(new Set()),
        fa = k(!1),
        Wa = k(null),
        ba = k(!1),
        Xa = k(null),
        mt = k([]),
        ya = k(!1),
        we = k(null),
        Bt = k([]),
        wt = k(!1),
        Zt = k(!1),
        Ie = k(null),
        _t = k(""),
        Wt = k("any"),
        xa = k(!1),
        Re = k(null),
        G = ze({
          public_model: "",
          match_type: "exact",
          target_platform: "openai",
          upstream_model: "",
          endpoint: "any",
          priority: 100,
          enabled: !0,
          notes: ""
        }),
        va = pa(),
        ha = pa(),
        me = ze(Oa()),
        pe = ze(Oa()),
        ka = k(!1),
        wa = k(!1),
        Ct = k(null),
        Mt = k(null),
        Ca = k(null),
        $t = () => ({
          enabled: !1,
          account_ids: [],
          fallback_to_scheduler: !1
        }),
        Ue = k($t()),
        Vt = k({}),
        Xt = dd(),
        Ya = A(() => me.items.filter(i => i.selected).length),
        Qa = A(() => pe.items.filter(i => i.selected).length),
        Yt = k(""),
        Qt = k(""),
        Jt = k(null),
        ea = k(null),
        Ja = () => {
          const i = Ko(me, Yt.value);
          i === null ? (Yt.value = "", Jt.value = null) : Jt.value = `admin.groups.modelAllowlist.errors.${i}`;
        },
        eo = () => {
          const i = Ko(pe, Qt.value);
          i === null ? (Qt.value = "", ea.value = null) : ea.value = `admin.groups.modelAllowlist.errors.${i}`;
        },
        n = ze({
          name: "",
          description: "",
          i18n: {},
          platform: "anthropic",
          rate_multiplier: 1,
          is_exclusive: !1,
          subscription_type: "standard",
          daily_limit_usd: null,
          weekly_limit_usd: null,
          monthly_limit_usd: null,
          long_context_pricing_enabled: !0,
          force_openai_fast: !1,
          force_openai_ultrafast: !1,
          free_openai_fast: !1,
          model_pricing: [],
          allow_image_generation: !1,
          allow_batch_image_generation: !1,
          image_count_billing: !1,
          image_rate_independent: !1,
          image_rate_multiplier: 1,
          batch_image_discount_multiplier: .5,
          batch_image_hold_multiplier: .6,
          image_price_1k: null,
          image_price_2k: null,
          image_price_4k: null,
          video_rate_independent: !1,
          video_rate_multiplier: 1,
          video_price_480p: null,
          video_price_720p: null,
          video_price_1080p: null,
          video_model_prices: Tt(),
          web_search_price_per_call: null,
          search_price_per_1k: null,
          audio_realtime_price_per_min: null,
          audio_tts_price_per_million_chars: null,
          audio_stt_price_per_hour: null,
          peak_rate_enabled: !1,
          peak_start: "",
          peak_end: "",
          peak_rate_multiplier: 1,
          profit_control_enabled: !1,
          profit_min_margin_percent: 0,
          profit_safety_buffer_percent: 0,
          claude_code_only: !1,
          fallback_group_id: null,
          fallback_group_id_on_invalid_request: null,
          allow_messages_dispatch: !1,
          allow_live: !1,
          opus_mapped_model: va.opus_mapped_model,
          sonnet_mapped_model: va.sonnet_mapped_model,
          haiku_mapped_model: va.haiku_mapped_model,
          exact_model_mappings: [],
          require_oauth_only: !1,
          require_privacy_set: !1,
          model_routing_enabled: !1,
          supported_model_scopes: ["claude", "gemini_text", "gemini_image"],
          mcp_xml_inject: !0,
          copy_accounts_from_group_ids: [],
          rpm_limit: 0,
          max_reasoning_effort: "",
          max_reasoning_effort_over_limit: qe,
          reasoning_effort_mappings: []
        }),
        Je = k([]),
        Ge = k([]),
        to = oa("create-rule"),
        ao = oa("edit-rule"),
        gs = oa("create-messages-dispatch-row"),
        fs = oa("edit-messages-dispatch-row"),
        bs = i => to(i),
        ys = i => ao(i),
        xs = i => gs(i),
        vs = i => fs(i),
        Ne = i => `create-${to(i)}`,
        He = i => `edit-${ao(i)}`,
        Ma = (i, a = !1) => a ? He(i) : Ne(i),
        Ke = k({}),
        Le = k({}),
        Be = k({}),
        oo = i => {
          delete Ke.value[i], delete Le.value[i], delete Be.value[i];
        },
        $a = () => {
          Ke.value = {}, Le.value = {}, Be.value = {};
        },
        gt = rs({
          delay: 300,
          search: async (i, {
            signal: a
          }) => (await te.accounts.list(1, 20, {
            search: i,
            platform: "anthropic"
          }, {
            signal: a
          })).items.map(c => ({
            id: c.id,
            name: c.name
          })),
          onSuccess: (i, a) => {
            Le.value[i] = a;
          },
          onError: i => {
            Le.value[i] = [];
          }
        }),
        so = i => {
          gt.trigger(i, Ke.value[i] || "");
        },
        ro = (i, a = !1) => {
          so(Ma(i, a));
        },
        io = (i, a, t = !1) => {
          if (!i) return;
          i.accounts.some(m => m.id === a.id) || i.accounts.push(a);
          const c = Ma(i, t);
          Ke.value[c] = "", Be.value[c] = !1;
        },
        lo = (i, a, t = !1) => {
          i && (i.accounts = i.accounts.filter(c => c.id !== a));
        },
        Va = i => {
          const a = n.supported_model_scopes.indexOf(i);
          a === -1 ? n.supported_model_scopes.push(i) : n.supported_model_scopes.splice(a, 1);
        },
        Pa = i => {
          const a = l.supported_model_scopes.indexOf(i);
          a === -1 ? l.supported_model_scopes.push(i) : l.supported_model_scopes.splice(a, 1);
        },
        no = (i, a = !1) => {
          var c;
          const t = Ma(i, a);
          Be.value[t] = !0, (c = Le.value[t]) != null && c.length || so(t);
        },
        hs = () => {
          Je.value.push({
            pattern: "",
            accounts: []
          });
        },
        ks = i => {
          const a = Je.value.indexOf(i);
          if (a === -1) return;
          const t = Ne(i);
          gt.clearKey(t), oo(t), Je.value.splice(a, 1);
        },
        ws = () => {
          Ge.value.push({
            pattern: "",
            accounts: []
          });
        },
        Cs = i => {
          const a = Ge.value.indexOf(i);
          if (a === -1) return;
          const t = He(i);
          gt.clearKey(t), oo(t), Ge.value.splice(a, 1);
        },
        Pt = (i, a) => {
          const t = Oa(a);
          i.enabled = t.enabled, i.savedModels = t.savedModels, i.items = t.items;
        },
        Rt = async (i, a, t) => {
          if (M.isSimpleMode) return;
          const c = {
              mode: i,
              groupID: a,
              platform: t
            },
            m = Xt.next(c),
            S = i === "create" ? me : pe,
            oe = i === "create" ? ka : wa;
          oe.value = !0;
          try {
            const Te = await te.groups.getModelAllowlistCandidates(a, t);
            if (!Xt.isCurrent(m, c)) return;
            nd(S, Te);
          } catch (Te) {
            if (!Xt.isCurrent(m, c)) return;
            console.error("Error loading group models list candidates:", Te);
          } finally {
            Xt.isCurrent(m, c) && (oe.value = !1);
          }
        },
        uo = (i, a) => {
          Ho(me, i, a);
        },
        po = (i, a) => {
          Ho(pe, i, a);
        },
        co = i => {
          const a = {};
          let t = !1;
          for (const c of i) {
            const m = c.pattern.trim();
            if (!m) continue;
            const S = c.accounts.map(oe => oe.id).filter(oe => oe > 0);
            S.length > 0 && (a[m] = S, t = !0);
          }
          return t ? a : null;
        },
        Ms = async i => {
          if (!i) return [];
          const a = [];
          for (const [t, c] of Object.entries(i)) {
            const m = [];
            for (const S of c) try {
              const oe = await te.accounts.getById(S);
              m.push({
                id: oe.id,
                name: oe.name
              });
            } catch {
              m.push({
                id: S,
                name: `#${S}`
              });
            }
            a.push({
              pattern: t,
              accounts: m
            });
          }
          return a;
        },
        l = ze({
          name: "",
          description: "",
          i18n: {},
          platform: "anthropic",
          rate_multiplier: 1,
          is_exclusive: !1,
          status: "active",
          subscription_type: "standard",
          daily_limit_usd: null,
          weekly_limit_usd: null,
          monthly_limit_usd: null,
          long_context_pricing_enabled: !0,
          force_openai_fast: !1,
          force_openai_ultrafast: !1,
          free_openai_fast: !1,
          model_pricing: [],
          allow_image_generation: !1,
          allow_batch_image_generation: !1,
          image_count_billing: !1,
          image_rate_independent: !1,
          image_rate_multiplier: 1,
          batch_image_discount_multiplier: .5,
          batch_image_hold_multiplier: .6,
          image_price_1k: null,
          image_price_2k: null,
          image_price_4k: null,
          video_rate_independent: !1,
          video_rate_multiplier: 1,
          video_price_480p: null,
          video_price_720p: null,
          video_price_1080p: null,
          video_model_prices: Tt(),
          web_search_price_per_call: null,
          search_price_per_1k: null,
          audio_realtime_price_per_min: null,
          audio_tts_price_per_million_chars: null,
          audio_stt_price_per_hour: null,
          peak_rate_enabled: !1,
          peak_start: "",
          peak_end: "",
          peak_rate_multiplier: 1,
          profit_control_enabled: !1,
          profit_min_margin_percent: 0,
          profit_safety_buffer_percent: 0,
          claude_code_only: !1,
          fallback_group_id: null,
          fallback_group_id_on_invalid_request: null,
          allow_messages_dispatch: !1,
          allow_live: !1,
          default_mapped_model: "",
          opus_mapped_model: ha.opus_mapped_model,
          sonnet_mapped_model: ha.sonnet_mapped_model,
          haiku_mapped_model: ha.haiku_mapped_model,
          exact_model_mappings: [],
          require_oauth_only: !1,
          require_privacy_set: !1,
          model_routing_enabled: !1,
          supported_model_scopes: ["claude", "gemini_text", "gemini_image"],
          mcp_xml_inject: !0,
          copy_accounts_from_group_ids: [],
          rpm_limit: 0,
          max_reasoning_effort: "",
          max_reasoning_effort_over_limit: qe,
          reasoning_effort_mappings: []
        }),
        $s = [{
          key: "image_price_1k",
          label: "1K"
        }, {
          key: "image_price_2k",
          label: "2K"
        }, {
          key: "image_price_4k",
          label: "4K"
        }],
        Vs = [{
          key: "video_price_480p",
          label: "480p"
        }, {
          key: "video_price_720p",
          label: "720p"
        }, {
          key: "video_price_1080p",
          label: "1080p"
        }],
        Et = (i, a = 0) => {
          if (i == null || i === "") return a;
          const t = Number(i);
          return Number.isFinite(t) ? t : a;
        },
        Ra = i => {
          if (i == null || i === "") return null;
          const a = Number(i);
          return Number.isFinite(a) && a >= 0 ? a : null;
        },
        mo = i => {
          if (i == null || i === "") return s("admin.groups.imagePricing.notConfigured");
          const a = Number(i);
          return !Number.isFinite(a) || a < 0 ? s("admin.groups.imagePricing.notConfigured") : `$${a.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}`;
        },
        Ps = i => {
          if (i == null || i === "") return s("admin.groups.videoPricing.notConfigured");
          const a = Number(i);
          return !Number.isFinite(a) || a < 0 ? s("admin.groups.videoPricing.notConfigured") : `$${a.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}`;
        },
        _o = i => {
          const t = i.image_rate_independent ? Et(i.image_rate_multiplier, 1) : Et(i.rate_multiplier, 1);
          return $s.map(c => {
            const m = Ra(i[c.key]) ?? fd(i.platform, c.key);
            return {
              label: c.label,
              value: m !== null ? mo(m * t) : s("admin.groups.imagePricing.notConfigured")
            };
          });
        },
        go = i => {
          const a = i.video_rate_independent ? Et(i.video_rate_multiplier, 1) : Et(i.rate_multiplier, 1);
          return Vs.map(t => {
            const c = Ra(i[t.key]) ?? bd(i.platform, t.key);
            return {
              label: t.label,
              value: c !== null ? Ps(c * a) : s("admin.groups.videoPricing.notConfigured")
            };
          });
        },
        Rs = A(() => _o(n)),
        Es = A(() => _o(l)),
        Us = A(() => go(n)),
        Ss = A(() => go(l)),
        fo = i => {
          const a = Ra(i.web_search_price_per_call) ?? x1,
            t = Et(i.rate_multiplier, 1);
          return mo(a * t);
        },
        zs = A(() => fo(n)),
        Fs = A(() => fo(l)),
        Ze = i => {
          (i.platform !== "gemini" || !i.allow_image_generation) && (i.allow_batch_image_generation = !1), i.allow_batch_image_generation || (i.batch_image_discount_multiplier = .5, i.batch_image_hold_multiplier = .6), (!i.allow_image_generation || i.platform !== "composite" && i.platform !== "openai") && (i.image_count_billing = !1);
        },
        As = A(() => De.value ? De.value.subscription_type === "subscription" ? s("admin.groups.deleteConfirmSubscription", {
          name: De.value.name
        }) : s("admin.groups.deleteConfirm", {
          name: De.value.name
        }) : ""),
        bo = async () => Ht.value ? Ht.value : (Kt || (Kt = te.groups.getLiveCapability().catch(() => ({
          supported: !1
        })).finally(() => {
          Kt = null;
        })), Ht.value = await Kt, Ht.value ?? {
          supported: !1
        }),
        yo = async i => {
          const a = i === "create" ? n : l;
          if (a.allow_live) {
            a.allow_live = !1;
            return;
          }
          if ((await bo()).supported) {
            a.allow_live = !0;
            return;
          }
          pt.value = i;
        },
        Os = () => {
          pt.value === "create" && (n.allow_live = !0), pt.value === "edit" && (l.allow_live = !0), pt.value = null;
        },
        Ls = () => {
          pt.value = null;
        },
        Ts = async i => {
          var a, t;
          try {
            await te.groups.update(i.id, {
              vendor_assignable: !i.vendor_assignable
            }), i.vendor_assignable = !i.vendor_assignable;
          } catch (c) {
            $.showError(((t = (a = c == null ? void 0 : c.response) == null ? void 0 : a.data) == null ? void 0 : t.message) || s("common.operationFailed"));
          }
        },
        fe = async () => {
          Gt && Gt.abort();
          const i = new AbortController();
          Gt = i;
          const {
            signal: a
          } = i;
          vt.value = !0;
          try {
            const t = await te.groups.list(ke.page, ke.page_size, {
              platform: ge.platform || void 0,
              status: ge.status,
              is_exclusive: !M.isSimpleMode && ge.is_exclusive ? ge.is_exclusive === "true" : void 0,
              search: ht.value.trim() || void 0,
              sort_by: It.sort_by,
              sort_order: It.sort_order
            }, {
              signal: a
            });
            if (a.aborted) return;
            he.value = t.items, ke.total = t.total, ke.pages = t.pages, Ve.value ? xo() : Qe.value = !1, J.value && vo();
          } catch (t) {
            if (a.aborted || (t == null ? void 0 : t.name) === "AbortError" || (t == null ? void 0 : t.code) === "ERR_CANCELED") return;
            $.showError(s("admin.groups.failedToLoad")), console.error("Error loading groups:", t);
          } finally {
            Gt === i && !a.aborted && (vt.value = !1);
          }
        },
        qs = i => {
          const a = String(i ?? ""),
            t = Array.from(a);
          return t.length > 10 ? `${t.slice(0, 10).join("")}…` : a;
        },
        et = i => i >= 1e3 ? i.toFixed(0) : i >= 100 ? i.toFixed(1) : i.toFixed(2),
        tt = i => `$${et(i ?? 0)}`,
        js = (i, a) => {
          if (!a || a <= 0) return "font-medium text-gray-700 dark:text-gray-300";
          const t = i / a;
          return t >= 1 ? "font-semibold text-red-600 dark:text-red-400" : t >= .8 ? "font-semibold text-amber-600 dark:text-amber-400" : "font-medium text-gray-700 dark:text-gray-300";
        },
        xo = async () => {
          if (!Ve.value) {
            Qe.value = !1;
            return;
          }
          Qe.value = !0;
          try {
            const i = await te.groups.getUsageSummary(),
              a = new Map();
            for (const t of i) a.set(t.group_id, {
              today_cost: t.today_cost,
              yesterday_cost: t.yesterday_cost,
              total_cost: t.total_cost,
              today_cost_including_zero_output: t.today_cost_including_zero_output,
              yesterday_cost_including_zero_output: t.yesterday_cost_including_zero_output,
              total_cost_including_zero_output: t.total_cost_including_zero_output
            });
            de.value = a;
          } catch (i) {
            console.error("Error loading group usage summary:", i);
          } finally {
            Qe.value = !1;
          }
        },
        vo = async () => {
          if (J.value) try {
            const i = await te.groups.getCapacitySummary(),
              a = new Map();
            for (const t of i) a.set(t.group_id, {
              concurrencyUsed: t.concurrency_used,
              concurrencyMax: t.concurrency_max,
              sessionsUsed: t.sessions_used,
              sessionsMax: t.sessions_max,
              rpmUsed: t.rpm_used,
              rpmMax: t.rpm_max
            });
            je.value = a;
          } catch (i) {
            console.error("Error loading group capacity summary:", i);
          }
        };
      let ho;
      const Ds = () => {
          clearTimeout(ho), ho = setTimeout(() => {
            ke.page = 1, fe();
          }, 300);
        },
        Is = i => {
          ke.page = i, fe();
        },
        Gs = i => {
          ke.page_size = i, ke.page = 1, fe();
        },
        Ns = (i, a) => {
          It.sort_by = i, It.sort_order = a, ke.page = 1, fe();
        },
        ko = () => {
          ma.value = !0, Rt("create", 0, n.platform);
        },
        Ea = () => {
          var i;
          ma.value = !1, Je.value.forEach(a => {
            gt.clearKey(Ne(a));
          }), $a(), n.name = "", n.description = "", n.i18n = {}, n.platform = "anthropic", n.rate_multiplier = 1, n.is_exclusive = !1, n.subscription_type = "standard", n.daily_limit_usd = null, n.weekly_limit_usd = null, n.monthly_limit_usd = null, n.allow_image_generation = !1, n.allow_batch_image_generation = !1, n.image_count_billing = !1, n.image_rate_independent = !1, n.image_rate_multiplier = 1, n.batch_image_discount_multiplier = .5, n.batch_image_hold_multiplier = .6, n.image_price_1k = null, n.image_price_2k = null, n.image_price_4k = null, n.video_rate_independent = !1, n.video_rate_multiplier = 1, n.video_price_480p = null, n.video_price_720p = null, n.video_price_1080p = null, n.video_model_prices = Tt(), n.long_context_pricing_enabled = !0, n.force_openai_fast = !1, n.force_openai_ultrafast = !1, n.free_openai_fast = !1, n.model_pricing = [], n.web_search_price_per_call = null, n.search_price_per_1k = null, n.audio_realtime_price_per_min = null, n.audio_tts_price_per_million_chars = null, n.audio_stt_price_per_hour = null, n.peak_rate_enabled = !1, n.peak_start = "", n.peak_end = "", n.peak_rate_multiplier = 1, n.profit_control_enabled = !1, n.profit_min_margin_percent = 0, n.profit_safety_buffer_percent = 0, n.claude_code_only = !1, n.fallback_group_id = null, n.fallback_group_id_on_invalid_request = null, ia(n), n.allow_live = !1, n.require_oauth_only = !1, n.require_privacy_set = !1, n.supported_model_scopes = ["claude", "gemini_text", "gemini_image"], n.mcp_xml_inject = !0, n.copy_accounts_from_group_ids = [], n.rpm_limit = 0, n.max_reasoning_effort = "", n.max_reasoning_effort_over_limit = qe, n.reasoning_effort_mappings = [], (i = Ct.value) == null || i.resetValidation(), Pt(me), Je.value = [];
        },
        ft = i => {
          if (i == null) return null;
          if (typeof i == "string") {
            const a = i.trim();
            if (!a) return null;
            const t = Number(a);
            return Number.isFinite(t) && t > 0 ? t : null;
          }
          return Number.isFinite(i) && i > 0 ? i : null;
        },
        Se = i => {
          if (i == null || i === "") return 1;
          const a = Number(i);
          return Number.isFinite(a) && a >= 0 ? a : 1;
        },
        ta = Da,
        wo = ud,
        Co = i => {
          const a = pd(i);
          return a ? ($.showError(s(`admin.groups.profitControl.${a}`)), !1) : !0;
        },
        Mo = i => {
          for (const a of i) {
            const t = hr(a.reasoning_effort_multipliers, s);
            if (t) return $.showError(`${a.models.join(", ") || s("admin.channels.form.unnamed")}: ${t}`), !1;
          }
          return !0;
        },
        Hs = async () => {
          if (!n.name.trim()) {
            $.showError(s("admin.groups.nameRequired"));
            return;
          }
          if (!(Fe(n.platform) && Ct.value && !Ct.value.validate()) && Co(n) && Mo(n.model_pricing)) {
            if (me.enabled && Ya.value === 0) {
              $.showError(s("admin.groups.modelAllowlist.emptySelectionError"));
              return;
            }
            Ee.value = !0;
            try {
              const {
                  video_model_prices: i,
                  ...a
                } = n,
                t = Jo(n.video_model_prices),
                c = {
                  ...a,
                  force_openai_fast: bt(n.platform, n.force_openai_fast),
                  force_openai_ultrafast: bt(n.platform, n.force_openai_ultrafast),
                  free_openai_fast: bt(n.platform, n.free_openai_fast),
                  model_pricing: v(n.model_pricing, n.platform),
                  daily_limit_usd: ft(n.daily_limit_usd),
                  weekly_limit_usd: ft(n.weekly_limit_usd),
                  monthly_limit_usd: ft(n.monthly_limit_usd),
                  ...(Object.keys(t).length > 0 ? {
                    video_model_prices: t
                  } : {}),
                  model_routing: co(Je.value),
                  model_allowlist: Bo(me),
                  codex_models_manifest_config: $t(),
                  supported_model_scopes: Zo(n.platform, n.supported_model_scopes),
                  messages_dispatch_model_config: n.platform === "openai" ? Io({
                    allow_messages_dispatch: n.allow_messages_dispatch,
                    opus_mapped_model: n.opus_mapped_model,
                    sonnet_mapped_model: n.sonnet_mapped_model,
                    haiku_mapped_model: n.haiku_mapped_model,
                    exact_model_mappings: n.exact_model_mappings
                  }) : void 0,
                  reasoning_effort_mappings: ra(n.reasoning_effort_mappings),
                  profit_control_enabled: ot(n.platform) && n.profit_control_enabled,
                  profit_min_margin: ta(n.profit_min_margin_percent),
                  profit_safety_buffer: ta(n.profit_safety_buffer_percent)
                };
              delete c.profit_min_margin_percent, delete c.profit_safety_buffer_percent;
              const m = oe => oe === "" ? null : oe;
              c.daily_limit_usd = m(c.daily_limit_usd), c.weekly_limit_usd = m(c.weekly_limit_usd), c.monthly_limit_usd = m(c.monthly_limit_usd), c.image_rate_multiplier = Se(c.image_rate_multiplier), Ze(c), c.batch_image_discount_multiplier = Se(c.batch_image_discount_multiplier), c.batch_image_hold_multiplier = Se(c.batch_image_hold_multiplier), c.video_rate_multiplier = Se(c.video_rate_multiplier), c.image_price_1k = m(c.image_price_1k), c.image_price_2k = m(c.image_price_2k), c.image_price_4k = m(c.image_price_4k), c.video_price_480p = m(c.video_price_480p), c.video_price_720p = m(c.video_price_720p), c.video_price_1080p = m(c.video_price_1080p), c.search_price_per_1k = m(c.search_price_per_1k), c.audio_realtime_price_per_min = m(c.audio_realtime_price_per_min), c.audio_tts_price_per_million_chars = m(c.audio_tts_price_per_million_chars), c.audio_stt_price_per_hour = m(c.audio_stt_price_per_hour), c.web_search_price_per_call = m(c.web_search_price_per_call), c.peak_rate_enabled = n.peak_rate_enabled, c.peak_start = n.peak_start, c.peak_end = n.peak_end, c.peak_rate_multiplier = Se(n.peak_rate_multiplier);
              const S = M.isSimpleMode ? {
                name: n.name,
                description: n.description,
                i18n: n.i18n,
                platform: n.platform
              } : c;
              await te.groups.create(S), $.showSuccess(s("admin.groups.groupCreated")), Ea(), fe(), w.isCurrentStep('[data-tour="group-form-submit"]') && w.nextStep(500);
            } catch (i) {
              $.showError(na(i, s("admin.groups.failedToCreate"))), console.error("Error creating group:", i);
            } finally {
              Ee.value = !1;
            }
          }
        },
        Ks = async i => {
          ye.value = i, l.name = i.name, l.description = i.description || "", l.i18n = Object.fromEntries(Object.entries(i.i18n ?? {}).map(([c, m]) => [c, {
            ...m
          }])), l.platform = i.platform, l.rate_multiplier = i.rate_multiplier, l.is_exclusive = i.is_exclusive, l.status = i.status, l.subscription_type = i.subscription_type || "standard", l.daily_limit_usd = i.daily_limit_usd, l.weekly_limit_usd = i.weekly_limit_usd, l.monthly_limit_usd = i.monthly_limit_usd, l.long_context_pricing_enabled = i.long_context_pricing_enabled ?? !0, l.force_openai_fast = i.force_openai_fast ?? !1, l.force_openai_ultrafast = i.force_openai_ultrafast ?? !1, l.free_openai_fast = i.free_openai_fast ?? !1, l.model_pricing = x(i.model_pricing), l.allow_image_generation = i.allow_image_generation ?? !1, l.allow_batch_image_generation = i.allow_batch_image_generation ?? !1, l.image_count_billing = i.image_count_billing ?? !1, l.image_rate_independent = i.image_rate_independent ?? !1, l.image_rate_multiplier = i.image_rate_multiplier ?? 1, l.batch_image_discount_multiplier = i.batch_image_discount_multiplier ?? .5, l.batch_image_hold_multiplier = i.batch_image_hold_multiplier ?? .6, l.image_price_1k = i.image_price_1k, l.image_price_2k = i.image_price_2k, l.image_price_4k = i.image_price_4k, l.video_rate_independent = i.video_rate_independent ?? !1, l.video_rate_multiplier = i.video_rate_multiplier ?? 1, l.video_price_480p = i.video_price_480p, l.video_price_720p = i.video_price_720p, l.video_price_1080p = i.video_price_1080p, l.video_model_prices = Tt(i.video_model_prices), l.web_search_price_per_call = i.web_search_price_per_call ?? null, l.search_price_per_1k = i.search_price_per_1k ?? null, l.audio_realtime_price_per_min = i.audio_realtime_price_per_min ?? null, l.audio_tts_price_per_million_chars = i.audio_tts_price_per_million_chars ?? null, l.audio_stt_price_per_hour = i.audio_stt_price_per_hour ?? null, l.peak_rate_enabled = i.peak_rate_enabled ?? !1, l.peak_start = i.peak_start ?? "", l.peak_end = i.peak_end ?? "", l.peak_rate_multiplier = i.peak_rate_multiplier ?? 1, l.profit_control_enabled = i.profit_control_enabled ?? !1, l.profit_min_margin_percent = wo(i.profit_min_margin ?? 0), l.profit_safety_buffer_percent = wo(i.profit_safety_buffer ?? 0), l.claude_code_only = i.claude_code_only || !1, l.fallback_group_id = i.fallback_group_id, l.fallback_group_id_on_invalid_request = i.fallback_group_id_on_invalid_request;
          const a = ld(i.messages_dispatch_model_config);
          l.allow_messages_dispatch = i.allow_messages_dispatch || a.allow_messages_dispatch, l.allow_live = i.allow_live ?? !1, l.opus_mapped_model = a.opus_mapped_model, l.sonnet_mapped_model = a.sonnet_mapped_model, l.haiku_mapped_model = a.haiku_mapped_model, l.exact_model_mappings = a.exact_model_mappings, l.require_oauth_only = i.require_oauth_only ?? !1, l.require_privacy_set = i.require_privacy_set ?? !1, l.model_routing_enabled = i.model_routing_enabled || !1, l.supported_model_scopes = i.supported_model_scopes || ["claude", "gemini_text", "gemini_image"], l.mcp_xml_inject = i.mcp_xml_inject ?? !0, l.copy_accounts_from_group_ids = [], l.rpm_limit = i.rpm_limit ?? 0, l.max_reasoning_effort = qt(i.platform, i.max_reasoning_effort), l.max_reasoning_effort_over_limit = Fa(i.max_reasoning_effort_over_limit), l.reasoning_effort_mappings = Aa(i.reasoning_effort_mappings, i.platform), Pt(pe, i.model_allowlist);
          const t = i.codex_models_manifest_config ?? $t();
          Ue.value = {
            enabled: t.enabled ?? !1,
            account_ids: [...(t.account_ids ?? [])],
            fallback_to_scheduler: t.fallback_to_scheduler ?? !1
          }, Vt.value = {};
          for (const c of Ue.value.account_ids) te.accounts.getById(c).then(m => {
            Vt.value = {
              ...Vt.value,
              [c]: m.name
            };
          }).catch(() => {});
          Ge.value = await Ms(i.model_routing), Rt("edit", i.id, i.platform), _a.value = !0;
        },
        Ua = () => {
          var i, a, t;
          Ge.value.forEach(c => {
            gt.clearKey(He(c));
          }), $a(), _a.value = !1, ye.value = null, l.max_reasoning_effort = "", l.max_reasoning_effort_over_limit = qe, l.reasoning_effort_mappings = [], (i = Mt.value) == null || i.resetValidation(), Ge.value = [], l.copy_accounts_from_group_ids = [], l.peak_rate_enabled = !1, l.peak_start = "", l.peak_end = "", l.peak_rate_multiplier = 1, l.profit_control_enabled = !1, l.profit_min_margin_percent = 0, l.profit_safety_buffer_percent = 0, l.video_rate_independent = !1, l.video_rate_multiplier = 1, l.video_price_480p = null, l.video_price_720p = null, l.video_price_1080p = null, l.video_model_prices = Tt(), l.long_context_pricing_enabled = !0, l.force_openai_fast = !1, l.force_openai_ultrafast = !1, l.free_openai_fast = !1, l.model_pricing = [], l.web_search_price_per_call = null, l.search_price_per_1k = null, l.audio_realtime_price_per_min = null, l.audio_tts_price_per_million_chars = null, l.audio_stt_price_per_hour = null, ia(l), l.allow_live = !1, Pt(pe), Ue.value = $t(), Vt.value = {}, (t = (a = Ca.value) == null ? void 0 : a.resetValidation) == null || t.call(a);
        },
        Bs = async () => {
          var i;
          if (ye.value) {
            if (!l.name.trim()) {
              $.showError(s("admin.groups.nameRequired"));
              return;
            }
            if (!(Fe(l.platform) && Mt.value && !Mt.value.validate()) && Co(l) && Mo(l.model_pricing)) {
              if (pe.enabled && Qa.value === 0) {
                $.showError(s("admin.groups.modelAllowlist.emptySelectionError"));
                return;
              }
              if (l.platform === "openai" && Ue.value.enabled && Ue.value.account_ids.length === 0) {
                $.showError(s("admin.groups.codexModelsManifest.selectAtLeastOne")), (i = Ca.value) == null || i.validate();
                return;
              }
              Ee.value = !0;
              try {
                const a = {
                  ...l,
                  force_openai_fast: bt(l.platform, l.force_openai_fast),
                  force_openai_ultrafast: bt(l.platform, l.force_openai_ultrafast),
                  free_openai_fast: bt(l.platform, l.free_openai_fast),
                  model_pricing: v(l.model_pricing, l.platform),
                  daily_limit_usd: ft(l.daily_limit_usd),
                  weekly_limit_usd: ft(l.weekly_limit_usd),
                  monthly_limit_usd: ft(l.monthly_limit_usd),
                  video_model_prices: Jo(l.video_model_prices),
                  fallback_group_id: l.fallback_group_id === null ? 0 : l.fallback_group_id,
                  fallback_group_id_on_invalid_request: l.fallback_group_id_on_invalid_request === null ? 0 : l.fallback_group_id_on_invalid_request,
                  model_routing: co(Ge.value),
                  model_allowlist: Bo(pe),
                  codex_models_manifest_config: l.platform === "openai" ? {
                    enabled: Ue.value.enabled,
                    account_ids: [...Ue.value.account_ids],
                    fallback_to_scheduler: Ue.value.fallback_to_scheduler
                  } : $t(),
                  supported_model_scopes: Zo(l.platform, l.supported_model_scopes),
                  messages_dispatch_model_config: l.platform === "openai" ? Io({
                    allow_messages_dispatch: l.allow_messages_dispatch,
                    opus_mapped_model: l.opus_mapped_model,
                    sonnet_mapped_model: l.sonnet_mapped_model,
                    haiku_mapped_model: l.haiku_mapped_model,
                    exact_model_mappings: l.exact_model_mappings
                  }) : void 0,
                  reasoning_effort_mappings: ra(l.reasoning_effort_mappings),
                  profit_control_enabled: ot(l.platform) && l.profit_control_enabled,
                  profit_min_margin: ta(l.profit_min_margin_percent),
                  profit_safety_buffer: ta(l.profit_safety_buffer_percent)
                };
                delete a.profit_min_margin_percent, delete a.profit_safety_buffer_percent;
                const t = S => S === "" ? null : S;
                a.daily_limit_usd = t(a.daily_limit_usd), a.weekly_limit_usd = t(a.weekly_limit_usd), a.monthly_limit_usd = t(a.monthly_limit_usd), a.image_rate_multiplier = Se(a.image_rate_multiplier), Ze(a), a.batch_image_discount_multiplier = Se(a.batch_image_discount_multiplier), a.batch_image_hold_multiplier = Se(a.batch_image_hold_multiplier), a.video_rate_multiplier = Se(a.video_rate_multiplier);
                const c = S => S === "" || S === null ? -1 : S;
                a.image_price_1k = c(a.image_price_1k), a.image_price_2k = c(a.image_price_2k), a.image_price_4k = c(a.image_price_4k), a.video_price_480p = c(a.video_price_480p), a.video_price_720p = c(a.video_price_720p), a.video_price_1080p = c(a.video_price_1080p), a.search_price_per_1k = c(a.search_price_per_1k), a.audio_realtime_price_per_min = c(a.audio_realtime_price_per_min), a.audio_tts_price_per_million_chars = c(a.audio_tts_price_per_million_chars), a.audio_stt_price_per_hour = c(a.audio_stt_price_per_hour), a.web_search_price_per_call = c(a.web_search_price_per_call), a.peak_rate_enabled = l.peak_rate_enabled, a.peak_start = l.peak_start, a.peak_end = l.peak_end, a.peak_rate_multiplier = Se(l.peak_rate_multiplier);
                const m = M.isSimpleMode ? {
                  name: l.name,
                  description: l.description,
                  i18n: l.i18n
                } : a;
                await te.groups.update(ye.value.id, m), $.showSuccess(s("admin.groups.groupUpdated")), Ua(), fe();
              } catch (a) {
                $.showError(na(a, s("admin.groups.failedToUpdate"))), console.error("Error updating group:", a);
              } finally {
                Ee.value = !1;
              }
            }
          }
        },
        $o = () => {
          n.exact_model_mappings.push({
            claude_model: "",
            target_model: ""
          });
        },
        Zs = i => {
          const a = n.exact_model_mappings.indexOf(i);
          a !== -1 && n.exact_model_mappings.splice(a, 1);
        },
        Vo = () => {
          l.exact_model_mappings.push({
            claude_model: "",
            target_model: ""
          });
        },
        Ws = i => {
          const a = l.exact_model_mappings.indexOf(i);
          a !== -1 && l.exact_model_mappings.splice(a, 1);
        },
        Xs = i => {
          Wa.value = i, fa.value = !0;
        },
        Ys = i => {
          Xa.value = i, ba.value = !0;
        },
        Qs = async i => {
          if (!ct.has(i.id)) {
            ct.add(i.id);
            try {
              const a = await te.groups.duplicate(i.id);
              $.showSuccess(s("admin.groups.duplicateSuccess", {
                name: a.name
              })), await fe();
            } catch (a) {
              $.showError(na(a, s("admin.groups.duplicateFailed")));
            } finally {
              ct.delete(i.id);
            }
          }
        },
        Js = i => {
          var a;
          return ((a = ne.value.find(t => t.value === i)) == null ? void 0 : a.label) || i;
        },
        er = i => {
          var a;
          return ((a = I.value.find(t => t.value === i)) == null ? void 0 : a.label) || i;
        },
        Po = i => i ? s(`admin.groups.platforms.${i}`, yt(i)) : "—",
        tr = i => i === "route" ? s("admin.groups.compositeRoutes.sources.route") : i === "detector" ? s("admin.groups.compositeRoutes.sources.detector") : i || "—",
        Ut = () => {
          Ie.value = null, G.public_model = "", G.match_type = "exact", G.target_platform = "openai", G.upstream_model = "", G.endpoint = "any", G.priority = 100, G.enabled = !0, G.notes = "";
        },
        ar = () => ({
          public_model: G.public_model.trim(),
          match_type: G.match_type,
          target_platform: G.target_platform,
          upstream_model: G.upstream_model.trim(),
          endpoint: G.endpoint,
          priority: Number(G.priority) || 100,
          enabled: G.enabled,
          notes: G.notes.trim()
        }),
        aa = async () => {
          var i, a, t, c;
          if (we.value) {
            wt.value = !0;
            try {
              const m = await te.groups.listCompositeRoutes(we.value.id);
              Bt.value = m.sort((S, oe) => S.priority !== oe.priority ? S.priority - oe.priority : S.id - oe.id);
            } catch (m) {
              $.showError(((a = (i = m.response) == null ? void 0 : i.data) == null ? void 0 : a.detail) || ((c = (t = m.response) == null ? void 0 : t.data) == null ? void 0 : c.message) || s("admin.groups.compositeRoutes.failedToLoad")), console.error("Error loading composite routes:", m);
            } finally {
              wt.value = !1;
            }
          }
        },
        or = async i => {
          we.value = i, _t.value = "", Wt.value = "any", Re.value = null, Ut(), ya.value = !0, await aa();
        },
        Ro = () => {
          ya.value = !1, we.value = null, Bt.value = [], Re.value = null, Ut();
        },
        sr = i => {
          Ie.value = i.id, G.public_model = i.public_model, G.match_type = i.match_type, G.target_platform = i.target_platform, G.upstream_model = i.upstream_model, G.endpoint = i.endpoint, G.priority = i.priority || 100, G.enabled = i.enabled, G.notes = i.notes || "";
        },
        rr = async () => {
          var i, a, t, c;
          if (we.value) {
            if (!G.public_model.trim()) {
              $.showError(s("admin.groups.compositeRoutes.publicModelRequired"));
              return;
            }
            Zt.value = !0;
            try {
              const m = ar();
              Ie.value ? (await te.groups.updateCompositeRoute(we.value.id, Ie.value, m), $.showSuccess(s("admin.groups.compositeRoutes.routeUpdated"))) : (await te.groups.createCompositeRoute(we.value.id, m), $.showSuccess(s("admin.groups.compositeRoutes.routeCreated"))), Ut(), await aa();
            } catch (m) {
              $.showError(((a = (i = m.response) == null ? void 0 : i.data) == null ? void 0 : a.detail) || ((c = (t = m.response) == null ? void 0 : t.data) == null ? void 0 : c.message) || s("admin.groups.compositeRoutes.failedToSave")), console.error("Error saving composite route:", m);
            } finally {
              Zt.value = !1;
            }
          }
        },
        ir = async i => {
          var a, t, c, m;
          if (we.value && window.confirm(s("admin.groups.compositeRoutes.deleteConfirm"))) try {
            await te.groups.deleteCompositeRoute(we.value.id, i.id), Ie.value === i.id && Ut(), $.showSuccess(s("admin.groups.compositeRoutes.routeDeleted")), await aa();
          } catch (S) {
            $.showError(((t = (a = S.response) == null ? void 0 : a.data) == null ? void 0 : t.detail) || ((m = (c = S.response) == null ? void 0 : c.data) == null ? void 0 : m.message) || s("admin.groups.compositeRoutes.failedToDelete")), console.error("Error deleting composite route:", S);
          }
        },
        Eo = async () => {
          var i, a, t, c;
          if (!(!we.value || !_t.value.trim())) {
            xa.value = !0;
            try {
              Re.value = await te.groups.previewCompositeRoute(we.value.id, {
                model: _t.value.trim(),
                endpoint: Wt.value
              });
            } catch (m) {
              $.showError(((a = (i = m.response) == null ? void 0 : i.data) == null ? void 0 : a.detail) || ((c = (t = m.response) == null ? void 0 : t.data) == null ? void 0 : c.message) || s("admin.groups.compositeRoutes.failedToPreview")), console.error("Error previewing composite route:", m);
            } finally {
              xa.value = !1;
            }
          }
        },
        lr = i => {
          De.value = i, Nt.value = !0;
        },
        nr = async () => {
          var i, a;
          if (De.value) try {
            await te.groups.delete(De.value.id), $.showSuccess(s("admin.groups.groupDeleted")), Nt.value = !1, De.value = null, fe();
          } catch (t) {
            $.showError(((a = (i = t.response) == null ? void 0 : i.data) == null ? void 0 : a.detail) || s("admin.groups.failedToDelete")), console.error("Error deleting group:", t);
          }
        };
      Ce(() => n.subscription_type, i => {
        i === "subscription" ? (n.is_exclusive = !0, n.fallback_group_id_on_invalid_request = null) : (n.peak_rate_enabled = !1, n.peak_start = "", n.peak_end = "", n.peak_rate_multiplier = 1);
      }), Ce(() => l.subscription_type, i => {
        i !== "subscription" && (l.peak_rate_enabled = !1, l.peak_start = "", l.peak_end = "", l.peak_rate_multiplier = 1);
      }), Ce(() => n.platform, i => {
        var a;
        ["anthropic", "antigravity"].includes(i) || (n.fallback_group_id_on_invalid_request = null), Lt(i) || ia(n), g(i) || (n.allow_live = !1), ot(i) || (n.profit_control_enabled = !1, n.profit_min_margin_percent = 0, n.profit_safety_buffer_percent = 0), n.max_reasoning_effort = qt(i, n.max_reasoning_effort), n.max_reasoning_effort_over_limit = Fe(i) ? Fa(n.max_reasoning_effort_over_limit) : qe, n.reasoning_effort_mappings = Aa(ra(n.reasoning_effort_mappings), i), (a = Ct.value) == null || a.resetValidation(), ["openai", "antigravity", "anthropic", "gemini"].includes(i) || (n.require_oauth_only = !1, n.require_privacy_set = !1), n.allow_image_generation = _d(i), Ze(n), Pt(me), Rt("create", 0, i);
      }), Ce(() => n.allow_image_generation, () => {
        Ze(n);
      }), Ce(() => n.allow_batch_image_generation, () => {
        Ze(n);
      }), Ce(() => l.platform, i => {
        var a;
        ["anthropic", "antigravity"].includes(i) || (l.fallback_group_id_on_invalid_request = null), Lt(i) || ia(l), g(i) || (l.allow_live = !1), ot(i) || (l.profit_control_enabled = !1, l.profit_min_margin_percent = 0, l.profit_safety_buffer_percent = 0), l.max_reasoning_effort = qt(i, l.max_reasoning_effort), l.max_reasoning_effort_over_limit = Fe(i) ? Fa(l.max_reasoning_effort_over_limit) : qe, l.reasoning_effort_mappings = Aa(ra(l.reasoning_effort_mappings), i), (a = Mt.value) == null || a.resetValidation(), ["openai", "antigravity", "anthropic", "gemini"].includes(i) || (l.require_oauth_only = !1, l.require_privacy_set = !1), Ze(l), ye.value && (Pt(pe, l.platform === ye.value.platform ? ye.value.model_allowlist : void 0), Rt("edit", ye.value.id, i));
      }), Ce(() => l.allow_image_generation, () => {
        Ze(l);
      }), Ce(() => l.allow_batch_image_generation, () => {
        Ze(l);
      }), Ce(() => l.platform, i => {
        ["anthropic", "antigravity"].includes(i) || (l.fallback_group_id_on_invalid_request = null), Lt(i) || (l.allow_messages_dispatch = !1, l.default_mapped_model = ""), g(i) || (l.allow_live = !1);
      });
      const Uo = i => {
          const a = i.target;
          a.closest(".account-search-container") || Object.keys(Be.value).forEach(t => {
            Be.value[t] = !1;
          }), U.value && !U.value.contains(a) && (D.value = !1);
        },
        dr = async () => {
          try {
            const i = await te.groups.getAll();
            mt.value = [...i].sort((a, t) => a.sort_order - t.sort_order), ga.value = !0;
          } catch (i) {
            $.showError(s("admin.groups.failedToLoad")), console.error("Error loading groups for sorting:", i);
          }
        },
        Sa = () => {
          ga.value = !1, mt.value = [];
        },
        ur = async () => {
          var i, a;
          kt.value = !0;
          try {
            const t = mt.value.map((c, m) => ({
              id: c.id,
              sort_order: m * 10
            }));
            await te.groups.updateSortOrder(t), $.showSuccess(s("admin.groups.sortOrderUpdated")), Sa(), fe();
          } catch (t) {
            $.showError(((a = (i = t.response) == null ? void 0 : i.data) == null ? void 0 : a.detail) || s("admin.groups.failedToUpdateSortOrder")), console.error("Error updating sort order:", t);
          } finally {
            kt.value = !1;
          }
        };
      return Na(() => {
        fe(), M.isSimpleMode || (bo(), Rt("create", 0, n.platform)), document.addEventListener("click", Uo);
      }), ca(() => {
        document.removeEventListener("click", Uo), gt.clearAll(), $a();
      }), (i, a) => (d(), _e(gr, null, {
        default: ee(() => [b(br, null, {
          filters: ee(() => [e("div", yd, [e("div", xd, [e("div", vd, [b(V, {
            name: "search",
            size: "md",
            class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
          }), h(e("input", {
            "onUpdate:modelValue": a[0] || (a[0] = t => ht.value = t),
            type: "text",
            placeholder: o(s)("admin.groups.searchGroups"),
            class: "input pl-10",
            onInput: Ds
          }, null, 40, hd), [[C, ht.value]])]), b(ue, {
            modelValue: ge.platform,
            "onUpdate:modelValue": a[1] || (a[1] = t => ge.platform = t),
            options: ie.value,
            placeholder: o(s)("admin.groups.allPlatforms"),
            class: "w-44",
            onChange: fe
          }, null, 8, ["modelValue", "options", "placeholder"]), b(ue, {
            modelValue: ge.status,
            "onUpdate:modelValue": a[2] || (a[2] = t => ge.status = t),
            options: Pe.value,
            placeholder: o(s)("admin.groups.allStatus"),
            class: "w-40",
            onChange: fe
          }, null, 8, ["modelValue", "options", "placeholder"]), o(M).isSimpleMode ? f("", !0) : (d(), _e(ue, {
            key: 0,
            modelValue: ge.is_exclusive,
            "onUpdate:modelValue": a[3] || (a[3] = t => ge.is_exclusive = t),
            options: Ae.value,
            placeholder: o(s)("admin.groups.allGroups"),
            class: "w-44",
            onChange: fe
          }, null, 8, ["modelValue", "options", "placeholder"]))]), e("div", kd, [e("button", {
            onClick: fe,
            disabled: vt.value,
            class: "btn btn-secondary",
            title: o(s)("common.refresh")
          }, [b(V, {
            name: "refresh",
            size: "md",
            class: re(vt.value ? "animate-spin" : "")
          }, null, 8, ["class"])], 8, wd), e("div", {
            class: "relative",
            ref_key: "columnDropdownRef",
            ref: U
          }, [e("button", {
            onClick: a[4] || (a[4] = t => D.value = !D.value),
            class: "btn btn-secondary",
            title: o(s)("admin.groups.columnSettings")
          }, [b(V, {
            name: "grid",
            size: "md",
            class: "mr-2"
          }), e("span", Md, r(o(s)("admin.groups.columnSettings")), 1)], 8, Cd), D.value ? (d(), u("div", $d, [(d(!0), u(j, null, B(E.value, t => (d(), u("button", {
            key: t.key,
            onClick: c => ae(t.key),
            class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [e("span", null, r(t.label), 1), Me(t.key) ? (d(), _e(V, {
            key: 0,
            name: "check",
            size: "sm",
            class: "text-primary-500",
            "stroke-width": 2
          })) : f("", !0)], 8, Vd))), 128))])) : f("", !0)], 512), o(M).isSimpleMode ? f("", !0) : (d(), u("button", {
            key: 0,
            onClick: dr,
            class: "btn btn-secondary",
            title: o(s)("admin.groups.sortOrder")
          }, [b(V, {
            name: "arrowsUpDown",
            size: "md",
            class: "mr-2"
          }), O(" " + r(o(s)("admin.groups.sortOrder")), 1)], 8, Pd)), e("button", {
            onClick: ko,
            class: "btn btn-primary",
            "data-tour": "groups-create-btn"
          }, [b(V, {
            name: "plus",
            size: "md",
            class: "mr-2"
          }), O(" " + r(o(s)("admin.groups.createGroup")), 1)])])])]),
          table: ee(() => [b(yr, {
            columns: Q.value,
            data: he.value,
            "mobile-primary-columns": ["name", "platform", "capacity", "status"],
            loading: vt.value,
            "server-side-sort": !0,
            "default-sort-key": "sort_order",
            "default-sort-order": "asc",
            onSort: Ns
          }, {
            "cell-name": ee(({
              value: t
            }) => [e("span", {
              class: "max-w-[10ch] truncate font-medium text-gray-900 dark:text-white",
              title: String(t ?? "")
            }, r(qs(t)), 9, Rd)]),
            "cell-id": ee(({
              value: t
            }) => [e("span", Ed, "#" + r(t), 1)]),
            "cell-platform": ee(({
              value: t
            }) => [e("span", {
              class: re(["inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium", t === "anthropic" ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" : t === "openai" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : t === "antigravity" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : t === "grok" ? "bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100" : t === "kimi" ? "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400" : t === "zhipu" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400" : t === "deepseek" ? "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" : t === "minimax" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400" : t === "opencode_go" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"])
            }, [b(da, {
              platform: t,
              size: "xs"
            }, null, 8, ["platform"]), O(" " + r(o(s)("admin.groups.platforms." + t, o(yt)(t))), 1)], 2)]),
            "cell-billing_type": ee(({
              row: t
            }) => {
              var c, m, S, oe, Te, St, zt, Ft, At;
              return [e("div", Ud, [e("span", {
                class: re(["inline-block rounded-full px-2 py-0.5 text-xs font-medium", t.subscription_type === "subscription" ? "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400" : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"])
              }, r(t.subscription_type === "subscription" ? o(s)("admin.groups.subscription.subscription") : o(s)("admin.groups.subscription.standard")), 3), t.subscription_type === "subscription" ? (d(), u("div", Sd, [t.daily_limit_usd || t.weekly_limit_usd || t.monthly_limit_usd ? (d(), u("div", zd, [t.daily_limit_usd ? (d(), u("span", Fd, [Qe.value ? (d(), u("span", Ad, "—")) : (d(), u("span", {
                key: 1,
                class: re(js(((c = de.value.get(t.id)) == null ? void 0 : c.today_cost) ?? 0, t.daily_limit_usd))
              }, r(tt(((m = de.value.get(t.id)) == null ? void 0 : m.today_cost) ?? 0)), 3)), o(Ot)((S = de.value.get(t.id)) == null ? void 0 : S.today_cost, (oe = de.value.get(t.id)) == null ? void 0 : oe.today_cost_including_zero_output) ? (d(), u("span", {
                key: 2,
                class: "ml-1 text-[10px] text-gray-400 dark:text-gray-500",
                title: o(s)("usage.includingZeroOutput")
              }, " (" + r(o(s)("usage.includingZeroOutput")) + " " + r(tt(((Te = de.value.get(t.id)) == null ? void 0 : Te.today_cost_including_zero_output) ?? 0)) + ") ", 9, Od)) : f("", !0), e("span", Ld, " / " + r(tt(t.daily_limit_usd)) + "/" + r(o(s)("admin.groups.limitDay")), 1)])) : f("", !0), t.daily_limit_usd && (t.weekly_limit_usd || t.monthly_limit_usd) ? (d(), u("span", Td, "·")) : f("", !0), t.weekly_limit_usd ? (d(), u("span", qd, r(tt(t.weekly_limit_usd)) + "/" + r(o(s)("admin.groups.limitWeek")), 1)) : f("", !0), t.weekly_limit_usd && t.monthly_limit_usd ? (d(), u("span", jd, "·")) : f("", !0), t.monthly_limit_usd ? (d(), u("span", Dd, r(tt(t.monthly_limit_usd)) + "/" + r(o(s)("admin.groups.limitMonth")), 1)) : f("", !0)])) : (d(), u("span", Id, r(o(s)("admin.groups.subscription.noLimit")), 1)), e("div", Gd, [O(r(o(s)("admin.groups.usageTotal")) + " ", 1), e("span", Nd, r(Qe.value ? "—" : tt(((St = de.value.get(t.id)) == null ? void 0 : St.total_cost) ?? 0)), 1), o(Ot)((zt = de.value.get(t.id)) == null ? void 0 : zt.total_cost, (Ft = de.value.get(t.id)) == null ? void 0 : Ft.total_cost_including_zero_output) ? (d(), u("span", {
                key: 0,
                class: "ml-1 text-[10px] text-gray-400 dark:text-gray-500",
                title: o(s)("usage.includingZeroOutput")
              }, " (" + r(o(s)("usage.includingZeroOutput")) + " " + r(tt(((At = de.value.get(t.id)) == null ? void 0 : At.total_cost_including_zero_output) ?? 0)) + ") ", 9, Hd)) : f("", !0)])])) : f("", !0)])];
            }),
            "cell-rate_multiplier": ee(({
              value: t
            }) => [e("span", Kd, r(t) + "x", 1)]),
            "cell-is_exclusive": ee(({
              value: t
            }) => [e("span", {
              class: re(["badge", t ? "badge-primary" : "badge-gray"])
            }, r(t ? o(s)("admin.groups.exclusive") : o(s)("admin.groups.public")), 3)]),
            "cell-account_count": ee(({
              row: t
            }) => [e("div", Bd, [e("div", null, [e("span", Zd, r(o(s)("admin.groups.accountsAvailable")), 1), e("span", Wd, r(t.active_account_count || 0), 1), e("span", Xd, r(o(s)("admin.groups.accountsUnit")), 1)]), t.rate_limited_account_count ? (d(), u("div", Yd, [e("span", Qd, r(o(s)("admin.groups.accountsRateLimited")), 1), e("span", Jd, r(t.rate_limited_account_count), 1), e("span", eu, r(o(s)("admin.groups.accountsUnit")), 1)])) : f("", !0), e("div", null, [e("span", tu, r(o(s)("admin.groups.accountsTotal")), 1), e("span", au, r(t.account_count || 0), 1), e("span", ou, r(o(s)("admin.groups.accountsUnit")), 1)])])]),
            "cell-capacity": ee(({
              row: t
            }) => [je.value.get(t.id) ? (d(), _e(nn, {
              key: 0,
              "concurrency-used": je.value.get(t.id).concurrencyUsed,
              "concurrency-max": je.value.get(t.id).concurrencyMax,
              "sessions-used": je.value.get(t.id).sessionsUsed,
              "sessions-max": je.value.get(t.id).sessionsMax,
              "rpm-used": je.value.get(t.id).rpmUsed,
              "rpm-max": je.value.get(t.id).rpmMax
            }, null, 8, ["concurrency-used", "concurrency-max", "sessions-used", "sessions-max", "rpm-used", "rpm-max"])) : (d(), u("span", su, "—")), e("button", {
              type: "button",
              "data-testid": `group-model-capacity-${t.id}`,
              class: "mt-1 block text-xs text-primary-600 hover:underline dark:text-primary-400",
              onClick: c => ve.value = t
            }, r(o(s)("groupCapacity.view")), 9, ru)]),
            "cell-usage": ee(({
              row: t
            }) => {
              var c, m, S, oe, Te, St, zt, Ft, At, So, zo, Fo;
              return [Qe.value ? (d(), u("div", iu, "—")) : (d(), u("div", lu, [e("div", nu, [e("span", {
                class: "text-gray-400 dark:text-gray-500",
                title: o(s)("usage.excludingZeroOutput")
              }, r(o(s)("admin.groups.usageToday")) + " (" + r(o(s)("usage.excludingZeroOutput")) + ")", 9, du), e("span", uu, "$" + r(et(((c = de.value.get(t.id)) == null ? void 0 : c.today_cost) ?? 0)), 1)]), o(Ot)((m = de.value.get(t.id)) == null ? void 0 : m.today_cost, (S = de.value.get(t.id)) == null ? void 0 : S.today_cost_including_zero_output) ? (d(), u("div", pu, r(o(s)("usage.includingZeroOutput")) + ": $" + r(et(((oe = de.value.get(t.id)) == null ? void 0 : oe.today_cost_including_zero_output) ?? 0)), 1)) : f("", !0), e("div", cu, [e("span", {
                class: "text-gray-400 dark:text-gray-500",
                title: o(s)("usage.excludingZeroOutput")
              }, r(o(s)("admin.groups.usageYesterday")) + " (" + r(o(s)("usage.excludingZeroOutput")) + ")", 9, mu), e("span", _u, "$" + r(et(((Te = de.value.get(t.id)) == null ? void 0 : Te.yesterday_cost) ?? 0)), 1)]), o(Ot)((St = de.value.get(t.id)) == null ? void 0 : St.yesterday_cost, (zt = de.value.get(t.id)) == null ? void 0 : zt.yesterday_cost_including_zero_output) ? (d(), u("div", gu, r(o(s)("usage.includingZeroOutput")) + ": $" + r(et(((Ft = de.value.get(t.id)) == null ? void 0 : Ft.yesterday_cost_including_zero_output) ?? 0)), 1)) : f("", !0), e("div", fu, [e("span", {
                class: "text-gray-400 dark:text-gray-500",
                title: o(s)("usage.excludingZeroOutput")
              }, r(o(s)("admin.groups.usageTotal")) + " (" + r(o(s)("usage.excludingZeroOutput")) + ")", 9, bu), e("span", yu, "$" + r(et(((At = de.value.get(t.id)) == null ? void 0 : At.total_cost) ?? 0)), 1)]), o(Ot)((So = de.value.get(t.id)) == null ? void 0 : So.total_cost, (zo = de.value.get(t.id)) == null ? void 0 : zo.total_cost_including_zero_output) ? (d(), u("div", xu, [e("span", null, r(o(s)("usage.includingZeroOutput")), 1), e("span", vu, " $" + r(et(((Fo = de.value.get(t.id)) == null ? void 0 : Fo.total_cost_including_zero_output) ?? 0)), 1)])) : f("", !0)]))];
            }),
            "cell-vendor_assignable": ee(({
              row: t
            }) => [e("button", {
              type: "button",
              class: re(["relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none", t.vendor_assignable ? "bg-primary-600" : "bg-gray-200 dark:bg-dark-600"]),
              title: t.vendor_assignable ? o(s)("admin.groups.columns.vendorAssignableOn") : o(s)("admin.groups.columns.vendorAssignableOff"),
              onClick: at(c => Ts(t), ["stop"])
            }, [e("span", {
              class: re(["pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out", t.vendor_assignable ? "translate-x-4" : "translate-x-0"])
            }, null, 2)], 10, hu)]),
            "cell-status": ee(({
              value: t
            }) => [e("span", {
              class: re(["badge", t === "active" ? "badge-success" : "badge-danger"])
            }, r(o(s)("admin.accounts.status." + t)), 3)]),
            "cell-actions": ee(({
              row: t
            }) => [e("div", ku, [e("button", {
              onClick: c => Ks(t),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400"
            }, [b(V, {
              name: "edit",
              size: "sm"
            }), e("span", Cu, r(o(s)("common.edit")), 1)], 8, wu), o(M).isSimpleMode ? f("", !0) : (d(), u("button", {
              key: 0,
              "data-testid": "group-duplicate",
              title: ct.has(t.id) ? o(s)("admin.groups.duplicating") : o(s)("admin.groups.duplicate"),
              disabled: ct.has(t.id),
              onClick: c => Qs(t),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-dark-700 dark:hover:text-primary-400"
            }, [b(V, {
              name: "copy",
              size: "sm"
            }), e("span", $u, r(ct.has(t.id) ? o(s)("admin.groups.duplicating") : o(s)("admin.groups.duplicate")), 1)], 8, Mu)), !o(M).isSimpleMode && t.platform === "composite" ? (d(), u("button", {
              key: 1,
              "data-testid": "group-composite-routes",
              onClick: c => or(t),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-cyan-600 dark:hover:bg-dark-700 dark:hover:text-cyan-400"
            }, [b(V, {
              name: "swap",
              size: "sm"
            }), e("span", Pu, r(o(s)("admin.groups.compositeRoutes.action")), 1)], 8, Vu)) : f("", !0), o(M).isSimpleMode ? f("", !0) : (d(), u("button", {
              key: 2,
              "data-testid": "group-rate-multipliers",
              onClick: c => Xs(t),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-purple-600 dark:hover:bg-dark-700 dark:hover:text-purple-400"
            }, [b(V, {
              name: "dollar",
              size: "sm"
            }), e("span", Eu, r(o(s)("admin.groups.rateMultipliers")), 1)], 8, Ru)), o(M).isSimpleMode ? f("", !0) : (d(), u("button", {
              key: 3,
              "data-testid": "group-rpm-overrides",
              onClick: c => Ys(t),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-orange-600 dark:hover:bg-dark-700 dark:hover:text-orange-400"
            }, [b(V, {
              name: "bolt",
              size: "sm"
            }), e("span", Su, r(o(s)("admin.groups.rpmOverrides")), 1)], 8, Uu)), e("button", {
              onClick: c => lr(t),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
            }, [b(V, {
              name: "trash",
              size: "sm"
            }), e("span", Fu, r(o(s)("common.delete")), 1)], 8, zu)])]),
            empty: ee(() => [b(xr, {
              title: o(s)("admin.groups.noGroupsYet"),
              description: o(s)("admin.groups.createFirstGroup"),
              "action-text": o(s)("admin.groups.createGroup"),
              onAction: ko
            }, null, 8, ["title", "description", "action-text"])]),
            _: 1
          }, 8, ["columns", "data", "loading"])]),
          pagination: ee(() => [ke.total > 0 ? (d(), _e(Ka, {
            key: 0,
            page: ke.page,
            total: ke.total,
            "page-size": ke.page_size,
            "onUpdate:page": Is,
            "onUpdate:pageSize": Gs
          }, null, 8, ["page", "total", "page-size"])) : f("", !0)]),
          _: 1
        }), b(it, {
          show: ma.value,
          title: o(s)("admin.groups.createGroup"),
          width: "wide",
          onClose: Ea
        }, {
          footer: ee(() => [e("div", G_, [e("button", {
            onClick: Ea,
            type: "button",
            class: "btn btn-secondary"
          }, r(o(s)("common.cancel")), 1), e("button", {
            type: "submit",
            form: "create-group-form",
            disabled: Ee.value,
            class: "btn btn-primary",
            "data-tour": "group-form-submit"
          }, [Ee.value ? (d(), u("svg", H_, [...(a[171] || (a[171] = [e("circle", {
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
          }, null, -1)]))])) : f("", !0), O(" " + r(Ee.value ? o(s)("admin.groups.creating") : o(s)("common.create")), 1)], 8, N_)])]),
          default: ee(() => [e("form", {
            id: "create-group-form",
            onSubmit: at(Hs, ["prevent"]),
            class: "space-y-5"
          }, [e("div", null, [b(sa, {
            modelValue: n.name,
            "onUpdate:modelValue": a[5] || (a[5] = t => n.name = t),
            i18n: n.i18n,
            "onUpdate:i18n": a[6] || (a[6] = t => n.i18n = t),
            label: o(s)("admin.groups.form.name"),
            field: "name",
            required: "",
            placeholder: o(s)("admin.groups.enterGroupName"),
            "data-tour": "group-form-name"
          }, null, 8, ["modelValue", "i18n", "label", "placeholder"])]), e("div", null, [b(sa, {
            modelValue: n.description,
            "onUpdate:modelValue": a[7] || (a[7] = t => n.description = t),
            i18n: n.i18n,
            "onUpdate:i18n": a[8] || (a[8] = t => n.i18n = t),
            label: o(s)("admin.groups.form.description"),
            field: "description",
            multiline: "",
            rows: "3",
            placeholder: o(s)("admin.groups.optionalDescription")
          }, null, 8, ["modelValue", "i18n", "label", "placeholder"])]), e("div", null, [e("label", Au, r(o(s)("admin.groups.form.platform")), 1), b(ue, {
            modelValue: n.platform,
            "onUpdate:modelValue": a[9] || (a[9] = t => n.platform = t),
            options: X.value,
            "data-tour": "group-form-platform",
            onChange: a[10] || (a[10] = t => n.copy_accounts_from_group_ids = [])
          }, null, 8, ["modelValue", "options"]), e("p", Ou, r(o(s)("admin.groups.platformHint")), 1)]), !o(M).isSimpleMode && R.value.length > 0 ? (d(), u("div", Lu, [e("div", Tu, [e("label", qu, r(o(s)("admin.groups.copyAccounts.title")), 1), e("div", ju, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", Du, [e("div", Iu, [e("p", Gu, r(o(s)("admin.groups.copyAccounts.tooltip")), 1), a[157] || (a[157] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), n.copy_accounts_from_group_ids.length > 0 ? (d(), u("div", Nu, [(d(!0), u(j, null, B(n.copy_accounts_from_group_ids, t => {
            var c;
            return d(), u("span", {
              key: t,
              class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
            }, [O(r(((c = R.value.find(m => m.value === t)) == null ? void 0 : c.label) || `#${t}`) + " ", 1), e("button", {
              type: "button",
              onClick: m => n.copy_accounts_from_group_ids = n.copy_accounts_from_group_ids.filter(S => S !== t),
              class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200"
            }, [b(V, {
              name: "x",
              size: "xs"
            })], 8, Hu)]);
          }), 128))])) : f("", !0), e("select", {
            class: "input",
            onChange: a[11] || (a[11] = t => {
              const c = Number(t.target.value);
              c && !n.copy_accounts_from_group_ids.includes(c) && n.copy_accounts_from_group_ids.push(c), t.target.value = "";
            })
          }, [e("option", Ku, r(o(s)("admin.groups.copyAccounts.selectPlaceholder")), 1), (d(!0), u(j, null, B(R.value, t => (d(), u("option", {
            key: t.value,
            value: t.value,
            disabled: n.copy_accounts_from_group_ids.includes(t.value)
          }, r(t.label), 9, Bu))), 128))], 32), e("p", Zu, r(o(s)("admin.groups.copyAccounts.hint")), 1)])) : f("", !0), o(M).isSimpleMode ? f("", !0) : (d(), u(j, {
            key: 1
          }, [e("div", null, [e("label", Wu, r(o(s)("admin.groups.form.rateMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[12] || (a[12] = t => n.rate_multiplier = t),
            type: "number",
            step: "0.001",
            min: "0.001",
            required: "",
            class: "input",
            "data-tour": "group-form-multiplier"
          }, null, 512), [[C, n.rate_multiplier, void 0, {
            number: !0
          }]]), e("p", Xu, r(o(s)("admin.groups.rateMultiplierHint")), 1)]), e("div", null, [e("label", Yu, r(o(s)("admin.groups.form.rpmLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[13] || (a[13] = t => n.rpm_limit = t),
            type: "number",
            min: "0",
            step: "1",
            class: "input",
            placeholder: o(s)("admin.groups.form.rpmLimitPlaceholder")
          }, null, 8, Qu), [[C, n.rpm_limit, void 0, {
            number: !0
          }]]), e("p", Ju, r(o(s)("admin.groups.form.rpmLimitHint")), 1)]), o(Fe)(n.platform) ? (d(), _e(Do, {
            key: 0,
            ref_key: "createReasoningEffortPolicyRef",
            ref: Ct,
            "id-prefix": "create-group-reasoning",
            platform: n.platform,
            "max-effort": n.max_reasoning_effort,
            "onUpdate:maxEffort": a[14] || (a[14] = t => n.max_reasoning_effort = t),
            "over-limit": n.max_reasoning_effort_over_limit,
            "onUpdate:overLimit": a[15] || (a[15] = t => n.max_reasoning_effort_over_limit = t),
            mappings: n.reasoning_effort_mappings,
            "onUpdate:mappings": a[16] || (a[16] = t => n.reasoning_effort_mappings = t)
          }, null, 8, ["platform", "max-effort", "over-limit", "mappings"])) : f("", !0), n.subscription_type !== "subscription" ? (d(), u("div", ep, [e("div", tp, [e("label", ap, r(o(s)("admin.groups.form.exclusive")), 1), e("div", op, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", sp, [e("div", rp, [e("p", ip, r(o(s)("admin.groups.exclusiveTooltip.title")), 1), e("p", lp, r(o(s)("admin.groups.exclusiveTooltip.description")), 1), e("div", np, [e("p", dp, [e("span", up, [b(V, {
            name: "lightbulb",
            size: "xs"
          }), O(" " + r(o(s)("admin.groups.exclusiveTooltip.example")), 1)]), O(" " + r(o(s)("admin.groups.exclusiveTooltip.exampleContent")), 1)])]), a[158] || (a[158] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", pp, [b(se, {
            modelValue: n.is_exclusive,
            "onUpdate:modelValue": a[17] || (a[17] = t => n.is_exclusive = t)
          }, null, 8, ["modelValue"]), e("span", cp, r(n.is_exclusive ? o(s)("admin.groups.exclusive") : o(s)("admin.groups.public")), 1)])])) : f("", !0), e("div", mp, [e("div", null, [e("label", _p, r(o(s)("admin.groups.subscription.type")), 1), b(ue, {
            modelValue: n.subscription_type,
            "onUpdate:modelValue": a[18] || (a[18] = t => n.subscription_type = t),
            options: nt.value
          }, null, 8, ["modelValue", "options"]), e("p", gp, r(o(s)("admin.groups.subscription.typeHint")), 1)]), n.subscription_type === "subscription" ? (d(), u("div", fp, [e("div", null, [e("label", bp, r(o(s)("admin.groups.subscription.dailyLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[19] || (a[19] = t => n.daily_limit_usd = t),
            type: "number",
            step: "0.01",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.subscription.noLimit")
          }, null, 8, yp), [[C, n.daily_limit_usd, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", xp, r(o(s)("admin.groups.subscription.weeklyLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[20] || (a[20] = t => n.weekly_limit_usd = t),
            type: "number",
            step: "0.01",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.subscription.noLimit")
          }, null, 8, vp), [[C, n.weekly_limit_usd, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", hp, r(o(s)("admin.groups.subscription.monthlyLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[21] || (a[21] = t => n.monthly_limit_usd = t),
            type: "number",
            step: "0.01",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.subscription.noLimit")
          }, null, 8, kp), [[C, n.monthly_limit_usd, void 0, {
            number: !0
          }]])])])) : f("", !0)]), e("div", wp, [e("div", Cp, [e("div", null, [e("label", Mp, r(o(s)("admin.groups.modelAllowlist.title")), 1), e("p", $p, r(o(s)("admin.groups.modelAllowlist.hint")), 1)]), b(se, {
            modelValue: me.enabled,
            "onUpdate:modelValue": a[22] || (a[22] = t => me.enabled = t)
          }, null, 8, ["modelValue"])]), me.enabled ? (d(), u("div", Vp, [!ka.value && me.items.length > 0 ? (d(), u("div", Pp, [e("span", Rp, r(o(s)("admin.groups.modelAllowlist.selectedSummary", {
            selected: Ya.value,
            total: me.items.length
          })), 1), e("div", Ep, [e("button", {
            type: "button",
            class: "rounded px-2 py-1 font-medium text-primary-600 transition-colors hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20",
            onClick: a[23] || (a[23] = t => o(Go)(me))
          }, r(o(s)("admin.groups.modelAllowlist.selectAll")), 1), e("button", {
            type: "button",
            class: "rounded px-2 py-1 font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700",
            onClick: a[24] || (a[24] = t => o(No)(me))
          }, r(o(s)("admin.groups.modelAllowlist.invertSelection")), 1)])])) : f("", !0), e("div", Up, [ka.value ? (d(), u("p", Sp, r(o(s)("admin.groups.modelAllowlist.loading")), 1)) : me.items.length === 0 ? (d(), u("p", zp, r(o(s)("admin.groups.modelAllowlist.empty")), 1)) : f("", !0), (d(!0), u(j, null, B(me.items, (t, c) => (d(), u("div", {
            key: t.id,
            class: "flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-2 dark:border-dark-600 dark:bg-dark-800"
          }, [h(e("input", {
            "onUpdate:modelValue": m => t.selected = m,
            type: "checkbox",
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          }, null, 8, Fp), [[ce, t.selected]]), e("span", Ap, [O(r(t.id) + " ", 1), t.id.includes("*") ? (d(), u("span", Op, r(o(s)("admin.groups.modelAllowlist.wildcardTag")), 1)) : f("", !0)]), e("button", {
            type: "button",
            disabled: c === 0,
            class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-dark-600 dark:hover:text-gray-200",
            onClick: m => uo(c, c - 1)
          }, [b(V, {
            name: "arrowUp",
            size: "sm"
          })], 8, Lp), e("button", {
            type: "button",
            disabled: c === me.items.length - 1,
            class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-dark-600 dark:hover:text-gray-200",
            onClick: m => uo(c, c + 1)
          }, [b(V, {
            name: "arrowDown",
            size: "sm"
          })], 8, Tp)]))), 128))]), e("div", qp, [e("div", jp, [h(e("input", {
            "onUpdate:modelValue": a[25] || (a[25] = t => Yt.value = t),
            type: "text",
            placeholder: o(s)("admin.groups.modelAllowlist.customPlaceholder"),
            class: "min-w-0 flex-1 rounded border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-700 focus:border-primary-500 focus:outline-none dark:border-dark-500 dark:bg-dark-700 dark:text-gray-200",
            onKeydown: za(at(Ja, ["prevent"]), ["enter"])
          }, null, 40, Dp), [[C, Yt.value]]), e("button", {
            type: "button",
            class: "rounded bg-primary-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-700",
            onClick: Ja
          }, r(o(s)("admin.groups.modelAllowlist.addCustom")), 1)]), Jt.value ? (d(), u("p", Ip, r(o(s)(Jt.value)), 1)) : f("", !0)])])) : f("", !0)]), o(Wo)(n.platform) ? (d(), u("div", Gp, [e("label", Np, r(o(s)(o(xe)(n.platform, "title"))), 1), e("p", Hp, r(o(s)(o(xe)(n.platform, "description"))), 1), e("div", Kp, [e("label", Bp, [h(e("input", {
            "onUpdate:modelValue": a[26] || (a[26] = t => n.allow_image_generation = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.allow_image_generation]]), O(" " + r(o(s)(o(xe)(n.platform, "allowImageGeneration"))), 1)]), e("label", Zp, [h(e("input", {
            "onUpdate:modelValue": a[27] || (a[27] = t => n.image_rate_independent = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.image_rate_independent]]), O(" " + r(o(s)(o(xe)(n.platform, "independentMultiplier"))), 1)]), n.allow_image_generation && (n.platform === "composite" || n.platform === "openai") ? (d(), u("label", Wp, [h(e("input", {
            "onUpdate:modelValue": a[28] || (a[28] = t => n.image_count_billing = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.image_count_billing]]), O(" " + r(o(s)("admin.groups.imagePricing.perImageBilling")), 1)])) : f("", !0)]), n.image_rate_independent ? (d(), u("div", Xp, [e("label", Yp, r(o(s)(o(xe)(n.platform, "imageMultiplier"))), 1), h(e("input", {
            "onUpdate:modelValue": a[29] || (a[29] = t => n.image_rate_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "1"
          }, null, 512), [[C, n.image_rate_multiplier, void 0, {
            number: !0
          }]])])) : f("", !0), e("div", Qp, [e("div", null, [a[159] || (a[159] = e("label", {
            class: "input-label"
          }, "1K ($)", -1)), h(e("input", {
            "onUpdate:modelValue": a[30] || (a[30] = t => n.image_price_1k = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(st)(n.platform, "image_price_1k")
          }, null, 8, Jp), [[C, n.image_price_1k, void 0, {
            number: !0
          }]])]), e("div", null, [a[160] || (a[160] = e("label", {
            class: "input-label"
          }, "2K ($)", -1)), h(e("input", {
            "onUpdate:modelValue": a[31] || (a[31] = t => n.image_price_2k = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(st)(n.platform, "image_price_2k")
          }, null, 8, ec), [[C, n.image_price_2k, void 0, {
            number: !0
          }]])]), e("div", null, [a[161] || (a[161] = e("label", {
            class: "input-label"
          }, "4K ($)", -1)), h(e("input", {
            "onUpdate:modelValue": a[32] || (a[32] = t => n.image_price_4k = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(st)(n.platform, "image_price_4k")
          }, null, 8, tc), [[C, n.image_price_4k, void 0, {
            number: !0
          }]])])]), e("p", ac, r(o(s)(o(xe)(n.platform, "modeHint"))), 1), e("div", oc, [e("div", sc, r(o(s)(o(xe)(n.platform, "finalPricePreview"))), 1), e("div", rc, [(d(!0), u(j, null, B(Rs.value, t => (d(), u("div", {
            key: t.label
          }, r(t.label) + ": " + r(t.value), 1))), 128))])]), n.platform === "gemini" && n.allow_image_generation ? (d(), u("div", ic, [e("label", lc, [h(e("input", {
            "onUpdate:modelValue": a[33] || (a[33] = t => n.allow_batch_image_generation = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.allow_batch_image_generation]]), O(" " + r(o(s)("admin.groups.imagePricing.allowBatchImageGeneration")), 1)]), e("p", nc, r(o(s)("admin.groups.imagePricing.batchSectionHint")), 1), n.allow_batch_image_generation ? (d(), u("div", dc, [e("div", null, [e("label", uc, r(o(s)("admin.groups.imagePricing.batchDiscountMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[34] || (a[34] = t => n.batch_image_discount_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "0.5"
          }, null, 512), [[C, n.batch_image_discount_multiplier, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", pc, r(o(s)("admin.groups.imagePricing.batchHoldMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[35] || (a[35] = t => n.batch_image_hold_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "0.6"
          }, null, 512), [[C, n.batch_image_hold_multiplier, void 0, {
            number: !0
          }]])])])) : f("", !0)])) : n.platform !== "gemini" ? (d(), u("p", cc, r(o(s)("admin.groups.imagePricing.batchGeminiOnlyHint")), 1)) : f("", !0)])) : f("", !0), o(Xo)(n.platform) ? (d(), u("div", mc, [e("label", _c, r(o(s)(o($e)("title"))), 1), e("p", gc, r(o(s)(o($e)("description"))), 1), e("div", fc, [e("label", bc, [h(e("input", {
            "onUpdate:modelValue": a[36] || (a[36] = t => n.video_rate_independent = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.video_rate_independent]]), O(" " + r(o(s)(o($e)("independentMultiplier"))), 1)])]), n.video_rate_independent ? (d(), u("div", yc, [e("label", xc, r(o(s)(o($e)("videoMultiplier"))), 1), h(e("input", {
            "onUpdate:modelValue": a[37] || (a[37] = t => n.video_rate_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "1"
          }, null, 512), [[C, n.video_rate_multiplier, void 0, {
            number: !0
          }]])])) : f("", !0), e("div", vc, [e("div", null, [a[162] || (a[162] = e("label", {
            class: "input-label"
          }, "480p ($/s)", -1)), h(e("input", {
            "onUpdate:modelValue": a[38] || (a[38] = t => n.video_price_480p = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(rt)(n.platform, "video_price_480p")
          }, null, 8, hc), [[C, n.video_price_480p, void 0, {
            number: !0
          }]])]), e("div", null, [a[163] || (a[163] = e("label", {
            class: "input-label"
          }, "720p ($/s)", -1)), h(e("input", {
            "onUpdate:modelValue": a[39] || (a[39] = t => n.video_price_720p = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(rt)(n.platform, "video_price_720p")
          }, null, 8, kc), [[C, n.video_price_720p, void 0, {
            number: !0
          }]])]), e("div", null, [a[164] || (a[164] = e("label", {
            class: "input-label"
          }, "1080p ($/s)", -1)), h(e("input", {
            "onUpdate:modelValue": a[40] || (a[40] = t => n.video_price_1080p = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(rt)(n.platform, "video_price_1080p")
          }, null, 8, wc), [[C, n.video_price_1080p, void 0, {
            number: !0
          }]])])]), e("div", Cc, [e("p", Mc, r(o(s)("admin.groups.videoPricing.modelOverridesTitle")), 1), e("p", $c, r(o(s)("admin.groups.videoPricing.modelOverridesDescription")), 1), e("div", Vc, [(d(!0), u(j, null, B(o(es)(n.video_model_prices), t => (d(), u("div", {
            key: t.key,
            class: "grid gap-2 sm:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,7rem))] sm:items-end"
          }, [e("div", Pc, r(t.label), 1), (d(!0), u(j, null, B(o(Ia), c => (d(), u("label", {
            key: c.key,
            class: "block"
          }, [e("span", Rc, r(c.label) + " ($/s) ", 1), h(e("input", {
            "onUpdate:modelValue": m => n.video_model_prices[t.key][c.key] = m,
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            "data-testid": `create-grok-video-price-${t.key}-${c.key}`
          }, null, 8, Ec), [[C, n.video_model_prices[t.key][c.key], void 0, {
            number: !0
          }]])]))), 128))]))), 128))])]), e("p", Uc, r(o(s)(o($e)("modeHint"))), 1), e("div", Sc, [e("div", zc, r(o(s)(o($e)("finalPricePreview"))), 1), e("div", Fc, [(d(!0), u(j, null, B(Us.value, t => (d(), u("div", {
            key: t.label
          }, r(t.label) + ": " + r(t.value), 1))), 128))])])])) : f("", !0), n.subscription_type === "subscription" ? (d(), u("div", Ac, [e("div", Oc, [e("label", Lc, [h(e("input", {
            "onUpdate:modelValue": a[41] || (a[41] = t => n.peak_rate_enabled = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.peak_rate_enabled]]), e("span", null, r(o(s)("admin.groups.peakRate.enable")), 1)])]), n.peak_rate_enabled ? (d(), u("div", Tc, [e("div", null, [e("label", qc, r(o(s)("admin.groups.peakRate.peakStart")), 1), h(e("input", {
            "onUpdate:modelValue": a[42] || (a[42] = t => n.peak_start = t),
            type: "time",
            class: "input"
          }, null, 512), [[C, n.peak_start]])]), e("div", null, [e("label", jc, r(o(s)("admin.groups.peakRate.peakEnd")), 1), h(e("input", {
            "onUpdate:modelValue": a[43] || (a[43] = t => n.peak_end = t),
            type: "time",
            class: "input"
          }, null, 512), [[C, n.peak_end]])]), e("div", null, [e("label", Dc, r(o(s)("admin.groups.peakRate.peakMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[44] || (a[44] = t => n.peak_rate_multiplier = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: "1",
            title: o(s)("admin.groups.peakRate.multiplierHint")
          }, null, 8, Ic), [[C, n.peak_rate_multiplier, void 0, {
            number: !0
          }]])])])) : f("", !0)])) : f("", !0), o(ot)(n.platform) ? (d(), u("div", Gc, [e("label", Nc, [h(e("input", {
            "onUpdate:modelValue": a[45] || (a[45] = t => n.profit_control_enabled = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, n.profit_control_enabled]]), e("span", null, r(o(s)("admin.groups.profitControl.enable")), 1)]), e("p", Hc, r(n.profit_control_enabled ? o(s)("admin.groups.profitControl.enabledHint") : o(s)("admin.groups.profitControl.disabledHint")), 1), n.profit_control_enabled ? (d(), u("div", Kc, [e("div", null, [e("label", Bc, r(o(s)("admin.groups.profitControl.minMargin")), 1), h(e("input", {
            "onUpdate:modelValue": a[46] || (a[46] = t => n.profit_min_margin_percent = t),
            type: "number",
            step: "0.1",
            min: "0",
            max: "99.99",
            class: "input",
            placeholder: "0",
            title: o(s)("admin.groups.profitControl.minMarginHint")
          }, null, 8, Zc), [[C, n.profit_min_margin_percent, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", Wc, r(o(s)("admin.groups.profitControl.safetyBuffer")), 1), h(e("input", {
            "onUpdate:modelValue": a[47] || (a[47] = t => n.profit_safety_buffer_percent = t),
            type: "number",
            step: "0.1",
            min: "0",
            max: "99.99",
            class: "input",
            placeholder: "0",
            title: o(s)("admin.groups.profitControl.safetyBufferHint")
          }, null, 8, Xc), [[C, n.profit_safety_buffer_percent, void 0, {
            number: !0
          }]])])])) : f("", !0)])) : f("", !0), n.platform === "antigravity" ? (d(), u("div", Yc, [e("div", Qc, [e("label", Jc, r(o(s)("admin.groups.supportedScopes.title")), 1), e("div", em, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", tm, [e("div", am, [e("p", om, r(o(s)("admin.groups.supportedScopes.tooltip")), 1), a[165] || (a[165] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", sm, [e("label", rm, [e("input", {
            type: "checkbox",
            checked: n.supported_model_scopes.includes("claude"),
            onChange: a[48] || (a[48] = t => Va("claude")),
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 40, im), e("span", lm, r(o(s)("admin.groups.supportedScopes.claude")), 1)]), e("label", nm, [e("input", {
            type: "checkbox",
            checked: n.supported_model_scopes.includes("gemini_text"),
            onChange: a[49] || (a[49] = t => Va("gemini_text")),
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 40, dm), e("span", um, r(o(s)("admin.groups.supportedScopes.geminiText")), 1)]), e("label", pm, [e("input", {
            type: "checkbox",
            checked: n.supported_model_scopes.includes("gemini_image"),
            onChange: a[50] || (a[50] = t => Va("gemini_image")),
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 40, cm), e("span", mm, r(o(s)("admin.groups.supportedScopes.geminiImage")), 1)])]), e("p", _m, r(o(s)("admin.groups.supportedScopes.hint")), 1)])) : f("", !0), n.platform === "antigravity" ? (d(), u("div", gm, [e("div", fm, [e("label", bm, r(o(s)("admin.groups.mcpXml.title")), 1), e("div", ym, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", xm, [e("div", vm, [e("p", hm, r(o(s)("admin.groups.mcpXml.tooltip")), 1), a[166] || (a[166] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", km, [b(se, {
            modelValue: n.mcp_xml_inject,
            "onUpdate:modelValue": a[51] || (a[51] = t => n.mcp_xml_inject = t)
          }, null, 8, ["modelValue"]), e("span", wm, r(n.mcp_xml_inject ? o(s)("admin.groups.mcpXml.enabled") : o(s)("admin.groups.mcpXml.disabled")), 1)])])) : f("", !0), n.platform === "anthropic" ? (d(), u("div", Cm, [e("div", Mm, [e("label", $m, r(o(s)("admin.groups.claudeCode.title")), 1), e("div", Vm, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", Pm, [e("div", Rm, [e("p", Em, r(o(s)("admin.groups.claudeCode.tooltip")), 1), a[167] || (a[167] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", Um, [b(se, {
            modelValue: n.claude_code_only,
            "onUpdate:modelValue": a[52] || (a[52] = t => n.claude_code_only = t)
          }, null, 8, ["modelValue"]), e("span", Sm, r(n.claude_code_only ? o(s)("admin.groups.claudeCode.enabled") : o(s)("admin.groups.claudeCode.disabled")), 1)]), n.claude_code_only ? (d(), u("div", zm, [e("label", Fm, r(o(s)("admin.groups.claudeCode.fallbackGroup")), 1), b(ue, {
            modelValue: n.fallback_group_id,
            "onUpdate:modelValue": a[53] || (a[53] = t => n.fallback_group_id = t),
            options: dt.value,
            placeholder: o(s)("admin.groups.claudeCode.noFallback")
          }, null, 8, ["modelValue", "options", "placeholder"]), e("p", Am, r(o(s)("admin.groups.claudeCode.fallbackHint")), 1)])) : f("", !0)])) : f("", !0), n.platform === "openai" ? (d(), u("div", Om, [e("h4", Lm, r(o(s)("admin.groups.webSearchPricing.title")), 1), e("div", null, [e("label", Tm, r(o(s)("admin.groups.webSearchPricing.pricePerCall")), 1), h(e("input", {
            "onUpdate:modelValue": a[54] || (a[54] = t => n.web_search_price_per_call = t),
            type: "number",
            step: "0.001",
            min: "0",
            placeholder: "0.01",
            class: "input"
          }, null, 512), [[C, n.web_search_price_per_call, void 0, {
            number: !0
          }]]), e("p", qm, r(o(s)("admin.groups.webSearchPricing.pricePerCallHint")), 1), e("div", jm, r(o(s)("admin.groups.webSearchPricing.finalPricePreview", {
            price: zs.value
          })), 1)])])) : f("", !0), e("div", Dm, [e("div", Im, [e("div", Gm, [e("h4", Nm, r(o(s)("admin.groups.modelPricing.title")), 1), e("p", Hm, r(o(s)("admin.groups.modelPricing.description")), 1)]), e("button", {
            type: "button",
            class: "btn btn-secondary shrink-0 whitespace-nowrap",
            onClick: a[55] || (a[55] = t => y(n.model_pricing))
          }, [b(V, {
            name: "plus",
            size: "sm",
            class: "mr-1"
          }), O(r(o(s)("admin.groups.modelPricing.add")), 1)])]), e("label", Km, [h(e("input", {
            "onUpdate:modelValue": a[56] || (a[56] = t => n.long_context_pricing_enabled = t),
            type: "checkbox",
            class: "mt-0.5"
          }, null, 512), [[ce, n.long_context_pricing_enabled]]), e("span", null, [e("span", Bm, r(o(s)("admin.groups.modelPricing.longContext")), 1), e("span", Zm, r(o(s)("admin.groups.modelPricing.longContextHint")), 1)])]), e("div", Wm, [(d(!0), u(j, null, B(n.model_pricing, (t, c) => (d(), _e(qo, {
            key: c,
            entry: t,
            platform: n.platform,
            "hide-token-intervals": "",
            onUpdate: m => n.model_pricing[c] = m,
            onRemove: m => n.model_pricing.splice(c, 1)
          }, null, 8, ["entry", "platform", "onUpdate", "onRemove"]))), 128))])]), n.platform === "grok" ? (d(), u("div", Xm, [e("h4", Ym, r(o(s)("admin.groups.explicitPricing.title")), 1), e("p", Qm, r(o(s)("admin.groups.explicitPricing.description")), 1), e("div", Jm, [e("div", null, [e("label", e0, r(o(s)("admin.groups.explicitPricing.searchPricePer1k")), 1), h(e("input", {
            "onUpdate:modelValue": a[57] || (a[57] = t => n.search_price_per_1k = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.explicitPricing.pricePlaceholder"),
            "data-testid": "create-search-price"
          }, null, 8, t0), [[C, n.search_price_per_1k, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", a0, r(o(s)("admin.groups.voicePricing.audioRealtimePerMin")), 1), h(e("input", {
            "onUpdate:modelValue": a[58] || (a[58] = t => n.audio_realtime_price_per_min = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.voicePricing.pricePlaceholder"),
            "data-testid": "create-audio-realtime-price"
          }, null, 8, o0), [[C, n.audio_realtime_price_per_min, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", s0, r(o(s)("admin.groups.voicePricing.audioTtsPerMillionChars")), 1), h(e("input", {
            "onUpdate:modelValue": a[59] || (a[59] = t => n.audio_tts_price_per_million_chars = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.voicePricing.pricePlaceholder"),
            "data-testid": "create-audio-tts-price"
          }, null, 8, r0), [[C, n.audio_tts_price_per_million_chars, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", i0, r(o(s)("admin.groups.voicePricing.audioSttPerHour")), 1), h(e("input", {
            "onUpdate:modelValue": a[60] || (a[60] = t => n.audio_stt_price_per_hour = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.voicePricing.pricePlaceholder"),
            "data-testid": "create-audio-stt-price"
          }, null, 8, l0), [[C, n.audio_stt_price_per_hour, void 0, {
            number: !0
          }]])])])])) : f("", !0), o(qa)(n.platform) ? (d(), u("div", n0, [e("h4", d0, r(o(s)("admin.groups.openaiFast.title")), 1), e("div", u0, [e("label", p0, r(o(s)("admin.groups.openaiFast.force")), 1), b(se, {
            "data-testid": "create-force-openai-fast",
            "aria-label": o(s)("admin.groups.openaiFast.force"),
            modelValue: n.force_openai_fast,
            "onUpdate:modelValue": a[61] || (a[61] = t => n.force_openai_fast = t)
          }, null, 8, ["aria-label", "modelValue"])]), e("p", c0, r(o(s)("admin.groups.openaiFast.hint")), 1), e("div", m0, [e("label", _0, r(o(s)("admin.groups.openaiFast.forceUltrafast")), 1), b(se, {
            "data-testid": "create-force-openai-ultrafast",
            "aria-label": o(s)("admin.groups.openaiFast.forceUltrafast"),
            modelValue: n.force_openai_ultrafast,
            "onUpdate:modelValue": a[62] || (a[62] = t => n.force_openai_ultrafast = t)
          }, null, 8, ["aria-label", "modelValue"])]), e("p", g0, r(o(s)("admin.groups.openaiFast.ultrafastHint")), 1), e("div", f0, [e("label", b0, r(o(s)("admin.groups.openaiFast.free")), 1), b(se, {
            "data-testid": "create-free-openai-fast",
            "aria-label": o(s)("admin.groups.openaiFast.free"),
            modelValue: n.free_openai_fast,
            "onUpdate:modelValue": a[63] || (a[63] = t => n.free_openai_fast = t)
          }, null, 8, ["aria-label", "modelValue"])]), e("p", y0, r(o(s)("admin.groups.openaiFast.freeHint")), 1)])) : f("", !0), g(n.platform) ? (d(), u("div", x0, [e("h4", v0, r(o(s)("admin.groups.openaiLive.title")), 1), e("div", h0, [e("label", k0, r(o(s)("admin.groups.openaiLive.allow")), 1), b(se, {
            "model-value": n.allow_live,
            "onUpdate:modelValue": a[64] || (a[64] = t => yo("create"))
          }, null, 8, ["model-value"])]), e("p", w0, r(o(s)("admin.groups.openaiLive.hint")), 1)])) : f("", !0), o(Lt)(n.platform) ? (d(), u("div", C0, [e("h4", M0, r(o(s)("admin.groups.openaiMessages.title")), 1), e("div", $0, [e("label", V0, r(o(s)("admin.groups.openaiMessages.allowDispatch")), 1), b(se, {
            modelValue: n.allow_messages_dispatch,
            "onUpdate:modelValue": a[65] || (a[65] = t => n.allow_messages_dispatch = t)
          }, null, 8, ["modelValue"])]), e("p", P0, r(o(s)("admin.groups.openaiMessages.allowDispatchHint")), 1), n.platform === "openai" && n.allow_messages_dispatch ? (d(), u("div", R0, [e("div", E0, [e("div", U0, [e("div", S0, [a[168] || (a[168] = e("div", {
            class: "h-2 w-2 rounded-full bg-blue-500"
          }, null, -1)), e("label", z0, r(o(s)("admin.groups.openaiMessages.familyMappingTitle")), 1)]), e("p", F0, r(o(s)("admin.groups.openaiMessages.familyMappingHint")), 1)]), e("div", A0, [e("div", O0, [e("div", null, [e("label", L0, r(o(s)("admin.groups.openaiMessages.opusModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[66] || (a[66] = t => n.opus_mapped_model = t),
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.opusModelPlaceholder"),
            class: "input"
          }, null, 8, T0), [[C, n.opus_mapped_model]])]), e("div", null, [e("label", q0, r(o(s)("admin.groups.openaiMessages.sonnetModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[67] || (a[67] = t => n.sonnet_mapped_model = t),
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.sonnetModelPlaceholder"),
            class: "input"
          }, null, 8, j0), [[C, n.sonnet_mapped_model]])]), e("div", null, [e("label", D0, r(o(s)("admin.groups.openaiMessages.haikuModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[68] || (a[68] = t => n.haiku_mapped_model = t),
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.haikuModelPlaceholder"),
            class: "input"
          }, null, 8, I0), [[C, n.haiku_mapped_model]])])])])]), e("div", G0, [e("div", N0, [e("div", H0, [e("div", null, [e("div", K0, [a[169] || (a[169] = e("div", {
            class: "h-2 w-2 rounded-full bg-primary-500"
          }, null, -1)), e("label", B0, r(o(s)("admin.groups.openaiMessages.exactMappingTitle")), 1)]), e("p", Z0, r(o(s)("admin.groups.openaiMessages.exactMappingHint")), 1)])])]), e("div", W0, [n.exact_model_mappings.length === 0 ? (d(), u("div", X0, [e("span", null, r(o(s)("admin.groups.openaiMessages.noExactMappings")), 1), e("button", {
            type: "button",
            onClick: $o,
            class: "flex items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          }, [b(V, {
            name: "plus",
            size: "sm"
          }), O(" " + r(o(s)("admin.groups.openaiMessages.addExactMapping")), 1)])])) : (d(), u("div", Y0, [(d(!0), u(j, null, B(n.exact_model_mappings, t => (d(), u("div", {
            key: xs(t),
            class: "group relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-primary-300 hover:shadow-md dark:border-dark-600 dark:bg-dark-700 dark:hover:border-primary-700"
          }, [e("div", Q0, [e("div", J0, [e("div", null, [e("label", e_, r(o(s)("admin.groups.openaiMessages.claudeModel")), 1), h(e("input", {
            "onUpdate:modelValue": c => t.claude_model = c,
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.claudeModelPlaceholder"),
            class: "input bg-gray-50 focus:bg-white dark:bg-dark-800 dark:focus:bg-dark-900"
          }, null, 8, t_), [[C, t.claude_model]])]), e("div", a_, [b(V, {
            name: "arrowRight",
            size: "sm",
            class: "transition-transform group-hover:translate-x-1"
          })]), e("div", null, [e("label", o_, r(o(s)("admin.groups.openaiMessages.targetModel")), 1), h(e("input", {
            "onUpdate:modelValue": c => t.target_model = c,
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.targetModelPlaceholder"),
            class: "input bg-gray-50 focus:bg-white dark:bg-dark-800 dark:focus:bg-dark-900"
          }, null, 8, s_), [[C, t.target_model]])])]), e("button", {
            type: "button",
            onClick: c => Zs(t),
            class: "mt-6 flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400",
            title: o(s)("admin.groups.openaiMessages.removeExactMapping")
          }, [b(V, {
            name: "trash",
            size: "sm"
          })], 8, r_)])]))), 128)), e("button", {
            type: "button",
            onClick: $o,
            class: "flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white py-3 text-sm font-medium text-gray-500 transition-all hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-400 dark:hover:border-primary-800 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
          }, [b(V, {
            name: "plus",
            size: "sm"
          }), O(" " + r(o(s)("admin.groups.openaiMessages.addExactMapping")), 1)])]))])])])) : f("", !0)])) : f("", !0), ["openai", "antigravity", "anthropic", "gemini"].includes(n.platform) ? (d(), u("div", i_, [e("h4", l_, r(o(s)("admin.groups.accountFilters.title")), 1), e("div", n_, [e("div", null, [e("label", d_, r(o(s)("admin.groups.accountFilters.oauthOnly")), 1), e("p", u_, r(n.require_oauth_only ? o(s)("admin.groups.accountFilters.oauthOnlyEnabled") : o(s)("admin.groups.accountFilters.disabled")), 1)]), b(se, {
            modelValue: n.require_oauth_only,
            "onUpdate:modelValue": a[69] || (a[69] = t => n.require_oauth_only = t)
          }, null, 8, ["modelValue"])]), e("div", p_, [e("div", null, [e("label", c_, r(o(s)("admin.groups.accountFilters.privacySetOnly")), 1), e("p", m_, r(n.require_privacy_set ? o(s)("admin.groups.accountFilters.privacySetOnlyEnabled") : o(s)("admin.groups.accountFilters.disabled")), 1)]), b(se, {
            modelValue: n.require_privacy_set,
            "onUpdate:modelValue": a[70] || (a[70] = t => n.require_privacy_set = t)
          }, null, 8, ["modelValue"])])])) : f("", !0), ["anthropic", "antigravity"].includes(n.platform) && n.subscription_type !== "subscription" ? (d(), u("div", __, [e("label", g_, r(o(s)("admin.groups.invalidRequestFallback.title")), 1), b(ue, {
            modelValue: n.fallback_group_id_on_invalid_request,
            "onUpdate:modelValue": a[71] || (a[71] = t => n.fallback_group_id_on_invalid_request = t),
            options: z.value,
            placeholder: o(s)("admin.groups.invalidRequestFallback.noFallback")
          }, null, 8, ["modelValue", "options", "placeholder"]), e("p", f_, r(o(s)("admin.groups.invalidRequestFallback.hint")), 1)])) : f("", !0), n.platform === "anthropic" ? (d(), u("div", b_, [e("div", y_, [e("label", x_, r(o(s)("admin.groups.modelRouting.title")), 1), e("div", v_, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", h_, [e("div", k_, [e("p", w_, r(o(s)("admin.groups.modelRouting.tooltip")), 1), a[170] || (a[170] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", C_, [b(se, {
            modelValue: n.model_routing_enabled,
            "onUpdate:modelValue": a[72] || (a[72] = t => n.model_routing_enabled = t)
          }, null, 8, ["modelValue"]), e("span", M_, r(n.model_routing_enabled ? o(s)("admin.groups.modelRouting.enabled") : o(s)("admin.groups.modelRouting.disabled")), 1)]), n.model_routing_enabled ? (d(), u("p", V_, r(o(s)("admin.groups.modelRouting.noRulesHint")), 1)) : (d(), u("p", $_, r(o(s)("admin.groups.modelRouting.disabledHint")), 1)), n.model_routing_enabled ? (d(), u("div", P_, [(d(!0), u(j, null, B(Je.value, t => {
            var c;
            return d(), u("div", {
              key: bs(t),
              class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600"
            }, [e("div", R_, [e("div", E_, [e("div", null, [e("label", U_, r(o(s)("admin.groups.modelRouting.modelPattern")), 1), h(e("input", {
              "onUpdate:modelValue": m => t.pattern = m,
              type: "text",
              class: "input text-sm",
              placeholder: o(s)("admin.groups.modelRouting.modelPatternPlaceholder")
            }, null, 8, S_), [[C, t.pattern]])]), e("div", null, [e("label", z_, r(o(s)("admin.groups.modelRouting.accounts")), 1), t.accounts.length > 0 ? (d(), u("div", F_, [(d(!0), u(j, null, B(t.accounts, m => (d(), u("span", {
              key: m.id,
              class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
            }, [O(r(m.name) + " ", 1), e("button", {
              type: "button",
              onClick: S => lo(t, m.id),
              class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200"
            }, [b(V, {
              name: "x",
              size: "xs"
            })], 8, A_)]))), 128))])) : f("", !0), e("div", O_, [h(e("input", {
              "onUpdate:modelValue": m => Ke.value[Ne(t)] = m,
              type: "text",
              class: "input text-sm",
              placeholder: o(s)("admin.groups.modelRouting.searchAccountPlaceholder"),
              onInput: m => ro(t),
              onFocus: m => no(t)
            }, null, 40, L_), [[C, Ke.value[Ne(t)]]]), Be.value[Ne(t)] && ((c = Le.value[Ne(t)]) == null ? void 0 : c.length) > 0 ? (d(), u("div", T_, [(d(!0), u(j, null, B(Le.value[Ne(t)], m => (d(), u("button", {
              key: m.id,
              type: "button",
              onClick: S => io(t, m),
              class: re(["w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-dark-700", {
                "opacity-50": t.accounts.some(S => S.id === m.id)
              }]),
              disabled: t.accounts.some(S => S.id === m.id)
            }, [e("span", null, r(m.name), 1), e("span", j_, "#" + r(m.id), 1)], 10, q_))), 128))])) : f("", !0)]), e("p", D_, r(o(s)("admin.groups.modelRouting.accountsHint")), 1)])]), e("button", {
              type: "button",
              onClick: m => ks(t),
              class: "mt-5 p-1.5 text-gray-400 hover:text-red-500 transition-colors",
              title: o(s)("admin.groups.modelRouting.removeRule")
            }, [b(V, {
              name: "trash",
              size: "sm"
            })], 8, I_)])]);
          }), 128))])) : f("", !0), n.model_routing_enabled ? (d(), u("button", {
            key: 3,
            type: "button",
            onClick: hs,
            class: "mt-3 flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          }, [b(V, {
            name: "plus",
            size: "sm"
          }), O(" " + r(o(s)("admin.groups.modelRouting.addRule")), 1)])) : f("", !0)])) : f("", !0)], 64))], 32)]),
          _: 1
        }, 8, ["show", "title"]), b(it, {
          show: _a.value,
          title: o(s)("admin.groups.editGroup"),
          width: "wide",
          onClose: Ua
        }, {
          footer: ee(() => [e("div", tv, [e("button", {
            onClick: Ua,
            type: "button",
            class: "btn btn-secondary"
          }, r(o(s)("common.cancel")), 1), e("button", {
            type: "submit",
            form: "edit-group-form",
            disabled: Ee.value,
            class: "btn btn-primary",
            "data-tour": "group-form-submit"
          }, [Ee.value ? (d(), u("svg", ov, [...(a[186] || (a[186] = [e("circle", {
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
          }, null, -1)]))])) : f("", !0), O(" " + r(Ee.value ? o(s)("admin.groups.updating") : o(s)("common.update")), 1)], 8, av)])]),
          default: ee(() => [ye.value ? (d(), u("form", {
            key: 0,
            id: "edit-group-form",
            onSubmit: at(Bs, ["prevent"]),
            class: "space-y-5"
          }, [e("div", null, [b(sa, {
            modelValue: l.name,
            "onUpdate:modelValue": a[73] || (a[73] = t => l.name = t),
            i18n: l.i18n,
            "onUpdate:i18n": a[74] || (a[74] = t => l.i18n = t),
            label: o(s)("admin.groups.form.name"),
            field: "name",
            required: "",
            "data-tour": "edit-group-form-name"
          }, null, 8, ["modelValue", "i18n", "label"])]), e("div", null, [b(sa, {
            modelValue: l.description,
            "onUpdate:modelValue": a[75] || (a[75] = t => l.description = t),
            i18n: l.i18n,
            "onUpdate:i18n": a[76] || (a[76] = t => l.i18n = t),
            label: o(s)("admin.groups.form.description"),
            field: "description",
            multiline: "",
            rows: "3"
          }, null, 8, ["modelValue", "i18n", "label"])]), e("div", null, [e("label", K_, r(o(s)("admin.groups.form.platform")), 1), b(ue, {
            modelValue: l.platform,
            "onUpdate:modelValue": a[77] || (a[77] = t => l.platform = t),
            options: X.value,
            disabled: !0,
            "data-tour": "group-form-platform"
          }, null, 8, ["modelValue", "options"]), e("p", B_, r(o(s)("admin.groups.platformNotEditable")), 1)]), o(M).isSimpleMode ? f("", !0) : (d(), u(j, {
            key: 0
          }, [T.value.length > 0 ? (d(), u("div", Z_, [e("div", W_, [e("label", X_, r(o(s)("admin.groups.copyAccounts.title")), 1), e("div", Y_, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", Q_, [e("div", J_, [e("p", eg, r(o(s)("admin.groups.copyAccounts.tooltipEdit")), 1), a[172] || (a[172] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), l.copy_accounts_from_group_ids.length > 0 ? (d(), u("div", tg, [(d(!0), u(j, null, B(l.copy_accounts_from_group_ids, t => {
            var c;
            return d(), u("span", {
              key: t,
              class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
            }, [O(r(((c = T.value.find(m => m.value === t)) == null ? void 0 : c.label) || `#${t}`) + " ", 1), e("button", {
              type: "button",
              onClick: m => l.copy_accounts_from_group_ids = l.copy_accounts_from_group_ids.filter(S => S !== t),
              class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200"
            }, [b(V, {
              name: "x",
              size: "xs"
            })], 8, ag)]);
          }), 128))])) : f("", !0), e("select", {
            class: "input",
            onChange: a[78] || (a[78] = t => {
              const c = Number(t.target.value);
              c && !l.copy_accounts_from_group_ids.includes(c) && l.copy_accounts_from_group_ids.push(c), t.target.value = "";
            })
          }, [e("option", og, r(o(s)("admin.groups.copyAccounts.selectPlaceholder")), 1), (d(!0), u(j, null, B(T.value, t => (d(), u("option", {
            key: t.value,
            value: t.value,
            disabled: l.copy_accounts_from_group_ids.includes(t.value)
          }, r(t.label), 9, sg))), 128))], 32), e("p", rg, r(o(s)("admin.groups.copyAccounts.hintEdit")), 1)])) : f("", !0), e("div", null, [e("label", ig, r(o(s)("admin.groups.form.rateMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[79] || (a[79] = t => l.rate_multiplier = t),
            type: "number",
            step: "0.001",
            min: "0.001",
            required: "",
            class: "input",
            "data-tour": "group-form-multiplier"
          }, null, 512), [[C, l.rate_multiplier, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", lg, r(o(s)("admin.groups.form.rpmLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[80] || (a[80] = t => l.rpm_limit = t),
            type: "number",
            min: "0",
            step: "1",
            class: "input",
            placeholder: o(s)("admin.groups.form.rpmLimitPlaceholder")
          }, null, 8, ng), [[C, l.rpm_limit, void 0, {
            number: !0
          }]]), e("p", dg, r(o(s)("admin.groups.form.rpmLimitHint")), 1)]), o(Fe)(l.platform) ? (d(), _e(Do, {
            key: 1,
            ref_key: "editReasoningEffortPolicyRef",
            ref: Mt,
            "id-prefix": "edit-group-reasoning",
            platform: l.platform,
            "max-effort": l.max_reasoning_effort,
            "onUpdate:maxEffort": a[81] || (a[81] = t => l.max_reasoning_effort = t),
            "over-limit": l.max_reasoning_effort_over_limit,
            "onUpdate:overLimit": a[82] || (a[82] = t => l.max_reasoning_effort_over_limit = t),
            mappings: l.reasoning_effort_mappings,
            "onUpdate:mappings": a[83] || (a[83] = t => l.reasoning_effort_mappings = t)
          }, null, 8, ["platform", "max-effort", "over-limit", "mappings"])) : f("", !0), l.subscription_type !== "subscription" ? (d(), u("div", ug, [e("div", pg, [e("label", cg, r(o(s)("admin.groups.form.exclusive")), 1), e("div", mg, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", _g, [e("div", gg, [e("p", fg, r(o(s)("admin.groups.exclusiveTooltip.title")), 1), e("p", bg, r(o(s)("admin.groups.exclusiveTooltip.description")), 1), e("div", yg, [e("p", xg, [e("span", vg, [b(V, {
            name: "lightbulb",
            size: "xs"
          }), O(" " + r(o(s)("admin.groups.exclusiveTooltip.example")), 1)]), O(" " + r(o(s)("admin.groups.exclusiveTooltip.exampleContent")), 1)])]), a[173] || (a[173] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", hg, [b(se, {
            modelValue: l.is_exclusive,
            "onUpdate:modelValue": a[84] || (a[84] = t => l.is_exclusive = t)
          }, null, 8, ["modelValue"]), e("span", kg, r(l.is_exclusive ? o(s)("admin.groups.exclusive") : o(s)("admin.groups.public")), 1)])])) : f("", !0), e("div", null, [e("label", wg, r(o(s)("admin.groups.form.status")), 1), b(ue, {
            modelValue: l.status,
            "onUpdate:modelValue": a[85] || (a[85] = t => l.status = t),
            options: Oe.value
          }, null, 8, ["modelValue", "options"])]), e("div", Cg, [e("div", null, [e("label", Mg, r(o(s)("admin.groups.subscription.type")), 1), b(ue, {
            modelValue: l.subscription_type,
            "onUpdate:modelValue": a[86] || (a[86] = t => l.subscription_type = t),
            options: nt.value,
            disabled: !0
          }, null, 8, ["modelValue", "options"]), e("p", $g, r(o(s)("admin.groups.subscription.typeNotEditable")), 1)]), l.subscription_type === "subscription" ? (d(), u("div", Vg, [e("div", null, [e("label", Pg, r(o(s)("admin.groups.subscription.dailyLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[87] || (a[87] = t => l.daily_limit_usd = t),
            type: "number",
            step: "0.01",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.subscription.noLimit")
          }, null, 8, Rg), [[C, l.daily_limit_usd, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", Eg, r(o(s)("admin.groups.subscription.weeklyLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[88] || (a[88] = t => l.weekly_limit_usd = t),
            type: "number",
            step: "0.01",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.subscription.noLimit")
          }, null, 8, Ug), [[C, l.weekly_limit_usd, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", Sg, r(o(s)("admin.groups.subscription.monthlyLimit")), 1), h(e("input", {
            "onUpdate:modelValue": a[89] || (a[89] = t => l.monthly_limit_usd = t),
            type: "number",
            step: "0.01",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.subscription.noLimit")
          }, null, 8, zg), [[C, l.monthly_limit_usd, void 0, {
            number: !0
          }]])])])) : f("", !0)]), e("div", Fg, [e("div", Ag, [e("div", null, [e("label", Og, r(o(s)("admin.groups.modelAllowlist.title")), 1), e("p", Lg, r(o(s)("admin.groups.modelAllowlist.hint")), 1)]), b(se, {
            modelValue: pe.enabled,
            "onUpdate:modelValue": a[90] || (a[90] = t => pe.enabled = t)
          }, null, 8, ["modelValue"])]), pe.enabled ? (d(), u("div", Tg, [!wa.value && pe.items.length > 0 ? (d(), u("div", qg, [e("span", jg, r(o(s)("admin.groups.modelAllowlist.selectedSummary", {
            selected: Qa.value,
            total: pe.items.length
          })), 1), e("div", Dg, [e("button", {
            type: "button",
            class: "rounded px-2 py-1 font-medium text-primary-600 transition-colors hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20",
            onClick: a[91] || (a[91] = t => o(Go)(pe))
          }, r(o(s)("admin.groups.modelAllowlist.selectAll")), 1), e("button", {
            type: "button",
            class: "rounded px-2 py-1 font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700",
            onClick: a[92] || (a[92] = t => o(No)(pe))
          }, r(o(s)("admin.groups.modelAllowlist.invertSelection")), 1)])])) : f("", !0), e("div", Ig, [wa.value ? (d(), u("p", Gg, r(o(s)("admin.groups.modelAllowlist.loading")), 1)) : pe.items.length === 0 ? (d(), u("p", Ng, r(o(s)("admin.groups.modelAllowlist.empty")), 1)) : f("", !0), (d(!0), u(j, null, B(pe.items, (t, c) => (d(), u("div", {
            key: t.id,
            class: "flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-2 dark:border-dark-600 dark:bg-dark-800"
          }, [h(e("input", {
            "onUpdate:modelValue": m => t.selected = m,
            type: "checkbox",
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          }, null, 8, Hg), [[ce, t.selected]]), e("span", Kg, [O(r(t.id) + " ", 1), t.id.includes("*") ? (d(), u("span", Bg, r(o(s)("admin.groups.modelAllowlist.wildcardTag")), 1)) : f("", !0)]), e("button", {
            type: "button",
            disabled: c === 0,
            class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-dark-600 dark:hover:text-gray-200",
            onClick: m => po(c, c - 1)
          }, [b(V, {
            name: "arrowUp",
            size: "sm"
          })], 8, Zg), e("button", {
            type: "button",
            disabled: c === pe.items.length - 1,
            class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-dark-600 dark:hover:text-gray-200",
            onClick: m => po(c, c + 1)
          }, [b(V, {
            name: "arrowDown",
            size: "sm"
          })], 8, Wg)]))), 128))]), e("div", Xg, [e("div", Yg, [h(e("input", {
            "onUpdate:modelValue": a[93] || (a[93] = t => Qt.value = t),
            type: "text",
            placeholder: o(s)("admin.groups.modelAllowlist.customPlaceholder"),
            class: "min-w-0 flex-1 rounded border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-700 focus:border-primary-500 focus:outline-none dark:border-dark-500 dark:bg-dark-700 dark:text-gray-200",
            onKeydown: za(at(eo, ["prevent"]), ["enter"])
          }, null, 40, Qg), [[C, Qt.value]]), e("button", {
            type: "button",
            class: "rounded bg-primary-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-700",
            onClick: eo
          }, r(o(s)("admin.groups.modelAllowlist.addCustom")), 1)]), ea.value ? (d(), u("p", Jg, r(o(s)(ea.value)), 1)) : f("", !0)])])) : f("", !0)]), o(Wo)(l.platform) ? (d(), u("div", ef, [e("label", tf, r(o(s)(o(xe)(l.platform, "title"))), 1), e("p", af, r(o(s)(o(xe)(l.platform, "description"))), 1), e("div", of, [e("label", sf, [h(e("input", {
            "onUpdate:modelValue": a[94] || (a[94] = t => l.allow_image_generation = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.allow_image_generation]]), O(" " + r(o(s)(o(xe)(l.platform, "allowImageGeneration"))), 1)]), e("label", rf, [h(e("input", {
            "onUpdate:modelValue": a[95] || (a[95] = t => l.image_rate_independent = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.image_rate_independent]]), O(" " + r(o(s)(o(xe)(l.platform, "independentMultiplier"))), 1)]), l.allow_image_generation && (l.platform === "composite" || l.platform === "openai") ? (d(), u("label", lf, [h(e("input", {
            "onUpdate:modelValue": a[96] || (a[96] = t => l.image_count_billing = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.image_count_billing]]), O(" " + r(o(s)("admin.groups.imagePricing.perImageBilling")), 1)])) : f("", !0)]), l.image_rate_independent ? (d(), u("div", nf, [e("label", df, r(o(s)(o(xe)(l.platform, "imageMultiplier"))), 1), h(e("input", {
            "onUpdate:modelValue": a[97] || (a[97] = t => l.image_rate_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "1"
          }, null, 512), [[C, l.image_rate_multiplier, void 0, {
            number: !0
          }]])])) : f("", !0), e("div", uf, [e("div", null, [a[174] || (a[174] = e("label", {
            class: "input-label"
          }, "1K ($)", -1)), h(e("input", {
            "onUpdate:modelValue": a[98] || (a[98] = t => l.image_price_1k = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(st)(l.platform, "image_price_1k")
          }, null, 8, pf), [[C, l.image_price_1k, void 0, {
            number: !0
          }]])]), e("div", null, [a[175] || (a[175] = e("label", {
            class: "input-label"
          }, "2K ($)", -1)), h(e("input", {
            "onUpdate:modelValue": a[99] || (a[99] = t => l.image_price_2k = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(st)(l.platform, "image_price_2k")
          }, null, 8, cf), [[C, l.image_price_2k, void 0, {
            number: !0
          }]])]), e("div", null, [a[176] || (a[176] = e("label", {
            class: "input-label"
          }, "4K ($)", -1)), h(e("input", {
            "onUpdate:modelValue": a[100] || (a[100] = t => l.image_price_4k = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(st)(l.platform, "image_price_4k")
          }, null, 8, mf), [[C, l.image_price_4k, void 0, {
            number: !0
          }]])])]), e("p", _f, r(o(s)(o(xe)(l.platform, "modeHint"))), 1), e("div", gf, [e("div", ff, r(o(s)(o(xe)(l.platform, "finalPricePreview"))), 1), e("div", bf, [(d(!0), u(j, null, B(Es.value, t => (d(), u("div", {
            key: t.label
          }, r(t.label) + ": " + r(t.value), 1))), 128))])]), l.platform === "gemini" && l.allow_image_generation ? (d(), u("div", yf, [e("label", xf, [h(e("input", {
            "onUpdate:modelValue": a[101] || (a[101] = t => l.allow_batch_image_generation = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.allow_batch_image_generation]]), O(" " + r(o(s)("admin.groups.imagePricing.allowBatchImageGeneration")), 1)]), e("p", vf, r(o(s)("admin.groups.imagePricing.batchSectionHint")), 1), l.allow_batch_image_generation ? (d(), u("div", hf, [e("div", null, [e("label", kf, r(o(s)("admin.groups.imagePricing.batchDiscountMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[102] || (a[102] = t => l.batch_image_discount_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "0.5"
          }, null, 512), [[C, l.batch_image_discount_multiplier, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", wf, r(o(s)("admin.groups.imagePricing.batchHoldMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[103] || (a[103] = t => l.batch_image_hold_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "0.6"
          }, null, 512), [[C, l.batch_image_hold_multiplier, void 0, {
            number: !0
          }]])])])) : f("", !0)])) : l.platform !== "gemini" ? (d(), u("p", Cf, r(o(s)("admin.groups.imagePricing.batchGeminiOnlyHint")), 1)) : f("", !0)])) : f("", !0), o(Xo)(l.platform) ? (d(), u("div", Mf, [e("label", $f, r(o(s)(o($e)("title"))), 1), e("p", Vf, r(o(s)(o($e)("description"))), 1), e("div", Pf, [e("label", Rf, [h(e("input", {
            "onUpdate:modelValue": a[104] || (a[104] = t => l.video_rate_independent = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.video_rate_independent]]), O(" " + r(o(s)(o($e)("independentMultiplier"))), 1)])]), l.video_rate_independent ? (d(), u("div", Ef, [e("label", Uf, r(o(s)(o($e)("videoMultiplier"))), 1), h(e("input", {
            "onUpdate:modelValue": a[105] || (a[105] = t => l.video_rate_multiplier = t),
            type: "number",
            step: "0.0001",
            min: "0",
            class: "input",
            placeholder: "1"
          }, null, 512), [[C, l.video_rate_multiplier, void 0, {
            number: !0
          }]])])) : f("", !0), e("div", Sf, [e("div", null, [a[177] || (a[177] = e("label", {
            class: "input-label"
          }, "480p ($/s)", -1)), h(e("input", {
            "onUpdate:modelValue": a[106] || (a[106] = t => l.video_price_480p = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(rt)(l.platform, "video_price_480p")
          }, null, 8, zf), [[C, l.video_price_480p, void 0, {
            number: !0
          }]])]), e("div", null, [a[178] || (a[178] = e("label", {
            class: "input-label"
          }, "720p ($/s)", -1)), h(e("input", {
            "onUpdate:modelValue": a[107] || (a[107] = t => l.video_price_720p = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(rt)(l.platform, "video_price_720p")
          }, null, 8, Ff), [[C, l.video_price_720p, void 0, {
            number: !0
          }]])]), e("div", null, [a[179] || (a[179] = e("label", {
            class: "input-label"
          }, "1080p ($/s)", -1)), h(e("input", {
            "onUpdate:modelValue": a[108] || (a[108] = t => l.video_price_1080p = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: o(rt)(l.platform, "video_price_1080p")
          }, null, 8, Af), [[C, l.video_price_1080p, void 0, {
            number: !0
          }]])])]), e("div", Of, [e("p", Lf, r(o(s)("admin.groups.videoPricing.modelOverridesTitle")), 1), e("p", Tf, r(o(s)("admin.groups.videoPricing.modelOverridesDescription")), 1), e("div", qf, [(d(!0), u(j, null, B(o(es)(l.video_model_prices), t => (d(), u("div", {
            key: t.key,
            class: "grid gap-2 sm:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,7rem))] sm:items-end"
          }, [e("div", jf, r(t.label), 1), (d(!0), u(j, null, B(o(Ia), c => (d(), u("label", {
            key: c.key,
            class: "block"
          }, [e("span", Df, r(c.label) + " ($/s) ", 1), h(e("input", {
            "onUpdate:modelValue": m => l.video_model_prices[t.key][c.key] = m,
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            "data-testid": `edit-grok-video-price-${t.key}-${c.key}`
          }, null, 8, If), [[C, l.video_model_prices[t.key][c.key], void 0, {
            number: !0
          }]])]))), 128))]))), 128))])]), e("p", Gf, r(o(s)(o($e)("modeHint"))), 1), e("div", Nf, [e("div", Hf, r(o(s)(o($e)("finalPricePreview"))), 1), e("div", Kf, [(d(!0), u(j, null, B(Ss.value, t => (d(), u("div", {
            key: t.label
          }, r(t.label) + ": " + r(t.value), 1))), 128))])])])) : f("", !0), l.subscription_type === "subscription" ? (d(), u("div", Bf, [e("div", Zf, [e("label", Wf, [h(e("input", {
            "onUpdate:modelValue": a[109] || (a[109] = t => l.peak_rate_enabled = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.peak_rate_enabled]]), e("span", null, r(o(s)("admin.groups.peakRate.enable")), 1)])]), l.peak_rate_enabled ? (d(), u("div", Xf, [e("div", null, [e("label", Yf, r(o(s)("admin.groups.peakRate.peakStart")), 1), h(e("input", {
            "onUpdate:modelValue": a[110] || (a[110] = t => l.peak_start = t),
            type: "time",
            class: "input"
          }, null, 512), [[C, l.peak_start]])]), e("div", null, [e("label", Qf, r(o(s)("admin.groups.peakRate.peakEnd")), 1), h(e("input", {
            "onUpdate:modelValue": a[111] || (a[111] = t => l.peak_end = t),
            type: "time",
            class: "input"
          }, null, 512), [[C, l.peak_end]])]), e("div", null, [e("label", Jf, r(o(s)("admin.groups.peakRate.peakMultiplier")), 1), h(e("input", {
            "onUpdate:modelValue": a[112] || (a[112] = t => l.peak_rate_multiplier = t),
            type: "number",
            step: "0.001",
            min: "0",
            class: "input",
            placeholder: "1",
            title: o(s)("admin.groups.peakRate.multiplierHint")
          }, null, 8, eb), [[C, l.peak_rate_multiplier, void 0, {
            number: !0
          }]])])])) : f("", !0)])) : f("", !0), o(ot)(l.platform) ? (d(), u("div", tb, [e("label", ab, [h(e("input", {
            "onUpdate:modelValue": a[113] || (a[113] = t => l.profit_control_enabled = t),
            type: "checkbox",
            class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          }, null, 512), [[ce, l.profit_control_enabled]]), e("span", null, r(o(s)("admin.groups.profitControl.enable")), 1)]), e("p", ob, r(l.profit_control_enabled ? o(s)("admin.groups.profitControl.enabledHint") : o(s)("admin.groups.profitControl.disabledHint")), 1), l.profit_control_enabled ? (d(), u("div", sb, [e("div", null, [e("label", rb, r(o(s)("admin.groups.profitControl.minMargin")), 1), h(e("input", {
            "onUpdate:modelValue": a[114] || (a[114] = t => l.profit_min_margin_percent = t),
            type: "number",
            step: "0.1",
            min: "0",
            max: "99.99",
            class: "input",
            placeholder: "0",
            title: o(s)("admin.groups.profitControl.minMarginHint")
          }, null, 8, ib), [[C, l.profit_min_margin_percent, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", lb, r(o(s)("admin.groups.profitControl.safetyBuffer")), 1), h(e("input", {
            "onUpdate:modelValue": a[115] || (a[115] = t => l.profit_safety_buffer_percent = t),
            type: "number",
            step: "0.1",
            min: "0",
            max: "99.99",
            class: "input",
            placeholder: "0",
            title: o(s)("admin.groups.profitControl.safetyBufferHint")
          }, null, 8, nb), [[C, l.profit_safety_buffer_percent, void 0, {
            number: !0
          }]])])])) : f("", !0)])) : f("", !0), l.platform === "antigravity" ? (d(), u("div", db, [e("div", ub, [e("label", pb, r(o(s)("admin.groups.supportedScopes.title")), 1), e("div", cb, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", mb, [e("div", _b, [e("p", gb, r(o(s)("admin.groups.supportedScopes.tooltip")), 1), a[180] || (a[180] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", fb, [e("label", bb, [e("input", {
            type: "checkbox",
            checked: l.supported_model_scopes.includes("claude"),
            onChange: a[116] || (a[116] = t => Pa("claude")),
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 40, yb), e("span", xb, r(o(s)("admin.groups.supportedScopes.claude")), 1)]), e("label", vb, [e("input", {
            type: "checkbox",
            checked: l.supported_model_scopes.includes("gemini_text"),
            onChange: a[117] || (a[117] = t => Pa("gemini_text")),
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 40, hb), e("span", kb, r(o(s)("admin.groups.supportedScopes.geminiText")), 1)]), e("label", wb, [e("input", {
            type: "checkbox",
            checked: l.supported_model_scopes.includes("gemini_image"),
            onChange: a[118] || (a[118] = t => Pa("gemini_image")),
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 40, Cb), e("span", Mb, r(o(s)("admin.groups.supportedScopes.geminiImage")), 1)])]), e("p", $b, r(o(s)("admin.groups.supportedScopes.hint")), 1)])) : f("", !0), l.platform === "antigravity" ? (d(), u("div", Vb, [e("div", Pb, [e("label", Rb, r(o(s)("admin.groups.mcpXml.title")), 1), e("div", Eb, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", Ub, [e("div", Sb, [e("p", zb, r(o(s)("admin.groups.mcpXml.tooltip")), 1), a[181] || (a[181] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", Fb, [b(se, {
            modelValue: l.mcp_xml_inject,
            "onUpdate:modelValue": a[119] || (a[119] = t => l.mcp_xml_inject = t)
          }, null, 8, ["modelValue"]), e("span", Ab, r(l.mcp_xml_inject ? o(s)("admin.groups.mcpXml.enabled") : o(s)("admin.groups.mcpXml.disabled")), 1)])])) : f("", !0), l.platform === "anthropic" ? (d(), u("div", Ob, [e("div", Lb, [e("label", Tb, r(o(s)("admin.groups.claudeCode.title")), 1), e("div", qb, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", jb, [e("div", Db, [e("p", Ib, r(o(s)("admin.groups.claudeCode.tooltip")), 1), a[182] || (a[182] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", Gb, [b(se, {
            modelValue: l.claude_code_only,
            "onUpdate:modelValue": a[120] || (a[120] = t => l.claude_code_only = t)
          }, null, 8, ["modelValue"]), e("span", Nb, r(l.claude_code_only ? o(s)("admin.groups.claudeCode.enabled") : o(s)("admin.groups.claudeCode.disabled")), 1)]), l.claude_code_only ? (d(), u("div", Hb, [e("label", Kb, r(o(s)("admin.groups.claudeCode.fallbackGroup")), 1), b(ue, {
            modelValue: l.fallback_group_id,
            "onUpdate:modelValue": a[121] || (a[121] = t => l.fallback_group_id = t),
            options: ut.value,
            placeholder: o(s)("admin.groups.claudeCode.noFallback")
          }, null, 8, ["modelValue", "options", "placeholder"]), e("p", Bb, r(o(s)("admin.groups.claudeCode.fallbackHint")), 1)])) : f("", !0)])) : f("", !0), l.platform === "openai" ? (d(), u("div", Zb, [e("h4", Wb, r(o(s)("admin.groups.webSearchPricing.title")), 1), e("div", null, [e("label", Xb, r(o(s)("admin.groups.webSearchPricing.pricePerCall")), 1), h(e("input", {
            "onUpdate:modelValue": a[122] || (a[122] = t => l.web_search_price_per_call = t),
            type: "number",
            step: "0.001",
            min: "0",
            placeholder: "0.01",
            class: "input"
          }, null, 512), [[C, l.web_search_price_per_call, void 0, {
            number: !0
          }]]), e("p", Yb, r(o(s)("admin.groups.webSearchPricing.pricePerCallHint")), 1), e("div", Qb, r(o(s)("admin.groups.webSearchPricing.finalPricePreview", {
            price: Fs.value
          })), 1)])])) : f("", !0), l.platform === "openai" && ye.value ? (d(), _e(id, {
            key: 11,
            ref_key: "editCodexManifestRef",
            ref: Ca,
            "group-id": ye.value.id,
            "model-value": Ue.value,
            "onUpdate:modelValue": a[123] || (a[123] = t => Object.assign(Ue.value, t)),
            "account-names": Vt.value
          }, null, 8, ["group-id", "model-value", "account-names"])) : f("", !0), e("div", Jb, [e("div", ey, [e("div", ty, [e("h4", ay, r(o(s)("admin.groups.modelPricing.title")), 1), e("p", oy, r(o(s)("admin.groups.modelPricing.description")), 1)]), e("button", {
            type: "button",
            class: "btn btn-secondary shrink-0 whitespace-nowrap",
            onClick: a[124] || (a[124] = t => y(l.model_pricing))
          }, [b(V, {
            name: "plus",
            size: "sm",
            class: "mr-1"
          }), O(r(o(s)("admin.groups.modelPricing.add")), 1)])]), e("label", sy, [h(e("input", {
            "onUpdate:modelValue": a[125] || (a[125] = t => l.long_context_pricing_enabled = t),
            type: "checkbox",
            class: "mt-0.5"
          }, null, 512), [[ce, l.long_context_pricing_enabled]]), e("span", null, [e("span", ry, r(o(s)("admin.groups.modelPricing.longContext")), 1), e("span", iy, r(o(s)("admin.groups.modelPricing.longContextHint")), 1)])]), e("div", ly, [(d(!0), u(j, null, B(l.model_pricing, (t, c) => (d(), _e(qo, {
            key: c,
            entry: t,
            platform: l.platform,
            "hide-token-intervals": "",
            onUpdate: m => l.model_pricing[c] = m,
            onRemove: m => l.model_pricing.splice(c, 1)
          }, null, 8, ["entry", "platform", "onUpdate", "onRemove"]))), 128))])]), l.platform === "grok" ? (d(), u("div", ny, [e("h4", dy, r(o(s)("admin.groups.explicitPricing.title")), 1), e("p", uy, r(o(s)("admin.groups.explicitPricing.description")), 1), e("div", py, [e("div", null, [e("label", cy, r(o(s)("admin.groups.explicitPricing.searchPricePer1k")), 1), h(e("input", {
            "onUpdate:modelValue": a[126] || (a[126] = t => l.search_price_per_1k = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.explicitPricing.pricePlaceholder"),
            "data-testid": "edit-search-price"
          }, null, 8, my), [[C, l.search_price_per_1k, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", _y, r(o(s)("admin.groups.voicePricing.audioRealtimePerMin")), 1), h(e("input", {
            "onUpdate:modelValue": a[127] || (a[127] = t => l.audio_realtime_price_per_min = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.voicePricing.pricePlaceholder"),
            "data-testid": "edit-audio-realtime-price"
          }, null, 8, gy), [[C, l.audio_realtime_price_per_min, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", fy, r(o(s)("admin.groups.voicePricing.audioTtsPerMillionChars")), 1), h(e("input", {
            "onUpdate:modelValue": a[128] || (a[128] = t => l.audio_tts_price_per_million_chars = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.voicePricing.pricePlaceholder"),
            "data-testid": "edit-audio-tts-price"
          }, null, 8, by), [[C, l.audio_tts_price_per_million_chars, void 0, {
            number: !0
          }]])]), e("div", null, [e("label", yy, r(o(s)("admin.groups.voicePricing.audioSttPerHour")), 1), h(e("input", {
            "onUpdate:modelValue": a[129] || (a[129] = t => l.audio_stt_price_per_hour = t),
            type: "number",
            step: "0.000001",
            min: "0",
            class: "input",
            placeholder: o(s)("admin.groups.voicePricing.pricePlaceholder"),
            "data-testid": "edit-audio-stt-price"
          }, null, 8, xy), [[C, l.audio_stt_price_per_hour, void 0, {
            number: !0
          }]])])])])) : f("", !0), o(qa)(l.platform) ? (d(), u("div", vy, [e("h4", hy, r(o(s)("admin.groups.openaiFast.title")), 1), e("div", ky, [e("label", wy, r(o(s)("admin.groups.openaiFast.force")), 1), b(se, {
            "data-testid": "edit-force-openai-fast",
            "aria-label": o(s)("admin.groups.openaiFast.force"),
            modelValue: l.force_openai_fast,
            "onUpdate:modelValue": a[130] || (a[130] = t => l.force_openai_fast = t)
          }, null, 8, ["aria-label", "modelValue"])]), e("p", Cy, r(o(s)("admin.groups.openaiFast.hint")), 1), e("div", My, [e("label", $y, r(o(s)("admin.groups.openaiFast.forceUltrafast")), 1), b(se, {
            "data-testid": "edit-force-openai-ultrafast",
            "aria-label": o(s)("admin.groups.openaiFast.forceUltrafast"),
            modelValue: l.force_openai_ultrafast,
            "onUpdate:modelValue": a[131] || (a[131] = t => l.force_openai_ultrafast = t)
          }, null, 8, ["aria-label", "modelValue"])]), e("p", Vy, r(o(s)("admin.groups.openaiFast.ultrafastHint")), 1), e("div", Py, [e("label", Ry, r(o(s)("admin.groups.openaiFast.free")), 1), b(se, {
            "data-testid": "edit-free-openai-fast",
            "aria-label": o(s)("admin.groups.openaiFast.free"),
            modelValue: l.free_openai_fast,
            "onUpdate:modelValue": a[132] || (a[132] = t => l.free_openai_fast = t)
          }, null, 8, ["aria-label", "modelValue"])]), e("p", Ey, r(o(s)("admin.groups.openaiFast.freeHint")), 1)])) : f("", !0), g(l.platform) ? (d(), u("div", Uy, [e("h4", Sy, r(o(s)("admin.groups.openaiLive.title")), 1), e("div", zy, [e("label", Fy, r(o(s)("admin.groups.openaiLive.allow")), 1), b(se, {
            "model-value": l.allow_live,
            "onUpdate:modelValue": a[133] || (a[133] = t => yo("edit"))
          }, null, 8, ["model-value"])]), e("p", Ay, r(o(s)("admin.groups.openaiLive.hint")), 1)])) : f("", !0), o(Lt)(l.platform) ? (d(), u("div", Oy, [e("h4", Ly, r(o(s)("admin.groups.openaiMessages.title")), 1), e("div", Ty, [e("label", qy, r(o(s)("admin.groups.openaiMessages.allowDispatch")), 1), b(se, {
            modelValue: l.allow_messages_dispatch,
            "onUpdate:modelValue": a[134] || (a[134] = t => l.allow_messages_dispatch = t)
          }, null, 8, ["modelValue"])]), e("p", jy, r(o(s)("admin.groups.openaiMessages.allowDispatchHint")), 1), l.platform === "openai" && l.allow_messages_dispatch ? (d(), u("div", Dy, [e("div", Iy, [e("div", Gy, [e("div", Ny, [a[183] || (a[183] = e("div", {
            class: "h-2 w-2 rounded-full bg-blue-500"
          }, null, -1)), e("label", Hy, r(o(s)("admin.groups.openaiMessages.familyMappingTitle")), 1)]), e("p", Ky, r(o(s)("admin.groups.openaiMessages.familyMappingHint")), 1)]), e("div", By, [e("div", Zy, [e("div", null, [e("label", Wy, r(o(s)("admin.groups.openaiMessages.opusModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[135] || (a[135] = t => l.opus_mapped_model = t),
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.opusModelPlaceholder"),
            class: "input"
          }, null, 8, Xy), [[C, l.opus_mapped_model]])]), e("div", null, [e("label", Yy, r(o(s)("admin.groups.openaiMessages.sonnetModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[136] || (a[136] = t => l.sonnet_mapped_model = t),
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.sonnetModelPlaceholder"),
            class: "input"
          }, null, 8, Qy), [[C, l.sonnet_mapped_model]])]), e("div", null, [e("label", Jy, r(o(s)("admin.groups.openaiMessages.haikuModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[137] || (a[137] = t => l.haiku_mapped_model = t),
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.haikuModelPlaceholder"),
            class: "input"
          }, null, 8, ex), [[C, l.haiku_mapped_model]])])])])]), e("div", tx, [e("div", ax, [e("div", ox, [e("div", null, [e("div", sx, [a[184] || (a[184] = e("div", {
            class: "h-2 w-2 rounded-full bg-primary-500"
          }, null, -1)), e("label", rx, r(o(s)("admin.groups.openaiMessages.exactMappingTitle")), 1)]), e("p", ix, r(o(s)("admin.groups.openaiMessages.exactMappingHint")), 1)])])]), e("div", lx, [l.exact_model_mappings.length === 0 ? (d(), u("div", nx, [e("span", null, r(o(s)("admin.groups.openaiMessages.noExactMappings")), 1), e("button", {
            type: "button",
            onClick: Vo,
            class: "flex items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          }, [b(V, {
            name: "plus",
            size: "sm"
          }), O(" " + r(o(s)("admin.groups.openaiMessages.addExactMapping")), 1)])])) : (d(), u("div", dx, [(d(!0), u(j, null, B(l.exact_model_mappings, t => (d(), u("div", {
            key: vs(t),
            class: "group relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-primary-300 hover:shadow-md dark:border-dark-600 dark:bg-dark-700 dark:hover:border-primary-700"
          }, [e("div", ux, [e("div", px, [e("div", null, [e("label", cx, r(o(s)("admin.groups.openaiMessages.claudeModel")), 1), h(e("input", {
            "onUpdate:modelValue": c => t.claude_model = c,
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.claudeModelPlaceholder"),
            class: "input bg-gray-50 focus:bg-white dark:bg-dark-800 dark:focus:bg-dark-900"
          }, null, 8, mx), [[C, t.claude_model]])]), e("div", _x, [b(V, {
            name: "arrowRight",
            size: "sm",
            class: "transition-transform group-hover:translate-x-1"
          })]), e("div", null, [e("label", gx, r(o(s)("admin.groups.openaiMessages.targetModel")), 1), h(e("input", {
            "onUpdate:modelValue": c => t.target_model = c,
            type: "text",
            placeholder: o(s)("admin.groups.openaiMessages.targetModelPlaceholder"),
            class: "input bg-gray-50 focus:bg-white dark:bg-dark-800 dark:focus:bg-dark-900"
          }, null, 8, fx), [[C, t.target_model]])])]), e("button", {
            type: "button",
            onClick: c => Ws(t),
            class: "mt-6 flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400",
            title: o(s)("admin.groups.openaiMessages.removeExactMapping")
          }, [b(V, {
            name: "trash",
            size: "sm"
          })], 8, bx)])]))), 128)), e("button", {
            type: "button",
            onClick: Vo,
            class: "flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white py-3 text-sm font-medium text-gray-500 transition-all hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-400 dark:hover:border-primary-800 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
          }, [b(V, {
            name: "plus",
            size: "sm"
          }), O(" " + r(o(s)("admin.groups.openaiMessages.addExactMapping")), 1)])]))])])])) : f("", !0)])) : f("", !0), ["openai", "antigravity", "anthropic", "gemini"].includes(l.platform) ? (d(), u("div", yx, [e("h4", xx, r(o(s)("admin.groups.accountFilters.title")), 1), e("div", vx, [e("div", null, [e("label", hx, r(o(s)("admin.groups.accountFilters.oauthOnly")), 1), e("p", kx, r(l.require_oauth_only ? o(s)("admin.groups.accountFilters.oauthOnlyEnabled") : o(s)("admin.groups.accountFilters.disabled")), 1)]), b(se, {
            modelValue: l.require_oauth_only,
            "onUpdate:modelValue": a[138] || (a[138] = t => l.require_oauth_only = t)
          }, null, 8, ["modelValue"])]), e("div", wx, [e("div", null, [e("label", Cx, r(o(s)("admin.groups.accountFilters.privacySetOnly")), 1), e("p", Mx, r(l.require_privacy_set ? o(s)("admin.groups.accountFilters.privacySetOnlyEnabled") : o(s)("admin.groups.accountFilters.disabled")), 1)]), b(se, {
            modelValue: l.require_privacy_set,
            "onUpdate:modelValue": a[139] || (a[139] = t => l.require_privacy_set = t)
          }, null, 8, ["modelValue"])])])) : f("", !0), ["anthropic", "antigravity"].includes(l.platform) && l.subscription_type !== "subscription" ? (d(), u("div", $x, [e("label", Vx, r(o(s)("admin.groups.invalidRequestFallback.title")), 1), b(ue, {
            modelValue: l.fallback_group_id_on_invalid_request,
            "onUpdate:modelValue": a[140] || (a[140] = t => l.fallback_group_id_on_invalid_request = t),
            options: L.value,
            placeholder: o(s)("admin.groups.invalidRequestFallback.noFallback")
          }, null, 8, ["modelValue", "options", "placeholder"]), e("p", Px, r(o(s)("admin.groups.invalidRequestFallback.hint")), 1)])) : f("", !0), l.platform === "anthropic" ? (d(), u("div", Rx, [e("div", Ex, [e("label", Ux, r(o(s)("admin.groups.modelRouting.title")), 1), e("div", Sx, [b(V, {
            name: "questionCircle",
            size: "sm",
            "stroke-width": 2,
            class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
          }), e("div", zx, [e("div", Fx, [e("p", Ax, r(o(s)("admin.groups.modelRouting.tooltip")), 1), a[185] || (a[185] = e("div", {
            class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800"
          }, null, -1))])])])]), e("div", Ox, [b(se, {
            modelValue: l.model_routing_enabled,
            "onUpdate:modelValue": a[141] || (a[141] = t => l.model_routing_enabled = t)
          }, null, 8, ["modelValue"]), e("span", Lx, r(l.model_routing_enabled ? o(s)("admin.groups.modelRouting.enabled") : o(s)("admin.groups.modelRouting.disabled")), 1)]), l.model_routing_enabled ? (d(), u("p", qx, r(o(s)("admin.groups.modelRouting.noRulesHint")), 1)) : (d(), u("p", Tx, r(o(s)("admin.groups.modelRouting.disabledHint")), 1)), l.model_routing_enabled ? (d(), u("div", jx, [(d(!0), u(j, null, B(Ge.value, t => {
            var c;
            return d(), u("div", {
              key: ys(t),
              class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600"
            }, [e("div", Dx, [e("div", Ix, [e("div", null, [e("label", Gx, r(o(s)("admin.groups.modelRouting.modelPattern")), 1), h(e("input", {
              "onUpdate:modelValue": m => t.pattern = m,
              type: "text",
              class: "input text-sm",
              placeholder: o(s)("admin.groups.modelRouting.modelPatternPlaceholder")
            }, null, 8, Nx), [[C, t.pattern]])]), e("div", null, [e("label", Hx, r(o(s)("admin.groups.modelRouting.accounts")), 1), t.accounts.length > 0 ? (d(), u("div", Kx, [(d(!0), u(j, null, B(t.accounts, m => (d(), u("span", {
              key: m.id,
              class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
            }, [O(r(m.name) + " ", 1), e("button", {
              type: "button",
              onClick: S => lo(t, m.id, !0),
              class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200"
            }, [b(V, {
              name: "x",
              size: "xs"
            })], 8, Bx)]))), 128))])) : f("", !0), e("div", Zx, [h(e("input", {
              "onUpdate:modelValue": m => Ke.value[He(t)] = m,
              type: "text",
              class: "input text-sm",
              placeholder: o(s)("admin.groups.modelRouting.searchAccountPlaceholder"),
              onInput: m => ro(t, !0),
              onFocus: m => no(t, !0)
            }, null, 40, Wx), [[C, Ke.value[He(t)]]]), Be.value[He(t)] && ((c = Le.value[He(t)]) == null ? void 0 : c.length) > 0 ? (d(), u("div", Xx, [(d(!0), u(j, null, B(Le.value[He(t)], m => (d(), u("button", {
              key: m.id,
              type: "button",
              onClick: S => io(t, m, !0),
              class: re(["w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-dark-700", {
                "opacity-50": t.accounts.some(S => S.id === m.id)
              }]),
              disabled: t.accounts.some(S => S.id === m.id)
            }, [e("span", null, r(m.name), 1), e("span", Qx, "#" + r(m.id), 1)], 10, Yx))), 128))])) : f("", !0)]), e("p", Jx, r(o(s)("admin.groups.modelRouting.accountsHint")), 1)])]), e("button", {
              type: "button",
              onClick: m => Cs(t),
              class: "mt-5 p-1.5 text-gray-400 hover:text-red-500 transition-colors",
              title: o(s)("admin.groups.modelRouting.removeRule")
            }, [b(V, {
              name: "trash",
              size: "sm"
            })], 8, ev)])]);
          }), 128))])) : f("", !0), l.model_routing_enabled ? (d(), u("button", {
            key: 3,
            type: "button",
            onClick: ws,
            class: "mt-3 flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          }, [b(V, {
            name: "plus",
            size: "sm"
          }), O(" " + r(o(s)("admin.groups.modelRouting.addRule")), 1)])) : f("", !0)])) : f("", !0)], 64))], 32)) : f("", !0)]),
          _: 1
        }, 8, ["show", "title"]), b(To, {
          show: Nt.value,
          title: o(s)("admin.groups.deleteGroup"),
          message: As.value,
          "confirm-text": o(s)("common.delete"),
          "cancel-text": o(s)("common.cancel"),
          danger: !0,
          onConfirm: nr,
          onCancel: a[142] || (a[142] = t => Nt.value = !1)
        }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"]), b(To, {
          show: _s.value,
          title: o(s)("admin.groups.openaiLive.unsupportedTitle"),
          message: o(s)("admin.groups.openaiLive.unsupportedMessage"),
          "confirm-text": o(s)("admin.groups.openaiLive.enableAnyway"),
          "cancel-text": o(s)("common.cancel"),
          danger: !0,
          onConfirm: Os,
          onCancel: Ls
        }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"]), b(it, {
          show: ga.value,
          title: o(s)("admin.groups.sortOrder"),
          width: "normal",
          onClose: Sa
        }, {
          footer: ee(() => [e("div", pv, [e("button", {
            onClick: Sa,
            type: "button",
            class: "btn btn-secondary"
          }, r(o(s)("common.cancel")), 1), e("button", {
            onClick: ur,
            disabled: kt.value,
            class: "btn btn-primary"
          }, [kt.value ? (d(), u("svg", mv, [...(a[187] || (a[187] = [e("circle", {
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
          }, null, -1)]))])) : f("", !0), O(" " + r(kt.value ? o(s)("common.saving") : o(s)("common.save")), 1)], 8, cv)])]),
          default: ee(() => [e("div", sv, [e("p", rv, r(o(s)("admin.groups.sortOrderHint")), 1), b(o(Mr), {
            modelValue: mt.value,
            "onUpdate:modelValue": a[143] || (a[143] = t => mt.value = t),
            animation: 200,
            class: "space-y-2"
          }, {
            default: ee(() => [(d(!0), u(j, null, B(mt.value, t => (d(), u("div", {
              key: t.id,
              class: "flex cursor-grab items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md active:cursor-grabbing dark:border-dark-600 dark:bg-dark-700"
            }, [e("div", iv, [b(V, {
              name: "menu",
              size: "md"
            })]), e("div", lv, [e("div", nv, r(t.name), 1), e("div", dv, [e("span", {
              class: re(["inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium", t.platform === "anthropic" ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" : t.platform === "openai" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : t.platform === "antigravity" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : t.platform === "grok" ? "bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100" : t.platform === "kimi" ? "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400" : t.platform === "zhipu" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400" : t.platform === "deepseek" ? "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" : t.platform === "minimax" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400" : t.platform === "opencode_go" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"])
            }, r(o(s)("admin.groups.platforms." + t.platform, o(yt)(t.platform))), 3)])]), e("div", uv, "#" + r(t.id), 1)]))), 128))]),
            _: 1
          }, 8, ["modelValue"])])]),
          _: 1
        }, 8, ["show", "title"]), b(it, {
          show: ya.value,
          title: we.value ? o(s)("admin.groups.compositeRoutes.titleWithGroup", {
            name: we.value.name
          }) : o(s)("admin.groups.compositeRoutes.title"),
          width: "wide",
          onClose: Ro
        }, {
          footer: ee(() => [e("div", y1, [e("button", {
            type: "button",
            class: "btn btn-secondary",
            onClick: Ro
          }, r(o(s)("common.close")), 1)])]),
          default: ee(() => [e("div", _v, [e("section", gv, [e("div", fv, [e("h3", bv, r(o(s)("admin.groups.compositeRoutes.routes")), 1), e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            disabled: wt.value,
            onClick: aa
          }, [b(V, {
            name: "refresh",
            size: "sm",
            class: re(wt.value ? "animate-spin" : "")
          }, null, 8, ["class"])], 8, yv)]), e("div", xv, [wt.value ? (d(), u("div", vv, r(o(s)("common.loading")), 1)) : Bt.value.length === 0 ? (d(), u("div", hv, r(o(s)("admin.groups.compositeRoutes.empty")), 1)) : (d(), u("div", kv, [e("table", wv, [e("thead", Cv, [e("tr", null, [e("th", Mv, r(o(s)("admin.groups.compositeRoutes.publicModel")), 1), e("th", $v, r(o(s)("admin.groups.compositeRoutes.target")), 1), e("th", Vv, r(o(s)("admin.groups.compositeRoutes.scope")), 1), e("th", Pv, r(o(s)("admin.groups.columns.actions")), 1)])]), e("tbody", Rv, [(d(!0), u(j, null, B(Bt.value, t => (d(), u("tr", {
            key: t.id,
            class: re(!t.enabled && "opacity-60")
          }, [e("td", Ev, [e("div", Uv, r(t.public_model), 1), e("div", Sv, [e("span", zv, r(Js(t.match_type)), 1), t.enabled ? f("", !0) : (d(), u("span", Fv, r(o(s)("admin.accounts.status.inactive")), 1))])]), e("td", Av, [e("div", Ov, [b(da, {
            platform: t.target_platform,
            size: "xs"
          }, null, 8, ["platform"]), e("span", null, r(Po(t.target_platform)), 1)]), e("div", Lv, r(t.upstream_model || t.public_model), 1)]), e("td", Tv, [e("div", qv, r(er(t.endpoint)), 1), e("div", jv, r(o(s)("admin.groups.compositeRoutes.priority")) + ": " + r(t.priority), 1)]), e("td", Dv, [e("div", Iv, [e("button", {
            type: "button",
            class: "rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400",
            title: o(s)("common.edit"),
            onClick: c => sr(t)
          }, [b(V, {
            name: "edit",
            size: "sm"
          })], 8, Gv), e("button", {
            type: "button",
            class: "rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
            title: o(s)("common.delete"),
            onClick: c => ir(t)
          }, [b(V, {
            name: "trash",
            size: "sm"
          })], 8, Nv)])])], 2))), 128))])])]))])]), e("section", Hv, [e("form", {
            class: "space-y-3",
            onSubmit: at(rr, ["prevent"])
          }, [e("div", Kv, [e("h3", Bv, r(Ie.value ? o(s)("admin.groups.compositeRoutes.editRoute") : o(s)("admin.groups.compositeRoutes.addRoute")), 1), Ie.value ? (d(), u("button", {
            key: 0,
            type: "button",
            class: "text-xs font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
            onClick: Ut
          }, r(o(s)("common.cancel")), 1)) : f("", !0)]), e("div", null, [e("label", Zv, r(o(s)("admin.groups.compositeRoutes.publicModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[144] || (a[144] = t => G.public_model = t),
            type: "text",
            class: "input",
            required: "",
            placeholder: "openrouter/gpt-5"
          }, null, 512), [[C, G.public_model, void 0, {
            trim: !0
          }]])]), e("div", Wv, [e("div", null, [e("label", Xv, r(o(s)("admin.groups.compositeRoutes.matchType")), 1), b(ue, {
            modelValue: G.match_type,
            "onUpdate:modelValue": a[145] || (a[145] = t => G.match_type = t),
            options: ne.value
          }, null, 8, ["modelValue", "options"])]), e("div", null, [e("label", Yv, r(o(s)("admin.groups.compositeRoutes.endpoint")), 1), b(ue, {
            modelValue: G.endpoint,
            "onUpdate:modelValue": a[146] || (a[146] = t => G.endpoint = t),
            options: I.value
          }, null, 8, ["modelValue", "options"])])]), e("div", Qv, [e("div", null, [e("label", Jv, r(o(s)("admin.groups.compositeRoutes.targetPlatform")), 1), b(ue, {
            modelValue: G.target_platform,
            "onUpdate:modelValue": a[147] || (a[147] = t => G.target_platform = t),
            options: N.value
          }, null, 8, ["modelValue", "options"])]), e("div", null, [e("label", e1, r(o(s)("admin.groups.compositeRoutes.priority")), 1), h(e("input", {
            "onUpdate:modelValue": a[148] || (a[148] = t => G.priority = t),
            type: "number",
            min: "1",
            step: "1",
            class: "input"
          }, null, 512), [[C, G.priority, void 0, {
            number: !0
          }]])])]), e("div", null, [e("label", t1, r(o(s)("admin.groups.compositeRoutes.upstreamModel")), 1), h(e("input", {
            "onUpdate:modelValue": a[149] || (a[149] = t => G.upstream_model = t),
            type: "text",
            class: "input",
            placeholder: "gpt-5"
          }, null, 512), [[C, G.upstream_model, void 0, {
            trim: !0
          }]]), e("p", a1, r(o(s)("admin.groups.compositeRoutes.upstreamModelHint")), 1)]), e("div", null, [e("label", o1, r(o(s)("admin.groups.compositeRoutes.notes")), 1), h(e("textarea", {
            "onUpdate:modelValue": a[150] || (a[150] = t => G.notes = t),
            rows: "2",
            class: "input"
          }, null, 512), [[C, G.notes, void 0, {
            trim: !0
          }]])]), e("div", s1, [e("label", r1, [h(e("input", {
            "onUpdate:modelValue": a[151] || (a[151] = t => G.enabled = t),
            type: "checkbox",
            class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
          }, null, 512), [[ce, G.enabled]]), O(" " + r(o(s)("admin.groups.compositeRoutes.enabled")), 1)]), e("button", {
            type: "submit",
            class: "btn btn-primary",
            disabled: Zt.value
          }, [Zt.value ? f("", !0) : (d(), _e(V, {
            key: 0,
            name: "check",
            size: "sm",
            class: "mr-2"
          })), O(" " + r(Ie.value ? o(s)("common.update") : o(s)("common.create")), 1)], 8, i1)])], 32), e("div", l1, [e("h3", n1, r(o(s)("admin.groups.compositeRoutes.preview")), 1), e("div", d1, [h(e("input", {
            "onUpdate:modelValue": a[152] || (a[152] = t => _t.value = t),
            type: "text",
            class: "input",
            placeholder: "openrouter/gpt-5",
            onKeyup: za(Eo, ["enter"])
          }, null, 544), [[C, _t.value, void 0, {
            trim: !0
          }]]), e("div", u1, [b(ue, {
            modelValue: Wt.value,
            "onUpdate:modelValue": a[153] || (a[153] = t => Wt.value = t),
            options: I.value,
            class: "min-w-0 flex-1"
          }, null, 8, ["modelValue", "options"]), e("button", {
            type: "button",
            class: "btn btn-secondary",
            disabled: xa.value || !_t.value,
            onClick: Eo
          }, [b(V, {
            name: "play",
            size: "sm"
          })], 8, p1)]), Re.value ? (d(), u("div", c1, [e("div", m1, [e("span", {
            class: re(["badge", Re.value.matched ? "badge-success" : "badge-danger"])
          }, r(Re.value.matched ? o(s)("admin.groups.compositeRoutes.matched") : o(s)("admin.groups.compositeRoutes.notMatched")), 3), e("span", _1, r(tr(Re.value.source)), 1)]), Re.value.matched ? (d(), u("div", g1, [e("div", null, r(o(s)("admin.groups.compositeRoutes.targetPlatform")) + ": " + r(Po(Re.value.target_platform)), 1), e("div", f1, r(o(s)("admin.groups.compositeRoutes.upstreamModel")) + ": " + r(Re.value.upstream_model), 1)])) : (d(), u("div", b1, r(Re.value.reason), 1))])) : f("", !0)])])])])]),
          _: 1
        }, 8, ["show", "title"]), b(Xl, {
          group: ve.value,
          onClose: a[154] || (a[154] = t => ve.value = null)
        }, null, 8, ["group"]), b(Ai, {
          show: fa.value,
          group: Wa.value,
          onClose: a[155] || (a[155] = t => fa.value = !1),
          onSuccess: fe
        }, null, 8, ["show", "group"]), b(El, {
          show: ba.value,
          group: Xa.value,
          onClose: a[156] || (a[156] = t => ba.value = !1),
          onSuccess: fe
        }, null, 8, ["show", "group"])]),
        _: 1
      }));
    }
  });
export { K1 as default };
