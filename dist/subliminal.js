import ce, { useState as _e, useRef as ke, useCallback as Ne, useEffect as Dn, createContext as _l, useMemo as El, useContext as Sl } from "react";
const Tl = ({
  initialIsCameraOn: e = !1,
  onCameraChange: t,
  onStreamReady: n
} = {}) => {
  const [i, r] = _e(() => {
    const p = localStorage.getItem("subliminal_camera_state");
    return p !== null ? p === "true" : e;
  }), s = ke(null), o = ke(!0), a = ke(i), c = ke(!1), l = ke(!1), u = ke(null), f = Ne(() => {
    r((p) => {
      const b = !p;
      return localStorage.setItem("subliminal_camera_state", String(b)), a.current = b, t?.(b), b;
    });
  }, [t]), g = Ne(async () => {
    if (!(!i || !o.current || !s.current) && !u.current?.active)
      try {
        const p = await navigator.mediaDevices.getUserMedia({ video: !0 });
        u.current = p, s.current && (s.current.srcObject = p, await s.current.play().catch(() => {
        }), n?.(s.current));
      } catch (p) {
        console.error("[useCameraStream] Failed:", p.name);
      }
  }, [i, n]), y = Ne(() => {
    u.current && (u.current.getTracks().forEach((p) => p.stop()), u.current = null), s.current && (s.current.srcObject = null);
  }, []);
  Dn(() => {
    const p = () => {
      o.current = !0, a.current && g();
    }, b = () => {
      o.current = !1, y();
    }, v = () => {
      document.hidden ? b() : p();
    };
    return window.addEventListener("focus", p), window.addEventListener("blur", b), document.addEventListener("visibilitychange", v), () => {
      window.removeEventListener("focus", p), window.removeEventListener("blur", b), document.removeEventListener("visibilitychange", v);
    };
  }, [g, y]), Dn(() => (i && o.current ? c.current ? g() : l.current = !0 : (l.current = !1, y()), y), [i, g, y]);
  const m = Ne((p) => {
    s.current = p, p ? (c.current = !0, l.current && i && o.current && (l.current = !1, setTimeout(g, 0))) : (c.current = !1, y());
  }, [i, g, y]);
  return {
    isCameraOn: i,
    toggleCamera: f,
    videoRef: m,
    videoElement: s.current,
    isFocused: o.current
  };
};
var tn = typeof self < "u" ? self : {};
function Nt() {
  throw Error("Invalid UTF8");
}
function $s(e, t) {
  return t = String.fromCharCode.apply(null, t), e == null ? t : e + t;
}
let $n, nr;
const Ml = typeof TextDecoder < "u";
let Cl;
const Pl = typeof TextEncoder < "u";
function ya(e) {
  if (Pl) e = (Cl ||= new TextEncoder()).encode(e);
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
var Ur, ui;
e: {
  for (var Ks = ["CLOSURE_FLAGS"], ir = tn, rr = 0; rr < Ks.length; rr++) if ((ir = ir[Ks[rr]]) == null) {
    ui = null;
    break e;
  }
  ui = ir;
}
var Bn, Js = ui && ui[610401301];
Ur = Js != null && Js;
const Zs = tn.navigator;
function yr(e) {
  return !!Ur && !!Bn && Bn.brands.some((({ brand: t }) => t && t.indexOf(e) != -1));
}
function qe(e) {
  var t;
  return (t = tn.navigator) && (t = t.userAgent) || (t = ""), t.indexOf(e) != -1;
}
function Et() {
  return !!Ur && !!Bn && Bn.brands.length > 0;
}
function sr() {
  return Et() ? yr("Chromium") : (qe("Chrome") || qe("CriOS")) && !(!Et() && qe("Edge")) || qe("Silk");
}
function vi(e) {
  return vi[" "](e), e;
}
Bn = Zs && Zs.userAgentData || null, vi[" "] = function() {
};
var Ll = !Et() && (qe("Trident") || qe("MSIE"));
!qe("Android") || sr(), sr(), qe("Safari") && (sr() || !Et() && qe("Coast") || !Et() && qe("Opera") || !Et() && qe("Edge") || (Et() ? yr("Microsoft Edge") : qe("Edg/")) || Et() && yr("Opera"));
var ba = {}, Pn = null;
function zl(e) {
  const t = e.length;
  let n = 3 * t / 4;
  n % 3 ? n = Math.floor(n) : "=.".indexOf(e[t - 1]) != -1 && (n = "=.".indexOf(e[t - 2]) != -1 ? n - 2 : n - 1);
  const i = new Uint8Array(n);
  let r = 0;
  return (function(s, o) {
    function a(l) {
      for (; c < s.length; ) {
        const u = s.charAt(c++), f = Pn[u];
        if (f != null) return f;
        if (!/^[\s\xa0]*$/.test(u)) throw Error("Unknown base64 encoding at char: " + u);
      }
      return l;
    }
    va();
    let c = 0;
    for (; ; ) {
      const l = a(-1), u = a(0), f = a(64), g = a(64);
      if (g === 64 && l === -1) break;
      o(l << 2 | u >> 4), f != 64 && (o(u << 4 & 240 | f >> 2), g != 64 && o(f << 6 & 192 | g));
    }
  })(e, (function(s) {
    i[r++] = s;
  })), r !== n ? i.subarray(0, r) : i;
}
function va() {
  if (!Pn) {
    Pn = {};
    var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), t = ["+/=", "+/", "-_=", "-_.", "-_"];
    for (let n = 0; n < 5; n++) {
      const i = e.concat(t[n].split(""));
      ba[n] = i;
      for (let r = 0; r < i.length; r++) {
        const s = i[r];
        Pn[s] === void 0 && (Pn[s] = r);
      }
    }
  }
}
var wa = typeof Uint8Array < "u", xa = !Ll && typeof btoa == "function";
function Qs(e) {
  if (!xa) {
    var t;
    t === void 0 && (t = 0), va(), t = ba[t];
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
const eo = /[-_.]/g, Rl = { "-": "+", _: "/", ".": "=" };
function Ol(e) {
  return Rl[e] || "";
}
function ka(e) {
  if (!xa) return zl(e);
  eo.test(e) && (e = e.replace(eo, Ol)), e = atob(e);
  const t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
  return t;
}
function Ut(e) {
  return wa && e != null && e instanceof Uint8Array;
}
var nn = {};
function Ht() {
  return Il ||= new yt(null, nn);
}
function Hr(e) {
  Aa(nn);
  var t = e.g;
  return (t = t == null || Ut(t) ? t : typeof t == "string" ? ka(t) : null) == null ? t : e.g = t;
}
var yt = class {
  h() {
    return new Uint8Array(Hr(this) || 0);
  }
  constructor(e, t) {
    if (Aa(t), this.g = e, e != null && e.length === 0) throw Error("ByteString should be constructed with non-empty values");
  }
};
let Il, Fl;
function Aa(e) {
  if (e !== nn) throw Error("illegal external caller");
}
function _a(e, t) {
  e.__closure__error__context__984382 || (e.__closure__error__context__984382 = {}), e.__closure__error__context__984382.severity = t;
}
function br(e) {
  return _a(e = Error(e), "warning"), e;
}
function Wr(e) {
  if (e != null) {
    var t = Fl ??= {}, n = t[e] || 0;
    n >= 5 || (t[e] = n + 1, _a(e = Error(), "incident"), (function(i) {
      tn.setTimeout((() => {
        throw i;
      }), 0);
    })(e));
  }
}
var wi = typeof Symbol == "function" && typeof Symbol() == "symbol";
function fn(e, t, n = !1) {
  return typeof Symbol == "function" && typeof Symbol() == "symbol" ? n && Symbol.for && e ? Symbol.for(e) : e != null ? Symbol(e) : Symbol() : t;
}
var Nl = fn("jas", void 0, !0), to = fn(void 0, "0di"), Sn = fn(void 0, "1oa"), rn = fn(void 0, Symbol()), Dl = fn(void 0, "0actk"), Ea = fn(void 0, "8utk");
const _ = wi ? Nl : "Ea", Sa = { Ea: { value: 0, configurable: !0, writable: !0, enumerable: !1 } }, Ta = Object.defineProperties;
function xi(e, t) {
  wi || _ in e || Ta(e, Sa), e[_] |= t;
}
function he(e, t) {
  wi || _ in e || Ta(e, Sa), e[_] = t;
}
function pn(e) {
  return xi(e, 34), e;
}
function Bl(e, t) {
  he(t, -15615 & (0 | e));
}
function vr(e, t) {
  he(t, -15581 & (34 | e));
}
function ki() {
  return typeof BigInt == "function";
}
function Ce(e) {
  return Array.prototype.slice.call(e);
}
var Vr, Yn = {};
function Ai(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e) && e.constructor === Object;
}
function Yr(e, t) {
  if (e != null) {
    if (typeof e == "string") e = e ? new yt(e, nn) : Ht();
    else if (e.constructor !== yt) if (Ut(e)) e = e.length ? new yt(new Uint8Array(e), nn) : Ht();
    else {
      if (!t) throw Error();
      e = void 0;
    }
  }
  return e;
}
const no = [];
function Rt(e) {
  if (2 & e) throw Error();
}
he(no, 55), Vr = Object.freeze(no);
class io {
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
function Xr(e) {
  return rn ? e[rn] : void 0;
}
var jl = Object.freeze({});
function _i(e) {
  return e.Na = !0, e;
}
var Gl = _i(((e) => typeof e == "number")), ro = _i(((e) => typeof e == "string")), Ul = _i(((e) => typeof e == "boolean")), Ei = typeof tn.BigInt == "function" && typeof tn.BigInt(0) == "bigint";
function Tt(e) {
  var t = e;
  if (ro(t)) {
    if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t)) throw Error(String(t));
  } else if (Gl(t) && !Number.isSafeInteger(t)) throw Error(String(t));
  return Ei ? BigInt(e) : e = Ul(e) ? e ? "1" : "0" : ro(e) ? e.trim() || "0" : String(e);
}
var wr = _i(((e) => Ei ? e >= Wl && e <= Yl : e[0] === "-" ? so(e, Hl) : so(e, Vl)));
const Hl = Number.MIN_SAFE_INTEGER.toString(), Wl = Ei ? BigInt(Number.MIN_SAFE_INTEGER) : void 0, Vl = Number.MAX_SAFE_INTEGER.toString(), Yl = Ei ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
function so(e, t) {
  if (e.length > t.length) return !1;
  if (e.length < t.length || e === t) return !0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = t[n];
    if (i > r) return !1;
    if (i < r) return !0;
  }
}
const Xl = typeof Uint8Array.prototype.slice == "function";
let Ma, j = 0, ie = 0;
function oo(e) {
  const t = e >>> 0;
  j = t, ie = (e - t) / 4294967296 >>> 0;
}
function Wt(e) {
  if (e < 0) {
    oo(-e);
    const [t, n] = Jr(j, ie);
    j = t >>> 0, ie = n >>> 0;
  } else oo(e);
}
function qr(e) {
  const t = Ma ||= new DataView(new ArrayBuffer(8));
  t.setFloat32(0, +e, !0), ie = 0, j = t.getUint32(0, !0);
}
function $r(e, t) {
  const n = 4294967296 * t + (e >>> 0);
  return Number.isSafeInteger(n) ? n : jn(e, t);
}
function Kr(e, t) {
  const n = 2147483648 & t;
  return n && (t = ~t >>> 0, (e = 1 + ~e >>> 0) == 0 && (t = t + 1 >>> 0)), typeof (e = $r(e, t)) == "number" ? n ? -e : e : n ? "-" + e : e;
}
function jn(e, t) {
  if (e >>>= 0, (t >>>= 0) <= 2097151) var n = "" + (4294967296 * t + e);
  else ki() ? n = "" + (BigInt(t) << BigInt(32) | BigInt(e)) : (e = (16777215 & e) + 6777216 * (n = 16777215 & (e >>> 24 | t << 8)) + 6710656 * (t = t >> 16 & 65535), n += 8147497 * t, t *= 2, e >= 1e7 && (n += e / 1e7 >>> 0, e %= 1e7), n >= 1e7 && (t += n / 1e7 >>> 0, n %= 1e7), n = t + ao(n) + ao(e));
  return n;
}
function ao(e) {
  return e = String(e), "0000000".slice(e.length) + e;
}
function Ca() {
  var e = j, t = ie;
  if (2147483648 & t) if (ki()) e = "" + (BigInt(0 | t) << BigInt(32) | BigInt(e >>> 0));
  else {
    const [n, i] = Jr(e, t);
    e = "-" + jn(n, i);
  }
  else e = jn(e, t);
  return e;
}
function Si(e) {
  if (e.length < 16) Wt(Number(e));
  else if (ki()) e = BigInt(e), j = Number(e & BigInt(4294967295)) >>> 0, ie = Number(e >> BigInt(32) & BigInt(4294967295));
  else {
    const t = +(e[0] === "-");
    ie = j = 0;
    const n = e.length;
    for (let i = t, r = (n - t) % 6 + t; r <= n; i = r, r += 6) {
      const s = Number(e.slice(i, r));
      ie *= 1e6, j = 1e6 * j + s, j >= 4294967296 && (ie += Math.trunc(j / 4294967296), ie >>>= 0, j >>>= 0);
    }
    if (t) {
      const [i, r] = Jr(j, ie);
      j = i, ie = r;
    }
  }
}
function Jr(e, t) {
  return t = ~t, e ? e = 1 + ~e : t += 1, [e, t];
}
const Gn = typeof BigInt == "function" ? BigInt.asIntN : void 0, ql = typeof BigInt == "function" ? BigInt.asUintN : void 0, Mt = Number.isSafeInteger, Ti = Number.isFinite, sn = Math.trunc, $l = Tt(0);
function Ot(e) {
  return e == null || typeof e == "number" ? e : e === "NaN" || e === "Infinity" || e === "-Infinity" ? Number(e) : void 0;
}
function Pa(e) {
  return e == null || typeof e == "boolean" ? e : typeof e == "number" ? !!e : void 0;
}
const Kl = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
function Un(e) {
  switch (typeof e) {
    case "bigint":
      return !0;
    case "number":
      return Ti(e);
    case "string":
      return Kl.test(e);
    default:
      return !1;
  }
}
function mn(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Ti(e) ? 0 | e : void 0;
}
function La(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Ti(e) ? e >>> 0 : void 0;
}
function co(e) {
  if (e[0] === "-") return !1;
  const t = e.length;
  return t < 20 || t === 20 && Number(e.substring(0, 6)) < 184467;
}
function za(e) {
  const t = e.length;
  return e[0] === "-" ? t < 20 || t === 20 && Number(e.substring(0, 7)) > -922337 : t < 19 || t === 19 && Number(e.substring(0, 6)) < 922337;
}
function Ra(e) {
  return za(e) ? e : (Si(e), Ca());
}
function Zr(e) {
  return e = sn(e), Mt(e) || (Wt(e), e = Kr(j, ie)), e;
}
function Oa(e) {
  var t = sn(Number(e));
  return Mt(t) ? String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), Ra(e));
}
function lo(e) {
  var t = sn(Number(e));
  return Mt(t) ? Tt(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), ki() ? Tt(Gn(64, BigInt(e))) : Tt(Ra(e)));
}
function uo(e) {
  if (Mt(e)) e = Tt(Zr(e));
  else {
    if (e = sn(e), Mt(e)) e = String(e);
    else {
      const t = String(e);
      za(t) ? e = t : (Wt(e), e = Ca());
    }
    e = Tt(e);
  }
  return e;
}
function xr(e) {
  return e == null ? e : typeof e == "bigint" ? (wr(e) ? e = Number(e) : (e = Gn(64, e), e = wr(e) ? Number(e) : String(e)), e) : Un(e) ? typeof e == "number" ? Zr(e) : Oa(e) : void 0;
}
function Jl(e) {
  if (e == null) return e;
  var t = typeof e;
  if (t === "bigint") return String(ql(64, e));
  if (Un(e)) {
    if (t === "string") return t = sn(Number(e)), Mt(t) && t >= 0 ? e = String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), co(e) || (Si(e), e = jn(j, ie))), e;
    if (t === "number") return (e = sn(e)) >= 0 && Mt(e) ? e : (function(n) {
      if (n < 0) {
        Wt(n);
        var i = jn(j, ie);
        return n = Number(i), Mt(n) ? n : i;
      }
      return co(i = String(n)) ? i : (Wt(n), $r(j, ie));
    })(e);
  }
}
function Ia(e) {
  if (typeof e != "string") throw Error();
  return e;
}
function gn(e) {
  if (e != null && typeof e != "string") throw Error();
  return e;
}
function on(e) {
  return e == null || typeof e == "string" ? e : void 0;
}
function Qr(e, t, n, i) {
  if (e != null && typeof e == "object" && e.W === Yn) return e;
  if (!Array.isArray(e)) return n ? 2 & i ? ((e = t[to]) || (pn((e = new t()).u), e = t[to] = e), t = e) : t = new t() : t = void 0, t;
  let r = n = 0 | e[_];
  return r === 0 && (r |= 32 & i), r |= 2 & i, r !== n && he(e, r), new t(e);
}
function Zl(e, t, n) {
  if (t) e: {
    if (!Un(t = e)) throw br("int64");
    switch (typeof t) {
      case "string":
        t = lo(t);
        break e;
      case "bigint":
        t = Tt(Gn(64, t));
        break e;
      default:
        t = uo(t);
    }
  }
  else e = typeof (t = e), t = t == null ? t : e === "bigint" ? Tt(Gn(64, t)) : Un(t) ? e === "string" ? lo(t) : uo(t) : void 0;
  return (e = t) == null ? n ? $l : void 0 : e;
}
function Ql(e) {
  return e;
}
const eu = {};
let tu = (function() {
  try {
    return vi(new class extends Map {
      constructor() {
        super();
      }
    }()), !1;
  } catch {
    return !0;
  }
})();
class or {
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
const nu = tu ? (Object.setPrototypeOf(or.prototype, Map.prototype), Object.defineProperties(or.prototype, { size: { value: 0, configurable: !0, enumerable: !0, writable: !0 } }), or) : class extends Map {
  constructor() {
    super();
  }
};
function ho(e) {
  return e;
}
function ar(e) {
  if (2 & e.M) throw Error("Cannot mutate an immutable Map");
}
var ut = class extends nu {
  constructor(e, t, n = ho, i = ho) {
    super();
    let r = 0 | e[_];
    r |= 64, he(e, r), this.M = r, this.I = t, this.S = n, this.X = this.I ? iu : i;
    for (let s = 0; s < e.length; s++) {
      const o = e[s], a = n(o[0], !1, !0);
      let c = o[1];
      t ? c === void 0 && (c = null) : c = i(o[1], !1, !0, void 0, void 0, r), super.set(a, c);
    }
  }
  La() {
    var e = cu;
    if (this.size !== 0) return Array.from(super.entries(), ((t) => (t[0] = e(t[0]), t[1] = e(t[1]), t)));
  }
  da(e = ru) {
    const t = [], n = super.entries();
    for (var i; !(i = n.next()).done; ) (i = i.value)[0] = e(i[0]), i[1] = e(i[1]), t.push(i);
    return t;
  }
  clear() {
    ar(this), super.clear();
  }
  delete(e) {
    return ar(this), super.delete(this.S(e, !0, !1));
  }
  entries() {
    if (this.I) {
      var e = super.keys();
      e = new io(e, su, this);
    } else e = super.entries();
    return e;
  }
  values() {
    if (this.I) {
      var e = super.keys();
      e = new io(e, ut.prototype.get, this);
    } else e = super.values();
    return e;
  }
  forEach(e, t) {
    this.I ? super.forEach(((n, i, r) => {
      e.call(t, r.get(i), i, r);
    })) : super.forEach(e, t);
  }
  set(e, t) {
    return ar(this), (e = this.S(e, !0, !1)) == null ? this : t == null ? (super.delete(e), this) : super.set(e, this.X(t, !0, !0, this.I, !1, this.M));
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
function iu(e, t, n, i, r, s) {
  return e = Qr(e, i, n, s), r && (e = Pi(e)), e;
}
function ru(e) {
  return e;
}
function su(e) {
  return [e, this.get(e)];
}
let ou, Fa, Na, au;
function fo() {
  return ou ||= new ut(pn([]), void 0, void 0, void 0, eu);
}
function kr(e, t, n, i, r) {
  if (e != null) {
    if (Array.isArray(e)) {
      const s = 0 | e[_];
      return e.length === 0 && 1 & s ? void 0 : r && 2 & s ? e : Mi(e, t, n, i !== void 0, r);
    }
    return t(e, i);
  }
}
function Mi(e, t, n, i, r) {
  const s = i || n ? 0 | e[_] : 0, o = i ? !!(32 & s) : void 0;
  let a = 0;
  const c = (i = Ce(e)).length;
  for (let m = 0; m < c; m++) {
    var l = i[m];
    if (m === c - 1 && Ai(l)) {
      var u = t, f = n, g = o, y = r;
      let p;
      for (let b in l) {
        const v = kr(l[b], u, f, g, y);
        v != null && ((p ??= {})[b] = v);
      }
      l = p;
    } else l = kr(i[m], t, n, o, r);
    i[m] = l, l != null && (a = m + 1);
  }
  return a < c && (i.length = a), n && ((e = Xr(e)) && (i[rn] = Ce(e)), n(s, i)), i;
}
function cu(e) {
  return kr(e, es, void 0, void 0, !1);
}
function es(e) {
  switch (typeof e) {
    case "number":
      return Number.isFinite(e) ? e : "" + e;
    case "bigint":
      return wr(e) ? Number(e) : "" + e;
    case "boolean":
      return e ? 1 : 0;
    case "object":
      if (Ut(e)) return Ut(e) && Wr(Ea), Qs(e);
      if (e.W === Yn) return Da(e);
      if (e instanceof yt) {
        const t = e.g;
        return t == null ? "" : typeof t == "string" ? t : e.g = Qs(t);
      }
      return e instanceof ut ? e.La() : void 0;
  }
  return e;
}
function Da(e) {
  var t = e.u;
  e = Mi(t, es, void 0, void 0, !1);
  var n = 0 | t[_];
  if ((t = e.length) && !(512 & n)) {
    var i = e[t - 1], r = !1;
    Ai(i) ? (t--, r = !0) : i = void 0;
    var s = t - (n = 512 & n ? 0 : -1), o = (Fa ?? Ql)(s, n, e, i);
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
function Ct(e, t, n) {
  return e = Ba(e, t[0], t[1], n ? 1 : 2), t !== Na && n && xi(e, 8192), e;
}
function Ba(e, t, n, i) {
  if (e == null) {
    var r = 96;
    n ? (e = [n], r |= 512) : e = [], t && (r = -16760833 & r | (1023 & t) << 14);
  } else {
    if (!Array.isArray(e)) throw Error("narr");
    if (8192 & (r = 0 | e[_]) || !(64 & r) || 2 & r || Wr(Dl), 1024 & r) throw Error("farr");
    if (64 & r) return e;
    if (i === 1 || i === 2 || (r |= 64), n && (r |= 512, n !== e[0])) throw Error("mid");
    e: {
      var s = (n = e).length;
      if (s) {
        var o = s - 1;
        if (Ai(i = n[o])) {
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
  return he(e, r), e;
}
function Ar(e, t, n = vr) {
  if (e != null) {
    if (wa && e instanceof Uint8Array) return t ? e : new Uint8Array(e);
    if (Array.isArray(e)) {
      var i = 0 | e[_];
      return 2 & i ? e : (t &&= i === 0 || !!(32 & i) && !(64 & i || !(16 & i)), t ? (he(e, 34 | i), 4 & i && Object.freeze(e), e) : Mi(e, Ar, 4 & i ? vr : n, !0, !0));
    }
    return e.W === Yn ? e = 2 & (i = 0 | (n = e.u)[_]) ? e : new e.constructor(Ci(n, i, !0)) : e instanceof ut && !(2 & e.M) && (n = pn(e.da(Ar)), e = new ut(n, e.I, e.S, e.X)), e;
  }
}
function Ci(e, t, n) {
  const i = n || 2 & t ? vr : Bl, r = !!(32 & t);
  return e = (function(s, o, a) {
    const c = Ce(s);
    var l = c.length;
    const u = 256 & o ? c[l - 1] : void 0;
    for (l += u ? -1 : 0, o = 512 & o ? 1 : 0; o < l; o++) c[o] = a(c[o]);
    if (u) {
      o = c[o] = {};
      for (const f in u) o[f] = a(u[f]);
    }
    return (s = Xr(s)) && (c[rn] = Ce(s)), c;
  })(e, t, ((s) => Ar(s, r, i))), xi(e, 32 | (n ? 2 : 0)), e;
}
function Pi(e) {
  const t = e.u, n = 0 | t[_];
  return 2 & n ? new e.constructor(Ci(t, n, !1)) : e;
}
function an(e, t) {
  return kt(e = e.u, 0 | e[_], t);
}
function kt(e, t, n) {
  if (n === -1) return null;
  const i = n + (512 & t ? 0 : -1), r = e.length - 1;
  return i >= r && 256 & t ? e[r][n] : i <= r ? e[i] : void 0;
}
function U(e, t, n) {
  const i = e.u;
  let r = 0 | i[_];
  return Rt(r), ee(i, r, t, n), e;
}
function ee(e, t, n, i) {
  const r = 512 & t ? 0 : -1, s = n + r;
  var o = e.length - 1;
  return s >= o && 256 & t ? (e[o][n] = i, t) : s <= o ? (e[s] = i, t) : (i !== void 0 && (n >= (o = t >> 14 & 1023 || 536870912) ? i != null && (e[o + r] = { [n]: i }, he(e, t |= 256)) : e[s] = i), t);
}
function ni(e, t) {
  let n = 0 | (e = e.u)[_];
  const i = kt(e, n, t), r = Ot(i);
  return r != null && r !== i && ee(e, n, t, r), r;
}
function ja(e) {
  let t = 0 | (e = e.u)[_];
  const n = kt(e, t, 1), i = Yr(n, !0);
  return i != null && i !== n && ee(e, t, 1, i), i;
}
function Bt() {
  return jl === void 0 ? 2 : 4;
}
function jt(e, t, n, i, r) {
  const s = e.u, o = 2 & (e = 0 | s[_]) ? 1 : i;
  r = !!r;
  let a = 0 | (i = ts(s, e, t))[_];
  if (!(4 & a)) {
    4 & a && (i = Ce(i), a = bt(a, e), e = ee(s, e, t, i));
    let c = 0, l = 0;
    for (; c < i.length; c++) {
      const u = n(i[c]);
      u != null && (i[l++] = u);
    }
    l < c && (i.length = l), a = ns(a, e), n = -2049 & (20 | a), a = n &= -4097, he(i, a), 2 & a && Object.freeze(i);
  }
  return o === 1 || o === 4 && 32 & a ? gt(a) || (r = a, a |= 2, a !== r && he(i, a), Object.freeze(i)) : (o === 2 && gt(a) && (i = Ce(i), a = bt(a, e), a = Pt(a, e, r), he(i, a), e = ee(s, e, t, i)), gt(a) || (t = a, a = Pt(a, e, r), a !== t && he(i, a))), i;
}
function ts(e, t, n) {
  return e = kt(e, t, n), Array.isArray(e) ? e : Vr;
}
function ns(e, t) {
  return e === 0 && (e = bt(e, t)), 1 | e;
}
function gt(e) {
  return !!(2 & e) && !!(4 & e) || !!(1024 & e);
}
function Ga(e) {
  e = Ce(e);
  for (let t = 0; t < e.length; t++) {
    const n = e[t] = Ce(e[t]);
    Array.isArray(n[1]) && (n[1] = pn(n[1]));
  }
  return e;
}
function _r(e, t, n, i) {
  let r = 0 | (e = e.u)[_];
  Rt(r), ee(e, r, t, (i === "0" ? Number(n) === 0 : n === i) ? void 0 : n);
}
function yn(e, t, n, i) {
  Rt(t);
  let r = ts(e, t, n);
  const s = r !== Vr;
  if (64 & t || !(8192 & t) || !s) {
    const o = s ? 0 | r[_] : 0;
    let a = o;
    (!s || 2 & a || gt(a) || 4 & a && !(32 & a)) && (r = Ce(r), a = bt(a, t), t = ee(e, t, n, r)), a = -13 & ns(a, t), a = Pt(i ? -17 & a : 16 | a, t, !0), a !== o && he(r, a);
  }
  return r;
}
function cr(e, t) {
  var n = Cc;
  return rs(is(e = e.u), e, 0 | e[_], n) === t ? t : -1;
}
function is(e) {
  if (wi) return e[Sn] ?? (e[Sn] = /* @__PURE__ */ new Map());
  if (Sn in e) return e[Sn];
  const t = /* @__PURE__ */ new Map();
  return Object.defineProperty(e, Sn, { value: t }), t;
}
function Ua(e, t, n, i) {
  const r = is(e), s = rs(r, e, t, n);
  return s !== i && (s && (t = ee(e, t, s)), r.set(n, i)), t;
}
function rs(e, t, n, i) {
  let r = e.get(i);
  if (r != null) return r;
  r = 0;
  for (let s = 0; s < i.length; s++) {
    const o = i[s];
    kt(t, n, o) != null && (r !== 0 && (n = ee(t, n, r)), r = o);
  }
  return e.set(i, r), r;
}
function ss(e, t, n) {
  let i = 0 | e[_];
  const r = kt(e, i, n);
  let s;
  if (r != null && r.W === Yn) return (t = Pi(r)) !== r && ee(e, i, n, t), t.u;
  if (Array.isArray(r)) {
    const o = 0 | r[_];
    s = 2 & o ? Ct(Ci(r, o, !1), t, !0) : 64 & o ? r : Ct(s, t, !0);
  } else s = Ct(void 0, t, !0);
  return s !== r && ee(e, i, n, s), s;
}
function Ha(e, t, n) {
  let i = 0 | (e = e.u)[_];
  const r = kt(e, i, n);
  return (t = Qr(r, t, !1, i)) !== r && t != null && ee(e, i, n, t), t;
}
function z(e, t, n) {
  if ((t = Ha(e, t, n)) == null) return t;
  let i = 0 | (e = e.u)[_];
  if (!(2 & i)) {
    const r = Pi(t);
    r !== t && ee(e, i, n, t = r);
  }
  return t;
}
function Wa(e, t, n, i, r, s, o) {
  e = e.u;
  var a = !!(2 & t);
  const c = a ? 1 : r;
  s = !!s, o &&= !a;
  var l = 0 | (r = ts(e, t, i))[_];
  if (!(a = !!(4 & l))) {
    var u = r, f = t;
    const g = !!(2 & (l = ns(l, t)));
    g && (f |= 2);
    let y = !g, m = !0, p = 0, b = 0;
    for (; p < u.length; p++) {
      const v = Qr(u[p], n, !1, f);
      if (v instanceof n) {
        if (!g) {
          const T = !!(2 & (0 | v.u[_]));
          y &&= !T, m &&= T;
        }
        u[b++] = v;
      }
    }
    b < p && (u.length = b), l |= 4, l = m ? 16 | l : -17 & l, he(u, l = y ? 8 | l : -9 & l), g && Object.freeze(u);
  }
  if (o && !(8 & l || !r.length && (c === 1 || c === 4 && 32 & l))) {
    for (gt(l) && (r = Ce(r), l = bt(l, t), t = ee(e, t, i, r)), n = r, o = l, u = 0; u < n.length; u++) (l = n[u]) !== (f = Pi(l)) && (n[u] = f);
    o |= 8, he(n, o = n.length ? -17 & o : 16 | o), l = o;
  }
  return c === 1 || c === 4 && 32 & l ? gt(l) || (t = l, (l |= !r.length || 16 & l && (!a || 32 & l) ? 2 : 1024) !== t && he(r, l), Object.freeze(r)) : (c === 2 && gt(l) && (he(r = Ce(r), l = Pt(l = bt(l, t), t, s)), t = ee(e, t, i, r)), gt(l) || (i = l, (l = Pt(l, t, s)) !== i && he(r, l))), r;
}
function wt(e, t, n) {
  const i = 0 | e.u[_];
  return Wa(e, i, t, n, Bt(), !1, !(2 & i));
}
function E(e, t, n, i) {
  return i == null && (i = void 0), U(e, n, i);
}
function zn(e, t, n, i) {
  i == null && (i = void 0);
  e: {
    let r = 0 | (e = e.u)[_];
    if (Rt(r), i == null) {
      const s = is(e);
      if (rs(s, e, r, n) !== t) break e;
      s.set(n, 0);
    } else r = Ua(e, r, n, t);
    ee(e, r, t, i);
  }
}
function bt(e, t) {
  return -1025 & (e = 32 | (2 & t ? 2 | e : -3 & e));
}
function Pt(e, t, n) {
  return 32 & t && n || (e &= -33), e;
}
function Li(e, t, n) {
  Rt(0 | e.u[_]), jt(e, t, on, 2, !0).push(Ia(n));
}
function hi(e, t, n, i) {
  const r = 0 | e.u[_];
  Rt(r), e = Wa(e, r, n, t, 2, !0), i = i ?? new n(), e.push(i), e[_] = 2 & (0 | i.u[_]) ? -9 & e[_] : -17 & e[_];
}
function $e(e, t) {
  return mn(an(e, t));
}
function Ke(e, t) {
  return on(an(e, t));
}
function le(e, t) {
  return ni(e, t) ?? 0;
}
function Hn(e, t, n) {
  if (n != null && typeof n != "boolean") throw e = typeof n, Error(`Expected boolean but got ${e != "object" ? e : n ? Array.isArray(n) ? "array" : e : "null"}: ${n}`);
  U(e, t, n);
}
function ht(e, t, n) {
  if (n != null) {
    if (typeof n != "number" || !Ti(n)) throw br("int32");
    n |= 0;
  }
  U(e, t, n);
}
function k(e, t, n) {
  if (n != null && typeof n != "number") throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);
  U(e, t, n);
}
function di(e, t, n) {
  {
    const o = e.u;
    let a = 0 | o[_];
    if (Rt(a), n == null) ee(o, a, t);
    else {
      var i = e = 0 | n[_], r = gt(e), s = r || Object.isFrozen(n);
      for (r || (e = 0), s || (n = Ce(n), i = 0, e = Pt(e = bt(e, a), a, !0), s = !1), e |= 21, r = 0; r < n.length; r++) {
        const c = n[r], l = Ia(c);
        Object.is(c, l) || (s && (n = Ce(n), i = 0, e = Pt(e = bt(e, a), a, !0), s = !1), n[r] = l);
      }
      e !== i && (s && (n = Ce(n), e = Pt(e = bt(e, a), a, !0)), he(n, e)), ee(o, a, t, n);
    }
  }
}
function Va(e, t) {
  return Error(`Invalid wire type: ${e} (at position ${t})`);
}
function os() {
  return Error("Failed to read varint, encoding is invalid.");
}
function Ya(e, t) {
  return Error(`Tried to read past the end of the data ${t} > ${e}`);
}
function as(e) {
  if (typeof e == "string") return { buffer: ka(e), O: !1 };
  if (Array.isArray(e)) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === Uint8Array) return { buffer: e, O: !1 };
  if (e.constructor === ArrayBuffer) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === yt) return { buffer: Hr(e) || new Uint8Array(0), O: !0 };
  if (e instanceof Uint8Array) return { buffer: new Uint8Array(e.buffer, e.byteOffset, e.byteLength), O: !1 };
  throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
}
function cs(e, t) {
  let n, i = 0, r = 0, s = 0;
  const o = e.h;
  let a = e.g;
  do
    n = o[a++], i |= (127 & n) << s, s += 7;
  while (s < 32 && 128 & n);
  for (s > 32 && (r |= (127 & n) >> 4), s = 3; s < 32 && 128 & n; s += 7) n = o[a++], r |= (127 & n) << s;
  if (Gt(e, a), n < 128) return t(i >>> 0, r >>> 0);
  throw os();
}
function ls(e) {
  let t = 0, n = e.g;
  const i = n + 10, r = e.h;
  for (; n < i; ) {
    const s = r[n++];
    if (t |= s, (128 & s) == 0) return Gt(e, n), !!(127 & t);
  }
  throw os();
}
function Lt(e) {
  const t = e.h;
  let n = e.g, i = t[n++], r = 127 & i;
  if (128 & i && (i = t[n++], r |= (127 & i) << 7, 128 & i && (i = t[n++], r |= (127 & i) << 14, 128 & i && (i = t[n++], r |= (127 & i) << 21, 128 & i && (i = t[n++], r |= i << 28, 128 & i && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++]))))) throw os();
  return Gt(e, n), r;
}
function xt(e) {
  return Lt(e) >>> 0;
}
function Er(e) {
  var t = e.h;
  const n = e.g, i = t[n], r = t[n + 1], s = t[n + 2];
  return t = t[n + 3], Gt(e, e.g + 4), (i << 0 | r << 8 | s << 16 | t << 24) >>> 0;
}
function Sr(e) {
  var t = Er(e);
  e = 2 * (t >> 31) + 1;
  const n = t >>> 23 & 255;
  return t &= 8388607, n == 255 ? t ? NaN : e * (1 / 0) : n == 0 ? 1401298464324817e-60 * e * t : e * Math.pow(2, n - 150) * (t + 8388608);
}
function lu(e) {
  return Lt(e);
}
function lr(e, t, { aa: n = !1 } = {}) {
  e.aa = n, t && (t = as(t), e.h = t.buffer, e.m = t.O, e.j = 0, e.l = e.h.length, e.g = e.j);
}
function Gt(e, t) {
  if (e.g = t, t > e.l) throw Ya(e.l, t);
}
function Xa(e, t) {
  if (t < 0) throw Error(`Tried to read a negative byte length: ${t}`);
  const n = e.g, i = n + t;
  if (i > e.l) throw Ya(t, e.l - n);
  return e.g = i, n;
}
function qa(e, t) {
  if (t == 0) return Ht();
  var n = Xa(e, t);
  return e.aa && e.m ? n = e.h.subarray(n, n + t) : (e = e.h, n = n === (t = n + t) ? new Uint8Array(0) : Xl ? e.slice(n, t) : new Uint8Array(e.subarray(n, t))), n.length == 0 ? Ht() : new yt(n, nn);
}
ut.prototype.toJSON = void 0;
var po = [];
function $a(e) {
  var t = e.g;
  if (t.g == t.l) return !1;
  e.l = e.g.g;
  var n = xt(e.g);
  if (t = n >>> 3, !((n &= 7) >= 0 && n <= 5)) throw Va(n, e.l);
  if (t < 1) throw Error(`Invalid field number: ${t} (at position ${e.l})`);
  return e.m = t, e.h = n, !0;
}
function ii(e) {
  switch (e.h) {
    case 0:
      e.h != 0 ? ii(e) : ls(e.g);
      break;
    case 1:
      Gt(e = e.g, e.g + 8);
      break;
    case 2:
      if (e.h != 2) ii(e);
      else {
        var t = xt(e.g);
        Gt(e = e.g, e.g + t);
      }
      break;
    case 5:
      Gt(e = e.g, e.g + 4);
      break;
    case 3:
      for (t = e.m; ; ) {
        if (!$a(e)) throw Error("Unmatched start-group tag: stream EOF");
        if (e.h == 4) {
          if (e.m != t) throw Error("Unmatched end-group tag");
          break;
        }
        ii(e);
      }
      break;
    default:
      throw Va(e.h, e.l);
  }
}
function Xn(e, t, n) {
  const i = e.g.l, r = xt(e.g), s = e.g.g + r;
  let o = s - i;
  if (o <= 0 && (e.g.l = s, n(t, e, void 0, void 0, void 0), o = s - e.g.g), o) throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r - o} bytes, either the data ended unexpectedly or the message misreported its own length`);
  return e.g.g = s, e.g.l = i, t;
}
function us(e) {
  var t = xt(e.g), n = Xa(e = e.g, t);
  if (e = e.h, Ml) {
    var i, r = e;
    (i = nr) || (i = nr = new TextDecoder("utf-8", { fatal: !0 })), t = n + t, r = n === 0 && t === r.length ? r : r.subarray(n, t);
    try {
      var s = i.decode(r);
    } catch (a) {
      if ($n === void 0) {
        try {
          i.decode(new Uint8Array([128]));
        } catch {
        }
        try {
          i.decode(new Uint8Array([97])), $n = !0;
        } catch {
          $n = !1;
        }
      }
      throw !$n && (nr = void 0), a;
    }
  } else {
    t = (s = n) + t, n = [];
    let a, c = null;
    for (; s < t; ) {
      var o = e[s++];
      o < 128 ? n.push(o) : o < 224 ? s >= t ? Nt() : (a = e[s++], o < 194 || (192 & a) != 128 ? (s--, Nt()) : n.push((31 & o) << 6 | 63 & a)) : o < 240 ? s >= t - 1 ? Nt() : (a = e[s++], (192 & a) != 128 || o === 224 && a < 160 || o === 237 && a >= 160 || (192 & (i = e[s++])) != 128 ? (s--, Nt()) : n.push((15 & o) << 12 | (63 & a) << 6 | 63 & i)) : o <= 244 ? s >= t - 2 ? Nt() : (a = e[s++], (192 & a) != 128 || a - 144 + (o << 28) >> 30 != 0 || (192 & (i = e[s++])) != 128 || (192 & (r = e[s++])) != 128 ? (s--, Nt()) : (o = (7 & o) << 18 | (63 & a) << 12 | (63 & i) << 6 | 63 & r, o -= 65536, n.push(55296 + (o >> 10 & 1023), 56320 + (1023 & o)))) : Nt(), n.length >= 8192 && (c = $s(c, n), n.length = 0);
    }
    s = $s(c, n);
  }
  return s;
}
function Ka(e) {
  const t = xt(e.g);
  return qa(e.g, t);
}
function zi(e, t, n) {
  var i = xt(e.g);
  for (i = e.g.g + i; e.g.g < i; ) n.push(t(e.g));
}
var Kn = [];
function tt(e, t, n) {
  t.g ? t.m(e, t.g, t.h, n) : t.m(e, t.h, n);
}
var x = class {
  constructor(e, t) {
    this.u = Ba(e, t);
  }
  toJSON() {
    try {
      var e = Da(this);
    } finally {
      Fa = void 0;
    }
    return e;
  }
  l() {
    var e = Vu;
    return e.g ? e.l(this, e.g, e.h) : e.l(this, e.h, e.defaultValue);
  }
  clone() {
    const e = this.u;
    return new this.constructor(Ci(e, 0 | e[_], !1));
  }
  O() {
    return !!(2 & (0 | this.u[_]));
  }
};
function mo(e) {
  return e ? /^\d+$/.test(e) ? (Si(e), new Tr(j, ie)) : null : uu ||= new Tr(0, 0);
}
x.prototype.W = Yn, x.prototype.toString = function() {
  return this.u.toString();
};
var Tr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let uu;
function go(e) {
  return e ? /^-?\d+$/.test(e) ? (Si(e), new Mr(j, ie)) : null : hu ||= new Mr(0, 0);
}
var Mr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let hu;
function Zt(e, t, n) {
  for (; n > 0 || t > 127; ) e.g.push(127 & t | 128), t = (t >>> 7 | n << 25) >>> 0, n >>>= 7;
  e.g.push(t);
}
function bn(e, t) {
  for (; t > 127; ) e.g.push(127 & t | 128), t >>>= 7;
  e.g.push(t);
}
function Ri(e, t) {
  if (t >= 0) bn(e, t);
  else {
    for (let n = 0; n < 9; n++) e.g.push(127 & t | 128), t >>= 7;
    e.g.push(1);
  }
}
function Wn(e, t) {
  e.g.push(t >>> 0 & 255), e.g.push(t >>> 8 & 255), e.g.push(t >>> 16 & 255), e.g.push(t >>> 24 & 255);
}
function cn(e, t) {
  t.length !== 0 && (e.l.push(t), e.h += t.length);
}
function je(e, t, n) {
  bn(e.g, 8 * t + n);
}
function hs(e, t) {
  return je(e, t, 2), t = e.g.end(), cn(e, t), t.push(e.h), t;
}
function ds(e, t) {
  var n = t.pop();
  for (n = e.h + e.g.length() - n; n > 127; ) t.push(127 & n | 128), n >>>= 7, e.h++;
  t.push(n), e.h++;
}
function Oi(e, t, n) {
  je(e, t, 2), bn(e.g, n.length), cn(e, e.g.end()), cn(e, n);
}
function fi(e, t, n, i) {
  n != null && (t = hs(e, t), i(n, e), ds(e, t));
}
function nt() {
  const e = class {
    constructor() {
      throw Error();
    }
  };
  return Object.setPrototypeOf(e, e.prototype), e;
}
var fs = nt(), Ja = nt(), ps = nt(), ms = nt(), Za = nt(), Qa = nt(), gs = nt(), ec = nt(), tc = nt(), vn = class {
  constructor(e, t, n) {
    this.g = e, this.h = t, e = fs, this.l = !!e && n === e || !1;
  }
};
function Ii(e, t) {
  return new vn(e, t, fs);
}
function nc(e, t, n, i, r) {
  fi(e, n, oc(t, i), r);
}
const du = Ii((function(e, t, n, i, r) {
  return e.h === 2 && (Xn(e, ss(t, i, n), r), !0);
}), nc), fu = Ii((function(e, t, n, i, r) {
  return e.h === 2 && (Xn(e, ss(t, i, n), r), !0);
}), nc);
var Fi = Symbol(), ys = Symbol(), yo = Symbol(), bo = Symbol();
let ic, rc;
function Vt(e, t, n, i) {
  var r = i[e];
  if (r) return r;
  (r = {}).Ma = i, r.T = (function(f) {
    switch (typeof f) {
      case "boolean":
        return Na ||= [0, void 0, !0];
      case "number":
        return f > 0 ? void 0 : f === 0 ? au ||= [0, void 0] : [-f, void 0];
      case "string":
        return [0, f];
      case "object":
        return f;
    }
  })(i[0]);
  var s = i[1];
  let o = 1;
  s && s.constructor === Object && (r.ga = s, typeof (s = i[++o]) == "function" && (r.la = !0, ic ??= s, rc ??= i[o + 1], s = i[o += 2]));
  const a = {};
  for (; s && Array.isArray(s) && s.length && typeof s[0] == "number" && s[0] > 0; ) {
    for (var c = 0; c < s.length; c++) a[s[c]] = s;
    s = i[++o];
  }
  for (c = 1; s !== void 0; ) {
    let f;
    typeof s == "number" && (c += s, s = i[++o]);
    var l = void 0;
    if (s instanceof vn ? f = s : (f = du, o--), f?.l) {
      s = i[++o], l = i;
      var u = o;
      typeof s == "function" && (s = s(), l[u] = s), l = s;
    }
    for (u = c + 1, typeof (s = i[++o]) == "number" && s < 0 && (u -= s, s = i[++o]); c < u; c++) {
      const g = a[c];
      l ? n(r, c, f, l, g) : t(r, c, f, g);
    }
  }
  return i[e] = r;
}
function sc(e) {
  return Array.isArray(e) ? e[0] instanceof vn ? e : [fu, e] : [e, void 0];
}
function oc(e, t) {
  return e instanceof x ? e.u : Array.isArray(e) ? Ct(e, t, !1) : void 0;
}
function bs(e, t, n, i) {
  const r = n.g;
  e[t] = i ? (s, o, a) => r(s, o, a, i) : r;
}
function vs(e, t, n, i, r) {
  const s = n.g;
  let o, a;
  e[t] = (c, l, u) => s(c, l, u, a ||= Vt(ys, bs, vs, i).T, o ||= ws(i), r);
}
function ws(e) {
  let t = e[yo];
  if (t != null) return t;
  const n = Vt(ys, bs, vs, e);
  return t = n.la ? (i, r) => ic(i, r, n) : (i, r) => {
    const s = 0 | i[_];
    for (; $a(r) && r.h != 4; ) {
      var o = r.m, a = n[o];
      if (a == null) {
        var c = n.ga;
        c && (c = c[o]) && (c = pu(c)) != null && (a = n[o] = c);
      }
      a != null && a(r, i, o) || (o = (a = r).l, ii(a), a.fa ? a = void 0 : (c = a.g.g - o, a.g.g = o, a = qa(a.g, c)), o = i, a && ((c = o[rn]) ? c.push(a) : o[rn] = [a]));
    }
    return 8192 & s && pn(i), !0;
  }, e[yo] = t;
}
function pu(e) {
  const t = (e = sc(e))[0].g;
  if (e = e[1]) {
    const n = ws(e), i = Vt(ys, bs, vs, e).T;
    return (r, s, o) => t(r, s, o, i, n);
  }
  return t;
}
function Ni(e, t, n) {
  e[t] = n.h;
}
function Di(e, t, n, i) {
  let r, s;
  const o = n.h;
  e[t] = (a, c, l) => o(a, c, l, s ||= Vt(Fi, Ni, Di, i).T, r ||= ac(i));
}
function ac(e) {
  let t = e[bo];
  if (!t) {
    const n = Vt(Fi, Ni, Di, e);
    t = (i, r) => cc(i, r, n), e[bo] = t;
  }
  return t;
}
function cc(e, t, n) {
  (function(i, r, s) {
    const o = 512 & r ? 0 : -1, a = i.length, c = a + ((r = 64 & r ? 256 & r : !!a && Ai(i[a - 1])) ? -1 : 0);
    for (let l = 0; l < c; l++) s(l - o, i[l]);
    if (r) {
      i = i[a - 1];
      for (const l in i) !isNaN(l) && s(+l, i[l]);
    }
  })(e, 0 | e[_] | (n.T[1] ? 512 : 0), ((i, r) => {
    if (r != null) {
      var s = (function(o, a) {
        var c = o[a];
        if (c) return c;
        if ((c = o.ga) && (c = c[a])) {
          var l = (c = sc(c))[0].h;
          if (c = c[1]) {
            const u = ac(c), f = Vt(Fi, Ni, Di, c).T;
            c = o.la ? rc(f, u) : (g, y, m) => l(g, y, m, f, u);
          } else c = l;
          return o[a] = c;
        }
      })(n, i);
      s && s(t, r, i);
    }
  })), (e = Xr(e)) && (function(i, r) {
    cn(i, i.g.end());
    for (let s = 0; s < r.length; s++) cn(i, Hr(r[s]) || new Uint8Array(0));
  })(t, e);
}
function wn(e, t) {
  if (Array.isArray(t)) {
    var n = 0 | t[_];
    if (4 & n) return t;
    for (var i = 0, r = 0; i < t.length; i++) {
      const s = e(t[i]);
      s != null && (t[r++] = s);
    }
    return r < i && (t.length = r), he(t, -6145 & (5 | n)), 2 & n && Object.freeze(t), t;
  }
}
function Se(e, t, n) {
  return new vn(e, t, n);
}
function xn(e, t, n) {
  return new vn(e, t, n);
}
function Te(e, t, n) {
  ee(e, 0 | e[_], t, n);
}
var mu = Ii((function(e, t, n, i, r) {
  return e.h === 2 && (e = Xn(e, Ct([void 0, void 0], i, !0), r), Rt(i = 0 | t[_]), (r = kt(t, i, n)) instanceof ut ? (2 & r.M) != 0 ? ((r = r.da()).push(e), ee(t, i, n, r)) : r.Ja(e) : Array.isArray(r) ? (2 & (0 | r[_]) && ee(t, i, n, r = Ga(r)), r.push(e)) : ee(t, i, n, [e]), !0);
}), (function(e, t, n, i, r) {
  if (t instanceof ut) t.forEach(((s, o) => {
    fi(e, n, Ct([o, s], i, !1), r);
  }));
  else if (Array.isArray(t)) for (let s = 0; s < t.length; s++) {
    const o = t[s];
    Array.isArray(o) && fi(e, n, Ct(o, i, !1), r);
  }
}));
function lc(e, t, n) {
  if (t = (function(i) {
    if (i == null) return i;
    const r = typeof i;
    if (r === "bigint") return String(Gn(64, i));
    if (Un(i)) {
      if (r === "string") return Oa(i);
      if (r === "number") return Zr(i);
    }
  })(t), t != null && (typeof t == "string" && go(t), t != null))
    switch (je(e, n, 0), typeof t) {
      case "number":
        e = e.g, Wt(t), Zt(e, j, ie);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Mr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), Zt(e.g, n.h, n.g);
        break;
      default:
        n = go(t), Zt(e.g, n.h, n.g);
    }
}
function uc(e, t, n) {
  (t = mn(t)) != null && t != null && (je(e, n, 0), Ri(e.g, t));
}
function hc(e, t, n) {
  (t = Pa(t)) != null && (je(e, n, 0), e.g.g.push(t ? 1 : 0));
}
function dc(e, t, n) {
  (t = on(t)) != null && Oi(e, n, ya(t));
}
function fc(e, t, n, i, r) {
  fi(e, n, oc(t, i), r);
}
function pc(e, t, n) {
  t == null || typeof t == "string" || t instanceof yt || (Ut(t) ? Ut(t) && Wr(Ea) : t = void 0), t != null && Oi(e, n, as(t).buffer);
}
function mc(e, t, n) {
  return (e.h === 5 || e.h === 2) && (t = yn(t, 0 | t[_], n, !1), e.h == 2 ? zi(e, Sr, t) : t.push(Sr(e.g)), !0);
}
var pt = Se((function(e, t, n) {
  if (e.h !== 1) return !1;
  var i = e.g;
  e = Er(i);
  const r = Er(i);
  i = 2 * (r >> 31) + 1;
  const s = r >>> 20 & 2047;
  return e = 4294967296 * (1048575 & r) + e, Te(t, n, s == 2047 ? e ? NaN : i * (1 / 0) : s == 0 ? 5e-324 * i * e : i * Math.pow(2, s - 1075) * (e + 4503599627370496)), !0;
}), (function(e, t, n) {
  (t = Ot(t)) != null && (je(e, n, 1), e = e.g, (n = Ma ||= new DataView(new ArrayBuffer(8))).setFloat64(0, +t, !0), j = n.getUint32(0, !0), ie = n.getUint32(4, !0), Wn(e, j), Wn(e, ie));
}), nt()), de = Se((function(e, t, n) {
  return e.h === 5 && (Te(t, n, Sr(e.g)), !0);
}), (function(e, t, n) {
  (t = Ot(t)) != null && (je(e, n, 5), e = e.g, qr(t), Wn(e, j));
}), gs), gu = xn(mc, (function(e, t, n) {
  if ((t = wn(Ot, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (je(i, r, 5), i = i.g, qr(s), Wn(i, j));
  }
}), gs), xs = xn(mc, (function(e, t, n) {
  if ((t = wn(Ot, t)) != null && t.length) {
    je(e, n, 2), bn(e.g, 4 * t.length);
    for (let i = 0; i < t.length; i++) n = e.g, qr(t[i]), Wn(n, j);
  }
}), gs), zt = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, cs(e.g, Kr)), !0);
}), lc, Qa), ur = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, (e = cs(e.g, Kr)) === 0 ? void 0 : e), !0);
}), lc, Qa), yu = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, cs(e.g, $r)), !0);
}), (function(e, t, n) {
  if ((t = Jl(t)) != null && (typeof t == "string" && mo(t), t != null))
    switch (je(e, n, 0), typeof t) {
      case "number":
        e = e.g, Wt(t), Zt(e, j, ie);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Tr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), Zt(e.g, n.h, n.g);
        break;
      default:
        n = mo(t), Zt(e.g, n.h, n.g);
    }
}), nt()), re = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, Lt(e.g)), !0);
}), uc, ms), Bi = xn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = yn(t, 0 | t[_], n, !1), e.h == 2 ? zi(e, Lt, t) : t.push(Lt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = wn(mn, t)) != null && t.length) {
    n = hs(e, n);
    for (let i = 0; i < t.length; i++) Ri(e.g, t[i]);
    ds(e, n);
  }
}), ms), Kt = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, (e = Lt(e.g)) === 0 ? void 0 : e), !0);
}), uc, ms), q = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, ls(e.g)), !0);
}), hc, Ja), Qt = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, (e = ls(e.g)) === !1 ? void 0 : e), !0);
}), hc, Ja), Ae = xn((function(e, t, n) {
  return e.h === 2 && (e = us(e), yn(t, 0 | t[_], n, !1).push(e), !0);
}), (function(e, t, n) {
  if ((t = wn(on, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && Oi(i, r, ya(s));
  }
}), ps), St = Se((function(e, t, n) {
  return e.h === 2 && (Te(t, n, (e = us(e)) === "" ? void 0 : e), !0);
}), dc, ps), F = Se((function(e, t, n) {
  return e.h === 2 && (Te(t, n, us(e)), !0);
}), dc, ps), me = (function(e, t, n = fs) {
  return new vn(e, t, n);
})((function(e, t, n, i, r) {
  return e.h === 2 && (i = Ct(void 0, i, !0), yn(t, 0 | t[_], n, !0).push(i), Xn(e, i, r), !0);
}), (function(e, t, n, i, r) {
  if (Array.isArray(t)) for (let s = 0; s < t.length; s++) fc(e, t[s], n, i, r);
})), I = Ii((function(e, t, n, i, r, s) {
  return e.h === 2 && (Ua(t, 0 | t[_], s, n), Xn(e, t = ss(t, i, n), r), !0);
}), fc), gc = Se((function(e, t, n) {
  return e.h === 2 && (Te(t, n, Ka(e)), !0);
}), pc, ec), bu = xn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = yn(t, 0 | t[_], n, !1), e.h == 2 ? zi(e, xt, t) : t.push(xt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = wn(La, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (je(i, r, 0), bn(i.g, s));
  }
}), Za), vu = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, (e = xt(e.g)) === 0 ? void 0 : e), !0);
}), (function(e, t, n) {
  (t = La(t)) != null && t != null && (je(e, n, 0), bn(e.g, t));
}), Za), De = Se((function(e, t, n) {
  return e.h === 0 && (Te(t, n, Lt(e.g)), !0);
}), (function(e, t, n) {
  (t = mn(t)) != null && (t = parseInt(t, 10), je(e, n, 0), Ri(e.g, t));
}), tc);
class wu {
  constructor(t, n) {
    this.h = t, this.g = n, this.l = z, this.m = E, this.defaultValue = void 0;
  }
  register() {
    vi(this);
  }
}
function it(e, t) {
  return new wu(e, t);
}
function It(e, t) {
  return (n, i) => {
    if (Kn.length) {
      const s = Kn.pop();
      s.o(i), lr(s.g, n, i), n = s;
    } else n = new class {
      constructor(s, o) {
        if (po.length) {
          const a = po.pop();
          lr(a, s, o), s = a;
        } else s = new class {
          constructor(a, c) {
            this.h = null, this.m = !1, this.g = this.l = this.j = 0, lr(this, a, c);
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
      ws(t)(o, n);
      var r = s;
    } finally {
      n.g.clear(), n.m = -1, n.h = -1, Kn.length < 100 && Kn.push(n);
    }
    return r;
  };
}
function ji(e) {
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
    cc(this.u, t, Vt(Fi, Ni, Di, e)), cn(t, t.g.end());
    const n = new Uint8Array(t.h), i = t.l, r = i.length;
    let s = 0;
    for (let o = 0; o < r; o++) {
      const a = i[o];
      n.set(a, s), s += a.length;
    }
    return t.l = [n], n;
  };
}
var vo = class extends x {
  constructor(e) {
    super(e);
  }
}, wo = [0, St, Se((function(e, t, n) {
  return e.h === 2 && (Te(t, n, (e = Ka(e)) === Ht() ? void 0 : e), !0);
}), (function(e, t, n) {
  if (t != null) {
    if (t instanceof x) {
      const i = t.Oa;
      return void (i && (t = i(t), t != null && Oi(e, n, as(t).buffer)));
    }
    if (Array.isArray(t)) return;
  }
  pc(e, t, n);
}), ec)];
let hr, xo = globalThis.trustedTypes;
function ko(e) {
  hr === void 0 && (hr = (function() {
    let n = null;
    if (!xo) return n;
    try {
      const i = (r) => r;
      n = xo.createPolicy("goog#html", { createHTML: i, createScript: i, createScriptURL: i });
    } catch {
    }
    return n;
  })());
  var t = hr;
  return new class {
    constructor(n) {
      this.g = n;
    }
    toString() {
      return this.g + "";
    }
  }(t ? t.createScriptURL(e) : e);
}
function xu(e, ...t) {
  if (t.length === 0) return ko(e[0]);
  let n = e[0];
  for (let i = 0; i < t.length; i++) n += encodeURIComponent(t[i]) + e[i + 1];
  return ko(n);
}
var yc = [0, re, De, q, -1, Bi, De, -1], ku = class extends x {
  constructor(e) {
    super(e);
  }
}, bc = [0, q, F, q, De, -1, xn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = yn(t, 0 | t[_], n, !1), e.h == 2 ? zi(e, lu, t) : t.push(Lt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = wn(mn, t)) != null && t.length) {
    n = hs(e, n);
    for (let i = 0; i < t.length; i++) Ri(e.g, t[i]);
    ds(e, n);
  }
}), tc), F, -1, [0, q, -1], De, q, -1], vc = [0, F, -2], Ao = class extends x {
  constructor(e) {
    super(e);
  }
}, wc = [0], xc = [0, re, q, 1, q, -3], Be = class extends x {
  constructor(e) {
    super(e, 2);
  }
}, fe = {};
fe[336783863] = [0, F, q, -1, re, [0, [1, 2, 3, 4, 5, 6, 7, 8, 9], I, wc, I, bc, I, vc, I, xc, I, yc, I, [0, F, -2], I, [0, F, De], I, [0, De, F, -1], I, [0, De, -1]], [0, F], q, [0, [1, 3], [2, 4], I, [0, Bi], -1, I, [0, Ae], -1, me, [0, F, -1]], F];
var _o = [0, ur, -1, Qt, -3, ur, Bi, St, Kt, ur, -1, Qt, Kt, Qt, -2, St];
function Ge(e, t) {
  _r(e, 2, gn(t), "");
}
function H(e, t) {
  Li(e, 3, t);
}
function P(e, t) {
  Li(e, 4, t);
}
var Ee = class extends x {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return E(this, 0, 7, e);
  }
}, Rn = [-1, {}], Eo = [0, F, 1, Rn], So = [0, F, Ae, Rn];
function Ue(e, t) {
  hi(e, 1, Ee, t);
}
function Y(e, t) {
  Li(e, 10, t);
}
function R(e, t) {
  Li(e, 15, t);
}
var Le = class extends x {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return E(this, 0, 1001, e);
  }
}, kc = [-500, me, [-500, St, -1, Ae, -3, [-2, fe, q], me, wo, Kt, -1, Eo, So, me, [0, St, Qt], St, _o, Kt, Ae, 987, Ae], 4, me, [-500, F, -1, [-1, {}], 998, F], me, [-500, F, Ae, -1, [-2, {}, q], 997, Ae, -1], Kt, me, [-500, F, Ae, Rn, 998, Ae], Ae, Kt, Eo, So, me, [0, St, -1, Rn], Ae, -2, _o, St, -1, Qt, [0, Qt, vu], 978, Rn, me, wo];
Le.prototype.g = ji(kc);
var Au = It(Le, kc), _u = class extends x {
  constructor(e) {
    super(e);
  }
}, Ac = class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    return wt(this, _u, 1);
  }
}, _c = [0, me, [0, re, de, F, -1]], Gi = It(Ac, _c), Eu = class extends x {
  constructor(e) {
    super(e);
  }
}, Su = class extends x {
  constructor(e) {
    super(e);
  }
}, dr = class extends x {
  constructor(e) {
    super(e);
  }
  h() {
    return z(this, Eu, 2);
  }
  g() {
    return wt(this, Su, 5);
  }
}, Ec = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, Ae, Bi, xs, [0, De, [0, re, -3], [0, de, -3], [0, re, -1, [0, me, [0, re, -2]]], me, [0, de, -1, F, de]], F, -1, zt, me, [0, re, de], Ae, zt]), Sc = class extends x {
  constructor(e) {
    super(e);
  }
}, en = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, me, [0, de, -4]]), Tc = class extends x {
  constructor(e) {
    super(e);
  }
}, qn = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, me, [0, de, -4]]), Tu = class extends x {
  constructor(e) {
    super(e);
  }
}, Mu = [0, re, -1, xs, De], Mc = class extends x {
  constructor(e) {
    super(e);
  }
};
Mc.prototype.g = ji([0, de, -4, zt]);
var Cu = class extends x {
  constructor(e) {
    super(e);
  }
}, Pu = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, me, [0, 1, re, F, _c], zt]), To = class extends x {
  constructor(e) {
    super(e);
  }
}, Lu = class extends x {
  constructor(e) {
    super(e);
  }
  ma() {
    const e = ja(this);
    return e ?? Ht();
  }
}, zu = class extends x {
  constructor(e) {
    super(e);
  }
}, Cc = [1, 2], Ru = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, me, [0, Cc, I, [0, xs], I, [0, gc], re, F], zt]), ks = class extends x {
  constructor(e) {
    super(e);
  }
}, Pc = [0, F, re, de, Ae, -1], Mo = class extends x {
  constructor(e) {
    super(e);
  }
}, Ou = [0, q, -1], Co = class extends x {
  constructor(e) {
    super(e);
  }
}, ri = [1, 2, 3, 4, 5], pi = class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    return ja(this) != null;
  }
  h() {
    return Ke(this, 2) != null;
  }
}, $ = class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    return Pa(an(this, 2)) ?? !1;
  }
}, Lc = [0, gc, F, [0, re, zt, -1], [0, yu, zt]], ue = [0, Lc, q, [0, ri, I, xc, I, bc, I, yc, I, wc, I, vc], De], Ui = class extends x {
  constructor(e) {
    super(e);
  }
}, As = [0, ue, de, -1, re], Iu = it(502141897, Ui);
fe[502141897] = As;
var Fu = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, [0, De, -1, gu, bu], Mu]), zc = class extends x {
  constructor(e) {
    super(e);
  }
}, Rc = class extends x {
  constructor(e) {
    super(e);
  }
}, _s = [0, ue, de, [0, ue], q], Oc = [0, ue, As, _s, de, [0, [0, Lc]]], Nu = it(508968150, Rc);
fe[508968150] = Oc, fe[508968149] = _s;
var Ic = class extends x {
  constructor(e) {
    super(e);
  }
}, Du = it(513916220, Ic);
fe[513916220] = [0, ue, Oc, re];
var qt = class extends x {
  constructor(e) {
    super(e);
  }
  h() {
    return z(this, ks, 2);
  }
  g() {
    U(this, 2);
  }
}, Fc = [0, ue, Pc];
fe[478825465] = Fc;
var Bu = class extends x {
  constructor(e) {
    super(e);
  }
}, Nc = class extends x {
  constructor(e) {
    super(e);
  }
}, Es = class extends x {
  constructor(e) {
    super(e);
  }
}, Ss = class extends x {
  constructor(e) {
    super(e);
  }
}, Dc = class extends x {
  constructor(e) {
    super(e);
  }
}, Po = [0, ue, [0, ue], Fc, -1], Bc = [0, ue, de, re], Ts = [0, ue, de], jc = [0, ue, Bc, Ts, de], ju = it(479097054, Dc);
fe[479097054] = [0, ue, jc, Po], fe[463370452] = Po, fe[464864288] = Bc;
var Gu = it(462713202, Ss);
fe[462713202] = jc, fe[474472470] = Ts;
var Uu = class extends x {
  constructor(e) {
    super(e);
  }
}, Gc = class extends x {
  constructor(e) {
    super(e);
  }
}, Uc = class extends x {
  constructor(e) {
    super(e);
  }
}, Hc = class extends x {
  constructor(e) {
    super(e);
  }
}, Ms = [0, ue, de, -1, re], Cr = [0, ue, de, q];
Hc.prototype.g = ji([0, ue, Ts, [0, ue], As, _s, Ms, Cr]);
var Wc = class extends x {
  constructor(e) {
    super(e);
  }
}, Hu = it(456383383, Wc);
fe[456383383] = [0, ue, Pc];
var Vc = class extends x {
  constructor(e) {
    super(e);
  }
}, Wu = it(476348187, Vc);
fe[476348187] = [0, ue, Ou];
var Yc = class extends x {
  constructor(e) {
    super(e);
  }
}, Lo = class extends x {
  constructor(e) {
    super(e);
  }
}, Xc = [0, De, -1], Vu = it(458105876, class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    var e = this.u;
    const t = 0 | e[_], n = 2 & t;
    return e = (function(i, r, s) {
      var o = Lo;
      const a = 2 & r;
      let c = !1;
      if (s == null) {
        if (a) return fo();
        s = [];
      } else if (s.constructor === ut) {
        if ((2 & s.M) == 0 || a) return s;
        s = s.da();
      } else Array.isArray(s) ? c = !!(2 & (0 | s[_])) : s = [];
      if (a) {
        if (!s.length) return fo();
        c || (c = !0, pn(s));
      } else c && (c = !1, s = Ga(s));
      return c || (64 & (0 | s[_]) ? s[_] &= -33 : 32 & r && xi(s, 32)), ee(i, r, 2, o = new ut(s, o, Zl, void 0)), o;
    })(e, t, kt(e, t, 2)), !n && Lo && (e.pa = !0), e;
  }
});
fe[458105876] = [0, Xc, mu, [!0, zt, [0, F, -1, Ae]]];
var Cs = class extends x {
  constructor(e) {
    super(e);
  }
}, qc = it(458105758, Cs);
fe[458105758] = [0, ue, F, Xc];
var $c = class extends x {
  constructor(e) {
    super(e);
  }
}, Yu = it(443442058, $c);
fe[443442058] = [0, ue, F, re, de, Ae, -1, q, de], fe[514774813] = Ms;
var Kc = class extends x {
  constructor(e) {
    super(e);
  }
}, Xu = it(516587230, Kc);
function Pr(e, t) {
  return t = t ? t.clone() : new ks(), e.displayNamesLocale !== void 0 ? U(t, 1, gn(e.displayNamesLocale)) : e.displayNamesLocale === void 0 && U(t, 1), e.maxResults !== void 0 ? ht(t, 2, e.maxResults) : "maxResults" in e && U(t, 2), e.scoreThreshold !== void 0 ? k(t, 3, e.scoreThreshold) : "scoreThreshold" in e && U(t, 3), e.categoryAllowlist !== void 0 ? di(t, 4, e.categoryAllowlist) : "categoryAllowlist" in e && U(t, 4), e.categoryDenylist !== void 0 ? di(t, 5, e.categoryDenylist) : "categoryDenylist" in e && U(t, 5), t;
}
function Ps(e, t = -1, n = "") {
  return { categories: e.map(((i) => ({ index: $e(i, 1) ?? 0 ?? -1, score: le(i, 2) ?? 0, categoryName: Ke(i, 3) ?? "" ?? "", displayName: Ke(i, 4) ?? "" ?? "" }))), headIndex: t, headName: n };
}
function Jc(e) {
  var t = jt(e, 3, Ot, Bt()), n = jt(e, 2, mn, Bt()), i = jt(e, 1, on, Bt()), r = jt(e, 9, on, Bt());
  const s = { categories: [], keypoints: [] };
  for (let o = 0; o < t.length; o++) s.categories.push({ score: t[o], index: n[o] ?? -1, categoryName: i[o] ?? "", displayName: r[o] ?? "" });
  if ((t = z(e, dr, 4)?.h()) && (s.boundingBox = { originX: $e(t, 1) ?? 0, originY: $e(t, 2) ?? 0, width: $e(t, 3) ?? 0, height: $e(t, 4) ?? 0, angle: 0 }), z(e, dr, 4)?.g().length) for (const o of z(e, dr, 4).g()) s.keypoints.push({ x: ni(o, 1) ?? 0, y: ni(o, 2) ?? 0, score: ni(o, 4) ?? 0, label: Ke(o, 3) ?? "" });
  return s;
}
function Hi(e) {
  const t = [];
  for (const n of wt(e, Tc, 1)) t.push({ x: le(n, 1) ?? 0, y: le(n, 2) ?? 0, z: le(n, 3) ?? 0, visibility: le(n, 4) ?? 0 });
  return t;
}
function On(e) {
  const t = [];
  for (const n of wt(e, Sc, 1)) t.push({ x: le(n, 1) ?? 0, y: le(n, 2) ?? 0, z: le(n, 3) ?? 0, visibility: le(n, 4) ?? 0 });
  return t;
}
function zo(e) {
  return Array.from(e, ((t) => t > 127 ? t - 256 : t));
}
function Ro(e, t) {
  if (e.length !== t.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);
  let n = 0, i = 0, r = 0;
  for (let s = 0; s < e.length; s++) n += e[s] * t[s], i += e[s] * e[s], r += t[s] * t[s];
  if (i <= 0 || r <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
  return n / Math.sqrt(i * r);
}
let Jn;
fe[516587230] = [0, ue, Ms, Cr, de], fe[518928384] = Cr;
const qu = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);
async function Zc() {
  if (Jn === void 0) try {
    await WebAssembly.instantiate(qu), Jn = !0;
  } catch {
    Jn = !1;
  }
  return Jn;
}
async function Tn(e, t = xu``) {
  const n = await Zc() ? "wasm_internal" : "wasm_nosimd_internal";
  return { wasmLoaderPath: `${t}/${e}_${n}.js`, wasmBinaryPath: `${t}/${e}_${n}.wasm` };
}
var Dt = class {
};
function Qc() {
  var e = navigator;
  return typeof OffscreenCanvas < "u" && (!(function(t = navigator) {
    return (t = t.userAgent).includes("Safari") && !t.includes("Chrome");
  })(e) || !!((e = e.userAgent.match(/Version\/([\d]+).*Safari/)) && e.length >= 1 && Number(e[1]) >= 17));
}
async function Oo(e) {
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
function el(e) {
  return e.videoWidth !== void 0 ? [e.videoWidth, e.videoHeight] : e.naturalWidth !== void 0 ? [e.naturalWidth, e.naturalHeight] : e.displayWidth !== void 0 ? [e.displayWidth, e.displayHeight] : [e.width, e.height];
}
function A(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n(t = e.i.stringToNewUTF8(t)), e.i._free(t);
}
function Io(e, t, n) {
  if (!e.i.canvas) throw Error("No OpenGL canvas configured.");
  if (n ? e.i._bindTextureToStream(n) : e.i._bindTextureToCanvas(), !(n = e.i.canvas.getContext("webgl2") || e.i.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
  e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !0), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1);
  const [i, r] = el(t);
  return !e.l || i === e.i.canvas.width && r === e.i.canvas.height || (e.i.canvas.width = i, e.i.canvas.height = r), [i, r];
}
function Fo(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
  const i = new Uint32Array(t.length);
  for (let r = 0; r < t.length; r++) i[r] = e.i.stringToNewUTF8(t[r]);
  t = e.i._malloc(4 * i.length), e.i.HEAPU32.set(i, t >> 2), n(t);
  for (const r of i) e.i._free(r);
  e.i._free(t);
}
function st(e, t, n) {
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = n;
}
function _t(e, t, n) {
  let i = [];
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = (r, s, o) => {
    s ? (n(i, o), i = []) : i.push(r);
  };
}
Dt.forVisionTasks = function(e) {
  return Tn("vision", e);
}, Dt.forTextTasks = function(e) {
  return Tn("text", e);
}, Dt.forGenAiExperimentalTasks = function(e) {
  return Tn("genai_experimental", e);
}, Dt.forGenAiTasks = function(e) {
  return Tn("genai", e);
}, Dt.forAudioTasks = function(e) {
  return Tn("audio", e);
}, Dt.isSimdSupported = function() {
  return Zc();
};
async function $u(e, t, n, i) {
  return e = await (async (r, s, o, a, c) => {
    if (s && await Oo(s), !self.ModuleFactory || o && (await Oo(o), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
    return self.Module && c && ((s = self.Module).locateFile = c.locateFile, c.mainScriptUrlOrBlob && (s.mainScriptUrlOrBlob = c.mainScriptUrlOrBlob)), c = await self.ModuleFactory(self.Module || c), self.ModuleFactory = self.Module = void 0, new r(c, a);
  })(e, n.wasmLoaderPath, n.assetLoaderPath, t, { locateFile: (r) => r.endsWith(".wasm") ? n.wasmBinaryPath.toString() : n.assetBinaryPath && r.endsWith(".data") ? n.assetBinaryPath.toString() : r }), await e.o(i), e;
}
function fr(e, t) {
  const n = z(e.baseOptions, pi, 1) || new pi();
  typeof t == "string" ? (U(n, 2, gn(t)), U(n, 1)) : t instanceof Uint8Array && (U(n, 1, Yr(t, !1)), U(n, 2)), E(e.baseOptions, 0, 1, n);
}
function No(e) {
  try {
    const t = e.G.length;
    if (t === 1) throw Error(e.G[0].message);
    if (t > 1) throw Error("Encountered multiple errors: " + e.G.map(((n) => n.message)).join(", "));
  } finally {
    e.G = [];
  }
}
function w(e, t) {
  e.B = Math.max(e.B, t);
}
function Wi(e, t) {
  e.A = new Ee(), Ge(e.A, "PassThroughCalculator"), H(e.A, "free_memory"), P(e.A, "free_memory_unused_out"), Y(t, "free_memory"), Ue(t, e.A);
}
function ln(e, t) {
  H(e.A, t), P(e.A, t + "_unused_out");
}
function Vi(e) {
  e.g.addBoolToStream(!0, "free_memory", e.B);
}
var Lr = class {
  constructor(e) {
    this.g = e, this.G = [], this.B = 0, this.g.setAutoRenderToScreen(!1);
  }
  l(e, t = !0) {
    if (t) {
      const n = e.baseOptions || {};
      if (e.baseOptions?.modelAssetBuffer && e.baseOptions?.modelAssetPath) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
      if (!(z(this.baseOptions, pi, 1)?.g() || z(this.baseOptions, pi, 1)?.h() || e.baseOptions?.modelAssetBuffer || e.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
      if ((function(i, r) {
        let s = z(i.baseOptions, Co, 3);
        if (!s) {
          var o = s = new Co(), a = new Ao();
          zn(o, 4, ri, a);
        }
        "delegate" in r && (r.delegate === "GPU" ? (r = s, o = new ku(), zn(r, 2, ri, o)) : (r = s, o = new Ao(), zn(r, 4, ri, o))), E(i.baseOptions, 0, 3, s);
      })(this, n), n.modelAssetPath) return fetch(n.modelAssetPath.toString()).then(((i) => {
        if (i.ok) return i.arrayBuffer();
        throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`);
      })).then(((i) => {
        try {
          this.g.i.FS_unlink("/model.dat");
        } catch {
        }
        this.g.i.FS_createDataFile("/", "model.dat", new Uint8Array(i), !0, !1, !1), fr(this, "/model.dat"), this.m(), this.J();
      }));
      if (n.modelAssetBuffer instanceof Uint8Array) fr(this, n.modelAssetBuffer);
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
        fr(this, i), this.m(), this.J();
      }));
    }
    return this.m(), this.J(), Promise.resolve();
  }
  J() {
  }
  ca() {
    let e;
    if (this.g.ca(((t) => {
      e = Au(t);
    })), !e) throw Error("Failed to retrieve CalculatorGraphConfig");
    return e;
  }
  setGraph(e, t) {
    this.g.attachErrorListener(((n, i) => {
      this.G.push(Error(i));
    })), this.g.Ha(), this.g.setGraph(e, t), this.A = void 0, No(this);
  }
  finishProcessing() {
    this.g.finishProcessing(), No(this);
  }
  close() {
    this.A = void 0, this.g.closeGraph();
  }
};
function vt(e, t) {
  if (!e) throw Error(`Unable to obtain required WebGL resource: ${t}`);
  return e;
}
Lr.prototype.close = Lr.prototype.close;
class Ku {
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
function Do(e, t, n) {
  const i = e.g;
  if (n = vt(i.createShader(n), "Failed to create WebGL shader"), i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);
  return i.attachShader(e.h, n), n;
}
function Bo(e, t) {
  const n = e.g, i = vt(n.createVertexArray(), "Failed to create vertex array");
  n.bindVertexArray(i);
  const r = vt(n.createBuffer(), "Failed to create buffer");
  n.bindBuffer(n.ARRAY_BUFFER, r), n.enableVertexAttribArray(e.P), n.vertexAttribPointer(e.P, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n.STATIC_DRAW);
  const s = vt(n.createBuffer(), "Failed to create buffer");
  return n.bindBuffer(n.ARRAY_BUFFER, s), n.enableVertexAttribArray(e.J), n.vertexAttribPointer(e.J, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array(t ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n.STATIC_DRAW), n.bindBuffer(n.ARRAY_BUFFER, null), n.bindVertexArray(null), new Ku(n, i, r, s);
}
function Ls(e, t) {
  if (e.g) {
    if (t !== e.g) throw Error("Cannot change GL context once initialized");
  } else e.g = t;
}
function zs(e, t, n, i) {
  return Ls(e, t), e.h || (e.m(), e.C()), n ? (e.s || (e.s = Bo(e, !0)), n = e.s) : (e.v || (e.v = Bo(e, !1)), n = e.v), t.useProgram(e.h), n.bind(), e.l(), e = i(), n.g.bindVertexArray(null), e;
}
function Yi(e, t, n) {
  return Ls(e, t), e = vt(t.createTexture(), "Failed to create texture"), t.bindTexture(t.TEXTURE_2D, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, n ?? t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, n ?? t.LINEAR), t.bindTexture(t.TEXTURE_2D, null), e;
}
function Xi(e, t, n) {
  Ls(e, t), e.A || (e.A = vt(t.createFramebuffer(), "Failed to create framebuffe.")), t.bindFramebuffer(t.FRAMEBUFFER, e.A), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, n, 0);
}
function Rs(e) {
  e.g?.bindFramebuffer(e.g.FRAMEBUFFER, null);
}
var Os = class {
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
    if (this.h = vt(e.createProgram(), "Failed to create WebGL program"), this.Z = Do(this, `
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`, e.VERTEX_SHADER), this.Y = Do(this, this.G(), e.FRAGMENT_SHADER), e.linkProgram(this.h), !e.getProgramParameter(this.h, e.LINK_STATUS)) throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);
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
function mt(e, t) {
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
function zr(e) {
  var t = mt(e, 1);
  if (!t) {
    if (t = mt(e, 0)) t = new Float32Array(t).map(((i) => i / 255));
    else {
      t = new Float32Array(e.width * e.height);
      const i = un(e);
      var n = Is(e);
      if (Xi(n, i, tl(e)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
        n = new Float32Array(e.width * e.height * 4), i.readPixels(0, 0, e.width, e.height, i.RGBA, i.FLOAT, n);
        for (let r = 0, s = 0; r < t.length; ++r, s += 4) t[r] = n[s];
      } else i.readPixels(0, 0, e.width, e.height, i.RED, i.FLOAT, t);
    }
    e.g.push(t);
  }
  return t;
}
function tl(e) {
  let t = mt(e, 2);
  if (!t) {
    const n = un(e);
    t = il(e);
    const i = zr(e), r = nl(e);
    n.texImage2D(n.TEXTURE_2D, 0, r, e.width, e.height, 0, n.RED, n.FLOAT, i), Rr(e);
  }
  return t;
}
function un(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = vt(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function nl(e) {
  if (e = un(e), !Zn) if (e.getExtension("EXT_color_buffer_float") && e.getExtension("OES_texture_float_linear") && e.getExtension("EXT_float_blend")) Zn = e.R32F;
  else {
    if (!e.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
    Zn = e.R16F;
  }
  return Zn;
}
function Is(e) {
  return e.l || (e.l = new Os()), e.l;
}
function il(e) {
  const t = un(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = mt(e, 2);
  return n || (n = Yi(Is(e), t, e.m ? t.LINEAR : t.NEAREST), e.g.push(n), e.j = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Rr(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
var Zn, be = class {
  constructor(e, t, n, i, r, s, o) {
    this.g = e, this.m = t, this.j = n, this.canvas = i, this.l = r, this.width = s, this.height = o, this.j && --jo === 0 && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.");
  }
  Da() {
    return !!mt(this, 0);
  }
  ja() {
    return !!mt(this, 1);
  }
  R() {
    return !!mt(this, 2);
  }
  ia() {
    return (t = mt(e = this, 0)) || (t = zr(e), t = new Uint8Array(t.map(((n) => 255 * n))), e.g.push(t)), t;
    var e, t;
  }
  ha() {
    return zr(this);
  }
  N() {
    return tl(this);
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
          const i = un(this), r = Is(this);
          i.activeTexture(i.TEXTURE1), n = Yi(r, i, this.m ? i.LINEAR : i.NEAREST), i.bindTexture(i.TEXTURE_2D, n);
          const s = nl(this);
          i.texImage2D(i.TEXTURE_2D, 0, s, this.width, this.height, 0, i.RED, i.FLOAT, null), i.bindTexture(i.TEXTURE_2D, null), Xi(r, i, n), zs(r, i, !1, (() => {
            il(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Rr(this);
          })), Rs(r), Rr(this);
        }
      }
      e.push(n);
    }
    return new be(e, this.m, this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && un(this).deleteTexture(mt(this, 2)), jo = -1;
  }
};
be.prototype.close = be.prototype.close, be.prototype.clone = be.prototype.clone, be.prototype.getAsWebGLTexture = be.prototype.N, be.prototype.getAsFloat32Array = be.prototype.ha, be.prototype.getAsUint8Array = be.prototype.ia, be.prototype.hasWebGLTexture = be.prototype.R, be.prototype.hasFloat32Array = be.prototype.ja, be.prototype.hasUint8Array = be.prototype.Da;
var jo = 250;
function lt(e, t) {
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
function rl(e) {
  var t = lt(e, 0);
  if (!t) {
    t = hn(e);
    const n = qi(e), i = new Uint8Array(e.width * e.height * 4);
    Xi(n, t, si(e)), t.readPixels(0, 0, e.width, e.height, t.RGBA, t.UNSIGNED_BYTE, i), Rs(n), t = new ImageData(new Uint8ClampedArray(i.buffer), e.width, e.height), e.g.push(t);
  }
  return t;
}
function si(e) {
  let t = lt(e, 2);
  if (!t) {
    const n = hn(e);
    t = oi(e);
    const i = lt(e, 1) || rl(e);
    n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, i), Ln(e);
  }
  return t;
}
function hn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = vt(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function qi(e) {
  return e.l || (e.l = new Os()), e.l;
}
function oi(e) {
  const t = hn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = lt(e, 2);
  return n || (n = Yi(qi(e), t), e.g.push(n), e.m = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Ln(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
function Go(e) {
  const t = hn(e);
  return zs(qi(e), t, !0, (() => (function(n, i) {
    const r = n.canvas;
    if (r.width === n.width && r.height === n.height) return i();
    const s = r.width, o = r.height;
    return r.width = n.width, r.height = n.height, n = i(), r.width = s, r.height = o, n;
  })(e, (() => {
    if (t.bindFramebuffer(t.FRAMEBUFFER, null), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLE_FAN, 0, 4), !(e.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
    return e.canvas.transferToImageBitmap();
  }))));
}
var ve = class {
  constructor(e, t, n, i, r, s, o) {
    this.g = e, this.j = t, this.m = n, this.canvas = i, this.l = r, this.width = s, this.height = o, (this.j || this.m) && --Uo === 0 && console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.");
  }
  Ca() {
    return !!lt(this, 0);
  }
  ka() {
    return !!lt(this, 1);
  }
  R() {
    return !!lt(this, 2);
  }
  Aa() {
    return rl(this);
  }
  za() {
    var e = lt(this, 1);
    return e || (si(this), oi(this), e = Go(this), Ln(this), this.g.push(e), this.j = !0), e;
  }
  N() {
    return si(this);
  }
  clone() {
    const e = [];
    for (const t of this.g) {
      let n;
      if (t instanceof ImageData) n = new ImageData(t.data, this.width, this.height);
      else if (t instanceof WebGLTexture) {
        const i = hn(this), r = qi(this);
        i.activeTexture(i.TEXTURE1), n = Yi(r, i), i.bindTexture(i.TEXTURE_2D, n), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, this.width, this.height, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.bindTexture(i.TEXTURE_2D, null), Xi(r, i, n), zs(r, i, !1, (() => {
          oi(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Ln(this);
        })), Rs(r), Ln(this);
      } else {
        if (!(t instanceof ImageBitmap)) throw Error(`Type is not supported: ${t}`);
        si(this), oi(this), n = Go(this), Ln(this);
      }
      e.push(n);
    }
    return new ve(e, this.ka(), this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && lt(this, 1).close(), this.m && hn(this).deleteTexture(lt(this, 2)), Uo = -1;
  }
};
ve.prototype.close = ve.prototype.close, ve.prototype.clone = ve.prototype.clone, ve.prototype.getAsWebGLTexture = ve.prototype.N, ve.prototype.getAsImageBitmap = ve.prototype.za, ve.prototype.getAsImageData = ve.prototype.Aa, ve.prototype.hasWebGLTexture = ve.prototype.R, ve.prototype.hasImageBitmap = ve.prototype.ka, ve.prototype.hasImageData = ve.prototype.Ca;
var Uo = 250;
function rt(...e) {
  return e.map((([t, n]) => ({ start: t, end: n })));
}
const Ju = /* @__PURE__ */ (function(e) {
  return class extends e {
    Ha() {
      this.i._registerModelResourcesGraphService();
    }
  };
})((Ho = class {
  constructor(e, t) {
    this.l = !0, this.i = e, this.g = null, this.h = 0, this.m = typeof this.i._addIntToInputStream == "function", t !== void 0 ? this.i.canvas = t : Qc() ? this.i.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.i.canvas = document.createElement("canvas"));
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
    this.i._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), A(this, i || "input_audio", ((s) => {
      A(this, r = r || "audio_header", ((o) => {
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
    st(this, "__graph_config__", ((t) => {
      e(t);
    })), A(this, "__graph_config__", ((t) => {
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
    this.h !== s && (this.g && this.i._free(this.g), this.g = this.i._malloc(s), this.h = s), this.i.HEAPF32.set(e, this.g / 4), A(this, i, ((o) => {
      this.i._addAudioToInputStream(this.g, t, n, o, r);
    }));
  }
  addGpuBufferToStream(e, t, n) {
    A(this, t, ((i) => {
      const [r, s] = Io(this, e, i);
      this.i._addBoundTextureToStream(i, r, s, n);
    }));
  }
  addBoolToStream(e, t, n) {
    A(this, t, ((i) => {
      this.i._addBoolToInputStream(e, i, n);
    }));
  }
  addDoubleToStream(e, t, n) {
    A(this, t, ((i) => {
      this.i._addDoubleToInputStream(e, i, n);
    }));
  }
  addFloatToStream(e, t, n) {
    A(this, t, ((i) => {
      this.i._addFloatToInputStream(e, i, n);
    }));
  }
  addIntToStream(e, t, n) {
    A(this, t, ((i) => {
      this.i._addIntToInputStream(e, i, n);
    }));
  }
  addUintToStream(e, t, n) {
    A(this, t, ((i) => {
      this.i._addUintToInputStream(e, i, n);
    }));
  }
  addStringToStream(e, t, n) {
    A(this, t, ((i) => {
      A(this, e, ((r) => {
        this.i._addStringToInputStream(r, i, n);
      }));
    }));
  }
  addStringRecordToStream(e, t, n) {
    A(this, t, ((i) => {
      Fo(this, Object.keys(e), ((r) => {
        Fo(this, Object.values(e), ((s) => {
          this.i._addFlatHashMapToInputStream(r, s, Object.keys(e).length, i, n);
        }));
      }));
    }));
  }
  addProtoToStream(e, t, n, i) {
    A(this, n, ((r) => {
      A(this, t, ((s) => {
        const o = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, o), this.i._addProtoToInputStream(o, e.length, s, r, i), this.i._free(o);
      }));
    }));
  }
  addEmptyPacketToStream(e, t) {
    A(this, e, ((n) => {
      this.i._addEmptyPacketToInputStream(n, t);
    }));
  }
  addBoolVectorToStream(e, t, n) {
    A(this, t, ((i) => {
      const r = this.i._allocateBoolVector(e.length);
      if (!r) throw Error("Unable to allocate new bool vector on heap.");
      for (const s of e) this.i._addBoolVectorEntry(r, s);
      this.i._addBoolVectorToInputStream(r, i, n);
    }));
  }
  addDoubleVectorToStream(e, t, n) {
    A(this, t, ((i) => {
      const r = this.i._allocateDoubleVector(e.length);
      if (!r) throw Error("Unable to allocate new double vector on heap.");
      for (const s of e) this.i._addDoubleVectorEntry(r, s);
      this.i._addDoubleVectorToInputStream(r, i, n);
    }));
  }
  addFloatVectorToStream(e, t, n) {
    A(this, t, ((i) => {
      const r = this.i._allocateFloatVector(e.length);
      if (!r) throw Error("Unable to allocate new float vector on heap.");
      for (const s of e) this.i._addFloatVectorEntry(r, s);
      this.i._addFloatVectorToInputStream(r, i, n);
    }));
  }
  addIntVectorToStream(e, t, n) {
    A(this, t, ((i) => {
      const r = this.i._allocateIntVector(e.length);
      if (!r) throw Error("Unable to allocate new int vector on heap.");
      for (const s of e) this.i._addIntVectorEntry(r, s);
      this.i._addIntVectorToInputStream(r, i, n);
    }));
  }
  addUintVectorToStream(e, t, n) {
    A(this, t, ((i) => {
      const r = this.i._allocateUintVector(e.length);
      if (!r) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const s of e) this.i._addUintVectorEntry(r, s);
      this.i._addUintVectorToInputStream(r, i, n);
    }));
  }
  addStringVectorToStream(e, t, n) {
    A(this, t, ((i) => {
      const r = this.i._allocateStringVector(e.length);
      if (!r) throw Error("Unable to allocate new string vector on heap.");
      for (const s of e) A(this, s, ((o) => {
        this.i._addStringVectorEntry(r, o);
      }));
      this.i._addStringVectorToInputStream(r, i, n);
    }));
  }
  addBoolToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      this.i._addBoolToInputSidePacket(e, n);
    }));
  }
  addDoubleToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      this.i._addDoubleToInputSidePacket(e, n);
    }));
  }
  addFloatToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      this.i._addFloatToInputSidePacket(e, n);
    }));
  }
  addIntToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      this.i._addIntToInputSidePacket(e, n);
    }));
  }
  addUintToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      this.i._addUintToInputSidePacket(e, n);
    }));
  }
  addStringToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      A(this, e, ((i) => {
        this.i._addStringToInputSidePacket(i, n);
      }));
    }));
  }
  addProtoToInputSidePacket(e, t, n) {
    A(this, n, ((i) => {
      A(this, t, ((r) => {
        const s = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, s), this.i._addProtoToInputSidePacket(s, e.length, r, i), this.i._free(s);
      }));
    }));
  }
  addBoolVectorToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      const i = this.i._allocateBoolVector(e.length);
      if (!i) throw Error("Unable to allocate new bool vector on heap.");
      for (const r of e) this.i._addBoolVectorEntry(i, r);
      this.i._addBoolVectorToInputSidePacket(i, n);
    }));
  }
  addDoubleVectorToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      const i = this.i._allocateDoubleVector(e.length);
      if (!i) throw Error("Unable to allocate new double vector on heap.");
      for (const r of e) this.i._addDoubleVectorEntry(i, r);
      this.i._addDoubleVectorToInputSidePacket(i, n);
    }));
  }
  addFloatVectorToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      const i = this.i._allocateFloatVector(e.length);
      if (!i) throw Error("Unable to allocate new float vector on heap.");
      for (const r of e) this.i._addFloatVectorEntry(i, r);
      this.i._addFloatVectorToInputSidePacket(i, n);
    }));
  }
  addIntVectorToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      const i = this.i._allocateIntVector(e.length);
      if (!i) throw Error("Unable to allocate new int vector on heap.");
      for (const r of e) this.i._addIntVectorEntry(i, r);
      this.i._addIntVectorToInputSidePacket(i, n);
    }));
  }
  addUintVectorToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      const i = this.i._allocateUintVector(e.length);
      if (!i) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const r of e) this.i._addUintVectorEntry(i, r);
      this.i._addUintVectorToInputSidePacket(i, n);
    }));
  }
  addStringVectorToInputSidePacket(e, t) {
    A(this, t, ((n) => {
      const i = this.i._allocateStringVector(e.length);
      if (!i) throw Error("Unable to allocate new string vector on heap.");
      for (const r of e) A(this, r, ((s) => {
        this.i._addStringVectorEntry(i, s);
      }));
      this.i._addStringVectorToInputSidePacket(i, n);
    }));
  }
  attachBoolListener(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.i._attachBoolListener(n);
    }));
  }
  attachBoolVectorListener(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.i._attachBoolVectorListener(n);
    }));
  }
  attachIntListener(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.i._attachIntListener(n);
    }));
  }
  attachIntVectorListener(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.i._attachIntVectorListener(n);
    }));
  }
  attachUintListener(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.i._attachUintListener(n);
    }));
  }
  attachUintVectorListener(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.i._attachUintVectorListener(n);
    }));
  }
  attachDoubleListener(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.i._attachDoubleListener(n);
    }));
  }
  attachDoubleVectorListener(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.i._attachDoubleVectorListener(n);
    }));
  }
  attachFloatListener(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.i._attachFloatListener(n);
    }));
  }
  attachFloatVectorListener(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.i._attachFloatVectorListener(n);
    }));
  }
  attachStringListener(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.i._attachStringListener(n);
    }));
  }
  attachStringVectorListener(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.i._attachStringVectorListener(n);
    }));
  }
  attachProtoListener(e, t, n) {
    st(this, e, t), A(this, e, ((i) => {
      this.i._attachProtoListener(i, n || !1);
    }));
  }
  attachProtoVectorListener(e, t, n) {
    _t(this, e, t), A(this, e, ((i) => {
      this.i._attachProtoVectorListener(i, n || !1);
    }));
  }
  attachAudioListener(e, t, n) {
    this.i._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), st(this, e, ((i, r) => {
      i = new Float32Array(i.buffer, i.byteOffset, i.length / 4), t(i, r);
    })), A(this, e, ((i) => {
      this.i._attachAudioListener(i, n || !1);
    }));
  }
  finishProcessing() {
    this.i._waitUntilIdle();
  }
  closeGraph() {
    this.i._closeGraph(), this.i.simpleListeners = void 0, this.i.emptyPacketListeners = void 0;
  }
}, class extends Ho {
  get ea() {
    return this.i;
  }
  oa(e, t, n) {
    A(this, t, ((i) => {
      const [r, s] = Io(this, e, i);
      this.ea._addBoundTextureAsImageToStream(i, r, s, n);
    }));
  }
  V(e, t) {
    st(this, e, t), A(this, e, ((n) => {
      this.ea._attachImageListener(n);
    }));
  }
  ba(e, t) {
    _t(this, e, t), A(this, e, ((n) => {
      this.ea._attachImageVectorListener(n);
    }));
  }
}));
var Ho, Je = class extends Ju {
};
async function C(e, t, n) {
  return (async function(i, r, s, o) {
    return $u(i, r, s, o);
  })(e, n.canvas ?? (Qc() ? void 0 : document.createElement("canvas")), t, n);
}
function sl(e, t, n, i) {
  if (e.U) {
    const s = new Mc();
    if (n?.regionOfInterest) {
      if (!e.na) throw Error("This task doesn't support region-of-interest.");
      var r = n.regionOfInterest;
      if (r.left >= r.right || r.top >= r.bottom) throw Error("Expected RectF with left < right and top < bottom.");
      if (r.left < 0 || r.top < 0 || r.right > 1 || r.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
      k(s, 1, (r.left + r.right) / 2), k(s, 2, (r.top + r.bottom) / 2), k(s, 4, r.right - r.left), k(s, 3, r.bottom - r.top);
    } else k(s, 1, 0.5), k(s, 2, 0.5), k(s, 4, 1), k(s, 3, 1);
    if (n?.rotationDegrees) {
      if (n?.rotationDegrees % 90 != 0) throw Error("Expected rotation to be a multiple of 90°.");
      if (k(s, 5, -Math.PI * n.rotationDegrees / 180), n?.rotationDegrees % 180 != 0) {
        const [o, a] = el(t);
        n = le(s, 3) * a / o, r = le(s, 4) * o / a, k(s, 4, n), k(s, 3, r);
      }
    }
    e.g.addProtoToStream(s.g(), "mediapipe.NormalizedRect", e.U, i);
  }
  e.g.oa(t, e.Z, i ?? performance.now()), e.finishProcessing();
}
function Ze(e, t, n) {
  if (e.baseOptions?.g()) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
  sl(e, t, n, e.B + 1);
}
function dt(e, t, n, i) {
  if (!e.baseOptions?.g()) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
  sl(e, t, n, i);
}
function dn(e, t, n, i) {
  var r = t.data;
  const s = t.width, o = s * (t = t.height);
  if ((r instanceof Uint8Array || r instanceof Float32Array) && r.length !== o) throw Error("Unsupported channel count: " + r.length / o);
  return e = new be([r], n, !1, e.g.i.canvas, e.P, s, t), i ? e.clone() : e;
}
var Pe = class extends Lr {
  constructor(e, t, n, i) {
    super(e), this.g = e, this.Z = t, this.U = n, this.na = i, this.P = new Os();
  }
  l(e, t = !0) {
    if ("runningMode" in e && Hn(this.baseOptions, 2, !!e.runningMode && e.runningMode !== "IMAGE"), e.canvas !== void 0 && this.g.i.canvas !== e.canvas) throw Error("You must create a new task to reset the canvas.");
    return super.l(e, t);
  }
  close() {
    this.P.close(), super.close();
  }
};
Pe.prototype.close = Pe.prototype.close;
var He = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect_in", !1), this.j = { detections: [] }, E(e = this.h = new Ui(), 0, 1, t = new $()), k(this.h, 2, 0.5), k(this.h, 3, 0.3);
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return "minDetectionConfidence" in e && k(this.h, 2, e.minDetectionConfidence ?? 0.5), "minSuppressionThreshold" in e && k(this.h, 3, e.minSuppressionThreshold ?? 0.3), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, Ze(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, dt(this, e, n, t), this.j;
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect_in"), R(e, "detections");
    const t = new Be();
    tt(t, Iu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect_in"), P(n, "DETECTIONS:detections"), n.o(t), Ue(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Ec(s), this.j.detections.push(Jc(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
He.prototype.detectForVideo = He.prototype.F, He.prototype.detect = He.prototype.D, He.prototype.setOptions = He.prototype.o, He.createFromModelPath = async function(e, t) {
  return C(He, e, { baseOptions: { modelAssetPath: t } });
}, He.createFromModelBuffer = function(e, t) {
  return C(He, e, { baseOptions: { modelAssetBuffer: t } });
}, He.createFromOptions = function(e, t) {
  return C(He, e, t);
};
var Fs = rt([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]), Ns = rt([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]), Ds = rt([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]), ol = rt([474, 475], [475, 476], [476, 477], [477, 474]), Bs = rt([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]), js = rt([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]), al = rt([469, 470], [470, 471], [471, 472], [472, 469]), Gs = rt([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]), cl = [...Fs, ...Ns, ...Ds, ...Bs, ...js, ...Gs], ll = rt([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
function Wo(e) {
  e.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] };
}
var Q = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !1), this.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = !1, E(e = this.h = new Rc(), 0, 1, t = new $()), this.v = new zc(), E(this.h, 0, 3, this.v), this.s = new Ui(), E(this.h, 0, 2, this.s), ht(this.s, 4, 1), k(this.s, 2, 0.5), k(this.v, 2, 0.5), k(this.h, 4, 0.5);
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return "numFaces" in e && ht(this.s, 4, e.numFaces ?? 1), "minFaceDetectionConfidence" in e && k(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.h, 4, e.minTrackingConfidence ?? 0.5), "minFacePresenceConfidence" in e && k(this.v, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in e && (this.outputFacialTransformationMatrixes = !!e.outputFacialTransformationMatrixes), this.l(e);
  }
  D(e, t) {
    return Wo(this), Ze(this, e, t), this.j;
  }
  F(e, t, n) {
    return Wo(this), dt(this, e, n, t), this.j;
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect"), R(e, "face_landmarks");
    const t = new Be();
    tt(t, Nu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), P(n, "NORM_LANDMARKS:face_landmarks"), n.o(t), Ue(e, n), this.g.attachProtoVectorListener("face_landmarks", ((i, r) => {
      for (const s of i) i = qn(s), this.j.faceLandmarks.push(Hi(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((i) => {
      w(this, i);
    })), this.outputFaceBlendshapes && (R(e, "blendshapes"), P(n, "BLENDSHAPES:blendshapes"), this.g.attachProtoVectorListener("blendshapes", ((i, r) => {
      if (this.outputFaceBlendshapes) for (const s of i) i = Gi(s), this.j.faceBlendshapes.push(Ps(i.g() ?? []));
      w(this, r);
    })), this.g.attachEmptyPacketListener("blendshapes", ((i) => {
      w(this, i);
    }))), this.outputFacialTransformationMatrixes && (R(e, "face_geometry"), P(n, "FACE_GEOMETRY:face_geometry"), this.g.attachProtoVectorListener("face_geometry", ((i, r) => {
      if (this.outputFacialTransformationMatrixes) for (const s of i) (i = z(Fu(s), Tu, 2)) && this.j.facialTransformationMatrixes.push({ rows: $e(i, 1) ?? 0 ?? 0, columns: $e(i, 2) ?? 0 ?? 0, data: jt(i, 3, Ot, Bt()).slice() ?? [] });
      w(this, r);
    })), this.g.attachEmptyPacketListener("face_geometry", ((i) => {
      w(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Q.prototype.detectForVideo = Q.prototype.F, Q.prototype.detect = Q.prototype.D, Q.prototype.setOptions = Q.prototype.o, Q.createFromModelPath = function(e, t) {
  return C(Q, e, { baseOptions: { modelAssetPath: t } });
}, Q.createFromModelBuffer = function(e, t) {
  return C(Q, e, { baseOptions: { modelAssetBuffer: t } });
}, Q.createFromOptions = function(e, t) {
  return C(Q, e, t);
}, Q.FACE_LANDMARKS_LIPS = Fs, Q.FACE_LANDMARKS_LEFT_EYE = Ns, Q.FACE_LANDMARKS_LEFT_EYEBROW = Ds, Q.FACE_LANDMARKS_LEFT_IRIS = ol, Q.FACE_LANDMARKS_RIGHT_EYE = Bs, Q.FACE_LANDMARKS_RIGHT_EYEBROW = js, Q.FACE_LANDMARKS_RIGHT_IRIS = al, Q.FACE_LANDMARKS_FACE_OVAL = Gs, Q.FACE_LANDMARKS_CONTOURS = cl, Q.FACE_LANDMARKS_TESSELATION = ll;
var ot = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !0), E(e = this.j = new Ic(), 0, 1, t = new $());
  }
  get baseOptions() {
    return z(this.j, $, 1);
  }
  set baseOptions(e) {
    E(this.j, 0, 1, e);
  }
  o(e) {
    return super.l(e);
  }
  Ka(e, t, n) {
    const i = typeof t != "function" ? t : {};
    if (this.h = typeof t == "function" ? t : n, Ze(this, e, i ?? {}), !this.h) return this.s;
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect"), R(e, "stylized_image");
    const t = new Be();
    tt(t, Du, this.j);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), P(n, "STYLIZED_IMAGE:stylized_image"), n.o(t), Ue(e, n), this.g.V("stylized_image", ((i, r) => {
      var s = !this.h, o = i.data, a = i.width;
      const c = a * (i = i.height);
      if (o instanceof Uint8Array) if (o.length === 3 * c) {
        const l = new Uint8ClampedArray(4 * c);
        for (let u = 0; u < c; ++u) l[4 * u] = o[3 * u], l[4 * u + 1] = o[3 * u + 1], l[4 * u + 2] = o[3 * u + 2], l[4 * u + 3] = 255;
        o = new ImageData(l, a, i);
      } else {
        if (o.length !== 4 * c) throw Error("Unsupported channel count: " + o.length / c);
        o = new ImageData(new Uint8ClampedArray(o.buffer, o.byteOffset, o.length), a, i);
      }
      else if (!(o instanceof WebGLTexture)) throw Error(`Unsupported format: ${o.constructor.name}`);
      a = new ve([o], !1, !1, this.g.i.canvas, this.P, a, i), this.s = s = s ? a.clone() : a, this.h && this.h(s), w(this, r);
    })), this.g.attachEmptyPacketListener("stylized_image", ((i) => {
      this.s = null, this.h && this.h(null), w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
ot.prototype.stylize = ot.prototype.Ka, ot.prototype.setOptions = ot.prototype.o, ot.createFromModelPath = function(e, t) {
  return C(ot, e, { baseOptions: { modelAssetPath: t } });
}, ot.createFromModelBuffer = function(e, t) {
  return C(ot, e, { baseOptions: { modelAssetBuffer: t } });
}, ot.createFromOptions = function(e, t) {
  return C(ot, e, t);
};
var Us = rt([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
function Vo(e) {
  e.gestures = [], e.landmarks = [], e.worldLandmarks = [], e.handedness = [];
}
function Yo(e) {
  return e.gestures.length === 0 ? { gestures: [], landmarks: [], worldLandmarks: [], handedness: [], handednesses: [] } : { gestures: e.gestures, landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handedness: e.handedness, handednesses: e.handedness };
}
function Xo(e, t = !0) {
  const n = [];
  for (const r of e) {
    var i = Gi(r);
    e = [];
    for (const s of i.g()) i = t && $e(s, 1) != null ? $e(s, 1) ?? 0 : -1, e.push({ score: le(s, 2) ?? 0, index: i, categoryName: Ke(s, 3) ?? "" ?? "", displayName: Ke(s, 4) ?? "" ?? "" });
    n.push(e);
  }
  return n;
}
var ze = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !1), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], E(e = this.j = new Dc(), 0, 1, t = new $()), this.s = new Ss(), E(this.j, 0, 2, this.s), this.C = new Es(), E(this.s, 0, 3, this.C), this.v = new Nc(), E(this.s, 0, 2, this.v), this.h = new Bu(), E(this.j, 0, 3, this.h), k(this.v, 2, 0.5), k(this.s, 4, 0.5), k(this.C, 2, 0.5);
  }
  get baseOptions() {
    return z(this.j, $, 1);
  }
  set baseOptions(e) {
    E(this.j, 0, 1, e);
  }
  o(e) {
    if (ht(this.v, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && k(this.v, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.s, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && k(this.C, 2, e.minHandPresenceConfidence ?? 0.5), e.cannedGesturesClassifierOptions) {
      var t = new qt(), n = t, i = Pr(e.cannedGesturesClassifierOptions, z(this.h, qt, 3)?.h());
      E(n, 0, 2, i), E(this.h, 0, 3, t);
    } else e.cannedGesturesClassifierOptions === void 0 && z(this.h, qt, 3)?.g();
    return e.customGesturesClassifierOptions ? (E(n = t = new qt(), 0, 2, i = Pr(e.customGesturesClassifierOptions, z(this.h, qt, 4)?.h())), E(this.h, 0, 4, t)) : e.customGesturesClassifierOptions === void 0 && z(this.h, qt, 4)?.g(), this.l(e);
  }
  Fa(e, t) {
    return Vo(this), Ze(this, e, t), Yo(this);
  }
  Ga(e, t, n) {
    return Vo(this), dt(this, e, n, t), Yo(this);
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect"), R(e, "hand_gestures"), R(e, "hand_landmarks"), R(e, "world_hand_landmarks"), R(e, "handedness");
    const t = new Be();
    tt(t, ju, this.j);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), P(n, "HAND_GESTURES:hand_gestures"), P(n, "LANDMARKS:hand_landmarks"), P(n, "WORLD_LANDMARKS:world_hand_landmarks"), P(n, "HANDEDNESS:handedness"), n.o(t), Ue(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = qn(s);
        const o = [];
        for (const a of wt(i, Tc, 1)) o.push({ x: le(a, 1) ?? 0, y: le(a, 2) ?? 0, z: le(a, 3) ?? 0, visibility: le(a, 4) ?? 0 });
        this.landmarks.push(o);
      }
      w(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      w(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = en(s);
        const o = [];
        for (const a of wt(i, Sc, 1)) o.push({ x: le(a, 1) ?? 0, y: le(a, 2) ?? 0, z: le(a, 3) ?? 0, visibility: le(a, 4) ?? 0 });
        this.worldLandmarks.push(o);
      }
      w(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      w(this, i);
    })), this.g.attachProtoVectorListener("hand_gestures", ((i, r) => {
      this.gestures.push(...Xo(i, !1)), w(this, r);
    })), this.g.attachEmptyPacketListener("hand_gestures", ((i) => {
      w(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      this.handedness.push(...Xo(i)), w(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
function qo(e) {
  return { landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handednesses: e.handedness, handedness: e.handedness };
}
ze.prototype.recognizeForVideo = ze.prototype.Ga, ze.prototype.recognize = ze.prototype.Fa, ze.prototype.setOptions = ze.prototype.o, ze.createFromModelPath = function(e, t) {
  return C(ze, e, { baseOptions: { modelAssetPath: t } });
}, ze.createFromModelBuffer = function(e, t) {
  return C(ze, e, { baseOptions: { modelAssetBuffer: t } });
}, ze.createFromOptions = function(e, t) {
  return C(ze, e, t);
}, ze.HAND_CONNECTIONS = Us;
var Re = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], E(e = this.h = new Ss(), 0, 1, t = new $()), this.s = new Es(), E(this.h, 0, 3, this.s), this.j = new Nc(), E(this.h, 0, 2, this.j), ht(this.j, 3, 1), k(this.j, 2, 0.5), k(this.s, 2, 0.5), k(this.h, 4, 0.5);
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return "numHands" in e && ht(this.j, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && k(this.j, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.h, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && k(this.s, 2, e.minHandPresenceConfidence ?? 0.5), this.l(e);
  }
  D(e, t) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Ze(this, e, t), qo(this);
  }
  F(e, t, n) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], dt(this, e, n, t), qo(this);
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect"), R(e, "hand_landmarks"), R(e, "world_hand_landmarks"), R(e, "handedness");
    const t = new Be();
    tt(t, Gu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), P(n, "LANDMARKS:hand_landmarks"), P(n, "WORLD_LANDMARKS:world_hand_landmarks"), P(n, "HANDEDNESS:handedness"), n.o(t), Ue(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) i = qn(s), this.landmarks.push(Hi(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      w(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) i = en(s), this.worldLandmarks.push(On(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      w(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      var s = this.handedness, o = s.push;
      const a = [];
      for (const c of i) {
        i = Gi(c);
        const l = [];
        for (const u of i.g()) l.push({ score: le(u, 2) ?? 0, index: $e(u, 1) ?? 0 ?? -1, categoryName: Ke(u, 3) ?? "" ?? "", displayName: Ke(u, 4) ?? "" ?? "" });
        a.push(l);
      }
      o.call(s, ...a), w(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Re.prototype.detectForVideo = Re.prototype.F, Re.prototype.detect = Re.prototype.D, Re.prototype.setOptions = Re.prototype.o, Re.createFromModelPath = function(e, t) {
  return C(Re, e, { baseOptions: { modelAssetPath: t } });
}, Re.createFromModelBuffer = function(e, t) {
  return C(Re, e, { baseOptions: { modelAssetBuffer: t } });
}, Re.createFromOptions = function(e, t) {
  return C(Re, e, t);
}, Re.HAND_CONNECTIONS = Us;
var ul = rt([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
function $o(e) {
  e.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] };
}
function Ko(e) {
  try {
    if (!e.C) return e.h;
    e.C(e.h);
  } finally {
    Vi(e);
  }
}
function Qn(e, t) {
  e = qn(e), t.push(Hi(e));
}
var X = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "input_frames_image", null, !1), this.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = !1, E(e = this.j = new Hc(), 0, 1, t = new $()), this.K = new Es(), E(this.j, 0, 2, this.K), this.Y = new Uu(), E(this.j, 0, 3, this.Y), this.s = new Ui(), E(this.j, 0, 4, this.s), this.H = new zc(), E(this.j, 0, 5, this.H), this.v = new Gc(), E(this.j, 0, 6, this.v), this.L = new Uc(), E(this.j, 0, 7, this.L), k(this.s, 2, 0.5), k(this.s, 3, 0.3), k(this.H, 2, 0.5), k(this.v, 2, 0.5), k(this.v, 3, 0.3), k(this.L, 2, 0.5), k(this.K, 2, 0.5);
  }
  get baseOptions() {
    return z(this.j, $, 1);
  }
  set baseOptions(e) {
    E(this.j, 0, 1, e);
  }
  o(e) {
    return "minFaceDetectionConfidence" in e && k(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minFaceSuppressionThreshold" in e && k(this.s, 3, e.minFaceSuppressionThreshold ?? 0.3), "minFacePresenceConfidence" in e && k(this.H, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "minPoseDetectionConfidence" in e && k(this.v, 2, e.minPoseDetectionConfidence ?? 0.5), "minPoseSuppressionThreshold" in e && k(this.v, 3, e.minPoseSuppressionThreshold ?? 0.3), "minPosePresenceConfidence" in e && k(this.L, 2, e.minPosePresenceConfidence ?? 0.5), "outputPoseSegmentationMasks" in e && (this.outputPoseSegmentationMasks = !!e.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in e && k(this.K, 2, e.minHandLandmarksConfidence ?? 0.5), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.C = typeof t == "function" ? t : n, $o(this), Ze(this, e, i), Ko(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.C = typeof n == "function" ? n : i, $o(this), dt(this, e, r, t), Ko(this);
  }
  m() {
    var e = new Le();
    Y(e, "input_frames_image"), R(e, "pose_landmarks"), R(e, "pose_world_landmarks"), R(e, "face_landmarks"), R(e, "left_hand_landmarks"), R(e, "left_hand_world_landmarks"), R(e, "right_hand_landmarks"), R(e, "right_hand_world_landmarks");
    const t = new Be(), n = new vo();
    _r(n, 1, gn("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), ""), (function(r, s) {
      if (s != null) if (Array.isArray(s)) U(r, 2, Mi(s, es, void 0, void 0, !1));
      else {
        if (!(typeof s == "string" || s instanceof yt || Ut(s))) throw Error("invalid value in Any.value field: " + s + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
        _r(r, 2, Yr(s, !1), Ht());
      }
    })(n, this.j.g());
    const i = new Ee();
    Ge(i, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), hi(i, 8, vo, n), H(i, "IMAGE:input_frames_image"), P(i, "POSE_LANDMARKS:pose_landmarks"), P(i, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), P(i, "FACE_LANDMARKS:face_landmarks"), P(i, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), P(i, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), P(i, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), P(i, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), i.o(t), Ue(e, i), Wi(this, e), this.g.attachProtoListener("pose_landmarks", ((r, s) => {
      Qn(r, this.h.poseLandmarks), w(this, s);
    })), this.g.attachEmptyPacketListener("pose_landmarks", ((r) => {
      w(this, r);
    })), this.g.attachProtoListener("pose_world_landmarks", ((r, s) => {
      var o = this.h.poseWorldLandmarks;
      r = en(r), o.push(On(r)), w(this, s);
    })), this.g.attachEmptyPacketListener("pose_world_landmarks", ((r) => {
      w(this, r);
    })), this.outputPoseSegmentationMasks && (P(i, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), ln(this, "pose_segmentation_mask"), this.g.V("pose_segmentation_mask", ((r, s) => {
      this.h.poseSegmentationMasks = [dn(this, r, !0, !this.C)], w(this, s);
    })), this.g.attachEmptyPacketListener("pose_segmentation_mask", ((r) => {
      this.h.poseSegmentationMasks = [], w(this, r);
    }))), this.g.attachProtoListener("face_landmarks", ((r, s) => {
      Qn(r, this.h.faceLandmarks), w(this, s);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((r) => {
      w(this, r);
    })), this.outputFaceBlendshapes && (R(e, "extra_blendshapes"), P(i, "FACE_BLENDSHAPES:extra_blendshapes"), this.g.attachProtoListener("extra_blendshapes", ((r, s) => {
      var o = this.h.faceBlendshapes;
      this.outputFaceBlendshapes && (r = Gi(r), o.push(Ps(r.g() ?? []))), w(this, s);
    })), this.g.attachEmptyPacketListener("extra_blendshapes", ((r) => {
      w(this, r);
    }))), this.g.attachProtoListener("left_hand_landmarks", ((r, s) => {
      Qn(r, this.h.leftHandLandmarks), w(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_landmarks", ((r) => {
      w(this, r);
    })), this.g.attachProtoListener("left_hand_world_landmarks", ((r, s) => {
      var o = this.h.leftHandWorldLandmarks;
      r = en(r), o.push(On(r)), w(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_world_landmarks", ((r) => {
      w(this, r);
    })), this.g.attachProtoListener("right_hand_landmarks", ((r, s) => {
      Qn(r, this.h.rightHandLandmarks), w(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_landmarks", ((r) => {
      w(this, r);
    })), this.g.attachProtoListener("right_hand_world_landmarks", ((r, s) => {
      var o = this.h.rightHandWorldLandmarks;
      r = en(r), o.push(On(r)), w(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_world_landmarks", ((r) => {
      w(this, r);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
X.prototype.detectForVideo = X.prototype.F, X.prototype.detect = X.prototype.D, X.prototype.setOptions = X.prototype.o, X.createFromModelPath = function(e, t) {
  return C(X, e, { baseOptions: { modelAssetPath: t } });
}, X.createFromModelBuffer = function(e, t) {
  return C(X, e, { baseOptions: { modelAssetBuffer: t } });
}, X.createFromOptions = function(e, t) {
  return C(X, e, t);
}, X.HAND_CONNECTIONS = Us, X.POSE_CONNECTIONS = ul, X.FACE_LANDMARKS_LIPS = Fs, X.FACE_LANDMARKS_LEFT_EYE = Ns, X.FACE_LANDMARKS_LEFT_EYEBROW = Ds, X.FACE_LANDMARKS_LEFT_IRIS = ol, X.FACE_LANDMARKS_RIGHT_EYE = Bs, X.FACE_LANDMARKS_RIGHT_EYEBROW = js, X.FACE_LANDMARKS_RIGHT_IRIS = al, X.FACE_LANDMARKS_FACE_OVAL = Gs, X.FACE_LANDMARKS_CONTOURS = cl, X.FACE_LANDMARKS_TESSELATION = ll;
var We = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "input_image", "norm_rect", !0), this.j = { classifications: [] }, E(e = this.h = new Wc(), 0, 1, t = new $());
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return E(this.h, 0, 2, Pr(e, z(this.h, ks, 2))), this.l(e);
  }
  qa(e, t) {
    return this.j = { classifications: [] }, Ze(this, e, t), this.j;
  }
  ra(e, t, n) {
    return this.j = { classifications: [] }, dt(this, e, n, t), this.j;
  }
  m() {
    var e = new Le();
    Y(e, "input_image"), Y(e, "norm_rect"), R(e, "classifications");
    const t = new Be();
    tt(t, Hu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), H(n, "IMAGE:input_image"), H(n, "NORM_RECT:norm_rect"), P(n, "CLASSIFICATIONS:classifications"), n.o(t), Ue(e, n), this.g.attachProtoListener("classifications", ((i, r) => {
      this.j = (function(s) {
        const o = { classifications: wt(s, Cu, 1).map(((a) => Ps(z(a, Ac, 4)?.g() ?? [], $e(a, 2) ?? 0, Ke(a, 3) ?? ""))) };
        return xr(an(s, 2)) != null && (o.timestampMs = xr(an(s, 2)) ?? 0), o;
      })(Pu(i)), w(this, r);
    })), this.g.attachEmptyPacketListener("classifications", ((i) => {
      w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
We.prototype.classifyForVideo = We.prototype.ra, We.prototype.classify = We.prototype.qa, We.prototype.setOptions = We.prototype.o, We.createFromModelPath = function(e, t) {
  return C(We, e, { baseOptions: { modelAssetPath: t } });
}, We.createFromModelBuffer = function(e, t) {
  return C(We, e, { baseOptions: { modelAssetBuffer: t } });
}, We.createFromOptions = function(e, t) {
  return C(We, e, t);
};
var Oe = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !0), this.h = new Vc(), this.embeddings = { embeddings: [] }, E(e = this.h, 0, 1, t = new $());
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    var t = this.h, n = z(this.h, Mo, 2);
    return n = n ? n.clone() : new Mo(), e.l2Normalize !== void 0 ? Hn(n, 1, e.l2Normalize) : "l2Normalize" in e && U(n, 1), e.quantize !== void 0 ? Hn(n, 2, e.quantize) : "quantize" in e && U(n, 2), E(t, 0, 2, n), this.l(e);
  }
  xa(e, t) {
    return Ze(this, e, t), this.embeddings;
  }
  ya(e, t, n) {
    return dt(this, e, n, t), this.embeddings;
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect"), R(e, "embeddings_out");
    const t = new Be();
    tt(t, Wu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), P(n, "EMBEDDINGS:embeddings_out"), n.o(t), Ue(e, n), this.g.attachProtoListener("embeddings_out", ((i, r) => {
      i = Ru(i), this.embeddings = (function(s) {
        return { embeddings: wt(s, zu, 1).map(((o) => {
          const a = { headIndex: $e(o, 3) ?? 0 ?? -1, headName: Ke(o, 4) ?? "" ?? "" };
          if (Ha(o, To, cr(o, 1)) !== void 0) o = jt(o = z(o, To, cr(o, 1)), 1, Ot, Bt()), a.floatEmbedding = o.slice();
          else {
            const c = new Uint8Array(0);
            a.quantizedEmbedding = z(o, Lu, cr(o, 2))?.ma()?.h() ?? c;
          }
          return a;
        })), timestampMs: xr(an(s, 2)) ?? 0 };
      })(i), w(this, r);
    })), this.g.attachEmptyPacketListener("embeddings_out", ((i) => {
      w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Oe.cosineSimilarity = function(e, t) {
  if (e.floatEmbedding && t.floatEmbedding) e = Ro(e.floatEmbedding, t.floatEmbedding);
  else {
    if (!e.quantizedEmbedding || !t.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
    e = Ro(zo(e.quantizedEmbedding), zo(t.quantizedEmbedding));
  }
  return e;
}, Oe.prototype.embedForVideo = Oe.prototype.ya, Oe.prototype.embed = Oe.prototype.xa, Oe.prototype.setOptions = Oe.prototype.o, Oe.createFromModelPath = function(e, t) {
  return C(Oe, e, { baseOptions: { modelAssetPath: t } });
}, Oe.createFromModelBuffer = function(e, t) {
  return C(Oe, e, { baseOptions: { modelAssetBuffer: t } });
}, Oe.createFromOptions = function(e, t) {
  return C(Oe, e, t);
};
var Or = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
function Jo(e) {
  e.categoryMask = void 0, e.confidenceMasks = void 0, e.qualityScores = void 0;
}
function Zo(e) {
  try {
    const t = new Or(e.confidenceMasks, e.categoryMask, e.qualityScores);
    if (!e.j) return t;
    e.j(t);
  } finally {
    Vi(e);
  }
}
Or.prototype.close = Or.prototype.close;
var Me = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !1), this.s = [], this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new Cs(), this.v = new Yc(), E(this.h, 0, 3, this.v), E(e = this.h, 0, 1, t = new $());
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? U(this.h, 2, gn(e.displayNamesLocale)) : "displayNamesLocale" in e && U(this.h, 2), "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  J() {
    (function(e) {
      const t = wt(e.ca(), Ee, 1).filter(((n) => (Ke(n, 1) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));
      if (e.s = [], t.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
      t.length === 1 && (z(t[0], Be, 7)?.l()?.g() ?? /* @__PURE__ */ new Map()).forEach(((n, i) => {
        e.s[Number(i)] = Ke(n, 1) ?? "";
      }));
    })(this);
  }
  segment(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.j = typeof t == "function" ? t : n, Jo(this), Ze(this, e, i), Zo(this);
  }
  Ia(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.j = typeof n == "function" ? n : i, Jo(this), dt(this, e, r, t), Zo(this);
  }
  Ba() {
    return this.s;
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect");
    const t = new Be();
    tt(t, qc, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), n.o(t), Ue(e, n), Wi(this, e), this.outputConfidenceMasks && (R(e, "confidence_masks"), P(n, "CONFIDENCE_MASKS:confidence_masks"), ln(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => dn(this, s, !0, !this.j))), w(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], w(this, i);
    }))), this.outputCategoryMask && (R(e, "category_mask"), P(n, "CATEGORY_MASK:category_mask"), ln(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = dn(this, i, !1, !this.j), w(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, w(this, i);
    }))), R(e, "quality_scores"), P(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, w(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Me.prototype.getLabels = Me.prototype.Ba, Me.prototype.segmentForVideo = Me.prototype.Ia, Me.prototype.segment = Me.prototype.segment, Me.prototype.setOptions = Me.prototype.o, Me.createFromModelPath = function(e, t) {
  return C(Me, e, { baseOptions: { modelAssetPath: t } });
}, Me.createFromModelBuffer = function(e, t) {
  return C(Me, e, { baseOptions: { modelAssetBuffer: t } });
}, Me.createFromOptions = function(e, t) {
  return C(Me, e, t);
};
var Ir = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
Ir.prototype.close = Ir.prototype.close;
var Zu = class extends x {
  constructor(e) {
    super(e);
  }
}, $t = [0, re, -2], mi = [0, pt, -3, q, pt, -1], Qo = [0, mi], ea = [0, mi, re, -1], pr = class extends x {
  constructor(e) {
    super(e);
  }
}, ta = [0, pt, -1, q], Qu = class extends x {
  constructor(e) {
    super(e);
  }
}, na = class extends x {
  constructor(e) {
    super(e);
  }
}, Fr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15], hl = class extends x {
  constructor(e) {
    super(e);
  }
};
hl.prototype.g = ji([0, me, [0, Fr, I, mi, I, [0, mi, $t], I, Qo, I, [0, Qo, $t], I, ta, I, [0, pt, -3, q, De], I, [0, pt, -3, q], I, [0, F, pt, -2, q, re, q, -1, 2, pt, $t], I, ea, I, [0, ea, $t], pt, $t, F, I, [0, pt, -3, q, $t, -1], I, [0, me, ta]], F, [0, F, re, -1, q]]);
var at = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect_in", !1), this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new Cs(), this.s = new Yc(), E(this.h, 0, 3, this.s), E(e = this.h, 0, 1, t = new $());
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  segment(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    this.j = typeof n == "function" ? n : i, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n = this.B + 1, i = new hl();
    const s = new na();
    var o = new Zu();
    if (ht(o, 1, 255), E(s, 0, 12, o), t.keypoint && t.scribble) throw Error("Cannot provide both keypoint and scribble.");
    if (t.keypoint) {
      var a = new pr();
      Hn(a, 3, !0), k(a, 1, t.keypoint.x), k(a, 2, t.keypoint.y), zn(s, 5, Fr, a);
    } else {
      if (!t.scribble) throw Error("Must provide either a keypoint or a scribble.");
      for (a of (o = new Qu(), t.scribble)) Hn(t = new pr(), 3, !0), k(t, 1, a.x), k(t, 2, a.y), hi(o, 1, pr, t);
      zn(s, 15, Fr, o);
    }
    hi(i, 1, na, s), this.g.addProtoToStream(i.g(), "drishti.RenderData", "roi_in", n), Ze(this, e, r);
    e: {
      try {
        const l = new Ir(this.confidenceMasks, this.categoryMask, this.qualityScores);
        if (!this.j) {
          var c = l;
          break e;
        }
        this.j(l);
      } finally {
        Vi(this);
      }
      c = void 0;
    }
    return c;
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "roi_in"), Y(e, "norm_rect_in");
    const t = new Be();
    tt(t, qc, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"), H(n, "IMAGE:image_in"), H(n, "ROI:roi_in"), H(n, "NORM_RECT:norm_rect_in"), n.o(t), Ue(e, n), Wi(this, e), this.outputConfidenceMasks && (R(e, "confidence_masks"), P(n, "CONFIDENCE_MASKS:confidence_masks"), ln(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => dn(this, s, !0, !this.j))), w(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], w(this, i);
    }))), this.outputCategoryMask && (R(e, "category_mask"), P(n, "CATEGORY_MASK:category_mask"), ln(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = dn(this, i, !1, !this.j), w(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, w(this, i);
    }))), R(e, "quality_scores"), P(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, w(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
at.prototype.segment = at.prototype.segment, at.prototype.setOptions = at.prototype.o, at.createFromModelPath = function(e, t) {
  return C(at, e, { baseOptions: { modelAssetPath: t } });
}, at.createFromModelBuffer = function(e, t) {
  return C(at, e, { baseOptions: { modelAssetBuffer: t } });
}, at.createFromOptions = function(e, t) {
  return C(at, e, t);
};
var Ve = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "input_frame_gpu", "norm_rect", !1), this.j = { detections: [] }, E(e = this.h = new $c(), 0, 1, t = new $());
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? U(this.h, 2, gn(e.displayNamesLocale)) : "displayNamesLocale" in e && U(this.h, 2), e.maxResults !== void 0 ? ht(this.h, 3, e.maxResults) : "maxResults" in e && U(this.h, 3), e.scoreThreshold !== void 0 ? k(this.h, 4, e.scoreThreshold) : "scoreThreshold" in e && U(this.h, 4), e.categoryAllowlist !== void 0 ? di(this.h, 5, e.categoryAllowlist) : "categoryAllowlist" in e && U(this.h, 5), e.categoryDenylist !== void 0 ? di(this.h, 6, e.categoryDenylist) : "categoryDenylist" in e && U(this.h, 6), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, Ze(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, dt(this, e, n, t), this.j;
  }
  m() {
    var e = new Le();
    Y(e, "input_frame_gpu"), Y(e, "norm_rect"), R(e, "detections");
    const t = new Be();
    tt(t, Yu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.ObjectDetectorGraph"), H(n, "IMAGE:input_frame_gpu"), H(n, "NORM_RECT:norm_rect"), P(n, "DETECTIONS:detections"), n.o(t), Ue(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Ec(s), this.j.detections.push(Jc(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      w(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ve.prototype.detectForVideo = Ve.prototype.F, Ve.prototype.detect = Ve.prototype.D, Ve.prototype.setOptions = Ve.prototype.o, Ve.createFromModelPath = async function(e, t) {
  return C(Ve, e, { baseOptions: { modelAssetPath: t } });
}, Ve.createFromModelBuffer = function(e, t) {
  return C(Ve, e, { baseOptions: { modelAssetBuffer: t } });
}, Ve.createFromOptions = function(e, t) {
  return C(Ve, e, t);
};
var Nr = class {
  constructor(e, t, n) {
    this.landmarks = e, this.worldLandmarks = t, this.segmentationMasks = n;
  }
  close() {
    this.segmentationMasks?.forEach(((e) => {
      e.close();
    }));
  }
};
function ia(e) {
  e.landmarks = [], e.worldLandmarks = [], e.segmentationMasks = void 0;
}
function ra(e) {
  try {
    const t = new Nr(e.landmarks, e.worldLandmarks, e.segmentationMasks);
    if (!e.s) return t;
    e.s(t);
  } finally {
    Vi(e);
  }
}
Nr.prototype.close = Nr.prototype.close;
var Ie = class extends Pe {
  constructor(e, t) {
    super(new Je(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = !1, E(e = this.h = new Kc(), 0, 1, t = new $()), this.v = new Uc(), E(this.h, 0, 3, this.v), this.j = new Gc(), E(this.h, 0, 2, this.j), ht(this.j, 4, 1), k(this.j, 2, 0.5), k(this.v, 2, 0.5), k(this.h, 4, 0.5);
  }
  get baseOptions() {
    return z(this.h, $, 1);
  }
  set baseOptions(e) {
    E(this.h, 0, 1, e);
  }
  o(e) {
    return "numPoses" in e && ht(this.j, 4, e.numPoses ?? 1), "minPoseDetectionConfidence" in e && k(this.j, 2, e.minPoseDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.h, 4, e.minTrackingConfidence ?? 0.5), "minPosePresenceConfidence" in e && k(this.v, 2, e.minPosePresenceConfidence ?? 0.5), "outputSegmentationMasks" in e && (this.outputSegmentationMasks = e.outputSegmentationMasks ?? !1), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.s = typeof t == "function" ? t : n, ia(this), Ze(this, e, i), ra(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.s = typeof n == "function" ? n : i, ia(this), dt(this, e, r, t), ra(this);
  }
  m() {
    var e = new Le();
    Y(e, "image_in"), Y(e, "norm_rect"), R(e, "normalized_landmarks"), R(e, "world_landmarks"), R(e, "segmentation_masks");
    const t = new Be();
    tt(t, Xu, this.h);
    const n = new Ee();
    Ge(n, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), H(n, "IMAGE:image_in"), H(n, "NORM_RECT:norm_rect"), P(n, "NORM_LANDMARKS:normalized_landmarks"), P(n, "WORLD_LANDMARKS:world_landmarks"), n.o(t), Ue(e, n), Wi(this, e), this.g.attachProtoVectorListener("normalized_landmarks", ((i, r) => {
      this.landmarks = [];
      for (const s of i) i = qn(s), this.landmarks.push(Hi(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("normalized_landmarks", ((i) => {
      this.landmarks = [], w(this, i);
    })), this.g.attachProtoVectorListener("world_landmarks", ((i, r) => {
      this.worldLandmarks = [];
      for (const s of i) i = en(s), this.worldLandmarks.push(On(i));
      w(this, r);
    })), this.g.attachEmptyPacketListener("world_landmarks", ((i) => {
      this.worldLandmarks = [], w(this, i);
    })), this.outputSegmentationMasks && (P(n, "SEGMENTATION_MASK:segmentation_masks"), ln(this, "segmentation_masks"), this.g.ba("segmentation_masks", ((i, r) => {
      this.segmentationMasks = i.map(((s) => dn(this, s, !0, !this.s))), w(this, r);
    })), this.g.attachEmptyPacketListener("segmentation_masks", ((i) => {
      this.segmentationMasks = [], w(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ie.prototype.detectForVideo = Ie.prototype.F, Ie.prototype.detect = Ie.prototype.D, Ie.prototype.setOptions = Ie.prototype.o, Ie.createFromModelPath = function(e, t) {
  return C(Ie, e, { baseOptions: { modelAssetPath: t } });
}, Ie.createFromModelBuffer = function(e, t) {
  return C(Ie, e, { baseOptions: { modelAssetBuffer: t } });
}, Ie.createFromOptions = function(e, t) {
  return C(Ie, e, t);
}, Ie.POSE_CONNECTIONS = ul;
const G = (e, ...t) => {
}, Dr = (e, ...t) => {
}, Fe = (e, ...t) => {
  console.error(`[${e}]`, ...t);
};
let Jt = null, Br = "/mediapipe";
const od = (e) => {
  Br = e;
}, eh = async () => {
  if (Jt) return Jt;
  const e = `${Br}/wasm`, t = `${Br}/models/face_landmarker.task`;
  try {
    G("FaceLandmarker", ` Initializing with WASM path: ${e}`), G("FaceLandmarker", ` Model path: ${t}`);
    const n = await Dt.forVisionTasks(e);
    return G("FaceLandmarker", " FilesetResolver created successfully"), Jt = await Q.createFromOptions(n, {
      baseOptions: {
        modelAssetPath: t,
        delegate: "GPU"
      },
      outputFaceBlendshapes: !0,
      outputFacialTransformationMatrix: !0,
      runningMode: "VIDEO",
      numFaces: 1,
      refineLandmarks: !0,
      minFaceDetectionConfidence: 0.3,
      minFacePresenceConfidence: 0.3,
      minTrackingConfidence: 0.3
    }), G("GazeDebug", " FaceLandmarker created with refineLandmarks: true (using local models)"), Jt;
  } catch (n) {
    throw Fe("FaceLandmarker", " Failed to create face landmarker:", n), Fe("FaceLandmarker", " WASM path:", e), Fe("FaceLandmarker", " Model path:", t), Fe("FaceLandmarker", " Make sure MediaPipe files are accessible at the configured base path"), n;
  }
}, ai = (e, t) => {
  if (!Jt)
    return (!ai._lastWarning || Date.now() - ai._lastWarning > 1e3) && (ai._lastWarning = Date.now()), null;
  if (!e || e.readyState < 2)
    return null;
  try {
    const n = Jt.detectForVideo(e, t);
    return Math.random() < 0.01 && (n ? !n.faceLandmarks || n.faceLandmarks.length === 0 ? G("FaceLandmarker", " No face detected in frame") : G("App", "[FaceLandmarker] Face detected:", {
      landmarks: n.faceLandmarks.length,
      hasBlendshapes: !!n.faceBlendshapes
    }) : G("FaceLandmarker", " detectForVideo returned null")), n;
  } catch (n) {
    return Fe("FaceLandmarker", " Error during face detection:", n), null;
  }
};
var jr = function(e, t) {
  return jr = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, jr(e, t);
};
function Ft(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  jr(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function gi(e) {
  var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], i = 0;
  if (n) return n.call(e);
  if (e && typeof e.length == "number") return {
    next: function() {
      return e && i >= e.length && (e = void 0), { value: e && e[i++], done: !e };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function yi(e, t) {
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
function bi(e, t, n) {
  if (n || arguments.length === 2) for (var i = 0, r = t.length, s; i < r; i++)
    (s || !(i in t)) && (s || (s = Array.prototype.slice.call(t, 0, i)), s[i] = t[i]);
  return e.concat(s || Array.prototype.slice.call(t));
}
function et(e) {
  return typeof e == "function";
}
function dl(e) {
  var t = function(i) {
    Error.call(i), i.stack = new Error().stack;
  }, n = e(t);
  return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n;
}
var mr = dl(function(e) {
  return function(n) {
    e(this), this.message = n ? n.length + ` errors occurred during unsubscription:
` + n.map(function(i, r) {
      return r + 1 + ") " + i.toString();
    }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = n;
  };
});
function Vn(e, t) {
  if (e) {
    var n = e.indexOf(t);
    0 <= n && e.splice(n, 1);
  }
}
var kn = (function() {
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
            for (var a = gi(o), c = a.next(); !c.done; c = a.next()) {
              var l = c.value;
              l.remove(this);
            }
          } catch (p) {
            t = { error: p };
          } finally {
            try {
              c && !c.done && (n = a.return) && n.call(a);
            } finally {
              if (t) throw t.error;
            }
          }
        else
          o.remove(this);
      var u = this.initialTeardown;
      if (et(u))
        try {
          u();
        } catch (p) {
          s = p instanceof mr ? p.errors : [p];
        }
      var f = this._finalizers;
      if (f) {
        this._finalizers = null;
        try {
          for (var g = gi(f), y = g.next(); !y.done; y = g.next()) {
            var m = y.value;
            try {
              sa(m);
            } catch (p) {
              s = s ?? [], p instanceof mr ? s = bi(bi([], yi(s)), yi(p.errors)) : s.push(p);
            }
          }
        } catch (p) {
          i = { error: p };
        } finally {
          try {
            y && !y.done && (r = g.return) && r.call(g);
          } finally {
            if (i) throw i.error;
          }
        }
      }
      if (s)
        throw new mr(s);
    }
  }, e.prototype.add = function(t) {
    var n;
    if (t && t !== this)
      if (this.closed)
        sa(t);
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
    n === t ? this._parentage = null : Array.isArray(n) && Vn(n, t);
  }, e.prototype.remove = function(t) {
    var n = this._finalizers;
    n && Vn(n, t), t instanceof e && t._removeParent(this);
  }, e.EMPTY = (function() {
    var t = new e();
    return t.closed = !0, t;
  })(), e;
})(), fl = kn.EMPTY;
function pl(e) {
  return e instanceof kn || e && "closed" in e && et(e.remove) && et(e.add) && et(e.unsubscribe);
}
function sa(e) {
  et(e) ? e() : e.unsubscribe();
}
var th = {
  Promise: void 0
}, nh = {
  setTimeout: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setTimeout.apply(void 0, bi([e, t], yi(n)));
  },
  clearTimeout: function(e) {
    return clearTimeout(e);
  },
  delegate: void 0
};
function ih(e) {
  nh.setTimeout(function() {
    throw e;
  });
}
function oa() {
}
function ci(e) {
  e();
}
var Hs = (function(e) {
  Ft(t, e);
  function t(n) {
    var i = e.call(this) || this;
    return i.isStopped = !1, n ? (i.destination = n, pl(n) && n.add(i)) : i.destination = oh, i;
  }
  return t.create = function(n, i, r) {
    return new Gr(n, i, r);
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
})(kn), rh = (function() {
  function e(t) {
    this.partialObserver = t;
  }
  return e.prototype.next = function(t) {
    var n = this.partialObserver;
    if (n.next)
      try {
        n.next(t);
      } catch (i) {
        ei(i);
      }
  }, e.prototype.error = function(t) {
    var n = this.partialObserver;
    if (n.error)
      try {
        n.error(t);
      } catch (i) {
        ei(i);
      }
    else
      ei(t);
  }, e.prototype.complete = function() {
    var t = this.partialObserver;
    if (t.complete)
      try {
        t.complete();
      } catch (n) {
        ei(n);
      }
  }, e;
})(), Gr = (function(e) {
  Ft(t, e);
  function t(n, i, r) {
    var s = e.call(this) || this, o;
    return et(n) || !n ? o = {
      next: n ?? void 0,
      error: i ?? void 0,
      complete: r ?? void 0
    } : o = n, s.destination = new rh(o), s;
  }
  return t;
})(Hs);
function ei(e) {
  ih(e);
}
function sh(e) {
  throw e;
}
var oh = {
  closed: !0,
  next: oa,
  error: sh,
  complete: oa
}, ah = (function() {
  return typeof Symbol == "function" && Symbol.observable || "@@observable";
})();
function ch(e) {
  return e;
}
function lh(e) {
  return e.length === 0 ? ch : e.length === 1 ? e[0] : function(n) {
    return e.reduce(function(i, r) {
      return r(i);
    }, n);
  };
}
var aa = (function() {
  function e(t) {
    t && (this._subscribe = t);
  }
  return e.prototype.lift = function(t) {
    var n = new e();
    return n.source = this, n.operator = t, n;
  }, e.prototype.subscribe = function(t, n, i) {
    var r = this, s = hh(t) ? t : new Gr(t, n, i);
    return ci(function() {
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
    return n = ca(n), new n(function(r, s) {
      var o = new Gr({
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
  }, e.prototype[ah] = function() {
    return this;
  }, e.prototype.pipe = function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    return lh(t)(this);
  }, e.prototype.toPromise = function(t) {
    var n = this;
    return t = ca(t), new t(function(i, r) {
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
function ca(e) {
  var t;
  return (t = e ?? th.Promise) !== null && t !== void 0 ? t : Promise;
}
function uh(e) {
  return e && et(e.next) && et(e.error) && et(e.complete);
}
function hh(e) {
  return e && e instanceof Hs || uh(e) && pl(e);
}
function dh(e) {
  return et(e?.lift);
}
function fh(e) {
  return function(t) {
    if (dh(t))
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
function ph(e, t, n, i, r) {
  return new mh(e, t, n, i, r);
}
var mh = (function(e) {
  Ft(t, e);
  function t(n, i, r, s, o, a) {
    var c = e.call(this, n) || this;
    return c.onFinalize = o, c.shouldUnsubscribe = a, c._next = i ? function(l) {
      try {
        i(l);
      } catch (u) {
        n.error(u);
      }
    } : e.prototype._next, c._error = s ? function(l) {
      try {
        s(l);
      } catch (u) {
        n.error(u);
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
})(Hs), gh = dl(function(e) {
  return function() {
    e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
  };
}), In = (function(e) {
  Ft(t, e);
  function t() {
    var n = e.call(this) || this;
    return n.closed = !1, n.currentObservers = null, n.observers = [], n.isStopped = !1, n.hasError = !1, n.thrownError = null, n;
  }
  return t.prototype.lift = function(n) {
    var i = new la(this, this);
    return i.operator = n, i;
  }, t.prototype._throwIfClosed = function() {
    if (this.closed)
      throw new gh();
  }, t.prototype.next = function(n) {
    var i = this;
    ci(function() {
      var r, s;
      if (i._throwIfClosed(), !i.isStopped) {
        i.currentObservers || (i.currentObservers = Array.from(i.observers));
        try {
          for (var o = gi(i.currentObservers), a = o.next(); !a.done; a = o.next()) {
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
    ci(function() {
      if (i._throwIfClosed(), !i.isStopped) {
        i.hasError = i.isStopped = !0, i.thrownError = n;
        for (var r = i.observers; r.length; )
          r.shift().error(n);
      }
    });
  }, t.prototype.complete = function() {
    var n = this;
    ci(function() {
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
    return s || o ? fl : (this.currentObservers = null, a.push(n), new kn(function() {
      i.currentObservers = null, Vn(a, n);
    }));
  }, t.prototype._checkFinalizedStatuses = function(n) {
    var i = this, r = i.hasError, s = i.thrownError, o = i.isStopped;
    r ? n.error(s) : o && n.complete();
  }, t.prototype.asObservable = function() {
    var n = new aa();
    return n.source = this, n;
  }, t.create = function(n, i) {
    return new la(n, i);
  }, t;
})(aa), la = (function(e) {
  Ft(t, e);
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
    return (r = (i = this.source) === null || i === void 0 ? void 0 : i.subscribe(n)) !== null && r !== void 0 ? r : fl;
  }, t;
})(In), yh = {
  now: function() {
    return Date.now();
  }
}, bh = (function(e) {
  Ft(t, e);
  function t(n, i) {
    return e.call(this) || this;
  }
  return t.prototype.schedule = function(n, i) {
    return this;
  }, t;
})(kn), ua = {
  setInterval: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setInterval.apply(void 0, bi([e, t], yi(n)));
  },
  clearInterval: function(e) {
    return clearInterval(e);
  },
  delegate: void 0
}, vh = (function(e) {
  Ft(t, e);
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
    return r === void 0 && (r = 0), ua.setInterval(n.flush.bind(n, this), r);
  }, t.prototype.recycleAsyncId = function(n, i, r) {
    if (r === void 0 && (r = 0), r != null && this.delay === r && this.pending === !1)
      return i;
    i != null && ua.clearInterval(i);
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
      this.work = this.state = this.scheduler = null, this.pending = !1, Vn(s, this), i != null && (this.id = this.recycleAsyncId(r, i, null)), this.delay = null, e.prototype.unsubscribe.call(this);
    }
  }, t;
})(bh), ha = (function() {
  function e(t, n) {
    n === void 0 && (n = e.now), this.schedulerActionCtor = t, this.now = n;
  }
  return e.prototype.schedule = function(t, n, i) {
    return n === void 0 && (n = 0), new this.schedulerActionCtor(this, t).schedule(i, n);
  }, e.now = yh.now, e;
})(), wh = (function(e) {
  Ft(t, e);
  function t(n, i) {
    i === void 0 && (i = ha.now);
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
})(ha), xh = new wh(vh);
function kh(e) {
  return e && et(e.schedule);
}
function Ah(e) {
  return e[e.length - 1];
}
function _h(e) {
  return kh(Ah(e)) ? e.pop() : void 0;
}
function da(e, t, n, i, r) {
  i === void 0 && (i = 0), r === void 0 && (r = !1);
  var s = t.schedule(function() {
    n(), r ? e.add(this.schedule(null, i)) : this.unsubscribe();
  }, i);
  if (e.add(s), !r)
    return s;
}
function Eh(e) {
  for (var t, n, i = [], r = 1; r < arguments.length; r++)
    i[r - 1] = arguments[r];
  var s = (t = _h(i)) !== null && t !== void 0 ? t : xh, o = (n = i[0]) !== null && n !== void 0 ? n : null, a = i[1] || 1 / 0;
  return fh(function(c, l) {
    var u = [], f = !1, g = function(p) {
      var b = p.buffer, v = p.subs;
      v.unsubscribe(), Vn(u, p), l.next(b), f && y();
    }, y = function() {
      if (u) {
        var p = new kn();
        l.add(p);
        var b = [], v = {
          buffer: b,
          subs: p
        };
        u.push(v), da(p, s, function() {
          return g(v);
        }, e);
      }
    };
    o !== null && o >= 0 ? da(l, s, y, o, !0) : f = !0, y();
    var m = ph(l, function(p) {
      var b, v, T = u.slice();
      try {
        for (var W = gi(T), V = W.next(); !V.done; V = W.next()) {
          var M = V.value, D = M.buffer;
          D.push(p), a <= D.length && g(M);
        }
      } catch (K) {
        b = { error: K };
      } finally {
        try {
          V && !V.done && (v = W.return) && v.call(W);
        } finally {
          if (b) throw b.error;
        }
      }
    }, function() {
      for (; u?.length; )
        l.next(u.shift().buffer);
      m?.unsubscribe(), l.complete(), l.unsubscribe();
    }, void 0, function() {
      return u = null;
    });
    c.subscribe(m);
  });
}
class Sh {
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
class Yt extends Sh {
  /**
   * @param {string} id - Unique identifier for this analyzer
   * @param {Object} [options] - Analyzer options
   * @param {boolean} [options.enabled=true] - Whether analyzer is enabled
   * @param {number} [options.priority=50] - Default priority for events
   */
  constructor(t, n = {}) {
    super(), this.id = t, this.enabled = n.enabled !== !1, this.defaultPriority = n.priority || 50, this.eventSubject = new In(), this.errorCount = 0, this.maxErrors = 10;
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
const ml = {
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
function fa() {
  return Object.keys(ml);
}
const gr = {
  // RxJS buffer window for combining analyzer events
  timeWindowMs: 50,
  priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"],
  enableBlending: !0
}, Xe = {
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
}, Fn = {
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
}, ft = {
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
}, Nn = {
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
class Th extends Yt {
  constructor(t = {}) {
    super("emotion", {
      enabled: t.enabled !== !1,
      priority: t.priority || 50
    }), this.neutralThreshold = t.neutralThreshold || Fn.emotions.neutralThreshold, this.confidenceSmoothing = t.confidenceSmoothing || Fn.emotions.confidenceSmoothing, this.maxHistorySize = t.maxHistorySize || Fn.emotions.maxHistorySize, this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0, this.emotionHistory = [], this._lastLoggedEmotion = null, this.frameThrottle = t.frameThrottle || 3, this._frameCounter = 0, this._lastEmittedEmotion = null, this._lastEmittedConfidence = -1;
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
    const r = (ae) => i.categories.find((ye) => ye.categoryName === ae)?.score || 0, s = r("mouthSmileLeft"), o = r("mouthSmileRight"), a = r("cheekSquintLeft"), c = r("cheekSquintRight"), l = (s + o) / 2 * 0.7 + (a + c) / 2 * 0.3, u = r("browInnerUp"), f = r("mouthFrownLeft"), g = r("mouthFrownRight"), y = r("eyeLookDownLeft"), m = r("eyeLookDownRight"), p = u * 0.4 + (f + g) / 2 * 0.3 + (y + m) / 2 * 0.3, b = r("browDownLeft"), v = r("browDownRight"), T = r("eyeSquintLeft"), W = r("eyeSquintRight"), V = r("mouthPucker"), M = (b + v) / 2 * 0.5 + (T + W) / 2 * 0.3 + V * 0.2, D = r("eyeWideLeft"), K = r("eyeWideRight"), te = r("browOuterUpLeft"), xe = r("browOuterUpRight"), se = r("jawOpen"), N = (D + K) / 2 * 0.4 + (te + xe) / 2 * 0.3 + se * 0.3, ge = [
      { name: "happy", score: l },
      { name: "sad", score: p },
      { name: "angry", score: M },
      { name: "surprised", score: N }
    ].reduce((ae, ye) => ye.score > ae.score ? ye : ae);
    ge.score > this.neutralThreshold ? this.currentEmotion !== ge.name ? (this.currentEmotion = ge.name, this.emotionConfidence = ge.score, this.emotionStartTime = n) : this.emotionConfidence = this.emotionConfidence * this.confidenceSmoothing + ge.score * (1 - this.confidenceSmoothing) : (this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0), this.emotionHistory.push({
      timestamp: n,
      emotion: this.currentEmotion,
      confidence: this.emotionConfidence
    }), this.emotionHistory.length > this.maxHistorySize && this.emotionHistory.shift();
    const we = this.currentEmotion !== this._lastEmittedEmotion, pe = Math.abs(this.emotionConfidence - this._lastEmittedConfidence) > 0.05;
    (we || pe) && (this._lastEmittedEmotion = this.currentEmotion, this._lastEmittedConfidence = this.emotionConfidence, this.emitEvent({
      type: "emotion",
      timestamp: n,
      data: {
        emotion: this.currentEmotion,
        confidence: this.emotionConfidence,
        startTime: this.emotionStartTime,
        duration: this.emotionStartTime > 0 ? n - this.emotionStartTime : 0,
        scores: {
          happy: l,
          sad: p,
          angry: M,
          surprised: N
        }
      },
      confidence: this.emotionConfidence,
      priority: this.defaultPriority
    })), (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.currentEmotion) && (this._lastLoggedEmotion = this.currentEmotion, G("App", "[EmotionAnalyzer] Emotion Changed:", {
      newEmotion: this.currentEmotion,
      confidence: this.emotionConfidence.toFixed(2),
      scores: {
        happy: l.toFixed(2),
        sad: p.toFixed(2),
        angry: M.toFixed(2),
        surprised: N.toFixed(2)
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
class Mh {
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
const An = new Mh();
class Ch extends Yt {
  constructor(t = {}) {
    super("blink", {
      enabled: t.enabled !== !1,
      priority: t.priority || 100
      // High priority - blinks are important
    }), this.blinkThreshold = t.blinkThreshold || Nn.blink.blinkThreshold, this.blinkWindowMs = t.blinkWindowMs || Nn.blink.blinkWindowMs, this.maxHistorySize = t.maxHistorySize || Nn.blink.maxHistorySize, this.isBlinking = !1, this.blinkStartTime = 0, this.blinkCount = 0, this.blinks = [], this.eyelidOpenness = 0.8, this.eyePreference = t.eyePreference || "both";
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
    const a = i.categories.find((v) => v.categoryName === "eyeWideLeft")?.score || 0, c = i.categories.find((v) => v.categoryName === "eyeWideRight")?.score || 0, l = i.categories.find((v) => v.categoryName === "eyeSquintLeft")?.score || 0, u = i.categories.find((v) => v.categoryName === "eyeSquintRight")?.score || 0;
    let f, g;
    this.eyePreference === "left" ? (f = a, g = l) : this.eyePreference === "right" ? (f = c, g = u) : (f = (a + c) / 2, g = (l + u) / 2);
    const y = 0.8 - g * 0.6 + f * 0.3;
    if (this.eyelidOpenness = Math.max(0.2, Math.min(1, y)), An.update({ eyelidOpenness: this.eyelidOpenness }), this.isBlinking, o > this.blinkThreshold && !this.isBlinking)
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
    const m = n - this.blinkWindowMs, b = this.blinks.filter((v) => v.timestamp > m).length;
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
    }), this.blinks = this.blinks.filter((v) => v.timestamp > m), this.blinks.length > this.maxHistorySize && (this.blinks = this.blinks.slice(-this.maxHistorySize));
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
class Ph extends Yt {
  constructor(t = {}) {
    super("gaze", {
      enabled: t.enabled !== !1,
      priority: t.priority || 30
      // Lower priority - continuous tracking
    }), this.sensitivity = t.sensitivity || Xe.gaze.sensitivity, this.centerX = t.centerX || Xe.gaze.centerX, this.centerY = t.centerY || Xe.gaze.centerY, this.smoothingAlpha = t.smoothingAlpha || Xe.gaze.smoothingAlpha, this.gazeX = 0.5, this.gazeY = 0.5, this.rawGazeX = 0.5, this.rawGazeY = 0.5, this.calibrationMapping = null, this.lastLogTime = 0, this.eyePreference = t.eyePreference || "both";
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
    if ((!this.lastLogTime || r - this.lastLogTime > this.logInterval) && (this.lastLogTime = r, i.length < 478 && console.warn("[GazeAnalyzer] Iris landmarks missing! refineLandmarks might be off.")), i[468] && i[473]) {
      const s = i[468], o = i[473];
      let a, c;
      this.eyePreference === "left" ? (a = s.x, c = s.y) : this.eyePreference === "right" ? (a = o.x, c = o.y) : (a = (s.x + o.x) / 2, c = (s.y + o.y) / 2);
      let l = this.centerX - (a - this.centerX) * this.sensitivity, u = this.centerY + (c - this.centerY) * this.sensitivity * 0.8;
      l = Math.max(0, Math.min(1, l)), u = Math.max(0, Math.min(1, u)), this.rawGazeX = this.rawGazeX + (l - this.rawGazeX) * this.smoothingAlpha, this.rawGazeY = this.rawGazeY + (u - this.rawGazeY) * this.smoothingAlpha;
      let f = this.rawGazeX, g = this.rawGazeY;
      if (this.calibrationMapping) {
        const v = (this.rawGazeX - this.calibrationMapping.minX) / (this.calibrationMapping.maxX - this.calibrationMapping.minX), T = (this.rawGazeY - this.calibrationMapping.minY) / (this.calibrationMapping.maxY - this.calibrationMapping.minY);
        f = v, g = T;
      }
      const y = f * (window.innerWidth || 1920), m = g * (window.innerHeight || 1080);
      this.gazeX = this.gazeX + (y - this.gazeX) * this.smoothingAlpha, this.gazeY = this.gazeY + (m - this.gazeY) * this.smoothingAlpha;
      const p = Math.max(0, Math.min(1, f)), b = Math.max(0, Math.min(1, g));
      An.update({
        gazeX: p,
        gazeY: b,
        rawGazeX: this.rawGazeX,
        rawGazeY: this.rawGazeY
      }), this.emitEvent({
        type: "gaze",
        timestamp: n,
        data: {
          gazeX: p,
          gazeY: b,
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
class Lh {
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
    const a = t[i], c = t[r], l = t[s], u = t[o];
    if (!a || !c || !l || !u) return null;
    const f = Math.hypot(a.x - c.x, a.y - c.y), y = Math.hypot(l.x - u.x, l.y - u.y) / f;
    return 0.3 + (Math.min(1, Math.max(0.4, y)) - 0.4) / 0.6 * 0.4;
  }
}
class zh extends Yt {
  constructor(t = {}) {
    super("pupil", {
      enabled: t.enabled !== !1,
      priority: t.priority || 40
    }), this.useGeometric = t.useGeometric !== !1, this.useBlendshape = t.useBlendshape !== !1, this.baselineWindowMs = t.baselineWindowMs || 5e3, this.frameThrottle = t.frameThrottle || 2, this.maxHistorySize = t.maxHistorySize || 100, this.pupilDetector = null, this.useGeometric && (this.pupilDetector = new Lh(), this.pupilDetector.initialize().catch((n) => {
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
      if (this.pupilHistory = this.pupilHistory.filter((g) => g.timestamp > l), this.pupilHistory.length > 15) {
        const g = this.pupilHistory.reduce((y, m) => y + m.ratio, 0);
        this.baselinePupilSize = g / this.pupilHistory.length;
      }
      this.pupilDilation = c, this.avgPupilDilation = c, An.update({ pupilDilation: this.pupilDilation });
      const u = this.pupilDilation > this.baselinePupilSize * 1.2, f = this.pupilDilation < this.baselinePupilSize * 0.8;
      this.emitEvent({
        type: "pupil_dilation",
        timestamp: n,
        data: {
          pupilDilation: this.pupilDilation,
          baseline: this.baselinePupilSize,
          isDilated: u,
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
class Rh extends Yt {
  constructor(t = {}) {
    super("breathing", {
      enabled: t.enabled !== !1,
      priority: t.priority || 20
      // Lower priority - subtle effect
    }), this.historyWindowMs = t.historyWindowMs || Xe.breathing.historyWindowMs, this.minHistorySize = t.minHistorySize || Xe.breathing.minHistorySize, this.analysisWindowSize = t.analysisWindowSize || Xe.breathing.analysisWindowSize, this.minAnalysisSize = t.minAnalysisSize || Xe.breathing.minAnalysisSize, this.smoothingWindow = t.smoothingWindow || Xe.breathing.smoothingWindow, this.peakThreshold = t.peakThreshold || Xe.breathing.peakThreshold, this.minBreathingRate = t.minBreathingRate || Xe.breathing.minBreathingRate, this.maxBreathingRate = t.maxBreathingRate || Xe.breathing.maxBreathingRate, this.breathingHistory = [], this.breathingRate = 15, this.breathingPhase = 0.5;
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
        const g = this.breathingHistory[a[f]].timestamp - this.breathingHistory[a[f - 1]].timestamp;
        c.push(g);
      }
      const u = 6e4 / (c.reduce((f, g) => f + g, 0) / c.length);
      this.breathingRate = Math.round(
        Math.max(this.minBreathingRate, Math.min(this.maxBreathingRate, u))
      );
    }
    if (o && o.length > 0) {
      const c = o.slice(-this.analysisWindowSize);
      if (c.length < this.minAnalysisSize)
        return;
      let l = 0, u = 0, f = 0, g = 0;
      const y = c.length;
      for (let M = 0; M < y; M++)
        l += M, u += c[M], f += M * c[M], g += M * M;
      const m = (y * f - l * u) / (y * g - l * l), p = (u - m * l) / y, b = c.map((M, D) => M - (m * D + p)), v = b[b.length - 1], T = Math.min(...b), V = Math.max(...b) - T;
      if (V > 1e-3) {
        let M = (v - T) / V;
        this.breathingPhase = 1 - M;
      } else
        this.breathingPhase = 0.5;
    }
    An.update({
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
class Oh extends Yt {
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
class Ih {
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
    const n = t[1], i = t[168], r = t[10], s = t[152], o = t[234], a = t[454], c = t[33], l = t[263], u = n && i, f = r || s, g = c && l;
    if (!u || !f || !g)
      return this.previousPose ? {
        ...this.previousPose,
        timestamp: performance.now()
      } : (Math.random() < 0.1 && G("App", "[HeadPoseTracker] Missing landmarks:", {
        hasNose: !!u,
        hasVerticalRef: !!f,
        hasEyes: !!g,
        noseTip: !!n,
        noseBase: !!i,
        forehead: !!r,
        chin: !!s,
        leftEye: !!c,
        rightEye: !!l,
        landmarkCount: t.length
      }), null);
    const y = this.calculatePitch(n, r, s), m = this.calculateYaw(o, a, n, i), p = this.calculateRoll(c, l), b = {
      pitch: y,
      yaw: m,
      roll: p,
      timestamp: performance.now()
    }, v = this.smoothPose(b), T = this.calculateVelocity(v);
    return {
      ...v,
      velocity: T
    };
  }
  /**
   * Calculate pitch angle (up/down rotation)
   * Uses vertical distance between nose tip and forehead/chin
   */
  calculatePitch(t, n, i) {
    const r = t.y, s = n.y, o = i.y, a = o - s, c = (s + o) / 2, u = -((r - c) / a) * 60;
    return this.clampAngle(u);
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
class Fh {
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
class Nh {
  constructor(t = {}) {
    this.sensitivity = t.sensitivity || 0.7, this.minDuration = t.minDuration || 300, this.poseHistory = new Fh(90), this.lastGestureTime = 0, this.gestureCooldown = 500;
    const n = ft.gestures.detector;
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
    const n = this.thresholds.verticalNod, i = t.map((b) => b.pitch), r = t.map((b) => b.yaw), s = Math.max(...i) - Math.min(...i), o = Math.max(...r) - Math.min(...r);
    if (s < n.minAmplitude || o > s * 0.8)
      return null;
    const a = [...i].sort((b, v) => b - v), c = a[Math.floor(a.length / 2)], l = s * 0.3, u = this.findPeaksRelative(i, c, l), f = this.findTroughsRelative(i, c, l), g = Math.min(u.length, f.length);
    if (g < n.minOscillations)
      return null;
    const y = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, m = g / y;
    if (m < n.minFrequency || m > n.maxFrequency || s > n.maxAmplitude)
      return null;
    let p = "normal";
    return m > 2 ? p = "quick" : m < 1 && (p = "slow"), {
      type: "verticalNod",
      confidence: this.calculateConfidence(s, m, g),
      speed: p,
      oscillations: g,
      amplitude: Math.round(s),
      frequency: Math.round(m * 10) / 10,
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
    const n = this.thresholds.horizontalShake, i = t.map((T) => T.yaw), r = t.map((T) => T.pitch), s = Math.max(...i) - Math.min(...i), o = Math.max(...r) - Math.min(...r), a = n.minAmplitude - 0.5;
    if (s < a || o > s * 0.8)
      return null;
    const c = [...i].sort((T, W) => T - W), l = c[Math.floor(c.length / 2)], u = s * 0.3, f = this.findPeaksRelative(i, l, u), g = this.findTroughsRelative(i, l, u), y = Math.min(f.length, g.length);
    if (y < n.minOscillations)
      return null;
    const m = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, p = y / m;
    if (p < n.minFrequency || p > n.maxFrequency || s > n.maxAmplitude || y < n.minOscillations && s < n.largeAmplitudeThreshold)
      return null;
    let b = "normal";
    return p > 2.5 ? b = "quick" : p < 1 && (b = "slow"), {
      type: "horizontalShake",
      confidence: this.calculateConfidence(s, p, y),
      speed: b,
      oscillations: y,
      amplitude: Math.round(s),
      frequency: Math.round(p * 10) / 10,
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
    const n = this.thresholds.upwardNod, i = t.map((u) => u.pitch), r = t.map((u) => u.velocity.pitch), s = Math.max(...r), o = Math.min(...i), c = Math.max(...i) - o;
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
    const n = this.thresholds.headWobble, i = t.map((y) => y.roll), r = t.map((y) => y.yaw), s = Math.max(...i) - Math.min(...i);
    if (Math.max(...r) - Math.min(...r) >= s * 0.7)
      return null;
    const a = this.countZeroCrossings(i);
    if (a < n.minOscillations * 2) return null;
    const c = Math.max(...i) - Math.min(...i);
    if (c < n.minAmplitude || c > n.maxAmplitude)
      return null;
    const l = this.calculateSmoothness(i);
    if (l < n.smoothness) return null;
    const u = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, g = a / (2 * u) > 2 ? "fast" : "slow";
    return {
      type: "headWobble",
      confidence: l,
      speed: g,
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
class Dh {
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
class Bh extends Yt {
  constructor(t = {}) {
    super("gesture", {
      enabled: t.enabled !== !1,
      priority: t.priority || 60
      // Higher than emotions (50) but lower than states (100)
    }), this.minConfidence = t.minConfidence || ft.gestures.analyzer.minConfidence, this.cooldown = t.cooldown || ft.gestures.analyzer.cooldownMs, this.sensitivity = t.sensitivity || ft.gestures.analyzer.sensitivity, this.headPoseTracker = new Ih(), this.gestureDetector = new Nh({
      sensitivity: this.sensitivity,
      minDuration: ft.gestures.analyzer.gestureMinDurationMs
    }), this.culturalMapper = new Dh(), this.lastGestureTime = 0, this.lastPoseTime = 0, this.poseTrackingInterval = ft.gestures.analyzer.poseTrackingInterval, this.frameCount = 0, this.poseExtractionCount = 0, this.poseExtractionFailures = 0, this.enabledGestures = {
      verticalNod: !0,
      horizontalShake: !0,
      headTilt: !0,
      upwardNod: !0,
      headWobble: !0
    }, this.gestureInstances = {}, G("App", "[HeadGestureAnalyzer] Initialized:", {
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
        if (!s) {
          if (this.poseExtractionFailures++, this.poseExtractionCount % 60 === 0) {
            const a = (this.poseExtractionFailures / this.poseExtractionCount * 100).toFixed(1);
            a > 50 && Dr("App", "[HeadGestureAnalyzer] High pose extraction failure rate:", {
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
        (o.type === "verticalNod" || o.type === "horizontalShake") && G("App", "[HeadGestureAnalyzer] Micro gesture detected:", {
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
    const i = t.type, r = ft.gestures.instanceConfig[i];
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
    const n = ft.gestures.instanceConfig;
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
    const r = this.gestureInstances[t], s = ft.gestures.instanceConfig[t];
    if (!r || !r.active || !s) return;
    const o = r.lastTime - r.startTime, a = r.intervalCount > 0 ? r.intervalSum / r.intervalCount : 0;
    let c = "short";
    o >= s.long.minDurationMs && r.microCount >= s.long.minMicroCount && (c = "long");
    const l = r.confidenceMax || 0, u = c === "short" ? Math.min(this.minConfidence, 0.2) : this.minConfidence;
    if (l < u) {
      G("App", "[HeadGestureAnalyzer] Instance dropped (low confidence):", {
        type: t,
        category: c,
        instanceConfidence: l.toFixed(2),
        minRequired: u.toFixed(2),
        microCount: r.microCount,
        durationMs: o
      }), r.active = !1;
      return;
    }
    if (n - this.lastGestureTime < this.cooldown) {
      G("App", "[HeadGestureAnalyzer] Instance dropped (cooldown):", {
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
      G("App", "[HeadGestureAnalyzer] Gesture instance has no meaning:", {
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
    G("App", "[HeadGestureAnalyzer] Emitting meaning event:", {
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
    G("App", "[HeadGestureAnalyzer] Manual meaning trigger:", {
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
      }), G("HeadGestureAnalyzer", " Meaning event emitted successfully");
    } catch (s) {
      Fe("HeadGestureAnalyzer", " Error emitting meaning event:", s);
    }
  }
}
class jh {
  constructor(t = {}) {
    this.analyzers = /* @__PURE__ */ new Map(), this.options = t;
  }
  /**
   * Initialize all analyzers
   * @returns {Promise<void>}
   */
  async initialize() {
    const t = new Th(this.options.emotion), n = new Ch(this.options.blink), i = new Ph(this.options.gaze), r = new zh(this.options.pupil), s = new Rh(this.options.breathing), o = new Oh(this.options.attention), a = new Bh(this.options.gesture);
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
class Gh {
  /**
   * @param {OrchestratorConfig} config
   */
  constructor(t = {}) {
    this.config = {
      // Use centralized defaults from layerBehaviorConfig, allow per-instance override
      timeWindow: t.timeWindow || gr.timeWindowMs,
      priorityOrder: t.priorityOrder || gr.priorityOrder,
      enableBlending: t.enableBlending !== !1 && gr.enableBlending,
      maxEventAgeMs: t.maxEventAgeMs || 500
      // TTL for events to prevent backlogs
    }, this.analyzerStreams = /* @__PURE__ */ new Map(), this.combinedStream = new In(), this.synthesizedStream = new In(), this.subscriptions = [], this.context = null, this.layersEnabled = {}, fa().forEach((n) => {
      this.layersEnabled[n] = !0;
    }), this.filteredStream = new In(), this.filteringSubscription = null;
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
    for (const s of fa()) {
      const o = ml[s];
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
      Dr("EventOrchestrator", ` Analyzer ${t.getId()} already registered`);
      return;
    }
    const n = t.getEventStream();
    this.analyzerStreams.set(t.getId(), n);
    const i = n.subscribe((r) => {
      r.type === "meaning" && G("App", "[EventOrchestrator] Received meaning event from analyzer:", {
        analyzerId: t.getId(),
        eventType: r.type,
        meaning: r.data?.meaning
      }), this.combinedStream.next(r);
    });
    this.subscriptions.push(i), G("EventOrchestrator", ` Registered analyzer: ${t.getId()}`);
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
      i.type === "meaning" && G("App", "[EventOrchestrator] Processing meaning event in combined stream:", {
        eventType: i.type,
        meaning: i.data?.meaning,
        allowed: this.shouldAllowEvent(i)
      }), this.shouldAllowEvent(i) ? (i.type, this.filteredStream.next(i)) : i.type;
    }), this.subscriptions.push(this.filteringSubscription));
    const n = this.filteredStream.pipe(
      Eh(this.config.timeWindow)
    ).subscribe((i) => {
      if (i.length === 0) return;
      const r = performance.now(), s = i.filter((c) => {
        const l = r - c.timestamp;
        return l > this.config.maxEventAgeMs ? (Dr("EventOrchestrator", ` Dropped stale event: ${c.type} (age: ${l}ms > TTL: ${this.config.maxEventAgeMs}ms)`), !1) : !0;
      });
      if (s.length === 0) return;
      const o = s.filter((c) => c.type === "meaning");
      o.length > 0 && G("App", "[EventOrchestrator] Buffered meaning events:", {
        count: o.length,
        meanings: o.map((c) => c.data?.meaning)
      });
      const a = {
        events: s,
        timestamp: Date.now(),
        context: this.context
      };
      a.events.sort((c, l) => {
        const u = c.priority || 0;
        return (l.priority || 0) - u;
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
class Uh {
  constructor(t = {}) {
    this.emotionMinDuration = t.emotionMinDuration || Fn.emotions.minDurationMs, this.emotionMinConfidence = t.emotionMinConfidence || Fn.emotions.minConfidence, this.lastFaceDetectedTime = Date.now();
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
    return o && (i.meaning = o.meaning, i.gestureType = o.gestureType, i.meaningPhase = o.phase || "instant", i.confidence = o.confidence || 0, i.ambiguous = o.ambiguous || !1, i.alternativeMeaning = o.alternativeMeaning, i.culturalContext = o.culturalContext || "neutral", i.speed = o.speed || "normal", i.active = i.confidence >= 0.3 && i.meaning !== null, i.active && G("App", "[LayeredEventSynthesizer] Layer 3 (Meaning) active:", {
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
      const c = n - this.lastFaceDetectedTime, l = Nn.states.disengagedTimeoutMs;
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
let ct = null;
async function Hh() {
  if (ct)
    return ct;
  try {
    const e = await fetch("/src/animations/animationConfig.json"), t = e.headers.get("content-type");
    if (!e.ok || !t?.includes("application/json"))
      return ct = li(), ct;
    const n = await e.text();
    return n.trim().startsWith("<!") ? (ct = li(), ct) : (ct = JSON.parse(n), ct);
  } catch {
    return typeof window < "u" && window.location.hostname === "localhost" && console.debug("[AnimationSynthesizer] Using default config (config file not available)"), ct = li(), ct;
  }
}
function li() {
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
class Wh {
  /**
   * @param {import('../types/animation.js').AnimationConfig} config - Animation configuration (defaults to loaded config)
   */
  constructor(t = null) {
    t ? (this.config = t, this.validateConfig()) : (this.config = li(), this.validateConfig(), Hh().then((n) => {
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
      a ? n.meaningConfidence >= (a.minConfidence || 0) ? (G("App", "[AnimationSynthesizer] Applying meaning animation:", {
        meaning: n.meaning,
        action: a.parameters?.meaningAction,
        confidence: n.meaningConfidence.toFixed(2)
      }), o.push({
        id: `meaning:${n.meaning}`,
        definition: a,
        priority: a.priority || 60
      })) : G("App", "[AnimationSynthesizer] Meaning animation skipped (confidence):", {
        meaning: n.meaning,
        confidence: n.meaningConfidence.toFixed(2),
        minRequired: a.minConfidence
      }) : G("App", "[AnimationSynthesizer] Meaning animation not found:", {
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
const Vh = {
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
}, Yh = ({ analysisFrequency: e = 30, eyePreference: t = "both" } = {}) => {
  const [n, i] = _e(Vh), [r, s] = _e(!1), [o, a] = _e(!1), c = ke(null), l = ke(null), u = ke(null), f = ke(null), g = ke(null), y = ke(0), m = ke(performance.now()), p = ke(null), b = ke(null), v = ke(!1);
  Dn(() => ((async () => {
    try {
      const te = new jh({ eyePreference: t });
      await te.initialize(), c.current = te;
      const xe = new Gh({
        timeWindow: 50,
        priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"]
      });
      l.current = xe, te.getAllAnalyzers().forEach((oe) => {
        xe.registerAnalyzer(oe);
      }), xe.start();
      const se = new Uh(), N = new Wh();
      u.current = se, f.current = N, xe.getSynthesizedStream().subscribe((oe) => {
        const ge = se.synthesize(oe), we = N.synthesize(ge);
        p.current !== null && (p.current === "blink" ? (we.parameters.isBlinking = !0, we.parameters.eyelidOpenness = 0) : (we.parameters.emotion = p.current, we.parameters.emotionConfidence = 1, we.parameters.emotionActive = !0)), i((pe) => {
          const ae = JSON.stringify(we.parameters), ye = JSON.stringify(pe.parameters), L = JSON.stringify(we.activeAnimations), J = JSON.stringify(pe.activeAnimations);
          return ae !== ye || L !== J ? we : pe;
        });
      });
    } catch (te) {
      console.error("[useVisionPipeline] Init failed:", te);
    }
  })(), () => {
    l.current?.dispose(), c.current?.dispose();
  }), []);
  const T = Ne(async () => {
    const K = b.current;
    if (!K || !v.current) return;
    if (K.readyState < 2) {
      g.current = requestAnimationFrame(T);
      return;
    }
    const te = performance.now(), xe = 1e3 / e;
    if (te - y.current < xe) {
      g.current = requestAnimationFrame(T);
      return;
    }
    y.current = te;
    const se = ai(K, te);
    se?.faceLandmarks?.length > 0 ? (m.current = te, s(!0), a(!0), c.current && await c.current.process({
      faceLandmarks: se.faceLandmarks,
      faceBlendshapes: se.faceBlendshapes,
      facialTransformationMatrix: se.facialTransformationMatrix
    }, te, K)) : (s(!1), te - m.current > Nn.states.disengagedTimeoutMs && a(!1)), g.current = requestAnimationFrame(T);
  }, [e]), W = Ne(async (K) => {
    K && (b.current = K, v.current = !0, await eh(), l.current?.setContext({ videoElement: K }), T());
  }, [T]), V = Ne(() => {
    v.current = !1, g.current && (cancelAnimationFrame(g.current), g.current = null);
  }, []), M = Ne((K) => {
    p.current = K;
  }, []), D = {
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
    ...n?.parameters || {}
  };
  return {
    animationState: n,
    metrics: D,
    hasFace: r,
    isTracked: o,
    start: W,
    stop: V,
    setManualEmotion: M,
    analyzerManager: c.current,
    orchestrator: l.current
  };
}, Xh = [
  { x: 10, y: 10 },
  { x: 50, y: 10 },
  { x: 90, y: 10 },
  { x: 10, y: 50 },
  { x: 50, y: 50 },
  { x: 90, y: 50 },
  { x: 10, y: 90 },
  { x: 50, y: 90 },
  { x: 90, y: 90 }
], qh = ({ getGazeAnalyzer: e, getRawGaze: t } = {}) => {
  const [n, i] = _e(!1), [r, s] = _e(0), [o, a] = _e([]), [c, l] = _e(!1), u = Ne((y, m) => {
    const p = t?.() || { x: 0.5, y: 0.5 }, b = [...o, {
      targetX: y,
      targetY: m,
      rawX: p.x,
      rawY: p.y
    }];
    a(b), r < 8 ? s((v) => v + 1) : f(b);
  }, [o, r, t]), f = Ne((y) => {
    let m = 1 / 0, p = -1 / 0, b = 1 / 0, v = -1 / 0;
    y.forEach((D) => {
      D.rawX < m && (m = D.rawX), D.rawX > p && (p = D.rawX), D.rawY < b && (b = D.rawY), D.rawY > v && (v = D.rawY);
    });
    const T = p - m, W = v - b, V = {
      minX: m - T * 0.125,
      maxX: p + T * 0.125,
      minY: b - W * 0.125,
      maxY: v + W * 0.125
    };
    e?.()?.setCalibrationMapping?.(V), localStorage.setItem("gaze_calibration", JSON.stringify({
      mapping: V,
      windowSize: { width: window.innerWidth, height: window.innerHeight }
    })), i(!1), s(0), a([]);
  }, [e]), g = Ne(() => {
    localStorage.removeItem("gaze_calibration"), e?.()?.clearCalibration?.();
  }, [e]);
  return {
    isCalibrating: n,
    setIsCalibrating: i,
    calibrationStep: r,
    calibrationPoints: o,
    handleCalibrationClick: u,
    resetCalibration: g,
    showGazePointer: c,
    setShowGazePointer: l,
    CALIBRATION_DOTS: Xh
  };
}, $h = ({
  initialIsCameraOn: e = !1,
  analysisFrequency: t = 30,
  initialEyePreference: n = "both",
  onCameraChange: i
} = {}) => {
  const [r, s] = _e(n), o = Yh({ analysisFrequency: t, eyePreference: r }), a = Tl({
    initialIsCameraOn: e,
    onCameraChange: i,
    onStreamReady: (u) => {
      o.start(u);
    }
  }), c = qh({
    getGazeAnalyzer: () => o.analyzerManager?.getAnalyzer("gaze"),
    getRawGaze: () => o.analyzerManager?.getAnalyzer("gaze")?.getRawGazePosition?.() || { x: 0.5, y: 0.5 }
  });
  return Dn(() => {
    a.isCameraOn || o.stop();
  }, [a.isCameraOn, o.stop]), {
    // Metrics & state
    metrics: Ne(() => {
      const f = o.analyzerManager?.getAnalyzer("gaze")?.getRawGazePosition?.() || null;
      return {
        ...o.metrics,
        rawGazeX: f?.x ?? o.metrics.rawGazeX ?? 0.5,
        rawGazeY: f?.y ?? o.metrics.rawGazeY ?? 0.5
      };
    }, [o.metrics, o.analyzerManager])(),
    animationState: o.animationState,
    hasFace: o.hasFace,
    isTracked: o.isTracked,
    // Camera
    isCameraOn: a.isCameraOn,
    toggleCamera: a.toggleCamera,
    videoRef: a.videoRef,
    // Calibration
    isCalibrating: c.isCalibrating,
    setIsCalibrating: c.setIsCalibrating,
    calibrationStep: c.calibrationStep,
    calibrationPoints: c.calibrationPoints,
    handleCalibrationClick: c.handleCalibrationClick,
    resetCalibration: c.resetCalibration,
    showGazePointer: c.showGazePointer,
    setShowGazePointer: c.setShowGazePointer,
    CALIBRATION_DOTS: c.CALIBRATION_DOTS,
    // Advanced
    setManualEmotion: o.setManualEmotion,
    analyzerManager: o.analyzerManager,
    orchestrator: o.orchestrator,
    eyePreference: r,
    setEyePreference: s
  };
};
var ti = { exports: {} }, Mn = {};
var pa;
function Kh() {
  if (pa) return Mn;
  pa = 1;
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
  return Mn.Fragment = t, Mn.jsx = n, Mn.jsxs = n, Mn;
}
var Cn = {};
var ma;
function Jh() {
  return ma || (ma = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(d) {
      if (d == null) return null;
      if (typeof d == "function")
        return d.$$typeof === N ? null : d.displayName || d.name || null;
      if (typeof d == "string") return d;
      switch (d) {
        case b:
          return "Fragment";
        case T:
          return "Profiler";
        case v:
          return "StrictMode";
        case D:
          return "Suspense";
        case K:
          return "SuspenseList";
        case se:
          return "Activity";
      }
      if (typeof d == "object")
        switch (typeof d.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), d.$$typeof) {
          case p:
            return "Portal";
          case V:
            return d.displayName || "Context";
          case W:
            return (d._context.displayName || "Context") + ".Consumer";
          case M:
            var S = d.render;
            return d = d.displayName, d || (d = S.displayName || S.name || "", d = d !== "" ? "ForwardRef(" + d + ")" : "ForwardRef"), d;
          case te:
            return S = d.displayName || null, S !== null ? S : e(d.type) || "Memo";
          case xe:
            S = d._payload, d = d._init;
            try {
              return e(d(S));
            } catch {
            }
        }
      return null;
    }
    function t(d) {
      return "" + d;
    }
    function n(d) {
      try {
        t(d);
        var S = !1;
      } catch {
        S = !0;
      }
      if (S) {
        S = console;
        var O = S.error, B = typeof Symbol == "function" && Symbol.toStringTag && d[Symbol.toStringTag] || d.constructor.name || "Object";
        return O.call(
          S,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          B
        ), t(d);
      }
    }
    function i(d) {
      if (d === b) return "<>";
      if (typeof d == "object" && d !== null && d.$$typeof === xe)
        return "<...>";
      try {
        var S = e(d);
        return S ? "<" + S + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function r() {
      var d = oe.A;
      return d === null ? null : d.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function o(d) {
      if (ge.call(d, "key")) {
        var S = Object.getOwnPropertyDescriptor(d, "key").get;
        if (S && S.isReactWarning) return !1;
      }
      return d.key !== void 0;
    }
    function a(d, S) {
      function O() {
        ae || (ae = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          S
        ));
      }
      O.isReactWarning = !0, Object.defineProperty(d, "key", {
        get: O,
        configurable: !0
      });
    }
    function c() {
      var d = e(this.type);
      return ye[d] || (ye[d] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), d = this.props.ref, d !== void 0 ? d : null;
    }
    function l(d, S, O, B, Xt, _n) {
      var ne = O.ref;
      return d = {
        $$typeof: m,
        type: d,
        key: S,
        props: O,
        _owner: B
      }, (ne !== void 0 ? ne : null) !== null ? Object.defineProperty(d, "ref", {
        enumerable: !1,
        get: c
      }) : Object.defineProperty(d, "ref", { enumerable: !1, value: null }), d._store = {}, Object.defineProperty(d._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(d, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(d, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Xt
      }), Object.defineProperty(d, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: _n
      }), Object.freeze && (Object.freeze(d.props), Object.freeze(d)), d;
    }
    function u(d, S, O, B, Xt, _n) {
      var ne = S.children;
      if (ne !== void 0)
        if (B)
          if (we(ne)) {
            for (B = 0; B < ne.length; B++)
              f(ne[B]);
            Object.freeze && Object.freeze(ne);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else f(ne);
      if (ge.call(S, "key")) {
        ne = e(d);
        var At = Object.keys(S).filter(function($i) {
          return $i !== "key";
        });
        B = 0 < At.length ? "{key: someKey, " + At.join(": ..., ") + ": ...}" : "{key: someKey}", Z[ne + B] || (At = 0 < At.length ? "{" + At.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          B,
          ne,
          At,
          ne
        ), Z[ne + B] = !0);
      }
      if (ne = null, O !== void 0 && (n(O), ne = "" + O), o(S) && (n(S.key), ne = "" + S.key), "key" in S) {
        O = {};
        for (var En in S)
          En !== "key" && (O[En] = S[En]);
      } else O = S;
      return ne && a(
        O,
        typeof d == "function" ? d.displayName || d.name || "Unknown" : d
      ), l(
        d,
        ne,
        O,
        r(),
        Xt,
        _n
      );
    }
    function f(d) {
      g(d) ? d._store && (d._store.validated = 1) : typeof d == "object" && d !== null && d.$$typeof === xe && (d._payload.status === "fulfilled" ? g(d._payload.value) && d._payload.value._store && (d._payload.value._store.validated = 1) : d._store && (d._store.validated = 1));
    }
    function g(d) {
      return typeof d == "object" && d !== null && d.$$typeof === m;
    }
    var y = ce, m = Symbol.for("react.transitional.element"), p = Symbol.for("react.portal"), b = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), T = Symbol.for("react.profiler"), W = Symbol.for("react.consumer"), V = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), xe = Symbol.for("react.lazy"), se = Symbol.for("react.activity"), N = Symbol.for("react.client.reference"), oe = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = Object.prototype.hasOwnProperty, we = Array.isArray, pe = console.createTask ? console.createTask : function() {
      return null;
    };
    y = {
      react_stack_bottom_frame: function(d) {
        return d();
      }
    };
    var ae, ye = {}, L = y.react_stack_bottom_frame.bind(
      y,
      s
    )(), J = pe(i(s)), Z = {};
    Cn.Fragment = b, Cn.jsx = function(d, S, O) {
      var B = 1e4 > oe.recentlyCreatedOwnerStacks++;
      return u(
        d,
        S,
        O,
        !1,
        B ? Error("react-stack-top-frame") : L,
        B ? pe(i(d)) : J
      );
    }, Cn.jsxs = function(d, S, O) {
      var B = 1e4 > oe.recentlyCreatedOwnerStacks++;
      return u(
        d,
        S,
        O,
        !0,
        B ? Error("react-stack-top-frame") : L,
        B ? pe(i(d)) : J
      );
    };
  })()), Cn;
}
var ga;
function Zh() {
  return ga || (ga = 1, process.env.NODE_ENV === "production" ? ti.exports = Kh() : ti.exports = Jh()), ti.exports;
}
var h = Zh();
const Qh = ({
  isFocused: e,
  isOpen: t = !0,
  size: n = 64,
  animationState: i = null
  // Discrete animation state from synthesizer
}) => {
  const r = i?.parameters || {}, s = r.isBlinking || !1, o = r.emotion || "neutral", a = r.emotionConfidence || 0, c = r.emotionActive || !1, [l, u] = ce.useState({ isBlinking: !1, count: 0, targetCount: 0 }), [f, g] = ce.useState({ x: 0.5, y: 0.5, active: !1 }), y = ce.useRef(null), m = ce.useRef(null), p = ce.useRef(!1), b = l.isBlinking || s, v = ce.useRef({
    isFocused: e,
    isOpen: t,
    effectiveIsBlinking: b,
    currentEmotion: o,
    emotionConfidence: a,
    emotionActive: c,
    readingGaze: f,
    isDisengaged: o === "disengaged" && c
  });
  ce.useEffect(() => {
    v.current = {
      isFocused: e,
      isOpen: t,
      effectiveIsBlinking: b,
      currentEmotion: o,
      emotionConfidence: a,
      emotionActive: c,
      readingGaze: f,
      isDisengaged: o === "disengaged" && c
    };
  });
  const T = ce.useRef(null), W = ce.useRef(null), V = ce.useRef(null), M = ce.useRef(null), D = ce.useRef(null), K = ce.useRef(null), te = ce.useRef(null), xe = ce.useRef({
    currentHeight: 5,
    // Starts closed
    animatedPupilScale: 1,
    wanderTarget: { x: 0.5, y: 0.5 },
    lastWanderTime: 0
  });
  ce.useEffect(() => {
    if (!i?.parameters) return;
    const N = i.parameters, oe = N.meaningAction, ge = N.meaningActive, we = N.meaningPhase;
    if (!p.current) {
      if (!ge || !oe || we === "end") {
        p.current || (y.current && (clearTimeout(y.current), y.current = null), u({ isBlinking: !1, count: 0, targetCount: 0 }));
        return;
      }
      if (oe === "blink" || oe === "quickBlink" || oe === "slowBlink") {
        const pe = N.blinkCount || 1, ae = N.blinkDuration || 800, ye = N.blinkInterval || 300;
        p.current = !0;
        let L = 0;
        const J = () => {
          L < pe && (u({ isBlinking: !0, count: L + 1, targetCount: pe }), L++, y.current = setTimeout(() => {
            u((Z) => ({ ...Z, isBlinking: !1 })), L < pe ? y.current = setTimeout(J, ye) : (y.current = null, p.current = !1);
          }, ae));
        };
        J();
      } else if (oe === "doubleBlink") {
        const pe = N.blinkDuration || 400, ae = N.blinkInterval || 400;
        p.current = !0, u({ isBlinking: !0, count: 1, targetCount: 2 }), y.current = setTimeout(() => {
          u({ isBlinking: !1, count: 1, targetCount: 2 }), y.current = setTimeout(() => {
            u({ isBlinking: !0, count: 2, targetCount: 2 }), y.current = setTimeout(() => {
              u({ isBlinking: !1, count: 2, targetCount: 2 }), y.current = null, p.current = !1;
            }, pe);
          }, ae);
        }, pe);
      } else if (oe === "reading") {
        const ae = N.speed || 2500;
        p.current = !0;
        let ye = Date.now(), L = 0;
        const J = () => {
          const Z = Date.now() - ye;
          if (Z >= 5e3) {
            p.current = !1, g({ x: 0.5, y: 0.5, active: !1 }), m.current = null;
            return;
          }
          const d = Z % ae / ae, S = 0.8 - d * 0.6, O = 0.7 + L % 3 * 0.05;
          if (g({ x: S, y: O, active: !0 }), d < 0.02 && Z > ae * 0.5) {
            const B = Math.floor(Z / ae);
            B > L && (L = B);
          }
          m.current = requestAnimationFrame(J);
        };
        m.current = requestAnimationFrame(J);
      }
      return () => {
        p.current || (y.current && (clearTimeout(y.current), y.current = null), m.current && (cancelAnimationFrame(m.current), m.current = null, g({ x: 0.5, y: 0.5, active: !1 })));
      };
    }
  }, [i?.parameters?.meaningActive, i?.parameters?.meaningAction, i?.parameters?.meaning, i?.parameters?.meaningPhase]), ce.useEffect(() => {
    let N;
    const oe = {
      neutral: { upper: 0.65, lower: 0.65, pupilScale: 1 },
      happy: { upper: 0.6, lower: 0.85 },
      sad: { upper: 0.15, lower: 0.45 },
      angry: { upper: 0.25, lower: 0.7 },
      surprised: { upper: 1, lower: 0.15 },
      thinking: { upper: 0.5, lower: 0.5, pupilScale: 1.4 },
      focused: { upper: 0.5, lower: 0.5, pupilScale: 0.6 },
      disengaged: { upper: 0.35, lower: 0.5, pupilScale: 1 }
    }, ge = 15, we = 45, pe = 5, ae = (ye) => {
      const L = v.current, J = An.getAll(), Z = xe.current;
      L.isDisengaged && ye - Z.lastWanderTime > 2e3 ? (Z.wanderTarget = {
        x: 0.3 + Math.random() * 0.4,
        y: 0.3 + Math.random() * 0.4
      }, Z.lastWanderTime = ye) : L.isDisengaged || (Z.lastWanderTime = 0);
      const d = L.isOpen && L.isFocused && !L.effectiveIsBlinking ? 1 : 0;
      let S = 0.5, O = 0.5;
      const B = oe[L.currentEmotion] || oe.neutral;
      if (L.emotionActive) {
        const Qe = oe.neutral;
        S = Qe.upper + (B.upper - Qe.upper) * L.emotionConfidence, O = Qe.lower + (B.lower - Qe.lower) * L.emotionConfidence;
      } else d > 0 && (S = ((isNaN(J.eyelidOpenness) ? 0.8 : J.eyelidOpenness) - 0.2) / 0.8, O = S);
      S = Math.max(0, Math.min(1, S)), O = Math.max(0, Math.min(1, O));
      const Xt = (S + O) / 2, _n = ge + Xt * (we - ge), ne = d > 0 ? _n : pe, At = ne < 12 || Z.currentHeight < 12, En = !L.emotionActive || L.currentEmotion === "neutral", $i = At ? 0.3 : En ? 0.15 : 0.01;
      Z.currentHeight += (ne - Z.currentHeight) * $i;
      const Ki = Z.currentHeight;
      let Ji = isNaN(J.gazeX) ? 0.5 : J.gazeX, Zi = isNaN(J.gazeY) ? 0.5 : J.gazeY;
      L.isDisengaged && (Ji = Z.wanderTarget.x, Zi = Z.wanderTarget.y), L.readingGaze.active && (Ji = L.readingGaze.x, Zi = L.readingGaze.y);
      const yl = (Ji - 0.5) * 30, bl = (Zi - 0.5) * 30, vl = Ki / we, wl = Math.max(0.3, vl), Ws = 12, Vs = 12 * wl, Qi = Math.max(-Ws, Math.min(Ws, yl)), er = Math.max(-Vs, Math.min(Vs, bl));
      let Ys = B.pupilScale !== void 0 ? B.pupilScale : 1;
      const xl = 0.7 + (isNaN(J.pupilDilation) ? 0.5 : J.pupilDilation) * 0.6;
      Ys *= xl, L.effectiveIsBlinking || (Z.animatedPupilScale += (Ys - Z.animatedPupilScale) * 0.05);
      const kl = Z.animatedPupilScale, Xs = J.breathingRate / 60 * 2 * Math.PI;
      let tr;
      J.breathingPhase !== null && J.breathingPhase !== void 0 ? tr = 8 + (J.breathingPhase - 0.5) * 2 * 0.5 : tr = 8 + Math.sin(ye / 1e3 * Xs) * 0.5;
      const qs = Math.max(0, Ki - tr);
      if (T.current && T.current.setAttribute("ry", Ki), W.current && (W.current.setAttribute("ry", qs), W.current.setAttribute("opacity", d)), te.current && te.current.setAttribute("ry", qs), V.current && (V.current.setAttribute("cx", 50 + Qi), V.current.setAttribute("cy", 50 + er), V.current.setAttribute("opacity", d)), M.current) {
        M.current.setAttribute("cx", 50 + Qi), M.current.setAttribute("cy", 50 + er);
        let Qe = kl;
        if (!L.effectiveIsBlinking) {
          const Al = 1 + Math.sin(ye / 1e3 * Xs * 1.5) * 0.03;
          Qe *= Al;
        }
        M.current.setAttribute("r", 8 * Qe), M.current.setAttribute("opacity", d);
      }
      if (D.current && (D.current.setAttribute("cx", 45 + Qi * 0.5), D.current.setAttribute("cy", 45 + er * 0.5), D.current.setAttribute("opacity", d * 0.9)), K.current) {
        const Qe = !L.isFocused || L.effectiveIsBlinking || !L.isOpen;
        K.current.setAttribute("opacity", Qe ? 1 - d : 0);
      }
      N = requestAnimationFrame(ae);
    };
    return N = requestAnimationFrame(ae), () => cancelAnimationFrame(N);
  }, []);
  const se = Math.max(0, -3);
  return /* @__PURE__ */ h.jsxs(
    "svg",
    {
      width: n,
      height: n,
      viewBox: "0 0 100 100",
      className: "transition-all duration-300",
      children: [
        /* @__PURE__ */ h.jsxs("defs", { children: [
          /* @__PURE__ */ h.jsxs("radialGradient", { id: "eyeGradient", cx: "50%", cy: "50%", r: "50%", children: [
            /* @__PURE__ */ h.jsx("stop", { offset: "0%", stopColor: "#a855f7" }),
            /* @__PURE__ */ h.jsx("stop", { offset: "50%", stopColor: "#7c3aed" }),
            /* @__PURE__ */ h.jsx("stop", { offset: "100%", stopColor: "#6366f1" })
          ] }),
          /* @__PURE__ */ h.jsxs("filter", { id: "glow", children: [
            /* @__PURE__ */ h.jsx("feGaussianBlur", { stdDeviation: "2", result: "coloredBlur" }),
            /* @__PURE__ */ h.jsxs("feMerge", { children: [
              /* @__PURE__ */ h.jsx("feMergeNode", { in: "coloredBlur" }),
              /* @__PURE__ */ h.jsx("feMergeNode", { in: "SourceGraphic" })
            ] })
          ] }),
          /* @__PURE__ */ h.jsx("clipPath", { id: "eyeClip", children: /* @__PURE__ */ h.jsx(
            "ellipse",
            {
              ref: te,
              cx: "50",
              cy: "50",
              rx: "35",
              ry: se
            }
          ) })
        ] }),
        /* @__PURE__ */ h.jsx(
          "ellipse",
          {
            ref: T,
            cx: "50",
            cy: "50",
            rx: "45",
            ry: "5",
            fill: "url(#eyeGradient)",
            filter: "url(#glow)"
          }
        ),
        /* @__PURE__ */ h.jsx(
          "ellipse",
          {
            ref: W,
            cx: "50",
            cy: "50",
            rx: "35",
            ry: se,
            fill: "white",
            opacity: "0",
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ h.jsx(
          "circle",
          {
            ref: V,
            cx: "50",
            cy: "50",
            r: "15",
            fill: "#7c3aed",
            opacity: "0",
            clipPath: "url(#eyeClip)",
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ h.jsx(
          "circle",
          {
            ref: M,
            cx: "50",
            cy: "50",
            r: "8",
            fill: "black",
            opacity: "0",
            clipPath: "url(#eyeClip)",
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ h.jsx(
          "circle",
          {
            ref: D,
            cx: "45",
            cy: "45",
            r: "3",
            fill: "white",
            opacity: "0",
            clipPath: "url(#eyeClip)",
            style: { transition: "opacity 0.15s ease-in-out" }
          }
        ),
        /* @__PURE__ */ h.jsx(
          "line",
          {
            ref: K,
            x1: "10",
            y1: "50",
            x2: "90",
            y2: "50",
            stroke: "#7c3aed",
            strokeWidth: "4",
            strokeLinecap: "round",
            opacity: "1"
          }
        )
      ]
    }
  );
}, ed = ({
  metrics: e,
  animationState: t = null,
  // New: Optional animation state from refactored system
  isCameraOn: n,
  hasFace: i,
  isTracked: r = !1,
  videoRef: s,
  isCalibrating: o,
  calibrationStep: a,
  handleCalibrationClick: c,
  CALIBRATION_DOTS: l,
  showGazePointer: u,
  setIsCalibrating: f,
  toggleCamera: g,
  // Add toggleCamera prop
  scale: y = 3
  // Default scale
}) => {
  const m = ce.useRef(null);
  return ce.useEffect(() => {
    let p;
    const b = () => {
      if (m.current) {
        const v = An.getAll(), T = isNaN(v.gazeX) ? 0.5 : v.gazeX, W = isNaN(v.gazeY) ? 0.5 : v.gazeY;
        m.current.style.left = `${T * 100}%`, m.current.style.top = `${W * 100}%`;
      }
      p = requestAnimationFrame(b);
    };
    return p = requestAnimationFrame(b), () => cancelAnimationFrame(p);
  }, []), /* @__PURE__ */ h.jsxs("div", { className: "relative flex items-center justify-center w-full h-full", children: [
    /* @__PURE__ */ h.jsx(
      "video",
      {
        ref: s,
        className: "fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none",
        autoPlay: !0,
        playsInline: !0,
        muted: !0
      }
    ),
    /* @__PURE__ */ h.jsx("div", { className: `relative z-10 transform scale-150 md:scale-200 lg:scale-[${y}]`, children: /* @__PURE__ */ h.jsx(
      Qh,
      {
        isFocused: n,
        size: 200,
        isOpen: n && r,
        animationState: t
      }
    ) }),
    n && u && /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: m,
        className: "fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80",
        style: { left: "50%", top: "50%" }
      }
    ),
    o && /* @__PURE__ */ h.jsxs("div", { className: "fixed top-0 left-0 w-screen h-screen z-[9999] bg-black flex flex-col items-center justify-center", children: [
      l.map((p, b) => b === a && /* @__PURE__ */ h.jsx(
        "div",
        {
          className: "absolute w-12 h-12 bg-red-500 rounded-full cursor-pointer animate-pulse border-4 border-white/20 hover:scale-110 transition-transform",
          style: { left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%, -50%)" },
          onClick: () => c(p.x, p.y)
        },
        b
      )),
      /* @__PURE__ */ h.jsxs("div", { className: "absolute top-[65%] flex flex-col items-center gap-6 w-full pointer-events-none", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-white text-3xl font-bold tracking-wider drop-shadow-lg text-center px-4", children: [
          "Look at the Red Dot ",
          /* @__PURE__ */ h.jsx("span", { className: "text-red-500", children: "●" }),
          /* @__PURE__ */ h.jsxs("div", { className: "text-lg font-normal text-white/70 mt-2", children: [
            "Step ",
            a + 1,
            " of 9"
          ] })
        ] }),
        /* @__PURE__ */ h.jsx(
          "button",
          {
            onClick: () => f(!1),
            className: "pointer-events-auto px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-md",
            children: "Cancel Calibration"
          }
        )
      ] })
    ] })
  ] });
}, td = ({
  isCameraOn: e,
  toggleCamera: t,
  showGazePointer: n,
  setShowGazePointer: i,
  setIsCalibrating: r,
  resetCalibration: s,
  eyePreference: o = "both",
  setEyePreference: a
}) => /* @__PURE__ */ h.jsxs(
  "div",
  {
    id: "control-menu-box",
    className: "fixed bottom-6 right-6 flex flex-row items-center gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90",
    children: [
      /* @__PURE__ */ h.jsx(
        "button",
        {
          onClick: () => {
            a?.(o === "left" ? "right" : o === "right" ? "both" : "left");
          },
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center font-bold text-sm min-w-[44px]",
          title: `Tracking: ${o === "both" ? "Both Eyes" : o === "left" ? "Left Eye" : "Right Eye"}`,
          children: o === "both" ? "B" : o === "left" ? "L" : "R"
        }
      ),
      /* @__PURE__ */ h.jsx(
        "button",
        {
          onClick: t,
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: e ? "Turn Camera Off" : "Turn Camera On",
          children: e ? /* @__PURE__ */ h.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ h.jsx("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
            /* @__PURE__ */ h.jsx("circle", { cx: "12", cy: "13", r: "3" })
          ] }) : /* @__PURE__ */ h.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ h.jsx("line", { x1: "1", y1: "1", x2: "23", y2: "23" }),
            /* @__PURE__ */ h.jsx("path", { d: "M21 21l-9.1-9.1" }),
            /* @__PURE__ */ h.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1" }),
            /* @__PURE__ */ h.jsx("path", { d: "M16 5h2a2 2 0 0 1 2 2v4" }),
            /* @__PURE__ */ h.jsx("path", { d: "M11 5h1l2.5-3h5" })
          ] })
        }
      ),
      /* @__PURE__ */ h.jsx(
        "button",
        {
          onClick: () => i(!n),
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: n ? "Hide Gaze Pointer" : "Show Gaze Pointer",
          children: n ? /* @__PURE__ */ h.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ h.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }),
            /* @__PURE__ */ h.jsx("circle", { cx: "12", cy: "12", r: "3" })
          ] }) : /* @__PURE__ */ h.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ h.jsx("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }),
            /* @__PURE__ */ h.jsx("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }),
            /* @__PURE__ */ h.jsx("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }),
            /* @__PURE__ */ h.jsx("line", { x1: "2", y1: "2", x2: "22", y2: "22" })
          ] })
        }
      ),
      /* @__PURE__ */ h.jsx(
        "button",
        {
          onClick: () => r(!0),
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: "Calibrate Gaze",
          children: /* @__PURE__ */ h.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ h.jsx("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ h.jsx("line", { x1: "12", y1: "8", x2: "12", y2: "16" }),
            /* @__PURE__ */ h.jsx("line", { x1: "8", y1: "12", x2: "16", y2: "12" })
          ] })
        }
      ),
      /* @__PURE__ */ h.jsx(
        "button",
        {
          onClick: () => {
            s(), window.location.reload();
          },
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--danger)] transition-all active:scale-95 flex items-center justify-center",
          title: "Reset Calibration",
          children: /* @__PURE__ */ h.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ h.jsx("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
            /* @__PURE__ */ h.jsx("path", { d: "M3 3v5h5" })
          ] })
        }
      )
    ]
  }
), nd = (e, t = 1, n = 800) => {
  const [i, r] = _e({ active: !1, opacity: 0 });
  return Dn(() => {
    let s;
    return e ? r({ active: !0, opacity: t }) : i.active && (s = setTimeout(() => {
      r({ active: !1, opacity: 0 });
    }, n)), () => clearTimeout(s);
  }, [e, t, n, i.active]), i;
}, Ye = ({ onClick: e, title: t, children: n, active: i, confidence: r = 1 }) => {
  const s = nd(i, r);
  return /* @__PURE__ */ h.jsxs(
    "button",
    {
      onClick: e,
      className: "p-1.5 rounded-lg text-[var(--text-primary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap relative min-h-[32px] w-full",
      title: t,
      children: [
        /* @__PURE__ */ h.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-lg bg-green-500 transition-opacity duration-300 pointer-events-none",
            style: {
              opacity: s.active ? Math.max(0.15, s.opacity * 0.4) : 0
            }
          }
        ),
        /* @__PURE__ */ h.jsx("div", { className: `absolute inset-0 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors pointer-events-none ${!s.active && "bg-transparent"}` }),
        /* @__PURE__ */ h.jsx("span", { className: "relative z-10", children: n })
      ]
    }
  );
}, id = ({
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
  const o = s?.parameters?.isBlinking || !1, a = s?.parameters?.isDisengaged || !1, c = s?.parameters?.emotion || "neutral", l = s?.parameters?.emotionConfidence || 0, u = s?.parameters?.meaning || null, f = s?.parameters?.meaningConfidence || 0, g = s?.parameters?.pupilScale || 1, y = (m) => {
    i && i(m, !n[m]);
  };
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsxs("div", { className: "fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ h.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 0" }),
          /* @__PURE__ */ h.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Mirroring" })
        ] }),
        /* @__PURE__ */ h.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer0,
              onChange: () => y("layer0"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ h.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer0 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ h.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer0 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => {
                t("thinking"), setTimeout(() => t(null), 5e3);
              },
              title: "Thinking - enlarged pupils",
              active: e && g > 1.1,
              confidence: Math.min(1, (g - 1.1) * 2),
              children: "*_*"
            }
          ),
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => {
                t("focused"), setTimeout(() => t(null), 5e3);
              },
              title: "Focused - shrunken pupils",
              active: e && g < 0.9,
              confidence: Math.min(1, (0.9 - g) * 2),
              children: "·_·"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ h.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 1" }),
          /* @__PURE__ */ h.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Emotions" })
        ] }),
        /* @__PURE__ */ h.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer1,
              onChange: () => y("layer1"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ h.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer1 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ h.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer1 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => t(null),
              title: "Clear",
              active: e && c === "neutral",
              confidence: 1,
              children: "•_•"
            }
          ),
          /* @__PURE__ */ h.jsx(
            Ye,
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
          /* @__PURE__ */ h.jsx(
            Ye,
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
          /* @__PURE__ */ h.jsx(
            Ye,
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
          /* @__PURE__ */ h.jsx(
            Ye,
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
    /* @__PURE__ */ h.jsxs("div", { className: "fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ h.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 3" }),
          /* @__PURE__ */ h.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Meaning" })
        ] }),
        /* @__PURE__ */ h.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer3,
              onChange: () => y("layer3"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ h.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer3 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ h.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer3 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => {
                if (r) {
                  const m = r.getAnalyzer("gesture");
                  m ? (G("App", "[LayerDebugMenu] Yes button clicked, triggering meaning:", {
                    analyzer: !!m,
                    hasTriggerMethod: !!m.triggerMeaning,
                    enabled: m.isEnabled()
                  }), m.triggerMeaning ? m.triggerMeaning("yes") : Fe("LayerDebugMenu", " triggerMeaning method not found on gesture analyzer")) : Fe("LayerDebugMenu", " Gesture analyzer not found");
                } else
                  Fe("LayerDebugMenu", " AnalyzerManager not available");
              },
              title: "Yes - single blink",
              active: e && u === "yes",
              confidence: u === "yes" ? f : 0,
              children: "Yes"
            }
          ),
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => {
                if (r) {
                  const m = r.getAnalyzer("gesture");
                  m ? (G("App", "[LayerDebugMenu] No button clicked, triggering meaning:", {
                    analyzer: !!m,
                    hasTriggerMethod: !!m.triggerMeaning,
                    enabled: m.isEnabled()
                  }), m.triggerMeaning ? m.triggerMeaning("no") : Fe("LayerDebugMenu", " triggerMeaning method not found on gesture analyzer")) : Fe("LayerDebugMenu", " Gesture analyzer not found");
                } else
                  Fe("LayerDebugMenu", " AnalyzerManager not available");
              },
              title: "No - double blink",
              active: e && u === "no",
              confidence: u === "no" ? f : 0,
              children: "No"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ h.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 4" }),
          /* @__PURE__ */ h.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "States" })
        ] }),
        /* @__PURE__ */ h.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "checkbox",
              checked: n.layer4,
              onChange: () => y("layer4"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ h.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${n.layer4 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ h.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${n.layer4 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => {
                if (r) {
                  const m = r.getAnalyzer("blink");
                  m && m.triggerBlink && m.triggerBlink(300);
                }
              },
              title: "Blink - eye closure",
              active: e && o,
              confidence: 1,
              children: ">_<"
            }
          ),
          /* @__PURE__ */ h.jsx(
            Ye,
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
          /* @__PURE__ */ h.jsx(
            Ye,
            {
              onClick: () => {
                if (r) {
                  const m = r.getAnalyzer("gesture");
                  m && m.triggerMeaning ? m.triggerMeaning("reading") : Fe("LayerDebugMenu", " Gesture analyzer missing or cannot trigger meaning");
                }
              },
              title: "Reading - scan text",
              active: e && u === "reading",
              confidence: u === "reading" ? f : 0,
              children: "[¬_¬]"
            }
          )
        ] })
      ] })
    ] })
  ] });
}, ad = ({ isCameraOn: e = !1, onCameraToggle: t, analysisFrequency: n = 30 }) => {
  const [i, r] = _e({
    layer0: !0,
    layer1: !0,
    layer3: !0,
    layer4: !0
  }), {
    metrics: s,
    animationState: o,
    isCameraOn: a,
    hasFace: c,
    isTracked: l,
    toggleCamera: u,
    isCalibrating: f,
    setIsCalibrating: g,
    calibrationStep: y,
    handleCalibrationClick: m,
    resetCalibration: p,
    showGazePointer: b,
    setShowGazePointer: v,
    videoRef: T,
    setManualEmotion: W,
    analyzerManager: V,
    orchestrator: M,
    eyePreference: D,
    setEyePreference: K,
    CALIBRATION_DOTS: te
  } = $h({
    initialIsCameraOn: e,
    analysisFrequency: n,
    onCameraChange: (se) => {
      t && t(se);
    }
  });
  ce.useEffect(() => {
    M && Object.entries(i).forEach(([se, N]) => {
      M.setLayerEnabled(se, N);
    });
  }, [M, i]);
  const xe = (se, N) => {
    r((oe) => {
      const ge = {
        ...oe,
        [se]: N
      };
      return localStorage.setItem("subliminal_layers_enabled", JSON.stringify(ge)), ge;
    }), M && M.setLayerEnabled(se, N);
  };
  return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] overflow-hidden relative", children: [
    /* @__PURE__ */ h.jsx(
      ed,
      {
        metrics: s,
        animationState: o,
        isCameraOn: a,
        hasFace: c,
        isTracked: l,
        videoRef: T,
        isCalibrating: f,
        calibrationStep: y,
        handleCalibrationClick: m,
        CALIBRATION_DOTS: te,
        showGazePointer: b,
        setIsCalibrating: g,
        toggleCamera: u
      }
    ),
    !f && /* @__PURE__ */ h.jsx(
      id,
      {
        hasFace: l,
        setManualEmotion: W,
        layersEnabled: i,
        onLayerToggle: xe,
        analyzerManager: V,
        animationState: o
      }
    ),
    !f && /* @__PURE__ */ h.jsx(
      td,
      {
        isCameraOn: a,
        toggleCamera: u,
        showGazePointer: b,
        setShowGazePointer: v,
        setIsCalibrating: g,
        resetCalibration: p,
        eyePreference: D,
        setEyePreference: K
      }
    )
  ] });
}, gl = _l(null), cd = ({ children: e }) => {
  const [t, n] = _e(!1), [i, r] = _e(0.5), [s, o] = _e(0.5), [a, c] = _e(!1), [l, u] = _e("neutral"), f = Ne(() => {
    n((y) => !y);
  }, []), g = El(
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
      _setMood: u
    }),
    [t, f, i, s, a, l]
  );
  return /* @__PURE__ */ h.jsx(gl.Provider, { value: g, children: e });
}, ld = () => {
  const e = Sl(gl);
  if (!e)
    throw new Error("useSubliminalContext must be used within a SubliminalProvider");
  return e;
};
export {
  td as ControlMenu,
  Qh as DynamicEyeLogo,
  id as LayerDebugMenu,
  ad as Subliminal,
  ed as SubliminalEye,
  cd as SubliminalProvider,
  eh as createFaceLandmarker,
  ai as detectFace,
  od as setMediaPipeBasePath,
  $h as useSubliminal,
  ld as useSubliminalContext
};
