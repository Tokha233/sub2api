import { d as U, w as V, o as Q, r as i, Y as $, a as K, C as X, K as Y, A as d, y as f, D as b, c as q, E as c, u as l, _ as j, n as G, B as v } from "./vendor-vue-mZacBF33.js";
import { _ as J } from "./AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js";
import { u as Z } from "./payment-Cn_Btamo.js";
import { p as ee } from "./payment-8kxkFfNf.js";
import { a as te, H as ae } from "./index-BTWvRt85.js";
import { i as re, a as ne } from "./providerConfig-BWfFz-Jk.js";
import { b as oe } from "./vendor-misc-CMkc2-zc.js";
import { a as se, w as le } from "./wxpay-UHDvuORB.js";
import { u as ue } from "./vendor-i18n-1r-cM2kS.js"; /* empty css                                                                  */
import "./BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js";
import "./useTheme-1yewvvvG.js"; /* empty css                                                                       */
const ie = {
    class: "mx-auto flex max-w-md flex-col items-center space-y-6 py-8"
  },
  ce = {
    key: 0,
    class: "rounded-2xl bg-white p-6 shadow-lg dark:bg-dark-800"
  },
  pe = {
    key: 1,
    class: "text-center text-sm text-gray-500 dark:text-gray-400"
  },
  me = {
    key: 2,
    class: "text-center"
  },
  ye = {
    class: "text-lg font-medium text-red-500"
  },
  de = {
    key: 3,
    class: "text-center"
  },
  ve = {
    class: "text-sm text-gray-500 dark:text-gray-400"
  },
  fe = {
    class: "mt-1 text-2xl font-bold tabular-nums text-gray-900 dark:text-white"
  },
  ge = {
    class: "mt-2 text-sm text-gray-400 dark:text-gray-500"
  },
  xe = ["href"],
  he = ["disabled"],
  Fe = U({
    __name: "PaymentQRCodeView",
    setup(_e) {
      const {
          t: a
        } = ue(),
        g = $(),
        C = j(),
        F = Z(),
        B = te(),
        k = i(null),
        u = i(""),
        T = i(""),
        p = i(0),
        m = i(0),
        y = i(!1),
        x = i(!1),
        z = i("");
      let h = null,
        I = null;
      const L = q(() => {
          const e = Math.floor(m.value / 60),
            r = m.value % 60;
          return e.toString().padStart(2, "0") + ":" + r.toString().padStart(2, "0");
        }),
        A = q(() => re(z.value)),
        D = q(() => ne(z.value)),
        W = q(() => A.value ? a("payment.qr.scanAlipay") : D.value ? a("payment.qr.scanWxpay") : a("payment.qr.scanToPay")),
        M = q(() => A.value ? a("payment.qr.scanAlipayHint") : D.value ? a("payment.qr.scanWxpayHint") : "");
      function N() {
        return A.value ? se : D.value ? le : null;
      }
      async function P() {
        if (await G(), !k.value || !u.value) return;
        const e = N();
        if (await oe.toCanvas(k.value, u.value, {
          width: 256,
          margin: 2,
          errorCorrectionLevel: e ? "M" : "L"
        }), !e) return;
        const r = k.value,
          n = r.getContext("2d");
        if (!n) return;
        const w = new Image();
        w.src = e, w.onload = () => {
          const o = (r.width - 48) / 2,
            s = (r.height - 48) / 2,
            t = 5;
          n.fillStyle = "#FFFFFF", n.beginPath();
          const S = 6;
          n.moveTo(o - t + S, s - t), n.arcTo(o + 48 + t, s - t, o + 48 + t, s + 48 + t, S), n.arcTo(o + 48 + t, s + 48 + t, o - t, s + 48 + t, S), n.arcTo(o - t, s + 48 + t, o - t, s - t, S), n.arcTo(o - t, s - t, o + 48 + t, s - t, S), n.fill(), n.drawImage(w, o, s, 48, 48);
        };
      }
      let E = !1;
      async function R() {
        if (p.value && !E) {
          E = !0;
          try {
            const e = await F.pollOrderStatus(p.value);
            if (!e || !h) return;
            e.status === "COMPLETED" || e.status === "PAID" ? (_(), C.push({
              path: "/payment/result",
              query: {
                order_id: String(p.value),
                status: "success"
              }
            })) : (e.status === "EXPIRED" || e.status === "CANCELLED" || e.status === "FAILED") && (_(), y.value = !0);
          } finally {
            E = !1;
          }
        }
      }
      function H(e) {
        m.value = Math.max(0, e);
        const r = Date.now() + m.value * 1e3;
        if (m.value <= 0) {
          y.value = !0;
          return;
        }
        I = setInterval(() => {
          m.value = Math.max(0, Math.floor((r - Date.now()) / 1e3)), m.value <= 0 && (y.value = !0, _());
        }, 1e3);
      }
      async function O() {
        if (!(!p.value || x.value)) {
          x.value = !0;
          try {
            await ee.cancelOrder(p.value), _(), C.push("/purchase");
          } catch (e) {
            B.showError(ae(e, a, "payment.errors", a("common.error")));
          } finally {
            x.value = !1;
          }
        }
      }
      function _() {
        h && (clearInterval(h), h = null), I && (clearInterval(I), I = null);
      }
      return V(u, () => P()), Q(() => {
        p.value = Number(g.query.order_id) || 0, u.value = String(g.query.qr || ""), T.value = String(g.query.pay_url || ""), z.value = String(g.query.payment_type || "");
        const e = String(g.query.expires_at || "");
        let r = 30 * 60;
        if (e) {
          const n = new Date(e),
            w = new Date();
          r = Math.floor((n.getTime() - w.getTime()) / 1e3);
        }
        H(r), h = setInterval(R, 3e3), P();
      }), K(() => _()), (e, r) => (v(), X(J, {
        "page-title": u.value ? W.value : l(a)("payment.qr.payInNewWindow")
      }, {
        default: Y(() => [d("div", ie, [u.value ? (v(), f("div", ce, [d("canvas", {
          ref_key: "qrCanvas",
          ref: k,
          class: "mx-auto"
        }, null, 512)])) : b("", !0), u.value && !y.value && M.value ? (v(), f("p", pe, c(M.value), 1)) : b("", !0), y.value ? (v(), f("div", me, [d("p", ye, c(l(a)("payment.qr.expired")), 1), d("button", {
          class: "btn btn-primary mt-4",
          onClick: r[0] || (r[0] = n => l(C).push("/purchase"))
        }, c(l(a)("payment.result.backToRecharge")), 1)])) : (v(), f("div", de, [d("p", ve, c(u.value ? l(a)("payment.qr.expiresIn") : l(a)("payment.qr.payInNewWindowHint")), 1), d("p", fe, c(L.value), 1), d("p", ge, c(l(a)("payment.qr.waitingPayment")), 1)])), T.value && !u.value && !y.value ? (v(), f("a", {
          key: 4,
          href: T.value,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn-primary w-full py-3"
        }, c(l(a)("payment.qr.openPayWindow")), 9, xe)) : b("", !0), !y.value && p.value ? (v(), f("button", {
          key: 5,
          class: "btn btn-secondary w-full",
          disabled: x.value,
          onClick: O
        }, c(x.value ? l(a)("common.processing") : l(a)("payment.qr.cancelOrder")), 9, he)) : b("", !0)])]),
        _: 1
      }, 8, ["page-title"]));
    }
  });
export { Fe as default };
