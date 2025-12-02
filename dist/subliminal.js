import _e, { useState as Ee, useRef as Je, useEffect as zn, useCallback as pa, createContext as _c, useMemo as Ec, useContext as Ac } from "react";
var ti = { exports: {} }, Rn = {};
var Vs;
function Mc() {
  if (Vs) return Rn;
  Vs = 1;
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
  return Rn.Fragment = t, Rn.jsx = n, Rn.jsxs = n, Rn;
}
var On = {};
var Xs;
function Tc() {
  return Xs || (Xs = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(f) {
      if (f == null) return null;
      if (typeof f == "function")
        return f.$$typeof === te ? null : f.displayName || f.name || null;
      if (typeof f == "string") return f;
      switch (f) {
        case y:
          return "Fragment";
        case L:
          return "Profiler";
        case w:
          return "StrictMode";
        case C:
          return "Suspense";
        case ee:
          return "SuspenseList";
        case de:
          return "Activity";
      }
      if (typeof f == "object")
        switch (typeof f.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), f.$$typeof) {
          case m:
            return "Portal";
          case B:
            return f.displayName || "Context";
          case N:
            return (f._context.displayName || "Context") + ".Consumer";
          case E:
            var P = f.render;
            return f = f.displayName, f || (f = P.displayName || P.name || "", f = f !== "" ? "ForwardRef(" + f + ")" : "ForwardRef"), f;
          case re:
            return P = f.displayName || null, P !== null ? P : e(f.type) || "Memo";
          case me:
            P = f._payload, f = f._init;
            try {
              return e(f(P));
            } catch {
            }
        }
      return null;
    }
    function t(f) {
      return "" + f;
    }
    function n(f) {
      try {
        t(f);
        var P = !1;
      } catch {
        P = !0;
      }
      if (P) {
        P = console;
        var U = P.error, X = typeof Symbol == "function" && Symbol.toStringTag && f[Symbol.toStringTag] || f.constructor.name || "Object";
        return U.call(
          P,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          X
        ), t(f);
      }
    }
    function i(f) {
      if (f === y) return "<>";
      if (typeof f == "object" && f !== null && f.$$typeof === me)
        return "<...>";
      try {
        var P = e(f);
        return P ? "<" + P + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function r() {
      var f = se.A;
      return f === null ? null : f.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function o(f) {
      if (ye.call(f, "key")) {
        var P = Object.getOwnPropertyDescriptor(f, "key").get;
        if (P && P.isReactWarning) return !1;
      }
      return f.key !== void 0;
    }
    function a(f, P) {
      function U() {
        _t || (_t = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          P
        ));
      }
      U.isReactWarning = !0, Object.defineProperty(f, "key", {
        get: U,
        configurable: !0
      });
    }
    function l() {
      var f = e(this.type);
      return it[f] || (it[f] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), f = this.props.ref, f !== void 0 ? f : null;
    }
    function c(f, P, U, X, z, D) {
      var M = U.ref;
      return f = {
        $$typeof: b,
        type: f,
        key: P,
        props: U,
        _owner: X
      }, (M !== void 0 ? M : null) !== null ? Object.defineProperty(f, "ref", {
        enumerable: !1,
        get: l
      }) : Object.defineProperty(f, "ref", { enumerable: !1, value: null }), f._store = {}, Object.defineProperty(f._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(f, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(f, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: z
      }), Object.defineProperty(f, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: D
      }), Object.freeze && (Object.freeze(f.props), Object.freeze(f)), f;
    }
    function u(f, P, U, X, z, D) {
      var M = P.children;
      if (M !== void 0)
        if (X)
          if (ve(M)) {
            for (X = 0; X < M.length; X++)
              h(M[X]);
            Object.freeze && Object.freeze(M);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else h(M);
      if (ye.call(P, "key")) {
        M = e(f);
        var J = Object.keys(P).filter(function(Pe) {
          return Pe !== "key";
        });
        X = 0 < J.length ? "{key: someKey, " + J.join(": ..., ") + ": ...}" : "{key: someKey}", dt[M + X] || (J = 0 < J.length ? "{" + J.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          X,
          M,
          J,
          M
        ), dt[M + X] = !0);
      }
      if (M = null, U !== void 0 && (n(U), M = "" + U), o(P) && (n(P.key), M = "" + P.key), "key" in P) {
        U = {};
        for (var oe in P)
          oe !== "key" && (U[oe] = P[oe]);
      } else U = P;
      return M && a(
        U,
        typeof f == "function" ? f.displayName || f.name || "Unknown" : f
      ), c(
        f,
        M,
        U,
        r(),
        z,
        D
      );
    }
    function h(f) {
      p(f) ? f._store && (f._store.validated = 1) : typeof f == "object" && f !== null && f.$$typeof === me && (f._payload.status === "fulfilled" ? p(f._payload.value) && f._payload.value._store && (f._payload.value._store.validated = 1) : f._store && (f._store.validated = 1));
    }
    function p(f) {
      return typeof f == "object" && f !== null && f.$$typeof === b;
    }
    var g = _e, b = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), w = Symbol.for("react.strict_mode"), L = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), B = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), te = Symbol.for("react.client.reference"), se = g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = Object.prototype.hasOwnProperty, ve = Array.isArray, Ce = console.createTask ? console.createTask : function() {
      return null;
    };
    g = {
      react_stack_bottom_frame: function(f) {
        return f();
      }
    };
    var _t, it = {}, Zt = g.react_stack_bottom_frame.bind(
      g,
      s
    )(), Bt = Ce(i(s)), dt = {};
    On.Fragment = y, On.jsx = function(f, P, U) {
      var X = 1e4 > se.recentlyCreatedOwnerStacks++;
      return u(
        f,
        P,
        U,
        !1,
        X ? Error("react-stack-top-frame") : Zt,
        X ? Ce(i(f)) : Bt
      );
    }, On.jsxs = function(f, P, U) {
      var X = 1e4 > se.recentlyCreatedOwnerStacks++;
      return u(
        f,
        P,
        U,
        !0,
        X ? Error("react-stack-top-frame") : Zt,
        X ? Ce(i(f)) : Bt
      );
    };
  })()), On;
}
var qs;
function Cc() {
  return qs || (qs = 1, process.env.NODE_ENV === "production" ? ti.exports = Mc() : ti.exports = Tc()), ti.exports;
}
var d = Cc(), cn = typeof self < "u" ? self : {};
function Ut() {
  throw Error("Invalid UTF8");
}
function $s(e, t) {
  return t = String.fromCharCode.apply(null, t), e == null ? t : e + t;
}
let ni, nr;
const Pc = typeof TextDecoder < "u";
let Lc;
const zc = typeof TextEncoder < "u";
function ga(e) {
  if (zc) e = (Lc ||= new TextEncoder()).encode(e);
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
var Gr, mi;
e: {
  for (var Ks = ["CLOSURE_FLAGS"], ir = cn, rr = 0; rr < Ks.length; rr++) if ((ir = ir[Ks[rr]]) == null) {
    mi = null;
    break e;
  }
  mi = ir;
}
var Yn, Js = mi && mi[610401301];
Gr = Js != null && Js;
const Zs = cn.navigator;
function yr(e) {
  return !!Gr && !!Yn && Yn.brands.some((({ brand: t }) => t && t.indexOf(e) != -1));
}
function We(e) {
  var t;
  return (t = cn.navigator) && (t = t.userAgent) || (t = ""), t.indexOf(e) != -1;
}
function Mt() {
  return !!Gr && !!Yn && Yn.brands.length > 0;
}
function sr() {
  return Mt() ? yr("Chromium") : (We("Chrome") || We("CriOS")) && !(!Mt() && We("Edge")) || We("Silk");
}
function Ei(e) {
  return Ei[" "](e), e;
}
Yn = Zs && Zs.userAgentData || null, Ei[" "] = function() {
};
var Rc = !Mt() && (We("Trident") || We("MSIE"));
!We("Android") || sr(), sr(), We("Safari") && (sr() || !Mt() && We("Coast") || !Mt() && We("Opera") || !Mt() && We("Edge") || (Mt() ? yr("Microsoft Edge") : We("Edg/")) || Mt() && yr("Opera"));
var ma = {}, In = null;
function Oc(e) {
  const t = e.length;
  let n = 3 * t / 4;
  n % 3 ? n = Math.floor(n) : "=.".indexOf(e[t - 1]) != -1 && (n = "=.".indexOf(e[t - 2]) != -1 ? n - 2 : n - 1);
  const i = new Uint8Array(n);
  let r = 0;
  return (function(s, o) {
    function a(c) {
      for (; l < s.length; ) {
        const u = s.charAt(l++), h = In[u];
        if (h != null) return h;
        if (!/^[\s\xa0]*$/.test(u)) throw Error("Unknown base64 encoding at char: " + u);
      }
      return c;
    }
    ya();
    let l = 0;
    for (; ; ) {
      const c = a(-1), u = a(0), h = a(64), p = a(64);
      if (p === 64 && c === -1) break;
      o(c << 2 | u >> 4), h != 64 && (o(u << 4 & 240 | h >> 2), p != 64 && o(h << 6 & 192 | p));
    }
  })(e, (function(s) {
    i[r++] = s;
  })), r !== n ? i.subarray(0, r) : i;
}
function ya() {
  if (!In) {
    In = {};
    var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), t = ["+/=", "+/", "-_=", "-_.", "-_"];
    for (let n = 0; n < 5; n++) {
      const i = e.concat(t[n].split(""));
      ma[n] = i;
      for (let r = 0; r < i.length; r++) {
        const s = i[r];
        In[s] === void 0 && (In[s] = r);
      }
    }
  }
}
var ba = typeof Uint8Array < "u", va = !Rc && typeof btoa == "function";
function Qs(e) {
  if (!va) {
    var t;
    t === void 0 && (t = 0), ya(), t = ma[t];
    var n = Array(Math.floor(e.length / 3)), i = t[64] || "";
    let l = 0, c = 0;
    for (; l < e.length - 2; l += 3) {
      var r = e[l], s = e[l + 1], o = e[l + 2], a = t[r >> 2];
      r = t[(3 & r) << 4 | s >> 4], s = t[(15 & s) << 2 | o >> 6], o = t[63 & o], n[c++] = a + r + s + o;
    }
    switch (a = 0, o = i, e.length - l) {
      case 2:
        o = t[(15 & (a = e[l + 1])) << 2] || i;
      case 1:
        e = e[l], n[c] = t[e >> 2] + t[(3 & e) << 4 | a >> 4] + o + i;
    }
    return n.join("");
  }
  for (t = "", n = 0, i = e.length - 10240; n < i; ) t += String.fromCharCode.apply(null, e.subarray(n, n += 10240));
  return t += String.fromCharCode.apply(null, n ? e.subarray(n) : e), btoa(t);
}
const eo = /[-_.]/g, Dc = { "-": "+", _: "/", ".": "=" };
function Fc(e) {
  return Dc[e] || "";
}
function wa(e) {
  if (!va) return Oc(e);
  eo.test(e) && (e = e.replace(eo, Fc)), e = atob(e);
  const t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
  return t;
}
function Xt(e) {
  return ba && e != null && e instanceof Uint8Array;
}
var un = {};
function qt() {
  return Ic ||= new bt(null, un);
}
function Ur(e) {
  xa(un);
  var t = e.g;
  return (t = t == null || Xt(t) ? t : typeof t == "string" ? wa(t) : null) == null ? t : e.g = t;
}
var bt = class {
  h() {
    return new Uint8Array(Ur(this) || 0);
  }
  constructor(e, t) {
    if (xa(t), this.g = e, e != null && e.length === 0) throw Error("ByteString should be constructed with non-empty values");
  }
};
let Ic, Nc;
function xa(e) {
  if (e !== un) throw Error("illegal external caller");
}
function ka(e, t) {
  e.__closure__error__context__984382 || (e.__closure__error__context__984382 = {}), e.__closure__error__context__984382.severity = t;
}
function br(e) {
  return ka(e = Error(e), "warning"), e;
}
function Hr(e) {
  if (e != null) {
    var t = Nc ??= {}, n = t[e] || 0;
    n >= 5 || (t[e] = n + 1, ka(e = Error(), "incident"), (function(i) {
      cn.setTimeout((() => {
        throw i;
      }), 0);
    })(e));
  }
}
var Ai = typeof Symbol == "function" && typeof Symbol() == "symbol";
function wn(e, t, n = !1) {
  return typeof Symbol == "function" && typeof Symbol() == "symbol" ? n && Symbol.for && e ? Symbol.for(e) : e != null ? Symbol(e) : Symbol() : t;
}
var Bc = wn("jas", void 0, !0), to = wn(void 0, "0di"), Dn = wn(void 0, "1oa"), hn = wn(void 0, Symbol()), jc = wn(void 0, "0actk"), Sa = wn(void 0, "8utk");
const _ = Ai ? Bc : "Ea", _a = { Ea: { value: 0, configurable: !0, writable: !0, enumerable: !1 } }, Ea = Object.defineProperties;
function Mi(e, t) {
  Ai || _ in e || Ea(e, _a), e[_] |= t;
}
function ce(e, t) {
  Ai || _ in e || Ea(e, _a), e[_] = t;
}
function xn(e) {
  return Mi(e, 34), e;
}
function Gc(e, t) {
  ce(t, -15615 & (0 | e));
}
function vr(e, t) {
  ce(t, -15581 & (34 | e));
}
function Ti() {
  return typeof BigInt == "function";
}
function Ae(e) {
  return Array.prototype.slice.call(e);
}
var Yr, Jn = {};
function Ci(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e) && e.constructor === Object;
}
function Wr(e, t) {
  if (e != null) {
    if (typeof e == "string") e = e ? new bt(e, un) : qt();
    else if (e.constructor !== bt) if (Xt(e)) e = e.length ? new bt(new Uint8Array(e), un) : qt();
    else {
      if (!t) throw Error();
      e = void 0;
    }
  }
  return e;
}
const no = [];
function Dt(e) {
  if (2 & e) throw Error();
}
ce(no, 55), Yr = Object.freeze(no);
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
function Vr(e) {
  return hn ? e[hn] : void 0;
}
var Uc = Object.freeze({});
function Pi(e) {
  return e.Na = !0, e;
}
var Hc = Pi(((e) => typeof e == "number")), ro = Pi(((e) => typeof e == "string")), Yc = Pi(((e) => typeof e == "boolean")), Li = typeof cn.BigInt == "function" && typeof cn.BigInt(0) == "bigint";
function Ct(e) {
  var t = e;
  if (ro(t)) {
    if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t)) throw Error(String(t));
  } else if (Hc(t) && !Number.isSafeInteger(t)) throw Error(String(t));
  return Li ? BigInt(e) : e = Yc(e) ? e ? "1" : "0" : ro(e) ? e.trim() || "0" : String(e);
}
var wr = Pi(((e) => Li ? e >= Vc && e <= qc : e[0] === "-" ? so(e, Wc) : so(e, Xc)));
const Wc = Number.MIN_SAFE_INTEGER.toString(), Vc = Li ? BigInt(Number.MIN_SAFE_INTEGER) : void 0, Xc = Number.MAX_SAFE_INTEGER.toString(), qc = Li ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
function so(e, t) {
  if (e.length > t.length) return !1;
  if (e.length < t.length || e === t) return !0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = t[n];
    if (i > r) return !1;
    if (i < r) return !0;
  }
}
const $c = typeof Uint8Array.prototype.slice == "function";
let Aa, H = 0, ne = 0;
function oo(e) {
  const t = e >>> 0;
  H = t, ne = (e - t) / 4294967296 >>> 0;
}
function $t(e) {
  if (e < 0) {
    oo(-e);
    const [t, n] = Kr(H, ne);
    H = t >>> 0, ne = n >>> 0;
  } else oo(e);
}
function Xr(e) {
  const t = Aa ||= new DataView(new ArrayBuffer(8));
  t.setFloat32(0, +e, !0), ne = 0, H = t.getUint32(0, !0);
}
function qr(e, t) {
  const n = 4294967296 * t + (e >>> 0);
  return Number.isSafeInteger(n) ? n : Wn(e, t);
}
function $r(e, t) {
  const n = 2147483648 & t;
  return n && (t = ~t >>> 0, (e = 1 + ~e >>> 0) == 0 && (t = t + 1 >>> 0)), typeof (e = qr(e, t)) == "number" ? n ? -e : e : n ? "-" + e : e;
}
function Wn(e, t) {
  if (e >>>= 0, (t >>>= 0) <= 2097151) var n = "" + (4294967296 * t + e);
  else Ti() ? n = "" + (BigInt(t) << BigInt(32) | BigInt(e)) : (e = (16777215 & e) + 6777216 * (n = 16777215 & (e >>> 24 | t << 8)) + 6710656 * (t = t >> 16 & 65535), n += 8147497 * t, t *= 2, e >= 1e7 && (n += e / 1e7 >>> 0, e %= 1e7), n >= 1e7 && (t += n / 1e7 >>> 0, n %= 1e7), n = t + ao(n) + ao(e));
  return n;
}
function ao(e) {
  return e = String(e), "0000000".slice(e.length) + e;
}
function Ma() {
  var e = H, t = ne;
  if (2147483648 & t) if (Ti()) e = "" + (BigInt(0 | t) << BigInt(32) | BigInt(e >>> 0));
  else {
    const [n, i] = Kr(e, t);
    e = "-" + Wn(n, i);
  }
  else e = Wn(e, t);
  return e;
}
function zi(e) {
  if (e.length < 16) $t(Number(e));
  else if (Ti()) e = BigInt(e), H = Number(e & BigInt(4294967295)) >>> 0, ne = Number(e >> BigInt(32) & BigInt(4294967295));
  else {
    const t = +(e[0] === "-");
    ne = H = 0;
    const n = e.length;
    for (let i = t, r = (n - t) % 6 + t; r <= n; i = r, r += 6) {
      const s = Number(e.slice(i, r));
      ne *= 1e6, H = 1e6 * H + s, H >= 4294967296 && (ne += Math.trunc(H / 4294967296), ne >>>= 0, H >>>= 0);
    }
    if (t) {
      const [i, r] = Kr(H, ne);
      H = i, ne = r;
    }
  }
}
function Kr(e, t) {
  return t = ~t, e ? e = 1 + ~e : t += 1, [e, t];
}
const Vn = typeof BigInt == "function" ? BigInt.asIntN : void 0, Kc = typeof BigInt == "function" ? BigInt.asUintN : void 0, Pt = Number.isSafeInteger, Ri = Number.isFinite, dn = Math.trunc, Jc = Ct(0);
function Ft(e) {
  return e == null || typeof e == "number" ? e : e === "NaN" || e === "Infinity" || e === "-Infinity" ? Number(e) : void 0;
}
function Ta(e) {
  return e == null || typeof e == "boolean" ? e : typeof e == "number" ? !!e : void 0;
}
const Zc = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
function Xn(e) {
  switch (typeof e) {
    case "bigint":
      return !0;
    case "number":
      return Ri(e);
    case "string":
      return Zc.test(e);
    default:
      return !1;
  }
}
function kn(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Ri(e) ? 0 | e : void 0;
}
function Ca(e) {
  if (e == null) return e;
  if (typeof e == "string" && e) e = +e;
  else if (typeof e != "number") return;
  return Ri(e) ? e >>> 0 : void 0;
}
function lo(e) {
  if (e[0] === "-") return !1;
  const t = e.length;
  return t < 20 || t === 20 && Number(e.substring(0, 6)) < 184467;
}
function Pa(e) {
  const t = e.length;
  return e[0] === "-" ? t < 20 || t === 20 && Number(e.substring(0, 7)) > -922337 : t < 19 || t === 19 && Number(e.substring(0, 6)) < 922337;
}
function La(e) {
  return Pa(e) ? e : (zi(e), Ma());
}
function Jr(e) {
  return e = dn(e), Pt(e) || ($t(e), e = $r(H, ne)), e;
}
function za(e) {
  var t = dn(Number(e));
  return Pt(t) ? String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), La(e));
}
function co(e) {
  var t = dn(Number(e));
  return Pt(t) ? Ct(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), Ti() ? Ct(Vn(64, BigInt(e))) : Ct(La(e)));
}
function uo(e) {
  if (Pt(e)) e = Ct(Jr(e));
  else {
    if (e = dn(e), Pt(e)) e = String(e);
    else {
      const t = String(e);
      Pa(t) ? e = t : ($t(e), e = Ma());
    }
    e = Ct(e);
  }
  return e;
}
function xr(e) {
  return e == null ? e : typeof e == "bigint" ? (wr(e) ? e = Number(e) : (e = Vn(64, e), e = wr(e) ? Number(e) : String(e)), e) : Xn(e) ? typeof e == "number" ? Jr(e) : za(e) : void 0;
}
function Qc(e) {
  if (e == null) return e;
  var t = typeof e;
  if (t === "bigint") return String(Kc(64, e));
  if (Xn(e)) {
    if (t === "string") return t = dn(Number(e)), Pt(t) && t >= 0 ? e = String(t) : ((t = e.indexOf(".")) !== -1 && (e = e.substring(0, t)), lo(e) || (zi(e), e = Wn(H, ne))), e;
    if (t === "number") return (e = dn(e)) >= 0 && Pt(e) ? e : (function(n) {
      if (n < 0) {
        $t(n);
        var i = Wn(H, ne);
        return n = Number(i), Pt(n) ? n : i;
      }
      return lo(i = String(n)) ? i : ($t(n), qr(H, ne));
    })(e);
  }
}
function Ra(e) {
  if (typeof e != "string") throw Error();
  return e;
}
function Sn(e) {
  if (e != null && typeof e != "string") throw Error();
  return e;
}
function fn(e) {
  return e == null || typeof e == "string" ? e : void 0;
}
function Zr(e, t, n, i) {
  if (e != null && typeof e == "object" && e.W === Jn) return e;
  if (!Array.isArray(e)) return n ? 2 & i ? ((e = t[to]) || (xn((e = new t()).u), e = t[to] = e), t = e) : t = new t() : t = void 0, t;
  let r = n = 0 | e[_];
  return r === 0 && (r |= 32 & i), r |= 2 & i, r !== n && ce(e, r), new t(e);
}
function eu(e, t, n) {
  if (t) e: {
    if (!Xn(t = e)) throw br("int64");
    switch (typeof t) {
      case "string":
        t = co(t);
        break e;
      case "bigint":
        t = Ct(Vn(64, t));
        break e;
      default:
        t = uo(t);
    }
  }
  else e = typeof (t = e), t = t == null ? t : e === "bigint" ? Ct(Vn(64, t)) : Xn(t) ? e === "string" ? co(t) : uo(t) : void 0;
  return (e = t) == null ? n ? Jc : void 0 : e;
}
function tu(e) {
  return e;
}
const nu = {};
let iu = (function() {
  try {
    return Ei(new class extends Map {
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
const ru = iu ? (Object.setPrototypeOf(or.prototype, Map.prototype), Object.defineProperties(or.prototype, { size: { value: 0, configurable: !0, enumerable: !0, writable: !0 } }), or) : class extends Map {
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
var ct = class extends ru {
  constructor(e, t, n = ho, i = ho) {
    super();
    let r = 0 | e[_];
    r |= 64, ce(e, r), this.M = r, this.I = t, this.S = n, this.X = this.I ? su : i;
    for (let s = 0; s < e.length; s++) {
      const o = e[s], a = n(o[0], !1, !0);
      let l = o[1];
      t ? l === void 0 && (l = null) : l = i(o[1], !1, !0, void 0, void 0, r), super.set(a, l);
    }
  }
  La() {
    var e = uu;
    if (this.size !== 0) return Array.from(super.entries(), ((t) => (t[0] = e(t[0]), t[1] = e(t[1]), t)));
  }
  da(e = ou) {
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
      e = new io(e, au, this);
    } else e = super.entries();
    return e;
  }
  values() {
    if (this.I) {
      var e = super.keys();
      e = new io(e, ct.prototype.get, this);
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
function su(e, t, n, i, r, s) {
  return e = Zr(e, i, n, s), r && (e = Fi(e)), e;
}
function ou(e) {
  return e;
}
function au(e) {
  return [e, this.get(e)];
}
let lu, Oa, Da, cu;
function fo() {
  return lu ||= new ct(xn([]), void 0, void 0, void 0, nu);
}
function kr(e, t, n, i, r) {
  if (e != null) {
    if (Array.isArray(e)) {
      const s = 0 | e[_];
      return e.length === 0 && 1 & s ? void 0 : r && 2 & s ? e : Oi(e, t, n, i !== void 0, r);
    }
    return t(e, i);
  }
}
function Oi(e, t, n, i, r) {
  const s = i || n ? 0 | e[_] : 0, o = i ? !!(32 & s) : void 0;
  let a = 0;
  const l = (i = Ae(e)).length;
  for (let b = 0; b < l; b++) {
    var c = i[b];
    if (b === l - 1 && Ci(c)) {
      var u = t, h = n, p = o, g = r;
      let m;
      for (let y in c) {
        const w = kr(c[y], u, h, p, g);
        w != null && ((m ??= {})[y] = w);
      }
      c = m;
    } else c = kr(i[b], t, n, o, r);
    i[b] = c, c != null && (a = b + 1);
  }
  return a < l && (i.length = a), n && ((e = Vr(e)) && (i[hn] = Ae(e)), n(s, i)), i;
}
function uu(e) {
  return kr(e, Qr, void 0, void 0, !1);
}
function Qr(e) {
  switch (typeof e) {
    case "number":
      return Number.isFinite(e) ? e : "" + e;
    case "bigint":
      return wr(e) ? Number(e) : "" + e;
    case "boolean":
      return e ? 1 : 0;
    case "object":
      if (Xt(e)) return Xt(e) && Hr(Sa), Qs(e);
      if (e.W === Jn) return Fa(e);
      if (e instanceof bt) {
        const t = e.g;
        return t == null ? "" : typeof t == "string" ? t : e.g = Qs(t);
      }
      return e instanceof ct ? e.La() : void 0;
  }
  return e;
}
function Fa(e) {
  var t = e.u;
  e = Oi(t, Qr, void 0, void 0, !1);
  var n = 0 | t[_];
  if ((t = e.length) && !(512 & n)) {
    var i = e[t - 1], r = !1;
    Ci(i) ? (t--, r = !0) : i = void 0;
    var s = t - (n = 512 & n ? 0 : -1), o = (Oa ?? tu)(s, n, e, i);
    if (i && (e[t] = void 0), s < o && i) {
      for (var a in s = !0, i) {
        const l = +a;
        l <= o ? (e[r = l + n] = i[a], t = Math.max(r + 1, t), r = !1, delete i[a]) : s = !1;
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
function Lt(e, t, n) {
  return e = Ia(e, t[0], t[1], n ? 1 : 2), t !== Da && n && Mi(e, 8192), e;
}
function Ia(e, t, n, i) {
  if (e == null) {
    var r = 96;
    n ? (e = [n], r |= 512) : e = [], t && (r = -16760833 & r | (1023 & t) << 14);
  } else {
    if (!Array.isArray(e)) throw Error("narr");
    if (8192 & (r = 0 | e[_]) || !(64 & r) || 2 & r || Hr(jc), 1024 & r) throw Error("farr");
    if (64 & r) return e;
    if (i === 1 || i === 2 || (r |= 64), n && (r |= 512, n !== e[0])) throw Error("mid");
    e: {
      var s = (n = e).length;
      if (s) {
        var o = s - 1;
        if (Ci(i = n[o])) {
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
  return ce(e, r), e;
}
function Sr(e, t, n = vr) {
  if (e != null) {
    if (ba && e instanceof Uint8Array) return t ? e : new Uint8Array(e);
    if (Array.isArray(e)) {
      var i = 0 | e[_];
      return 2 & i ? e : (t &&= i === 0 || !!(32 & i) && !(64 & i || !(16 & i)), t ? (ce(e, 34 | i), 4 & i && Object.freeze(e), e) : Oi(e, Sr, 4 & i ? vr : n, !0, !0));
    }
    return e.W === Jn ? e = 2 & (i = 0 | (n = e.u)[_]) ? e : new e.constructor(Di(n, i, !0)) : e instanceof ct && !(2 & e.M) && (n = xn(e.da(Sr)), e = new ct(n, e.I, e.S, e.X)), e;
  }
}
function Di(e, t, n) {
  const i = n || 2 & t ? vr : Gc, r = !!(32 & t);
  return e = (function(s, o, a) {
    const l = Ae(s);
    var c = l.length;
    const u = 256 & o ? l[c - 1] : void 0;
    for (c += u ? -1 : 0, o = 512 & o ? 1 : 0; o < c; o++) l[o] = a(l[o]);
    if (u) {
      o = l[o] = {};
      for (const h in u) o[h] = a(u[h]);
    }
    return (s = Vr(s)) && (l[hn] = Ae(s)), l;
  })(e, t, ((s) => Sr(s, r, i))), Mi(e, 32 | (n ? 2 : 0)), e;
}
function Fi(e) {
  const t = e.u, n = 0 | t[_];
  return 2 & n ? new e.constructor(Di(t, n, !1)) : e;
}
function pn(e, t) {
  return St(e = e.u, 0 | e[_], t);
}
function St(e, t, n) {
  if (n === -1) return null;
  const i = n + (512 & t ? 0 : -1), r = e.length - 1;
  return i >= r && 256 & t ? e[r][n] : i <= r ? e[i] : void 0;
}
function Y(e, t, n) {
  const i = e.u;
  let r = 0 | i[_];
  return Dt(r), Q(i, r, t, n), e;
}
function Q(e, t, n, i) {
  const r = 512 & t ? 0 : -1, s = n + r;
  var o = e.length - 1;
  return s >= o && 256 & t ? (e[o][n] = i, t) : s <= o ? (e[s] = i, t) : (i !== void 0 && (n >= (o = t >> 14 & 1023 || 536870912) ? i != null && (e[o + r] = { [n]: i }, ce(e, t |= 256)) : e[s] = i), t);
}
function ci(e, t) {
  let n = 0 | (e = e.u)[_];
  const i = St(e, n, t), r = Ft(i);
  return r != null && r !== i && Q(e, n, t, r), r;
}
function Na(e) {
  let t = 0 | (e = e.u)[_];
  const n = St(e, t, 1), i = Wr(n, !0);
  return i != null && i !== n && Q(e, t, 1, i), i;
}
function Yt() {
  return Uc === void 0 ? 2 : 4;
}
function Wt(e, t, n, i, r) {
  const s = e.u, o = 2 & (e = 0 | s[_]) ? 1 : i;
  r = !!r;
  let a = 0 | (i = es(s, e, t))[_];
  if (!(4 & a)) {
    4 & a && (i = Ae(i), a = vt(a, e), e = Q(s, e, t, i));
    let l = 0, c = 0;
    for (; l < i.length; l++) {
      const u = n(i[l]);
      u != null && (i[c++] = u);
    }
    c < l && (i.length = c), a = ts(a, e), n = -2049 & (20 | a), a = n &= -4097, ce(i, a), 2 & a && Object.freeze(i);
  }
  return o === 1 || o === 4 && 32 & a ? yt(a) || (r = a, a |= 2, a !== r && ce(i, a), Object.freeze(i)) : (o === 2 && yt(a) && (i = Ae(i), a = vt(a, e), a = zt(a, e, r), ce(i, a), e = Q(s, e, t, i)), yt(a) || (t = a, a = zt(a, e, r), a !== t && ce(i, a))), i;
}
function es(e, t, n) {
  return e = St(e, t, n), Array.isArray(e) ? e : Yr;
}
function ts(e, t) {
  return e === 0 && (e = vt(e, t)), 1 | e;
}
function yt(e) {
  return !!(2 & e) && !!(4 & e) || !!(1024 & e);
}
function Ba(e) {
  e = Ae(e);
  for (let t = 0; t < e.length; t++) {
    const n = e[t] = Ae(e[t]);
    Array.isArray(n[1]) && (n[1] = xn(n[1]));
  }
  return e;
}
function _r(e, t, n, i) {
  let r = 0 | (e = e.u)[_];
  Dt(r), Q(e, r, t, (i === "0" ? Number(n) === 0 : n === i) ? void 0 : n);
}
function _n(e, t, n, i) {
  Dt(t);
  let r = es(e, t, n);
  const s = r !== Yr;
  if (64 & t || !(8192 & t) || !s) {
    const o = s ? 0 | r[_] : 0;
    let a = o;
    (!s || 2 & a || yt(a) || 4 & a && !(32 & a)) && (r = Ae(r), a = vt(a, t), t = Q(e, t, n, r)), a = -13 & ts(a, t), a = zt(i ? -17 & a : 16 | a, t, !0), a !== o && ce(r, a);
  }
  return r;
}
function lr(e, t) {
  var n = Ml;
  return is(ns(e = e.u), e, 0 | e[_], n) === t ? t : -1;
}
function ns(e) {
  if (Ai) return e[Dn] ?? (e[Dn] = /* @__PURE__ */ new Map());
  if (Dn in e) return e[Dn];
  const t = /* @__PURE__ */ new Map();
  return Object.defineProperty(e, Dn, { value: t }), t;
}
function ja(e, t, n, i) {
  const r = ns(e), s = is(r, e, t, n);
  return s !== i && (s && (t = Q(e, t, s)), r.set(n, i)), t;
}
function is(e, t, n, i) {
  let r = e.get(i);
  if (r != null) return r;
  r = 0;
  for (let s = 0; s < i.length; s++) {
    const o = i[s];
    St(t, n, o) != null && (r !== 0 && (n = Q(t, n, r)), r = o);
  }
  return e.set(i, r), r;
}
function rs(e, t, n) {
  let i = 0 | e[_];
  const r = St(e, i, n);
  let s;
  if (r != null && r.W === Jn) return (t = Fi(r)) !== r && Q(e, i, n, t), t.u;
  if (Array.isArray(r)) {
    const o = 0 | r[_];
    s = 2 & o ? Lt(Di(r, o, !1), t, !0) : 64 & o ? r : Lt(s, t, !0);
  } else s = Lt(void 0, t, !0);
  return s !== r && Q(e, i, n, s), s;
}
function Ga(e, t, n) {
  let i = 0 | (e = e.u)[_];
  const r = St(e, i, n);
  return (t = Zr(r, t, !1, i)) !== r && t != null && Q(e, i, n, t), t;
}
function F(e, t, n) {
  if ((t = Ga(e, t, n)) == null) return t;
  let i = 0 | (e = e.u)[_];
  if (!(2 & i)) {
    const r = Fi(t);
    r !== t && Q(e, i, n, t = r);
  }
  return t;
}
function Ua(e, t, n, i, r, s, o) {
  e = e.u;
  var a = !!(2 & t);
  const l = a ? 1 : r;
  s = !!s, o &&= !a;
  var c = 0 | (r = es(e, t, i))[_];
  if (!(a = !!(4 & c))) {
    var u = r, h = t;
    const p = !!(2 & (c = ts(c, t)));
    p && (h |= 2);
    let g = !p, b = !0, m = 0, y = 0;
    for (; m < u.length; m++) {
      const w = Zr(u[m], n, !1, h);
      if (w instanceof n) {
        if (!p) {
          const L = !!(2 & (0 | w.u[_]));
          g &&= !L, b &&= L;
        }
        u[y++] = w;
      }
    }
    y < m && (u.length = y), c |= 4, c = b ? 16 | c : -17 & c, ce(u, c = g ? 8 | c : -9 & c), p && Object.freeze(u);
  }
  if (o && !(8 & c || !r.length && (l === 1 || l === 4 && 32 & c))) {
    for (yt(c) && (r = Ae(r), c = vt(c, t), t = Q(e, t, i, r)), n = r, o = c, u = 0; u < n.length; u++) (c = n[u]) !== (h = Fi(c)) && (n[u] = h);
    o |= 8, ce(n, o = n.length ? -17 & o : 16 | o), c = o;
  }
  return l === 1 || l === 4 && 32 & c ? yt(c) || (t = c, (c |= !r.length || 16 & c && (!a || 32 & c) ? 2 : 1024) !== t && ce(r, c), Object.freeze(r)) : (l === 2 && yt(c) && (ce(r = Ae(r), c = zt(c = vt(c, t), t, s)), t = Q(e, t, i, r)), yt(c) || (i = c, (c = zt(c, t, s)) !== i && ce(r, c))), r;
}
function xt(e, t, n) {
  const i = 0 | e.u[_];
  return Ua(e, i, t, n, Yt(), !1, !(2 & i));
}
function A(e, t, n, i) {
  return i == null && (i = void 0), Y(e, n, i);
}
function Bn(e, t, n, i) {
  i == null && (i = void 0);
  e: {
    let r = 0 | (e = e.u)[_];
    if (Dt(r), i == null) {
      const s = ns(e);
      if (is(s, e, r, n) !== t) break e;
      s.set(n, 0);
    } else r = ja(e, r, n, t);
    Q(e, r, t, i);
  }
}
function vt(e, t) {
  return -1025 & (e = 32 | (2 & t ? 2 | e : -3 & e));
}
function zt(e, t, n) {
  return 32 & t && n || (e &= -33), e;
}
function Ii(e, t, n) {
  Dt(0 | e.u[_]), Wt(e, t, fn, 2, !0).push(Ra(n));
}
function yi(e, t, n, i) {
  const r = 0 | e.u[_];
  Dt(r), e = Ua(e, r, n, t, 2, !0), i = i ?? new n(), e.push(i), e[_] = 2 & (0 | i.u[_]) ? -9 & e[_] : -17 & e[_];
}
function Ve(e, t) {
  return kn(pn(e, t));
}
function Xe(e, t) {
  return fn(pn(e, t));
}
function ae(e, t) {
  return ci(e, t) ?? 0;
}
function qn(e, t, n) {
  if (n != null && typeof n != "boolean") throw e = typeof n, Error(`Expected boolean but got ${e != "object" ? e : n ? Array.isArray(n) ? "array" : e : "null"}: ${n}`);
  Y(e, t, n);
}
function ut(e, t, n) {
  if (n != null) {
    if (typeof n != "number" || !Ri(n)) throw br("int32");
    n |= 0;
  }
  Y(e, t, n);
}
function k(e, t, n) {
  if (n != null && typeof n != "number") throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);
  Y(e, t, n);
}
function bi(e, t, n) {
  {
    const o = e.u;
    let a = 0 | o[_];
    if (Dt(a), n == null) Q(o, a, t);
    else {
      var i = e = 0 | n[_], r = yt(e), s = r || Object.isFrozen(n);
      for (r || (e = 0), s || (n = Ae(n), i = 0, e = zt(e = vt(e, a), a, !0), s = !1), e |= 21, r = 0; r < n.length; r++) {
        const l = n[r], c = Ra(l);
        Object.is(l, c) || (s && (n = Ae(n), i = 0, e = zt(e = vt(e, a), a, !0), s = !1), n[r] = c);
      }
      e !== i && (s && (n = Ae(n), e = zt(e = vt(e, a), a, !0)), ce(n, e)), Q(o, a, t, n);
    }
  }
}
function Ha(e, t) {
  return Error(`Invalid wire type: ${e} (at position ${t})`);
}
function ss() {
  return Error("Failed to read varint, encoding is invalid.");
}
function Ya(e, t) {
  return Error(`Tried to read past the end of the data ${t} > ${e}`);
}
function os(e) {
  if (typeof e == "string") return { buffer: wa(e), O: !1 };
  if (Array.isArray(e)) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === Uint8Array) return { buffer: e, O: !1 };
  if (e.constructor === ArrayBuffer) return { buffer: new Uint8Array(e), O: !1 };
  if (e.constructor === bt) return { buffer: Ur(e) || new Uint8Array(0), O: !0 };
  if (e instanceof Uint8Array) return { buffer: new Uint8Array(e.buffer, e.byteOffset, e.byteLength), O: !1 };
  throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
}
function as(e, t) {
  let n, i = 0, r = 0, s = 0;
  const o = e.h;
  let a = e.g;
  do
    n = o[a++], i |= (127 & n) << s, s += 7;
  while (s < 32 && 128 & n);
  for (s > 32 && (r |= (127 & n) >> 4), s = 3; s < 32 && 128 & n; s += 7) n = o[a++], r |= (127 & n) << s;
  if (Vt(e, a), n < 128) return t(i >>> 0, r >>> 0);
  throw ss();
}
function ls(e) {
  let t = 0, n = e.g;
  const i = n + 10, r = e.h;
  for (; n < i; ) {
    const s = r[n++];
    if (t |= s, (128 & s) == 0) return Vt(e, n), !!(127 & t);
  }
  throw ss();
}
function Rt(e) {
  const t = e.h;
  let n = e.g, i = t[n++], r = 127 & i;
  if (128 & i && (i = t[n++], r |= (127 & i) << 7, 128 & i && (i = t[n++], r |= (127 & i) << 14, 128 & i && (i = t[n++], r |= (127 & i) << 21, 128 & i && (i = t[n++], r |= i << 28, 128 & i && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++] && 128 & t[n++]))))) throw ss();
  return Vt(e, n), r;
}
function kt(e) {
  return Rt(e) >>> 0;
}
function Er(e) {
  var t = e.h;
  const n = e.g, i = t[n], r = t[n + 1], s = t[n + 2];
  return t = t[n + 3], Vt(e, e.g + 4), (i << 0 | r << 8 | s << 16 | t << 24) >>> 0;
}
function Ar(e) {
  var t = Er(e);
  e = 2 * (t >> 31) + 1;
  const n = t >>> 23 & 255;
  return t &= 8388607, n == 255 ? t ? NaN : e * (1 / 0) : n == 0 ? 1401298464324817e-60 * e * t : e * Math.pow(2, n - 150) * (t + 8388608);
}
function hu(e) {
  return Rt(e);
}
function cr(e, t, { aa: n = !1 } = {}) {
  e.aa = n, t && (t = os(t), e.h = t.buffer, e.m = t.O, e.j = 0, e.l = e.h.length, e.g = e.j);
}
function Vt(e, t) {
  if (e.g = t, t > e.l) throw Ya(e.l, t);
}
function Wa(e, t) {
  if (t < 0) throw Error(`Tried to read a negative byte length: ${t}`);
  const n = e.g, i = n + t;
  if (i > e.l) throw Ya(t, e.l - n);
  return e.g = i, n;
}
function Va(e, t) {
  if (t == 0) return qt();
  var n = Wa(e, t);
  return e.aa && e.m ? n = e.h.subarray(n, n + t) : (e = e.h, n = n === (t = n + t) ? new Uint8Array(0) : $c ? e.slice(n, t) : new Uint8Array(e.subarray(n, t))), n.length == 0 ? qt() : new bt(n, un);
}
ct.prototype.toJSON = void 0;
var po = [];
function Xa(e) {
  var t = e.g;
  if (t.g == t.l) return !1;
  e.l = e.g.g;
  var n = kt(e.g);
  if (t = n >>> 3, !((n &= 7) >= 0 && n <= 5)) throw Ha(n, e.l);
  if (t < 1) throw Error(`Invalid field number: ${t} (at position ${e.l})`);
  return e.m = t, e.h = n, !0;
}
function ui(e) {
  switch (e.h) {
    case 0:
      e.h != 0 ? ui(e) : ls(e.g);
      break;
    case 1:
      Vt(e = e.g, e.g + 8);
      break;
    case 2:
      if (e.h != 2) ui(e);
      else {
        var t = kt(e.g);
        Vt(e = e.g, e.g + t);
      }
      break;
    case 5:
      Vt(e = e.g, e.g + 4);
      break;
    case 3:
      for (t = e.m; ; ) {
        if (!Xa(e)) throw Error("Unmatched start-group tag: stream EOF");
        if (e.h == 4) {
          if (e.m != t) throw Error("Unmatched end-group tag");
          break;
        }
        ui(e);
      }
      break;
    default:
      throw Ha(e.h, e.l);
  }
}
function Zn(e, t, n) {
  const i = e.g.l, r = kt(e.g), s = e.g.g + r;
  let o = s - i;
  if (o <= 0 && (e.g.l = s, n(t, e, void 0, void 0, void 0), o = s - e.g.g), o) throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r - o} bytes, either the data ended unexpectedly or the message misreported its own length`);
  return e.g.g = s, e.g.l = i, t;
}
function cs(e) {
  var t = kt(e.g), n = Wa(e = e.g, t);
  if (e = e.h, Pc) {
    var i, r = e;
    (i = nr) || (i = nr = new TextDecoder("utf-8", { fatal: !0 })), t = n + t, r = n === 0 && t === r.length ? r : r.subarray(n, t);
    try {
      var s = i.decode(r);
    } catch (a) {
      if (ni === void 0) {
        try {
          i.decode(new Uint8Array([128]));
        } catch {
        }
        try {
          i.decode(new Uint8Array([97])), ni = !0;
        } catch {
          ni = !1;
        }
      }
      throw !ni && (nr = void 0), a;
    }
  } else {
    t = (s = n) + t, n = [];
    let a, l = null;
    for (; s < t; ) {
      var o = e[s++];
      o < 128 ? n.push(o) : o < 224 ? s >= t ? Ut() : (a = e[s++], o < 194 || (192 & a) != 128 ? (s--, Ut()) : n.push((31 & o) << 6 | 63 & a)) : o < 240 ? s >= t - 1 ? Ut() : (a = e[s++], (192 & a) != 128 || o === 224 && a < 160 || o === 237 && a >= 160 || (192 & (i = e[s++])) != 128 ? (s--, Ut()) : n.push((15 & o) << 12 | (63 & a) << 6 | 63 & i)) : o <= 244 ? s >= t - 2 ? Ut() : (a = e[s++], (192 & a) != 128 || a - 144 + (o << 28) >> 30 != 0 || (192 & (i = e[s++])) != 128 || (192 & (r = e[s++])) != 128 ? (s--, Ut()) : (o = (7 & o) << 18 | (63 & a) << 12 | (63 & i) << 6 | 63 & r, o -= 65536, n.push(55296 + (o >> 10 & 1023), 56320 + (1023 & o)))) : Ut(), n.length >= 8192 && (l = $s(l, n), n.length = 0);
    }
    s = $s(l, n);
  }
  return s;
}
function qa(e) {
  const t = kt(e.g);
  return Va(e.g, t);
}
function Ni(e, t, n) {
  var i = kt(e.g);
  for (i = e.g.g + i; e.g.g < i; ) n.push(t(e.g));
}
var ii = [];
function Qe(e, t, n) {
  t.g ? t.m(e, t.g, t.h, n) : t.m(e, t.h, n);
}
var x = class {
  constructor(e, t) {
    this.u = Ia(e, t);
  }
  toJSON() {
    try {
      var e = Fa(this);
    } finally {
      Oa = void 0;
    }
    return e;
  }
  l() {
    var e = Xu;
    return e.g ? e.l(this, e.g, e.h) : e.l(this, e.h, e.defaultValue);
  }
  clone() {
    const e = this.u;
    return new this.constructor(Di(e, 0 | e[_], !1));
  }
  O() {
    return !!(2 & (0 | this.u[_]));
  }
};
function go(e) {
  return e ? /^\d+$/.test(e) ? (zi(e), new Mr(H, ne)) : null : du ||= new Mr(0, 0);
}
x.prototype.W = Jn, x.prototype.toString = function() {
  return this.u.toString();
};
var Mr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let du;
function mo(e) {
  return e ? /^-?\d+$/.test(e) ? (zi(e), new Tr(H, ne)) : null : fu ||= new Tr(0, 0);
}
var Tr = class {
  constructor(e, t) {
    this.h = e >>> 0, this.g = t >>> 0;
  }
};
let fu;
function on(e, t, n) {
  for (; n > 0 || t > 127; ) e.g.push(127 & t | 128), t = (t >>> 7 | n << 25) >>> 0, n >>>= 7;
  e.g.push(t);
}
function En(e, t) {
  for (; t > 127; ) e.g.push(127 & t | 128), t >>>= 7;
  e.g.push(t);
}
function Bi(e, t) {
  if (t >= 0) En(e, t);
  else {
    for (let n = 0; n < 9; n++) e.g.push(127 & t | 128), t >>= 7;
    e.g.push(1);
  }
}
function $n(e, t) {
  e.g.push(t >>> 0 & 255), e.g.push(t >>> 8 & 255), e.g.push(t >>> 16 & 255), e.g.push(t >>> 24 & 255);
}
function gn(e, t) {
  t.length !== 0 && (e.l.push(t), e.h += t.length);
}
function Ne(e, t, n) {
  En(e.g, 8 * t + n);
}
function us(e, t) {
  return Ne(e, t, 2), t = e.g.end(), gn(e, t), t.push(e.h), t;
}
function hs(e, t) {
  var n = t.pop();
  for (n = e.h + e.g.length() - n; n > 127; ) t.push(127 & n | 128), n >>>= 7, e.h++;
  t.push(n), e.h++;
}
function ji(e, t, n) {
  Ne(e, t, 2), En(e.g, n.length), gn(e, e.g.end()), gn(e, n);
}
function vi(e, t, n, i) {
  n != null && (t = us(e, t), i(n, e), hs(e, t));
}
function et() {
  const e = class {
    constructor() {
      throw Error();
    }
  };
  return Object.setPrototypeOf(e, e.prototype), e;
}
var ds = et(), $a = et(), fs = et(), ps = et(), Ka = et(), Ja = et(), gs = et(), Za = et(), Qa = et(), An = class {
  constructor(e, t, n) {
    this.g = e, this.h = t, e = ds, this.l = !!e && n === e || !1;
  }
};
function Gi(e, t) {
  return new An(e, t, ds);
}
function el(e, t, n, i, r) {
  vi(e, n, rl(t, i), r);
}
const pu = Gi((function(e, t, n, i, r) {
  return e.h === 2 && (Zn(e, rs(t, i, n), r), !0);
}), el), gu = Gi((function(e, t, n, i, r) {
  return e.h === 2 && (Zn(e, rs(t, i, n), r), !0);
}), el);
var Ui = Symbol(), ms = Symbol(), yo = Symbol(), bo = Symbol();
let tl, nl;
function Kt(e, t, n, i) {
  var r = i[e];
  if (r) return r;
  (r = {}).Ma = i, r.T = (function(h) {
    switch (typeof h) {
      case "boolean":
        return Da ||= [0, void 0, !0];
      case "number":
        return h > 0 ? void 0 : h === 0 ? cu ||= [0, void 0] : [-h, void 0];
      case "string":
        return [0, h];
      case "object":
        return h;
    }
  })(i[0]);
  var s = i[1];
  let o = 1;
  s && s.constructor === Object && (r.ga = s, typeof (s = i[++o]) == "function" && (r.la = !0, tl ??= s, nl ??= i[o + 1], s = i[o += 2]));
  const a = {};
  for (; s && Array.isArray(s) && s.length && typeof s[0] == "number" && s[0] > 0; ) {
    for (var l = 0; l < s.length; l++) a[s[l]] = s;
    s = i[++o];
  }
  for (l = 1; s !== void 0; ) {
    let h;
    typeof s == "number" && (l += s, s = i[++o]);
    var c = void 0;
    if (s instanceof An ? h = s : (h = pu, o--), h?.l) {
      s = i[++o], c = i;
      var u = o;
      typeof s == "function" && (s = s(), c[u] = s), c = s;
    }
    for (u = l + 1, typeof (s = i[++o]) == "number" && s < 0 && (u -= s, s = i[++o]); l < u; l++) {
      const p = a[l];
      c ? n(r, l, h, c, p) : t(r, l, h, p);
    }
  }
  return i[e] = r;
}
function il(e) {
  return Array.isArray(e) ? e[0] instanceof An ? e : [gu, e] : [e, void 0];
}
function rl(e, t) {
  return e instanceof x ? e.u : Array.isArray(e) ? Lt(e, t, !1) : void 0;
}
function ys(e, t, n, i) {
  const r = n.g;
  e[t] = i ? (s, o, a) => r(s, o, a, i) : r;
}
function bs(e, t, n, i, r) {
  const s = n.g;
  let o, a;
  e[t] = (l, c, u) => s(l, c, u, a ||= Kt(ms, ys, bs, i).T, o ||= vs(i), r);
}
function vs(e) {
  let t = e[yo];
  if (t != null) return t;
  const n = Kt(ms, ys, bs, e);
  return t = n.la ? (i, r) => tl(i, r, n) : (i, r) => {
    const s = 0 | i[_];
    for (; Xa(r) && r.h != 4; ) {
      var o = r.m, a = n[o];
      if (a == null) {
        var l = n.ga;
        l && (l = l[o]) && (l = mu(l)) != null && (a = n[o] = l);
      }
      a != null && a(r, i, o) || (o = (a = r).l, ui(a), a.fa ? a = void 0 : (l = a.g.g - o, a.g.g = o, a = Va(a.g, l)), o = i, a && ((l = o[hn]) ? l.push(a) : o[hn] = [a]));
    }
    return 8192 & s && xn(i), !0;
  }, e[yo] = t;
}
function mu(e) {
  const t = (e = il(e))[0].g;
  if (e = e[1]) {
    const n = vs(e), i = Kt(ms, ys, bs, e).T;
    return (r, s, o) => t(r, s, o, i, n);
  }
  return t;
}
function Hi(e, t, n) {
  e[t] = n.h;
}
function Yi(e, t, n, i) {
  let r, s;
  const o = n.h;
  e[t] = (a, l, c) => o(a, l, c, s ||= Kt(Ui, Hi, Yi, i).T, r ||= sl(i));
}
function sl(e) {
  let t = e[bo];
  if (!t) {
    const n = Kt(Ui, Hi, Yi, e);
    t = (i, r) => ol(i, r, n), e[bo] = t;
  }
  return t;
}
function ol(e, t, n) {
  (function(i, r, s) {
    const o = 512 & r ? 0 : -1, a = i.length, l = a + ((r = 64 & r ? 256 & r : !!a && Ci(i[a - 1])) ? -1 : 0);
    for (let c = 0; c < l; c++) s(c - o, i[c]);
    if (r) {
      i = i[a - 1];
      for (const c in i) !isNaN(c) && s(+c, i[c]);
    }
  })(e, 0 | e[_] | (n.T[1] ? 512 : 0), ((i, r) => {
    if (r != null) {
      var s = (function(o, a) {
        var l = o[a];
        if (l) return l;
        if ((l = o.ga) && (l = l[a])) {
          var c = (l = il(l))[0].h;
          if (l = l[1]) {
            const u = sl(l), h = Kt(Ui, Hi, Yi, l).T;
            l = o.la ? nl(h, u) : (p, g, b) => c(p, g, b, h, u);
          } else l = c;
          return o[a] = l;
        }
      })(n, i);
      s && s(t, r, i);
    }
  })), (e = Vr(e)) && (function(i, r) {
    gn(i, i.g.end());
    for (let s = 0; s < r.length; s++) gn(i, Ur(r[s]) || new Uint8Array(0));
  })(t, e);
}
function Mn(e, t) {
  if (Array.isArray(t)) {
    var n = 0 | t[_];
    if (4 & n) return t;
    for (var i = 0, r = 0; i < t.length; i++) {
      const s = e(t[i]);
      s != null && (t[r++] = s);
    }
    return r < i && (t.length = r), ce(t, -6145 & (5 | n)), 2 & n && Object.freeze(t), t;
  }
}
function xe(e, t, n) {
  return new An(e, t, n);
}
function Tn(e, t, n) {
  return new An(e, t, n);
}
function ke(e, t, n) {
  Q(e, 0 | e[_], t, n);
}
var yu = Gi((function(e, t, n, i, r) {
  return e.h === 2 && (e = Zn(e, Lt([void 0, void 0], i, !0), r), Dt(i = 0 | t[_]), (r = St(t, i, n)) instanceof ct ? (2 & r.M) != 0 ? ((r = r.da()).push(e), Q(t, i, n, r)) : r.Ja(e) : Array.isArray(r) ? (2 & (0 | r[_]) && Q(t, i, n, r = Ba(r)), r.push(e)) : Q(t, i, n, [e]), !0);
}), (function(e, t, n, i, r) {
  if (t instanceof ct) t.forEach(((s, o) => {
    vi(e, n, Lt([o, s], i, !1), r);
  }));
  else if (Array.isArray(t)) for (let s = 0; s < t.length; s++) {
    const o = t[s];
    Array.isArray(o) && vi(e, n, Lt(o, i, !1), r);
  }
}));
function al(e, t, n) {
  if (t = (function(i) {
    if (i == null) return i;
    const r = typeof i;
    if (r === "bigint") return String(Vn(64, i));
    if (Xn(i)) {
      if (r === "string") return za(i);
      if (r === "number") return Jr(i);
    }
  })(t), t != null && (typeof t == "string" && mo(t), t != null))
    switch (Ne(e, n, 0), typeof t) {
      case "number":
        e = e.g, $t(t), on(e, H, ne);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Tr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), on(e.g, n.h, n.g);
        break;
      default:
        n = mo(t), on(e.g, n.h, n.g);
    }
}
function ll(e, t, n) {
  (t = kn(t)) != null && t != null && (Ne(e, n, 0), Bi(e.g, t));
}
function cl(e, t, n) {
  (t = Ta(t)) != null && (Ne(e, n, 0), e.g.g.push(t ? 1 : 0));
}
function ul(e, t, n) {
  (t = fn(t)) != null && ji(e, n, ga(t));
}
function hl(e, t, n, i, r) {
  vi(e, n, rl(t, i), r);
}
function dl(e, t, n) {
  t == null || typeof t == "string" || t instanceof bt || (Xt(t) ? Xt(t) && Hr(Sa) : t = void 0), t != null && ji(e, n, os(t).buffer);
}
function fl(e, t, n) {
  return (e.h === 5 || e.h === 2) && (t = _n(t, 0 | t[_], n, !1), e.h == 2 ? Ni(e, Ar, t) : t.push(Ar(e.g)), !0);
}
var gt = xe((function(e, t, n) {
  if (e.h !== 1) return !1;
  var i = e.g;
  e = Er(i);
  const r = Er(i);
  i = 2 * (r >> 31) + 1;
  const s = r >>> 20 & 2047;
  return e = 4294967296 * (1048575 & r) + e, ke(t, n, s == 2047 ? e ? NaN : i * (1 / 0) : s == 0 ? 5e-324 * i * e : i * Math.pow(2, s - 1075) * (e + 4503599627370496)), !0;
}), (function(e, t, n) {
  (t = Ft(t)) != null && (Ne(e, n, 1), e = e.g, (n = Aa ||= new DataView(new ArrayBuffer(8))).setFloat64(0, +t, !0), H = n.getUint32(0, !0), ne = n.getUint32(4, !0), $n(e, H), $n(e, ne));
}), et()), ue = xe((function(e, t, n) {
  return e.h === 5 && (ke(t, n, Ar(e.g)), !0);
}), (function(e, t, n) {
  (t = Ft(t)) != null && (Ne(e, n, 5), e = e.g, Xr(t), $n(e, H));
}), gs), bu = Tn(fl, (function(e, t, n) {
  if ((t = Mn(Ft, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (Ne(i, r, 5), i = i.g, Xr(s), $n(i, H));
  }
}), gs), ws = Tn(fl, (function(e, t, n) {
  if ((t = Mn(Ft, t)) != null && t.length) {
    Ne(e, n, 2), En(e.g, 4 * t.length);
    for (let i = 0; i < t.length; i++) n = e.g, Xr(t[i]), $n(n, H);
  }
}), gs), Ot = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, as(e.g, $r)), !0);
}), al, Ja), ur = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, (e = as(e.g, $r)) === 0 ? void 0 : e), !0);
}), al, Ja), vu = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, as(e.g, qr)), !0);
}), (function(e, t, n) {
  if ((t = Qc(t)) != null && (typeof t == "string" && go(t), t != null))
    switch (Ne(e, n, 0), typeof t) {
      case "number":
        e = e.g, $t(t), on(e, H, ne);
        break;
      case "bigint":
        n = BigInt.asUintN(64, t), n = new Mr(Number(n & BigInt(4294967295)), Number(n >> BigInt(32))), on(e.g, n.h, n.g);
        break;
      default:
        n = go(t), on(e.g, n.h, n.g);
    }
}), et()), ie = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, Rt(e.g)), !0);
}), ll, ps), Wi = Tn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = _n(t, 0 | t[_], n, !1), e.h == 2 ? Ni(e, Rt, t) : t.push(Rt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Mn(kn, t)) != null && t.length) {
    n = us(e, n);
    for (let i = 0; i < t.length; i++) Bi(e.g, t[i]);
    hs(e, n);
  }
}), ps), rn = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, (e = Rt(e.g)) === 0 ? void 0 : e), !0);
}), ll, ps), $ = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, ls(e.g)), !0);
}), cl, $a), an = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, (e = ls(e.g)) === !1 ? void 0 : e), !0);
}), cl, $a), be = Tn((function(e, t, n) {
  return e.h === 2 && (e = cs(e), _n(t, 0 | t[_], n, !1).push(e), !0);
}), (function(e, t, n) {
  if ((t = Mn(fn, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && ji(i, r, ga(s));
  }
}), fs), Tt = xe((function(e, t, n) {
  return e.h === 2 && (ke(t, n, (e = cs(e)) === "" ? void 0 : e), !0);
}), ul, fs), G = xe((function(e, t, n) {
  return e.h === 2 && (ke(t, n, cs(e)), !0);
}), ul, fs), fe = (function(e, t, n = ds) {
  return new An(e, t, n);
})((function(e, t, n, i, r) {
  return e.h === 2 && (i = Lt(void 0, i, !0), _n(t, 0 | t[_], n, !0).push(i), Zn(e, i, r), !0);
}), (function(e, t, n, i, r) {
  if (Array.isArray(t)) for (let s = 0; s < t.length; s++) hl(e, t[s], n, i, r);
})), j = Gi((function(e, t, n, i, r, s) {
  return e.h === 2 && (ja(t, 0 | t[_], s, n), Zn(e, t = rs(t, i, n), r), !0);
}), hl), pl = xe((function(e, t, n) {
  return e.h === 2 && (ke(t, n, qa(e)), !0);
}), dl, Za), wu = Tn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = _n(t, 0 | t[_], n, !1), e.h == 2 ? Ni(e, kt, t) : t.push(kt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Mn(Ca, t)) != null) for (let o = 0; o < t.length; o++) {
    var i = e, r = n, s = t[o];
    s != null && (Ne(i, r, 0), En(i.g, s));
  }
}), Ka), xu = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, (e = kt(e.g)) === 0 ? void 0 : e), !0);
}), (function(e, t, n) {
  (t = Ca(t)) != null && t != null && (Ne(e, n, 0), En(e.g, t));
}), Ka), Fe = xe((function(e, t, n) {
  return e.h === 0 && (ke(t, n, Rt(e.g)), !0);
}), (function(e, t, n) {
  (t = kn(t)) != null && (t = parseInt(t, 10), Ne(e, n, 0), Bi(e.g, t));
}), Qa);
class ku {
  constructor(t, n) {
    this.h = t, this.g = n, this.l = F, this.m = A, this.defaultValue = void 0;
  }
  register() {
    Ei(this);
  }
}
function tt(e, t) {
  return new ku(e, t);
}
function It(e, t) {
  return (n, i) => {
    if (ii.length) {
      const s = ii.pop();
      s.o(i), cr(s.g, n, i), n = s;
    } else n = new class {
      constructor(s, o) {
        if (po.length) {
          const a = po.pop();
          cr(a, s, o), s = a;
        } else s = new class {
          constructor(a, l) {
            this.h = null, this.m = !1, this.g = this.l = this.j = 0, cr(this, a, l);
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
      vs(t)(o, n);
      var r = s;
    } finally {
      n.g.clear(), n.m = -1, n.h = -1, ii.length < 100 && ii.push(n);
    }
    return r;
  };
}
function Vi(e) {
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
    ol(this.u, t, Kt(Ui, Hi, Yi, e)), gn(t, t.g.end());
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
}, wo = [0, Tt, xe((function(e, t, n) {
  return e.h === 2 && (ke(t, n, (e = qa(e)) === qt() ? void 0 : e), !0);
}), (function(e, t, n) {
  if (t != null) {
    if (t instanceof x) {
      const i = t.Oa;
      return void (i && (t = i(t), t != null && ji(e, n, os(t).buffer)));
    }
    if (Array.isArray(t)) return;
  }
  dl(e, t, n);
}), Za)];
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
function Su(e, ...t) {
  if (t.length === 0) return ko(e[0]);
  let n = e[0];
  for (let i = 0; i < t.length; i++) n += encodeURIComponent(t[i]) + e[i + 1];
  return ko(n);
}
var gl = [0, ie, Fe, $, -1, Wi, Fe, -1], _u = class extends x {
  constructor(e) {
    super(e);
  }
}, ml = [0, $, G, $, Fe, -1, Tn((function(e, t, n) {
  return (e.h === 0 || e.h === 2) && (t = _n(t, 0 | t[_], n, !1), e.h == 2 ? Ni(e, hu, t) : t.push(Rt(e.g)), !0);
}), (function(e, t, n) {
  if ((t = Mn(kn, t)) != null && t.length) {
    n = us(e, n);
    for (let i = 0; i < t.length; i++) Bi(e.g, t[i]);
    hs(e, n);
  }
}), Qa), G, -1, [0, $, -1], Fe, $, -1], yl = [0, G, -2], So = class extends x {
  constructor(e) {
    super(e);
  }
}, bl = [0], vl = [0, ie, $, 1, $, -3], Ie = class extends x {
  constructor(e) {
    super(e, 2);
  }
}, he = {};
he[336783863] = [0, G, $, -1, ie, [0, [1, 2, 3, 4, 5, 6, 7, 8, 9], j, bl, j, ml, j, yl, j, vl, j, gl, j, [0, G, -2], j, [0, G, Fe], j, [0, Fe, G, -1], j, [0, Fe, -1]], [0, G], $, [0, [1, 3], [2, 4], j, [0, Wi], -1, j, [0, be], -1, fe, [0, G, -1]], G];
var _o = [0, ur, -1, an, -3, ur, Wi, Tt, rn, ur, -1, an, rn, an, -2, Tt];
function Be(e, t) {
  _r(e, 2, Sn(t), "");
}
function W(e, t) {
  Ii(e, 3, t);
}
function O(e, t) {
  Ii(e, 4, t);
}
var we = class extends x {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return A(this, 0, 7, e);
  }
}, jn = [-1, {}], Eo = [0, G, 1, jn], Ao = [0, G, be, jn];
function je(e, t) {
  yi(e, 1, we, t);
}
function V(e, t) {
  Ii(e, 10, t);
}
function I(e, t) {
  Ii(e, 15, t);
}
var Te = class extends x {
  constructor(e) {
    super(e, 500);
  }
  o(e) {
    return A(this, 0, 1001, e);
  }
}, wl = [-500, fe, [-500, Tt, -1, be, -3, [-2, he, $], fe, wo, rn, -1, Eo, Ao, fe, [0, Tt, an], Tt, _o, rn, be, 987, be], 4, fe, [-500, G, -1, [-1, {}], 998, G], fe, [-500, G, be, -1, [-2, {}, $], 997, be, -1], rn, fe, [-500, G, be, jn, 998, be], be, rn, Eo, Ao, fe, [0, Tt, -1, jn], be, -2, _o, Tt, -1, an, [0, an, xu], 978, jn, fe, wo];
Te.prototype.g = Vi(wl);
var Eu = It(Te, wl), Au = class extends x {
  constructor(e) {
    super(e);
  }
}, xl = class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    return xt(this, Au, 1);
  }
}, kl = [0, fe, [0, ie, ue, G, -1]], Xi = It(xl, kl), Mu = class extends x {
  constructor(e) {
    super(e);
  }
}, Tu = class extends x {
  constructor(e) {
    super(e);
  }
}, dr = class extends x {
  constructor(e) {
    super(e);
  }
  h() {
    return F(this, Mu, 2);
  }
  g() {
    return xt(this, Tu, 5);
  }
}, Sl = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, be, Wi, ws, [0, Fe, [0, ie, -3], [0, ue, -3], [0, ie, -1, [0, fe, [0, ie, -2]]], fe, [0, ue, -1, G, ue]], G, -1, Ot, fe, [0, ie, ue], be, Ot]), _l = class extends x {
  constructor(e) {
    super(e);
  }
}, ln = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, fe, [0, ue, -4]]), El = class extends x {
  constructor(e) {
    super(e);
  }
}, Qn = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, fe, [0, ue, -4]]), Cu = class extends x {
  constructor(e) {
    super(e);
  }
}, Pu = [0, ie, -1, ws, Fe], Al = class extends x {
  constructor(e) {
    super(e);
  }
};
Al.prototype.g = Vi([0, ue, -4, Ot]);
var Lu = class extends x {
  constructor(e) {
    super(e);
  }
}, zu = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, fe, [0, 1, ie, G, kl], Ot]), Mo = class extends x {
  constructor(e) {
    super(e);
  }
}, Ru = class extends x {
  constructor(e) {
    super(e);
  }
  ma() {
    const e = Na(this);
    return e ?? qt();
  }
}, Ou = class extends x {
  constructor(e) {
    super(e);
  }
}, Ml = [1, 2], Du = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, fe, [0, Ml, j, [0, ws], j, [0, pl], ie, G], Ot]), xs = class extends x {
  constructor(e) {
    super(e);
  }
}, Tl = [0, G, ie, ue, be, -1], To = class extends x {
  constructor(e) {
    super(e);
  }
}, Fu = [0, $, -1], Co = class extends x {
  constructor(e) {
    super(e);
  }
}, hi = [1, 2, 3, 4, 5], wi = class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    return Na(this) != null;
  }
  h() {
    return Xe(this, 2) != null;
  }
}, K = class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    return Ta(pn(this, 2)) ?? !1;
  }
}, Cl = [0, pl, G, [0, ie, Ot, -1], [0, vu, Ot]], le = [0, Cl, $, [0, hi, j, vl, j, ml, j, gl, j, bl, j, yl], Fe], qi = class extends x {
  constructor(e) {
    super(e);
  }
}, ks = [0, le, ue, -1, ie], Iu = tt(502141897, qi);
he[502141897] = ks;
var Nu = It(class extends x {
  constructor(e) {
    super(e);
  }
}, [0, [0, Fe, -1, bu, wu], Pu]), Pl = class extends x {
  constructor(e) {
    super(e);
  }
}, Ll = class extends x {
  constructor(e) {
    super(e);
  }
}, Ss = [0, le, ue, [0, le], $], zl = [0, le, ks, Ss, ue, [0, [0, Cl]]], Bu = tt(508968150, Ll);
he[508968150] = zl, he[508968149] = Ss;
var Rl = class extends x {
  constructor(e) {
    super(e);
  }
}, ju = tt(513916220, Rl);
he[513916220] = [0, le, zl, ie];
var tn = class extends x {
  constructor(e) {
    super(e);
  }
  h() {
    return F(this, xs, 2);
  }
  g() {
    Y(this, 2);
  }
}, Ol = [0, le, Tl];
he[478825465] = Ol;
var Gu = class extends x {
  constructor(e) {
    super(e);
  }
}, Dl = class extends x {
  constructor(e) {
    super(e);
  }
}, _s = class extends x {
  constructor(e) {
    super(e);
  }
}, Es = class extends x {
  constructor(e) {
    super(e);
  }
}, Fl = class extends x {
  constructor(e) {
    super(e);
  }
}, Po = [0, le, [0, le], Ol, -1], Il = [0, le, ue, ie], As = [0, le, ue], Nl = [0, le, Il, As, ue], Uu = tt(479097054, Fl);
he[479097054] = [0, le, Nl, Po], he[463370452] = Po, he[464864288] = Il;
var Hu = tt(462713202, Es);
he[462713202] = Nl, he[474472470] = As;
var Yu = class extends x {
  constructor(e) {
    super(e);
  }
}, Bl = class extends x {
  constructor(e) {
    super(e);
  }
}, jl = class extends x {
  constructor(e) {
    super(e);
  }
}, Gl = class extends x {
  constructor(e) {
    super(e);
  }
}, Ms = [0, le, ue, -1, ie], Cr = [0, le, ue, $];
Gl.prototype.g = Vi([0, le, As, [0, le], ks, Ss, Ms, Cr]);
var Ul = class extends x {
  constructor(e) {
    super(e);
  }
}, Wu = tt(456383383, Ul);
he[456383383] = [0, le, Tl];
var Hl = class extends x {
  constructor(e) {
    super(e);
  }
}, Vu = tt(476348187, Hl);
he[476348187] = [0, le, Fu];
var Yl = class extends x {
  constructor(e) {
    super(e);
  }
}, Lo = class extends x {
  constructor(e) {
    super(e);
  }
}, Wl = [0, Fe, -1], Xu = tt(458105876, class extends x {
  constructor(e) {
    super(e);
  }
  g() {
    var e = this.u;
    const t = 0 | e[_], n = 2 & t;
    return e = (function(i, r, s) {
      var o = Lo;
      const a = 2 & r;
      let l = !1;
      if (s == null) {
        if (a) return fo();
        s = [];
      } else if (s.constructor === ct) {
        if ((2 & s.M) == 0 || a) return s;
        s = s.da();
      } else Array.isArray(s) ? l = !!(2 & (0 | s[_])) : s = [];
      if (a) {
        if (!s.length) return fo();
        l || (l = !0, xn(s));
      } else l && (l = !1, s = Ba(s));
      return l || (64 & (0 | s[_]) ? s[_] &= -33 : 32 & r && Mi(s, 32)), Q(i, r, 2, o = new ct(s, o, eu, void 0)), o;
    })(e, t, St(e, t, 2)), !n && Lo && (e.pa = !0), e;
  }
});
he[458105876] = [0, Wl, yu, [!0, Ot, [0, G, -1, be]]];
var Ts = class extends x {
  constructor(e) {
    super(e);
  }
}, Vl = tt(458105758, Ts);
he[458105758] = [0, le, G, Wl];
var Xl = class extends x {
  constructor(e) {
    super(e);
  }
}, qu = tt(443442058, Xl);
he[443442058] = [0, le, G, ie, ue, be, -1, $, ue], he[514774813] = Ms;
var ql = class extends x {
  constructor(e) {
    super(e);
  }
}, $u = tt(516587230, ql);
function Pr(e, t) {
  return t = t ? t.clone() : new xs(), e.displayNamesLocale !== void 0 ? Y(t, 1, Sn(e.displayNamesLocale)) : e.displayNamesLocale === void 0 && Y(t, 1), e.maxResults !== void 0 ? ut(t, 2, e.maxResults) : "maxResults" in e && Y(t, 2), e.scoreThreshold !== void 0 ? k(t, 3, e.scoreThreshold) : "scoreThreshold" in e && Y(t, 3), e.categoryAllowlist !== void 0 ? bi(t, 4, e.categoryAllowlist) : "categoryAllowlist" in e && Y(t, 4), e.categoryDenylist !== void 0 ? bi(t, 5, e.categoryDenylist) : "categoryDenylist" in e && Y(t, 5), t;
}
function Cs(e, t = -1, n = "") {
  return { categories: e.map(((i) => ({ index: Ve(i, 1) ?? 0 ?? -1, score: ae(i, 2) ?? 0, categoryName: Xe(i, 3) ?? "" ?? "", displayName: Xe(i, 4) ?? "" ?? "" }))), headIndex: t, headName: n };
}
function $l(e) {
  var t = Wt(e, 3, Ft, Yt()), n = Wt(e, 2, kn, Yt()), i = Wt(e, 1, fn, Yt()), r = Wt(e, 9, fn, Yt());
  const s = { categories: [], keypoints: [] };
  for (let o = 0; o < t.length; o++) s.categories.push({ score: t[o], index: n[o] ?? -1, categoryName: i[o] ?? "", displayName: r[o] ?? "" });
  if ((t = F(e, dr, 4)?.h()) && (s.boundingBox = { originX: Ve(t, 1) ?? 0, originY: Ve(t, 2) ?? 0, width: Ve(t, 3) ?? 0, height: Ve(t, 4) ?? 0, angle: 0 }), F(e, dr, 4)?.g().length) for (const o of F(e, dr, 4).g()) s.keypoints.push({ x: ci(o, 1) ?? 0, y: ci(o, 2) ?? 0, score: ci(o, 4) ?? 0, label: Xe(o, 3) ?? "" });
  return s;
}
function $i(e) {
  const t = [];
  for (const n of xt(e, El, 1)) t.push({ x: ae(n, 1) ?? 0, y: ae(n, 2) ?? 0, z: ae(n, 3) ?? 0, visibility: ae(n, 4) ?? 0 });
  return t;
}
function Gn(e) {
  const t = [];
  for (const n of xt(e, _l, 1)) t.push({ x: ae(n, 1) ?? 0, y: ae(n, 2) ?? 0, z: ae(n, 3) ?? 0, visibility: ae(n, 4) ?? 0 });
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
let ri;
he[516587230] = [0, le, Ms, Cr, ue], he[518928384] = Cr;
const Ku = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);
async function Kl() {
  if (ri === void 0) try {
    await WebAssembly.instantiate(Ku), ri = !0;
  } catch {
    ri = !1;
  }
  return ri;
}
async function Fn(e, t = Su``) {
  const n = await Kl() ? "wasm_internal" : "wasm_nosimd_internal";
  return { wasmLoaderPath: `${t}/${e}_${n}.js`, wasmBinaryPath: `${t}/${e}_${n}.wasm` };
}
var Ht = class {
};
function Jl() {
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
function Zl(e) {
  return e.videoWidth !== void 0 ? [e.videoWidth, e.videoHeight] : e.naturalWidth !== void 0 ? [e.naturalWidth, e.naturalHeight] : e.displayWidth !== void 0 ? [e.displayWidth, e.displayHeight] : [e.width, e.height];
}
function S(e, t, n) {
  e.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n(t = e.i.stringToNewUTF8(t)), e.i._free(t);
}
function Do(e, t, n) {
  if (!e.i.canvas) throw Error("No OpenGL canvas configured.");
  if (n ? e.i._bindTextureToStream(n) : e.i._bindTextureToCanvas(), !(n = e.i.canvas.getContext("webgl2") || e.i.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
  e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !0), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), e.i.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1);
  const [i, r] = Zl(t);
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
function At(e, t, n) {
  let i = [];
  e.i.simpleListeners = e.i.simpleListeners || {}, e.i.simpleListeners[t] = (r, s, o) => {
    s ? (n(i, o), i = []) : i.push(r);
  };
}
Ht.forVisionTasks = function(e) {
  return Fn("vision", e);
}, Ht.forTextTasks = function(e) {
  return Fn("text", e);
}, Ht.forGenAiExperimentalTasks = function(e) {
  return Fn("genai_experimental", e);
}, Ht.forGenAiTasks = function(e) {
  return Fn("genai", e);
}, Ht.forAudioTasks = function(e) {
  return Fn("audio", e);
}, Ht.isSimdSupported = function() {
  return Kl();
};
async function Ju(e, t, n, i) {
  return e = await (async (r, s, o, a, l) => {
    if (s && await Oo(s), !self.ModuleFactory || o && (await Oo(o), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
    return self.Module && l && ((s = self.Module).locateFile = l.locateFile, l.mainScriptUrlOrBlob && (s.mainScriptUrlOrBlob = l.mainScriptUrlOrBlob)), l = await self.ModuleFactory(self.Module || l), self.ModuleFactory = self.Module = void 0, new r(l, a);
  })(e, n.wasmLoaderPath, n.assetLoaderPath, t, { locateFile: (r) => r.endsWith(".wasm") ? n.wasmBinaryPath.toString() : n.assetBinaryPath && r.endsWith(".data") ? n.assetBinaryPath.toString() : r }), await e.o(i), e;
}
function fr(e, t) {
  const n = F(e.baseOptions, wi, 1) || new wi();
  typeof t == "string" ? (Y(n, 2, Sn(t)), Y(n, 1)) : t instanceof Uint8Array && (Y(n, 1, Wr(t, !1)), Y(n, 2)), A(e.baseOptions, 0, 1, n);
}
function Io(e) {
  try {
    const t = e.G.length;
    if (t === 1) throw Error(e.G[0].message);
    if (t > 1) throw Error("Encountered multiple errors: " + e.G.map(((n) => n.message)).join(", "));
  } finally {
    e.G = [];
  }
}
function v(e, t) {
  e.B = Math.max(e.B, t);
}
function Ki(e, t) {
  e.A = new we(), Be(e.A, "PassThroughCalculator"), W(e.A, "free_memory"), O(e.A, "free_memory_unused_out"), V(t, "free_memory"), je(t, e.A);
}
function mn(e, t) {
  W(e.A, t), O(e.A, t + "_unused_out");
}
function Ji(e) {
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
      if (!(F(this.baseOptions, wi, 1)?.g() || F(this.baseOptions, wi, 1)?.h() || e.baseOptions?.modelAssetBuffer || e.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
      if ((function(i, r) {
        let s = F(i.baseOptions, Co, 3);
        if (!s) {
          var o = s = new Co(), a = new So();
          Bn(o, 4, hi, a);
        }
        "delegate" in r && (r.delegate === "GPU" ? (r = s, o = new _u(), Bn(r, 2, hi, o)) : (r = s, o = new So(), Bn(r, 4, hi, o))), A(i.baseOptions, 0, 3, s);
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
      e = Eu(t);
    })), !e) throw Error("Failed to retrieve CalculatorGraphConfig");
    return e;
  }
  setGraph(e, t) {
    this.g.attachErrorListener(((n, i) => {
      this.G.push(Error(i));
    })), this.g.Ha(), this.g.setGraph(e, t), this.A = void 0, Io(this);
  }
  finishProcessing() {
    this.g.finishProcessing(), Io(this);
  }
  close() {
    this.A = void 0, this.g.closeGraph();
  }
};
function wt(e, t) {
  if (!e) throw Error(`Unable to obtain required WebGL resource: ${t}`);
  return e;
}
Lr.prototype.close = Lr.prototype.close;
class Zu {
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
function No(e, t, n) {
  const i = e.g;
  if (n = wt(i.createShader(n), "Failed to create WebGL shader"), i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);
  return i.attachShader(e.h, n), n;
}
function Bo(e, t) {
  const n = e.g, i = wt(n.createVertexArray(), "Failed to create vertex array");
  n.bindVertexArray(i);
  const r = wt(n.createBuffer(), "Failed to create buffer");
  n.bindBuffer(n.ARRAY_BUFFER, r), n.enableVertexAttribArray(e.P), n.vertexAttribPointer(e.P, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n.STATIC_DRAW);
  const s = wt(n.createBuffer(), "Failed to create buffer");
  return n.bindBuffer(n.ARRAY_BUFFER, s), n.enableVertexAttribArray(e.J), n.vertexAttribPointer(e.J, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array(t ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n.STATIC_DRAW), n.bindBuffer(n.ARRAY_BUFFER, null), n.bindVertexArray(null), new Zu(n, i, r, s);
}
function Ps(e, t) {
  if (e.g) {
    if (t !== e.g) throw Error("Cannot change GL context once initialized");
  } else e.g = t;
}
function Ls(e, t, n, i) {
  return Ps(e, t), e.h || (e.m(), e.C()), n ? (e.s || (e.s = Bo(e, !0)), n = e.s) : (e.v || (e.v = Bo(e, !1)), n = e.v), t.useProgram(e.h), n.bind(), e.l(), e = i(), n.g.bindVertexArray(null), e;
}
function Zi(e, t, n) {
  return Ps(e, t), e = wt(t.createTexture(), "Failed to create texture"), t.bindTexture(t.TEXTURE_2D, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, n ?? t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, n ?? t.LINEAR), t.bindTexture(t.TEXTURE_2D, null), e;
}
function Qi(e, t, n) {
  Ps(e, t), e.A || (e.A = wt(t.createFramebuffer(), "Failed to create framebuffe.")), t.bindFramebuffer(t.FRAMEBUFFER, e.A), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, n, 0);
}
function zs(e) {
  e.g?.bindFramebuffer(e.g.FRAMEBUFFER, null);
}
var Rs = class {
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
    if (this.h = wt(e.createProgram(), "Failed to create WebGL program"), this.Z = No(this, `
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`, e.VERTEX_SHADER), this.Y = No(this, this.G(), e.FRAGMENT_SHADER), e.linkProgram(this.h), !e.getProgramParameter(this.h, e.LINK_STATUS)) throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);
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
      const i = yn(e);
      var n = Os(e);
      if (Qi(n, i, Ql(e)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
        n = new Float32Array(e.width * e.height * 4), i.readPixels(0, 0, e.width, e.height, i.RGBA, i.FLOAT, n);
        for (let r = 0, s = 0; r < t.length; ++r, s += 4) t[r] = n[s];
      } else i.readPixels(0, 0, e.width, e.height, i.RED, i.FLOAT, t);
    }
    e.g.push(t);
  }
  return t;
}
function Ql(e) {
  let t = mt(e, 2);
  if (!t) {
    const n = yn(e);
    t = tc(e);
    const i = zr(e), r = ec(e);
    n.texImage2D(n.TEXTURE_2D, 0, r, e.width, e.height, 0, n.RED, n.FLOAT, i), Rr(e);
  }
  return t;
}
function yn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = wt(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function ec(e) {
  if (e = yn(e), !si) if (e.getExtension("EXT_color_buffer_float") && e.getExtension("OES_texture_float_linear") && e.getExtension("EXT_float_blend")) si = e.R32F;
  else {
    if (!e.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
    si = e.R16F;
  }
  return si;
}
function Os(e) {
  return e.l || (e.l = new Rs()), e.l;
}
function tc(e) {
  const t = yn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = mt(e, 2);
  return n || (n = Zi(Os(e), t, e.m ? t.LINEAR : t.NEAREST), e.g.push(n), e.j = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Rr(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
var si, pe = class {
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
    return Ql(this);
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
          const i = yn(this), r = Os(this);
          i.activeTexture(i.TEXTURE1), n = Zi(r, i, this.m ? i.LINEAR : i.NEAREST), i.bindTexture(i.TEXTURE_2D, n);
          const s = ec(this);
          i.texImage2D(i.TEXTURE_2D, 0, s, this.width, this.height, 0, i.RED, i.FLOAT, null), i.bindTexture(i.TEXTURE_2D, null), Qi(r, i, n), Ls(r, i, !1, (() => {
            tc(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Rr(this);
          })), zs(r), Rr(this);
        }
      }
      e.push(n);
    }
    return new pe(e, this.m, this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && yn(this).deleteTexture(mt(this, 2)), jo = -1;
  }
};
pe.prototype.close = pe.prototype.close, pe.prototype.clone = pe.prototype.clone, pe.prototype.getAsWebGLTexture = pe.prototype.N, pe.prototype.getAsFloat32Array = pe.prototype.ha, pe.prototype.getAsUint8Array = pe.prototype.ia, pe.prototype.hasWebGLTexture = pe.prototype.R, pe.prototype.hasFloat32Array = pe.prototype.ja, pe.prototype.hasUint8Array = pe.prototype.Da;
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
function nc(e) {
  var t = lt(e, 0);
  if (!t) {
    t = bn(e);
    const n = er(e), i = new Uint8Array(e.width * e.height * 4);
    Qi(n, t, di(e)), t.readPixels(0, 0, e.width, e.height, t.RGBA, t.UNSIGNED_BYTE, i), zs(n), t = new ImageData(new Uint8ClampedArray(i.buffer), e.width, e.height), e.g.push(t);
  }
  return t;
}
function di(e) {
  let t = lt(e, 2);
  if (!t) {
    const n = bn(e);
    t = fi(e);
    const i = lt(e, 1) || nc(e);
    n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, i), Nn(e);
  }
  return t;
}
function bn(e) {
  if (!e.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
  return e.h || (e.h = wt(e.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), e.h;
}
function er(e) {
  return e.l || (e.l = new Rs()), e.l;
}
function fi(e) {
  const t = bn(e);
  t.viewport(0, 0, e.width, e.height), t.activeTexture(t.TEXTURE0);
  let n = lt(e, 2);
  return n || (n = Zi(er(e), t), e.g.push(n), e.m = !0), t.bindTexture(t.TEXTURE_2D, n), n;
}
function Nn(e) {
  e.h.bindTexture(e.h.TEXTURE_2D, null);
}
function Go(e) {
  const t = bn(e);
  return Ls(er(e), t, !0, (() => (function(n, i) {
    const r = n.canvas;
    if (r.width === n.width && r.height === n.height) return i();
    const s = r.width, o = r.height;
    return r.width = n.width, r.height = n.height, n = i(), r.width = s, r.height = o, n;
  })(e, (() => {
    if (t.bindFramebuffer(t.FRAMEBUFFER, null), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLE_FAN, 0, 4), !(e.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
    return e.canvas.transferToImageBitmap();
  }))));
}
var ge = class {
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
    return nc(this);
  }
  za() {
    var e = lt(this, 1);
    return e || (di(this), fi(this), e = Go(this), Nn(this), this.g.push(e), this.j = !0), e;
  }
  N() {
    return di(this);
  }
  clone() {
    const e = [];
    for (const t of this.g) {
      let n;
      if (t instanceof ImageData) n = new ImageData(t.data, this.width, this.height);
      else if (t instanceof WebGLTexture) {
        const i = bn(this), r = er(this);
        i.activeTexture(i.TEXTURE1), n = Zi(r, i), i.bindTexture(i.TEXTURE_2D, n), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, this.width, this.height, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.bindTexture(i.TEXTURE_2D, null), Qi(r, i, n), Ls(r, i, !1, (() => {
          fi(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), Nn(this);
        })), zs(r), Nn(this);
      } else {
        if (!(t instanceof ImageBitmap)) throw Error(`Type is not supported: ${t}`);
        di(this), fi(this), n = Go(this), Nn(this);
      }
      e.push(n);
    }
    return new ge(e, this.ka(), this.R(), this.canvas, this.l, this.width, this.height);
  }
  close() {
    this.j && lt(this, 1).close(), this.m && bn(this).deleteTexture(lt(this, 2)), Uo = -1;
  }
};
ge.prototype.close = ge.prototype.close, ge.prototype.clone = ge.prototype.clone, ge.prototype.getAsWebGLTexture = ge.prototype.N, ge.prototype.getAsImageBitmap = ge.prototype.za, ge.prototype.getAsImageData = ge.prototype.Aa, ge.prototype.hasWebGLTexture = ge.prototype.R, ge.prototype.hasImageBitmap = ge.prototype.ka, ge.prototype.hasImageData = ge.prototype.Ca;
var Uo = 250;
function nt(...e) {
  return e.map((([t, n]) => ({ start: t, end: n })));
}
const Qu = /* @__PURE__ */ (function(e) {
  return class extends e {
    Ha() {
      this.i._registerModelResourcesGraphService();
    }
  };
})((Ho = class {
  constructor(e, t) {
    this.l = !0, this.i = e, this.g = null, this.h = 0, this.m = typeof this.i._addIntToInputStream == "function", t !== void 0 ? this.i.canvas = t : Jl() ? this.i.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.i.canvas = document.createElement("canvas"));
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
    this.i._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), S(this, i || "input_audio", ((s) => {
      S(this, r = r || "audio_header", ((o) => {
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
    })), S(this, "__graph_config__", ((t) => {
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
    this.h !== s && (this.g && this.i._free(this.g), this.g = this.i._malloc(s), this.h = s), this.i.HEAPF32.set(e, this.g / 4), S(this, i, ((o) => {
      this.i._addAudioToInputStream(this.g, t, n, o, r);
    }));
  }
  addGpuBufferToStream(e, t, n) {
    S(this, t, ((i) => {
      const [r, s] = Do(this, e, i);
      this.i._addBoundTextureToStream(i, r, s, n);
    }));
  }
  addBoolToStream(e, t, n) {
    S(this, t, ((i) => {
      this.i._addBoolToInputStream(e, i, n);
    }));
  }
  addDoubleToStream(e, t, n) {
    S(this, t, ((i) => {
      this.i._addDoubleToInputStream(e, i, n);
    }));
  }
  addFloatToStream(e, t, n) {
    S(this, t, ((i) => {
      this.i._addFloatToInputStream(e, i, n);
    }));
  }
  addIntToStream(e, t, n) {
    S(this, t, ((i) => {
      this.i._addIntToInputStream(e, i, n);
    }));
  }
  addUintToStream(e, t, n) {
    S(this, t, ((i) => {
      this.i._addUintToInputStream(e, i, n);
    }));
  }
  addStringToStream(e, t, n) {
    S(this, t, ((i) => {
      S(this, e, ((r) => {
        this.i._addStringToInputStream(r, i, n);
      }));
    }));
  }
  addStringRecordToStream(e, t, n) {
    S(this, t, ((i) => {
      Fo(this, Object.keys(e), ((r) => {
        Fo(this, Object.values(e), ((s) => {
          this.i._addFlatHashMapToInputStream(r, s, Object.keys(e).length, i, n);
        }));
      }));
    }));
  }
  addProtoToStream(e, t, n, i) {
    S(this, n, ((r) => {
      S(this, t, ((s) => {
        const o = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, o), this.i._addProtoToInputStream(o, e.length, s, r, i), this.i._free(o);
      }));
    }));
  }
  addEmptyPacketToStream(e, t) {
    S(this, e, ((n) => {
      this.i._addEmptyPacketToInputStream(n, t);
    }));
  }
  addBoolVectorToStream(e, t, n) {
    S(this, t, ((i) => {
      const r = this.i._allocateBoolVector(e.length);
      if (!r) throw Error("Unable to allocate new bool vector on heap.");
      for (const s of e) this.i._addBoolVectorEntry(r, s);
      this.i._addBoolVectorToInputStream(r, i, n);
    }));
  }
  addDoubleVectorToStream(e, t, n) {
    S(this, t, ((i) => {
      const r = this.i._allocateDoubleVector(e.length);
      if (!r) throw Error("Unable to allocate new double vector on heap.");
      for (const s of e) this.i._addDoubleVectorEntry(r, s);
      this.i._addDoubleVectorToInputStream(r, i, n);
    }));
  }
  addFloatVectorToStream(e, t, n) {
    S(this, t, ((i) => {
      const r = this.i._allocateFloatVector(e.length);
      if (!r) throw Error("Unable to allocate new float vector on heap.");
      for (const s of e) this.i._addFloatVectorEntry(r, s);
      this.i._addFloatVectorToInputStream(r, i, n);
    }));
  }
  addIntVectorToStream(e, t, n) {
    S(this, t, ((i) => {
      const r = this.i._allocateIntVector(e.length);
      if (!r) throw Error("Unable to allocate new int vector on heap.");
      for (const s of e) this.i._addIntVectorEntry(r, s);
      this.i._addIntVectorToInputStream(r, i, n);
    }));
  }
  addUintVectorToStream(e, t, n) {
    S(this, t, ((i) => {
      const r = this.i._allocateUintVector(e.length);
      if (!r) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const s of e) this.i._addUintVectorEntry(r, s);
      this.i._addUintVectorToInputStream(r, i, n);
    }));
  }
  addStringVectorToStream(e, t, n) {
    S(this, t, ((i) => {
      const r = this.i._allocateStringVector(e.length);
      if (!r) throw Error("Unable to allocate new string vector on heap.");
      for (const s of e) S(this, s, ((o) => {
        this.i._addStringVectorEntry(r, o);
      }));
      this.i._addStringVectorToInputStream(r, i, n);
    }));
  }
  addBoolToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      this.i._addBoolToInputSidePacket(e, n);
    }));
  }
  addDoubleToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      this.i._addDoubleToInputSidePacket(e, n);
    }));
  }
  addFloatToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      this.i._addFloatToInputSidePacket(e, n);
    }));
  }
  addIntToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      this.i._addIntToInputSidePacket(e, n);
    }));
  }
  addUintToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      this.i._addUintToInputSidePacket(e, n);
    }));
  }
  addStringToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      S(this, e, ((i) => {
        this.i._addStringToInputSidePacket(i, n);
      }));
    }));
  }
  addProtoToInputSidePacket(e, t, n) {
    S(this, n, ((i) => {
      S(this, t, ((r) => {
        const s = this.i._malloc(e.length);
        this.i.HEAPU8.set(e, s), this.i._addProtoToInputSidePacket(s, e.length, r, i), this.i._free(s);
      }));
    }));
  }
  addBoolVectorToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      const i = this.i._allocateBoolVector(e.length);
      if (!i) throw Error("Unable to allocate new bool vector on heap.");
      for (const r of e) this.i._addBoolVectorEntry(i, r);
      this.i._addBoolVectorToInputSidePacket(i, n);
    }));
  }
  addDoubleVectorToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      const i = this.i._allocateDoubleVector(e.length);
      if (!i) throw Error("Unable to allocate new double vector on heap.");
      for (const r of e) this.i._addDoubleVectorEntry(i, r);
      this.i._addDoubleVectorToInputSidePacket(i, n);
    }));
  }
  addFloatVectorToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      const i = this.i._allocateFloatVector(e.length);
      if (!i) throw Error("Unable to allocate new float vector on heap.");
      for (const r of e) this.i._addFloatVectorEntry(i, r);
      this.i._addFloatVectorToInputSidePacket(i, n);
    }));
  }
  addIntVectorToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      const i = this.i._allocateIntVector(e.length);
      if (!i) throw Error("Unable to allocate new int vector on heap.");
      for (const r of e) this.i._addIntVectorEntry(i, r);
      this.i._addIntVectorToInputSidePacket(i, n);
    }));
  }
  addUintVectorToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      const i = this.i._allocateUintVector(e.length);
      if (!i) throw Error("Unable to allocate new unsigned int vector on heap.");
      for (const r of e) this.i._addUintVectorEntry(i, r);
      this.i._addUintVectorToInputSidePacket(i, n);
    }));
  }
  addStringVectorToInputSidePacket(e, t) {
    S(this, t, ((n) => {
      const i = this.i._allocateStringVector(e.length);
      if (!i) throw Error("Unable to allocate new string vector on heap.");
      for (const r of e) S(this, r, ((s) => {
        this.i._addStringVectorEntry(i, s);
      }));
      this.i._addStringVectorToInputSidePacket(i, n);
    }));
  }
  attachBoolListener(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.i._attachBoolListener(n);
    }));
  }
  attachBoolVectorListener(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.i._attachBoolVectorListener(n);
    }));
  }
  attachIntListener(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.i._attachIntListener(n);
    }));
  }
  attachIntVectorListener(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.i._attachIntVectorListener(n);
    }));
  }
  attachUintListener(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.i._attachUintListener(n);
    }));
  }
  attachUintVectorListener(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.i._attachUintVectorListener(n);
    }));
  }
  attachDoubleListener(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.i._attachDoubleListener(n);
    }));
  }
  attachDoubleVectorListener(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.i._attachDoubleVectorListener(n);
    }));
  }
  attachFloatListener(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.i._attachFloatListener(n);
    }));
  }
  attachFloatVectorListener(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.i._attachFloatVectorListener(n);
    }));
  }
  attachStringListener(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.i._attachStringListener(n);
    }));
  }
  attachStringVectorListener(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.i._attachStringVectorListener(n);
    }));
  }
  attachProtoListener(e, t, n) {
    st(this, e, t), S(this, e, ((i) => {
      this.i._attachProtoListener(i, n || !1);
    }));
  }
  attachProtoVectorListener(e, t, n) {
    At(this, e, t), S(this, e, ((i) => {
      this.i._attachProtoVectorListener(i, n || !1);
    }));
  }
  attachAudioListener(e, t, n) {
    this.i._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), st(this, e, ((i, r) => {
      i = new Float32Array(i.buffer, i.byteOffset, i.length / 4), t(i, r);
    })), S(this, e, ((i) => {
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
    S(this, t, ((i) => {
      const [r, s] = Do(this, e, i);
      this.ea._addBoundTextureAsImageToStream(i, r, s, n);
    }));
  }
  V(e, t) {
    st(this, e, t), S(this, e, ((n) => {
      this.ea._attachImageListener(n);
    }));
  }
  ba(e, t) {
    At(this, e, t), S(this, e, ((n) => {
      this.ea._attachImageVectorListener(n);
    }));
  }
}));
var Ho, qe = class extends Qu {
};
async function R(e, t, n) {
  return (async function(i, r, s, o) {
    return Ju(i, r, s, o);
  })(e, n.canvas ?? (Jl() ? void 0 : document.createElement("canvas")), t, n);
}
function ic(e, t, n, i) {
  if (e.U) {
    const s = new Al();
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
        const [o, a] = Zl(t);
        n = ae(s, 3) * a / o, r = ae(s, 4) * o / a, k(s, 4, n), k(s, 3, r);
      }
    }
    e.g.addProtoToStream(s.g(), "mediapipe.NormalizedRect", e.U, i);
  }
  e.g.oa(t, e.Z, i ?? performance.now()), e.finishProcessing();
}
function $e(e, t, n) {
  if (e.baseOptions?.g()) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
  ic(e, t, n, e.B + 1);
}
function ht(e, t, n, i) {
  if (!e.baseOptions?.g()) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
  ic(e, t, n, i);
}
function vn(e, t, n, i) {
  var r = t.data;
  const s = t.width, o = s * (t = t.height);
  if ((r instanceof Uint8Array || r instanceof Float32Array) && r.length !== o) throw Error("Unsupported channel count: " + r.length / o);
  return e = new pe([r], n, !1, e.g.i.canvas, e.P, s, t), i ? e.clone() : e;
}
var Me = class extends Lr {
  constructor(e, t, n, i) {
    super(e), this.g = e, this.Z = t, this.U = n, this.na = i, this.P = new Rs();
  }
  l(e, t = !0) {
    if ("runningMode" in e && qn(this.baseOptions, 2, !!e.runningMode && e.runningMode !== "IMAGE"), e.canvas !== void 0 && this.g.i.canvas !== e.canvas) throw Error("You must create a new task to reset the canvas.");
    return super.l(e, t);
  }
  close() {
    this.P.close(), super.close();
  }
};
Me.prototype.close = Me.prototype.close;
var Ue = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect_in", !1), this.j = { detections: [] }, A(e = this.h = new qi(), 0, 1, t = new K()), k(this.h, 2, 0.5), k(this.h, 3, 0.3);
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return "minDetectionConfidence" in e && k(this.h, 2, e.minDetectionConfidence ?? 0.5), "minSuppressionThreshold" in e && k(this.h, 3, e.minSuppressionThreshold ?? 0.3), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, $e(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, ht(this, e, n, t), this.j;
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect_in"), I(e, "detections");
    const t = new Ie();
    Qe(t, Iu, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect_in"), O(n, "DETECTIONS:detections"), n.o(t), je(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Sl(s), this.j.detections.push($l(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ue.prototype.detectForVideo = Ue.prototype.F, Ue.prototype.detect = Ue.prototype.D, Ue.prototype.setOptions = Ue.prototype.o, Ue.createFromModelPath = async function(e, t) {
  return R(Ue, e, { baseOptions: { modelAssetPath: t } });
}, Ue.createFromModelBuffer = function(e, t) {
  return R(Ue, e, { baseOptions: { modelAssetBuffer: t } });
}, Ue.createFromOptions = function(e, t) {
  return R(Ue, e, t);
};
var Ds = nt([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]), Fs = nt([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]), Is = nt([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]), rc = nt([474, 475], [475, 476], [476, 477], [477, 474]), Ns = nt([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]), Bs = nt([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]), sc = nt([469, 470], [470, 471], [471, 472], [472, 469]), js = nt([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]), oc = [...Ds, ...Fs, ...Is, ...Ns, ...Bs, ...js], ac = nt([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
function Yo(e) {
  e.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] };
}
var Z = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !1), this.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = !1, A(e = this.h = new Ll(), 0, 1, t = new K()), this.v = new Pl(), A(this.h, 0, 3, this.v), this.s = new qi(), A(this.h, 0, 2, this.s), ut(this.s, 4, 1), k(this.s, 2, 0.5), k(this.v, 2, 0.5), k(this.h, 4, 0.5);
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return "numFaces" in e && ut(this.s, 4, e.numFaces ?? 1), "minFaceDetectionConfidence" in e && k(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.h, 4, e.minTrackingConfidence ?? 0.5), "minFacePresenceConfidence" in e && k(this.v, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in e && (this.outputFacialTransformationMatrixes = !!e.outputFacialTransformationMatrixes), this.l(e);
  }
  D(e, t) {
    return Yo(this), $e(this, e, t), this.j;
  }
  F(e, t, n) {
    return Yo(this), ht(this, e, n, t), this.j;
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect"), I(e, "face_landmarks");
    const t = new Ie();
    Qe(t, Bu, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), O(n, "NORM_LANDMARKS:face_landmarks"), n.o(t), je(e, n), this.g.attachProtoVectorListener("face_landmarks", ((i, r) => {
      for (const s of i) i = Qn(s), this.j.faceLandmarks.push($i(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((i) => {
      v(this, i);
    })), this.outputFaceBlendshapes && (I(e, "blendshapes"), O(n, "BLENDSHAPES:blendshapes"), this.g.attachProtoVectorListener("blendshapes", ((i, r) => {
      if (this.outputFaceBlendshapes) for (const s of i) i = Xi(s), this.j.faceBlendshapes.push(Cs(i.g() ?? []));
      v(this, r);
    })), this.g.attachEmptyPacketListener("blendshapes", ((i) => {
      v(this, i);
    }))), this.outputFacialTransformationMatrixes && (I(e, "face_geometry"), O(n, "FACE_GEOMETRY:face_geometry"), this.g.attachProtoVectorListener("face_geometry", ((i, r) => {
      if (this.outputFacialTransformationMatrixes) for (const s of i) (i = F(Nu(s), Cu, 2)) && this.j.facialTransformationMatrixes.push({ rows: Ve(i, 1) ?? 0 ?? 0, columns: Ve(i, 2) ?? 0 ?? 0, data: Wt(i, 3, Ft, Yt()).slice() ?? [] });
      v(this, r);
    })), this.g.attachEmptyPacketListener("face_geometry", ((i) => {
      v(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Z.prototype.detectForVideo = Z.prototype.F, Z.prototype.detect = Z.prototype.D, Z.prototype.setOptions = Z.prototype.o, Z.createFromModelPath = function(e, t) {
  return R(Z, e, { baseOptions: { modelAssetPath: t } });
}, Z.createFromModelBuffer = function(e, t) {
  return R(Z, e, { baseOptions: { modelAssetBuffer: t } });
}, Z.createFromOptions = function(e, t) {
  return R(Z, e, t);
}, Z.FACE_LANDMARKS_LIPS = Ds, Z.FACE_LANDMARKS_LEFT_EYE = Fs, Z.FACE_LANDMARKS_LEFT_EYEBROW = Is, Z.FACE_LANDMARKS_LEFT_IRIS = rc, Z.FACE_LANDMARKS_RIGHT_EYE = Ns, Z.FACE_LANDMARKS_RIGHT_EYEBROW = Bs, Z.FACE_LANDMARKS_RIGHT_IRIS = sc, Z.FACE_LANDMARKS_FACE_OVAL = js, Z.FACE_LANDMARKS_CONTOURS = oc, Z.FACE_LANDMARKS_TESSELATION = ac;
var ot = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !0), A(e = this.j = new Rl(), 0, 1, t = new K());
  }
  get baseOptions() {
    return F(this.j, K, 1);
  }
  set baseOptions(e) {
    A(this.j, 0, 1, e);
  }
  o(e) {
    return super.l(e);
  }
  Ka(e, t, n) {
    const i = typeof t != "function" ? t : {};
    if (this.h = typeof t == "function" ? t : n, $e(this, e, i ?? {}), !this.h) return this.s;
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect"), I(e, "stylized_image");
    const t = new Ie();
    Qe(t, ju, this.j);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), O(n, "STYLIZED_IMAGE:stylized_image"), n.o(t), je(e, n), this.g.V("stylized_image", ((i, r) => {
      var s = !this.h, o = i.data, a = i.width;
      const l = a * (i = i.height);
      if (o instanceof Uint8Array) if (o.length === 3 * l) {
        const c = new Uint8ClampedArray(4 * l);
        for (let u = 0; u < l; ++u) c[4 * u] = o[3 * u], c[4 * u + 1] = o[3 * u + 1], c[4 * u + 2] = o[3 * u + 2], c[4 * u + 3] = 255;
        o = new ImageData(c, a, i);
      } else {
        if (o.length !== 4 * l) throw Error("Unsupported channel count: " + o.length / l);
        o = new ImageData(new Uint8ClampedArray(o.buffer, o.byteOffset, o.length), a, i);
      }
      else if (!(o instanceof WebGLTexture)) throw Error(`Unsupported format: ${o.constructor.name}`);
      a = new ge([o], !1, !1, this.g.i.canvas, this.P, a, i), this.s = s = s ? a.clone() : a, this.h && this.h(s), v(this, r);
    })), this.g.attachEmptyPacketListener("stylized_image", ((i) => {
      this.s = null, this.h && this.h(null), v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
ot.prototype.stylize = ot.prototype.Ka, ot.prototype.setOptions = ot.prototype.o, ot.createFromModelPath = function(e, t) {
  return R(ot, e, { baseOptions: { modelAssetPath: t } });
}, ot.createFromModelBuffer = function(e, t) {
  return R(ot, e, { baseOptions: { modelAssetBuffer: t } });
}, ot.createFromOptions = function(e, t) {
  return R(ot, e, t);
};
var Gs = nt([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
function Wo(e) {
  e.gestures = [], e.landmarks = [], e.worldLandmarks = [], e.handedness = [];
}
function Vo(e) {
  return e.gestures.length === 0 ? { gestures: [], landmarks: [], worldLandmarks: [], handedness: [], handednesses: [] } : { gestures: e.gestures, landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handedness: e.handedness, handednesses: e.handedness };
}
function Xo(e, t = !0) {
  const n = [];
  for (const r of e) {
    var i = Xi(r);
    e = [];
    for (const s of i.g()) i = t && Ve(s, 1) != null ? Ve(s, 1) ?? 0 : -1, e.push({ score: ae(s, 2) ?? 0, index: i, categoryName: Xe(s, 3) ?? "" ?? "", displayName: Xe(s, 4) ?? "" ?? "" });
    n.push(e);
  }
  return n;
}
var Le = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !1), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], A(e = this.j = new Fl(), 0, 1, t = new K()), this.s = new Es(), A(this.j, 0, 2, this.s), this.C = new _s(), A(this.s, 0, 3, this.C), this.v = new Dl(), A(this.s, 0, 2, this.v), this.h = new Gu(), A(this.j, 0, 3, this.h), k(this.v, 2, 0.5), k(this.s, 4, 0.5), k(this.C, 2, 0.5);
  }
  get baseOptions() {
    return F(this.j, K, 1);
  }
  set baseOptions(e) {
    A(this.j, 0, 1, e);
  }
  o(e) {
    if (ut(this.v, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && k(this.v, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.s, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && k(this.C, 2, e.minHandPresenceConfidence ?? 0.5), e.cannedGesturesClassifierOptions) {
      var t = new tn(), n = t, i = Pr(e.cannedGesturesClassifierOptions, F(this.h, tn, 3)?.h());
      A(n, 0, 2, i), A(this.h, 0, 3, t);
    } else e.cannedGesturesClassifierOptions === void 0 && F(this.h, tn, 3)?.g();
    return e.customGesturesClassifierOptions ? (A(n = t = new tn(), 0, 2, i = Pr(e.customGesturesClassifierOptions, F(this.h, tn, 4)?.h())), A(this.h, 0, 4, t)) : e.customGesturesClassifierOptions === void 0 && F(this.h, tn, 4)?.g(), this.l(e);
  }
  Fa(e, t) {
    return Wo(this), $e(this, e, t), Vo(this);
  }
  Ga(e, t, n) {
    return Wo(this), ht(this, e, n, t), Vo(this);
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect"), I(e, "hand_gestures"), I(e, "hand_landmarks"), I(e, "world_hand_landmarks"), I(e, "handedness");
    const t = new Ie();
    Qe(t, Uu, this.j);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), O(n, "HAND_GESTURES:hand_gestures"), O(n, "LANDMARKS:hand_landmarks"), O(n, "WORLD_LANDMARKS:world_hand_landmarks"), O(n, "HANDEDNESS:handedness"), n.o(t), je(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = Qn(s);
        const o = [];
        for (const a of xt(i, El, 1)) o.push({ x: ae(a, 1) ?? 0, y: ae(a, 2) ?? 0, z: ae(a, 3) ?? 0, visibility: ae(a, 4) ?? 0 });
        this.landmarks.push(o);
      }
      v(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      v(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) {
        i = ln(s);
        const o = [];
        for (const a of xt(i, _l, 1)) o.push({ x: ae(a, 1) ?? 0, y: ae(a, 2) ?? 0, z: ae(a, 3) ?? 0, visibility: ae(a, 4) ?? 0 });
        this.worldLandmarks.push(o);
      }
      v(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      v(this, i);
    })), this.g.attachProtoVectorListener("hand_gestures", ((i, r) => {
      this.gestures.push(...Xo(i, !1)), v(this, r);
    })), this.g.attachEmptyPacketListener("hand_gestures", ((i) => {
      v(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      this.handedness.push(...Xo(i)), v(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
function qo(e) {
  return { landmarks: e.landmarks, worldLandmarks: e.worldLandmarks, handednesses: e.handedness, handedness: e.handedness };
}
Le.prototype.recognizeForVideo = Le.prototype.Ga, Le.prototype.recognize = Le.prototype.Fa, Le.prototype.setOptions = Le.prototype.o, Le.createFromModelPath = function(e, t) {
  return R(Le, e, { baseOptions: { modelAssetPath: t } });
}, Le.createFromModelBuffer = function(e, t) {
  return R(Le, e, { baseOptions: { modelAssetBuffer: t } });
}, Le.createFromOptions = function(e, t) {
  return R(Le, e, t);
}, Le.HAND_CONNECTIONS = Gs;
var ze = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], A(e = this.h = new Es(), 0, 1, t = new K()), this.s = new _s(), A(this.h, 0, 3, this.s), this.j = new Dl(), A(this.h, 0, 2, this.j), ut(this.j, 3, 1), k(this.j, 2, 0.5), k(this.s, 2, 0.5), k(this.h, 4, 0.5);
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return "numHands" in e && ut(this.j, 3, e.numHands ?? 1), "minHandDetectionConfidence" in e && k(this.j, 2, e.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.h, 4, e.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in e && k(this.s, 2, e.minHandPresenceConfidence ?? 0.5), this.l(e);
  }
  D(e, t) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], $e(this, e, t), qo(this);
  }
  F(e, t, n) {
    return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], ht(this, e, n, t), qo(this);
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect"), I(e, "hand_landmarks"), I(e, "world_hand_landmarks"), I(e, "handedness");
    const t = new Ie();
    Qe(t, Hu, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), O(n, "LANDMARKS:hand_landmarks"), O(n, "WORLD_LANDMARKS:world_hand_landmarks"), O(n, "HANDEDNESS:handedness"), n.o(t), je(e, n), this.g.attachProtoVectorListener("hand_landmarks", ((i, r) => {
      for (const s of i) i = Qn(s), this.landmarks.push($i(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("hand_landmarks", ((i) => {
      v(this, i);
    })), this.g.attachProtoVectorListener("world_hand_landmarks", ((i, r) => {
      for (const s of i) i = ln(s), this.worldLandmarks.push(Gn(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("world_hand_landmarks", ((i) => {
      v(this, i);
    })), this.g.attachProtoVectorListener("handedness", ((i, r) => {
      var s = this.handedness, o = s.push;
      const a = [];
      for (const l of i) {
        i = Xi(l);
        const c = [];
        for (const u of i.g()) c.push({ score: ae(u, 2) ?? 0, index: Ve(u, 1) ?? 0 ?? -1, categoryName: Xe(u, 3) ?? "" ?? "", displayName: Xe(u, 4) ?? "" ?? "" });
        a.push(c);
      }
      o.call(s, ...a), v(this, r);
    })), this.g.attachEmptyPacketListener("handedness", ((i) => {
      v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
ze.prototype.detectForVideo = ze.prototype.F, ze.prototype.detect = ze.prototype.D, ze.prototype.setOptions = ze.prototype.o, ze.createFromModelPath = function(e, t) {
  return R(ze, e, { baseOptions: { modelAssetPath: t } });
}, ze.createFromModelBuffer = function(e, t) {
  return R(ze, e, { baseOptions: { modelAssetBuffer: t } });
}, ze.createFromOptions = function(e, t) {
  return R(ze, e, t);
}, ze.HAND_CONNECTIONS = Gs;
var lc = nt([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
function $o(e) {
  e.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] };
}
function Ko(e) {
  try {
    if (!e.C) return e.h;
    e.C(e.h);
  } finally {
    Ji(e);
  }
}
function oi(e, t) {
  e = Qn(e), t.push($i(e));
}
var q = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "input_frames_image", null, !1), this.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = !1, A(e = this.j = new Gl(), 0, 1, t = new K()), this.K = new _s(), A(this.j, 0, 2, this.K), this.Y = new Yu(), A(this.j, 0, 3, this.Y), this.s = new qi(), A(this.j, 0, 4, this.s), this.H = new Pl(), A(this.j, 0, 5, this.H), this.v = new Bl(), A(this.j, 0, 6, this.v), this.L = new jl(), A(this.j, 0, 7, this.L), k(this.s, 2, 0.5), k(this.s, 3, 0.3), k(this.H, 2, 0.5), k(this.v, 2, 0.5), k(this.v, 3, 0.3), k(this.L, 2, 0.5), k(this.K, 2, 0.5);
  }
  get baseOptions() {
    return F(this.j, K, 1);
  }
  set baseOptions(e) {
    A(this.j, 0, 1, e);
  }
  o(e) {
    return "minFaceDetectionConfidence" in e && k(this.s, 2, e.minFaceDetectionConfidence ?? 0.5), "minFaceSuppressionThreshold" in e && k(this.s, 3, e.minFaceSuppressionThreshold ?? 0.3), "minFacePresenceConfidence" in e && k(this.H, 2, e.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in e && (this.outputFaceBlendshapes = !!e.outputFaceBlendshapes), "minPoseDetectionConfidence" in e && k(this.v, 2, e.minPoseDetectionConfidence ?? 0.5), "minPoseSuppressionThreshold" in e && k(this.v, 3, e.minPoseSuppressionThreshold ?? 0.3), "minPosePresenceConfidence" in e && k(this.L, 2, e.minPosePresenceConfidence ?? 0.5), "outputPoseSegmentationMasks" in e && (this.outputPoseSegmentationMasks = !!e.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in e && k(this.K, 2, e.minHandLandmarksConfidence ?? 0.5), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.C = typeof t == "function" ? t : n, $o(this), $e(this, e, i), Ko(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.C = typeof n == "function" ? n : i, $o(this), ht(this, e, r, t), Ko(this);
  }
  m() {
    var e = new Te();
    V(e, "input_frames_image"), I(e, "pose_landmarks"), I(e, "pose_world_landmarks"), I(e, "face_landmarks"), I(e, "left_hand_landmarks"), I(e, "left_hand_world_landmarks"), I(e, "right_hand_landmarks"), I(e, "right_hand_world_landmarks");
    const t = new Ie(), n = new vo();
    _r(n, 1, Sn("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), ""), (function(r, s) {
      if (s != null) if (Array.isArray(s)) Y(r, 2, Oi(s, Qr, void 0, void 0, !1));
      else {
        if (!(typeof s == "string" || s instanceof bt || Xt(s))) throw Error("invalid value in Any.value field: " + s + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
        _r(r, 2, Wr(s, !1), qt());
      }
    })(n, this.j.g());
    const i = new we();
    Be(i, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), yi(i, 8, vo, n), W(i, "IMAGE:input_frames_image"), O(i, "POSE_LANDMARKS:pose_landmarks"), O(i, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), O(i, "FACE_LANDMARKS:face_landmarks"), O(i, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), O(i, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), O(i, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), O(i, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), i.o(t), je(e, i), Ki(this, e), this.g.attachProtoListener("pose_landmarks", ((r, s) => {
      oi(r, this.h.poseLandmarks), v(this, s);
    })), this.g.attachEmptyPacketListener("pose_landmarks", ((r) => {
      v(this, r);
    })), this.g.attachProtoListener("pose_world_landmarks", ((r, s) => {
      var o = this.h.poseWorldLandmarks;
      r = ln(r), o.push(Gn(r)), v(this, s);
    })), this.g.attachEmptyPacketListener("pose_world_landmarks", ((r) => {
      v(this, r);
    })), this.outputPoseSegmentationMasks && (O(i, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), mn(this, "pose_segmentation_mask"), this.g.V("pose_segmentation_mask", ((r, s) => {
      this.h.poseSegmentationMasks = [vn(this, r, !0, !this.C)], v(this, s);
    })), this.g.attachEmptyPacketListener("pose_segmentation_mask", ((r) => {
      this.h.poseSegmentationMasks = [], v(this, r);
    }))), this.g.attachProtoListener("face_landmarks", ((r, s) => {
      oi(r, this.h.faceLandmarks), v(this, s);
    })), this.g.attachEmptyPacketListener("face_landmarks", ((r) => {
      v(this, r);
    })), this.outputFaceBlendshapes && (I(e, "extra_blendshapes"), O(i, "FACE_BLENDSHAPES:extra_blendshapes"), this.g.attachProtoListener("extra_blendshapes", ((r, s) => {
      var o = this.h.faceBlendshapes;
      this.outputFaceBlendshapes && (r = Xi(r), o.push(Cs(r.g() ?? []))), v(this, s);
    })), this.g.attachEmptyPacketListener("extra_blendshapes", ((r) => {
      v(this, r);
    }))), this.g.attachProtoListener("left_hand_landmarks", ((r, s) => {
      oi(r, this.h.leftHandLandmarks), v(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_landmarks", ((r) => {
      v(this, r);
    })), this.g.attachProtoListener("left_hand_world_landmarks", ((r, s) => {
      var o = this.h.leftHandWorldLandmarks;
      r = ln(r), o.push(Gn(r)), v(this, s);
    })), this.g.attachEmptyPacketListener("left_hand_world_landmarks", ((r) => {
      v(this, r);
    })), this.g.attachProtoListener("right_hand_landmarks", ((r, s) => {
      oi(r, this.h.rightHandLandmarks), v(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_landmarks", ((r) => {
      v(this, r);
    })), this.g.attachProtoListener("right_hand_world_landmarks", ((r, s) => {
      var o = this.h.rightHandWorldLandmarks;
      r = ln(r), o.push(Gn(r)), v(this, s);
    })), this.g.attachEmptyPacketListener("right_hand_world_landmarks", ((r) => {
      v(this, r);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
q.prototype.detectForVideo = q.prototype.F, q.prototype.detect = q.prototype.D, q.prototype.setOptions = q.prototype.o, q.createFromModelPath = function(e, t) {
  return R(q, e, { baseOptions: { modelAssetPath: t } });
}, q.createFromModelBuffer = function(e, t) {
  return R(q, e, { baseOptions: { modelAssetBuffer: t } });
}, q.createFromOptions = function(e, t) {
  return R(q, e, t);
}, q.HAND_CONNECTIONS = Gs, q.POSE_CONNECTIONS = lc, q.FACE_LANDMARKS_LIPS = Ds, q.FACE_LANDMARKS_LEFT_EYE = Fs, q.FACE_LANDMARKS_LEFT_EYEBROW = Is, q.FACE_LANDMARKS_LEFT_IRIS = rc, q.FACE_LANDMARKS_RIGHT_EYE = Ns, q.FACE_LANDMARKS_RIGHT_EYEBROW = Bs, q.FACE_LANDMARKS_RIGHT_IRIS = sc, q.FACE_LANDMARKS_FACE_OVAL = js, q.FACE_LANDMARKS_CONTOURS = oc, q.FACE_LANDMARKS_TESSELATION = ac;
var He = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "input_image", "norm_rect", !0), this.j = { classifications: [] }, A(e = this.h = new Ul(), 0, 1, t = new K());
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return A(this.h, 0, 2, Pr(e, F(this.h, xs, 2))), this.l(e);
  }
  qa(e, t) {
    return this.j = { classifications: [] }, $e(this, e, t), this.j;
  }
  ra(e, t, n) {
    return this.j = { classifications: [] }, ht(this, e, n, t), this.j;
  }
  m() {
    var e = new Te();
    V(e, "input_image"), V(e, "norm_rect"), I(e, "classifications");
    const t = new Ie();
    Qe(t, Wu, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), W(n, "IMAGE:input_image"), W(n, "NORM_RECT:norm_rect"), O(n, "CLASSIFICATIONS:classifications"), n.o(t), je(e, n), this.g.attachProtoListener("classifications", ((i, r) => {
      this.j = (function(s) {
        const o = { classifications: xt(s, Lu, 1).map(((a) => Cs(F(a, xl, 4)?.g() ?? [], Ve(a, 2) ?? 0, Xe(a, 3) ?? ""))) };
        return xr(pn(s, 2)) != null && (o.timestampMs = xr(pn(s, 2)) ?? 0), o;
      })(zu(i)), v(this, r);
    })), this.g.attachEmptyPacketListener("classifications", ((i) => {
      v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
He.prototype.classifyForVideo = He.prototype.ra, He.prototype.classify = He.prototype.qa, He.prototype.setOptions = He.prototype.o, He.createFromModelPath = function(e, t) {
  return R(He, e, { baseOptions: { modelAssetPath: t } });
}, He.createFromModelBuffer = function(e, t) {
  return R(He, e, { baseOptions: { modelAssetBuffer: t } });
}, He.createFromOptions = function(e, t) {
  return R(He, e, t);
};
var Re = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !0), this.h = new Hl(), this.embeddings = { embeddings: [] }, A(e = this.h, 0, 1, t = new K());
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    var t = this.h, n = F(this.h, To, 2);
    return n = n ? n.clone() : new To(), e.l2Normalize !== void 0 ? qn(n, 1, e.l2Normalize) : "l2Normalize" in e && Y(n, 1), e.quantize !== void 0 ? qn(n, 2, e.quantize) : "quantize" in e && Y(n, 2), A(t, 0, 2, n), this.l(e);
  }
  xa(e, t) {
    return $e(this, e, t), this.embeddings;
  }
  ya(e, t, n) {
    return ht(this, e, n, t), this.embeddings;
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect"), I(e, "embeddings_out");
    const t = new Ie();
    Qe(t, Vu, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), O(n, "EMBEDDINGS:embeddings_out"), n.o(t), je(e, n), this.g.attachProtoListener("embeddings_out", ((i, r) => {
      i = Du(i), this.embeddings = (function(s) {
        return { embeddings: xt(s, Ou, 1).map(((o) => {
          const a = { headIndex: Ve(o, 3) ?? 0 ?? -1, headName: Xe(o, 4) ?? "" ?? "" };
          if (Ga(o, Mo, lr(o, 1)) !== void 0) o = Wt(o = F(o, Mo, lr(o, 1)), 1, Ft, Yt()), a.floatEmbedding = o.slice();
          else {
            const l = new Uint8Array(0);
            a.quantizedEmbedding = F(o, Ru, lr(o, 2))?.ma()?.h() ?? l;
          }
          return a;
        })), timestampMs: xr(pn(s, 2)) ?? 0 };
      })(i), v(this, r);
    })), this.g.attachEmptyPacketListener("embeddings_out", ((i) => {
      v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Re.cosineSimilarity = function(e, t) {
  if (e.floatEmbedding && t.floatEmbedding) e = Ro(e.floatEmbedding, t.floatEmbedding);
  else {
    if (!e.quantizedEmbedding || !t.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
    e = Ro(zo(e.quantizedEmbedding), zo(t.quantizedEmbedding));
  }
  return e;
}, Re.prototype.embedForVideo = Re.prototype.ya, Re.prototype.embed = Re.prototype.xa, Re.prototype.setOptions = Re.prototype.o, Re.createFromModelPath = function(e, t) {
  return R(Re, e, { baseOptions: { modelAssetPath: t } });
}, Re.createFromModelBuffer = function(e, t) {
  return R(Re, e, { baseOptions: { modelAssetBuffer: t } });
}, Re.createFromOptions = function(e, t) {
  return R(Re, e, t);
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
    Ji(e);
  }
}
Or.prototype.close = Or.prototype.close;
var Se = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !1), this.s = [], this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new Ts(), this.v = new Yl(), A(this.h, 0, 3, this.v), A(e = this.h, 0, 1, t = new K());
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? Y(this.h, 2, Sn(e.displayNamesLocale)) : "displayNamesLocale" in e && Y(this.h, 2), "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  J() {
    (function(e) {
      const t = xt(e.ca(), we, 1).filter(((n) => (Xe(n, 1) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));
      if (e.s = [], t.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
      t.length === 1 && (F(t[0], Ie, 7)?.l()?.g() ?? /* @__PURE__ */ new Map()).forEach(((n, i) => {
        e.s[Number(i)] = Xe(n, 1) ?? "";
      }));
    })(this);
  }
  segment(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.j = typeof t == "function" ? t : n, Jo(this), $e(this, e, i), Zo(this);
  }
  Ia(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.j = typeof n == "function" ? n : i, Jo(this), ht(this, e, r, t), Zo(this);
  }
  Ba() {
    return this.s;
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect");
    const t = new Ie();
    Qe(t, Vl, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), n.o(t), je(e, n), Ki(this, e), this.outputConfidenceMasks && (I(e, "confidence_masks"), O(n, "CONFIDENCE_MASKS:confidence_masks"), mn(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => vn(this, s, !0, !this.j))), v(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], v(this, i);
    }))), this.outputCategoryMask && (I(e, "category_mask"), O(n, "CATEGORY_MASK:category_mask"), mn(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = vn(this, i, !1, !this.j), v(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, v(this, i);
    }))), I(e, "quality_scores"), O(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, v(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Se.prototype.getLabels = Se.prototype.Ba, Se.prototype.segmentForVideo = Se.prototype.Ia, Se.prototype.segment = Se.prototype.segment, Se.prototype.setOptions = Se.prototype.o, Se.createFromModelPath = function(e, t) {
  return R(Se, e, { baseOptions: { modelAssetPath: t } });
}, Se.createFromModelBuffer = function(e, t) {
  return R(Se, e, { baseOptions: { modelAssetBuffer: t } });
}, Se.createFromOptions = function(e, t) {
  return R(Se, e, t);
};
var Dr = class {
  constructor(e, t, n) {
    this.confidenceMasks = e, this.categoryMask = t, this.qualityScores = n;
  }
  close() {
    this.confidenceMasks?.forEach(((e) => {
      e.close();
    })), this.categoryMask?.close();
  }
};
Dr.prototype.close = Dr.prototype.close;
var eh = class extends x {
  constructor(e) {
    super(e);
  }
}, nn = [0, ie, -2], xi = [0, gt, -3, $, gt, -1], Qo = [0, xi], ea = [0, xi, ie, -1], pr = class extends x {
  constructor(e) {
    super(e);
  }
}, ta = [0, gt, -1, $], th = class extends x {
  constructor(e) {
    super(e);
  }
}, na = class extends x {
  constructor(e) {
    super(e);
  }
}, Fr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15], cc = class extends x {
  constructor(e) {
    super(e);
  }
};
cc.prototype.g = Vi([0, fe, [0, Fr, j, xi, j, [0, xi, nn], j, Qo, j, [0, Qo, nn], j, ta, j, [0, gt, -3, $, Fe], j, [0, gt, -3, $], j, [0, G, gt, -2, $, ie, $, -1, 2, gt, nn], j, ea, j, [0, ea, nn], gt, nn, G, j, [0, gt, -3, $, nn, -1], j, [0, fe, ta]], G, [0, G, ie, -1, $]]);
var at = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect_in", !1), this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.h = new Ts(), this.s = new Yl(), A(this.h, 0, 3, this.s), A(e = this.h, 0, 1, t = new K());
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return "outputCategoryMask" in e && (this.outputCategoryMask = e.outputCategoryMask ?? !1), "outputConfidenceMasks" in e && (this.outputConfidenceMasks = e.outputConfidenceMasks ?? !0), super.l(e);
  }
  segment(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    this.j = typeof n == "function" ? n : i, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n = this.B + 1, i = new cc();
    const s = new na();
    var o = new eh();
    if (ut(o, 1, 255), A(s, 0, 12, o), t.keypoint && t.scribble) throw Error("Cannot provide both keypoint and scribble.");
    if (t.keypoint) {
      var a = new pr();
      qn(a, 3, !0), k(a, 1, t.keypoint.x), k(a, 2, t.keypoint.y), Bn(s, 5, Fr, a);
    } else {
      if (!t.scribble) throw Error("Must provide either a keypoint or a scribble.");
      for (a of (o = new th(), t.scribble)) qn(t = new pr(), 3, !0), k(t, 1, a.x), k(t, 2, a.y), yi(o, 1, pr, t);
      Bn(s, 15, Fr, o);
    }
    yi(i, 1, na, s), this.g.addProtoToStream(i.g(), "drishti.RenderData", "roi_in", n), $e(this, e, r);
    e: {
      try {
        const c = new Dr(this.confidenceMasks, this.categoryMask, this.qualityScores);
        if (!this.j) {
          var l = c;
          break e;
        }
        this.j(c);
      } finally {
        Ji(this);
      }
      l = void 0;
    }
    return l;
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "roi_in"), V(e, "norm_rect_in");
    const t = new Ie();
    Qe(t, Vl, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"), W(n, "IMAGE:image_in"), W(n, "ROI:roi_in"), W(n, "NORM_RECT:norm_rect_in"), n.o(t), je(e, n), Ki(this, e), this.outputConfidenceMasks && (I(e, "confidence_masks"), O(n, "CONFIDENCE_MASKS:confidence_masks"), mn(this, "confidence_masks"), this.g.ba("confidence_masks", ((i, r) => {
      this.confidenceMasks = i.map(((s) => vn(this, s, !0, !this.j))), v(this, r);
    })), this.g.attachEmptyPacketListener("confidence_masks", ((i) => {
      this.confidenceMasks = [], v(this, i);
    }))), this.outputCategoryMask && (I(e, "category_mask"), O(n, "CATEGORY_MASK:category_mask"), mn(this, "category_mask"), this.g.V("category_mask", ((i, r) => {
      this.categoryMask = vn(this, i, !1, !this.j), v(this, r);
    })), this.g.attachEmptyPacketListener("category_mask", ((i) => {
      this.categoryMask = void 0, v(this, i);
    }))), I(e, "quality_scores"), O(n, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", ((i, r) => {
      this.qualityScores = i, v(this, r);
    })), this.g.attachEmptyPacketListener("quality_scores", ((i) => {
      this.categoryMask = void 0, v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
at.prototype.segment = at.prototype.segment, at.prototype.setOptions = at.prototype.o, at.createFromModelPath = function(e, t) {
  return R(at, e, { baseOptions: { modelAssetPath: t } });
}, at.createFromModelBuffer = function(e, t) {
  return R(at, e, { baseOptions: { modelAssetBuffer: t } });
}, at.createFromOptions = function(e, t) {
  return R(at, e, t);
};
var Ye = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "input_frame_gpu", "norm_rect", !1), this.j = { detections: [] }, A(e = this.h = new Xl(), 0, 1, t = new K());
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return e.displayNamesLocale !== void 0 ? Y(this.h, 2, Sn(e.displayNamesLocale)) : "displayNamesLocale" in e && Y(this.h, 2), e.maxResults !== void 0 ? ut(this.h, 3, e.maxResults) : "maxResults" in e && Y(this.h, 3), e.scoreThreshold !== void 0 ? k(this.h, 4, e.scoreThreshold) : "scoreThreshold" in e && Y(this.h, 4), e.categoryAllowlist !== void 0 ? bi(this.h, 5, e.categoryAllowlist) : "categoryAllowlist" in e && Y(this.h, 5), e.categoryDenylist !== void 0 ? bi(this.h, 6, e.categoryDenylist) : "categoryDenylist" in e && Y(this.h, 6), this.l(e);
  }
  D(e, t) {
    return this.j = { detections: [] }, $e(this, e, t), this.j;
  }
  F(e, t, n) {
    return this.j = { detections: [] }, ht(this, e, n, t), this.j;
  }
  m() {
    var e = new Te();
    V(e, "input_frame_gpu"), V(e, "norm_rect"), I(e, "detections");
    const t = new Ie();
    Qe(t, qu, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.ObjectDetectorGraph"), W(n, "IMAGE:input_frame_gpu"), W(n, "NORM_RECT:norm_rect"), O(n, "DETECTIONS:detections"), n.o(t), je(e, n), this.g.attachProtoVectorListener("detections", ((i, r) => {
      for (const s of i) i = Sl(s), this.j.detections.push($l(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("detections", ((i) => {
      v(this, i);
    })), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Ye.prototype.detectForVideo = Ye.prototype.F, Ye.prototype.detect = Ye.prototype.D, Ye.prototype.setOptions = Ye.prototype.o, Ye.createFromModelPath = async function(e, t) {
  return R(Ye, e, { baseOptions: { modelAssetPath: t } });
}, Ye.createFromModelBuffer = function(e, t) {
  return R(Ye, e, { baseOptions: { modelAssetBuffer: t } });
}, Ye.createFromOptions = function(e, t) {
  return R(Ye, e, t);
};
var Ir = class {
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
    const t = new Ir(e.landmarks, e.worldLandmarks, e.segmentationMasks);
    if (!e.s) return t;
    e.s(t);
  } finally {
    Ji(e);
  }
}
Ir.prototype.close = Ir.prototype.close;
var Oe = class extends Me {
  constructor(e, t) {
    super(new qe(e, t), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = !1, A(e = this.h = new ql(), 0, 1, t = new K()), this.v = new jl(), A(this.h, 0, 3, this.v), this.j = new Bl(), A(this.h, 0, 2, this.j), ut(this.j, 4, 1), k(this.j, 2, 0.5), k(this.v, 2, 0.5), k(this.h, 4, 0.5);
  }
  get baseOptions() {
    return F(this.h, K, 1);
  }
  set baseOptions(e) {
    A(this.h, 0, 1, e);
  }
  o(e) {
    return "numPoses" in e && ut(this.j, 4, e.numPoses ?? 1), "minPoseDetectionConfidence" in e && k(this.j, 2, e.minPoseDetectionConfidence ?? 0.5), "minTrackingConfidence" in e && k(this.h, 4, e.minTrackingConfidence ?? 0.5), "minPosePresenceConfidence" in e && k(this.v, 2, e.minPosePresenceConfidence ?? 0.5), "outputSegmentationMasks" in e && (this.outputSegmentationMasks = e.outputSegmentationMasks ?? !1), this.l(e);
  }
  D(e, t, n) {
    const i = typeof t != "function" ? t : {};
    return this.s = typeof t == "function" ? t : n, ia(this), $e(this, e, i), ra(this);
  }
  F(e, t, n, i) {
    const r = typeof n != "function" ? n : {};
    return this.s = typeof n == "function" ? n : i, ia(this), ht(this, e, r, t), ra(this);
  }
  m() {
    var e = new Te();
    V(e, "image_in"), V(e, "norm_rect"), I(e, "normalized_landmarks"), I(e, "world_landmarks"), I(e, "segmentation_masks");
    const t = new Ie();
    Qe(t, $u, this.h);
    const n = new we();
    Be(n, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), W(n, "IMAGE:image_in"), W(n, "NORM_RECT:norm_rect"), O(n, "NORM_LANDMARKS:normalized_landmarks"), O(n, "WORLD_LANDMARKS:world_landmarks"), n.o(t), je(e, n), Ki(this, e), this.g.attachProtoVectorListener("normalized_landmarks", ((i, r) => {
      this.landmarks = [];
      for (const s of i) i = Qn(s), this.landmarks.push($i(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("normalized_landmarks", ((i) => {
      this.landmarks = [], v(this, i);
    })), this.g.attachProtoVectorListener("world_landmarks", ((i, r) => {
      this.worldLandmarks = [];
      for (const s of i) i = ln(s), this.worldLandmarks.push(Gn(i));
      v(this, r);
    })), this.g.attachEmptyPacketListener("world_landmarks", ((i) => {
      this.worldLandmarks = [], v(this, i);
    })), this.outputSegmentationMasks && (O(n, "SEGMENTATION_MASK:segmentation_masks"), mn(this, "segmentation_masks"), this.g.ba("segmentation_masks", ((i, r) => {
      this.segmentationMasks = i.map(((s) => vn(this, s, !0, !this.s))), v(this, r);
    })), this.g.attachEmptyPacketListener("segmentation_masks", ((i) => {
      this.segmentationMasks = [], v(this, i);
    }))), e = e.g(), this.setGraph(new Uint8Array(e), !0);
  }
};
Oe.prototype.detectForVideo = Oe.prototype.F, Oe.prototype.detect = Oe.prototype.D, Oe.prototype.setOptions = Oe.prototype.o, Oe.createFromModelPath = function(e, t) {
  return R(Oe, e, { baseOptions: { modelAssetPath: t } });
}, Oe.createFromModelBuffer = function(e, t) {
  return R(Oe, e, { baseOptions: { modelAssetBuffer: t } });
}, Oe.createFromOptions = function(e, t) {
  return R(Oe, e, t);
}, Oe.POSE_CONNECTIONS = lc;
let sn = null, Nr = "/mediapipe";
const Kh = (e) => {
  Nr = e;
}, nh = async () => {
  if (sn) return sn;
  const e = `${Nr}/wasm`, t = `${Nr}/models/face_landmarker.task`, n = await Ht.forVisionTasks(e);
  return sn = await Z.createFromOptions(n, {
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
  }), console.log("[GazeDebug] FaceLandmarker created with refineLandmarks: true (using local models)"), sn;
}, ih = (e, t) => {
  if (!sn) return null;
  const n = sn.detectForVideo(e, t);
  return Math.random() < 0.05 && n.faceLandmarks.length > 0, n;
};
var Br = function(e, t) {
  return Br = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, Br(e, t);
};
function Nt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Br(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function ki(e) {
  var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], i = 0;
  if (n) return n.call(e);
  if (e && typeof e.length == "number") return {
    next: function() {
      return e && i >= e.length && (e = void 0), { value: e && e[i++], done: !e };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function Si(e, t) {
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
function _i(e, t, n) {
  if (n || arguments.length === 2) for (var i = 0, r = t.length, s; i < r; i++)
    (s || !(i in t)) && (s || (s = Array.prototype.slice.call(t, 0, i)), s[i] = t[i]);
  return e.concat(s || Array.prototype.slice.call(t));
}
function Ze(e) {
  return typeof e == "function";
}
function uc(e) {
  var t = function(i) {
    Error.call(i), i.stack = new Error().stack;
  }, n = e(t);
  return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n;
}
var gr = uc(function(e) {
  return function(n) {
    e(this), this.message = n ? n.length + ` errors occurred during unsubscription:
` + n.map(function(i, r) {
      return r + 1 + ") " + i.toString();
    }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = n;
  };
});
function Kn(e, t) {
  if (e) {
    var n = e.indexOf(t);
    0 <= n && e.splice(n, 1);
  }
}
var Cn = (function() {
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
            for (var a = ki(o), l = a.next(); !l.done; l = a.next()) {
              var c = l.value;
              c.remove(this);
            }
          } catch (m) {
            t = { error: m };
          } finally {
            try {
              l && !l.done && (n = a.return) && n.call(a);
            } finally {
              if (t) throw t.error;
            }
          }
        else
          o.remove(this);
      var u = this.initialTeardown;
      if (Ze(u))
        try {
          u();
        } catch (m) {
          s = m instanceof gr ? m.errors : [m];
        }
      var h = this._finalizers;
      if (h) {
        this._finalizers = null;
        try {
          for (var p = ki(h), g = p.next(); !g.done; g = p.next()) {
            var b = g.value;
            try {
              sa(b);
            } catch (m) {
              s = s ?? [], m instanceof gr ? s = _i(_i([], Si(s)), Si(m.errors)) : s.push(m);
            }
          }
        } catch (m) {
          i = { error: m };
        } finally {
          try {
            g && !g.done && (r = p.return) && r.call(p);
          } finally {
            if (i) throw i.error;
          }
        }
      }
      if (s)
        throw new gr(s);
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
    n === t ? this._parentage = null : Array.isArray(n) && Kn(n, t);
  }, e.prototype.remove = function(t) {
    var n = this._finalizers;
    n && Kn(n, t), t instanceof e && t._removeParent(this);
  }, e.EMPTY = (function() {
    var t = new e();
    return t.closed = !0, t;
  })(), e;
})(), hc = Cn.EMPTY;
function dc(e) {
  return e instanceof Cn || e && "closed" in e && Ze(e.remove) && Ze(e.add) && Ze(e.unsubscribe);
}
function sa(e) {
  Ze(e) ? e() : e.unsubscribe();
}
var rh = {
  Promise: void 0
}, sh = {
  setTimeout: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setTimeout.apply(void 0, _i([e, t], Si(n)));
  },
  clearTimeout: function(e) {
    return clearTimeout(e);
  },
  delegate: void 0
};
function oh(e) {
  sh.setTimeout(function() {
    throw e;
  });
}
function oa() {
}
function pi(e) {
  e();
}
var Us = (function(e) {
  Nt(t, e);
  function t(n) {
    var i = e.call(this) || this;
    return i.isStopped = !1, n ? (i.destination = n, dc(n) && n.add(i)) : i.destination = ch, i;
  }
  return t.create = function(n, i, r) {
    return new jr(n, i, r);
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
})(Cn), ah = (function() {
  function e(t) {
    this.partialObserver = t;
  }
  return e.prototype.next = function(t) {
    var n = this.partialObserver;
    if (n.next)
      try {
        n.next(t);
      } catch (i) {
        ai(i);
      }
  }, e.prototype.error = function(t) {
    var n = this.partialObserver;
    if (n.error)
      try {
        n.error(t);
      } catch (i) {
        ai(i);
      }
    else
      ai(t);
  }, e.prototype.complete = function() {
    var t = this.partialObserver;
    if (t.complete)
      try {
        t.complete();
      } catch (n) {
        ai(n);
      }
  }, e;
})(), jr = (function(e) {
  Nt(t, e);
  function t(n, i, r) {
    var s = e.call(this) || this, o;
    return Ze(n) || !n ? o = {
      next: n ?? void 0,
      error: i ?? void 0,
      complete: r ?? void 0
    } : o = n, s.destination = new ah(o), s;
  }
  return t;
})(Us);
function ai(e) {
  oh(e);
}
function lh(e) {
  throw e;
}
var ch = {
  closed: !0,
  next: oa,
  error: lh,
  complete: oa
}, uh = (function() {
  return typeof Symbol == "function" && Symbol.observable || "@@observable";
})();
function hh(e) {
  return e;
}
function dh(e) {
  return e.length === 0 ? hh : e.length === 1 ? e[0] : function(n) {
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
    var r = this, s = ph(t) ? t : new jr(t, n, i);
    return pi(function() {
      var o = r, a = o.operator, l = o.source;
      s.add(a ? a.call(s, l) : l ? r._subscribe(s) : r._trySubscribe(s));
    }), s;
  }, e.prototype._trySubscribe = function(t) {
    try {
      return this._subscribe(t);
    } catch (n) {
      t.error(n);
    }
  }, e.prototype.forEach = function(t, n) {
    var i = this;
    return n = la(n), new n(function(r, s) {
      var o = new jr({
        next: function(a) {
          try {
            t(a);
          } catch (l) {
            s(l), o.unsubscribe();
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
  }, e.prototype[uh] = function() {
    return this;
  }, e.prototype.pipe = function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    return dh(t)(this);
  }, e.prototype.toPromise = function(t) {
    var n = this;
    return t = la(t), new t(function(i, r) {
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
function la(e) {
  var t;
  return (t = e ?? rh.Promise) !== null && t !== void 0 ? t : Promise;
}
function fh(e) {
  return e && Ze(e.next) && Ze(e.error) && Ze(e.complete);
}
function ph(e) {
  return e && e instanceof Us || fh(e) && dc(e);
}
function gh(e) {
  return Ze(e?.lift);
}
function mh(e) {
  return function(t) {
    if (gh(t))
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
function yh(e, t, n, i, r) {
  return new bh(e, t, n, i, r);
}
var bh = (function(e) {
  Nt(t, e);
  function t(n, i, r, s, o, a) {
    var l = e.call(this, n) || this;
    return l.onFinalize = o, l.shouldUnsubscribe = a, l._next = i ? function(c) {
      try {
        i(c);
      } catch (u) {
        n.error(u);
      }
    } : e.prototype._next, l._error = s ? function(c) {
      try {
        s(c);
      } catch (u) {
        n.error(u);
      } finally {
        this.unsubscribe();
      }
    } : e.prototype._error, l._complete = r ? function() {
      try {
        r();
      } catch (c) {
        n.error(c);
      } finally {
        this.unsubscribe();
      }
    } : e.prototype._complete, l;
  }
  return t.prototype.unsubscribe = function() {
    var n;
    if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
      var i = this.closed;
      e.prototype.unsubscribe.call(this), !i && ((n = this.onFinalize) === null || n === void 0 || n.call(this));
    }
  }, t;
})(Us), vh = uc(function(e) {
  return function() {
    e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
  };
}), Un = (function(e) {
  Nt(t, e);
  function t() {
    var n = e.call(this) || this;
    return n.closed = !1, n.currentObservers = null, n.observers = [], n.isStopped = !1, n.hasError = !1, n.thrownError = null, n;
  }
  return t.prototype.lift = function(n) {
    var i = new ca(this, this);
    return i.operator = n, i;
  }, t.prototype._throwIfClosed = function() {
    if (this.closed)
      throw new vh();
  }, t.prototype.next = function(n) {
    var i = this;
    pi(function() {
      var r, s;
      if (i._throwIfClosed(), !i.isStopped) {
        i.currentObservers || (i.currentObservers = Array.from(i.observers));
        try {
          for (var o = ki(i.currentObservers), a = o.next(); !a.done; a = o.next()) {
            var l = a.value;
            l.next(n);
          }
        } catch (c) {
          r = { error: c };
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
    pi(function() {
      if (i._throwIfClosed(), !i.isStopped) {
        i.hasError = i.isStopped = !0, i.thrownError = n;
        for (var r = i.observers; r.length; )
          r.shift().error(n);
      }
    });
  }, t.prototype.complete = function() {
    var n = this;
    pi(function() {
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
    return s || o ? hc : (this.currentObservers = null, a.push(n), new Cn(function() {
      i.currentObservers = null, Kn(a, n);
    }));
  }, t.prototype._checkFinalizedStatuses = function(n) {
    var i = this, r = i.hasError, s = i.thrownError, o = i.isStopped;
    r ? n.error(s) : o && n.complete();
  }, t.prototype.asObservable = function() {
    var n = new aa();
    return n.source = this, n;
  }, t.create = function(n, i) {
    return new ca(n, i);
  }, t;
})(aa), ca = (function(e) {
  Nt(t, e);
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
    return (r = (i = this.source) === null || i === void 0 ? void 0 : i.subscribe(n)) !== null && r !== void 0 ? r : hc;
  }, t;
})(Un), wh = {
  now: function() {
    return Date.now();
  }
}, xh = (function(e) {
  Nt(t, e);
  function t(n, i) {
    return e.call(this) || this;
  }
  return t.prototype.schedule = function(n, i) {
    return this;
  }, t;
})(Cn), ua = {
  setInterval: function(e, t) {
    for (var n = [], i = 2; i < arguments.length; i++)
      n[i - 2] = arguments[i];
    return setInterval.apply(void 0, _i([e, t], Si(n)));
  },
  clearInterval: function(e) {
    return clearInterval(e);
  },
  delegate: void 0
}, kh = (function(e) {
  Nt(t, e);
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
      this.work = this.state = this.scheduler = null, this.pending = !1, Kn(s, this), i != null && (this.id = this.recycleAsyncId(r, i, null)), this.delay = null, e.prototype.unsubscribe.call(this);
    }
  }, t;
})(xh), ha = (function() {
  function e(t, n) {
    n === void 0 && (n = e.now), this.schedulerActionCtor = t, this.now = n;
  }
  return e.prototype.schedule = function(t, n, i) {
    return n === void 0 && (n = 0), new this.schedulerActionCtor(this, t).schedule(i, n);
  }, e.now = wh.now, e;
})(), Sh = (function(e) {
  Nt(t, e);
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
})(ha), _h = new Sh(kh);
function Eh(e) {
  return e && Ze(e.schedule);
}
function Ah(e) {
  return e[e.length - 1];
}
function Mh(e) {
  return Eh(Ah(e)) ? e.pop() : void 0;
}
function da(e, t, n, i, r) {
  i === void 0 && (i = 0), r === void 0 && (r = !1);
  var s = t.schedule(function() {
    n(), r ? e.add(this.schedule(null, i)) : this.unsubscribe();
  }, i);
  if (e.add(s), !r)
    return s;
}
function Th(e) {
  for (var t, n, i = [], r = 1; r < arguments.length; r++)
    i[r - 1] = arguments[r];
  var s = (t = Mh(i)) !== null && t !== void 0 ? t : _h, o = (n = i[0]) !== null && n !== void 0 ? n : null, a = i[1] || 1 / 0;
  return mh(function(l, c) {
    var u = [], h = !1, p = function(m) {
      var y = m.buffer, w = m.subs;
      w.unsubscribe(), Kn(u, m), c.next(y), h && g();
    }, g = function() {
      if (u) {
        var m = new Cn();
        c.add(m);
        var y = [], w = {
          buffer: y,
          subs: m
        };
        u.push(w), da(m, s, function() {
          return p(w);
        }, e);
      }
    };
    o !== null && o >= 0 ? da(c, s, g, o, !0) : h = !0, g();
    var b = yh(c, function(m) {
      var y, w, L = u.slice();
      try {
        for (var N = ki(L), B = N.next(); !B.done; B = N.next()) {
          var E = B.value, C = E.buffer;
          C.push(m), a <= C.length && p(E);
        }
      } catch (ee) {
        y = { error: ee };
      } finally {
        try {
          B && !B.done && (w = N.return) && w.call(N);
        } finally {
          if (y) throw y.error;
        }
      }
    }, function() {
      for (; u?.length; )
        c.next(u.shift().buffer);
      b?.unsubscribe(), c.complete(), c.unsubscribe();
    }, void 0, function() {
      return u = null;
    });
    l.subscribe(b);
  });
}
class Ch {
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
class Jt extends Ch {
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
const mr = {
  // RxJS buffer window for combining analyzer events
  timeWindowMs: 50,
  priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"],
  enableBlending: !0
}, De = {
  // Mirroring layer: gaze, pupil, breathing, etc.
  gaze: {
    sensitivity: 4,
    centerX: 0.5,
    centerY: 0.4,
    smoothingAlpha: 0.2,
    logIntervalMs: 1e3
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
}, pt = {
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
        minAmplitude: 2.5,
        maxAmplitude: 50,
        minOscillations: 1,
        minFrequency: 0.5,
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
}, gi = {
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
class Ph extends Jt {
  constructor(t = {}) {
    super("emotion", {
      enabled: t.enabled !== !1,
      priority: t.priority || 50
    }), this.neutralThreshold = t.neutralThreshold || Hn.emotions.neutralThreshold, this.confidenceSmoothing = t.confidenceSmoothing || Hn.emotions.confidenceSmoothing, this.maxHistorySize = t.maxHistorySize || Hn.emotions.maxHistorySize, this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0, this.emotionHistory = [], this._lastLoggedEmotion = null;
  }
  /**
   * Process face result and detect emotions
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
    const r = (ve) => i.categories.find((Ce) => Ce.categoryName === ve)?.score || 0, s = r("mouthSmileLeft"), o = r("mouthSmileRight"), a = r("cheekSquintLeft"), l = r("cheekSquintRight"), c = (s + o) / 2 * 0.7 + (a + l) / 2 * 0.3, u = r("browInnerUp"), h = r("mouthFrownLeft"), p = r("mouthFrownRight"), g = r("eyeLookDownLeft"), b = r("eyeLookDownRight"), m = u * 0.4 + (h + p) / 2 * 0.3 + (g + b) / 2 * 0.3, y = r("browDownLeft"), w = r("browDownRight"), L = r("eyeSquintLeft"), N = r("eyeSquintRight"), B = r("mouthPucker"), E = (y + w) / 2 * 0.5 + (L + N) / 2 * 0.3 + B * 0.2, C = r("eyeWideLeft"), ee = r("eyeWideRight"), re = r("browOuterUpLeft"), me = r("browOuterUpRight"), de = r("jawOpen"), te = (C + ee) / 2 * 0.4 + (re + me) / 2 * 0.3 + de * 0.3, ye = [
      { name: "happy", score: c },
      { name: "sad", score: m },
      { name: "angry", score: E },
      { name: "surprised", score: te }
    ].reduce((ve, Ce) => Ce.score > ve.score ? Ce : ve);
    ye.score > this.neutralThreshold ? this.currentEmotion !== ye.name ? (this.currentEmotion = ye.name, this.emotionConfidence = ye.score, this.emotionStartTime = n) : this.emotionConfidence = this.emotionConfidence * this.confidenceSmoothing + ye.score * (1 - this.confidenceSmoothing) : (this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0), this.emotionHistory.push({
      timestamp: n,
      emotion: this.currentEmotion,
      confidence: this.emotionConfidence
    }), this.emotionHistory.length > this.maxHistorySize && this.emotionHistory.shift(), this.emitEvent({
      type: "emotion",
      timestamp: n,
      data: {
        emotion: this.currentEmotion,
        confidence: this.emotionConfidence,
        startTime: this.emotionStartTime,
        duration: this.emotionStartTime > 0 ? n - this.emotionStartTime : 0,
        scores: {
          happy: c,
          sad: m,
          angry: E,
          surprised: te
        }
      },
      confidence: this.emotionConfidence,
      priority: this.defaultPriority
    }), (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.currentEmotion) && (this._lastLoggedEmotion = this.currentEmotion, console.log("[EmotionAnalyzer] Emotion Changed:", {
      newEmotion: this.currentEmotion,
      confidence: this.emotionConfidence.toFixed(2),
      scores: {
        happy: c.toFixed(2),
        sad: m.toFixed(2),
        angry: E.toFixed(2),
        surprised: te.toFixed(2)
      }
    }));
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.currentEmotion = "neutral", this.emotionConfidence = 0, this.emotionStartTime = 0, this.emotionHistory = [], this._lastLoggedEmotion = null, super.reset();
  }
}
class Lh extends Jt {
  constructor(t = {}) {
    super("blink", {
      enabled: t.enabled !== !1,
      priority: t.priority || 100
      // High priority - blinks are important
    }), this.blinkThreshold = t.blinkThreshold || gi.blink.blinkThreshold, this.blinkWindowMs = t.blinkWindowMs || gi.blink.blinkWindowMs, this.maxHistorySize = t.maxHistorySize || gi.blink.maxHistorySize, this.isBlinking = !1, this.blinkStartTime = 0, this.lastBlinkTime = 0, this.blinkCount = 0, this.blinks = [], this.eyelidOpenness = 0.8;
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
    const r = i.categories.find((w) => w.categoryName === "eyeBlinkLeft")?.score || 0, s = i.categories.find((w) => w.categoryName === "eyeBlinkRight")?.score || 0, o = (r + s) / 2, a = i.categories.find((w) => w.categoryName === "eyeWideLeft")?.score || 0, l = i.categories.find((w) => w.categoryName === "eyeWideRight")?.score || 0, c = i.categories.find((w) => w.categoryName === "eyeSquintLeft")?.score || 0, u = i.categories.find((w) => w.categoryName === "eyeSquintRight")?.score || 0, h = (a + l) / 2, g = 0.8 - (c + u) / 2 * 0.6 + h * 0.3;
    if (this.eyelidOpenness = Math.max(0.2, Math.min(1, g)), this.isBlinking, o > this.blinkThreshold && !this.isBlinking)
      this.isBlinking = !0, this.blinkStartTime = n;
    else if (o <= this.blinkThreshold && this.isBlinking) {
      this.isBlinking = !1;
      const w = n - this.blinkStartTime;
      this.blinks.push({ timestamp: n, duration: w }), this.blinkCount++, this.lastBlinkTime = n, this.emitEvent({
        type: "blink",
        timestamp: n,
        data: {
          duration: w,
          blinkCount: this.blinkCount
        },
        confidence: 1,
        priority: this.defaultPriority
      });
    }
    const b = n - this.blinkWindowMs, y = this.blinks.filter((w) => w.timestamp > b).length;
    this.emitEvent({
      type: "blink_state",
      timestamp: n,
      data: {
        isBlinking: this.isBlinking,
        blinkScore: o,
        eyelidOpenness: this.eyelidOpenness,
        blinkRatePerMin: y,
        blinkCount: this.blinkCount
      },
      confidence: 1,
      priority: this.defaultPriority
    }), this.blinks = this.blinks.filter((w) => w.timestamp > b), this.blinks.length > this.maxHistorySize && (this.blinks = this.blinks.slice(-this.maxHistorySize));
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
class zh extends Jt {
  constructor(t = {}) {
    super("gaze", {
      enabled: t.enabled !== !1,
      priority: t.priority || 30
      // Lower priority - continuous tracking
    }), this.sensitivity = t.sensitivity || De.gaze.sensitivity, this.centerX = t.centerX || De.gaze.centerX, this.centerY = t.centerY || De.gaze.centerY, this.smoothingAlpha = t.smoothingAlpha || De.gaze.smoothingAlpha, this.logInterval = t.logInterval || De.gaze.logIntervalMs, this.rawGazeX = 0.5, this.rawGazeY = 0.5, this.gazeX = 0.5, this.gazeY = 0.5, this.calibrationMapping = null, this.lastLogTime = 0;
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
      const s = i[468], o = i[473], a = (s.x + o.x) / 2, l = (s.y + o.y) / 2;
      let c = this.centerX - (a - this.centerX) * this.sensitivity, u = this.centerY + (l - this.centerY) * this.sensitivity * 0.8;
      c = Math.max(0, Math.min(1, c)), u = Math.max(0, Math.min(1, u)), this.rawGazeX = this.rawGazeX + (c - this.rawGazeX) * this.smoothingAlpha, this.rawGazeY = this.rawGazeY + (u - this.rawGazeY) * this.smoothingAlpha;
      let h = this.rawGazeX, p = this.rawGazeY;
      if (this.calibrationMapping) {
        const w = (this.rawGazeX - this.calibrationMapping.minX) / (this.calibrationMapping.maxX - this.calibrationMapping.minX), L = (this.rawGazeY - this.calibrationMapping.minY) / (this.calibrationMapping.maxY - this.calibrationMapping.minY);
        h = w, p = L;
      }
      const g = h * (window.innerWidth || 1920), b = p * (window.innerHeight || 1080);
      this.gazeX = this.gazeX + (g - this.gazeX) * this.smoothingAlpha, this.gazeY = this.gazeY + (b - this.gazeY) * this.smoothingAlpha;
      const m = Math.max(0, Math.min(1, h)), y = Math.max(0, Math.min(1, p));
      this.emitEvent({
        type: "gaze",
        timestamp: n,
        data: {
          gazeX: m,
          gazeY: y,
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
class fc {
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
   * @returns {number|null} - Estimated pupil dilation ratio (0-1)
   */
  detectPupil(t) {
    if (!t || t.length < 478)
      return null;
    const n = this.estimateEyeDilation(t, 468, 469, 471, 470, 472), i = this.estimateEyeDilation(t, 473, 474, 476, 475, 477);
    if (n === null && i === null) return null;
    let r = 0;
    return n !== null && i !== null ? r = (n + i) / 2 : r = n !== null ? n : i, this.history.push(r), this.history.length > this.HISTORY_SIZE && this.history.shift(), this.history.reduce((o, a) => o + a, 0) / this.history.length;
  }
  /**
   * Estimate dilation for a single eye
   */
  estimateEyeDilation(t, n, i, r, s, o) {
    const a = t[i], l = t[r], c = t[s], u = t[o];
    if (!a || !l || !c || !u) return null;
    const h = Math.hypot(a.x - l.x, a.y - l.y), g = Math.hypot(c.x - u.x, c.y - u.y) / h;
    return 0.3 + (Math.min(1, Math.max(0.4, g)) - 0.4) / 0.6 * 0.4;
  }
}
class Rh extends Jt {
  constructor(t = {}) {
    super("pupil", {
      enabled: t.enabled !== !1,
      priority: t.priority || 40
    }), this.useGeometric = t.useGeometric !== !1, this.useBlendshape = t.useBlendshape !== !1, this.baselineWindowMs = t.baselineWindowMs || 5e3, this.frameThrottle = t.frameThrottle || 2, this.maxHistorySize = t.maxHistorySize || 100, this.pupilDetector = null, this.useGeometric && (this.pupilDetector = new fc(), this.pupilDetector.initialize().catch((n) => {
      console.error("[PupilAnalyzer] Failed to initialize pupil detector:", n);
    })), this.pupilDilation = 0.5, this.pupilHistory = [], this.baselinePupilSize = 0.5, this.pupilFrameCounter = 0, this.leftPupilDilation = 0, this.rightPupilDilation = 0, this.avgPupilDilation = 0;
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
        o = this.pupilDetector.detectPupil(r);
      } catch (c) {
        console.error("[PupilAnalyzer] Error in geometric detection:", c);
      }
    this.useBlendshape && s && s.categories && (a = this.estimateFromBlendshapes(r, s));
    const l = o !== null ? o : a !== null ? a : null;
    if (l !== null) {
      this.pupilHistory.push({
        ratio: l,
        timestamp: n
      });
      const c = n - this.baselineWindowMs;
      if (this.pupilHistory = this.pupilHistory.filter((p) => p.timestamp > c), this.pupilHistory.length > 15) {
        const p = this.pupilHistory.reduce((g, b) => g + b.ratio, 0);
        this.baselinePupilSize = p / this.pupilHistory.length;
      }
      this.pupilDilation = l, this.avgPupilDilation = l;
      const u = this.pupilDilation > this.baselinePupilSize * 1.2, h = this.pupilDilation < this.baselinePupilSize * 0.8;
      this.emitEvent({
        type: "pupil_dilation",
        timestamp: n,
        data: {
          pupilDilation: this.pupilDilation,
          baseline: this.baselinePupilSize,
          isDilated: u,
          isConstricted: h,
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
    return this.leftPupilDilation = Math.min(100, Math.max(0, s - i * 30 + o)), this.rightPupilDilation = Math.min(100, Math.max(0, s - r * 30 + o)), this.avgPupilDilation = (this.leftPupilDilation + this.rightPupilDilation) / 2, 0.3 + this.avgPupilDilation / 100 * 0.4;
  }
  /**
   * Reset analyzer state
   */
  reset() {
    this.pupilDilation = 0.5, this.pupilHistory = [], this.baselinePupilSize = 0.5, this.pupilFrameCounter = 0, this.leftPupilDilation = 0, this.rightPupilDilation = 0, this.avgPupilDilation = 0, super.reset();
  }
}
class Oh extends Jt {
  constructor(t = {}) {
    super("breathing", {
      enabled: t.enabled !== !1,
      priority: t.priority || 20
      // Lower priority - subtle effect
    }), this.historyWindowMs = t.historyWindowMs || De.breathing.historyWindowMs, this.minHistorySize = t.minHistorySize || De.breathing.minHistorySize, this.analysisWindowSize = t.analysisWindowSize || De.breathing.analysisWindowSize, this.minAnalysisSize = t.minAnalysisSize || De.breathing.minAnalysisSize, this.smoothingWindow = t.smoothingWindow || De.breathing.smoothingWindow, this.peakThreshold = t.peakThreshold || De.breathing.peakThreshold, this.minBreathingRate = t.minBreathingRate || De.breathing.minBreathingRate, this.maxBreathingRate = t.maxBreathingRate || De.breathing.maxBreathingRate, this.breathingHistory = [], this.breathingRate = 15, this.breathingPhase = 0.5;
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
      i.push(a.reduce((l, c) => l + c, 0) / a.length);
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
    if (this.breathingHistory = this.breathingHistory.filter((l) => l.timestamp > r), this.breathingHistory.length < this.minHistorySize)
      return;
    const s = this.breathingHistory.map((l) => l.y), o = this.smoothSignal(s, this.smoothingWindow), a = this.detectPeaks(o, this.peakThreshold);
    if (a.length >= 2) {
      const l = [];
      for (let h = 1; h < a.length; h++) {
        const p = this.breathingHistory[a[h]].timestamp - this.breathingHistory[a[h - 1]].timestamp;
        l.push(p);
      }
      const u = 6e4 / (l.reduce((h, p) => h + p, 0) / l.length);
      this.breathingRate = Math.round(
        Math.max(this.minBreathingRate, Math.min(this.maxBreathingRate, u))
      );
    }
    if (o && o.length > 0) {
      const l = o.slice(-this.analysisWindowSize);
      if (l.length < this.minAnalysisSize)
        return;
      let c = 0, u = 0, h = 0, p = 0;
      const g = l.length;
      for (let E = 0; E < g; E++)
        c += E, u += l[E], h += E * l[E], p += E * E;
      const b = (g * h - c * u) / (g * p - c * c), m = (u - b * c) / g, y = l.map((E, C) => E - (b * C + m)), w = y[y.length - 1], L = Math.min(...y), B = Math.max(...y) - L;
      if (B > 1e-3) {
        let E = (w - L) / B;
        this.breathingPhase = 1 - E;
      } else
        this.breathingPhase = 0.5;
    }
    this.emitEvent({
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
class Dh extends Jt {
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
class pc {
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
    const n = t[1], i = t[168], r = t[10], s = t[152], o = t[234], a = t[454], l = t[33], c = t[263], u = n && i, h = r || s, p = l && c;
    if (!u || !h || !p)
      return this.previousPose ? {
        ...this.previousPose,
        timestamp: performance.now()
      } : (Math.random() < 0.1 && console.log("[HeadPoseTracker] Missing landmarks:", {
        hasNose: !!u,
        hasVerticalRef: !!h,
        hasEyes: !!p,
        noseTip: !!n,
        noseBase: !!i,
        forehead: !!r,
        chin: !!s,
        leftEye: !!l,
        rightEye: !!c,
        landmarkCount: t.length
      }), null);
    const g = this.calculatePitch(n, r, s), b = this.calculateYaw(o, a, n, i), m = this.calculateRoll(l, c), y = {
      pitch: g,
      yaw: b,
      roll: m,
      timestamp: performance.now()
    }, w = this.smoothPose(y), L = this.calculateVelocity(w);
    return {
      ...w,
      velocity: L
    };
  }
  /**
   * Calculate pitch angle (up/down rotation)
   * Uses vertical distance between nose tip and forehead/chin
   */
  calculatePitch(t, n, i) {
    const r = t.y, s = n.y, o = i.y, a = o - s, l = (s + o) / 2, u = -((r - l) / a) * 60;
    return this.clampAngle(u);
  }
  /**
   * Calculate yaw angle (left/right rotation)
   * Uses horizontal symmetry of ears/nose, or falls back when ears unavailable
   */
  calculateYaw(t, n, i, r) {
    if (t && n) {
      const s = t.x, o = n.x, a = (s + o) / 2, l = i.x, c = Math.abs(o - s);
      if (c > 0) {
        const h = (l - a) / c * 90;
        return this.clampAngle(h);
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
class gc {
  constructor(t = {}) {
    this.sensitivity = t.sensitivity || 0.7, this.minDuration = t.minDuration || 300, this.poseHistory = new Fh(90), this.lastGestureTime = 0, this.gestureCooldown = 500;
    const n = pt.gestures.detector;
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
    const i = this.detectHeadWobble();
    if (i)
      return this.lastGestureTime = n, i;
    const r = this.detectUpwardNod();
    if (r)
      return this.lastGestureTime = n, r;
    const s = this.detectVerticalNod();
    if (s)
      return this.lastGestureTime = n, s;
    const o = this.detectHorizontalShake();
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
    const n = this.thresholds.verticalNod, i = t.map((b) => b.pitch), r = Math.max(...i) - Math.min(...i);
    if (r < n.minAmplitude)
      return null;
    const s = [...i].sort((b, m) => b - m), o = s[Math.floor(s.length / 2)], a = r * 0.3, l = this.findPeaksRelative(i, o, a), c = this.findTroughsRelative(i, o, a), u = Math.min(l.length, c.length);
    if (u < n.minOscillations)
      return null;
    const h = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, p = u / h;
    if (p < n.minFrequency || p > n.maxFrequency || r > n.maxAmplitude)
      return null;
    let g = "normal";
    return p > 2 ? g = "quick" : p < 1 && (g = "slow"), {
      type: "verticalNod",
      confidence: this.calculateConfidence(r, p, u),
      speed: g,
      oscillations: u,
      amplitude: Math.round(r),
      frequency: Math.round(p * 10) / 10,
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
    const n = this.thresholds.horizontalShake, i = t.map((y) => y.yaw), r = Math.max(...i) - Math.min(...i), s = n.minAmplitude - 0.5;
    if (r < s)
      return null;
    const o = [...i].sort((y, w) => y - w), a = o[Math.floor(o.length / 2)], l = r * 0.3, c = this.findPeaksRelative(i, a, l), u = this.findTroughsRelative(i, a, l), h = Math.min(c.length, u.length);
    if (h < n.minOscillations)
      return null;
    const p = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, g = h / p;
    if (g < n.minFrequency || g > n.maxFrequency || r > n.maxAmplitude || h < 2 && r < 20)
      return null;
    let b = "normal";
    return g > 2.5 ? b = "quick" : g < 1 && (b = "slow"), {
      type: "horizontalShake",
      confidence: this.calculateConfidence(r, g, h),
      speed: b,
      oscillations: h,
      amplitude: Math.round(r),
      frequency: Math.round(g * 10) / 10,
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Detect head tilt to side
   */
  detectHeadTilt() {
    const t = this.poseHistory.getWindow(1e3);
    if (t.length < 10) return null;
    const n = this.thresholds.headTilt, i = t.slice(-10).map((a) => a.roll), r = i.reduce((a, l) => a + l, 0) / i.length;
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
    const n = this.thresholds.upwardNod, i = t.map((u) => u.pitch), r = t.map((u) => u.velocity.pitch), s = Math.max(...r), o = Math.min(...i), l = Math.max(...i) - o;
    return l < n.minAngle || s < 30 || this.findPeaks(i, n.minAngle).length > 1 ? null : {
      type: "upwardNod",
      confidence: Math.min(0.9, l / 20),
      amplitude: Math.round(l),
      timestamp: t[t.length - 1].timestamp
    };
  }
  /**
   * Detect head wobble (South Asian gesture)
   */
  detectHeadWobble() {
    const t = this.poseHistory.getWindow(1500);
    if (t.length < 20) return null;
    const n = this.thresholds.headWobble, i = t.map((u) => u.roll), r = this.countZeroCrossings(i);
    if (r < n.minOscillations * 2) return null;
    const s = Math.max(...i) - Math.min(...i);
    if (s < n.minAmplitude || s > n.maxAmplitude)
      return null;
    const o = this.calculateSmoothness(i);
    if (o < n.smoothness) return null;
    const a = (t[t.length - 1].timestamp - t[0].timestamp) / 1e3, c = r / (2 * a) > 2 ? "fast" : "slow";
    return {
      type: "headWobble",
      confidence: o,
      speed: c,
      oscillations: Math.floor(r / 2),
      amplitude: Math.round(s),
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
class mc {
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
    this.manualOverride = t, console.log(`[CulturalMapper] Manual context set to: ${t}`);
  }
  /**
   * Clear manual override and return to behavioral inference
   */
  clearManualContext() {
    this.manualOverride = null, console.log("[CulturalMapper] Manual context cleared, using behavioral inference");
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
    }, this.disambiguationMode = "neutral", console.log("[CulturalMapper] Observations reset");
  }
}
class Ih extends Jt {
  constructor(t = {}) {
    super("gesture", {
      enabled: t.enabled !== !1,
      priority: t.priority || 60
      // Higher than emotions (50) but lower than states (100)
    }), this.minConfidence = t.minConfidence || pt.gestures.analyzer.minConfidence, this.cooldown = t.cooldown || pt.gestures.analyzer.cooldownMs, this.sensitivity = t.sensitivity || pt.gestures.analyzer.sensitivity, this.headPoseTracker = new pc(), this.gestureDetector = new gc({
      sensitivity: this.sensitivity,
      minDuration: pt.gestures.analyzer.gestureMinDurationMs
    }), this.culturalMapper = new mc(), this.lastGestureTime = 0, this.lastPoseTime = 0, this.poseTrackingInterval = pt.gestures.analyzer.poseTrackingInterval, this.frameCount = 0, this.poseExtractionCount = 0, this.poseExtractionFailures = 0, this.enabledGestures = {
      verticalNod: !0,
      horizontalShake: !0,
      headTilt: !0,
      upwardNod: !0,
      headWobble: !0
    }, this.gestureInstances = {}, console.log("[HeadGestureAnalyzer] Initialized:", {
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
      this.frameCount % 60 === 0 && console.log("[HeadGestureAnalyzer] No face landmarks available");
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
            a > 50 && console.warn("[HeadGestureAnalyzer] High pose extraction failure rate:", {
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
        (o.type === "verticalNod" || o.type === "horizontalShake") && console.log("[HeadGestureAnalyzer] Micro gesture detected:", {
          type: o.type,
          amplitude: o.amplitude,
          oscillations: o.oscillations,
          frequency: o.frequency,
          confidence: o.confidence,
          timestamp: o.timestamp
        }), this.updateGestureInstance(o, r);
      } catch (r) {
        console.warn("[HeadGestureAnalyzer] Error processing gesture:", r), this.handleError(r);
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
    const i = t.type, r = pt.gestures.instanceConfig[i];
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
    let s = this.gestureInstances[i];
    if (!s || !s.active)
      s = {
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
      const a = n - (s.prevTime || n);
      s.prevTime = n, a > 0 && (s.intervalSum += a, s.intervalCount += 1), s.lastTime = n, s.confidenceMax = Math.max(s.confidenceMax, t.confidence || 0);
    }
    const o = s.lastTime - s.startTime;
    if (!s.isLong && o >= r.long.minDurationMs && s.microCount >= r.long.minMicroCount) {
      s.isLong = !0;
      const a = s.intervalCount > 0 ? s.intervalSum / s.intervalCount : 0;
      this.emitGestureInstance(s, {
        category: "long",
        phase: "begin",
        microCount: s.microCount,
        durationMs: o,
        avgInterEventMs: a
      }), s.emittedBegin = !0;
    }
    r.long.maxDurationMs && o >= r.long.maxDurationMs && this.finalizeInstance(i, n, { forced: !0 });
  }
  /**
   * Check for gesture instances that should be completed due to inactivity.
   * @param {number} now
   */
  checkForCompletedInstances(t) {
    const n = pt.gestures.instanceConfig;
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
    const r = this.gestureInstances[t], s = pt.gestures.instanceConfig[t];
    if (!r || !r.active || !s) return;
    const o = r.lastTime - r.startTime, a = r.intervalCount > 0 ? r.intervalSum / r.intervalCount : 0;
    let l = "short";
    o >= s.long.minDurationMs && r.microCount >= s.long.minMicroCount && (l = "long");
    const c = r.confidenceMax || 0, u = l === "short" ? Math.min(this.minConfidence, 0.2) : this.minConfidence;
    if (c < u) {
      console.log("[HeadGestureAnalyzer] Instance dropped (low confidence):", {
        type: t,
        category: l,
        instanceConfidence: c.toFixed(2),
        minRequired: u.toFixed(2),
        microCount: r.microCount,
        durationMs: o
      }), r.active = !1;
      return;
    }
    if (n - this.lastGestureTime < this.cooldown) {
      console.log("[HeadGestureAnalyzer] Instance dropped (cooldown):", {
        type: t,
        category: l,
        timeSinceLast: (n - this.lastGestureTime).toFixed(0) + "ms",
        cooldown: this.cooldown + "ms"
      }), r.active = !1;
      return;
    }
    l === "short" ? this.emitGestureInstance(r, {
      category: "short",
      phase: "instant",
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
    const i = t.type, r = t.amplitudeMax || t.amplitude || 0, s = t.oscillationsTotal || t.oscillations || 0, o = t.frequency || 0, a = t.confidenceMax || t.confidence || 0, l = {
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
    }, c = this.culturalMapper.interpret(l);
    if (!c || !c.meaning) {
      console.log("[HeadGestureAnalyzer] Gesture instance has no meaning:", {
        type: i,
        category: n.category,
        phase: n.phase,
        microCount: n.microCount,
        durationMs: n.durationMs
      });
      return;
    }
    const h = {
      type: "meaning",
      timestamp: performance.now(),
      data: {
        meaning: c.meaning,
        gestureType: c.type,
        confidence: c.confidence || a,
        ambiguous: c.ambiguous || !1,
        alternativeMeaning: c.alternativeMeaning || null,
        speed: c.speed || l.speed || "normal",
        culturalContext: c.culturalContext || "neutral",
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
      confidence: c.confidence || a,
      priority: this.defaultPriority
    };
    console.log("[HeadGestureAnalyzer] Emitting meaning event:", {
      meaning: h.data.meaning,
      gestureType: h.data.gestureType,
      category: h.data.category,
      phase: h.data.phase,
      microCount: h.data.microCount,
      durationMs: h.data.durationMs,
      confidence: h.data.confidence
    }), this.emitEvent(h);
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
    if (!this.enabled) {
      console.warn("[HeadGestureAnalyzer] Cannot trigger meaning - analyzer is disabled");
      return;
    }
    const n = performance.now(), r = {
      yes: "verticalNod",
      no: "horizontalShake",
      uncertain: "headTilt",
      greeting: "upwardNod",
      respect: "headBow"
    }[t] || "verticalNod";
    console.log("[HeadGestureAnalyzer] Manual meaning trigger:", {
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
      }), console.log("[HeadGestureAnalyzer] Meaning event emitted successfully");
    } catch (s) {
      console.error("[HeadGestureAnalyzer] Error emitting meaning event:", s);
    }
  }
}
class Nh {
  constructor(t = {}) {
    this.analyzers = /* @__PURE__ */ new Map(), this.options = t;
  }
  /**
   * Initialize all analyzers
   * @returns {Promise<void>}
   */
  async initialize() {
    const t = new Ph(this.options.emotion), n = new Lh(this.options.blink), i = new zh(this.options.gaze), r = new Rh(this.options.pupil), s = new Oh(this.options.breathing), o = new Dh(this.options.attention), a = new Ih(this.options.gesture);
    this.registerAnalyzer(t), this.registerAnalyzer(n), this.registerAnalyzer(i), this.registerAnalyzer(r), this.registerAnalyzer(s), this.registerAnalyzer(o), this.registerAnalyzer(a), console.log("[AnalyzerManager] Initialized all analyzers");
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
const yc = {
  layer0: {
    name: "Mirroring",
    description: "Base layer - eye landmarks, pupil, gaze, breathing",
    // Note: Blinking belongs strictly to Layer 4 (States).
    // Layer 0 consumes blink_state for eyelid openness, but mapping ownership is Layer 4 only.
    eventTypes: ["gaze", "pupil_dilation", "breathing"]
  },
  layer1: {
    name: "Emotions",
    description: "Emotional states (1s+ sustained)",
    eventTypes: ["emotion"]
  },
  layer3: {
    name: "Meaning",
    description: "Head gesture meanings (yes, no, uncertain)",
    eventTypes: ["meaning"]
  },
  layer4: {
    name: "States",
    description: "Blinking, engaged, disengaged states",
    eventTypes: ["blink", "blink_state"]
    // States include blinking
  }
};
function fa() {
  return Object.keys(yc);
}
class Bh {
  /**
   * @param {OrchestratorConfig} config
   */
  constructor(t = {}) {
    this.config = {
      // Use centralized defaults from layerBehaviorConfig, allow per-instance override
      timeWindow: t.timeWindow || mr.timeWindowMs,
      priorityOrder: t.priorityOrder || mr.priorityOrder,
      enableBlending: t.enableBlending !== !1 && mr.enableBlending
    }, this.analyzerStreams = /* @__PURE__ */ new Map(), this.combinedStream = new Un(), this.synthesizedStream = new Un(), this.subscriptions = [], this.context = null, this.layersEnabled = {}, fa().forEach((n) => {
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
    for (const s of fa()) {
      const o = yc[s];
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
    this.layersEnabled[t] = n, console.log(`[EventOrchestrator] Layer ${t} ${n ? "enabled" : "disabled"}`);
  }
  /**
   * Register an analyzer to the orchestrator
   * @param {import('../analyzers/base/Analyzer.js').Analyzer} analyzer
   */
  registerAnalyzer(t) {
    if (this.analyzerStreams.has(t.getId())) {
      console.warn(`[EventOrchestrator] Analyzer ${t.getId()} already registered`);
      return;
    }
    const n = t.getEventStream();
    this.analyzerStreams.set(t.getId(), n);
    const i = n.subscribe((r) => {
      r.type === "meaning" && console.log("[EventOrchestrator] Received meaning event from analyzer:", {
        analyzerId: t.getId(),
        eventType: r.type,
        meaning: r.data?.meaning
      }), this.combinedStream.next(r);
    });
    this.subscriptions.push(i), console.log(`[EventOrchestrator] Registered analyzer: ${t.getId()}`);
  }
  /**
   * Unregister an analyzer
   * @param {string} analyzerId
   */
  unregisterAnalyzer(t) {
    if (this.analyzerStreams.get(t)) {
      const i = this.subscriptions.findIndex((r) => !0);
      i !== -1 && (this.subscriptions[i].unsubscribe(), this.subscriptions.splice(i, 1)), this.analyzerStreams.delete(t), console.log(`[EventOrchestrator] Unregistered analyzer: ${t}`);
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
      i.type === "meaning" && console.log("[EventOrchestrator] Processing meaning event in combined stream:", {
        eventType: i.type,
        meaning: i.data?.meaning,
        allowed: this.shouldAllowEvent(i)
      }), this.shouldAllowEvent(i) ? (i.type === "meaning" && console.log("[EventOrchestrator] Meaning event passed filter, forwarding to buffered stream"), this.filteredStream.next(i)) : i.type === "meaning" && console.log("[EventOrchestrator] Meaning event filtered out (layer disabled)");
    }), this.subscriptions.push(this.filteringSubscription));
    const n = this.filteredStream.pipe(
      Th(this.config.timeWindow)
    ).subscribe((i) => {
      if (i.length === 0) return;
      const r = i.filter((o) => o.type === "meaning");
      r.length > 0 && console.log("[EventOrchestrator] Buffered meaning events:", {
        count: r.length,
        meanings: r.map((o) => o.data?.meaning)
      });
      const s = {
        events: i,
        timestamp: Date.now(),
        context: this.context
      };
      s.events.sort((o, a) => {
        const l = o.priority || 0;
        return (a.priority || 0) - l;
      }), r.length > 0 && console.log("[EventOrchestrator] Emitting synthesized event with meaning events"), this.synthesizedStream.next(s);
    });
    this.subscriptions.push(n), console.log("[EventOrchestrator] Started orchestrating events");
  }
  /**
   * Stop orchestrating events
   */
  stop() {
    this.subscriptions.forEach((t) => t.unsubscribe()), this.subscriptions = [], console.log("[EventOrchestrator] Stopped orchestrating events");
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
class jh {
  constructor(t = {}) {
    this.emotionMinDuration = t.emotionMinDuration || Hn.emotions.minDurationMs, this.emotionMinConfidence = t.emotionMinConfidence || Hn.emotions.minConfidence;
  }
  /**
   * Synthesize events into layered animation parameters
   * @param {Object} synthesizedEvent - From EventOrchestrator
   * @returns {Object} Layered animation parameters
   */
  synthesize(t) {
    const { events: n, timestamp: i } = t;
    if (n.length === 0)
      return this.getDefaultLayeredState();
    const r = /* @__PURE__ */ new Map();
    n.forEach((a) => {
      const l = a.type;
      r.has(l) || r.set(l, []), r.get(l).push(a);
    });
    const s = {
      mirroring: this.getMirroringLayer(r, i),
      emotions: this.getEmotionsLayer(r, i),
      meaning: this.getMeaningLayer(r, i)
    };
    return s.states = this.getStatesLayer(r, i, s), {
      parameters: this.combineLayers(s, i),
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
  getMirroringLayer(t, n) {
    const i = {
      eyelidOpenness: 0.8,
      // Default (from blendshapes, excluding blink)
      pupilDilation: 0.5,
      // Default
      gazeX: 0.5,
      gazeY: 0.5,
      rawGazeX: 0.5,
      rawGazeY: 0.5,
      breathingRate: 15,
      // Default BPM
      breathingPhase: 0.5,
      // Default phase (0-1)
      active: !0
      // Mirroring is always active
    }, r = t.get("blink_state") || [];
    if (r.length > 0) {
      const l = r[r.length - 1];
      l.data?.isBlinking || (i.eyelidOpenness = l.data?.eyelidOpenness || i.eyelidOpenness);
    }
    const s = t.get("gaze") || [];
    if (s.length > 0) {
      const c = s[s.length - 1].data;
      c && (i.gazeX = c.gazeX || i.gazeX, i.gazeY = c.gazeY || i.gazeY, i.rawGazeX = c.rawGazeX || i.rawGazeX, i.rawGazeY = c.rawGazeY || i.rawGazeY);
    }
    const o = t.get("pupil_dilation") || [];
    if (o.length > 0) {
      const c = o[o.length - 1].data;
      c && (i.pupilDilation = c.pupilDilation || i.pupilDilation);
    }
    const a = t.get("breathing") || [];
    if (a.length > 0) {
      const c = a[a.length - 1].data;
      c && (i.breathingRate = c.breathingRate || i.breathingRate, i.breathingPhase = c.breathingPhase || i.breathingPhase);
    }
    return i;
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
    return o && (i.meaning = o.meaning, i.gestureType = o.gestureType, i.confidence = o.confidence || 0, i.ambiguous = o.ambiguous || !1, i.alternativeMeaning = o.alternativeMeaning, i.culturalContext = o.culturalContext || "neutral", i.speed = o.speed || "normal", i.active = i.confidence >= 0.3 && i.meaning !== null, i.active && console.log("[LayeredEventSynthesizer] Layer 3 (Meaning) active:", {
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
  getStatesLayer(t, n, i) {
    const r = {
      state: "engaged",
      // Default
      active: !1
    }, s = t.get("blink_state") || [], o = t.get("blink") || [];
    if (s.length > 0) {
      const c = s[s.length - 1];
      r.isBlinking = c.data?.isBlinking || !1;
    } else o.length > 0 && (r.isBlinking = !1);
    if (r.isBlinking)
      return r.state = "blinking", r.active = !0, r;
    const a = t.get("gaze") || [];
    if (a.length > 0 || s.length > 0)
      r.state = "engaged", r.active = !1;
    else {
      const c = [...a, ...s];
      if (c.length > 0) {
        const u = c[c.length - 1];
        n - u.timestamp > 1e3 && (r.state = "disengaged", r.active = !0);
      } else
        r.state = "disengaged", r.active = !0;
    }
    return r;
  }
  /**
   * Combine all layers into final animation parameters
   */
  combineLayers(t, n) {
    const { mirroring: i, emotions: r, meaning: s, states: o } = t, a = {
      // Mirroring (base layer)
      eyelidOpenness: i.eyelidOpenness,
      pupilDilation: i.pupilDilation,
      gazeX: i.gazeX,
      gazeY: i.gazeY,
      rawGazeX: i.rawGazeX,
      rawGazeY: i.rawGazeY,
      breathingRate: i.breathingRate,
      breathingPhase: i.breathingPhase,
      // Movements (enhance mirroring)
      eyeRollX: null,
      eyeRollY: null,
      eyeRollIntensity: 0,
      // Emotions (combine with mirroring)
      emotion: r.emotion,
      emotionConfidence: r.confidence,
      emotionActive: r.active,
      emotionDuration: r.duration,
      // Meaning (Layer 3 - head gesture meanings)
      meaning: s.meaning,
      meaningActive: s.active,
      meaningGestureType: s.gestureType,
      meaningConfidence: s.confidence,
      meaningAmbiguous: s.ambiguous,
      meaningAlternativeMeaning: s.alternativeMeaning,
      meaningCulturalContext: s.culturalContext,
      meaningSpeed: s.speed,
      // Derived values
      upperEyelid: 0.65,
      lowerEyelid: 0.65,
      pupilScale: 1
    };
    if (r.active, a.pupilScale = 0.7 + a.pupilDilation * 0.6, o.active ? o.state === "blinking" ? (a.isBlinking = !0, a.eyelidOpenness = 0, a.upperEyelid = 0.5, a.lowerEyelid = 0.5) : o.state === "disengaged" ? (a.isDisengaged = !0, a.wanderGaze = !0) : (a.isDisengaged = !1, a.wanderGaze = !1) : (a.isDisengaged = !1, a.wanderGaze = !1, a.isBlinking = !1), !a.isBlinking) {
      const l = (a.eyelidOpenness - 0.2) / 0.8;
      a.upperEyelid = Math.max(0, Math.min(1, l)), a.lowerEyelid = a.upperEyelid;
    }
    return a;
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
        eyelidOpenness: 0.8,
        pupilDilation: 0.5,
        gazeX: 0.5,
        gazeY: 0.5,
        rawGazeX: 0.5,
        rawGazeY: 0.5,
        breathingRate: 15,
        breathingPhase: 0.5,
        upperEyelid: 0.65,
        lowerEyelid: 0.65,
        pupilScale: 1,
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
let li = null;
async function Gh() {
  if (li)
    return li;
  try {
    const e = await fetch("/src/animations/animationConfig.json");
    if (!e.ok)
      throw new Error(`Failed to load config: ${e.statusText}`);
    return li = await e.json(), li;
  } catch (e) {
    return console.warn("[AnimationSynthesizer] Failed to load config from file, using default:", e), bc();
  }
}
function bc() {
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
class Uh {
  /**
   * @param {import('../types/animation.js').AnimationConfig} config - Animation configuration (defaults to loaded config)
   */
  constructor(t = null) {
    t ? (this.config = t, this.validateConfig()) : (this.config = bc(), this.validateConfig(), Gh().then((n) => {
      this.config = n, this.validateConfig();
    }).catch((n) => {
      console.warn("[AnimationSynthesizer] Using default config:", n);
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
      a ? n.meaningConfidence >= (a.minConfidence || 0) ? (console.log("[AnimationSynthesizer] Applying meaning animation:", {
        meaning: n.meaning,
        action: a.parameters?.meaningAction,
        confidence: n.meaningConfidence.toFixed(2)
      }), o.push({
        id: `meaning:${n.meaning}`,
        definition: a,
        priority: a.priority || 60
      })) : console.log("[AnimationSynthesizer] Meaning animation skipped (confidence):", {
        meaning: n.meaning,
        confidence: n.meaningConfidence.toFixed(2),
        minRequired: a.minConfidence
      }) : console.log("[AnimationSynthesizer] Meaning animation not found:", {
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
    return o.sort((a, l) => l.priority - a.priority), o.forEach((a) => {
      if (this.applyAnimation(s, a.definition, n), a.id.startsWith("meaning:")) {
        const l = a.definition.parameters || {};
        l.meaningAction && (s.meaningAction = l.meaningAction, s.meaningActive = !0, l.blinkCount !== void 0 && (s.blinkCount = l.blinkCount), l.blinkDuration !== void 0 && (s.blinkDuration = l.blinkDuration), l.blinkInterval !== void 0 && (s.blinkInterval = l.blinkInterval), l.blinkIntensity !== void 0 && (s.blinkIntensity = l.blinkIntensity), l.pupilOffsetX !== void 0 && (s.pupilOffsetX = l.pupilOffsetX), l.pupilOffsetY !== void 0 && (s.pupilOffsetY = l.pupilOffsetY));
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
      const l = t[a], c = r[a];
      if (c !== void 0)
        switch (s) {
          case "override":
            t[a] = c;
            break;
          case "lerp":
            l !== void 0 ? t[a] = l + (c - l) * o : t[a] = c;
            break;
          case "add":
            t[a] = (l || 0) + c * o;
            break;
          case "multiply":
            t[a] = (l || 1) * c;
            break;
          default:
            l !== void 0 ? t[a] = l + (c - l) * o : t[a] = c;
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
const Hh = ({
  initialIsCameraOn: e = !0,
  analysisFrequency: t = 30,
  onCameraChange: n
} = {}) => {
  const [i, r] = Ee(() => {
    const z = localStorage.getItem("subliminal_camera_state");
    return z !== null ? z === "true" : e;
  }), [s, o] = Ee({
    parameters: {
      attentionScore: 0,
      tirednessScore: 0,
      focusState: "Initializing...",
      blinkRate: 0,
      heartRate: 0,
      stressLevel: 0,
      leftPupilDilation: 0,
      rightPupilDilation: 0,
      avgPupilDilation: 0,
      gazeX: 0.5,
      gazeY: 0.5,
      currentEmotion: "Neutral",
      emotionConfidence: 0,
      isBlinking: !1,
      eyelidOpenness: 0.8,
      pupilDilation: 0.5,
      breathingRate: 15,
      breathingPhase: 0.5
    },
    activeAnimations: [],
    timestamp: Date.now()
  }), [a, l] = Ee(!1), [c, u] = Ee(!1), [h, p] = Ee(!1), [g, b] = Ee(0), [m, y] = Ee([]), [w, L] = Ee(null), N = Je(null), B = [
    { x: 10, y: 10 },
    { x: 50, y: 10 },
    { x: 90, y: 10 },
    { x: 10, y: 50 },
    { x: 50, y: 50 },
    { x: 90, y: 50 },
    { x: 10, y: 90 },
    { x: 50, y: 90 },
    { x: 90, y: 90 }
  ], E = Je(null), C = Je(null), ee = Je(0), re = Je(performance.now()), me = Je(!0), de = Je(i), te = Je(null), se = Je(null), ye = Je(null), ve = Je(null);
  zn(() => ((async () => {
    try {
      const D = new Nh();
      await D.initialize(), te.current = D;
      const M = new Bh({
        timeWindow: 50,
        priorityOrder: ["blink", "emotion", "gaze", "breathing", "pupil"]
      });
      se.current = M, D.getAllAnalyzers().forEach((Pe) => {
        M.registerAnalyzer(Pe);
      }), M.setContext({ videoElement: C.current }), M.start();
      const J = new jh(), oe = new Uh();
      ye.current = J, ve.current = oe, M.getSynthesizedStream().subscribe((Pe) => {
        const Et = Pe.events?.filter((jt) => jt.type === "meaning") || [];
        Et.length > 0 && console.log("[useSubliminal] Received synthesized event with meaning:", {
          count: Et.length,
          meanings: Et.map((jt) => jt.data?.meaning)
        });
        const ft = J.synthesize(Pe);
        ft.parameters?.meaningActive && console.log("[useSubliminal] Synthesized result has meaning:", {
          meaning: ft.parameters.meaning,
          active: ft.parameters.meaningActive,
          action: ft.parameters.meaningAction
        });
        const rt = oe.synthesize(ft);
        N.current !== null && (N.current === "blink" ? (rt.parameters.isBlinking = !0, rt.parameters.eyelidOpenness = 0) : (rt.parameters.emotion = N.current, rt.parameters.emotionConfidence = 1, rt.parameters.emotionActive = !0)), o(rt);
      }), console.log("[useSubliminal] Analyzer system initialized");
    } catch (D) {
      console.error("[useSubliminal] Failed to initialize analyzer system:", D);
    }
  })(), () => {
    se.current && se.current.dispose(), te.current && te.current.dispose();
  }), []);
  const Ce = pa(() => {
    r((z) => {
      const D = !z;
      return localStorage.setItem("subliminal_camera_state", String(D)), de.current = D, n && n(D), D;
    });
  }, [n]);
  zn(() => {
    e !== i && (r(e), de.current = e, localStorage.setItem("subliminal_camera_state", String(e)));
  }, [e]), zn(() => {
    de.current = i;
  }, [i]), zn(() => {
    const z = () => {
      console.log("[Subliminal] Window focused - Resuming"), me.current = !0, de.current && !i ? r(!0) : de.current && _t();
    }, D = () => {
      console.log("[Subliminal] Window blurred - Pausing"), me.current = !1, C.current && C.current.srcObject && (C.current.srcObject.getTracks().forEach((oe) => oe.stop()), C.current.srcObject = null);
    }, M = () => {
      document.hidden ? D() : z();
    };
    return window.addEventListener("focus", z), window.addEventListener("blur", D), document.addEventListener("visibilitychange", M), () => {
      window.removeEventListener("focus", z), window.removeEventListener("blur", D), document.removeEventListener("visibilitychange", M);
    };
  }, [i]);
  const _t = async () => {
    if (!(!i || !me.current))
      try {
        if (await nh(), !C.current?.srcObject?.active) {
          const z = await navigator.mediaDevices.getUserMedia({ video: !0 });
          C.current && (C.current.srcObject = z, C.current.onloadeddata = () => {
            console.log("[GazeDebug] Video loaded, starting prediction loop"), it();
          });
        }
      } catch (z) {
        console.error("Error starting vision:", z);
      }
  };
  zn(() => (i && me.current ? _t() : (C.current && C.current.srcObject && (C.current.srcObject.getTracks().forEach((D) => D.stop()), C.current.srcObject = null), E.current && (cancelAnimationFrame(E.current), E.current = null)), () => {
    C.current && C.current.srcObject && C.current.srcObject.getTracks().forEach((D) => D.stop()), E.current && cancelAnimationFrame(E.current);
  }), [i]);
  const it = async () => {
    if (!C.current || !i || !me.current) return;
    if (C.current.readyState < 2) {
      E.current = requestAnimationFrame(it);
      return;
    }
    const z = performance.now(), D = 1e3 / t;
    if (z - ee.current < D) {
      E.current = requestAnimationFrame(it);
      return;
    }
    ee.current = z;
    const M = ih(C.current, z);
    if (M && M.faceLandmarks && M.faceLandmarks.length > 0) {
      if (re.current = z, l(!0), te.current) {
        const J = {
          faceLandmarks: M.faceLandmarks,
          faceBlendshapes: M.faceBlendshapes,
          facialTransformationMatrix: M.facialTransformationMatrix
        };
        await te.current.process(J, z, C.current), se.current && se.current.setContext({ videoElement: C.current });
      }
    } else
      l(!1), z - re.current > gi.states.disengagedTimeoutMs && N.current === null && o((oe) => ({
        ...oe,
        parameters: {
          ...oe.parameters,
          emotion: "disengaged",
          emotionConfidence: 1,
          emotionActive: !0
        }
      }));
    E.current = requestAnimationFrame(it);
  }, Zt = (z, D) => {
    const M = s.parameters.rawGazeX || 0.5, J = s.parameters.rawGazeY || 0.5, oe = [...m, { targetX: z, targetY: D, rawX: M, rawY: J }];
    y(oe), g < 8 ? b((Pe) => Pe + 1) : Bt(oe);
  }, Bt = (z) => {
    let D = 1 / 0, M = -1 / 0, J = 1 / 0, oe = -1 / 0;
    z.forEach((Ge) => {
      Ge.rawX < D && (D = Ge.rawX), Ge.rawX > M && (M = Ge.rawX), Ge.rawY < J && (J = Ge.rawY), Ge.rawY > oe && (oe = Ge.rawY);
    });
    const Pe = M - D, Et = oe - J, ft = D - Pe * 0.125, rt = M + Pe * 0.125, jt = J - Et * 0.125, ei = oe + Et * 0.125, Qt = {
      minX: ft,
      maxX: rt,
      minY: jt,
      maxY: ei
    };
    L(Qt), u(!1), b(0), y([]);
    const en = te.current?.getAnalyzer("gaze");
    en && en.setCalibrationMapping(Qt), localStorage.setItem("gaze_calibration", JSON.stringify({
      mapping: Qt,
      windowSize: { width: window.innerWidth, height: window.innerHeight }
    }));
  }, dt = () => {
    localStorage.removeItem("gaze_calibration"), L(null);
    const z = te.current?.getAnalyzer("gaze");
    z && z.clearCalibration();
  }, f = (z) => {
    N.current = z;
  }, P = te.current?.getAnalyzer("gaze"), U = P ? P.getRawGazePosition() : null;
  return {
    metrics: {
      ...s.parameters,
      rawGazeX: U?.x ?? s.parameters.rawGazeX ?? 0.5,
      rawGazeY: U?.y ?? s.parameters.rawGazeY ?? 0.5
    },
    animationState: s,
    // New: provide animation state directly
    isCameraOn: i,
    hasFace: a,
    toggleCamera: Ce,
    isCalibrating: c,
    setIsCalibrating: u,
    calibrationStep: g,
    calibrationPoints: m,
    handleCalibrationClick: Zt,
    resetCalibration: dt,
    showGazePointer: h,
    setShowGazePointer: p,
    videoRef: C,
    setManualEmotion: f,
    analyzerManager: te.current,
    // Expose for layer toggling
    orchestrator: se.current,
    // Expose for layer filtering
    CALIBRATION_DOTS: B
  };
}, vc = ({
  isFocused: e,
  isBlinking: t = !1,
  gazeX: n = 0.5,
  gazeY: i = 0.5,
  eyelidOpenness: r = 0.8,
  size: s = 64,
  isOpen: o = !0,
  currentEmotion: a = "neutral",
  emotionConfidence: l = 0,
  emotionActive: c = !1,
  breathingRate: u = 15,
  // Default breathing rate (BPM)
  breathingPhase: h = null,
  // 0-1, current phase in breathing cycle (null = use free-running)
  pupilDilation: p = 0.5,
  // 0-1, real-time pupil dilation ratio (0.5 = baseline)
  animationState: g = null
  // New: Optional animation state from synthesizer
}) => {
  const [b, m] = _e.useState({ isBlinking: !1, count: 0, targetCount: 0 }), y = _e.useRef(null), w = _e.useRef(!1);
  if (g && g.parameters) {
    const T = g.parameters;
    t = T.isBlinking !== void 0 ? T.isBlinking : t, n = T.gazeX !== void 0 ? T.gazeX : n, i = T.gazeY !== void 0 ? T.gazeY : i, r = T.eyelidOpenness !== void 0 ? T.eyelidOpenness : r, a = T.emotion !== void 0 ? T.emotion : a, l = T.emotionConfidence !== void 0 ? T.emotionConfidence : l, c = T.emotionActive !== void 0 ? T.emotionActive : c, h = T.breathingPhase !== void 0 ? T.breathingPhase : h;
  }
  _e.useEffect(() => {
    if (!g?.parameters) return;
    const T = g.parameters, Ke = T.meaningAction, Ys = T.meaningActive;
    if (console.log("[DynamicEyeLogo] Meaning animation effect:", {
      meaningActive: Ys,
      meaningAction: Ke,
      meaning: T.meaning,
      hasParams: !!T,
      isAnimating: w.current
    }), w.current) {
      console.log("[DynamicEyeLogo] Animation already in progress, skipping");
      return;
    }
    if (!Ys || !Ke) {
      w.current || (y.current && (clearTimeout(y.current), y.current = null), m({ isBlinking: !1, count: 0, targetCount: 0 }));
      return;
    }
    if (console.log("[DynamicEyeLogo] Starting meaning animation:", {
      action: Ke,
      blinkCount: T.blinkCount,
      blinkDuration: T.blinkDuration
    }), Ke === "blink" || Ke === "quickBlink" || Ke === "slowBlink") {
      const Gt = T.blinkCount || 1, Pn = T.blinkDuration || 800, kc = T.blinkInterval || 300;
      w.current = !0;
      let Ln = 0;
      const Ws = () => {
        Ln < Gt && (console.log("[DynamicEyeLogo] Performing blink:", { currentCount: Ln + 1, blinkDuration: Pn }), m({ isBlinking: !0, count: Ln + 1, targetCount: Gt }), Ln++, y.current = setTimeout(() => {
          m((Sc) => ({ ...Sc, isBlinking: !1 })), Ln < Gt ? y.current = setTimeout(Ws, kc) : (console.log("[DynamicEyeLogo] Blink sequence complete"), y.current = null, w.current = !1);
        }, Pn));
      };
      Ws();
    } else if (Ke === "doubleBlink") {
      const Gt = T.blinkDuration || 400, Pn = T.blinkInterval || 400;
      w.current = !0, console.log("[DynamicEyeLogo] Starting double blink:", { blinkDuration: Gt, blinkInterval: Pn }), m({ isBlinking: !0, count: 1, targetCount: 2 }), y.current = setTimeout(() => {
        m({ isBlinking: !1, count: 1, targetCount: 2 }), console.log("[DynamicEyeLogo] First blink complete, waiting for interval"), y.current = setTimeout(() => {
          console.log("[DynamicEyeLogo] Starting second blink"), m({ isBlinking: !0, count: 2, targetCount: 2 }), y.current = setTimeout(() => {
            m({ isBlinking: !1, count: 2, targetCount: 2 }), console.log("[DynamicEyeLogo] Double blink complete"), y.current = null, w.current = !1;
          }, Gt);
        }, Pn);
      }, Gt);
    } else Ke === "eyeRoll" && console.log("[DynamicEyeLogo] Eye roll:", {
      pupilOffsetX: T.pupilOffsetX,
      pupilOffsetY: T.pupilOffsetY
    });
    return () => {
      !w.current && y.current && (clearTimeout(y.current), y.current = null);
    };
  }, [g?.parameters?.meaningActive, g?.parameters?.meaningAction, g?.parameters?.meaning]);
  const L = b.isBlinking || t, N = o && e && !L ? 1 : 0, B = {
    neutral: { upper: 0.65, lower: 0.65, pupilScale: 1 },
    happy: { upper: 0.6, lower: 0.85 },
    // Much more squinted (joyful eyes)
    sad: { upper: 0.15, lower: 0.45 },
    // Very droopy (heavy, tired)
    angry: { upper: 0.25, lower: 0.7 },
    // Very narrow (intense glare)
    surprised: { upper: 1, lower: 0.15 },
    // Maximum wide (shocked)
    thinking: { upper: 0.5, lower: 0.5, pupilScale: 1.4 },
    // Enlarged pupils (cognitive load)
    focused: { upper: 0.5, lower: 0.5, pupilScale: 0.6 },
    // Shrunken pupils (intense focus)
    disengaged: { upper: 0.35, lower: 0.5, pupilScale: 1 }
    // Half-closed, disengaged
  };
  let E = 0.5, C = 0.5, ee = 1;
  const re = B[a] || B.neutral;
  re.pupilScale !== void 0 && (ee = re.pupilScale);
  const me = 0.7 + p * 0.6;
  ee *= me;
  const de = _e.useRef(null), te = _e.useRef(null), [se, ye] = _e.useState(1);
  if (_e.useEffect(() => {
    if (!de.current) return;
    const T = re.pupilScale !== void 0 ? re.pupilScale : 1;
    if (Math.abs(T - se) < 0.01) return;
    te.current && te.current.cancel();
    const Ke = de.current.animate(
      [
        { r: `${8 * se}px` },
        { r: `${8 * T}px` }
      ],
      {
        duration: 5e3,
        easing: "ease-in-out",
        fill: "forwards"
      }
    );
    return te.current = Ke, Ke.onfinish = () => {
      ye(T);
    }, () => {
      te.current && te.current.cancel();
    };
  }, [ee, re.pupilScale, se]), c) {
    const T = B.neutral;
    E = T.upper + (re.upper - T.upper) * l, C = T.lower + (re.lower - T.lower) * l;
  } else N > 0 && (E = (r - 0.2) / 0.8, C = E);
  E = Math.max(0, Math.min(1, E)), C = Math.max(0, Math.min(1, C));
  const ve = (E + C) / 2, Ce = 5, _t = 15, it = 45, Zt = _t + ve * (it - _t), Bt = N > 0 ? Zt : Ce, dt = _e.useRef(Ce), U = Bt < 12 || dt.current < 12 ? 0.3 : !c || a === "neutral" ? 0.15 : 0.01;
  dt.current += (Bt - dt.current) * U;
  const X = dt.current, [z, D] = _e.useState({ x: 0.5, y: 0.5 }), M = _e.useRef(null);
  _e.useEffect(() => {
    if (a === "disengaged" && c) {
      const T = () => {
        D({
          x: 0.3 + Math.random() * 0.4,
          // Random between 0.3-0.7
          y: 0.3 + Math.random() * 0.4
        });
      };
      return T(), M.current = setInterval(T, 2e3), () => {
        M.current && clearInterval(M.current);
      };
    } else
      M.current && clearInterval(M.current);
  }, [a, c]);
  const J = a === "disengaged" && c, oe = J ? z.x : n, Pe = J ? z.y : i, Et = (oe - 0.5) * 30, ft = (Pe - 0.5) * 30, rt = X / it, jt = Math.max(0.3, rt), ei = 12, Qt = 12 * jt, en = Math.max(-ei, Math.min(ei, Et)), Ge = Math.max(-Qt, Math.min(Qt, ft)), xc = Date.now() / 1e3;
  let tr;
  if (h != null)
    tr = 8 + (h - 0.5) * 2 * 0.5;
  else {
    const T = u / 60 * 2 * Math.PI;
    tr = 8 + Math.sin(xc * T) * 0.5;
  }
  const Hs = Math.max(0, X - tr);
  return /* @__PURE__ */ d.jsxs(
    "svg",
    {
      width: s,
      height: s,
      viewBox: "0 0 100 100",
      className: "transition-all duration-300",
      children: [
        /* @__PURE__ */ d.jsxs("defs", { children: [
          /* @__PURE__ */ d.jsxs("radialGradient", { id: "eyeGradient", cx: "50%", cy: "50%", r: "50%", children: [
            /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#a855f7" }),
            /* @__PURE__ */ d.jsx("stop", { offset: "50%", stopColor: "#7c3aed" }),
            /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#6366f1" })
          ] }),
          /* @__PURE__ */ d.jsxs("filter", { id: "glow", children: [
            /* @__PURE__ */ d.jsx("feGaussianBlur", { stdDeviation: "2", result: "coloredBlur" }),
            /* @__PURE__ */ d.jsxs("feMerge", { children: [
              /* @__PURE__ */ d.jsx("feMergeNode", { in: "coloredBlur" }),
              /* @__PURE__ */ d.jsx("feMergeNode", { in: "SourceGraphic" })
            ] })
          ] }),
          /* @__PURE__ */ d.jsx("clipPath", { id: "eyeClip", children: /* @__PURE__ */ d.jsx(
            "ellipse",
            {
              cx: "50",
              cy: "50",
              rx: "35",
              ry: Hs
            }
          ) })
        ] }),
        /* @__PURE__ */ d.jsx(
          "ellipse",
          {
            cx: "50",
            cy: "50",
            rx: "45",
            ry: X,
            fill: "url(#eyeGradient)",
            style: {
              // transition removed for JS smoothing
            },
            filter: "url(#glow)"
          }
        ),
        e && /* @__PURE__ */ d.jsx(
          "ellipse",
          {
            cx: "50",
            cy: "50",
            rx: "35",
            ry: Hs,
            fill: "white",
            opacity: N,
            style: {
              transition: "opacity 0.15s ease-in-out"
            }
          }
        ),
        e && N > 0 && /* @__PURE__ */ d.jsx(
          "circle",
          {
            cx: 50 + en,
            cy: 50 + Ge,
            r: "15",
            fill: "#7c3aed",
            opacity: N,
            clipPath: "url(#eyeClip)",
            style: {
              transition: "cx 0.3s ease-out, cy 0.3s ease-out, opacity 0.15s ease-in-out, r 5s ease-in-out"
            }
          }
        ),
        e && N > 0 && /* @__PURE__ */ d.jsx(
          "circle",
          {
            ref: de,
            cx: 50 + en,
            cy: 50 + Ge,
            r: 8 * ee,
            fill: "black",
            opacity: N,
            clipPath: "url(#eyeClip)",
            style: {
              transition: "cx 0.3s ease-out, cy 0.3s ease-out, opacity 0.15s ease-in-out"
            },
            children: !t && /* @__PURE__ */ d.jsx(
              "animate",
              {
                attributeName: "r",
                values: "8;8.5;8",
                dur: "3s",
                repeatCount: "indefinite"
              }
            )
          }
        ),
        e && N > 0 && /* @__PURE__ */ d.jsx(
          "circle",
          {
            cx: 45 + en * 0.5,
            cy: 45 + Ge * 0.5,
            r: "3",
            fill: "white",
            opacity: N * 0.9,
            clipPath: "url(#eyeClip)",
            style: {
              transition: "cx 0.3s ease-out, cy 0.3s ease-out, opacity 0.15s ease-in-out"
            }
          }
        ),
        (!e || t || !o) && /* @__PURE__ */ d.jsx(
          "line",
          {
            x1: "10",
            y1: "50",
            x2: "90",
            y2: "50",
            stroke: "#7c3aed",
            strokeWidth: "4",
            strokeLinecap: "round",
            opacity: 1 - N,
            style: {
              transition: "ry 5s ease-in-out"
            }
          }
        )
      ]
    }
  );
}, Yh = ({
  metrics: e,
  animationState: t = null,
  // New: Optional animation state from refactored system
  isCameraOn: n,
  hasFace: i,
  videoRef: r,
  isCalibrating: s,
  calibrationStep: o,
  handleCalibrationClick: a,
  CALIBRATION_DOTS: l,
  showGazePointer: c,
  setIsCalibrating: u,
  toggleCamera: h,
  // Add toggleCamera prop
  scale: p = 3
  // Default scale
}) => /* @__PURE__ */ d.jsxs("div", { className: "relative flex items-center justify-center w-full h-full", children: [
  /* @__PURE__ */ d.jsx(
    "video",
    {
      ref: r,
      className: "fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none",
      autoPlay: !0,
      playsInline: !0,
      muted: !0
    }
  ),
  /* @__PURE__ */ d.jsx(
    "div",
    {
      className: `relative z-10 transform scale-150 md:scale-200 lg:scale-[${p}] cursor-pointer`,
      onClick: h,
      title: n ? "Click to turn camera off" : "Click to turn camera on",
      children: /* @__PURE__ */ d.jsx(
        vc,
        {
          isFocused: i && n,
          isBlinking: e.isBlinking,
          gazeX: e.gazeX,
          gazeY: e.gazeY,
          eyelidOpenness: e.eyelidOpenness || 0.8,
          size: 200,
          isOpen: n,
          currentEmotion: e.currentEmotion || "neutral",
          emotionConfidence: e.emotionConfidence || 0,
          emotionActive: e.emotionActive || !1,
          breathingRate: e.breathingRate || 15,
          breathingPhase: e.breathingPhase,
          pupilDilation: e.pupilDilation || 0.5,
          animationState: t
        }
      )
    }
  ),
  n && c && /* @__PURE__ */ d.jsx(
    "div",
    {
      className: "fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80",
      style: {
        left: `${e.gazeX * 100}%`,
        top: `${e.gazeY * 100}%`,
        transition: "left 0.1s ease-out, top 0.1s ease-out"
      }
    }
  ),
  s && /* @__PURE__ */ d.jsxs("div", { className: "fixed top-0 left-0 w-screen h-screen z-[9999] bg-black flex flex-col items-center justify-center", children: [
    l.map((g, b) => b === o && /* @__PURE__ */ d.jsx(
      "div",
      {
        className: "absolute w-12 h-12 bg-red-500 rounded-full cursor-pointer animate-pulse border-4 border-white/20 hover:scale-110 transition-transform",
        style: { left: `${g.x}%`, top: `${g.y}%`, transform: "translate(-50%, -50%)" },
        onClick: () => a(g.x, g.y)
      },
      b
    )),
    /* @__PURE__ */ d.jsxs("div", { className: "absolute top-[65%] flex flex-col items-center gap-6 w-full pointer-events-none", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "text-white text-3xl font-bold tracking-wider drop-shadow-lg text-center px-4", children: [
        "Look at the Red Dot ",
        /* @__PURE__ */ d.jsx("span", { className: "text-red-500", children: "●" }),
        /* @__PURE__ */ d.jsxs("div", { className: "text-lg font-normal text-white/70 mt-2", children: [
          "Step ",
          o + 1,
          " of 9"
        ] })
      ] }),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          onClick: () => u(!1),
          className: "pointer-events-auto px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-md",
          children: "Cancel Calibration"
        }
      )
    ] })
  ] })
] }), Wh = ({
  isCameraOn: e,
  toggleCamera: t,
  showGazePointer: n,
  setShowGazePointer: i,
  setIsCalibrating: r,
  resetCalibration: s
}) => /* @__PURE__ */ d.jsxs(
  "div",
  {
    id: "control-menu-box",
    className: "fixed bottom-6 right-6 flex flex-row gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90",
    children: [
      /* @__PURE__ */ d.jsx(
        "button",
        {
          onClick: t,
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: e ? "Turn Camera Off" : "Turn Camera On",
          children: e ? /* @__PURE__ */ d.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ d.jsx("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "12", cy: "13", r: "3" })
          ] }) : /* @__PURE__ */ d.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ d.jsx("line", { x1: "1", y1: "1", x2: "23", y2: "23" }),
            /* @__PURE__ */ d.jsx("path", { d: "M21 21l-9.1-9.1" }),
            /* @__PURE__ */ d.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1" }),
            /* @__PURE__ */ d.jsx("path", { d: "M16 5h2a2 2 0 0 1 2 2v4" }),
            /* @__PURE__ */ d.jsx("path", { d: "M11 5h1l2.5-3h5" })
          ] })
        }
      ),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          onClick: () => i(!n),
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: n ? "Hide Gaze Pointer" : "Show Gaze Pointer",
          children: n ? /* @__PURE__ */ d.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ d.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "12", cy: "12", r: "3" })
          ] }) : /* @__PURE__ */ d.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ d.jsx("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }),
            /* @__PURE__ */ d.jsx("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }),
            /* @__PURE__ */ d.jsx("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }),
            /* @__PURE__ */ d.jsx("line", { x1: "2", y1: "2", x2: "22", y2: "22" })
          ] })
        }
      ),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          onClick: () => r(!0),
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center",
          title: "Calibrate Gaze",
          children: /* @__PURE__ */ d.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ d.jsx("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ d.jsx("line", { x1: "12", y1: "8", x2: "12", y2: "16" }),
            /* @__PURE__ */ d.jsx("line", { x1: "8", y1: "12", x2: "16", y2: "12" })
          ] })
        }
      ),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          onClick: () => {
            s(), window.location.reload();
          },
          className: "p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--danger)] transition-all active:scale-95 flex items-center justify-center",
          title: "Reset Calibration",
          children: /* @__PURE__ */ d.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ d.jsx("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
            /* @__PURE__ */ d.jsx("path", { d: "M3 3v5h5" })
          ] })
        }
      )
    ]
  }
), Vh = ({
  setManualEmotion: e,
  layersEnabled: t = {
    layer0: !0,
    layer1: !0,
    layer3: !0,
    layer4: !0
  },
  onLayerToggle: n,
  analyzerManager: i
}) => {
  const r = (s) => {
    n && n(s, !t[s]);
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs("div", { className: "fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ d.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 0" }),
          /* @__PURE__ */ d.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Mirroring" })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "checkbox",
              checked: t.layer0,
              onChange: () => r("layer0"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${t.layer0 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ d.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${t.layer0 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("thinking"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Thinking - enlarged pupils",
              children: "*_*"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("focused"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Focused - shrunken pupils",
              children: "·_·"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ d.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 1" }),
          /* @__PURE__ */ d.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Emotions" })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "checkbox",
              checked: t.layer1,
              onChange: () => r("layer1"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${t.layer1 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ d.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${t.layer1 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => e(null),
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Clear",
              children: "•_•"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("happy"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Happy",
              children: "^_^"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("sad"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Sad",
              children: ";_;"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("angry"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Angry",
              children: '•_•"'
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("surprised"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Surprised",
              children: "O_O"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ d.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 3" }),
          /* @__PURE__ */ d.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "Meaning" })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "checkbox",
              checked: t.layer3,
              onChange: () => r("layer3"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${t.layer3 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ d.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${t.layer3 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                if (i) {
                  const s = i.getAnalyzer("gesture");
                  s ? (console.log("[LayerDebugMenu] Yes button clicked, triggering meaning:", {
                    analyzer: !!s,
                    hasTriggerMethod: !!s.triggerMeaning,
                    enabled: s.isEnabled()
                  }), s.triggerMeaning ? s.triggerMeaning("yes") : console.error("[LayerDebugMenu] triggerMeaning method not found on gesture analyzer")) : console.error("[LayerDebugMenu] Gesture analyzer not found");
                } else
                  console.error("[LayerDebugMenu] AnalyzerManager not available");
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "Yes - single blink",
              children: "Yes"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                if (i) {
                  const s = i.getAnalyzer("gesture");
                  s ? (console.log("[LayerDebugMenu] No button clicked, triggering meaning:", {
                    analyzer: !!s,
                    hasTriggerMethod: !!s.triggerMeaning,
                    enabled: s.isEnabled()
                  }), s.triggerMeaning ? s.triggerMeaning("no") : console.error("[LayerDebugMenu] triggerMeaning method not found on gesture analyzer")) : console.error("[LayerDebugMenu] Gesture analyzer not found");
                } else
                  console.error("[LayerDebugMenu] AnalyzerManager not available");
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap",
              title: "No - double blink",
              children: "No"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "text-center mb-2", children: [
          /* @__PURE__ */ d.jsx("div", { className: "text-xs font-semibold text-[var(--text-primary)] mb-1", children: "Layer 4" }),
          /* @__PURE__ */ d.jsx("div", { className: "text-[10px] text-[var(--text-secondary)]", children: "States" })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { className: "relative inline-flex items-center cursor-pointer justify-center mb-2 w-full", children: [
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "checkbox",
              checked: t.layer4,
              onChange: () => r("layer4"),
              className: "sr-only peer"
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: `relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${t.layer4 ? "bg-green-600" : "bg-gray-600"}`, children: /* @__PURE__ */ d.jsx("div", { className: `absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${t.layer4 ? "translate-x-4" : "translate-x-0"}` }) })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                if (i) {
                  const s = i.getAnalyzer("blink");
                  s && s.triggerBlink && s.triggerBlink(300);
                }
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full flex items-center justify-center whitespace-nowrap",
              title: "Blink - eye closure",
              children: ">_<"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              onClick: () => {
                e("disengaged"), setTimeout(() => e(null), 5e3);
              },
              className: "p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full flex items-center justify-center whitespace-nowrap",
              title: "Disengaged - wandering gaze",
              children: ">_>"
            }
          )
        ] })
      ] })
    ] })
  ] });
}, Jh = ({ isCameraOn: e = !1, onCameraToggle: t, analysisFrequency: n = 30 }) => {
  const [i, r] = Ee({
    layer0: !0,
    layer1: !0,
    layer3: !0,
    layer4: !0
  }), {
    metrics: s,
    animationState: o,
    isCameraOn: a,
    hasFace: l,
    toggleCamera: c,
    isCalibrating: u,
    setIsCalibrating: h,
    calibrationStep: p,
    handleCalibrationClick: g,
    resetCalibration: b,
    showGazePointer: m,
    setShowGazePointer: y,
    videoRef: w,
    setManualEmotion: L,
    analyzerManager: N,
    orchestrator: B,
    CALIBRATION_DOTS: E
  } = Hh({
    initialIsCameraOn: e,
    analysisFrequency: n,
    onCameraChange: (ee) => {
      t && t(ee);
    }
  });
  _e.useEffect(() => {
    B && Object.entries(i).forEach(([ee, re]) => {
      B.setLayerEnabled(ee, re);
    });
  }, [B, i]);
  const C = (ee, re) => {
    r((me) => {
      const de = {
        ...me,
        [ee]: re
      };
      return localStorage.setItem("subliminal_layers_enabled", JSON.stringify(de)), de;
    }), B && B.setLayerEnabled(ee, re);
  };
  return /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] overflow-hidden relative", children: [
    /* @__PURE__ */ d.jsx(
      Yh,
      {
        metrics: s,
        animationState: o,
        isCameraOn: a,
        hasFace: l,
        videoRef: w,
        isCalibrating: u,
        calibrationStep: p,
        handleCalibrationClick: g,
        CALIBRATION_DOTS: E,
        showGazePointer: m,
        setIsCalibrating: h,
        toggleCamera: c
      }
    ),
    !u && /* @__PURE__ */ d.jsx(
      Vh,
      {
        setManualEmotion: L,
        layersEnabled: i,
        onLayerToggle: C,
        analyzerManager: N
      }
    ),
    !u && /* @__PURE__ */ d.jsx(
      Wh,
      {
        isCameraOn: a,
        toggleCamera: c,
        showGazePointer: m,
        setShowGazePointer: y,
        setIsCalibrating: h,
        resetCalibration: b
      }
    )
  ] });
}, Zh = ({
  size: e = 64,
  isOpen: t = !0,
  isFocused: n = !0,
  isBlinking: i = !1,
  gazeX: r = 0.5,
  gazeY: s = 0.5,
  mood: o = "neutral"
}) => {
  const l = {
    neutral: "neutral",
    happy: "happy",
    tired: "sad",
    stressed: "angry"
  }[o] ?? "neutral";
  return /* @__PURE__ */ d.jsx(
    vc,
    {
      size: e,
      isOpen: t,
      isFocused: n,
      isBlinking: i,
      gazeX: r,
      gazeY: s,
      currentEmotion: l,
      emotionActive: l !== "neutral"
    }
  );
}, Xh = 100;
class qh {
  constructor() {
    this.history = {
      ear: [],
      blinks: [],
      gaze: [],
      headPose: [],
      rppgSignal: [],
      // For heart rate estimation
      pupilSizes: [],
      // For pupil dilation tracking
      blinkRatePerMinute: []
      // For blink rate graph
    }, this.state = {
      isBlinking: !1,
      blinkStartTime: 0,
      lastBlinkTime: 0,
      blinkCount: 0,
      blinks: [],
      // Track blink history with timestamps
      attentionScore: 100,
      tirednessScore: 0,
      focusState: "Focused",
      heartRate: 0,
      breathingRate: 15,
      breathingHistory: [],
      breathingPhase: 0,
      // 0-1, where 0=start of inhale, 0.5=start of exhale
      lastBreathPeak: 0,
      // timestamp of last detected inhale peak
      breathingPeriod: 4e3,
      // ms per breath cycle (default for 15 BPM)
      stressLevel: 0,
      leftPupilDilation: 0,
      rightPupilDilation: 0,
      avgPupilDilation: 0,
      // Pupil detection state
      pupilDilation: 0.5,
      // 0-1 (current pupil-to-iris ratio)
      pupilHistory: [],
      // Track history for baseline
      baselinePupilSize: 0.5,
      // Calibrated baseline (5s rolling average)
      pupilFrameCounter: 0,
      // For throttling detection
      gazeX: window.innerWidth / 2,
      gazeY: window.innerHeight / 2,
      rawGazeX: 0.5,
      // Normalized gaze X (0-1 range)
      rawGazeY: 0.5,
      // Normalized gaze Y (0-1 range)
      leftEyeRegion: null,
      rightEyeRegion: null,
      blinkRatePerMin: 0,
      // Emotion detection
      currentEmotion: "neutral",
      emotionConfidence: 0,
      emotionStartTime: 0,
      emotionHistory: []
    }, this.pupilDetector = new fc(), this.pupilDetector.initialize().catch((t) => {
      console.error("[MetricsEngine] Failed to initialize pupil detector:", t);
    }), this.headPoseTracker = new pc(), this.gestureDetector = new gc(), this.culturalMapper = new mc(), console.log("[MetricsEngine] Gesture detection initialized (detection only, no animations)"), this.listeners = /* @__PURE__ */ new Set();
  }
  on(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  off(t) {
    this.listeners.delete(t);
  }
  emit(t) {
    this.listeners.forEach((n) => n(t));
  }
  process(t, n, i, r = null) {
    if ((!this.lastProcessLog || Date.now() - this.lastProcessLog > 1e3) && (this.lastProcessLog = Date.now()), !t || !t.faceLandmarks || t.faceLandmarks.length === 0)
      return this.lastProcessLog === Date.now() && console.warn("[GazeDebug] No face landmarks detected"), { ...this.state, hasFace: !1 };
    const s = t.faceLandmarks[0], o = t.faceBlendshapes ? t.faceBlendshapes[0] : null;
    if (!o)
      return this.lastProcessLog === Date.now() && console.warn("[GazeDebug] No blendshapes detected"), { ...this.state, hasFace: !0 };
    const a = o.categories.find((L) => L.categoryName === "eyeBlinkLeft")?.score || 0, l = o.categories.find((L) => L.categoryName === "eyeBlinkRight")?.score || 0, c = (a + l) / 2;
    if (c > 0.5 && !this.state.isBlinking)
      this.state.isBlinking = !0, this.state.blinkStartTime = n;
    else if (c <= 0.5 && this.state.isBlinking) {
      this.state.isBlinking = !1;
      const L = n - this.state.blinkStartTime;
      this.state.blinks.push({ timestamp: n, duration: L }), this.state.blinkCount++, this.state.lastBlinkTime = n;
    }
    const u = o.categories.find((L) => L.categoryName === "eyeWideLeft")?.score || 0, h = o.categories.find((L) => L.categoryName === "eyeWideRight")?.score || 0, p = o.categories.find((L) => L.categoryName === "eyeSquintLeft")?.score || 0, g = o.categories.find((L) => L.categoryName === "eyeSquintRight")?.score || 0, b = (u + h) / 2, y = 0.8 - (p + g) / 2 * 0.6 + b * 0.3;
    this.state.eyelidOpenness = Math.max(0.2, Math.min(1, y)), this.state.eyelidOpenness = Math.max(0.2, Math.min(1, y)), this.estimatePupilDilation(s, o), this.estimateHeartRate(i, n), this.estimateBreathingRate(s, n), r && this.detectPupilDilation(r, s, n), this.updateTiredness(n), this.updateFocus(o), this.updateStressLevel(n), this.calculateBlinkRate(n), this.estimateGaze(s), this.estimateOxygenation(n), this.detectEmotion(o, n), this.detectHeadGestures(s, n);
    const w = {
      ...this.state,
      hasFace: !0,
      // Pupil metrics
      pupilDilation: this.state.pupilDilation,
      pupilBaseline: this.state.baselinePupilSize,
      isPupilDilated: this.state.pupilDilation > this.state.baselinePupilSize * 1.2,
      // 20% above baseline
      isPupilConstricted: this.state.pupilDilation < this.state.baselinePupilSize * 0.8,
      // 20% below baseline
      raw: {
        blinkScore: c
      }
    };
    return this.emit(w), w;
  }
  estimatePupilDilation(t, n) {
    t[469] && t[471] && (t[469].x - t[471].x, t[469].y - t[471].y), t[474] && t[476] && (t[474].x - t[476].x, t[474].y - t[476].y);
    const i = n.categories.find((a) => a.categoryName === "eyeSquintLeft")?.score || 0, r = n.categories.find((a) => a.categoryName === "eyeSquintRight")?.score || 0, s = 50, o = Math.sin(Date.now() / 1e3) * 5;
    this.state.leftPupilDilation = Math.min(100, Math.max(0, s - i * 30 + o)), this.state.rightPupilDilation = Math.min(100, Math.max(0, s - r * 30 + o)), this.state.avgPupilDilation = (this.state.leftPupilDilation + this.state.rightPupilDilation) / 2, this.history.pupilSizes.push(this.state.avgPupilDilation), this.history.pupilSizes.length > Xh && this.history.pupilSizes.shift();
  }
  estimateHeartRate(t, n) {
    const i = n - 6e4, s = (this.state.blinks || []).filter((a) => a.timestamp > i).length;
    let o = 70;
    s > 20 ? o += (s - 20) * 1.5 : s < 10 && (o -= (10 - s) * 0.5), o += (Math.random() - 0.5) * 5, o = Math.max(50, Math.min(120, o)), this.state.heartRate = Math.round(o);
  }
  smoothSignal(t, n) {
    const i = [];
    for (let r = 0; r < t.length; r++) {
      const s = Math.max(0, r - Math.floor(n / 2)), o = Math.min(t.length, r + Math.ceil(n / 2)), a = t.slice(s, o);
      i.push(a.reduce((l, c) => l + c) / a.length);
    }
    return i;
  }
  detectPeaks(t, n) {
    const i = [];
    for (let r = 1; r < t.length - 1; r++)
      t[r] > t[r - 1] && t[r] > t[r + 1] && t[r] - Math.min(t[r - 1], t[r + 1]) > n && i.push(r);
    return i;
  }
  estimateBreathingRate(t, n) {
    if (!t || t.length < 2)
      return;
    const i = t[1].y;
    this.state.breathingHistory.push({
      y: i,
      timestamp: n
    });
    const r = n - 15e3;
    if (this.state.breathingHistory = this.state.breathingHistory.filter(
      (l) => l.timestamp > r
    ), this.state.breathingHistory.length < 180) return;
    const s = this.state.breathingHistory.map((l) => l.y), o = this.smoothSignal(s, 10), a = this.detectPeaks(o, 1e-3);
    if (a.length >= 2) {
      const l = [];
      for (let h = 1; h < a.length; h++) {
        const p = this.state.breathingHistory[a[h]].timestamp - this.state.breathingHistory[a[h - 1]].timestamp;
        l.push(p);
      }
      const u = 6e4 / (l.reduce((h, p) => h + p) / l.length);
      this.state.breathingRate = Math.round(
        Math.max(8, Math.min(30, u))
      );
    }
    if (o && o.length > 0) {
      const l = o.slice(-600);
      if (l.length < 60) return;
      let c = 0, u = 0, h = 0, p = 0;
      const g = l.length;
      for (let E = 0; E < g; E++)
        c += E, u += l[E], h += E * l[E], p += E * E;
      const b = (g * h - c * u) / (g * p - c * c), m = (u - b * c) / g, y = l.map((E, C) => E - (b * C + m)), w = y[y.length - 1], L = Math.min(...y), B = Math.max(...y) - L;
      if (B > 1e-3) {
        let E = (w - L) / B;
        this.state.breathingPhase = 1 - E;
      } else
        this.state.breathingPhase = 0.5;
    }
  }
  /**
   * Detect pupil dilation using iris landmarks
   * @param {HTMLVideoElement} videoElement - Video feed
   * @param {Array} faceLandmarks - Face landmarks from MediaPipe
   * @param {number} timestamp - Current timestamp in ms
   */
  detectPupilDilation(t, n, i) {
    try {
      if (!n || n.length < 478 || (this.state.pupilFrameCounter++, this.state.pupilFrameCounter % 2 !== 0))
        return;
      const r = this.pupilDetector.detectPupil(n);
      if (r !== null) {
        this.state.pupilHistory.push({
          ratio: r,
          timestamp: i
        });
        const s = i - 5e3;
        if (this.state.pupilHistory = this.state.pupilHistory.filter(
          (o) => o.timestamp > s
        ), this.state.pupilHistory.length > 15) {
          const o = this.state.pupilHistory.reduce((a, l) => a + l.ratio, 0);
          this.state.baselinePupilSize = o / this.state.pupilHistory.length;
        }
        this.state.pupilDilation = r, this.state.avgPupilDilation = r;
      }
    } catch (r) {
      console.error("[MetricsEngine] Error in detectPupilDilation:", r);
    }
  }
  estimateOxygenation(t) {
    this.state.oxygenation || (this.state.oxygenation = 98);
    const n = t / 5e3, i = 97 + Math.sin(n) * 1.5, r = (Math.random() - 0.5) * 0.5;
    this.state.oxygenation = Math.min(100, Math.max(90, i + r));
  }
  updateTiredness(t) {
    this.state.blinks || (this.state.blinks = []);
    const n = t - 6e4, i = this.state.blinks.filter((a) => a.timestamp > n), r = i.length;
    let s = 0;
    r > 20 && (s += (r - 20) * 2);
    const o = i.filter((a) => a.duration > 300).length;
    s += o * 10, this.state.tirednessScore = Math.min(100, Math.max(0, s));
  }
  updateFocus(t) {
    const n = t.categories.find((a) => a.categoryName === "eyeLookOutLeft")?.score || 0, i = t.categories.find((a) => a.categoryName === "eyeLookOutRight")?.score || 0, r = t.categories.find((a) => a.categoryName === "eyeLookUpLeft")?.score || 0, s = t.categories.find((a) => a.categoryName === "eyeLookDownLeft")?.score || 0;
    Math.max(n, i, r, s) > 0.6 ? (this.state.focusState = "Distracted", this.state.attentionScore = Math.max(0, this.state.attentionScore - 1)) : (this.state.focusState = "Focused", this.state.attentionScore = Math.min(100, this.state.attentionScore + 0.5));
  }
  updateStressLevel(t) {
    let n = 0;
    this.state.heartRate > 80 && (n += (this.state.heartRate - 80) * 1.5), this.state.avgPupilDilation < 40 && (n += (40 - this.state.avgPupilDilation) * 0.8), this.state.attentionScore < 70 && (n += (70 - this.state.attentionScore) * 0.5);
    const i = t - 6e4, s = (this.state.blinks || []).filter((o) => o.timestamp > i).length;
    s > 25 && (n += (s - 25) * 1.2), this.state.stressLevel = Math.min(100, Math.max(0, n));
  }
  // Extract eye regions for visualization
  getEyeRegions(t, n, i) {
    const r = [33, 133, 160, 159, 158, 157, 173, 144, 145, 153], s = [362, 263, 387, 386, 385, 384, 398, 373, 374, 380], o = (a) => {
      let l = 1 / 0, c = 1 / 0, u = -1 / 0, h = -1 / 0;
      a.forEach((g) => {
        const b = t[g];
        if (b) {
          const m = b.x * n, y = b.y * i;
          l = Math.min(l, m), c = Math.min(c, y), u = Math.max(u, m), h = Math.max(h, y);
        }
      });
      const p = 10;
      return {
        x: Math.max(0, l - p),
        y: Math.max(0, c - p),
        width: Math.min(n, u - l + p * 2),
        height: Math.min(i, h - c + p * 2),
        centerX: (l + u) / 2,
        centerY: (c + h) / 2
      };
    };
    return this.state.leftEyeRegion = o(r), this.state.rightEyeRegion = o(s), {
      left: this.state.leftEyeRegion,
      right: this.state.rightEyeRegion
    };
  }
  // Estimate gaze position on screen
  estimateGaze(t) {
    const n = Date.now();
    if ((!this.lastLogTime || n - this.lastLogTime > 1e3) && (this.lastLogTime = n, t.length < 478 && console.warn("[GazeDebug] Iris landmarks missing! refineLandmarks might be off.")), t[468] && t[473]) {
      const i = t[468], r = t[473], s = (i.x + r.x) / 2, o = (i.y + r.y) / 2, a = 4, l = 0.5, c = 0.4;
      let u = 0.5 - (s - l) * a, h = 0.5 + (o - c) * a * 0.8;
      u = Math.max(0, Math.min(1, u)), h = Math.max(0, Math.min(1, h));
      const p = 0.2;
      this.state.rawGazeX = this.state.rawGazeX + (u - this.state.rawGazeX) * p, this.state.rawGazeY = this.state.rawGazeY + (h - this.state.rawGazeY) * p, this.state.gazeX = this.state.gazeX + (u * window.innerWidth - this.state.gazeX) * p, this.state.gazeY = this.state.gazeY + (h * window.innerHeight - this.state.gazeY) * p;
    } else
      n === this.lastLogTime && console.warn("[GazeDebug] Iris landmarks (468, 473) not detected.");
    return { x: this.state.gazeX, y: this.state.gazeY };
  }
  // Calculate blink rate per minute
  calculateBlinkRate(t) {
    const n = t - 6e4, i = (this.state.blinks || []).filter((r) => r.timestamp > n);
    return this.state.blinkRatePerMin = i.length, this.history.blinkRatePerMinute.push(this.state.blinkRatePerMin), this.history.blinkRatePerMinute.length > 60 && this.history.blinkRatePerMinute.shift(), this.state.blinkRatePerMin;
  }
  // Detect emotion from blendshapes
  detectEmotion(t, n) {
    if (!t || !t.categories)
      return;
    const i = (ye) => t.categories.find((ve) => ve.categoryName === ye)?.score || 0, r = i("mouthSmileLeft"), s = i("mouthSmileRight"), o = i("cheekSquintLeft"), a = i("cheekSquintRight"), l = (r + s) / 2 * 0.7 + (o + a) / 2 * 0.3, c = i("browInnerUp"), u = i("mouthFrownLeft"), h = i("mouthFrownRight"), p = i("eyeLookDownLeft"), g = i("eyeLookDownRight"), b = c * 0.4 + (u + h) / 2 * 0.3 + (p + g) / 2 * 0.3, m = i("browDownLeft"), y = i("browDownRight"), w = i("eyeSquintLeft"), L = i("eyeSquintRight"), N = i("mouthPucker"), B = (m + y) / 2 * 0.5 + (w + L) / 2 * 0.3 + N * 0.2, E = i("eyeWideLeft"), C = i("eyeWideRight"), ee = i("browOuterUpLeft"), re = i("browOuterUpRight"), me = i("jawOpen"), de = (E + C) / 2 * 0.4 + (ee + re) / 2 * 0.3 + me * 0.3, se = [
      { name: "happy", score: l },
      { name: "sad", score: b },
      { name: "angry", score: B },
      { name: "surprised", score: de }
    ].reduce((ye, ve) => ve.score > ye.score ? ve : ye);
    se.score > 0.3 ? this.state.currentEmotion !== se.name ? (this.state.currentEmotion = se.name, this.state.emotionConfidence = se.score, this.state.emotionStartTime = n) : this.state.emotionConfidence = this.state.emotionConfidence * 0.7 + se.score * 0.3 : (this.state.currentEmotion = "neutral", this.state.emotionConfidence = 0, this.state.emotionStartTime = 0), this.state.emotionHistory.push({
      timestamp: n,
      emotion: this.state.currentEmotion,
      confidence: this.state.emotionConfidence
    }), this.state.emotionHistory.length > 100 && this.state.emotionHistory.shift(), (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.state.currentEmotion) && (this._lastLoggedEmotion = this.state.currentEmotion, console.log("[EmotionDebug] Emotion Changed:", {
      newEmotion: this.state.currentEmotion,
      confidence: this.state.emotionConfidence.toFixed(2),
      scores: {
        happy: l.toFixed(2),
        sad: b.toFixed(2),
        angry: B.toFixed(2),
        surprised: de.toFixed(2)
      }
    }));
  }
  /**
   * Detect head gestures from face landmarks
   * PHASE 1: Detection only - console logging, no animations
   */
  detectHeadGestures(t, n) {
    try {
      const i = this.headPoseTracker.extractPose(t);
      if ((!this._lastPoseLog || n - this._lastPoseLog > 2e3) && (this._lastPoseLog = n, i ? console.log("📍 [Head Pose]", {
        pitch: i.pitch.toFixed(1) + "°",
        yaw: i.yaw.toFixed(1) + "°",
        roll: i.roll.toFixed(1) + "°",
        velocity: {
          pitch: i.velocity.pitch.toFixed(1),
          yaw: i.velocity.yaw.toFixed(1),
          roll: i.velocity.roll.toFixed(1)
        }
      }) : console.warn("⚠️ [Head Pose] Failed to extract pose from landmarks")), !i) return;
      const r = this.gestureDetector.processFrame(i);
      if (!r) return;
      const s = this.culturalMapper.interpret(r);
      console.log("🤚 [Gesture Detected]", {
        type: s.type,
        meaning: s.meaning,
        alternativeMeaning: s.alternativeMeaning,
        confidence: s.confidence,
        speed: s.speed,
        amplitude: s.amplitude,
        ambiguous: s.ambiguous,
        culturalContext: s.culturalContext || s.suggestedContext,
        note: s.note
      }), this.state.lastGesture = s, this.emit({ type: "gesture", gesture: s });
    } catch (i) {
      console.error("[MetricsEngine] Error in detectHeadGestures:", i);
    }
  }
  reset() {
    this.state = {
      isBlinking: !1,
      blinkStartTime: 0,
      lastBlinkTime: 0,
      blinkCount: 0,
      blinks: [],
      attentionScore: 100,
      tirednessScore: 0,
      focusState: "Focused",
      heartRate: 0,
      stressLevel: 0,
      leftPupilDilation: 0,
      rightPupilDilation: 0,
      avgPupilDilation: 0
    }, this.history = {
      ear: [],
      blinks: [],
      gaze: [],
      headPose: [],
      rppgSignal: [],
      pupilSizes: []
    };
  }
}
const Qh = new qh(), wc = _c(null), ed = ({ children: e }) => {
  const [t, n] = Ee(!1), [i, r] = Ee(0.5), [s, o] = Ee(0.5), [a, l] = Ee(!1), [c, u] = Ee("neutral"), h = pa(() => {
    n((g) => !g);
  }, []), p = Ec(
    () => ({
      isCameraOn: t,
      toggleCamera: h,
      gazeX: i,
      gazeY: s,
      isBlinking: a,
      mood: c,
      // Expose setters for internal wiring, but they are not part of the
      // public type contract and can evolve over time.
      _setGazeX: r,
      _setGazeY: o,
      _setIsBlinking: l,
      _setMood: u
    }),
    [t, h, i, s, a, c]
  );
  return /* @__PURE__ */ d.jsx(wc.Provider, { value: p, children: e });
}, td = () => {
  const e = Ac(wc);
  if (!e)
    throw new Error("useSubliminal must be used within a SubliminalProvider");
  return e;
};
export {
  Wh as ControlMenu,
  Zh as DynamicEye,
  vc as DynamicEyeLogo,
  Vh as LayerDebugMenu,
  Jh as Subliminal,
  Yh as SubliminalEye,
  ed as SubliminalProvider,
  nh as createFaceLandmarker,
  ih as detectFace,
  Qh as metricsEngine,
  Kh as setMediaPipeBasePath,
  td as useSubliminal,
  Hh as useSubliminalEngine
};
