import { d as q, r as v, w as V, o as G, a as J, y as T, A as n, l as y, z as R, E as g, c as Q, a3 as W, K as X, D as Z, F as ee, P as te, L as B, u as f, a2 as H, B as S } from "./vendor-vue-mZacBF33.js";
import { _ as $, I as ae } from "./index-BTWvRt85.js";
import { u as ne } from "./vendor-i18n-1r-cM2kS.js";
const se = {
    class: "date-picker-icon"
  },
  le = {
    class: "date-picker-value"
  },
  oe = {
    class: "date-picker-chevron"
  },
  re = {
    key: 0,
    class: "date-picker-dropdown"
  },
  ce = {
    class: "date-picker-presets"
  },
  ie = ["onClick"],
  ue = {
    class: "date-picker-custom"
  },
  de = {
    class: "date-picker-field"
  },
  ve = {
    class: "date-picker-label"
  },
  pe = ["type", "step", "max"],
  ge = {
    class: "date-picker-separator"
  },
  me = {
    class: "date-picker-field"
  },
  De = {
    class: "date-picker-label"
  },
  ye = ["type", "step", "min", "max"],
  fe = {
    class: "date-picker-actions"
  },
  he = q({
    __name: "DateRangePicker",
    props: {
      startDate: {},
      endDate: {},
      includeTime: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:startDate", "update:endDate", "change"],
    setup(u, {
      emit: O
    }) {
      const r = u,
        h = O,
        {
          t: d,
          locale: N
        } = ne(),
        o = v(!1),
        k = v(null),
        s = v(r.startDate),
        l = v(r.endDate),
        c = v(null),
        m = v(null),
        C = () => {
          const e = new Date();
          return e.setDate(e.getDate() + 1), w(e);
        },
        w = e => {
          const t = e.getFullYear(),
            a = String(e.getMonth() + 1).padStart(2, "0"),
            F = String(e.getDate()).padStart(2, "0");
          return `${t}-${a}-${F}`;
        },
        K = e => `${w(e)}T${String(e.getHours()).padStart(2, "0")}:${String(e.getMinutes()).padStart(2, "0")}:${String(e.getSeconds()).padStart(2, "0")}`,
        M = () => K(new Date()),
        E = e => r.includeTime ? K(e) : w(e),
        i = (e, t) => ({
          start: E(e),
          end: E(t)
        }),
        x = () => {
          const e = new Date();
          return e.setHours(0, 0, 0, 0), e;
        },
        L = e => {
          const t = new Date(e);
          return t.setHours(23, 59, 59, 0), t;
        },
        D = e => {
          const t = x();
          return t.setDate(t.getDate() - e), t;
        },
        _ = [{
          labelKey: "dates.today",
          value: "today",
          getRange: () => i(x(), new Date())
        }, {
          labelKey: "dates.yesterday",
          value: "yesterday",
          getRange: () => {
            const e = D(1);
            return i(e, L(e));
          }
        }, {
          labelKey: "dates.last24Hours",
          value: "last24Hours",
          getRange: () => {
            const e = new Date(),
              t = new Date(e.getTime() - 24 * 60 * 60 * 1e3);
            return i(t, e);
          }
        }, {
          labelKey: "dates.last7Days",
          value: "7days",
          getRange: () => i(D(6), new Date())
        }, {
          labelKey: "dates.last14Days",
          value: "14days",
          getRange: () => i(D(13), new Date())
        }, {
          labelKey: "dates.last30Days",
          value: "30days",
          getRange: () => i(D(29), new Date())
        }, {
          labelKey: "dates.thisMonth",
          value: "thisMonth",
          getRange: () => {
            const e = new Date(),
              t = new Date(e.getFullYear(), e.getMonth(), 1);
            return i(t, e);
          }
        }, {
          labelKey: "dates.lastMonth",
          value: "lastMonth",
          getRange: () => {
            const e = new Date(),
              t = new Date(e.getFullYear(), e.getMonth() - 1, 1),
              a = L(new Date(e.getFullYear(), e.getMonth(), 0));
            return i(t, a);
          }
        }],
        U = Q(() => {
          if (c.value) {
            const e = _.find(t => t.value === c.value);
            if (e) return d(e.labelKey);
          }
          return s.value && l.value ? s.value === l.value ? b(s.value) : `${b(s.value)} - ${b(l.value)}` : d("dates.selectDateRange");
        }),
        b = e => {
          const t = new Date(e.length > 10 ? e : `${e}T00:00:00`),
            a = N.value === "zh" ? "zh-CN" : "en-US";
          return r.includeTime ? t.toLocaleString(a, {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          }) : t.toLocaleDateString(a, {
            month: "short",
            day: "numeric"
          });
        },
        Y = e => c.value === e.value,
        I = e => {
          const t = e.getRange();
          s.value = t.start, l.value = t.end, m.value = t, c.value = e.value;
        },
        p = () => {
          var e;
          if (r.includeTime) {
            if (s.value = s.value.replace(/\.\d+$/, ""), l.value = l.value.replace(/\.\d+$/, ""), ((e = m.value) == null ? void 0 : e.start) === s.value && m.value.end === l.value) return;
            m.value = null, c.value = null;
            return;
          }
          c.value = null;
          for (const t of _) {
            const a = t.getRange();
            if (a.start === s.value && a.end === l.value) {
              c.value = t.value;
              break;
            }
          }
        },
        A = () => {
          o.value = !o.value;
        },
        j = () => {
          h("update:startDate", s.value), h("update:endDate", l.value), h("change", {
            startDate: s.value,
            endDate: l.value,
            preset: c.value
          }), o.value = !1;
        },
        P = e => {
          k.value && !k.value.contains(e.target) && (o.value = !1);
        },
        z = e => {
          e.key === "Escape" && o.value && (o.value = !1);
        };
      return V(o, e => {
        e || (s.value = r.startDate, l.value = r.endDate, p());
      }, {
        flush: "post"
      }), V(() => [r.startDate, r.endDate], ([e, t]) => {
        s.value = e, l.value = t, p();
      }), p(), G(() => {
        document.addEventListener("click", P), document.addEventListener("keydown", z);
      }), J(() => {
        document.removeEventListener("click", P), document.removeEventListener("keydown", z);
      }), (e, t) => (S(), T("div", {
        class: "relative",
        ref_key: "containerRef",
        ref: k
      }, [n("button", {
        type: "button",
        onClick: A,
        class: R(["date-picker-trigger", o.value && "date-picker-trigger-open"])
      }, [n("span", se, [y($, {
        name: "calendar",
        size: "sm"
      })]), n("span", le, g(U.value), 1), n("span", oe, [y($, {
        name: "chevronDown",
        size: "sm",
        class: R(["transition-transform duration-200", o.value && "rotate-180"])
      }, null, 8, ["class"])])], 2), y(W, {
        name: "date-picker-dropdown"
      }, {
        default: X(() => [o.value ? (S(), T("div", re, [n("div", ce, [(S(), T(ee, null, te(_, a => n("button", {
          key: a.value,
          onClick: F => I(a),
          class: R(["date-picker-preset", Y(a) && "date-picker-preset-active"])
        }, g(f(d)(a.labelKey)), 11, ie)), 64))]), t[2] || (t[2] = n("div", {
          class: "date-picker-divider"
        }, null, -1)), n("div", ue, [n("div", de, [n("label", ve, g(f(d)("dates.startDate")), 1), B(n("input", {
          type: u.includeTime ? "datetime-local" : "date",
          "onUpdate:modelValue": t[0] || (t[0] = a => s.value = a),
          step: u.includeTime ? 1 : void 0,
          max: l.value || (u.includeTime ? M() : C()),
          class: "date-picker-input",
          onChange: p
        }, null, 40, pe), [[H, s.value]])]), n("div", ge, [y($, {
          name: "arrowRight",
          size: "sm",
          class: "text-gray-400"
        })]), n("div", me, [n("label", De, g(f(d)("dates.endDate")), 1), B(n("input", {
          type: u.includeTime ? "datetime-local" : "date",
          "onUpdate:modelValue": t[1] || (t[1] = a => l.value = a),
          step: u.includeTime ? 1 : void 0,
          min: s.value,
          max: u.includeTime ? M() : C(),
          class: "date-picker-input",
          onChange: p
        }, null, 40, ye), [[H, l.value]])])]), n("div", fe, [n("button", {
          onClick: j,
          class: "date-picker-apply"
        }, g(f(d)("dates.apply")), 1)])])) : Z("", !0)]),
        _: 1
      })], 512));
    }
  }),
  be = ae(he, [["__scopeId", "data-v-87e4e0da"]]);
export { be as D };
