import { m as g } from "./index-BTWvRt85.js";
import { d as p, C as y, K as c, A as o, I as h, E as t, c as i, z as x, B as b } from "./vendor-vue-mZacBF33.js";
import { u as k } from "./vendor-i18n-1r-cM2kS.js";
const C = {
    class: "space-y-4"
  },
  w = {
    class: "text-sm text-gray-600 dark:text-gray-400"
  },
  v = {
    class: "flex justify-end space-x-3"
  },
  D = p({
    __name: "ConfirmDialog",
    props: {
      show: {
        type: Boolean
      },
      title: {},
      message: {},
      confirmText: {},
      cancelText: {},
      danger: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["confirm", "cancel"],
    setup(e, {
      emit: d
    }) {
      const {
          t: r
        } = k(),
        n = e,
        f = i(() => n.confirmText || r("common.confirm")),
        l = i(() => n.cancelText || r("common.cancel")),
        a = d,
        m = () => {
          a("confirm");
        },
        s = () => {
          a("cancel");
        };
      return (u, _) => (b(), y(g, {
        show: e.show,
        title: e.title,
        width: "narrow",
        onClose: s
      }, {
        footer: c(() => [o("div", v, [o("button", {
          onClick: s,
          type: "button",
          class: "btn rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600 dark:focus:ring-offset-dark-800"
        }, t(l.value), 1), o("button", {
          onClick: m,
          type: "button",
          class: x(["btn", ["rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-800", e.danger ? "bg-red-600 hover:bg-red-700 focus:ring-red-500" : "bg-primary-600 hover:bg-primary-700 focus:ring-primary-500"]])
        }, t(f.value), 3)])]),
        default: c(() => [o("div", C, [o("p", w, t(e.message), 1), h(u.$slots, "default")])]),
        _: 3
      }, 8, ["show", "title"]));
    }
  });
export { D as _ };
