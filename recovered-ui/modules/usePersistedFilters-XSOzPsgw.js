import { w as d, Q as l } from "./vendor-vue-mZacBF33.js";
function a(t, o) {
  var s;
  const r = o.principal ?? "user";
  let e = null;
  try {
    if (typeof window < "u") if (r === "vendor") {
      const c = (s = window.localStorage.getItem("vendor_token")) == null ? void 0 : s.split(".")[1];
      if (c) {
        const i = JSON.parse(atob(c.replace(/-/g, "+").replace(/_/g, "/")));
        (i == null ? void 0 : i.role) === "vendor" && (e = {
          id: i.vendor_id,
          role: "vendor"
        });
      }
    } else window.localStorage.getItem("auth_token") && (e = JSON.parse(window.localStorage.getItem("auth_user") || "null"));
  } catch {}
  const n = e && typeof e.id == "number" && Number.isSafeInteger(e.id) && e.id > 0 && typeof e.role == "string" && e.role.length > 0 ? `${r}:${e.id}:role:${encodeURIComponent(e.role)}` : r === "vendor" ? "anonymous:role:vendor" : "anonymous";
  return `${t}:scope:${n}`;
}
function u(t, o, r = {}) {
  if (typeof window > "u") return {
    ...o
  };
  try {
    const e = window.localStorage.getItem(a(t, r));
    if (!e) return {
      ...o
    };
    const n = JSON.parse(e);
    if (!n || typeof n != "object" || Array.isArray(n)) return {
      ...o
    };
    const s = {
      ...o
    };
    for (const c of Object.keys(o)) {
      const i = n[c];
      i !== void 0 && typeof i == typeof o[c] && (s[c] = i);
    }
    return s;
  } catch {
    return {
      ...o
    };
  }
}
function p(t, o, r = {}) {
  if (!(typeof window > "u")) try {
    window.localStorage.setItem(a(t, r), JSON.stringify(o));
  } catch {}
}
function w(t, o, r = {}) {
  const e = a(t, r),
    n = d(o, s => {
      a(t, r) === e && p(t, {
        ...s
      }, r);
    }, {
      deep: !0
    });
  return l(n), {
    stop: n
  };
}
export { p, u as r, w as u };
