import { d as me, w as B, o as he, a as be, y as b, r as u, A as w, C as j, Z as A, z as E, W as f, D as x, I as F, c as v, l as I, a3 as ge, K as ye, V as we, u as le, j as xe, L as ke, M as Te, F as Se, P as Ce, E as U, S as Ee, n as K, B as c, G as Le } from "./vendor-vue-mZacBF33.js";
import { _ as L, au as Me, I as Ve } from "./index-BTWvRt85.js";
import { u as De } from "./vendor-i18n-1r-cM2kS.js";
const $e = ["disabled", "aria-expanded", "id", "aria-label", "aria-describedby", "onKeydown"],
  Be = {
    class: "select-value"
  },
  Ie = ["onKeydown"],
  Ke = {
    class: "select-icon"
  },
  Re = {
    key: 0,
    class: "select-search"
  },
  Oe = ["placeholder", "aria-label"],
  ze = ["aria-selected", "aria-disabled", "onClick", "onMouseenter"],
  _e = {
    key: 0,
    class: "select-empty"
  },
  G = 8,
  Pe = 200,
  He = 300,
  We = me({
    __name: "Select",
    props: {
      modelValue: {
        type: [String, Number, Boolean, null]
      },
      options: {},
      placeholder: {},
      disabled: {
        type: Boolean,
        default: !1
      },
      error: {
        type: Boolean,
        default: !1
      },
      searchable: {
        type: [Boolean, String],
        default: "auto"
      },
      searchPlaceholder: {},
      emptyText: {},
      valueKey: {
        default: "value"
      },
      labelKey: {
        default: "label"
      },
      creatable: {
        type: Boolean,
        default: !1
      },
      creatablePrefix: {
        default: ""
      },
      clearable: {
        type: Boolean,
        default: !1
      },
      id: {},
      ariaLabel: {},
      ariaDescribedby: {},
      remote: {
        type: Boolean,
        default: !1
      },
      loading: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:modelValue", "change", "search", "search-change", "open", "close"],
    setup(d, {
      emit: ae
    }) {
      const {
          t: k
        } = De(),
        se = xe(Me, !1),
        Q = `select-${Math.random().toString(36).substring(2, 9)}`,
        a = d,
        p = ae,
        s = u(!1),
        m = u(""),
        o = u(-1),
        T = u(null),
        R = u(null),
        Z = u(null),
        M = u(null),
        q = u(null),
        O = u("bottom"),
        g = u(null),
        oe = v(() => a.placeholder ?? k("common.selectOption")),
        J = v(() => a.searchPlaceholder ?? k("common.searchPlaceholder")),
        ne = v(() => a.emptyText ?? k("common.noOptionsFound"));
      let r = null;
      const z = v(() => a.remote ? !0 : a.searchable === "auto" ? a.options.length > 5 : a.searchable),
        re = v(() => {
          if (!g.value) return {};
          const e = g.value,
            t = Math.max(G, window.innerWidth - G),
            l = Math.min(Math.max(G, e.left), t),
            n = Math.max(0, t - l),
            y = Math.max(Pe, e.width),
            pe = Math.min(y, n),
            N = {
              position: "fixed",
              left: `${l}px`,
              minWidth: `${pe}px`,
              maxWidth: `${n}px`,
              zIndex: "100000020"
            };
          return O.value === "top" ? N.bottom = `${window.innerHeight - e.top + 4}px` : N.top = `${e.bottom + 4}px`, N;
        }),
        S = e => typeof e == "object" && e !== null ? e[a.valueKey] : e,
        _ = e => String(typeof e == "object" && e !== null ? e[a.labelKey] ?? "" : e ?? ""),
        h = e => typeof e == "object" && e !== null ? !!e.disabled : !1,
        V = e => typeof e == "object" && e !== null ? e.kind === "group" : !1,
        P = v(() => a.options.find(e => S(e) === a.modelValue) || null),
        ie = v(() => P.value ? _(P.value) : a.creatable && a.modelValue ? String(a.modelValue) : oe.value),
        ue = v(() => a.modelValue !== null && a.modelValue !== void 0 && a.modelValue !== ""),
        i = v(() => {
          let e = a.options;
          if (z.value && m.value && !a.remote) {
            const t = m.value.toLowerCase();
            if (e = e.filter(l => !!(_(l).toLowerCase().includes(t) || l.description && String(l.description).toLowerCase().includes(t))), a.creatable && m.value.trim()) {
              const l = m.value.trim(),
                n = a.creatablePrefix || k("common.search");
              e = [{
                [a.valueKey]: l,
                [a.labelKey]: `${n} "${l}"`,
                _creatable: !0
              }, ...e];
            }
          }
          return e;
        }),
        C = e => S(e) === a.modelValue,
        H = e => {
          const t = i.value;
          if (t.length === 0) return -1;
          for (let l = 0; l < t.length; l++) {
            const n = (e + l) % t.length;
            if (!h(t[n])) return n;
          }
          return -1;
        },
        ce = e => {
          const t = i.value;
          if (t.length === 0) return -1;
          for (let l = 0; l < t.length; l++) {
            const n = (e - l + t.length) % t.length;
            if (!h(t[n])) return n;
          }
          return -1;
        };
      B(i, () => {
        s.value && (o.value = H(0), o.value >= 0 && W());
      });
      const de = (e, t) => {
          h(e) || V(e) || (o.value = t);
        },
        D = () => {
          T.value && (g.value = T.value.getBoundingClientRect());
        },
        $ = () => {
          T.value && (D(), K(() => {
            if (!M.value || !g.value) return;
            const e = M.value.offsetHeight || 240,
              t = window.innerHeight - g.value.bottom,
              l = g.value.top;
            t < e && l > e ? O.value = "top" : O.value = "bottom";
          }));
        },
        fe = () => {
          a.disabled || (s.value = !s.value);
        };
      B(() => a.disabled, e => {
        e && (s.value = !1);
      }), B(s, e => {
        if (e) {
          if (p("open"), $(), i.value.length === 0) o.value = -1;else {
            const t = i.value.findIndex(C),
              l = t >= 0 ? t : 0;
            o.value = h(i.value[l]) ? H(l + 1) : l;
          }
          z.value ? K(() => {
            var t;
            return (t = Z.value) == null ? void 0 : t.focus();
          }) : K(() => {
            var t;
            return (t = M.value) == null ? void 0 : t.focus();
          }), window.addEventListener("scroll", D, {
            capture: !0,
            passive: !0
          }), window.addEventListener("resize", $);
        } else p("close"), m.value = "", o.value = -1, r && (clearTimeout(r), r = null), window.removeEventListener("scroll", D, {
          capture: !0
        }), window.removeEventListener("resize", $);
      }), B(m, e => {
        !a.remote || !s.value || (p("search-change", e.trim()), r && clearTimeout(r), r = setTimeout(() => {
          r = null, p("search", e.trim());
        }, He));
      });
      const X = e => {
          var l;
          const t = S(e) ?? null;
          p("update:modelValue", t), p("change", t, e), s.value = !1, (l = R.value) == null || l.focus();
        },
        Y = () => {
          a.disabled || (p("update:modelValue", null), p("change", null, null));
        },
        ee = () => {
          s.value || (s.value = !0);
        },
        ve = e => {
          var t;
          if (!e.isComposing) switch (e.key) {
            case "ArrowDown":
              e.preventDefault(), o.value = H(o.value + 1), o.value >= 0 && W();
              break;
            case "ArrowUp":
              e.preventDefault(), o.value = ce(o.value - 1), o.value >= 0 && W();
              break;
            case "Enter":
              if (e.preventDefault(), o.value >= 0 && o.value < i.value.length) {
                const l = i.value[o.value];
                h(l) || X(l);
              }
              break;
            case "Escape":
              e.preventDefault(), s.value = !1, (t = R.value) == null || t.focus();
              break;
            case "Tab":
              s.value = !1;
              break;
          }
        },
        W = () => {
          K(() => {
            const e = q.value;
            if (!e) return;
            const t = e.children[o.value];
            t && (t.offsetTop < e.scrollTop ? e.scrollTop = t.offsetTop : t.offsetTop + t.offsetHeight > e.scrollTop + e.offsetHeight && (e.scrollTop = t.offsetTop + t.offsetHeight - e.offsetHeight));
          });
        },
        te = e => {
          var y;
          const t = e.target,
            l = !!t.closest(`.${Q}`),
            n = (y = T.value) == null ? void 0 : y.contains(t);
          !l && !n && s.value && (s.value = !1);
        };
      return he(() => {
        document.addEventListener("click", te);
      }), be(() => {
        document.removeEventListener("click", te), window.removeEventListener("scroll", D, {
          capture: !0
        }), window.removeEventListener("resize", $), r && (clearTimeout(r), r = null);
      }), (e, t) => (c(), b("div", {
        class: "relative",
        ref_key: "containerRef",
        ref: T
      }, [w("button", {
        ref_key: "triggerRef",
        ref: R,
        type: "button",
        onClick: fe,
        disabled: d.disabled,
        "aria-expanded": s.value,
        "aria-haspopup": !0,
        id: d.id,
        "aria-label": d.ariaLabel ?? "Select option",
        "aria-describedby": d.ariaDescribedby,
        class: E(["select-trigger", s.value && "select-trigger-open", d.error && "select-trigger-error", d.disabled && "select-trigger-disabled"]),
        onKeydown: [A(f(ee, ["prevent"]), ["down"]), A(f(ee, ["prevent"]), ["up"])]
      }, [w("span", Be, [F(e.$slots, "selected", {
        option: P.value
      }, () => [Le(U(ie.value), 1)], !0)]), d.clearable && ue.value && !d.disabled ? (c(), b("span", {
        key: 0,
        class: "select-clear",
        role: "button",
        tabindex: "-1",
        "aria-label": "Clear selection",
        onClick: f(Y, ["stop"]),
        onMousedown: t[0] || (t[0] = f(() => {}, ["stop"])),
        onKeydown: A(f(Y, ["stop", "prevent"]), ["enter"])
      }, [I(L, {
        name: "x",
        size: "sm"
      })], 40, Ie)) : x("", !0), w("span", Ke, [I(L, {
        name: "chevronDown",
        size: "sm",
        class: E(["transition-transform duration-200", s.value && "rotate-180"])
      }, null, 8, ["class"])])], 42, $e), (c(), j(Ee, {
        to: "body"
      }, [I(ge, {
        name: "select-dropdown"
      }, {
        default: ye(() => [s.value ? (c(), b("div", {
          key: 0,
          ref_key: "dropdownRef",
          ref: M,
          class: E(["select-dropdown-portal", [Q, {
            "console-popover": le(se)
          }]]),
          style: we(re.value),
          role: "listbox",
          tabindex: "-1",
          onClick: t[3] || (t[3] = f(() => {}, ["stop"])),
          onMousedown: t[4] || (t[4] = f(() => {}, ["stop"])),
          onKeydown: ve
        }, [z.value ? (c(), b("div", Re, [I(L, {
          name: "search",
          size: "sm",
          class: "text-gray-400"
        }), ke(w("input", {
          ref_key: "searchInputRef",
          ref: Z,
          "onUpdate:modelValue": t[1] || (t[1] = l => m.value = l),
          type: "text",
          placeholder: J.value,
          "aria-label": J.value,
          class: "select-search-input",
          onClick: t[2] || (t[2] = f(() => {}, ["stop"]))
        }, null, 8, Oe), [[Te, m.value]])])) : x("", !0), w("div", {
          class: "select-options",
          ref_key: "optionsListRef",
          ref: q
        }, [(c(!0), b(Se, null, Ce(i.value, (l, n) => (c(), b("div", {
          key: `${typeof S(l)}:${String(S(l) ?? "")}`,
          role: "option",
          "aria-selected": C(l),
          "aria-disabled": h(l),
          onClick: f(y => !h(l) && X(l), ["stop"]),
          onMouseenter: y => de(l, n),
          class: E(["select-option", V(l) && "select-option-group", C(l) && "select-option-selected", h(l) && !V(l) && "select-option-disabled", o.value === n && !V(l) && "select-option-focused"])
        }, [F(e.$slots, "option", {
          option: l,
          selected: C(l)
        }, () => [l._creatable ? (c(), j(L, {
          key: 0,
          name: "search",
          size: "sm",
          class: "flex-shrink-0 text-gray-400"
        })) : x("", !0), w("span", {
          class: E(["select-option-label", l._creatable && "italic text-gray-500 dark:text-dark-300"])
        }, U(_(l)), 3), C(l) ? (c(), j(L, {
          key: 1,
          name: "check",
          size: "sm",
          class: "text-primary-500",
          "stroke-width": 2
        })) : x("", !0)], !0)], 42, ze))), 128)), i.value.length === 0 ? (c(), b("div", _e, U(a.loading ? le(k)("common.loading") : ne.value), 1)) : x("", !0)], 512), F(e.$slots, "footer", {}, void 0, !0)], 38)) : x("", !0)]),
        _: 3
      })]))], 512));
    }
  }),
  Fe = Ve(We, [["__scopeId", "data-v-b9a8032c"]]);
export { Fe as S };
