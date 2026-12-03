import { d as u, y as i, A as c, L as m, l as p, M as h, c as f, B as _ } from "./vendor-vue-mZacBF33.js";
import { _ as V } from "./index-BTWvRt85.js";
import { u as b } from "./vendor-ui-lAs1tJ1P.js";
const v = {
    class: "relative w-full"
  },
  x = {
    class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
  },
  y = ["placeholder", "aria-label"],
  S = u({
    __name: "SearchInput",
    props: {
      modelValue: {},
      placeholder: {
        default: "Search…"
      },
      debounceMs: {
        default: 300
      }
    },
    emits: ["update:modelValue", "search"],
    setup(a, {
      emit: n
    }) {
      const t = a,
        s = n,
        r = b(e => {
          s("search", e);
        }, t.debounceMs),
        l = f({
          get: () => t.modelValue,
          set: e => {
            s("update:modelValue", e), r(e);
          }
        });
      return (e, o) => (_(), i("div", v, [c("div", x, [p(V, {
        name: "search",
        size: "md",
        class: "text-gray-400"
      })]), m(c("input", {
        "onUpdate:modelValue": o[0] || (o[0] = d => l.value = d),
        type: "text",
        name: "search",
        autocomplete: "off",
        spellcheck: "false",
        class: "input pl-10",
        placeholder: a.placeholder,
        "aria-label": a.placeholder
      }, null, 8, y), [[h, l.value]])]));
    }
  });
export { S as _ };
