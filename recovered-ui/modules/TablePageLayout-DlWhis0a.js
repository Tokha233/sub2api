import { d as f, o as v, a as m, y as s, D as n, A as l, I as o, z as r, c as p, r as b, B as t } from "./vendor-vue-mZacBF33.js";
import { I as y } from "./index-BTWvRt85.js";
const _ = {
    key: 0,
    class: "layout-section-fixed"
  },
  h = {
    key: 1,
    class: "layout-section-fixed"
  },
  $ = {
    class: "layout-section-scrollable"
  },
  k = {
    key: 2,
    class: "layout-section-fixed"
  },
  w = f({
    __name: "TablePageLayout",
    props: {
      surface: {
        default: "card"
      }
    },
    setup(c) {
      const i = b(!1),
        d = c,
        u = p(() => d.surface),
        a = () => {
          i.value = window.innerWidth < 1024;
        };
      return v(() => {
        a(), window.addEventListener("resize", a);
      }), m(() => {
        window.removeEventListener("resize", a);
      }), (e, g) => (t(), s("div", {
        class: r(["table-page-layout", {
          "mobile-mode": i.value
        }])
      }, [e.$slots.actions ? (t(), s("div", _, [o(e.$slots, "actions", {}, void 0, !0)])) : n("", !0), e.$slots.filters ? (t(), s("div", h, [o(e.$slots, "filters", {}, void 0, !0)])) : n("", !0), l("div", $, [l("div", {
        class: r(["card table-scroll-container", {
          "table-scroll-container-flat": u.value === "flat"
        }])
      }, [o(e.$slots, "table", {}, void 0, !0)], 2)]), e.$slots.pagination ? (t(), s("div", k, [o(e.$slots, "pagination", {}, void 0, !0)])) : n("", !0)], 2));
    }
  }),
  L = y(w, [["__scopeId", "data-v-b9768481"]]);
export { L as T };
