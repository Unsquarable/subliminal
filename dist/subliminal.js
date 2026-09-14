import ie, { useState as Y, useRef as de, useEffect as Me, useCallback as Ye, createContext as Ul, useMemo as Hl, useContext as Yl } from "react";
const Wl = ({
  initialIsCameraOn: e = !1,
  onCameraChange: t,
  onStreamReady: n
} = {}) => {
  const [i, r] = Y(() => {
    const k = localStorage.getItem("subliminal_camera_state");
    return k !== null ? k === "true" : e;
  }), s = de(null), o = de(!0), a = de(i), c = de(!1), l = de(!1), h = de(null), f = de(i), d = de(n);
  Me(() => {
    d.current = n;
  }, [n]), Me(() => {
    f.current = i;
  }, [i]);
  const [g, y] = Y("idle"), [w, p] = Y(null), b = Ye(() => {
    r((k) => {
      const L = !k;
      return localStorage.setItem("subliminal_camera_state", String(L)), a.current = L, L || (y("idle"), p(null)), t?.(L), L;
    });
  }, [t]), v = Ye(async () => {
    if (!(!f.current || !o.current || !s.current)) {
      if (h.current?.active) {
        y("streaming");
        return;
      }
      try {
        y("requesting"), p(null);
        const k = await navigator.mediaDevices.getUserMedia({ video: !0 });
        if (h.current = k, s.current) {
          s.current.srcObject = k;
          try {
            await s.current.play();
          } catch {
          }
          y("streaming"), d.current?.(s.current);
        }
      } catch (k) {
        console.error("[useCameraStream] Failed:", k.name, k.message), k.name === "NotAllowedError" || k.name === "PermissionDeniedError" ? (y("denied"), p("Camera permission was denied. Please allow camera access in browser settings.")) : (y("error"), p(k.message || "Could not access camera."));
      }
    }
  }, []), x = Ye(() => {
    h.current && (h.current.getTracks().forEach((k) => k.stop()), h.current = null), s.current && (s.current.srcObject = null);
  }, []);
  Me(() => {
    const k = () => {
      o.current = !0, a.current && v();
    }, L = () => {
      o.current = !1, x();
    }, U = () => {
      document.hidden ? L() : k();
    };
    return window.addEventListener("focus", k), window.addEventListener("blur", L), document.addEventListener("visibilitychange", U), () => {
      window.removeEventListener("focus", k), window.removeEventListener("blur", L), document.removeEventListener("visibilitychange", U);
    };
  }, [v, x]), Me(() => {
    i && o.current ? c.current ? v() : l.current = !0 : (l.current = !1, x());
  }, [i, v, x]), Me(() => () => x(), [x]);
  const S = Ye((k) => {
    s.current = k, k ? (c.current = !0, l.current && i && o.current && (l.current = !1, setTimeout(v, 0))) : (c.current = !1, x());
  }, [i, v, x]);
  return {
    isCameraOn: i,
    toggleCamera: b,
    cameraStatus: g,
    cameraError: w,
    videoRef: S,
    videoElement: s.current,
    isFocused: o.current
  };
};
var hn = typeof self < "u" ? self : {};
function Xt() {
  throw Error("Invalid UTF8");
}
function io(e, t) {
  return t = String.fromCharCode.apply(null, t), e == null ? t : e + t;
}
let ii, ur;
const Xl = typeof TextDecoder < "u";
let Vl;
const $l = typeof TextEncoder < "u";
function Ma(e) {
  if ($l) e = (Vl ||= new TextEncoder()).encode(e);
  else {
    let n = 0;
    const i = new Uint8Array(3 * e.length);
    for (let r = 0; r < e.length; r++) {
      var t = e.charCodeAt(r);
      if (t < 128) i[n++] = t;
      else {
        if (t < 2048) i[n++] = t >> 6 | 192;
        else {
          if (t >= 55296 && t <= 57343) {
            if (t <= 56319 && r < e.length) {
              const s = e.charCodeAt(++r);
              if (s >= 56320 && s <= 57343) {
                t = 1024 * (t - 55296) + s - 56320 + 65536, i[n++] = t >> 18 | 240, i[n++] = t >> 12 & 63 | 128, i[n++] = t >> 6 & 63 | 128, i[n++] = 63 & t | 128;
                continue;
              }
              r--;
            }
            t = 65533;
          }
          i[n++] = t >> 12 | 224, i[n++] = t >> 6 & 63 | 128;
        }
        i[n++] = 63 & t | 128;
      }
    }
    e = n === i.length ? i : i.subarray(0, n);
  }
  return e;
}
var Kr, vi;
e: {
  for (var ro = ["CLOSURE_FLAGS"], hr = hn, dr = 0; dr < ro.length; dr++) if ((hr = hr[ro[dr]]) == null) {
    vi = null;
    break e;
  }
  vi = hr;
}
var Wn, so = vi && vi[610401301];
Kr = so != null && so;
const oo = hn.navigator;
function _r(e) {
  return !!Kr && !!Wn && Wn.brands.some((({ brand: t }) => t && t.indexOf(e) != -1));
}
function nt(e) {
  var t;
  return (t = hn.navigator) && (t = t.userAgent) || (t = ""), t.indexOf(e) != -1;
}
function zt() {
  return !!Kr && !!Wn && Wn.brands.length > 0;
}
function fr() {
  return zt() ? _r("Chromium") : (nt("Chrome") || nt("CriOS")) && !(!zt() && nt("Edge")) || nt("Silk");
}
function Ti(e) {
  return Ti[" "](e), e;
}
Wn = oo && oo.userAgentData || null, Ti[" "] = function() {
};
var ql = !zt() && (nt("Trident") || nt("MSIE"));
!nt("Android") || fr(), fr(), nt("Safari") && (fr() || !zt() && nt("Coast") || !zt() && nt("Opera") || !zt() && nt("Edge") || (zt() ? _r("Microsoft Edge") : nt("Edg/")) || zt() && _r("Opera"));
var Ta = {}, Nn = null;
function Kl(e) {
  const t = e.length;
  let n = 3 * t / 4;
  n % 3 ? n = Math.floor(n) : "=.".indexOf(e[t - 1]) != -1 && (n = "=.".indexOf(e[t - 2]) != -1 ? n - 2 : n - 1);
  const i = new Uint8Array(n);
  let r = 0;
  return (function(s, o) {
    function a(l) {
      for (; c < s.length; ) {
        const h = s.charAt(c++), f = Nn[h];
        if (f != null) return f;
        if (!/^[\s\xa0]*$/.test(h)) throw Error("Unknown base64 encoding at char: " + h);
      }
      return l;
    }
    Ca();
    let c = 0;
    for (; ; ) {
      const l = a(-1), h = a(0), f = a(64), d = a(64);
      if (d === 64 && l === -1) break;
      o(l << 2 | h >> 4), f != 64 && (o(h << 4 & 240 | f >> 2), d != 64 && o(f << 6 & 192 | d));
    }
  })(e, (function(s) {
    i[r++] = s;
  })), r !== n ? i.subarray(0, r) : i;
}
function Ca() {
  if (!Nn) {
    Nn = {};
    var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), t = ["+/=", "+/", "-_=", "-_.", "-_"];
    for (let n = 0; n < 5; n++) {
      const i = e.concat(t[n].split(""));
      Ta[n] = i;
      for (let r = 0; r < i.length; r++) {
        const s = i[r];
        Nn[s] === void 0 && (Nn[s] = r);
      }
    }
  }
}
var Pa = typeof Uint8Array < "u", La = !ql && typeof btoa == "function";
function ao(e) {
  if (!La) {
    var t;
    t === void 0 && (t = 0), Ca(), t = Ta[t];
    var n = Array(Math.floor(e.length / 3)), i = t[64] || "";
    let c = 0, l = 0;
    for (; c < e.length - 2; c += 3) {
      var r = e[c], s = e[c + 1], o = e[c + 2], a = t[r >> 2];
      r = t[(3 & r) << 4 | s >> 4], s = t[(15 & s) << 2 | o >> 6], o = t[63 & o], n[l++] = a + r + s + o;
    }
    switch (a = 0, o = i, e.length - c) {
      case 2:
        o = t[(15 & (a = e[c + 1])) << 2] || i;
      case 1:
        e = e[c], n[l] = t[e >> 2] + t[(3 & e) << 4 | a >> 4] + o + i;
    }
    return n.join("");
  }
  for (t = "", n = 0, i = e.length - 10240; n < i; ) t += String.fromCharCode.apply(null, e.subarray(n, n += 10240));
  return t += String.fromCharCode.apply(null, n ? e.subarray(n) : e), btoa(t);
}
const co = /[-_.]/g, Jl = { "-": "+", _: "/", ".": "=" };
function Zl(e) {
  return Jl[e] || "";
}
function za(e) {
  if (!La) return Kl(e);
  co.test(e) && (e = e.replace(co, Zl)), e = atob(e);
  const t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
  return t;
}
function Jt(e) {
  return Pa && e != null && e instanceof Uint8Array;
}
var dn = {};
function Zt() {
  return Ql ||= new _t(null, dn);
}
function Jr(e) {
  Ra(dn);
  var t = e.g;
  return (t = t == null || Jt(t) ? t : typeof t == "string" ? za(t) : null) == null ? t : e.g = t;
}
var _t = class {
  h() {
    return new Uint8Array(Jr(this) || 0);
  }
  constructor(e, t) {
    if (Ra(t), this.g = e, e != null && e.length === 0) throw Error("ByteString should be constructed with non-empty values");
  }
};
let Ql, eu;
function Ra(e) {
  if (e !== dn) throw Error("illegal external caller");
}
function Ia(e, t) {
  e.__closure__error__context__984382 || (e.__closure__error__context__984382 = {}), e.__closure__error__context__984382.severity = t;
}
function Er(e) {
  return Ia(e = Error(e), "warning"), e;
}
function Zr(e) {
  if (e != null) {
    var t = eu ??= {}, n = t[e] || 0;
    n >= 5 || (t[e] = n + 1, Ia(e = Error(), "incident"), (function(i) {
      hn.setTimeout((() => {
        throw i;
      }), 0);
    })(e));
  }
}
var Ci = typeof Symbol == "function" && typeof Symbol() == "symbol";
function kn(e, t, n = !1) {
  return typeof Symbol == "function" && typeof Symbol() == "symbol" ? n && Symbol.for && e ? Symbol.for(e) : e != null ? Symbol(e) : Symbol() : t;
}
var tu = kn("jas", void 0, !0), lo = kn(void 0, "0di"), Rn = kn(void 0, "1oa"), fn = kn(void 0, Symbol()), nu = kn(void 0, "0actk"), Oa = kn(void 0, "8utk");
const C = Ci ? tu : "Ea", Fa = { Ea: { value: 0, configurable: !0, writable: !0, enumerable: !1 } }, Na = Object.defineProperties;
function Pi(e, t) {
  Ci || C in e || Na(e, Fa), e[C] |= t;
}
function we(e, t) {
  Ci || C in e || Na(e, Fa), e[C] = t;
}
function An(e) {
  return Pi(e, 34), e;
}
function iu(e, t) {
  we(t, -15615 & (0 | e));
}
function Mr(e, t) {
  we(t, -15581 & (34 | e));
}
function Li() {
  return typeof BigInt == "function";
}
function Fe(e) {
  return Array.prototype.slice.call(e);
}
var Qr, Zn = {};
function zi(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e) && e.constructor === Object;
}
function es(e, t) {
  if (e != null) {
    if (typeof e == "string") e = e ? new _t(e, dn) : Zt();
    else if (e.constructor !== _t) if (Jt(e)) e = e.length ? new _t(new Uint8Array(e), dn) : Zt();
    else {
      if (!t) throw Error();
      e = void 0;
    }
  }
  return e;
}
const uo = [];
function Bt(e) {
  if (2 & e) throw Error();
}
we(uo, 55), Qr = Object.freeze(uo);
class ho {
  constructor(t, n, i) {
    this.g = t, this.h = n, this.l = i;
  }
  next() {
    const t = this.g.next();
    return t.done || (t.value = this.h.call(this.l, t.value)), t;
  }
  [Symbol.iterator]() {
    return this;
  }
}
function ts(e) {
  return fn ? e[fn] : void 0;
}
var ru = Object.freeze({});
function Ri(e) {
  return e.Na = !0, e;
}
var su = Ri(((e) => typeof e == "number")), fo = Ri(((e) => typeof e == "string")), ou = Ri(((e) => typeof e == "boolean")), Ii = typeof hn.BigInt == "function" && typeof hn.BigInt(0) == "bigint";
function It(e) {
  var t = e;
  if (fo(t)) {
    if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t)) throw Error(String(t));
  } else if (su(t) && !Number.isSafeInteger(t)) throw Error(String(t));
  return Ii ? BigInt(e) : e = ou(e) ? e ? "1" : "0" : fo(e) ? e.trim() || "0" : String(e);
}
var Tr = Ri(((e) => Ii ? e >= cu && e <= uu : e[0] === "-" ? po(e, au) : po(e, lu)));
const au = Number.MIN_SAFE_INTEGER.toString(), cu = Ii ? BigInt(Number.MIN_SAFE_INTEGER) : void 0, lu = Number.MAX_SAFE_INTEGER.toString(), uu = Ii ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
function po(e, t) {
  if (e.length > t.length) return !1;
  if (e.length < t.length || e === t) return !0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = t[n];
    if (i > r) return !1;
    if (i < r) return !0;
  }
}
const hu = typeof Uint8Array.prototype.slice == "function";
let Da, $ = 0, fe = 0;
function mo(e) {
  const t = e >>> 0;
  $ = t, fe = (e - t) / 4294967296 >>> 0;
}
function Qt(e) {
  if (e < 0) {
    mo(-e);
    const [t, n] = ss($, fe);
    $ = t >>> 0, fe = n >>> 0;
  } else mo(e);
}
function ns(e) {
  const t = Da ||= new DataView(new ArrayBuffer(8));
  t.setFloat32(0, +e, !0), fe = 0, $ = t.getUint32(0, !0);
}
function is(e, t) {
  const n = 4294967296 * t + (e >>> 0);
  return Number.isSafeInteger(n) ? n : Xn(e, t);
}
function rs(e, t) {
  const n = 2147483648 & t;
  return n && (t = ~t >>> 0, (e = 1 + ~e >>> 0) == 0 && (t = t + 1 >>> 0)), typeof (e = is(e, t)) == "number" ? n ? -e : e : n ? "-" + e : e;
}
function Xn(e, t) {
  if (e >>>= 0, (t >>>= 0) <= 2097151) var n = "" + (4294967296 * t + e);
  else Li() ? n = "" + (BigInt(t) << BigInt(32) | BigInt(e)) : (e = (16777215 & e) + 6777216 * (n = 16777215 & (e >>> 24 | t << 8)) + 6710656 * (t = t >> 16 & 65535), n += 8147497 * t, t *= 2, e >= 1e7 && (n += e / 1e7 >>> 0, e %= 1e7), n >= 1e7 && (t += n / 1e7 >>> 0, n %= 1e7), n = t + go(n) + go(e));
  return n;
}
function go(e) {
  return e = String(e), "0000000".slice(e.length) + e;
}
function ja() {
  var e = $, t = fe;
  if (2147483648 & t) if (Li()) e = "" + (BigInt(0 | t) << BigInt(32) | BigInt(e >>> 0));
  else {
    const [n, i] = ss(e, t);
    e = "-" + Xn(n, i);
  }
  else e = Xn(e, t);
  return e;
}
function Oi(e) {
  if (e.length < 16) Qt(Number(e));
  else if (Li()) e = BigInt(e), $ = Number(e & BigInt(4294967295)) >>> 0, fe = Number(e >> BigInt(32) & BigInt(4294967295));
  else {
    const t = +(e[0] === "-");
    fe = $ = 0;
    const n = e.length;
    for (let i = t, r = (n - t) % 6 + t; r <= n; i = r, r += 6) {
      const s = Number(e.slice(i, r));
      fe *= 1e6, $ = 1e6 * $ + s, $ >= 4294967296 && (fe += Math.trunc($ / 4294967296), fe >>>= 0, $ >>>= 0);
    }
    if (t) {
      const [i, r] = ss($, fe);
      $ = i, fe = r;
    }
  }
}
function ss(e, t) {
  return t = ~t, e ? e = 1 + ~e : t += 1, [e, t];
}
const Vn = typeof BigInt == "function" ? BigInt.asIntN : void 0, du = typeof BigInt == "function" ? BigInt.asUintN : void 0, Ot = Number.isSafeInteger, Fi = Number.isFinite, pn = Math.trunc, fu = It(0);
function Gt(e) {
  return e == null || typeof e == "number" ? e : e === "NaN" || e === "Infinity" || e === "-Infinity" ? Number(e) : void 0;
}
function Ba(e) {
  return e == null || typeof e == "boolean" ? e : typeof e == "number" ? !!e : void 0;
}
const pu = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
function $n(e) {
  switch (typeof e) {
    case "bigint":
      return !0;
    case "number":
      return Fi(e);
    case "string":
      return pu.test(e);
    default:
      return !1;
  }
}
function Sn(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Fi(e) ? 0 | e : void 0;
}
function Ga(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Fi(e) ? e >>> 0 : void 0;
}
function yo(e) {
  if (e[0] === "-") return !1;
  const t = e.length;
  return t < 20 || t === 20 && Number(e.substring(0, 6)) < 184467;
}
function Ua(e) {
  const t = e.length;
  return e[0] === "-" ? t < 20 || t === 20 && Number(e.substring(0, 7)) > -922337 : t < 19 || t === 19 && Number(e.substring(0, 6)) < 922337;
}
function Ha(e) {
  return Ua(e) ? e : (Oi(e), ja());
}
function os(e) {
  return e = pn(e), Ot(e) || (Qt(e), e = rs($, fe)), e;
}
function Ya(e) {
  var t = pn(Number(e));
  return Ot(t) ? String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), Ha(e));
}
function bo(e) {
  var t = pn(Number(e));
  return Ot(t) ? It(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), Li() ? It(Vn(64, BigInt(e))) : It(Ha(e)));
}
function vo(e) {
  if (Ot(e)) e = It(os(e));
  else {
    if (e = pn(e), Ot(e)) e = String(e);
    else {
      const t = String(e);
      Ua(t) ? e = t : (Qt(e), e = ja());
    }
    e = It(e);
  }
  return e;
}
function Cr(e) {
  return e == null ? e : typeof e == "bigint" ? (Tr(e) ? e = Number(e) : (e = Vn(64, e), e = Tr(e) ? Number(e) : String(e)), e) : $n(e) ? typeof e == "number" ? os(e) : Ya(e) : void 0;
}
function mu(e) {
  if (e == null) return e;
  var t = typeof e;
  if (t === "bigint") return String(du(64, e));
  if ($n(e)) {
    if (t === "string") return t = pn(Number(e)), Ot(t) && t >= 0 ? e = String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), yo(e) || (Oi(e), e = Xn($, fe))), e;
    if (t === "number") return (e = pn(e)) >= 0 && Ot(e) ? e : (function(n) {
      if (n < 0) {
        Qt(n);
        var i = Xn($, fe);
        return n = Number(i), Ot(n) ? n : i;
      }
      return yo(i = String(n)) ? i : (Qt(n), is($, fe));
    })(e);
  }
}
function Wa(e) {
  if (typeof e != "string") throw Error();
  return e;
}
function _n(e) {
  if (e != null && typeof e != "string") throw Error();
  return e;
}
function mn(e) {
  return e == null || typeof e == "string" ? e : void 0;
}
function as(e, t, n, i) {
  if (e != null && typeof e == "object" && e.W === Zn) return e;
  if (!Array.isArray(e)) return n ? 2 & i ? ((e = t[lo]) || (An((e = new t()).u), e = t[lo] = e), t = e) : t = new t() : t = void 0, t;
  let r = n = 0 | e[C];
  return r === 0 && (r |= 32 & i), r |= 2 & i, r !== n && we(e, r), new t(e);
}
function gu(e, t, n) {
  if (t) e: {
    if (!$n(t = e)) throw Er("int64");
    switch (typeof t) {
      case "string":
        t = bo(t);
        break e;
      case "bigint":
        t = It(Vn(64, t));
        break e;
      default:
        t = vo(t);
    }
  }
  else e = typeof (t = e), t = t == null ? t : e === "bigint" ? It(Vn(64, t)) : $n(t) ? e === "string" ? bo(t) : vo(t) : void 0;
  return (e = t) == null ? n ? fu : void 0 : e;
}
function yu(e) {
  return e;
}
const bu = {};
let vu = (function() {
  try {
    return Ti(new class extends Map {
      constructor() {
        super();
      }
    }()), !1;
  } catch {
    return !0;
  }
})();
class pr {
  constructor() {
    this.g = /* @__PURE__ */ new Map();
  }
  get(t) {
    return this.g.get(t);
  }
  set(t, n) {
    return this.g.set(t, n), this.size = this.g.size, this;
  }
  delete(t) {
    return t = this.g.delete(t), this.size = this.g.size, t;
  }
  clear() {
    this.g.clear(), this.size = this.g.size;
  }
  has(t) {
    return this.g.has(t);
  }
  entries() {
    return this.g.entries();
  }
  keys() {
    return this.g.keys();
  }
  values() {
    return this.g.values();
  }
  forEach(t, n) {
    return this.g.forEach(t, n);
  }
  [Symbol.iterator]() {
    return this.entries();
  }
}
const wu = vu ? (Object.setPrototypeOf(pr.prototype, Map.prototype), Object.defineProperties(pr.prototype, { size: { value: 0, configurable: !0, enumerable: !0, writable: !0 } }), pr) : class extends Map {
  constructor() {
    super();
  }
};
function wo(e) {
  return e;
}
function mr(e) {
  if (2 & e.M) throw Error("Cannot mutate an immutable Map");
}
var bt = class extends wu {
  constructor(e, t, n = wo, i = wo) {
    super();
    let r = 0 | e[C];
    r |= 64, we(e, r), this.M = r, this.I = t, this.S = n, this.X = this.I ? xu : i;
    for (let s = 0; s < e.length; s++) {
      const o = e[s], a = n(o[0], !1, !0);
      let c = o[1];
      t ? c === void 0 && (c = null) : c = i(o[1], !1, !0, void 0, void 0, r), super.set(a, c);
    }
  }
  La() {
    var e = Eu;
    if (this.size !== 0) return Array.from(super.entries(), ((t) => (t[0] = e(t[0]), t[1] = e(t[1]), t)));
  }
  da(e = ku) {
    const t = [], n = super.entries();
    for (var i; !(i = n.next()).done; ) (i = i.value)[0] = e(i[0]), i[1] = e(i[1]), t.push(i);
    return t;
  }
  clear() {
    mr(this), super.clear();
  }
  delete(e) {
    return mr(this), super.delete(this.S(e, !0, !1));
  }
  entries() {
    if (this.I) {
      var e = super.keys();
      e = new ho(e, Au, this);
    } else e = super.entries();
    return e;
  }
  values() {
    if (this.I) {
      var e = super.keys();
      e = new ho(e, bt.prototype.get, this);
    } else e = super.values();
    return e;
  }
  forEach(e, t) {
    this.I ? super.forEach(((n, i, r) => {
      e.call(t, r.get(i), i, r);
    })) : super.forEach(e, t);
  }
  set(e, t) {
    return mr(this), (e = this.S(e, !0, !1)) == null ? this : t == null ? (super.delete(e), this) : super.set(e, this.X(t, !0, !0, this.I, !1, this.M));
  }
  Ja(e) {
    const t = this.S(e[0], !1, !0);
    e = e[1], e = this.I ? e === void 0 ? null : e : this.X(e, !1, !0, void 0, !1, this.M), super.set(t, e);
  }
  has(e) {
    return super.has(this.S(e, !1, !1));
  }
  get(e) {
    e = this.S(e, !1, !1);
    const t = super.get(e);
    if (t !== void 0) {
      var n = this.I;
      return n ? ((n = this.X(t, !1, !0, n, this.pa, this.M)) !== t && super.set(e, n), n) : t;
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
};
function xu(e, t, n, i, r, s) {
  return e = as(e, i, n, s), r && (e = ji(e)), e;
}
function ku(e) {
  return e;
}
function Au(e) {
  return [e, this.get(e)];
}
let Su, Xa, Va, _u;
function xo() {
  return Su ||= new bt(An([]), void 0, void 0, void 0, bu);
}
function Pr(e, t, n, i, r) {
  if (e != null) {
    if (Array.isArray(e)) {
      const s = 0 | e[C];
      return e.length === 0 && 1 & s ? void 0 : r && 2 & s ? e : Ni(e, t, n, i !== void 0, r);
    }
    return t(e, i);
  }
}
function Ni(e, t, n, i, r) {
  const s = i || n ? 0 | e[C] : 0, o = i ? !!(32 & s) : void 0;
  let a = 0;
  const c = (i = Fe(e)).length;
  for (let y = 0; y < c; y++) {
    var l = i[y];
    if (y === c - 1 && zi(l)) {
      var h = t, f = n, d = o, g = r;
      let w;
      for (let p in l) {
        const b = Pr(l[p], h, f, d, g);
        b != null && ((w ??= {})[p] = b);
      }
      l = w;
    } else l = Pr(i[y], t, n, o, r);
    i[y] = l, l != null && (a = y + 1);
  }
  return a < c && (i.length = a), n && ((e = ts(e)) && (i[fn] = Fe(e)), n(s, i)), i;
}
function Eu(e) {
  return Pr(e, cs, void 0, void 0, !1);
}
function cs(e) {
  switch (typeof e) {
    case "number":
      return Number.isFinite(e) ? e : "" + e;
    case "bigint":
      return Tr(e) ? Number(e) : "" + e;
    case "boolean":
      return e ? 1 : 0;
    case "object":
      if (Jt(e)) return Jt(e) && Zr(Oa), ao(e);
      if (e.W === Zn) return $a(e);
      if (e instanceof _t) {
        const t = e.g;
        return t == null ? "" : typeof t == "string" ? t : e.g = ao(t);
      }
      return e instanceof bt ? e.La() : void 0;
  }
  return e;
}
function $a(e) {
  var t = e.u;
  e = Ni(t, cs, void 0, void 0, !1);
  var n = 0 | t[C];
  if ((t = e.length) && !(512 & n)) {
    var i = e[t - 1], r = !1;
    zi(i) ? (t--, r = !0) : i = void 0;
    var s = t - (n = 512 & n ? 0 : -1), o = (Xa ?? yu)(s, n, e, i);
    if (i && (e[t] = void 0), s < o && i) {
      for (var a in s = !0, i) {
        const c = +a;
        c <= o ? (e[r = c + n] = i[a], t = Math.max(r + 1, t), r = !1, delete i[a]) : s = !1;
      }
      s && (i = void 0);
    }
    for (s = t - 1; t > 0; s = t - 1) if ((a = e[s]) == null) t--, r = !0;
    else {
      if (!((s -= n) >= o)) break;
      (i ??= {})[s] = a, t--, r = !0;
    }
    r && (e.length = t), i && e.push(i);
  }
  return e;
}
function Ft(e, t, n) {
  return e = qa(e, t[0], t[1], n ? 1 : 2), t !== Va && n && Pi(e, 8192), e;
}
function qa(e, t, n, i) {
  if (e == null) {
    var r = 96;
    n ? (e = [n], r |= 512) : e = [], t && (r = -16760833 & r | (1023 & t) << 14);
  } else {
    if (!Array.isArray(e)) throw Error("narr");
    if (8192 & (r = 0 | e[C]) || !(64 & r) || 2 & r || Zr(nu), 1024 & r) throw Error("farr");
    if (64 & r) return e;
    if (i === 1 || i === 2 || (r |= 64), n && (r |= 512, n !== e[0])) throw Error("mid");
    e: {
      var s = (n = e).length;
      if (s) {
        var o = s - 1;
        if (zi(i = n[o])) {
          if ((o -= t = 512 & (r |= 256) ? 0 : -1) >= 1024) throw Error("pvtlmt");
          for (var a in i) (s = +a) < o && (n[s + t] = i[a], delete i[a]);
          r = -16760833 & r | (1023 & o) << 14;
          break e;
        }
      }
      if (t) {
        if ((a = Math.max(t, s - (512 & r ? 0 : -1))) > 1024) throw Error("spvt");
        r = -16760833 & r | (1023 & a) << 14;
      }
    }
  }
  return we(e, r), e;
}
function Lr(e, t, n = Mr) {
  if (e != null) {
    if (Pa && e instanceof Uint8Array) return t ? e : new Uint8Array(e);
    if (Array.isArray(e)) {
      var i = 0 | e[C];
      return 2 & i ? e : (t &&= i === 0 || !!(32 & i) && !(64 & i || !(16 & i)), t ? (we(e, 34 | i), 4 & i && Object.freeze(e), e) : Ni(e, Lr, 4 & i ? Mr : n, !0, !0));
    }
    return e.W === Zn ? e = 2 & (i = 0 | (n = e.u)[C]) ? e : new e.constructor(Di(n, i, !0)) : e instanceof bt && !(2 & e.M) && (n = An(e.da(Lr)), e = new bt(n, e.I, e.S, e.X)), e;
  }
}
function Di(e, t, n) {
  const i = n || 2 & t ? Mr : iu, r = !!(32 & t);
  return e = (function(s, o, a) {
    const c = Fe(s);
    var l = c.length;
    const h = 256 & o ? c[l - 1] : void 0;
    for (l += h ? -1 : 0, o = 512 & o ? 1 : 0; o < l; o++) c[o] = a(c[o]);
    if (h) {
      o = c[o] = {};
      for (const f in h) o[f] = a(h[f]);
    }
    return (s = ts(s)) && (c[fn] = Fe(s)), c;
  })(e, t, ((s) => Lr(s, r, i))), Pi(e, 32 | (n ? 2 : 0)), e;
}
function ji(e) {
  const t = e.u, n = 0 | t[C];
  return 2 & n ? new e.constructor(Di(t, n, !1)) : e;
}
function gn(e, t) {
  return Pt(e = e.u, 0 | e[C], t);
}
function Pt(e, t, n) {
  if (n === -1) return null;
  const i = n + (512 & t ? 0 : -1), r = e.length - 1;
  return i >= r && 256 & t ? e[r][n] : i <= r ? e[i] : void 0;
}
function K(e, t, n) {
  const i = e.u;
  let r = 0 | i[C];
  return Bt(r), le(i, r, t, n), e;
}
function le(e, t, n, i) {
  const r = 512 & t ? 0 : -1, s = n + r;
  var o = e.length - 1;
  return s >= o && 256 & t ? (e[o][n] = i, t) : s <= o ? (e[s] = i, t) : (i !== void 0 && (n >= (o = t >> 14 & 1023 || 536870912) ? i != null && (e[o + r] = { [n]: i }, we(e, t |= 256)) : e[s] = i), t);
}
function hi(e, t) {
  let n = 0 | (e = e.u)[C];
  const i = Pt(e, n, t), r = Gt(i);
  return r != null && r !== i && le(e, n, t, r), r;
}
function Ka(e) {
  let t = 0 | (e = e.u)[C];
  const n = Pt(e, t, 1), i = es(n, !0);
  return i != null && i !== n && le(e, t, 1, i), i;
}
function $t() {
  return ru === void 0 ? 2 : 4;
}
function qt(e, t, n, i, r) {
  const s = e.u, o = 2 & (e = 0 | s[C]) ? 1 : i;
  r = !!r;
  let a = 0 | (i = ls(s, e, t))[C];
  if (!(4 & a)) {
    4 & a && (i = Fe(i), a = Et(a, e), e = le(s, e, t, i));
    let c = 0, l = 0;
    for (; c < i.length; c++) {
      const h = n(i[c]);
      h != null && (i[l++] = h);
    }
    l < c && (i.length = l), a = us(a, e), n = -2049 & (20 | a), a = n &= -4097, we(i, a), 2 & a && Object.freeze(i);
  }
  return o === 1 || o === 4 && 32 & a ? St(a) || (r = a, a |= 2, a !== r && we(i, a), Object.freeze(i)) : (o === 2 && St(a) && (i = Fe(i), a = Et(a, e), a = Nt(a, e, r), we(i, a), e = le(s, e, t, i)), St(a) || (t = a, a = Nt(a, e, r), a !== t && we(i, a))), i;
}
function ls(e, t, n) {
  return e = Pt(e, t, n), Array.isArray(e) ? e : Qr;
}
function us(e, t) {
  return e === 0 && (e = Et(e, t)), 1 | e;
}
function St(e) {
  return !!(2 & e) && !!(4 & e) || !!(1024 & e);
}
function Ja(e) {
  e = Fe(e);
  for (let t = 0; t < e.length; t++) {
    const n = e[t] = Fe(e[t]);
    Array.isArray(n[1]) && (n[1] = An(n[1]));
  }
  return e;
}
function zr(e, t, n, i) {
  let r = 0 | (e = e.u)[C];
  Bt(r), le(e, r, t, (i === "0" ? Number(n) === 0 : n === i) ? void 0 : n);
}
function En(e, t, n, i) {
  Bt(t);
  let r = ls(e, t, n);
  const s = r !== Qr;
  if (64 & t || !(8192 & t) || !s) {
    const o = s ? 0 | r[C] : 0;
    let a = o;
    (!s || 2 & a || St(a) || 4 & a && !(32 & a)) && (r = Fe(r), a = Et(a, t), t = le(e, t, n, r)), a = -13 & us(a, t), a = Nt(i ? -17 & a : 16 | a, t, !0), a !== o && we(r, a);
  }
  return r;
}
function gr(e, t) {
  var n = jc;
  return ds(hs(e = e.u), e, 0 | e[C], n) === t ? t : -1;
}
function hs(e) {
  if (Ci) return e[Rn] ?? (e[Rn] = /* @__PURE__ */ new Map());
  if (Rn in e) return e[Rn];
  const t = /* @__PURE__ */ new Map();
  return Object.defineProperty(e, Rn, { value: t }), t;
}
function Za(e, t, n, i) {
  const r = hs(e), s = ds(r, e, t, n);
  return s !== i && (s && (t = le(e, t, s)), r.set(n, i)), t;
}
function ds(e, t, n, i) {
  let r = e.get(i);
  if (r != null) return r;
  r = 0;
  for (let s = 0; s < i.length; s++) {
    const o = i[s];
    Pt(t, n, o) != null && (r !== 0 && (n = le(t, n, r)), r = o);
  }
  return e.set(i, r), r;
}
function fs(e, t, n) {
  let i = 0 | e[C];
  const r = Pt(e, i, n);
  let s;
  if (r != null && r.W === Zn) return (t = ji(r)) !== r && le(e, i, n, t), t.u;
  if (Array.isArray(r)) {
    const o = 0 | r[C];
    s = 2 & o ? Ft(Di(r, o, !1), t, !0) : 64 & o ? r : Ft(s, t, !0);
  } else s = Ft(void 0, t, !0);
  return s !== r && le(e, i, n, s), s;
}
function Qa(e, t, n) {
  let i = 0 | (e = e.u)[C];
  const r = Pt(e, i, n);
  return (t = as(r, t, !1, i)) !== r && t != null && le(e, i, n, t), t;
}
function j(e, t, n) {
  if ((t = Qa(e, t, n)) == null) return t;
  let i = 0 | (e = e.u)[C];
  if (!(2 & i)) {
    const r = ji(t);
    r !== t && le(e, i, n, t = r);
  }
  return t;
}
function ec(e, t, n, i, r, s, o) {
  e = e.u;
  var a = !!(2 & t);
  const c = a ? 1 : r;
  s = !!s, o &&= !a;
  var l = 0 | (r = ls(e, t, i))[C];
  if (!(a = !!(4 & l))) {
    var h = r, f = t;
    const d = !!(2 & (l = us(l, t)));
    d && (f |= 2);
    let g = !d, y = !0, w = 0, p = 0;
    for (; w < h.length; w++) {
      const b = as(h[w], n, !1, f);
      if (b instanceof n) {
        if (!d) {
          const v = !!(2 & (0 | b.u[C]));
          g &&= !v, y &&= v;
        }
        h[p++] = b;
      }
    }
    p < w && (h.length = p), l |= 4, l = y ? 16 | l : -17 & l, we(h, l = g ? 8 | l : -9 & l), d && Object.freeze(h);
  }
  if (o && !(8 & l || !r.length && (c === 1 || c === 4 && 32 & l))) {
    for (St(l) && (r = Fe(r), l = Et(l, t), t = le(e, t, i, r)), n = r, o = l, h = 0; h < n.length; h++) (l = n[h]) !== (f = ji(l)) && (n[h] = f);
    o |= 8, we(n, o = n.length ? -17 & o : 16 | o), l = o;
  }
  return c === 1 || c === 4 && 32 & l ? St(l) || (t = l, (l |= !r.length || 16 & l && (!a || 32 & l) ? 2 : 1024) !== t && we(r, l), Object.freeze(r)) : (c === 2 && St(l) && (we(r = Fe(r), l = Nt(l = Et(l, t), t, s)), t = le(e, t, i, r)), St(l) || (i = l, (l = Nt(l, t, s)) !== i && we(r, l))), r;
}
function Tt(e, t, n) {
  const i = 0 | e.u[C];
  return ec(e, i, t, n, $t(), !1, !(2 & i));
}
function P(e, t, n, i) {
  return i == null && (i = void 0), K(e, n, i);
}
function jn(e, t, n, i) {
  i == null && (i = void 0);
  e: {
    let r = 0 | (e = e.u)[C];
    if (Bt(r), i == null) {
      const s = hs(e);
      if (ds(s, e, r, n) !== t) break e;
      s.set(n, 0);
    } else r = Za(e, r, n, t);
    le(e, r, t, i);
  }
}
function Et(e, t) {
  return -1025 & (e = 32 | (2 & t ? 2 | e : -3 & e));
}
function Nt(e, t, n) {
  return 32 & t && n || (e &= -33), e;
}
function Bi(e, t, n) {
  Bt(0 | e.u[C]), qt(e, t, mn, 2, !0).push(Wa(n));
}
function wi(e, t, n, i) {
  const r = 0 | e.u[C];
  Bt(r), e = ec(e, r, n, t, 2, !0), i = i ?? new n(), e.push(i), e[C] = 2 & (0 | i.u[C]) ? -9 & e[C] : -17 & e[C];
}
function it(e, t) {
  return Sn(gn(e, t));
}
function rt(e, t) {
  return mn(gn(e, t));
}
function ge(e, t) {
  return hi(e, t) ?? 0;
}
function qn(e, t, n) {
  if (n != null && typeof n != "boolean") throw e = typeof n, Error(`Expected boolean but got ${e != "object" ? e : n ? Array.isArray(n) ? "array" : e : "null"}: ${n}`);
  K(e, t, n);
}
function vt(e, t, n) {
  if (n != null) {
    if (typeof n != "number" || !Fi(n)) throw Er("int32");
    n |= 0;
  }
  K(e, t, n);
}
function M(e, t, n) {
  if (n != null && typeof n != "number") throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);
  K(e, t, n);
}
function xi(e, t, n) {
  {
    const o = e.u;
    let a = 0 | o[C];
    if (Bt(a), n == null) le(o, a, t);
    else {
      var i = e = 0 | n[C], r = St(e), s = r || Object.isFrozen(n);
      for (r || (e = 0), s || (n = Fe(n), i = 0, e = Nt(e = Et(e, a), a, !0), s = !1), e |= 21, r = 0; r < n.length; r++) {
        const c = n[r], l = Wa(c);
        Object.is(c, l) || (s && (n = Fe(n), i = 0, e = Nt(e = Et(e, a), a, !0), s = !1), n[r] = l);
      }
      e !== i && (s && (n = Fe(n), e = Nt(e = Et(e, a), a, !0)), we(n, e)), le(o, a, t, n);
    }
  }
}
function tc(e, t) {
  return Error(`Invalid wire type: ${e} (at position ${t})`);
}
function ps() {
  return Error("Failed to read varint, encoding is invalid.");
}
function nc(e, t) {
  return Error(`Tried to read past the end of the data ${t} > ${e}`);
}
function ms(e) {
  if (typeof e == "string") return { buffer: za(e), O: !1 };
  if (Array.isArray(e)) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === Uint8Array) return { buffer: e, O: !1 };
  if (e.constructor === ArrayBuffer) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === _t) return { buffer: Jr(e) || new Uint8Array(0), O: !0 };
  if (e instanceof Uint8Array) return { buffer: new Uint8Array(e.buffer, e.byteOffset, e.byteLength), O: !1 };
  throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
}
function gs(e, t) {
  let n, i = 0, r = 0, s = 0;
  const o = e.h;
  let a = e.g;
  do
    n = o[a++], i |= (127 & n) << s, s += 7;
  while (s < 32 && 128 & n);
  for (s > 32 && (r |= (127 & n) >> 4), s = 3; s < 32 && 128 & n; s += 7) n = o[a++], r |= (127 & n) << s;
  if (Kt(e, a), n < 128) return t(i >>> 0, r >>> 0);
  throw ps();
}
function ys(e) {
  let t = 0, n = e.g;
  const i = n + 10, r = e.h;
  for (; n < i; ) {
    const s = r[n++];
    if (t |= s, (128 & s) == 0) return Kt(e, n), !!(127 & t);
  }
  throw ps();
}
function Dt(e) {
  const t = e.h;
  let n = e.g, i = t[n++], r = 127 & i;
  if (128 & i && (i = t[n++], r |= (127 & i) << 7, 128 & i && (i = t[n++], r |= (127 & i) << 14, 128 & i && (i = t[n++], r |= (127 & i) << 21, 128 & i && (i = t[n++], r |= i << 28, 128 & i && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++]))))) throw ps();
  return Kt(e, n), r;
}
function Ct(e) {
  return Dt(e) >>> 0;
}
function Rr(e) {
  var t = e.h;
  const n = e.g, i = t[n], r = t[n + 1], s = t[n + 2];
  return t = t[n + 3], Kt(e, e.g + 4), (i << 0 | r << 8 | s << 16 | t << 24) >>> 0;
}
function Ir(e) {
  var t = Rr(e);
  e = 2 * (t >> 31) + 1;
  const n = t >>> 23 & 255;
  return t &= 8388607, n == 255 ? t ? NaN : e * (1 / 0) : n == 0 ? 1401298464324817e-60 * e * t : e * Math.pow(2, n - 150) * (t + 8388608);
}
function Mu(e) {
  return Dt(e);
}
function yr(e, t, { aa: n = !1 } = {}) {
  e.aa = n, t && (t = ms(t), e.h = t.buffer, e.m = t.O, e.j = 0, e.l = e.h.length, e.g = e.j);
}
function Kt(e, t) {
  if (e.g = t, t > e.l) throw nc(e.l, t);
}
function ic(e, t) {
  if (t < 0) throw Error(`Tried to read a negative byte length: ${t}`);
  const n = e.g, i = n + t;
  if (i > e.l) throw nc(t, e.l - n);
  return e.g = i, n;
}
function rc(e, t) {
  if (t == 0) return Zt();
  var n = ic(e, t);
  return e.aa && e.m ? n = e.h.subarray(n, n + t) : (e = e.h, n = n === (t = n + t) ? new Uint8Array(0) : hu ? e.slice(n, t) : new Uint8Array(e.subarray(n, t))), n.length == 0 ? Zt() : new _t(n, dn);
}
bt.prototype.toJSON = void 0;
var ko = [];
function sc(e) {
  var t = e.g;
  if (t.g == t.l) return !1;
  e.l = e.g.g;
  var n = Ct(e.g);
  if (t = n >>> 3, !((n &= 7) >= 0 && n <= 5)) throw tc(n, e.l);
  if (t < 1) throw Error(`Invalid field number: ${t} (at position ${e.l})`);
  return e.m = t, e.h = n, !0;
}
function di(e) {
  switch (e.h) {
    case 0:
      e.h != 0 ? di(e) : ys(e.g);
      break;
    case 1:
      Kt(e = e.g, e.g + 8);
      break;
    case 2:
      if (e.h != 2) di(e);
      else {
        var t = Ct(e.g);
        Kt(e = e.g, e.g + t);
      }
      break;
    case 5:
      Kt(e = e.g, e.g + 4);
      break;
    case 3:
      for (t = e.m; ; ) {
        if (!sc(e)) throw Error("Unmatched start-group tag: stream EOF");
        if (e.h == 4) {
          if (e.m != t) throw Error("Unmatched end-group tag");
          break;
        }
        di(e);
      }
      break;
    default:
      throw tc(e.h, e.l);
  }
}
function Qn(e, t, n) {
  const i = e.g.l, r = Ct(e.g), s = e.g.g + r;
  let o = s - i;
  if (o <= 0 && (e.g.l = s, n(t, e, void 0, void 0, void 0), o = s - e.g.g), o) throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r - o} bytes, either the data ended unexpectedly or the message misreported its own length`);
  return e.g.g = s, e.g.l = i, t;
}
function bs(e) {
  var t = Ct(e.g), n = ic(e = e.g, t);
  if (e = e.h, Xl) {
    var i, r = e;
    (i = ur) || (i = ur = new TextDecoder("utf-8", { fatal: !0 })), t = n + t, r = n === 0 && t === r.length ? r : r.subarray(n, t);
    try {
      var s = i.decode(r);
    } catch (a) {
      if (ii === void 0) {
        try {
          i.decode(new Uint8Array([128]));
        } catch {
        }
        try {
          i.decode(new Uint8Array([97])), ii = !0;
        } catch {
          ii = !1;
        }
      }
      throw !ii && (ur = void 0), a;
    }
  } else {
    t = (s = n) + t, n = [];
    let a, c = null;
    for (; s < t; ) {
      var o = e[s++];
      o < 128 ? n.push(o) : o < 224 ? s >= t ? Xt() : (a = e[s++], o < 194 || (192 & a) != 128 ? (s--, Xt()) : n.push((31 & o) << 6 | 63 & a)) : o < 240 ? s >= t - 1 ? Xt() : (a = e[s++], (192 & a) != 128 || o === 224 && a < 160 || o === 237 && a >= 160 || (192 & (i = e[s++])) != 128 ? (s--, Xt()) : n.push((15 & o) << 12 | (63 & a) << 6 | 63 & i)) : o <= 244 ? s >= t - 2 ? Xt() : (a = e[s++], (192 & a) != 128 || a - 144 + (o << 28) >> 30 != 0 || (192 & (i = e[s++])) != 128 || (192 & (r = e[s++])) != 128 ? (s--, Xt()) : (o = (7 & o) << 18 | (63 & a) << 12 | (63 & i) << 6 | 63 & r, o -= 65536, n.push(55296 + (o >> 10 & 1023), 56320 + (1023 & o)))) : Xt(), n.length >= 8192 && (c = io(c, n), n.length = 0);
    }
    s = io(c, n);
  }
  return s;
}
function oc(e) {
  const t = Ct(e.g);
  return rc(e.g, t);
}
function Gi(e, t, n) {
  var i = Ct(e.g);
  for (i = e.g.g + i; e.g.g < i; ) n.push(t(e.g));
}
var ri = [];
function ct(e, t, n) {
  t.g ? t.m(e, t.g, t.h, n) : t.m(e, t.h, n);
}
var _ = class {
  constructor(e, t) {
    this.u = qa(e, t);
  }
  toJSON() {
    try {
      var e = $a(this);
    } finally {
      Xa = void 0;
    }
    return e;
  }
  l() {
    var e = lh;
    return e.g ? e.l(this, e.g, e.h) : e.l(this, e.h, e.defaultValue);
  }
  clone() {
    const e = this.u;
    return new this.constructor(Di(e, 0 | e[C], !1));
  }
  O() {
    return !!(2 & (0 | this.u[C]));
  }
};
function Ao(e) {
  return e ? /^\d+$/.test(e) ? (Oi(e), new Or($, fe)) : null : Tu ||= new Or(0, 0);
}
_.prototype.W = Zn, _.prototype.toString = function() {
  return this.u.toString();
};
var Or = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let Tu;
function So(e) {
  return e ? /^-?\d+$/.test(e) ? (Oi(e), new Fr($, fe)) : null : Cu ||= new Fr(0, 0);
}
var Fr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let Cu;
function cn(e, t, n) {
  for (; n > 0 || t > 127; ) e.g.push(127 & t | 128), t = (t >>> 7 | n << 25) >>> 0, n >>>= 7;
  e.g.push(t);
}
function Mn(e, t) {
  for (; t > 127; ) e.g.push(127 & t | 128), t >>>= 7;
  e.g.push(t);
}
function Ui(e, t) {
  if (t >= 0) Mn(e, t);
  else {
    for (let n = 0; n < 9; n++) e.g.push(127 & t | 128), t >>= 7;
    e.g.push(1);
  }
}
function Kn(e, t) {
  e.g.push(t >>> 0 & 255), e.g.push(t >>> 8 & 255), e.g.push(t >>> 16 & 255), e.g.push(t >>> 24 & 255);
}
function yn(e, t) {
  t.length !== 0 && (e.l.push(t), e.h += t.length);
}
function Ve(e, t, n) {
  Mn(e.g, 8 * t + n);
}
function vs(e, t) {
  return Ve(e, t, 2), t = e.g.end(), yn(e, t), t.push(e.h), t;
}
function ws(e, t) {
  var n = t.pop();
  for (n = e.h + e.g.length() - n; n > 127; ) t.push(127 & n | 128), n >>>= 7, e.h++;
  t.push(n), e.h++;
}
function Hi(e, t, n) {
  Ve(e, t, 2), Mn(e.g, n.length), yn(e, e.g.end()), yn(e, n);
}
function ki(e, t, n, i) {
  n != null && (t = vs(e, t), i(n, e), ws(e, t));
}
function lt() {
  const e = class {
    constructor() {
      throw Error();
    }
  };
  return Object.setPrototypeOf(e, e.prototype), e;
}
var xs = lt(), ac = lt(), ks = lt(), As = lt(), cc = lt(), lc = lt(), Ss = lt(), uc = lt(), hc = lt(), Tn = class {
  constructor(e, t, n) {
    this.g = e, this.h = t, e = xs, this.l = !!e && n === e || !1;
  }
};
function Yi(e, t) {
  return new Tn(e, t, xs);
}
function dc(e, t, n, i, r) {
  ki(e, n, gc(t, i), r);
}
const Pu = Yi((function(e, t, n, i, r) {
  return e.h === 2 && (Qn(e, fs(t, i, n), r), !0);
}), dc), Lu = Yi((function(e, t, n, i, r) {
  return e.h === 2 && (Qn(e, fs(t, i, n), r), !0);
}), dc);
var Wi = Symbol(), _s = Symbol(), _o = Symbol(), Eo = Symbol();
let fc, pc;
function en(e, t, n, i) {
  var r = i[e];
  if (r) return r;
  (r = {}).Ma = i, r.T = (function(f) {
    switch (typeof f) {
      case "boolean":
        return Va ||= [0, void 0, !0];
      case "number":
        return f > 0 ? void 0 : f === 0 ? _u ||= [0, void 0] : [-f, void 0];
      case "string":
        return [0, f];
      case "object":
        return f;
    }
  })(i[0]);
  var s = i[1];
  let o = 1;
  s && s.constructor === Object && (r.ga = s, typeof (s = i[++o]) == "function" && (r.la = !0, fc ??= s, pc ??= i[o + 1], s = i[o += 2]));
  const a = {};
  for (; s && Array.isArray(s) && s.length && typeof s[0] == "number" && s[0] > 0; ) {
    for (var c = 0; c < s.length; c++) a[s[c]] = s;
    s = i[++o];
  }
  for (c = 1; s !== void 0; ) {
    let f;
    typeof s == "number" && (c += s, s = i[++o]);
    var l = void 0;
    if (s instanceof Tn ? f = s : (f = Pu, o--), f?.l) {
      s = i[++o], l = i;
      var h = o;
      typeof s == "function" && (s = s(), l[h] = s), l = s;
    }
    for (h = c + 1, typeof (s = i[++o]) == "number" && s < 0 && (h -= s, s = i[++o]); c < h; c++) {
      const d = a[c];
      l ? n(r, c, f, l, d) : t(r, c, f, d);
    }
  }
  return i[e] = r;
}
function mc(e) {
  return Array.isArray(e) ? e[0] instanceof Tn ? e : [Lu, e] : [e, void 0];
}
function gc(e, t) {
  return e instanceof _ ? e.u : Array.isArray(e) ? Ft(e, t, !1) : void 0;
}
function Es(e, t, n, i) {
  const r = n.g;
  e[t] = i ? (s, o, a) => r(s, o, a, i) : r;
}
function Ms(e, t, n, i, r) {
  const s = n.g;
  let o, a;
  e[t] = (c, l, h) => s(c, l, h, a ||= en(_s, Es, Ms, i).T, o ||= Ts(i), r);
}
function Ts(e) {
  let t = e[_o];
  if (t != null) return t;
  const n = en(_s, Es, Ms, e);
  return t = n.la ? (i, r) => fc(i, r, n) : (i, r) => {
    const s = 0 | i[C];
    for (; sc(r) && r.h != 4; ) {
      var o = r.m, a = n[o];
      if (a == null) {
        var c = n.ga;
        c && (c = c[o]) && (c = zu(c)) != null && (a = n[o] = c);
      }
      a != null && a(r, i, o) || (o = (a = r).l, di(a), a.fa ? a = void 0 : (c = a.g.g - o, a.g.g = o, a = rc(a.g, c)), o = i, a && ((c = o[fn]) ? c.push(a) : o[fn] = [a]));
    }
    return 8192 & s && An(i), !0;
  }, e[_o] = t;
}
function zu(e) {
  const t = (e = mc(e))[0].g;
  if (e = e[1]) {
    const n = Ts(e), i = en(_s, Es, Ms, e).T;
    return (r, s, o) => t(r, s, o, i, n);
  }
  return t;
}
function Xi(e, t, n) {
  e[t] = n.h;
}
function Vi(e, t, n, i) {
  let r, s;
  const o = n.h;
  e[t] = (a, c, l) => o(a, c, l, s ||= en(Wi, Xi, Vi, i).T, r ||= yc(i));
}
function yc(e) {
  let t = e[Eo];
  if (!t) {
    const n = en(Wi, Xi, Vi, e);
    t = (i, r) => bc(i, r, n), e[Eo] = t;
  }
  return t;
}
function bc(e, t, n) {
  (function(i, r, s) {
    const o = 512 & r ? 0 : -1, a = i.length, c = a + ((r = 64 & r ? 256 & r : !!a && zi(i[a - 1])) ? -1 : 0);
    for (let l = 0; l < c; l++) s(l - o, i[l]);
    if (r) {
      i = i[a - 1];
      for (const l in i) !isNaN(l) && s(+l, i[l]);
    }
  })(e, 0 | e[C] | (n.T[1] ? 512 : 0), ((i, r) => {
    if (r != null) {
      var s = (function(o, a) {
        var c = o[a];
        if (c) return c;
        if ((c = o.ga) && (c = c[a])) {
          var l = (c = mc(c))[0].h;
          if (c = c[1]) {
            const h = yc(c), f = en(Wi, Xi, Vi, c).T;
            c = o.la ? pc(f, h) : (d, g, y) => l(d, g, y, f, h);
          } else c = l;
          return o[a] = c;
        }
      })(n, i);
      s && s(t, r, i);
    }
  })), (e = ts(e)) && (function(i, r) {
    yn(i, i.g.end());
    for (let s = 0; s < r.length; s++) yn(i, Jr(r[s]) || new Uint8Array(0));
  })(t, e);
}
function Cn(e, t) {
  if (Array.isArray(t)) {
    var n = 0 | t[C];
    if (4 & n) return t;
    for (var i = 0, r = 0; i < t.length; i++) {
      const s = e(t[i]);
      s != null && (t[r++] = s);
    }
    return r < i && (t.length = r), we(t, -6145 & (5 | n)), 2 & n && Object.freeze(t), t;
  }
}
function Re(e, t, n) {
  return new Tn(e, t, n);
}
function Pn(e, t, n) {
  return new Tn(e, t, n);
}
function Ie(e, t, n) {
  le(e, 0 | e[C], t, n);
}
var Ru = Yi((function(e, t, n, i, r) {
  return e.h === 2 && (e = Qn(e, Ft([void 0, void 0], i, !0), r), Bt(i = 0 | t[C]), (r = Pt(t, i, n)) instanceof bt ? (2 & r.M) != 0 ? ((r = r.da()).push(e), le(t, i, n, r)) : r.Ja(e) : Array.isArray(r) ? (2 & (0 | r[C]) && le(t, i, n, r = Ja(r)), r.push(e)) : le(t, i, n, [e]), !0);
}), (function(e, t, n, i, r) {
  if (t instanceof bt) t.forEach(((s, o) => {
    ki(e, n, Ft([o, s], i, !1), r);
  }));
  else if (Array.isArray(t)) for (let s = 0; s < t.length; s++) {
    const o = t[s];
    Array.isArray(o) && ki(e, n, Ft(o, i, !1), r);
  }
}));
function vc(e, t, n) {
  if (t = (function(i) {
    if (i == null) return i;
    const r = typeof i;
    if (r === "bigint") return String(Vn(64, i));
    if ($n(i)) {
      if (r === "string") return Ya(i);
      if (r === "number") return os(i);
    }
  })(t), t != null && (typeof t == "string" && So(t), t != null))
    switch (Ve(e, n, 0), typeof t) {
      case "number":
        e = e.g, Qt(t), cn(e, $, fe);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Fr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), cn(e.g, n.h, n.g);
        break;
      default:
        n = So(t), cn(e.g, n.h, n.g);
    }
}
function wc(e, t, n) {
  (t = Sn(t)) != null && t != null && (Ve(e, n, 0), Ui(e.g, t));
}
function xc(e, t, n) {
  (t = Ba(t)) != null && (Ve(e, n, 0), e.g.g.push(t ? 1 : 0));
}
function kc(e, t, n) {
  (t = mn(t)) != null && Hi(e, n, Ma(t));
}
function Ac(e, t, n, i, r) {
  ki(e, n, gc(t, i), r);
}
function Sc(e, t, n) {
  t == null || typeof t == "string" || t instanceof _t || (Jt(t) ? Jt(t) && Zr(Oa) : t = void 0), t != null && Hi(e, n, ms(t).buffer);
}
function _c(e, t, n) {
  return (e.h === 5 || e.h === 2) && (t = En(t, 0 | t[C], n, !1), e.h == 2 ? Gi(e, Ir, t) : t.push(Ir(e.g)), !0);
}
var kt = Re((function(e, t, n) {
  if (e.h !== 1) return !1;
  var i = e.g;
  e = Rr(i);
  const r = Rr(i);
  i = 2 * (r >> 31) + 1;
  const s = r >>> 20 & 2047;
  return e = 4294967296 * (1048575 & r) + e, Ie(t, n, s == 2047 ? e ? NaN : i * (1 / 0) : s == 0 ? 5e-324 * i * e : i * Math.pow(2, s - 1075) * (e + 4503599627370496)), !0;
}), (function(e, t, n) {
  (t = Gt(t)) != null && (Ve(e, n, 1), e = e.g, (n = Da ||= new DataView(new ArrayBuffer(8))).setFloat64(0, +t, !0), $ = n.getUint32(0, !0), fe = n.getUint32(4, !0), Kn(e, $), Kn(e, fe));
}), lt()), xe = Re((function(e, t, n) {
  return e.h === 5 && (Ie(t, n, Ir(e.g)), !0);
}), (function(e, t, n) {
  (t = Gt(t)) != null && (Ve(e, n, 5), e = e.g, ns(t), Kn(e, $));
}), Ss), Iu = Pn(_c, (function(e, t, n) {
  if ((t = Cn(Gt, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (Ve(i, r, 5), i = i.g, ns(s), Kn(i, $));
  }
}), Ss), Cs = Pn(_c, (function(e, t, n) {
  if ((t = Cn(Gt, t)) != null && t.length) {
    Ve(e, n, 2), Mn(e.g, 4 * t.length);
    for (let i = 0; i < t.length; i++) n = e.g, ns(t[i]), Kn(n, $);
  }
}), Ss), jt = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, gs(e.g, rs)), !0);
}), vc, lc), br = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, (e = gs(e.g, rs)) === 0 ? void 0 : e), !0);
}), vc, lc), Ou = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, gs(e.g, is)), !0);
}), (function(e, t, n) {
  if ((t = mu(t)) != null && (typeof t == "string" && Ao(t), t != null))
    switch (Ve(e, n, 0), typeof t) {
      case "number":
        e = e.g, Qt(t), cn(e, $, fe);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Or(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), cn(e.g, n.h, n.g);
        break;
      default:
        n = Ao(t), cn(e.g, n.h, n.g);
    }
}), lt()), pe = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, Dt(e.g)), !0);
}), wc, As), $i = Pn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = En(t, 0 | t[C], n, !1), e.h == 2 ? Gi(e, Dt, t) : t.push(Dt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Cn(Sn, t)) != null && t.length) {
    n = vs(e, n);
    for (let i = 0; i < t.length; i++) Ui(e.g, t[i]);
    ws(e, n);
  }
}), As), on = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, (e = Dt(e.g)) === 0 ? void 0 : e), !0);
}), wc, As), re = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, ys(e.g)), !0);
}), xc, ac), ln = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, (e = ys(e.g)) === !1 ? void 0 : e), !0);
}), xc, ac), Ce = Pn((function(e, t, n) {
  return e.h === 2 && (e = bs(e), En(t, 0 | t[C], n, !1).push(e), !0);
}), (function(e, t, n) {
  if ((t = Cn(mn, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && Hi(i, r, Ma(s));
  }
}), ks), Rt = Re((function(e, t, n) {
  return e.h === 2 && (Ie(t, n, (e = bs(e)) === "" ? void 0 : e), !0);
}), kc, ks), W = Re((function(e, t, n) {
  return e.h === 2 && (Ie(t, n, bs(e)), !0);
}), kc, ks), Ae = (function(e, t, n = xs) {
  return new Tn(e, t, n);
})((function(e, t, n, i, r) {
  return e.h === 2 && (i = Ft(void 0, i, !0), En(t, 0 | t[C], n, !0).push(i), Qn(e, i, r), !0);
}), (function(e, t, n, i, r) {
  if (Array.isArray(t)) for (let s = 0; s < t.length; s++) Ac(e, t[s], n, i, r);
})), H = Yi((function(e, t, n, i, r, s) {
  return e.h === 2 && (Za(t, 0 | t[C], s, n), Qn(e, t = fs(t, i, n), r), !0);
}), Ac), Ec = Re((function(e, t, n) {
  return e.h === 2 && (Ie(t, n, oc(e)), !0);
}), Sc, uc), Fu = Pn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = En(t, 0 | t[C], n, !1), e.h == 2 ? Gi(e, Ct, t) : t.push(Ct(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Cn(Ga, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (Ve(i, r, 0), Mn(i.g, s));
  }
}), cc), Nu = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, (e = Ct(e.g)) === 0 ? void 0 : e), !0);
}), (function(e, t, n) {
  (t = Ga(t)) != null && t != null && (Ve(e, n, 0), Mn(e.g, t));
}), cc), We = Re((function(e, t, n) {
  return e.h === 0 && (Ie(t, n, Dt(e.g)), !0);
}), (function(e, t, n) {
  (t = Sn(t)) != null && (t = parseInt(t, 10), Ve(e, n, 0), Ui(e.g, t));
}), hc);
class Du {
  constructor(t, n) {
    this.h = t, this.g = n, this.l = j, this.m = P, this.defaultValue = void 0;
  }
  register() {
    Ti(this);
  }
}
function ut(e, t) {
  return new Du(e, t);
}
function Ut(e, t) {
  return (n, i) => {
    if (ri.length) {
      const s = ri.pop();
      s.o(i), yr(s.g, n, i), n = s;
    } else n = new class {
      constructor(s, o) {
        if (ko.length) {
          const a = ko.pop();
          yr(a, s, o), s = a;
        } else s = new class {
          constructor(a, c) {
            this.h = null, this.m = !1, this.g = this.l = this.j = 0, yr(this, a, c);
          }
          clear() {
            this.h = null, this.m = !1, this.g = this.l = this.j = 0, this.aa = !1;
          }
        }(s, o);
        this.g = s, this.l = this.g.g, this.h = this.m = -1, this.o(o);
      }
      o({ fa: s = !1 } = {}) {
        this.fa = s;
      }
    }(n, i);
    try {
      const s = new e(), o = s.u;
      Ts(t)(o, n);
      var r = s;
    } finally {
      n.g.clear(), n.m = -1, n.h = -1, ri.length < 100 && ri.push(n);
    }
    return r;
  };
}
function qi(e) {
  return function() {
    const t = new class {
      constructor() {
        this.l = [], this.h = 0, this.g = new class {
          constructor() {
            this.g = [];
          }
          length() {
            return this.g.length;
          }
          end() {
            const o = this.g;
            return this.g = [], o;
          }
        }();
      }
    }();
    bc(this.u, t, en(Wi, Xi, Vi, e)), yn(t, t.g.end());
    const n = new Uint8Array(t.h), i = t.l, r = i.length;
    let s = 0;
    for (let o = 0; o < r; o++) {
      const a = i[o];
      n.set(a, s), s += a.length;
    }
    return t.l = [n], n;
  };
}
var Mo = class extends _ {
  constructor(e) {
    super(e);
  }
}, To = [0, Rt, Re((function(e, t, n) {
  return e.h === 2 && (Ie(t, n, (e = oc(e)) === Zt() ? void 0 : e), !0);
}), (function(e, t, n) {
  if (t != null) {
    if (t instanceof _) {
      const i = t.Oa;
      return void (i && (t = i(t), t != null && Hi(e, n, ms(t).buffer)));
    }
    if (Array.isArray(t)) return;
  }
  Sc(e, t, n);
}), uc)];
let vr, Co = globalThis.trustedTypes;
function Po(e) {
  vr === void 0 && (vr = (function() {
    let n = null;
    if (!Co) return n;
    try {
      const i = (r) => r;
      n = Co.createPolicy("goog#html", { createHTML: i, createScript: i, createScriptURL: i });
    } catch {
    }
    return n;
  })());
  var t = vr;
  return new class {
    constructor(n) {
      this.g = n;
    }
    toString() {
      return this.g + "";
    }
  }(t ? t.createScriptURL(e) : e);
}
function ju(e, ...t) {
  if (t.length === 0) return Po(e[0]);
  let n = e[0];
  for (let i = 0; i < t.length; i++) n += encodeURIComponent(t[i]) + e[i + 1];
  return Po(n);
}
var Mc = [0, pe, We, re, -1, $i, We, -1], Bu = class extends _ {
  constructor(e) {
    super(e);
  }
}, Tc = [0, re, W, re, We, -1, Pn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = En(t, 0 | t[C], n, !1), e.h == 2 ? Gi(e, Mu, t) : t.push(Dt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Cn(Sn, t)) != null && t.length) {
    n = vs(e, n);
    for (let i = 0; i < t.length; i++) Ui(e.g, t[i]);
    ws(e, n);
  }
}), hc), W, -1, [0, re, -1], We, re, -1], Cc = [0, W, -2], Lo = class extends _ {
  constructor(e) {
    super(e);
  }
}, Pc = [0], Lc = [0, pe, re, 1, re, -3], Xe = class extends _ {
  constructor(e) {
    super(e, 2);
  }
}, ke = {};
ke[336783863] = [0, W, re, -1, pe, [0, [1, 2, 3, 4, 5, 6, 7, 8, 9], H, Pc, H, Tc, H, Cc, H, Lc, H, Mc, H, [0, W, -2], H, [0, W, We], H, [0, We, W, -1], H, [0, We, -1]], [0, W], re, [0, [1, 3], [2, 4], H, [0, $i], -1, H, [0, Ce], -1, Ae, [0, W, -1]], W];
var zo = [0, br, -1, ln, -3, br, $i, Rt, on, br, -1, ln, on, ln, -2, Rt];
function $e(e, t) {
  zr(e, 2, _n(t), "");
}
function J(e, t) {
  Bi(e, 3, t);
}
function F(e, t) {
  Bi(e, 4, t);
}
var ze = class extends _ {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return P(this, 0, 7, e);
  }
}, Bn = [-1, {}], Ro = [0, W, 1, Bn], Io = [0, W, Ce, Bn];
function qe(e, t) {
  wi(e, 1, ze, t);
}
function Q(e, t) {
  Bi(e, 10, t);
}
function B(e, t) {
  Bi(e, 15, t);
}
var De = class extends _ {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return P(this, 0, 1001, e);
  }
}, zc = [-500, Ae, [-500, Rt, -1, Ce, -3, [-2, ke, re], Ae, To, on, -1, Ro, Io, Ae, [0, Rt, ln], Rt, zo, on, Ce, 987, Ce], 4, Ae, [-500, W, -1, [-1, {}], 998, W], Ae, [-500, W, Ce, -1, [-2, {}, re], 997, Ce, -1], on, Ae, [-500, W, Ce, Bn, 998, Ce], Ce, on, Ro, Io, Ae, [0, Rt, -1, Bn], Ce, -2, zo, Rt, -1, ln, [0, ln, Nu], 978, Bn, Ae, To];
De.prototype.g = qi(zc);
var Gu = Ut(De, zc), Uu = class extends _ {
  constructor(e) {
    super(e);
  }
}, Rc = class extends _ {
  constructor(e) {
    super(e);
  }
  g() {
    return Tt(this, Uu, 1);
  }
}, Ic = [0, Ae, [0, pe, xe, W, -1]], Ki = Ut(Rc, Ic), Hu = class extends _ {
  constructor(e) {
    super(e);
  }
}, Yu = class extends _ {
  constructor(e) {
    super(e);
  }
}, wr = class extends _ {
  constructor(e) {
    super(e);
  }
  h() {
    return j(this, Hu, 2);
  }
  g() {
    return Tt(this, Yu, 5);
  }
}, Oc = Ut(class extends _ {
  constructor(e) {
    super(e);
  }
}, [0, Ce, $i, Cs, [0, We, [0, pe, -3], [0, xe, -3], [0, pe, -1, [0, Ae, [0, pe, -2]]], Ae, [0, xe, -1, W, xe]], W, -1, jt, Ae, [0, pe, xe], Ce, jt]), Fc = class extends _ {
  constructor(e) {
    super(e);
  }
}, un = Ut(class extends _ {
  constructor(e) {
    super(e);
  }
}, [0, Ae, [0, xe, -4]]), Nc = class extends _ {
  constructor(e) {
    super(e);
  }
}, ei = Ut(class extends _ {
  constructor(e) {
    super(e);
  }
}, [0, Ae, [0, xe, -4]]), Wu = class extends _ {
  constructor(e) {
    super(e);
  }
}, Xu = [0, pe, -1, Cs, We], Dc = class extends _ {
  constructor(e) {
    super(e);
  }
};
Dc.prototype.g = qi([0, xe, -4, jt]);
var Vu = class extends _ {
  constructor(e) {
    super(e);
  }
}, $u = Ut(class extends _ {
  constructor(e) {
    super(e);
  }
}, [0, Ae, [0, 1, pe, W, Ic], jt]), Oo = class extends _ {
  constructor(e) {
    super(e);
  }
}, qu = class extends _ {
  constructor(e) {
    super(e);
  }
  ma() {
    const e = Ka(this);
    return e ?? Zt();
  }
}, Ku = class extends _ {
  constructor(e) {
    super(e);
  }
}, jc = [1, 2], Ju = Ut(class extends _ {
  constructor(e) {
    super(e);
  }
}, [0, Ae, [0, jc, H, [0, Cs], H, [0, Ec], pe, W], jt]), Ps = class extends _ {
  constructor(e) {
    super(e);
  }
}, Bc = [0, W, pe, xe, Ce, -1], Fo = class extends _ {
  constructor(e) {
    super(e);
  }
}, Zu = [0, re, -1], No = class extends _ {
  constructor(e) {
    super(e);
  }
}, fi = [1, 2, 3, 4, 5], Ai = class extends _ {
  constructor(e) {
    super(e);
  }
  g() {
    return Ka(this) != null;
  }
  h() {
    return rt(this, 2) != null;
  }
}, se = class extends _ {
  constructor(e) {
    super(e);
  }
  g() {
    return Ba(gn(this, 2)) ?? !1;
  }
}, Gc = [0, Ec, W, [0, pe, jt, -1], [0, Ou, jt]], ye = [0, Gc, re, [0, fi, H, Lc, H, Tc, H, Mc, H, Pc, H, Cc], We], Ji = class extends _ {
  constructor(e) {
    super(e);
  }
}, Ls = [0, ye, xe, -1, pe], Qu = ut(502141897, Ji);
ke[502141897] = Ls;
var eh = Ut(class extends _ {
  constructor(e) {
    super(e);
  }
}, [0, [0, We, -1, Iu, Fu], Xu]), Uc = class extends _ {
  constructor(e) {
    super(e);
  }
}, Hc = class extends _ {
  constructor(e) {
    super(e);
  }
}, zs = [0, ye, xe, [0, ye], re], Yc = [0, ye, Ls, zs, xe, [0, [0, Gc]]], th = ut(508968150, Hc);
ke[508968150] = Yc, ke[508968149] = zs;
var Wc = class extends _ {
  constructor(e) {
    super(e);
  }
}, nh = ut(513916220, Wc);
ke[513916220] = [0, ye, Yc, pe];
var rn = class extends _ {
  constructor(e) {
    super(e);
  }
  h() {
    return j(this, Ps, 2);
  }
  g() {
    K(this, 2);
  }
}, Xc = [0, ye, Bc];
ke[478825465] = Xc;
var ih = class extends _ {
  constructor(e) {
    super(e);
  }
}, Vc = class extends _ {
  constructor(e) {
    super(e);
  }
}, Rs = class extends _ {
  constructor(e) {
    super(e);
  }
}, Is = class extends _ {
  constructor(e) {
    super(e);
  }
}, $c = class extends _ {
  constructor(e) {
    super(e);
  }
}, Do = [0, ye, [0, ye], Xc, -1], qc = [0, ye, xe, pe], Os = [0, ye, xe], Kc = [0, ye, qc, Os, xe], rh = ut(479097054, $c);
ke[479097054] = [0, ye, Kc, Do], ke[463370452] = Do, ke[464864288] = qc;
var sh = ut(462713202, Is);
ke[462713202] = Kc, ke[474472470] = Os;
var oh = class extends _ {
  constructor(e) {
    super(e);
  }
}, Jc = class extends _ {
  constructor(e) {
    super(e);
  }
}, Zc = class extends _ {
  constructor(e) {
    super(e);
  }
}, Qc = class extends _ {
  constructor(e) {
    super(e);
  }
}, Fs = [0, ye, xe, -1, pe], Nr = [0, ye, xe, re];
Qc.prototype.g = qi([0, ye, Os, [0, ye], Ls, zs, Fs, Nr]);
var el = class extends _ {
  constructor(e) {
    super(e);
  }
}, ah = ut(456383383, el);
ke[456383383] = [0, ye, Bc];
var tl = class extends _ {
  constructor(e) {
    super(e);
  }
}, ch = ut(476348187, tl);
ke[476348187] = [0, ye, Zu];
var nl = class extends _ {
  constructor(e) {
    super(e);
  }
}, jo = class extends _ {
  constructor(e) {
    super(e);
  }
}, il = [0, We, -1], lh = ut(458105876, class extends _ {
  constructor(e) {
    super(e);
  }
  g() {
    var e = this.u;
    const t = 0 | e[C], n = 2 & t;
    return e = (function(i, r, s) {
      var o = jo;
      const a = 2 & r;
      let c = !1;
      if (s == null) {
        if (a) return xo();
        s = [];
      } else if (s.constructor === bt) {
        if ((2 & s.M) == 0 || a) return s;
        s = s.da();
      } else Array.isArray(s) ? c = !!(2 & (0 | s[C])) : s = [];
      if (a) {
        if (!s.length) return xo();
        c || (c = !0, An(s));
      } else c && (c = !1, s = Ja(s));
      return c || (64 & (0 | s[C]) ? s[C] &= -33 : 32 & r && Pi(s, 32)), le(i, r, 2, o = new bt(s, o, gu, void 0)), o;
    })(e, t, Pt(e, t, 2)), !n && jo && (e.pa = !0), e;
  }
});
ke[458105876] = [0, il, Ru, [!0, jt, [0, W, -1, Ce]]];
var Ns = class extends _ {
  constructor(e) {
    super(e);
  }
}, rl = ut(458105758, Ns);
ke[458105758] = [0, ye, W, il];
var sl = class extends _ {
  constructor(e) {
    super(e);
  }
}, uh = ut(443442058, sl);
ke[443442058] = [0, ye, W, pe, xe, Ce, -1, re, xe], ke[514774813] = Fs;
var ol = class extends _ {
  constructor(e) {
    super(e);
  }
}, hh = ut(516587230, ol);
function Dr(e, t) {
  return t = t ? t.clone() : new Ps(), e.displayNamesLocale !== void 0 ? K(t, 1, _n(e.displayNamesLocale)) : e.displayNamesLocale === void 0 && K(t, 1), e.maxResults !== void 0 ? vt(t, 2, e.maxResults) : "maxResults" in e && K(t, 2), e.scoreThreshold !== void 0 ? M(t, 3, e.scoreThreshold) : "scoreThreshold" in e && K(t, 3), e.categoryAllowlist !== void 0 ? xi(t, 4, e.categoryAllowlist) : "categoryAllowlist" in e && K(t, 4), e.categoryDenylist !== void 0 ? xi(t, 5, e.categoryDenylist) : "categoryDenylist" in e && K(t, 5), t;
}
function Ds(e, t = -1, n = "") {
  return { categories: e.map(((i) => ({ index: it(i, 1) ?? 0 ?? -1, score: ge(i, 2) ?? 0, categoryName: rt(i, 3) ?? "" ?? "", displayName: rt(i, 4) ?? "" ?? "" }))), headIndex: t, headName: n };
}
function al(e) {
  var t = qt(e, 3, Gt, $t()), n = qt(e, 2, Sn, $t()), i = qt(e, 1, mn, $t()), r = qt(e, 9, mn, $t());
  const s = { categories: [], keypoints: [] };
  for (let o = 0; o < t.length; o++) s.categories.push({ score: t[o], index: n[o] ?? -1, categoryName: i[o] ?? "", displayName: r[o] ?? "" });
  if ((t = j(e, wr, 4)?.h()) && (s.boundingBox = { originX: it(t, 1) ?? 0, originY: it(t, 2) ?? 0, width: it(t, 3) ?? 0, height: it(t, 4) ?? 0, angle: 0 }), j(e, wr, 4)?.g().length) for (const o of j(e, wr, 4).g()) s.keypoints.push({ x: hi(o, 1) ?? 0, y: hi(o, 2) ?? 0, score: hi(o, 4) ?? 0, label: rt(o, 3) ?? "" });
  return s;
}
function Zi(e) {
  const t = [];
  for (const n of Tt(e, Nc, 1)) t.push({ x: ge(n, 1) ?? 0, y: ge(n, 2) ?? 0, z: ge(n, 3) ?? 0, visibility: ge(n, 4) ?? 0 });
  return t;
}
function Gn(e) {
  const t = [];
  for (const n of Tt(e, Fc, 1)) t.push({ x: ge(n, 1) ?? 0, y: ge(n, 2) ?? 0, z: ge(n, 3) ?? 0, visibility: ge(n, 4) ?? 0 });
  return t;
}
function Bo(e) {
  return Array.from(e, ((t) => t > 127 ? t - 256 : t));
}
function Go(e, t) {
  if (e.length !== t.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);
  let n = 0, i = 0, r = 0;
  for (let s = 0; s < e.length; s++) n += e[s] * t[s], i += e[s] * e[s], r += t[s] * t[s];
  if (i <= 0 || r <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
  return n / Math.sqrt(i * r);
}
let si;
ke[516587230] = [0, ye, Fs, Nr, xe], ke[518928384] = Nr;
const dh = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);
async function cl() {
  if (si === void 0) try {
    await WebAssembly.instantiate(dh), si = !0;
  } catch {
    si = !1;
  }
  return si;
}
async function In(e, t = ju``) {
  const n = await cl() ? "wasm_internal" : "wasm_nosimd_internal";
  return { wasmLoaderPath: `${t}/${e}_${n}.js`, wasmBinaryPath: `${t}/${e}_${n}.wasm` };
}
var Vt = class {
};
function ll() {
  var e = navigator;
  return typeof OffscreenCanvas < "u" && (!(function(t = navigator) {
    return (t = t.userAgent).includes("Safari") && !t.includes("Chrome");
  })(e) || !!((e = e.userAgent.match(/Version\/([\d]+).*Safari/)) && e.length >= 1 && Number(e[1]) >= 17));
}
async function Uo(e) {
  if (typeof importScripts != "function") {
    const t = document.createElement("script");
    return t.src = e.toString(), t.crossOrigin = "anonymous", new Promise(((n, i) => {
      t.addEventListener("load", (() => {
        n();
      }), !1), t.addEventListener("error", ((r) => {
        i(r);
      }), !1), document.body.appendChild(t);
    }));
  }
  importScripts(e.toString());
}
function ul(e) {
  return e.videoWidth !== void 0 ? [e.videoWidth, e.videoHeight] : e.naturalWidth !== void 0 ? [e.naturalWidth, e.naturalHeight] : e.displayWidth !== void 0 ? [e.displayWidth, e.displayHeight] : [e.width, e.height];
}
function T(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n(t = e.i.stringToNewUTF8(t)), e.i._free(t);
}
function Ho(e, t, n) {
  if (!e.i.canvas) throw Error("No OpenGL canvas configured.");
  if (n ? e.i._bindTextureToStream(n) : e.i._bindTextureToCanvas(), !(n = e.i.canvas.getContext("webgl2") || e.i.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
  e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !0), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1);
  const [i, r] = ul(t);
  return !e.l || i === e.i.canvas.width && r === e.i.canvas.height || (e.i.canvas.width = i, e.i.canvas.height = r), [i, r];
}
function Yo(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
  const i = new Uint32Array(t.length);
  for (let r = 0; r < t.length; r++) i[r] = e.i.stringToNewUTF8(t[r]);
  t = e.i._malloc(4 * i.length), e.i.HEAPU32.set(i, t >> 2), n(t);
  for (const r of i) e.i._free(r);
  e.i._free(t);
}
function ft(e, t, n) {
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = n;
}
function Lt(e, t, n) {
  let i = [];
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = (r, s, o) => {
    s ? (n(i, o), i = []) : i.push(r);
  };
}
Vt.forVisionTasks = function(e) {
  return In("vision", e);
}, Vt.forTextTasks = function(e) {
  return In("text", e);
}, Vt.forGenAiExperimentalTasks = function(e) {
  return In("genai_experimental", e);
}, Vt.forGenAiTasks = function(e) {
  return In("genai", e);
}, Vt.forAudioTasks = function(e) {
  return In("audio", e);
}, Vt.isSimdSupported = function() {
  return cl();
};
async function fh(e, t, n, i) {
  return e = await (async (r, s, o, a, c) => {
    if (s && await Uo(s), !self.ModuleFactory || o && (await Uo(o), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
    return self.Module && c && ((s = self.Module).locateFile = c.locateFile, c.mainScriptUrlOrBlob && (s.mainScriptUrlOrBlob = c.mainScriptUrlOrBlob)), c = await self.ModuleFactory(self.Module || c), self.ModuleFactory = self.Module = void 0, new r(c, a);
  })(e, n.wasmLoaderPath, n.assetLoaderPath, t, { locateFile: (r) => r.endsWith(".wasm") ? n.wasmBinaryPath.toString() : n.assetBinaryPath && r.endsWith(".data") ? n.assetBinaryPath.toString() : r }), await e.o(i), e;
}
function xr(e, t) {
  const n = j(e.baseOptions, Ai, 1) || new Ai();
  typeof t == "string" ? (K(n, 2, _n(t)), K(n, 1)) : t instanceof Uint8Array && (K(n, 1, es(t, !1)), K(n, 2)), P(e.baseOptions, 0, 1, n);
}
function Wo(e) {
  try {
    const t = e.G.length;
    if (t === 1) throw Error(e.G[0].message);
    if (t > 1) throw Error("Encountered multiple errors: " + e.G.map(((n) => n.message)).join(", "));
  } finally {
    e.G = [];
  }
}
function A(e, t) {
  e.B = Math.max(e.B, t);
}
function Qi(e, t) {
  e.A = new ze(), $e(e.A, "PassThroughCalculator"), J(e.A, "free_memory"), F(e.A, "free_memory_unused_out"), Q(t, "free_memory"), qe(t, e.A);
}
function bn(e, t) {
  J(e.A, t), F(e.A, t + "_unused_out");
}
function er(e) {
  e.g.addBoolToStream(!0, "free_memory", e.B);
}
var jr = class {
  constructor(e) {
    this.g = e, this.G = [], this.B = 0, this.g.setAutoRenderToScreen(!1);
  }
  l(e, t = !0) {
    if (t) {
      const n = e.baseOptions || {};
      if (e.baseOptions?.modelAssetBuffer && e.baseOptions?.modelAssetPath) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
      if (!(j(this.baseOptions, Ai, 1)?.g() || j(this.baseOptions, Ai, 1)?.h() || e.baseOptions?.modelAssetBuffer || e.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
      if ((function(i, r) {
        let s = j(i.baseOptions, No, 3);
        if (!s) {
          var o = s = new No(), a = new Lo();
          jn(o, 4, fi, a);
        }
        "delegate" in r && (r.delegate === "GPU" ? (r = s, o = new Bu(), jn(r, 2, fi, o)) : (r = s, o = new Lo(), jn(r, 4, fi, o))), P(i.baseOptions, 0, 3, s);
      })(this, n), n.modelAssetPath) return fetch(n.modelAssetPath.toString()).then(((i) => {
        if (i.ok) return i.arrayBuffer();
        throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`);
      })).then(((i) => {
        try {
          this.g.i.FS_unlink("/model.dat");
        } catch {
        }
        this.g.i.FS_createDataFile("/", "model.dat", new Uint8Array(i), !0, !1, !1), xr(this, "/model.dat"), this.m(), this.J();
      }));
      if (n.modelAssetBuffer instanceof Uint8Array) xr(this, n.modelAssetBuffer);
      else if (n.modelAssetBuffer) return (async function(i) {
        const r = [];
        for (var s = 0; ; ) {
          const { done: o, value: a } = await i.read();
          if (o) break;
          r.push(a), s += a.length;
        }
        if (r.length === 0) return new Uint8Array(0);
        if (r.length === 1) return r[0];
        i = new Uint8Array(s), s = 0;
        for (const o of r) i.set(o, s), s += o.length;
        return i;
      })(n.modelAssetBuffer).then(((i) => {
        xr(this, i), this.m(), this.J();
      }));
    }
    return this.m(), this.J(), Promise.resolve();
  }
  J() {
  }
  ca() {
    let e;
    if (this.g.ca(((t) => {
      e = Gu(t);
    })), !e) throw Error("Failed to retrieve CalculatorGraphConfig");
    return e;
  }
  setGraph(e, t) {
    this.g.attachErrorListener(((n, i) => {
      this.G.push(Error(i));
    })), this.g.Ha(), this.g.setGraph(e, t), this.A = void 0, Wo(this);
  }
  finishProcessing() {
    this.g.finishProcessing(), Wo(this);
  }
  close() {
    this.A = void 0, this.g.closeGraph();
  }
};
function Mt(e, t) {
  if (!e) throw Error(`Unable to obtain required WebGL resource: ${t}`);
  return e;
}
jr.prototype.close = jr.prototype.close;
class ph {
  constructor(t, n, i, r) {
    this.g = t, this.h = n, this.m = i, this.l = r;
  }
  bind() {
    this.g.bindVertexArray(this.h);
  }
  close() {
    this.g.deleteVertexArray(this.h), this.g.deleteBuffer(this.m), this.g.deleteBuffer(this.l);
  }
}
function Xo(e, t, n) {
  const i = e.g;
  if (n = Mt(i.createShader(n), "Failed to create WebGL shader"), i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);
  return i.attachShader(e.h, n), n;
}
function Vo(e, t) {
  const n = e.g, i = Mt(n.createVertexArray(), "Failed to create vertex array");
  n.bindVertexArray(i);
  const r = Mt(n.createBuffer(), "Failed to create buffer");
  n.bindBuffer(n.ARRAY_BUFFER, r), n.enableVertexAttribArray(e.P), n.vertexAttribPointer(e.P, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n.STATIC_DRAW);
  const s = Mt(n.createBuffer(), "Failed to create buffer");
  return n.bindBuffer(n.ARRAY_BUFFER, s), n.enableVertexAttribArray(e.J), n.vertexAttribPointer(e.J, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array(t ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n.STATIC_DRAW), n.bindBuffer(n.ARRAY_BUFFER, null), n.bindVertexArray(null), new ph(n, i, r, s);
}
function js(e, t) {
  if (e.g) {
    if (t !== e.g) throw Error("Cannot change GL context once initialized");
  } else e.g = t;
}
function Bs(e, t, n, i) {
  return js(e, t), e.h || (e.m(), e.C()), n ? (e.s || (e.s = Vo(e, !0)), n = e.s) : (e.v || (e.v = Vo(e, !1)), n = e.v), t.useProgram(e.h), n.bind(), e.l(), e = i(), n.g.bindVertexArray(null), e;
}
function tr(e, t, n) {
  return js(e, t), e = Mt(t.createTexture(), "Failed to create texture"), t.bindTexture(t.TEXTURE_2D, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, n ?? t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, n ?? t.LINEAR), t.bindTexture(t.TEXTURE_2D, null), e;
}
function nr(e, t, n) {
  js(e, t), e.A || (e.A = Mt(t.createFramebuffer(), "Failed to create framebuffe.")), t.bindFramebuffer(t.FRAMEBUFFER, e.A), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, n, 0);
}
function Gs(e) {
  e.g?.bindFramebuffer(e.g.FRAMEBUFFER, null);
}
var Us = class {
  G() {
    return `
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `;
  }
  m() {
    const e = this.g;
    if (this.h = Mt(e.createProgram(), "Failed to create WebGL program"), this.Z = Xo(this, `
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`, e.VERTEX_SHADER), this.Y = Xo(this, this.G(), e.FRAGMENT_SHADER), e.linkProgram(this.h), !e.getProgramParameter(this.h, e.LINK_STATUS)) throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);
    this.P = e.getAttribLocation(this.h, "aVertex"), this.J = e.getAttribLocation(this.h, "aTex");
  }
  C() {
  }
  l() {
  }
  close() {
    if (this.h) {
      const e = this.g;
      e.deleteProgram(this.h), e.deleteShader(this.Z), e.deleteShader(this.Y);
    }
    this.A && this.g.deleteFramebuffer(this.A), this.v && this.v.close(), this.s && this.s.close();
  }
};
function At(e, t) {
  switch (t) {
    case 0:
      return e.g.find(((n) => n instanceof Uint8Array));
    case 1:
      return e.g.find(((n) => n instanceof Float32Array));
    case 2:
      return e.g.find(((n) => typeof WebGLTexture < "u" && n instanceof WebGLTexture));
    default:
      throw Error(`Type is not supported: ${t}`);
  }
}
function Br(e) {
  var t = At(e, 1);
  if (!t) {
    if (t = At(e, 0)) t = new Float32Array(t).map(((i) => i / 255));
    else {
      t = new Float32Array(e.width * e.height);
      const i = vn(e);
      var n = Hs(e);
      if (nr(n, i, hl(e)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
        n = new Float32Array(e.width * e.height * 4), i.readPixels(0, 0, e.width, e.height, i.RGBA, i.FLOAT, n);
        for (let r = 0, s = 0; r < t.length; ++r, s += 4) t[r] = n[s];
      } else i.readPixels(0, 0, e.width, e.height, i.RED, i.FLOAT, t);
    }
    e.g.push(t);
  }
  return t;
}
function hl(e) {
  let t = At(e, 2);
  if (!t) {
    const n = vn(e);
    t = fl(e);
    const i = Br(e), r = dl(e);
    n.texImage2D(n.TEXTURE_2D, 0, r, e.width, e.height, 0, n.RED, n.FLOAT, i), Gr(e);
  }
  return t;
}
function vn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = Mt(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function dl(e) {
  if (e = vn(e), !oi) if (e.getExtension("EXT_color_buffer_float") && e.getExtension("OES_texture_float_linear") && e.getExtension("EXT_float_blend")) oi = e.R32F;
  else {
    if (!e.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
    oi = e.R16F;
  }
  return oi;
}
function Hs(e) {
  return e.l || (e.l = new Us()), e.l;
}
function fl(e) {
  const t = vn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = At(e, 2);
  return n || (n = tr(Hs(e), t, e.m ? t.LINEAR : t.NEAREST), e.g.push(n), e.j = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Gr(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
var oi, _e = class {
  constructor(e, t, n, i, r, s, o) {
    this.g = e, this.m = t, this.j = n, this.canvas = i, this.l = r, this.width = s, this.height = o, this.j && --$o === 0 && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.");
  }
  Da() {
    return !!At(this, 0);
  }
  ja() {
    return !!At(this, 1);
  }
  R() {
    return !!At(this, 2);
  }
  ia() {
    return (t = At(e = this, 0)) || (t = Br(e), t = new Uint8Array(t.map(((n) => 255 * n))), e.g.push(t)), t;
    var e, t;
  }
  ha() {
    return Br(this);
  }
  N() {
    return hl(this);
  }
  clone() {
    const e = [];
    for (const t of this.g) {
      let n;
      if (t instanceof Uint8Array) n = new Uint8Array(t);
      else if (t instanceof Float32Array) n = new Float32Array(t);
      else {
        if (!(t instanceof WebGLTexture)) throw Error(`Type is not supported: ${t}`);
        {
          const i = vn(this), r = Hs(this);
          i.activeTexture(i.TEXTURE1), n = tr(r, i, this.m ? i.LINEAR : i.NEAREST), i.bindTexture(i.TEXTURE_2D, n);
          const s = dl(this);
          i.texImage2D(i.TEXTURE_2D, 0, s, this.width, this.height, 0, i.RED, i.FLOAT, null), i.bindTexture(i.TEXTURE_2D, null), nr(r, i, n), Bs(r, i, !1, (() => {
            fl(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Gr(this);
          })), Gs(r), Gr(this);
        }
      }
      e.push(n);
    }
    return new _e(e, this.m, this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && vn(this).deleteTexture(At(this, 2)), $o = -1;
  }
};
_e.prototype.close = _e.prototype.close, _e.prototype.clone = _e.prototype.clone, _e.prototype.getAsWebGLTexture = _e.prototype.N, _e.prototype.getAsFloat32Array = _e.prototype.ha, _e.prototype.getAsUint8Array = _e.prototype.ia, _e.prototype.hasWebGLTexture = _e.prototype.R, _e.prototype.hasFloat32Array = _e.prototype.ja, _e.prototype.hasUint8Array = _e.prototype.Da;
var $o = 250;
function yt(e, t) {
  switch (t) {
    case 0:
      return e.g.find(((n) => n instanceof ImageData));
    case 1:
      return e.g.find(((n) => typeof ImageBitmap < "u" && n instanceof ImageBitmap));
    case 2:
      return e.g.find(((n) => typeof WebGLTexture < "u" && n instanceof WebGLTexture));
    default:
      throw Error(`Type is not supported: ${t}`);
  }
}
function pl(e) {
  var t = yt(e, 0);
  if (!t) {
    t = wn(e);
    const n = ir(e), i = new Uint8Array(e.width * e.height * 4);
    nr(n, t, pi(e)), t.readPixels(0, 0, e.width, e.height, t.RGBA, t.UNSIGNED_BYTE, i), Gs(n), t = new ImageData(new Uint8ClampedArray(i.buffer), e.width, e.height), e.g.push(t);
  }
  return t;
}
function pi(e) {
  let t = yt(e, 2);
  if (!t) {
    const n = wn(e);
    t = mi(e);
    const i = yt(e, 1) || pl(e);
    n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, i), Dn(e);
  }
  return t;
}
function wn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = Mt(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function ir(e) {
  return e.l || (e.l = new Us()), e.l;
}
function mi(e) {
  const t = wn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = yt(e, 2);
  return n || (n = tr(ir(e), t), e.g.push(n), e.m = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Dn(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
function qo(e) {
  const t = wn(e);
  return Bs(ir(e), t, !0, (() => (function(n, i) {
    const r = n.canvas;
    if (r.width === n.width && r.height === n.height) return i();
    const s = r.width, o = r.height;
    return r.width = n.width, r.height = n.height, n = i(), r.width = s, r.height = o, n;
  })(e, (() => {
    if (t.bindFramebuffer(t.FRAMEBUFFER, null), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLE_FAN, 0, 4), !(e.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
    return e.canvas.transferToImageBitmap();
  }))));
}
var Ee = class {
  constructor(e, t, n, i, r, s, o) {
    this.g = e, this.j = t, this.m = n, this.canvas = i, this.l = r, this.width = s, this.height = o, (this.j || this.m) && --Ko === 0 && console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.");
  }
  Ca() {
    return !!yt(this, 0);
  }
  ka() {
    return !!yt(this, 1);
  }
  R() {
    return !!yt(this, 2);
  }
  Aa() {
    return pl(this);
  }
  za() {
    var e = yt(this, 1);
    return e || (pi(this), mi(this), e = qo(this), Dn(this), this.g.push(e), this.j = !0), e;
  }
  N() {
    return pi(this);
  }
  clone() {
    const e = [];
    for (const t of this.g) {
      let n;
      if (t instanceof ImageData) n = new ImageData(t.data, this.width, this.height);
      else if (t instanceof WebGLTexture) {
        const i = wn(this), r = ir(this);
        i.activeTexture(i.TEXTURE1), n = tr(r, i), i.bindTexture(i.TEXTURE_2D, n), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, this.width, this.height, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.bindTexture(i.TEXTURE_2D, null), nr(r, i, n), Bs(r, i, !1, (() => {
          mi(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Dn(this);
        })), Gs(r), Dn(this);
      } else {
        if (!(t instanceof ImageBitmap)) throw Error(`Type is not supported: ${t}`);
        pi(this), mi(this), n = qo(this), Dn(this);
      }
      e.push(n);
    }
    return new Ee(e, this.ka(), this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && yt(this, 1).close(), this.m && wn(this).deleteTexture(yt(this, 2)), Ko = -1;
  }
};
Ee.prototype.close = Ee.prototype.close, Ee.prototype.clone = Ee.prototype.clone, Ee.prototype.getAsWebGLTexture = Ee.prototype.N, Ee.prototype.getAsImageBitmap = Ee.prototype.za, Ee.prototype.getAsImageData = Ee.prototype.Aa, Ee.prototype.hasWebGLTexture = Ee.prototype.R, Ee.prototype.hasImageBitmap = Ee.prototype.ka, Ee.prototype.hasImageData = Ee.prototype.Ca;
var Ko = 250;
function ht(...e) {
  return e.map((([t, n]) => ({ start: t, end: n })));
}
const mh = /* @__PURE__ */ (function(e) {
  return class extends e {
    Ha() {
      this.i._registerModelResourcesGraphService();
    }
  };
})((Jo = class {
  constructor(e, t) {
    this.l = !0, this.i = e, this.g = null, this.h = 0, this.m = typeof this.i._addIntToInputStream == "function", t !== void 0 ? this.i.canvas = t : ll() ? this.i.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.i.canvas = document.createElement("canvas"));
  }
  async initializeGraph(e) {
    const t = await (await fetch(e)).arrayBuffer();
    e = !(e.endsWith(".pbtxt") || e.endsWith(".textproto")), this.setGraph(new Uint8Array(t), e);
  }
  setGraphFromString(e) {
    this.setGraph(new TextEncoder().encode(e), !1);
  }
  setGraph(e, t) {
    const n = e.length, i = this.i._malloc(n);
    this.i.HEAPU8.set(e, i), t ? this.i._changeBinaryGraph(n, i) : this.i._changeTextGraph(n, i), this.i._free(i);
  }
  configureAudio(e, t, n, i, r) {
    this.i._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), T(this, i || "input_audio", ((s) => {
      T(this, r = r || "audio_header", ((o) => {
        this.i._configureAudio(s, o, e, t ?? 0, n);
      }));
    }));
  }
  setAutoResizeCanvas(e) {
    this.l = e;
  }
  setAutoRenderToScreen(e) {
    this.i._setAutoRenderToScreen(e);
  }
  setGpuBufferVerticalFlip(e) {
    this.i.gpuOriginForWebTexturesIsBottomLeft = e;
  }
  ca(e) {
    ft(this, "__graph_config__", ((t) => {
      e(t);
    })), T(this, "__graph_config__", ((t) => {
      this.i._getGraphConfig(t, void 0);
    })), delete this.i.simpleListeners.__graph_config__;
  }
  attachErrorListener(e) {
    this.i.errorListener = e;
  }
  attachEmptyPacketListener(e, t) {
    this.i.emptyPacketListeners = this.i.emptyPacketListeners || {}, this.i.emptyPacketListeners[e] = t;
  }
  addAudioToStream(e, t, n) {
    this.addAudioToStreamWithShape(e, 0, 0, t, n);
  }
  addAudioToStreamWithShape(e, t, n, i, r) {
    const s = 4 * e.length;
    this.h !== s && (this.g && this.i._free(this.g), this.g = this.i._malloc(s), this.h = s), this.i.HEAPF32.set(e, this.g / 4), T(this, i, ((o) => {
      this.i._addAudioToInputStream(this.g, t, n, o, r);
    }));
  }
  addGpuBufferToStream(e, t, n) {
    T(this, t, ((i) => {
      const [r, s] = Ho(this, e, i);
      this.i._addBoundTextureToStream(i, r, s, n);
    }));
  }
  addBoolToStream(e, t, n) {
    T(this, t, ((i) => {
      this.i._addBoolToInputStream(e, i, n);
    }));
  }
  addDoubleToStream(e, t, n) {
    T(this, t, ((i) => {
      this.i._addDoubleToInputStream(e, i, n);
    }));
  }
  addFloatToStream(e, t, n) {
    T(this, t, ((i) => {
      this.i._addFloatToInputStream(e, i, n);
    }));
  }
  addIntToStream(e, t, n) {
    T(this, t, ((i) => {
      this.i._addIntToInputStream(e, i, n);
    }));
  }
  addUintToStream(e, t, n) {
    T(this, t, ((i) => {
      this.i._addUintToInputStream(e, i, n);
    }));
  }
  addStringToStream(e, t, n) {
    T(this, t, ((i) => {
      T(this, e, ((r) => {
        this.i._addStringToInputStream(r, i, n);
      }));
    }));
  }
  addStringRecordToStream(e, t, n) {
    T(this, t, ((i) => {
      Yo(this, Object.keys(e), ((r) => {
        Yo(this, Object.values(e), ((s) => {
          this.i._addFlatHashMapToInputStream(r, s, Object.keys(e).length, i, n);
        }));
      }));
    }));
  }
  addProtoToStream(e, t, n, i) {
    T(this, n, ((r) => {
      T(this, t, ((s) => {
        const o = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, o), this.i._addProtoToInputStream(o, e.length, s, r, i), this.i._free(o);
      }));
    }));
  }
  addEmptyPacketToStream(e, t) {
    T(this, e, ((n) => {
      this.i._addEmptyPacketToInputStream(n, t);
    }));
  }
  addBoolVectorToStream(e, t, n) {
    T(this, t, ((i) => {
      const r = this.i._allocateBoolVector(e.length);
      if (!r) throw Error("Unable to allocate new bool vector on heap.");
      for (const s of e) this.i._addBoolVectorEntry(r, s);
      this.i._addBoolVectorToInputStream(r, i, n);
    }));
  }
  addDoubleVectorToStream(e, t, n) {
    T(this, t, ((i) => {
      const r = this.i._allocateDoubleVector(e.length);
      if (!r) throw Error("Unable to allocate new double vector on heap.");
      for (const s of e) this.i._addDoubleVectorEntry(r, s);
      this.i._addDoubleVectorToInputStream(r, i, n);
    }));
  }
  addFloatVectorToStream(e, t, n) {
    T(this, t, ((i) => {
      const r = this.i._allocateFloatVector(e.length);
      if (!r) throw Error("Unable to allocate new float vector on heap.");
      for (const s of e) this.i._addFloatVectorEntry(r, s);
      this.i._addFloatVectorToInputStream(r, i, n);
    }));
  }
  addIntVectorToStream(e, t, n) {
    T(this, t, ((i) => {
      const r = this.i._allocateIntVector(e.length);
      if (!r) throw Error("Unable to allocate new int vector on heap.");
      for (const s of e) this.i._addIntVectorEntry(r, s);
      this.i._addIntVectorToInputStream(r, i, n);
    }));
  }
  addUintVectorToStream(e, t, n) {
    T(this, t, ((i) => {
      const r = this.i._allocateUintVector(e.length);
      if (!r) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const s of e) this.i._addUintVectorEntry(r, s);
      this.i._addUintVectorToInputStream(r, i, n);
    }));
  }
  addStringVectorToStream(e, t, n) {
    T(this, t, ((i) => {
      const r = this.i._allocateStringVector(e.length);
      if (!r) throw Error("Unable to allocate new string vector on heap.");
      for (const s of e) T(this, s, ((o) => {
        this.i._addStringVectorEntry(r, o);
      }));
      this.i._addStringVectorToInputStream(r, i, n);
    }));
  }
  addBoolToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      this.i._addBoolToInputSidePacket(e, n);
    }));
  }
  addDoubleToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      this.i._addDoubleToInputSidePacket(e, n);
    }));
  }
  addFloatToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      this.i._addFloatToInputSidePacket(e, n);
    }));
  }
  addIntToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      this.i._addIntToInputSidePacket(e, n);
    }));
  }
  addUintToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      this.i._addUintToInputSidePacket(e, n);
    }));
  }
  addStringToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      T(this, e, ((i) => {
        this.i._addStringToInputSidePacket(i, n);
      }));
    }));
  }
  addProtoToInputSidePacket(e, t, n) {
    T(this, n, ((i) => {
      T(this, t, ((r) => {
        const s = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, s), this.i._addProtoToInputSidePacket(s, e.length, r, i), this.i._free(s);
      }));
    }));
  }
  addBoolVectorToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      const i = this.i._allocateBoolVector(e.length);
      if (!i) throw Error("Unable to allocate new bool vector on heap.");
      for (const r of e) this.i._addBoolVectorEntry(i, r);
      this.i._addBoolVectorToInputSidePacket(i, n);
    }));
  }
  addDoubleVectorToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      const i = this.i._allocateDoubleVector(e.length);
      if (!i) throw Error("Unable to allocate new double vector on heap.");
      for (const r of e) this.i._addDoubleVectorEntry(i, r);
      this.i._addDoubleVectorToInputSidePacket(i, n);
    }));
  }
  addFloatVectorToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      const i = this.i._allocateFloatVector(e.length);
      if (!i) throw Error("Unable to allocate new float vector on heap.");
      for (const r of e) this.i._addFloatVectorEntry(i, r);
      this.i._addFloatVectorToInputSidePacket(i, n);
    }));
  }
  addIntVectorToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      const i = this.i._allocateIntVector(e.length);
      if (!i) throw Error("Unable to allocate new int vector on heap.");
      for (const r of e) this.i._addIntVectorEntry(i, r);
      this.i._addIntVectorToInputSidePacket(i, n);
    }));
  }
  addUintVectorToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      const i = this.i._allocateUintVector(e.length);
      if (!i) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const r of e) this.i._addUintVectorEntry(i, r);
      this.i._addUintVectorToInputSidePacket(i, n);
    }));
  }
  addStringVectorToInputSidePacket(e, t) {
    T(this, t, ((n) => {
      const i = this.i._allocateStringVector(e.length);
      if (!i) throw Error("Unable to allocate new string vector on heap.");
      for (const r of e) T(this, r, ((s) => {
        this.i._addStringVectorEntry(i, s);
      }));
      this.i._addStringVectorToInputSidePacket(i, n);
    }));
  }
  attachBoolListener(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.i._attachBoolListener(n);
    }));
  }
  attachBoolVectorListener(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.i._attachBoolVectorListener(n);
    }));
  }
  attachIntListener(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.i._attachIntListener(n);
    }));
  }
  attachIntVectorListener(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.i._attachIntVectorListener(n);
    }));
  }
  attachUintListener(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.i._attachUintListener(n);
    }));
  }
  attachUintVectorListener(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.i._attachUintVectorListener(n);
    }));
  }
  attachDoubleListener(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.i._attachDoubleListener(n);
    }));
  }
  attachDoubleVectorListener(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.i._attachDoubleVectorListener(n);
    }));
  }
  attachFloatListener(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.i._attachFloatListener(n);
    }));
  }
  attachFloatVectorListener(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.i._attachFloatVectorListener(n);
    }));
  }
  attachStringListener(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.i._attachStringListener(n);
    }));
  }
  attachStringVectorListener(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.i._attachStringVectorListener(n);
    }));
  }
  attachProtoListener(e, t, n) {
    ft(this, e, t), T(this, e, ((i) => {
      this.i._attachProtoListener(i, n || !1);
    }));
  }
  attachProtoVectorListener(e, t, n) {
    Lt(this, e, t), T(this, e, ((i) => {
      this.i._attachProtoVectorListener(i, n || !1);
    }));
  }
  attachAudioListener(e, t, n) {
    this.i._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), ft(this, e, ((i, r) => {
      i = new Float32Array(i.buffer, i.byteOffset, i.length / 4), t(i, r);
    })), T(this, e, ((i) => {
      this.i._attachAudioListener(i, n || !1);
    }));
  }
  finishProcessing() {
    this.i._waitUntilIdle();
  }
  closeGraph() {
    this.i._closeGraph(), this.i.simpleListeners = void 0, this.i.emptyPacketListeners = void 0;
  }
}, class extends Jo {
  get ea() {
    return this.i;
  }
  oa(e, t, n) {
    T(this, t, ((i) => {
      const [r, s] = Ho(this, e, i);
      this.ea._addBoundTextureAsImageToStream(i, r, s, n);
    }));
  }
  V(e, t) {
    ft(this, e, t), T(this, e, ((n) => {
      this.ea._attachImageListener(n);
    }));
  }
  ba(e, t) {
    Lt(this, e, t), T(this, e, ((n) => {
      this.ea._attachImageVectorListener(n);
    }));
  }
}));
var Jo, st = class extends mh {
};
async function O(e, t, n) {
  return (async function(i, r, s, o) {
    return fh(i, r, s, o);
  })(e, n.canvas ?? (ll() ? void 0 : document.createElement("canvas")), t, n);
}
function ml(e, t, n, i) {
  if (e.U) {
    const s = new Dc();
    if (n?.regionOfInterest) {
      if (!e.na) throw Error("This task doesn't support region-of-interest.");
      var r = n.regionOfInterest;
      if (r.left >= r.right || r.top >= r.bottom) throw Error("Expected RectF with left < right and top < bottom.");
      if (r.left < 0 || r.top < 0 || r.right > 1 || r.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
      M(s, 1, (r.left + r.right) / 2), M(s, 2, (r.top + r.bottom) / 2), M(s, 4, r.right - r.left), M(s, 3, r.bottom - r.top);
    } else M(s, 1, 0.5), M(s, 2, 0.5), M(s, 4, 1), M(s, 3, 1);
    if (n?.rotationDegrees) {
      if (n?.rotationDegrees % 90 != 0) throw Error("Expected rotation to be a multiple of 90°.");
      if (M(s, 5, -Math.PI * n.rotationDegrees / 180), n?.rotationDegrees % 180 != 0) {
        const [o, a] = ul(t);
        n = ge(s, 3) * a / o, r = ge(s, 4) * o / a, M(s, 4, n), M(s, 3, r);
      }
    }
    e.g.addProtoToStream(s.g(), "mediapipe.NormalizedRect", e.U, i);
  }
  e.g.oa(t, e.Z, i ?? performance.now()), e.finishProcessing();
}
function ot(e, t, n) {
  if (e.baseOptions?.g()) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
  ml(e, t, n, e.B + 1);
}
function wt(e, t, n, i) {
  if (!e.baseOptions?.g()) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
  ml(e, t, n, i);
}
function xn(e, t, n, i) {
  var r = t.data;
  const s = t.width, o = s * (t = t.height);
  if ((r instanceof Uint8Array || r instanceof Float32Array) && r.length !== o) throw Error("Unsupported channel count: " + r.length / o);
  return e = new _e([r], n, !1, e.g.i.canvas, e.P, s, t), i ? e.clone() : e;
}
var Ne = class extends jr {
  constructor(e, t, n, i) {
    super(e), this.g = e, this.Z = t, this.U = n, this.na = i, this.P = new Us();
  }
  l(e, t = !0) {
    if ("runningMode" in e && qn(this.baseOptions, 2, !!e.runningMode && e.runningMode !== "IMAGE"), e.canvas !== void 0 && this.g.i.canvas !== e.canvas) throw Error("You must create a new task to reset the canvas.");
    return super.l(e, t);
  }
  close() {
    this.P.close(), super.close();
  }
};
Ne.prototype.close = Ne.prototype.close;
var Je = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect_in", !1), this.j = { detections: [] }, P(e = this.h = new Ji(), 0, 1, t = new se()), M(this.h, 2, 0.5), M(this.h, 3, 0.3);
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return "minDetectionConfidence" in e && M(this.h, 2, e.minDetectionConfidence ?? 0.5), "minSuppressionThreshold" in e && M(this.h, 3, e.minSuppressionThreshold ?? 0.3), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, ot(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, wt(this, e, n, t), this.j;
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect_in"), B(e, "detections");
    const t = new Xe();
    ct(t, Qu, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect_in"), F(n, "DETECTIONS:detections"), n.o(t), qe(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Oc(s), this.j.detections.push(al(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Je.prototype.detectForVideo = Je.prototype.F, Je.prototype.detect = Je.prototype.D, Je.prototype.setOptions = Je.prototype.o, Je.createFromModelPath = async function(e, t) {
  return O(Je, e, { baseOptions: { modelAssetPath: t } });
}, Je.createFromModelBuffer = function(e, t) {
  return O(Je, e, { baseOptions: { modelAssetBuffer: t } });
}, Je.createFromOptions = function(e, t) {
  return O(Je, e, t);
};
var Ys = ht([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]), Ws = ht([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]), Xs = ht([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]), gl = ht([474, 475], [475, 476], [476, 477], [477, 474]), Vs = ht([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]), $s = ht([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]), yl = ht([469, 470], [470, 471], [471, 472], [472, 469]), qs = ht([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]), bl = [...Ys, ...Ws, ...Xs, ...Vs, ...$s, ...qs], vl = ht([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
function Zo(e) {
  e.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] };
}
var ce = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !1), this.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = !1, P(e = this.h = new Hc(), 0, 1, t = new se()), this.v = new Uc(), P(this.h, 0, 3, this.v), this.s = new Ji(), P(this.h, 0, 2, this.s), vt(this.s, 4, 1), M(this.s, 2, 0.5), M(this.v, 2, 0.5), M(this.h, 4, 0.5);
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return "numFaces" in e && vt(this.s, 4, e.numFaces ?? 1), "minFaceDetectionConfidence" in e && M(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && M(this.h, 4, e.minTrackingConfidence ?? 0.5), "minFacePresenceConfidence" in e && M(this.v, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in e && (this.outputFacialTransformationMatrixes = !!e.outputFacialTransformationMatrixes), this.l(e);
  }
  D(e, t) {
    return Zo(this), ot(this, e, t), this.j;
  }
  F(e, t, n) {
    return Zo(this), wt(this, e, n, t), this.j;
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect"), B(e, "face_landmarks");
    const t = new Xe();
    ct(t, th, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), F(n, "NORM_LANDMARKS:face_landmarks"), n.o(t), qe(e, n), this.g.attachProtoVectorListener("face_landmarks", ((i, r) => {
      for (const s of i) i = ei(s), this.j.faceLandmarks.push(Zi(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((i) => {
      A(this, i);
    })), this.outputFaceBlendshapes && (B(e, "blendshapes"), F(n, "BLENDSHAPES:blendshapes"), this.g.attachProtoVectorListener("blendshapes", ((i, r) => {
      if (this.outputFaceBlendshapes) for (const s of i) i = Ki(s), this.j.faceBlendshapes.push(Ds(i.g() ?? []));
      A(this, r);
    })), this.g.attachEmptyPacketListener("blendshapes", ((i) => {
      A(this, i);
    }))), this.outputFacialTransformationMatrixes && (B(e, "face_geometry"), F(n, "FACE_GEOMETRY:face_geometry"), this.g.attachProtoVectorListener("face_geometry", ((i, r) => {
      if (this.outputFacialTransformationMatrixes) for (const s of i) (i = j(eh(s), Wu, 2)) && this.j.facialTransformationMatrixes.push({ rows: it(i, 1) ?? 0 ?? 0, columns: it(i, 2) ?? 0 ?? 0, data: qt(i, 3, Gt, $t()).slice() ?? [] });
      A(this, r);
    })), this.g.attachEmptyPacketListener("face_geometry", ((i) => {
      A(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
ce.prototype.detectForVideo = ce.prototype.F, ce.prototype.detect = ce.prototype.D, ce.prototype.setOptions = ce.prototype.o, ce.createFromModelPath = function(e, t) {
  return O(ce, e, { baseOptions: { modelAssetPath: t } });
}, ce.createFromModelBuffer = function(e, t) {
  return O(ce, e, { baseOptions: { modelAssetBuffer: t } });
}, ce.createFromOptions = function(e, t) {
  return O(ce, e, t);
}, ce.FACE_LANDMARKS_LIPS = Ys, ce.FACE_LANDMARKS_LEFT_EYE = Ws, ce.FACE_LANDMARKS_LEFT_EYEBROW = Xs, ce.FACE_LANDMARKS_LEFT_IRIS = gl, ce.FACE_LANDMARKS_RIGHT_EYE = Vs, ce.FACE_LANDMARKS_RIGHT_EYEBROW = $s, ce.FACE_LANDMARKS_RIGHT_IRIS = yl, ce.FACE_LANDMARKS_FACE_OVAL = qs, ce.FACE_LANDMARKS_CONTOURS = bl, ce.FACE_LANDMARKS_TESSELATION = vl;
var pt = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !0), P(e = this.j = new Wc(), 0, 1, t = new se());
  }
  get baseOptions() {
    return j(this.j, se, 1);
  }
  set baseOptions(e) {
    P(this.j, 0, 1, e);
  }
  o(e) {
    return super.l(e);
  }
  Ka(e, t, n) {
    const i = typeof t != "function" ? t : {};
    if (this.h = typeof t == "function" ? t : n, ot(this, e, i ?? {}), !this.h) return this.s;
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect"), B(e, "stylized_image");
    const t = new Xe();
    ct(t, nh, this.j);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), F(n, "STYLIZED_IMAGE:stylized_image"), n.o(t), qe(e, n), this.g.V("stylized_image", ((i, r) => {
      var s = !this.h, o = i.data, a = i.width;
      const c = a * (i = i.height);
      if (o instanceof Uint8Array) if (o.length === 3 * c) {
        const l = new Uint8ClampedArray(4 * c);
        for (let h = 0; h < c; ++h) l[4 * h] = o[3 * h], l[4 * h + 1] = o[3 * h + 1], l[4 * h + 2] = o[3 * h + 2], l[4 * h + 3] = 255;
        o = new ImageData(l, a, i);
      } else {
        if (o.length !== 4 * c) throw Error("Unsupported channel count: " + o.length / c);
        o = new ImageData(new Uint8ClampedArray(o.buffer, o.byteOffset, o.length), a, i);
      }
      else if (!(o instanceof WebGLTexture)) throw Error(`Unsupported format: ${o.constructor.name}`);
      a = new Ee([o], !1, !1, this.g.i.canvas, this.P, a, i), this.s = s = s ? a.clone() : a, this.h && this.h(s), A(this, r);
    })), this.g.attachEmptyPacketListener("stylized_image", ((i) => {
      this.s = null, this.h && this.h(null), A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
pt.prototype.stylize = pt.prototype.Ka, pt.prototype.setOptions = pt.prototype.o, pt.createFromModelPath = function(e, t) {
  return O(pt, e, { baseOptions: { modelAssetPath: t } });
}, pt.createFromModelBuffer = function(e, t) {
  return O(pt, e, { baseOptions: { modelAssetBuffer: t } });
}, pt.createFromOptions = function(e, t) {
  return O(pt, e, t);
};
var Ks = ht([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
function Qo(e) {
  e.gestures = [], e.landmarks = [], e.worldLandmarks = [], e.handedness = [];
}
function ea(e) {
  return e.gestures.length === 0 ? { gestures: [], landmarks: [], worldLandmarks: [], handedness: [], handednesses: [] } : { gestures: e.gestures, landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handedness: e.handedness, handednesses: e.handedness };
}
function ta(e, t = !0) {
  const n = [];
  for (const r of e) {
    var i = Ki(r);
    e = [];
    for (const s of i.g()) i = t && it(s, 1) != null ? it(s, 1) ?? 0 : -1, e.push({ score: ge(s, 2) ?? 0, index: i, categoryName: rt(s, 3) ?? "" ?? "", displayName: rt(s, 4) ?? "" ?? "" });
    n.push(e);
  }
  return n;
}
var je = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !1), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], P(e = this.j = new $c(), 0, 1, t = new se()), this.s = new Is(), P(this.j, 0, 2, this.s), this.C = new Rs(), P(this.s, 0, 3, this.C), this.v = new Vc(), P(this.s, 0, 2, this.v), this.h = new ih(), P(this.j, 0, 3, this.h), M(this.v, 2, 0.5), M(this.s, 4, 0.5), M(this.C, 2, 0.5);
  }
  get baseOptions() {
    return j(this.j, se, 1);
  }
  set baseOptions(e) {
    P(this.j, 0, 1, e);
  }
  o(e) {
    if (vt(this.v, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && M(this.v, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && M(this.s, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && M(this.C, 2, e.minHandPresenceConfidence ?? 0.5), e.cannedGesturesClassifierOptions) {
      var t = new rn(), n = t, i = Dr(e.cannedGesturesClassifierOptions, j(this.h, rn, 3)?.h());
      P(n, 0, 2, i), P(this.h, 0, 3, t);
    } else e.cannedGesturesClassifierOptions === void 0 && j(this.h, rn, 3)?.g();
    return e.customGesturesClassifierOptions ? (P(n = t = new rn(), 0, 2, i = Dr(e.customGesturesClassifierOptions, j(this.h, rn, 4)?.h())), P(this.h, 0, 4, t)) : e.customGesturesClassifierOptions === void 0 && j(this.h, rn, 4)?.g(), this.l(e);
  }
  Fa(e, t) {
    return Qo(this), ot(this, e, t), ea(this);
  }
  Ga(e, t, n) {
    return Qo(this), wt(this, e, n, t), ea(this);
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect"), B(e, "hand_gestures"), B(e, "hand_landmarks"), B(e, "world_hand_landmarks"), B(e, "handedness");
    const t = new Xe();
    ct(t, rh, this.j);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), F(n, "HAND_GESTURES:hand_gestures"), F(n, "LANDMARKS:hand_landmarks"), F(n, "WORLD_LANDMARKS:world_hand_landmarks"), F(n, "HANDEDNESS:handedness"), n.o(t), qe(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = ei(s);
        const o = [];
        for (const a of Tt(i, Nc, 1)) o.push({ x: ge(a, 1) ?? 0, y: ge(a, 2) ?? 0, z: ge(a, 3) ?? 0, visibility: ge(a, 4) ?? 0 });
        this.landmarks.push(o);
      }
      A(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      A(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = un(s);
        const o = [];
        for (const a of Tt(i, Fc, 1)) o.push({ x: ge(a, 1) ?? 0, y: ge(a, 2) ?? 0, z: ge(a, 3) ?? 0, visibility: ge(a, 4) ?? 0 });
        this.worldLandmarks.push(o);
      }
      A(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      A(this, i);
    })), this.g.attachProtoVectorListener("hand_gestures", ((i, r) => {
      this.gestures.push(...ta(i, !1)), A(this, r);
    })), this.g.attachEmptyPacketListener("hand_gestures", ((i) => {
      A(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      this.handedness.push(...ta(i)), A(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
function na(e) {
  return { landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handednesses: e.handedness, handedness: e.handedness };
}
je.prototype.recognizeForVideo = je.prototype.Ga, je.prototype.recognize = je.prototype.Fa, je.prototype.setOptions = je.prototype.o, je.createFromModelPath = function(e, t) {
  return O(je, e, { baseOptions: { modelAssetPath: t } });
}, je.createFromModelBuffer = function(e, t) {
  return O(je, e, { baseOptions: { modelAssetBuffer: t } });
}, je.createFromOptions = function(e, t) {
  return O(je, e, t);
}, je.HAND_CONNECTIONS = Ks;
var Be = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], P(e = this.h = new Is(), 0, 1, t = new se()), this.s = new Rs(), P(this.h, 0, 3, this.s), this.j = new Vc(), P(this.h, 0, 2, this.j), vt(this.j, 3, 1), M(this.j, 2, 0.5), M(this.s, 2, 0.5), M(this.h, 4, 0.5);
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return "numHands" in e && vt(this.j, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && M(this.j, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && M(this.h, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && M(this.s, 2, e.minHandPresenceConfidence ?? 0.5), this.l(e);
  }
  D(e, t) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], ot(this, e, t), na(this);
  }
  F(e, t, n) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], wt(this, e, n, t), na(this);
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect"), B(e, "hand_landmarks"), B(e, "world_hand_landmarks"), B(e, "handedness");
    const t = new Xe();
    ct(t, sh, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), F(n, "LANDMARKS:hand_landmarks"), F(n, "WORLD_LANDMARKS:world_hand_landmarks"), F(n, "HANDEDNESS:handedness"), n.o(t), qe(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) i = ei(s), this.landmarks.push(Zi(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      A(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) i = un(s), this.worldLandmarks.push(Gn(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      A(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      var s = this.handedness, o = s.push;
      const a = [];
      for (const c of i) {
        i = Ki(c);
        const l = [];
        for (const h of i.g()) l.push({ score: ge(h, 2) ?? 0, index: it(h, 1) ?? 0 ?? -1, categoryName: rt(h, 3) ?? "" ?? "", displayName: rt(h, 4) ?? "" ?? "" });
        a.push(l);
      }
      o.call(s, ...a), A(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Be.prototype.detectForVideo = Be.prototype.F, Be.prototype.detect = Be.prototype.D, Be.prototype.setOptions = Be.prototype.o, Be.createFromModelPath = function(e, t) {
  return O(Be, e, { baseOptions: { modelAssetPath: t } });
}, Be.createFromModelBuffer = function(e, t) {
  return O(Be, e, { baseOptions: { modelAssetBuffer: t } });
}, Be.createFromOptions = function(e, t) {
  return O(Be, e, t);
}, Be.HAND_CONNECTIONS = Ks;
var wl = ht([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
function ia(e) {
  e.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] };
}
function ra(e) {
  try {
    if (!e.C) return e.h;
    e.C(e.h);
  } finally {
    er(e);
  }
}
function ai(e, t) {
  e = ei(e), t.push(Zi(e));
}
var ne = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "input_frames_image", null, !1), this.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = !1, P(e = this.j = new Qc(), 0, 1, t = new se()), this.K = new Rs(), P(this.j, 0, 2, this.K), this.Y = new oh(), P(this.j, 0, 3, this.Y), this.s = new Ji(), P(this.j, 0, 4, this.s), this.H = new Uc(), P(this.j, 0, 5, this.H), this.v = new Jc(), P(this.j, 0, 6, this.v), this.L = new Zc(), P(this.j, 0, 7, this.L), M(this.s, 2, 0.5), M(this.s, 3, 0.3), M(this.H, 2, 0.5), M(this.v, 2, 0.5), M(this.v, 3, 0.3), M(this.L, 2, 0.5), M(this.K, 2, 0.5);
  }
  get baseOptions() {
    return j(this.j, se, 1);
  }
  set baseOptions(e) {
    P(this.j, 0, 1, e);
  }
  o(e) {
    return "minFaceDetectionConfidence" in e && M(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minFaceSuppressionThreshold" in e && M(this.s, 3, e.minFaceSuppressionThreshold ?? 0.3), "minFacePresenceConfidence" in e && M(this.H, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "minPoseDetectionConfidence" in e && M(this.v, 2, e.minPoseDetectionConfidence ?? 0.5), "minPoseSuppressionThreshold" in e && M(this.v, 3, e.minPoseSuppressionThreshold ?? 0.3), "minPosePresenceConfidence" in e && M(this.L, 2, e.minPosePresenceConfidence ?? 0.5), "outputPoseSegmentationMasks" in e && (this.outputPoseSegmentationMasks = !!e.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in e && M(this.K, 2, e.minHandLandmarksConfidence ?? 0.5), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.C = typeof t == "function" ? t : n, ia(this), ot(this, e, i), ra(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.C = typeof n == "function" ? n : i, ia(this), wt(this, e, r, t), ra(this);
  }
  m() {
    var e = new De();
    Q(e, "input_frames_image"), B(e, "pose_landmarks"), B(e, "pose_world_landmarks"), B(e, "face_landmarks"), B(e, "left_hand_landmarks"), B(e, "left_hand_world_landmarks"), B(e, "right_hand_landmarks"), B(e, "right_hand_world_landmarks");
    const t = new Xe(), n = new Mo();
    zr(n, 1, _n("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), ""), (function(r, s) {
      if (s != null) if (Array.isArray(s)) K(r, 2, Ni(s, cs, void 0, void 0, !1));
      else {
        if (!(typeof s == "string" || s instanceof _t || Jt(s))) throw Error("invalid value in Any.value field: " + s + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
        zr(r, 2, es(s, !1), Zt());
      }
    })(n, this.j.g());
    const i = new ze();
    $e(i, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), wi(i, 8, Mo, n), J(i, "IMAGE:input_frames_image"), F(i, "POSE_LANDMARKS:pose_landmarks"), F(i, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), F(i, "FACE_LANDMARKS:face_landmarks"), F(i, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), F(i, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), F(i, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), F(i, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), i.o(t), qe(e, i), Qi(this, e), this.g.attachProtoListener("pose_landmarks", ((r, s) => {
      ai(r, this.h.poseLandmarks), A(this, s);
    })), this.g.attachEmptyPacketListener("pose_landmarks", ((r) => {
      A(this, r);
    })), this.g.attachProtoListener("pose_world_landmarks", ((r, s) => {
      var o = this.h.poseWorldLandmarks;
      r = un(r), o.push(Gn(r)), A(this, s);
    })), this.g.attachEmptyPacketListener("pose_world_landmarks", ((r) => {
      A(this, r);
    })), this.outputPoseSegmentationMasks && (F(i, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), bn(this, "pose_segmentation_mask"), this.g.V("pose_segmentation_mask", ((r, s) => {
      this.h.poseSegmentationMasks = [xn(this, r, !0, !this.C)], A(this, s);
    })), this.g.attachEmptyPacketListener("pose_segmentation_mask", ((r) => {
      this.h.poseSegmentationMasks = [], A(this, r);
    }))), this.g.attachProtoListener("face_landmarks", ((r, s) => {
      ai(r, this.h.faceLandmarks), A(this, s);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((r) => {
      A(this, r);
    })), this.outputFaceBlendshapes && (B(e, "extra_blendshapes"), F(i, "FACE_BLENDSHAPES:extra_blendshapes"), this.g.attachProtoListener("extra_blendshapes", ((r, s) => {
      var o = this.h.faceBlendshapes;
      this.outputFaceBlendshapes && (r = Ki(r), o.push(Ds(r.g() ?? []))), A(this, s);
    })), this.g.attachEmptyPacketListener("extra_blendshapes", ((r) => {
      A(this, r);
    }))), this.g.attachProtoListener("left_hand_landmarks", ((r, s) => {
      ai(r, this.h.leftHandLandmarks), A(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_landmarks", ((r) => {
      A(this, r);
    })), this.g.attachProtoListener("left_hand_world_landmarks", ((r, s) => {
      var o = this.h.leftHandWorldLandmarks;
      r = un(r), o.push(Gn(r)), A(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_world_landmarks", ((r) => {
      A(this, r);
    })), this.g.attachProtoListener("right_hand_landmarks", ((r, s) => {
      ai(r, this.h.rightHandLandmarks), A(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_landmarks", ((r) => {
      A(this, r);
    })), this.g.attachProtoListener("right_hand_world_landmarks", ((r, s) => {
      var o = this.h.rightHandWorldLandmarks;
      r = un(r), o.push(Gn(r)), A(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_world_landmarks", ((r) => {
      A(this, r);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
ne.prototype.detectForVideo = ne.prototype.F, ne.prototype.detect = ne.prototype.D, ne.prototype.setOptions = ne.prototype.o, ne.createFromModelPath = function(e, t) {
  return O(ne, e, { baseOptions: { modelAssetPath: t } });
}, ne.createFromModelBuffer = function(e, t) {
  return O(ne, e, { baseOptions: { modelAssetBuffer: t } });
}, ne.createFromOptions = function(e, t) {
  return O(ne, e, t);
}, ne.HAND_CONNECTIONS = Ks, ne.POSE_CONNECTIONS = wl, ne.FACE_LANDMARKS_LIPS = Ys, ne.FACE_LANDMARKS_LEFT_EYE = Ws, ne.FACE_LANDMARKS_LEFT_EYEBROW = Xs, ne.FACE_LANDMARKS_LEFT_IRIS = gl, ne.FACE_LANDMARKS_RIGHT_EYE = Vs, ne.FACE_LANDMARKS_RIGHT_EYEBROW = $s, ne.FACE_LANDMARKS_RIGHT_IRIS = yl, ne.FACE_LANDMARKS_FACE_OVAL = qs, ne.FACE_LANDMARKS_CONTOURS = bl, ne.FACE_LANDMARKS_TESSELATION = vl;
var Ze = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "input_image", "norm_rect", !0), this.j = { classifications: [] }, P(e = this.h = new el(), 0, 1, t = new se());
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return P(this.h, 0, 2, Dr(e, j(this.h, Ps, 2))), this.l(e);
  }
  qa(e, t) {
    return this.j = { classifications: [] }, ot(this, e, t), this.j;
  }
  ra(e, t, n) {
    return this.j = { classifications: [] }, wt(this, e, n, t), this.j;
  }
  m() {
    var e = new De();
    Q(e, "input_image"), Q(e, "norm_rect"), B(e, "classifications");
    const t = new Xe();
    ct(t, ah, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), J(n, "IMAGE:input_image"), J(n, "NORM_RECT:norm_rect"), F(n, "CLASSIFICATIONS:classifications"), n.o(t), qe(e, n), this.g.attachProtoListener("classifications", ((i, r) => {
      this.j = (function(s) {
        const o = { classifications: Tt(s, Vu, 1).map(((a) => Ds(j(a, Rc, 4)?.g() ?? [], it(a, 2) ?? 0, rt(a, 3) ?? ""))) };
        return Cr(gn(s, 2)) != null && (o.timestampMs = Cr(gn(s, 2)) ?? 0), o;
      })($u(i)), A(this, r);
    })), this.g.attachEmptyPacketListener("classifications", ((i) => {
      A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ze.prototype.classifyForVideo = Ze.prototype.ra, Ze.prototype.classify = Ze.prototype.qa, Ze.prototype.setOptions = Ze.prototype.o, Ze.createFromModelPath = function(e, t) {
  return O(Ze, e, { baseOptions: { modelAssetPath: t } });
}, Ze.createFromModelBuffer = function(e, t) {
  return O(Ze, e, { baseOptions: { modelAssetBuffer: t } });
}, Ze.createFromOptions = function(e, t) {
  return O(Ze, e, t);
};
var Ge = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !0), this.h = new tl(), this.embeddings = { embeddings: [] }, P(e = this.h, 0, 1, t = new se());
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    var t = this.h, n = j(this.h, Fo, 2);
    return n = n ? n.clone() : new Fo(), e.l2Normalize !== void 0 ? qn(n, 1, e.l2Normalize) : "l2Normalize" in e && K(n, 1), e.quantize !== void 0 ? qn(n, 2, e.quantize) : "quantize" in e && K(n, 2), P(t, 0, 2, n), this.l(e);
  }
  xa(e, t) {
    return ot(this, e, t), this.embeddings;
  }
  ya(e, t, n) {
    return wt(this, e, n, t), this.embeddings;
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect"), B(e, "embeddings_out");
    const t = new Xe();
    ct(t, ch, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), F(n, "EMBEDDINGS:embeddings_out"), n.o(t), qe(e, n), this.g.attachProtoListener("embeddings_out", ((i, r) => {
      i = Ju(i), this.embeddings = (function(s) {
        return { embeddings: Tt(s, Ku, 1).map(((o) => {
          const a = { headIndex: it(o, 3) ?? 0 ?? -1, headName: rt(o, 4) ?? "" ?? "" };
          if (Qa(o, Oo, gr(o, 1)) !== void 0) o = qt(o = j(o, Oo, gr(o, 1)), 1, Gt, $t()), a.floatEmbedding = o.slice();
          else {
            const c = new Uint8Array(0);
            a.quantizedEmbedding = j(o, qu, gr(o, 2))?.ma()?.h() ?? c;
          }
          return a;
        })), timestampMs: Cr(gn(s, 2)) ?? 0 };
      })(i), A(this, r);
    })), this.g.attachEmptyPacketListener("embeddings_out", ((i) => {
      A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ge.cosineSimilarity = function(e, t) {
  if (e.floatEmbedding && t.floatEmbedding) e = Go(e.floatEmbedding, t.floatEmbedding);
  else {
    if (!e.quantizedEmbedding || !t.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
    e = Go(Bo(e.quantizedEmbedding), Bo(t.quantizedEmbedding));
  }
  return e;
}, Ge.prototype.embedForVideo = Ge.prototype.ya, Ge.prototype.embed = Ge.prototype.xa, Ge.prototype.setOptions = Ge.prototype.o, Ge.createFromModelPath = function(e, t) {
  return O(Ge, e, { baseOptions: { modelAssetPath: t } });
}, Ge.createFromModelBuffer = function(e, t) {
  return O(Ge, e, { baseOptions: { modelAssetBuffer: t } });
}, Ge.createFromOptions = function(e, t) {
  return O(Ge, e, t);
};
var Ur = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
function sa(e) {
  e.categoryMask = void 0, e.confidenceMasks = void 0, e.qualityScores = void 0;
}
function oa(e) {
  try {
    const t = new Ur(e.confidenceMasks, e.categoryMask, e.qualityScores);
    if (!e.j) return t;
    e.j(t);
  } finally {
    er(e);
  }
}
Ur.prototype.close = Ur.prototype.close;
var Oe = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !1), this.s = [], this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new Ns(), this.v = new nl(), P(this.h, 0, 3, this.v), P(e = this.h, 0, 1, t = new se());
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? K(this.h, 2, _n(e.displayNamesLocale)) : "displayNamesLocale" in e && K(this.h, 2), "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  J() {
    (function(e) {
      const t = Tt(e.ca(), ze, 1).filter(((n) => (rt(n, 1) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));
      if (e.s = [], t.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
      t.length === 1 && (j(t[0], Xe, 7)?.l()?.g() ?? /* @__PURE__ */ new Map()).forEach(((n, i) => {
        e.s[Number(i)] = rt(n, 1) ?? "";
      }));
    })(this);
  }
  segment(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.j = typeof t == "function" ? t : n, sa(this), ot(this, e, i), oa(this);
  }
  Ia(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.j = typeof n == "function" ? n : i, sa(this), wt(this, e, r, t), oa(this);
  }
  Ba() {
    return this.s;
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect");
    const t = new Xe();
    ct(t, rl, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), n.o(t), qe(e, n), Qi(this, e), this.outputConfidenceMasks && (B(e, "confidence_masks"), F(n, "CONFIDENCE_MASKS:confidence_masks"), bn(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => xn(this, s, !0, !this.j))), A(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], A(this, i);
    }))), this.outputCategoryMask && (B(e, "category_mask"), F(n, "CATEGORY_MASK:category_mask"), bn(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = xn(this, i, !1, !this.j), A(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, A(this, i);
    }))), B(e, "quality_scores"), F(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, A(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Oe.prototype.getLabels = Oe.prototype.Ba, Oe.prototype.segmentForVideo = Oe.prototype.Ia, Oe.prototype.segment = Oe.prototype.segment, Oe.prototype.setOptions = Oe.prototype.o, Oe.createFromModelPath = function(e, t) {
  return O(Oe, e, { baseOptions: { modelAssetPath: t } });
}, Oe.createFromModelBuffer = function(e, t) {
  return O(Oe, e, { baseOptions: { modelAssetBuffer: t } });
}, Oe.createFromOptions = function(e, t) {
  return O(Oe, e, t);
};
var Hr = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
Hr.prototype.close = Hr.prototype.close;
var gh = class extends _ {
  constructor(e) {
    super(e);
  }
}, sn = [0, pe, -2], Si = [0, kt, -3, re, kt, -1], aa = [0, Si], ca = [0, Si, pe, -1], kr = class extends _ {
  constructor(e) {
    super(e);
  }
}, la = [0, kt, -1, re], yh = class extends _ {
  constructor(e) {
    super(e);
  }
}, ua = class extends _ {
  constructor(e) {
    super(e);
  }
}, Yr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15], xl = class extends _ {
  constructor(e) {
    super(e);
  }
};
xl.prototype.g = qi([0, Ae, [0, Yr, H, Si, H, [0, Si, sn], H, aa, H, [0, aa, sn], H, la, H, [0, kt, -3, re, We], H, [0, kt, -3, re], H, [0, W, kt, -2, re, pe, re, -1, 2, kt, sn], H, ca, H, [0, ca, sn], kt, sn, W, H, [0, kt, -3, re, sn, -1], H, [0, Ae, la]], W, [0, W, pe, -1, re]]);
var mt = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect_in", !1), this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new Ns(), this.s = new nl(), P(this.h, 0, 3, this.s), P(e = this.h, 0, 1, t = new se());
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  segment(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    this.j = typeof n == "function" ? n : i, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n = this.B + 1, i = new xl();
    const s = new ua();
    var o = new gh();
    if (vt(o, 1, 255), P(s, 0, 12, o), t.keypoint && t.scribble) throw Error("Cannot provide both keypoint and scribble.");
    if (t.keypoint) {
      var a = new kr();
      qn(a, 3, !0), M(a, 1, t.keypoint.x), M(a, 2, t.keypoint.y), jn(s, 5, Yr, a);
    } else {
      if (!t.scribble) throw Error("Must provide either a keypoint or a scribble.");
      for (a of (o = new yh(), t.scribble)) qn(t = new kr(), 3, !0), M(t, 1, a.x), M(t, 2, a.y), wi(o, 1, kr, t);
      jn(s, 15, Yr, o);
    }
    wi(i, 1, ua, s), this.g.addProtoToStream(i.g(), "drishti.RenderData", "roi_in", n), ot(this, e, r);
    e: {
      try {
        const l = new Hr(this.confidenceMasks, this.categoryMask, this.qualityScores);
        if (!this.j) {
          var c = l;
          break e;
        }
        this.j(l);
      } finally {
        er(this);
      }
      c = void 0;
    }
    return c;
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "roi_in"), Q(e, "norm_rect_in");
    const t = new Xe();
    ct(t, rl, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"), J(n, "IMAGE:image_in"), J(n, "ROI:roi_in"), J(n, "NORM_RECT:norm_rect_in"), n.o(t), qe(e, n), Qi(this, e), this.outputConfidenceMasks && (B(e, "confidence_masks"), F(n, "CONFIDENCE_MASKS:confidence_masks"), bn(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => xn(this, s, !0, !this.j))), A(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], A(this, i);
    }))), this.outputCategoryMask && (B(e, "category_mask"), F(n, "CATEGORY_MASK:category_mask"), bn(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = xn(this, i, !1, !this.j), A(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, A(this, i);
    }))), B(e, "quality_scores"), F(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, A(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
mt.prototype.segment = mt.prototype.segment, mt.prototype.setOptions = mt.prototype.o, mt.createFromModelPath = function(e, t) {
  return O(mt, e, { baseOptions: { modelAssetPath: t } });
}, mt.createFromModelBuffer = function(e, t) {
  return O(mt, e, { baseOptions: { modelAssetBuffer: t } });
}, mt.createFromOptions = function(e, t) {
  return O(mt, e, t);
};
var Qe = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "input_frame_gpu", "norm_rect", !1), this.j = { detections: [] }, P(e = this.h = new sl(), 0, 1, t = new se());
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? K(this.h, 2, _n(e.displayNamesLocale)) : "displayNamesLocale" in e && K(this.h, 2), e.maxResults !== void 0 ? vt(this.h, 3, e.maxResults) : "maxResults" in e && K(this.h, 3), e.scoreThreshold !== void 0 ? M(this.h, 4, e.scoreThreshold) : "scoreThreshold" in e && K(this.h, 4), e.categoryAllowlist !== void 0 ? xi(this.h, 5, e.categoryAllowlist) : "categoryAllowlist" in e && K(this.h, 5), e.categoryDenylist !== void 0 ? xi(this.h, 6, e.categoryDenylist) : "categoryDenylist" in e && K(this.h, 6), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, ot(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, wt(this, e, n, t), this.j;
  }
  m() {
    var e = new De();
    Q(e, "input_frame_gpu"), Q(e, "norm_rect"), B(e, "detections");
    const t = new Xe();
    ct(t, uh, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.ObjectDetectorGraph"), J(n, "IMAGE:input_frame_gpu"), J(n, "NORM_RECT:norm_rect"), F(n, "DETECTIONS:detections"), n.o(t), qe(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Oc(s), this.j.detections.push(al(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      A(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Qe.prototype.detectForVideo = Qe.prototype.F, Qe.prototype.detect = Qe.prototype.D, Qe.prototype.setOptions = Qe.prototype.o, Qe.createFromModelPath = async function(e, t) {
  return O(Qe, e, { baseOptions: { modelAssetPath: t } });
}, Qe.createFromModelBuffer = function(e, t) {
  return O(Qe, e, { baseOptions: { modelAssetBuffer: t } });
}, Qe.createFromOptions = function(e, t) {
  return O(Qe, e, t);
};
var Wr = class {
  constructor(e, t, n) {
    this.landmarks = e, this.worldLandmarks = t, this.segmentationMasks = n;
  }
  close() {
    this.segmentationMasks?.forEach(((e) => {
      e.close();
    }));
  }
};
function ha(e) {
  e.landmarks = [], e.worldLandmarks = [], e.segmentationMasks = void 0;
}
function da(e) {
  try {
    const t = new Wr(e.landmarks, e.worldLandmarks, e.segmentationMasks);
    if (!e.s) return t;
    e.s(t);
  } finally {
    er(e);
  }
}
Wr.prototype.close = Wr.prototype.close;
var Ue = class extends Ne {
  constructor(e, t) {
    super(new st(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = !1, P(e = this.h = new ol(), 0, 1, t = new se()), this.v = new Zc(), P(this.h, 0, 3, this.v), this.j = new Jc(), P(this.h, 0, 2, this.j), vt(this.j, 4, 1), M(this.j, 2, 0.5), M(this.v, 2, 0.5), M(this.h, 4, 0.5);
  }
  get baseOptions() {
    return j(this.h, se, 1);
  }
  set baseOptions(e) {
    P(this.h, 0, 1, e);
  }
  o(e) {
    return "numPoses" in e && vt(this.j, 4, e.numPoses ?? 1), "minPoseDetectionConfidence" in e && M(this.j, 2, e.minPoseDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && M(this.h, 4, e.minTrackingConfidence ?? 0.5), "minPosePresenceConfidence" in e && M(this.v, 2, e.minPosePresenceConfidence ?? 0.5), "outputSegmentationMasks" in e && (this.outputSegmentationMasks = e.outputSegmentationMasks ?? !1), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.s = typeof t == "function" ? t : n, ha(this), ot(this, e, i), da(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.s = typeof n == "function" ? n : i, ha(this), wt(this, e, r, t), da(this);
  }
  m() {
    var e = new De();
    Q(e, "image_in"), Q(e, "norm_rect"), B(e, "normalized_landmarks"), B(e, "world_landmarks"), B(e, "segmentation_masks");
    const t = new Xe();
    ct(t, hh, this.h);
    const n = new ze();
    $e(n, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), J(n, "IMAGE:image_in"), J(n, "NORM_RECT:norm_rect"), F(n, "NORM_LANDMARKS:normalized_landmarks"), F(n, "WORLD_LANDMARKS:world_landmarks"), n.o(t), qe(e, n), Qi(this, e), this.g.attachProtoVectorListener("normalized_landmarks", ((i, r) => {
      this.landmarks = [];
      for (const s of i) i = ei(s), this.landmarks.push(Zi(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("normalized_landmarks", ((i) => {
      this.landmarks = [], A(this, i);
    })), this.g.attachProtoVectorListener("world_landmarks", ((i, r) => {
      this.worldLandmarks = [];
      for (const s of i) i = un(s), this.worldLandmarks.push(Gn(i));
      A(this, r);
    })), this.g.attachEmptyPacketListener("world_landmarks", ((i) => {
      this.worldLandmarks = [], A(this, i);
    })), this.outputSegmentationMasks && (F(n, "SEGMENTATION_MASK:segmentation_masks"), bn(this, "segmentation_masks"), this.g.ba("segmentation_masks", ((i, r) => {
      this.segmentationMasks = i.map(((s) => xn(this, s, !0, !this.s))), A(this, r);
    })), this.g.attachEmptyPacketListener("segmentation_masks", ((i) => {
      this.segmentationMasks = [], A(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ue.prototype.detectForVideo = Ue.prototype.F, Ue.prototype.detect = Ue.prototype.D, Ue.prototype.setOptions = Ue.prototype.o, Ue.createFromModelPath = function(e, t) {
  return O(Ue, e, { baseOptions: { modelAssetPath: t } });
}, Ue.createFromModelBuffer = function(e, t) {
  return O(Ue, e, { baseOptions: { modelAssetBuffer: t } });
}, Ue.createFromOptions = function(e, t) {
  return O(Ue, e, t);
}, Ue.POSE_CONNECTIONS = wl;
const q = (e, ...t) => {
}, Xr = (e, ...t) => {
}, He = (e, ...t) => {
  console.error(`[${e}]`, ...t);
};
let an = null, Vr = "/mediapipe";
const Rd = (e) => {
  Vr = e;
}, bh = async ({ maxNumFaces: e = 4 } = {}) => {
  if (an) return an;
  const t = `${Vr}/wasm`, n = `${Vr}/models/face_landmarker.task`;
  try {
    q("FaceLandmarker", ` Initializing with WASM path: ${t}`), q("FaceLandmarker", ` Model path: ${n}`);
    const i = await Vt.forVisionTasks(t);
    return q("FaceLandmarker", " FilesetResolver created successfully"), an = await ce.createFromOptions(i, {
      baseOptions: {
        modelAssetPath: n,
        delegate: "GPU"
      },
      outputFaceBlendshapes: !0,
      outputFacialTransformationMatrix: !0,
      runningMode: "VIDEO",
      numFaces: e,
      refineLandmarks: !0,
      minFaceDetectionConfidence: 0.3,
      minFacePresenceConfidence: 0.3,
      minTrackingConfidence: 0.3
    }), q("GazeDebug", ` FaceLandmarker created with refineLandmarks: true (maxFaces: ${e})`), an;
  } catch (i) {
    throw He("FaceLandmarker", " Failed to create face landmarker:", i), He("FaceLandmarker", " WASM path:", t), He("FaceLandmarker", " Model path:", n), He("FaceLandmarker", " Make sure MediaPipe files are accessible at the configured base path"), i;
  }
}, gi = (e, t) => {
  if (!an)
    return (!gi._lastWarning || Date.now() - gi._lastWarning > 1e3) && (gi._lastWarning = Date.now()), null;
  if (!e || e.readyState < 2)
    return null;
  try {
    const n = an.detectForVideo(e, t);
    return Math.random() < 0.01 && (n ? !n.faceLandmarks || n.faceLandmarks.length === 0 ? q("FaceLandmarker", " No face detected in frame") : q("App", "[FaceLandmarker] Face detected:", {
      landmarks: n.faceLandmarks.length,
      hasBlendshapes: !!n.faceBlendshapes
    }) : q("FaceLandmarker", " detectForVideo returned null")), n;
  } catch (n) {
    return He("FaceLandmarker", " Error during face detection:", n), null;
  }
}, fa = [
  {
    id: "palette-violet",
    name: "Violet",
    stops: ["#a855f7", "#7c3aed", "#6366f1"],
    iris: "#7c3aed",
    glow: "rgba(168, 85, 247, 0.6)"
  },
  {
    id: "palette-magenta",
    name: "Magenta",
    stops: ["#fb7185", "#E70084", "#e11d48"],
    iris: "#E70084",
    glow: "rgba(231, 0, 132, 0.6)"
  },
  {
    id: "palette-mint",
    name: "Mint",
    stops: ["#34d399", "#09FF88", "#059669"],
    iris: "#09FF88",
    glow: "rgba(9, 255, 136, 0.6)"
  },
  {
    id: "palette-amber",
    name: "Amber",
    stops: ["#fbbf24", "#f59e0b", "#d97706"],
    iris: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.6)"
  }
];
class vh {
  constructor(t = {}) {
    this.enabled = t.enabled !== void 0 ? t.enabled : !0, this.spawnDelayMs = t.spawnDelayMs || 2500, this.despawnDelayMs = t.despawnDelayMs || 2e3, this.minFaceArea = t.minFaceArea || 0.025, this.maxMatchDistance = t.maxMatchDistance || 0.35, this.maxFaces = t.maxFaces || 4, this.tracks = /* @__PURE__ */ new Map(), this.nextTrackIndex = 0, this.latencyHistory = [], this.maxLatencyHistory = 30, this.effectiveMaxFaces = this.maxFaces, this.isThrottled = !1;
  }
  /**
   * Enable or disable multi-person tracking and spawning dynamically
   * @param {boolean} enabled 
   */
  setEnabled(t) {
    this.enabled = !!t, !this.enabled && this.tracks.size > 0 && this.tracks.clear();
  }
  /**
   * Measure frame compute latency and dynamically adjust limits if browser struggles
   * @param {number} frameDurationMs - Time taken for vision inference + analysis
   */
  recordPerformance(t) {
    this.latencyHistory.push(t), this.latencyHistory.length > this.maxLatencyHistory && this.latencyHistory.shift();
    const n = this.latencyHistory.reduce((i, r) => i + r, 0) / this.latencyHistory.length;
    n >= 45 && this.effectiveMaxFaces > 1 ? (this.effectiveMaxFaces = 1, this.isThrottled = !0, console.warn(`[MultiFaceTracker] Critical frame compute latency (${n.toFixed(1)}ms). Dynamically capping to 1 face.`)) : n >= 30 && this.effectiveMaxFaces > 2 ? (this.effectiveMaxFaces = 2, this.isThrottled = !0, console.warn(`[MultiFaceTracker] High frame compute latency (${n.toFixed(1)}ms). Dynamically capping to 2 faces.`)) : n <= 18 && this.effectiveMaxFaces < this.maxFaces && (this.effectiveMaxFaces = this.maxFaces, this.isThrottled = !1);
  }
  /**
   * Compute bounding box, centroid, and area for landmarks
   * @param {Array} landmarks - 478 MediaPipe points
   * @returns {{ cx: number, cy: number, width: number, height: number, area: number }}
   */
  computeFaceMetrics(t) {
    let n = 1, i = 1, r = 0, s = 0;
    for (let f = 0; f < t.length; f++) {
      const d = t[f];
      d.x < n && (n = d.x), d.x > r && (r = d.x), d.y < i && (i = d.y), d.y > s && (s = d.y);
    }
    const o = r - n, a = s - i, c = n + o / 2, l = i + a / 2, h = o * a;
    return { cx: c, cy: l, width: o, height: a, area: h };
  }
  /**
   * Process multi-face landmarks detected in a frame
   * @param {Object} detectionResult - MediaPipe detectForVideo result
   * @param {number} timestamp - Current timestamp in ms
   * @returns {Array} List of active, rendered tracked people
   */
  update(t, n = Date.now()) {
    if (!this.enabled)
      return this.tracks.size > 0 && this.tracks.clear(), [];
    const i = t?.faceLandmarks || [], r = t?.faceBlendshapes || [], s = t?.facialTransformationMatrix || [], o = [];
    for (let p = 0; p < i.length && p < this.effectiveMaxFaces; p++) {
      const b = i[p], v = this.computeFaceMetrics(b);
      v.area >= this.minFaceArea && o.push({
        landmarks: b,
        blendshapes: r[p],
        matrix: s[p],
        metrics: v
      });
    }
    const a = new Set(this.tracks.keys()), c = new Set(o.map((p, b) => b));
    for (const [p, b] of this.tracks.entries()) {
      let v = 1 / 0, x = -1;
      for (const S of c) {
        const k = o[S], L = k.metrics.cx - b.cx, U = k.metrics.cy - b.cy, G = Math.sqrt(L * L + U * U);
        G < v && G <= this.maxMatchDistance && (v = G, x = S);
      }
      if (x !== -1) {
        const S = o[x];
        b.lastSeen = n, b.cx = S.metrics.cx, b.cy = S.metrics.cy, b.width = S.metrics.width, b.height = S.metrics.height, b.landmarks = S.landmarks, b.blendshapes = S.blendshapes, b.matrix = S.matrix;
        const k = 0.12;
        b.smoothedX += (S.metrics.cx - b.smoothedX) * k, b.smoothedY += (S.metrics.cy - b.smoothedY) * k, a.delete(p), c.delete(x);
      }
    }
    for (const p of c) {
      const b = o[p], v = `person_${this.nextTrackIndex++}`, x = this.tracks.size % fa.length;
      this.tracks.set(v, {
        id: v,
        firstSeen: n,
        lastSeen: n,
        cx: b.metrics.cx,
        cy: b.metrics.cy,
        smoothedX: b.metrics.cx,
        smoothedY: b.metrics.cy,
        repulseX: 0,
        repulseY: 0,
        width: b.metrics.width,
        height: b.metrics.height,
        smoothedScale: 1,
        // Defaults to 1.0 baseline
        slotIndex: null,
        landmarks: b.landmarks,
        blendshapes: b.blendshapes,
        matrix: b.matrix,
        palette: fa[x],
        opacity: 0
      });
    }
    const l = Array.from(this.tracks.values()), h = Math.max(...l.map((p) => p.width || 0.2), 0.01);
    for (const p of l) {
      const b = Math.max(0.72, Math.min(1, (p.width || h) / h));
      p.smoothedScale += (b - p.smoothedScale) * 0.02;
    }
    this.resolveCollisions();
    const f = [];
    for (const [p, b] of this.tracks.entries()) {
      const v = n - b.firstSeen, x = n - b.lastSeen;
      if (x > this.despawnDelayMs) {
        this.tracks.delete(p);
        continue;
      }
      v >= this.spawnDelayMs && (x > 0 ? b.opacity = Math.max(0, 1 - x / this.despawnDelayMs) : b.opacity = Math.min(1, b.opacity + 0.05), f.push(b));
    }
    const d = f.length;
    [...f].sort((p, b) => {
      const v = 1 - p.smoothedX, x = 1 - b.smoothedX;
      if (p.slotIndex !== null && b.slotIndex !== null && p.slotIndex !== b.slotIndex) {
        const S = v - x, k = 0.1;
        return p.slotIndex < b.slotIndex ? S > k ? 1 : -1 : S < -k ? -1 : 1;
      }
      return v - x;
    }).forEach((p, b) => {
      let v = 0.5, x = 0.5;
      if (d === 1)
        v = 0.5, x = 0.5;
      else if (d === 2)
        v = b === 0 ? 0.24 : 0.76, x = 0.5;
      else if (d === 3)
        b === 0 ? (v = 0.18, x = 0.5) : b === 1 ? (v = 0.5, x = 0.48) : (v = 0.82, x = 0.5);
      else if (d >= 4) {
        const S = [
          { x: 0.14, y: 0.5 },
          { x: 0.38, y: 0.48 },
          { x: 0.62, y: 0.48 },
          { x: 0.86, y: 0.5 }
        ], k = S[Math.min(b, S.length - 1)];
        v = k.x, x = k.y;
      }
      p.slotX = v, p.slotY = x, p.slotIndex = b;
    });
    const y = [...f].sort((p, b) => b.smoothedScale - p.smoothedScale), w = d <= 1 ? 1 : d === 2 ? 0.75 : d === 3 ? 0.58 : 0.46;
    return f.map((p) => {
      const b = y.indexOf(p), v = b === 0, x = Math.max(0.78, 1 - b * 0.1);
      return {
        id: p.id,
        x: p.slotX,
        y: p.slotY,
        slotX: p.slotX,
        slotY: p.slotY,
        slotIndex: p.slotIndex,
        scale: p.smoothedScale * w * x,
        rawScale: p.smoothedScale,
        depthRank: b,
        isForeground: v,
        depthFactor: x,
        palette: p.palette,
        opacity: p.opacity,
        landmarks: p.landmarks,
        blendshapes: p.blendshapes,
        matrix: p.matrix,
        isMainUser: p.id === "person_0" || v
      };
    });
  }
  /**
   * Overlap Prevention / Soft Spring Repulsion
   * Repels eyes that get too close to guarantee non-overlapping layout
   */
  resolveCollisions() {
    const t = Array.from(this.tracks.values());
    if (t.length < 2) {
      t.forEach((i) => {
        i.repulseX = (i.repulseX || 0) * 0.85, i.repulseY = (i.repulseY || 0) * 0.85;
      });
      return;
    }
    const n = 0.22;
    for (let i = 0; i < t.length; i++)
      for (let r = i + 1; r < t.length; r++) {
        const s = t[i], o = t[r], a = s.smoothedX + (s.repulseX || 0), c = s.smoothedY + (s.repulseY || 0), l = o.smoothedX + (o.repulseX || 0), h = o.smoothedY + (o.repulseY || 0);
        let f = a - l, d = c - h, g = Math.sqrt(f * f + d * d);
        const y = n * ((s.smoothedScale + o.smoothedScale) / 2);
        if (g < y) {
          g === 0 && (f = 0.01, d = 0.01, g = 0.014);
          const w = (y - g) / 2, p = f / g, b = d / g, v = 0.15;
          s.repulseX = (s.repulseX || 0) + p * w * v, s.repulseY = (s.repulseY || 0) + b * w * v, o.repulseX = (o.repulseX || 0) - p * w * v, o.repulseY = (o.repulseY || 0) - b * w * v;
        } else
          s.repulseX = (s.repulseX || 0) * 0.9, s.repulseY = (s.repulseY || 0) * 0.9, o.repulseX = (o.repulseX || 0) * 0.9, o.repulseY = (o.repulseY || 0) * 0.9;
      }
  }
  /**
   * Clear all active tracks
   */
  reset() {
    this.tracks.clear(), this.nextTrackIndex = 0;
  }
}
var $r = function(e, t) {
  return $r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, $r(e, t);
};
function Ht(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  $r(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function _i(e) {
  var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], i = 0;
  if (n) return n.call(e);
  if (e && typeof e.length == "number") return {
    next: function() {
      return e && i >= e.length && (e = void 0), { value: e && e[i++], done: !e };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function Ei(e, t) {
  var n = typeof Symbol == "function" && e[Symbol.iterator];
  if (!n) return e;
  var i = n.call(e), r, s = [], o;
  try {
    for (; (t === void 0 || t-- > 0) && !(r = i.next()).done; ) s.push(r.value);
  } catch (a) {
    o = { error: a };
  } finally {
    try {
      r && !r.done && (n = i.return) && n.call(i);
    } finally {
      if (o) throw o.error;
    }
  }
  return s;
}
function Mi(e, t, n) {
  if (n || arguments.length === 2) for (var i = 0, r = t.length, s; i < r; i++)
    (s || !(i in t)) && (s || (s = Array.prototype.slice.call(t, 0, i)), s[i] = t[i]);
  return e.concat(s || Array.prototype.slice.call(t));
}
function at(e) {
  return typeof e == "function";
}
function kl(e) {
  var t = function(i) {
    Error.call(i), i.stack = new Error().stack;
  }, n = e(t);
  return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n;
}
var Ar = kl(function(e) {
  return function(n) {
    e(this), this.message = n ? n.length + ` errors occurred during unsubscription:
` + n.map(function(i, r) {
      return r + 1 + ") " + i.toString();
    }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = n;
  };
});
function Jn(e, t) {
  if (e) {
    var n = e.indexOf(t);
    0 <= n && e.splice(n, 1);
  }
}
var Ln = (function() {
  function e(t) {
    this.initialTeardown = t, this.closed = !1, this._parentage = null, this._finalizers = null;
  }
  return e.prototype.unsubscribe = function() {
    var t, n, i, r, s;
    if (!this.closed) {
      this.closed = !0;
      var o = this._parentage;
      if (o)
        if (this._parentage = null, Array.isArray(o))
          try {
            for (var a = _i(o), c = a.next(); !c.done; c = a.next()) {
              var l = c.value;
              l.remove(this);
            }
          } catch (w) {
            t = { error: w };
          } finally {
            try {
              c && !c.done && (n = a.return) && n.call(a);
            } finally {
              if (t) throw t.error;
            }
          }
        else
          o.remove(this);
      var h = this.initialTeardown;
      if (at(h))
        try {
          h();
        } catch (w) {
          s = w instanceof Ar ? w.errors : [w];
        }
      var f = this._finalizers;
      if (f) {
        this._finalizers = null;
        try {
          for (var d = _i(f), g = d.next(); !g.done; g = d.next()) {
            var y = g.value;
            try {
              pa(y);
            } catch (w) {
              s = s ?? [], w instanceof Ar ? s = Mi(Mi([], Ei(s)), Ei(w.errors)) : s.push(w);
            }
          }
        } catch (w) {
          i = { error: w };
        } finally {
          try {
            g && !g.done && (r = d.return) && r.call(d);
          } finally {
            if (i) throw i.error;
          }
        }
      }
      if (s)
        throw new Ar(s);
    }
  }, e.prototype.add = function(t) {
    var n;
    if (t && t !== this)
      if (this.closed)
        pa(t);
      else {
        if (t instanceof e) {
          if (t.closed || t._hasParent(this))
            return;
          t._addParent(this);
        }
        (this._finalizers = (n = this._finalizers) !== null && n !== void 0 ? n : []).push(t);
      }
  }, e.prototype._hasParent = function(t) {
    var n = this._parentage;
    return n === t || Array.isArray(n) && n.includes(t);
  }, e.prototype._addParent = function(t) {
    var n = this._parentage;
    this._parentage = Array.isArray(n) ? (n.push(t), n) : n ? [n, t] : t;
  }, e.prototype._removeParent = function(t) {
    var n = this._parentage;
    n === t ? this._parentage = null : Array.isArray(n) && Jn(n, t);
  }, e.prototype.remove = function(t) {
    var n = this._finalizers;
    n && Jn(n, t), t instanceof e && t._removeParent(this);
  }, e.EMPTY = (function() {
    var t = new e();
    return t.closed = !0, t;
  })(), e;
})(), Al = Ln.EMPTY;
function Sl(e) {
  return e instanceof Ln || e && "closed" in e && at(e.remove) && at(e.add) && at(e.unsubscribe);
}
function pa(e) {
  at(e) ? e() : e.unsubscribe();
}
var wh = {
  Promise: void 0
}, xh = {
  setTimeout: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setTimeout.apply(void 0, Mi([e, t], Ei(n)));
  },
  clearTimeout: function(e) {
    return clearTimeout(e);
  },
  delegate: void 0
};
function kh(e) {
  xh.setTimeout(function() {
    throw e;
  });
}
function ma() {
}
function yi(e) {
  e();
}
var Js = (function(e) {
  Ht(t, e);
  function t(n) {
    var i = e.call(this) || this;
    return i.isStopped = !1, n ? (i.destination = n, Sl(n) && n.add(i)) : i.destination = _h, i;
  }
  return t.create = function(n, i, r) {
    return new qr(n, i, r);
  }, t.prototype.next = function(n) {
    this.isStopped || this._next(n);
  }, t.prototype.error = function(n) {
    this.isStopped || (this.isStopped = !0, this._error(n));
  }, t.prototype.complete = function() {
    this.isStopped || (this.isStopped = !0, this._complete());
  }, t.prototype.unsubscribe = function() {
    this.closed || (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null);
  }, t.prototype._next = function(n) {
    this.destination.next(n);
  }, t.prototype._error = function(n) {
    try {
      this.destination.error(n);
    } finally {
      this.unsubscribe();
    }
  }, t.prototype._complete = function() {
    try {
      this.destination.complete();
    } finally {
      this.unsubscribe();
    }
  }, t;
})(Ln), Ah = (function() {
  function e(t) {
    this.partialObserver = t;
  }
  return e.prototype.next = function(t) {
    var n = this.partialObserver;
    if (n.next)
      try {
        n.next(t);
      } catch (i) {
        ci(i);
      }
  }, e.prototype.error = function(t) {
    var n = this.partialObserver;
    if (n.error)
      try {
        n.error(t);
      } catch (i) {
        ci(i);
      }
    else
      ci(t);
  }, e.prototype.complete = function() {
    var t = this.partialObserver;
    if (t.complete)
      try {
        t.complete();
      } catch (n) {
        ci(n);
      }
  }, e;
})(), qr = (function(e) {
  Ht(t, e);
  function t(n, i, r) {
    var s = e.call(this) || this, o;
    return at(n) || !n ? o = {
      next: n ?? void 0,
      error: i ?? void 0,
      complete: r ?? void 0
    } : o = n, s.destination = new Ah(o), s;
  }
  return t;
})(Js);
function ci(e) {
  kh(e);
}
function Sh(e) {
  throw e;
}
var _h = {
  closed: !0,
  next: ma,
  error: Sh,
  complete: ma
}, Eh = (function() {
  return typeof Symbol == "function" && Symbol.observable || "@@observable";
})();
function Mh(e) {
  return e;
}
function Th(e) {
  return e.length === 0 ? Mh : e.length === 1 ? e[0] : function(n) {
    return e.reduce(function(i, r) {
      return r(i);
    }, n);
  };
}
var ga = (function() {
  function e(t) {
    t && (this._subscribe = t);
  }
  return e.prototype.lift = function(t) {
    var n = new e();
    return n.source = this, n.operator = t, n;
  }, e.prototype.subscribe = function(t, n, i) {
    var r = this, s = Ph(t) ? t : new qr(t, n, i);
    return yi(function() {
      var o = r, a = o.operator, c = o.source;
      s.add(a ? a.call(s, c) : c ? r._subscribe(s) : r._trySubscribe(s));
    }), s;
  }, e.prototype._trySubscribe = function(t) {
    try {
      return this._subscribe(t);
    } catch (n) {
      t.error(n);
    }
  }, e.prototype.forEach = function(t, n) {
    var i = this;
    return n = ya(n), new n(function(r, s) {
      var o = new qr({
        next: function(a) {
          try {
            t(a);
          } catch (c) {
            s(c), o.unsubscribe();
          }
        },
        error: s,
        complete: r
      });
      i.subscribe(o);
    });
  }, e.prototype._subscribe = function(t) {
    var n;
    return (n = this.source) === null || n === void 0 ? void 0 : n.subscribe(t);
  }, e.prototype[Eh] = function() {
    return this;
  }, e.prototype.pipe = function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    return Th(t)(this);
  }, e.prototype.toPromise = function(t) {
    var n = this;
    return t = ya(t), new t(function(i, r) {
      var s;
      n.subscribe(function(o) {
        return s = o;
      }, function(o) {
        return r(o);
      }, function() {
        return i(s);
      });
    });
  }, e.create = function(t) {
    return new e(t);
  }, e;
})();
function ya(e) {
  var t;
  return (t = e ?? wh.Promise) !== null && t !== void 0 ? t : Promise;
}
function Ch(e) {
  return e && at(e.next) && at(e.error) && at(e.complete);
}
function Ph(e) {
  return e && e instanceof Js || Ch(e) && Sl(e);
}
function Lh(e) {
  return at(e?.lift);
}
function zh(e) {
  return function(t) {
    if (Lh(t))
      return t.lift(function(n) {
        try {
          return e(n, this);
        } catch (i) {
          this.error(i);
        }
      });
    throw new TypeError("Unable to lift unknown Observable type");
  };
}
function Rh(e, t, n, i, r) {
  return new Ih(e, t, n, i, r);
}
var Ih = (function(e) {
  Ht(t, e);
  function t(n, i, r, s, o, a) {
    var c = e.call(this, n) || this;
    return c.onFinalize = o, c.shouldUnsubscribe = a, c._next = i ? function(l) {
      try {
        i(l);
      } catch (h) {
        n.error(h);
      }
    } : e.prototype._next, c._error = s ? function(l) {
      try {
        s(l);
      } catch (h) {
        n.error(h);
      } finally {
        this.unsubscribe();
      }
    } : e.prototype._error, c._complete = r ? function() {
      try {
        r();
      } catch (l) {
        n.error(l);
      } finally {
        this.unsubscribe();
      }
    } : e.prototype._complete, c;
  }
  return t.prototype.unsubscribe = function() {
    var n;
    if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
      var i = this.closed;
      e.prototype.unsubscribe.call(this), !i && ((n = this.onFinalize) === null || n === void 0 || n.call(this));
    }
  }, t;
})(Js), Oh = kl(function(e) {
  return function() {
    e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
  };
}), Un = (function(e) {
  Ht(t, e);
  function t() {
    var n = e.call(this) || this;
    return n.closed = !1, n.currentObservers = null, n.observers = [], n.isStopped = !1, n.hasError = !1, n.thrownError = null, n;
  }
  return t.prototype.lift = function(n) {
    var i = new ba(this, this);
    return i.operator = n, i;
  }, t.prototype._throwIfClosed = function() {
    if (this.closed)
      throw new Oh();
  }, t.prototype.next = function(n) {
    var i = this;
    yi(function() {
      var r, s;
      if (i._throwIfClosed(), !i.isStopped) {
        i.currentObservers || (i.currentObservers = Array.from(i.observers));
        try {
          for (var o = _i(i.currentObservers), a = o.next(); !a.done; a = o.next()) {
            var c = a.value;
            c.next(n);
          }
        } catch (l) {
          r = { error: l };
        } finally {
          try {
            a && !a.done && (s = o.return) && s.call(o);
          } finally {
            if (r) throw r.error;
          }
        }
      }
    });
  }, t.prototype.error = function(n) {
    var i = this;
    yi(function() {
      if (i._throwIfClosed(), !i.isStopped) {
        i.hasError = i.isStopped = !0, i.thrownError = n;
        for (var r = i.observers; r.length; )
          r.shift().error(n);
      }
    });
  }, t.prototype.complete = function() {
    var n = this;
    yi(function() {
      if (n._throwIfClosed(), !n.isStopped) {
        n.isStopped = !0;
        for (var i = n.observers; i.length; )
          i.shift().complete();
      }
    });
  }, t.prototype.unsubscribe = function() {
    this.isStopped = this.closed = !0, this.observers = this.currentObservers = null;
  }, Object.defineProperty(t.prototype, "observed", {
    get: function() {
      var n;
      return ((n = this.observers) === null || n === void 0 ? void 0 : n.length) > 0;
    },
    enumerable: !1,
    configurable: !0
  }), t.prototype._trySubscribe = function(n) {
    return this._throwIfClosed(), e.prototype._trySubscribe.call(this, n);
  }, t.prototype._subscribe = function(n) {
    return this._throwIfClosed(), this._checkFinalizedStatuses(n), this._innerSubscribe(n);
  }, t.prototype._innerSubscribe = function(n) {
    var i = this, r = this, s = r.hasError, o = r.isStopped, a = r.observers;
    return s || o ? Al : (this.currentObservers = null, a.push(n), new Ln(function() {
      i.currentObservers = null, Jn(a, n);
    }));
  }, t.prototype._checkFinalizedStatuses = function(n) {
    var i = this, r = i.hasError, s = i.thrownError, o = i.isStopped;
    r ? n.error(s) : o && n.complete();
  }, t.prototype.asObservable = function() {
    var n = new ga();
    return n.source = this, n;
  }, t.create = function(n, i) {
    return new ba(n, i);
  }, t;
})(ga), ba = (function(e) {
  Ht(t, e);
  function t(n, i) {
    var r = e.call(this) || this;
    return r.destination = n, r.source = i, r;
  }
  return t.prototype.next = function(n) {
    var i, r;
    (r = (i = this.destination) === null || i === void 0 ? void 0 : i.next) === null || r === void 0 || r.call(i, n);
  }, t.prototype.error = function(n) {
    var i, r;
    (r = (i = this.destination) === null || i === void 0 ? void 0 : i.error) === null || r === void 0 || r.call(i, n);
  }, t.prototype.complete = function() {
    var n, i;
    (i = (n = this.destination) === null || n === void 0 ? void 0 : n.complete) === null || i === void 0 || i.call(n);
  }, t.prototype._subscribe = function(n) {
    var i, r;
    return (r = (i = this.source) === null || i === void 0 ? void 0 : i.subscribe(n)) !== null && r !== void 0 ? r : Al;
  }, t;
})(Un), Fh = {
  now: function() {
    return Date.now();
  }
}, Nh = (function(e) {
  Ht(t, e);
  function t(n, i) {
    return e.call(this) || this;
  }
  return t.prototype.schedule = function(n, i) {
    return this;
  }, t;
})(Ln), va = {
  setInterval: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setInterval.apply(void 0, Mi([e, t], Ei(n)));
  },
  clearInterval: function(e) {
    return clearInterval(e);
  },
  delegate: void 0
}, Dh = (function(e) {
  Ht(t, e);
  function t(n, i) {
    var r = e.call(this, n, i) || this;
    return r.scheduler = n, r.work = i, r.pending = !1, r;
  }
  return t.prototype.schedule = function(n, i) {
    var r;
    if (i === void 0 && (i = 0), this.closed)
      return this;
    this.state = n;
    var s = this.id, o = this.scheduler;
    return s != null && (this.id = this.recycleAsyncId(o, s, i)), this.pending = !0, this.delay = i, this.id = (r = this.id) !== null && r !== void 0 ? r : this.requestAsyncId(o, this.id, i), this;
  }, t.prototype.requestAsyncId = function(n, i, r) {
    return r === void 0 && (r = 0), va.setInterval(n.flush.bind(n, this), r);
  }, t.prototype.recycleAsyncId = function(n, i, r) {
    if (r === void 0 && (r = 0), r != null && this.delay === r && this.pending === !1)
      return i;
    i != null && va.clearInterval(i);
  }, t.prototype.execute = function(n, i) {
    if (this.closed)
      return new Error("executing a cancelled action");
    this.pending = !1;
    var r = this._execute(n, i);
    if (r)
      return r;
    this.pending === !1 && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
  }, t.prototype._execute = function(n, i) {
    var r = !1, s;
    try {
      this.work(n);
    } catch (o) {
      r = !0, s = o || new Error("Scheduled action threw falsy error");
    }
    if (r)
      return this.unsubscribe(), s;
  }, t.prototype.unsubscribe = function() {
    if (!this.closed) {
      var n = this, i = n.id, r = n.scheduler, s = r.actions;
      this.work = this.state = this.scheduler = null, this.pending = !1, Jn(s, this), i != null && (this.id = this.recycleAsyncId(r, i, null)), this.delay = null, e.prototype.unsubscribe.call(this);
    }
  }, t;
})(Nh), wa = (function() {
  function e(t, n) {
    n === void 0 && (n = e.now), this.schedulerActionCtor = t, this.now = n;
  }
  return e.prototype.schedule = function(t, n, i) {
    return n === void 0 && (n = 0), new this.schedulerActionCtor(this, t).schedule(i, n);
  }, e.now = Fh.now, e;
})(), jh = (function(e) {
  Ht(t, e);
  function t(n, i) {
    i === void 0 && (i = wa.now);
    var r = e.call(this, n, i) || this;
    return r.actions = [], r._active = !1, r;
  }
  return t.prototype.flush = function(n) {
    var i = this.actions;
    if (this._active) {
      i.push(n);
      return;
    }
    var r;
    this._active = !0;
    do
      if (r = n.execute(n.state, n.delay))
        break;
    while (n = i.shift());
    if (this._active = !1, r) {
      for (; n = i.shift(); )
        n.unsubscribe();
      throw r;
    }
  }, t;
})(wa), Bh = new jh(Dh);
function Gh(e) {
  return e && at(e.schedule);
}
function Uh(e) {
  return e[e.length - 1];
}
function Hh(e) {
  return Gh(Uh(e)) ? e.pop() : void 0;
}
function xa(e, t, n, i, r) {
  i === void 0 && (i = 0), r === void 0 && (r = !1);
  var s = t.schedule(function() {
    n(), r ? e.add(this.schedule(null, i)) : this.unsubscribe();
  }, i);
  if (e.add(s), !r)
    return s;
}
function Yh(e) {
  for (var t, n, i = [], r = 1; r < arguments.length; r++)
    i[r - 1] = arguments[r];
  var s = (t = Hh(i)) !== null && t !== void 0 ? t : Bh, o = (n = i[0]) !== null && n !== void 0 ? n : null, a = i[1] || 1 / 0;
  return zh(function(c, l) {
    var h = [], f = !1, d = function(w) {
      var p = w.buffer, b = w.subs;
      b.unsubscribe(), Jn(h, w), l.next(p), f && g();
    }, g = function() {
      if (h) {
        var w = new Ln();
        l.add(w);
        var p = [], b = {
          buffer: p,
          subs: w
        };
        h.push(b), xa(w, s, function() {
          return d(b);
        }, e);
      }
    };
    o !== null && o >= 0 ? xa(l, s, g, o, !0) : f = !0, g();
    var y = Rh(l, function(w) {
      var p, b, v = h.slice();
      try {
        for (var x = _i(v), S = x.next(); !S.done; S = x.next()) {
          var k = S.value, L = k.buffer;
          L.push(w), a <= L.length && d(k);
        }
      } catch (U) {
        p = { error: U };
      } finally {
        try {
          S && !S.done && (b = x.return) && b.call(x);
        } finally {
          if (p) throw p.error;
        }
      }
    }, function() {
      for (; h?.length; )
        l.next(h.shift().buffer);
      y?.unsubscribe(), l.complete(), l.unsubscribe();
    }, void 0, function() {
      return h = null;
    });
    c.subscribe(y);
  });
}
class Wh {
  /**
   * @param {FaceAnalysisResult} faceResult - Face detection result from MediaPipe
   * @param {number} timestamp - Current timestamp in milliseconds
   * @returns {Promise<AnalyzerEvent|null>} - Analyzer event or null if no event
   */
  async analyze(t, n) {
    throw new Error("analyze() must be implemented by subclass");
  }
  /**
   * Get the unique identifier for this analyzer
   * @returns {string}
   */
  getId() {
    throw new Error("getId() must be implemented by subclass");
  }
  /**
   * Check if the analyzer is enabled
   * @returns {boolean}
   */
  isEnabled() {
    throw new Error("isEnabled() must be implemented by subclass");
  }
  /**
   * Enable or disable the analyzer
   * @param {boolean} enabled
   */
  setEnabled(t) {
    throw new Error("setEnabled() must be implemented by subclass");
  }
}
class tn extends Wh {
  /**
   * @param {string} id - Unique identifier for this analyzer
   * @param {Object} [options] - Analyzer options
   * @param {boolean} [options.enabled=true] - Whether analyzer is enabled
   * @param {number} [options.priority=50] - Default priority for events
   */
  constructor(t, n = {}) {
    super(), this.id = t, this.enabled = n.enabled !== !1, this.defaultPriority = n.priority || 50, this.eventSubject = new Un(), this.errorCount = 0, this.maxErrors = 10;
  }
  /**
   * Get the unique identifier for this analyzer
   * @returns {string}
   */
  getId() {
    return this.id;
  }
  /**
   * Check if the analyzer is enabled
   * @returns {boolean}
   */
  isEnabled() {
    return this.enabled;
  }
  /**
   * Enable or disable the analyzer
   * @param {boolean} enabled
   */
  setEnabled(t) {
    this.enabled = t;
  }
  /**
   * Get the event stream as an Observable
   * @returns {import('rxjs').Observable}
   */
  getEventStream() {
    return this.eventSubject.asObservable();
  }
  /**
   * Emit an analyzer event
   * @param {import('../../types/analyzer.js').AnalyzerEvent} event
   */
  emitEvent(t) {
    if (!this.enabled) return;
    const n = {
      ...t,
      analyzerId: this.id,
      timestamp: t.timestamp || Date.now(),
      priority: t.priority || this.defaultPriority
    };
    try {
      this.eventSubject.next(n), this.errorCount = 0;
    } catch (i) {
      console.error(`[${this.id}] Error emitting event:`, i), this.handleError(i);
    }
  }
  /**
   * Analyze face result and emit events
   * Must be implemented by subclasses
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async analyze(t, n) {
    if (this.enabled)
      try {
        await this.process(t, n);
      } catch (i) {
        this.handleError(i);
      }
  }
  /**
   * Process face result - to be implemented by subclasses
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    throw new Error("process() must be implemented by subclass");
  }
  /**
   * Handle errors gracefully
   * @param {Error} error
   */
  handleError(t) {
    this.errorCount++, console.error(`[${this.id}] Error (${this.errorCount}/${this.maxErrors}):`, t), this.errorCount >= this.maxErrors && (console.warn(`[${this.id}] Too many errors, disabling analyzer`), this.enabled = !1);
  }
  /**
   * Reset error count and re-enable if disabled
   */
  reset() {
    this.errorCount = 0, !this.enabled && this.errorCount === 0 && (this.enabled = !0);
  }
  /**
   * Cleanup resources
   */
  dispose() {
    this.eventSubject.complete(), this.enabled = !1;
  }
}
const _l = {
  layer0: {
    name: "Mirroring",
    description: "Base layer - gaze, pupil, breathing",
    eventTypes: ["gaze", "pupil_dilation", "breathing"]
  },
  layer1: {
    name: "Emotions",
    description: "Emotional states (1s+ sustained)",
    eventTypes: ["emotion"]
  },
  layer3: {
    name: "Meaning",
    description: "Head gesture meanings (yes, no)",
    eventTypes: ["meaning"]
  },
  layer4: {
    name: "States",
    description: "Blinking, engagement states",
    eventTypes: ["blink", "blink_state"]
  }
};
function ka() {
  return Object.keys(_l);
}
const Sr = {
  // RxJS buffer window for combining analyzer events
  timeWindowMs: 50,
  priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"],
  enableBlending: !0
}, tt = {
  // Mirroring layer: gaze, pupil, breathing, etc.
  gaze: {
    sensitivity: 4,
    centerX: 0.5,
    centerY: 0.4,
    smoothingAlpha: 0.2
  },
  breathing: {
    historyWindowMs: 15e3,
    // 15 seconds
    minHistorySize: 180,
    // ~3 seconds at 60fps
    analysisWindowSize: 600,
    // 10 seconds at 60fps
    minAnalysisSize: 60,
    // 1 second minimum
    smoothingWindow: 10,
    peakThreshold: 1e-3,
    minBreathingRate: 8,
    // BPM
    maxBreathingRate: 30
    // BPM
  }
}, Hn = {
  // Emotions layer
  emotions: {
    // EmotionAnalyzer
    neutralThreshold: 0.3,
    confidenceSmoothing: 0.7,
    maxHistorySize: 100,
    // LayeredEventSynthesizer gating
    minDurationMs: 1e3,
    minConfidence: 0.6
  }
}, xt = {
  // Meaning layer (head gestures)
  gestures: {
    // HeadGestureAnalyzer settings
    analyzer: {
      minConfidence: 0.3,
      cooldownMs: 400,
      sensitivity: 0.7,
      poseTrackingInterval: 1,
      // track pose every frame
      gestureMinDurationMs: 200
    },
    // GestureDetector thresholds
    detector: {
      verticalNod: {
        minAmplitude: 3,
        maxAmplitude: 40,
        minOscillations: 1,
        minFrequency: 0.5,
        maxFrequency: 3
      },
      horizontalShake: {
        minAmplitude: 5,
        // Increased to avoid micro-rotations
        maxAmplitude: 50,
        minOscillations: 2,
        // Require clear back-and-forth
        minFrequency: 1,
        // Must be moderately fast
        maxFrequency: 4,
        largeAmplitudeThreshold: 20,
        // for single-oscillation large shakes
        amplitudeTolerance: 0.5
        // leniency around minAmplitude
      },
      headTilt: {
        minAngle: 15,
        sustainedDurationMs: 300
      },
      upwardNod: {
        minAngle: 10,
        quick: !0
      },
      headWobble: {
        minAmplitude: 5,
        maxAmplitude: 15,
        minOscillations: 2,
        smoothness: 0.6
      }
    },
    // Gesture instance-level behavior (grouping micro-events into short/long gestures)
    instanceConfig: {
      verticalNod: {
        // Gap after last micro-event to consider the nod sequence finished.
        // Slightly higher to treat small pauses between nods as part of the same gesture.
        inactivityMs: 800,
        short: {
          maxDurationMs: 1200,
          maxMicroCount: 5
        },
        long: {
          minDurationMs: 2e3,
          minMicroCount: 6,
          maxDurationMs: 6e3
        }
      },
      horizontalShake: {
        inactivityMs: 600,
        short: {
          maxDurationMs: 800,
          maxMicroCount: 3
        },
        long: {
          minDurationMs: 2e3,
          minMicroCount: 6,
          maxDurationMs: 6e3
        }
      }
    }
  }
}, Yn = {
  // States layer: blinking / engaged / disengaged
  states: {
    // Time without face detection before entering "disengaged"
    disengagedTimeoutMs: 1e3
  },
  // Blink-specific thresholds live in BlinkAnalyzer options; see below.
  blink: {
    blinkThreshold: 0.5,
    blinkWindowMs: 6e4,
    maxHistorySize: 100
  }
};
class Xh extends tn {
  constructor(t = {}) {
    super("emotion", {
      enabled: t.enabled !== !1,
      priority: t.priority || 50
    }), this.neutralThreshold = t.neutralThreshold || Hn.emotions.neutralThreshold, this.confidenceSmoothing = t.confidenceSmoothing || Hn.emotions.confidenceSmoothing, this.maxHistorySize = t.maxHistorySize || Hn.emotions.maxHistorySize, this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0, this.emotionHistory = [], this._lastLoggedEmotion = null, this.frameThrottle = t.frameThrottle || 3, this._frameCounter = 0, this._lastEmittedEmotion = null, this._lastEmittedConfidence = -1;
  }
  /**
   * Process face result and detect emotions
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    if (!t.faceBlendshapes || !t.faceBlendshapes[0] || (this._frameCounter++, this._frameCounter % this.frameThrottle !== 0))
      return;
    const i = t.faceBlendshapes[0];
    if (!i.categories)
      return;
    const r = (he) => i.categories.find((X) => X.categoryName === he)?.score || 0, s = r("mouthSmileLeft"), o = r("mouthSmileRight"), a = r("cheekSquintLeft"), c = r("cheekSquintRight"), l = (s + o) / 2 * 0.7 + (a + c) / 2 * 0.3, h = r("browInnerUp"), f = r("mouthFrownLeft"), d = r("mouthFrownRight"), g = r("eyeLookDownLeft"), y = r("eyeLookDownRight"), w = h * 0.4 + (f + d) / 2 * 0.3 + (g + y) / 2 * 0.3, p = r("browDownLeft"), b = r("browDownRight"), v = r("eyeSquintLeft"), x = r("eyeSquintRight"), S = r("mouthPucker"), k = (p + b) / 2 * 0.5 + (v + x) / 2 * 0.3 + S * 0.2, L = r("eyeWideLeft"), U = r("eyeWideRight"), G = r("browOuterUpLeft"), Z = r("browOuterUpRight"), be = r("jawOpen"), oe = (L + U) / 2 * 0.4 + (G + Z) / 2 * 0.3 + be * 0.3, ue = [
      { name: "happy", score: l },
      { name: "sad", score: w },
      { name: "angry", score: k },
      { name: "surprised", score: oe }
    ].reduce((he, X) => X.score > he.score ? X : he);
    ue.score > this.neutralThreshold ? this.currentEmotion !== ue.name ? (this.currentEmotion = ue.name, this.emotionConfidence = ue.score, this.emotionStartTime = n) : this.emotionConfidence = this.emotionConfidence * this.confidenceSmoothing + ue.score * (1 - this.confidenceSmoothing) : (this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0), this.emotionHistory.push({
      timestamp: n,
      emotion: this.currentEmotion,
      confidence: this.emotionConfidence
    }), this.emotionHistory.length > this.maxHistorySize && this.emotionHistory.shift();
    const Te = this.currentEmotion !== this._lastEmittedEmotion, ve = Math.abs(this.emotionConfidence - this._lastEmittedConfidence) > 0.05;
    (Te || ve) && (this._lastEmittedEmotion = this.currentEmotion, this._lastEmittedConfidence = this.emotionConfidence, this.emitEvent({
      type: "emotion",
      timestamp: n,
      data: {
        emotion: this.currentEmotion,
        confidence: this.emotionConfidence,
        startTime: this.emotionStartTime,
        duration: this.emotionStartTime > 0 ? n - this.emotionStartTime : 0,
        scores: {
          happy: l,
          sad: w,
          angry: k,
          surprised: oe
        }
      },
      confidence: this.emotionConfidence,
      priority: this.defaultPriority
    })), (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.currentEmotion) && (this._lastLoggedEmotion = this.currentEmotion, q("App", "[EmotionAnalyzer] Emotion Changed:", {
      newEmotion: this.currentEmotion,
      confidence: this.emotionConfidence.toFixed(2),
      scores: {
        happy: l.toFixed(2),
        sad: w.toFixed(2),
        angry: k.toFixed(2),
        surprised: oe.toFixed(2)
      }
    }));
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0, this.emotionHistory = [], this._lastLoggedEmotion = null, this._lastEmittedEmotion = null, this._lastEmittedConfidence = -1, this._frameCounter = 0, super.reset();
  }
}
class Vh {
  constructor() {
    this.signals = {
      gazeX: 0.5,
      gazeY: 0.5,
      rawGazeX: 0.5,
      rawGazeY: 0.5,
      pupilDilation: 0.5,
      breathingPhase: 0.5,
      breathingRate: 15,
      eyelidOpenness: 0.8
    }, this.lastUpdated = performance.now();
  }
  /**
   * Batch update multiple signals
   * @param {Object} updates - Key-value pair of signals to update
   */
  update(t) {
    let n = !1;
    for (const [i, r] of Object.entries(t))
      this.signals[i] !== void 0 && this.signals[i] !== r && (this.signals[i] = r, n = !0);
    n && (this.lastUpdated = performance.now());
  }
  /**
   * Get a specific signal value
   * @param {string} key 
   * @returns {number|null}
   */
  get(t) {
    return this.signals[t] !== void 0 ? this.signals[t] : null;
  }
  /**
   * Get all current signals
   * @returns {Object}
   */
  getAll() {
    return { ...this.signals };
  }
}
const nn = new Vh();
class $h extends tn {
  constructor(t = {}) {
    super("blink", {
      enabled: t.enabled !== !1,
      priority: t.priority || 100
      // High priority - blinks are important
    }), this.blinkThreshold = t.blinkThreshold || Yn.blink.blinkThreshold, this.blinkWindowMs = t.blinkWindowMs || Yn.blink.blinkWindowMs, this.maxHistorySize = t.maxHistorySize || Yn.blink.maxHistorySize, this.isBlinking = !1, this.blinkStartTime = 0, this.blinkCount = 0, this.blinks = [], this.eyelidOpenness = 0.8, this.eyePreference = t.eyePreference || "both";
  }
  /**
   * Process face result and detect blinks
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    if (!t.faceBlendshapes || !t.faceBlendshapes[0])
      return;
    const i = t.faceBlendshapes[0];
    if (!i.categories)
      return;
    const r = i.categories.find((v) => v.categoryName === "eyeBlinkLeft")?.score || 0, s = i.categories.find((v) => v.categoryName === "eyeBlinkRight")?.score || 0;
    let o;
    this.eyePreference === "left" ? o = r : this.eyePreference === "right" ? o = s : o = (r + s) / 2;
    const a = i.categories.find((v) => v.categoryName === "eyeWideLeft")?.score || 0, c = i.categories.find((v) => v.categoryName === "eyeWideRight")?.score || 0, l = i.categories.find((v) => v.categoryName === "eyeSquintLeft")?.score || 0, h = i.categories.find((v) => v.categoryName === "eyeSquintRight")?.score || 0;
    let f, d;
    this.eyePreference === "left" ? (f = a, d = l) : this.eyePreference === "right" ? (f = c, d = h) : (f = (a + c) / 2, d = (l + h) / 2);
    const g = Math.max(0.2, Math.min(1, 0.8 - d * 0.6 + f * 0.3));
    if (Math.abs(g - this.eyelidOpenness) > 0.02 && (this.eyelidOpenness += (g - this.eyelidOpenness) * 0.08), nn.update({ eyelidOpenness: this.eyelidOpenness }), this.isBlinking, o > this.blinkThreshold && !this.isBlinking)
      this.isBlinking = !0, this.blinkStartTime = n;
    else if (o <= this.blinkThreshold && this.isBlinking) {
      this.isBlinking = !1;
      const v = n - this.blinkStartTime;
      this.blinks.push({ timestamp: n, duration: v }), this.blinkCount++, this.lastBlinkTime = n, this.emitEvent({
        type: "blink",
        timestamp: n,
        data: {
          duration: v,
          blinkCount: this.blinkCount
        },
        confidence: 1,
        priority: this.defaultPriority
      });
    }
    const w = n - this.blinkWindowMs, b = this.blinks.filter((v) => v.timestamp > w).length;
    this.emitEvent({
      type: "blink_state",
      timestamp: n,
      data: {
        isBlinking: this.isBlinking,
        blinkScore: o,
        eyelidOpenness: this.eyelidOpenness,
        blinkRatePerMin: b,
        blinkCount: this.blinkCount
      },
      confidence: 1,
      priority: this.defaultPriority
    }), this.blinks = this.blinks.filter((v) => v.timestamp > w), this.blinks.length > this.maxHistorySize && (this.blinks = this.blinks.slice(-this.maxHistorySize));
  }
  /**
   * Get current blink rate per minute
   * @returns {number}
   */
  getBlinkRate() {
    const n = Date.now() - this.blinkWindowMs;
    return this.blinks.filter((r) => r.timestamp > n).length;
  }
  /**
   * Manually trigger a blink event (for testing/debugging)
   * @param {number} [duration=300] - Blink duration in milliseconds
   */
  triggerBlink(t = 300) {
    const n = Date.now();
    this.emitEvent({
      type: "blink_state",
      timestamp: n,
      data: {
        isBlinking: !0,
        blinkScore: 1,
        eyelidOpenness: 0,
        blinkRatePerMin: this.getBlinkRate(),
        blinkCount: this.blinkCount
      },
      confidence: 1,
      priority: this.defaultPriority
    });
    const i = 50, r = Math.floor(t / i);
    let s = 0;
    const o = setInterval(() => {
      s++, s < r && this.emitEvent({
        type: "blink_state",
        timestamp: Date.now(),
        data: {
          isBlinking: !0,
          blinkScore: 1,
          eyelidOpenness: 0,
          blinkRatePerMin: this.getBlinkRate(),
          blinkCount: this.blinkCount
        },
        confidence: 1,
        priority: this.defaultPriority
      });
    }, i);
    setTimeout(() => {
      clearInterval(o);
      const a = Date.now();
      this.blinkCount++, this.lastBlinkTime = a, this.blinks.push({ timestamp: a, duration: t }), this.emitEvent({
        type: "blink",
        timestamp: a,
        data: {
          duration: t,
          blinkCount: this.blinkCount
        },
        confidence: 1,
        priority: this.defaultPriority
      }), this.emitEvent({
        type: "blink_state",
        timestamp: a,
        data: {
          isBlinking: !1,
          blinkScore: 0,
          eyelidOpenness: this.eyelidOpenness,
          blinkRatePerMin: this.getBlinkRate(),
          blinkCount: this.blinkCount
        },
        confidence: 1,
        priority: this.defaultPriority
      });
    }, t);
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.isBlinking = !1, this.blinkStartTime = 0, this.lastBlinkTime = 0, this.blinkCount = 0, this.blinks = [], this.eyelidOpenness = 0.8, super.reset();
  }
}
class qh extends tn {
  constructor(t = {}) {
    super("gaze", {
      enabled: t.enabled !== !1,
      priority: t.priority || 30
      // Lower priority - continuous tracking
    }), this.sensitivity = t.sensitivity || tt.gaze.sensitivity, this.centerX = t.centerX || tt.gaze.centerX, this.centerY = t.centerY || tt.gaze.centerY, this.smoothingAlpha = t.smoothingAlpha || tt.gaze.smoothingAlpha, this.gazeX = 0.5, this.gazeY = 0.5, this.rawGazeX = 0.5, this.rawGazeY = 0.5, this.calibrationMapping = null, this.lastLogTime = 0, this.eyePreference = t.eyePreference || "both";
  }
  /**
   * Set calibration mapping
   * @param {Object} mapping - Calibration mapping {minX, maxX, minY, maxY}
   */
  setCalibrationMapping(t) {
    this.calibrationMapping = t;
  }
  /**
   * Clear calibration mapping
   */
  clearCalibration() {
    this.calibrationMapping = null;
  }
  /**
   * Process face result and estimate gaze
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    if (!t.faceLandmarks || t.faceLandmarks.length === 0)
      return;
    const i = t.faceLandmarks[0], r = Date.now();
    if ((!this.lastLogTime || r - this.lastLogTime > this.logInterval) && (this.lastLogTime = r, i.length < 478 && console.warn("[GazeAnalyzer] Iris landmarks missing! refineLandmarks might be off.")), i[468] && i[473] && i[33] && i[133] && i[263] && i[362]) {
      const s = (i[33].x + i[133].x) / 2, o = (i[159].y + i[145].y) / 2, a = Math.max(0.01, Math.abs(i[133].x - i[33].x)), c = (i[468].x - s) / a, l = (i[468].y - o) / a, h = (i[263].x + i[362].x) / 2, f = (i[386].y + i[374].y) / 2, d = Math.max(0.01, Math.abs(i[263].x - i[362].x)), g = (i[473].x - h) / d, y = (i[473].y - f) / d;
      let w, p;
      this.eyePreference === "left" ? (w = c, p = l) : this.eyePreference === "right" ? (w = g, p = y) : (w = (c + g) / 2, p = (l + y) / 2);
      const b = 3.2;
      let v = 0.5 - w * b, x = 0.5 + p * b * 1.2;
      v = Math.max(0, Math.min(1, v)), x = Math.max(0, Math.min(1, x));
      const S = Math.abs(v - this.rawGazeX), k = Math.abs(x - this.rawGazeY), L = 0.012, U = this.smoothingAlpha || 0.08;
      S > L && (this.rawGazeX = this.rawGazeX + (v - this.rawGazeX) * U), k > L && (this.rawGazeY = this.rawGazeY + (x - this.rawGazeY) * U);
      let G = this.rawGazeX, Z = this.rawGazeY;
      if (this.calibrationMapping) {
        const Te = (this.rawGazeX - this.calibrationMapping.minX) / (this.calibrationMapping.maxX - this.calibrationMapping.minX), ve = (this.rawGazeY - this.calibrationMapping.minY) / (this.calibrationMapping.maxY - this.calibrationMapping.minY);
        G = Te, Z = ve;
      }
      const be = G * (window.innerWidth || 1920), oe = Z * (window.innerHeight || 1080);
      this.gazeX = this.gazeX + (be - this.gazeX) * this.smoothingAlpha, this.gazeY = this.gazeY + (oe - this.gazeY) * this.smoothingAlpha;
      const ee = Math.max(0, Math.min(1, G)), ue = Math.max(0, Math.min(1, Z));
      nn.update({
        gazeX: ee,
        gazeY: ue,
        rawGazeX: this.rawGazeX,
        rawGazeY: this.rawGazeY
      }), this.emitEvent({
        type: "gaze",
        timestamp: n,
        data: {
          gazeX: ee,
          gazeY: ue,
          rawGazeX: this.rawGazeX,
          rawGazeY: this.rawGazeY,
          pixelX: this.gazeX,
          pixelY: this.gazeY,
          calibrated: this.calibrationMapping !== null
        },
        confidence: 1,
        priority: this.defaultPriority
      });
    } else
      r === this.lastLogTime && console.warn("[GazeAnalyzer] Iris landmarks (468, 473) not detected.");
  }
  /**
   * Get current gaze position
   * @returns {{x: number, y: number}}
   */
  getGazePosition() {
    return { x: this.gazeX, y: this.gazeY };
  }
  /**
   * Get raw gaze position (normalized 0-1)
   * @returns {{x: number, y: number}}
   */
  getRawGazePosition() {
    return { x: this.rawGazeX, y: this.rawGazeY };
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.rawGazeX = 0.5, this.rawGazeY = 0.5, this.gazeX = 0.5, this.gazeY = 0.5, this.calibrationMapping = null, this.lastLogTime = 0, super.reset();
  }
}
class Kh {
  constructor() {
    this.initialized = !0, this.history = [], this.HISTORY_SIZE = 10;
  }
  /**
   * Initialize (no-op for geometric, but keeps API consistent)
   */
  async initialize() {
    return Promise.resolve();
  }
  /**
   * Detect pupil dilation from both eyes
   * @param {Array} faceLandmarks - 478 face landmarks
   * @param {string} eyePreference - 'left', 'right', or 'both'
   * @returns {number|null} - Estimated pupil dilation ratio (0-1)
   */
  detectPupil(t, n = "both") {
    if (!t || t.length < 478)
      return null;
    const i = this.estimateEyeDilation(t, 468, 469, 471, 470, 472), r = this.estimateEyeDilation(t, 473, 474, 476, 475, 477);
    if (i === null && r === null) return null;
    let s = 0;
    if (n === "left") {
      if (i === null) return null;
      s = i;
    } else if (n === "right") {
      if (r === null) return null;
      s = r;
    } else
      i !== null && r !== null ? s = (i + r) / 2 : s = i !== null ? i : r;
    return this.history.push(s), this.history.length > this.HISTORY_SIZE && this.history.shift(), this.history.reduce((a, c) => a + c, 0) / this.history.length;
  }
  /**
   * Estimate dilation for a single eye
   */
  estimateEyeDilation(t, n, i, r, s, o) {
    const a = t[i], c = t[r], l = t[s], h = t[o];
    if (!a || !c || !l || !h) return null;
    const f = Math.hypot(a.x - c.x, a.y - c.y), g = Math.hypot(l.x - h.x, l.y - h.y) / f;
    return 0.3 + (Math.min(1, Math.max(0.4, g)) - 0.4) / 0.6 * 0.4;
  }
}
class Jh extends tn {
  constructor(t = {}) {
    super("pupil", {
      enabled: t.enabled !== !1,
      priority: t.priority || 40
    }), this.useGeometric = t.useGeometric !== !1, this.useBlendshape = t.useBlendshape !== !1, this.baselineWindowMs = t.baselineWindowMs || 5e3, this.frameThrottle = t.frameThrottle || 2, this.maxHistorySize = t.maxHistorySize || 100, this.pupilDetector = null, this.useGeometric && (this.pupilDetector = new Kh(), this.pupilDetector.initialize().catch((n) => {
      console.error("[PupilAnalyzer] Failed to initialize pupil detector:", n);
    })), this.pupilDilation = 0.5, this.pupilHistory = [], this.baselinePupilSize = 0.5, this.pupilFrameCounter = 0, this.leftPupilDilation = 0, this.rightPupilDilation = 0, this.baselinePupilSize = 0.5, this.pupilFrameCounter = 0, this.leftPupilDilation = 0, this.rightPupilDilation = 0, this.avgPupilDilation = 0, this.eyePreference = t.eyePreference || "both";
  }
  /**
   * Process face result and detect pupil dilation
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @param {HTMLVideoElement} [videoElement] - Optional video element for geometric detection
   * @returns {Promise<void>}
   */
  async process(t, n, i = null) {
    if (!t.faceLandmarks || t.faceLandmarks.length === 0)
      return;
    const r = t.faceLandmarks[0], s = t.faceBlendshapes ? t.faceBlendshapes[0] : null;
    let o = null, a = null;
    if (this.useGeometric && this.pupilDetector && r.length >= 478 && (this.pupilFrameCounter++, this.pupilFrameCounter % this.frameThrottle === 0))
      try {
        o = this.pupilDetector.detectPupil(r, this.eyePreference);
      } catch (l) {
        console.error("[PupilAnalyzer] Error in geometric detection:", l);
      }
    this.useBlendshape && s && s.categories && (a = this.estimateFromBlendshapes(r, s));
    const c = o !== null ? o : a !== null ? a : null;
    if (c !== null) {
      this.pupilHistory.push({
        ratio: c,
        timestamp: n
      });
      const l = n - this.baselineWindowMs;
      if (this.pupilHistory = this.pupilHistory.filter((d) => d.timestamp > l), this.pupilHistory.length > 15) {
        const d = this.pupilHistory.reduce((g, y) => g + y.ratio, 0);
        this.baselinePupilSize = d / this.pupilHistory.length;
      }
      this.pupilDilation = c, this.avgPupilDilation = c, nn.update({ pupilDilation: this.pupilDilation });
      const h = this.pupilDilation > this.baselinePupilSize * 1.2, f = this.pupilDilation < this.baselinePupilSize * 0.8;
      this.emitEvent({
        type: "pupil_dilation",
        timestamp: n,
        data: {
          pupilDilation: this.pupilDilation,
          baseline: this.baselinePupilSize,
          isDilated: h,
          isConstricted: f,
          method: o !== null ? "geometric" : "blendshape"
        },
        confidence: o !== null ? 0.8 : 0.5,
        // Geometric is more confident
        priority: this.defaultPriority
      });
    }
  }
  /**
   * Estimate pupil dilation from blendshapes (fallback method)
   * @param {Array} landmarks
   * @param {Object} blendshapes
   * @returns {number|null}
   */
  estimateFromBlendshapes(t, n) {
    t[469] && t[471] && (t[469].x - t[471].x, t[469].y - t[471].y), t[474] && t[476] && (t[474].x - t[476].x, t[474].y - t[476].y);
    const i = n.categories.find((a) => a.categoryName === "eyeSquintLeft")?.score || 0, r = n.categories.find((a) => a.categoryName === "eyeSquintRight")?.score || 0, s = 50, o = Math.sin(Date.now() / 1e3) * 5;
    return this.leftPupilDilation = Math.min(100, Math.max(0, s - i * 30 + o)), this.rightPupilDilation = Math.min(100, Math.max(0, s - r * 30 + o)), this.eyePreference === "left" ? this.avgPupilDilation = this.leftPupilDilation : this.eyePreference === "right" ? this.avgPupilDilation = this.rightPupilDilation : this.avgPupilDilation = (this.leftPupilDilation + this.rightPupilDilation) / 2, 0.3 + this.avgPupilDilation / 100 * 0.4;
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.pupilDilation = 0.5, this.pupilHistory = [], this.baselinePupilSize = 0.5, this.pupilFrameCounter = 0, this.leftPupilDilation = 0, this.rightPupilDilation = 0, this.avgPupilDilation = 0, super.reset();
  }
}
class Zh extends tn {
  constructor(t = {}) {
    super("breathing", {
      enabled: t.enabled !== !1,
      priority: t.priority || 20
      // Lower priority - subtle effect
    }), this.historyWindowMs = t.historyWindowMs || tt.breathing.historyWindowMs, this.minHistorySize = t.minHistorySize || tt.breathing.minHistorySize, this.analysisWindowSize = t.analysisWindowSize || tt.breathing.analysisWindowSize, this.minAnalysisSize = t.minAnalysisSize || tt.breathing.minAnalysisSize, this.smoothingWindow = t.smoothingWindow || tt.breathing.smoothingWindow, this.peakThreshold = t.peakThreshold || tt.breathing.peakThreshold, this.minBreathingRate = t.minBreathingRate || tt.breathing.minBreathingRate, this.maxBreathingRate = t.maxBreathingRate || tt.breathing.maxBreathingRate, this.breathingHistory = [], this.breathingRate = 15, this.breathingPhase = 0.5;
  }
  /**
   * Smooth signal using moving average
   * @param {Array<number>} signal
   * @param {number} windowSize
   * @returns {Array<number>}
   */
  smoothSignal(t, n) {
    const i = [];
    for (let r = 0; r < t.length; r++) {
      const s = Math.max(0, r - Math.floor(n / 2)), o = Math.min(t.length, r + Math.ceil(n / 2)), a = t.slice(s, o);
      i.push(a.reduce((c, l) => c + l, 0) / a.length);
    }
    return i;
  }
  /**
   * Detect local maxima (peaks) in signal
   * @param {Array<number>} signal
   * @param {number} threshold
   * @returns {Array<number>}
   */
  detectPeaks(t, n) {
    const i = [];
    for (let r = 1; r < t.length - 1; r++)
      t[r] > t[r - 1] && t[r] > t[r + 1] && t[r] - Math.min(t[r - 1], t[r + 1]) > n && i.push(r);
    return i;
  }
  /**
   * Process face result and estimate breathing
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    if (!t.faceLandmarks || t.faceLandmarks.length < 2)
      return;
    const i = t.faceLandmarks[0][1]?.y;
    if (i === void 0)
      return;
    this.breathingHistory.push({
      y: i,
      timestamp: n
    });
    const r = n - this.historyWindowMs;
    if (this.breathingHistory = this.breathingHistory.filter((c) => c.timestamp > r), this.breathingHistory.length < this.minHistorySize)
      return;
    const s = this.breathingHistory.map((c) => c.y), o = this.smoothSignal(s, this.smoothingWindow), a = this.detectPeaks(o, this.peakThreshold);
    if (a.length >= 2) {
      const c = [];
      for (let f = 1; f < a.length; f++) {
        const d = this.breathingHistory[a[f]].timestamp - this.breathingHistory[a[f - 1]].timestamp;
        c.push(d);
      }
      const h = 6e4 / (c.reduce((f, d) => f + d, 0) / c.length);
      this.breathingRate = Math.round(
        Math.max(this.minBreathingRate, Math.min(this.maxBreathingRate, h))
      );
    }
    if (o && o.length > 0) {
      const c = o.slice(-this.analysisWindowSize);
      if (c.length < this.minAnalysisSize)
        return;
      let l = 0, h = 0, f = 0, d = 0;
      const g = c.length;
      for (let k = 0; k < g; k++)
        l += k, h += c[k], f += k * c[k], d += k * k;
      const y = (g * f - l * h) / (g * d - l * l), w = (h - y * l) / g, p = c.map((k, L) => k - (y * L + w)), b = p[p.length - 1], v = Math.min(...p), S = Math.max(...p) - v;
      if (S > 1e-3) {
        let k = (b - v) / S;
        this.breathingPhase = 1 - k;
      } else
        this.breathingPhase = 0.5;
    }
    nn.update({
      breathingPhase: this.breathingPhase,
      breathingRate: this.breathingRate
    }), this.emitEvent({
      type: "breathing",
      timestamp: n,
      data: {
        breathingRate: this.breathingRate,
        breathingPhase: this.breathingPhase,
        hasSignal: this.breathingHistory.length >= this.minHistorySize
      },
      confidence: this.breathingHistory.length >= this.minHistorySize ? 0.7 : 0.3,
      priority: this.defaultPriority
    });
  }
  /**
   * Get current breathing rate
   * @returns {number}
   */
  getBreathingRate() {
    return this.breathingRate;
  }
  /**
   * Get current breathing phase
   * @returns {number} 0-1, where 0=exhale, 1=inhale
   */
  getBreathingPhase() {
    return this.breathingPhase;
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.breathingHistory = [], this.breathingRate = 15, this.breathingPhase = 0.5, super.reset();
  }
}
class Qh extends tn {
  constructor(t = {}) {
    super("attention", {
      enabled: t.enabled !== !1,
      priority: t.priority || 35
    }), this.blinkWindowMs = t.blinkWindowMs || 6e4, this.maxHistorySize = t.maxHistorySize || 100, this.attentionScore = 100, this.tirednessScore = 0, this.stressLevel = 0, this.focusState = "Focused", this.blinkHistory = [], this.heartRate = 70;
  }
  /**
   * Process face result - required by base class
   * Note: This analyzer primarily works with aggregated data from other analyzers
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    if (!t || !t.faceLandmarks || t.faceLandmarks.length === 0) {
      this.attentionScore = Math.max(0, this.attentionScore - 0.5);
      return;
    }
  }
  /**
   * Process metrics from other analyzers
   * This analyzer aggregates data from blink, pupil, and gaze analyzers
   * @param {Object} aggregatedData - Data from other analyzers
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async processAggregated(t, n) {
    t.blinks && (this.blinkHistory = t.blinks), this.updateAttention(t, n), this.updateTiredness(n), this.updateStressLevel(t, n), this.updateFocusState(t), this.estimateHeartRate(n), this.emitEvent({
      type: "attention",
      timestamp: n,
      data: {
        attentionScore: this.attentionScore,
        tirednessScore: this.tirednessScore,
        stressLevel: this.stressLevel,
        focusState: this.focusState,
        heartRate: this.heartRate
      },
      confidence: 0.7,
      priority: this.defaultPriority
    });
  }
  /**
   * Update attention score
   * @param {Object} data
   * @param {number} timestamp
   */
  updateAttention(t, n) {
    t.focusState === "Focused" ? this.attentionScore = Math.min(100, this.attentionScore + 0.5) : this.attentionScore = Math.max(0, this.attentionScore - 1);
  }
  /**
   * Update tiredness score
   * @param {number} timestamp
   */
  updateTiredness(t) {
    const n = t - this.blinkWindowMs, i = this.blinkHistory.filter((a) => a.timestamp > n), r = i.length;
    let s = 0;
    r > 20 && (s += (r - 20) * 2);
    const o = i.filter((a) => a.duration > 300).length;
    s += o * 10, this.tirednessScore = Math.min(100, Math.max(0, s));
  }
  /**
   * Update stress level
   * @param {Object} data
   * @param {number} timestamp
   */
  updateStressLevel(t, n) {
    let i = 0;
    this.heartRate > 80 && (i += (this.heartRate - 80) * 1.5), t.avgPupilDilation !== void 0 && t.avgPupilDilation < 40 && (i += (40 - t.avgPupilDilation) * 0.8), this.attentionScore < 70 && (i += (70 - this.attentionScore) * 0.5);
    const r = n - this.blinkWindowMs, o = this.blinkHistory.filter((a) => a.timestamp > r).length;
    o > 25 && (i += (o - 25) * 1.2), this.stressLevel = Math.min(100, Math.max(0, i));
  }
  /**
   * Update focus state
   * @param {Object} data
   */
  updateFocusState(t) {
    this.attentionScore < 50 ? this.focusState = "Distracted" : this.focusState = "Focused";
  }
  /**
   * Estimate heart rate from blink rate
   * @param {number} timestamp
   */
  estimateHeartRate(t) {
    const n = t - this.blinkWindowMs, r = this.blinkHistory.filter((o) => o.timestamp > n).length;
    let s = 70;
    r > 20 ? s += (r - 20) * 1.5 : r < 10 && (s -= (10 - r) * 0.5), s += (Math.random() - 0.5) * 5, s = Math.max(50, Math.min(120, s)), this.heartRate = Math.round(s);
  }
  /**
   * Update blink history (called by orchestrator or metrics engine)
   * @param {Array} blinks
   */
  updateBlinkHistory(t) {
    this.blinkHistory = t;
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.attentionScore = 100, this.tirednessScore = 0, this.stressLevel = 0, this.focusState = "Focused", this.blinkHistory = [], this.heartRate = 70, super.reset();
  }
}
class ed {
  constructor() {
    this.previousPose = null, this.smoothingFactor = 0.3;
  }
  /**
   * Extract head pose from MediaPipe face landmarks
   * 
   * @param {Array} faceLandmarks - MediaPipe face landmarks (478 points)
   * @returns {Object} { pitch, yaw, roll, timestamp, velocity }
   */
  extractPose(t) {
    if (!t || !Array.isArray(t) || t.length < 10)
      return null;
    const n = t[1], i = t[168], r = t[10], s = t[152], o = t[234], a = t[454], c = t[33], l = t[263], h = n && i, f = r || s, d = c && l;
    if (!h || !f || !d)
      return this.previousPose ? {
        ...this.previousPose,
        timestamp: performance.now()
      } : (Math.random() < 0.1 && q("App", "[HeadPoseTracker] Missing landmarks:", {
        hasNose: !!h,
        hasVerticalRef: !!f,
        hasEyes: !!d,
        noseTip: !!n,
        noseBase: !!i,
        forehead: !!r,
        chin: !!s,
        leftEye: !!c,
        rightEye: !!l,
        landmarkCount: t.length
      }), null);
    const g = this.calculatePitch(n, r, s), y = this.calculateYaw(o, a, n, i), w = this.calculateRoll(c, l), p = {
      pitch: g,
      yaw: y,
      roll: w,
      timestamp: performance.now()
    }, b = this.smoothPose(p), v = this.calculateVelocity(b);
    return {
      ...b,
      velocity: v
    };
  }
  /**
   * Calculate pitch angle (up/down rotation)
   * Uses vertical distance between nose tip and forehead/chin
   */
  calculatePitch(t, n, i) {
    const r = t.y, s = n.y, o = i.y, a = o - s, c = (s + o) / 2, h = -((r - c) / a) * 60;
    return this.clampAngle(h);
  }
  /**
   * Calculate yaw angle (left/right rotation)
   * Uses horizontal symmetry of ears/nose, or falls back when ears unavailable
   */
  calculateYaw(t, n, i, r) {
    if (t && n) {
      const s = t.x, o = n.x, a = (s + o) / 2, c = i.x, l = Math.abs(o - s);
      if (l > 0) {
        const f = (c - a) / l * 90;
        return this.clampAngle(f);
      }
    }
    return 0;
  }
  /**
   * Calculate roll angle (side tilt)
   * Uses angle of line between eyes
   */
  calculateRoll(t, n) {
    const i = n.x - t.x, r = n.y - t.y, s = Math.atan2(r, i) * (180 / Math.PI);
    return this.clampAngle(s);
  }
  /**
   * Apply low-pass filter to reduce jitter
   */
  smoothPose(t) {
    if (!this.previousPose)
      return this.previousPose = t, t;
    const n = this.smoothingFactor, i = {
      pitch: this.previousPose.pitch + n * (t.pitch - this.previousPose.pitch),
      yaw: this.previousPose.yaw + n * (t.yaw - this.previousPose.yaw),
      roll: this.previousPose.roll + n * (t.roll - this.previousPose.roll),
      timestamp: t.timestamp
    };
    return this.previousPose = i, i;
  }
  /**
   * Calculate angular velocity (how fast head is moving)
   */
  calculateVelocity(t) {
    if (!this.previousPose)
      return { pitch: 0, yaw: 0, roll: 0 };
    const n = (t.timestamp - this.previousPose.timestamp) / 1e3;
    return n === 0 ? { pitch: 0, yaw: 0, roll: 0 } : {
      pitch: (t.pitch - this.previousPose.pitch) / n,
      yaw: (t.yaw - this.previousPose.yaw) / n,
      roll: (t.roll - this.previousPose.roll) / n
    };
  }
  /**
   * Clamp angle to -180 to +180 range
   */
  clampAngle(t) {
    for (; t > 180; ) t -= 360;
    for (; t < -180; ) t += 360;
    return t;
  }
  /**
   * Reset tracker state
   */
  reset() {
    this.previousPose = null;
  }
}
class td {
  constructor(t = 60) {
    this.maxSize = t, this.data = [], this.head = 0;
  }
  /**
   * Add new pose to buffer
   */
  add(t) {
    this.data.length < this.maxSize ? this.data.push(t) : (this.data[this.head] = t, this.head = (this.head + 1) % this.maxSize);
  }
  /**
   * Get all data in chronological order
   */
  getAll() {
    return this.data.length < this.maxSize ? [...this.data] : [
      ...this.data.slice(this.head),
      ...this.data.slice(0, this.head)
    ];
  }
  /**
   * Get last N frames
   */
  getLast(t) {
    return this.getAll().slice(-t);
  }
  /**
   * Get frames within a time window (ms)
   */
  getWindow(t) {
    const n = this.getAll();
    if (n.length === 0) return [];
    const r = n[n.length - 1].timestamp - t;
    return n.filter((s) => s.timestamp >= r);
  }
  /**
   * Get buffer size
   */
  size() {
    return this.data.length;
  }
  /**
   * Clear buffer
   */
  clear() {
    this.data = [], this.head = 0;
  }
}
class nd {
  constructor(t = {}) {
    this.sensitivity = t.sensitivity || 0.7, this.minDuration = t.minDuration || 300, this.poseHistory = new td(90), this.lastGestureTime = 0, this.gestureCooldown = 500;
    const n = xt.gestures.detector;
    this.thresholds = {
      verticalNod: {
        minAmplitude: n.verticalNod.minAmplitude,
        maxAmplitude: n.verticalNod.maxAmplitude,
        minOscillations: n.verticalNod.minOscillations,
        minFrequency: n.verticalNod.minFrequency,
        maxFrequency: n.verticalNod.maxFrequency
      },
      horizontalShake: {
        minAmplitude: n.horizontalShake.minAmplitude,
        maxAmplitude: n.horizontalShake.maxAmplitude,
        minOscillations: n.horizontalShake.minOscillations,
        minFrequency: n.horizontalShake.minFrequency,
        maxFrequency: n.horizontalShake.maxFrequency,
        largeAmplitudeThreshold: n.horizontalShake.largeAmplitudeThreshold,
        amplitudeTolerance: n.horizontalShake.amplitudeTolerance
      },
      headTilt: {
        minAngle: n.headTilt.minAngle,
        sustainedDuration: n.headTilt.sustainedDurationMs
      },
      upwardNod: {
        minAngle: n.upwardNod.minAngle,
        quick: n.upwardNod.quick
      },
      headWobble: {
        minAmplitude: n.headWobble.minAmplitude,
        maxAmplitude: n.headWobble.maxAmplitude,
        minOscillations: n.headWobble.minOscillations,
        smoothness: n.headWobble.smoothness
      }
    };
  }
  /**
   * Process a new head pose frame
   * Returns detected gesture or null
   */
  processFrame(t) {
    if (!t || (this.poseHistory.add(t), this.poseHistory.size() < 10)) return null;
    const n = t.timestamp;
    if (n - this.lastGestureTime < this.gestureCooldown)
      return null;
    const i = this.detectUpwardNod();
    if (i)
      return this.lastGestureTime = n, i;
    const r = this.detectVerticalNod();
    if (r)
      return this.lastGestureTime = n, r;
    const s = this.detectHorizontalShake();
    if (s)
      return this.lastGestureTime = n, s;
    const o = this.detectHeadWobble();
    if (o)
      return this.lastGestureTime = n, o;
    const a = this.detectHeadTilt();
    return a ? (this.lastGestureTime = n, a) : null;
  }
  /**
   * Detect vertical nod (up-down motion)
   */
  detectVerticalNod() {
    const t = this.poseHistory.getWindow(2e3);
    if (t.length < 10)
      return null;
    const n = this.thresholds.verticalNod, i = t.map((p) => p.pitch), r = t.map((p) => p.yaw), s = Math.max(...i) - Math.min(...i), o = Math.max(...r) - Math.min(...r);
    if (s < n.minAmplitude || o > s * 0.8)
      return null;
    const a = [...i].sort((p, b) => p - b), c = a[Math.floor(a.length / 2)], l = s * 0.3, h = this.findPeaksRelative(i, c, l), f = this.findTroughsRelative(i, c, l), d = Math.min(h.length, f.length);
    if (d < n.minOscillations)
      return null;
    const g = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, y = d / g;
    if (y < n.minFrequency || y > n.maxFrequency || s > n.maxAmplitude)
      return null;
    let w = "normal";
    return y > 2 ? w = "quick" : y < 1 && (w = "slow"), {
      type: "verticalNod",
      confidence: this.calculateConfidence(s, y, d),
      speed: w,
      oscillations: d,
      amplitude: Math.round(s),
      frequency: Math.round(y * 10) / 10,
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Detect horizontal shake (left-right motion)
   */
  detectHorizontalShake() {
    const t = this.poseHistory.getWindow(2e3);
    if (t.length < 10)
      return null;
    const n = this.thresholds.horizontalShake, i = t.map((v) => v.yaw), r = t.map((v) => v.pitch), s = Math.max(...i) - Math.min(...i), o = Math.max(...r) - Math.min(...r), a = n.minAmplitude - 0.5;
    if (s < a || o > s * 0.8)
      return null;
    const c = [...i].sort((v, x) => v - x), l = c[Math.floor(c.length / 2)], h = s * 0.3, f = this.findPeaksRelative(i, l, h), d = this.findTroughsRelative(i, l, h), g = Math.min(f.length, d.length);
    if (g < n.minOscillations)
      return null;
    const y = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, w = g / y;
    if (w < n.minFrequency || w > n.maxFrequency || s > n.maxAmplitude || g < n.minOscillations && s < n.largeAmplitudeThreshold)
      return null;
    let p = "normal";
    return w > 2.5 ? p = "quick" : w < 1 && (p = "slow"), {
      type: "horizontalShake",
      confidence: this.calculateConfidence(s, w, g),
      speed: p,
      oscillations: g,
      amplitude: Math.round(s),
      frequency: Math.round(w * 10) / 10,
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Detect head tilt to side
   */
  detectHeadTilt() {
    const t = this.poseHistory.getWindow(1e3);
    if (t.length < 10) return null;
    const n = this.thresholds.headTilt, i = t.slice(-10).map((a) => a.roll), r = i.reduce((a, c) => a + c, 0) / i.length;
    if (Math.abs(r) < n.minAngle || this.calculateVariance(i) > 20) return null;
    const o = r > 0 ? "right" : "left";
    return {
      type: "headTilt",
      confidence: Math.min(0.95, Math.abs(r) / 30),
      direction: o,
      angle: Math.round(Math.abs(r)),
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Detect upward nod (single quick upward motion)
   */
  detectUpwardNod() {
    const t = this.poseHistory.getWindow(800);
    if (t.length < 8) return null;
    const n = this.thresholds.upwardNod, i = t.map((h) => h.pitch), r = t.map((h) => h.velocity.pitch), s = Math.max(...r), o = Math.min(...i), c = Math.max(...i) - o;
    return c < n.minAngle || s < 30 || this.findPeaks(i, n.minAngle).length > 1 ? null : {
      type: "upwardNod",
      confidence: Math.min(0.9, c / 20),
      amplitude: Math.round(c),
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Detect head wobble (South Asian gesture)
   */
  detectHeadWobble() {
    const t = this.poseHistory.getWindow(1500);
    if (t.length < 20) return null;
    const n = this.thresholds.headWobble, i = t.map((g) => g.roll), r = t.map((g) => g.yaw), s = Math.max(...i) - Math.min(...i);
    if (Math.max(...r) - Math.min(...r) >= s * 0.7)
      return null;
    const a = this.countZeroCrossings(i);
    if (a < n.minOscillations * 2) return null;
    const c = Math.max(...i) - Math.min(...i);
    if (c < n.minAmplitude || c > n.maxAmplitude)
      return null;
    const l = this.calculateSmoothness(i);
    if (l < n.smoothness) return null;
    const h = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, d = a / (2 * h) > 2 ? "fast" : "slow";
    return {
      type: "headWobble",
      confidence: l,
      speed: d,
      oscillations: Math.floor(a / 2),
      amplitude: Math.round(c),
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Find peaks in signal (local maxima) using relative threshold
   */
  findPeaks(t, n) {
    const i = [];
    for (let r = 1; r < t.length - 1; r++)
      t[r] > t[r - 1] && t[r] > t[r + 1] && t[r] > n && i.push(r);
    return i;
  }
  /**
   * Find peaks using relative threshold (above baseline)
   */
  findPeaksRelative(t, n, i) {
    const r = [];
    for (let s = 1; s < t.length - 1; s++)
      t[s] > t[s - 1] && t[s] > t[s + 1] && t[s] > n + i && r.push(s);
    return r;
  }
  /**
   * Find troughs in signal (local minima) using relative threshold
   */
  findTroughs(t, n) {
    const i = [];
    for (let r = 1; r < t.length - 1; r++)
      t[r] < t[r - 1] && t[r] < t[r + 1] && t[r] < -n && i.push(r);
    return i;
  }
  /**
   * Find troughs using relative threshold (below baseline)
   */
  findTroughsRelative(t, n, i) {
    const r = [];
    for (let s = 1; s < t.length - 1; s++)
      t[s] < t[s - 1] && t[s] < t[s + 1] && t[s] < n - i && r.push(s);
    return r;
  }
  /**
   * Count zero crossings (sign changes)
   */
  countZeroCrossings(t) {
    let n = 0;
    for (let i = 1; i < t.length; i++)
      (t[i - 1] < 0 && t[i] >= 0 || t[i - 1] >= 0 && t[i] < 0) && n++;
    return n;
  }
  /**
   * Calculate smoothness (inverse of jerkiness)
   * Returns 0-1 where 1 is very smooth
   */
  calculateSmoothness(t) {
    if (t.length < 3) return 0;
    const n = [];
    for (let r = 1; r < t.length - 1; r++) {
      const s = t[r + 1] - 2 * t[r] + t[r - 1];
      n.push(Math.abs(s));
    }
    const i = n.reduce((r, s) => r + s, 0) / n.length;
    return Math.max(0, Math.min(1, 1 - i / 10));
  }
  /**
   * Calculate variance of values
   */
  calculateVariance(t) {
    const n = t.reduce((r, s) => r + s, 0) / t.length;
    return t.map((r) => Math.pow(r - n, 2)).reduce((r, s) => r + s, 0) / t.length;
  }
  /**
   * Calculate confidence score
   */
  calculateConfidence(t, n, i) {
    let r = Math.min(0.9, 0.2 + t / 20 * 0.5);
    return i >= 1 && (r = Math.min(0.95, r + 0.15 * i)), n >= 0.8 && n <= 3 && (r = Math.min(0.95, r + 0.1)), i >= 1 && (r = Math.max(0.3, r)), Math.round(r * 100) / 100;
  }
  /**
   * Reset detector state
   */
  reset() {
    this.poseHistory.clear(), this.lastGestureTime = 0;
  }
}
class id {
  constructor() {
    this.observedPatterns = {
      verticalNod: { count: 0 },
      horizontalShake: { count: 0 },
      upwardNod: { count: 0 },
      headWobble: { count: 0 },
      headTilt: { count: 0 }
    }, this.manualOverride = null, this.disambiguationMode = "neutral";
  }
  /**
   * Interpret a detected gesture.
   * Returns enriched gesture with meaning(s).
   */
  interpret(t) {
    if (!t) return null;
    const n = t.type;
    return this.observedPatterns[n] && this.observedPatterns[n].count++, this.manualOverride ? this.applyManualContext(t) : this.isUnambiguous(n) ? this.getUnambiguousMeaning(t) : this.disambiguateFromObservation(t);
  }
  /**
   * Check if a gesture has consistent meaning across all cultures
   */
  isUnambiguous(t) {
    return [
      "headTilt"
      // "I don't know" - universal
    ].includes(t);
  }
  /**
   * Get meaning for gestures that don't vary by culture
   */
  getUnambiguousMeaning(t) {
    return {
      ...t,
      meaning: {
        headTilt: "uncertain"
      }[t.type] || "unknown",
      ambiguous: !1,
      culturalContext: "universal"
    };
  }
  /**
   * For ambiguous gestures, provide most likely interpretation
   * based on previously observed patterns.
   */
  disambiguateFromObservation(t) {
    const n = t.type;
    if (this.inferContext(), n === "verticalNod")
      return {
        ...t,
        meaning: "yes",
        // Most common interpretation
        alternativeMeaning: "no",
        // In Bulgarian context
        confidence: t.confidence * 0.9,
        // Slightly lower due to ambiguity
        ambiguous: !0,
        suggestedContext: this.disambiguationMode,
        note: "Interpretation based on observed patterns. May vary by culture."
      };
    if (n === "horizontalShake")
      return {
        ...t,
        meaning: "no",
        // Most common interpretation
        alternativeMeaning: "yes",
        // In Bulgarian context
        confidence: t.confidence * 0.9,
        ambiguous: !0,
        suggestedContext: this.disambiguationMode,
        note: "Interpretation based on observed patterns. May vary by culture."
      };
    if (n === "upwardNod")
      return {
        ...t,
        meaning: "greeting",
        // Western interpretation
        alternativeMeaning: "no",
        // Greek/Turkish interpretation
        confidence: t.confidence * 0.8,
        ambiguous: !0,
        suggestedContext: this.disambiguationMode,
        note: 'Could be casual greeting or "no" depending on cultural context.'
      };
    if (n === "headWobble") {
      const i = t.speed === "fast" ? "yes" : "maybe";
      return {
        ...t,
        meaning: i,
        ambiguous: !1,
        // Once wobble is detected, meaning is clear
        culturalContext: "southAsian",
        note: "South Asian head wobble detected. Speed indicates yes/maybe."
      };
    }
    return {
      ...t,
      meaning: "unknown",
      confidence: 0.5,
      ambiguous: !0
    };
  }
  /**
   * Infer most likely cultural context from observed patterns
   */
  inferContext() {
    const t = this.observedPatterns.headWobble.count, n = this.observedPatterns.upwardNod.count;
    if (t > 3) {
      this.disambiguationMode = "southAsian";
      return;
    }
    if (n > 5) {
      this.disambiguationMode = "greek";
      return;
    }
    this.disambiguationMode = "neutral";
  }
  /**
   * Apply user's manual cultural context setting
   */
  applyManualContext(t) {
    const i = {
      western: {
        verticalNod: "yes",
        horizontalShake: "no",
        upwardNod: "greeting",
        headTilt: "uncertain"
      },
      bulgarian: {
        verticalNod: "no",
        // INVERTED
        horizontalShake: "yes",
        // INVERTED
        upwardNod: "greeting",
        headTilt: "uncertain"
      },
      greek: {
        verticalNod: "yes",
        horizontalShake: "no",
        upwardNod: "no",
        // Different meaning
        headTilt: "uncertain"
      },
      southAsian: {
        verticalNod: "yes",
        horizontalShake: "no",
        headWobble: t.speed === "fast" ? "yes" : "maybe",
        headTilt: "uncertain"
      }
    }[this.manualOverride]?.[t.type];
    return {
      ...t,
      meaning: i || "unknown",
      ambiguous: !1,
      culturalContext: this.manualOverride
    };
  }
  /**
   * Allow user to explicitly set cultural context
   */
  setManualContext(t) {
    this.manualOverride = t;
  }
  /**
   * Clear manual override and return to behavioral inference
   */
  clearManualContext() {
    this.manualOverride = null;
  }
  /**
   * Get current inferred context based on observations
   */
  getInferredContext() {
    return {
      mode: this.disambiguationMode,
      manual: this.manualOverride,
      observations: {
        verticalNods: this.observedPatterns.verticalNod.count,
        horizontalShakes: this.observedPatterns.horizontalShake.count,
        upwardNods: this.observedPatterns.upwardNod.count,
        wobbles: this.observedPatterns.headWobble.count,
        tilts: this.observedPatterns.headTilt.count
      }
    };
  }
  /**
   * Reset all observations
   */
  reset() {
    this.observedPatterns = {
      verticalNod: { count: 0 },
      horizontalShake: { count: 0 },
      upwardNod: { count: 0 },
      headWobble: { count: 0 },
      headTilt: { count: 0 }
    }, this.disambiguationMode = "neutral";
  }
}
class rd extends tn {
  constructor(t = {}) {
    super("gesture", {
      enabled: t.enabled !== !1,
      priority: t.priority || 60
      // Higher than emotions (50) but lower than states (100)
    }), this.minConfidence = t.minConfidence || xt.gestures.analyzer.minConfidence, this.cooldown = t.cooldown || xt.gestures.analyzer.cooldownMs, this.sensitivity = t.sensitivity || xt.gestures.analyzer.sensitivity, this.headPoseTracker = new ed(), this.gestureDetector = new nd({
      sensitivity: this.sensitivity,
      minDuration: xt.gestures.analyzer.gestureMinDurationMs
    }), this.culturalMapper = new id(), this.lastGestureTime = 0, this.lastPoseTime = 0, this.poseTrackingInterval = xt.gestures.analyzer.poseTrackingInterval, this.frameCount = 0, this.poseExtractionCount = 0, this.poseExtractionFailures = 0, this.enabledGestures = {
      verticalNod: !0,
      horizontalShake: !0,
      headTilt: !0,
      upwardNod: !0,
      headWobble: !0
    }, this.gestureInstances = {}, q("App", "[HeadGestureAnalyzer] Initialized:", {
      enabled: this.enabled,
      priority: this.defaultPriority,
      minConfidence: this.minConfidence,
      cooldown: this.cooldown,
      sensitivity: this.sensitivity
    });
  }
  /**
   * Enable or disable a specific gesture type (e.g., 'verticalNod', 'horizontalShake')
   * Used by the Finetuning Workbench to isolate individual gestures.
   * @param {string} gestureType
   * @param {boolean} enabled
   */
  setGestureEnabled(t, n) {
    t in this.enabledGestures && (this.enabledGestures[t] = n);
  }
  /**
   * Get current enabled/disabled state for gesture types.
   * @returns {Record<string, boolean>}
   */
  getEnabledGestures() {
    return { ...this.enabledGestures };
  }
  /**
   * Process face result and detect head gestures
   * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @returns {Promise<void>}
   */
  async process(t, n) {
    if (!this.enabled)
      return;
    if (!t.faceLandmarks || !Array.isArray(t.faceLandmarks) || t.faceLandmarks.length === 0) {
      this.frameCount % 60;
      return;
    }
    const i = t.faceLandmarks[0];
    if (!(!i || !Array.isArray(i)) && (this.frameCount++, this.frameCount % this.poseTrackingInterval === 0))
      try {
        const r = n || performance.now();
        this.checkForCompletedInstances(r), this.poseExtractionCount++;
        const s = this.headPoseTracker.extractPose(i);
        if (this.currentPose = s, !s) {
          if (this.poseExtractionFailures++, this.poseExtractionCount % 60 === 0) {
            const a = (this.poseExtractionFailures / this.poseExtractionCount * 100).toFixed(1);
            a > 50 && Xr("App", "[HeadGestureAnalyzer] High pose extraction failure rate:", {
              failures: this.poseExtractionFailures,
              total: this.poseExtractionCount,
              rate: a + "%"
            });
          }
          return;
        }
        const o = this.gestureDetector.processFrame(s);
        if (!o || this.enabledGestures && this.enabledGestures[o.type] === !1)
          return;
        (o.type === "verticalNod" || o.type === "horizontalShake") && q("App", "[HeadGestureAnalyzer] Micro gesture detected:", {
          type: o.type,
          amplitude: o.amplitude,
          oscillations: o.oscillations,
          frequency: o.frequency,
          confidence: o.confidence,
          timestamp: o.timestamp
        }), this.updateGestureInstance(o, r);
      } catch (r) {
        this.handleError(r);
      }
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.headPoseTracker.reset(), this.gestureDetector.reset(), this.culturalMapper.reset(), this.lastGestureTime = 0, this.lastPoseTime = 0, this.frameCount = 0, super.reset();
  }
  /**
   * Update gesture instance state with a new micro-detection.
   * Groups multiple micro-events into a single short/long gesture instance.
   * @param {Object} micro - Micro detection from GestureDetector
   * @param {number} now - Current timestamp
   */
  updateGestureInstance(t, n) {
    const i = t.type, r = xt.gestures.instanceConfig[i];
    if (!r) {
      this.emitGestureInstance(t, {
        category: "short",
        phase: "instant",
        microCount: 1,
        durationMs: 0,
        avgInterEventMs: 0
      });
      return;
    }
    let s = this.gestureInstances[i], o = !1;
    if (!s || !s.active)
      o = !0, s = {
        active: !0,
        isLong: !1,
        emittedBegin: !1,
        type: i,
        startTime: n,
        lastTime: n,
        prevTime: n,
        microCount: 1,
        amplitudeMax: t.amplitude || 0,
        oscillationsTotal: t.oscillations || 0,
        intervalSum: 0,
        intervalCount: 0,
        confidenceMax: t.confidence || 0
      }, this.gestureInstances[i] = s;
    else {
      s.microCount += 1, s.amplitudeMax = Math.max(s.amplitudeMax, t.amplitude || 0), s.oscillationsTotal = Math.max(
        s.oscillationsTotal,
        t.oscillations || s.oscillationsTotal
      );
      const c = n - (s.prevTime || n);
      s.prevTime = n, c > 0 && (s.intervalSum += c, s.intervalCount += 1), s.lastTime = n, s.confidenceMax = Math.max(s.confidenceMax, t.confidence || 0);
    }
    const a = s.lastTime - s.startTime;
    if (!s.isLong && a >= r.long.minDurationMs && s.microCount >= r.long.minMicroCount && (s.isLong = !0, !s.emittedBegin)) {
      const c = s.intervalCount > 0 ? s.intervalSum / s.intervalCount : 0;
      this.emitGestureInstance(s, {
        category: "long",
        phase: "begin",
        microCount: s.microCount,
        durationMs: a,
        avgInterEventMs: c
      }), s.emittedBegin = !0;
    }
    o && !s.emittedBegin && (this.emitGestureInstance(s, {
      category: "short",
      phase: "begin",
      microCount: s.microCount,
      durationMs: 0,
      avgInterEventMs: 0
    }), s.emittedBegin = !0), r.long.maxDurationMs && a >= r.long.maxDurationMs && this.finalizeInstance(i, n, { forced: !0 });
  }
  /**
   * Check for gesture instances that should be completed due to inactivity.
   * @param {number} now
   */
  checkForCompletedInstances(t) {
    const n = xt.gestures.instanceConfig;
    !this.gestureInstances || !n || Object.keys(this.gestureInstances).forEach((i) => {
      const r = this.gestureInstances[i], s = n[i];
      if (!r || !r.active || !s) return;
      const o = s.inactivityMs || 300;
      t - r.lastTime >= o && this.finalizeInstance(i, t, { forced: !1 });
    });
  }
  /**
   * Finalize a gesture instance and emit appropriate short/long events.
   * @param {string} type
   * @param {number} now
   * @param {{forced: boolean}} options
   */
  finalizeInstance(t, n, { forced: i }) {
    const r = this.gestureInstances[t], s = xt.gestures.instanceConfig[t];
    if (!r || !r.active || !s) return;
    const o = r.lastTime - r.startTime, a = r.intervalCount > 0 ? r.intervalSum / r.intervalCount : 0;
    let c = "short";
    o >= s.long.minDurationMs && r.microCount >= s.long.minMicroCount && (c = "long");
    const l = r.confidenceMax || 0, h = c === "short" ? Math.min(this.minConfidence, 0.2) : this.minConfidence;
    if (l < h) {
      q("App", "[HeadGestureAnalyzer] Instance dropped (low confidence):", {
        type: t,
        category: c,
        instanceConfidence: l.toFixed(2),
        minRequired: h.toFixed(2),
        microCount: r.microCount,
        durationMs: o
      }), r.active = !1;
      return;
    }
    if (n - this.lastGestureTime < this.cooldown) {
      q("App", "[HeadGestureAnalyzer] Instance dropped (cooldown):", {
        type: t,
        category: c,
        timeSinceLast: (n - this.lastGestureTime).toFixed(0) + "ms",
        cooldown: this.cooldown + "ms"
      }), r.active = !1;
      return;
    }
    c === "short" ? this.emitGestureInstance(r, {
      category: "short",
      phase: r.emittedBegin ? "end" : "instant",
      microCount: r.microCount,
      durationMs: o,
      avgInterEventMs: a
    }) : (r.emittedBegin || this.emitGestureInstance(r, {
      category: "long",
      phase: "begin",
      microCount: r.microCount,
      durationMs: o,
      avgInterEventMs: a
    }), this.emitGestureInstance(r, {
      category: "long",
      phase: "end",
      microCount: r.microCount,
      durationMs: o,
      avgInterEventMs: a
    })), r.active = !1, this.lastGestureTime = n;
  }
  /**
   * Emit a meaning event for a completed gesture instance.
   * @param {Object} instOrMicro - gesture instance or micro event
   * @param {Object} meta - { category, phase, microCount, durationMs, avgInterEventMs }
   */
  emitGestureInstance(t, n) {
    const i = t.type, r = t.amplitudeMax || t.amplitude || 0, s = t.oscillationsTotal || t.oscillations || 0, o = t.frequency || 0, a = t.confidenceMax || t.confidence || 0, c = {
      type: i,
      amplitude: r,
      oscillations: s,
      frequency: o,
      confidence: a,
      microCount: n.microCount,
      durationMs: n.durationMs,
      avgInterEventMs: n.avgInterEventMs,
      category: n.category,
      phase: n.phase
    }, l = this.culturalMapper.interpret(c);
    if (!l || !l.meaning) {
      q("App", "[HeadGestureAnalyzer] Gesture instance has no meaning:", {
        type: i,
        category: n.category,
        phase: n.phase,
        microCount: n.microCount,
        durationMs: n.durationMs
      });
      return;
    }
    const f = {
      type: "meaning",
      timestamp: performance.now(),
      data: {
        meaning: l.meaning,
        gestureType: l.type,
        confidence: l.confidence || a,
        ambiguous: l.ambiguous || !1,
        alternativeMeaning: l.alternativeMeaning || null,
        speed: l.speed || c.speed || "normal",
        culturalContext: l.culturalContext || "neutral",
        category: n.category,
        phase: n.phase,
        microCount: n.microCount,
        durationMs: n.durationMs,
        avgInterEventMs: n.avgInterEventMs,
        gestureData: {
          amplitude: r,
          oscillations: s,
          frequency: o
        }
      },
      confidence: l.confidence || a,
      priority: this.defaultPriority
    };
    q("App", "[HeadGestureAnalyzer] Emitting meaning event:", {
      meaning: f.data.meaning,
      gestureType: f.data.gestureType,
      category: f.data.category,
      phase: f.data.phase,
      microCount: f.data.microCount,
      durationMs: f.data.durationMs,
      confidence: f.data.confidence
    }), this.emitEvent(f);
  }
  /**
   * Set manual cultural context (for user override)
   * @param {string} context - 'western' | 'bulgarian' | 'greek' | 'southAsian'
   */
  setCulturalContext(t) {
    this.culturalMapper.setManualContext(t);
  }
  /**
   * Clear manual cultural context (return to behavioral inference)
   */
  clearCulturalContext() {
    this.culturalMapper.clearManualContext();
  }
  /**
   * Get current cultural context information
   * @returns {Object}
   */
  getCulturalContext() {
    return this.culturalMapper.getInferredContext();
  }
  /**
   * Manually trigger a meaning event (for testing/debugging)
   * @param {string} meaning - 'yes', 'no', 'uncertain', 'greeting', 'respect'
   */
  triggerMeaning(t) {
    if (!this.enabled)
      return;
    const n = performance.now(), r = {
      yes: "verticalNod",
      no: "horizontalShake",
      uncertain: "headTilt",
      greeting: "upwardNod",
      respect: "headBow"
    }[t] || "verticalNod";
    q("App", "[HeadGestureAnalyzer] Manual meaning trigger:", {
      meaning: t,
      gestureType: r,
      enabled: this.enabled,
      eventSubject: !!this.eventSubject
    });
    try {
      this.emitEvent({
        type: "meaning",
        timestamp: n,
        data: {
          meaning: t,
          gestureType: r,
          confidence: 1,
          // Manual trigger = full confidence
          ambiguous: !1,
          alternativeMeaning: null,
          speed: "normal",
          culturalContext: "neutral",
          gestureData: {
            manual: !0
            // Flag to indicate manual trigger
          }
        },
        confidence: 1,
        priority: this.defaultPriority
      }), q("HeadGestureAnalyzer", " Meaning event emitted successfully");
    } catch (s) {
      He("HeadGestureAnalyzer", " Error emitting meaning event:", s);
    }
  }
}
class sd {
  constructor(t = {}) {
    this.analyzers = /* @__PURE__ */ new Map(), this.options = t;
  }
  /**
   * Initialize all analyzers
   * @returns {Promise<void>}
   */
  async initialize() {
    const t = new Xh(this.options.emotion), n = new $h(this.options.blink), i = new qh(this.options.gaze), r = new Jh(this.options.pupil), s = new Zh(this.options.breathing), o = new Qh(this.options.attention), a = new rd(this.options.gesture);
    this.registerAnalyzer(t), this.registerAnalyzer(n), this.registerAnalyzer(i), this.registerAnalyzer(r), this.registerAnalyzer(s), this.registerAnalyzer(o), this.registerAnalyzer(a);
  }
  /**
   * Register an analyzer
   * @param {import('./base/Analyzer.js').Analyzer} analyzer
   */
  registerAnalyzer(t) {
    this.analyzers.set(t.getId(), t);
  }
  /**
   * Get an analyzer by ID
   * @param {string} analyzerId
   * @returns {import('./base/Analyzer.js').Analyzer|null}
   */
  getAnalyzer(t) {
    return this.analyzers.get(t) || null;
  }
  /**
   * Get all analyzers
   * @returns {Array<import('./base/Analyzer.js').Analyzer>}
   */
  getAllAnalyzers() {
    return Array.from(this.analyzers.values());
  }
  /**
   * Process face result through all analyzers
   * @param {import('../types/analyzer.js').FaceAnalysisResult} faceResult
   * @param {number} timestamp
   * @param {HTMLVideoElement} [videoElement]
   * @returns {Promise<void>}
   */
  async process(t, n, i = null) {
    const r = [];
    for (const s of this.analyzers.values())
      s.isEnabled() && (s.getId() === "pupil" ? r.push(s.analyze(t, n, i)) : r.push(s.analyze(t, n)));
    await Promise.allSettled(r);
  }
  /**
   * Enable/disable an analyzer
   * @param {string} analyzerId
   * @param {boolean} enabled
   */
  setAnalyzerEnabled(t, n) {
    const i = this.analyzers.get(t);
    i && i.setEnabled(n);
  }
  /**
   * Reset all analyzers
   */
  reset() {
    for (const t of this.analyzers.values())
      t.reset();
  }
  /**
   * Dispose of all analyzers
   */
  dispose() {
    for (const t of this.analyzers.values())
      t.dispose();
    this.analyzers.clear();
  }
}
class od {
  /**
   * @param {OrchestratorConfig} config
   */
  constructor(t = {}) {
    this.config = {
      // Use centralized defaults from layerBehaviorConfig, allow per-instance override
      timeWindow: t.timeWindow || Sr.timeWindowMs,
      priorityOrder: t.priorityOrder || Sr.priorityOrder,
      enableBlending: t.enableBlending !== !1 && Sr.enableBlending,
      maxEventAgeMs: t.maxEventAgeMs || 500
      // TTL for events to prevent backlogs
    }, this.analyzerStreams = /* @__PURE__ */ new Map(), this.combinedStream = new Un(), this.synthesizedStream = new Un(), this.subscriptions = [], this.context = null, this.layersEnabled = {}, ka().forEach((n) => {
      this.layersEnabled[n] = !0;
    }), this.filteredStream = new Un(), this.filteringSubscription = null;
  }
  /**
   * Check if an event should be allowed based on layer enablement
   * Uses dynamic layer configuration (not hardcoded)
   * @param {Object} event
   * @returns {boolean}
   */
  shouldAllowEvent(t) {
    const n = t.type;
    let i = !1, r = !1;
    for (const s of ka()) {
      const o = _l[s];
      o && o.eventTypes.includes(n) && (i = !0, this.layersEnabled[s] && (r = !0));
    }
    return i ? r : !0;
  }
  /**
   * Set layer enablement (filters events from RxJS streams)
   * @param {string} layerId - 'layer0', 'layer1', 'layer3', 'layer4'
   * @param {boolean} enabled
   */
  setLayerEnabled(t, n) {
    this.layersEnabled[t] = n;
  }
  /**
   * Register an analyzer to the orchestrator
   * @param {import('../analyzers/base/Analyzer.js').Analyzer} analyzer
   */
  registerAnalyzer(t) {
    if (this.analyzerStreams.has(t.getId())) {
      Xr("EventOrchestrator", ` Analyzer ${t.getId()} already registered`);
      return;
    }
    const n = t.getEventStream();
    this.analyzerStreams.set(t.getId(), n);
    const i = n.subscribe((r) => {
      r.type === "meaning" && q("App", "[EventOrchestrator] Received meaning event from analyzer:", {
        analyzerId: t.getId(),
        eventType: r.type,
        meaning: r.data?.meaning
      }), this.combinedStream.next(r);
    });
    this.subscriptions.push(i), q("EventOrchestrator", ` Registered analyzer: ${t.getId()}`);
  }
  /**
   * Unregister an analyzer
   * @param {string} analyzerId
   */
  unregisterAnalyzer(t) {
    if (this.analyzerStreams.get(t)) {
      const i = this.subscriptions.findIndex((r) => !0);
      i !== -1 && (this.subscriptions[i].unsubscribe(), this.subscriptions.splice(i, 1)), this.analyzerStreams.delete(t);
    }
  }
  /**
   * Set context (video element, canvas, etc.)
   * @param {Object} context
   */
  setContext(t) {
    this.context = t;
  }
  /**
   * Start orchestrating events
   * Buffers events in time windows and emits synthesized events
   */
  start() {
    this.filteringSubscription || (this.filteringSubscription = this.combinedStream.subscribe((i) => {
      i.type === "meaning" && q("App", "[EventOrchestrator] Processing meaning event in combined stream:", {
        eventType: i.type,
        meaning: i.data?.meaning,
        allowed: this.shouldAllowEvent(i)
      }), this.shouldAllowEvent(i) ? (i.type, this.filteredStream.next(i)) : i.type;
    }), this.subscriptions.push(this.filteringSubscription));
    const n = this.filteredStream.pipe(
      Yh(this.config.timeWindow)
    ).subscribe((i) => {
      if (i.length === 0) return;
      const r = performance.now(), s = i.filter((c) => {
        const l = r - c.timestamp;
        return l > this.config.maxEventAgeMs ? (Xr("EventOrchestrator", ` Dropped stale event: ${c.type} (age: ${l}ms > TTL: ${this.config.maxEventAgeMs}ms)`), !1) : !0;
      });
      if (s.length === 0) return;
      const o = s.filter((c) => c.type === "meaning");
      o.length > 0 && q("App", "[EventOrchestrator] Buffered meaning events:", {
        count: o.length,
        meanings: o.map((c) => c.data?.meaning)
      });
      const a = {
        events: s,
        timestamp: Date.now(),
        context: this.context
      };
      a.events.sort((c, l) => {
        const h = c.priority || 0;
        return (l.priority || 0) - h;
      }), o.length > 0, this.synthesizedStream.next(a);
    });
    this.subscriptions.push(n);
  }
  /**
   * Stop orchestrating events
   */
  stop() {
    this.subscriptions.forEach((t) => t.unsubscribe()), this.subscriptions = [];
  }
  /**
   * Get the synthesized event stream
   * @returns {import('rxjs').Observable<SynthesizedEvent>}
   */
  getSynthesizedStream() {
    return this.synthesizedStream.asObservable();
  }
  /**
   * Get the combined event stream (unbuffered)
   * @returns {import('rxjs').Observable<AnalyzerEvent>}
   */
  getCombinedStream() {
    return this.combinedStream.asObservable();
  }
  /**
   * Dispose of all resources
   */
  dispose() {
    this.stop(), this.combinedStream.complete(), this.synthesizedStream.complete(), this.analyzerStreams.clear();
  }
}
class ad {
  constructor(t = {}) {
    this.emotionMinDuration = t.emotionMinDuration || Hn.emotions.minDurationMs, this.emotionMinConfidence = t.emotionMinConfidence || Hn.emotions.minConfidence, this.lastFaceDetectedTime = Date.now();
  }
  /**
   * Synthesize events into layered animation parameters
   * @param {Object} synthesizedEvent - From EventOrchestrator
   * @returns {Object} Layered animation parameters
   */
  synthesize(t) {
    const { events: n, timestamp: i } = t, r = /* @__PURE__ */ new Map();
    n && n.length > 0 && n.forEach((a) => {
      const c = a.type;
      r.has(c) || r.set(c, []), r.get(c).push(a);
    });
    const s = {
      mirroring: this.getMirroringLayer(),
      emotions: this.getEmotionsLayer(r, i),
      meaning: this.getMeaningLayer(r, i)
    };
    return s.states = this.getStatesLayer(r, i, s), {
      parameters: this.combineLayers(s),
      layers: s,
      activeAnimations: this.getActiveAnimations(s),
      timestamp: i
    };
  }
  /**
   * Layer 0: Mirroring (Base)
   * Eye landmarks, pupil dilation, gaze, breathing
   * Always active - provides foundation for all other layers
   * Note: Blinking is handled in Layer 4 (States)
   */
  getMirroringLayer() {
    return {
      active: !0
      // Mirroring is always active
    };
  }
  /**
   * Layer 1: Emotions
   * Only active when consistently recorded for 1s+
   */
  getEmotionsLayer(t, n) {
    const i = {
      emotion: "neutral",
      confidence: 0,
      active: !1,
      duration: 0
    }, r = t.get("emotion") || [];
    if (r.length === 0)
      return i;
    const o = r[r.length - 1].data;
    return o && (i.emotion = o.emotion || "neutral", i.confidence = o.confidence || 0, o.startTime > 0 && (i.duration = n - o.startTime), i.active = i.confidence >= this.emotionMinConfidence && i.duration >= this.emotionMinDuration && i.emotion !== "neutral"), i;
  }
  /**
   * Layer 3: Meaning
   * Head gesture meanings (yes, no, uncertain, greeting, respect)
   */
  getMeaningLayer(t, n) {
    const i = {
      meaning: null,
      // 'yes', 'no', 'uncertain', 'greeting', 'respect', null
      gestureType: null,
      // Original gesture type
      confidence: 0,
      active: !1,
      ambiguous: !1,
      alternativeMeaning: null,
      culturalContext: "neutral",
      speed: "normal"
    }, r = t.get("meaning") || [];
    if (r.length === 0)
      return i;
    const o = r[r.length - 1].data;
    return o && (i.meaning = o.meaning, i.gestureType = o.gestureType, i.meaningPhase = o.phase || "instant", i.confidence = o.confidence || 0, i.ambiguous = o.ambiguous || !1, i.alternativeMeaning = o.alternativeMeaning, i.culturalContext = o.culturalContext || "neutral", i.speed = o.speed || "normal", i.active = i.confidence >= 0.3 && i.meaning !== null, i.active && q("App", "[LayeredEventSynthesizer] Layer 3 (Meaning) active:", {
      meaning: i.meaning,
      gestureType: i.gestureType,
      confidence: i.confidence.toFixed(2),
      speed: i.speed
    })), i;
  }
  /**
   * Layer 4: States
   * Engaged/Disengaged/Blinking states
   * - Disengaged = wandering gaze (already implemented as "bored" behavior)
   * - Engaged = no modifications (default state)
   * - Blinking = eye closure (highest priority, overrides other layers)
   */
  getStatesLayer(t, n) {
    const i = {
      state: "engaged",
      // Default
      active: !1
    }, r = t.get("blink_state") || [], s = t.get("blink") || [];
    if (r.length > 0) {
      const c = r[r.length - 1];
      i.isBlinking = c.data?.isBlinking || !1;
    } else s.length > 0 && (i.isBlinking = !1);
    if (i.isBlinking)
      return i.state = "blinking", i.active = !0, i;
    if ((t.get("gaze") || []).length > 0 || r.length > 0)
      this.lastFaceDetectedTime = n, i.state = "engaged", i.active = !1;
    else {
      const c = n - this.lastFaceDetectedTime, l = Yn.states.disengagedTimeoutMs;
      c > l ? (i.state = "disengaged", i.active = !0) : (i.state = "engaged", i.active = !1);
    }
    return i;
  }
  /**
   * Combine all layers into final animation parameters
   */
  combineLayers(t) {
    const { emotions: n, meaning: i, states: r } = t, s = {
      // Note: Continuous high-frequency signals (gaze, breathing, pupil, eyelid) 
      // have been migrated to SignalStore for imperative rAF extraction.
      // Movements (enhance mirroring)
      eyeRollX: null,
      eyeRollY: null,
      eyeRollIntensity: 0,
      // Emotions (combine with mirroring)
      emotion: n.emotion,
      emotionConfidence: n.confidence,
      emotionActive: n.active,
      emotionDuration: n.duration,
      // Meaning (Layer 3 - head gesture meanings)
      meaning: i.meaning,
      meaningAction: i.meaning,
      // Map meaning directly to action (e.g. 'reading', 'yes')
      meaningPhase: i.meaningPhase,
      meaningActive: i.active,
      meaningGestureType: i.gestureType,
      meaningConfidence: i.confidence,
      meaningAmbiguous: i.ambiguous,
      meaningAlternativeMeaning: i.alternativeMeaning,
      meaningCulturalContext: i.culturalContext,
      meaningSpeed: i.speed,
      // Derived values
      upperEyelid: 0.65,
      lowerEyelid: 0.65,
      pupilScale: 1
    };
    return n.active, r.active ? r.state === "blinking" ? (s.isBlinking = !0, s.eyelidOpenness = 0, s.upperEyelid = 0.5, s.lowerEyelid = 0.5) : r.state === "disengaged" ? (s.isDisengaged = !0, s.wanderGaze = !0, n.active || (s.emotion = "disengaged", s.emotionActive = !0, s.emotionConfidence = 1)) : (s.isDisengaged = !1, s.wanderGaze = !1) : (s.isDisengaged = !1, s.wanderGaze = !1, s.isBlinking = !1), s.isBlinking || (s.upperEyelid = 0.5, s.lowerEyelid = 0.5), s;
  }
  /**
   * Get list of active animations
   */
  getActiveAnimations(t) {
    const n = [];
    return t.mirroring.active && n.push("gaze", "pupil", "breathing"), t.states.active && t.states.state === "blinking" && n.push("blink"), t.emotions.active && n.push(`emotion:${t.emotions.emotion}`), t.meaning.active && n.push(`meaning:${t.meaning.meaning}`), t.states.active && t.states.state === "disengaged" && n.push("disengaged"), n;
  }
  /**
   * Get default layered state
   */
  getDefaultLayeredState() {
    return {
      parameters: {
        upperEyelid: 0.65,
        lowerEyelid: 0.65,
        emotion: "neutral",
        emotionConfidence: 0,
        emotionActive: !1,
        emotionDuration: 0,
        eyeRollX: null,
        eyeRollY: null,
        eyeRollIntensity: 0
      },
      layers: {
        mirroring: { active: !0 },
        emotions: { active: !1 },
        meaning: { active: !1 },
        states: { active: !1, state: "engaged", isBlinking: !1 }
      },
      activeAnimations: ["gaze", "pupil"],
      timestamp: Date.now()
    };
  }
}
let gt = null;
async function cd() {
  if (gt)
    return gt;
  try {
    const e = await fetch("/src/animations/animationConfig.json"), t = e.headers.get("content-type");
    if (!e.ok || !t?.includes("application/json"))
      return gt = bi(), gt;
    const n = await e.text();
    return n.trim().startsWith("<!") ? (gt = bi(), gt) : (gt = JSON.parse(n), gt);
  } catch {
    return typeof window < "u" && window.location.hostname === "localhost" && console.debug("[AnimationSynthesizer] Using default config (config file not available)"), gt = bi(), gt;
  }
}
function bi() {
  return {
    animations: {
      blink: {
        priority: 100,
        duration: 200,
        parameters: {
          eyelidOpenness: 0,
          upperEyelid: 0.5,
          lowerEyelid: 0.5,
          blendMode: "override"
        }
      },
      emotions: {
        neutral: {
          priority: 50,
          minConfidence: 0,
          minDuration: 0,
          parameters: {
            upperEyelid: 0.65,
            lowerEyelid: 0.65,
            pupilScale: 1,
            blendMode: "lerp"
          }
        },
        happy: {
          priority: 50,
          minConfidence: 0.6,
          minDuration: 500,
          parameters: {
            upperEyelid: 0.6,
            lowerEyelid: 0.85,
            blendMode: "lerp"
          }
        },
        sad: {
          priority: 50,
          minConfidence: 0.6,
          minDuration: 500,
          parameters: {
            upperEyelid: 0.15,
            lowerEyelid: 0.45,
            blendMode: "lerp"
          }
        },
        angry: {
          priority: 50,
          minConfidence: 0.6,
          minDuration: 500,
          parameters: {
            upperEyelid: 0.25,
            lowerEyelid: 0.7,
            blendMode: "lerp"
          }
        },
        surprised: {
          priority: 50,
          minConfidence: 0.6,
          minDuration: 500,
          parameters: {
            upperEyelid: 1,
            lowerEyelid: 0.15,
            blendMode: "lerp"
          }
        },
        bored: {
          priority: 50,
          minConfidence: 1,
          minDuration: 1e3,
          parameters: {
            upperEyelid: 0.35,
            lowerEyelid: 0.5,
            pupilScale: 1,
            blendMode: "lerp"
          }
        },
        thinking: {
          priority: 50,
          minConfidence: 0,
          minDuration: 0,
          parameters: {
            pupilScale: 1.4,
            blendMode: "multiply"
          }
        },
        focused: {
          priority: 50,
          minConfidence: 0,
          minDuration: 0,
          parameters: {
            pupilScale: 0.6,
            blendMode: "multiply"
          }
        }
      },
      gaze: {
        priority: 30,
        parameters: {
          blendMode: "override"
        }
      },
      breathing: {
        priority: 20,
        parameters: {
          blendMode: "add"
        }
      },
      pupil: {
        priority: 40,
        parameters: {
          blendMode: "multiply"
        }
      }
    },
    blending: {
      defaultMode: "lerp",
      priorityRules: ["blink", "emotion", "pupil", "gaze", "breathing"],
      blendFactors: {
        lerp: 0.3,
        add: 0.1,
        multiply: 1,
        override: 1
      }
    }
  };
}
class ld {
  /**
   * @param {import('../types/animation.js').AnimationConfig} config - Animation configuration (defaults to loaded config)
   */
  constructor(t = null) {
    t ? (this.config = t, this.validateConfig()) : (this.config = bi(), this.validateConfig(), cd().then((n) => {
      this.config = n, this.validateConfig();
    }).catch(() => {
    }));
  }
  /**
   * Validate animation configuration
   */
  validateConfig() {
    if (!this.config.animations)
      throw new Error('Animation config must have "animations" property');
    if (!this.config.blending)
      throw new Error('Animation config must have "blending" property');
  }
  /**
   * Synthesize final animation state from event synthesis result
   * @param {Object} synthesizedResult - Result from EventSynthesizer
   * @returns {AnimationState}
   */
  synthesize(t) {
    const { parameters: n, activeAnimations: i, timestamp: r } = t, s = { ...n }, o = [];
    if (n.isBlinking) {
      const a = this.config.animations.blink;
      a && o.push({
        id: "blink",
        definition: a,
        priority: a.priority || 100
      });
    }
    if (n.meaningActive && n.meaning) {
      const a = this.config.animations.meaning?.[n.meaning];
      a ? n.meaningConfidence >= (a.minConfidence || 0) ? (q("App", "[AnimationSynthesizer] Applying meaning animation:", {
        meaning: n.meaning,
        action: a.parameters?.meaningAction,
        confidence: n.meaningConfidence.toFixed(2)
      }), o.push({
        id: `meaning:${n.meaning}`,
        definition: a,
        priority: a.priority || 60
      })) : q("App", "[AnimationSynthesizer] Meaning animation skipped (confidence):", {
        meaning: n.meaning,
        confidence: n.meaningConfidence.toFixed(2),
        minRequired: a.minConfidence
      }) : q("App", "[AnimationSynthesizer] Meaning animation not found:", {
        meaning: n.meaning,
        available: Object.keys(this.config.animations.meaning || {})
      });
    }
    if (n.emotionActive && n.emotion) {
      const a = this.config.animations.emotions?.[n.emotion];
      a && n.emotionConfidence >= (a.minConfidence || 0) && o.push({
        id: `emotion:${n.emotion}`,
        definition: a,
        priority: a.priority || 50
      });
    }
    if (n.emotion === "thinking" || n.emotion === "focused") {
      const a = this.config.animations.emotions?.[n.emotion];
      a && o.push({
        id: `emotion:${n.emotion}`,
        definition: a,
        priority: a.priority || 50
      });
    }
    return o.sort((a, c) => c.priority - a.priority), o.forEach((a) => {
      if (this.applyAnimation(s, a.definition, n), a.id.startsWith("meaning:")) {
        const c = a.definition.parameters || {};
        c.meaningAction && (s.meaningAction = c.meaningAction, s.meaningActive = !0, c.blinkCount !== void 0 && (s.blinkCount = c.blinkCount), c.blinkDuration !== void 0 && (s.blinkDuration = c.blinkDuration), c.blinkInterval !== void 0 && (s.blinkInterval = c.blinkInterval), c.blinkIntensity !== void 0 && (s.blinkIntensity = c.blinkIntensity), c.pupilOffsetX !== void 0 && (s.pupilOffsetX = c.pupilOffsetX), c.pupilOffsetY !== void 0 && (s.pupilOffsetY = c.pupilOffsetY));
      }
    }), n.gazeX !== void 0 && n.gazeY !== void 0 && (s.gazeX = n.gazeX, s.gazeY = n.gazeY), n.breathingPhase !== void 0 && (s.breathingPhase = n.breathingPhase), n.pupilScale !== void 0 && (s.pupilScale = n.pupilScale), {
      parameters: s,
      activeAnimations: i,
      timestamp: r || Date.now()
    };
  }
  /**
   * Apply animation definition to parameters
   * @param {AnimationParameters} targetParams
   * @param {Object} animDef
   * @param {Object} sourceParams - Original parameters for blending
   */
  applyAnimation(t, n, i) {
    const r = n.parameters || {}, s = r.blendMode || n.blendMode || this.config.blending.defaultMode, o = this.config.blending.blendFactors?.[s] || 0.3;
    Object.keys(r).forEach((a) => {
      if (a === "blendMode") return;
      const c = t[a], l = r[a];
      if (l !== void 0)
        switch (s) {
          case "override":
            t[a] = l;
            break;
          case "lerp":
            c !== void 0 ? t[a] = c + (l - c) * o : t[a] = l;
            break;
          case "add":
            t[a] = (c || 0) + l * o;
            break;
          case "multiply":
            t[a] = (c || 1) * l;
            break;
          default:
            c !== void 0 ? t[a] = c + (l - c) * o : t[a] = l;
        }
    });
  }
  /**
   * Get animation definition by ID
   * @param {string} animationId
   * @returns {Object|null}
   */
  getAnimationDefinition(t) {
    if (this.config.animations[t])
      return this.config.animations[t];
    if (t.startsWith("meaning:")) {
      const n = t.split(":")[1];
      return this.config.animations.meaning?.[n] || null;
    }
    if (t.startsWith("emotion:")) {
      const n = t.split(":")[1];
      return this.config.animations.emotions?.[n] || null;
    }
    return null;
  }
  /**
   * Update configuration at runtime
   * @param {AnimationConfig} newConfig
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t }, this.validateConfig();
  }
}
const ud = {
  parameters: {
    gazeX: 0.5,
    gazeY: 0.5,
    isBlinking: !1,
    eyelidOpenness: 0.8,
    currentEmotion: "neutral",
    emotionConfidence: 0,
    emotionActive: !1,
    breathingPhase: 0.5,
    pupilDilation: 0.5
  },
  activeAnimations: [],
  timestamp: Date.now()
}, hd = ({
  analysisFrequency: e = 30,
  eyePreference: t = "both",
  enableMultiTrack: n = !0,
  onAnalysisFrame: i
} = {}) => {
  const [r, s] = Y(ud), [o, a] = Y(!1), [c, l] = Y(!1), [h, f] = Y(!1), [d, g] = Y([]), [y, w] = Y(!1), [p, b] = Y(null), [v, x] = Y(null), S = de(null), k = de(null), L = de(null), U = de(null), G = de(new vh({
    enabled: n,
    maxFaces: 4,
    spawnDelayMs: 2500,
    despawnDelayMs: 2e3
  }));
  Me(() => {
    G.current && (G.current.setEnabled(n), n || g([]));
  }, [n]);
  const Z = de(null), be = de(0), oe = de(performance.now()), ee = de(null), ue = de(null), Te = de(!1);
  Me(() => ((async () => {
    try {
      const m = new sd({ eyePreference: t });
      await m.initialize(), S.current = m, x(m);
      const E = new od({
        timeWindow: 50,
        priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"]
      });
      k.current = E, b(E), m.getAllAnalyzers().forEach((V) => {
        E.registerAnalyzer(V);
      }), E.start();
      const N = new ad(), z = new ld();
      L.current = N, U.current = z, E.getSynthesizedStream().subscribe((V) => {
        const ae = N.synthesize(V), R = z.synthesize(ae);
        ee.current !== null && (ee.current === "blink" ? (R.parameters.isBlinking = !0, R.parameters.eyelidOpenness = 0) : (R.parameters.emotion = ee.current, R.parameters.emotionConfidence = 1, R.parameters.emotionActive = !0)), s((I) => {
          const te = JSON.stringify(R.parameters), D = JSON.stringify(I.parameters), Ke = JSON.stringify(R.activeAnimations), dt = JSON.stringify(I.activeAnimations);
          return te !== D || Ke !== dt ? R : I;
        });
      });
    } catch (m) {
      console.error("[useVisionPipeline] Init failed:", m);
    }
  })(), () => {
    k.current?.dispose(), S.current?.dispose();
  }), []);
  const ve = Ye(async () => {
    const me = ue.current;
    if (!me || !Te.current) return;
    if (me.readyState < 2) {
      Z.current = requestAnimationFrame(ve);
      return;
    }
    const m = performance.now(), E = 1e3 / e;
    if (m - be.current < E) {
      Z.current = requestAnimationFrame(ve);
      return;
    }
    be.current = m;
    const N = performance.now(), z = gi(me, m), V = performance.now() - N;
    if (G.current) {
      G.current.recordPerformance(V), w(G.current.isThrottled);
      const ae = G.current.update(z, m);
      g(ae);
    }
    if (z?.faceLandmarks?.length > 0) {
      if (oe.current = m, a(!0), l(!0), S.current && (await S.current.process({
        faceLandmarks: z.faceLandmarks,
        faceBlendshapes: z.faceBlendshapes,
        facialTransformationMatrix: z.facialTransformationMatrix
      }, m, me), i)) {
        const R = S.current.getAnalyzer("meaning")?.currentPose;
        i(z, R);
      }
    } else
      a(!1), m - oe.current > Yn.states.disengagedTimeoutMs && l(!1);
    Z.current = requestAnimationFrame(ve);
  }, [e, i]), he = Ye(async (me) => {
    if (me) {
      ue.current = me, Te.current = !0, f(!0);
      try {
        await bh();
      } catch (m) {
        console.error("[useVisionPipeline] Failed to load FaceLandmarker:", m);
      } finally {
        f(!1);
      }
      k.current?.setContext({ videoElement: me }), ve();
    }
  }, [ve]), X = Ye(() => {
    Te.current = !1, f(!1), G.current && G.current.reset(), g([]), Z.current && (cancelAnimationFrame(Z.current), Z.current = null);
  }, []), Pe = Ye((me) => {
    ee.current = me;
  }, []), Se = {
    isBlinking: !1,
    gazeX: 0.5,
    gazeY: 0.5,
    eyelidOpenness: 0.8,
    currentEmotion: "neutral",
    emotionConfidence: 0,
    emotionActive: !1,
    breathingPhase: 0.5,
    pupilDilation: 0.5,
    rawGazeX: 0.5,
    rawGazeY: 0.5,
    ...r?.parameters || {}
  };
  return {
    animationState: r,
    metrics: Se,
    hasFace: o,
    isTracked: c,
    isModelLoading: h,
    trackedPeople: d,
    isPerformanceThrottled: y,
    start: he,
    stop: X,
    setManualEmotion: Pe,
    analyzerManager: v || S.current,
    orchestrator: p || k.current
  };
}, dd = [
  { x: 10, y: 10 },
  { x: 50, y: 10 },
  { x: 90, y: 10 },
  { x: 10, y: 50 },
  { x: 50, y: 50 },
  { x: 90, y: 50 },
  { x: 10, y: 90 },
  { x: 50, y: 90 },
  { x: 90, y: 90 }
], fd = ({ getGazeAnalyzer: e, getRawGaze: t } = {}) => {
  const [n, i] = Y(!1), [r, s] = Y(0), [o, a] = Y([]), [c, l] = Y(!1), h = Ye((g, y) => {
    const w = t?.() || { x: 0.5, y: 0.5 }, p = [...o, {
      targetX: g,
      targetY: y,
      rawX: w.x,
      rawY: w.y
    }];
    a(p), r < 8 ? s((b) => b + 1) : f(p);
  }, [o, r, t]), f = Ye((g) => {
    let y = 1 / 0, w = -1 / 0, p = 1 / 0, b = -1 / 0;
    g.forEach((L) => {
      L.rawX < y && (y = L.rawX), L.rawX > w && (w = L.rawX), L.rawY < p && (p = L.rawY), L.rawY > b && (b = L.rawY);
    });
    const v = w - y, x = b - p, S = {
      minX: y - v * 0.125,
      maxX: w + v * 0.125,
      minY: p - x * 0.125,
      maxY: b + x * 0.125
    };
    e?.()?.setCalibrationMapping?.(S), localStorage.setItem("gaze_calibration", JSON.stringify({
      mapping: S,
      windowSize: { width: window.innerWidth, height: window.innerHeight }
    })), i(!1), s(0), a([]);
  }, [e]), d = Ye(() => {
    localStorage.removeItem("gaze_calibration"), e?.()?.clearCalibration?.();
  }, [e]);
  return {
    isCalibrating: n,
    setIsCalibrating: i,
    calibrationStep: r,
    calibrationPoints: o,
    handleCalibrationClick: h,
    resetCalibration: d,
    showGazePointer: c,
    setShowGazePointer: l,
    CALIBRATION_DOTS: dd
  };
}, pd = ({
  initialIsCameraOn: e = !1,
  analysisFrequency: t = 30,
  initialEyePreference: n = "both",
  enableMultiTrack: i = !0,
  mode: r = "multi",
  onCameraChange: s,
  onAnalysisFrame: o
} = {}) => {
  const [a, c] = Y(n), l = r === "classic" ? !1 : i !== !1, [h, f] = Y(l);
  Me(() => {
    r === "classic" ? f(!1) : i !== void 0 && f(!!i);
  }, [i, r]);
  const d = hd({
    analysisFrequency: t,
    eyePreference: a,
    enableMultiTrack: h,
    onAnalysisFrame: o
  }), g = Wl({
    initialIsCameraOn: e,
    onCameraChange: s,
    onStreamReady: (p) => {
      d.start(p);
    }
  }), y = fd({
    getGazeAnalyzer: () => d.analyzerManager?.getAnalyzer("gaze"),
    getRawGaze: () => d.analyzerManager?.getAnalyzer("gaze")?.getRawGazePosition?.() || { x: 0.5, y: 0.5 }
  });
  return Me(() => {
    g.isCameraOn || d.stop();
  }, [g.isCameraOn, d.stop]), {
    // Metrics & state
    metrics: Ye(() => {
      const b = d.analyzerManager?.getAnalyzer("gaze")?.getRawGazePosition?.() || null;
      return {
        ...d.metrics,
        rawGazeX: b?.x ?? d.metrics.rawGazeX ?? 0.5,
        rawGazeY: b?.y ?? d.metrics.rawGazeY ?? 0.5
      };
    }, [d.metrics, d.analyzerManager])(),
    animationState: d.animationState,
    hasFace: d.hasFace,
    isTracked: d.isTracked,
    isModelLoading: d.isModelLoading,
    trackedPeople: d.trackedPeople,
    isPerformanceThrottled: d.isPerformanceThrottled,
    // Camera
    isCameraOn: g.isCameraOn,
    cameraStatus: g.cameraStatus,
    cameraError: g.cameraError,
    toggleCamera: g.toggleCamera,
    videoRef: g.videoRef,
    videoElement: g.videoElement,
    // Calibration
    isCalibrating: y.isCalibrating,
    setIsCalibrating: y.setIsCalibrating,
    calibrationStep: y.calibrationStep,
    calibrationPoints: y.calibrationPoints,
    handleCalibrationClick: y.handleCalibrationClick,
    resetCalibration: y.resetCalibration,
    showGazePointer: y.showGazePointer,
    setShowGazePointer: y.setShowGazePointer,
    CALIBRATION_DOTS: y.CALIBRATION_DOTS,
    // Multi-Person Spatial Modality vs Classic Single Eye
    enableMultiTrack: h,
    setEnableMultiTrack: f,
    mode: h ? "multi" : "classic",
    setMode: (p) => f(p !== "classic"),
    // Advanced
    setManualEmotion: d.setManualEmotion,
    analyzerManager: d.analyzerManager,
    orchestrator: d.orchestrator,
    eyePreference: a,
    setEyePreference: c
  };
};
function md({
  orchestrator: e,
  animationState: t,
  isCameraOn: n,
  isTracked: i,
  hasFace: r,
  enabled: s = !0
} = {}) {
  const [o, a] = Y({
    text: "Sleeping... Click the eye or camera to wake me up.",
    category: "idle",
    timestamp: Date.now()
  }), c = de(0), l = de(0), h = de(""), f = (d, g, y = 1, w = 2500) => {
    const p = Date.now();
    p < c.current && y < l.current || (c.current = p + w, l.current = y, a({ text: d, category: g, timestamp: p }));
  };
  return Me(() => {
    if (s) {
      if (!n) {
        f("Sleeping... Click the eye or camera to wake me up.", "idle", 0, 1e3);
        return;
      }
      if (n && !r) {
        f("Looking for your face in frame...", "searching", 1, 2e3);
        return;
      }
    }
  }, [n, r, s]), Me(() => {
    if (!s || !n || !i) return;
    const d = t?.parameters || {};
    if (d.meaningActive && d.meaningAction) {
      const g = d.meaningAction;
      if (g === "nod" || g === "yes") {
        f("Nod detected (affirmation)", "gesture", 3, 3500);
        return;
      }
      if (g === "shake" || g === "no") {
        f("Head shake detected (disagreement)", "gesture", 3, 3500);
        return;
      }
      if (g === "tilt" || g === "wobble" || g === "maybe") {
        f("Head tilt detected (curious / pondering)", "gesture", 3, 3500);
        return;
      }
    }
    if (d.emotionActive && d.emotion && d.emotion !== "neutral") {
      const g = d.emotion, y = Math.round((d.emotionConfidence || 0.8) * 100);
      if (g === "happy" || g === "joy") {
        f(`Smile / Warm expression detected (${y}%)`, "emotion", 2, 3e3);
        return;
      }
      if (g === "surprised" || g === "surprise") {
        f(`Surprise expression detected (${y}%)`, "emotion", 2, 3e3);
        return;
      }
      if (g === "focused" || g === "concentration") {
        f("Deep concentration & brow focus detected", "emotion", 2, 3e3);
        return;
      }
      if (g === "sad") {
        f("Somber expression noticed", "emotion", 2, 3e3);
        return;
      }
    }
    if (d.emotion === "disengaged" && d.emotionActive) {
      f("Gaze drifted away... entering resting state", "state", 2, 2500);
      return;
    }
    if (d.isBlinking) {
      f("Blink detected", "state", 1, 1200);
      return;
    }
  }, [t, s, n, i]), Me(() => {
    if (!e || !s || !n) return;
    const d = e.getSynthesizedStream().subscribe((g) => {
      if (!(!g || !i))
        if (g.layer3?.detected) {
          const y = g.layer3.gesture || g.layer3.type;
          y === "nod" || y === "yes" ? f("Nod detected (affirmation)", "gesture", 3, 3500) : y === "shake" || y === "no" ? f("Head shake detected (disagreement)", "gesture", 3, 3500) : (y === "tilt" || y === "wobble" || y === "maybe") && f("Head tilt detected (curious / pondering)", "gesture", 3, 3500);
        } else if (g.layer2?.emotion && g.layer2.emotion !== "neutral") {
          const y = g.layer2.emotion, w = Math.round((g.layer2.confidence || 0.8) * 100);
          y === "happy" || y === "joy" ? f(`Smile / Warm expression detected (${w}%)`, "emotion", 2, 3e3) : (y === "surprised" || y === "surprise") && f(`Surprise expression detected (${w}%)`, "emotion", 2, 3e3);
        } else g.layer1?.readingActive && f("Reading saccades (scanning text left-to-right)", "reading", 1, 2500);
    });
    return () => d.unsubscribe();
  }, [e, s, n, i]), Me(() => {
    if (!s || !n || !i || !r) return;
    const d = setInterval(() => {
      const g = Date.now();
      if (g < c.current) return;
      const y = nn.getAll(), { gazeX: w, gazeY: p, pupilDilation: b, breathingRate: v } = y;
      let x = "", S = "neutral";
      w < 0.35 ? (x = "Glance to the left", S = "neutral") : w > 0.65 ? (x = "Glance to the right", S = "neutral") : p < 0.35 ? (x = "Looking upward", S = "neutral") : p > 0.65 ? (x = "Looking downward", S = "neutral") : b > 0.75 ? (x = "Heightened attention (pupils expanded)", S = "neutral") : (x = `Attentive • Direct eye contact (Breathing: ~${Math.round(v || 16)} bpm)`, S = "neutral"), x && x !== h.current && (h.current = x, a({ text: x, category: S, timestamp: g }));
    }, 600);
    return () => clearInterval(d);
  }, [s, n, i, r]), o;
}
var li = { exports: {} }, On = {};
var Aa;
function gd() {
  if (Aa) return On;
  Aa = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(i, r, s) {
    var o = null;
    if (s !== void 0 && (o = "" + s), r.key !== void 0 && (o = "" + r.key), "key" in r) {
      s = {};
      for (var a in r)
        a !== "key" && (s[a] = r[a]);
    } else s = r;
    return r = s.ref, {
      $$typeof: e,
      type: i,
      key: o,
      ref: r !== void 0 ? r : null,
      props: s
    };
  }
  return On.Fragment = t, On.jsx = n, On.jsxs = n, On;
}
var Fn = {};
var Sa;
function yd() {
  return Sa || (Sa = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(m) {
      if (m == null) return null;
      if (typeof m == "function")
        return m.$$typeof === oe ? null : m.displayName || m.name || null;
      if (typeof m == "string") return m;
      switch (m) {
        case p:
          return "Fragment";
        case v:
          return "Profiler";
        case b:
          return "StrictMode";
        case L:
          return "Suspense";
        case U:
          return "SuspenseList";
        case be:
          return "Activity";
      }
      if (typeof m == "object")
        switch (typeof m.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), m.$$typeof) {
          case w:
            return "Portal";
          case S:
            return m.displayName || "Context";
          case x:
            return (m._context.displayName || "Context") + ".Consumer";
          case k:
            var E = m.render;
            return m = m.displayName, m || (m = E.displayName || E.name || "", m = m !== "" ? "ForwardRef(" + m + ")" : "ForwardRef"), m;
          case G:
            return E = m.displayName || null, E !== null ? E : e(m.type) || "Memo";
          case Z:
            E = m._payload, m = m._init;
            try {
              return e(m(E));
            } catch {
            }
        }
      return null;
    }
    function t(m) {
      return "" + m;
    }
    function n(m) {
      try {
        t(m);
        var E = !1;
      } catch {
        E = !0;
      }
      if (E) {
        E = console;
        var N = E.error, z = typeof Symbol == "function" && Symbol.toStringTag && m[Symbol.toStringTag] || m.constructor.name || "Object";
        return N.call(
          E,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          z
        ), t(m);
      }
    }
    function i(m) {
      if (m === p) return "<>";
      if (typeof m == "object" && m !== null && m.$$typeof === Z)
        return "<...>";
      try {
        var E = e(m);
        return E ? "<" + E + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function r() {
      var m = ee.A;
      return m === null ? null : m.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function o(m) {
      if (ue.call(m, "key")) {
        var E = Object.getOwnPropertyDescriptor(m, "key").get;
        if (E && E.isReactWarning) return !1;
      }
      return m.key !== void 0;
    }
    function a(m, E) {
      function N() {
        he || (he = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          E
        ));
      }
      N.isReactWarning = !0, Object.defineProperty(m, "key", {
        get: N,
        configurable: !0
      });
    }
    function c() {
      var m = e(this.type);
      return X[m] || (X[m] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), m = this.props.ref, m !== void 0 ? m : null;
    }
    function l(m, E, N, z, V, ae) {
      var R = N.ref;
      return m = {
        $$typeof: y,
        type: m,
        key: E,
        props: N,
        _owner: z
      }, (R !== void 0 ? R : null) !== null ? Object.defineProperty(m, "ref", {
        enumerable: !1,
        get: c
      }) : Object.defineProperty(m, "ref", { enumerable: !1, value: null }), m._store = {}, Object.defineProperty(m._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(m, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(m, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: V
      }), Object.defineProperty(m, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ae
      }), Object.freeze && (Object.freeze(m.props), Object.freeze(m)), m;
    }
    function h(m, E, N, z, V, ae) {
      var R = E.children;
      if (R !== void 0)
        if (z)
          if (Te(R)) {
            for (z = 0; z < R.length; z++)
              f(R[z]);
            Object.freeze && Object.freeze(R);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else f(R);
      if (ue.call(E, "key")) {
        R = e(m);
        var I = Object.keys(E).filter(function(D) {
          return D !== "key";
        });
        z = 0 < I.length ? "{key: someKey, " + I.join(": ..., ") + ": ...}" : "{key: someKey}", me[R + z] || (I = 0 < I.length ? "{" + I.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          z,
          R,
          I,
          R
        ), me[R + z] = !0);
      }
      if (R = null, N !== void 0 && (n(N), R = "" + N), o(E) && (n(E.key), R = "" + E.key), "key" in E) {
        N = {};
        for (var te in E)
          te !== "key" && (N[te] = E[te]);
      } else N = E;
      return R && a(
        N,
        typeof m == "function" ? m.displayName || m.name || "Unknown" : m
      ), l(
        m,
        R,
        N,
        r(),
        V,
        ae
      );
    }
    function f(m) {
      d(m) ? m._store && (m._store.validated = 1) : typeof m == "object" && m !== null && m.$$typeof === Z && (m._payload.status === "fulfilled" ? d(m._payload.value) && m._payload.value._store && (m._payload.value._store.validated = 1) : m._store && (m._store.validated = 1));
    }
    function d(m) {
      return typeof m == "object" && m !== null && m.$$typeof === y;
    }
    var g = ie, y = Symbol.for("react.transitional.element"), w = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), L = Symbol.for("react.suspense"), U = Symbol.for("react.suspense_list"), G = Symbol.for("react.memo"), Z = Symbol.for("react.lazy"), be = Symbol.for("react.activity"), oe = Symbol.for("react.client.reference"), ee = g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = Object.prototype.hasOwnProperty, Te = Array.isArray, ve = console.createTask ? console.createTask : function() {
      return null;
    };
    g = {
      react_stack_bottom_frame: function(m) {
        return m();
      }
    };
    var he, X = {}, Pe = g.react_stack_bottom_frame.bind(
      g,
      s
    )(), Se = ve(i(s)), me = {};
    Fn.Fragment = p, Fn.jsx = function(m, E, N) {
      var z = 1e4 > ee.recentlyCreatedOwnerStacks++;
      return h(
        m,
        E,
        N,
        !1,
        z ? Error("react-stack-top-frame") : Pe,
        z ? ve(i(m)) : Se
      );
    }, Fn.jsxs = function(m, E, N) {
      var z = 1e4 > ee.recentlyCreatedOwnerStacks++;
      return h(
        m,
        E,
        N,
        !0,
        z ? Error("react-stack-top-frame") : Pe,
        z ? ve(i(m)) : Se
      );
    };
  })()), Fn;
}
var _a;
function bd() {
  return _a || (_a = 1, process.env.NODE_ENV === "production" ? li.exports = gd() : li.exports = yd()), li.exports;
}
var u = bd();
const El = ({
  isFocused: e,
  isOpen: t = !0,
  size: n = 64,
  isCameraOn: i = !1,
  // triggers wake-up animation on camera start
  animationState: r = null,
  // Discrete animation state from synthesizer
  palette: s = null,
  // Custom palette: { stops: [...], iris: string }
  id: o = "main"
  // Unique ID to isolate gradient/clipPath across multiple instances
}) => {
  const a = r?.parameters || {}, c = a.isBlinking || !1, l = a.emotion || "neutral", h = a.emotionConfidence || 0, f = a.emotionActive || !1, [d, g] = ie.useState({ isBlinking: !1, count: 0, targetCount: 0 }), [y, w] = ie.useState({ x: 0.5, y: 0.5, active: !1 }), p = ie.useRef(null), b = ie.useRef(null), v = ie.useRef(!1), x = d.isBlinking || c, S = ie.useRef({
    isFocused: e,
    isOpen: t,
    effectiveIsBlinking: x,
    currentEmotion: l,
    emotionConfidence: h,
    emotionActive: f,
    readingGaze: y,
    isDisengaged: l === "disengaged" && f
  });
  ie.useEffect(() => {
    S.current = {
      isFocused: e,
      isOpen: t,
      effectiveIsBlinking: x,
      currentEmotion: l,
      emotionConfidence: h,
      emotionActive: f,
      readingGaze: y,
      isDisengaged: l === "disengaged" && f
    };
  });
  const k = ie.useRef(null), L = ie.useRef(null), U = ie.useRef(null), G = ie.useRef(null), Z = ie.useRef(null), be = ie.useRef(null), oe = ie.useRef(null), ee = ie.useRef({
    currentHeight: 5,
    // Starts closed
    animatedPupilScale: 1,
    smoothedPupilX: 0,
    smoothedPupilY: 0,
    smoothedOrganicMargin: 8,
    wanderTarget: { x: 0.5, y: 0.5 },
    lastWanderTime: 0
  }), ue = ie.useRef({ active: !1, startTime: 0, duration: 1800 }), Te = ie.useRef(i);
  ie.useEffect(() => {
    const m = Te.current;
    Te.current = i, !m && i && (ue.current = { active: !0, startTime: performance.now(), duration: 1800 }, ee.current.currentHeight = 5);
  }, [i]), ie.useEffect(() => {
    if (!r?.parameters) return;
    const m = r.parameters, E = m.meaningAction, N = m.meaningActive, z = m.meaningPhase;
    if (!v.current) {
      if (!N || !E || z === "end") {
        v.current || (p.current && (clearTimeout(p.current), p.current = null), g({ isBlinking: !1, count: 0, targetCount: 0 }));
        return;
      }
      if (E === "blink" || E === "quickBlink" || E === "slowBlink") {
        const V = m.blinkCount || 1, ae = m.blinkDuration || 800, R = m.blinkInterval || 300;
        v.current = !0;
        let I = 0;
        const te = () => {
          I < V && (g({ isBlinking: !0, count: I + 1, targetCount: V }), I++, p.current = setTimeout(() => {
            g((D) => ({ ...D, isBlinking: !1 })), I < V ? p.current = setTimeout(te, R) : (p.current = null, v.current = !1);
          }, ae));
        };
        te();
      } else if (E === "doubleBlink") {
        const V = m.blinkDuration || 400, ae = m.blinkInterval || 400;
        v.current = !0, g({ isBlinking: !0, count: 1, targetCount: 2 }), p.current = setTimeout(() => {
          g({ isBlinking: !1, count: 1, targetCount: 2 }), p.current = setTimeout(() => {
            g({ isBlinking: !0, count: 2, targetCount: 2 }), p.current = setTimeout(() => {
              g({ isBlinking: !1, count: 2, targetCount: 2 }), p.current = null, v.current = !1;
            }, V);
          }, ae);
        }, V);
      } else if (E === "reading") {
        const ae = m.speed || 2500;
        v.current = !0;
        let R = Date.now(), I = 0;
        const te = () => {
          const D = Date.now() - R;
          if (D >= 5e3) {
            v.current = !1, w({ x: 0.5, y: 0.5, active: !1 }), b.current = null;
            return;
          }
          const Ke = D % ae / ae, dt = 0.8 - Ke * 0.6, Yt = 0.7 + I % 3 * 0.05;
          if (w({ x: dt, y: Yt, active: !0 }), Ke < 0.02 && D > ae * 0.5) {
            const Wt = Math.floor(D / ae);
            Wt > I && (I = Wt);
          }
          b.current = requestAnimationFrame(te);
        };
        b.current = requestAnimationFrame(te);
      }
      return () => {
        v.current || (p.current && (clearTimeout(p.current), p.current = null), b.current && (cancelAnimationFrame(b.current), b.current = null, w({ x: 0.5, y: 0.5, active: !1 })));
      };
    }
  }, [r?.parameters?.meaningActive, r?.parameters?.meaningAction, r?.parameters?.meaning, r?.parameters?.meaningPhase]), ie.useEffect(() => {
    let m;
    const E = {
      neutral: { upper: 0.65, lower: 0.65, pupilScale: 1 },
      happy: { upper: 0.6, lower: 0.85 },
      sad: { upper: 0.15, lower: 0.45 },
      angry: { upper: 0.25, lower: 0.7 },
      surprised: { upper: 1, lower: 0.15 },
      thinking: { upper: 0.5, lower: 0.5, pupilScale: 1.4 },
      focused: { upper: 0.5, lower: 0.5, pupilScale: 0.6 },
      disengaged: { upper: 0.35, lower: 0.5, pupilScale: 1 }
    }, N = 15, z = 45, V = 5, ae = (R) => {
      const I = S.current, te = nn.getAll(), D = ee.current;
      I.isDisengaged && R - D.lastWanderTime > 2e3 ? (D.wanderTarget = {
        x: 0.3 + Math.random() * 0.4,
        y: 0.3 + Math.random() * 0.4
      }, D.lastWanderTime = R) : I.isDisengaged || (D.lastWanderTime = 0);
      const Ke = I.isOpen && I.isFocused && !I.effectiveIsBlinking ? 1 : 0;
      let dt = 0.5, Yt = 0.5;
      const Wt = E[I.currentEmotion] || E.neutral;
      if (I.emotionActive) {
        const Le = E.neutral;
        dt = Le.upper + (Wt.upper - Le.upper) * I.emotionConfidence, Yt = Le.lower + (Wt.lower - Le.lower) * I.emotionConfidence;
      } else Ke > 0 && (dt = ((isNaN(te.eyelidOpenness) ? 0.8 : te.eyelidOpenness) - 0.2) / 0.8, Yt = dt);
      dt = Math.max(0, Math.min(1, dt)), Yt = Math.max(0, Math.min(1, Yt));
      const Tl = (dt + Yt) / 2, Cl = N + Tl * (z - N);
      let ti;
      const zn = ue.current;
      if (zn.active) {
        const Le = performance.now() - zn.startTime, ni = Math.min(1, Le / zn.duration), Gl = 1 - Math.pow(1 - ni, 3);
        ti = V + Gl * (z - V), ni >= 1 && (zn.active = !1);
      } else
        ti = Ke > 0 ? Cl : V;
      const Pl = ti < 12 || D.currentHeight < 12, Ll = !I.emotionActive || I.currentEmotion === "neutral", zl = zn.active ? 1 : Pl ? 0.35 : Ll ? 0.04 : 0.01;
      D.currentHeight += (ti - D.currentHeight) * zl;
      const rr = D.currentHeight;
      let sr = isNaN(te.gazeX) ? 0.5 : te.gazeX, or = isNaN(te.gazeY) ? 0.5 : te.gazeY;
      I.isDisengaged && (sr = D.wanderTarget.x, or = D.wanderTarget.y), I.readingGaze.active && (sr = I.readingGaze.x, or = I.readingGaze.y);
      const Rl = (sr - 0.5) * 30, Il = (or - 0.5) * 30, Ol = rr / z, Fl = Math.max(0.3, Ol), Zs = 12, Qs = 12 * Fl, Nl = Math.max(-Zs, Math.min(Zs, Rl)), Dl = Math.max(-Qs, Math.min(Qs, Il));
      D.smoothedPupilX += (Nl - D.smoothedPupilX) * 0.08, D.smoothedPupilY += (Dl - D.smoothedPupilY) * 0.08;
      const ar = D.smoothedPupilX, cr = D.smoothedPupilY;
      let eo = Wt.pupilScale !== void 0 ? Wt.pupilScale : 1;
      const jl = 0.7 + (isNaN(te.pupilDilation) ? 0.5 : te.pupilDilation) * 0.6;
      eo *= jl, I.effectiveIsBlinking || (D.animatedPupilScale += (eo - D.animatedPupilScale) * 0.03);
      const Bl = D.animatedPupilScale, to = te.breathingRate / 60 * 2 * Math.PI;
      let lr;
      te.breathingPhase !== null && te.breathingPhase !== void 0 ? lr = 8 + (te.breathingPhase - 0.5) * 2 * 0.5 : lr = 8 + Math.sin(R / 1e3 * to) * 0.5, D.smoothedOrganicMargin += (lr - D.smoothedOrganicMargin) * 0.04;
      const no = Math.max(0, rr - D.smoothedOrganicMargin);
      if (k.current && k.current.setAttribute("ry", rr), L.current && (L.current.setAttribute("ry", no), L.current.setAttribute("opacity", Ke)), oe.current && oe.current.setAttribute("ry", no), U.current && (U.current.setAttribute("cx", 50 + ar), U.current.setAttribute("cy", 50 + cr), U.current.setAttribute("opacity", Ke)), G.current) {
        G.current.setAttribute("cx", 50 + ar), G.current.setAttribute("cy", 50 + cr);
        let Le = Bl;
        if (!I.effectiveIsBlinking) {
          const ni = 1 + Math.sin(R / 1e3 * to * 1.5) * 0.02;
          Le *= ni;
        }
        G.current.setAttribute("r", 8 * Le), G.current.setAttribute("opacity", Ke);
      }
      if (Z.current && (Z.current.setAttribute("cx", 45 + ar * 0.5), Z.current.setAttribute("cy", 45 + cr * 0.5), Z.current.setAttribute("opacity", Ke * 0.9)), be.current) {
        const Le = !I.isFocused || I.effectiveIsBlinking || !I.isOpen;
        be.current.setAttribute("opacity", Le ? 1 - Ke : 0);
      }
      if (!I.isOpen && !ue.current.active) {
        const Le = 5 + Math.abs(Math.sin(R / 4e3 * Math.PI)) * 3;
        k.current && k.current.setAttribute("ry", Le);
      }
      m = requestAnimationFrame(ae);
    };
    return m = requestAnimationFrame(ae), () => cancelAnimationFrame(m);
  }, []);
  const ve = Math.max(0, -3), he = s?.stops || ["#a855f7", "#7c3aed", "#6366f1"], X = s?.iris || "#7c3aed", Pe = `eyeGradient-${o}`, Se = `eyeClip-${o}`, me = `glow-${o}`;
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      width: n,
      height: n,
      viewBox: "0 0 100 100",
      overflow: "visible",
      className: "transition-all duration-300",
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsxs("radialGradient", { id: Pe, cx: "50%", cy: "50%", r: "50%", children: [
            /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: he[0] }),
            /* @__PURE__ */ u.jsx("stop", { offset: "50%", stopColor: he[1] }),
            /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: he[2] })
          ] }),
          /* @__PURE__ */ u.jsxs("filter", { id: me, x: "-40%", y: "-200%", width: "180%", height: "500%", children: [
            /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "2", result: "coloredBlur" }),
            /* @__PURE__ */ u.jsxs("feMerge", { children: [
              /* @__PURE__ */ u.jsx("feMergeNode", { in: "coloredBlur" }),
              /* @__PURE__ */ u.jsx("feMergeNode", { in: "SourceGraphic" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("clipPath", { id: Se, children: /* @__PURE__ */ u.jsx(
            "ellipse",
            {
              ref: oe,
              cx: "50",
              cy: "50",
              rx: "35",
              ry: ve
            }
          ) })
        ] }),
        /* @__PURE__ */ u.jsx(
          "ellipse",
          {
            ref: k,
            cx: "50",
            cy: "50",
            rx: "45",
            ry: "5",
            fill: `url(#${Pe})`,
            filter: `url(#${me})`
          }
        ),
        /* @__PURE__ */ u.jsx(
          "ellipse",
          {
            ref: L,
            cx: "50",
            cy: "50",
            rx: "35",
            ry: ve,
            fill: "white",
            opacity: "0",
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "circle",
          {
            ref: U,
            cx: "50",
            cy: "50",
            r: "15",
            fill: X,
            opacity: "0",
            clipPath: `url(#${Se})`,
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "circle",
          {
            ref: G,
            cx: "50",
            cy: "50",
            r: "8",
            fill: "black",
            opacity: "0",
            clipPath: `url(#${Se})`,
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "circle",
          {
            ref: Z,
            cx: "45",
            cy: "45",
            r: "3",
            fill: "white",
            opacity: "0",
            clipPath: `url(#${Se})`,
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            ref: be,
            x1: "10",
            y1: "50",
            x2: "90",
            y2: "50",
            stroke: X,
            strokeWidth: "4",
            strokeLinecap: "round",
            opacity: "1"
          }
        )
      ]
    }
  );
}, vd = ({
  trackedPeople: e = [],
  isCameraOn: t = !1,
  isTracked: n = !1,
  animationState: i = null,
  scale: r = 3
}) => !t || e.length === 0 ? null : /* @__PURE__ */ u.jsx("div", { className: "absolute inset-0 pointer-events-none overflow-hidden z-20", children: e.map((s) => {
  const o = (s.slotX !== void 0 ? s.slotX : 0.5) * 100, a = (s.slotY !== void 0 ? s.slotY : 0.5) * 100, c = s.isForeground, l = s.depthRank || 0, h = s.scale !== void 0 ? s.scale : 1, f = 50 - l * 10, d = c ? 1 : Math.max(0.75, 0.88 - l * 0.06), g = (s.opacity !== void 0 ? s.opacity : 1) * d, y = c ? `drop-shadow(0 12px 32px ${s.palette?.glow || "rgba(168, 85, 247, 0.45)"})` : "drop-shadow(0 4px 16px rgba(0, 0, 0, 0.4))";
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      className: "absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center will-change-transform",
      style: {
        left: `${o}%`,
        top: `${a}%`,
        zIndex: f,
        opacity: g,
        // Ultra-slow, serene cinematic transitions (2.5s duration)
        transition: "left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1), opacity 2.5s cubic-bezier(0.25, 1, 0.35, 1), filter 2.5s cubic-bezier(0.25, 1, 0.35, 1)",
        filter: y
      },
      children: /* @__PURE__ */ u.jsx(
        "div",
        {
          style: {
            transform: `scale(${h * 1.35})`,
            transition: "transform 2.5s cubic-bezier(0.25, 1, 0.35, 1)"
          },
          children: /* @__PURE__ */ u.jsx(
            El,
            {
              id: s.id,
              isFocused: t,
              size: 200,
              isOpen: t && n,
              isCameraOn: t,
              palette: s.palette,
              animationState: s.isMainUser ? i : null
            }
          )
        }
      )
    },
    s.id
  );
}) }), wd = {
  idle: "💤",
  searching: "🔍",
  neutral: "👁️",
  gesture: "✨",
  emotion: "🎭",
  state: "🌙",
  reading: "📖"
}, xd = {
  idle: "rgba(255, 255, 255, 0.4)",
  searching: "#38bdf8",
  neutral: "#a855f7",
  gesture: "#22c55e",
  emotion: "#f59e0b",
  state: "#94a3b8",
  reading: "#818cf8"
}, kd = ({ perception: e, scale: t = 1 }) => {
  if (!e || !e.text) return null;
  const n = wd[e.category] || "👁️", i = xd[e.category] || "#a855f7", r = Math.max(0.75, Math.min(1.35, t));
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-1000 ease-out pointer-events-none select-none origin-top",
      style: {
        background: "rgba(15, 10, 30, 0.75)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderColor: `${i}40`,
        boxShadow: `0 8px 32px rgba(0, 0, 0, 0.4), 0 0 16px ${i}25`,
        transform: `scale(${r})`,
        maxWidth: "min(480px, 90vw)"
      },
      children: [
        /* @__PURE__ */ u.jsx("span", { className: "text-base flex-shrink-0", children: n }),
        /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "text-xs md:text-sm font-medium tracking-wide truncate",
            style: { color: "#e2e8f0" },
            children: e.text
          }
        )
      ]
    }
  );
}, Ad = ({
  metrics: e,
  animationState: t = null,
  isCameraOn: n,
  cameraStatus: i = "idle",
  cameraError: r = null,
  isModelLoading: s = !1,
  hasFace: o,
  isTracked: a = !1,
  trackedPeople: c = [],
  enableMultiTrack: l = !0,
  mode: h = "multi",
  isPerformanceThrottled: f = !1,
  videoRef: d,
  isCalibrating: g,
  calibrationStep: y,
  handleCalibrationClick: w,
  CALIBRATION_DOTS: p,
  showGazePointer: b,
  setIsCalibrating: v,
  toggleCamera: x,
  perception: S = null,
  showPerceptionText: k = !0,
  scale: L = 3
}) => {
  const U = ie.useRef(null);
  ie.useEffect(() => {
    let X;
    const Pe = () => {
      if (U.current) {
        const Se = nn.getAll(), me = isNaN(Se.gazeX) ? 0.5 : Se.gazeX, m = isNaN(Se.gazeY) ? 0.5 : Se.gazeY;
        U.current.style.left = `${me * 100}%`, U.current.style.top = `${m * 100}%`;
      }
      X = requestAnimationFrame(Pe);
    };
    return X = requestAnimationFrame(Pe), () => cancelAnimationFrame(X);
  }, []);
  const G = n && (!a || s || i === "requesting"), be = !(h === "classic" || l === !1) && n && a && c.length > 0;
  let oe = null;
  i === "requesting" ? oe = "Requesting camera access..." : s ? oe = "Loading vision models..." : n && !o && (oe = "Looking for face in frame...");
  const ee = be ? c.find((X) => X.isMainUser) || c[0] : null, ue = be && ee?.slotX !== void 0 ? `${ee.slotX * 100}%` : "50%", Te = be && ee?.scale ? ee.scale : 1, ve = Math.round(85 * Te + 25), he = be && ee?.slotY !== void 0 ? `calc(${ee.slotY * 100}% + ${ve}px)` : "calc(50% + 130px)";
  return /* @__PURE__ */ u.jsxs("div", { className: "relative flex flex-col items-center justify-center w-full h-full gap-8", children: [
    /* @__PURE__ */ u.jsx(
      "video",
      {
        ref: d,
        className: "fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none",
        autoPlay: !0,
        playsInline: !0,
        muted: !0
      }
    ),
    be ? /* @__PURE__ */ u.jsx(
      vd,
      {
        trackedPeople: c,
        isCameraOn: n,
        isTracked: a,
        animationState: t,
        scale: L
      }
    ) : (
      /* Central Dynamic Eye with Click-to-Wake when single/idle */
      /* @__PURE__ */ u.jsx(
        "div",
        {
          onClick: x,
          className: `relative z-10 transform scale-150 md:scale-200 lg:scale-[${L}] transition-transform duration-300 ${n ? "" : "cursor-pointer hover:scale-[1.6] md:hover:scale-[2.1]"}`,
          title: n ? "Camera active" : "Click to wake up eye",
          role: n ? void 0 : "button",
          tabIndex: n ? void 0 : 0,
          onKeyDown: (X) => {
            !n && (X.key === "Enter" || X.key === " ") && (X.preventDefault(), x?.());
          },
          children: /* @__PURE__ */ u.jsx(
            El,
            {
              id: "central",
              isFocused: n,
              size: 200,
              isOpen: n && a,
              isCameraOn: n,
              animationState: t
            }
          )
        }
      )
    ),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        className: "fixed z-40 flex flex-col items-center gap-3 w-full max-w-lg px-4 pointer-events-none transform -translate-x-1/2",
        style: {
          left: ue,
          top: he,
          transition: "left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1)"
        },
        children: [
          r ? /* @__PURE__ */ u.jsxs("div", { className: "pointer-events-auto px-4 py-2 rounded-xl bg-red-950/90 border border-red-500/60 text-red-200 text-xs md:text-sm flex items-center gap-2 shadow-2xl backdrop-blur-md max-w-md text-center", children: [
            /* @__PURE__ */ u.jsx("span", { children: "⚠️" }),
            /* @__PURE__ */ u.jsx("span", { children: r }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                onClick: x,
                className: "ml-2 px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-xs cursor-pointer shadow",
                children: "Retry"
              }
            )
          ] }) : G && oe ? /* @__PURE__ */ u.jsxs("div", { className: "pointer-events-auto px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/50 text-purple-200 text-xs md:text-sm flex items-center gap-2 animate-pulse backdrop-blur-md shadow-lg", children: [
            /* @__PURE__ */ u.jsx("div", { className: "w-2 h-2 rounded-full bg-purple-400 animate-ping" }),
            /* @__PURE__ */ u.jsx("span", { children: oe })
          ] }) : n ? null : /* @__PURE__ */ u.jsxs(
            "button",
            {
              onClick: x,
              className: "pointer-events-auto px-5 py-2.5 rounded-full bg-purple-900/60 hover:bg-purple-800/80 border border-purple-400/40 text-purple-100 text-xs md:text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-xl backdrop-blur-md flex items-center gap-2 cursor-pointer",
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "👁️" }),
                /* @__PURE__ */ u.jsx("span", { children: "Click to start camera & eye tracking" })
              ]
            }
          ),
          k && S && /* @__PURE__ */ u.jsx(kd, { perception: S, scale: Te })
        ]
      }
    ),
    n && b && /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: U,
        className: "fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80",
        style: { left: "50%", top: "50%" }
      }
    ),
    g && /* @__PURE__ */ u.jsxs("div", { className: "fixed top-0 left-0 w-screen h-screen z-[9999] bg-black flex flex-col items-center justify-center", children: [
      p.map((X, Pe) => Pe === y && /* @__PURE__ */ u.jsx(
        "div",
        {
          className: "absolute w-12 h-12 bg-red-500 rounded-full cursor-pointer animate-pulse border-4 border-white/20 hover:scale-110 transition-transform",
          style: { left: `${X.x}%`, top: `${X.y}%`, transform: "translate(-50%, -50%)" },
          onClick: () => w(X.x, X.y)
        },
        Pe
      )),
      /* @__PURE__ */ u.jsxs("div", { className: "absolute top-[65%] flex flex-col items-center gap-6 w-full pointer-events-none", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "text-white text-3xl font-bold tracking-wider drop-shadow-lg text-center px-4", children: [
          "Look at the Red Dot ",
          /* @__PURE__ */ u.jsx("span", { className: "text-red-500", children: "●" }),
          /* @__PURE__ */ u.jsxs("div", { className: "text-lg font-normal text-white/70 mt-2", children: [
            "Step ",
            y + 1,
            " of 9"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            onClick: () => v(!1),
            className: "pointer-events-auto px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-md",
            children: "Cancel Calibration"
          }
        )
      ] })
    ] })
  ] });
}, Sd = ({
  isCameraOn: e,
  toggleCamera: t,
  showGazePointer: n,
  setShowGazePointer: i,
  showPerceptionText: r,
  setShowPerceptionText: s,
  enableMultiTrack: o = !0,
  setEnableMultiTrack: a,
  setIsCalibrating: c,
  resetCalibration: l,
  eyePreference: h = "both",
  setEyePreference: f,
  onResetTutorial: d
}) => /* @__PURE__ */ u.jsxs(
  "div",
  {
    id: "control-menu-box",
    className: "fixed bottom-6 right-6 flex flex-row items-center gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90",
    children: [
      a && /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: () => a(!o),
          className: `p-3 rounded-xl transition-all active:scale-95 flex items-center justify-center ${o ? "bg-purple-600/30 text-purple-300 border border-purple-500/40" : "hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"}`,
          title: o ? "Multi-Person Modality active (Click for Classic Single-Eye)" : "Classic Modality active (Click for Multi-Person Spawning)",
          children: o ? /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
            /* @__PURE__ */ u.jsx("circle", { cx: "9", cy: "7", r: "4" }),
            /* @__PURE__ */ u.jsx("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
            /* @__PURE__ */ u.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
          ] }) : /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }),
            /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "7", r: "4" })
          ] })
        }
      ),
      s && /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: () => s(!r),
          className: `p-3 rounded-xl transition-all active:scale-95 flex items-center justify-center ${r ? "bg-purple-600/30 text-purple-300 border border-purple-500/40" : "hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"}`,
          title: r ? "Disable Live Perception Subtitles" : "Enable Live Perception Subtitles",
          children: /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }),
            /* @__PURE__ */ u.jsx("line", { x1: "8", y1: "9", x2: "16", y2: "9" }),
            /* @__PURE__ */ u.jsx("line", { x1: "8", y1: "13", x2: "13", y2: "13" })
          ] })
        }
      ),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: () => {
            f?.(h === "left" ? "right" : h === "right" ? "both" : "left");
          },
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center font-bold text-sm min-w-[44px]",
          title: `Tracking: ${h === "both" ? "Both Eyes" : h === "left" ? "Left Eye" : "Right Eye"}`,
          children: h === "both" ? "B" : h === "left" ? "L" : "R"
        }
      ),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: t,
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: e ? "Turn Camera Off" : "Turn Camera On",
          children: e ? /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
            /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "13", r: "3" })
          ] }) : /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("line", { x1: "1", y1: "1", x2: "23", y2: "23" }),
            /* @__PURE__ */ u.jsx("path", { d: "M21 21l-9.1-9.1" }),
            /* @__PURE__ */ u.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1" }),
            /* @__PURE__ */ u.jsx("path", { d: "M16 5h2a2 2 0 0 1 2 2v4" }),
            /* @__PURE__ */ u.jsx("path", { d: "M11 5h1l2.5-3h5" })
          ] })
        }
      ),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: () => i(!n),
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: n ? "Hide Gaze Pointer" : "Show Gaze Pointer",
          children: n ? /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }),
            /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "12", r: "3" })
          ] }) : /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }),
            /* @__PURE__ */ u.jsx("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }),
            /* @__PURE__ */ u.jsx("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }),
            /* @__PURE__ */ u.jsx("line", { x1: "2", y1: "2", x2: "22", y2: "22" })
          ] })
        }
      ),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: () => c(!0),
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: "Calibrate Gaze",
          children: /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ u.jsx("line", { x1: "12", y1: "8", x2: "12", y2: "16" }),
            /* @__PURE__ */ u.jsx("line", { x1: "8", y1: "12", x2: "16", y2: "12" })
          ] })
        }
      ),
      d && /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: d,
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center font-bold text-sm min-w-[44px]",
          title: "Show tutorial",
          children: "?"
        }
      ),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: () => {
            l(), window.location.reload();
          },
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--danger)] transition-all active:scale-95 flex items-center justify-center",
          title: "Reset Calibration",
          children: /* @__PURE__ */ u.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ u.jsx("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
            /* @__PURE__ */ u.jsx("path", { d: "M3 3v5h5" })
          ] })
        }
      )
    ]
  }
), _d = (e, t = 1, n = 800) => {
  const [i, r] = Y({ active: !1, opacity: 0 });
  return Me(() => {
    let s;
    return e ? r({ active: !0, opacity: t }) : i.active && (s = setTimeout(() => {
      r({ active: !1, opacity: 0 });
    }, n)), () => clearTimeout(s);
  }, [e, t, n, i.active]), i;
}, et = ({ onClick: e, title: t, children: n, active: i, confidence: r = 1 }) => {
  const s = _d(i, r);
  return /* @__PURE__ */ u.jsxs(
    "button",
    {
      onClick: e,
      className: "p-1.5 rounded-lg text-[var(--text-primary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap relative min-h-[32px] w-full",
      title: t,
      children: [
        /* @__PURE__ */ u.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-lg bg-green-500 transition-opacity duration-300 pointer-events-none",
            style: {
              opacity: s.active ? Math.max(0.15, s.opacity * 0.4) : 0
            }
          }
        ),
        /* @__PURE__ */ u.jsx("div", { className: `absolute inset-0 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors pointer-events-none ${!s.active && "bg-transparent"}` }),
        /* @__PURE__ */ u.jsx("span", { className: "relative z-10", children: n })
      ]
    }
  );
}, Ed = ({
  hasFace: e = !1,
  setManualEmotion: t,
  layersEnabled: n = {
    layer0: !0,
    layer1: !0,
    layer3: !0,
    layer4: !0
  },
  onLayerToggle: i,
  analyzerManager: r,
  animationState: s
}) => {
  const o = s?.parameters?.isBlinking || !1, a = s?.parameters?.isDisengaged || !1, c = s?.parameters?.emotion || "neutral", l = s?.parameters?.emotionConfidence || 0, h = s?.parameters?.meaning || null, f = s?.parameters?.meaningConfidence || 0, d = s?.parameters?.pupilScale || 1, g = (y) => {
    i && i(y, !n[y]);
  };
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50", children: [
      /* @__PURE__ */ u.jsxs("div", { id: "layer-panel-1", className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ u.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 1" }),
          /* @__PURE__ */ u.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Mirroring" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer0,
              onChange: () => g("layer0"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer0 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer0 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("thinking"), setTimeout(() => t(null), 5e3);
              },
              title: "Thinking - enlarged pupils",
              active: e && d > 1.1,
              confidence: Math.min(1, (d - 1.1) * 2),
              children: "*_*"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("focused"), setTimeout(() => t(null), 5e3);
              },
              title: "Focused - shrunken pupils",
              active: e && d < 0.9,
              confidence: Math.min(1, (0.9 - d) * 2),
              children: "·_·"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { id: "layer-panel-2", className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ u.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 2" }),
          /* @__PURE__ */ u.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Emotions" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer1,
              onChange: () => g("layer1"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer1 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer1 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => t(null),
              title: "Clear",
              active: e && c === "neutral",
              confidence: 1,
              children: "•_•"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("happy"), setTimeout(() => t(null), 5e3);
              },
              title: "Happy",
              active: e && c === "happy",
              confidence: l,
              children: "^_^"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("sad"), setTimeout(() => t(null), 5e3);
              },
              title: "Sad",
              active: e && c === "sad",
              confidence: l,
              children: ";_;"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("angry"), setTimeout(() => t(null), 5e3);
              },
              title: "Angry",
              active: e && c === "angry",
              confidence: l,
              children: '•_•"'
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("surprised"), setTimeout(() => t(null), 5e3);
              },
              title: "Surprised",
              active: e && c === "surprised",
              confidence: l,
              children: "O_O"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50", children: [
      /* @__PURE__ */ u.jsxs("div", { id: "layer-panel-3", className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ u.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 3" }),
          /* @__PURE__ */ u.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Meaning" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer3,
              onChange: () => g("layer3"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer3 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer3 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                if (r) {
                  const y = r.getAnalyzer("gesture");
                  y ? (q("App", "[LayerDebugMenu] Yes button clicked, triggering meaning:", {
                    analyzer: !!y,
                    hasTriggerMethod: !!y.triggerMeaning,
                    enabled: y.isEnabled()
                  }), y.triggerMeaning ? y.triggerMeaning("yes") : He("LayerDebugMenu", " triggerMeaning method not found on gesture analyzer")) : He("LayerDebugMenu", " Gesture analyzer not found");
                } else
                  He("LayerDebugMenu", " AnalyzerManager not available");
              },
              title: "Yes - single blink",
              active: e && h === "yes",
              confidence: h === "yes" ? f : 0,
              children: "Yes"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                if (r) {
                  const y = r.getAnalyzer("gesture");
                  y ? (q("App", "[LayerDebugMenu] No button clicked, triggering meaning:", {
                    analyzer: !!y,
                    hasTriggerMethod: !!y.triggerMeaning,
                    enabled: y.isEnabled()
                  }), y.triggerMeaning ? y.triggerMeaning("no") : He("LayerDebugMenu", " triggerMeaning method not found on gesture analyzer")) : He("LayerDebugMenu", " Gesture analyzer not found");
                } else
                  He("LayerDebugMenu", " AnalyzerManager not available");
              },
              title: "No - double blink",
              active: e && h === "no",
              confidence: h === "no" ? f : 0,
              children: "No"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { id: "layer-panel-4", className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ u.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 4" }),
          /* @__PURE__ */ u.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "States" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer4,
              onChange: () => g("layer4"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer4 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer4 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                if (r) {
                  const y = r.getAnalyzer("blink");
                  y && y.triggerBlink && y.triggerBlink(300);
                }
              },
              title: "Blink - eye closure",
              active: e && o,
              confidence: 1,
              children: ">_<"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                t("disengaged"), setTimeout(() => t(null), 5e3);
              },
              title: "Disengaged - wandering gaze",
              active: e && a,
              confidence: 1,
              children: ">_>"
            }
          ),
          /* @__PURE__ */ u.jsx(
            et,
            {
              onClick: () => {
                if (r) {
                  const y = r.getAnalyzer("gesture");
                  y && y.triggerMeaning ? y.triggerMeaning("reading") : He("LayerDebugMenu", " Gesture analyzer missing or cannot trigger meaning");
                }
              },
              title: "Reading - scan text",
              active: e && h === "reading",
              confidence: h === "reading" ? f : 0,
              children: "[¬_¬]"
            }
          )
        ] })
      ] })
    ] })
  ] });
}, Ea = "subliminal_onboarded", ui = [
  {
    id: "welcome",
    title: "Welcome to Subliminal",
    body: "A real-time behaviour-awareness system that mirrors your attention using just your webcam — no special hardware.",
    target: null,
    cardPosition: "center",
    cta: "Get started →"
  },
  {
    id: "camera",
    title: "Enable your camera",
    body: "Click the camera icon in the bottom-right control bar to start tracking. Your browser will ask for camera permission — click Allow.",
    target: "#control-menu-box",
    cardPosition: "bottom-right",
    cta: "Got it →"
  },
  {
    id: "layer1",
    title: "Layer 1 – Mirroring",
    body: "Gaze, pupil size, and breathing rhythm are mirrored continuously in the eye. Always active.",
    target: "#layer-panel-1",
    cardPosition: "left",
    cta: "Next →"
  },
  {
    id: "layer2",
    title: "Layer 2 – Emotions",
    body: "Facial expressions (happy, sad, angry, surprised) are detected after ~1 second of sustained expression.",
    target: "#layer-panel-2",
    cardPosition: "left",
    cta: "Next →"
  },
  {
    id: "layer3",
    title: "Layer 3 – Meaning",
    body: "Head gestures — nodding (yes), shaking (no), a lateral wobble (maybe) — are recognised and animated.",
    target: "#layer-panel-3",
    cardPosition: "right",
    cta: "Next →"
  },
  {
    id: "layer4",
    title: "Layer 4 – States",
    body: "Blink detection and engagement. When you look away for a second the eye goes drowsy and starts to wander.",
    target: "#layer-panel-4",
    cardPosition: "right",
    cta: "Done"
  }
];
function Md(e) {
  const [t, n] = Y(null);
  return Me(() => {
    if (!e) {
      n(null);
      return;
    }
    const i = () => {
      const r = document.querySelector(e);
      if (r) {
        const s = r.getBoundingClientRect();
        n({ top: s.top, left: s.left, width: s.width, height: s.height });
      } else
        n(null);
    };
    return i(), window.addEventListener("resize", i), () => window.removeEventListener("resize", i);
  }, [e]), t;
}
function Td(e) {
  const t = {
    position: "fixed",
    zIndex: 10001,
    width: "min(380px, 90vw)",
    pointerEvents: "auto"
  };
  switch (e) {
    case "center":
      return { ...t, top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
    case "bottom-right":
      return { ...t, bottom: "100px", right: "24px" };
    case "bottom-left":
      return { ...t, bottom: "100px", left: "24px" };
    case "left":
      return { ...t, top: "50%", left: "110px", transform: "translateY(-50%)" };
    case "right":
      return { ...t, top: "50%", right: "110px", transform: "translateY(-50%)" };
    default:
      return { ...t, top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
  }
}
function Cd({ onComplete: e, forceShow: t = !1 }) {
  const [n, i] = Y(0), [r, s] = Y(!1);
  Me(() => {
    localStorage.getItem(Ea) || s(!0);
  }, []), Me(() => {
    t && (i(0), s(!0));
  }, [t]);
  const o = () => {
    localStorage.setItem(Ea, "true"), s(!1), e?.();
  }, a = () => {
    n < ui.length - 1 ? i((d) => d + 1) : o();
  }, c = ui[n], l = Md(r ? c.target : null), h = (n + 1) / ui.length * 100;
  if (!r) return null;
  const f = 8;
  if (l) {
    const { top: d, left: g, width: y, height: w } = l;
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    l && /* @__PURE__ */ u.jsx(
      "div",
      {
        style: {
          position: "fixed",
          top: l.top - f,
          left: l.left - f,
          width: l.width + f * 2,
          height: l.height + f * 2,
          borderRadius: "16px",
          border: "2px solid #a855f7",
          boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), inset 0 0 10px rgba(168, 85, 247, 0.2)",
          pointerEvents: "none",
          zIndex: 9999,
          animation: "pulse 2s infinite ease-in-out",
          transition: "all 0.3s ease"
        }
      }
    ),
    /* @__PURE__ */ u.jsx(
      "div",
      {
        style: Td(c.cardPosition),
        onClick: (d) => d.stopPropagation(),
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "wizard-title",
        children: /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: {
              background: "rgba(15,10,30,0.95)",
              border: "1px solid rgba(168,85,247,0.25)",
              borderRadius: "20px",
              padding: "24px",
              boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(168,85,247,0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "16px"
            },
            children: [
              /* @__PURE__ */ u.jsx("div", { style: { width: "100%", height: "3px", borderRadius: "9999px", background: "rgba(255,255,255,0.08)" }, children: /* @__PURE__ */ u.jsx(
                "div",
                {
                  style: {
                    height: "3px",
                    borderRadius: "9999px",
                    width: `${h}%`,
                    background: "linear-gradient(90deg, #7c3aed, #a855f7)",
                    transition: "width 0.4s ease"
                  }
                }
              ) }),
              /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsxs("span", { style: {
                fontSize: "11px",
                fontWeight: 700,
                padding: "2px 10px",
                borderRadius: "9999px",
                background: "rgba(168,85,247,0.15)",
                color: "#a855f7",
                border: "1px solid rgba(168,85,247,0.3)"
              }, children: [
                n + 1,
                " / ",
                ui.length
              ] }) }),
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx(
                  "h2",
                  {
                    id: "wizard-title",
                    style: { color: "#fff", fontSize: "17px", fontWeight: 700, marginBottom: "8px" },
                    children: c.title
                  }
                ),
                /* @__PURE__ */ u.jsx("p", { style: { color: "rgba(255,255,255,0.65)", fontSize: "13px", lineHeight: 1.6, margin: 0 }, children: c.body })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    onClick: o,
                    style: {
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.35)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textDecoration: "underline",
                      padding: 0
                    },
                    children: "Skip tour"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    onClick: a,
                    style: {
                      padding: "8px 20px",
                      borderRadius: "12px",
                      border: "none",
                      fontWeight: 600,
                      fontSize: "13px",
                      color: "#fff",
                      background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                      cursor: "pointer",
                      transition: "filter 0.15s"
                    },
                    onMouseEnter: (d) => d.target.style.filter = "brightness(1.15)",
                    onMouseLeave: (d) => d.target.style.filter = "",
                    children: c.cta
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const Id = ({
  isCameraOn: e = !1,
  onCameraToggle: t,
  analysisFrequency: n = 30,
  enableMultiTrack: i = !0,
  mode: r = "multi"
}) => {
  const [s, o] = Y({
    layer0: !0,
    layer1: !0,
    layer3: !0,
    layer4: !0
  }), [a, c] = Y(!1), [l, h] = Y(() => {
    const z = localStorage.getItem("subliminal_show_perception");
    return z !== null ? z === "true" : !0;
  });
  Me(() => {
    localStorage.setItem("subliminal_show_perception", String(l));
  }, [l]);
  const {
    metrics: f,
    animationState: d,
    isCameraOn: g,
    cameraStatus: y,
    cameraError: w,
    isModelLoading: p,
    hasFace: b,
    isTracked: v,
    trackedPeople: x,
    isPerformanceThrottled: S,
    toggleCamera: k,
    isCalibrating: L,
    setIsCalibrating: U,
    calibrationStep: G,
    handleCalibrationClick: Z,
    resetCalibration: be,
    showGazePointer: oe,
    setShowGazePointer: ee,
    videoRef: ue,
    setManualEmotion: Te,
    analyzerManager: ve,
    orchestrator: he,
    eyePreference: X,
    setEyePreference: Pe,
    enableMultiTrack: Se,
    setEnableMultiTrack: me,
    CALIBRATION_DOTS: m
  } = pd({
    initialIsCameraOn: e,
    analysisFrequency: n,
    enableMultiTrack: i,
    mode: r,
    onCameraChange: (z) => {
      t && t(z);
    }
  }), E = md({
    orchestrator: he,
    animationState: d,
    isCameraOn: g,
    isTracked: v,
    hasFace: b,
    enabled: l
  });
  ie.useEffect(() => {
    he && Object.entries(s).forEach(([z, V]) => {
      he.setLayerEnabled(z, V);
    });
  }, [he, s]);
  const N = (z, V) => {
    o((ae) => {
      const R = {
        ...ae,
        [z]: V
      };
      return localStorage.setItem("subliminal_layers_enabled", JSON.stringify(R)), R;
    }), he && he.setLayerEnabled(z, V);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] relative", style: { overflow: "clip" }, children: [
    /* @__PURE__ */ u.jsx(
      Ad,
      {
        metrics: f,
        animationState: d,
        isCameraOn: g,
        cameraStatus: y,
        cameraError: w,
        isModelLoading: p,
        hasFace: b,
        isTracked: v,
        trackedPeople: x,
        isPerformanceThrottled: S,
        videoRef: ue,
        isCalibrating: L,
        calibrationStep: G,
        handleCalibrationClick: Z,
        CALIBRATION_DOTS: m,
        showGazePointer: oe,
        setIsCalibrating: U,
        toggleCamera: k,
        perception: E,
        showPerceptionText: l,
        enableMultiTrack: Se,
        mode: Se ? "multi" : "classic"
      }
    ),
    !L && /* @__PURE__ */ u.jsx(
      Ed,
      {
        hasFace: v,
        setManualEmotion: Te,
        layersEnabled: s,
        onLayerToggle: N,
        analyzerManager: ve,
        animationState: d
      }
    ),
    !L && /* @__PURE__ */ u.jsx(
      Sd,
      {
        isCameraOn: g,
        toggleCamera: k,
        showGazePointer: oe,
        setShowGazePointer: ee,
        showPerceptionText: l,
        setShowPerceptionText: h,
        enableMultiTrack: Se,
        setEnableMultiTrack: me,
        setIsCalibrating: U,
        resetCalibration: be,
        eyePreference: X,
        setEyePreference: Pe,
        onResetTutorial: () => {
          localStorage.removeItem("subliminal_onboarded"), c(!0);
        }
      }
    ),
    /* @__PURE__ */ u.jsx(Cd, { forceShow: a, onComplete: () => c(!1) })
  ] });
}, Ml = Ul(null), Od = ({ children: e }) => {
  const [t, n] = Y(!1), [i, r] = Y(0.5), [s, o] = Y(0.5), [a, c] = Y(!1), [l, h] = Y("neutral"), f = Ye(() => {
    n((g) => !g);
  }, []), d = Hl(
    () => ({
      isCameraOn: t,
      toggleCamera: f,
      gazeX: i,
      gazeY: s,
      isBlinking: a,
      mood: l,
      // Expose setters for internal wiring, but they are not part of the
      // public type contract and can evolve over time.
      _setGazeX: r,
      _setGazeY: o,
      _setIsBlinking: c,
      _setMood: h
    }),
    [t, f, i, s, a, l]
  );
  return /* @__PURE__ */ u.jsx(Ml.Provider, { value: d, children: e });
}, Fd = () => {
  const e = Yl(Ml);
  if (!e)
    throw new Error("useSubliminalContext must be used within a SubliminalProvider");
  return e;
};
export {
  Sd as ControlMenu,
  El as DynamicEyeLogo,
  Ed as LayerDebugMenu,
  vh as MultiFaceTracker,
  vd as MultiSubliminalCanvas,
  fa as PERSON_PALETTES,
  kd as PerceptionCaption,
  Id as Subliminal,
  Ad as SubliminalEye,
  Od as SubliminalProvider,
  bh as createFaceLandmarker,
  gi as detectFace,
  Rd as setMediaPipeBasePath,
  md as usePerceptionText,
  pd as useSubliminal,
  Fd as useSubliminalContext
};
