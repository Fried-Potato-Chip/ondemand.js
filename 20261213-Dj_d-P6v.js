(function () {
  try {
    var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {},
      t = "Error\n    at " + import.meta.url + ":1:1";
    t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "d0ffb11d-06de-4ad8-a162-ade01a40b932", e._sentryDebugIdIdentifier = "sentry-dbid-d0ffb11d-06de-4ad8-a162-ade01a40b932");
  } catch {}
})();
var n = () => {
  var se,
    G,
    ce = e => new window.Uint8Array(atob(e).split("").map(e => e.charCodeAt(0))),
    le = e => btoa(window.Array.from(e).map(e => String.fromCharCode(e)).join("")).replace(/=/g, ""),
    K = () => G?.length ? G : G = ce(de(document.querySelectorAll("[name^=tw]")[0], "content")),
    ue = (e, t) => se ||= de(me(document.querySelectorAll(e))[t[5] % 4].childNodes[0].childNodes[1], "d").substring(9).split("C").map(e => e.replace(/[^\d]+/g, " ").trim().split(" ").map(window.Number)),
    de = (e, t) => e && e.getAttribute(t) || "",
    fe = e => typeof e == "string" ? new window.TextEncoder().encode(e) : e,
    pe = e => window.crypto.subtle.digest("sha-256", fe(e)),
    q = e => (e < 16 ? "0" : "") + e.toString(16),
    me = e => window.Array.from(e).map(e => (e.parentElement?.removeChild(e), e)),
    he = () => {
      var f = document.createElement("div");
      return document.body.append(f), [f, () => me([f])];
    },
    we = (e, t, n) => t ? e ^ n[0] : e,
    Te = (t, n, r) => {
      if (!t.animate) return;
      var b = t.animate(De(n), Ce);
      b.pause(), b.currentTime = window.Math.round(r / 10) * 10;
    },
    Ee = (t, n, r, i) => {
      var _ = t * (r - n) / 255 + n;
      return i ? window.Math.floor(_) : _.toFixed(2);
    },
    De = e => ({
      color: ["#" + q(e[0]) + q(e[1]) + q(e[2]), "#" + q(e[3]) + q(e[4]) + q(e[5])],
      transform: ["rotate(0deg)", "rotate(" + Ee(e[6], 60, 360, !0) + "deg)"],
      easing: "cubic-bezier(" + window.Array.from(e.slice(7)).map((e, t) => Ee(e, t % 2 ? -1 : 0, 1)).join() + ")"
    }),
    ye = e => e.slice(0, 16),
    Ce = 2 ** 12;
  var Oe,
    ke = [];
  var Ae = t => {
    if (!Oe) {
      var re = ue(".r-gjwjy0", t),
        ee = t[24] % 16,
        ne = t[8] % 16 * (t[3] % 16) * (t[14] % 16);
      var [U, ce] = he();
      Te(U, re[ee], ne);
      var le = window.getComputedStyle(U);
      Oe = window.Array.from(("" + le.color + le.transform).matchAll(/([\d.-]+)/g)).map(e => window.Number(window.Number(e[0]).toFixed(2)).toString(16)).join("").replace(/[.-]/g, ""), ce();
    }
    return Oe;
  };
  return async (e, t) => {
    var l = window.Math.floor((window.Date.now() - 0x644f6370 * 1e3) / 1e3),
      u = new window.Uint8Array(new window.Uint32Array([l]).buffer),
      d = K(),
      f = Ae(d);
    return le(new window.Uint8Array([window.Math.random() * 256].concat(window.Array.from(d), window.Array.from(u), ye(window.Array.from(new window.Uint8Array(await pe([t, e, l].join("!") + "obfiowerehiring" + f))) + ke), [3])).map(we));
  };
};
export { n as default };
