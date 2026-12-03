import { g as D, a as j, d as W, y as _, B as d, z as O, c as S, A as e, D as f, E as s, u as a, G as b, F as M, l as T, P as R, r as F, W as H, C as q } from "./vendor-vue-mZacBF33.js";
import { S as U } from "./Select-Cc9QzODT.js";
import { _ as z, I as K, aI as L } from "./index-BTWvRt85.js";
import { u as B } from "./vendor-i18n-1r-cM2kS.js";
import { C as A, k as G, l as Y, n as Z, _ as J, i as Q, p as I, v as X } from "./ModelTagInput.vue_vue_type_script_setup_true_lang-DGc6XDgE.js";
import { R as ee } from "./channel-SyyoV7lJ.js";
function ql(l) {
  const V = l.delay ?? 300,
    t = new Map(),
    o = new Map(),
    x = new Map(),
    g = h => {
      const c = t.get(h);
      c && (clearTimeout(c), t.delete(h));
      const n = o.get(h);
      n && (n.abort(), o.delete(h)), x.delete(h);
    },
    y = () => {
      new Set([...t.keys(), ...o.keys(), ...x.keys()]).forEach(c => g(c));
    },
    P = (h, c) => {
      const n = (x.get(h) ?? 0) + 1;
      x.set(h, n);
      const m = t.get(h);
      m && (clearTimeout(m), t.delete(h));
      const w = o.get(h);
      w && (w.abort(), o.delete(h));
      const E = setTimeout(async () => {
        var u;
        t.delete(h);
        const $ = new AbortController();
        o.set(h, $);
        const C = x.get(h);
        try {
          const i = await l.search(c, {
            key: h,
            signal: $.signal
          });
          if ($.signal.aborted || x.get(h) !== C) return;
          l.onSuccess(h, i);
        } catch (i) {
          if ($.signal.aborted || x.get(h) !== C) return;
          (u = l.onError) == null || u.call(l, h, i);
        } finally {
          o.get(h) === $ && o.delete(h);
        }
      }, V);
      t.set(h, E);
    };
  return D() && j(() => {
    y();
  }), {
    trigger: P,
    clearKey: g,
    clearAll: y
  };
}
const te = {
    key: 0,
    class: "pricing-interval-grid grid min-w-0 flex-1 gap-2"
  },
  le = {
    class: "text-xs text-gray-400"
  },
  ne = ["value"],
  ie = {
    class: "text-xs text-gray-400"
  },
  ae = {
    class: "text-gray-300"
  },
  re = ["value"],
  se = {
    class: "text-xs text-gray-400"
  },
  oe = {
    key: 0,
    class: "text-red-500"
  },
  ue = ["value"],
  de = {
    class: "text-xs text-gray-400"
  },
  ce = {
    key: 0,
    class: "text-red-500"
  },
  me = ["value"],
  pe = {
    class: "text-xs text-gray-400"
  },
  _e = ["value"],
  he = {
    key: 0
  },
  xe = {
    class: "text-xs text-gray-400"
  },
  ye = ["value"],
  ve = {
    key: 1
  },
  ge = {
    class: "text-xs text-gray-400"
  },
  fe = ["value"],
  be = {
    class: "text-xs text-gray-400"
  },
  ke = ["value"],
  $e = {
    class: "text-xs text-gray-400"
  },
  we = ["value"],
  Pe = {
    class: "text-xs text-gray-400"
  },
  Ie = ["value"],
  Me = {
    class: "text-xs text-gray-400"
  },
  Te = ["value"],
  Ve = {
    class: "text-xs text-gray-400"
  },
  Ee = ["value"],
  Ce = {
    class: "w-24"
  },
  Re = {
    class: "text-xs text-gray-400"
  },
  Se = ["value", "placeholder"],
  qe = {
    class: "w-20"
  },
  ze = {
    class: "text-xs text-gray-400"
  },
  Ne = ["value"],
  Oe = {
    class: "w-20"
  },
  Ue = {
    class: "text-xs text-gray-400"
  },
  We = {
    class: "text-gray-300"
  },
  Be = ["value"],
  De = {
    class: "flex-1"
  },
  Ke = {
    class: "text-xs text-gray-400"
  },
  je = {
    key: 0,
    class: "text-red-500"
  },
  Fe = ["value"],
  He = W({
    __name: "IntervalRow",
    props: {
      interval: {},
      mode: {},
      platform: {},
      enableMultipliers: {
        type: Boolean
      }
    },
    emits: ["update", "remove"],
    setup(l, {
      emit: V
    }) {
      const {
          t
        } = B(),
        o = l,
        x = V,
        g = S(() => {
          const c = o.interval;
          return (c.input_price == null || c.input_price === "") && (c.output_price == null || c.output_price === "") && (c.cache_write_price == null || c.cache_write_price === "") && (c.cache_write_1h_price == null || c.cache_write_1h_price === "") && (c.cache_write_12h_price == null || c.cache_write_12h_price === "") && (c.cache_read_price == null || c.cache_read_price === "") && (c.input_multiplier == null || c.input_multiplier === "") && (c.output_multiplier == null || c.output_multiplier === "") && (c.cache_write_multiplier == null || c.cache_write_multiplier === "") && (c.cache_read_multiplier == null || c.cache_read_multiplier === "") && (c.per_request_price == null || c.per_request_price === "");
        });
      function y(c, n) {
        x("update", {
          ...o.interval,
          [c]: n === "" ? null : n
        });
      }
      function P(c) {
        const n = Math.trunc(Number(c));
        return isNaN(n) ? 0 : n;
      }
      function h(c) {
        if (c === "") return null;
        const n = Math.trunc(Number(c));
        return isNaN(n) ? null : n;
      }
      return (c, n) => (d(), _("div", {
        class: O(["flex items-start gap-2 rounded border p-2", g.value ? "border-red-400 bg-red-50 dark:border-red-500 dark:bg-red-950/20" : "border-gray-200 bg-white dark:border-dark-500 dark:bg-dark-700"])
      }, [l.mode === "token" ? (d(), _("div", te, [e("div", null, [e("label", le, s(a(t)("admin.channels.form.minTokens")), 1), e("input", {
        value: l.interval.min_tokens,
        onInput: n[0] || (n[0] = m => y("min_tokens", P(m.target.value))),
        type: "number",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, ne)]), e("div", null, [e("label", ie, [b(s(a(t)("admin.channels.form.maxTokens")) + " ", 1), e("span", ae, s(a(t)("admin.channels.form.inclusive")), 1)]), e("input", {
        value: l.interval.max_tokens ?? "",
        onInput: n[1] || (n[1] = m => y("max_tokens", h(m.target.value))),
        type: "number",
        min: "0",
        class: "input mt-0.5 text-xs",
        placeholder: "∞"
      }, null, 40, re)]), e("div", null, [e("label", se, [b(s(a(t)("admin.channels.form.inputPrice")) + " ", 1), g.value ? (d(), _("span", oe, "*")) : f("", !0), n[17] || (n[17] = b()), n[18] || (n[18] = e("span", {
        class: "text-gray-300"
      }, "$/M", -1))]), e("input", {
        value: l.interval.input_price,
        onInput: n[2] || (n[2] = m => y("input_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, ue)]), e("div", null, [e("label", de, [b(s(a(t)("admin.channels.form.outputPrice")) + " ", 1), g.value ? (d(), _("span", ce, "*")) : f("", !0), n[19] || (n[19] = b()), n[20] || (n[20] = e("span", {
        class: "text-gray-300"
      }, "$/M", -1))]), e("input", {
        value: l.interval.output_price,
        onInput: n[3] || (n[3] = m => y("output_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, me)]), e("div", null, [e("label", pe, [b(s(a(t)(o.platform === "openai" ? "admin.channels.form.cacheWrite30mPrice" : "admin.channels.form.cacheWrite5mPriceShort")) + " ", 1), n[21] || (n[21] = e("span", {
        class: "text-gray-300"
      }, "$/M", -1))]), e("input", {
        value: l.interval.cache_write_price,
        onInput: n[4] || (n[4] = m => y("cache_write_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, _e)]), o.platform !== "openai" ? (d(), _("div", he, [e("label", xe, [b(s(a(t)("admin.channels.form.cacheWrite1hPriceShort")) + " ", 1), n[22] || (n[22] = e("span", {
        class: "text-gray-300"
      }, "$/M", -1))]), e("input", {
        value: l.interval.cache_write_1h_price,
        onInput: n[5] || (n[5] = m => y("cache_write_1h_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, ye)])) : f("", !0), o.platform === "openai" ? (d(), _("div", ve, [e("label", ge, [b(s(a(t)("admin.channels.form.cacheWrite12hPriceShort")) + " ", 1), n[23] || (n[23] = e("span", {
        class: "text-gray-300"
      }, "$/M", -1))]), e("input", {
        value: l.interval.cache_write_12h_price,
        onInput: n[6] || (n[6] = m => y("cache_write_12h_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, fe)])) : f("", !0), e("div", null, [e("label", be, [b(s(a(t)("admin.channels.form.cacheReadPriceShort")) + " ", 1), n[24] || (n[24] = e("span", {
        class: "text-gray-300"
      }, "$/M", -1))]), e("input", {
        value: l.interval.cache_read_price,
        onInput: n[7] || (n[7] = m => y("cache_read_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, ke)]), l.enableMultipliers ? (d(), _(M, {
        key: 2
      }, [e("div", null, [e("label", $e, s(a(t)("admin.channels.form.inputMultiplier")), 1), e("input", {
        value: l.interval.input_multiplier,
        onInput: n[8] || (n[8] = m => y("input_multiplier", m.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-xs"
      }, null, 40, we)]), e("div", null, [e("label", Pe, s(a(t)("admin.channels.form.outputMultiplier")), 1), e("input", {
        value: l.interval.output_multiplier,
        onInput: n[9] || (n[9] = m => y("output_multiplier", m.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-xs"
      }, null, 40, Ie)]), e("div", null, [e("label", Me, s(a(t)("admin.channels.form.cacheWriteMultiplier")), 1), e("input", {
        value: l.interval.cache_write_multiplier,
        onInput: n[10] || (n[10] = m => y("cache_write_multiplier", m.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-xs"
      }, null, 40, Te)]), e("div", null, [e("label", Ve, s(a(t)("admin.channels.form.cacheReadMultiplier")), 1), e("input", {
        value: l.interval.cache_read_multiplier,
        onInput: n[11] || (n[11] = m => y("cache_read_multiplier", m.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-xs"
      }, null, 40, Ee)])], 64)) : f("", !0)])) : (d(), _(M, {
        key: 1
      }, [e("div", Ce, [e("label", Re, s(l.mode === "image" ? a(t)("admin.channels.form.resolution") : a(t)("admin.channels.form.tierLabel")), 1), e("input", {
        value: l.interval.tier_label,
        onInput: n[12] || (n[12] = m => y("tier_label", m.target.value)),
        type: "text",
        class: "input mt-0.5 text-xs",
        placeholder: l.mode === "image" ? "1K / 2K / 4K" : ""
      }, null, 40, Se)]), e("div", qe, [e("label", ze, s(a(t)("admin.channels.form.minTokens")), 1), e("input", {
        value: l.interval.min_tokens,
        onInput: n[13] || (n[13] = m => y("min_tokens", P(m.target.value))),
        type: "number",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, Ne)]), e("div", Oe, [e("label", Ue, [b(s(a(t)("admin.channels.form.maxTokens")) + " ", 1), e("span", We, s(a(t)("admin.channels.form.inclusive")), 1)]), e("input", {
        value: l.interval.max_tokens ?? "",
        onInput: n[14] || (n[14] = m => y("max_tokens", h(m.target.value))),
        type: "number",
        min: "0",
        class: "input mt-0.5 text-xs",
        placeholder: "∞"
      }, null, 40, Be)]), e("div", De, [e("label", Ke, [b(s(a(t)("admin.channels.form.perRequestPrice")) + " ", 1), g.value ? (d(), _("span", je, "*")) : f("", !0), n[25] || (n[25] = b()), n[26] || (n[26] = e("span", {
        class: "text-gray-300"
      }, "$", -1))]), e("input", {
        value: l.interval.per_request_price,
        onInput: n[15] || (n[15] = m => y("per_request_price", m.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-xs"
      }, null, 40, Fe)])], 64)), e("button", {
        type: "button",
        onClick: n[16] || (n[16] = m => x("remove")),
        class: "mt-4 rounded p-0.5 text-gray-400 hover:text-red-500"
      }, [T(z, {
        name: "x",
        size: "sm"
      })])], 2));
    }
  }),
  N = K(He, [["__scopeId", "data-v-a94bccfe"]]),
  Le = {
    class: "mt-3 border-t border-gray-200 pt-3 dark:border-dark-600"
  },
  Ae = {
    class: "flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
  },
  Ge = {
    class: "min-w-0 flex-1 sm:max-w-2xl"
  },
  Ye = {
    class: "block text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  Ze = {
    class: "mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
  },
  Je = {
    class: "min-w-0"
  },
  Qe = {
    class: "block text-xs text-gray-400"
  },
  Xe = {
    class: "min-w-0"
  },
  et = {
    class: "block text-xs text-gray-400"
  },
  tt = {
    key: 0,
    class: "mt-3 space-y-3"
  },
  lt = {
    class: "min-w-0"
  },
  nt = ["for"],
  it = ["id", "value", "onInput"],
  at = {
    class: "min-w-0"
  },
  rt = ["for"],
  st = ["id", "value", "onInput"],
  ot = {
    class: "min-w-0"
  },
  ut = ["for"],
  dt = ["id", "value", "onInput", "onBlur"],
  ct = ["title", "aria-label", "data-testid", "onClick"],
  mt = W({
    __name: "TimePricingSection",
    props: {
      modelValue: {}
    },
    emits: ["update:modelValue"],
    setup(l, {
      emit: V
    }) {
      var C;
      const {
          t
        } = B(),
        o = l,
        x = V,
        g = `time-pricing-${(C = D()) == null ? void 0 : C.uid}`,
        y = A.map(u => {
          const i = G(u);
          return {
            value: u,
            label: i ? `${u} (${i})` : u
          };
        }),
        P = S(() => [{
          value: !1,
          label: t("admin.channels.form.timePricingEveryDay")
        }, {
          value: !0,
          label: t("admin.channels.form.timePricingWeekdaysOnly")
        }]);
      function h(u) {
        x("update:modelValue", {
          ...o.modelValue,
          timezone: String(u ?? "")
        });
      }
      function c(u) {
        x("update:modelValue", {
          ...o.modelValue,
          weekdays_only: u === !0
        });
      }
      function n(u) {
        const i = u.replace(/：/g, ":");
        return i === "24:00:00" ? "00:00:00" : i;
      }
      function m() {
        x("update:modelValue", {
          ...o.modelValue,
          periods: [...o.modelValue.periods, {
            start_time: "",
            end_time: "",
            multiplier: "1.00"
          }]
        });
      }
      function w(u, i, r) {
        const p = o.modelValue.periods.map((v, k) => k === u ? {
          ...v,
          [i]: r
        } : v);
        x("update:modelValue", {
          ...o.modelValue,
          periods: p
        });
      }
      function E(u, i) {
        Y(i) && w(u, "multiplier", Number(i).toFixed(2));
      }
      function $(u) {
        x("update:modelValue", {
          ...o.modelValue,
          periods: o.modelValue.periods.filter((i, r) => r !== u)
        });
      }
      return (u, i) => (d(), _("section", Le, [e("div", Ae, [e("div", Ge, [e("label", Ye, s(a(t)("admin.channels.form.timePricing")), 1), e("div", Ze, [e("div", Je, [e("label", Qe, s(a(t)("admin.channels.form.timezone")), 1), T(U, {
        "model-value": l.modelValue.timezone,
        options: a(y),
        "aria-label": a(t)("admin.channels.form.timezone"),
        "data-testid": "time-pricing-timezone",
        searchable: "",
        creatable: "",
        class: "mt-1 w-full",
        "onUpdate:modelValue": h
      }, null, 8, ["model-value", "options", "aria-label"])]), e("div", Xe, [e("label", et, s(a(t)("admin.channels.form.timePricingDayScope")), 1), T(U, {
        "model-value": l.modelValue.weekdays_only,
        options: P.value,
        "aria-label": a(t)("admin.channels.form.timePricingDayScope"),
        "data-testid": "time-pricing-day-scope",
        class: "mt-1 w-full",
        "onUpdate:modelValue": c
      }, null, 8, ["model-value", "options", "aria-label"])])])]), e("button", {
        type: "button",
        class: "self-start text-xs text-primary-600 hover:text-primary-700 sm:self-end sm:pb-2",
        "data-testid": "add-time-period",
        onClick: m
      }, " + " + s(a(t)("admin.channels.form.addTimePeriod")), 1)]), l.modelValue.periods.length > 0 ? (d(), _("div", tt, [(d(!0), _(M, null, R(l.modelValue.periods, (r, p) => (d(), _("div", {
        key: p,
        class: "grid grid-cols-1 gap-2 border-t border-gray-200 pt-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_2rem] sm:items-end dark:border-dark-600"
      }, [e("div", lt, [e("label", {
        for: `${g}-start-${p}`,
        class: "block text-xs text-gray-400"
      }, s(a(t)("admin.channels.form.startTime")), 9, nt), e("input", {
        id: `${g}-start-${p}`,
        value: r.start_time,
        type: "text",
        inputmode: "numeric",
        maxlength: "8",
        placeholder: "HH:mm:ss",
        pattern: "[0-9]{2}:[0-9]{2}:[0-9]{2}",
        autocomplete: "off",
        class: "input mt-1 w-full text-sm",
        onInput: v => w(p, "start_time", n(v.target.value))
      }, null, 40, it)]), e("div", at, [e("label", {
        for: `${g}-end-${p}`,
        class: "block text-xs text-gray-400"
      }, s(a(t)("admin.channels.form.endTime")), 9, rt), e("input", {
        id: `${g}-end-${p}`,
        value: r.end_time,
        type: "text",
        inputmode: "numeric",
        maxlength: "8",
        placeholder: "HH:mm:ss",
        pattern: "[0-9]{2}:[0-9]{2}:[0-9]{2}",
        autocomplete: "off",
        class: "input mt-1 w-full text-sm",
        onInput: v => w(p, "end_time", n(v.target.value))
      }, null, 40, st)]), e("div", ot, [e("label", {
        for: `${g}-multiplier-${p}`,
        class: "block text-xs text-gray-400"
      }, s(a(t)("admin.channels.form.multiplier")), 9, ut), e("input", {
        id: `${g}-multiplier-${p}`,
        value: r.multiplier,
        type: "number",
        min: "0.01",
        step: "0.01",
        class: "input mt-1 w-full text-sm",
        onInput: v => w(p, "multiplier", v.target.value),
        onBlur: v => E(p, v.target.value)
      }, null, 40, dt)]), e("button", {
        type: "button",
        class: "flex h-8 w-8 items-center justify-center rounded text-gray-400 hover:text-red-500",
        title: a(t)("admin.channels.form.removeTimePeriod"),
        "aria-label": a(t)("admin.channels.form.removeTimePeriod"),
        "data-testid": `remove-time-period-${p}`,
        onClick: v => $(p)
      }, [T(z, {
        name: "trash",
        size: "sm"
      })], 8, ct)]))), 128))])) : f("", !0)]));
    }
  }),
  pt = {
    class: "rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-dark-600 dark:bg-dark-800"
  },
  _t = {
    key: 0,
    class: "flex min-w-0 flex-1 items-center gap-2 overflow-hidden"
  },
  ht = {
    class: "flex min-w-0 flex-1 flex-wrap items-center gap-1"
  },
  xt = {
    key: 0,
    class: "whitespace-nowrap text-xs text-gray-400"
  },
  yt = {
    key: 1,
    class: "text-xs italic text-gray-400"
  },
  vt = {
    class: "flex-shrink-0 rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
  },
  gt = {
    key: 1,
    class: "flex-1 text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  ft = {
    class: "collapsible-inner"
  },
  bt = {
    class: "mt-3 flex items-start gap-2"
  },
  kt = {
    class: "flex-1"
  },
  $t = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  wt = {
    class: "w-40"
  },
  Pt = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  It = {
    key: 0
  },
  Mt = {
    class: "mt-3 block text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  Tt = {
    class: "pricing-default-grid mt-1 grid gap-2"
  },
  Vt = {
    class: "text-xs text-gray-400"
  },
  Et = ["value", "placeholder"],
  Ct = {
    class: "text-xs text-gray-400"
  },
  Rt = ["value", "placeholder"],
  St = {
    class: "text-xs text-gray-400"
  },
  qt = ["value", "placeholder"],
  zt = {
    key: 0
  },
  Nt = {
    class: "text-xs text-gray-400"
  },
  Ot = ["value", "placeholder"],
  Ut = {
    key: 1
  },
  Wt = ["title"],
  Bt = ["value", "placeholder"],
  Dt = {
    class: "text-xs text-gray-400"
  },
  Kt = ["value", "placeholder"],
  jt = {
    class: "text-xs text-gray-400"
  },
  Ft = ["value", "placeholder"],
  Ht = {
    class: "text-xs text-gray-400"
  },
  Lt = ["value", "placeholder"],
  At = {
    key: 0,
    class: "mt-3 grid max-w-3xl grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
  },
  Gt = {
    class: "text-xs text-gray-400"
  },
  Yt = ["value", "placeholder"],
  Zt = {
    class: "text-xs text-gray-400"
  },
  Jt = ["value", "placeholder"],
  Qt = {
    key: 0
  },
  Xt = {
    class: "text-xs text-gray-400"
  },
  el = ["value", "placeholder"],
  tl = {
    key: 1,
    class: "mt-3"
  },
  ll = {
    class: "flex items-center justify-between"
  },
  nl = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  il = {
    key: 0,
    class: "mt-2 space-y-2"
  },
  al = {
    key: 1
  },
  rl = {
    class: "mt-3 block text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  sl = {
    class: "mt-1 w-48"
  },
  ol = ["value", "placeholder"],
  ul = {
    class: "mt-3 flex items-center justify-between"
  },
  dl = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  cl = {
    key: 0,
    class: "mt-2 space-y-2"
  },
  ml = {
    key: 1,
    class: "mt-2 rounded border border-dashed border-gray-300 p-3 text-center text-xs text-gray-400 dark:border-dark-500"
  },
  pl = {
    key: 2
  },
  _l = {
    class: "mt-3 block text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  hl = {
    class: "mt-1 w-48"
  },
  xl = ["value", "placeholder"],
  yl = {
    class: "mt-3 flex items-center justify-between"
  },
  vl = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  gl = {
    key: 0,
    class: "mt-2 space-y-2"
  },
  fl = {
    class: "mt-3 border-t border-gray-200 pt-3 dark:border-dark-600",
    "data-testid": "reasoning-effort-multipliers"
  },
  bl = {
    class: "flex items-center justify-between gap-2"
  },
  kl = {
    class: "text-xs font-medium text-gray-500 dark:text-gray-400"
  },
  $l = {
    class: "mt-1 text-xs text-gray-400"
  },
  wl = {
    class: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
  },
  Pl = ["value", "aria-label", "aria-invalid", "data-reasoning-effort", "onInput", "placeholder"],
  Il = {
    key: 0,
    role: "alert",
    class: "mt-1 text-xs text-red-500"
  },
  Ml = W({
    __name: "PricingEntryCard",
    props: {
      entry: {},
      platform: {},
      hideTokenIntervals: {
        type: Boolean,
        default: !1
      },
      enableTimePricing: {
        type: Boolean,
        default: !1
      },
      enableTierMultipliers: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update", "remove"],
    setup(l, {
      emit: V
    }) {
      const {
          t
        } = B(),
        o = l,
        x = V,
        g = F(o.entry.models.length > 0),
        y = S(() => [{
          value: "token",
          label: t("admin.channels.billingMode.token")
        }, {
          value: "per_request",
          label: t("admin.channels.billingMode.perRequest")
        }, {
          value: "image",
          label: t("admin.channels.billingMode.image")
        }, {
          value: "video",
          label: t("admin.channels.billingMode.video")
        }]),
        P = S(() => {
          const u = y.value.find(i => i.value === o.entry.billing_mode);
          return u ? u.label : o.entry.billing_mode;
        }),
        h = S(() => X(o.entry.reasoning_effort_multipliers, t));
      function c(u, i) {
        const r = {
          ...o.entry.reasoning_effort_multipliers
        };
        i === "" ? delete r[u] : r[u] = i, x("update", {
          ...o.entry,
          reasoning_effort_multipliers: Object.keys(r).length ? r : null
        });
      }
      function n(u, i) {
        x("update", {
          ...o.entry,
          [u]: i === "" ? null : i
        });
      }
      function m() {
        const u = [...(o.entry.intervals || [])];
        u.push({
          min_tokens: 0,
          max_tokens: null,
          tier_label: "",
          input_price: null,
          output_price: null,
          cache_write_price: null,
          cache_write_1h_price: null,
          cache_write_12h_price: null,
          cache_read_price: null,
          per_request_price: null,
          input_multiplier: null,
          output_multiplier: null,
          cache_write_multiplier: null,
          cache_read_multiplier: null,
          sort_order: u.length
        }), x("update", {
          ...o.entry,
          intervals: u
        });
      }
      function w() {
        const u = [...(o.entry.intervals || [])],
          i = o.entry.billing_mode === "video" ? ["480p", "720p", "1080p"] : ["1K", "2K", "4K", "HD"];
        u.push({
          min_tokens: 0,
          max_tokens: null,
          tier_label: i[u.length] || "",
          input_price: null,
          output_price: null,
          cache_write_price: null,
          cache_write_1h_price: null,
          cache_write_12h_price: null,
          cache_read_price: null,
          per_request_price: null,
          input_multiplier: null,
          output_multiplier: null,
          cache_write_multiplier: null,
          cache_read_multiplier: null,
          sort_order: u.length
        }), x("update", {
          ...o.entry,
          intervals: u
        });
      }
      function E(u, i) {
        const r = [...(o.entry.intervals || [])];
        r[u] = i, x("update", {
          ...o.entry,
          intervals: r
        });
      }
      function $(u) {
        const i = [...(o.entry.intervals || [])];
        i.splice(u, 1), x("update", {
          ...o.entry,
          intervals: i
        });
      }
      async function C(u) {
        const i = o.entry.models;
        x("update", {
          ...o.entry,
          models: u
        });
        const r = u.filter(k => !i.includes(k));
        if (i.length !== 0 || r.length !== 1) return;
        const p = o.entry;
        if (!(p.input_price != null || p.output_price != null || p.cache_write_price != null || p.cache_write_1h_price != null || p.cache_write_12h_price != null || p.cache_read_price != null)) try {
          const k = await L.getModelDefaultPricing(r[0]);
          k.found && x("update", {
            ...o.entry,
            models: u,
            input_price: I(k.input_price ?? null),
            output_price: I(k.output_price ?? null),
            cache_write_price: I(k.cache_write_price ?? null),
            cache_write_1h_price: I(k.cache_write_1h_price ?? null),
            cache_write_12h_price: I(k.cache_write_12h_price ?? null),
            cache_read_price: I(k.cache_read_price ?? null),
            image_input_price: I(k.image_input_price ?? null),
            image_output_price: I(k.image_output_price ?? null),
            reasoning_effort_multipliers: o.entry.reasoning_effort_multipliers ?? k.reasoning_effort_multipliers ?? null
          });
        } catch {}
      }
      return (u, i) => (d(), _("div", pt, [e("div", {
        class: "flex cursor-pointer select-none items-center gap-2",
        onClick: i[1] || (i[1] = r => g.value = !g.value)
      }, [T(z, {
        name: g.value ? "chevronRight" : "chevronDown",
        size: "sm",
        "stroke-width": 2,
        class: "flex-shrink-0 text-gray-400 transition-transform duration-200"
      }, null, 8, ["name"]), g.value ? (d(), _("div", _t, [e("div", ht, [(d(!0), _(M, null, R(l.entry.models.slice(0, 3), (r, p) => (d(), _("span", {
        key: p,
        class: O(["inline-flex shrink-0 rounded px-1.5 py-0.5 text-xs", a(Z)(o.platform || "")])
      }, s(r), 3))), 128)), l.entry.models.length > 3 ? (d(), _("span", xt, " +" + s(l.entry.models.length - 3), 1)) : f("", !0), l.entry.models.length === 0 ? (d(), _("span", yt, s(a(t)("admin.channels.form.noModels")), 1)) : f("", !0)]), e("span", vt, s(P.value), 1)])) : (d(), _("div", gt, s(a(t)("admin.channels.form.pricingEntry")), 1)), e("button", {
        type: "button",
        onClick: i[0] || (i[0] = H(r => x("remove"), ["stop"])),
        class: "flex-shrink-0 rounded p-1 text-gray-400 hover:text-red-500"
      }, [T(z, {
        name: "trash",
        size: "sm"
      })])]), e("div", {
        class: O(["collapsible-content", {
          "collapsible-content--collapsed": g.value
        }])
      }, [e("div", ft, [e("div", bt, [e("div", kt, [e("label", $t, [b(s(a(t)("admin.channels.form.models")) + " ", 1), i[19] || (i[19] = e("span", {
        class: "text-red-500"
      }, "*", -1))]), T(J, {
        models: l.entry.models,
        platform: o.platform,
        "onUpdate:models": i[2] || (i[2] = r => C(r)),
        placeholder: a(t)("admin.channels.form.modelsPlaceholder"),
        class: "mt-1"
      }, null, 8, ["models", "platform", "placeholder"])]), e("div", wt, [e("label", Pt, s(a(t)("admin.channels.form.billingMode")), 1), T(U, {
        modelValue: l.entry.billing_mode,
        "onUpdate:modelValue": i[3] || (i[3] = r => x("update", {
          ...l.entry,
          billing_mode: r,
          intervals: [],
          time_pricing: {
            ...l.entry.time_pricing,
            periods: []
          }
        })),
        options: y.value,
        class: "mt-1"
      }, null, 8, ["modelValue", "options"])])]), l.entry.billing_mode === "token" ? (d(), _("div", It, [e("label", Mt, [b(s(a(t)("admin.channels.form.defaultPrices")) + " ", 1), i[20] || (i[20] = e("span", {
        class: "ml-1 font-normal text-gray-400"
      }, "$/MTok", -1))]), e("div", Tt, [e("div", null, [e("label", Vt, s(a(t)("admin.channels.form.inputPrice")), 1), e("input", {
        value: l.entry.input_price,
        onInput: i[4] || (i[4] = r => n("input_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Et)]), e("div", null, [e("label", Ct, s(a(t)("admin.channels.form.outputPrice")), 1), e("input", {
        value: l.entry.output_price,
        onInput: i[5] || (i[5] = r => n("output_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Rt)]), e("div", null, [e("label", St, s(a(t)(o.platform === "openai" ? "admin.channels.form.cacheWrite30mPrice" : "admin.channels.form.cacheWrite5mPrice")), 1), e("input", {
        value: l.entry.cache_write_price,
        onInput: i[6] || (i[6] = r => n("cache_write_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, qt)]), o.platform !== "openai" ? (d(), _("div", zt, [e("label", Nt, s(a(t)("admin.channels.form.cacheWrite1hPrice")), 1), e("input", {
        value: l.entry.cache_write_1h_price,
        onInput: i[7] || (i[7] = r => n("cache_write_1h_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Ot)])) : f("", !0), o.platform === "openai" ? (d(), _("div", Ut, [e("label", {
        class: "text-xs text-gray-400",
        title: a(t)("admin.channels.form.cacheWrite12hHint")
      }, s(a(t)("admin.channels.form.cacheWrite12hPrice")), 9, Wt), e("input", {
        value: l.entry.cache_write_12h_price,
        onInput: i[8] || (i[8] = r => n("cache_write_12h_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Bt)])) : f("", !0), e("div", null, [e("label", Dt, s(a(t)("admin.channels.form.cacheReadPrice")), 1), e("input", {
        value: l.entry.cache_read_price,
        onInput: i[9] || (i[9] = r => n("cache_read_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Kt)]), e("div", null, [e("label", jt, s(a(t)("admin.channels.form.imageInputPrice")), 1), e("input", {
        value: l.entry.image_input_price,
        onInput: i[10] || (i[10] = r => n("image_input_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Ft)]), e("div", null, [e("label", Ht, s(a(t)("admin.channels.form.imageTokenPrice")), 1), e("input", {
        value: l.entry.image_output_price,
        onInput: i[11] || (i[11] = r => n("image_output_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, Lt)])]), l.enableTierMultipliers ? (d(), _("div", At, [e("div", null, [e("label", Gt, s(a(t)("admin.channels.form.fastMultiplier")), 1), e("input", {
        value: l.entry.fast_multiplier,
        onInput: i[12] || (i[12] = r => n("fast_multiplier", r.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.multiplierPlaceholder")
      }, null, 40, Yt)]), e("div", null, [e("label", Zt, s(a(t)("admin.channels.form.flexMultiplier")), 1), e("input", {
        value: l.entry.flex_multiplier,
        onInput: i[13] || (i[13] = r => n("flex_multiplier", r.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.multiplierPlaceholder")
      }, null, 40, Jt)]), o.platform === "openai" ? (d(), _("div", Qt, [e("label", Xt, s(a(t)("admin.channels.form.ultrafastMultiplier")), 1), e("input", {
        value: l.entry.ultrafast_multiplier,
        onInput: i[14] || (i[14] = r => n("ultrafast_multiplier", r.target.value)),
        type: "number",
        step: "any",
        min: "0.000001",
        class: "input mt-0.5 text-sm",
        placeholder: a(t)("admin.channels.form.multiplierPlaceholder")
      }, null, 40, el)])) : f("", !0)])) : f("", !0), l.hideTokenIntervals ? f("", !0) : (d(), _("div", tl, [e("div", ll, [e("label", nl, [b(s(a(t)("admin.channels.form.intervals")) + " ", 1), i[21] || (i[21] = e("span", {
        class: "ml-1 font-normal text-gray-400"
      }, "(min, max]", -1))]), e("button", {
        type: "button",
        onClick: m,
        class: "text-xs text-primary-600 hover:text-primary-700"
      }, " + " + s(a(t)("admin.channels.form.addInterval")), 1)]), l.entry.intervals && l.entry.intervals.length > 0 ? (d(), _("div", il, [(d(!0), _(M, null, R(l.entry.intervals, (r, p) => (d(), q(N, {
        key: p,
        interval: r,
        platform: o.platform,
        mode: l.entry.billing_mode,
        "enable-multipliers": l.enableTierMultipliers,
        onUpdate: v => E(p, v),
        onRemove: v => $(p)
      }, null, 8, ["interval", "platform", "mode", "enable-multipliers", "onUpdate", "onRemove"]))), 128))])) : f("", !0)])), l.enableTimePricing ? (d(), q(mt, {
        key: 2,
        "model-value": l.entry.time_pricing,
        "onUpdate:modelValue": i[15] || (i[15] = r => x("update", {
          ...l.entry,
          time_pricing: r
        }))
      }, null, 8, ["model-value"])) : f("", !0)])) : l.entry.billing_mode === "per_request" ? (d(), _("div", al, [e("label", rl, [b(s(a(t)("admin.channels.form.defaultPerRequestPrice")) + " ", 1), i[22] || (i[22] = e("span", {
        class: "ml-1 font-normal text-gray-400"
      }, "$", -1))]), e("div", sl, [e("input", {
        value: l.entry.per_request_price,
        onInput: i[16] || (i[16] = r => n("per_request_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, ol)]), e("div", ul, [e("label", dl, s(a(t)("admin.channels.form.requestTiers")), 1), e("button", {
        type: "button",
        onClick: m,
        class: "text-xs text-primary-600 hover:text-primary-700"
      }, " + " + s(a(t)("admin.channels.form.addTier")), 1)]), l.entry.intervals && l.entry.intervals.length > 0 ? (d(), _("div", cl, [(d(!0), _(M, null, R(l.entry.intervals, (r, p) => (d(), q(N, {
        key: p,
        interval: r,
        mode: l.entry.billing_mode,
        onUpdate: v => E(p, v),
        onRemove: v => $(p)
      }, null, 8, ["interval", "mode", "onUpdate", "onRemove"]))), 128))])) : (d(), _("div", ml, s(a(t)("admin.channels.form.noTiersYet")), 1))])) : l.entry.billing_mode === "image" || l.entry.billing_mode === "video" ? (d(), _("div", pl, [e("label", _l, [b(s(l.entry.billing_mode === "video" ? a(t)("admin.channels.form.defaultVideoPrice") : a(t)("admin.channels.form.defaultImagePrice")) + " ", 1), i[23] || (i[23] = e("span", {
        class: "ml-1 font-normal text-gray-400"
      }, "$", -1))]), e("div", hl, [e("input", {
        value: l.entry.per_request_price,
        onInput: i[17] || (i[17] = r => n("per_request_price", r.target.value)),
        type: "number",
        step: "any",
        min: "0",
        class: "input text-sm",
        placeholder: a(t)("admin.channels.form.pricePlaceholder")
      }, null, 40, xl)]), e("div", yl, [e("label", vl, s(l.entry.billing_mode === "video" ? a(t)("admin.channels.form.videoTiers") : a(t)("admin.channels.form.imageTiers")), 1), e("button", {
        type: "button",
        onClick: w,
        class: "text-xs text-primary-600 hover:text-primary-700"
      }, " + " + s(a(t)("admin.channels.form.addTier")), 1)]), l.entry.intervals && l.entry.intervals.length > 0 ? (d(), _("div", gl, [(d(!0), _(M, null, R(l.entry.intervals, (r, p) => (d(), q(N, {
        key: p,
        interval: r,
        mode: l.entry.billing_mode,
        onUpdate: v => E(p, v),
        onRemove: v => $(p)
      }, null, 8, ["interval", "mode", "onUpdate", "onRemove"]))), 128))])) : f("", !0)])) : f("", !0), e("div", fl, [e("div", bl, [e("label", kl, s(a(t)("admin.channels.form.reasoningEffortMultipliers")), 1), Object.keys(l.entry.reasoning_effort_multipliers || {}).length ? (d(), _("button", {
        key: 0,
        type: "button",
        class: "text-xs text-gray-500 hover:text-red-500",
        onClick: i[18] || (i[18] = r => x("update", {
          ...l.entry,
          reasoning_effort_multipliers: null
        }))
      }, s(a(t)("admin.channels.form.clearReasoningEffortMultipliers")), 1)) : f("", !0)]), e("p", $l, s(a(t)("admin.channels.form.reasoningEffortMultipliersHint")), 1), e("div", wl, [(d(!0), _(M, null, R(a(ee), r => {
        var p, v;
        return d(), _("label", {
          key: r,
          class: "text-xs text-gray-500 dark:text-gray-400"
        }, [b(s(r) + " ", 1), e("input", {
          value: (p = l.entry.reasoning_effort_multipliers) == null ? void 0 : p[r],
          "aria-label": a(t)("admin.channels.form.reasoningEffortMultiplierLabel", {
            effort: r
          }),
          "aria-invalid": !a(Q)((v = l.entry.reasoning_effort_multipliers) == null ? void 0 : v[r]),
          "data-reasoning-effort": r,
          onInput: k => c(r, k.target.value),
          type: "number",
          step: "any",
          min: "0",
          class: "input mt-0.5 text-sm",
          placeholder: a(t)("admin.channels.form.reasoningEffortMultiplierDefault")
        }, null, 40, Pl)]);
      }), 128))]), h.value ? (d(), _("p", Il, s(h.value), 1)) : f("", !0)])])], 2)]));
    }
  }),
  zl = K(Ml, [["__scopeId", "data-v-04e436bb"]]);
export { zl as P, ql as u };
