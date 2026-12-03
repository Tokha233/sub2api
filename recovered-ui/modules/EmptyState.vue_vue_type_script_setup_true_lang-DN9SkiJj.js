import { _ as k } from "./index-BTWvRt85.js";
import { d as f, y as n, A as i, D as s, I as l, E as c, c as h, B as e, C as r, J as d, K as v, G as T } from "./vendor-vue-mZacBF33.js";
import { u as x } from "./vendor-i18n-1r-cM2kS.js";
const g = {
    class: "empty-state"
  },
  p = {
    class: "mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--muted)]"
  },
  B = {
    key: 1,
    class: "h-6 w-6 text-[var(--muted-foreground)]",
    "aria-hidden": "true",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5"
  },
  C = {
    class: "empty-state-title"
  },
  w = {
    key: 0,
    class: "empty-state-description"
  },
  $ = {
    key: 1,
    class: "mt-3"
  },
  E = f({
    __name: "EmptyState",
    props: {
      icon: {},
      title: {},
      description: {
        default: ""
      },
      actionText: {},
      actionTo: {},
      actionIcon: {
        type: Boolean,
        default: !0
      },
      message: {}
    },
    emits: ["action"],
    setup(t) {
      const {
          t: m
        } = x(),
        u = t,
        y = h(() => u.title || m("common.noData"));
      return (o, a) => (e(), n("div", g, [i("div", p, [l(o.$slots, "icon", {}, () => [t.icon ? (e(), r(d(t.icon), {
        key: 0,
        class: "h-6 w-6 text-[var(--muted-foreground)]",
        "aria-hidden": "true"
      })) : (e(), n("svg", B, [...(a[1] || (a[1] = [i("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
      }, null, -1)]))]))])]), i("h3", C, c(y.value), 1), t.description ? (e(), n("p", w, c(t.description), 1)) : s("", !0), t.actionText || o.$slots.action ? (e(), n("div", $, [l(o.$slots, "action", {}, () => [t.actionText ? (e(), r(d(t.actionTo ? "RouterLink" : "button"), {
        key: 0,
        to: t.actionTo,
        onClick: a[0] || (a[0] = b => !t.actionTo && o.$emit("action")),
        class: "btn btn-primary"
      }, {
        default: v(() => [t.actionIcon ? (e(), r(k, {
          key: 0,
          name: "plus",
          size: "md",
          class: "mr-2"
        })) : s("", !0), T(" " + c(t.actionText), 1)]),
        _: 1
      }, 8, ["to"])) : s("", !0)])])) : s("", !0)]));
    }
  });
export { E as _ };
