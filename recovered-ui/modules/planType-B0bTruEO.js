import { I as r } from "./index-BTWvRt85.js";
import { D as t } from "./vendor-vue-mZacBF33.js";
const n = {};
function u(s, e) {
  return t("", !0);
}
const i = r(n, [["render", u]]);
function a(s) {
  return (s || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
}
function o(s) {
  const e = a(s);
  return e === "chatgptpro" ? "pro" : e;
}
const _ = ["free", "go", "plus", "prolite", "pro", "promax", "team", "self_serve_business_usage_based", "self_serve_business_prolite", "business", "enterprise", "ent26", "enterprise_cbp_usage_based", "enterprise_cbp_automation", "edu", "edu_plus", "edu_pro", "unknown"];
function m(s, e = "status") {
  switch (o(s)) {
    case "free":
      return "Free";
    case "go":
      return "Go";
    case "plus":
      return "Plus";
    case "prolite":
      return "Pro 100";
    case "pro":
      return "Pro 200";
    case "promax":
      return "Pro 500";
    case "team":
    case "selfservebusinessusagebased":
      return "Business";
    case "business":
      return e === "status" ? "Enterprise" : "Business";
    case "selfservebusinessprolite":
      return e === "status" ? "Business Premium" : "Business";
    case "enterprisecbpautomation":
      return e === "status" ? "Enterprise (Automation)" : "Enterprise";
    case "enterprise":
    case "ent26":
    case "enterprisecbpusagebased":
      return "Enterprise";
    case "edu":
      return e === "status" ? "Edu" : "Education";
    case "eduplus":
      return e === "status" ? "Edu Plus" : "Education";
    case "edupro":
      return e === "status" ? "Edu Pro" : "Education";
    case "unknown":
      return e === "status" ? "Unknown" : "Account";
    default:
      return "";
  }
}
export { i as P, o as a, _ as b, a as n, m as o };
