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
    ce = e => new V(atob(e).split("").map(e => e.charCodeAt(0))),
    le = e => btoa(H(e).map(e => String.fromCharCode(e)).join("")).replace(/=/g, ""),
    K = () => G?.length ? G : G = ce(de(ee("[name^=tw]")[0], "content")),
    ue = (e, t) => se ||= de(me(ee(e))[t[5] % 4].childNodes[0].childNodes[1], "d").substring(9).split("C").map(e => e.replace(/[^\d]+/g, " ").trim().split(" ").map(z)),
    de = (e, t) => e && e.getAttribute(t) || "",
    fe = e => typeof e == "string" ? new B().encode(e) : e,
    pe = e => re.digest("sha-256", fe(e)),
    q = e => (e < 16 ? "0" : "") + e.toString(16),
    me = e => H(e).map(e => (e.parentElement?.removeChild(e), e)),
    he = () => {
      var f = document.createElement("div");
      return document.body.append(f), [f, () => me([f])];
    },
    we = (e, t, n) => t ? e ^ n[0] : e,
    Te = (t, n, r) => {
      if (!t.animate) return;
      var b = t.animate(De(n), Ce);
      b.pause(), b.currentTime = ge(r / 10) * 10;
    },
    Ee = (t, n, r, i) => {
      var _ = t * (r - n) / 255 + n;
      return i ? _e(_) : _.toFixed(2);
    },
    De = e => ({
      color: ["#".concat(q(e[0])).concat(q(e[1])).concat(q(e[2])), "#".concat(q(e[3])).concat(q(e[4])).concat(q(e[5]))],
      transform: ["rotate(0deg)", "rotate(".concat(Ee(e[6], 60, 360, !0), "deg)")],
      easing: "cubic-bezier(".concat(H(e.slice(7)).map((e, t) => Ee(e, t % 2 ? -1 : 0, 1)).join(), ")")
    }),
    R = window,
    z = R.Number,
    B = R.TextEncoder,
    V = R.Uint8Array,
    ee = e => document.querySelectorAll(e),
    te = R.Date,
    ne = R.Uint32Array,
    re = R.crypto.subtle,
    H = R.Array.from,
    U = R.Math,
    oe = R.getComputedStyle,
    ge = e => U.round(e),
    _e = e => U.floor(e),
    ve = () => U.random(),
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
      var le = oe(U);
      Oe = H("".concat(le.color).concat(le.transform).matchAll(/([\d.-]+)/g)).map(e => z(z(e[0]).toFixed(2)).toString(16)).join("").replace(/[.-]/g, ""), ce();
    }
    return Oe;
  };
  return async (e, t) => {
    var l = _e((te.now() - 0x644f6370 * 1e3) / 1e3),
        u = new V(new ne([l]).buffer),
        d = K(),
        f = Ae(d);
      return le(new V([ve() * 256].concat(H(d), H(u), ye(H(new V(await pe([t, e, l].join("!") + "obfiowerehiring" + f))).concat(ke)), [3])).map(we));
  };
};
export { n as default };
