import { f as a } from "./pricing-BBOTC-sZ.js";
const u = 1e6;
function m(r, i, n) {
  var t;
  const e = (t = r == null ? void 0 : r[i]) == null ? void 0 : t[n];
  return c(e) ? e : null;
}
function b(r) {
  return c(r) ? a(r, u, 4) : "-";
}
function c(r) {
  return typeof r == "number" && Number.isFinite(r);
}
function o(r, i) {
  return !c(r) || !c(i) || i <= 0 ? null : r / i;
}
function l(r, i) {
  const n = o(r, i);
  return n == null ? null : n * u;
}
function s(r, i, n = {}) {
  const e = l(r, i);
  if (e == null) return n.emptyValue ?? "-";
  const t = n.fractionDigits ?? 4,
    f = a(e / u, u, t);
  return n.withCurrencySymbol == !1 ? f.slice(1) : f;
}
function M(r, i, n, e) {
  return r != null ? l(r, i) : e ? l(n, i) : null;
}
export { b as a, l as b, M as c, s as f, m as p };
