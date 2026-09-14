import ce, { useState as $, useRef as Q, useEffect as Te, useCallback as Le, createContext as Hl, useMemo as Yl, useContext as Wl } from "react";
const Xl = ({
  initialIsCameraOn: e = !1,
  onCameraChange: t,
  onStreamReady: n
} = {}) => {
  const [i, r] = $(() => {
    const d = localStorage.getItem("subliminal_camera_state");
    return d !== null ? d === "true" : e;
  }), s = Q(null), o = Q(!0), a = Q(i), c = Q(!1), l = Q(!1), h = Q(null), f = Q(i), p = Q(n);
  Te(() => {
    p.current = n;
  }, [n]), Te(() => {
    f.current = i;
  }, [i]);
  const [m, g] = $("idle"), [w, v] = $(null), S = Le(() => {
    r((d) => {
      const A = !d;
      return localStorage.setItem("subliminal_camera_state", String(A)), a.current = A, A || (g("idle"), v(null)), t?.(A), A;
    });
  }, [t]), x = Le(async () => {
    if (!(!f.current || !o.current || !s.current)) {
      if (h.current?.active) {
        g("streaming");
        return;
      }
      try {
        g("requesting"), v(null);
        const d = await navigator.mediaDevices.getUserMedia({ video: !0 });
        if (h.current = d, s.current) {
          s.current.srcObject = d;
          try {
            await s.current.play();
          } catch {
          }
          g("streaming"), p.current?.(s.current);
        }
      } catch (d) {
        console.error("[useCameraStream] Failed:", d.name, d.message), d.name === "NotAllowedError" || d.name === "PermissionDeniedError" ? (g("denied"), v("Camera permission was denied. Please allow camera access in browser settings.")) : (g("error"), v(d.message || "Could not access camera."));
      }
    }
  }, []), k = Le(() => {
    h.current && (h.current.getTracks().forEach((d) => d.stop()), h.current = null), s.current && (s.current.srcObject = null);
  }, []);
  Te(() => {
    const d = () => {
      o.current = !0, a.current && x();
    }, A = () => {
      o.current = !1, k();
    }, E = () => {
      document.hidden ? A() : d();
    };
    return window.addEventListener("focus", d), window.addEventListener("blur", A), document.addEventListener("visibilitychange", E), () => {
      window.removeEventListener("focus", d), window.removeEventListener("blur", A), document.removeEventListener("visibilitychange", E);
    };
  }, [x, k]), Te(() => {
    i && o.current ? c.current ? x() : l.current = !0 : (l.current = !1, k());
  }, [i, x, k]), Te(() => () => k(), [k]);
  const b = Le((d) => {
    s.current = d, d ? (c.current = !0, l.current && i && o.current && (l.current = !1, setTimeout(x, 0))) : (c.current = !1, k());
  }, [i, x, k]);
  return {
    isCameraOn: i,
    toggleCamera: S,
    cameraStatus: m,
    cameraError: w,
    videoRef: b,
    videoElement: s.current,
    isFocused: o.current
  };
};
var vn = typeof self < "u" ? self : {};
function Qt() {
  throw Error("Invalid UTF8");
}
function po(e, t) {
  return t = String.fromCharCode.apply(null, t), e == null ? t : e + t;
}
let hi, wr;
const Vl = typeof TextDecoder < "u";
let $l;
const ql = typeof TextEncoder < "u";
function Da(e) {
  if (ql) e = ($l ||= new TextEncoder()).encode(e);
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
var as, Mi;
e: {
  for (var mo = ["CLOSURE_FLAGS"], xr = vn, kr = 0; kr < mo.length; kr++) if ((xr = xr[mo[kr]]) == null) {
    Mi = null;
    break e;
  }
  Mi = xr;
}
var Qn, go = Mi && Mi[610401301];
as = go != null && go;
const yo = vn.navigator;
function Or(e) {
  return !!as && !!Qn && Qn.brands.some((({ brand: t }) => t && t.indexOf(e) != -1));
}
function at(e) {
  var t;
  return (t = vn.navigator) && (t = t.userAgent) || (t = ""), t.indexOf(e) != -1;
}
function Gt() {
  return !!as && !!Qn && Qn.brands.length > 0;
}
function Ar() {
  return Gt() ? Or("Chromium") : (at("Chrome") || at("CriOS")) && !(!Gt() && at("Edge")) || at("Silk");
}
function Oi(e) {
  return Oi[" "](e), e;
}
Qn = yo && yo.userAgentData || null, Oi[" "] = function() {
};
var Kl = !Gt() && (at("Trident") || at("MSIE"));
!at("Android") || Ar(), Ar(), at("Safari") && (Ar() || !Gt() && at("Coast") || !Gt() && at("Opera") || !Gt() && at("Edge") || (Gt() ? Or("Microsoft Edge") : at("Edg/")) || Gt() && Or("Opera"));
var Na = {}, Wn = null;
function Jl(e) {
  const t = e.length;
  let n = 3 * t / 4;
  n % 3 ? n = Math.floor(n) : "=.".indexOf(e[t - 1]) != -1 && (n = "=.".indexOf(e[t - 2]) != -1 ? n - 2 : n - 1);
  const i = new Uint8Array(n);
  let r = 0;
  return (function(s, o) {
    function a(l) {
      for (; c < s.length; ) {
        const h = s.charAt(c++), f = Wn[h];
        if (f != null) return f;
        if (!/^[\s\xa0]*$/.test(h)) throw Error("Unknown base64 encoding at char: " + h);
      }
      return l;
    }
    ja();
    let c = 0;
    for (; ; ) {
      const l = a(-1), h = a(0), f = a(64), p = a(64);
      if (p === 64 && l === -1) break;
      o(l << 2 | h >> 4), f != 64 && (o(h << 4 & 240 | f >> 2), p != 64 && o(f << 6 & 192 | p));
    }
  })(e, (function(s) {
    i[r++] = s;
  })), r !== n ? i.subarray(0, r) : i;
}
function ja() {
  if (!Wn) {
    Wn = {};
    var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), t = ["+/=", "+/", "-_=", "-_.", "-_"];
    for (let n = 0; n < 5; n++) {
      const i = e.concat(t[n].split(""));
      Na[n] = i;
      for (let r = 0; r < i.length; r++) {
        const s = i[r];
        Wn[s] === void 0 && (Wn[s] = r);
      }
    }
  }
}
var Ba = typeof Uint8Array < "u", Ga = !Kl && typeof btoa == "function";
function bo(e) {
  if (!Ga) {
    var t;
    t === void 0 && (t = 0), ja(), t = Na[t];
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
const vo = /[-_.]/g, Zl = { "-": "+", _: "/", ".": "=" };
function Ql(e) {
  return Zl[e] || "";
}
function Ua(e) {
  if (!Ga) return Jl(e);
  vo.test(e) && (e = e.replace(vo, Ql)), e = atob(e);
  const t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
  return t;
}
function sn(e) {
  return Ba && e != null && e instanceof Uint8Array;
}
var wn = {};
function on() {
  return eu ||= new It(null, wn);
}
function cs(e) {
  Ha(wn);
  var t = e.g;
  return (t = t == null || sn(t) ? t : typeof t == "string" ? Ua(t) : null) == null ? t : e.g = t;
}
var It = class {
  h() {
    return new Uint8Array(cs(this) || 0);
  }
  constructor(e, t) {
    if (Ha(t), this.g = e, e != null && e.length === 0) throw Error("ByteString should be constructed with non-empty values");
  }
};
let eu, tu;
function Ha(e) {
  if (e !== wn) throw Error("illegal external caller");
}
function Ya(e, t) {
  e.__closure__error__context__984382 || (e.__closure__error__context__984382 = {}), e.__closure__error__context__984382.severity = t;
}
function Dr(e) {
  return Ya(e = Error(e), "warning"), e;
}
function ls(e) {
  if (e != null) {
    var t = tu ??= {}, n = t[e] || 0;
    n >= 5 || (t[e] = n + 1, Ya(e = Error(), "incident"), (function(i) {
      vn.setTimeout((() => {
        throw i;
      }), 0);
    })(e));
  }
}
var Di = typeof Symbol == "function" && typeof Symbol() == "symbol";
function Cn(e, t, n = !1) {
  return typeof Symbol == "function" && typeof Symbol() == "symbol" ? n && Symbol.for && e ? Symbol.for(e) : e != null ? Symbol(e) : Symbol() : t;
}
var nu = Cn("jas", void 0, !0), wo = Cn(void 0, "0di"), Gn = Cn(void 0, "1oa"), xn = Cn(void 0, Symbol()), iu = Cn(void 0, "0actk"), Wa = Cn(void 0, "8utk");
const C = Di ? nu : "Ea", Xa = { Ea: { value: 0, configurable: !0, writable: !0, enumerable: !1 } }, Va = Object.defineProperties;
function Ni(e, t) {
  Di || C in e || Va(e, Xa), e[C] |= t;
}
function Ae(e, t) {
  Di || C in e || Va(e, Xa), e[C] = t;
}
function Ln(e) {
  return Ni(e, 34), e;
}
function ru(e, t) {
  Ae(t, -15615 & (0 | e));
}
function Nr(e, t) {
  Ae(t, -15581 & (34 | e));
}
function ji() {
  return typeof BigInt == "function";
}
function Ue(e) {
  return Array.prototype.slice.call(e);
}
var us, oi = {};
function Bi(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e) && e.constructor === Object;
}
function hs(e, t) {
  if (e != null) {
    if (typeof e == "string") e = e ? new It(e, wn) : on();
    else if (e.constructor !== It) if (sn(e)) e = e.length ? new It(new Uint8Array(e), wn) : on();
    else {
      if (!t) throw Error();
      e = void 0;
    }
  }
  return e;
}
const xo = [];
function qt(e) {
  if (2 & e) throw Error();
}
Ae(xo, 55), us = Object.freeze(xo);
class ko {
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
function ds(e) {
  return xn ? e[xn] : void 0;
}
var su = Object.freeze({});
function Gi(e) {
  return e.Na = !0, e;
}
var ou = Gi(((e) => typeof e == "number")), Ao = Gi(((e) => typeof e == "string")), au = Gi(((e) => typeof e == "boolean")), Ui = typeof vn.BigInt == "function" && typeof vn.BigInt(0) == "bigint";
function Ht(e) {
  var t = e;
  if (Ao(t)) {
    if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t)) throw Error(String(t));
  } else if (ou(t) && !Number.isSafeInteger(t)) throw Error(String(t));
  return Ui ? BigInt(e) : e = au(e) ? e ? "1" : "0" : Ao(e) ? e.trim() || "0" : String(e);
}
var jr = Gi(((e) => Ui ? e >= lu && e <= hu : e[0] === "-" ? So(e, cu) : So(e, uu)));
const cu = Number.MIN_SAFE_INTEGER.toString(), lu = Ui ? BigInt(Number.MIN_SAFE_INTEGER) : void 0, uu = Number.MAX_SAFE_INTEGER.toString(), hu = Ui ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
function So(e, t) {
  if (e.length > t.length) return !1;
  if (e.length < t.length || e === t) return !0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = t[n];
    if (i > r) return !1;
    if (i < r) return !0;
  }
}
const du = typeof Uint8Array.prototype.slice == "function";
let $a, ee = 0, ye = 0;
function _o(e) {
  const t = e >>> 0;
  ee = t, ye = (e - t) / 4294967296 >>> 0;
}
function an(e) {
  if (e < 0) {
    _o(-e);
    const [t, n] = gs(ee, ye);
    ee = t >>> 0, ye = n >>> 0;
  } else _o(e);
}
function fs(e) {
  const t = $a ||= new DataView(new ArrayBuffer(8));
  t.setFloat32(0, +e, !0), ye = 0, ee = t.getUint32(0, !0);
}
function ps(e, t) {
  const n = 4294967296 * t + (e >>> 0);
  return Number.isSafeInteger(n) ? n : ei(e, t);
}
function ms(e, t) {
  const n = 2147483648 & t;
  return n && (t = ~t >>> 0, (e = 1 + ~e >>> 0) == 0 && (t = t + 1 >>> 0)), typeof (e = ps(e, t)) == "number" ? n ? -e : e : n ? "-" + e : e;
}
function ei(e, t) {
  if (e >>>= 0, (t >>>= 0) <= 2097151) var n = "" + (4294967296 * t + e);
  else ji() ? n = "" + (BigInt(t) << BigInt(32) | BigInt(e)) : (e = (16777215 & e) + 6777216 * (n = 16777215 & (e >>> 24 | t << 8)) + 6710656 * (t = t >> 16 & 65535), n += 8147497 * t, t *= 2, e >= 1e7 && (n += e / 1e7 >>> 0, e %= 1e7), n >= 1e7 && (t += n / 1e7 >>> 0, n %= 1e7), n = t + Eo(n) + Eo(e));
  return n;
}
function Eo(e) {
  return e = String(e), "0000000".slice(e.length) + e;
}
function qa() {
  var e = ee, t = ye;
  if (2147483648 & t) if (ji()) e = "" + (BigInt(0 | t) << BigInt(32) | BigInt(e >>> 0));
  else {
    const [n, i] = gs(e, t);
    e = "-" + ei(n, i);
  }
  else e = ei(e, t);
  return e;
}
function Hi(e) {
  if (e.length < 16) an(Number(e));
  else if (ji()) e = BigInt(e), ee = Number(e & BigInt(4294967295)) >>> 0, ye = Number(e >> BigInt(32) & BigInt(4294967295));
  else {
    const t = +(e[0] === "-");
    ye = ee = 0;
    const n = e.length;
    for (let i = t, r = (n - t) % 6 + t; r <= n; i = r, r += 6) {
      const s = Number(e.slice(i, r));
      ye *= 1e6, ee = 1e6 * ee + s, ee >= 4294967296 && (ye += Math.trunc(ee / 4294967296), ye >>>= 0, ee >>>= 0);
    }
    if (t) {
      const [i, r] = gs(ee, ye);
      ee = i, ye = r;
    }
  }
}
function gs(e, t) {
  return t = ~t, e ? e = 1 + ~e : t += 1, [e, t];
}
const ti = typeof BigInt == "function" ? BigInt.asIntN : void 0, fu = typeof BigInt == "function" ? BigInt.asUintN : void 0, Yt = Number.isSafeInteger, Yi = Number.isFinite, kn = Math.trunc, pu = Ht(0);
function Kt(e) {
  return e == null || typeof e == "number" ? e : e === "NaN" || e === "Infinity" || e === "-Infinity" ? Number(e) : void 0;
}
function Ka(e) {
  return e == null || typeof e == "boolean" ? e : typeof e == "number" ? !!e : void 0;
}
const mu = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
function ni(e) {
  switch (typeof e) {
    case "bigint":
      return !0;
    case "number":
      return Yi(e);
    case "string":
      return mu.test(e);
    default:
      return !1;
  }
}
function zn(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Yi(e) ? 0 | e : void 0;
}
function Ja(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Yi(e) ? e >>> 0 : void 0;
}
function Mo(e) {
  if (e[0] === "-") return !1;
  const t = e.length;
  return t < 20 || t === 20 && Number(e.substring(0, 6)) < 184467;
}
function Za(e) {
  const t = e.length;
  return e[0] === "-" ? t < 20 || t === 20 && Number(e.substring(0, 7)) > -922337 : t < 19 || t === 19 && Number(e.substring(0, 6)) < 922337;
}
function Qa(e) {
  return Za(e) ? e : (Hi(e), qa());
}
function ys(e) {
  return e = kn(e), Yt(e) || (an(e), e = ms(ee, ye)), e;
}
function ec(e) {
  var t = kn(Number(e));
  return Yt(t) ? String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), Qa(e));
}
function To(e) {
  var t = kn(Number(e));
  return Yt(t) ? Ht(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), ji() ? Ht(ti(64, BigInt(e))) : Ht(Qa(e)));
}
function Po(e) {
  if (Yt(e)) e = Ht(ys(e));
  else {
    if (e = kn(e), Yt(e)) e = String(e);
    else {
      const t = String(e);
      Za(t) ? e = t : (an(e), e = qa());
    }
    e = Ht(e);
  }
  return e;
}
function Br(e) {
  return e == null ? e : typeof e == "bigint" ? (jr(e) ? e = Number(e) : (e = ti(64, e), e = jr(e) ? Number(e) : String(e)), e) : ni(e) ? typeof e == "number" ? ys(e) : ec(e) : void 0;
}
function gu(e) {
  if (e == null) return e;
  var t = typeof e;
  if (t === "bigint") return String(fu(64, e));
  if (ni(e)) {
    if (t === "string") return t = kn(Number(e)), Yt(t) && t >= 0 ? e = String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), Mo(e) || (Hi(e), e = ei(ee, ye))), e;
    if (t === "number") return (e = kn(e)) >= 0 && Yt(e) ? e : (function(n) {
      if (n < 0) {
        an(n);
        var i = ei(ee, ye);
        return n = Number(i), Yt(n) ? n : i;
      }
      return Mo(i = String(n)) ? i : (an(n), ps(ee, ye));
    })(e);
  }
}
function tc(e) {
  if (typeof e != "string") throw Error();
  return e;
}
function Rn(e) {
  if (e != null && typeof e != "string") throw Error();
  return e;
}
function An(e) {
  return e == null || typeof e == "string" ? e : void 0;
}
function bs(e, t, n, i) {
  if (e != null && typeof e == "object" && e.W === oi) return e;
  if (!Array.isArray(e)) return n ? 2 & i ? ((e = t[wo]) || (Ln((e = new t()).u), e = t[wo] = e), t = e) : t = new t() : t = void 0, t;
  let r = n = 0 | e[C];
  return r === 0 && (r |= 32 & i), r |= 2 & i, r !== n && Ae(e, r), new t(e);
}
function yu(e, t, n) {
  if (t) e: {
    if (!ni(t = e)) throw Dr("int64");
    switch (typeof t) {
      case "string":
        t = To(t);
        break e;
      case "bigint":
        t = Ht(ti(64, t));
        break e;
      default:
        t = Po(t);
    }
  }
  else e = typeof (t = e), t = t == null ? t : e === "bigint" ? Ht(ti(64, t)) : ni(t) ? e === "string" ? To(t) : Po(t) : void 0;
  return (e = t) == null ? n ? pu : void 0 : e;
}
function bu(e) {
  return e;
}
const vu = {};
let wu = (function() {
  try {
    return Oi(new class extends Map {
      constructor() {
        super();
      }
    }()), !1;
  } catch {
    return !0;
  }
})();
class Sr {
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
const xu = wu ? (Object.setPrototypeOf(Sr.prototype, Map.prototype), Object.defineProperties(Sr.prototype, { size: { value: 0, configurable: !0, enumerable: !0, writable: !0 } }), Sr) : class extends Map {
  constructor() {
    super();
  }
};
function Co(e) {
  return e;
}
function _r(e) {
  if (2 & e.M) throw Error("Cannot mutate an immutable Map");
}
var St = class extends xu {
  constructor(e, t, n = Co, i = Co) {
    super();
    let r = 0 | e[C];
    r |= 64, Ae(e, r), this.M = r, this.I = t, this.S = n, this.X = this.I ? ku : i;
    for (let s = 0; s < e.length; s++) {
      const o = e[s], a = n(o[0], !1, !0);
      let c = o[1];
      t ? c === void 0 && (c = null) : c = i(o[1], !1, !0, void 0, void 0, r), super.set(a, c);
    }
  }
  La() {
    var e = Mu;
    if (this.size !== 0) return Array.from(super.entries(), ((t) => (t[0] = e(t[0]), t[1] = e(t[1]), t)));
  }
  da(e = Au) {
    const t = [], n = super.entries();
    for (var i; !(i = n.next()).done; ) (i = i.value)[0] = e(i[0]), i[1] = e(i[1]), t.push(i);
    return t;
  }
  clear() {
    _r(this), super.clear();
  }
  delete(e) {
    return _r(this), super.delete(this.S(e, !0, !1));
  }
  entries() {
    if (this.I) {
      var e = super.keys();
      e = new ko(e, Su, this);
    } else e = super.entries();
    return e;
  }
  values() {
    if (this.I) {
      var e = super.keys();
      e = new ko(e, St.prototype.get, this);
    } else e = super.values();
    return e;
  }
  forEach(e, t) {
    this.I ? super.forEach(((n, i, r) => {
      e.call(t, r.get(i), i, r);
    })) : super.forEach(e, t);
  }
  set(e, t) {
    return _r(this), (e = this.S(e, !0, !1)) == null ? this : t == null ? (super.delete(e), this) : super.set(e, this.X(t, !0, !0, this.I, !1, this.M));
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
function ku(e, t, n, i, r, s) {
  return e = bs(e, i, n, s), r && (e = Vi(e)), e;
}
function Au(e) {
  return e;
}
function Su(e) {
  return [e, this.get(e)];
}
let _u, nc, ic, Eu;
function Lo() {
  return _u ||= new St(Ln([]), void 0, void 0, void 0, vu);
}
function Gr(e, t, n, i, r) {
  if (e != null) {
    if (Array.isArray(e)) {
      const s = 0 | e[C];
      return e.length === 0 && 1 & s ? void 0 : r && 2 & s ? e : Wi(e, t, n, i !== void 0, r);
    }
    return t(e, i);
  }
}
function Wi(e, t, n, i, r) {
  const s = i || n ? 0 | e[C] : 0, o = i ? !!(32 & s) : void 0;
  let a = 0;
  const c = (i = Ue(e)).length;
  for (let g = 0; g < c; g++) {
    var l = i[g];
    if (g === c - 1 && Bi(l)) {
      var h = t, f = n, p = o, m = r;
      let w;
      for (let v in l) {
        const S = Gr(l[v], h, f, p, m);
        S != null && ((w ??= {})[v] = S);
      }
      l = w;
    } else l = Gr(i[g], t, n, o, r);
    i[g] = l, l != null && (a = g + 1);
  }
  return a < c && (i.length = a), n && ((e = ds(e)) && (i[xn] = Ue(e)), n(s, i)), i;
}
function Mu(e) {
  return Gr(e, vs, void 0, void 0, !1);
}
function vs(e) {
  switch (typeof e) {
    case "number":
      return Number.isFinite(e) ? e : "" + e;
    case "bigint":
      return jr(e) ? Number(e) : "" + e;
    case "boolean":
      return e ? 1 : 0;
    case "object":
      if (sn(e)) return sn(e) && ls(Wa), bo(e);
      if (e.W === oi) return rc(e);
      if (e instanceof It) {
        const t = e.g;
        return t == null ? "" : typeof t == "string" ? t : e.g = bo(t);
      }
      return e instanceof St ? e.La() : void 0;
  }
  return e;
}
function rc(e) {
  var t = e.u;
  e = Wi(t, vs, void 0, void 0, !1);
  var n = 0 | t[C];
  if ((t = e.length) && !(512 & n)) {
    var i = e[t - 1], r = !1;
    Bi(i) ? (t--, r = !0) : i = void 0;
    var s = t - (n = 512 & n ? 0 : -1), o = (nc ?? bu)(s, n, e, i);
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
function Wt(e, t, n) {
  return e = sc(e, t[0], t[1], n ? 1 : 2), t !== ic && n && Ni(e, 8192), e;
}
function sc(e, t, n, i) {
  if (e == null) {
    var r = 96;
    n ? (e = [n], r |= 512) : e = [], t && (r = -16760833 & r | (1023 & t) << 14);
  } else {
    if (!Array.isArray(e)) throw Error("narr");
    if (8192 & (r = 0 | e[C]) || !(64 & r) || 2 & r || ls(iu), 1024 & r) throw Error("farr");
    if (64 & r) return e;
    if (i === 1 || i === 2 || (r |= 64), n && (r |= 512, n !== e[0])) throw Error("mid");
    e: {
      var s = (n = e).length;
      if (s) {
        var o = s - 1;
        if (Bi(i = n[o])) {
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
  return Ae(e, r), e;
}
function Ur(e, t, n = Nr) {
  if (e != null) {
    if (Ba && e instanceof Uint8Array) return t ? e : new Uint8Array(e);
    if (Array.isArray(e)) {
      var i = 0 | e[C];
      return 2 & i ? e : (t &&= i === 0 || !!(32 & i) && !(64 & i || !(16 & i)), t ? (Ae(e, 34 | i), 4 & i && Object.freeze(e), e) : Wi(e, Ur, 4 & i ? Nr : n, !0, !0));
    }
    return e.W === oi ? e = 2 & (i = 0 | (n = e.u)[C]) ? e : new e.constructor(Xi(n, i, !0)) : e instanceof St && !(2 & e.M) && (n = Ln(e.da(Ur)), e = new St(n, e.I, e.S, e.X)), e;
  }
}
function Xi(e, t, n) {
  const i = n || 2 & t ? Nr : ru, r = !!(32 & t);
  return e = (function(s, o, a) {
    const c = Ue(s);
    var l = c.length;
    const h = 256 & o ? c[l - 1] : void 0;
    for (l += h ? -1 : 0, o = 512 & o ? 1 : 0; o < l; o++) c[o] = a(c[o]);
    if (h) {
      o = c[o] = {};
      for (const f in h) o[f] = a(h[f]);
    }
    return (s = ds(s)) && (c[xn] = Ue(s)), c;
  })(e, t, ((s) => Ur(s, r, i))), Ni(e, 32 | (n ? 2 : 0)), e;
}
function Vi(e) {
  const t = e.u, n = 0 | t[C];
  return 2 & n ? new e.constructor(Xi(t, n, !1)) : e;
}
function Sn(e, t) {
  return jt(e = e.u, 0 | e[C], t);
}
function jt(e, t, n) {
  if (n === -1) return null;
  const i = n + (512 & t ? 0 : -1), r = e.length - 1;
  return i >= r && 256 & t ? e[r][n] : i <= r ? e[i] : void 0;
}
function ie(e, t, n) {
  const i = e.u;
  let r = 0 | i[C];
  return qt(r), fe(i, r, t, n), e;
}
function fe(e, t, n, i) {
  const r = 512 & t ? 0 : -1, s = n + r;
  var o = e.length - 1;
  return s >= o && 256 & t ? (e[o][n] = i, t) : s <= o ? (e[s] = i, t) : (i !== void 0 && (n >= (o = t >> 14 & 1023 || 536870912) ? i != null && (e[o + r] = { [n]: i }, Ae(e, t |= 256)) : e[s] = i), t);
}
function vi(e, t) {
  let n = 0 | (e = e.u)[C];
  const i = jt(e, n, t), r = Kt(i);
  return r != null && r !== i && fe(e, n, t, r), r;
}
function oc(e) {
  let t = 0 | (e = e.u)[C];
  const n = jt(e, t, 1), i = hs(n, !0);
  return i != null && i !== n && fe(e, t, 1, i), i;
}
function tn() {
  return su === void 0 ? 2 : 4;
}
function nn(e, t, n, i, r) {
  const s = e.u, o = 2 & (e = 0 | s[C]) ? 1 : i;
  r = !!r;
  let a = 0 | (i = ws(s, e, t))[C];
  if (!(4 & a)) {
    4 & a && (i = Ue(i), a = Ft(a, e), e = fe(s, e, t, i));
    let c = 0, l = 0;
    for (; c < i.length; c++) {
      const h = n(i[c]);
      h != null && (i[l++] = h);
    }
    l < c && (i.length = l), a = xs(a, e), n = -2049 & (20 | a), a = n &= -4097, Ae(i, a), 2 & a && Object.freeze(i);
  }
  return o === 1 || o === 4 && 32 & a ? Rt(a) || (r = a, a |= 2, a !== r && Ae(i, a), Object.freeze(i)) : (o === 2 && Rt(a) && (i = Ue(i), a = Ft(a, e), a = Xt(a, e, r), Ae(i, a), e = fe(s, e, t, i)), Rt(a) || (t = a, a = Xt(a, e, r), a !== t && Ae(i, a))), i;
}
function ws(e, t, n) {
  return e = jt(e, t, n), Array.isArray(e) ? e : us;
}
function xs(e, t) {
  return e === 0 && (e = Ft(e, t)), 1 | e;
}
function Rt(e) {
  return !!(2 & e) && !!(4 & e) || !!(1024 & e);
}
function ac(e) {
  e = Ue(e);
  for (let t = 0; t < e.length; t++) {
    const n = e[t] = Ue(e[t]);
    Array.isArray(n[1]) && (n[1] = Ln(n[1]));
  }
  return e;
}
function Hr(e, t, n, i) {
  let r = 0 | (e = e.u)[C];
  qt(r), fe(e, r, t, (i === "0" ? Number(n) === 0 : n === i) ? void 0 : n);
}
function In(e, t, n, i) {
  qt(t);
  let r = ws(e, t, n);
  const s = r !== us;
  if (64 & t || !(8192 & t) || !s) {
    const o = s ? 0 | r[C] : 0;
    let a = o;
    (!s || 2 & a || Rt(a) || 4 & a && !(32 & a)) && (r = Ue(r), a = Ft(a, t), t = fe(e, t, n, r)), a = -13 & xs(a, t), a = Xt(i ? -17 & a : 16 | a, t, !0), a !== o && Ae(r, a);
  }
  return r;
}
function Er(e, t) {
  var n = qc;
  return As(ks(e = e.u), e, 0 | e[C], n) === t ? t : -1;
}
function ks(e) {
  if (Di) return e[Gn] ?? (e[Gn] = /* @__PURE__ */ new Map());
  if (Gn in e) return e[Gn];
  const t = /* @__PURE__ */ new Map();
  return Object.defineProperty(e, Gn, { value: t }), t;
}
function cc(e, t, n, i) {
  const r = ks(e), s = As(r, e, t, n);
  return s !== i && (s && (t = fe(e, t, s)), r.set(n, i)), t;
}
function As(e, t, n, i) {
  let r = e.get(i);
  if (r != null) return r;
  r = 0;
  for (let s = 0; s < i.length; s++) {
    const o = i[s];
    jt(t, n, o) != null && (r !== 0 && (n = fe(t, n, r)), r = o);
  }
  return e.set(i, r), r;
}
function Ss(e, t, n) {
  let i = 0 | e[C];
  const r = jt(e, i, n);
  let s;
  if (r != null && r.W === oi) return (t = Vi(r)) !== r && fe(e, i, n, t), t.u;
  if (Array.isArray(r)) {
    const o = 0 | r[C];
    s = 2 & o ? Wt(Xi(r, o, !1), t, !0) : 64 & o ? r : Wt(s, t, !0);
  } else s = Wt(void 0, t, !0);
  return s !== r && fe(e, i, n, s), s;
}
function lc(e, t, n) {
  let i = 0 | (e = e.u)[C];
  const r = jt(e, i, n);
  return (t = bs(r, t, !1, i)) !== r && t != null && fe(e, i, n, t), t;
}
function H(e, t, n) {
  if ((t = lc(e, t, n)) == null) return t;
  let i = 0 | (e = e.u)[C];
  if (!(2 & i)) {
    const r = Vi(t);
    r !== t && fe(e, i, n, t = r);
  }
  return t;
}
function uc(e, t, n, i, r, s, o) {
  e = e.u;
  var a = !!(2 & t);
  const c = a ? 1 : r;
  s = !!s, o &&= !a;
  var l = 0 | (r = ws(e, t, i))[C];
  if (!(a = !!(4 & l))) {
    var h = r, f = t;
    const p = !!(2 & (l = xs(l, t)));
    p && (f |= 2);
    let m = !p, g = !0, w = 0, v = 0;
    for (; w < h.length; w++) {
      const S = bs(h[w], n, !1, f);
      if (S instanceof n) {
        if (!p) {
          const x = !!(2 & (0 | S.u[C]));
          m &&= !x, g &&= x;
        }
        h[v++] = S;
      }
    }
    v < w && (h.length = v), l |= 4, l = g ? 16 | l : -17 & l, Ae(h, l = m ? 8 | l : -9 & l), p && Object.freeze(h);
  }
  if (o && !(8 & l || !r.length && (c === 1 || c === 4 && 32 & l))) {
    for (Rt(l) && (r = Ue(r), l = Ft(l, t), t = fe(e, t, i, r)), n = r, o = l, h = 0; h < n.length; h++) (l = n[h]) !== (f = Vi(l)) && (n[h] = f);
    o |= 8, Ae(n, o = n.length ? -17 & o : 16 | o), l = o;
  }
  return c === 1 || c === 4 && 32 & l ? Rt(l) || (t = l, (l |= !r.length || 16 & l && (!a || 32 & l) ? 2 : 1024) !== t && Ae(r, l), Object.freeze(r)) : (c === 2 && Rt(l) && (Ae(r = Ue(r), l = Xt(l = Ft(l, t), t, s)), t = fe(e, t, i, r)), Rt(l) || (i = l, (l = Xt(l, t, s)) !== i && Ae(r, l))), r;
}
function Dt(e, t, n) {
  const i = 0 | e.u[C];
  return uc(e, i, t, n, tn(), !1, !(2 & i));
}
function z(e, t, n, i) {
  return i == null && (i = void 0), ie(e, n, i);
}
function Vn(e, t, n, i) {
  i == null && (i = void 0);
  e: {
    let r = 0 | (e = e.u)[C];
    if (qt(r), i == null) {
      const s = ks(e);
      if (As(s, e, r, n) !== t) break e;
      s.set(n, 0);
    } else r = cc(e, r, n, t);
    fe(e, r, t, i);
  }
}
function Ft(e, t) {
  return -1025 & (e = 32 | (2 & t ? 2 | e : -3 & e));
}
function Xt(e, t, n) {
  return 32 & t && n || (e &= -33), e;
}
function $i(e, t, n) {
  qt(0 | e.u[C]), nn(e, t, An, 2, !0).push(tc(n));
}
function Ti(e, t, n, i) {
  const r = 0 | e.u[C];
  qt(r), e = uc(e, r, n, t, 2, !0), i = i ?? new n(), e.push(i), e[C] = 2 & (0 | i.u[C]) ? -9 & e[C] : -17 & e[C];
}
function ct(e, t) {
  return zn(Sn(e, t));
}
function lt(e, t) {
  return An(Sn(e, t));
}
function we(e, t) {
  return vi(e, t) ?? 0;
}
function ii(e, t, n) {
  if (n != null && typeof n != "boolean") throw e = typeof n, Error(`Expected boolean but got ${e != "object" ? e : n ? Array.isArray(n) ? "array" : e : "null"}: ${n}`);
  ie(e, t, n);
}
function _t(e, t, n) {
  if (n != null) {
    if (typeof n != "number" || !Yi(n)) throw Dr("int32");
    n |= 0;
  }
  ie(e, t, n);
}
function T(e, t, n) {
  if (n != null && typeof n != "number") throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);
  ie(e, t, n);
}
function Pi(e, t, n) {
  {
    const o = e.u;
    let a = 0 | o[C];
    if (qt(a), n == null) fe(o, a, t);
    else {
      var i = e = 0 | n[C], r = Rt(e), s = r || Object.isFrozen(n);
      for (r || (e = 0), s || (n = Ue(n), i = 0, e = Xt(e = Ft(e, a), a, !0), s = !1), e |= 21, r = 0; r < n.length; r++) {
        const c = n[r], l = tc(c);
        Object.is(c, l) || (s && (n = Ue(n), i = 0, e = Xt(e = Ft(e, a), a, !0), s = !1), n[r] = l);
      }
      e !== i && (s && (n = Ue(n), e = Xt(e = Ft(e, a), a, !0)), Ae(n, e)), fe(o, a, t, n);
    }
  }
}
function hc(e, t) {
  return Error(`Invalid wire type: ${e} (at position ${t})`);
}
function _s() {
  return Error("Failed to read varint, encoding is invalid.");
}
function dc(e, t) {
  return Error(`Tried to read past the end of the data ${t} > ${e}`);
}
function Es(e) {
  if (typeof e == "string") return { buffer: Ua(e), O: !1 };
  if (Array.isArray(e)) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === Uint8Array) return { buffer: e, O: !1 };
  if (e.constructor === ArrayBuffer) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === It) return { buffer: cs(e) || new Uint8Array(0), O: !0 };
  if (e instanceof Uint8Array) return { buffer: new Uint8Array(e.buffer, e.byteOffset, e.byteLength), O: !1 };
  throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
}
function Ms(e, t) {
  let n, i = 0, r = 0, s = 0;
  const o = e.h;
  let a = e.g;
  do
    n = o[a++], i |= (127 & n) << s, s += 7;
  while (s < 32 && 128 & n);
  for (s > 32 && (r |= (127 & n) >> 4), s = 3; s < 32 && 128 & n; s += 7) n = o[a++], r |= (127 & n) << s;
  if (rn(e, a), n < 128) return t(i >>> 0, r >>> 0);
  throw _s();
}
function Ts(e) {
  let t = 0, n = e.g;
  const i = n + 10, r = e.h;
  for (; n < i; ) {
    const s = r[n++];
    if (t |= s, (128 & s) == 0) return rn(e, n), !!(127 & t);
  }
  throw _s();
}
function Vt(e) {
  const t = e.h;
  let n = e.g, i = t[n++], r = 127 & i;
  if (128 & i && (i = t[n++], r |= (127 & i) << 7, 128 & i && (i = t[n++], r |= (127 & i) << 14, 128 & i && (i = t[n++], r |= (127 & i) << 21, 128 & i && (i = t[n++], r |= i << 28, 128 & i && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++]))))) throw _s();
  return rn(e, n), r;
}
function Nt(e) {
  return Vt(e) >>> 0;
}
function Yr(e) {
  var t = e.h;
  const n = e.g, i = t[n], r = t[n + 1], s = t[n + 2];
  return t = t[n + 3], rn(e, e.g + 4), (i << 0 | r << 8 | s << 16 | t << 24) >>> 0;
}
function Wr(e) {
  var t = Yr(e);
  e = 2 * (t >> 31) + 1;
  const n = t >>> 23 & 255;
  return t &= 8388607, n == 255 ? t ? NaN : e * (1 / 0) : n == 0 ? 1401298464324817e-60 * e * t : e * Math.pow(2, n - 150) * (t + 8388608);
}
function Tu(e) {
  return Vt(e);
}
function Mr(e, t, { aa: n = !1 } = {}) {
  e.aa = n, t && (t = Es(t), e.h = t.buffer, e.m = t.O, e.j = 0, e.l = e.h.length, e.g = e.j);
}
function rn(e, t) {
  if (e.g = t, t > e.l) throw dc(e.l, t);
}
function fc(e, t) {
  if (t < 0) throw Error(`Tried to read a negative byte length: ${t}`);
  const n = e.g, i = n + t;
  if (i > e.l) throw dc(t, e.l - n);
  return e.g = i, n;
}
function pc(e, t) {
  if (t == 0) return on();
  var n = fc(e, t);
  return e.aa && e.m ? n = e.h.subarray(n, n + t) : (e = e.h, n = n === (t = n + t) ? new Uint8Array(0) : du ? e.slice(n, t) : new Uint8Array(e.subarray(n, t))), n.length == 0 ? on() : new It(n, wn);
}
St.prototype.toJSON = void 0;
var zo = [];
function mc(e) {
  var t = e.g;
  if (t.g == t.l) return !1;
  e.l = e.g.g;
  var n = Nt(e.g);
  if (t = n >>> 3, !((n &= 7) >= 0 && n <= 5)) throw hc(n, e.l);
  if (t < 1) throw Error(`Invalid field number: ${t} (at position ${e.l})`);
  return e.m = t, e.h = n, !0;
}
function wi(e) {
  switch (e.h) {
    case 0:
      e.h != 0 ? wi(e) : Ts(e.g);
      break;
    case 1:
      rn(e = e.g, e.g + 8);
      break;
    case 2:
      if (e.h != 2) wi(e);
      else {
        var t = Nt(e.g);
        rn(e = e.g, e.g + t);
      }
      break;
    case 5:
      rn(e = e.g, e.g + 4);
      break;
    case 3:
      for (t = e.m; ; ) {
        if (!mc(e)) throw Error("Unmatched start-group tag: stream EOF");
        if (e.h == 4) {
          if (e.m != t) throw Error("Unmatched end-group tag");
          break;
        }
        wi(e);
      }
      break;
    default:
      throw hc(e.h, e.l);
  }
}
function ai(e, t, n) {
  const i = e.g.l, r = Nt(e.g), s = e.g.g + r;
  let o = s - i;
  if (o <= 0 && (e.g.l = s, n(t, e, void 0, void 0, void 0), o = s - e.g.g), o) throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r - o} bytes, either the data ended unexpectedly or the message misreported its own length`);
  return e.g.g = s, e.g.l = i, t;
}
function Ps(e) {
  var t = Nt(e.g), n = fc(e = e.g, t);
  if (e = e.h, Vl) {
    var i, r = e;
    (i = wr) || (i = wr = new TextDecoder("utf-8", { fatal: !0 })), t = n + t, r = n === 0 && t === r.length ? r : r.subarray(n, t);
    try {
      var s = i.decode(r);
    } catch (a) {
      if (hi === void 0) {
        try {
          i.decode(new Uint8Array([128]));
        } catch {
        }
        try {
          i.decode(new Uint8Array([97])), hi = !0;
        } catch {
          hi = !1;
        }
      }
      throw !hi && (wr = void 0), a;
    }
  } else {
    t = (s = n) + t, n = [];
    let a, c = null;
    for (; s < t; ) {
      var o = e[s++];
      o < 128 ? n.push(o) : o < 224 ? s >= t ? Qt() : (a = e[s++], o < 194 || (192 & a) != 128 ? (s--, Qt()) : n.push((31 & o) << 6 | 63 & a)) : o < 240 ? s >= t - 1 ? Qt() : (a = e[s++], (192 & a) != 128 || o === 224 && a < 160 || o === 237 && a >= 160 || (192 & (i = e[s++])) != 128 ? (s--, Qt()) : n.push((15 & o) << 12 | (63 & a) << 6 | 63 & i)) : o <= 244 ? s >= t - 2 ? Qt() : (a = e[s++], (192 & a) != 128 || a - 144 + (o << 28) >> 30 != 0 || (192 & (i = e[s++])) != 128 || (192 & (r = e[s++])) != 128 ? (s--, Qt()) : (o = (7 & o) << 18 | (63 & a) << 12 | (63 & i) << 6 | 63 & r, o -= 65536, n.push(55296 + (o >> 10 & 1023), 56320 + (1023 & o)))) : Qt(), n.length >= 8192 && (c = po(c, n), n.length = 0);
    }
    s = po(c, n);
  }
  return s;
}
function gc(e) {
  const t = Nt(e.g);
  return pc(e.g, t);
}
function qi(e, t, n) {
  var i = Nt(e.g);
  for (i = e.g.g + i; e.g.g < i; ) n.push(t(e.g));
}
var di = [];
function mt(e, t, n) {
  t.g ? t.m(e, t.g, t.h, n) : t.m(e, t.h, n);
}
var M = class {
  constructor(e, t) {
    this.u = sc(e, t);
  }
  toJSON() {
    try {
      var e = rc(this);
    } finally {
      nc = void 0;
    }
    return e;
  }
  l() {
    var e = uh;
    return e.g ? e.l(this, e.g, e.h) : e.l(this, e.h, e.defaultValue);
  }
  clone() {
    const e = this.u;
    return new this.constructor(Xi(e, 0 | e[C], !1));
  }
  O() {
    return !!(2 & (0 | this.u[C]));
  }
};
function Ro(e) {
  return e ? /^\d+$/.test(e) ? (Hi(e), new Xr(ee, ye)) : null : Pu ||= new Xr(0, 0);
}
M.prototype.W = oi, M.prototype.toString = function() {
  return this.u.toString();
};
var Xr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let Pu;
function Io(e) {
  return e ? /^-?\d+$/.test(e) ? (Hi(e), new Vr(ee, ye)) : null : Cu ||= new Vr(0, 0);
}
var Vr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let Cu;
function gn(e, t, n) {
  for (; n > 0 || t > 127; ) e.g.push(127 & t | 128), t = (t >>> 7 | n << 25) >>> 0, n >>>= 7;
  e.g.push(t);
}
function Fn(e, t) {
  for (; t > 127; ) e.g.push(127 & t | 128), t >>>= 7;
  e.g.push(t);
}
function Ki(e, t) {
  if (t >= 0) Fn(e, t);
  else {
    for (let n = 0; n < 9; n++) e.g.push(127 & t | 128), t >>= 7;
    e.g.push(1);
  }
}
function ri(e, t) {
  e.g.push(t >>> 0 & 255), e.g.push(t >>> 8 & 255), e.g.push(t >>> 16 & 255), e.g.push(t >>> 24 & 255);
}
function _n(e, t) {
  t.length !== 0 && (e.l.push(t), e.h += t.length);
}
function Ze(e, t, n) {
  Fn(e.g, 8 * t + n);
}
function Cs(e, t) {
  return Ze(e, t, 2), t = e.g.end(), _n(e, t), t.push(e.h), t;
}
function Ls(e, t) {
  var n = t.pop();
  for (n = e.h + e.g.length() - n; n > 127; ) t.push(127 & n | 128), n >>>= 7, e.h++;
  t.push(n), e.h++;
}
function Ji(e, t, n) {
  Ze(e, t, 2), Fn(e.g, n.length), _n(e, e.g.end()), _n(e, n);
}
function Ci(e, t, n, i) {
  n != null && (t = Cs(e, t), i(n, e), Ls(e, t));
}
function gt() {
  const e = class {
    constructor() {
      throw Error();
    }
  };
  return Object.setPrototypeOf(e, e.prototype), e;
}
var zs = gt(), yc = gt(), Rs = gt(), Is = gt(), bc = gt(), vc = gt(), Fs = gt(), wc = gt(), xc = gt(), On = class {
  constructor(e, t, n) {
    this.g = e, this.h = t, e = zs, this.l = !!e && n === e || !1;
  }
};
function Zi(e, t) {
  return new On(e, t, zs);
}
function kc(e, t, n, i, r) {
  Ci(e, n, Ec(t, i), r);
}
const Lu = Zi((function(e, t, n, i, r) {
  return e.h === 2 && (ai(e, Ss(t, i, n), r), !0);
}), kc), zu = Zi((function(e, t, n, i, r) {
  return e.h === 2 && (ai(e, Ss(t, i, n), r), !0);
}), kc);
var Qi = Symbol(), Os = Symbol(), Fo = Symbol(), Oo = Symbol();
let Ac, Sc;
function cn(e, t, n, i) {
  var r = i[e];
  if (r) return r;
  (r = {}).Ma = i, r.T = (function(f) {
    switch (typeof f) {
      case "boolean":
        return ic ||= [0, void 0, !0];
      case "number":
        return f > 0 ? void 0 : f === 0 ? Eu ||= [0, void 0] : [-f, void 0];
      case "string":
        return [0, f];
      case "object":
        return f;
    }
  })(i[0]);
  var s = i[1];
  let o = 1;
  s && s.constructor === Object && (r.ga = s, typeof (s = i[++o]) == "function" && (r.la = !0, Ac ??= s, Sc ??= i[o + 1], s = i[o += 2]));
  const a = {};
  for (; s && Array.isArray(s) && s.length && typeof s[0] == "number" && s[0] > 0; ) {
    for (var c = 0; c < s.length; c++) a[s[c]] = s;
    s = i[++o];
  }
  for (c = 1; s !== void 0; ) {
    let f;
    typeof s == "number" && (c += s, s = i[++o]);
    var l = void 0;
    if (s instanceof On ? f = s : (f = Lu, o--), f?.l) {
      s = i[++o], l = i;
      var h = o;
      typeof s == "function" && (s = s(), l[h] = s), l = s;
    }
    for (h = c + 1, typeof (s = i[++o]) == "number" && s < 0 && (h -= s, s = i[++o]); c < h; c++) {
      const p = a[c];
      l ? n(r, c, f, l, p) : t(r, c, f, p);
    }
  }
  return i[e] = r;
}
function _c(e) {
  return Array.isArray(e) ? e[0] instanceof On ? e : [zu, e] : [e, void 0];
}
function Ec(e, t) {
  return e instanceof M ? e.u : Array.isArray(e) ? Wt(e, t, !1) : void 0;
}
function Ds(e, t, n, i) {
  const r = n.g;
  e[t] = i ? (s, o, a) => r(s, o, a, i) : r;
}
function Ns(e, t, n, i, r) {
  const s = n.g;
  let o, a;
  e[t] = (c, l, h) => s(c, l, h, a ||= cn(Os, Ds, Ns, i).T, o ||= js(i), r);
}
function js(e) {
  let t = e[Fo];
  if (t != null) return t;
  const n = cn(Os, Ds, Ns, e);
  return t = n.la ? (i, r) => Ac(i, r, n) : (i, r) => {
    const s = 0 | i[C];
    for (; mc(r) && r.h != 4; ) {
      var o = r.m, a = n[o];
      if (a == null) {
        var c = n.ga;
        c && (c = c[o]) && (c = Ru(c)) != null && (a = n[o] = c);
      }
      a != null && a(r, i, o) || (o = (a = r).l, wi(a), a.fa ? a = void 0 : (c = a.g.g - o, a.g.g = o, a = pc(a.g, c)), o = i, a && ((c = o[xn]) ? c.push(a) : o[xn] = [a]));
    }
    return 8192 & s && Ln(i), !0;
  }, e[Fo] = t;
}
function Ru(e) {
  const t = (e = _c(e))[0].g;
  if (e = e[1]) {
    const n = js(e), i = cn(Os, Ds, Ns, e).T;
    return (r, s, o) => t(r, s, o, i, n);
  }
  return t;
}
function er(e, t, n) {
  e[t] = n.h;
}
function tr(e, t, n, i) {
  let r, s;
  const o = n.h;
  e[t] = (a, c, l) => o(a, c, l, s ||= cn(Qi, er, tr, i).T, r ||= Mc(i));
}
function Mc(e) {
  let t = e[Oo];
  if (!t) {
    const n = cn(Qi, er, tr, e);
    t = (i, r) => Tc(i, r, n), e[Oo] = t;
  }
  return t;
}
function Tc(e, t, n) {
  (function(i, r, s) {
    const o = 512 & r ? 0 : -1, a = i.length, c = a + ((r = 64 & r ? 256 & r : !!a && Bi(i[a - 1])) ? -1 : 0);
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
          var l = (c = _c(c))[0].h;
          if (c = c[1]) {
            const h = Mc(c), f = cn(Qi, er, tr, c).T;
            c = o.la ? Sc(f, h) : (p, m, g) => l(p, m, g, f, h);
          } else c = l;
          return o[a] = c;
        }
      })(n, i);
      s && s(t, r, i);
    }
  })), (e = ds(e)) && (function(i, r) {
    _n(i, i.g.end());
    for (let s = 0; s < r.length; s++) _n(i, cs(r[s]) || new Uint8Array(0));
  })(t, e);
}
function Dn(e, t) {
  if (Array.isArray(t)) {
    var n = 0 | t[C];
    if (4 & n) return t;
    for (var i = 0, r = 0; i < t.length; i++) {
      const s = e(t[i]);
      s != null && (t[r++] = s);
    }
    return r < i && (t.length = r), Ae(t, -6145 & (5 | n)), 2 & n && Object.freeze(t), t;
  }
}
function Ne(e, t, n) {
  return new On(e, t, n);
}
function Nn(e, t, n) {
  return new On(e, t, n);
}
function je(e, t, n) {
  fe(e, 0 | e[C], t, n);
}
var Iu = Zi((function(e, t, n, i, r) {
  return e.h === 2 && (e = ai(e, Wt([void 0, void 0], i, !0), r), qt(i = 0 | t[C]), (r = jt(t, i, n)) instanceof St ? (2 & r.M) != 0 ? ((r = r.da()).push(e), fe(t, i, n, r)) : r.Ja(e) : Array.isArray(r) ? (2 & (0 | r[C]) && fe(t, i, n, r = ac(r)), r.push(e)) : fe(t, i, n, [e]), !0);
}), (function(e, t, n, i, r) {
  if (t instanceof St) t.forEach(((s, o) => {
    Ci(e, n, Wt([o, s], i, !1), r);
  }));
  else if (Array.isArray(t)) for (let s = 0; s < t.length; s++) {
    const o = t[s];
    Array.isArray(o) && Ci(e, n, Wt(o, i, !1), r);
  }
}));
function Pc(e, t, n) {
  if (t = (function(i) {
    if (i == null) return i;
    const r = typeof i;
    if (r === "bigint") return String(ti(64, i));
    if (ni(i)) {
      if (r === "string") return ec(i);
      if (r === "number") return ys(i);
    }
  })(t), t != null && (typeof t == "string" && Io(t), t != null))
    switch (Ze(e, n, 0), typeof t) {
      case "number":
        e = e.g, an(t), gn(e, ee, ye);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Vr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), gn(e.g, n.h, n.g);
        break;
      default:
        n = Io(t), gn(e.g, n.h, n.g);
    }
}
function Cc(e, t, n) {
  (t = zn(t)) != null && t != null && (Ze(e, n, 0), Ki(e.g, t));
}
function Lc(e, t, n) {
  (t = Ka(t)) != null && (Ze(e, n, 0), e.g.g.push(t ? 1 : 0));
}
function zc(e, t, n) {
  (t = An(t)) != null && Ji(e, n, Da(t));
}
function Rc(e, t, n, i, r) {
  Ci(e, n, Ec(t, i), r);
}
function Ic(e, t, n) {
  t == null || typeof t == "string" || t instanceof It || (sn(t) ? sn(t) && ls(Wa) : t = void 0), t != null && Ji(e, n, Es(t).buffer);
}
function Fc(e, t, n) {
  return (e.h === 5 || e.h === 2) && (t = In(t, 0 | t[C], n, !1), e.h == 2 ? qi(e, Wr, t) : t.push(Wr(e.g)), !0);
}
var Lt = Ne((function(e, t, n) {
  if (e.h !== 1) return !1;
  var i = e.g;
  e = Yr(i);
  const r = Yr(i);
  i = 2 * (r >> 31) + 1;
  const s = r >>> 20 & 2047;
  return e = 4294967296 * (1048575 & r) + e, je(t, n, s == 2047 ? e ? NaN : i * (1 / 0) : s == 0 ? 5e-324 * i * e : i * Math.pow(2, s - 1075) * (e + 4503599627370496)), !0;
}), (function(e, t, n) {
  (t = Kt(t)) != null && (Ze(e, n, 1), e = e.g, (n = $a ||= new DataView(new ArrayBuffer(8))).setFloat64(0, +t, !0), ee = n.getUint32(0, !0), ye = n.getUint32(4, !0), ri(e, ee), ri(e, ye));
}), gt()), Se = Ne((function(e, t, n) {
  return e.h === 5 && (je(t, n, Wr(e.g)), !0);
}), (function(e, t, n) {
  (t = Kt(t)) != null && (Ze(e, n, 5), e = e.g, fs(t), ri(e, ee));
}), Fs), Fu = Nn(Fc, (function(e, t, n) {
  if ((t = Dn(Kt, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (Ze(i, r, 5), i = i.g, fs(s), ri(i, ee));
  }
}), Fs), Bs = Nn(Fc, (function(e, t, n) {
  if ((t = Dn(Kt, t)) != null && t.length) {
    Ze(e, n, 2), Fn(e.g, 4 * t.length);
    for (let i = 0; i < t.length; i++) n = e.g, fs(t[i]), ri(n, ee);
  }
}), Fs), $t = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, Ms(e.g, ms)), !0);
}), Pc, vc), Tr = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, (e = Ms(e.g, ms)) === 0 ? void 0 : e), !0);
}), Pc, vc), Ou = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, Ms(e.g, ps)), !0);
}), (function(e, t, n) {
  if ((t = gu(t)) != null && (typeof t == "string" && Ro(t), t != null))
    switch (Ze(e, n, 0), typeof t) {
      case "number":
        e = e.g, an(t), gn(e, ee, ye);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Xr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), gn(e.g, n.h, n.g);
        break;
      default:
        n = Ro(t), gn(e.g, n.h, n.g);
    }
}), gt()), be = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, Vt(e.g)), !0);
}), Cc, Is), nr = Nn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = In(t, 0 | t[C], n, !1), e.h == 2 ? qi(e, Vt, t) : t.push(Vt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Dn(zn, t)) != null && t.length) {
    n = Cs(e, n);
    for (let i = 0; i < t.length; i++) Ki(e.g, t[i]);
    Ls(e, n);
  }
}), Is), pn = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, (e = Vt(e.g)) === 0 ? void 0 : e), !0);
}), Cc, Is), le = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, Ts(e.g)), !0);
}), Lc, yc), yn = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, (e = Ts(e.g)) === !1 ? void 0 : e), !0);
}), Lc, yc), Ie = Nn((function(e, t, n) {
  return e.h === 2 && (e = Ps(e), In(t, 0 | t[C], n, !1).push(e), !0);
}), (function(e, t, n) {
  if ((t = Dn(An, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && Ji(i, r, Da(s));
  }
}), Rs), Ut = Ne((function(e, t, n) {
  return e.h === 2 && (je(t, n, (e = Ps(e)) === "" ? void 0 : e), !0);
}), zc, Rs), q = Ne((function(e, t, n) {
  return e.h === 2 && (je(t, n, Ps(e)), !0);
}), zc, Rs), Me = (function(e, t, n = zs) {
  return new On(e, t, n);
})((function(e, t, n, i, r) {
  return e.h === 2 && (i = Wt(void 0, i, !0), In(t, 0 | t[C], n, !0).push(i), ai(e, i, r), !0);
}), (function(e, t, n, i, r) {
  if (Array.isArray(t)) for (let s = 0; s < t.length; s++) Rc(e, t[s], n, i, r);
})), V = Zi((function(e, t, n, i, r, s) {
  return e.h === 2 && (cc(t, 0 | t[C], s, n), ai(e, t = Ss(t, i, n), r), !0);
}), Rc), Oc = Ne((function(e, t, n) {
  return e.h === 2 && (je(t, n, gc(e)), !0);
}), Ic, wc), Du = Nn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = In(t, 0 | t[C], n, !1), e.h == 2 ? qi(e, Nt, t) : t.push(Nt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Dn(Ja, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (Ze(i, r, 0), Fn(i.g, s));
  }
}), bc), Nu = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, (e = Nt(e.g)) === 0 ? void 0 : e), !0);
}), (function(e, t, n) {
  (t = Ja(t)) != null && t != null && (Ze(e, n, 0), Fn(e.g, t));
}), bc), Ke = Ne((function(e, t, n) {
  return e.h === 0 && (je(t, n, Vt(e.g)), !0);
}), (function(e, t, n) {
  (t = zn(t)) != null && (t = parseInt(t, 10), Ze(e, n, 0), Ki(e.g, t));
}), xc);
class ju {
  constructor(t, n) {
    this.h = t, this.g = n, this.l = H, this.m = z, this.defaultValue = void 0;
  }
  register() {
    Oi(this);
  }
}
function yt(e, t) {
  return new ju(e, t);
}
function Jt(e, t) {
  return (n, i) => {
    if (di.length) {
      const s = di.pop();
      s.o(i), Mr(s.g, n, i), n = s;
    } else n = new class {
      constructor(s, o) {
        if (zo.length) {
          const a = zo.pop();
          Mr(a, s, o), s = a;
        } else s = new class {
          constructor(a, c) {
            this.h = null, this.m = !1, this.g = this.l = this.j = 0, Mr(this, a, c);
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
      js(t)(o, n);
      var r = s;
    } finally {
      n.g.clear(), n.m = -1, n.h = -1, di.length < 100 && di.push(n);
    }
    return r;
  };
}
function ir(e) {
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
    Tc(this.u, t, cn(Qi, er, tr, e)), _n(t, t.g.end());
    const n = new Uint8Array(t.h), i = t.l, r = i.length;
    let s = 0;
    for (let o = 0; o < r; o++) {
      const a = i[o];
      n.set(a, s), s += a.length;
    }
    return t.l = [n], n;
  };
}
var Do = class extends M {
  constructor(e) {
    super(e);
  }
}, No = [0, Ut, Ne((function(e, t, n) {
  return e.h === 2 && (je(t, n, (e = gc(e)) === on() ? void 0 : e), !0);
}), (function(e, t, n) {
  if (t != null) {
    if (t instanceof M) {
      const i = t.Oa;
      return void (i && (t = i(t), t != null && Ji(e, n, Es(t).buffer)));
    }
    if (Array.isArray(t)) return;
  }
  Ic(e, t, n);
}), wc)];
let Pr, jo = globalThis.trustedTypes;
function Bo(e) {
  Pr === void 0 && (Pr = (function() {
    let n = null;
    if (!jo) return n;
    try {
      const i = (r) => r;
      n = jo.createPolicy("goog#html", { createHTML: i, createScript: i, createScriptURL: i });
    } catch {
    }
    return n;
  })());
  var t = Pr;
  return new class {
    constructor(n) {
      this.g = n;
    }
    toString() {
      return this.g + "";
    }
  }(t ? t.createScriptURL(e) : e);
}
function Bu(e, ...t) {
  if (t.length === 0) return Bo(e[0]);
  let n = e[0];
  for (let i = 0; i < t.length; i++) n += encodeURIComponent(t[i]) + e[i + 1];
  return Bo(n);
}
var Dc = [0, be, Ke, le, -1, nr, Ke, -1], Gu = class extends M {
  constructor(e) {
    super(e);
  }
}, Nc = [0, le, q, le, Ke, -1, Nn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = In(t, 0 | t[C], n, !1), e.h == 2 ? qi(e, Tu, t) : t.push(Vt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Dn(zn, t)) != null && t.length) {
    n = Cs(e, n);
    for (let i = 0; i < t.length; i++) Ki(e.g, t[i]);
    Ls(e, n);
  }
}), xc), q, -1, [0, le, -1], Ke, le, -1], jc = [0, q, -2], Go = class extends M {
  constructor(e) {
    super(e);
  }
}, Bc = [0], Gc = [0, be, le, 1, le, -3], Je = class extends M {
  constructor(e) {
    super(e, 2);
  }
}, _e = {};
_e[336783863] = [0, q, le, -1, be, [0, [1, 2, 3, 4, 5, 6, 7, 8, 9], V, Bc, V, Nc, V, jc, V, Gc, V, Dc, V, [0, q, -2], V, [0, q, Ke], V, [0, Ke, q, -1], V, [0, Ke, -1]], [0, q], le, [0, [1, 3], [2, 4], V, [0, nr], -1, V, [0, Ie], -1, Me, [0, q, -1]], q];
var Uo = [0, Tr, -1, yn, -3, Tr, nr, Ut, pn, Tr, -1, yn, pn, yn, -2, Ut];
function Qe(e, t) {
  Hr(e, 2, Rn(t), "");
}
function re(e, t) {
  $i(e, 3, t);
}
function B(e, t) {
  $i(e, 4, t);
}
var De = class extends M {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return z(this, 0, 7, e);
  }
}, $n = [-1, {}], Ho = [0, q, 1, $n], Yo = [0, q, Ie, $n];
function et(e, t) {
  Ti(e, 1, De, t);
}
function se(e, t) {
  $i(e, 10, t);
}
function X(e, t) {
  $i(e, 15, t);
}
var Ye = class extends M {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return z(this, 0, 1001, e);
  }
}, Uc = [-500, Me, [-500, Ut, -1, Ie, -3, [-2, _e, le], Me, No, pn, -1, Ho, Yo, Me, [0, Ut, yn], Ut, Uo, pn, Ie, 987, Ie], 4, Me, [-500, q, -1, [-1, {}], 998, q], Me, [-500, q, Ie, -1, [-2, {}, le], 997, Ie, -1], pn, Me, [-500, q, Ie, $n, 998, Ie], Ie, pn, Ho, Yo, Me, [0, Ut, -1, $n], Ie, -2, Uo, Ut, -1, yn, [0, yn, Nu], 978, $n, Me, No];
Ye.prototype.g = ir(Uc);
var Uu = Jt(Ye, Uc), Hu = class extends M {
  constructor(e) {
    super(e);
  }
}, Hc = class extends M {
  constructor(e) {
    super(e);
  }
  g() {
    return Dt(this, Hu, 1);
  }
}, Yc = [0, Me, [0, be, Se, q, -1]], rr = Jt(Hc, Yc), Yu = class extends M {
  constructor(e) {
    super(e);
  }
}, Wu = class extends M {
  constructor(e) {
    super(e);
  }
}, Cr = class extends M {
  constructor(e) {
    super(e);
  }
  h() {
    return H(this, Yu, 2);
  }
  g() {
    return Dt(this, Wu, 5);
  }
}, Wc = Jt(class extends M {
  constructor(e) {
    super(e);
  }
}, [0, Ie, nr, Bs, [0, Ke, [0, be, -3], [0, Se, -3], [0, be, -1, [0, Me, [0, be, -2]]], Me, [0, Se, -1, q, Se]], q, -1, $t, Me, [0, be, Se], Ie, $t]), Xc = class extends M {
  constructor(e) {
    super(e);
  }
}, bn = Jt(class extends M {
  constructor(e) {
    super(e);
  }
}, [0, Me, [0, Se, -4]]), Vc = class extends M {
  constructor(e) {
    super(e);
  }
}, ci = Jt(class extends M {
  constructor(e) {
    super(e);
  }
}, [0, Me, [0, Se, -4]]), Xu = class extends M {
  constructor(e) {
    super(e);
  }
}, Vu = [0, be, -1, Bs, Ke], $c = class extends M {
  constructor(e) {
    super(e);
  }
};
$c.prototype.g = ir([0, Se, -4, $t]);
var $u = class extends M {
  constructor(e) {
    super(e);
  }
}, qu = Jt(class extends M {
  constructor(e) {
    super(e);
  }
}, [0, Me, [0, 1, be, q, Yc], $t]), Wo = class extends M {
  constructor(e) {
    super(e);
  }
}, Ku = class extends M {
  constructor(e) {
    super(e);
  }
  ma() {
    const e = oc(this);
    return e ?? on();
  }
}, Ju = class extends M {
  constructor(e) {
    super(e);
  }
}, qc = [1, 2], Zu = Jt(class extends M {
  constructor(e) {
    super(e);
  }
}, [0, Me, [0, qc, V, [0, Bs], V, [0, Oc], be, q], $t]), Gs = class extends M {
  constructor(e) {
    super(e);
  }
}, Kc = [0, q, be, Se, Ie, -1], Xo = class extends M {
  constructor(e) {
    super(e);
  }
}, Qu = [0, le, -1], Vo = class extends M {
  constructor(e) {
    super(e);
  }
}, xi = [1, 2, 3, 4, 5], Li = class extends M {
  constructor(e) {
    super(e);
  }
  g() {
    return oc(this) != null;
  }
  h() {
    return lt(this, 2) != null;
  }
}, ue = class extends M {
  constructor(e) {
    super(e);
  }
  g() {
    return Ka(Sn(this, 2)) ?? !1;
  }
}, Jc = [0, Oc, q, [0, be, $t, -1], [0, Ou, $t]], xe = [0, Jc, le, [0, xi, V, Gc, V, Nc, V, Dc, V, Bc, V, jc], Ke], sr = class extends M {
  constructor(e) {
    super(e);
  }
}, Us = [0, xe, Se, -1, be], eh = yt(502141897, sr);
_e[502141897] = Us;
var th = Jt(class extends M {
  constructor(e) {
    super(e);
  }
}, [0, [0, Ke, -1, Fu, Du], Vu]), Zc = class extends M {
  constructor(e) {
    super(e);
  }
}, Qc = class extends M {
  constructor(e) {
    super(e);
  }
}, Hs = [0, xe, Se, [0, xe], le], el = [0, xe, Us, Hs, Se, [0, [0, Jc]]], nh = yt(508968150, Qc);
_e[508968150] = el, _e[508968149] = Hs;
var tl = class extends M {
  constructor(e) {
    super(e);
  }
}, ih = yt(513916220, tl);
_e[513916220] = [0, xe, el, be];
var dn = class extends M {
  constructor(e) {
    super(e);
  }
  h() {
    return H(this, Gs, 2);
  }
  g() {
    ie(this, 2);
  }
}, nl = [0, xe, Kc];
_e[478825465] = nl;
var rh = class extends M {
  constructor(e) {
    super(e);
  }
}, il = class extends M {
  constructor(e) {
    super(e);
  }
}, Ys = class extends M {
  constructor(e) {
    super(e);
  }
}, Ws = class extends M {
  constructor(e) {
    super(e);
  }
}, rl = class extends M {
  constructor(e) {
    super(e);
  }
}, $o = [0, xe, [0, xe], nl, -1], sl = [0, xe, Se, be], Xs = [0, xe, Se], ol = [0, xe, sl, Xs, Se], sh = yt(479097054, rl);
_e[479097054] = [0, xe, ol, $o], _e[463370452] = $o, _e[464864288] = sl;
var oh = yt(462713202, Ws);
_e[462713202] = ol, _e[474472470] = Xs;
var ah = class extends M {
  constructor(e) {
    super(e);
  }
}, al = class extends M {
  constructor(e) {
    super(e);
  }
}, cl = class extends M {
  constructor(e) {
    super(e);
  }
}, ll = class extends M {
  constructor(e) {
    super(e);
  }
}, Vs = [0, xe, Se, -1, be], $r = [0, xe, Se, le];
ll.prototype.g = ir([0, xe, Xs, [0, xe], Us, Hs, Vs, $r]);
var ul = class extends M {
  constructor(e) {
    super(e);
  }
}, ch = yt(456383383, ul);
_e[456383383] = [0, xe, Kc];
var hl = class extends M {
  constructor(e) {
    super(e);
  }
}, lh = yt(476348187, hl);
_e[476348187] = [0, xe, Qu];
var dl = class extends M {
  constructor(e) {
    super(e);
  }
}, qo = class extends M {
  constructor(e) {
    super(e);
  }
}, fl = [0, Ke, -1], uh = yt(458105876, class extends M {
  constructor(e) {
    super(e);
  }
  g() {
    var e = this.u;
    const t = 0 | e[C], n = 2 & t;
    return e = (function(i, r, s) {
      var o = qo;
      const a = 2 & r;
      let c = !1;
      if (s == null) {
        if (a) return Lo();
        s = [];
      } else if (s.constructor === St) {
        if ((2 & s.M) == 0 || a) return s;
        s = s.da();
      } else Array.isArray(s) ? c = !!(2 & (0 | s[C])) : s = [];
      if (a) {
        if (!s.length) return Lo();
        c || (c = !0, Ln(s));
      } else c && (c = !1, s = ac(s));
      return c || (64 & (0 | s[C]) ? s[C] &= -33 : 32 & r && Ni(s, 32)), fe(i, r, 2, o = new St(s, o, yu, void 0)), o;
    })(e, t, jt(e, t, 2)), !n && qo && (e.pa = !0), e;
  }
});
_e[458105876] = [0, fl, Iu, [!0, $t, [0, q, -1, Ie]]];
var $s = class extends M {
  constructor(e) {
    super(e);
  }
}, pl = yt(458105758, $s);
_e[458105758] = [0, xe, q, fl];
var ml = class extends M {
  constructor(e) {
    super(e);
  }
}, hh = yt(443442058, ml);
_e[443442058] = [0, xe, q, be, Se, Ie, -1, le, Se], _e[514774813] = Vs;
var gl = class extends M {
  constructor(e) {
    super(e);
  }
}, dh = yt(516587230, gl);
function qr(e, t) {
  return t = t ? t.clone() : new Gs(), e.displayNamesLocale !== void 0 ? ie(t, 1, Rn(e.displayNamesLocale)) : e.displayNamesLocale === void 0 && ie(t, 1), e.maxResults !== void 0 ? _t(t, 2, e.maxResults) : "maxResults" in e && ie(t, 2), e.scoreThreshold !== void 0 ? T(t, 3, e.scoreThreshold) : "scoreThreshold" in e && ie(t, 3), e.categoryAllowlist !== void 0 ? Pi(t, 4, e.categoryAllowlist) : "categoryAllowlist" in e && ie(t, 4), e.categoryDenylist !== void 0 ? Pi(t, 5, e.categoryDenylist) : "categoryDenylist" in e && ie(t, 5), t;
}
function qs(e, t = -1, n = "") {
  return { categories: e.map(((i) => ({ index: ct(i, 1) ?? 0 ?? -1, score: we(i, 2) ?? 0, categoryName: lt(i, 3) ?? "" ?? "", displayName: lt(i, 4) ?? "" ?? "" }))), headIndex: t, headName: n };
}
function yl(e) {
  var t = nn(e, 3, Kt, tn()), n = nn(e, 2, zn, tn()), i = nn(e, 1, An, tn()), r = nn(e, 9, An, tn());
  const s = { categories: [], keypoints: [] };
  for (let o = 0; o < t.length; o++) s.categories.push({ score: t[o], index: n[o] ?? -1, categoryName: i[o] ?? "", displayName: r[o] ?? "" });
  if ((t = H(e, Cr, 4)?.h()) && (s.boundingBox = { originX: ct(t, 1) ?? 0, originY: ct(t, 2) ?? 0, width: ct(t, 3) ?? 0, height: ct(t, 4) ?? 0, angle: 0 }), H(e, Cr, 4)?.g().length) for (const o of H(e, Cr, 4).g()) s.keypoints.push({ x: vi(o, 1) ?? 0, y: vi(o, 2) ?? 0, score: vi(o, 4) ?? 0, label: lt(o, 3) ?? "" });
  return s;
}
function or(e) {
  const t = [];
  for (const n of Dt(e, Vc, 1)) t.push({ x: we(n, 1) ?? 0, y: we(n, 2) ?? 0, z: we(n, 3) ?? 0, visibility: we(n, 4) ?? 0 });
  return t;
}
function qn(e) {
  const t = [];
  for (const n of Dt(e, Xc, 1)) t.push({ x: we(n, 1) ?? 0, y: we(n, 2) ?? 0, z: we(n, 3) ?? 0, visibility: we(n, 4) ?? 0 });
  return t;
}
function Ko(e) {
  return Array.from(e, ((t) => t > 127 ? t - 256 : t));
}
function Jo(e, t) {
  if (e.length !== t.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);
  let n = 0, i = 0, r = 0;
  for (let s = 0; s < e.length; s++) n += e[s] * t[s], i += e[s] * e[s], r += t[s] * t[s];
  if (i <= 0 || r <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
  return n / Math.sqrt(i * r);
}
let fi;
_e[516587230] = [0, xe, Vs, $r, Se], _e[518928384] = $r;
const fh = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);
async function bl() {
  if (fi === void 0) try {
    await WebAssembly.instantiate(fh), fi = !0;
  } catch {
    fi = !1;
  }
  return fi;
}
async function Un(e, t = Bu``) {
  const n = await bl() ? "wasm_internal" : "wasm_nosimd_internal";
  return { wasmLoaderPath: `${t}/${e}_${n}.js`, wasmBinaryPath: `${t}/${e}_${n}.wasm` };
}
var en = class {
};
function vl() {
  var e = navigator;
  return typeof OffscreenCanvas < "u" && (!(function(t = navigator) {
    return (t = t.userAgent).includes("Safari") && !t.includes("Chrome");
  })(e) || !!((e = e.userAgent.match(/Version\/([\d]+).*Safari/)) && e.length >= 1 && Number(e[1]) >= 17));
}
async function Zo(e) {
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
function wl(e) {
  return e.videoWidth !== void 0 ? [e.videoWidth, e.videoHeight] : e.naturalWidth !== void 0 ? [e.naturalWidth, e.naturalHeight] : e.displayWidth !== void 0 ? [e.displayWidth, e.displayHeight] : [e.width, e.height];
}
function P(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n(t = e.i.stringToNewUTF8(t)), e.i._free(t);
}
function Qo(e, t, n) {
  if (!e.i.canvas) throw Error("No OpenGL canvas configured.");
  if (n ? e.i._bindTextureToStream(n) : e.i._bindTextureToCanvas(), !(n = e.i.canvas.getContext("webgl2") || e.i.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
  e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !0), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1);
  const [i, r] = wl(t);
  return !e.l || i === e.i.canvas.width && r === e.i.canvas.height || (e.i.canvas.width = i, e.i.canvas.height = r), [i, r];
}
function ea(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
  const i = new Uint32Array(t.length);
  for (let r = 0; r < t.length; r++) i[r] = e.i.stringToNewUTF8(t[r]);
  t = e.i._malloc(4 * i.length), e.i.HEAPU32.set(i, t >> 2), n(t);
  for (const r of i) e.i._free(r);
  e.i._free(t);
}
function vt(e, t, n) {
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = n;
}
function Bt(e, t, n) {
  let i = [];
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = (r, s, o) => {
    s ? (n(i, o), i = []) : i.push(r);
  };
}
en.forVisionTasks = function(e) {
  return Un("vision", e);
}, en.forTextTasks = function(e) {
  return Un("text", e);
}, en.forGenAiExperimentalTasks = function(e) {
  return Un("genai_experimental", e);
}, en.forGenAiTasks = function(e) {
  return Un("genai", e);
}, en.forAudioTasks = function(e) {
  return Un("audio", e);
}, en.isSimdSupported = function() {
  return bl();
};
async function ph(e, t, n, i) {
  return e = await (async (r, s, o, a, c) => {
    if (s && await Zo(s), !self.ModuleFactory || o && (await Zo(o), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
    return self.Module && c && ((s = self.Module).locateFile = c.locateFile, c.mainScriptUrlOrBlob && (s.mainScriptUrlOrBlob = c.mainScriptUrlOrBlob)), c = await self.ModuleFactory(self.Module || c), self.ModuleFactory = self.Module = void 0, new r(c, a);
  })(e, n.wasmLoaderPath, n.assetLoaderPath, t, { locateFile: (r) => r.endsWith(".wasm") ? n.wasmBinaryPath.toString() : n.assetBinaryPath && r.endsWith(".data") ? n.assetBinaryPath.toString() : r }), await e.o(i), e;
}
function Lr(e, t) {
  const n = H(e.baseOptions, Li, 1) || new Li();
  typeof t == "string" ? (ie(n, 2, Rn(t)), ie(n, 1)) : t instanceof Uint8Array && (ie(n, 1, hs(t, !1)), ie(n, 2)), z(e.baseOptions, 0, 1, n);
}
function ta(e) {
  try {
    const t = e.G.length;
    if (t === 1) throw Error(e.G[0].message);
    if (t > 1) throw Error("Encountered multiple errors: " + e.G.map(((n) => n.message)).join(", "));
  } finally {
    e.G = [];
  }
}
function _(e, t) {
  e.B = Math.max(e.B, t);
}
function ar(e, t) {
  e.A = new De(), Qe(e.A, "PassThroughCalculator"), re(e.A, "free_memory"), B(e.A, "free_memory_unused_out"), se(t, "free_memory"), et(t, e.A);
}
function En(e, t) {
  re(e.A, t), B(e.A, t + "_unused_out");
}
function cr(e) {
  e.g.addBoolToStream(!0, "free_memory", e.B);
}
var Kr = class {
  constructor(e) {
    this.g = e, this.G = [], this.B = 0, this.g.setAutoRenderToScreen(!1);
  }
  l(e, t = !0) {
    if (t) {
      const n = e.baseOptions || {};
      if (e.baseOptions?.modelAssetBuffer && e.baseOptions?.modelAssetPath) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
      if (!(H(this.baseOptions, Li, 1)?.g() || H(this.baseOptions, Li, 1)?.h() || e.baseOptions?.modelAssetBuffer || e.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
      if ((function(i, r) {
        let s = H(i.baseOptions, Vo, 3);
        if (!s) {
          var o = s = new Vo(), a = new Go();
          Vn(o, 4, xi, a);
        }
        "delegate" in r && (r.delegate === "GPU" ? (r = s, o = new Gu(), Vn(r, 2, xi, o)) : (r = s, o = new Go(), Vn(r, 4, xi, o))), z(i.baseOptions, 0, 3, s);
      })(this, n), n.modelAssetPath) return fetch(n.modelAssetPath.toString()).then(((i) => {
        if (i.ok) return i.arrayBuffer();
        throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`);
      })).then(((i) => {
        try {
          this.g.i.FS_unlink("/model.dat");
        } catch {
        }
        this.g.i.FS_createDataFile("/", "model.dat", new Uint8Array(i), !0, !1, !1), Lr(this, "/model.dat"), this.m(), this.J();
      }));
      if (n.modelAssetBuffer instanceof Uint8Array) Lr(this, n.modelAssetBuffer);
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
        Lr(this, i), this.m(), this.J();
      }));
    }
    return this.m(), this.J(), Promise.resolve();
  }
  J() {
  }
  ca() {
    let e;
    if (this.g.ca(((t) => {
      e = Uu(t);
    })), !e) throw Error("Failed to retrieve CalculatorGraphConfig");
    return e;
  }
  setGraph(e, t) {
    this.g.attachErrorListener(((n, i) => {
      this.G.push(Error(i));
    })), this.g.Ha(), this.g.setGraph(e, t), this.A = void 0, ta(this);
  }
  finishProcessing() {
    this.g.finishProcessing(), ta(this);
  }
  close() {
    this.A = void 0, this.g.closeGraph();
  }
};
function Ot(e, t) {
  if (!e) throw Error(`Unable to obtain required WebGL resource: ${t}`);
  return e;
}
Kr.prototype.close = Kr.prototype.close;
class mh {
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
function na(e, t, n) {
  const i = e.g;
  if (n = Ot(i.createShader(n), "Failed to create WebGL shader"), i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);
  return i.attachShader(e.h, n), n;
}
function ia(e, t) {
  const n = e.g, i = Ot(n.createVertexArray(), "Failed to create vertex array");
  n.bindVertexArray(i);
  const r = Ot(n.createBuffer(), "Failed to create buffer");
  n.bindBuffer(n.ARRAY_BUFFER, r), n.enableVertexAttribArray(e.P), n.vertexAttribPointer(e.P, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n.STATIC_DRAW);
  const s = Ot(n.createBuffer(), "Failed to create buffer");
  return n.bindBuffer(n.ARRAY_BUFFER, s), n.enableVertexAttribArray(e.J), n.vertexAttribPointer(e.J, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array(t ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n.STATIC_DRAW), n.bindBuffer(n.ARRAY_BUFFER, null), n.bindVertexArray(null), new mh(n, i, r, s);
}
function Ks(e, t) {
  if (e.g) {
    if (t !== e.g) throw Error("Cannot change GL context once initialized");
  } else e.g = t;
}
function Js(e, t, n, i) {
  return Ks(e, t), e.h || (e.m(), e.C()), n ? (e.s || (e.s = ia(e, !0)), n = e.s) : (e.v || (e.v = ia(e, !1)), n = e.v), t.useProgram(e.h), n.bind(), e.l(), e = i(), n.g.bindVertexArray(null), e;
}
function lr(e, t, n) {
  return Ks(e, t), e = Ot(t.createTexture(), "Failed to create texture"), t.bindTexture(t.TEXTURE_2D, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, n ?? t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, n ?? t.LINEAR), t.bindTexture(t.TEXTURE_2D, null), e;
}
function ur(e, t, n) {
  Ks(e, t), e.A || (e.A = Ot(t.createFramebuffer(), "Failed to create framebuffe.")), t.bindFramebuffer(t.FRAMEBUFFER, e.A), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, n, 0);
}
function Zs(e) {
  e.g?.bindFramebuffer(e.g.FRAMEBUFFER, null);
}
var Qs = class {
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
    if (this.h = Ot(e.createProgram(), "Failed to create WebGL program"), this.Z = na(this, `
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`, e.VERTEX_SHADER), this.Y = na(this, this.G(), e.FRAGMENT_SHADER), e.linkProgram(this.h), !e.getProgramParameter(this.h, e.LINK_STATUS)) throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);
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
function zt(e, t) {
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
function Jr(e) {
  var t = zt(e, 1);
  if (!t) {
    if (t = zt(e, 0)) t = new Float32Array(t).map(((i) => i / 255));
    else {
      t = new Float32Array(e.width * e.height);
      const i = Mn(e);
      var n = eo(e);
      if (ur(n, i, xl(e)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
        n = new Float32Array(e.width * e.height * 4), i.readPixels(0, 0, e.width, e.height, i.RGBA, i.FLOAT, n);
        for (let r = 0, s = 0; r < t.length; ++r, s += 4) t[r] = n[s];
      } else i.readPixels(0, 0, e.width, e.height, i.RED, i.FLOAT, t);
    }
    e.g.push(t);
  }
  return t;
}
function xl(e) {
  let t = zt(e, 2);
  if (!t) {
    const n = Mn(e);
    t = Al(e);
    const i = Jr(e), r = kl(e);
    n.texImage2D(n.TEXTURE_2D, 0, r, e.width, e.height, 0, n.RED, n.FLOAT, i), Zr(e);
  }
  return t;
}
function Mn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = Ot(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function kl(e) {
  if (e = Mn(e), !pi) if (e.getExtension("EXT_color_buffer_float") && e.getExtension("OES_texture_float_linear") && e.getExtension("EXT_float_blend")) pi = e.R32F;
  else {
    if (!e.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
    pi = e.R16F;
  }
  return pi;
}
function eo(e) {
  return e.l || (e.l = new Qs()), e.l;
}
function Al(e) {
  const t = Mn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = zt(e, 2);
  return n || (n = lr(eo(e), t, e.m ? t.LINEAR : t.NEAREST), e.g.push(n), e.j = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Zr(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
var pi, Pe = class {
  constructor(e, t, n, i, r, s, o) {
    this.g = e, this.m = t, this.j = n, this.canvas = i, this.l = r, this.width = s, this.height = o, this.j && --ra === 0 && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.");
  }
  Da() {
    return !!zt(this, 0);
  }
  ja() {
    return !!zt(this, 1);
  }
  R() {
    return !!zt(this, 2);
  }
  ia() {
    return (t = zt(e = this, 0)) || (t = Jr(e), t = new Uint8Array(t.map(((n) => 255 * n))), e.g.push(t)), t;
    var e, t;
  }
  ha() {
    return Jr(this);
  }
  N() {
    return xl(this);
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
          const i = Mn(this), r = eo(this);
          i.activeTexture(i.TEXTURE1), n = lr(r, i, this.m ? i.LINEAR : i.NEAREST), i.bindTexture(i.TEXTURE_2D, n);
          const s = kl(this);
          i.texImage2D(i.TEXTURE_2D, 0, s, this.width, this.height, 0, i.RED, i.FLOAT, null), i.bindTexture(i.TEXTURE_2D, null), ur(r, i, n), Js(r, i, !1, (() => {
            Al(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Zr(this);
          })), Zs(r), Zr(this);
        }
      }
      e.push(n);
    }
    return new Pe(e, this.m, this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && Mn(this).deleteTexture(zt(this, 2)), ra = -1;
  }
};
Pe.prototype.close = Pe.prototype.close, Pe.prototype.clone = Pe.prototype.clone, Pe.prototype.getAsWebGLTexture = Pe.prototype.N, Pe.prototype.getAsFloat32Array = Pe.prototype.ha, Pe.prototype.getAsUint8Array = Pe.prototype.ia, Pe.prototype.hasWebGLTexture = Pe.prototype.R, Pe.prototype.hasFloat32Array = Pe.prototype.ja, Pe.prototype.hasUint8Array = Pe.prototype.Da;
var ra = 250;
function At(e, t) {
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
function Sl(e) {
  var t = At(e, 0);
  if (!t) {
    t = Tn(e);
    const n = hr(e), i = new Uint8Array(e.width * e.height * 4);
    ur(n, t, ki(e)), t.readPixels(0, 0, e.width, e.height, t.RGBA, t.UNSIGNED_BYTE, i), Zs(n), t = new ImageData(new Uint8ClampedArray(i.buffer), e.width, e.height), e.g.push(t);
  }
  return t;
}
function ki(e) {
  let t = At(e, 2);
  if (!t) {
    const n = Tn(e);
    t = Ai(e);
    const i = At(e, 1) || Sl(e);
    n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, i), Xn(e);
  }
  return t;
}
function Tn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = Ot(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function hr(e) {
  return e.l || (e.l = new Qs()), e.l;
}
function Ai(e) {
  const t = Tn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = At(e, 2);
  return n || (n = lr(hr(e), t), e.g.push(n), e.m = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Xn(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
function sa(e) {
  const t = Tn(e);
  return Js(hr(e), t, !0, (() => (function(n, i) {
    const r = n.canvas;
    if (r.width === n.width && r.height === n.height) return i();
    const s = r.width, o = r.height;
    return r.width = n.width, r.height = n.height, n = i(), r.width = s, r.height = o, n;
  })(e, (() => {
    if (t.bindFramebuffer(t.FRAMEBUFFER, null), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLE_FAN, 0, 4), !(e.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
    return e.canvas.transferToImageBitmap();
  }))));
}
var Ce = class {
  constructor(e, t, n, i, r, s, o) {
    this.g = e, this.j = t, this.m = n, this.canvas = i, this.l = r, this.width = s, this.height = o, (this.j || this.m) && --oa === 0 && console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.");
  }
  Ca() {
    return !!At(this, 0);
  }
  ka() {
    return !!At(this, 1);
  }
  R() {
    return !!At(this, 2);
  }
  Aa() {
    return Sl(this);
  }
  za() {
    var e = At(this, 1);
    return e || (ki(this), Ai(this), e = sa(this), Xn(this), this.g.push(e), this.j = !0), e;
  }
  N() {
    return ki(this);
  }
  clone() {
    const e = [];
    for (const t of this.g) {
      let n;
      if (t instanceof ImageData) n = new ImageData(t.data, this.width, this.height);
      else if (t instanceof WebGLTexture) {
        const i = Tn(this), r = hr(this);
        i.activeTexture(i.TEXTURE1), n = lr(r, i), i.bindTexture(i.TEXTURE_2D, n), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, this.width, this.height, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.bindTexture(i.TEXTURE_2D, null), ur(r, i, n), Js(r, i, !1, (() => {
          Ai(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Xn(this);
        })), Zs(r), Xn(this);
      } else {
        if (!(t instanceof ImageBitmap)) throw Error(`Type is not supported: ${t}`);
        ki(this), Ai(this), n = sa(this), Xn(this);
      }
      e.push(n);
    }
    return new Ce(e, this.ka(), this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && At(this, 1).close(), this.m && Tn(this).deleteTexture(At(this, 2)), oa = -1;
  }
};
Ce.prototype.close = Ce.prototype.close, Ce.prototype.clone = Ce.prototype.clone, Ce.prototype.getAsWebGLTexture = Ce.prototype.N, Ce.prototype.getAsImageBitmap = Ce.prototype.za, Ce.prototype.getAsImageData = Ce.prototype.Aa, Ce.prototype.hasWebGLTexture = Ce.prototype.R, Ce.prototype.hasImageBitmap = Ce.prototype.ka, Ce.prototype.hasImageData = Ce.prototype.Ca;
var oa = 250;
function bt(...e) {
  return e.map((([t, n]) => ({ start: t, end: n })));
}
const gh = /* @__PURE__ */ (function(e) {
  return class extends e {
    Ha() {
      this.i._registerModelResourcesGraphService();
    }
  };
})((aa = class {
  constructor(e, t) {
    this.l = !0, this.i = e, this.g = null, this.h = 0, this.m = typeof this.i._addIntToInputStream == "function", t !== void 0 ? this.i.canvas = t : vl() ? this.i.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.i.canvas = document.createElement("canvas"));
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
    this.i._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), P(this, i || "input_audio", ((s) => {
      P(this, r = r || "audio_header", ((o) => {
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
    vt(this, "__graph_config__", ((t) => {
      e(t);
    })), P(this, "__graph_config__", ((t) => {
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
    this.h !== s && (this.g && this.i._free(this.g), this.g = this.i._malloc(s), this.h = s), this.i.HEAPF32.set(e, this.g / 4), P(this, i, ((o) => {
      this.i._addAudioToInputStream(this.g, t, n, o, r);
    }));
  }
  addGpuBufferToStream(e, t, n) {
    P(this, t, ((i) => {
      const [r, s] = Qo(this, e, i);
      this.i._addBoundTextureToStream(i, r, s, n);
    }));
  }
  addBoolToStream(e, t, n) {
    P(this, t, ((i) => {
      this.i._addBoolToInputStream(e, i, n);
    }));
  }
  addDoubleToStream(e, t, n) {
    P(this, t, ((i) => {
      this.i._addDoubleToInputStream(e, i, n);
    }));
  }
  addFloatToStream(e, t, n) {
    P(this, t, ((i) => {
      this.i._addFloatToInputStream(e, i, n);
    }));
  }
  addIntToStream(e, t, n) {
    P(this, t, ((i) => {
      this.i._addIntToInputStream(e, i, n);
    }));
  }
  addUintToStream(e, t, n) {
    P(this, t, ((i) => {
      this.i._addUintToInputStream(e, i, n);
    }));
  }
  addStringToStream(e, t, n) {
    P(this, t, ((i) => {
      P(this, e, ((r) => {
        this.i._addStringToInputStream(r, i, n);
      }));
    }));
  }
  addStringRecordToStream(e, t, n) {
    P(this, t, ((i) => {
      ea(this, Object.keys(e), ((r) => {
        ea(this, Object.values(e), ((s) => {
          this.i._addFlatHashMapToInputStream(r, s, Object.keys(e).length, i, n);
        }));
      }));
    }));
  }
  addProtoToStream(e, t, n, i) {
    P(this, n, ((r) => {
      P(this, t, ((s) => {
        const o = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, o), this.i._addProtoToInputStream(o, e.length, s, r, i), this.i._free(o);
      }));
    }));
  }
  addEmptyPacketToStream(e, t) {
    P(this, e, ((n) => {
      this.i._addEmptyPacketToInputStream(n, t);
    }));
  }
  addBoolVectorToStream(e, t, n) {
    P(this, t, ((i) => {
      const r = this.i._allocateBoolVector(e.length);
      if (!r) throw Error("Unable to allocate new bool vector on heap.");
      for (const s of e) this.i._addBoolVectorEntry(r, s);
      this.i._addBoolVectorToInputStream(r, i, n);
    }));
  }
  addDoubleVectorToStream(e, t, n) {
    P(this, t, ((i) => {
      const r = this.i._allocateDoubleVector(e.length);
      if (!r) throw Error("Unable to allocate new double vector on heap.");
      for (const s of e) this.i._addDoubleVectorEntry(r, s);
      this.i._addDoubleVectorToInputStream(r, i, n);
    }));
  }
  addFloatVectorToStream(e, t, n) {
    P(this, t, ((i) => {
      const r = this.i._allocateFloatVector(e.length);
      if (!r) throw Error("Unable to allocate new float vector on heap.");
      for (const s of e) this.i._addFloatVectorEntry(r, s);
      this.i._addFloatVectorToInputStream(r, i, n);
    }));
  }
  addIntVectorToStream(e, t, n) {
    P(this, t, ((i) => {
      const r = this.i._allocateIntVector(e.length);
      if (!r) throw Error("Unable to allocate new int vector on heap.");
      for (const s of e) this.i._addIntVectorEntry(r, s);
      this.i._addIntVectorToInputStream(r, i, n);
    }));
  }
  addUintVectorToStream(e, t, n) {
    P(this, t, ((i) => {
      const r = this.i._allocateUintVector(e.length);
      if (!r) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const s of e) this.i._addUintVectorEntry(r, s);
      this.i._addUintVectorToInputStream(r, i, n);
    }));
  }
  addStringVectorToStream(e, t, n) {
    P(this, t, ((i) => {
      const r = this.i._allocateStringVector(e.length);
      if (!r) throw Error("Unable to allocate new string vector on heap.");
      for (const s of e) P(this, s, ((o) => {
        this.i._addStringVectorEntry(r, o);
      }));
      this.i._addStringVectorToInputStream(r, i, n);
    }));
  }
  addBoolToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      this.i._addBoolToInputSidePacket(e, n);
    }));
  }
  addDoubleToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      this.i._addDoubleToInputSidePacket(e, n);
    }));
  }
  addFloatToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      this.i._addFloatToInputSidePacket(e, n);
    }));
  }
  addIntToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      this.i._addIntToInputSidePacket(e, n);
    }));
  }
  addUintToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      this.i._addUintToInputSidePacket(e, n);
    }));
  }
  addStringToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      P(this, e, ((i) => {
        this.i._addStringToInputSidePacket(i, n);
      }));
    }));
  }
  addProtoToInputSidePacket(e, t, n) {
    P(this, n, ((i) => {
      P(this, t, ((r) => {
        const s = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, s), this.i._addProtoToInputSidePacket(s, e.length, r, i), this.i._free(s);
      }));
    }));
  }
  addBoolVectorToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      const i = this.i._allocateBoolVector(e.length);
      if (!i) throw Error("Unable to allocate new bool vector on heap.");
      for (const r of e) this.i._addBoolVectorEntry(i, r);
      this.i._addBoolVectorToInputSidePacket(i, n);
    }));
  }
  addDoubleVectorToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      const i = this.i._allocateDoubleVector(e.length);
      if (!i) throw Error("Unable to allocate new double vector on heap.");
      for (const r of e) this.i._addDoubleVectorEntry(i, r);
      this.i._addDoubleVectorToInputSidePacket(i, n);
    }));
  }
  addFloatVectorToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      const i = this.i._allocateFloatVector(e.length);
      if (!i) throw Error("Unable to allocate new float vector on heap.");
      for (const r of e) this.i._addFloatVectorEntry(i, r);
      this.i._addFloatVectorToInputSidePacket(i, n);
    }));
  }
  addIntVectorToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      const i = this.i._allocateIntVector(e.length);
      if (!i) throw Error("Unable to allocate new int vector on heap.");
      for (const r of e) this.i._addIntVectorEntry(i, r);
      this.i._addIntVectorToInputSidePacket(i, n);
    }));
  }
  addUintVectorToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      const i = this.i._allocateUintVector(e.length);
      if (!i) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const r of e) this.i._addUintVectorEntry(i, r);
      this.i._addUintVectorToInputSidePacket(i, n);
    }));
  }
  addStringVectorToInputSidePacket(e, t) {
    P(this, t, ((n) => {
      const i = this.i._allocateStringVector(e.length);
      if (!i) throw Error("Unable to allocate new string vector on heap.");
      for (const r of e) P(this, r, ((s) => {
        this.i._addStringVectorEntry(i, s);
      }));
      this.i._addStringVectorToInputSidePacket(i, n);
    }));
  }
  attachBoolListener(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.i._attachBoolListener(n);
    }));
  }
  attachBoolVectorListener(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.i._attachBoolVectorListener(n);
    }));
  }
  attachIntListener(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.i._attachIntListener(n);
    }));
  }
  attachIntVectorListener(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.i._attachIntVectorListener(n);
    }));
  }
  attachUintListener(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.i._attachUintListener(n);
    }));
  }
  attachUintVectorListener(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.i._attachUintVectorListener(n);
    }));
  }
  attachDoubleListener(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.i._attachDoubleListener(n);
    }));
  }
  attachDoubleVectorListener(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.i._attachDoubleVectorListener(n);
    }));
  }
  attachFloatListener(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.i._attachFloatListener(n);
    }));
  }
  attachFloatVectorListener(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.i._attachFloatVectorListener(n);
    }));
  }
  attachStringListener(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.i._attachStringListener(n);
    }));
  }
  attachStringVectorListener(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.i._attachStringVectorListener(n);
    }));
  }
  attachProtoListener(e, t, n) {
    vt(this, e, t), P(this, e, ((i) => {
      this.i._attachProtoListener(i, n || !1);
    }));
  }
  attachProtoVectorListener(e, t, n) {
    Bt(this, e, t), P(this, e, ((i) => {
      this.i._attachProtoVectorListener(i, n || !1);
    }));
  }
  attachAudioListener(e, t, n) {
    this.i._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), vt(this, e, ((i, r) => {
      i = new Float32Array(i.buffer, i.byteOffset, i.length / 4), t(i, r);
    })), P(this, e, ((i) => {
      this.i._attachAudioListener(i, n || !1);
    }));
  }
  finishProcessing() {
    this.i._waitUntilIdle();
  }
  closeGraph() {
    this.i._closeGraph(), this.i.simpleListeners = void 0, this.i.emptyPacketListeners = void 0;
  }
}, class extends aa {
  get ea() {
    return this.i;
  }
  oa(e, t, n) {
    P(this, t, ((i) => {
      const [r, s] = Qo(this, e, i);
      this.ea._addBoundTextureAsImageToStream(i, r, s, n);
    }));
  }
  V(e, t) {
    vt(this, e, t), P(this, e, ((n) => {
      this.ea._attachImageListener(n);
    }));
  }
  ba(e, t) {
    Bt(this, e, t), P(this, e, ((n) => {
      this.ea._attachImageVectorListener(n);
    }));
  }
}));
var aa, ut = class extends gh {
};
async function N(e, t, n) {
  return (async function(i, r, s, o) {
    return ph(i, r, s, o);
  })(e, n.canvas ?? (vl() ? void 0 : document.createElement("canvas")), t, n);
}
function _l(e, t, n, i) {
  if (e.U) {
    const s = new $c();
    if (n?.regionOfInterest) {
      if (!e.na) throw Error("This task doesn't support region-of-interest.");
      var r = n.regionOfInterest;
      if (r.left >= r.right || r.top >= r.bottom) throw Error("Expected RectF with left < right and top < bottom.");
      if (r.left < 0 || r.top < 0 || r.right > 1 || r.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
      T(s, 1, (r.left + r.right) / 2), T(s, 2, (r.top + r.bottom) / 2), T(s, 4, r.right - r.left), T(s, 3, r.bottom - r.top);
    } else T(s, 1, 0.5), T(s, 2, 0.5), T(s, 4, 1), T(s, 3, 1);
    if (n?.rotationDegrees) {
      if (n?.rotationDegrees % 90 != 0) throw Error("Expected rotation to be a multiple of 90°.");
      if (T(s, 5, -Math.PI * n.rotationDegrees / 180), n?.rotationDegrees % 180 != 0) {
        const [o, a] = wl(t);
        n = we(s, 3) * a / o, r = we(s, 4) * o / a, T(s, 4, n), T(s, 3, r);
      }
    }
    e.g.addProtoToStream(s.g(), "mediapipe.NormalizedRect", e.U, i);
  }
  e.g.oa(t, e.Z, i ?? performance.now()), e.finishProcessing();
}
function ht(e, t, n) {
  if (e.baseOptions?.g()) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
  _l(e, t, n, e.B + 1);
}
function Et(e, t, n, i) {
  if (!e.baseOptions?.g()) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
  _l(e, t, n, i);
}
function Pn(e, t, n, i) {
  var r = t.data;
  const s = t.width, o = s * (t = t.height);
  if ((r instanceof Uint8Array || r instanceof Float32Array) && r.length !== o) throw Error("Unsupported channel count: " + r.length / o);
  return e = new Pe([r], n, !1, e.g.i.canvas, e.P, s, t), i ? e.clone() : e;
}
var He = class extends Kr {
  constructor(e, t, n, i) {
    super(e), this.g = e, this.Z = t, this.U = n, this.na = i, this.P = new Qs();
  }
  l(e, t = !0) {
    if ("runningMode" in e && ii(this.baseOptions, 2, !!e.runningMode && e.runningMode !== "IMAGE"), e.canvas !== void 0 && this.g.i.canvas !== e.canvas) throw Error("You must create a new task to reset the canvas.");
    return super.l(e, t);
  }
  close() {
    this.P.close(), super.close();
  }
};
He.prototype.close = He.prototype.close;
var nt = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect_in", !1), this.j = { detections: [] }, z(e = this.h = new sr(), 0, 1, t = new ue()), T(this.h, 2, 0.5), T(this.h, 3, 0.3);
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return "minDetectionConfidence" in e && T(this.h, 2, e.minDetectionConfidence ?? 0.5), "minSuppressionThreshold" in e && T(this.h, 3, e.minSuppressionThreshold ?? 0.3), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, ht(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, Et(this, e, n, t), this.j;
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect_in"), X(e, "detections");
    const t = new Je();
    mt(t, eh, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect_in"), B(n, "DETECTIONS:detections"), n.o(t), et(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Wc(s), this.j.detections.push(yl(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
nt.prototype.detectForVideo = nt.prototype.F, nt.prototype.detect = nt.prototype.D, nt.prototype.setOptions = nt.prototype.o, nt.createFromModelPath = async function(e, t) {
  return N(nt, e, { baseOptions: { modelAssetPath: t } });
}, nt.createFromModelBuffer = function(e, t) {
  return N(nt, e, { baseOptions: { modelAssetBuffer: t } });
}, nt.createFromOptions = function(e, t) {
  return N(nt, e, t);
};
var to = bt([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]), no = bt([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]), io = bt([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]), El = bt([474, 475], [475, 476], [476, 477], [477, 474]), ro = bt([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]), so = bt([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]), Ml = bt([469, 470], [470, 471], [471, 472], [472, 469]), oo = bt([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]), Tl = [...to, ...no, ...io, ...ro, ...so, ...oo], Pl = bt([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
function ca(e) {
  e.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] };
}
var de = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !1), this.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = !1, z(e = this.h = new Qc(), 0, 1, t = new ue()), this.v = new Zc(), z(this.h, 0, 3, this.v), this.s = new sr(), z(this.h, 0, 2, this.s), _t(this.s, 4, 1), T(this.s, 2, 0.5), T(this.v, 2, 0.5), T(this.h, 4, 0.5);
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return "numFaces" in e && _t(this.s, 4, e.numFaces ?? 1), "minFaceDetectionConfidence" in e && T(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && T(this.h, 4, e.minTrackingConfidence ?? 0.5), "minFacePresenceConfidence" in e && T(this.v, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in e && (this.outputFacialTransformationMatrixes = !!e.outputFacialTransformationMatrixes), this.l(e);
  }
  D(e, t) {
    return ca(this), ht(this, e, t), this.j;
  }
  F(e, t, n) {
    return ca(this), Et(this, e, n, t), this.j;
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect"), X(e, "face_landmarks");
    const t = new Je();
    mt(t, nh, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), B(n, "NORM_LANDMARKS:face_landmarks"), n.o(t), et(e, n), this.g.attachProtoVectorListener("face_landmarks", ((i, r) => {
      for (const s of i) i = ci(s), this.j.faceLandmarks.push(or(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((i) => {
      _(this, i);
    })), this.outputFaceBlendshapes && (X(e, "blendshapes"), B(n, "BLENDSHAPES:blendshapes"), this.g.attachProtoVectorListener("blendshapes", ((i, r) => {
      if (this.outputFaceBlendshapes) for (const s of i) i = rr(s), this.j.faceBlendshapes.push(qs(i.g() ?? []));
      _(this, r);
    })), this.g.attachEmptyPacketListener("blendshapes", ((i) => {
      _(this, i);
    }))), this.outputFacialTransformationMatrixes && (X(e, "face_geometry"), B(n, "FACE_GEOMETRY:face_geometry"), this.g.attachProtoVectorListener("face_geometry", ((i, r) => {
      if (this.outputFacialTransformationMatrixes) for (const s of i) (i = H(th(s), Xu, 2)) && this.j.facialTransformationMatrixes.push({ rows: ct(i, 1) ?? 0 ?? 0, columns: ct(i, 2) ?? 0 ?? 0, data: nn(i, 3, Kt, tn()).slice() ?? [] });
      _(this, r);
    })), this.g.attachEmptyPacketListener("face_geometry", ((i) => {
      _(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
de.prototype.detectForVideo = de.prototype.F, de.prototype.detect = de.prototype.D, de.prototype.setOptions = de.prototype.o, de.createFromModelPath = function(e, t) {
  return N(de, e, { baseOptions: { modelAssetPath: t } });
}, de.createFromModelBuffer = function(e, t) {
  return N(de, e, { baseOptions: { modelAssetBuffer: t } });
}, de.createFromOptions = function(e, t) {
  return N(de, e, t);
}, de.FACE_LANDMARKS_LIPS = to, de.FACE_LANDMARKS_LEFT_EYE = no, de.FACE_LANDMARKS_LEFT_EYEBROW = io, de.FACE_LANDMARKS_LEFT_IRIS = El, de.FACE_LANDMARKS_RIGHT_EYE = ro, de.FACE_LANDMARKS_RIGHT_EYEBROW = so, de.FACE_LANDMARKS_RIGHT_IRIS = Ml, de.FACE_LANDMARKS_FACE_OVAL = oo, de.FACE_LANDMARKS_CONTOURS = Tl, de.FACE_LANDMARKS_TESSELATION = Pl;
var wt = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !0), z(e = this.j = new tl(), 0, 1, t = new ue());
  }
  get baseOptions() {
    return H(this.j, ue, 1);
  }
  set baseOptions(e) {
    z(this.j, 0, 1, e);
  }
  o(e) {
    return super.l(e);
  }
  Ka(e, t, n) {
    const i = typeof t != "function" ? t : {};
    if (this.h = typeof t == "function" ? t : n, ht(this, e, i ?? {}), !this.h) return this.s;
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect"), X(e, "stylized_image");
    const t = new Je();
    mt(t, ih, this.j);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), B(n, "STYLIZED_IMAGE:stylized_image"), n.o(t), et(e, n), this.g.V("stylized_image", ((i, r) => {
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
      a = new Ce([o], !1, !1, this.g.i.canvas, this.P, a, i), this.s = s = s ? a.clone() : a, this.h && this.h(s), _(this, r);
    })), this.g.attachEmptyPacketListener("stylized_image", ((i) => {
      this.s = null, this.h && this.h(null), _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
wt.prototype.stylize = wt.prototype.Ka, wt.prototype.setOptions = wt.prototype.o, wt.createFromModelPath = function(e, t) {
  return N(wt, e, { baseOptions: { modelAssetPath: t } });
}, wt.createFromModelBuffer = function(e, t) {
  return N(wt, e, { baseOptions: { modelAssetBuffer: t } });
}, wt.createFromOptions = function(e, t) {
  return N(wt, e, t);
};
var ao = bt([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
function la(e) {
  e.gestures = [], e.landmarks = [], e.worldLandmarks = [], e.handedness = [];
}
function ua(e) {
  return e.gestures.length === 0 ? { gestures: [], landmarks: [], worldLandmarks: [], handedness: [], handednesses: [] } : { gestures: e.gestures, landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handedness: e.handedness, handednesses: e.handedness };
}
function ha(e, t = !0) {
  const n = [];
  for (const r of e) {
    var i = rr(r);
    e = [];
    for (const s of i.g()) i = t && ct(s, 1) != null ? ct(s, 1) ?? 0 : -1, e.push({ score: we(s, 2) ?? 0, index: i, categoryName: lt(s, 3) ?? "" ?? "", displayName: lt(s, 4) ?? "" ?? "" });
    n.push(e);
  }
  return n;
}
var We = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !1), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], z(e = this.j = new rl(), 0, 1, t = new ue()), this.s = new Ws(), z(this.j, 0, 2, this.s), this.C = new Ys(), z(this.s, 0, 3, this.C), this.v = new il(), z(this.s, 0, 2, this.v), this.h = new rh(), z(this.j, 0, 3, this.h), T(this.v, 2, 0.5), T(this.s, 4, 0.5), T(this.C, 2, 0.5);
  }
  get baseOptions() {
    return H(this.j, ue, 1);
  }
  set baseOptions(e) {
    z(this.j, 0, 1, e);
  }
  o(e) {
    if (_t(this.v, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && T(this.v, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && T(this.s, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && T(this.C, 2, e.minHandPresenceConfidence ?? 0.5), e.cannedGesturesClassifierOptions) {
      var t = new dn(), n = t, i = qr(e.cannedGesturesClassifierOptions, H(this.h, dn, 3)?.h());
      z(n, 0, 2, i), z(this.h, 0, 3, t);
    } else e.cannedGesturesClassifierOptions === void 0 && H(this.h, dn, 3)?.g();
    return e.customGesturesClassifierOptions ? (z(n = t = new dn(), 0, 2, i = qr(e.customGesturesClassifierOptions, H(this.h, dn, 4)?.h())), z(this.h, 0, 4, t)) : e.customGesturesClassifierOptions === void 0 && H(this.h, dn, 4)?.g(), this.l(e);
  }
  Fa(e, t) {
    return la(this), ht(this, e, t), ua(this);
  }
  Ga(e, t, n) {
    return la(this), Et(this, e, n, t), ua(this);
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect"), X(e, "hand_gestures"), X(e, "hand_landmarks"), X(e, "world_hand_landmarks"), X(e, "handedness");
    const t = new Je();
    mt(t, sh, this.j);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), B(n, "HAND_GESTURES:hand_gestures"), B(n, "LANDMARKS:hand_landmarks"), B(n, "WORLD_LANDMARKS:world_hand_landmarks"), B(n, "HANDEDNESS:handedness"), n.o(t), et(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = ci(s);
        const o = [];
        for (const a of Dt(i, Vc, 1)) o.push({ x: we(a, 1) ?? 0, y: we(a, 2) ?? 0, z: we(a, 3) ?? 0, visibility: we(a, 4) ?? 0 });
        this.landmarks.push(o);
      }
      _(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      _(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = bn(s);
        const o = [];
        for (const a of Dt(i, Xc, 1)) o.push({ x: we(a, 1) ?? 0, y: we(a, 2) ?? 0, z: we(a, 3) ?? 0, visibility: we(a, 4) ?? 0 });
        this.worldLandmarks.push(o);
      }
      _(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      _(this, i);
    })), this.g.attachProtoVectorListener("hand_gestures", ((i, r) => {
      this.gestures.push(...ha(i, !1)), _(this, r);
    })), this.g.attachEmptyPacketListener("hand_gestures", ((i) => {
      _(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      this.handedness.push(...ha(i)), _(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
function da(e) {
  return { landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handednesses: e.handedness, handedness: e.handedness };
}
We.prototype.recognizeForVideo = We.prototype.Ga, We.prototype.recognize = We.prototype.Fa, We.prototype.setOptions = We.prototype.o, We.createFromModelPath = function(e, t) {
  return N(We, e, { baseOptions: { modelAssetPath: t } });
}, We.createFromModelBuffer = function(e, t) {
  return N(We, e, { baseOptions: { modelAssetBuffer: t } });
}, We.createFromOptions = function(e, t) {
  return N(We, e, t);
}, We.HAND_CONNECTIONS = ao;
var Xe = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], z(e = this.h = new Ws(), 0, 1, t = new ue()), this.s = new Ys(), z(this.h, 0, 3, this.s), this.j = new il(), z(this.h, 0, 2, this.j), _t(this.j, 3, 1), T(this.j, 2, 0.5), T(this.s, 2, 0.5), T(this.h, 4, 0.5);
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return "numHands" in e && _t(this.j, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && T(this.j, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && T(this.h, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && T(this.s, 2, e.minHandPresenceConfidence ?? 0.5), this.l(e);
  }
  D(e, t) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], ht(this, e, t), da(this);
  }
  F(e, t, n) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Et(this, e, n, t), da(this);
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect"), X(e, "hand_landmarks"), X(e, "world_hand_landmarks"), X(e, "handedness");
    const t = new Je();
    mt(t, oh, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), B(n, "LANDMARKS:hand_landmarks"), B(n, "WORLD_LANDMARKS:world_hand_landmarks"), B(n, "HANDEDNESS:handedness"), n.o(t), et(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) i = ci(s), this.landmarks.push(or(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      _(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) i = bn(s), this.worldLandmarks.push(qn(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      _(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      var s = this.handedness, o = s.push;
      const a = [];
      for (const c of i) {
        i = rr(c);
        const l = [];
        for (const h of i.g()) l.push({ score: we(h, 2) ?? 0, index: ct(h, 1) ?? 0 ?? -1, categoryName: lt(h, 3) ?? "" ?? "", displayName: lt(h, 4) ?? "" ?? "" });
        a.push(l);
      }
      o.call(s, ...a), _(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Xe.prototype.detectForVideo = Xe.prototype.F, Xe.prototype.detect = Xe.prototype.D, Xe.prototype.setOptions = Xe.prototype.o, Xe.createFromModelPath = function(e, t) {
  return N(Xe, e, { baseOptions: { modelAssetPath: t } });
}, Xe.createFromModelBuffer = function(e, t) {
  return N(Xe, e, { baseOptions: { modelAssetBuffer: t } });
}, Xe.createFromOptions = function(e, t) {
  return N(Xe, e, t);
}, Xe.HAND_CONNECTIONS = ao;
var Cl = bt([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
function fa(e) {
  e.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] };
}
function pa(e) {
  try {
    if (!e.C) return e.h;
    e.C(e.h);
  } finally {
    cr(e);
  }
}
function mi(e, t) {
  e = ci(e), t.push(or(e));
}
var ae = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "input_frames_image", null, !1), this.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = !1, z(e = this.j = new ll(), 0, 1, t = new ue()), this.K = new Ys(), z(this.j, 0, 2, this.K), this.Y = new ah(), z(this.j, 0, 3, this.Y), this.s = new sr(), z(this.j, 0, 4, this.s), this.H = new Zc(), z(this.j, 0, 5, this.H), this.v = new al(), z(this.j, 0, 6, this.v), this.L = new cl(), z(this.j, 0, 7, this.L), T(this.s, 2, 0.5), T(this.s, 3, 0.3), T(this.H, 2, 0.5), T(this.v, 2, 0.5), T(this.v, 3, 0.3), T(this.L, 2, 0.5), T(this.K, 2, 0.5);
  }
  get baseOptions() {
    return H(this.j, ue, 1);
  }
  set baseOptions(e) {
    z(this.j, 0, 1, e);
  }
  o(e) {
    return "minFaceDetectionConfidence" in e && T(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minFaceSuppressionThreshold" in e && T(this.s, 3, e.minFaceSuppressionThreshold ?? 0.3), "minFacePresenceConfidence" in e && T(this.H, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "minPoseDetectionConfidence" in e && T(this.v, 2, e.minPoseDetectionConfidence ?? 0.5), "minPoseSuppressionThreshold" in e && T(this.v, 3, e.minPoseSuppressionThreshold ?? 0.3), "minPosePresenceConfidence" in e && T(this.L, 2, e.minPosePresenceConfidence ?? 0.5), "outputPoseSegmentationMasks" in e && (this.outputPoseSegmentationMasks = !!e.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in e && T(this.K, 2, e.minHandLandmarksConfidence ?? 0.5), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.C = typeof t == "function" ? t : n, fa(this), ht(this, e, i), pa(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.C = typeof n == "function" ? n : i, fa(this), Et(this, e, r, t), pa(this);
  }
  m() {
    var e = new Ye();
    se(e, "input_frames_image"), X(e, "pose_landmarks"), X(e, "pose_world_landmarks"), X(e, "face_landmarks"), X(e, "left_hand_landmarks"), X(e, "left_hand_world_landmarks"), X(e, "right_hand_landmarks"), X(e, "right_hand_world_landmarks");
    const t = new Je(), n = new Do();
    Hr(n, 1, Rn("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), ""), (function(r, s) {
      if (s != null) if (Array.isArray(s)) ie(r, 2, Wi(s, vs, void 0, void 0, !1));
      else {
        if (!(typeof s == "string" || s instanceof It || sn(s))) throw Error("invalid value in Any.value field: " + s + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
        Hr(r, 2, hs(s, !1), on());
      }
    })(n, this.j.g());
    const i = new De();
    Qe(i, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), Ti(i, 8, Do, n), re(i, "IMAGE:input_frames_image"), B(i, "POSE_LANDMARKS:pose_landmarks"), B(i, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), B(i, "FACE_LANDMARKS:face_landmarks"), B(i, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), B(i, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), B(i, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), B(i, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), i.o(t), et(e, i), ar(this, e), this.g.attachProtoListener("pose_landmarks", ((r, s) => {
      mi(r, this.h.poseLandmarks), _(this, s);
    })), this.g.attachEmptyPacketListener("pose_landmarks", ((r) => {
      _(this, r);
    })), this.g.attachProtoListener("pose_world_landmarks", ((r, s) => {
      var o = this.h.poseWorldLandmarks;
      r = bn(r), o.push(qn(r)), _(this, s);
    })), this.g.attachEmptyPacketListener("pose_world_landmarks", ((r) => {
      _(this, r);
    })), this.outputPoseSegmentationMasks && (B(i, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), En(this, "pose_segmentation_mask"), this.g.V("pose_segmentation_mask", ((r, s) => {
      this.h.poseSegmentationMasks = [Pn(this, r, !0, !this.C)], _(this, s);
    })), this.g.attachEmptyPacketListener("pose_segmentation_mask", ((r) => {
      this.h.poseSegmentationMasks = [], _(this, r);
    }))), this.g.attachProtoListener("face_landmarks", ((r, s) => {
      mi(r, this.h.faceLandmarks), _(this, s);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((r) => {
      _(this, r);
    })), this.outputFaceBlendshapes && (X(e, "extra_blendshapes"), B(i, "FACE_BLENDSHAPES:extra_blendshapes"), this.g.attachProtoListener("extra_blendshapes", ((r, s) => {
      var o = this.h.faceBlendshapes;
      this.outputFaceBlendshapes && (r = rr(r), o.push(qs(r.g() ?? []))), _(this, s);
    })), this.g.attachEmptyPacketListener("extra_blendshapes", ((r) => {
      _(this, r);
    }))), this.g.attachProtoListener("left_hand_landmarks", ((r, s) => {
      mi(r, this.h.leftHandLandmarks), _(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_landmarks", ((r) => {
      _(this, r);
    })), this.g.attachProtoListener("left_hand_world_landmarks", ((r, s) => {
      var o = this.h.leftHandWorldLandmarks;
      r = bn(r), o.push(qn(r)), _(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_world_landmarks", ((r) => {
      _(this, r);
    })), this.g.attachProtoListener("right_hand_landmarks", ((r, s) => {
      mi(r, this.h.rightHandLandmarks), _(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_landmarks", ((r) => {
      _(this, r);
    })), this.g.attachProtoListener("right_hand_world_landmarks", ((r, s) => {
      var o = this.h.rightHandWorldLandmarks;
      r = bn(r), o.push(qn(r)), _(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_world_landmarks", ((r) => {
      _(this, r);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
ae.prototype.detectForVideo = ae.prototype.F, ae.prototype.detect = ae.prototype.D, ae.prototype.setOptions = ae.prototype.o, ae.createFromModelPath = function(e, t) {
  return N(ae, e, { baseOptions: { modelAssetPath: t } });
}, ae.createFromModelBuffer = function(e, t) {
  return N(ae, e, { baseOptions: { modelAssetBuffer: t } });
}, ae.createFromOptions = function(e, t) {
  return N(ae, e, t);
}, ae.HAND_CONNECTIONS = ao, ae.POSE_CONNECTIONS = Cl, ae.FACE_LANDMARKS_LIPS = to, ae.FACE_LANDMARKS_LEFT_EYE = no, ae.FACE_LANDMARKS_LEFT_EYEBROW = io, ae.FACE_LANDMARKS_LEFT_IRIS = El, ae.FACE_LANDMARKS_RIGHT_EYE = ro, ae.FACE_LANDMARKS_RIGHT_EYEBROW = so, ae.FACE_LANDMARKS_RIGHT_IRIS = Ml, ae.FACE_LANDMARKS_FACE_OVAL = oo, ae.FACE_LANDMARKS_CONTOURS = Tl, ae.FACE_LANDMARKS_TESSELATION = Pl;
var it = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "input_image", "norm_rect", !0), this.j = { classifications: [] }, z(e = this.h = new ul(), 0, 1, t = new ue());
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return z(this.h, 0, 2, qr(e, H(this.h, Gs, 2))), this.l(e);
  }
  qa(e, t) {
    return this.j = { classifications: [] }, ht(this, e, t), this.j;
  }
  ra(e, t, n) {
    return this.j = { classifications: [] }, Et(this, e, n, t), this.j;
  }
  m() {
    var e = new Ye();
    se(e, "input_image"), se(e, "norm_rect"), X(e, "classifications");
    const t = new Je();
    mt(t, ch, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), re(n, "IMAGE:input_image"), re(n, "NORM_RECT:norm_rect"), B(n, "CLASSIFICATIONS:classifications"), n.o(t), et(e, n), this.g.attachProtoListener("classifications", ((i, r) => {
      this.j = (function(s) {
        const o = { classifications: Dt(s, $u, 1).map(((a) => qs(H(a, Hc, 4)?.g() ?? [], ct(a, 2) ?? 0, lt(a, 3) ?? ""))) };
        return Br(Sn(s, 2)) != null && (o.timestampMs = Br(Sn(s, 2)) ?? 0), o;
      })(qu(i)), _(this, r);
    })), this.g.attachEmptyPacketListener("classifications", ((i) => {
      _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
it.prototype.classifyForVideo = it.prototype.ra, it.prototype.classify = it.prototype.qa, it.prototype.setOptions = it.prototype.o, it.createFromModelPath = function(e, t) {
  return N(it, e, { baseOptions: { modelAssetPath: t } });
}, it.createFromModelBuffer = function(e, t) {
  return N(it, e, { baseOptions: { modelAssetBuffer: t } });
}, it.createFromOptions = function(e, t) {
  return N(it, e, t);
};
var Ve = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !0), this.h = new hl(), this.embeddings = { embeddings: [] }, z(e = this.h, 0, 1, t = new ue());
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    var t = this.h, n = H(this.h, Xo, 2);
    return n = n ? n.clone() : new Xo(), e.l2Normalize !== void 0 ? ii(n, 1, e.l2Normalize) : "l2Normalize" in e && ie(n, 1), e.quantize !== void 0 ? ii(n, 2, e.quantize) : "quantize" in e && ie(n, 2), z(t, 0, 2, n), this.l(e);
  }
  xa(e, t) {
    return ht(this, e, t), this.embeddings;
  }
  ya(e, t, n) {
    return Et(this, e, n, t), this.embeddings;
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect"), X(e, "embeddings_out");
    const t = new Je();
    mt(t, lh, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), B(n, "EMBEDDINGS:embeddings_out"), n.o(t), et(e, n), this.g.attachProtoListener("embeddings_out", ((i, r) => {
      i = Zu(i), this.embeddings = (function(s) {
        return { embeddings: Dt(s, Ju, 1).map(((o) => {
          const a = { headIndex: ct(o, 3) ?? 0 ?? -1, headName: lt(o, 4) ?? "" ?? "" };
          if (lc(o, Wo, Er(o, 1)) !== void 0) o = nn(o = H(o, Wo, Er(o, 1)), 1, Kt, tn()), a.floatEmbedding = o.slice();
          else {
            const c = new Uint8Array(0);
            a.quantizedEmbedding = H(o, Ku, Er(o, 2))?.ma()?.h() ?? c;
          }
          return a;
        })), timestampMs: Br(Sn(s, 2)) ?? 0 };
      })(i), _(this, r);
    })), this.g.attachEmptyPacketListener("embeddings_out", ((i) => {
      _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ve.cosineSimilarity = function(e, t) {
  if (e.floatEmbedding && t.floatEmbedding) e = Jo(e.floatEmbedding, t.floatEmbedding);
  else {
    if (!e.quantizedEmbedding || !t.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
    e = Jo(Ko(e.quantizedEmbedding), Ko(t.quantizedEmbedding));
  }
  return e;
}, Ve.prototype.embedForVideo = Ve.prototype.ya, Ve.prototype.embed = Ve.prototype.xa, Ve.prototype.setOptions = Ve.prototype.o, Ve.createFromModelPath = function(e, t) {
  return N(Ve, e, { baseOptions: { modelAssetPath: t } });
}, Ve.createFromModelBuffer = function(e, t) {
  return N(Ve, e, { baseOptions: { modelAssetBuffer: t } });
}, Ve.createFromOptions = function(e, t) {
  return N(Ve, e, t);
};
var Qr = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
function ma(e) {
  e.categoryMask = void 0, e.confidenceMasks = void 0, e.qualityScores = void 0;
}
function ga(e) {
  try {
    const t = new Qr(e.confidenceMasks, e.categoryMask, e.qualityScores);
    if (!e.j) return t;
    e.j(t);
  } finally {
    cr(e);
  }
}
Qr.prototype.close = Qr.prototype.close;
var Ge = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !1), this.s = [], this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new $s(), this.v = new dl(), z(this.h, 0, 3, this.v), z(e = this.h, 0, 1, t = new ue());
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? ie(this.h, 2, Rn(e.displayNamesLocale)) : "displayNamesLocale" in e && ie(this.h, 2), "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  J() {
    (function(e) {
      const t = Dt(e.ca(), De, 1).filter(((n) => (lt(n, 1) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));
      if (e.s = [], t.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
      t.length === 1 && (H(t[0], Je, 7)?.l()?.g() ?? /* @__PURE__ */ new Map()).forEach(((n, i) => {
        e.s[Number(i)] = lt(n, 1) ?? "";
      }));
    })(this);
  }
  segment(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.j = typeof t == "function" ? t : n, ma(this), ht(this, e, i), ga(this);
  }
  Ia(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.j = typeof n == "function" ? n : i, ma(this), Et(this, e, r, t), ga(this);
  }
  Ba() {
    return this.s;
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect");
    const t = new Je();
    mt(t, pl, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), n.o(t), et(e, n), ar(this, e), this.outputConfidenceMasks && (X(e, "confidence_masks"), B(n, "CONFIDENCE_MASKS:confidence_masks"), En(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => Pn(this, s, !0, !this.j))), _(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], _(this, i);
    }))), this.outputCategoryMask && (X(e, "category_mask"), B(n, "CATEGORY_MASK:category_mask"), En(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = Pn(this, i, !1, !this.j), _(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, _(this, i);
    }))), X(e, "quality_scores"), B(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, _(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ge.prototype.getLabels = Ge.prototype.Ba, Ge.prototype.segmentForVideo = Ge.prototype.Ia, Ge.prototype.segment = Ge.prototype.segment, Ge.prototype.setOptions = Ge.prototype.o, Ge.createFromModelPath = function(e, t) {
  return N(Ge, e, { baseOptions: { modelAssetPath: t } });
}, Ge.createFromModelBuffer = function(e, t) {
  return N(Ge, e, { baseOptions: { modelAssetBuffer: t } });
}, Ge.createFromOptions = function(e, t) {
  return N(Ge, e, t);
};
var es = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
es.prototype.close = es.prototype.close;
var yh = class extends M {
  constructor(e) {
    super(e);
  }
}, fn = [0, be, -2], zi = [0, Lt, -3, le, Lt, -1], ya = [0, zi], ba = [0, zi, be, -1], zr = class extends M {
  constructor(e) {
    super(e);
  }
}, va = [0, Lt, -1, le], bh = class extends M {
  constructor(e) {
    super(e);
  }
}, wa = class extends M {
  constructor(e) {
    super(e);
  }
}, ts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15], Ll = class extends M {
  constructor(e) {
    super(e);
  }
};
Ll.prototype.g = ir([0, Me, [0, ts, V, zi, V, [0, zi, fn], V, ya, V, [0, ya, fn], V, va, V, [0, Lt, -3, le, Ke], V, [0, Lt, -3, le], V, [0, q, Lt, -2, le, be, le, -1, 2, Lt, fn], V, ba, V, [0, ba, fn], Lt, fn, q, V, [0, Lt, -3, le, fn, -1], V, [0, Me, va]], q, [0, q, be, -1, le]]);
var xt = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect_in", !1), this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new $s(), this.s = new dl(), z(this.h, 0, 3, this.s), z(e = this.h, 0, 1, t = new ue());
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  segment(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    this.j = typeof n == "function" ? n : i, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n = this.B + 1, i = new Ll();
    const s = new wa();
    var o = new yh();
    if (_t(o, 1, 255), z(s, 0, 12, o), t.keypoint && t.scribble) throw Error("Cannot provide both keypoint and scribble.");
    if (t.keypoint) {
      var a = new zr();
      ii(a, 3, !0), T(a, 1, t.keypoint.x), T(a, 2, t.keypoint.y), Vn(s, 5, ts, a);
    } else {
      if (!t.scribble) throw Error("Must provide either a keypoint or a scribble.");
      for (a of (o = new bh(), t.scribble)) ii(t = new zr(), 3, !0), T(t, 1, a.x), T(t, 2, a.y), Ti(o, 1, zr, t);
      Vn(s, 15, ts, o);
    }
    Ti(i, 1, wa, s), this.g.addProtoToStream(i.g(), "drishti.RenderData", "roi_in", n), ht(this, e, r);
    e: {
      try {
        const l = new es(this.confidenceMasks, this.categoryMask, this.qualityScores);
        if (!this.j) {
          var c = l;
          break e;
        }
        this.j(l);
      } finally {
        cr(this);
      }
      c = void 0;
    }
    return c;
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "roi_in"), se(e, "norm_rect_in");
    const t = new Je();
    mt(t, pl, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"), re(n, "IMAGE:image_in"), re(n, "ROI:roi_in"), re(n, "NORM_RECT:norm_rect_in"), n.o(t), et(e, n), ar(this, e), this.outputConfidenceMasks && (X(e, "confidence_masks"), B(n, "CONFIDENCE_MASKS:confidence_masks"), En(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => Pn(this, s, !0, !this.j))), _(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], _(this, i);
    }))), this.outputCategoryMask && (X(e, "category_mask"), B(n, "CATEGORY_MASK:category_mask"), En(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = Pn(this, i, !1, !this.j), _(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, _(this, i);
    }))), X(e, "quality_scores"), B(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, _(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
xt.prototype.segment = xt.prototype.segment, xt.prototype.setOptions = xt.prototype.o, xt.createFromModelPath = function(e, t) {
  return N(xt, e, { baseOptions: { modelAssetPath: t } });
}, xt.createFromModelBuffer = function(e, t) {
  return N(xt, e, { baseOptions: { modelAssetBuffer: t } });
}, xt.createFromOptions = function(e, t) {
  return N(xt, e, t);
};
var rt = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "input_frame_gpu", "norm_rect", !1), this.j = { detections: [] }, z(e = this.h = new ml(), 0, 1, t = new ue());
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? ie(this.h, 2, Rn(e.displayNamesLocale)) : "displayNamesLocale" in e && ie(this.h, 2), e.maxResults !== void 0 ? _t(this.h, 3, e.maxResults) : "maxResults" in e && ie(this.h, 3), e.scoreThreshold !== void 0 ? T(this.h, 4, e.scoreThreshold) : "scoreThreshold" in e && ie(this.h, 4), e.categoryAllowlist !== void 0 ? Pi(this.h, 5, e.categoryAllowlist) : "categoryAllowlist" in e && ie(this.h, 5), e.categoryDenylist !== void 0 ? Pi(this.h, 6, e.categoryDenylist) : "categoryDenylist" in e && ie(this.h, 6), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, ht(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, Et(this, e, n, t), this.j;
  }
  m() {
    var e = new Ye();
    se(e, "input_frame_gpu"), se(e, "norm_rect"), X(e, "detections");
    const t = new Je();
    mt(t, hh, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.ObjectDetectorGraph"), re(n, "IMAGE:input_frame_gpu"), re(n, "NORM_RECT:norm_rect"), B(n, "DETECTIONS:detections"), n.o(t), et(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Wc(s), this.j.detections.push(yl(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      _(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
rt.prototype.detectForVideo = rt.prototype.F, rt.prototype.detect = rt.prototype.D, rt.prototype.setOptions = rt.prototype.o, rt.createFromModelPath = async function(e, t) {
  return N(rt, e, { baseOptions: { modelAssetPath: t } });
}, rt.createFromModelBuffer = function(e, t) {
  return N(rt, e, { baseOptions: { modelAssetBuffer: t } });
}, rt.createFromOptions = function(e, t) {
  return N(rt, e, t);
};
var ns = class {
  constructor(e, t, n) {
    this.landmarks = e, this.worldLandmarks = t, this.segmentationMasks = n;
  }
  close() {
    this.segmentationMasks?.forEach(((e) => {
      e.close();
    }));
  }
};
function xa(e) {
  e.landmarks = [], e.worldLandmarks = [], e.segmentationMasks = void 0;
}
function ka(e) {
  try {
    const t = new ns(e.landmarks, e.worldLandmarks, e.segmentationMasks);
    if (!e.s) return t;
    e.s(t);
  } finally {
    cr(e);
  }
}
ns.prototype.close = ns.prototype.close;
var $e = class extends He {
  constructor(e, t) {
    super(new ut(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = !1, z(e = this.h = new gl(), 0, 1, t = new ue()), this.v = new cl(), z(this.h, 0, 3, this.v), this.j = new al(), z(this.h, 0, 2, this.j), _t(this.j, 4, 1), T(this.j, 2, 0.5), T(this.v, 2, 0.5), T(this.h, 4, 0.5);
  }
  get baseOptions() {
    return H(this.h, ue, 1);
  }
  set baseOptions(e) {
    z(this.h, 0, 1, e);
  }
  o(e) {
    return "numPoses" in e && _t(this.j, 4, e.numPoses ?? 1), "minPoseDetectionConfidence" in e && T(this.j, 2, e.minPoseDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && T(this.h, 4, e.minTrackingConfidence ?? 0.5), "minPosePresenceConfidence" in e && T(this.v, 2, e.minPosePresenceConfidence ?? 0.5), "outputSegmentationMasks" in e && (this.outputSegmentationMasks = e.outputSegmentationMasks ?? !1), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.s = typeof t == "function" ? t : n, xa(this), ht(this, e, i), ka(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.s = typeof n == "function" ? n : i, xa(this), Et(this, e, r, t), ka(this);
  }
  m() {
    var e = new Ye();
    se(e, "image_in"), se(e, "norm_rect"), X(e, "normalized_landmarks"), X(e, "world_landmarks"), X(e, "segmentation_masks");
    const t = new Je();
    mt(t, dh, this.h);
    const n = new De();
    Qe(n, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), re(n, "IMAGE:image_in"), re(n, "NORM_RECT:norm_rect"), B(n, "NORM_LANDMARKS:normalized_landmarks"), B(n, "WORLD_LANDMARKS:world_landmarks"), n.o(t), et(e, n), ar(this, e), this.g.attachProtoVectorListener("normalized_landmarks", ((i, r) => {
      this.landmarks = [];
      for (const s of i) i = ci(s), this.landmarks.push(or(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("normalized_landmarks", ((i) => {
      this.landmarks = [], _(this, i);
    })), this.g.attachProtoVectorListener("world_landmarks", ((i, r) => {
      this.worldLandmarks = [];
      for (const s of i) i = bn(s), this.worldLandmarks.push(qn(i));
      _(this, r);
    })), this.g.attachEmptyPacketListener("world_landmarks", ((i) => {
      this.worldLandmarks = [], _(this, i);
    })), this.outputSegmentationMasks && (B(n, "SEGMENTATION_MASK:segmentation_masks"), En(this, "segmentation_masks"), this.g.ba("segmentation_masks", ((i, r) => {
      this.segmentationMasks = i.map(((s) => Pn(this, s, !0, !this.s))), _(this, r);
    })), this.g.attachEmptyPacketListener("segmentation_masks", ((i) => {
      this.segmentationMasks = [], _(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
$e.prototype.detectForVideo = $e.prototype.F, $e.prototype.detect = $e.prototype.D, $e.prototype.setOptions = $e.prototype.o, $e.createFromModelPath = function(e, t) {
  return N($e, e, { baseOptions: { modelAssetPath: t } });
}, $e.createFromModelBuffer = function(e, t) {
  return N($e, e, { baseOptions: { modelAssetBuffer: t } });
}, $e.createFromOptions = function(e, t) {
  return N($e, e, t);
}, $e.POSE_CONNECTIONS = Cl;
const te = (e, ...t) => {
}, is = (e, ...t) => {
}, qe = (e, ...t) => {
  console.error(`[${e}]`, ...t);
};
let mn = null, rs = "/mediapipe";
const Fd = (e) => {
  rs = e;
}, vh = async ({ maxNumFaces: e = 4 } = {}) => {
  if (mn) return mn;
  const t = `${rs}/wasm`, n = `${rs}/models/face_landmarker.task`;
  try {
    te("FaceLandmarker", ` Initializing with WASM path: ${t}`), te("FaceLandmarker", ` Model path: ${n}`);
    const i = await en.forVisionTasks(t);
    return te("FaceLandmarker", " FilesetResolver created successfully"), mn = await de.createFromOptions(i, {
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
    }), te("GazeDebug", ` FaceLandmarker created with refineLandmarks: true (maxFaces: ${e})`), mn;
  } catch (i) {
    throw qe("FaceLandmarker", " Failed to create face landmarker:", i), qe("FaceLandmarker", " WASM path:", t), qe("FaceLandmarker", " Model path:", n), qe("FaceLandmarker", " Make sure MediaPipe files are accessible at the configured base path"), i;
  }
}, Si = (e, t) => {
  if (!mn)
    return (!Si._lastWarning || Date.now() - Si._lastWarning > 1e3) && (Si._lastWarning = Date.now()), null;
  if (!e || e.readyState < 2)
    return null;
  try {
    const n = mn.detectForVideo(e, t);
    return Math.random() < 0.01 && (n ? !n.faceLandmarks || n.faceLandmarks.length === 0 ? te("FaceLandmarker", " No face detected in frame") : te("App", "[FaceLandmarker] Face detected:", {
      landmarks: n.faceLandmarks.length,
      hasBlendshapes: !!n.faceBlendshapes
    }) : te("FaceLandmarker", " detectForVideo returned null")), n;
  } catch (n) {
    return qe("FaceLandmarker", " Error during face detection:", n), null;
  }
}, Rr = [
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
function wh(e, t) {
  if (!e || e.length < 10)
    return [t && t.width > 0 ? t.height / t.width : 1, 0.5, 0.5, 0.5, 0.5];
  const n = (v) => e[v] || e[0], i = (v, S) => {
    const x = n(v), k = n(S), b = x.x - k.x, d = x.y - k.y, A = (x.z || 0) - (k.z || 0);
    return Math.sqrt(b * b + d * d + A * A) || 1e-3;
  }, r = i(10, 152), s = i(234, 454);
  if (r <= 1e-3 || s <= 1e-3)
    return [1, 0.5, 0.5, 0.5, 0.5];
  const o = e.length >= 474 ? i(468, 473) : i(33, 263), a = o / r, l = i(168, 1) / s, f = i(98, 327) / o, p = i(10, 1), m = i(1, 152), g = p / m, w = r / s;
  return [a, l, f, g, w];
}
function Aa(e, t) {
  if (!e || !t || e.length !== t.length) return 0;
  let n = 0, i = 0, r = 0;
  for (let o = 0; o < e.length; o++)
    n += e[o] * t[o], i += e[o] * e[o], r += t[o] * t[o];
  if (i <= 0 || r <= 0) return 0;
  const s = n / (Math.sqrt(i) * Math.sqrt(r));
  return Math.max(0, Math.min(1, s));
}
class xh {
  constructor(t = {}) {
    this.enabled = t.enabled !== void 0 ? t.enabled : !0, this.enableReIdentification = t.enableReIdentification !== void 0 ? t.enableReIdentification : !0, this.spawnDelayMs = t.spawnDelayMs || 2500, this.despawnDelayMs = t.despawnDelayMs || 2e3, this.ghostTtlMs = t.ghostTtlMs || 6e4, this.minFaceArea = t.minFaceArea || 0.025, this.maxMatchDistance = t.maxMatchDistance || 0.35, this.maxFaces = t.maxFaces || 4, this.onPersonChange = t.onPersonChange || null, this.tracks = /* @__PURE__ */ new Map(), this.ghostTracks = /* @__PURE__ */ new Map(), this.nextTrackIndex = 0, this.previousMainPersonId = null, this.spawnedTrackIds = /* @__PURE__ */ new Set(), this.latencyHistory = [], this.maxLatencyHistory = 30, this.effectiveMaxFaces = this.maxFaces, this.isThrottled = !1;
  }
  /**
   * Get all active and recently departed (ghost) people
   * @returns {Array} Array of person identity records
   */
  getKnownPeople() {
    const t = Array.from(this.tracks.values()).map((i) => ({
      id: i.id,
      status: "active",
      palette: i.palette,
      signature: i.signature,
      lastSeen: i.lastSeen
    })), n = Array.from(this.ghostTracks.values()).map((i) => ({
      id: i.id,
      status: "ghost",
      palette: i.palette,
      signature: i.signature,
      despawnTimestamp: i.despawnTimestamp
    }));
    return [...t, ...n];
  }
  /**
   * Get all currently archived ghost tracks (within 60s retention)
   * @returns {Array}
   */
  getGhostTracks() {
    return Array.from(this.ghostTracks.values());
  }
  /**
   * Explicitly forget a person's identity and remove from ghost memory
   * @param {string} trackId 
   */
  forgetPerson(t) {
    let n = !1;
    return this.tracks.has(t) && (this.tracks.delete(t), this.spawnedTrackIds.delete(t), n = !0), this.ghostTracks.has(t) && (this.ghostTracks.delete(t), n = !0), n;
  }
  /**
   * Clear all ghost memory
   */
  clearGhostMemory() {
    this.ghostTracks.clear();
  }
  /**
   * Dispatch person lifecycle events
   * @private
   */
  emitEvent(t, n, i = {}) {
    if (typeof this.onPersonChange == "function")
      try {
        this.onPersonChange({
          type: t,
          person: n,
          timestamp: Date.now(),
          ...i
        });
      } catch (r) {
        console.error("[MultiFaceTracker] Error in onPersonChange callback:", r);
      }
  }
  /**
   * Enable or disable multi-person tracking and spawning dynamically
   * @param {boolean} enabled 
   */
  setEnabled(t) {
    this.enabled = !!t, this.enabled || (this.tracks.clear(), this.ghostTracks.clear());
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
      const p = t[f];
      p.x < n && (n = p.x), p.x > r && (r = p.x), p.y < i && (i = p.y), p.y > s && (s = p.y);
    }
    const o = r - n, a = s - i, c = n + o / 2, l = i + a / 2, h = o * a;
    return { cx: c, cy: l, width: o, height: a, area: h };
  }
  /**
   * Lease a distinct palette from the pool that is not currently in use by any active track
   * @returns {Object} Palette object
   */
  leasePalette() {
    const t = new Set(
      Array.from(this.tracks.values()).map((i) => i.palette?.id).filter(Boolean)
    ), n = Rr.filter((i) => !t.has(i.id));
    if (n.length > 0) {
      const i = new Set(
        Array.from(this.ghostTracks.values()).map((s) => s.palette?.id).filter(Boolean)
      ), r = n.filter((s) => !i.has(s.id));
      return r.length > 0 ? r[0] : n[0];
    }
    return Rr[this.tracks.size % Rr.length];
  }
  /**
   * Process multi-face landmarks detected in a frame
   * @param {Object} detectionResult - MediaPipe detectForVideo result
   * @param {number} timestamp - Current timestamp in ms
   * @returns {Array} List of active, rendered tracked people
   */
  update(t, n = Date.now()) {
    if (!this.enabled)
      return this.tracks.size > 0 && this.tracks.clear(), this.ghostTracks.size > 0 && this.ghostTracks.clear(), [];
    for (const [b, d] of this.ghostTracks.entries())
      n - d.despawnTimestamp > this.ghostTtlMs && this.ghostTracks.delete(b);
    const i = t?.faceLandmarks || [], r = t?.faceBlendshapes || [], s = t?.facialTransformationMatrix || [], o = [];
    for (let b = 0; b < i.length && b < this.effectiveMaxFaces; b++) {
      const d = i[b], A = this.computeFaceMetrics(d);
      if (A.area >= this.minFaceArea) {
        const E = wh(d, A);
        o.push({
          landmarks: d,
          blendshapes: r[b],
          matrix: s[b],
          metrics: A,
          signature: E
        });
      }
    }
    const a = new Set(this.tracks.keys()), c = new Set(o.map((b, d) => d)), l = [];
    for (const [b, d] of this.tracks.entries())
      for (const A of c) {
        const E = o[A], I = E.metrics.cx - d.cx, F = E.metrics.cy - d.cy, U = Math.sqrt(I * I + F * F);
        if (U <= this.maxMatchDistance) {
          const K = Aa(d.signature, E.signature), J = U - (K >= 0.9 ? 0.06 : 0);
          l.push({ trackId: b, detIdx: A, dist: U, similarity: K, cost: J });
        }
      }
    l.sort((b, d) => b.cost - d.cost);
    for (const b of l)
      if (a.has(b.trackId) && c.has(b.detIdx)) {
        const d = this.tracks.get(b.trackId), A = o[b.detIdx];
        d.lastSeen = n, d.cx = A.metrics.cx, d.cy = A.metrics.cy, d.width = A.metrics.width, d.height = A.metrics.height, d.landmarks = A.landmarks, d.blendshapes = A.blendshapes, d.matrix = A.matrix;
        const E = 0.15;
        d.smoothedX += (A.metrics.cx - d.smoothedX) * E, d.smoothedY += (A.metrics.cy - d.smoothedY) * E, d.signature && A.signature ? d.signature = d.signature.map((I, F) => I * 0.9 + (A.signature[F] || I) * 0.1) : d.signature = A.signature, a.delete(b.trackId), c.delete(b.detIdx);
      }
    if (this.enableReIdentification)
      for (const b of Array.from(c)) {
        const d = o[b];
        let A = null, E = -1 / 0;
        for (const [I, F] of this.ghostTracks.entries()) {
          const U = Aa(F.signature, d.signature), K = d.metrics.cx - F.lastSmoothedX, J = d.metrics.cy - F.lastSmoothedY, Z = Math.sqrt(K * K + J * J), Ee = U >= 0.85 || Z <= this.maxMatchDistance && U >= 0.7, ke = U - Z * 0.5;
          Ee && ke > E && (E = ke, A = { id: I, ghost: F });
        }
        if (A) {
          const I = A.id, F = A.ghost, U = {
            id: I,
            firstSeen: n - this.spawnDelayMs,
            // Fast-track spawn since person was previously confirmed
            lastSeen: n,
            cx: d.metrics.cx,
            cy: d.metrics.cy,
            smoothedX: d.metrics.cx,
            smoothedY: d.metrics.cy,
            repulseX: 0,
            repulseY: 0,
            width: d.metrics.width,
            height: d.metrics.height,
            smoothedScale: 1,
            slotIndex: null,
            landmarks: d.landmarks,
            blendshapes: d.blendshapes,
            matrix: d.matrix,
            signature: d.signature,
            palette: F.palette,
            opacity: 0.2,
            isReidentified: !0,
            reidentifiedAt: n
          };
          this.tracks.set(I, U), this.ghostTracks.delete(I), this.spawnedTrackIds.add(I), c.delete(b), this.emitEvent("reidentified", U);
        }
      }
    for (const b of c) {
      const d = o[b], A = `person_${this.nextTrackIndex++}`, E = this.leasePalette();
      this.tracks.set(A, {
        id: A,
        firstSeen: n,
        lastSeen: n,
        cx: d.metrics.cx,
        cy: d.metrics.cy,
        smoothedX: d.metrics.cx,
        smoothedY: d.metrics.cy,
        repulseX: 0,
        repulseY: 0,
        width: d.metrics.width,
        height: d.metrics.height,
        smoothedScale: 1,
        slotIndex: null,
        landmarks: d.landmarks,
        blendshapes: d.blendshapes,
        matrix: d.matrix,
        signature: d.signature,
        palette: E,
        opacity: 0,
        isReidentified: !1
      });
    }
    const h = Array.from(this.tracks.values()), f = Math.max(...h.map((b) => b.width || 0.2), 0.01);
    for (const b of h) {
      const d = Math.max(0.72, Math.min(1, (b.width || f) / f));
      b.smoothedScale += (d - b.smoothedScale) * 0.04;
    }
    this.resolveCollisions();
    const p = [];
    for (const [b, d] of this.tracks.entries()) {
      const A = n - d.firstSeen, E = n - d.lastSeen;
      if (E > this.despawnDelayMs) {
        this.ghostTracks.set(b, {
          id: b,
          palette: d.palette,
          signature: d.signature,
          lastSmoothedX: d.smoothedX,
          lastSmoothedY: d.smoothedY,
          despawnTimestamp: n
        }), this.tracks.delete(b), this.spawnedTrackIds.delete(b), this.emitEvent("despawned", d);
        continue;
      }
      A >= this.spawnDelayMs && (this.spawnedTrackIds.has(b) || (this.spawnedTrackIds.add(b), this.emitEvent("spawned", d)), E > 0 ? d.opacity = Math.max(0, 1 - E / this.despawnDelayMs) : d.opacity = Math.min(1, d.opacity + 0.08), p.push(d));
    }
    const m = p.length;
    [...p].sort((b, d) => {
      const A = 1 - (b.smoothedX + (b.repulseX || 0)), E = 1 - (d.smoothedX + (d.repulseX || 0));
      return A - E;
    }).forEach((b, d) => {
      let A = 0.5, E = 0.5;
      if (m === 1)
        A = 0.5, E = 0.5;
      else if (m === 2)
        A = d === 0 ? 0.24 : 0.76, E = 0.5;
      else if (m === 3)
        d === 0 ? (A = 0.18, E = 0.5) : d === 1 ? (A = 0.5, E = 0.48) : (A = 0.82, E = 0.5);
      else if (m >= 4) {
        const F = [
          { x: 0.14, y: 0.5 },
          { x: 0.38, y: 0.48 },
          { x: 0.62, y: 0.48 },
          { x: 0.86, y: 0.5 }
        ], U = F[Math.min(d, F.length - 1)];
        A = U.x, E = U.y;
      }
      const I = (b.repulseX || 0) * 0.4;
      b.slotX = Math.max(0.08, Math.min(0.92, A + I)), b.slotY = E, b.slotIndex = d;
    });
    const w = [...p].sort((b, d) => d.smoothedScale - b.smoothedScale), v = m <= 1 ? 1 : m === 2 ? 0.75 : m === 3 ? 0.58 : 0.46, S = p.map((b) => {
      const d = w.indexOf(b), A = d === 0, E = Math.max(0.78, 1 - d * 0.1);
      return {
        id: b.id,
        x: b.slotX,
        y: b.slotY,
        slotX: b.slotX,
        slotY: b.slotY,
        slotIndex: b.slotIndex,
        scale: b.smoothedScale * v * E,
        rawScale: b.smoothedScale,
        depthRank: d,
        isForeground: A,
        depthFactor: E,
        palette: b.palette,
        opacity: b.opacity,
        landmarks: b.landmarks,
        blendshapes: b.blendshapes,
        matrix: b.matrix,
        signature: b.signature,
        isReidentified: !!b.isReidentified,
        isMainUser: b.id === "person_0" || A
      };
    }), x = S.find((b) => b.isMainUser) || S[0] || null, k = x?.id || null;
    if (k !== this.previousMainPersonId) {
      const b = this.previousMainPersonId;
      this.previousMainPersonId = k, this.emitEvent("main_changed", x, {
        previousPerson: b && (this.tracks.get(b) || this.ghostTracks.get(b)) || null,
        trackedPeople: S
      });
    }
    return S;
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
        let f = a - l, p = c - h, m = Math.sqrt(f * f + p * p);
        const g = n * ((s.smoothedScale + o.smoothedScale) / 2);
        if (m < g) {
          m === 0 && (f = 0.01, p = 0.01, m = 0.014);
          const w = (g - m) / 2, v = f / m, S = p / m, x = 0.15;
          s.repulseX = (s.repulseX || 0) + v * w * x, s.repulseY = (s.repulseY || 0) + S * w * x, o.repulseX = (o.repulseX || 0) - v * w * x, o.repulseY = (o.repulseY || 0) - S * w * x;
        } else
          s.repulseX = (s.repulseX || 0) * 0.9, s.repulseY = (s.repulseY || 0) * 0.9, o.repulseX = (o.repulseX || 0) * 0.9, o.repulseY = (o.repulseY || 0) * 0.9;
      }
  }
  /**
   * Clear all active tracks and ghost memory
   */
  reset() {
    this.tracks.clear(), this.ghostTracks.clear(), this.nextTrackIndex = 0;
  }
}
var ss = function(e, t) {
  return ss = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, ss(e, t);
};
function Zt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  ss(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function Ri(e) {
  var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], i = 0;
  if (n) return n.call(e);
  if (e && typeof e.length == "number") return {
    next: function() {
      return e && i >= e.length && (e = void 0), { value: e && e[i++], done: !e };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function Ii(e, t) {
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
function Fi(e, t, n) {
  if (n || arguments.length === 2) for (var i = 0, r = t.length, s; i < r; i++)
    (s || !(i in t)) && (s || (s = Array.prototype.slice.call(t, 0, i)), s[i] = t[i]);
  return e.concat(s || Array.prototype.slice.call(t));
}
function pt(e) {
  return typeof e == "function";
}
function zl(e) {
  var t = function(i) {
    Error.call(i), i.stack = new Error().stack;
  }, n = e(t);
  return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n;
}
var Ir = zl(function(e) {
  return function(n) {
    e(this), this.message = n ? n.length + ` errors occurred during unsubscription:
` + n.map(function(i, r) {
      return r + 1 + ") " + i.toString();
    }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = n;
  };
});
function si(e, t) {
  if (e) {
    var n = e.indexOf(t);
    0 <= n && e.splice(n, 1);
  }
}
var jn = (function() {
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
            for (var a = Ri(o), c = a.next(); !c.done; c = a.next()) {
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
      if (pt(h))
        try {
          h();
        } catch (w) {
          s = w instanceof Ir ? w.errors : [w];
        }
      var f = this._finalizers;
      if (f) {
        this._finalizers = null;
        try {
          for (var p = Ri(f), m = p.next(); !m.done; m = p.next()) {
            var g = m.value;
            try {
              Sa(g);
            } catch (w) {
              s = s ?? [], w instanceof Ir ? s = Fi(Fi([], Ii(s)), Ii(w.errors)) : s.push(w);
            }
          }
        } catch (w) {
          i = { error: w };
        } finally {
          try {
            m && !m.done && (r = p.return) && r.call(p);
          } finally {
            if (i) throw i.error;
          }
        }
      }
      if (s)
        throw new Ir(s);
    }
  }, e.prototype.add = function(t) {
    var n;
    if (t && t !== this)
      if (this.closed)
        Sa(t);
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
    n === t ? this._parentage = null : Array.isArray(n) && si(n, t);
  }, e.prototype.remove = function(t) {
    var n = this._finalizers;
    n && si(n, t), t instanceof e && t._removeParent(this);
  }, e.EMPTY = (function() {
    var t = new e();
    return t.closed = !0, t;
  })(), e;
})(), Rl = jn.EMPTY;
function Il(e) {
  return e instanceof jn || e && "closed" in e && pt(e.remove) && pt(e.add) && pt(e.unsubscribe);
}
function Sa(e) {
  pt(e) ? e() : e.unsubscribe();
}
var kh = {
  Promise: void 0
}, Ah = {
  setTimeout: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setTimeout.apply(void 0, Fi([e, t], Ii(n)));
  },
  clearTimeout: function(e) {
    return clearTimeout(e);
  },
  delegate: void 0
};
function Sh(e) {
  Ah.setTimeout(function() {
    throw e;
  });
}
function _a() {
}
function _i(e) {
  e();
}
var co = (function(e) {
  Zt(t, e);
  function t(n) {
    var i = e.call(this) || this;
    return i.isStopped = !1, n ? (i.destination = n, Il(n) && n.add(i)) : i.destination = Mh, i;
  }
  return t.create = function(n, i, r) {
    return new os(n, i, r);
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
})(jn), _h = (function() {
  function e(t) {
    this.partialObserver = t;
  }
  return e.prototype.next = function(t) {
    var n = this.partialObserver;
    if (n.next)
      try {
        n.next(t);
      } catch (i) {
        gi(i);
      }
  }, e.prototype.error = function(t) {
    var n = this.partialObserver;
    if (n.error)
      try {
        n.error(t);
      } catch (i) {
        gi(i);
      }
    else
      gi(t);
  }, e.prototype.complete = function() {
    var t = this.partialObserver;
    if (t.complete)
      try {
        t.complete();
      } catch (n) {
        gi(n);
      }
  }, e;
})(), os = (function(e) {
  Zt(t, e);
  function t(n, i, r) {
    var s = e.call(this) || this, o;
    return pt(n) || !n ? o = {
      next: n ?? void 0,
      error: i ?? void 0,
      complete: r ?? void 0
    } : o = n, s.destination = new _h(o), s;
  }
  return t;
})(co);
function gi(e) {
  Sh(e);
}
function Eh(e) {
  throw e;
}
var Mh = {
  closed: !0,
  next: _a,
  error: Eh,
  complete: _a
}, Th = (function() {
  return typeof Symbol == "function" && Symbol.observable || "@@observable";
})();
function Ph(e) {
  return e;
}
function Ch(e) {
  return e.length === 0 ? Ph : e.length === 1 ? e[0] : function(n) {
    return e.reduce(function(i, r) {
      return r(i);
    }, n);
  };
}
var Ea = (function() {
  function e(t) {
    t && (this._subscribe = t);
  }
  return e.prototype.lift = function(t) {
    var n = new e();
    return n.source = this, n.operator = t, n;
  }, e.prototype.subscribe = function(t, n, i) {
    var r = this, s = zh(t) ? t : new os(t, n, i);
    return _i(function() {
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
    return n = Ma(n), new n(function(r, s) {
      var o = new os({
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
  }, e.prototype[Th] = function() {
    return this;
  }, e.prototype.pipe = function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    return Ch(t)(this);
  }, e.prototype.toPromise = function(t) {
    var n = this;
    return t = Ma(t), new t(function(i, r) {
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
function Ma(e) {
  var t;
  return (t = e ?? kh.Promise) !== null && t !== void 0 ? t : Promise;
}
function Lh(e) {
  return e && pt(e.next) && pt(e.error) && pt(e.complete);
}
function zh(e) {
  return e && e instanceof co || Lh(e) && Il(e);
}
function Rh(e) {
  return pt(e?.lift);
}
function Ih(e) {
  return function(t) {
    if (Rh(t))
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
function Fh(e, t, n, i, r) {
  return new Oh(e, t, n, i, r);
}
var Oh = (function(e) {
  Zt(t, e);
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
})(co), Dh = zl(function(e) {
  return function() {
    e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
  };
}), Kn = (function(e) {
  Zt(t, e);
  function t() {
    var n = e.call(this) || this;
    return n.closed = !1, n.currentObservers = null, n.observers = [], n.isStopped = !1, n.hasError = !1, n.thrownError = null, n;
  }
  return t.prototype.lift = function(n) {
    var i = new Ta(this, this);
    return i.operator = n, i;
  }, t.prototype._throwIfClosed = function() {
    if (this.closed)
      throw new Dh();
  }, t.prototype.next = function(n) {
    var i = this;
    _i(function() {
      var r, s;
      if (i._throwIfClosed(), !i.isStopped) {
        i.currentObservers || (i.currentObservers = Array.from(i.observers));
        try {
          for (var o = Ri(i.currentObservers), a = o.next(); !a.done; a = o.next()) {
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
    _i(function() {
      if (i._throwIfClosed(), !i.isStopped) {
        i.hasError = i.isStopped = !0, i.thrownError = n;
        for (var r = i.observers; r.length; )
          r.shift().error(n);
      }
    });
  }, t.prototype.complete = function() {
    var n = this;
    _i(function() {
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
    return s || o ? Rl : (this.currentObservers = null, a.push(n), new jn(function() {
      i.currentObservers = null, si(a, n);
    }));
  }, t.prototype._checkFinalizedStatuses = function(n) {
    var i = this, r = i.hasError, s = i.thrownError, o = i.isStopped;
    r ? n.error(s) : o && n.complete();
  }, t.prototype.asObservable = function() {
    var n = new Ea();
    return n.source = this, n;
  }, t.create = function(n, i) {
    return new Ta(n, i);
  }, t;
})(Ea), Ta = (function(e) {
  Zt(t, e);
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
    return (r = (i = this.source) === null || i === void 0 ? void 0 : i.subscribe(n)) !== null && r !== void 0 ? r : Rl;
  }, t;
})(Kn), Nh = {
  now: function() {
    return Date.now();
  }
}, jh = (function(e) {
  Zt(t, e);
  function t(n, i) {
    return e.call(this) || this;
  }
  return t.prototype.schedule = function(n, i) {
    return this;
  }, t;
})(jn), Pa = {
  setInterval: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setInterval.apply(void 0, Fi([e, t], Ii(n)));
  },
  clearInterval: function(e) {
    return clearInterval(e);
  },
  delegate: void 0
}, Bh = (function(e) {
  Zt(t, e);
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
    return r === void 0 && (r = 0), Pa.setInterval(n.flush.bind(n, this), r);
  }, t.prototype.recycleAsyncId = function(n, i, r) {
    if (r === void 0 && (r = 0), r != null && this.delay === r && this.pending === !1)
      return i;
    i != null && Pa.clearInterval(i);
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
      this.work = this.state = this.scheduler = null, this.pending = !1, si(s, this), i != null && (this.id = this.recycleAsyncId(r, i, null)), this.delay = null, e.prototype.unsubscribe.call(this);
    }
  }, t;
})(jh), Ca = (function() {
  function e(t, n) {
    n === void 0 && (n = e.now), this.schedulerActionCtor = t, this.now = n;
  }
  return e.prototype.schedule = function(t, n, i) {
    return n === void 0 && (n = 0), new this.schedulerActionCtor(this, t).schedule(i, n);
  }, e.now = Nh.now, e;
})(), Gh = (function(e) {
  Zt(t, e);
  function t(n, i) {
    i === void 0 && (i = Ca.now);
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
})(Ca), Uh = new Gh(Bh);
function Hh(e) {
  return e && pt(e.schedule);
}
function Yh(e) {
  return e[e.length - 1];
}
function Wh(e) {
  return Hh(Yh(e)) ? e.pop() : void 0;
}
function La(e, t, n, i, r) {
  i === void 0 && (i = 0), r === void 0 && (r = !1);
  var s = t.schedule(function() {
    n(), r ? e.add(this.schedule(null, i)) : this.unsubscribe();
  }, i);
  if (e.add(s), !r)
    return s;
}
function Xh(e) {
  for (var t, n, i = [], r = 1; r < arguments.length; r++)
    i[r - 1] = arguments[r];
  var s = (t = Wh(i)) !== null && t !== void 0 ? t : Uh, o = (n = i[0]) !== null && n !== void 0 ? n : null, a = i[1] || 1 / 0;
  return Ih(function(c, l) {
    var h = [], f = !1, p = function(w) {
      var v = w.buffer, S = w.subs;
      S.unsubscribe(), si(h, w), l.next(v), f && m();
    }, m = function() {
      if (h) {
        var w = new jn();
        l.add(w);
        var v = [], S = {
          buffer: v,
          subs: w
        };
        h.push(S), La(w, s, function() {
          return p(S);
        }, e);
      }
    };
    o !== null && o >= 0 ? La(l, s, m, o, !0) : f = !0, m();
    var g = Fh(l, function(w) {
      var v, S, x = h.slice();
      try {
        for (var k = Ri(x), b = k.next(); !b.done; b = k.next()) {
          var d = b.value, A = d.buffer;
          A.push(w), a <= A.length && p(d);
        }
      } catch (E) {
        v = { error: E };
      } finally {
        try {
          b && !b.done && (S = k.return) && S.call(k);
        } finally {
          if (v) throw v.error;
        }
      }
    }, function() {
      for (; h?.length; )
        l.next(h.shift().buffer);
      g?.unsubscribe(), l.complete(), l.unsubscribe();
    }, void 0, function() {
      return h = null;
    });
    c.subscribe(g);
  });
}
class Vh {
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
class ln extends Vh {
  /**
   * @param {string} id - Unique identifier for this analyzer
   * @param {Object} [options] - Analyzer options
   * @param {boolean} [options.enabled=true] - Whether analyzer is enabled
   * @param {number} [options.priority=50] - Default priority for events
   */
  constructor(t, n = {}) {
    super(), this.id = t, this.enabled = n.enabled !== !1, this.defaultPriority = n.priority || 50, this.eventSubject = new Kn(), this.errorCount = 0, this.maxErrors = 10;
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
const Fl = {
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
function za() {
  return Object.keys(Fl);
}
const Fr = {
  // RxJS buffer window for combining analyzer events
  timeWindowMs: 50,
  priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"],
  enableBlending: !0
}, ot = {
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
}, Jn = {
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
}, Ct = {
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
}, Zn = {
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
class $h extends ln {
  constructor(t = {}) {
    super("emotion", {
      enabled: t.enabled !== !1,
      priority: t.priority || 50
    }), this.neutralThreshold = t.neutralThreshold || Jn.emotions.neutralThreshold, this.confidenceSmoothing = t.confidenceSmoothing || Jn.emotions.confidenceSmoothing, this.maxHistorySize = t.maxHistorySize || Jn.emotions.maxHistorySize, this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0, this.emotionHistory = [], this._lastLoggedEmotion = null, this.frameThrottle = t.frameThrottle || 3, this._frameCounter = 0, this._lastEmittedEmotion = null, this._lastEmittedConfidence = -1;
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
    const r = (pe) => i.categories.find((Y) => Y.categoryName === pe)?.score || 0, s = r("mouthSmileLeft"), o = r("mouthSmileRight"), a = r("cheekSquintLeft"), c = r("cheekSquintRight"), l = (s + o) / 2 * 0.7 + (a + c) / 2 * 0.3, h = r("browInnerUp"), f = r("mouthFrownLeft"), p = r("mouthFrownRight"), m = r("eyeLookDownLeft"), g = r("eyeLookDownRight"), w = h * 0.4 + (f + p) / 2 * 0.3 + (m + g) / 2 * 0.3, v = r("browDownLeft"), S = r("browDownRight"), x = r("eyeSquintLeft"), k = r("eyeSquintRight"), b = r("mouthPucker"), d = (v + S) / 2 * 0.5 + (x + k) / 2 * 0.3 + b * 0.2, A = r("eyeWideLeft"), E = r("eyeWideRight"), I = r("browOuterUpLeft"), F = r("browOuterUpRight"), U = r("jawOpen"), K = (A + E) / 2 * 0.4 + (I + F) / 2 * 0.3 + U * 0.3, Z = [
      { name: "happy", score: l },
      { name: "sad", score: w },
      { name: "angry", score: d },
      { name: "surprised", score: K }
    ].reduce((pe, Y) => Y.score > pe.score ? Y : pe);
    Z.score > this.neutralThreshold ? this.currentEmotion !== Z.name ? (this.currentEmotion = Z.name, this.emotionConfidence = Z.score, this.emotionStartTime = n) : this.emotionConfidence = this.emotionConfidence * this.confidenceSmoothing + Z.score * (1 - this.confidenceSmoothing) : (this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0), this.emotionHistory.push({
      timestamp: n,
      emotion: this.currentEmotion,
      confidence: this.emotionConfidence
    }), this.emotionHistory.length > this.maxHistorySize && this.emotionHistory.shift();
    const Ee = this.currentEmotion !== this._lastEmittedEmotion, ke = Math.abs(this.emotionConfidence - this._lastEmittedConfidence) > 0.05;
    (Ee || ke) && (this._lastEmittedEmotion = this.currentEmotion, this._lastEmittedConfidence = this.emotionConfidence, this.emitEvent({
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
          angry: d,
          surprised: K
        }
      },
      confidence: this.emotionConfidence,
      priority: this.defaultPriority
    })), (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.currentEmotion) && (this._lastLoggedEmotion = this.currentEmotion, te("App", "[EmotionAnalyzer] Emotion Changed:", {
      newEmotion: this.currentEmotion,
      confidence: this.emotionConfidence.toFixed(2),
      scores: {
        happy: l.toFixed(2),
        sad: w.toFixed(2),
        angry: d.toFixed(2),
        surprised: K.toFixed(2)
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
class qh {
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
const un = new qh();
class Kh extends ln {
  constructor(t = {}) {
    super("blink", {
      enabled: t.enabled !== !1,
      priority: t.priority || 100
      // High priority - blinks are important
    }), this.blinkThreshold = t.blinkThreshold || Zn.blink.blinkThreshold, this.blinkWindowMs = t.blinkWindowMs || Zn.blink.blinkWindowMs, this.maxHistorySize = t.maxHistorySize || Zn.blink.maxHistorySize, this.isBlinking = !1, this.blinkStartTime = 0, this.blinkCount = 0, this.blinks = [], this.eyelidOpenness = 0.8, this.eyePreference = t.eyePreference || "both";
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
    const r = i.categories.find((x) => x.categoryName === "eyeBlinkLeft")?.score || 0, s = i.categories.find((x) => x.categoryName === "eyeBlinkRight")?.score || 0;
    let o;
    this.eyePreference === "left" ? o = r : this.eyePreference === "right" ? o = s : o = (r + s) / 2;
    const a = i.categories.find((x) => x.categoryName === "eyeWideLeft")?.score || 0, c = i.categories.find((x) => x.categoryName === "eyeWideRight")?.score || 0, l = i.categories.find((x) => x.categoryName === "eyeSquintLeft")?.score || 0, h = i.categories.find((x) => x.categoryName === "eyeSquintRight")?.score || 0;
    let f, p;
    this.eyePreference === "left" ? (f = a, p = l) : this.eyePreference === "right" ? (f = c, p = h) : (f = (a + c) / 2, p = (l + h) / 2);
    const m = Math.max(0.2, Math.min(1, 0.8 - p * 0.6 + f * 0.3));
    if (Math.abs(m - this.eyelidOpenness) > 0.02 && (this.eyelidOpenness += (m - this.eyelidOpenness) * 0.08), un.update({ eyelidOpenness: this.eyelidOpenness }), this.isBlinking, o > this.blinkThreshold && !this.isBlinking)
      this.isBlinking = !0, this.blinkStartTime = n;
    else if (o <= this.blinkThreshold && this.isBlinking) {
      this.isBlinking = !1;
      const x = n - this.blinkStartTime;
      this.blinks.push({ timestamp: n, duration: x }), this.blinkCount++, this.lastBlinkTime = n, this.emitEvent({
        type: "blink",
        timestamp: n,
        data: {
          duration: x,
          blinkCount: this.blinkCount
        },
        confidence: 1,
        priority: this.defaultPriority
      });
    }
    const w = n - this.blinkWindowMs, S = this.blinks.filter((x) => x.timestamp > w).length;
    this.emitEvent({
      type: "blink_state",
      timestamp: n,
      data: {
        isBlinking: this.isBlinking,
        blinkScore: o,
        eyelidOpenness: this.eyelidOpenness,
        blinkRatePerMin: S,
        blinkCount: this.blinkCount
      },
      confidence: 1,
      priority: this.defaultPriority
    }), this.blinks = this.blinks.filter((x) => x.timestamp > w), this.blinks.length > this.maxHistorySize && (this.blinks = this.blinks.slice(-this.maxHistorySize));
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
class Jh extends ln {
  constructor(t = {}) {
    super("gaze", {
      enabled: t.enabled !== !1,
      priority: t.priority || 30
      // Lower priority - continuous tracking
    }), this.sensitivity = t.sensitivity || ot.gaze.sensitivity, this.centerX = t.centerX || ot.gaze.centerX, this.centerY = t.centerY || ot.gaze.centerY, this.smoothingAlpha = t.smoothingAlpha || ot.gaze.smoothingAlpha, this.gazeX = 0.5, this.gazeY = 0.5, this.rawGazeX = 0.5, this.rawGazeY = 0.5, this.calibrationMapping = null, this.lastLogTime = 0, this.eyePreference = t.eyePreference || "both";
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
      const s = (i[33].x + i[133].x) / 2, o = (i[159].y + i[145].y) / 2, a = Math.max(0.01, Math.abs(i[133].x - i[33].x)), c = (i[468].x - s) / a, l = (i[468].y - o) / a, h = (i[263].x + i[362].x) / 2, f = (i[386].y + i[374].y) / 2, p = Math.max(0.01, Math.abs(i[263].x - i[362].x)), m = (i[473].x - h) / p, g = (i[473].y - f) / p;
      let w, v;
      this.eyePreference === "left" ? (w = c, v = l) : this.eyePreference === "right" ? (w = m, v = g) : (w = (c + m) / 2, v = (l + g) / 2);
      const S = 3.2;
      let x = 0.5 - w * S, k = 0.5 + v * S * 1.2;
      x = Math.max(0, Math.min(1, x)), k = Math.max(0, Math.min(1, k));
      const b = Math.abs(x - this.rawGazeX), d = Math.abs(k - this.rawGazeY), A = 0.012, E = this.smoothingAlpha || 0.08;
      b > A && (this.rawGazeX = this.rawGazeX + (x - this.rawGazeX) * E), d > A && (this.rawGazeY = this.rawGazeY + (k - this.rawGazeY) * E);
      let I = this.rawGazeX, F = this.rawGazeY;
      if (this.calibrationMapping) {
        const Ee = (this.rawGazeX - this.calibrationMapping.minX) / (this.calibrationMapping.maxX - this.calibrationMapping.minX), ke = (this.rawGazeY - this.calibrationMapping.minY) / (this.calibrationMapping.maxY - this.calibrationMapping.minY);
        I = Ee, F = ke;
      }
      const U = I * (window.innerWidth || 1920), K = F * (window.innerHeight || 1080);
      this.gazeX = this.gazeX + (U - this.gazeX) * this.smoothingAlpha, this.gazeY = this.gazeY + (K - this.gazeY) * this.smoothingAlpha;
      const J = Math.max(0, Math.min(1, I)), Z = Math.max(0, Math.min(1, F));
      un.update({
        gazeX: J,
        gazeY: Z,
        rawGazeX: this.rawGazeX,
        rawGazeY: this.rawGazeY
      }), this.emitEvent({
        type: "gaze",
        timestamp: n,
        data: {
          gazeX: J,
          gazeY: Z,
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
class Zh {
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
    const f = Math.hypot(a.x - c.x, a.y - c.y), m = Math.hypot(l.x - h.x, l.y - h.y) / f;
    return 0.3 + (Math.min(1, Math.max(0.4, m)) - 0.4) / 0.6 * 0.4;
  }
}
class Qh extends ln {
  constructor(t = {}) {
    super("pupil", {
      enabled: t.enabled !== !1,
      priority: t.priority || 40
    }), this.useGeometric = t.useGeometric !== !1, this.useBlendshape = t.useBlendshape !== !1, this.baselineWindowMs = t.baselineWindowMs || 5e3, this.frameThrottle = t.frameThrottle || 2, this.maxHistorySize = t.maxHistorySize || 100, this.pupilDetector = null, this.useGeometric && (this.pupilDetector = new Zh(), this.pupilDetector.initialize().catch((n) => {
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
      if (this.pupilHistory = this.pupilHistory.filter((p) => p.timestamp > l), this.pupilHistory.length > 15) {
        const p = this.pupilHistory.reduce((m, g) => m + g.ratio, 0);
        this.baselinePupilSize = p / this.pupilHistory.length;
      }
      this.pupilDilation = c, this.avgPupilDilation = c, un.update({ pupilDilation: this.pupilDilation });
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
class ed extends ln {
  constructor(t = {}) {
    super("breathing", {
      enabled: t.enabled !== !1,
      priority: t.priority || 20
      // Lower priority - subtle effect
    }), this.historyWindowMs = t.historyWindowMs || ot.breathing.historyWindowMs, this.minHistorySize = t.minHistorySize || ot.breathing.minHistorySize, this.analysisWindowSize = t.analysisWindowSize || ot.breathing.analysisWindowSize, this.minAnalysisSize = t.minAnalysisSize || ot.breathing.minAnalysisSize, this.smoothingWindow = t.smoothingWindow || ot.breathing.smoothingWindow, this.peakThreshold = t.peakThreshold || ot.breathing.peakThreshold, this.minBreathingRate = t.minBreathingRate || ot.breathing.minBreathingRate, this.maxBreathingRate = t.maxBreathingRate || ot.breathing.maxBreathingRate, this.breathingHistory = [], this.breathingRate = 15, this.breathingPhase = 0.5;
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
        const p = this.breathingHistory[a[f]].timestamp - this.breathingHistory[a[f - 1]].timestamp;
        c.push(p);
      }
      const h = 6e4 / (c.reduce((f, p) => f + p, 0) / c.length);
      this.breathingRate = Math.round(
        Math.max(this.minBreathingRate, Math.min(this.maxBreathingRate, h))
      );
    }
    if (o && o.length > 0) {
      const c = o.slice(-this.analysisWindowSize);
      if (c.length < this.minAnalysisSize)
        return;
      let l = 0, h = 0, f = 0, p = 0;
      const m = c.length;
      for (let d = 0; d < m; d++)
        l += d, h += c[d], f += d * c[d], p += d * d;
      const g = (m * f - l * h) / (m * p - l * l), w = (h - g * l) / m, v = c.map((d, A) => d - (g * A + w)), S = v[v.length - 1], x = Math.min(...v), b = Math.max(...v) - x;
      if (b > 1e-3) {
        let d = (S - x) / b;
        this.breathingPhase = 1 - d;
      } else
        this.breathingPhase = 0.5;
    }
    un.update({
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
class td extends ln {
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
class nd {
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
    const n = t[1], i = t[168], r = t[10], s = t[152], o = t[234], a = t[454], c = t[33], l = t[263], h = n && i, f = r || s, p = c && l;
    if (!h || !f || !p)
      return this.previousPose ? {
        ...this.previousPose,
        timestamp: performance.now()
      } : (Math.random() < 0.1 && te("App", "[HeadPoseTracker] Missing landmarks:", {
        hasNose: !!h,
        hasVerticalRef: !!f,
        hasEyes: !!p,
        noseTip: !!n,
        noseBase: !!i,
        forehead: !!r,
        chin: !!s,
        leftEye: !!c,
        rightEye: !!l,
        landmarkCount: t.length
      }), null);
    const m = this.calculatePitch(n, r, s), g = this.calculateYaw(o, a, n, i), w = this.calculateRoll(c, l), v = {
      pitch: m,
      yaw: g,
      roll: w,
      timestamp: performance.now()
    }, S = this.smoothPose(v), x = this.calculateVelocity(S);
    return {
      ...S,
      velocity: x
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
class id {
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
class rd {
  constructor(t = {}) {
    this.sensitivity = t.sensitivity || 0.7, this.minDuration = t.minDuration || 300, this.poseHistory = new id(90), this.lastGestureTime = 0, this.gestureCooldown = 500;
    const n = Ct.gestures.detector;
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
    const n = this.thresholds.verticalNod, i = t.map((v) => v.pitch), r = t.map((v) => v.yaw), s = Math.max(...i) - Math.min(...i), o = Math.max(...r) - Math.min(...r);
    if (s < n.minAmplitude || o > s * 0.8)
      return null;
    const a = [...i].sort((v, S) => v - S), c = a[Math.floor(a.length / 2)], l = s * 0.3, h = this.findPeaksRelative(i, c, l), f = this.findTroughsRelative(i, c, l), p = Math.min(h.length, f.length);
    if (p < n.minOscillations)
      return null;
    const m = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, g = p / m;
    if (g < n.minFrequency || g > n.maxFrequency || s > n.maxAmplitude)
      return null;
    let w = "normal";
    return g > 2 ? w = "quick" : g < 1 && (w = "slow"), {
      type: "verticalNod",
      confidence: this.calculateConfidence(s, g, p),
      speed: w,
      oscillations: p,
      amplitude: Math.round(s),
      frequency: Math.round(g * 10) / 10,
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
    const n = this.thresholds.horizontalShake, i = t.map((x) => x.yaw), r = t.map((x) => x.pitch), s = Math.max(...i) - Math.min(...i), o = Math.max(...r) - Math.min(...r), a = n.minAmplitude - 0.5;
    if (s < a || o > s * 0.8)
      return null;
    const c = [...i].sort((x, k) => x - k), l = c[Math.floor(c.length / 2)], h = s * 0.3, f = this.findPeaksRelative(i, l, h), p = this.findTroughsRelative(i, l, h), m = Math.min(f.length, p.length);
    if (m < n.minOscillations)
      return null;
    const g = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, w = m / g;
    if (w < n.minFrequency || w > n.maxFrequency || s > n.maxAmplitude || m < n.minOscillations && s < n.largeAmplitudeThreshold)
      return null;
    let v = "normal";
    return w > 2.5 ? v = "quick" : w < 1 && (v = "slow"), {
      type: "horizontalShake",
      confidence: this.calculateConfidence(s, w, m),
      speed: v,
      oscillations: m,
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
    const n = this.thresholds.headWobble, i = t.map((m) => m.roll), r = t.map((m) => m.yaw), s = Math.max(...i) - Math.min(...i);
    if (Math.max(...r) - Math.min(...r) >= s * 0.7)
      return null;
    const a = this.countZeroCrossings(i);
    if (a < n.minOscillations * 2) return null;
    const c = Math.max(...i) - Math.min(...i);
    if (c < n.minAmplitude || c > n.maxAmplitude)
      return null;
    const l = this.calculateSmoothness(i);
    if (l < n.smoothness) return null;
    const h = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, p = a / (2 * h) > 2 ? "fast" : "slow";
    return {
      type: "headWobble",
      confidence: l,
      speed: p,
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
class sd {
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
class od extends ln {
  constructor(t = {}) {
    super("gesture", {
      enabled: t.enabled !== !1,
      priority: t.priority || 60
      // Higher than emotions (50) but lower than states (100)
    }), this.minConfidence = t.minConfidence || Ct.gestures.analyzer.minConfidence, this.cooldown = t.cooldown || Ct.gestures.analyzer.cooldownMs, this.sensitivity = t.sensitivity || Ct.gestures.analyzer.sensitivity, this.headPoseTracker = new nd(), this.gestureDetector = new rd({
      sensitivity: this.sensitivity,
      minDuration: Ct.gestures.analyzer.gestureMinDurationMs
    }), this.culturalMapper = new sd(), this.lastGestureTime = 0, this.lastPoseTime = 0, this.poseTrackingInterval = Ct.gestures.analyzer.poseTrackingInterval, this.frameCount = 0, this.poseExtractionCount = 0, this.poseExtractionFailures = 0, this.enabledGestures = {
      verticalNod: !0,
      horizontalShake: !0,
      headTilt: !0,
      upwardNod: !0,
      headWobble: !0
    }, this.gestureInstances = {}, te("App", "[HeadGestureAnalyzer] Initialized:", {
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
            a > 50 && is("App", "[HeadGestureAnalyzer] High pose extraction failure rate:", {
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
        (o.type === "verticalNod" || o.type === "horizontalShake") && te("App", "[HeadGestureAnalyzer] Micro gesture detected:", {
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
    const i = t.type, r = Ct.gestures.instanceConfig[i];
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
    const n = Ct.gestures.instanceConfig;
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
    const r = this.gestureInstances[t], s = Ct.gestures.instanceConfig[t];
    if (!r || !r.active || !s) return;
    const o = r.lastTime - r.startTime, a = r.intervalCount > 0 ? r.intervalSum / r.intervalCount : 0;
    let c = "short";
    o >= s.long.minDurationMs && r.microCount >= s.long.minMicroCount && (c = "long");
    const l = r.confidenceMax || 0, h = c === "short" ? Math.min(this.minConfidence, 0.2) : this.minConfidence;
    if (l < h) {
      te("App", "[HeadGestureAnalyzer] Instance dropped (low confidence):", {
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
      te("App", "[HeadGestureAnalyzer] Instance dropped (cooldown):", {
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
      te("App", "[HeadGestureAnalyzer] Gesture instance has no meaning:", {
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
    te("App", "[HeadGestureAnalyzer] Emitting meaning event:", {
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
    te("App", "[HeadGestureAnalyzer] Manual meaning trigger:", {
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
      }), te("HeadGestureAnalyzer", " Meaning event emitted successfully");
    } catch (s) {
      qe("HeadGestureAnalyzer", " Error emitting meaning event:", s);
    }
  }
}
class ad {
  constructor(t = {}) {
    this.analyzers = /* @__PURE__ */ new Map(), this.options = t;
  }
  /**
   * Initialize all analyzers
   * @returns {Promise<void>}
   */
  async initialize() {
    const t = new $h(this.options.emotion), n = new Kh(this.options.blink), i = new Jh(this.options.gaze), r = new Qh(this.options.pupil), s = new ed(this.options.breathing), o = new td(this.options.attention), a = new od(this.options.gesture);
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
class cd {
  /**
   * @param {OrchestratorConfig} config
   */
  constructor(t = {}) {
    this.config = {
      // Use centralized defaults from layerBehaviorConfig, allow per-instance override
      timeWindow: t.timeWindow || Fr.timeWindowMs,
      priorityOrder: t.priorityOrder || Fr.priorityOrder,
      enableBlending: t.enableBlending !== !1 && Fr.enableBlending,
      maxEventAgeMs: t.maxEventAgeMs || 500
      // TTL for events to prevent backlogs
    }, this.analyzerStreams = /* @__PURE__ */ new Map(), this.combinedStream = new Kn(), this.synthesizedStream = new Kn(), this.subscriptions = [], this.context = null, this.layersEnabled = {}, za().forEach((n) => {
      this.layersEnabled[n] = !0;
    }), this.filteredStream = new Kn(), this.filteringSubscription = null;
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
    for (const s of za()) {
      const o = Fl[s];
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
      is("EventOrchestrator", ` Analyzer ${t.getId()} already registered`);
      return;
    }
    const n = t.getEventStream();
    this.analyzerStreams.set(t.getId(), n);
    const i = n.subscribe((r) => {
      r.type === "meaning" && te("App", "[EventOrchestrator] Received meaning event from analyzer:", {
        analyzerId: t.getId(),
        eventType: r.type,
        meaning: r.data?.meaning
      }), this.combinedStream.next(r);
    });
    this.subscriptions.push(i), te("EventOrchestrator", ` Registered analyzer: ${t.getId()}`);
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
      i.type === "meaning" && te("App", "[EventOrchestrator] Processing meaning event in combined stream:", {
        eventType: i.type,
        meaning: i.data?.meaning,
        allowed: this.shouldAllowEvent(i)
      }), this.shouldAllowEvent(i) ? (i.type, this.filteredStream.next(i)) : i.type;
    }), this.subscriptions.push(this.filteringSubscription));
    const n = this.filteredStream.pipe(
      Xh(this.config.timeWindow)
    ).subscribe((i) => {
      if (i.length === 0) return;
      const r = performance.now(), s = i.filter((c) => {
        const l = r - c.timestamp;
        return l > this.config.maxEventAgeMs ? (is("EventOrchestrator", ` Dropped stale event: ${c.type} (age: ${l}ms > TTL: ${this.config.maxEventAgeMs}ms)`), !1) : !0;
      });
      if (s.length === 0) return;
      const o = s.filter((c) => c.type === "meaning");
      o.length > 0 && te("App", "[EventOrchestrator] Buffered meaning events:", {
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
class ld {
  constructor(t = {}) {
    this.emotionMinDuration = t.emotionMinDuration || Jn.emotions.minDurationMs, this.emotionMinConfidence = t.emotionMinConfidence || Jn.emotions.minConfidence, this.lastFaceDetectedTime = Date.now();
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
    return o && (i.meaning = o.meaning, i.gestureType = o.gestureType, i.meaningPhase = o.phase || "instant", i.confidence = o.confidence || 0, i.ambiguous = o.ambiguous || !1, i.alternativeMeaning = o.alternativeMeaning, i.culturalContext = o.culturalContext || "neutral", i.speed = o.speed || "normal", i.active = i.confidence >= 0.3 && i.meaning !== null, i.active && te("App", "[LayeredEventSynthesizer] Layer 3 (Meaning) active:", {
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
      const c = n - this.lastFaceDetectedTime, l = Zn.states.disengagedTimeoutMs;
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
let kt = null;
async function ud() {
  if (kt)
    return kt;
  try {
    const e = await fetch("/src/animations/animationConfig.json"), t = e.headers.get("content-type");
    if (!e.ok || !t?.includes("application/json"))
      return kt = Ei(), kt;
    const n = await e.text();
    return n.trim().startsWith("<!") ? (kt = Ei(), kt) : (kt = JSON.parse(n), kt);
  } catch {
    return typeof window < "u" && window.location.hostname === "localhost" && console.debug("[AnimationSynthesizer] Using default config (config file not available)"), kt = Ei(), kt;
  }
}
function Ei() {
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
class hd {
  /**
   * @param {import('../types/animation.js').AnimationConfig} config - Animation configuration (defaults to loaded config)
   */
  constructor(t = null) {
    t ? (this.config = t, this.validateConfig()) : (this.config = Ei(), this.validateConfig(), ud().then((n) => {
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
      a ? n.meaningConfidence >= (a.minConfidence || 0) ? (te("App", "[AnimationSynthesizer] Applying meaning animation:", {
        meaning: n.meaning,
        action: a.parameters?.meaningAction,
        confidence: n.meaningConfidence.toFixed(2)
      }), o.push({
        id: `meaning:${n.meaning}`,
        definition: a,
        priority: a.priority || 60
      })) : te("App", "[AnimationSynthesizer] Meaning animation skipped (confidence):", {
        meaning: n.meaning,
        confidence: n.meaningConfidence.toFixed(2),
        minRequired: a.minConfidence
      }) : te("App", "[AnimationSynthesizer] Meaning animation not found:", {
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
const dd = {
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
}, fd = ({
  analysisFrequency: e = 30,
  eyePreference: t = "both",
  enableMultiTrack: n = !0,
  enableReIdentification: i = !0,
  ghostTtlMs: r = 6e4,
  onPersonChange: s,
  onPersonEnter: o,
  onPersonLeave: a,
  onPersonReidentified: c,
  onMainPersonChange: l,
  onAnalysisFrame: h
} = {}) => {
  const [f, p] = $(dd), [m, g] = $(!1), [w, v] = $(!1), [S, x] = $(!1), [k, b] = $([]), [d, A] = $(!1), [E, I] = $(null), [F, U] = $(null), K = Q(s), J = Q(o), Z = Q(a), Ee = Q(c), ke = Q(l);
  Te(() => {
    K.current = s, J.current = o, Z.current = a, Ee.current = c, ke.current = l;
  });
  const pe = Q(null), Y = Q(null), ze = Q(null), Re = Q(null), oe = Q(new xh({
    enabled: n,
    enableReIdentification: i,
    maxFaces: 4,
    spawnDelayMs: 2500,
    despawnDelayMs: 2e3,
    ghostTtlMs: r,
    onPersonChange: (G) => {
      K.current?.(G), G.type === "spawned" ? J.current?.(G.person, G.trackedPeople) : G.type === "despawned" ? Z.current?.(G.person, G.trackedPeople) : G.type === "reidentified" ? Ee.current?.(G.person, G.trackedPeople) : G.type === "main_changed" && ke.current?.(G.person, G.previousPerson);
    }
  }));
  Te(() => {
    oe.current && (oe.current.setEnabled(n), oe.current.enableReIdentification = !!i, n || b([]));
  }, [n, i]);
  const y = Q(null), L = Q(0), O = Q(performance.now()), W = Q(null), ve = Q(null), he = Q(!1);
  Te(() => ((async () => {
    try {
      const ge = new ad({ eyePreference: t });
      await ge.initialize(), pe.current = ge, U(ge);
      const Mt = new cd({
        timeWindow: 50,
        priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"]
      });
      Y.current = Mt, I(Mt), ge.getAllAnalyzers().forEach((Tt) => {
        Mt.registerAnalyzer(Tt);
      }), Mt.start();
      const hn = new ld(), ft = new hd();
      ze.current = hn, Re.current = ft, Mt.getSynthesizedStream().subscribe((Tt) => {
        const Pt = hn.synthesize(Tt), Be = ft.synthesize(Pt);
        W.current !== null && (W.current === "blink" ? (Be.parameters.isBlinking = !0, Be.parameters.eyelidOpenness = 0) : (Be.parameters.emotion = W.current, Be.parameters.emotionConfidence = 1, Be.parameters.emotionActive = !0)), p((Bn) => {
          const pr = JSON.stringify(Be.parameters), mr = JSON.stringify(Bn.parameters), gr = JSON.stringify(Be.activeAnimations), li = JSON.stringify(Bn.activeAnimations);
          return pr !== mr || gr !== li ? Be : Bn;
        });
      });
    } catch (ge) {
      console.error("[useVisionPipeline] Init failed:", ge);
    }
  })(), () => {
    Y.current?.dispose(), pe.current?.dispose();
  }), []);
  const D = Le(async () => {
    const G = ve.current;
    if (!G || !he.current) return;
    if (G.readyState < 2) {
      y.current = requestAnimationFrame(D);
      return;
    }
    const ge = performance.now(), Mt = 1e3 / e;
    if (ge - L.current < Mt) {
      y.current = requestAnimationFrame(D);
      return;
    }
    L.current = ge;
    const hn = performance.now(), ft = Si(G, ge), Tt = performance.now() - hn;
    if (oe.current) {
      oe.current.recordPerformance(Tt), A(oe.current.isThrottled);
      const Pt = oe.current.update(ft, ge);
      b(Pt);
    }
    if (ft?.faceLandmarks?.length > 0) {
      if (O.current = ge, g(!0), v(!0), pe.current && (await pe.current.process({
        faceLandmarks: ft.faceLandmarks,
        faceBlendshapes: ft.faceBlendshapes,
        facialTransformationMatrix: ft.facialTransformationMatrix
      }, ge, G), h)) {
        const Be = pe.current.getAnalyzer("meaning")?.currentPose;
        h(ft, Be);
      }
    } else
      g(!1), ge - O.current > Zn.states.disengagedTimeoutMs && v(!1);
    y.current = requestAnimationFrame(D);
  }, [e, h]), R = Le(async (G) => {
    if (G) {
      ve.current = G, he.current = !0, x(!0);
      try {
        await vh();
      } catch (ge) {
        console.error("[useVisionPipeline] Failed to load FaceLandmarker:", ge);
      } finally {
        x(!1);
      }
      Y.current?.setContext({ videoElement: G }), D();
    }
  }, [D]), ne = Le(() => {
    he.current = !1, x(!1), oe.current && oe.current.reset(), b([]), y.current && (cancelAnimationFrame(y.current), y.current = null);
  }, []), j = Le((G) => {
    W.current = G;
  }, []), me = {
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
    ...f?.parameters || {}
  }, Fe = k.find((G) => G.isMainUser) || k[0] || null, dt = Le(() => oe.current?.getGhostTracks() || [], []), tt = Le(() => oe.current?.getKnownPeople() || [], []), dr = Le((G) => oe.current?.forgetPerson(G) || !1, []), fr = Le(() => {
    oe.current?.clearGhostMemory();
  }, []);
  return {
    animationState: f,
    metrics: me,
    hasFace: m,
    isTracked: w,
    isModelLoading: S,
    trackedPeople: k,
    mainPerson: Fe,
    getGhostPeople: dt,
    getKnownPeople: tt,
    forgetPerson: dr,
    clearGhostMemory: fr,
    multiFaceTracker: oe.current,
    isPerformanceThrottled: d,
    start: R,
    stop: ne,
    setManualEmotion: j,
    analyzerManager: F || pe.current,
    orchestrator: E || Y.current
  };
}, pd = [
  { x: 10, y: 10 },
  { x: 50, y: 10 },
  { x: 90, y: 10 },
  { x: 10, y: 50 },
  { x: 50, y: 50 },
  { x: 90, y: 50 },
  { x: 10, y: 90 },
  { x: 50, y: 90 },
  { x: 90, y: 90 }
], md = ({ getGazeAnalyzer: e, getRawGaze: t } = {}) => {
  const [n, i] = $(!1), [r, s] = $(0), [o, a] = $([]), [c, l] = $(!1), h = Le((m, g) => {
    const w = t?.() || { x: 0.5, y: 0.5 }, v = [...o, {
      targetX: m,
      targetY: g,
      rawX: w.x,
      rawY: w.y
    }];
    a(v), r < 8 ? s((S) => S + 1) : f(v);
  }, [o, r, t]), f = Le((m) => {
    let g = 1 / 0, w = -1 / 0, v = 1 / 0, S = -1 / 0;
    m.forEach((A) => {
      A.rawX < g && (g = A.rawX), A.rawX > w && (w = A.rawX), A.rawY < v && (v = A.rawY), A.rawY > S && (S = A.rawY);
    });
    const x = w - g, k = S - v, b = {
      minX: g - x * 0.125,
      maxX: w + x * 0.125,
      minY: v - k * 0.125,
      maxY: S + k * 0.125
    };
    e?.()?.setCalibrationMapping?.(b), localStorage.setItem("gaze_calibration", JSON.stringify({
      mapping: b,
      windowSize: { width: window.innerWidth, height: window.innerHeight }
    })), i(!1), s(0), a([]);
  }, [e]), p = Le(() => {
    localStorage.removeItem("gaze_calibration"), e?.()?.clearCalibration?.();
  }, [e]);
  return {
    isCalibrating: n,
    setIsCalibrating: i,
    calibrationStep: r,
    calibrationPoints: o,
    handleCalibrationClick: h,
    resetCalibration: p,
    showGazePointer: c,
    setShowGazePointer: l,
    CALIBRATION_DOTS: pd
  };
}, gd = ({
  initialIsCameraOn: e = !1,
  analysisFrequency: t = 30,
  initialEyePreference: n = "both",
  enableMultiTrack: i = !0,
  enableReIdentification: r = !0,
  ghostTtlMs: s = 6e4,
  mode: o = "multi",
  onCameraChange: a,
  onPersonChange: c,
  onPersonEnter: l,
  onPersonLeave: h,
  onPersonReidentified: f,
  onMainPersonChange: p,
  onAnalysisFrame: m
} = {}) => {
  const [g, w] = $(n), v = o === "classic" ? !1 : i !== !1, [S, x] = $(v);
  Te(() => {
    o === "classic" ? x(!1) : i !== void 0 && x(!!i);
  }, [i, o]);
  const k = fd({
    analysisFrequency: t,
    eyePreference: g,
    enableMultiTrack: S,
    enableReIdentification: r,
    ghostTtlMs: s,
    onPersonChange: c,
    onPersonEnter: l,
    onPersonLeave: h,
    onPersonReidentified: f,
    onMainPersonChange: p,
    onAnalysisFrame: m
  }), b = Xl({
    initialIsCameraOn: e,
    onCameraChange: a,
    onStreamReady: (E) => {
      k.start(E);
    }
  }), d = md({
    getGazeAnalyzer: () => k.analyzerManager?.getAnalyzer("gaze"),
    getRawGaze: () => k.analyzerManager?.getAnalyzer("gaze")?.getRawGazePosition?.() || { x: 0.5, y: 0.5 }
  });
  return Te(() => {
    b.isCameraOn || k.stop();
  }, [b.isCameraOn, k.stop]), {
    // Metrics & state
    metrics: Le(() => {
      const I = k.analyzerManager?.getAnalyzer("gaze")?.getRawGazePosition?.() || null;
      return {
        ...k.metrics,
        rawGazeX: I?.x ?? k.metrics.rawGazeX ?? 0.5,
        rawGazeY: I?.y ?? k.metrics.rawGazeY ?? 0.5
      };
    }, [k.metrics, k.analyzerManager])(),
    animationState: k.animationState,
    hasFace: k.hasFace,
    isTracked: k.isTracked,
    isModelLoading: k.isModelLoading,
    trackedPeople: k.trackedPeople,
    mainPerson: k.mainPerson,
    getGhostPeople: k.getGhostPeople,
    getKnownPeople: k.getKnownPeople,
    forgetPerson: k.forgetPerson,
    clearGhostMemory: k.clearGhostMemory,
    multiFaceTracker: k.multiFaceTracker,
    isPerformanceThrottled: k.isPerformanceThrottled,
    // Camera
    isCameraOn: b.isCameraOn,
    cameraStatus: b.cameraStatus,
    cameraError: b.cameraError,
    toggleCamera: b.toggleCamera,
    videoRef: b.videoRef,
    videoElement: b.videoElement,
    // Calibration
    isCalibrating: d.isCalibrating,
    setIsCalibrating: d.setIsCalibrating,
    calibrationStep: d.calibrationStep,
    calibrationPoints: d.calibrationPoints,
    handleCalibrationClick: d.handleCalibrationClick,
    resetCalibration: d.resetCalibration,
    showGazePointer: d.showGazePointer,
    setShowGazePointer: d.setShowGazePointer,
    CALIBRATION_DOTS: d.CALIBRATION_DOTS,
    // Multi-Person Spatial Modality vs Classic Single Eye
    enableMultiTrack: S,
    setEnableMultiTrack: x,
    mode: S ? "multi" : "classic",
    setMode: (E) => x(E !== "classic"),
    // Advanced
    setManualEmotion: k.setManualEmotion,
    analyzerManager: k.analyzerManager,
    orchestrator: k.orchestrator,
    eyePreference: g,
    setEyePreference: w
  };
};
function yd({
  orchestrator: e,
  animationState: t,
  isCameraOn: n,
  isTracked: i,
  hasFace: r,
  enabled: s = !0
} = {}) {
  const [o, a] = $({
    text: "Sleeping... Click the eye or camera to wake me up.",
    category: "idle",
    timestamp: Date.now()
  }), c = Q(0), l = Q(0), h = Q(""), f = (p, m, g = 1, w = 2500) => {
    const v = Date.now();
    v < c.current && g < l.current || (c.current = v + w, l.current = g, a({ text: p, category: m, timestamp: v }));
  };
  return Te(() => {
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
  }, [n, r, s]), Te(() => {
    if (!s || !n || !i) return;
    const p = t?.parameters || {};
    if (p.meaningActive && p.meaningAction) {
      const m = p.meaningAction;
      if (m === "nod" || m === "yes") {
        f("Nod detected (affirmation)", "gesture", 3, 3500);
        return;
      }
      if (m === "shake" || m === "no") {
        f("Head shake detected (disagreement)", "gesture", 3, 3500);
        return;
      }
      if (m === "tilt" || m === "wobble" || m === "maybe") {
        f("Head tilt detected (curious / pondering)", "gesture", 3, 3500);
        return;
      }
    }
    if (p.emotionActive && p.emotion && p.emotion !== "neutral") {
      const m = p.emotion, g = Math.round((p.emotionConfidence || 0.8) * 100);
      if (m === "happy" || m === "joy") {
        f(`Smile / Warm expression detected (${g}%)`, "emotion", 2, 3e3);
        return;
      }
      if (m === "surprised" || m === "surprise") {
        f(`Surprise expression detected (${g}%)`, "emotion", 2, 3e3);
        return;
      }
      if (m === "focused" || m === "concentration") {
        f("Deep concentration & brow focus detected", "emotion", 2, 3e3);
        return;
      }
      if (m === "sad") {
        f("Somber expression noticed", "emotion", 2, 3e3);
        return;
      }
    }
    if (p.emotion === "disengaged" && p.emotionActive) {
      f("Gaze drifted away... entering resting state", "state", 2, 2500);
      return;
    }
    if (p.isBlinking) {
      f("Blink detected", "state", 1, 1200);
      return;
    }
  }, [t, s, n, i]), Te(() => {
    if (!e || !s || !n) return;
    const p = e.getSynthesizedStream().subscribe((m) => {
      if (!(!m || !i))
        if (m.layer3?.detected) {
          const g = m.layer3.gesture || m.layer3.type;
          g === "nod" || g === "yes" ? f("Nod detected (affirmation)", "gesture", 3, 3500) : g === "shake" || g === "no" ? f("Head shake detected (disagreement)", "gesture", 3, 3500) : (g === "tilt" || g === "wobble" || g === "maybe") && f("Head tilt detected (curious / pondering)", "gesture", 3, 3500);
        } else if (m.layer2?.emotion && m.layer2.emotion !== "neutral") {
          const g = m.layer2.emotion, w = Math.round((m.layer2.confidence || 0.8) * 100);
          g === "happy" || g === "joy" ? f(`Smile / Warm expression detected (${w}%)`, "emotion", 2, 3e3) : (g === "surprised" || g === "surprise") && f(`Surprise expression detected (${w}%)`, "emotion", 2, 3e3);
        } else m.layer1?.readingActive && f("Reading saccades (scanning text left-to-right)", "reading", 1, 2500);
    });
    return () => p.unsubscribe();
  }, [e, s, n, i]), Te(() => {
    if (!s || !n || !i || !r) return;
    const p = setInterval(() => {
      const m = Date.now();
      if (m < c.current) return;
      const g = un.getAll(), { gazeX: w, gazeY: v, pupilDilation: S, breathingRate: x } = g;
      let k = "", b = "neutral";
      w < 0.35 ? (k = "Glance to the left", b = "neutral") : w > 0.65 ? (k = "Glance to the right", b = "neutral") : v < 0.35 ? (k = "Looking upward", b = "neutral") : v > 0.65 ? (k = "Looking downward", b = "neutral") : S > 0.75 ? (k = "Heightened attention (pupils expanded)", b = "neutral") : (k = `Attentive • Direct eye contact (Breathing: ~${Math.round(x || 16)} bpm)`, b = "neutral"), k && k !== h.current && (h.current = k, a({ text: k, category: b, timestamp: m }));
    }, 600);
    return () => clearInterval(p);
  }, [s, n, i, r]), o;
}
var yi = { exports: {} }, Hn = {};
var Ra;
function bd() {
  if (Ra) return Hn;
  Ra = 1;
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
  return Hn.Fragment = t, Hn.jsx = n, Hn.jsxs = n, Hn;
}
var Yn = {};
var Ia;
function vd() {
  return Ia || (Ia = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(y) {
      if (y == null) return null;
      if (typeof y == "function")
        return y.$$typeof === K ? null : y.displayName || y.name || null;
      if (typeof y == "string") return y;
      switch (y) {
        case v:
          return "Fragment";
        case x:
          return "Profiler";
        case S:
          return "StrictMode";
        case A:
          return "Suspense";
        case E:
          return "SuspenseList";
        case U:
          return "Activity";
      }
      if (typeof y == "object")
        switch (typeof y.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), y.$$typeof) {
          case w:
            return "Portal";
          case b:
            return y.displayName || "Context";
          case k:
            return (y._context.displayName || "Context") + ".Consumer";
          case d:
            var L = y.render;
            return y = y.displayName, y || (y = L.displayName || L.name || "", y = y !== "" ? "ForwardRef(" + y + ")" : "ForwardRef"), y;
          case I:
            return L = y.displayName || null, L !== null ? L : e(y.type) || "Memo";
          case F:
            L = y._payload, y = y._init;
            try {
              return e(y(L));
            } catch {
            }
        }
      return null;
    }
    function t(y) {
      return "" + y;
    }
    function n(y) {
      try {
        t(y);
        var L = !1;
      } catch {
        L = !0;
      }
      if (L) {
        L = console;
        var O = L.error, W = typeof Symbol == "function" && Symbol.toStringTag && y[Symbol.toStringTag] || y.constructor.name || "Object";
        return O.call(
          L,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          W
        ), t(y);
      }
    }
    function i(y) {
      if (y === v) return "<>";
      if (typeof y == "object" && y !== null && y.$$typeof === F)
        return "<...>";
      try {
        var L = e(y);
        return L ? "<" + L + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function r() {
      var y = J.A;
      return y === null ? null : y.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function o(y) {
      if (Z.call(y, "key")) {
        var L = Object.getOwnPropertyDescriptor(y, "key").get;
        if (L && L.isReactWarning) return !1;
      }
      return y.key !== void 0;
    }
    function a(y, L) {
      function O() {
        pe || (pe = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          L
        ));
      }
      O.isReactWarning = !0, Object.defineProperty(y, "key", {
        get: O,
        configurable: !0
      });
    }
    function c() {
      var y = e(this.type);
      return Y[y] || (Y[y] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), y = this.props.ref, y !== void 0 ? y : null;
    }
    function l(y, L, O, W, ve, he) {
      var D = O.ref;
      return y = {
        $$typeof: g,
        type: y,
        key: L,
        props: O,
        _owner: W
      }, (D !== void 0 ? D : null) !== null ? Object.defineProperty(y, "ref", {
        enumerable: !1,
        get: c
      }) : Object.defineProperty(y, "ref", { enumerable: !1, value: null }), y._store = {}, Object.defineProperty(y._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(y, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(y, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ve
      }), Object.defineProperty(y, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: he
      }), Object.freeze && (Object.freeze(y.props), Object.freeze(y)), y;
    }
    function h(y, L, O, W, ve, he) {
      var D = L.children;
      if (D !== void 0)
        if (W)
          if (Ee(D)) {
            for (W = 0; W < D.length; W++)
              f(D[W]);
            Object.freeze && Object.freeze(D);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else f(D);
      if (Z.call(L, "key")) {
        D = e(y);
        var R = Object.keys(L).filter(function(j) {
          return j !== "key";
        });
        W = 0 < R.length ? "{key: someKey, " + R.join(": ..., ") + ": ...}" : "{key: someKey}", oe[D + W] || (R = 0 < R.length ? "{" + R.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          W,
          D,
          R,
          D
        ), oe[D + W] = !0);
      }
      if (D = null, O !== void 0 && (n(O), D = "" + O), o(L) && (n(L.key), D = "" + L.key), "key" in L) {
        O = {};
        for (var ne in L)
          ne !== "key" && (O[ne] = L[ne]);
      } else O = L;
      return D && a(
        O,
        typeof y == "function" ? y.displayName || y.name || "Unknown" : y
      ), l(
        y,
        D,
        O,
        r(),
        ve,
        he
      );
    }
    function f(y) {
      p(y) ? y._store && (y._store.validated = 1) : typeof y == "object" && y !== null && y.$$typeof === F && (y._payload.status === "fulfilled" ? p(y._payload.value) && y._payload.value._store && (y._payload.value._store.validated = 1) : y._store && (y._store.validated = 1));
    }
    function p(y) {
      return typeof y == "object" && y !== null && y.$$typeof === g;
    }
    var m = ce, g = Symbol.for("react.transitional.element"), w = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), k = Symbol.for("react.consumer"), b = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), U = Symbol.for("react.activity"), K = Symbol.for("react.client.reference"), J = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = Object.prototype.hasOwnProperty, Ee = Array.isArray, ke = console.createTask ? console.createTask : function() {
      return null;
    };
    m = {
      react_stack_bottom_frame: function(y) {
        return y();
      }
    };
    var pe, Y = {}, ze = m.react_stack_bottom_frame.bind(
      m,
      s
    )(), Re = ke(i(s)), oe = {};
    Yn.Fragment = v, Yn.jsx = function(y, L, O) {
      var W = 1e4 > J.recentlyCreatedOwnerStacks++;
      return h(
        y,
        L,
        O,
        !1,
        W ? Error("react-stack-top-frame") : ze,
        W ? ke(i(y)) : Re
      );
    }, Yn.jsxs = function(y, L, O) {
      var W = 1e4 > J.recentlyCreatedOwnerStacks++;
      return h(
        y,
        L,
        O,
        !0,
        W ? Error("react-stack-top-frame") : ze,
        W ? ke(i(y)) : Re
      );
    };
  })()), Yn;
}
var Fa;
function wd() {
  return Fa || (Fa = 1, process.env.NODE_ENV === "production" ? yi.exports = bd() : yi.exports = vd()), yi.exports;
}
var u = wd();
const Ol = ({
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
  const a = r?.parameters || {}, c = a.isBlinking || !1, l = a.emotion || "neutral", h = a.emotionConfidence || 0, f = a.emotionActive || !1, [p, m] = ce.useState({ isBlinking: !1, count: 0, targetCount: 0 }), [g, w] = ce.useState({ x: 0.5, y: 0.5, active: !1 }), v = ce.useRef(null), S = ce.useRef(null), x = ce.useRef(!1), k = p.isBlinking || c, b = ce.useRef({
    isFocused: e,
    isOpen: t,
    effectiveIsBlinking: k,
    currentEmotion: l,
    emotionConfidence: h,
    emotionActive: f,
    readingGaze: g,
    isDisengaged: l === "disengaged" && f
  });
  ce.useEffect(() => {
    b.current = {
      isFocused: e,
      isOpen: t,
      effectiveIsBlinking: k,
      currentEmotion: l,
      emotionConfidence: h,
      emotionActive: f,
      readingGaze: g,
      isDisengaged: l === "disengaged" && f
    };
  });
  const d = ce.useRef(null), A = ce.useRef(null), E = ce.useRef(null), I = ce.useRef(null), F = ce.useRef(null), U = ce.useRef(null), K = ce.useRef(null), J = ce.useRef({
    currentHeight: 5,
    // Starts closed
    animatedPupilScale: 1,
    smoothedPupilX: 0,
    smoothedPupilY: 0,
    smoothedOrganicMargin: 8,
    wanderTarget: { x: 0.5, y: 0.5 },
    lastWanderTime: 0
  }), Z = ce.useRef({ active: !1, startTime: 0, duration: 1800 }), Ee = ce.useRef(i);
  ce.useEffect(() => {
    const y = Ee.current;
    Ee.current = i, !y && i && (Z.current = { active: !0, startTime: performance.now(), duration: 1800 }, J.current.currentHeight = 5);
  }, [i]), ce.useEffect(() => {
    if (!r?.parameters) return;
    const y = r.parameters, L = y.meaningAction, O = y.meaningActive, W = y.meaningPhase;
    if (!x.current) {
      if (!O || !L || W === "end") {
        x.current || (v.current && (clearTimeout(v.current), v.current = null), m({ isBlinking: !1, count: 0, targetCount: 0 }));
        return;
      }
      if (L === "blink" || L === "quickBlink" || L === "slowBlink") {
        const ve = y.blinkCount || 1, he = y.blinkDuration || 800, D = y.blinkInterval || 300;
        x.current = !0;
        let R = 0;
        const ne = () => {
          R < ve && (m({ isBlinking: !0, count: R + 1, targetCount: ve }), R++, v.current = setTimeout(() => {
            m((j) => ({ ...j, isBlinking: !1 })), R < ve ? v.current = setTimeout(ne, D) : (v.current = null, x.current = !1);
          }, he));
        };
        ne();
      } else if (L === "doubleBlink") {
        const ve = y.blinkDuration || 400, he = y.blinkInterval || 400;
        x.current = !0, m({ isBlinking: !0, count: 1, targetCount: 2 }), v.current = setTimeout(() => {
          m({ isBlinking: !1, count: 1, targetCount: 2 }), v.current = setTimeout(() => {
            m({ isBlinking: !0, count: 2, targetCount: 2 }), v.current = setTimeout(() => {
              m({ isBlinking: !1, count: 2, targetCount: 2 }), v.current = null, x.current = !1;
            }, ve);
          }, he);
        }, ve);
      } else if (L === "reading") {
        const he = y.speed || 2500;
        x.current = !0;
        let D = Date.now(), R = 0;
        const ne = () => {
          const j = Date.now() - D;
          if (j >= 5e3) {
            x.current = !1, w({ x: 0.5, y: 0.5, active: !1 }), S.current = null;
            return;
          }
          const me = j % he / he, Fe = 0.8 - me * 0.6, dt = 0.7 + R % 3 * 0.05;
          if (w({ x: Fe, y: dt, active: !0 }), me < 0.02 && j > he * 0.5) {
            const tt = Math.floor(j / he);
            tt > R && (R = tt);
          }
          S.current = requestAnimationFrame(ne);
        };
        S.current = requestAnimationFrame(ne);
      }
      return () => {
        x.current || (v.current && (clearTimeout(v.current), v.current = null), S.current && (cancelAnimationFrame(S.current), S.current = null, w({ x: 0.5, y: 0.5, active: !1 })));
      };
    }
  }, [r?.parameters?.meaningActive, r?.parameters?.meaningAction, r?.parameters?.meaning, r?.parameters?.meaningPhase]), ce.useEffect(() => {
    let y;
    const L = {
      neutral: { upper: 0.65, lower: 0.65, pupilScale: 1 },
      happy: { upper: 0.6, lower: 0.85 },
      sad: { upper: 0.15, lower: 0.45 },
      angry: { upper: 0.25, lower: 0.7 },
      surprised: { upper: 1, lower: 0.15 },
      thinking: { upper: 0.5, lower: 0.5, pupilScale: 1.4 },
      focused: { upper: 0.5, lower: 0.5, pupilScale: 0.6 },
      disengaged: { upper: 0.35, lower: 0.5, pupilScale: 1 }
    }, O = 15, W = 45, ve = 5, he = (D) => {
      const R = b.current, ne = un.getAll(), j = J.current;
      R.isDisengaged && D - j.lastWanderTime > 2e3 ? (j.wanderTarget = {
        x: 0.3 + Math.random() * 0.4,
        y: 0.3 + Math.random() * 0.4
      }, j.lastWanderTime = D) : R.isDisengaged || (j.lastWanderTime = 0);
      const me = R.isOpen && R.isFocused && !R.effectiveIsBlinking ? 1 : 0;
      let Fe = 0.5, dt = 0.5;
      const tt = L[R.currentEmotion] || L.neutral;
      if (R.emotionActive) {
        const Oe = L.neutral;
        Fe = Oe.upper + (tt.upper - Oe.upper) * R.emotionConfidence, dt = Oe.lower + (tt.lower - Oe.lower) * R.emotionConfidence;
      } else me > 0 && (Fe = ((isNaN(ne.eyelidOpenness) ? 0.8 : ne.eyelidOpenness) - 0.2) / 0.8, dt = Fe);
      Fe = Math.max(0, Math.min(1, Fe)), dt = Math.max(0, Math.min(1, dt));
      const dr = (Fe + dt) / 2, fr = O + dr * (W - O);
      let G;
      const ge = Z.current;
      if (ge.active) {
        const Oe = performance.now() - ge.startTime, ui = Math.min(1, Oe / ge.duration), Ul = 1 - Math.pow(1 - ui, 3);
        G = ve + Ul * (W - ve), ui >= 1 && (ge.active = !1);
      } else
        G = me > 0 ? fr : ve;
      const Mt = G < 12 || j.currentHeight < 12, hn = !R.emotionActive || R.currentEmotion === "neutral", ft = ge.active ? 1 : Mt ? 0.35 : hn ? 0.04 : 0.01;
      j.currentHeight += (G - j.currentHeight) * ft;
      const Tt = j.currentHeight;
      let Pt = isNaN(ne.gazeX) ? 0.5 : ne.gazeX, Be = isNaN(ne.gazeY) ? 0.5 : ne.gazeY;
      R.isDisengaged && (Pt = j.wanderTarget.x, Be = j.wanderTarget.y), R.readingGaze.active && (Pt = R.readingGaze.x, Be = R.readingGaze.y);
      const Bn = (Pt - 0.5) * 30, pr = (Be - 0.5) * 30, mr = Tt / W, gr = Math.max(0.3, mr), li = 12, lo = 12 * gr, Nl = Math.max(-li, Math.min(li, Bn)), jl = Math.max(-lo, Math.min(lo, pr));
      j.smoothedPupilX += (Nl - j.smoothedPupilX) * 0.08, j.smoothedPupilY += (jl - j.smoothedPupilY) * 0.08;
      const yr = j.smoothedPupilX, br = j.smoothedPupilY;
      let uo = tt.pupilScale !== void 0 ? tt.pupilScale : 1;
      const Bl = 0.7 + (isNaN(ne.pupilDilation) ? 0.5 : ne.pupilDilation) * 0.6;
      uo *= Bl, R.effectiveIsBlinking || (j.animatedPupilScale += (uo - j.animatedPupilScale) * 0.03);
      const Gl = j.animatedPupilScale, ho = ne.breathingRate / 60 * 2 * Math.PI;
      let vr;
      ne.breathingPhase !== null && ne.breathingPhase !== void 0 ? vr = 8 + (ne.breathingPhase - 0.5) * 2 * 0.5 : vr = 8 + Math.sin(D / 1e3 * ho) * 0.5, j.smoothedOrganicMargin += (vr - j.smoothedOrganicMargin) * 0.04;
      const fo = Math.max(0, Tt - j.smoothedOrganicMargin);
      if (d.current && d.current.setAttribute("ry", Tt), A.current && (A.current.setAttribute("ry", fo), A.current.setAttribute("opacity", me)), K.current && K.current.setAttribute("ry", fo), E.current && (E.current.setAttribute("cx", 50 + yr), E.current.setAttribute("cy", 50 + br), E.current.setAttribute("opacity", me)), I.current) {
        I.current.setAttribute("cx", 50 + yr), I.current.setAttribute("cy", 50 + br);
        let Oe = Gl;
        if (!R.effectiveIsBlinking) {
          const ui = 1 + Math.sin(D / 1e3 * ho * 1.5) * 0.02;
          Oe *= ui;
        }
        I.current.setAttribute("r", 8 * Oe), I.current.setAttribute("opacity", me);
      }
      if (F.current && (F.current.setAttribute("cx", 45 + yr * 0.5), F.current.setAttribute("cy", 45 + br * 0.5), F.current.setAttribute("opacity", me * 0.9)), U.current) {
        const Oe = !R.isFocused || R.effectiveIsBlinking || !R.isOpen;
        U.current.setAttribute("opacity", Oe ? 1 - me : 0);
      }
      if (!R.isOpen && !Z.current.active) {
        const Oe = 5 + Math.abs(Math.sin(D / 4e3 * Math.PI)) * 3;
        d.current && d.current.setAttribute("ry", Oe);
      }
      y = requestAnimationFrame(he);
    };
    return y = requestAnimationFrame(he), () => cancelAnimationFrame(y);
  }, []);
  const ke = Math.max(0, -3), pe = s?.stops || ["#a855f7", "#7c3aed", "#6366f1"], Y = s?.iris || "#7c3aed", ze = `eyeGradient-${o}`, Re = `eyeClip-${o}`, oe = `glow-${o}`;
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
          /* @__PURE__ */ u.jsxs("radialGradient", { id: ze, cx: "50%", cy: "50%", r: "50%", children: [
            /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: pe[0] }),
            /* @__PURE__ */ u.jsx("stop", { offset: "50%", stopColor: pe[1] }),
            /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: pe[2] })
          ] }),
          /* @__PURE__ */ u.jsxs("filter", { id: oe, x: "-40%", y: "-200%", width: "180%", height: "500%", children: [
            /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "2", result: "coloredBlur" }),
            /* @__PURE__ */ u.jsxs("feMerge", { children: [
              /* @__PURE__ */ u.jsx("feMergeNode", { in: "coloredBlur" }),
              /* @__PURE__ */ u.jsx("feMergeNode", { in: "SourceGraphic" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("clipPath", { id: Re, children: /* @__PURE__ */ u.jsx(
            "ellipse",
            {
              ref: K,
              cx: "50",
              cy: "50",
              rx: "35",
              ry: ke
            }
          ) })
        ] }),
        /* @__PURE__ */ u.jsx(
          "ellipse",
          {
            ref: d,
            cx: "50",
            cy: "50",
            rx: "45",
            ry: "5",
            fill: `url(#${ze})`,
            filter: `url(#${oe})`
          }
        ),
        /* @__PURE__ */ u.jsx(
          "ellipse",
          {
            ref: A,
            cx: "50",
            cy: "50",
            rx: "35",
            ry: ke,
            fill: "white",
            opacity: "0",
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "circle",
          {
            ref: E,
            cx: "50",
            cy: "50",
            r: "15",
            fill: Y,
            opacity: "0",
            clipPath: `url(#${Re})`,
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "circle",
          {
            ref: I,
            cx: "50",
            cy: "50",
            r: "8",
            fill: "black",
            opacity: "0",
            clipPath: `url(#${Re})`,
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "circle",
          {
            ref: F,
            cx: "45",
            cy: "45",
            r: "3",
            fill: "white",
            opacity: "0",
            clipPath: `url(#${Re})`,
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ u.jsx(
          "line",
          {
            ref: U,
            x1: "10",
            y1: "50",
            x2: "90",
            y2: "50",
            stroke: Y,
            strokeWidth: "4",
            strokeLinecap: "round",
            opacity: "1"
          }
        )
      ]
    }
  );
}, xd = ({
  trackedPeople: e = [],
  isCameraOn: t = !1,
  isTracked: n = !1,
  animationState: i = null,
  scale: r = 3
}) => !t || e.length === 0 ? null : /* @__PURE__ */ u.jsx("div", { className: "absolute inset-0 pointer-events-none overflow-hidden z-20", children: e.map((s) => {
  const o = (s.slotX !== void 0 ? s.slotX : 0.5) * 100, a = (s.slotY !== void 0 ? s.slotY : 0.5) * 100, c = s.isForeground, l = s.depthRank || 0, h = s.scale !== void 0 ? s.scale : 1, f = 50 - l * 10, p = c ? 1 : Math.max(0.75, 0.88 - l * 0.06), m = (s.opacity !== void 0 ? s.opacity : 1) * p, g = c ? `drop-shadow(0 12px 32px ${s.palette?.glow || "rgba(168, 85, 247, 0.45)"})` : "drop-shadow(0 4px 16px rgba(0, 0, 0, 0.4))";
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      className: "absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center will-change-transform",
      style: {
        left: `${o}%`,
        top: `${a}%`,
        zIndex: f,
        opacity: m,
        // Ultra-slow, serene cinematic transitions (2.5s duration)
        transition: "left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1), opacity 2.5s cubic-bezier(0.25, 1, 0.35, 1), filter 2.5s cubic-bezier(0.25, 1, 0.35, 1)",
        filter: g
      },
      children: /* @__PURE__ */ u.jsx(
        "div",
        {
          style: {
            transform: `scale(${h * 1.35})`,
            transition: "transform 2.5s cubic-bezier(0.25, 1, 0.35, 1)"
          },
          children: /* @__PURE__ */ u.jsx(
            Ol,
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
}) }), kd = {
  idle: "💤",
  searching: "🔍",
  neutral: "👁️",
  gesture: "✨",
  emotion: "🎭",
  state: "🌙",
  reading: "📖"
}, Ad = {
  idle: "rgba(255, 255, 255, 0.4)",
  searching: "#38bdf8",
  neutral: "#a855f7",
  gesture: "#22c55e",
  emotion: "#f59e0b",
  state: "#94a3b8",
  reading: "#818cf8"
}, Sd = ({ perception: e, scale: t = 1 }) => {
  if (!e || !e.text) return null;
  const n = kd[e.category] || "👁️", i = Ad[e.category] || "#a855f7", r = Math.max(0.75, Math.min(1.35, t));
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
}, _d = ({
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
  videoRef: p,
  isCalibrating: m,
  calibrationStep: g,
  handleCalibrationClick: w,
  CALIBRATION_DOTS: v,
  showGazePointer: S,
  setIsCalibrating: x,
  toggleCamera: k,
  perception: b = null,
  showPerceptionText: d = !0,
  scale: A = 3
}) => {
  const E = ce.useRef(null);
  ce.useEffect(() => {
    let Y;
    const ze = () => {
      if (E.current) {
        const Re = un.getAll(), oe = isNaN(Re.gazeX) ? 0.5 : Re.gazeX, y = isNaN(Re.gazeY) ? 0.5 : Re.gazeY;
        E.current.style.left = `${oe * 100}%`, E.current.style.top = `${y * 100}%`;
      }
      Y = requestAnimationFrame(ze);
    };
    return Y = requestAnimationFrame(ze), () => cancelAnimationFrame(Y);
  }, []);
  const I = n && (!a || s || i === "requesting"), U = !(h === "classic" || l === !1) && n && a && c.length > 0;
  let K = null;
  i === "requesting" ? K = "Requesting camera access..." : s ? K = "Loading vision models..." : n && !o && (K = "Looking for face in frame...");
  const J = U ? c.find((Y) => Y.isMainUser) || c[0] : null, Z = U && J?.slotX !== void 0 ? `${J.slotX * 100}%` : "50%", Ee = U && J?.scale ? J.scale : 1, ke = Math.round(85 * Ee + 25), pe = U && J?.slotY !== void 0 ? `calc(${J.slotY * 100}% + ${ke}px)` : "calc(50% + 130px)";
  return /* @__PURE__ */ u.jsxs("div", { className: "relative flex flex-col items-center justify-center w-full h-full gap-8", children: [
    /* @__PURE__ */ u.jsx(
      "video",
      {
        ref: p,
        className: "fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none",
        autoPlay: !0,
        playsInline: !0,
        muted: !0
      }
    ),
    U ? /* @__PURE__ */ u.jsx(
      xd,
      {
        trackedPeople: c,
        isCameraOn: n,
        isTracked: a,
        animationState: t,
        scale: A
      }
    ) : (
      /* Central Dynamic Eye with Click-to-Wake when single/idle */
      /* @__PURE__ */ u.jsx(
        "div",
        {
          onClick: k,
          className: `relative z-10 transform scale-150 md:scale-200 lg:scale-[${A}] transition-transform duration-300 ${n ? "" : "cursor-pointer hover:scale-[1.6] md:hover:scale-[2.1]"}`,
          title: n ? "Camera active" : "Click to wake up eye",
          role: n ? void 0 : "button",
          tabIndex: n ? void 0 : 0,
          onKeyDown: (Y) => {
            !n && (Y.key === "Enter" || Y.key === " ") && (Y.preventDefault(), k?.());
          },
          children: /* @__PURE__ */ u.jsx(
            Ol,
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
          left: Z,
          top: pe,
          transition: "left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1)"
        },
        children: [
          r ? /* @__PURE__ */ u.jsxs("div", { className: "pointer-events-auto px-4 py-2 rounded-xl bg-red-950/90 border border-red-500/60 text-red-200 text-xs md:text-sm flex items-center gap-2 shadow-2xl backdrop-blur-md max-w-md text-center", children: [
            /* @__PURE__ */ u.jsx("span", { children: "⚠️" }),
            /* @__PURE__ */ u.jsx("span", { children: r }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                onClick: k,
                className: "ml-2 px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-xs cursor-pointer shadow",
                children: "Retry"
              }
            )
          ] }) : I && K ? /* @__PURE__ */ u.jsxs("div", { className: "pointer-events-auto px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/50 text-purple-200 text-xs md:text-sm flex items-center gap-2 animate-pulse backdrop-blur-md shadow-lg", children: [
            /* @__PURE__ */ u.jsx("div", { className: "w-2 h-2 rounded-full bg-purple-400 animate-ping" }),
            /* @__PURE__ */ u.jsx("span", { children: K })
          ] }) : n ? null : /* @__PURE__ */ u.jsxs(
            "button",
            {
              onClick: k,
              className: "pointer-events-auto px-5 py-2.5 rounded-full bg-purple-900/60 hover:bg-purple-800/80 border border-purple-400/40 text-purple-100 text-xs md:text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-xl backdrop-blur-md flex items-center gap-2 cursor-pointer",
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "👁️" }),
                /* @__PURE__ */ u.jsx("span", { children: "Click to start camera & eye tracking" })
              ]
            }
          ),
          d && b && /* @__PURE__ */ u.jsx(Sd, { perception: b, scale: Ee })
        ]
      }
    ),
    n && S && /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: E,
        className: "fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80",
        style: { left: "50%", top: "50%" }
      }
    ),
    m && /* @__PURE__ */ u.jsxs("div", { className: "fixed top-0 left-0 w-screen h-screen z-[9999] bg-black flex flex-col items-center justify-center", children: [
      v.map((Y, ze) => ze === g && /* @__PURE__ */ u.jsx(
        "div",
        {
          className: "absolute w-12 h-12 bg-red-500 rounded-full cursor-pointer animate-pulse border-4 border-white/20 hover:scale-110 transition-transform",
          style: { left: `${Y.x}%`, top: `${Y.y}%`, transform: "translate(-50%, -50%)" },
          onClick: () => w(Y.x, Y.y)
        },
        ze
      )),
      /* @__PURE__ */ u.jsxs("div", { className: "absolute top-[65%] flex flex-col items-center gap-6 w-full pointer-events-none", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "text-white text-3xl font-bold tracking-wider drop-shadow-lg text-center px-4", children: [
          "Look at the Red Dot ",
          /* @__PURE__ */ u.jsx("span", { className: "text-red-500", children: "●" }),
          /* @__PURE__ */ u.jsxs("div", { className: "text-lg font-normal text-white/70 mt-2", children: [
            "Step ",
            g + 1,
            " of 9"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            onClick: () => x(!1),
            className: "pointer-events-auto px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-md",
            children: "Cancel Calibration"
          }
        )
      ] })
    ] })
  ] });
}, Ed = ({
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
  onResetTutorial: p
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
      p && /* @__PURE__ */ u.jsx(
        "button",
        {
          onClick: p,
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
), Md = (e, t = 1, n = 800) => {
  const [i, r] = $({ active: !1, opacity: 0 });
  return Te(() => {
    let s;
    return e ? r({ active: !0, opacity: t }) : i.active && (s = setTimeout(() => {
      r({ active: !1, opacity: 0 });
    }, n)), () => clearTimeout(s);
  }, [e, t, n, i.active]), i;
}, st = ({ onClick: e, title: t, children: n, active: i, confidence: r = 1 }) => {
  const s = Md(i, r);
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
}, Td = ({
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
  const o = s?.parameters?.isBlinking || !1, a = s?.parameters?.isDisengaged || !1, c = s?.parameters?.emotion || "neutral", l = s?.parameters?.emotionConfidence || 0, h = s?.parameters?.meaning || null, f = s?.parameters?.meaningConfidence || 0, p = s?.parameters?.pupilScale || 1, m = (g) => {
    i && i(g, !n[g]);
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
              onChange: () => m("layer0"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer0 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer0 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            st,
            {
              onClick: () => {
                t("thinking"), setTimeout(() => t(null), 5e3);
              },
              title: "Thinking - enlarged pupils",
              active: e && p > 1.1,
              confidence: Math.min(1, (p - 1.1) * 2),
              children: "*_*"
            }
          ),
          /* @__PURE__ */ u.jsx(
            st,
            {
              onClick: () => {
                t("focused"), setTimeout(() => t(null), 5e3);
              },
              title: "Focused - shrunken pupils",
              active: e && p < 0.9,
              confidence: Math.min(1, (0.9 - p) * 2),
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
              onChange: () => m("layer1"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer1 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer1 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            st,
            {
              onClick: () => t(null),
              title: "Clear",
              active: e && c === "neutral",
              confidence: 1,
              children: "•_•"
            }
          ),
          /* @__PURE__ */ u.jsx(
            st,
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
            st,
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
            st,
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
            st,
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
              onChange: () => m("layer3"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer3 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer3 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            st,
            {
              onClick: () => {
                if (r) {
                  const g = r.getAnalyzer("gesture");
                  g ? (te("App", "[LayerDebugMenu] Yes button clicked, triggering meaning:", {
                    analyzer: !!g,
                    hasTriggerMethod: !!g.triggerMeaning,
                    enabled: g.isEnabled()
                  }), g.triggerMeaning ? g.triggerMeaning("yes") : qe("LayerDebugMenu", " triggerMeaning method not found on gesture analyzer")) : qe("LayerDebugMenu", " Gesture analyzer not found");
                } else
                  qe("LayerDebugMenu", " AnalyzerManager not available");
              },
              title: "Yes - single blink",
              active: e && h === "yes",
              confidence: h === "yes" ? f : 0,
              children: "Yes"
            }
          ),
          /* @__PURE__ */ u.jsx(
            st,
            {
              onClick: () => {
                if (r) {
                  const g = r.getAnalyzer("gesture");
                  g ? (te("App", "[LayerDebugMenu] No button clicked, triggering meaning:", {
                    analyzer: !!g,
                    hasTriggerMethod: !!g.triggerMeaning,
                    enabled: g.isEnabled()
                  }), g.triggerMeaning ? g.triggerMeaning("no") : qe("LayerDebugMenu", " triggerMeaning method not found on gesture analyzer")) : qe("LayerDebugMenu", " Gesture analyzer not found");
                } else
                  qe("LayerDebugMenu", " AnalyzerManager not available");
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
              onChange: () => m("layer4"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer4 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ u.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer4 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ u.jsx(
            st,
            {
              onClick: () => {
                if (r) {
                  const g = r.getAnalyzer("blink");
                  g && g.triggerBlink && g.triggerBlink(300);
                }
              },
              title: "Blink - eye closure",
              active: e && o,
              confidence: 1,
              children: ">_<"
            }
          ),
          /* @__PURE__ */ u.jsx(
            st,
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
            st,
            {
              onClick: () => {
                if (r) {
                  const g = r.getAnalyzer("gesture");
                  g && g.triggerMeaning ? g.triggerMeaning("reading") : qe("LayerDebugMenu", " Gesture analyzer missing or cannot trigger meaning");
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
}, Oa = "subliminal_onboarded", bi = [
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
function Pd(e) {
  const [t, n] = $(null);
  return Te(() => {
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
function Cd(e) {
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
function Ld({ onComplete: e, forceShow: t = !1 }) {
  const [n, i] = $(0), [r, s] = $(!1);
  Te(() => {
    localStorage.getItem(Oa) || s(!0);
  }, []), Te(() => {
    t && (i(0), s(!0));
  }, [t]);
  const o = () => {
    localStorage.setItem(Oa, "true"), s(!1), e?.();
  }, a = () => {
    n < bi.length - 1 ? i((p) => p + 1) : o();
  }, c = bi[n], l = Pd(r ? c.target : null), h = (n + 1) / bi.length * 100;
  if (!r) return null;
  const f = 8;
  if (l) {
    const { top: p, left: m, width: g, height: w } = l;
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
        style: Cd(c.cardPosition),
        onClick: (p) => p.stopPropagation(),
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
                bi.length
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
                    onMouseEnter: (p) => p.target.style.filter = "brightness(1.15)",
                    onMouseLeave: (p) => p.target.style.filter = "",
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
const Od = ({
  isCameraOn: e = !1,
  onCameraToggle: t,
  analysisFrequency: n = 30,
  enableMultiTrack: i = !0,
  enableReIdentification: r = !0,
  ghostTtlMs: s = 6e4,
  mode: o = "multi",
  onPersonChange: a,
  onPersonEnter: c,
  onPersonLeave: l,
  onPersonReidentified: h,
  onMainPersonChange: f
}) => {
  const [p, m] = $({
    layer0: !0,
    layer1: !0,
    layer3: !0,
    layer4: !0
  }), [g, w] = $(!1), [v, S] = $(() => {
    const me = localStorage.getItem("subliminal_show_perception");
    return me !== null ? me === "true" : !0;
  });
  Te(() => {
    localStorage.setItem("subliminal_show_perception", String(v));
  }, [v]);
  const {
    metrics: x,
    animationState: k,
    isCameraOn: b,
    cameraStatus: d,
    cameraError: A,
    isModelLoading: E,
    hasFace: I,
    isTracked: F,
    trackedPeople: U,
    isPerformanceThrottled: K,
    toggleCamera: J,
    isCalibrating: Z,
    setIsCalibrating: Ee,
    calibrationStep: ke,
    handleCalibrationClick: pe,
    resetCalibration: Y,
    showGazePointer: ze,
    setShowGazePointer: Re,
    videoRef: oe,
    setManualEmotion: y,
    analyzerManager: L,
    orchestrator: O,
    eyePreference: W,
    setEyePreference: ve,
    enableMultiTrack: he,
    setEnableMultiTrack: D,
    CALIBRATION_DOTS: R
  } = gd({
    initialIsCameraOn: e,
    analysisFrequency: n,
    enableMultiTrack: i,
    enableReIdentification: r,
    ghostTtlMs: s,
    mode: o,
    onPersonChange: a,
    onPersonEnter: c,
    onPersonLeave: l,
    onPersonReidentified: h,
    onMainPersonChange: f,
    onCameraChange: (me) => {
      t && t(me);
    }
  }), ne = yd({
    orchestrator: O,
    animationState: k,
    isCameraOn: b,
    isTracked: F,
    hasFace: I,
    enabled: v
  });
  ce.useEffect(() => {
    O && Object.entries(p).forEach(([me, Fe]) => {
      O.setLayerEnabled(me, Fe);
    });
  }, [O, p]);
  const j = (me, Fe) => {
    m((dt) => {
      const tt = {
        ...dt,
        [me]: Fe
      };
      return localStorage.setItem("subliminal_layers_enabled", JSON.stringify(tt)), tt;
    }), O && O.setLayerEnabled(me, Fe);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] relative", style: { overflow: "clip" }, children: [
    /* @__PURE__ */ u.jsx(
      _d,
      {
        metrics: x,
        animationState: k,
        isCameraOn: b,
        cameraStatus: d,
        cameraError: A,
        isModelLoading: E,
        hasFace: I,
        isTracked: F,
        trackedPeople: U,
        isPerformanceThrottled: K,
        videoRef: oe,
        isCalibrating: Z,
        calibrationStep: ke,
        handleCalibrationClick: pe,
        CALIBRATION_DOTS: R,
        showGazePointer: ze,
        setIsCalibrating: Ee,
        toggleCamera: J,
        perception: ne,
        showPerceptionText: v,
        enableMultiTrack: he,
        mode: he ? "multi" : "classic"
      }
    ),
    !Z && /* @__PURE__ */ u.jsx(
      Td,
      {
        hasFace: F,
        setManualEmotion: y,
        layersEnabled: p,
        onLayerToggle: j,
        analyzerManager: L,
        animationState: k
      }
    ),
    !Z && /* @__PURE__ */ u.jsx(
      Ed,
      {
        isCameraOn: b,
        toggleCamera: J,
        showGazePointer: ze,
        setShowGazePointer: Re,
        showPerceptionText: v,
        setShowPerceptionText: S,
        enableMultiTrack: he,
        setEnableMultiTrack: D,
        setIsCalibrating: Ee,
        resetCalibration: Y,
        eyePreference: W,
        setEyePreference: ve,
        onResetTutorial: () => {
          localStorage.removeItem("subliminal_onboarded"), w(!0);
        }
      }
    ),
    /* @__PURE__ */ u.jsx(Ld, { forceShow: g, onComplete: () => w(!1) })
  ] });
}, Dl = Hl(null), Dd = ({ children: e }) => {
  const [t, n] = $(!1), [i, r] = $(0.5), [s, o] = $(0.5), [a, c] = $(!1), [l, h] = $("neutral"), f = Le(() => {
    n((m) => !m);
  }, []), p = Yl(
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
  return /* @__PURE__ */ u.jsx(Dl.Provider, { value: p, children: e });
}, Nd = () => {
  const e = Wl(Dl);
  if (!e)
    throw new Error("useSubliminalContext must be used within a SubliminalProvider");
  return e;
};
export {
  Ed as ControlMenu,
  Ol as DynamicEyeLogo,
  Td as LayerDebugMenu,
  xh as MultiFaceTracker,
  xd as MultiSubliminalCanvas,
  Rr as PERSON_PALETTES,
  Sd as PerceptionCaption,
  Od as Subliminal,
  _d as SubliminalEye,
  Dd as SubliminalProvider,
  wh as computeFaceSignature,
  Aa as computeSignatureSimilarity,
  vh as createFaceLandmarker,
  Si as detectFace,
  Fd as setMediaPipeBasePath,
  yd as usePerceptionText,
  gd as useSubliminal,
  Nd as useSubliminalContext
};
