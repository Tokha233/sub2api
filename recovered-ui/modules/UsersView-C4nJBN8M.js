import { d as ce, w as fe, y as i, l as V, u as t, K as F, A as e, E as a, G as X, r as k, F as q, P as te, D as z, L as H, M as Y, p as ge, a1 as jt, W as ve, B as n, z as oe, c as K, C as ie, a0 as Ys, o as Et, a2 as Xs, a as ss, S as as, V as os, a6 as ea, O as ta, Z as St } from "./vendor-vue-mZacBF33.js";
import { a as _e, m as he, _ as T, s as Z, ao as sa, j as Vt, a$ as Kt, q as De, I as aa } from "./index-BTWvRt85.js";
import { g as oa } from "./usePersistedPageSize-x0WpaIWh.js";
import { u as la } from "./useTableSelection-Da3o4Gym.js";
import { _ as ra } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { T as na } from "./TablePageLayout-DlWhis0a.js";
import { D as ia } from "./DataTable-CubB2AM0.js";
import { P as ua } from "./Pagination-DZro0usr.js";
import { _ as At } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-CCJ_15pR.js";
import { _ as da } from "./EmptyState.vue_vue_type_script_setup_true_lang-DN9SkiJj.js";
import { _ as ls } from "./GroupBadge.vue_vue_type_script_setup_true_lang-BJq8Sd5I.js";
import { S as Ue } from "./Select-Cc9QzODT.js";
import { c as ca } from "./stableObjectKey-DullU5Fx.js";
import { u as pe } from "./vendor-i18n-1r-cM2kS.js";
import { h as Ie } from "./usageCosts-BmMZdH4W.js";
import { _ as rs, u as ns, i as is, a as us, s as ds } from "./useStepUp-CqOyRyHO.js";
import { u as pa } from "./useClipboard-BaJQEai9.js";
import { _ as Qt } from "./Toggle.vue_vue_type_script_setup_true_lang-DRFjkvw7.js";
import { G as ma } from "./GroupOptionItem-DjYE2got.js";
import { _ as qt } from "./PlatformIcon.vue_vue_type_script_setup_true_lang-Drwz3clY.js";
import { _ as ya } from "./UserBalanceHistoryModal.vue_vue_type_script_setup_true_lang-B5vOoRjh.js";
import "./vendor-misc-CMkc2-zc.js"; /* empty css                                                                  */
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
import "./peak-rate-qZGUWdry.js";
import "./totp-DiAkU1v-.js";
const ga = -1,
  fa = -2,
  ba = -3,
  va = -4;
function ha(w, u) {
  const d = [],
    I = [],
    l = [],
    G = [];
  for (const A of w) {
    const O = {
      value: A.id,
      label: A.name
    };
    A.status !== "active" ? G.push(O) : A.subscription_type === "subscription" ? l.push(O) : A.is_exclusive ? d.push(O) : I.push(O);
  }
  const b = [{
      value: null,
      label: u.all
    }],
    m = [[u.exclusive, ga, d], [u.public, fa, I], [u.subscription, ba, l], [u.disabled, va, G]];
  for (const [A, O, y] of m) y.length !== 0 && (b.push({
    value: O,
    label: A,
    kind: "group",
    disabled: !0
  }), b.push(...y));
  return b;
}
const _a = {
    class: "space-y-4"
  },
  xa = {
    class: "flex items-center justify-between"
  },
  ka = {
    class: "text-sm text-gray-500 dark:text-dark-400"
  },
  wa = {
    key: 0,
    class: "flex justify-center py-12"
  },
  $a = {
    key: 1,
    class: "py-12 text-center"
  },
  Ca = {
    class: "mt-2 text-sm text-gray-500 dark:text-dark-400"
  },
  Sa = {
    class: "text-xs text-gray-400 dark:text-dark-500"
  },
  Ua = {
    key: 2,
    class: "max-h-96 space-y-2 overflow-y-auto"
  },
  Aa = ["title"],
  Ea = {
    class: "min-w-0 flex-1"
  },
  Va = {
    class: "flex items-center gap-2"
  },
  Ma = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  za = {
    class: "rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs text-gray-500 dark:bg-dark-700 dark:text-dark-400"
  },
  Oa = {
    key: 0,
    class: "badge badge-danger text-xs"
  },
  Ga = {
    key: 1,
    class: "badge badge-gray text-xs"
  },
  Ia = {
    class: "mt-0.5 flex items-center gap-2 text-xs text-gray-500 dark:text-dark-400"
  },
  Ra = {
    class: "badge badge-gray"
  },
  La = {
    key: 0,
    class: "truncate"
  },
  Na = {
    class: "flex items-center gap-1"
  },
  Da = ["onClick", "title"],
  Ba = ["onClick", "title"],
  Fa = {
    class: "flex justify-end"
  },
  Pa = {
    class: "input-label"
  },
  Ta = ["placeholder", "disabled"],
  Ha = {
    class: "input-hint"
  },
  ja = {
    class: "input-label"
  },
  Ka = ["placeholder"],
  Qa = {
    class: "input-label"
  },
  qa = {
    key: 0,
    class: "space-y-2"
  },
  Za = {
    class: "input-label"
  },
  Ja = ["onUpdate:modelValue", "placeholder"],
  Wa = ["onUpdate:modelValue", "placeholder"],
  Ya = ["onClick"],
  Xa = {
    class: "input-label"
  },
  eo = ["placeholder"],
  to = {
    class: "input-label"
  },
  so = ["placeholder"],
  ao = {
    class: "flex items-center gap-6"
  },
  oo = {
    class: "flex items-center gap-2"
  },
  lo = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  ro = {
    class: "flex items-center gap-2"
  },
  no = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  io = {
    class: "flex justify-end gap-3"
  },
  uo = ["disabled"],
  co = {
    key: 0,
    class: "-ml-1 mr-2 h-4 w-4 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  po = ce({
    __name: "UserAttributesConfigModal",
    props: {
      show: {
        type: Boolean
      }
    },
    emits: ["close"],
    setup(w, {
      emit: u
    }) {
      const {
          t: d
        } = pe(),
        I = _e(),
        l = w,
        G = u,
        b = ["text", "textarea", "number", "email", "url", "date", "select", "multi_select"],
        m = k(!1),
        A = k(!1),
        O = k([]),
        y = k(!1),
        x = k(!1),
        h = k(null),
        g = k(null),
        B = ca("user-attr-option"),
        c = ge({
          key: "",
          name: "",
          type: "text",
          description: "",
          placeholder: "",
          required: !1,
          enabled: !0,
          options: []
        }),
        U = async () => {
          var v, f;
          m.value = !0;
          try {
            O.value = await Z.userAttributes.listDefinitions();
          } catch (R) {
            I.showError(((f = (v = R.response) == null ? void 0 : v.data) == null ? void 0 : f.detail) || d("admin.users.attributes.failedToLoad"));
          } finally {
            m.value = !1;
          }
        },
        J = () => {
          h.value = null, c.key = "", c.name = "", c.type = "text", c.description = "", c.placeholder = "", c.required = !1, c.enabled = !0, c.options = [], y.value = !0;
        },
        D = v => {
          h.value = v, c.key = v.key, c.name = v.name, c.type = v.type, c.description = v.description || "", c.placeholder = v.placeholder || "", c.required = v.required, c.enabled = v.enabled, c.options = v.options ? v.options.map(f => ({
            ...f
          })) : [], y.value = !0;
        },
        Q = () => {
          y.value = !1, h.value = null;
        },
        j = () => {
          c.options.push({
            value: "",
            label: ""
          });
        },
        E = v => {
          c.options.splice(v, 1);
        },
        L = async () => {
          var v, f;
          if (!c.key.trim()) {
            I.showError(d("admin.users.attributes.keyRequired"));
            return;
          }
          if (!c.name.trim()) {
            I.showError(d("admin.users.attributes.nameRequired"));
            return;
          }
          if ((c.type === "select" || c.type === "multi_select") && c.options.length === 0) {
            I.showError(d("admin.users.attributes.optionsRequired"));
            return;
          }
          A.value = !0;
          try {
            const R = {
              key: c.key,
              name: c.name,
              type: c.type,
              description: c.description,
              placeholder: c.placeholder,
              required: c.required,
              enabled: c.enabled,
              options: c.type === "select" || c.type === "multi_select" ? c.options : void 0
            };
            h.value ? (await Z.userAttributes.updateDefinition(h.value.id, R), I.showSuccess(d("admin.users.attributes.updated"))) : (await Z.userAttributes.createDefinition(R), I.showSuccess(d("admin.users.attributes.created"))), Q(), U();
          } catch (R) {
            const C = h.value ? d("admin.users.attributes.failedToUpdate") : d("admin.users.attributes.failedToCreate");
            I.showError(((f = (v = R.response) == null ? void 0 : v.data) == null ? void 0 : f.detail) || C);
          } finally {
            A.value = !1;
          }
        },
        _ = v => {
          g.value = v, x.value = !0;
        },
        $ = async () => {
          var v, f;
          if (g.value) try {
            await Z.userAttributes.deleteDefinition(g.value.id), I.showSuccess(d("admin.users.attributes.deleted")), x.value = !1, g.value = null, U();
          } catch (R) {
            I.showError(((f = (v = R.response) == null ? void 0 : v.data) == null ? void 0 : f.detail) || d("admin.users.attributes.failedToDelete"));
          }
        };
      return fe(() => l.show, v => {
        v && U();
      }), (v, f) => {
        var R;
        return n(), i(q, null, [V(he, {
          show: w.show,
          title: t(d)("admin.users.attributes.title"),
          width: "wide",
          onClose: f[1] || (f[1] = C => G("close"))
        }, {
          footer: F(() => [e("div", Fa, [e("button", {
            onClick: f[0] || (f[0] = C => G("close")),
            class: "btn btn-secondary"
          }, a(t(d)("common.close")), 1)])]),
          default: F(() => [e("div", _a, [e("div", xa, [e("p", ka, a(t(d)("admin.users.attributes.description")), 1), e("button", {
            onClick: J,
            class: "btn btn-primary btn-sm"
          }, [V(T, {
            name: "plus",
            size: "sm",
            class: "mr-1.5",
            "stroke-width": 2
          }), X(" " + a(t(d)("admin.users.attributes.addAttribute")), 1)])]), m.value ? (n(), i("div", wa, [...(f[10] || (f[10] = [e("svg", {
            class: "h-8 w-8 animate-spin text-primary-500",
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
          })], -1)]))])) : O.value.length === 0 ? (n(), i("div", $a, [f[11] || (f[11] = e("svg", {
            class: "mx-auto h-12 w-12 text-gray-400",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            "stroke-width": "1"
          }, [e("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            d: "M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z"
          }), e("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            d: "M6 6h.008v.008H6V6z"
          })], -1)), e("p", Ca, a(t(d)("admin.users.attributes.noAttributes")), 1), e("p", Sa, a(t(d)("admin.users.attributes.noAttributesHint")), 1)])) : (n(), i("div", Ua, [(n(!0), i(q, null, te(O.value, C => (n(), i("div", {
            key: C.id,
            class: "flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 dark:border-dark-600 dark:bg-dark-800"
          }, [e("div", {
            class: "cursor-move text-gray-400 hover:text-gray-600 dark:hover:text-gray-300",
            title: t(d)("admin.users.attributes.dragToReorder")
          }, [V(T, {
            name: "menu",
            size: "md"
          })], 8, Aa), e("div", Ea, [e("div", Va, [e("span", Ma, a(C.name), 1), e("span", za, a(C.key), 1), C.required ? (n(), i("span", Oa, a(t(d)("admin.users.attributes.required")), 1)) : z("", !0), C.enabled ? z("", !0) : (n(), i("span", Ga, a(t(d)("common.disabled")), 1))]), e("div", Ia, [e("span", Ra, a(t(d)(`admin.users.attributes.types.${C.type}`)), 1), C.description ? (n(), i("span", La, a(C.description), 1)) : z("", !0)])]), e("div", Na, [e("button", {
            onClick: W => D(C),
            class: "rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400",
            title: t(d)("common.edit")
          }, [V(T, {
            name: "edit",
            size: "sm"
          })], 8, Da), e("button", {
            onClick: W => _(C),
            class: "rounded-lg p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
            title: t(d)("common.delete")
          }, [V(T, {
            name: "trash",
            size: "sm"
          })], 8, Ba)])]))), 128))]))])]),
          _: 1
        }, 8, ["show", "title"]), V(he, {
          show: y.value,
          title: h.value ? t(d)("admin.users.attributes.editAttribute") : t(d)("admin.users.attributes.addAttribute"),
          width: "normal",
          onClose: Q
        }, {
          footer: F(() => [e("div", io, [e("button", {
            onClick: Q,
            type: "button",
            class: "btn btn-secondary"
          }, a(t(d)("common.cancel")), 1), e("button", {
            type: "submit",
            form: "attribute-form",
            disabled: A.value,
            class: "btn btn-primary"
          }, [A.value ? (n(), i("svg", co, [...(f[12] || (f[12] = [e("circle", {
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
          }, null, -1)]))])) : z("", !0), X(" " + a(A.value ? t(d)("common.saving") : h.value ? t(d)("common.update") : t(d)("common.create")), 1)], 8, uo)])]),
          default: F(() => [e("form", {
            id: "attribute-form",
            onSubmit: ve(L, ["prevent"]),
            class: "space-y-4"
          }, [e("div", null, [e("label", Pa, a(t(d)("admin.users.attributes.key")), 1), H(e("input", {
            "onUpdate:modelValue": f[2] || (f[2] = C => c.key = C),
            type: "text",
            required: "",
            pattern: "^[a-zA-Z][a-zA-Z0-9_]*$",
            class: "input font-mono",
            placeholder: t(d)("admin.users.attributes.keyHint"),
            disabled: !!h.value
          }, null, 8, Ta), [[Y, c.key]]), e("p", Ha, a(t(d)("admin.users.attributes.keyHint")), 1)]), e("div", null, [e("label", ja, a(t(d)("admin.users.attributes.name")), 1), H(e("input", {
            "onUpdate:modelValue": f[3] || (f[3] = C => c.name = C),
            type: "text",
            required: "",
            class: "input",
            placeholder: t(d)("admin.users.attributes.nameHint")
          }, null, 8, Ka), [[Y, c.name]])]), e("div", null, [e("label", Qa, a(t(d)("admin.users.attributes.type")), 1), V(Ue, {
            modelValue: c.type,
            "onUpdate:modelValue": f[4] || (f[4] = C => c.type = C),
            options: b.map(C => ({
              value: C,
              label: t(d)(`admin.users.attributes.types.${C}`)
            }))
          }, null, 8, ["modelValue", "options"])]), c.type === "select" || c.type === "multi_select" ? (n(), i("div", qa, [e("label", Za, a(t(d)("admin.users.attributes.options")), 1), (n(!0), i(q, null, te(c.options, (C, W) => (n(), i("div", {
            key: t(B)(C),
            class: "flex items-center gap-2"
          }, [H(e("input", {
            "onUpdate:modelValue": N => C.value = N,
            type: "text",
            class: "input flex-1 font-mono text-sm",
            placeholder: t(d)("admin.users.attributes.optionValue"),
            required: ""
          }, null, 8, Ja), [[Y, C.value]]), H(e("input", {
            "onUpdate:modelValue": N => C.label = N,
            type: "text",
            class: "input flex-1 text-sm",
            placeholder: t(d)("admin.users.attributes.optionLabel"),
            required: ""
          }, null, 8, Wa), [[Y, C.label]]), e("button", {
            type: "button",
            onClick: N => E(W),
            class: "rounded-lg p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
          }, [V(T, {
            name: "x",
            size: "sm",
            "stroke-width": 2
          })], 8, Ya)]))), 128)), e("button", {
            type: "button",
            onClick: j,
            class: "btn btn-secondary btn-sm"
          }, [V(T, {
            name: "plus",
            size: "sm",
            class: "mr-1",
            "stroke-width": 2
          }), X(" " + a(t(d)("admin.users.attributes.addOption")), 1)])])) : z("", !0), e("div", null, [e("label", Xa, a(t(d)("admin.users.attributes.fieldDescription")), 1), H(e("input", {
            "onUpdate:modelValue": f[5] || (f[5] = C => c.description = C),
            type: "text",
            class: "input",
            placeholder: t(d)("admin.users.attributes.fieldDescriptionHint")
          }, null, 8, eo), [[Y, c.description]])]), e("div", null, [e("label", to, a(t(d)("admin.users.attributes.placeholder")), 1), H(e("input", {
            "onUpdate:modelValue": f[6] || (f[6] = C => c.placeholder = C),
            type: "text",
            class: "input",
            placeholder: t(d)("admin.users.attributes.placeholderHint")
          }, null, 8, so), [[Y, c.placeholder]])]), e("div", ao, [e("label", oo, [H(e("input", {
            "onUpdate:modelValue": f[7] || (f[7] = C => c.required = C),
            type: "checkbox",
            class: "h-4 w-4 rounded border-gray-300 text-primary-600"
          }, null, 512), [[jt, c.required]]), e("span", lo, a(t(d)("admin.users.attributes.required")), 1)]), e("label", ro, [H(e("input", {
            "onUpdate:modelValue": f[8] || (f[8] = C => c.enabled = C),
            type: "checkbox",
            class: "h-4 w-4 rounded border-gray-300 text-primary-600"
          }, null, 512), [[jt, c.enabled]]), e("span", no, a(t(d)("admin.users.attributes.enabled")), 1)])])], 32)]),
          _: 1
        }, 8, ["show", "title"]), V(At, {
          show: x.value,
          title: t(d)("admin.users.attributes.deleteAttribute"),
          message: t(d)("admin.users.attributes.deleteConfirm", {
            name: (R = g.value) == null ? void 0 : R.name
          }),
          "confirm-text": t(d)("common.delete"),
          "cancel-text": t(d)("common.cancel"),
          danger: !0,
          onConfirm: $,
          onCancel: f[9] || (f[9] = C => x.value = !1)
        }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"])], 64);
      };
    }
  }),
  mo = {
    class: "flex items-center"
  },
  yo = {
    class: "font-mono"
  },
  go = {
    class: "font-mono"
  },
  fo = ce({
    __name: "UserConcurrencyCell",
    props: {
      current: {},
      max: {}
    },
    setup(w) {
      const u = w,
        d = K(() => {
          const {
            current: I,
            max: l
          } = u;
          return I >= l && l > 0 ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : I > 0 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400";
        });
      return (I, l) => (n(), i("div", mo, [e("span", {
        class: oe(["inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium", d.value])
      }, [l[0] || (l[0] = e("svg", {
        class: "h-3 w-3",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [e("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
      })], -1)), e("span", yo, a(w.current), 1), l[1] || (l[1] = e("span", {
        class: "text-gray-400 dark:text-gray-500"
      }, "/", -1)), e("span", go, a(w.max), 1)], 2)]));
    }
  }),
  bo = {
    class: "group/usage relative text-sm"
  },
  vo = {
    class: "flex items-center gap-1.5"
  },
  ho = {
    class: "text-gray-500 dark:text-gray-400"
  },
  _o = {
    class: "text-right font-medium text-gray-900 dark:text-white"
  },
  xo = ["title"],
  ko = ["title"],
  wo = {
    class: "mt-0.5 flex items-center gap-1.5"
  },
  $o = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Co = {
    class: "text-right font-medium text-gray-900 dark:text-white"
  },
  So = ["title"],
  Uo = ["title"],
  Ao = {
    key: 0,
    class: "pointer-events-none absolute left-full top-0 z-50 ml-2 min-w-[220px] whitespace-nowrap rounded-md bg-gray-900 px-3 py-2 text-xs text-white opacity-0 shadow-xl transition-opacity duration-100 group-hover/usage:opacity-100 dark:bg-dark-600"
  },
  Eo = {
    class: "mb-1.5 flex items-center justify-between gap-3 border-b border-white/10 pb-1 text-[11px] opacity-80"
  },
  Vo = {
    class: "font-mono"
  },
  Mo = {
    class: "capitalize"
  },
  zo = {
    class: "font-mono"
  },
  Oo = ["title"],
  Go = ["title"],
  Xe = 1e-4,
  Io = ce({
    __name: "PlatformUsageBreakdown",
    props: {
      today: {},
      total: {},
      todayIncludingZeroOutput: {},
      totalIncludingZeroOutput: {},
      byPlatform: {}
    },
    setup(w) {
      const u = w,
        {
          t: d
        } = pe(),
        I = K(() => {
          const A = [...(u.byPlatform ?? [])].sort((Q, j) => j.total_actual_cost - Q.total_actual_cost).map(Q => ({
              ...Q
            })),
            O = A.reduce((Q, j) => Q + j.total_actual_cost, 0),
            y = A.reduce((Q, j) => Q + j.today_actual_cost, 0),
            x = A.reduce((Q, j) => Q + (j.total_actual_cost_including_zero_output ?? j.total_actual_cost), 0),
            h = A.reduce((Q, j) => Q + (j.today_actual_cost_including_zero_output ?? j.today_actual_cost), 0),
            g = Math.max(0, u.total - O),
            B = Math.max(0, u.today - y),
            c = u.totalIncludingZeroOutput ?? u.total,
            U = u.todayIncludingZeroOutput ?? u.today,
            J = Math.max(0, c - x),
            D = Math.max(0, U - h);
          return (g > Xe || B > Xe || J > Xe || D > Xe) && A.push({
            platform: "__other__",
            today_actual_cost: B,
            total_actual_cost: g,
            ...(u.todayIncludingZeroOutput != null ? {
              today_actual_cost_including_zero_output: D
            } : {}),
            ...(u.totalIncludingZeroOutput != null ? {
              total_actual_cost_including_zero_output: J
            } : {}),
            isOther: !0
          }), A;
        }),
        l = K(() => I.value.length > 0),
        G = {
          anthropic: "Claude",
          openai: "OpenAI",
          gemini: "Gemini",
          antigravity: "Antigravity",
          grok: "Grok",
          kimi: "Kimi",
          zhipu: "Zhipu GLM",
          deepseek: "DeepSeek",
          minimax: "MiniMax"
        };
      function b(m) {
        return G[m] ?? m;
      }
      return (m, A) => {
        var O, y;
        return n(), i("div", bo, [e("div", vo, [e("span", ho, a(t(d)("admin.users.today")) + ":", 1), e("span", _o, [e("span", {
          class: "block",
          title: t(d)("usage.excludingZeroOutput")
        }, a(t(d)("usage.excludingZeroOutput")) + " $" + a(w.today.toFixed(4)), 9, xo), t(Ie)(w.today, w.todayIncludingZeroOutput) ? (n(), i("span", {
          key: 0,
          class: "block text-[10px] font-normal text-gray-400 dark:text-gray-500",
          title: t(d)("usage.includingZeroOutput")
        }, a(t(d)("usage.includingZeroOutput")) + " $" + a((O = w.todayIncludingZeroOutput) == null ? void 0 : O.toFixed(4)), 9, ko)) : z("", !0)]), l.value ? (n(), ie(T, {
          key: 0,
          name: "infoCircle",
          size: "xs",
          class: "text-gray-400 dark:text-gray-500"
        })) : z("", !0)]), e("div", wo, [e("span", $o, a(t(d)("admin.users.total")) + ":", 1), e("span", Co, [e("span", {
          class: "block",
          title: t(d)("usage.excludingZeroOutput")
        }, a(t(d)("usage.excludingZeroOutput")) + " $" + a(w.total.toFixed(4)), 9, So), t(Ie)(w.total, w.totalIncludingZeroOutput) ? (n(), i("span", {
          key: 0,
          class: "block text-[10px] font-normal text-gray-400 dark:text-gray-500",
          title: t(d)("usage.includingZeroOutput")
        }, a(t(d)("usage.includingZeroOutput")) + " $" + a((y = w.totalIncludingZeroOutput) == null ? void 0 : y.toFixed(4)), 9, Uo)) : z("", !0)])]), l.value ? (n(), i("div", Ao, [e("div", Eo, [e("span", null, a(t(d)("admin.users.platformBreakdown")), 1), e("span", Vo, a(t(d)("admin.users.today")) + " / " + a(t(d)("admin.users.total")), 1)]), (n(!0), i(q, null, te(I.value, x => (n(), i("div", {
          key: x.platform,
          class: oe(["flex items-center justify-between gap-3 py-0.5", {
            "opacity-70 italic": x.isOther
          }])
        }, [e("span", Mo, a(x.isOther ? t(d)("admin.users.platformOther") : b(x.platform)), 1), e("span", zo, [e("span", {
          class: "block",
          title: t(d)("usage.excludingZeroOutput")
        }, [X(a(t(d)("usage.excludingZeroOutput")) + " $" + a(x.today_actual_cost.toFixed(4)) + " ", 1), A[0] || (A[0] = e("span", {
          class: "opacity-50"
        }, "/", -1)), X(" $" + a(x.total_actual_cost.toFixed(4)), 1)], 8, Oo), t(Ie)(x.today_actual_cost, x.today_actual_cost_including_zero_output) || t(Ie)(x.total_actual_cost, x.total_actual_cost_including_zero_output) ? (n(), i("span", {
          key: 0,
          class: "block text-[10px] text-gray-300",
          title: t(d)("usage.includingZeroOutput")
        }, [X(a(t(d)("usage.includingZeroOutput")) + " $" + a((x.today_actual_cost_including_zero_output ?? x.today_actual_cost).toFixed(4)) + " ", 1), A[1] || (A[1] = e("span", {
          class: "opacity-50"
        }, "/", -1)), X(" $" + a((x.total_actual_cost_including_zero_output ?? x.total_actual_cost).toFixed(4)), 1)], 8, Go)) : z("", !0)])], 2))), 128))])) : z("", !0)]);
      };
    }
  }),
  Ro = {
    key: 0,
    class: "text-sm"
  },
  Lo = {
    class: "flex items-center gap-1.5"
  },
  No = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Do = {
    class: "text-right font-medium text-gray-900 dark:text-white"
  },
  Bo = ["title"],
  Fo = ["title"],
  Po = {
    class: "mt-0.5 flex items-center gap-1.5"
  },
  To = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Ho = {
    class: "text-right font-medium text-gray-900 dark:text-white"
  },
  jo = ["title"],
  Ko = ["title"],
  Qo = {
    key: 1,
    class: "text-sm text-gray-400 dark:text-gray-500"
  },
  et = ce({
    __name: "PlatformCostCell",
    props: {
      usage: {}
    },
    setup(w) {
      const {
        t: u
      } = pe();
      return (d, I) => {
        var l, G;
        return w.usage ? (n(), i("div", Ro, [e("div", Lo, [e("span", No, a(t(u)("admin.users.today")) + ":", 1), e("span", Do, [e("span", {
          class: "block",
          title: t(u)("usage.excludingZeroOutput")
        }, a(t(u)("usage.excludingZeroOutput")) + " $" + a(w.usage.today_actual_cost.toFixed(4)), 9, Bo), t(Ie)(w.usage.today_actual_cost, w.usage.today_actual_cost_including_zero_output) ? (n(), i("span", {
          key: 0,
          class: "block text-[10px] font-normal text-gray-400 dark:text-gray-500",
          title: t(u)("usage.includingZeroOutput")
        }, a(t(u)("usage.includingZeroOutput")) + " $" + a((l = w.usage.today_actual_cost_including_zero_output) == null ? void 0 : l.toFixed(4)), 9, Fo)) : z("", !0)])]), e("div", Po, [e("span", To, a(t(u)("admin.users.total")) + ":", 1), e("span", Ho, [e("span", {
          class: "block",
          title: t(u)("usage.excludingZeroOutput")
        }, a(t(u)("usage.excludingZeroOutput")) + " $" + a(w.usage.total_actual_cost.toFixed(4)), 9, jo), t(Ie)(w.usage.total_actual_cost, w.usage.total_actual_cost_including_zero_output) ? (n(), i("span", {
          key: 0,
          class: "block text-[10px] font-normal text-gray-400 dark:text-gray-500",
          title: t(u)("usage.includingZeroOutput")
        }, a(t(u)("usage.includingZeroOutput")) + " $" + a((G = w.usage.total_actual_cost_including_zero_output) == null ? void 0 : G.toFixed(4)), 9, Ko)) : z("", !0)])])])) : (n(), i("span", Qo, "—"));
      };
    }
  }),
  qo = {
    key: 0,
    class: "text-xs text-gray-400 dark:text-gray-500"
  },
  Zo = {
    key: 1,
    class: "text-xs text-gray-400 dark:text-gray-500"
  },
  Jo = {
    key: 2,
    class: "space-y-0.5 text-xs"
  },
  Wo = {
    class: "w-20 shrink-0 font-mono text-gray-700 dark:text-gray-300"
  },
  Yo = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Xo = {
    class: "text-gray-900 dark:text-white"
  },
  el = {
    class: "text-gray-500 dark:text-gray-400"
  },
  tl = {
    class: "text-gray-900 dark:text-white"
  },
  sl = {
    class: "text-gray-500 dark:text-gray-400"
  },
  al = {
    class: "text-gray-900 dark:text-white"
  },
  ol = ce({
    __name: "UserPlatformQuotaCell",
    props: {
      quotas: {}
    },
    setup(w) {
      const u = w,
        {
          t: d
        } = pe();
      function I(m) {
        const A = sa().indexOf(m);
        return A === -1 ? Number.MAX_SAFE_INTEGER : A;
      }
      const l = K(() => u.quotas ? u.quotas.filter(m => m.daily_limit_usd != null || m.weekly_limit_usd != null || m.monthly_limit_usd != null).slice().sort((m, A) => I(m.platform) - I(A.platform)) : []);
      function G(m) {
        return m == null || Number.isNaN(m) ? "0" : String(Math.round(m * 100) / 100);
      }
      function b(m) {
        return m == null ? "—" : G(m);
      }
      return (m, A) => u.quotas === void 0 ? (n(), i("span", qo, "…")) : l.value.length === 0 ? (n(), i("span", Zo, a(t(d)("admin.users.platformQuota.cellNotConfigured")), 1)) : (n(), i("div", Jo, [(n(!0), i(q, null, te(l.value, O => (n(), i("div", {
        key: O.platform,
        class: "flex items-center gap-2 whitespace-nowrap"
      }, [e("span", Wo, a(O.platform), 1), e("span", Yo, [X(a(t(d)("admin.users.platformQuota.windowDaily")) + " ", 1), e("span", Xo, a(G(O.daily_usage_usd)) + "/" + a(b(O.daily_limit_usd)), 1)]), e("span", el, [X(a(t(d)("admin.users.platformQuota.windowWeekly")) + " ", 1), e("span", tl, a(G(O.weekly_usage_usd)) + "/" + a(b(O.weekly_limit_usd)), 1)]), e("span", sl, [X(a(t(d)("admin.users.platformQuota.windowMonthly")) + " ", 1), e("span", al, a(G(O.monthly_usage_usd)) + "/" + a(b(O.monthly_limit_usd)), 1)])]))), 128))]));
    }
  }),
  ll = {
    class: "input-label"
  },
  rl = ["placeholder"],
  nl = {
    class: "input-label"
  },
  il = {
    class: "flex gap-2"
  },
  ul = {
    class: "relative flex-1"
  },
  dl = ["placeholder"],
  cl = {
    class: "input-label"
  },
  pl = ["placeholder"],
  ml = {
    class: "input-label"
  },
  yl = {
    value: "user"
  },
  gl = {
    value: "admin"
  },
  fl = {
    class: "grid grid-cols-1 sm:grid-cols-2 gap-4"
  },
  bl = {
    class: "input-label"
  },
  vl = {
    class: "input-label"
  },
  hl = {
    class: "input-label"
  },
  _l = ["placeholder"],
  xl = {
    class: "input-hint"
  },
  kl = {
    class: "flex justify-end gap-3"
  },
  wl = ["disabled"],
  $l = ce({
    __name: "UserCreateModal",
    props: {
      show: {
        type: Boolean
      }
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = ge({
          email: "",
          password: "",
          username: "",
          notes: "",
          role: "user",
          balance: "",
          concurrency: 1,
          rpm_limit: 0
        }),
        m = ns(),
        A = k(!1),
        O = async () => {
          if (!A.value) {
            A.value = !0;
            try {
              const {
                  balance: x,
                  ...h
                } = {
                  ...b
                },
                g = String(x).trim(),
                B = {
                  ...h
                };
              g !== "" && (B.balance = Number(g)), await m.run(() => Z.users.create(B)), G.showSuccess(l("admin.users.userCreated")), I("success"), I("close");
            } catch (x) {
              is(x) || (us(x) ? G.showError(ds(x) === "STEP_UP_ADMIN_API_KEY_FORBIDDEN" ? l("stepUp.adminApiKeyForbidden") : l("stepUp.notEnabled")) : G.showError((x == null ? void 0 : x.message) || l("admin.users.failedToCreate")));
            } finally {
              A.value = !1;
            }
          }
        };
      fe(() => d.show, x => {
        x && Object.assign(b, {
          email: "",
          password: "",
          username: "",
          notes: "",
          role: "user",
          balance: "",
          concurrency: 1,
          rpm_limit: 0
        });
      });
      const y = () => {
        const x = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*";
        let h = "";
        for (let g = 0; g < 16; g++) h += x.charAt(Math.floor(Math.random() * x.length));
        b.password = h;
      };
      return (x, h) => (n(), i(q, null, [V(he, {
        show: w.show,
        title: t(l)("admin.users.createUser"),
        width: "normal",
        onClose: h[8] || (h[8] = g => x.$emit("close"))
      }, {
        footer: F(() => [e("div", kl, [e("button", {
          onClick: h[7] || (h[7] = g => x.$emit("close")),
          type: "button",
          class: "btn btn-secondary"
        }, a(t(l)("common.cancel")), 1), e("button", {
          type: "submit",
          form: "create-user-form",
          disabled: A.value,
          class: "btn btn-primary"
        }, a(A.value ? t(l)("admin.users.creating") : t(l)("common.create")), 9, wl)])]),
        default: F(() => [e("form", {
          id: "create-user-form",
          onSubmit: ve(O, ["prevent"]),
          class: "space-y-5"
        }, [e("div", null, [e("label", ll, a(t(l)("admin.users.email")), 1), H(e("input", {
          "onUpdate:modelValue": h[0] || (h[0] = g => b.email = g),
          type: "email",
          required: "",
          class: "input",
          placeholder: t(l)("admin.users.enterEmail")
        }, null, 8, rl), [[Y, b.email]])]), e("div", null, [e("label", nl, a(t(l)("admin.users.password")), 1), e("div", il, [e("div", ul, [H(e("input", {
          "onUpdate:modelValue": h[1] || (h[1] = g => b.password = g),
          type: "text",
          required: "",
          class: "input pr-10",
          placeholder: t(l)("admin.users.enterPassword")
        }, null, 8, dl), [[Y, b.password]])]), e("button", {
          type: "button",
          onClick: y,
          class: "btn btn-secondary px-3"
        }, [V(T, {
          name: "refresh",
          size: "md"
        })])])]), e("div", null, [e("label", cl, a(t(l)("admin.users.username")), 1), H(e("input", {
          "onUpdate:modelValue": h[2] || (h[2] = g => b.username = g),
          type: "text",
          class: "input",
          placeholder: t(l)("admin.users.enterUsername")
        }, null, 8, pl), [[Y, b.username]])]), e("div", null, [e("label", ml, a(t(l)("admin.users.form.roleLabel")), 1), H(e("select", {
          "onUpdate:modelValue": h[3] || (h[3] = g => b.role = g),
          class: "input"
        }, [e("option", yl, a(t(l)("admin.users.roles.user")), 1), e("option", gl, a(t(l)("admin.users.roles.admin")), 1)], 512), [[Ys, b.role]])]), e("div", fl, [e("div", null, [e("label", bl, a(t(l)("admin.users.columns.balance")), 1), H(e("input", {
          "onUpdate:modelValue": h[4] || (h[4] = g => b.balance = g),
          type: "number",
          step: "any",
          class: "input"
        }, null, 512), [[Y, b.balance]])]), e("div", null, [e("label", vl, a(t(l)("admin.users.columns.concurrency")), 1), H(e("input", {
          "onUpdate:modelValue": h[5] || (h[5] = g => b.concurrency = g),
          type: "number",
          class: "input"
        }, null, 512), [[Y, b.concurrency, void 0, {
          number: !0
        }]])])]), e("div", null, [e("label", hl, a(t(l)("admin.users.form.rpmLimit")), 1), H(e("input", {
          "onUpdate:modelValue": h[6] || (h[6] = g => b.rpm_limit = g),
          type: "number",
          min: "0",
          step: "1",
          class: "input",
          placeholder: t(l)("admin.users.form.rpmLimitPlaceholder")
        }, null, 8, _l), [[Y, b.rpm_limit, void 0, {
          number: !0
        }]]), e("p", xl, a(t(l)("admin.users.form.rpmLimitHint")), 1)])], 32)]),
        _: 1
      }, 8, ["show", "title"]), V(rs, {
        controller: t(m)
      }, null, 8, ["controller"])], 64));
    }
  }),
  Cl = {
    key: 0,
    class: "space-y-4"
  },
  Sl = {
    class: "input-label"
  },
  Ul = {
    key: 0,
    class: "text-red-500"
  },
  Al = ["onUpdate:modelValue", "type", "required", "placeholder"],
  El = ["value", "required", "placeholder", "min", "max", "onInput"],
  Vl = ["onUpdate:modelValue", "required"],
  Ml = ["onUpdate:modelValue", "required", "placeholder"],
  zl = {
    key: 5,
    class: "space-y-2"
  },
  Ol = ["value", "checked", "onChange"],
  Gl = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  Il = {
    key: 6,
    class: "input-hint"
  },
  Rl = {
    key: 1,
    class: "flex justify-center py-4"
  },
  Ll = ce({
    __name: "UserAttributeForm",
    props: {
      userId: {},
      modelValue: {}
    },
    emits: ["update:modelValue"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        l = k(!1),
        G = k([]),
        b = k({});
      let m = 0;
      const A = async () => {
          l.value = !0;
          try {
            G.value = await Z.userAttributes.listEnabledDefinitions();
          } catch (g) {
            console.error("Failed to load attributes:", g);
          } finally {
            l.value = !1;
          }
        },
        O = async () => {
          if (!d.userId) return;
          const g = ++m;
          try {
            const B = await Z.userAttributes.getUserAttributeValues(d.userId);
            if (g !== m) return;
            const c = {};
            B.forEach(U => {
              c[U.attribute_id] = U.value;
            }), b.value = {
              ...c
            }, I("update:modelValue", b.value);
          } catch (B) {
            console.error("Failed to load user attribute values:", B);
          }
        },
        y = () => {
          I("update:modelValue", {
            ...b.value
          });
        },
        x = (g, B) => {
          const c = b.value[g];
          if (!c) return !1;
          try {
            const U = JSON.parse(c);
            return Array.isArray(U) && U.includes(B);
          } catch {
            return !1;
          }
        },
        h = (g, B) => {
          let c = [];
          const U = b.value[g];
          if (U) try {
            c = JSON.parse(U), Array.isArray(c) || (c = []);
          } catch {
            c = [];
          }
          const J = c.indexOf(B);
          J > -1 ? c.splice(J, 1) : c.push(B), b.value[g] = JSON.stringify(c), y();
        };
      return fe(() => d.modelValue, g => {
        g && Object.keys(g).length > 0 && (b.value = {
          ...g
        });
      }, {
        immediate: !0
      }), fe(() => d.userId, (g, B, c) => {
        c(() => {
          m++;
        }), b.value = {}, g && O();
      }, {
        immediate: !0
      }), Et(() => {
        A();
      }), (g, B) => G.value.length > 0 ? (n(), i("div", Cl, [(n(!0), i(q, null, te(G.value, c => {
        var U, J;
        return n(), i("div", {
          key: c.id
        }, [e("label", Sl, [X(a(c.name) + " ", 1), c.required ? (n(), i("span", Ul, "*")) : z("", !0)]), c.type === "text" || c.type === "email" || c.type === "url" ? H((n(), i("input", {
          key: 0,
          "onUpdate:modelValue": D => b.value[c.id] = D,
          type: c.type === "text" ? "text" : c.type,
          required: c.required,
          placeholder: c.placeholder,
          class: "input",
          onInput: y
        }, null, 40, Al)), [[Xs, b.value[c.id]]]) : c.type === "number" ? (n(), i("input", {
          key: 1,
          value: b.value[c.id],
          type: "number",
          required: c.required,
          placeholder: c.placeholder,
          min: (U = c.validation) == null ? void 0 : U.min,
          max: (J = c.validation) == null ? void 0 : J.max,
          class: "input",
          onInput: D => {
            b.value[c.id] = D.target.value, y();
          }
        }, null, 40, El)) : c.type === "date" ? H((n(), i("input", {
          key: 2,
          "onUpdate:modelValue": D => b.value[c.id] = D,
          type: "date",
          required: c.required,
          class: "input",
          onInput: y
        }, null, 40, Vl)), [[Y, b.value[c.id]]]) : c.type === "textarea" ? H((n(), i("textarea", {
          key: 3,
          "onUpdate:modelValue": D => b.value[c.id] = D,
          required: c.required,
          placeholder: c.placeholder,
          rows: "3",
          class: "input",
          onInput: y
        }, null, 40, Ml)), [[Y, b.value[c.id]]]) : c.type === "select" ? (n(), ie(Ue, {
          key: 4,
          modelValue: b.value[c.id],
          "onUpdate:modelValue": D => b.value[c.id] = D,
          options: c.options || [],
          onChange: y
        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])) : c.type === "multi_select" ? (n(), i("div", zl, [(n(!0), i(q, null, te(c.options, D => (n(), i("label", {
          key: D.value,
          class: "flex items-center gap-2"
        }, [e("input", {
          type: "checkbox",
          value: D.value,
          checked: x(c.id, D.value),
          onChange: Q => h(c.id, D.value),
          class: "h-4 w-4 rounded border-gray-300 text-primary-600"
        }, null, 40, Ol), e("span", Gl, a(D.label), 1)]))), 128))])) : z("", !0), c.description ? (n(), i("p", Il, a(c.description), 1)) : z("", !0)]);
      }), 128))])) : l.value ? (n(), i("div", Rl, [...(B[0] || (B[0] = [e("svg", {
        class: "h-5 w-5 animate-spin text-gray-400",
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
      })], -1)]))])) : z("", !0);
    }
  }),
  Nl = {
    class: "input-label"
  },
  Dl = {
    class: "input-label"
  },
  Bl = {
    class: "flex gap-2"
  },
  Fl = {
    class: "relative flex-1"
  },
  Pl = ["placeholder"],
  Tl = {
    key: 0,
    class: "h-4 w-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "2"
  },
  Hl = {
    key: 1,
    class: "h-4 w-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5"
  },
  jl = {
    class: "input-label"
  },
  Kl = {
    class: "input-label"
  },
  Ql = {
    class: "input-label"
  },
  ql = {
    class: "input-label"
  },
  Zl = ["placeholder"],
  Jl = {
    class: "input-hint"
  },
  Wl = {
    class: "input-label"
  },
  Yl = ["placeholder"],
  Xl = {
    class: "input-hint"
  },
  er = {
    class: "flex justify-end gap-3"
  },
  tr = ["disabled"],
  sr = ce({
    __name: "UserEditModal",
    props: {
      show: {
        type: Boolean
      },
      user: {}
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        {
          copyToClipboard: b
        } = pa(),
        m = k(!1),
        A = k(!1),
        O = K(() => [{
          value: "user",
          label: l("admin.users.roles.user")
        }, {
          value: "admin",
          label: l("admin.users.roles.admin")
        }]),
        y = ge({
          email: "",
          password: "",
          username: "",
          notes: "",
          role: "user",
          concurrency: 1,
          rpm_limit: 0,
          customAttributes: {}
        });
      fe(() => d.user, c => {
        c && (Object.assign(y, {
          email: c.email,
          password: "",
          username: c.username || "",
          notes: c.notes || "",
          role: c.role || "user",
          concurrency: c.concurrency,
          rpm_limit: c.rpm_limit ?? 0,
          customAttributes: {}
        }), A.value = !1);
      }, {
        immediate: !0
      });
      const x = () => {
          const c = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*";
          let U = "";
          for (let J = 0; J < 16; J++) U += c.charAt(Math.floor(Math.random() * c.length));
          y.password = U;
        },
        h = async () => {
          y.password && (await b(y.password, l("admin.users.passwordCopied"))) && (A.value = !0, setTimeout(() => A.value = !1, 2e3));
        },
        g = ns(),
        B = async () => {
          if (!d.user) return;
          if (!y.email.trim()) {
            G.showError(l("admin.users.emailRequired"));
            return;
          }
          if (!Number.isInteger(y.concurrency) || y.concurrency < 0) {
            G.showError(l("admin.users.concurrencyNonNegative"));
            return;
          }
          const c = d.user.id;
          m.value = !0;
          try {
            const U = {
              email: y.email,
              username: y.username,
              notes: y.notes,
              role: y.role,
              concurrency: y.concurrency,
              rpm_limit: y.rpm_limit
            };
            y.password.trim() && (U.password = y.password.trim()), await g.run(() => Z.users.update(c, U)), Object.keys(y.customAttributes).length > 0 && (await Z.userAttributes.updateUserAttributeValues(c, y.customAttributes)), G.showSuccess(l("admin.users.userUpdated")), I("success"), I("close");
          } catch (U) {
            is(U) || (us(U) ? G.showError(ds(U) === "STEP_UP_ADMIN_API_KEY_FORBIDDEN" ? l("stepUp.adminApiKeyForbidden") : l("stepUp.notEnabled")) : G.showError((U == null ? void 0 : U.message) || l("admin.users.failedToUpdate")));
          } finally {
            m.value = !1;
          }
        };
      return (c, U) => (n(), i(q, null, [V(he, {
        show: w.show,
        title: t(l)("admin.users.editUser"),
        width: "normal",
        onClose: U[9] || (U[9] = J => c.$emit("close"))
      }, {
        footer: F(() => [e("div", er, [e("button", {
          onClick: U[8] || (U[8] = J => c.$emit("close")),
          type: "button",
          class: "btn btn-secondary"
        }, a(t(l)("common.cancel")), 1), e("button", {
          type: "submit",
          form: "edit-user-form",
          disabled: m.value,
          class: "btn btn-primary"
        }, a(m.value ? t(l)("admin.users.updating") : t(l)("common.update")), 9, tr)])]),
        default: F(() => {
          var J;
          return [w.user ? (n(), i("form", {
            key: 0,
            id: "edit-user-form",
            onSubmit: ve(B, ["prevent"]),
            class: "space-y-5"
          }, [e("div", null, [e("label", Nl, a(t(l)("admin.users.email")), 1), H(e("input", {
            "onUpdate:modelValue": U[0] || (U[0] = D => y.email = D),
            type: "email",
            class: "input"
          }, null, 512), [[Y, y.email]])]), e("div", null, [e("label", Dl, a(t(l)("admin.users.password")), 1), e("div", Bl, [e("div", Fl, [H(e("input", {
            "onUpdate:modelValue": U[1] || (U[1] = D => y.password = D),
            type: "text",
            class: "input pr-10",
            placeholder: t(l)("admin.users.enterNewPassword")
          }, null, 8, Pl), [[Y, y.password]]), y.password ? (n(), i("button", {
            key: 0,
            type: "button",
            onClick: h,
            class: oe(["absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1 transition-colors hover:bg-gray-100 dark:hover:bg-dark-700", A.value ? "text-green-500" : "text-gray-400"])
          }, [A.value ? (n(), i("svg", Tl, [...(U[10] || (U[10] = [e("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            d: "M5 13l4 4L19 7"
          }, null, -1)]))])) : (n(), i("svg", Hl, [...(U[11] || (U[11] = [e("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            d: "M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
          }, null, -1)]))]))], 2)) : z("", !0)]), e("button", {
            type: "button",
            onClick: x,
            class: "btn btn-secondary px-3"
          }, [V(T, {
            name: "refresh",
            size: "md"
          })])])]), e("div", null, [e("label", jl, a(t(l)("admin.users.username")), 1), H(e("input", {
            "onUpdate:modelValue": U[2] || (U[2] = D => y.username = D),
            type: "text",
            class: "input"
          }, null, 512), [[Y, y.username]])]), e("div", null, [e("label", Kl, a(t(l)("admin.users.form.roleLabel")), 1), V(Ue, {
            modelValue: y.role,
            "onUpdate:modelValue": U[3] || (U[3] = D => y.role = D),
            options: O.value,
            searchable: !1
          }, null, 8, ["modelValue", "options"])]), e("div", null, [e("label", Ql, a(t(l)("admin.users.notes")), 1), H(e("textarea", {
            "onUpdate:modelValue": U[4] || (U[4] = D => y.notes = D),
            rows: "3",
            class: "input"
          }, null, 512), [[Y, y.notes]])]), e("div", null, [e("label", ql, a(t(l)("admin.users.columns.concurrency")), 1), H(e("input", {
            "onUpdate:modelValue": U[5] || (U[5] = D => y.concurrency = D),
            type: "number",
            min: "0",
            step: "1",
            class: "input",
            placeholder: t(l)("admin.users.form.concurrencyPlaceholder"),
            "data-test": "concurrency-input"
          }, null, 8, Zl), [[Y, y.concurrency, void 0, {
            number: !0
          }]]), e("p", Jl, a(t(l)("admin.users.form.concurrencyHint")), 1)]), e("div", null, [e("label", Wl, a(t(l)("admin.users.form.rpmLimit")), 1), H(e("input", {
            "onUpdate:modelValue": U[6] || (U[6] = D => y.rpm_limit = D),
            type: "number",
            min: "0",
            step: "1",
            class: "input",
            placeholder: t(l)("admin.users.form.rpmLimitPlaceholder")
          }, null, 8, Yl), [[Y, y.rpm_limit, void 0, {
            number: !0
          }]]), e("p", Xl, a(t(l)("admin.users.form.rpmLimitHint")), 1)]), V(Ll, {
            modelValue: y.customAttributes,
            "onUpdate:modelValue": U[7] || (U[7] = D => y.customAttributes = D),
            "user-id": (J = w.user) == null ? void 0 : J.id
          }, null, 8, ["modelValue", "user-id"])], 32)) : z("", !0)];
        }),
        _: 1
      }, 8, ["show", "title"]), V(rs, {
        controller: t(g)
      }, null, 8, ["controller"])], 64));
    }
  }),
  ar = {
    class: "text-sm font-medium text-gray-700 dark:text-gray-300"
  },
  or = {
    class: "divide-y divide-gray-200 border-y border-gray-200 dark:divide-dark-700 dark:border-dark-700"
  },
  lr = {
    class: "space-y-3 py-4"
  },
  rr = {
    class: "flex items-center justify-between gap-4"
  },
  nr = {
    for: "bulk-concurrency",
    class: "input-label mb-0"
  },
  ir = {
    class: "space-y-3 py-4"
  },
  ur = {
    class: "flex items-center justify-between gap-4"
  },
  dr = {
    for: "bulk-rpm-limit",
    class: "input-label mb-0"
  },
  cr = {
    key: 0
  },
  pr = {
    key: 0,
    class: "input-hint"
  },
  mr = {
    key: 0,
    class: "text-sm text-red-600 dark:text-red-400"
  },
  yr = {
    key: 1,
    class: "text-sm text-red-600 dark:text-red-400"
  },
  gr = {
    class: "flex justify-end gap-3"
  },
  fr = ["disabled"],
  Zt = 500,
  br = ce({
    __name: "BulkEditUserModal",
    props: {
      show: {
        type: Boolean
      },
      selectedIds: {}
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = k(!1),
        m = k(!1),
        A = k(""),
        O = k(""),
        y = k(!1),
        x = j => {
          const E = String(j).trim();
          if (!E) return;
          const L = Number(E);
          return !Number.isInteger(L) || L < 0 ? null : L;
        },
        h = K(() => b.value ? x(A.value) : void 0),
        g = K(() => m.value ? x(O.value) : void 0),
        B = K(() => h.value === null || g.value === null),
        c = K(() => h.value !== void 0 && h.value !== null || g.value !== void 0 && g.value !== null),
        U = K(() => d.selectedIds.length > Zt),
        J = K(() => d.selectedIds.length > 0 && !U.value && c.value && !B.value && !y.value),
        D = () => {
          b.value = !1, m.value = !1, A.value = "", O.value = "", y.value = !1;
        };
      fe(() => d.show, j => {
        j && D();
      });
      const Q = async () => {
        if (!J.value) return;
        const j = {
            user_ids: [...d.selectedIds],
            all: !1
          },
          E = [];
        if (h.value !== void 0 && h.value !== null && (j.concurrency = h.value, E.push(l("admin.users.bulkLimits.concurrencyValue", {
          value: h.value
        }))), g.value !== void 0 && g.value !== null && (j.rpm_limit = g.value, E.push(g.value === 0 ? l("admin.users.bulkLimits.rpmUnlimitedValue") : l("admin.users.bulkLimits.rpmValue", {
          value: g.value
        }))), !!window.confirm(l("admin.users.bulkLimits.confirm", {
          count: d.selectedIds.length,
          fields: E.join(", ")
        }))) {
          y.value = !0;
          try {
            const _ = await Z.users.batchUpdateLimits(j);
            G.showSuccess(l("admin.users.bulkLimits.success", {
              count: _.affected
            })), I("success", _.affected), I("close");
          } catch (_) {
            G.showError(Vt(_, l("admin.users.bulkLimits.failed")));
          } finally {
            y.value = !1;
          }
        }
      };
      return (j, E) => (n(), ie(he, {
        show: w.show,
        title: t(l)("admin.users.bulkLimits.title"),
        width: "normal",
        onClose: E[5] || (E[5] = L => I("close"))
      }, {
        footer: F(() => [e("div", gr, [e("button", {
          type: "button",
          class: "btn btn-secondary",
          onClick: E[4] || (E[4] = L => I("close"))
        }, a(t(l)("common.cancel")), 1), e("button", {
          type: "submit",
          form: "bulk-edit-user-limits-form",
          class: "btn btn-primary",
          disabled: !J.value,
          "data-test": "submit"
        }, a(y.value ? t(l)("admin.users.bulkLimits.applying") : t(l)("admin.users.bulkLimits.apply")), 9, fr)])]),
        default: F(() => [e("form", {
          id: "bulk-edit-user-limits-form",
          class: "space-y-5",
          onSubmit: ve(Q, ["prevent"])
        }, [e("p", ar, a(t(l)("admin.users.bulkLimits.selectedCount", {
          count: w.selectedIds.length
        })), 1), e("div", or, [e("div", lr, [e("div", rr, [e("label", nr, a(t(l)("admin.users.columns.concurrency")), 1), V(Qt, {
          modelValue: b.value,
          "onUpdate:modelValue": E[0] || (E[0] = L => b.value = L),
          "aria-label": t(l)("admin.users.bulkLimits.enableConcurrency"),
          "data-test": "enable-concurrency"
        }, null, 8, ["modelValue", "aria-label"])]), b.value ? H((n(), i("input", {
          key: 0,
          id: "bulk-concurrency",
          "onUpdate:modelValue": E[1] || (E[1] = L => A.value = L),
          type: "number",
          min: "0",
          step: "1",
          class: "input",
          "data-test": "concurrency-input"
        }, null, 512)), [[Y, A.value]]) : z("", !0)]), e("div", ir, [e("div", ur, [e("label", dr, a(t(l)("admin.users.form.rpmLimit")), 1), V(Qt, {
          modelValue: m.value,
          "onUpdate:modelValue": E[2] || (E[2] = L => m.value = L),
          "aria-label": t(l)("admin.users.bulkLimits.enableRPMLimit"),
          "data-test": "enable-rpm-limit"
        }, null, 8, ["modelValue", "aria-label"])]), m.value ? (n(), i("div", cr, [H(e("input", {
          id: "bulk-rpm-limit",
          "onUpdate:modelValue": E[3] || (E[3] = L => O.value = L),
          type: "number",
          min: "0",
          step: "1",
          class: "input",
          "data-test": "rpm-limit-input"
        }, null, 512), [[Y, O.value]]), g.value === 0 ? (n(), i("p", pr, a(t(l)("admin.users.bulkLimits.unlimited")), 1)) : z("", !0)])) : z("", !0)])]), B.value ? (n(), i("p", mr, a(t(l)("admin.users.bulkLimits.nonNegativeInteger")), 1)) : z("", !0), U.value ? (n(), i("p", yr, a(t(l)("admin.users.bulkLimits.selectionLimit", {
          max: Zt
        })), 1)) : z("", !0)], 32)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  vr = {
    key: 0,
    class: "space-y-4"
  },
  hr = {
    key: 0,
    class: "rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
  },
  _r = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  xr = {
    key: 1,
    class: "py-10 text-center text-gray-500"
  },
  kr = {
    key: 2,
    class: "overflow-x-auto"
  },
  wr = {
    class: "min-w-full text-sm"
  },
  $r = {
    class: "border-b border-gray-200 text-gray-700 dark:border-dark-700 dark:text-gray-300"
  },
  Cr = {
    class: "px-3 py-2 text-left font-medium"
  },
  Sr = {
    class: "px-3 py-2 text-left font-medium"
  },
  Ur = {
    class: "px-3 py-2 text-left font-medium"
  },
  Ar = {
    class: "px-3 py-2 text-left font-medium"
  },
  Er = {
    class: "px-3 py-2 text-left font-medium"
  },
  Vr = {
    class: "px-3 py-2 font-mono text-gray-900 dark:text-white"
  },
  Mr = {
    class: "px-3 py-2"
  },
  zr = {
    class: "flex items-center gap-1"
  },
  Or = ["onUpdate:modelValue", "placeholder"],
  Gr = ["disabled", "title", "onClick"],
  Ir = {
    class: "px-3 py-2"
  },
  Rr = {
    class: "flex items-center gap-1"
  },
  Lr = ["onUpdate:modelValue", "placeholder"],
  Nr = ["disabled", "title", "onClick"],
  Dr = {
    class: "px-3 py-2"
  },
  Br = {
    class: "flex items-center gap-1"
  },
  Fr = ["onUpdate:modelValue", "placeholder"],
  Pr = ["disabled", "title", "onClick"],
  Tr = {
    class: "px-3 py-2 text-xs text-gray-500 dark:text-gray-400"
  },
  Hr = {
    class: "mt-3 text-xs text-gray-500"
  },
  jr = {
    class: "mt-3"
  },
  Kr = {
    class: "flex justify-end gap-3"
  },
  Qr = ["disabled"],
  qr = ce({
    __name: "UserPlatformQuotaModal",
    props: {
      show: {
        type: Boolean
      },
      user: {}
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = K(() => {
          var E, L;
          return ((L = (E = d.user) == null ? void 0 : E.subscriptions) == null ? void 0 : L.some(_ => _.status === "active")) ?? !1;
        }),
        m = k(!1),
        A = k(!1),
        O = ge({}),
        y = k([]),
        x = k(new Set());
      function h(E) {
        const L = new Set();
        for (const _ of E) (_.daily_limit_usd != null || _.weekly_limit_usd != null || _.monthly_limit_usd != null) && L.add(_.platform);
        return L;
      }
      function g(E) {
        return {
          platform: E,
          daily_limit_usd: null,
          weekly_limit_usd: null,
          monthly_limit_usd: null,
          daily_usage_usd: 0,
          weekly_usage_usd: 0,
          monthly_usage_usd: 0
        };
      }
      function B(E) {
        const L = new Map();
        for (const _ of E) L.set(_.platform, _);
        return Kt().map(_ => {
          const $ = L.get(_);
          return $ ? {
            platform: _,
            daily_limit_usd: $.daily_limit_usd ?? null,
            weekly_limit_usd: $.weekly_limit_usd ?? null,
            monthly_limit_usd: $.monthly_limit_usd ?? null,
            daily_usage_usd: $.daily_usage_usd ?? 0,
            weekly_usage_usd: $.weekly_usage_usd ?? 0,
            monthly_usage_usd: $.monthly_usage_usd ?? 0
          } : g(_);
        });
      }
      function c(E) {
        return E == null || Number.isNaN(E) ? "-" : E.toFixed(2);
      }
      async function U() {
        if (d.user) {
          m.value = !0;
          try {
            const E = await Z.users.getPlatformQuotas(d.user.id);
            y.value = B(E.platform_quotas || []), x.value = h(E.platform_quotas || []);
          } catch {
            G.showError(l("admin.users.platformQuota.loadFailed")), y.value = Kt().map(g), x.value = new Set();
          } finally {
            m.value = !1;
          }
        }
      }
      fe(() => d.show, E => {
        E && d.user && U();
      });
      function J() {
        if (window.confirm(l("admin.users.platformQuota.clearAllConfirm"))) for (const L of y.value) L.daily_limit_usd = null, L.weekly_limit_usd = null, L.monthly_limit_usd = null;
      }
      async function D() {
        var L, _;
        if (!d.user) return;
        const E = [];
        for (const $ of y.value) for (const v of ["daily", "weekly", "monthly"]) {
          const f = $[`${v}_limit_usd`];
          typeof f == "number" && (!Number.isFinite(f) || f < 0) && E.push(`${$.platform}.${v}`);
        }
        if (E.length > 0) {
          G.showError(l("admin.users.platformQuota.invalidNumber", {
            fields: E.join(", ")
          }));
          return;
        }
        A.value = !0;
        try {
          const $ = y.value.map(v => ({
            platform: v.platform,
            daily_limit_usd: Q(v.daily_limit_usd),
            weekly_limit_usd: Q(v.weekly_limit_usd),
            monthly_limit_usd: Q(v.monthly_limit_usd)
          }));
          await Z.users.updatePlatformQuotas(d.user.id, $), G.showSuccess(l("admin.users.platformQuota.updateSuccess")), I("success"), I("close");
        } catch ($) {
          G.showError(((_ = (L = $ == null ? void 0 : $.response) == null ? void 0 : L.data) == null ? void 0 : _.message) || l("admin.users.platformQuota.updateFailed"));
        } finally {
          A.value = !1;
        }
      }
      function Q(E) {
        return E == null ? null : typeof E == "number" && Number.isFinite(E) && E >= 0 ? E : null;
      }
      async function j(E, L) {
        var f, R;
        if (!d.user) return;
        const _ = l(`admin.users.platformQuota.window${L.charAt(0).toUpperCase() + L.slice(1)}`);
        if (!window.confirm(l("admin.users.platformQuota.reset.confirm", {
          platform: E,
          window: _
        }))) return;
        const v = `${E}.${L}`;
        O[v] = !0;
        try {
          const C = await Z.users.resetPlatformQuotaWindow(d.user.id, E, L);
          y.value = B(C.platform_quotas || []), x.value = h(C.platform_quotas || []), G.showSuccess(l("admin.users.platformQuota.reset.success", {
            platform: E,
            window: _
          }));
        } catch (C) {
          G.showError(((R = (f = C == null ? void 0 : C.response) == null ? void 0 : f.data) == null ? void 0 : R.message) || l("admin.users.platformQuota.reset.failed"));
        } finally {
          O[v] = !1;
        }
      }
      return (E, L) => (n(), ie(he, {
        show: w.show,
        title: t(l)("admin.users.platformQuota.title"),
        width: "wide",
        onClose: L[1] || (L[1] = _ => E.$emit("close"))
      }, {
        footer: F(() => [e("div", Kr, [e("button", {
          type: "button",
          class: "btn btn-secondary",
          onClick: L[0] || (L[0] = _ => E.$emit("close"))
        }, a(t(l)("admin.users.platformQuota.cancel")), 1), e("button", {
          type: "button",
          class: "btn btn-primary",
          disabled: A.value || m.value,
          onClick: D
        }, a(A.value ? t(l)("admin.users.platformQuota.saving") : t(l)("admin.users.platformQuota.save")), 9, Qr)])]),
        default: F(() => [w.user ? (n(), i("div", vr, [b.value ? (n(), i("div", hr, a(t(l)("admin.users.platformQuota.subscriptionWarning")), 1)) : z("", !0), e("p", _r, a(t(l)("admin.users.platformQuota.subtitle", {
          email: w.user.email
        })), 1), m.value ? (n(), i("div", xr, a(t(l)("common.loading")), 1)) : (n(), i("div", kr, [e("table", wr, [e("thead", null, [e("tr", $r, [e("th", Cr, a(t(l)("admin.users.platformQuota.columns.platform")), 1), e("th", Sr, a(t(l)("admin.users.platformQuota.columns.daily")), 1), e("th", Ur, a(t(l)("admin.users.platformQuota.columns.weekly")), 1), e("th", Ar, a(t(l)("admin.users.platformQuota.columns.monthly")), 1), e("th", Er, a(t(l)("admin.users.platformQuota.columns.usage")), 1)])]), e("tbody", null, [(n(!0), i(q, null, te(y.value, _ => (n(), i("tr", {
          key: _.platform,
          class: "border-b border-gray-100 dark:border-dark-800"
        }, [e("td", Vr, a(_.platform), 1), e("td", Mr, [e("div", zr, [H(e("input", {
          "onUpdate:modelValue": $ => _.daily_limit_usd = $,
          type: "number",
          min: "0",
          step: "0.01",
          class: "input w-24",
          placeholder: t(l)("admin.users.platformQuota.placeholder")
        }, null, 8, Or), [[Y, _.daily_limit_usd, void 0, {
          number: !0
        }]]), e("button", {
          type: "button",
          class: "text-xs text-gray-400 hover:text-amber-500 disabled:opacity-50",
          disabled: !!O[`${_.platform}.daily`] || !x.value.has(_.platform),
          title: t(l)(x.value.has(_.platform) ? "admin.users.platformQuota.reset.button" : "admin.users.platformQuota.reset.unavailable"),
          onClick: $ => j(_.platform, "daily")
        }, "↻", 8, Gr)])]), e("td", Ir, [e("div", Rr, [H(e("input", {
          "onUpdate:modelValue": $ => _.weekly_limit_usd = $,
          type: "number",
          min: "0",
          step: "0.01",
          class: "input w-24",
          placeholder: t(l)("admin.users.platformQuota.placeholder")
        }, null, 8, Lr), [[Y, _.weekly_limit_usd, void 0, {
          number: !0
        }]]), e("button", {
          type: "button",
          class: "text-xs text-gray-400 hover:text-amber-500 disabled:opacity-50",
          disabled: !!O[`${_.platform}.weekly`] || !x.value.has(_.platform),
          title: t(l)(x.value.has(_.platform) ? "admin.users.platformQuota.reset.button" : "admin.users.platformQuota.reset.unavailable"),
          onClick: $ => j(_.platform, "weekly")
        }, "↻", 8, Nr)])]), e("td", Dr, [e("div", Br, [H(e("input", {
          "onUpdate:modelValue": $ => _.monthly_limit_usd = $,
          type: "number",
          min: "0",
          step: "0.01",
          class: "input w-24",
          placeholder: t(l)("admin.users.platformQuota.placeholder")
        }, null, 8, Fr), [[Y, _.monthly_limit_usd, void 0, {
          number: !0
        }]]), e("button", {
          type: "button",
          class: "text-xs text-gray-400 hover:text-amber-500 disabled:opacity-50",
          disabled: !!O[`${_.platform}.monthly`] || !x.value.has(_.platform),
          title: t(l)(x.value.has(_.platform) ? "admin.users.platformQuota.reset.button" : "admin.users.platformQuota.reset.unavailable"),
          onClick: $ => j(_.platform, "monthly")
        }, "↻", 8, Pr)])]), e("td", Tr, a(c(_.daily_usage_usd)) + " / " + a(c(_.weekly_usage_usd)) + " / " + a(c(_.monthly_usage_usd)), 1)]))), 128))])]), e("p", Hr, a(t(l)("admin.users.platformQuota.hint")), 1), e("div", jr, [e("button", {
          type: "button",
          class: "btn btn-secondary text-sm",
          onClick: J
        }, a(t(l)("admin.users.platformQuota.clearAll")), 1)])]))])) : z("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  Zr = {
    key: 0,
    class: "space-y-4"
  },
  Jr = {
    class: "flex items-center gap-3 rounded-xl bg-gray-50 p-4 dark:bg-dark-700"
  },
  Wr = {
    class: "flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30"
  },
  Yr = {
    class: "text-lg font-medium text-primary-700 dark:text-primary-300"
  },
  Xr = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  en = {
    class: "text-sm text-gray-500 dark:text-dark-400"
  },
  tn = {
    key: 0,
    class: "flex justify-center py-8"
  },
  sn = {
    key: 1,
    class: "py-8 text-center"
  },
  an = {
    class: "text-sm text-gray-500"
  },
  on = {
    class: "flex items-start justify-between"
  },
  ln = {
    class: "min-w-0 flex-1"
  },
  rn = {
    class: "mb-1 flex items-center gap-2"
  },
  nn = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  un = {
    class: "truncate font-mono text-sm text-gray-500"
  },
  dn = {
    class: "mt-3 flex flex-wrap gap-4 text-xs text-gray-500"
  },
  cn = {
    class: "flex items-center gap-1"
  },
  pn = ["onClick", "disabled"],
  mn = {
    key: 1,
    class: "text-gray-400 italic"
  },
  yn = {
    key: 2,
    class: "h-3 w-3 animate-spin text-primary-500",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  gn = {
    key: 3,
    class: "h-3 w-3 text-gray-400",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "2"
  },
  fn = {
    class: "flex items-center gap-1"
  },
  bn = {
    class: "max-h-64 overflow-y-auto p-1.5"
  },
  vn = {
    class: "text-gray-500 italic"
  },
  hn = {
    key: 0,
    class: "ml-auto h-4 w-4 shrink-0 text-primary-600 dark:text-primary-400",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "2"
  },
  _n = ["onClick"],
  Jt = 272,
  Wt = 4,
  xn = ce({
    __name: "UserApiKeysModal",
    props: {
      show: {
        type: Boolean
      },
      user: {}
    },
    emits: ["close"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = k([]),
        m = k([]),
        A = k(!1);
      let O = 0;
      const y = k(new Set()),
        x = k(null),
        h = k(null),
        g = k(null),
        B = k(null),
        c = k(new Map()),
        U = K(() => x.value === null ? null : b.value.find(f => f.id === x.value) || null),
        J = (f, R) => {
          R instanceof HTMLElement ? c.value.set(f, R) : c.value.delete(f);
        };
      fe(() => {
        var f;
        return [d.show, (f = d.user) == null ? void 0 : f.id];
      }, ([f], R, C) => {
        C(() => {
          O++;
        }), E(), f && d.user && (D(), Q());
      });
      const D = async () => {
          if (!d.user) return;
          const f = ++O;
          b.value = [], A.value = !0, c.value.clear();
          try {
            const R = await Z.users.getUserApiKeys(d.user.id);
            f === O && (b.value = R.items || []);
          } catch (R) {
            if (f !== O) return;
            console.error("Failed to load API keys:", R);
          } finally {
            f === O && (A.value = !1);
          }
        },
        Q = async () => {
          try {
            const f = await Z.groups.getAll();
            m.value = f;
          } catch (f) {
            console.error("Failed to load groups:", f);
          }
        },
        j = f => {
          if (x.value === f.id) E();else {
            const R = c.value.get(f.id);
            if (R) {
              const C = R.getBoundingClientRect(),
                W = window.innerHeight - C.bottom,
                N = W < Jt && C.top > W;
              h.value = {
                top: N ? C.top - Jt - Wt : C.bottom + Wt,
                left: C.left
              };
            }
            x.value = f.id;
          }
        },
        E = () => {
          x.value = null, h.value = null;
        },
        L = async (f, R) => {
          if (E(), !(f.group_id === R || !f.group_id && R === null)) {
            y.value.add(f.id);
            try {
              const C = await Z.apiKeys.updateApiKeyGroup(f.id, R),
                W = b.value.findIndex(N => N.id === f.id);
              W !== -1 && (b.value[W] = C.api_key), C.auto_granted_group_access && C.granted_group_name ? G.showSuccess(l("admin.users.groupChangedWithGrant", {
                group: C.granted_group_name
              })) : G.showSuccess(l("admin.users.groupChangedSuccess"));
            } catch (C) {
              G.showError((C == null ? void 0 : C.message) || l("admin.users.groupChangeFailed"));
            } finally {
              y.value.delete(f.id);
            }
          }
        },
        _ = f => {
          f.key === "Escape" && x.value !== null && (f.stopPropagation(), E());
        },
        $ = f => {
          const R = f.target;
          if (g.value && !g.value.contains(R)) {
            for (const C of c.value.values()) if (C.contains(R)) return;
            E();
          }
        },
        v = () => {
          E(), I("close");
        };
      return Et(() => {
        document.addEventListener("click", $), document.addEventListener("keydown", _, !0);
      }), ss(() => {
        document.removeEventListener("click", $), document.removeEventListener("keydown", _, !0);
      }), (f, R) => {
        var C, W;
        return n(), i(q, null, [V(he, {
          show: w.show,
          title: t(l)("admin.users.userApiKeys"),
          width: "wide",
          onClose: v
        }, {
          default: F(() => [w.user ? (n(), i("div", Zr, [e("div", Jr, [e("div", Wr, [e("span", Yr, a(w.user.email.charAt(0).toUpperCase()), 1)]), e("div", null, [e("p", Xr, a(w.user.email), 1), e("p", en, a(w.user.username), 1)])]), A.value ? (n(), i("div", tn, [...(R[1] || (R[1] = [e("svg", {
            class: "h-8 w-8 animate-spin text-primary-500",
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
          })], -1)]))])) : b.value.length === 0 ? (n(), i("div", sn, [e("p", an, a(t(l)("admin.users.noApiKeys")), 1)])) : (n(), i("div", {
            key: 2,
            ref_key: "scrollContainerRef",
            ref: B,
            class: "max-h-96 space-y-3 overflow-y-auto",
            onScroll: E
          }, [(n(!0), i(q, null, te(b.value, N => (n(), i("div", {
            key: N.id,
            class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-600 dark:bg-dark-800"
          }, [e("div", on, [e("div", ln, [e("div", rn, [e("span", nn, a(N.name), 1), e("span", {
            class: oe(["badge text-xs", N.status === "active" ? "badge-success" : "badge-danger"])
          }, a(N.status), 3)]), e("p", un, a(N.key.substring(0, 20)) + "..." + a(N.key.substring(N.key.length - 8)), 1)])]), e("div", dn, [e("div", cn, [e("span", null, a(t(l)("admin.users.group")) + ":", 1), e("button", {
            ref_for: !0,
            ref: be => J(N.id, be),
            onClick: be => j(N),
            class: "-mx-1 -my-0.5 flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 transition-colors hover:bg-gray-100 dark:hover:bg-dark-700",
            disabled: y.value.has(N.id)
          }, [N.group_id && N.group ? (n(), ie(ls, {
            key: 0,
            name: N.group.name,
            platform: N.group.platform,
            "subscription-type": N.group.subscription_type,
            "rate-multiplier": N.group.rate_multiplier,
            "peak-rate-enabled": N.group.peak_rate_enabled,
            "peak-start": N.group.peak_start,
            "peak-end": N.group.peak_end,
            "peak-rate-multiplier": N.group.peak_rate_multiplier
          }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier", "peak-rate-enabled", "peak-start", "peak-end", "peak-rate-multiplier"])) : (n(), i("span", mn, a(t(l)("admin.users.none")), 1)), y.value.has(N.id) ? (n(), i("svg", yn, [...(R[2] || (R[2] = [e("circle", {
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
          }, null, -1)]))])) : (n(), i("svg", gn, [...(R[3] || (R[3] = [e("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            d: "M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9"
          }, null, -1)]))]))], 8, pn)]), e("div", fn, [e("span", null, a(t(l)("admin.users.columns.created")) + ": " + a(t(De)(N.created_at)), 1)])])]))), 128))], 544))])) : z("", !0)]),
          _: 1
        }, 8, ["show", "title"]), (n(), ie(as, {
          to: "body"
        }, [x.value !== null && h.value ? (n(), i("div", {
          key: 0,
          ref_key: "dropdownRef",
          ref: g,
          class: "animate-in fade-in slide-in-from-top-2 fixed z-[100000020] w-64 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/5 duration-200 dark:bg-dark-800 dark:ring-white/10",
          style: os({
            top: h.value.top + "px",
            left: h.value.left + "px"
          })
        }, [e("div", bn, [e("button", {
          onClick: R[0] || (R[0] = N => L(U.value, null)),
          class: oe(["flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors", (C = U.value) != null && C.group_id ? "hover:bg-gray-100 dark:hover:bg-dark-700" : "bg-primary-50 dark:bg-primary-900/20"])
        }, [e("span", vn, a(t(l)("admin.users.none")), 1), (W = U.value) != null && W.group_id ? z("", !0) : (n(), i("svg", hn, [...(R[4] || (R[4] = [e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M5 13l4 4L19 7"
        }, null, -1)]))]))], 2), (n(!0), i(q, null, te(m.value, N => {
          var be, xe;
          return n(), i("button", {
            key: N.id,
            onClick: Be => L(U.value, N.id),
            class: oe(["flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors", ((be = U.value) == null ? void 0 : be.group_id) === N.id ? "bg-primary-50 dark:bg-primary-900/20" : "hover:bg-gray-100 dark:hover:bg-dark-700"])
          }, [V(ma, {
            name: N.name,
            platform: N.platform,
            "subscription-type": N.subscription_type,
            "rate-multiplier": N.rate_multiplier,
            "peak-rate-enabled": N.peak_rate_enabled,
            "peak-start": N.peak_start,
            "peak-end": N.peak_end,
            "peak-rate-multiplier": N.peak_rate_multiplier,
            description: N.description,
            selected: ((xe = U.value) == null ? void 0 : xe.group_id) === N.id
          }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier", "peak-rate-enabled", "peak-start", "peak-end", "peak-rate-multiplier", "description", "selected"])], 10, _n);
        }), 128))])], 4)) : z("", !0)]))], 64);
      };
    }
  }),
  kn = {
    key: 0,
    class: "space-y-6"
  },
  wn = {
    class: "flex items-center gap-4 rounded-2xl bg-gradient-to-r from-primary-50 to-primary-100 p-5 dark:from-primary-900/30 dark:to-primary-800/20"
  },
  $n = {
    class: "flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm dark:bg-dark-700"
  },
  Cn = {
    class: "text-2xl font-semibold text-primary-600 dark:text-primary-400"
  },
  Sn = {
    class: "flex-1"
  },
  Un = {
    class: "text-lg font-semibold text-gray-900 dark:text-white"
  },
  An = {
    class: "mt-1 text-sm text-gray-600 dark:text-gray-400"
  },
  En = {
    key: 0,
    class: "flex justify-center py-12"
  },
  Vn = {
    key: 1,
    class: "space-y-6"
  },
  Mn = {
    key: 0
  },
  zn = {
    class: "mb-3 flex items-center gap-2"
  },
  On = {
    class: "text-sm font-semibold text-gray-700 dark:text-gray-300"
  },
  Gn = {
    class: "text-xs text-gray-400"
  },
  In = {
    class: "grid gap-3"
  },
  Rn = {
    class: "flex items-center gap-4"
  },
  Ln = {
    class: "flex-shrink-0"
  },
  Nn = {
    class: "relative flex h-6 w-6 cursor-pointer items-center justify-center"
  },
  Dn = ["checked", "onChange"],
  Bn = {
    class: "h-5 w-5 rounded-md border-2 border-gray-300 transition-all peer-checked:border-primary-500 peer-checked:bg-primary-500 dark:border-dark-500 peer-checked:dark:border-primary-500"
  },
  Fn = {
    key: 0,
    class: "h-full w-full text-white",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    "stroke-width": "3"
  },
  Pn = {
    class: "min-w-0 flex-1"
  },
  Tn = {
    class: "flex items-center gap-2"
  },
  Hn = {
    class: "text-base font-semibold text-gray-900 dark:text-white"
  },
  jn = {
    class: "inline-flex items-center rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
  },
  Kn = {
    class: "mt-1.5 flex items-center gap-3 text-sm"
  },
  Qn = {
    class: "inline-flex items-center gap-1 text-gray-500 dark:text-gray-400"
  },
  qn = {
    class: "text-gray-500 dark:text-gray-400"
  },
  Zn = {
    class: "font-medium text-gray-700 dark:text-gray-300"
  },
  Jn = {
    class: "flex flex-shrink-0 items-center gap-3"
  },
  Wn = {
    class: "text-sm font-medium text-gray-600 dark:text-gray-400"
  },
  Yn = ["value", "onInput", "placeholder"],
  Xn = {
    key: 1
  },
  ei = {
    class: "mb-3 flex flex-wrap items-center gap-2"
  },
  ti = {
    class: "text-sm font-semibold text-gray-700 dark:text-gray-300"
  },
  si = {
    class: "text-xs text-gray-400"
  },
  ai = {
    class: "ml-auto flex cursor-pointer items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
  },
  oi = ["checked"],
  li = {
    class: "mb-3 text-xs text-gray-500 dark:text-gray-400"
  },
  ri = {
    class: "grid gap-3"
  },
  ni = {
    class: "flex items-center gap-4"
  },
  ii = {
    class: "flex-shrink-0"
  },
  ui = ["checked", "onChange"],
  di = {
    key: 1,
    class: "flex h-5 w-5 items-center justify-center rounded-md border-2 border-green-400 bg-green-500 dark:border-green-600 dark:bg-green-600"
  },
  ci = {
    class: "min-w-0 flex-1"
  },
  pi = {
    class: "flex items-center gap-2"
  },
  mi = {
    class: "text-base font-semibold text-gray-900 dark:text-white"
  },
  yi = {
    class: "mt-1.5 flex items-center gap-3 text-sm"
  },
  gi = {
    class: "inline-flex items-center gap-1 text-gray-500 dark:text-gray-400"
  },
  fi = {
    class: "text-gray-500 dark:text-gray-400"
  },
  bi = {
    class: "font-medium text-gray-700 dark:text-gray-300"
  },
  vi = {
    class: "flex flex-shrink-0 items-center gap-3"
  },
  hi = {
    class: "text-sm font-medium text-gray-600 dark:text-gray-400"
  },
  _i = ["value", "onInput", "placeholder"],
  xi = {
    key: 2,
    class: "flex flex-col items-center justify-center py-12 text-center"
  },
  ki = {
    class: "text-gray-500 dark:text-gray-400"
  },
  wi = {
    class: "flex justify-end gap-3"
  },
  $i = ["disabled"],
  Ci = {
    key: 0,
    class: "-ml-1 mr-2 h-4 w-4 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  Si = ce({
    __name: "UserAllowedGroupsModal",
    props: {
      show: {
        type: Boolean
      },
      user: {}
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = k([]),
        m = k([]),
        A = k({}),
        O = k(!1),
        y = k(!1),
        x = k(!1),
        h = k(!1),
        g = K(() => b.value.filter(_ => _.is_exclusive)),
        B = K(() => b.value.filter(_ => !_.is_exclusive)),
        c = K(() => m.value.filter(_ => _.isExclusive)),
        U = K(() => m.value.filter(_ => !_.isExclusive));
      fe(() => d.show, _ => {
        _ && d.user && J();
      });
      const J = async () => {
          var _, $, v;
          y.value = !1, O.value = !0;
          try {
            const f = await Z.groups.list(1, 1e3);
            b.value = f.items.filter(W => W.subscription_type === "standard" && W.status === "active");
            const R = ((_ = d.user) == null ? void 0 : _.allowed_groups) || [],
              C = (($ = d.user) == null ? void 0 : $.group_rates) || {};
            h.value = ((v = d.user) == null ? void 0 : v.restrict_public_groups) ?? !1, A.value = {
              ...C
            }, m.value = b.value.map(W => ({
              groupId: W.id,
              groupName: W.name,
              platform: W.platform,
              isExclusive: W.is_exclusive,
              defaultRate: W.rate_multiplier,
              customRate: C[W.id] ?? null,
              isSelected: W.is_exclusive || h.value ? R.includes(W.id) : !0
            })), y.value = !0;
          } catch (f) {
            console.error("Failed to load groups:", f);
          } finally {
            O.value = !1;
          }
        },
        D = _ => {
          const $ = m.value.find(v => v.groupId === _);
          $ && $.isExclusive && ($.isSelected = !$.isSelected);
        },
        Q = _ => {
          const $ = m.value.find(v => v.groupId === _);
          $ && !$.isExclusive && ($.isSelected = !$.isSelected);
        },
        j = () => {
          if (h.value = !h.value, !h.value) for (const _ of m.value) _.isExclusive || (_.isSelected = !0);
        },
        E = (_, $) => {
          const v = m.value.find(f => f.groupId === _);
          if (v) if ($ === "" || $ === null || $ === void 0) v.customRate = null;else {
            const f = parseFloat($);
            v.customRate = isNaN(f) ? null : f;
          }
        },
        L = async () => {
          if (!(!d.user || !y.value)) {
            x.value = !0;
            try {
              const _ = m.value.filter(v => v.isSelected && (v.isExclusive || h.value)).map(v => v.groupId),
                $ = {};
              for (const v of m.value) {
                const f = A.value[v.groupId] !== void 0;
                v.customRate !== null ? $[v.groupId] = v.customRate : f && ($[v.groupId] = null);
              }
              await Z.users.update(d.user.id, {
                allowed_groups: _,
                restrict_public_groups: h.value,
                group_rates: Object.keys($).length > 0 ? $ : void 0
              }), G.showSuccess(l("admin.users.groupConfigUpdated")), I("success"), I("close");
            } catch (_) {
              console.error("Failed to update user group config:", _);
            } finally {
              x.value = !1;
            }
          }
        };
      return (_, $) => (n(), ie(he, {
        show: w.show,
        title: t(l)("admin.users.groupConfig"),
        width: "wide",
        onClose: $[1] || ($[1] = v => _.$emit("close"))
      }, {
        footer: F(() => [e("div", wi, [e("button", {
          onClick: $[0] || ($[0] = v => _.$emit("close")),
          class: "btn btn-secondary px-5"
        }, a(t(l)("common.cancel")), 1), e("button", {
          onClick: L,
          disabled: x.value || !y.value,
          class: "btn btn-primary px-6"
        }, [x.value ? (n(), i("svg", Ci, [...($[10] || ($[10] = [e("circle", {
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
        }, null, -1)]))])) : z("", !0), X(" " + a(x.value ? t(l)("common.saving") : t(l)("common.save")), 1)], 8, $i)])]),
        default: F(() => [w.user ? (n(), i("div", kn, [e("div", wn, [e("div", $n, [e("span", Cn, a(w.user.email.charAt(0).toUpperCase()), 1)]), e("div", Sn, [e("p", Un, a(w.user.email), 1), e("p", An, a(t(l)("admin.users.groupConfigHint", {
          email: w.user.email
        })), 1)])]), O.value ? (n(), i("div", En, [...($[2] || ($[2] = [e("svg", {
          class: "h-10 w-10 animate-spin text-primary-500",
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
        })], -1)]))])) : (n(), i("div", Vn, [g.value.length > 0 ? (n(), i("div", Mn, [e("div", zn, [$[3] || ($[3] = e("div", {
          class: "h-1.5 w-1.5 rounded-full bg-purple-500"
        }, null, -1)), e("h4", On, a(t(l)("admin.users.exclusiveGroups")), 1), e("span", Gn, "(" + a(c.value.filter(v => v.isSelected).length) + "/" + a(c.value.length) + ")", 1)]), e("div", In, [(n(!0), i(q, null, te(c.value, v => (n(), i("div", {
          key: v.groupId,
          class: oe(["group relative overflow-hidden rounded-xl border-2 p-4 transition-all duration-200", v.isSelected ? "border-primary-400 bg-primary-50/50 shadow-sm dark:border-primary-500 dark:bg-primary-900/20" : "border-gray-200 bg-white hover:border-gray-300 dark:border-dark-600 dark:bg-dark-800 dark:hover:border-dark-500"])
        }, [e("div", Rn, [e("div", Ln, [e("label", Nn, [e("input", {
          type: "checkbox",
          checked: v.isSelected,
          onChange: f => D(v.groupId),
          class: "peer sr-only"
        }, null, 40, Dn), e("div", Bn, [v.isSelected ? (n(), i("svg", Fn, [...($[4] || ($[4] = [e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M5 13l4 4L19 7"
        }, null, -1)]))])) : z("", !0)])])]), e("div", Pn, [e("div", Tn, [e("span", Hn, a(v.groupName), 1), e("span", jn, a(t(l)("admin.groups.exclusive")), 1)]), e("div", Kn, [e("span", Qn, [V(qt, {
          platform: v.platform,
          size: "xs"
        }, null, 8, ["platform"]), e("span", null, a(v.platform), 1)]), $[5] || ($[5] = e("span", {
          class: "text-gray-300 dark:text-dark-500"
        }, "•", -1)), e("span", qn, [X(a(t(l)("admin.users.defaultRate")) + ": ", 1), e("span", Zn, a(v.defaultRate) + "x", 1)])])]), e("div", Jn, [e("label", Wn, a(t(l)("admin.users.customRate")), 1), e("input", {
          type: "number",
          step: "0.001",
          min: "0.001",
          value: v.customRate ?? "",
          onInput: f => E(v.groupId, f.target.value),
          placeholder: String(v.defaultRate),
          class: "hide-spinner w-24 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500"
        }, null, 40, Yn)])])], 2))), 128))])])) : z("", !0), B.value.length > 0 ? (n(), i("div", Xn, [e("div", ei, [$[6] || ($[6] = e("div", {
          class: "h-1.5 w-1.5 rounded-full bg-green-500"
        }, null, -1)), e("h4", ti, a(h.value ? t(l)("admin.users.publicGroupsRestricted") : t(l)("admin.users.publicGroups")), 1), e("span", si, "(" + a(U.value.length) + ")", 1), e("label", ai, [e("input", {
          type: "checkbox",
          checked: h.value,
          onChange: j,
          class: "h-4 w-4 cursor-pointer rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-500"
        }, null, 40, oi), X(" " + a(t(l)("admin.users.restrictPublicGroups")), 1)])]), e("p", li, a(t(l)("admin.users.restrictPublicGroupsHint")), 1), e("div", ri, [(n(!0), i(q, null, te(U.value, v => (n(), i("div", {
          key: v.groupId,
          class: "relative overflow-hidden rounded-xl border-2 border-green-200 bg-green-50/50 p-4 dark:border-green-800/50 dark:bg-green-900/10"
        }, [e("div", ni, [e("div", ii, [h.value ? (n(), i("input", {
          key: 0,
          type: "checkbox",
          checked: v.isSelected,
          onChange: f => Q(v.groupId),
          class: "h-5 w-5 cursor-pointer rounded-md border-2 border-green-400 text-green-600 focus:ring-green-500 dark:border-green-600"
        }, null, 40, ui)) : (n(), i("div", di, [...($[7] || ($[7] = [e("svg", {
          class: "h-full w-full text-white",
          fill: "none",
          viewBox: "0 0 24 24",
          stroke: "currentColor",
          "stroke-width": "3"
        }, [e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M5 13l4 4L19 7"
        })], -1)]))]))]), e("div", ci, [e("div", pi, [e("span", mi, a(v.groupName), 1)]), e("div", yi, [e("span", gi, [V(qt, {
          platform: v.platform,
          size: "xs"
        }, null, 8, ["platform"]), e("span", null, a(v.platform), 1)]), $[8] || ($[8] = e("span", {
          class: "text-gray-300 dark:text-dark-500"
        }, "•", -1)), e("span", fi, [X(a(t(l)("admin.users.defaultRate")) + ": ", 1), e("span", bi, a(v.defaultRate) + "x", 1)])])]), e("div", vi, [e("label", hi, a(t(l)("admin.users.customRate")), 1), e("input", {
          type: "number",
          step: "0.001",
          min: "0.001",
          value: v.customRate ?? "",
          onInput: f => E(v.groupId, f.target.value),
          placeholder: String(v.defaultRate),
          class: "hide-spinner w-24 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500"
        }, null, 40, _i)])])]))), 128))])])) : z("", !0), b.value.length === 0 ? (n(), i("div", xi, [$[9] || ($[9] = e("div", {
          class: "mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-dark-700"
        }, [e("svg", {
          class: "h-8 w-8 text-gray-400",
          fill: "none",
          viewBox: "0 0 24 24",
          stroke: "currentColor"
        }, [e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": "2",
          d: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        })])], -1)), e("p", ki, a(t(l)("common.noGroupsAvailable")), 1)])) : z("", !0)]))])) : z("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  Ui = aa(Si, [["__scopeId", "data-v-363e1b0b"]]),
  Ai = {
    class: "flex items-center gap-3 rounded-xl bg-gray-50 p-4 dark:bg-dark-700"
  },
  Ei = {
    class: "flex h-10 w-10 items-center justify-center rounded-full bg-primary-100"
  },
  Vi = {
    class: "text-lg font-medium text-primary-700"
  },
  Mi = {
    class: "flex-1"
  },
  zi = {
    class: "font-medium text-gray-900 dark:text-gray-100"
  },
  Oi = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  Gi = {
    class: "input-label"
  },
  Ii = {
    class: "relative flex gap-2"
  },
  Ri = {
    class: "relative flex-1"
  },
  Li = {
    class: "input-label"
  },
  Ni = {
    key: 0,
    class: "rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950"
  },
  Di = {
    class: "flex items-center justify-between text-sm"
  },
  Bi = {
    class: "text-gray-700 dark:text-gray-300"
  },
  Fi = {
    class: "font-bold text-gray-900 dark:text-gray-100"
  },
  Pi = {
    class: "flex justify-end gap-3"
  },
  Ti = ["disabled"],
  Hi = ce({
    __name: "UserBalanceModal",
    props: {
      show: {
        type: Boolean
      },
      user: {},
      operation: {}
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = k(!1),
        m = ge({
          amount: 0,
          notes: ""
        });
      fe(() => d.show, h => {
        h && (m.amount = 0, m.notes = "");
      });
      const A = h => {
          if (h === 0) return "0.00";
          const g = h.toFixed(8).replace(/\.?0+$/, ""),
            B = g.split(".");
          return B.length === 1 ? g + ".00" : B[1].length === 1 ? g + "0" : g;
        },
        O = () => {
          d.user && (m.amount = d.user.balance);
        },
        y = () => {
          if (!d.user) return 0;
          const h = d.operation === "add" ? d.user.balance + m.amount : d.user.balance - m.amount;
          return Math.abs(h) < 1e-10 ? 0 : h;
        },
        x = async () => {
          if (d.user) {
            if (!m.amount || m.amount <= 0) {
              G.showError(l("admin.users.amountRequired"));
              return;
            }
            if (d.operation === "subtract" && m.amount > d.user.balance) {
              G.showError(l("admin.users.insufficientBalance"));
              return;
            }
            b.value = !0;
            try {
              await Z.users.updateBalance(d.user.id, m.amount, d.operation, m.notes), G.showSuccess(l("common.success")), I("success"), I("close");
            } catch (h) {
              console.error("Failed to update balance:", h), G.showError(Vt(h, l("common.error")));
            } finally {
              b.value = !1;
            }
          }
        };
      return (h, g) => (n(), ie(he, {
        show: w.show,
        title: w.operation === "add" ? t(l)("admin.users.deposit") : t(l)("admin.users.withdraw"),
        width: "narrow",
        onClose: g[3] || (g[3] = B => h.$emit("close"))
      }, {
        footer: F(() => [e("div", Pi, [e("button", {
          onClick: g[2] || (g[2] = B => h.$emit("close")),
          class: "btn btn-secondary"
        }, a(t(l)("common.cancel")), 1), e("button", {
          type: "submit",
          form: "balance-form",
          disabled: b.value || !m.amount,
          class: oe(["btn", w.operation === "add" ? "bg-emerald-600 text-white" : "btn-danger"])
        }, a(b.value ? t(l)("common.saving") : t(l)("common.confirm")), 11, Ti)])]),
        default: F(() => [w.user ? (n(), i("form", {
          key: 0,
          id: "balance-form",
          onSubmit: ve(x, ["prevent"]),
          class: "space-y-5"
        }, [e("div", Ai, [e("div", Ei, [e("span", Vi, a(w.user.email.charAt(0).toUpperCase()), 1)]), e("div", Mi, [e("p", zi, a(w.user.email), 1), e("p", Oi, a(t(l)("admin.users.currentBalance")) + ": $" + a(A(w.user.balance)), 1)])]), e("div", null, [e("label", Gi, a(w.operation === "add" ? t(l)("admin.users.depositAmount") : t(l)("admin.users.withdrawAmount")), 1), e("div", Ii, [e("div", Ri, [g[4] || (g[4] = e("div", {
          class: "absolute left-3 top-1/2 -translate-y-1/2 font-medium text-gray-500"
        }, "$", -1)), H(e("input", {
          "onUpdate:modelValue": g[0] || (g[0] = B => m.amount = B),
          type: "number",
          step: "any",
          min: "0",
          required: "",
          class: "input pl-8"
        }, null, 512), [[Y, m.amount, void 0, {
          number: !0
        }]])]), w.operation === "subtract" ? (n(), i("button", {
          key: 0,
          type: "button",
          onClick: O,
          class: "btn btn-secondary whitespace-nowrap"
        }, a(t(l)("admin.users.withdrawAll")), 1)) : z("", !0)])]), e("div", null, [e("label", Li, a(t(l)("admin.users.notes")), 1), H(e("textarea", {
          "onUpdate:modelValue": g[1] || (g[1] = B => m.notes = B),
          rows: "3",
          class: "input"
        }, null, 512), [[Y, m.notes]])]), m.amount > 0 ? (n(), i("div", Ni, [e("div", Di, [e("span", Bi, a(t(l)("admin.users.newBalance")) + ":", 1), e("span", Fi, "$" + a(A(y())), 1)])])) : z("", !0)], 32)) : z("", !0)]),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  ji = {
    key: 0,
    class: "space-y-4"
  },
  Ki = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  Qi = {
    class: "rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-dark-600 dark:bg-dark-800"
  },
  qi = {
    class: "flex items-center gap-2"
  },
  Zi = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  Ji = {
    key: 0,
    class: "font-medium text-primary-600 dark:text-primary-400"
  },
  Wi = {
    key: 1,
    class: "text-sm text-gray-400"
  },
  Yi = {
    key: 0,
    class: "max-h-64 space-y-2 overflow-y-auto"
  },
  Xi = ["value"],
  eu = {
    key: 0,
    class: "h-2 w-2 rounded-full bg-white"
  },
  tu = {
    class: "flex-1"
  },
  su = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  au = {
    class: "ml-2 text-xs text-gray-400"
  },
  ou = {
    key: 1,
    class: "py-6 text-center text-sm text-gray-400"
  },
  lu = {
    class: "flex justify-end gap-3"
  },
  ru = ["disabled"],
  nu = {
    key: 0,
    class: "-ml-1 mr-2 h-4 w-4 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  },
  iu = ce({
    __name: "GroupReplaceModal",
    props: {
      show: {
        type: Boolean
      },
      user: {},
      oldGroup: {},
      allGroups: {}
    },
    emits: ["close", "success"],
    setup(w, {
      emit: u
    }) {
      const d = w,
        I = u,
        {
          t: l
        } = pe(),
        G = _e(),
        b = k(null),
        m = k(!1),
        A = K(() => d.oldGroup ? d.allGroups.filter(y => y.status === "active" && y.is_exclusive && y.subscription_type === "standard" && y.id !== d.oldGroup.id) : []);
      fe(() => d.show, y => {
        y && (b.value = null);
      });
      const O = async () => {
        if (!(!d.user || !d.oldGroup || !b.value)) {
          m.value = !0;
          try {
            const y = await Z.users.replaceGroup(d.user.id, d.oldGroup.id, b.value);
            G.showSuccess(l("admin.users.replaceGroupSuccess", {
              count: y.migrated_keys
            })), I("success"), I("close");
          } catch (y) {
            G.showError(Vt(y, l("common.error"))), console.error("Failed to replace group:", y);
          } finally {
            m.value = !1;
          }
        }
      };
      return (y, x) => (n(), ie(he, {
        show: w.show,
        title: t(l)("admin.users.replaceGroupTitle"),
        width: "narrow",
        onClose: x[2] || (x[2] = h => y.$emit("close"))
      }, {
        footer: F(() => [e("div", lu, [e("button", {
          onClick: x[1] || (x[1] = h => y.$emit("close")),
          class: "btn btn-secondary px-5"
        }, a(t(l)("common.cancel")), 1), e("button", {
          onClick: O,
          disabled: !b.value || m.value,
          class: "btn btn-primary px-6"
        }, [m.value ? (n(), i("svg", nu, [...(x[3] || (x[3] = [e("circle", {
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
        }, null, -1)]))])) : z("", !0), X(" " + a(m.value ? t(l)("common.saving") : t(l)("admin.users.replaceGroupConfirm")), 1)], 8, ru)])]),
        default: F(() => {
          var h;
          return [w.oldGroup ? (n(), i("div", ji, [e("p", Ki, a(t(l)("admin.users.replaceGroupHint", {
            old: w.oldGroup.name
          })), 1), e("div", Qi, [e("div", qi, [V(T, {
            name: "shield",
            size: "sm",
            class: "text-purple-500"
          }), e("span", Zi, a(w.oldGroup.name), 1), V(T, {
            name: "arrowRight",
            size: "sm",
            class: "ml-auto text-gray-400"
          }), b.value ? (n(), i("span", Ji, a((h = A.value.find(g => g.id === b.value)) == null ? void 0 : h.name), 1)) : (n(), i("span", Wi, "?"))])]), A.value.length > 0 ? (n(), i("div", Yi, [(n(!0), i(q, null, te(A.value, g => (n(), i("label", {
            key: g.id,
            class: oe(["flex cursor-pointer items-center gap-3 rounded-lg border-2 p-3 transition-all", b.value === g.id ? "border-primary-400 bg-primary-50/50 dark:border-primary-500 dark:bg-primary-900/20" : "border-gray-200 hover:border-gray-300 dark:border-dark-600 dark:hover:border-dark-500"])
          }, [H(e("input", {
            type: "radio",
            value: g.id,
            "onUpdate:modelValue": x[0] || (x[0] = B => b.value = B),
            class: "sr-only"
          }, null, 8, Xi), [[ea, b.value]]), e("div", {
            class: oe(["flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all", b.value === g.id ? "border-primary-500 bg-primary-500" : "border-gray-300 dark:border-dark-500"])
          }, [b.value === g.id ? (n(), i("div", eu)) : z("", !0)], 2), e("div", tu, [e("span", su, a(g.name), 1), e("span", au, a(g.platform), 1)])], 2))), 128))])) : (n(), i("div", ou, a(t(l)("admin.users.noOtherGroups")), 1))])) : z("", !0)];
        }),
        _: 1
      }, 8, ["show", "title"]));
    }
  }),
  uu = {
    class: "flex flex-wrap items-center gap-3"
  },
  du = {
    class: "flex flex-1 flex-wrap items-center gap-3"
  },
  cu = {
    class: "relative w-full md:w-64"
  },
  pu = ["placeholder"],
  mu = {
    key: 0,
    class: "w-full sm:w-32"
  },
  yu = {
    key: 1,
    class: "w-full sm:w-32"
  },
  gu = {
    key: 2,
    class: "w-full sm:w-44"
  },
  fu = {
    key: 3,
    class: "w-full sm:w-44"
  },
  bu = {
    key: 0,
    class: "relative w-full sm:w-36"
  },
  vu = ["value", "onInput", "placeholder"],
  hu = ["value", "onInput", "placeholder"],
  _u = {
    key: 2,
    class: "w-full"
  },
  xu = ["value", "onInput", "placeholder"],
  ku = {
    class: "flex flex-wrap items-center justify-end gap-2"
  },
  wu = {
    class: "flex items-center gap-2 md:contents"
  },
  $u = ["disabled", "title"],
  Cu = ["title"],
  Su = {
    class: "hidden md:inline"
  },
  Uu = {
    key: 0,
    class: "absolute right-0 top-full z-50 mt-1 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  Au = ["onClick"],
  Eu = {
    key: 0,
    class: "my-1 border-t border-gray-100 dark:border-dark-700"
  },
  Vu = ["onClick"],
  Mu = ["title"],
  zu = {
    class: "hidden md:inline"
  },
  Ou = {
    key: 0,
    class: "absolute right-0 top-full z-50 mt-1 max-h-80 w-48 overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  Gu = {
    class: "flex flex-wrap gap-1 border-b border-gray-100 p-2 dark:border-dark-700"
  },
  Iu = ["onClick"],
  Ru = ["disabled", "onClick", "title"],
  Lu = ["title"],
  Nu = {
    class: "hidden md:inline"
  },
  Du = ["disabled"],
  Bu = {
    class: "flex items-center gap-2"
  },
  Fu = {
    class: "flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30"
  },
  Pu = {
    class: "text-sm font-medium text-primary-700 dark:text-primary-300"
  },
  Tu = {
    class: "font-medium text-gray-900 dark:text-white"
  },
  Hu = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  ju = {
    class: "max-w-xs"
  },
  Ku = ["title"],
  Qu = {
    key: 1,
    class: "text-sm text-gray-400"
  },
  qu = {
    class: "max-w-xs"
  },
  Zu = ["title"],
  Ju = {
    key: 0,
    class: "flex flex-col gap-1"
  },
  Wu = ["onClick"],
  Yu = {
    class: "font-medium text-purple-600 dark:text-purple-400"
  },
  Xu = {
    class: "text-gray-500 dark:text-dark-400"
  },
  ed = {
    key: 0,
    class: "pointer-events-none absolute left-0 top-full z-50 mt-1.5 rounded bg-gray-900 px-2.5 py-1.5 text-xs text-white opacity-0 shadow-lg transition-opacity duration-75 group-hover/ex:opacity-100 dark:bg-dark-600"
  },
  td = {
    class: "flex flex-col gap-0.5 whitespace-nowrap"
  },
  sd = {
    key: 1,
    class: "absolute left-0 top-full z-50 mt-1.5 min-w-[160px] overflow-hidden rounded-lg border border-gray-200 bg-white py-1 text-xs shadow-xl dark:border-dark-600 dark:bg-dark-700"
  },
  ad = {
    class: "border-b border-gray-100 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-gray-400 dark:border-dark-600 dark:text-dark-400"
  },
  od = ["onClick"],
  ld = {
    class: "flex-1"
  },
  rd = {
    key: 1,
    class: "group/pub relative inline-flex cursor-default items-center gap-1 whitespace-nowrap text-xs"
  },
  nd = {
    class: "font-medium text-gray-600 dark:text-dark-300"
  },
  id = {
    class: "text-gray-400 dark:text-dark-500"
  },
  ud = {
    class: "pointer-events-none absolute left-0 top-full z-50 mt-1.5 rounded bg-gray-900 px-2.5 py-1.5 text-xs text-white opacity-0 shadow-lg transition-opacity duration-75 group-hover/pub:opacity-100 dark:bg-dark-600"
  },
  dd = {
    class: "flex flex-col gap-0.5 whitespace-nowrap"
  },
  cd = {
    key: 2,
    class: "text-xs text-gray-400 dark:text-dark-500"
  },
  pd = {
    key: 1,
    class: "text-xs text-gray-400 dark:text-dark-500"
  },
  md = {
    key: 0,
    class: "flex flex-wrap gap-1.5"
  },
  yd = {
    key: 1,
    class: "inline-flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-400 dark:bg-dark-700/50 dark:text-dark-500"
  },
  gd = {
    class: "flex items-center gap-2"
  },
  fd = {
    class: "group relative"
  },
  bd = ["onClick"],
  vd = {
    class: "pointer-events-none absolute bottom-full left-1/2 z-50 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity duration-75 group-hover:opacity-100 dark:bg-dark-600"
  },
  hd = ["onClick", "title"],
  _d = ["title", "onClick"],
  xd = {
    class: "flex items-center gap-1.5"
  },
  kd = {
    class: "usage-sort-trigger relative"
  },
  wd = ["title", "data-test", "onClick"],
  $d = {
    key: 0,
    class: "text-[10px] normal-case font-medium tracking-normal"
  },
  Cd = {
    key: 2,
    class: "h-3.5 w-3.5",
    fill: "currentColor",
    viewBox: "0 0 20 20"
  },
  Sd = {
    key: 0,
    class: "absolute right-0 top-full z-50 mt-1 min-w-[120px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
  },
  Ud = ["data-test", "onClick"],
  Ad = {
    class: "mt-1 border-t border-gray-100 px-3 py-1 text-[10px] normal-case tracking-normal text-gray-400 dark:border-dark-700 dark:text-dark-500"
  },
  Ed = {
    class: "flex items-center gap-1.5"
  },
  Vd = {
    class: "text-sm text-gray-700 dark:text-gray-300"
  },
  Md = {
    class: "text-sm text-gray-500 dark:text-dark-400"
  },
  zd = {
    class: "text-sm text-gray-500 dark:text-dark-400"
  },
  Od = {
    class: "text-sm text-gray-500 dark:text-dark-400"
  },
  Gd = {
    class: "flex items-center gap-1"
  },
  Id = ["onClick"],
  Rd = {
    class: "text-xs"
  },
  Ld = ["onClick"],
  Nd = {
    class: "text-xs"
  },
  Dd = ["onClick"],
  Bd = {
    class: "text-xs"
  },
  Fd = {
    class: "py-1"
  },
  Pd = ["onClick"],
  Td = ["onClick"],
  Hd = ["onClick"],
  jd = ["onClick"],
  Kd = ["onClick"],
  Qd = ["onClick"],
  qd = ["onClick"],
  Yt = "user-hidden-columns",
  tt = "user-column-settings-version",
  Ne = 3,
  Xt = "admin-users-table-sort",
  es = "user-filter-values",
  ts = "user-visible-filters",
  Ut = "admin-users-usage-sort",
  $c = ce({
    __name: "UsersView",
    setup(w) {
      const {
          t: u
        } = pe(),
        d = _e(),
        I = K(() => $e.value.filter(o => o.enabled).map(o => ({
          key: `attr_${o.id}`,
          label: o.name,
          sortable: !1
        }))),
        l = (o, r) => {
          const S = nt.value[o];
          if (!S) return "-";
          const s = S[r];
          if (!s) return "-";
          const p = $e.value.find(M => M.id === r);
          if (!p) return s;
          if (p.type === "multi_select" && s) try {
            const M = JSON.parse(s);
            if (Array.isArray(M)) return M.map(P => {
              var re;
              const ee = (re = p.options) == null ? void 0 : re.find(ne => ne.value === P);
              return (ee == null ? void 0 : ee.label) || P;
            }).join(", ");
          } catch {
            return s;
          }
          if (p.type === "select" && s && p.options) {
            const M = p.options.find(P => P.value === s);
            return (M == null ? void 0 : M.label) || s;
          }
          return s;
        },
        G = K(() => [{
          key: "email",
          label: u("admin.users.columns.user"),
          sortable: !0
        }, {
          key: "id",
          label: u("admin.users.columns.id"),
          sortable: !0
        }, {
          key: "username",
          label: u("admin.users.columns.username"),
          sortable: !0
        }, {
          key: "notes",
          label: u("admin.users.columns.notes"),
          sortable: !1
        }, ...I.value, {
          key: "role",
          label: u("admin.users.columns.role"),
          sortable: !0
        }, {
          key: "groups",
          label: u("admin.users.columns.groups"),
          sortable: !1
        }, {
          key: "subscriptions",
          label: u("admin.users.columns.subscriptions"),
          sortable: !1
        }, {
          key: "balance",
          label: u("admin.users.columns.balance"),
          sortable: !0
        }, {
          key: "balance_platform_quota",
          label: u("admin.users.columns.balancePlatformQuota"),
          sortable: !1
        }, {
          key: "usage",
          label: u("admin.users.columns.usage"),
          sortable: !1
        }, {
          key: "usage_anthropic",
          label: u("admin.users.columns.usageAnthropic"),
          sortable: !1
        }, {
          key: "usage_openai",
          label: u("admin.users.columns.usageOpenAI"),
          sortable: !1
        }, {
          key: "usage_gemini",
          label: u("admin.users.columns.usageGemini"),
          sortable: !1
        }, {
          key: "usage_antigravity",
          label: u("admin.users.columns.usageAntigravity"),
          sortable: !1
        }, {
          key: "concurrency",
          label: u("admin.users.columns.concurrency"),
          sortable: !0
        }, {
          key: "status",
          label: u("admin.users.columns.status"),
          sortable: !0
        }, {
          key: "last_active_at",
          label: u("admin.users.columns.lastActive"),
          sortable: !0
        }, {
          key: "last_used_at",
          label: u("admin.users.columns.lastUsed"),
          sortable: !0
        }, {
          key: "created_at",
          label: u("admin.users.columns.created"),
          sortable: !0
        }, {
          key: "actions",
          label: u("admin.users.columns.actions"),
          sortable: !1
        }]),
        b = K(() => G.value.filter(o => o.key !== "email" && o.key !== "actions")),
        m = ge(new Set()),
        A = ["notes", "groups", "subscriptions", "usage", "concurrency", "usage_anthropic", "usage_openai", "usage_gemini", "usage_antigravity", "balance_platform_quota"],
        O = new Set(["last_login_at"]),
        y = new Set(),
        x = {
          2: ["usage_anthropic", "usage_openai", "usage_gemini", "usage_antigravity"],
          3: ["balance_platform_quota"]
        },
        h = () => {
          try {
            const o = localStorage.getItem(Yt);
            if (o) {
              JSON.parse(o).filter(s => !O.has(s) && !y.has(s)).forEach(s => m.add(s));
              const S = Number(localStorage.getItem(tt) ?? "1");
              if (S < Ne) {
                let s = !1;
                for (let p = S + 1; p <= Ne; p++) for (const M of x[p] ?? []) O.has(M) || y.has(M) || m.has(M) || (m.add(M), s = !0);
                s ? g() : localStorage.setItem(tt, String(Ne));
              }
            } else A.forEach(r => m.add(r)), localStorage.setItem(tt, String(Ne));
          } catch (o) {
            console.error("Failed to load saved columns:", o), A.forEach(r => m.add(r));
          }
        },
        g = () => {
          try {
            localStorage.setItem(Yt, JSON.stringify([...m])), localStorage.setItem(tt, String(Ne));
          } catch (o) {
            console.error("Failed to save columns:", o);
          }
        },
        B = ["common", "usage", "all"];
      function c(o) {
        const r = o === "usage" ? ["email", "id", "usage", "usage_anthropic", "usage_openai", "usage_gemini", "usage_antigravity", "balance", "status", "actions"] : ["email", "id", "username", "role", "balance", "status", "last_active_at", "actions"];
        m.clear(), o !== "all" && G.value.forEach(S => {
          r.includes(S.key) || m.add(S.key);
        }), g();
      }
      const U = o => y.has(o),
        J = o => {
          if (y.has(o)) return;
          const r = m.has(o);
          m.has(o) ? m.delete(o) : m.add(o), g(), r && (o === "usage" || o.startsWith("usage_") || o.startsWith("attr_") || o === "balance_platform_quota") && $s(), o === "subscriptions" && ae(), r && o === "groups" && Be();
        },
        D = o => !m.has(o),
        Q = ["usage", "usage_anthropic", "usage_openai", "usage_gemini", "usage_antigravity"],
        j = {
          usage: null,
          usage_anthropic: "anthropic",
          usage_openai: "openai",
          usage_gemini: "gemini",
          usage_antigravity: "antigravity"
        },
        E = Q.filter(o => o !== "usage"),
        L = K(() => !m.has("usage") || E.some(o => !m.has(o))),
        _ = K(() => !m.has("groups")),
        $ = K(() => !m.has("balance_platform_quota")),
        v = K(() => $e.value.some(o => o.enabled && !m.has(`attr_${o.id}`))),
        f = K(() => G.value.filter(o => o.key === "email" || o.key === "actions" || !m.has(o.key))),
        R = k([]),
        C = k(!1),
        W = k(""),
        be = ge((() => {
          const o = {
              sort_by: "created_at",
              sort_order: "desc"
            },
            r = new Set(["email", "id", "username", "role", "balance", "concurrency", "status", "last_used_at", "last_active_at", "created_at"]);
          try {
            const S = localStorage.getItem(Xt);
            if (!S) return o;
            const s = JSON.parse(S),
              p = typeof s.key == "string" ? s.key : "";
            return r.has(p) ? {
              sort_by: p,
              sort_order: s.order === "asc" ? "asc" : "desc"
            } : o;
          } catch {
            return o;
          }
        })()),
        xe = k([]),
        Be = async () => {
          if (!(xe.value.length > 0)) try {
            xe.value = await Z.groups.getAll();
          } catch (o) {
            console.error("Failed to load groups:", o);
          }
        },
        st = k([]),
        Mt = async () => {
          if (!(st.value.length > 0)) try {
            st.value = await Z.groups.getAllIncludingInactive();
          } catch (o) {
            console.error("Failed to load groups for API key filter:", o);
          }
        },
        ke = o => {
          var s;
          const r = [],
            S = [];
          for (const p of xe.value) p.status !== "active" || p.subscription_type !== "standard" || (p.is_exclusive ? (s = o.allowed_groups) != null && s.includes(p.id) && r.push(p) : S.push(p));
          return {
            exclusive: r,
            publicGroups: S
          };
        },
        cs = K(() => {
          const o = [{
            value: "",
            label: u("admin.users.allAuthorizedGroups")
          }];
          for (const r of xe.value) r.status !== "active" || !r.is_exclusive || r.subscription_type !== "standard" || o.push({
            value: r.name,
            label: r.name
          });
          return o;
        }),
        ps = K(() => ha(st.value, {
          all: u("admin.users.allApiKeyGroups"),
          exclusive: u("admin.users.apiKeyGroupExclusive"),
          public: u("admin.users.apiKeyGroupPublic"),
          subscription: u("admin.users.apiKeyGroupSubscription"),
          disabled: u("admin.users.apiKeyGroupDisabled")
        })),
        se = ge({
          role: "",
          status: "",
          group: "",
          apiKeyGroup: null
        }),
        Ae = ge({}),
        ue = ge(new Set()),
        Fe = k(!1),
        Pe = k(!1),
        at = k(null),
        ot = k(null),
        zt = K(() => $e.value.filter(o => o.enabled)),
        ms = K(() => [{
          key: "role",
          name: u("admin.users.columns.role"),
          type: "select"
        }, {
          key: "status",
          name: u("admin.users.columns.status"),
          type: "select"
        }, {
          key: "group",
          name: u("admin.users.authorizedGroupFilter"),
          type: "select"
        }, {
          key: "apiKeyGroup",
          name: u("admin.users.apiKeyGroupFilter"),
          type: "select"
        }]),
        ys = () => {
          try {
            const o = localStorage.getItem(ts);
            o && JSON.parse(o).forEach(s => ue.add(s));
            const r = localStorage.getItem(es);
            if (r) {
              const S = JSON.parse(r);
              S.role && (se.role = S.role), S.status && (se.status = S.status), S.group && (se.group = S.group), typeof S.apiKeyGroup == "number" && (se.apiKeyGroup = S.apiKeyGroup), S.attributes && Object.assign(Ae, S.attributes);
            }
          } catch (o) {
            console.error("Failed to load saved filters:", o);
          }
        },
        lt = () => {
          try {
            localStorage.setItem(ts, JSON.stringify([...ue]));
            const o = {
              role: se.role,
              status: se.status,
              group: se.group,
              apiKeyGroup: se.apiKeyGroup,
              attributes: Ae
            };
            localStorage.setItem(es, JSON.stringify(o));
          } catch (o) {
            console.error("Failed to save filters:", o);
          }
        },
        Te = o => $e.value.find(r => r.id === o),
        we = k({}),
        He = k({}),
        je = (o, r) => {
          var S, s;
          return (s = (S = we.value[o]) == null ? void 0 : S.by_platform) == null ? void 0 : s.find(p => p.platform === r);
        },
        Ee = k(null),
        le = k((() => {
          try {
            const o = localStorage.getItem(Ut);
            if (!o) return null;
            const r = JSON.parse(o);
            if (!r.key || !Q.includes(r.key)) return null;
            const S = r.metric === "total" ? "total" : "today",
              s = r.order === "asc" ? "asc" : "desc";
            return {
              key: r.key,
              metric: S,
              order: s
            };
          } catch {
            return null;
          }
        })()),
        Ot = () => {
          try {
            le.value ? localStorage.setItem(Ut, JSON.stringify(le.value)) : localStorage.removeItem(Ut);
          } catch (o) {
            console.error("Failed to persist usage sort:", o);
          }
        },
        gs = () => {
          le.value && (le.value = null, Ee.value = null, Ot());
        },
        Gt = (o, r) => !!le.value && le.value.key === o && le.value.metric === r,
        It = (o, r) => Gt(o, r) ? le.value.order : null,
        fs = (o, r) => {
          const S = le.value;
          S && S.key === o && S.metric === r ? le.value = S.order === "desc" ? {
            key: o,
            metric: r,
            order: "asc"
          } : null : le.value = {
            key: o,
            metric: r,
            order: "desc"
          }, Ot(), Ee.value = null;
        },
        bs = o => {
          Ee.value = Ee.value === o ? null : o;
        },
        Rt = (o, r, S) => {
          var P;
          const s = we.value[o];
          if (!s) return 0;
          const p = j[r];
          if (p === null) return S === "today" ? s.today_actual_cost ?? 0 : s.total_actual_cost ?? 0;
          const M = (P = s.by_platform) == null ? void 0 : P.find(ee => ee.platform === p);
          return M ? S === "today" ? M.today_actual_cost ?? 0 : M.total_actual_cost ?? 0 : 0;
        },
        Lt = K(() => {
          const o = le.value;
          return o ? [...R.value].map((r, S) => ({
            row: r,
            index: S
          })).sort((r, S) => {
            const s = Rt(r.row.id, o.key, o.metric),
              p = Rt(S.row.id, o.key, o.metric);
            return s !== p ? o.order === "asc" ? s - p : p - s : r.index - S.index;
          }).map(r => r.row) : R.value;
        }),
        {
          selectedIds: rt,
          selectedCount: Ke,
          setSelectedIds: vs,
          clear: hs,
          removeMany: _s
        } = la({
          rows: Lt,
          getId: o => o.id
        }),
        xs = o => {
          vs(o.filter(r => typeof r == "number"));
        },
        ks = o => u("admin.users.bulkLimits.selectUser", {
          email: o.email
        }),
        $e = k([]),
        nt = k({}),
        de = ge({
          page: 1,
          page_size: oa(),
          total: 0,
          pages: 0
        }),
        Qe = k(!1),
        it = k(!1),
        ut = k(!1),
        qe = k(!1),
        Oe = k([]),
        dt = k(!1),
        ct = k(!1),
        pt = k(!1),
        mt = k(!1),
        yt = k(null),
        Re = k(null),
        gt = k(null),
        ft = k(null),
        Nt = o => {
          ft.value = o, mt.value = !0;
        },
        ws = () => {
          mt.value = !1, ft.value = null;
        };
      let Ce = null,
        Ve = 0;
      const Dt = async (o, r, S) => {
          if (o.length === 0) return;
          const s = [];
          L.value && s.push((async () => {
            try {
              const p = await Z.dashboard.getBatchUsersUsage(o);
              if (r != null && r.aborted || typeof S == "number" && S !== Ve) return;
              we.value = p.stats;
            } catch (p) {
              if (r != null && r.aborted) return;
              console.error("Failed to load usage stats:", p);
            }
          })()), $e.value.length > 0 && v.value && s.push((async () => {
            try {
              const p = await Z.userAttributes.getBatchUserAttributes(o);
              if (r != null && r.aborted || typeof S == "number" && S !== Ve) return;
              nt.value = p.attributes;
            } catch (p) {
              if (r != null && r.aborted) return;
              console.error("Failed to load user attribute values:", p);
            }
          })()), $.value && s.push((async () => {
            try {
              for (let M = 0; M < o.length; M += 6) {
                if (r != null && r.aborted || typeof S == "number" && S !== Ve) return;
                const P = o.slice(M, M + 6),
                  ee = await Promise.allSettled(P.map(ne => Z.users.getPlatformQuotas(ne)));
                if (r != null && r.aborted || typeof S == "number" && S !== Ve) return;
                const re = {
                  ...He.value
                };
                ee.forEach((ne, ye) => {
                  ne.status === "fulfilled" && (re[P[ye]] = ne.value.platform_quotas || []);
                }), He.value = re;
              }
            } catch (p) {
              if (r != null && r.aborted) return;
              console.error("Failed to load platform quotas:", p);
            }
          })()), s.length > 0 && (await Promise.allSettled(s));
        },
        $s = () => {
          const o = R.value.map(S => S.id);
          if (o.length === 0) return;
          const r = ++Ve;
          Dt(o, void 0, r);
        },
        Ge = k(null),
        Le = k(null),
        Cs = (o, r) => {
          if (Ge.value === o.id) me();else {
            const S = r.currentTarget;
            if (!S) {
              me();
              return;
            }
            const s = S.getBoundingClientRect(),
              p = 200,
              M = 240,
              P = 8,
              ee = window.innerWidth,
              re = window.innerHeight;
            let ne, ye;
            ee < 768 ? (ne = Math.max(P, Math.min(s.left + s.width / 2 - p / 2, ee - p - P)), ye = s.bottom + 4, ye + M > re - P && (ye = s.top - M - 4, ye < P && (ye = P))) : (ne = Math.max(P, Math.min(r.clientX - p, ee - p - P)), ye = r.clientY, ye + M > re - P && (ye = re - M - P)), Le.value = {
              top: ye,
              left: ne
            }, Ge.value = o.id;
          }
        },
        me = () => {
          Ge.value = null, Le.value = null;
        },
        Bt = o => {
          const r = o.target;
          !r.closest(".action-menu-trigger") && !r.closest(".action-menu-content") && me(), at.value && !at.value.contains(r) && (Fe.value = !1), ot.value && !ot.value.contains(r) && (Pe.value = !1), Ee.value !== null && !r.closest(".usage-sort-trigger") && (Ee.value = null), Me.value !== null && (Me.value = null);
        },
        bt = k(!1),
        vt = k(null),
        Me = k(null),
        Ss = o => {
          Me.value = Me.value === o ? null : o;
        },
        ht = k(!1),
        _t = k(null),
        xt = k(null),
        Ze = k(!1),
        Je = k(null),
        kt = k("add"),
        wt = k(!1),
        ze = k(null),
        Us = o => {
          const r = new Date(),
            s = new Date(o).getTime() - r.getTime();
          return Math.ceil(s / (1e3 * 60 * 60 * 24));
        },
        Ft = async () => {
          try {
            $e.value = await Z.userAttributes.listEnabledDefinitions();
          } catch (o) {
            console.error("Failed to load attribute definitions:", o);
          }
        },
        As = async () => {
          pt.value = !1, await Ft(), ae();
        },
        ae = async () => {
          var S, s;
          Ce == null || Ce.abort();
          const o = new AbortController();
          Ce = o;
          const {
            signal: r
          } = o;
          C.value = !0;
          try {
            const p = {};
            for (const [P, ee] of Object.entries(Ae)) ee && (p[Number(P)] = ee);
            const M = await Z.users.list(de.page, de.page_size, {
              role: se.role,
              status: se.status,
              search: W.value || void 0,
              group_name: se.group || void 0,
              api_key_group_id: se.apiKeyGroup ?? void 0,
              attributes: Object.keys(p).length > 0 ? p : void 0,
              include_subscriptions: !0,
              sort_by: be.sort_by,
              sort_order: be.sort_order
            }, {
              signal: r
            });
            if (r.aborted) return;
            if (R.value = M.items, de.total = M.total, de.pages = M.pages, we.value = {}, nt.value = {}, He.value = {}, M.items.length > 0) {
              const P = M.items.map(re => re.id),
                ee = ++Ve;
              window.setTimeout(() => {
                r.aborted || ee !== Ve || Dt(P, r, ee);
              }, 50);
            }
          } catch (p) {
            const M = p;
            if ((M == null ? void 0 : M.name) === "AbortError" || (M == null ? void 0 : M.name) === "CanceledError" || (M == null ? void 0 : M.code) === "ERR_CANCELED") return;
            const P = ((s = (S = p.response) == null ? void 0 : S.data) == null ? void 0 : s.detail) || p.message || u("admin.users.failedToLoad");
            d.showError(P), console.error("Error loading users:", p);
          } finally {
            Ce === o && (C.value = !1);
          }
        },
        Es = async () => {
          hs(), await ae();
        };
      let $t;
      const Vs = () => {
          clearTimeout($t), $t = setTimeout(() => {
            de.page = 1, ae();
          }, 300);
        },
        Ms = o => {
          const r = Math.max(1, Math.min(o, de.pages || 1));
          de.page = r, ae();
        },
        zs = o => {
          de.page_size = o, de.page = 1, ae();
        },
        Os = (o, r) => {
          gs(), be.sort_by = o, be.sort_order = r, de.page = 1, ae();
        },
        We = o => {
          const r = $e.value.find(S => S.id === o);
          return (r == null ? void 0 : r.name) || String(o);
        },
        Gs = o => {
          ue.has(o) ? (ue.delete(o), o === "role" && (se.role = ""), o === "status" && (se.status = ""), o === "group" && (se.group = ""), o === "apiKeyGroup" && (se.apiKeyGroup = null)) : (ue.add(o), o === "group" && Be(), o === "apiKeyGroup" && Mt()), lt(), de.page = 1, ae();
        },
        Is = o => {
          const r = `attr_${o.id}`;
          ue.has(r) ? (ue.delete(r), delete Ae[o.id]) : (ue.add(r), Ae[o.id] = ""), lt(), de.page = 1, ae();
        },
        Ye = (o, r) => {
          Ae[o] = r;
        },
        Se = () => {
          lt(), ae();
        },
        Rs = o => {
          yt.value = o, it.value = !0;
        },
        Ls = () => {
          it.value = !1, yt.value = null;
        },
        Ns = async o => {
          var S, s;
          const r = o.status === "active" ? "disabled" : "active";
          try {
            const p = await Z.users.toggleStatus(o.id, r);
            if (d.showSuccess(u(r === "active" ? "admin.users.userEnabled" : "admin.users.userDisabled")), C.value) {
              ae();
              return;
            }
            const M = R.value.find(P => P.id === o.id);
            M && (M.status = p.status, M.updated_at = p.updated_at);
          } catch (p) {
            d.showError(((s = (S = p.response) == null ? void 0 : S.data) == null ? void 0 : s.detail) || u("admin.users.failedToToggle")), console.error("Error toggling user status:", p);
          }
        },
        Ds = o => {
          gt.value = o, ct.value = !0;
        },
        Bs = () => {
          ct.value = !1, gt.value = null;
        },
        Fs = o => {
          vt.value = o, bt.value = !0;
        },
        Ps = () => {
          bt.value = !1, vt.value = null;
        },
        Ts = (o, r) => {
          Me.value = null, _t.value = o, xt.value = r, ht.value = !0;
        },
        Hs = () => {
          ht.value = !1, _t.value = null, xt.value = null;
        },
        js = o => {
          Re.value = o, qe.value = !0;
        },
        Ks = async () => {
          var o, r;
          if (Re.value) try {
            await Z.users.delete(Re.value.id), d.showSuccess(u("common.success")), qe.value = !1, Re.value = null, ae();
          } catch (S) {
            d.showError(((r = (o = S.response) == null ? void 0 : o.data) == null ? void 0 : r.detail) || u("admin.users.failedToDelete")), console.error("Error deleting user:", S);
          }
        },
        Qs = async () => {
          const o = Oe.value;
          Oe.value = [], dt.value = !0;
          const r = [];
          for (const s of o) try {
            await Z.users.delete(s), r.push(s);
          } catch (p) {
            console.error("Error deleting user:", p);
          }
          _s(r), r.length > 0 && (d.showSuccess(u("admin.users.bulkDelete.success", {
            count: r.length
          })), de.page = 1);
          const S = o.length - r.length;
          S > 0 && d.showError(u("admin.users.bulkDelete.failed", {
            count: S
          })), await ae(), dt.value = !1;
        },
        Ct = o => {
          Je.value = o, kt.value = "add", Ze.value = !0;
        },
        Pt = o => {
          Je.value = o, kt.value = "subtract", Ze.value = !0;
        },
        qs = () => {
          Ze.value = !1, Je.value = null;
        },
        Tt = o => {
          ze.value = o, wt.value = !0;
        },
        Zs = () => {
          wt.value = !1, ze.value = null;
        },
        Js = () => {
          ze.value && Ct(ze.value);
        },
        Ws = () => {
          ze.value && Pt(ze.value);
        },
        Ht = () => {
          me();
        };
      return Et(async () => {
        await Ft(), ys(), h(), ae(), (_.value || ue.has("group")) && Be(), ue.has("apiKeyGroup") && Mt(), document.addEventListener("click", Bt), window.addEventListener("scroll", Ht, !0);
      }), ss(() => {
        document.removeEventListener("click", Bt), window.removeEventListener("scroll", Ht, !0), clearTimeout($t), Ce == null || Ce.abort();
      }), (o, r) => (n(), ie(ra, null, {
        default: F(() => {
          var S;
          return [V(na, null, {
            filters: F(() => [e("div", uu, [e("div", du, [e("div", cu, [V(T, {
              name: "search",
              size: "md",
              class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            }), H(e("input", {
              "onUpdate:modelValue": r[0] || (r[0] = s => W.value = s),
              type: "text",
              placeholder: t(u)("admin.users.searchUsers"),
              class: "input pl-10",
              onInput: Vs
            }, null, 40, pu), [[Y, W.value]])]), ue.has("role") ? (n(), i("div", mu, [V(Ue, {
              modelValue: se.role,
              "onUpdate:modelValue": r[1] || (r[1] = s => se.role = s),
              options: [{
                value: "",
                label: t(u)("admin.users.allRoles")
              }, {
                value: "admin",
                label: t(u)("admin.users.admin")
              }, {
                value: "user",
                label: t(u)("admin.users.user")
              }],
              onChange: Se
            }, null, 8, ["modelValue", "options"])])) : z("", !0), ue.has("status") ? (n(), i("div", yu, [V(Ue, {
              modelValue: se.status,
              "onUpdate:modelValue": r[2] || (r[2] = s => se.status = s),
              options: [{
                value: "",
                label: t(u)("admin.users.allStatus")
              }, {
                value: "active",
                label: t(u)("common.active")
              }, {
                value: "disabled",
                label: t(u)("admin.users.disabled")
              }],
              onChange: Se
            }, null, 8, ["modelValue", "options"])])) : z("", !0), ue.has("group") ? (n(), i("div", gu, [V(Ue, {
              modelValue: se.group,
              "onUpdate:modelValue": r[3] || (r[3] = s => se.group = s),
              options: cs.value,
              searchable: "",
              creatable: "",
              "creatable-prefix": t(u)("admin.users.fuzzySearch"),
              "search-placeholder": t(u)("admin.users.searchAuthorizedGroups"),
              onChange: Se
            }, null, 8, ["modelValue", "options", "creatable-prefix", "search-placeholder"])])) : z("", !0), ue.has("apiKeyGroup") ? (n(), i("div", fu, [V(Ue, {
              modelValue: se.apiKeyGroup,
              "onUpdate:modelValue": r[4] || (r[4] = s => se.apiKeyGroup = s),
              options: ps.value,
              searchable: "",
              "search-placeholder": t(u)("admin.users.searchApiKeyGroups"),
              onChange: Se
            }, null, 8, ["modelValue", "options", "search-placeholder"])])) : z("", !0), (n(!0), i(q, null, te(Ae, (s, p) => {
              var M, P, ee, re;
              return n(), i(q, {
                key: p
              }, [ue.has(`attr_${p}`) ? (n(), i("div", bu, [["text", "textarea", "email", "url", "date"].includes(((M = Te(Number(p))) == null ? void 0 : M.type) || "text") ? (n(), i("input", {
                key: 0,
                value: s,
                onInput: ne => Ye(Number(p), ne.target.value),
                onKeyup: St(Se, ["enter"]),
                placeholder: We(Number(p)),
                class: "input w-full"
              }, null, 40, vu)) : ((P = Te(Number(p))) == null ? void 0 : P.type) === "number" ? (n(), i("input", {
                key: 1,
                value: s,
                type: "number",
                onInput: ne => Ye(Number(p), ne.target.value),
                onKeyup: St(Se, ["enter"]),
                placeholder: We(Number(p)),
                class: "input w-full"
              }, null, 40, hu)) : ["select", "multi_select"].includes(((ee = Te(Number(p))) == null ? void 0 : ee.type) || "") ? (n(), i("div", _u, [V(Ue, {
                "model-value": s,
                options: [{
                  value: "",
                  label: We(Number(p))
                }, ...(((re = Te(Number(p))) == null ? void 0 : re.options) || [])],
                "onUpdate:modelValue": ne => {
                  Ye(Number(p), String(ne ?? "")), Se();
                }
              }, null, 8, ["model-value", "options", "onUpdate:modelValue"])])) : (n(), i("input", {
                key: 3,
                value: s,
                onInput: ne => Ye(Number(p), ne.target.value),
                onKeyup: St(Se, ["enter"]),
                placeholder: We(Number(p)),
                class: "input w-full"
              }, null, 40, xu))])) : z("", !0)], 64);
            }), 128))]), e("div", ku, [e("div", wu, [e("button", {
              onClick: ae,
              disabled: C.value,
              class: "btn btn-secondary px-2 md:px-3",
              title: t(u)("common.refresh")
            }, [V(T, {
              name: "refresh",
              size: "md",
              class: oe(C.value ? "animate-spin" : "")
            }, null, 8, ["class"])], 8, $u), e("div", {
              class: "relative",
              ref_key: "filterDropdownRef",
              ref: at
            }, [e("button", {
              onClick: r[5] || (r[5] = s => Fe.value = !Fe.value),
              class: "btn btn-secondary px-2 md:px-3",
              title: t(u)("admin.users.filterSettings")
            }, [V(T, {
              name: "filter",
              size: "sm",
              class: "md:mr-1.5"
            }), e("span", Su, a(t(u)("admin.users.filterSettings")), 1)], 8, Cu), Fe.value ? (n(), i("div", Uu, [(n(!0), i(q, null, te(ms.value, s => (n(), i("button", {
              key: s.key,
              onClick: p => Gs(s.key),
              class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
            }, [e("span", null, a(s.name), 1), ue.has(s.key) ? (n(), ie(T, {
              key: 0,
              name: "check",
              size: "sm",
              class: "text-primary-500",
              "stroke-width": 2
            })) : z("", !0)], 8, Au))), 128)), zt.value.length > 0 ? (n(), i("div", Eu)) : z("", !0), (n(!0), i(q, null, te(zt.value, s => (n(), i("button", {
              key: s.id,
              onClick: p => Is(s),
              class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
            }, [e("span", null, a(s.name), 1), ue.has(`attr_${s.id}`) ? (n(), ie(T, {
              key: 0,
              name: "check",
              size: "sm",
              class: "text-primary-500",
              "stroke-width": 2
            })) : z("", !0)], 8, Vu))), 128))])) : z("", !0)], 512), e("div", {
              class: "relative",
              ref_key: "columnDropdownRef",
              ref: ot
            }, [e("button", {
              onClick: r[6] || (r[6] = s => Pe.value = !Pe.value),
              class: "btn btn-secondary px-2 md:px-3",
              title: t(u)("admin.users.columnSettings")
            }, [r[16] || (r[16] = e("svg", {
              class: "h-4 w-4 md:mr-1.5",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24",
              "stroke-width": "1.5"
            }, [e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125z"
            })], -1)), e("span", zu, a(t(u)("admin.users.columnSettings")), 1)], 8, Mu), Pe.value ? (n(), i("div", Ou, [e("div", Gu, [(n(), i(q, null, te(B, s => e("button", {
              key: s,
              type: "button",
              class: "btn btn-secondary btn-sm",
              onClick: p => c(s)
            }, a(t(u)(`admin.adminPages.users.columnPresets.${s}`)), 9, Iu)), 64))]), (n(!0), i(q, null, te(b.value, s => (n(), i("button", {
              key: s.key,
              disabled: U(s.key),
              onClick: p => J(s.key),
              class: oe(["flex w-full items-center justify-between px-4 py-2 text-left text-sm", U(s.key) ? "cursor-not-allowed text-gray-400 dark:text-gray-500" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"]),
              title: U(s.key) ? t(u)("admin.users.columnAlwaysVisible") : ""
            }, [e("span", null, a(s.label), 1), D(s.key) ? (n(), ie(T, {
              key: 0,
              name: "check",
              size: "sm",
              class: oe(U(s.key) ? "text-gray-400 dark:text-gray-500" : "text-primary-500"),
              "stroke-width": 2
            }, null, 8, ["class"])) : z("", !0)], 10, Ru))), 128))])) : z("", !0)], 512), e("button", {
              onClick: r[7] || (r[7] = s => pt.value = !0),
              class: "btn btn-secondary px-2 md:px-3",
              title: t(u)("admin.users.attributes.configButton")
            }, [V(T, {
              name: "cog",
              size: "sm",
              class: "md:mr-1.5"
            }), e("span", Nu, a(t(u)("admin.users.attributes.configButton")), 1)], 8, Lu)]), t(Ke) > 0 ? (n(), i("button", {
              key: 0,
              class: "btn btn-secondary flex-1 md:flex-initial",
              "data-test": "bulk-edit-limits",
              onClick: r[8] || (r[8] = s => ut.value = !0)
            }, [V(T, {
              name: "users",
              size: "md",
              class: "mr-2"
            }), X(" " + a(t(u)("admin.users.bulkLimits.action", {
              count: t(Ke)
            })), 1)])) : z("", !0), t(Ke) > 0 ? (n(), i("button", {
              key: 1,
              class: "btn btn-danger flex-1 md:flex-initial",
              "data-test": "bulk-delete-users",
              disabled: dt.value,
              onClick: r[9] || (r[9] = s => Oe.value = [...t(rt)])
            }, [V(T, {
              name: "trash",
              size: "md",
              class: "mr-2"
            }), X(" " + a(t(u)("admin.users.bulkDelete.action", {
              count: t(Ke)
            })), 1)], 8, Du)) : z("", !0), e("button", {
              onClick: r[10] || (r[10] = s => Qe.value = !0),
              class: "btn btn-primary flex-1 md:flex-initial"
            }, [V(T, {
              name: "plus",
              size: "md",
              class: "mr-2"
            }), X(" " + a(t(u)("admin.users.createUser")), 1)])])])]),
            table: F(() => [V(ia, {
              columns: f.value,
              data: Lt.value,
              loading: C.value,
              "row-key": "id",
              selectable: "",
              "selected-keys": t(rt),
              "selection-label": ks,
              "actions-count": 7,
              "server-side-sort": !0,
              "default-sort-key": "created_at",
              "default-sort-order": "desc",
              "sort-storage-key": Xt,
              onSort: Os,
              "onUpdate:selectedKeys": xs
            }, ta({
              "cell-email": F(({
                value: s
              }) => [e("div", Bu, [e("div", Fu, [e("span", Pu, a(s.charAt(0).toUpperCase()), 1)]), e("span", Tu, a(s), 1)])]),
              "cell-username": F(({
                value: s
              }) => [e("span", Hu, a(s || "-"), 1)]),
              "cell-notes": F(({
                value: s
              }) => [e("div", ju, [s ? (n(), i("span", {
                key: 0,
                title: s.length > 30 ? s : void 0,
                class: "block truncate text-sm text-gray-600 dark:text-gray-400"
              }, a(s.length > 30 ? s.substring(0, 25) + "..." : s), 9, Ku)) : (n(), i("span", Qu, "-"))])]),
              "cell-role": F(({
                value: s
              }) => [e("span", {
                class: oe(["badge", s === "admin" ? "badge-purple" : s === "vendor" ? "badge-blue" : "badge-gray"])
              }, a(s === "vendor" ? t(u)("admin.users.roles.vendor") : t(u)("admin.users.roles." + s)), 3)]),
              "cell-groups": F(({
                row: s
              }) => [xe.value.length > 0 ? (n(), i("div", Ju, [ke(s).exclusive.length > 0 ? (n(), i("span", {
                key: 0,
                class: "group/ex relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs",
                onClick: ve(p => Ss(s.id), ["stop"])
              }, [V(T, {
                name: "shield",
                size: "xs",
                class: "h-3.5 w-3.5 text-purple-500 dark:text-purple-400"
              }), e("span", Yu, a(ke(s).exclusive.length), 1), e("span", Xu, a(t(u)("admin.users.exclusiveLabel")), 1), Me.value !== s.id ? (n(), i("div", ed, [r[17] || (r[17] = e("div", {
                class: "absolute left-4 bottom-full border-4 border-transparent border-b-gray-900 dark:border-b-dark-600"
              }, null, -1)), e("div", td, [(n(!0), i(q, null, te(ke(s).exclusive, p => (n(), i("span", {
                key: p.id
              }, a(p.name), 1))), 128))])])) : z("", !0), Me.value === s.id ? (n(), i("div", sd, [e("div", ad, a(t(u)("admin.users.clickToReplace")), 1), (n(!0), i(q, null, te(ke(s).exclusive, p => (n(), i("div", {
                key: p.id,
                class: "flex cursor-pointer items-center gap-2 px-3 py-2 text-gray-700 transition-colors hover:bg-primary-50 hover:text-primary-600 dark:text-dark-200 dark:hover:bg-primary-900/30 dark:hover:text-primary-400",
                onClick: ve(M => Ts(s, p), ["stop"])
              }, [V(T, {
                name: "swap",
                size: "xs",
                class: "h-3.5 w-3.5 flex-shrink-0 opacity-50"
              }), e("span", ld, a(p.name), 1)], 8, od))), 128))])) : z("", !0)], 8, Wu)) : z("", !0), ke(s).publicGroups.length > 0 ? (n(), i("span", rd, [V(T, {
                name: "globe",
                size: "xs",
                class: "h-3.5 w-3.5 text-gray-400 dark:text-dark-500"
              }), e("span", nd, a(ke(s).publicGroups.length), 1), e("span", id, a(t(u)("admin.users.publicLabel")), 1), e("div", ud, [r[18] || (r[18] = e("div", {
                class: "absolute left-4 bottom-full border-4 border-transparent border-b-gray-900 dark:border-b-dark-600"
              }, null, -1)), e("div", dd, [(n(!0), i(q, null, te(ke(s).publicGroups, p => (n(), i("span", {
                key: p.id
              }, a(p.name), 1))), 128))])])])) : z("", !0), ke(s).exclusive.length === 0 && ke(s).publicGroups.length === 0 ? (n(), i("span", cd, "-")) : z("", !0)])) : (n(), i("span", pd, "-"))]),
              "cell-subscriptions": F(({
                row: s
              }) => [s.subscriptions && s.subscriptions.length > 0 ? (n(), i("div", md, [(n(!0), i(q, null, te(s.subscriptions, p => {
                var M, P, ee, re;
                return n(), ie(ls, {
                  key: p.id,
                  name: ((M = p.group) == null ? void 0 : M.name) || "",
                  platform: (P = p.group) == null ? void 0 : P.platform,
                  "subscription-type": (ee = p.group) == null ? void 0 : ee.subscription_type,
                  "rate-multiplier": (re = p.group) == null ? void 0 : re.rate_multiplier,
                  "days-remaining": p.expires_at ? Us(p.expires_at) : null,
                  title: p.expires_at ? t(De)(p.expires_at) : ""
                }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier", "days-remaining", "title"]);
              }), 128))])) : (n(), i("span", yd, [V(T, {
                name: "ban",
                size: "xs",
                class: "h-3.5 w-3.5"
              }), e("span", null, a(t(u)("admin.users.noSubscription")), 1)]))]),
              "cell-balance": F(({
                value: s,
                row: p
              }) => [e("div", gd, [e("div", fd, [e("button", {
                class: "font-medium text-gray-900 underline decoration-dashed decoration-gray-300 underline-offset-4 transition-colors hover:text-primary-600 dark:text-white dark:decoration-dark-500 dark:hover:text-primary-400",
                onClick: M => Tt(p)
              }, " $" + a(s.toFixed(2)), 9, bd), e("div", vd, [X(a(t(u)("admin.users.balanceHistoryTip")) + " ", 1), r[19] || (r[19] = e("div", {
                class: "absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-dark-600"
              }, null, -1))])]), e("button", {
                onClick: ve(M => Ct(p), ["stop"]),
                class: "rounded px-2 py-0.5 text-xs font-medium text-emerald-600 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/20",
                title: t(u)("admin.users.deposit")
              }, a(t(u)("admin.users.deposit")), 9, hd)])]),
              "cell-balance_platform_quota": F(({
                row: s
              }) => [e("button", {
                type: "button",
                class: "block text-left underline decoration-dashed decoration-gray-300 underline-offset-4 transition-colors hover:decoration-primary-400 dark:decoration-dark-500",
                title: t(u)("admin.users.platformQuota.cellColumnTooltip"),
                onClick: p => Nt(s)
              }, [V(ol, {
                quotas: He.value[s.id]
              }, null, 8, ["quotas"])], 8, _d)]),
              "cell-usage": F(({
                row: s
              }) => {
                var p, M, P, ee, re;
                return [V(Io, {
                  today: ((p = we.value[s.id]) == null ? void 0 : p.today_actual_cost) ?? 0,
                  total: ((M = we.value[s.id]) == null ? void 0 : M.total_actual_cost) ?? 0,
                  "today-including-zero-output": (P = we.value[s.id]) == null ? void 0 : P.today_actual_cost_including_zero_output,
                  "total-including-zero-output": (ee = we.value[s.id]) == null ? void 0 : ee.total_actual_cost_including_zero_output,
                  "by-platform": (re = we.value[s.id]) == null ? void 0 : re.by_platform
                }, null, 8, ["today", "total", "today-including-zero-output", "total-including-zero-output", "by-platform"])];
              }),
              "cell-usage_anthropic": F(({
                row: s
              }) => [V(et, {
                usage: je(s.id, "anthropic")
              }, null, 8, ["usage"])]),
              "cell-usage_openai": F(({
                row: s
              }) => [V(et, {
                usage: je(s.id, "openai")
              }, null, 8, ["usage"])]),
              "cell-usage_gemini": F(({
                row: s
              }) => [V(et, {
                usage: je(s.id, "gemini")
              }, null, 8, ["usage"])]),
              "cell-usage_antigravity": F(({
                row: s
              }) => [V(et, {
                usage: je(s.id, "antigravity")
              }, null, 8, ["usage"])]),
              "cell-concurrency": F(({
                row: s
              }) => [V(fo, {
                current: s.current_concurrency ?? 0,
                max: s.concurrency
              }, null, 8, ["current", "max"])]),
              "cell-status": F(({
                value: s
              }) => [e("div", Ed, [e("span", {
                class: oe(["inline-block h-2 w-2 rounded-full", s === "active" ? "bg-green-500" : "bg-red-500"])
              }, null, 2), e("span", Vd, a(s === "active" ? t(u)("common.active") : t(u)("admin.users.disabled")), 1)])]),
              "cell-created_at": F(({
                value: s
              }) => [e("span", Md, a(t(De)(s)), 1)]),
              "cell-last_used_at": F(({
                value: s
              }) => [e("span", zd, a(s ? t(De)(s) : "-"), 1)]),
              "cell-last_active_at": F(({
                value: s
              }) => [e("span", Od, a(s ? t(De)(s) : "-"), 1)]),
              "cell-actions": F(({
                row: s
              }) => [e("div", Gd, [e("button", {
                onClick: p => Rs(s),
                class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400"
              }, [V(T, {
                name: "edit",
                size: "sm"
              }), e("span", Rd, a(t(u)("common.edit")), 1)], 8, Id), s.role !== "admin" ? (n(), i("button", {
                key: 0,
                onClick: p => Ns(s),
                class: oe(["flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors", s.status === "active" ? "hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-orange-900/20 dark:hover:text-orange-400" : "hover:bg-green-50 hover:text-green-600 dark:hover:bg-green-900/20 dark:hover:text-green-400"])
              }, [s.status === "active" ? (n(), ie(T, {
                key: 0,
                name: "ban",
                size: "sm"
              })) : (n(), ie(T, {
                key: 1,
                name: "checkCircle",
                size: "sm"
              })), e("span", Nd, a(s.status === "active" ? t(u)("admin.users.disable") : t(u)("admin.users.enable")), 1)], 10, Ld)) : z("", !0), e("button", {
                onClick: p => Cs(s, p),
                class: oe(["action-menu-trigger flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-dark-700 dark:hover:text-white", {
                  "bg-gray-100 text-gray-900 dark:bg-dark-700 dark:text-white": Ge.value === s.id
                }])
              }, [V(T, {
                name: "more",
                size: "sm"
              }), e("span", Bd, a(t(u)("common.more")), 1)], 10, Dd)])]),
              empty: F(() => [V(da, {
                title: t(u)("admin.users.noUsersYet"),
                description: t(u)("admin.users.createFirstUser"),
                "action-text": t(u)("admin.users.createUser"),
                onAction: r[11] || (r[11] = s => Qe.value = !0)
              }, null, 8, ["title", "description", "action-text"])]),
              _: 2
            }, [te($e.value.filter(s => s.enabled), s => ({
              name: `cell-attr_${s.id}`,
              fn: F(({
                row: p
              }) => [e("div", qu, [e("span", {
                class: "block truncate text-sm text-gray-700 dark:text-gray-300",
                title: l(p.id, s.id)
              }, a(l(p.id, s.id)), 9, Zu)])])
            })), te(Q, s => ({
              name: `header-${s}`,
              fn: F(({
                column: p
              }) => [e("div", xd, [e("span", null, a(p.label), 1), e("div", kd, [e("button", {
                type: "button",
                class: oe(["flex items-center gap-1 rounded px-1 py-0.5 transition-colors hover:bg-gray-200 dark:hover:bg-dark-700", le.value && le.value.key === s ? "text-primary-600 dark:text-primary-400" : "text-gray-400 dark:text-dark-500"]),
                title: t(u)("admin.users.sortBy"),
                "data-test": `usage-sort-trigger-${s}`,
                onClick: ve(M => bs(s), ["stop"])
              }, [le.value && le.value.key === s ? (n(), i("span", $d, a(le.value.metric === "today" ? t(u)("admin.users.today") : t(u)("admin.users.total")), 1)) : z("", !0), le.value && le.value.key === s ? (n(), i("svg", {
                key: 1,
                class: oe(["h-3.5 w-3.5", {
                  "rotate-180": le.value.order === "desc"
                }]),
                fill: "currentColor",
                viewBox: "0 0 20 20"
              }, [...(r[20] || (r[20] = [e("path", {
                "fill-rule": "evenodd",
                d: "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z",
                "clip-rule": "evenodd"
              }, null, -1)]))], 2)) : (n(), i("svg", Cd, [...(r[21] || (r[21] = [e("path", {
                d: "M10 3l-4 5h8l-4-5zM10 17l4-5H6l4 5z"
              }, null, -1)]))]))], 10, wd), Ee.value === s ? (n(), i("div", Sd, [(n(), i(q, null, te(["today", "total"], M => e("button", {
                key: M,
                type: "button",
                class: oe(["flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-xs normal-case tracking-normal hover:bg-gray-100 dark:hover:bg-dark-700", Gt(s, M) ? "font-medium text-primary-600 dark:text-primary-400" : "text-gray-700 dark:text-gray-300"]),
                "data-test": `usage-sort-${s}-${M}`,
                onClick: ve(P => fs(s, M), ["stop"])
              }, [e("span", null, a(M === "today" ? t(u)("admin.users.today") : t(u)("admin.users.total")), 1), It(s, M) ? (n(), i("svg", {
                key: 0,
                class: oe(["h-3 w-3", {
                  "rotate-180": It(s, M) === "desc"
                }]),
                fill: "currentColor",
                viewBox: "0 0 20 20"
              }, [...(r[22] || (r[22] = [e("path", {
                "fill-rule": "evenodd",
                d: "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z",
                "clip-rule": "evenodd"
              }, null, -1)]))], 2)) : z("", !0)], 10, Ud)), 64)), e("div", Ad, a(t(u)("admin.users.sortCurrentPageOnly")), 1)])) : z("", !0)])])])
            }))]), 1032, ["columns", "data", "loading", "selected-keys"])]),
            pagination: F(() => [de.total > 0 ? (n(), ie(ua, {
              key: 0,
              page: de.page,
              total: de.total,
              "page-size": de.page_size,
              "onUpdate:page": Ms,
              "onUpdate:pageSize": zs
            }, null, 8, ["page", "total", "page-size"])) : z("", !0)]),
            _: 1
          }), (n(), ie(as, {
            to: "body"
          }, [Ge.value !== null && Le.value ? (n(), i("div", {
            key: 0,
            class: "action-menu-content fixed z-[9999] w-48 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/5 dark:bg-dark-800 dark:ring-white/10",
            style: os({
              top: Le.value.top + "px",
              left: Le.value.left + "px"
            })
          }, [e("div", Fd, [(n(!0), i(q, null, te(R.value, s => (n(), i(q, {
            key: s.id
          }, [s.id === Ge.value ? (n(), i(q, {
            key: 0
          }, [e("button", {
            onClick: p => {
              Ds(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [V(T, {
            name: "key",
            size: "sm",
            class: "text-gray-400",
            "stroke-width": 2
          }), X(" " + a(t(u)("admin.users.apiKeys")), 1)], 8, Pd), e("button", {
            onClick: p => {
              Fs(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [V(T, {
            name: "users",
            size: "sm",
            class: "text-gray-400",
            "stroke-width": 2
          }), X(" " + a(t(u)("admin.users.groups")), 1)], 8, Td), r[24] || (r[24] = e("div", {
            class: "my-1 border-t border-gray-100 dark:border-dark-700"
          }, null, -1)), e("button", {
            onClick: p => {
              Ct(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [V(T, {
            name: "plus",
            size: "sm",
            class: "text-emerald-500",
            "stroke-width": 2
          }), X(" " + a(t(u)("admin.users.deposit")), 1)], 8, Hd), e("button", {
            onClick: p => {
              Pt(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [r[23] || (r[23] = e("svg", {
            class: "h-4 w-4 text-amber-500",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [e("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M20 12H4"
          })], -1)), X(" " + a(t(u)("admin.users.withdraw")), 1)], 8, jd), e("button", {
            onClick: p => {
              Nt(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [V(T, {
            name: "chartBar",
            size: "sm",
            class: "text-gray-400",
            "stroke-width": 2
          }), X(" " + a(t(u)("admin.users.platformQuota.menuItem")), 1)], 8, Kd), e("button", {
            onClick: p => {
              Tt(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
          }, [V(T, {
            name: "dollar",
            size: "sm",
            class: "text-gray-400",
            "stroke-width": 2
          }), X(" " + a(t(u)("admin.users.balanceHistory")), 1)], 8, Qd), r[25] || (r[25] = e("div", {
            class: "my-1 border-t border-gray-100 dark:border-dark-700"
          }, null, -1)), s.role !== "admin" ? (n(), i("button", {
            key: 0,
            onClick: p => {
              js(s), me();
            },
            class: "flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
          }, [V(T, {
            name: "trash",
            size: "sm",
            "stroke-width": 2
          }), X(" " + a(t(u)("common.delete")), 1)], 8, qd)) : z("", !0)], 64)) : z("", !0)], 64))), 128))])], 4)) : z("", !0)])), V(At, {
            show: qe.value,
            title: t(u)("admin.users.deleteUser"),
            message: t(u)("admin.users.deleteConfirm", {
              email: (S = Re.value) == null ? void 0 : S.email
            }),
            danger: !0,
            onConfirm: Ks,
            onCancel: r[12] || (r[12] = s => qe.value = !1)
          }, null, 8, ["show", "title", "message"]), V(At, {
            show: Oe.value.length > 0,
            title: t(u)("admin.users.bulkDelete.title"),
            message: t(u)("admin.users.bulkDelete.confirm", {
              count: Oe.value.length
            }),
            "confirm-text": t(u)("common.delete"),
            danger: "",
            onConfirm: Qs,
            onCancel: r[13] || (r[13] = s => Oe.value = [])
          }, null, 8, ["show", "title", "message", "confirm-text"]), V($l, {
            show: Qe.value,
            onClose: r[14] || (r[14] = s => Qe.value = !1),
            onSuccess: ae
          }, null, 8, ["show"]), V(sr, {
            show: it.value,
            user: yt.value,
            onClose: Ls,
            onSuccess: ae
          }, null, 8, ["show", "user"]), V(br, {
            show: ut.value,
            "selected-ids": t(rt),
            onClose: r[15] || (r[15] = s => ut.value = !1),
            onSuccess: Es
          }, null, 8, ["show", "selected-ids"]), V(qr, {
            show: mt.value,
            user: ft.value,
            onClose: ws,
            onSuccess: ae
          }, null, 8, ["show", "user"]), V(xn, {
            show: ct.value,
            user: gt.value,
            onClose: Bs
          }, null, 8, ["show", "user"]), V(Ui, {
            show: bt.value,
            user: vt.value,
            onClose: Ps,
            onSuccess: ae
          }, null, 8, ["show", "user"]), V(Hi, {
            show: Ze.value,
            user: Je.value,
            operation: kt.value,
            onClose: qs,
            onSuccess: ae
          }, null, 8, ["show", "user", "operation"]), V(ya, {
            show: wt.value,
            user: ze.value,
            onClose: Zs,
            onDeposit: Js,
            onWithdraw: Ws
          }, null, 8, ["show", "user"]), V(iu, {
            show: ht.value,
            user: _t.value,
            "old-group": xt.value,
            "all-groups": xe.value,
            onClose: Hs,
            onSuccess: ae
          }, null, 8, ["show", "user", "old-group", "all-groups"]), V(po, {
            show: pt.value,
            onClose: As
          }, null, 8, ["show"])];
        }),
        _: 1
      }));
    }
  });
export { $c as default };
