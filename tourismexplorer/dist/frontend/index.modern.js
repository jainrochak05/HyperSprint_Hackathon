var Nb = Object.defineProperty;
var Db = (i, s, l) => s in i ? Nb(i, s, { enumerable: !0, configurable: !0, writable: !0, value: l }) : i[s] = l;
var wl = (i, s, l) => Db(i, typeof s != "symbol" ? s + "" : s, l);
function Pb(i, s) {
  for (var l = 0; l < s.length; l++) {
    const u = s[l];
    if (typeof u != "string" && !Array.isArray(u)) {
      for (const d in u)
        if (d !== "default" && !(d in i)) {
          const p = Object.getOwnPropertyDescriptor(u, d);
          p && Object.defineProperty(i, d, p.get ? p : {
            enumerable: !0,
            get: () => u[d]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }));
}
function Wc(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var hh = { exports: {} }, Ml = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var My;
function Ub() {
  if (My) return Ml;
  My = 1;
  var i = Symbol.for("react.transitional.element"), s = Symbol.for("react.fragment");
  function l(u, d, p) {
    var g = null;
    if (p !== void 0 && (g = "" + p), d.key !== void 0 && (g = "" + d.key), "key" in d) {
      p = {};
      for (var v in d)
        v !== "key" && (p[v] = d[v]);
    } else p = d;
    return d = p.ref, {
      $$typeof: i,
      type: u,
      key: g,
      ref: d !== void 0 ? d : null,
      props: p
    };
  }
  return Ml.Fragment = s, Ml.jsx = l, Ml.jsxs = l, Ml;
}
var Ry;
function Hb() {
  return Ry || (Ry = 1, hh.exports = Ub()), hh.exports;
}
var pt = Hb(), ph = { exports: {} }, Dt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zy;
function Zb() {
  if (zy) return Dt;
  zy = 1;
  var i = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), p = Symbol.for("react.consumer"), g = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), z = Symbol.iterator;
  function k(O) {
    return O === null || typeof O != "object" ? null : (O = z && O[z] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var A = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, D = {};
  function H(O, F, $) {
    this.props = O, this.context = F, this.refs = D, this.updater = $ || A;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(O, F) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, F, "setState");
  }, H.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function W() {
  }
  W.prototype = H.prototype;
  function Z(O, F, $) {
    this.props = O, this.context = F, this.refs = D, this.updater = $ || A;
  }
  var Y = Z.prototype = new W();
  Y.constructor = Z, R(Y, H.prototype), Y.isPureReactComponent = !0;
  var P = Array.isArray;
  function nt() {
  }
  var V = { H: null, A: null, T: null, S: null }, dt = Object.prototype.hasOwnProperty;
  function ft(O, F, $) {
    var et = $.ref;
    return {
      $$typeof: i,
      type: O,
      key: F,
      ref: et !== void 0 ? et : null,
      props: $
    };
  }
  function w(O, F) {
    return ft(O.type, F, O.props);
  }
  function tt(O) {
    return typeof O == "object" && O !== null && O.$$typeof === i;
  }
  function ht(O) {
    var F = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function($) {
      return F[$];
    });
  }
  var vt = /\/+/g;
  function _t(O, F) {
    return typeof O == "object" && O !== null && O.key != null ? ht("" + O.key) : F.toString(36);
  }
  function yt(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(nt, nt) : (O.status = "pending", O.then(
          function(F) {
            O.status === "pending" && (O.status = "fulfilled", O.value = F);
          },
          function(F) {
            O.status === "pending" && (O.status = "rejected", O.reason = F);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function j(O, F, $, et, at) {
    var mt = typeof O;
    (mt === "undefined" || mt === "boolean") && (O = null);
    var Et = !1;
    if (O === null) Et = !0;
    else
      switch (mt) {
        case "bigint":
        case "string":
        case "number":
          Et = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case i:
            case s:
              Et = !0;
              break;
            case T:
              return Et = O._init, j(
                Et(O._payload),
                F,
                $,
                et,
                at
              );
          }
      }
    if (Et)
      return at = at(O), Et = et === "" ? "." + _t(O, 0) : et, P(at) ? ($ = "", Et != null && ($ = Et.replace(vt, "$&/") + "/"), j(at, F, $, "", function(jt) {
        return jt;
      })) : at != null && (tt(at) && (at = w(
        at,
        $ + (at.key == null || O && O.key === at.key ? "" : ("" + at.key).replace(
          vt,
          "$&/"
        ) + "/") + Et
      )), F.push(at)), 1;
    Et = 0;
    var Ot = et === "" ? "." : et + ":";
    if (P(O))
      for (var Tt = 0; Tt < O.length; Tt++)
        et = O[Tt], mt = Ot + _t(et, Tt), Et += j(
          et,
          F,
          $,
          mt,
          at
        );
    else if (Tt = k(O), typeof Tt == "function")
      for (O = Tt.call(O), Tt = 0; !(et = O.next()).done; )
        et = et.value, mt = Ot + _t(et, Tt++), Et += j(
          et,
          F,
          $,
          mt,
          at
        );
    else if (mt === "object") {
      if (typeof O.then == "function")
        return j(
          yt(O),
          F,
          $,
          et,
          at
        );
      throw F = String(O), Error(
        "Objects are not valid as a React child (found: " + (F === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : F) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Et;
  }
  function st(O, F, $) {
    if (O == null) return O;
    var et = [], at = 0;
    return j(O, et, "", "", function(mt) {
      return F.call($, mt, at++);
    }), et;
  }
  function J(O) {
    if (O._status === -1) {
      var F = O._result;
      F = F(), F.then(
        function($) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = $);
        },
        function($) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = $);
        }
      ), O._status === -1 && (O._status = 0, O._result = F);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var bt = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var F = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(F)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  }, gt = {
    map: st,
    forEach: function(O, F, $) {
      st(
        O,
        function() {
          F.apply(this, arguments);
        },
        $
      );
    },
    count: function(O) {
      var F = 0;
      return st(O, function() {
        F++;
      }), F;
    },
    toArray: function(O) {
      return st(O, function(F) {
        return F;
      }) || [];
    },
    only: function(O) {
      if (!tt(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return Dt.Activity = x, Dt.Children = gt, Dt.Component = H, Dt.Fragment = l, Dt.Profiler = d, Dt.PureComponent = Z, Dt.StrictMode = u, Dt.Suspense = b, Dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, Dt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return V.H.useMemoCache(O);
    }
  }, Dt.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, Dt.cacheSignal = function() {
    return null;
  }, Dt.cloneElement = function(O, F, $) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var et = R({}, O.props), at = O.key;
    if (F != null)
      for (mt in F.key !== void 0 && (at = "" + F.key), F)
        !dt.call(F, mt) || mt === "key" || mt === "__self" || mt === "__source" || mt === "ref" && F.ref === void 0 || (et[mt] = F[mt]);
    var mt = arguments.length - 2;
    if (mt === 1) et.children = $;
    else if (1 < mt) {
      for (var Et = Array(mt), Ot = 0; Ot < mt; Ot++)
        Et[Ot] = arguments[Ot + 2];
      et.children = Et;
    }
    return ft(O.type, at, et);
  }, Dt.createContext = function(O) {
    return O = {
      $$typeof: g,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: p,
      _context: O
    }, O;
  }, Dt.createElement = function(O, F, $) {
    var et, at = {}, mt = null;
    if (F != null)
      for (et in F.key !== void 0 && (mt = "" + F.key), F)
        dt.call(F, et) && et !== "key" && et !== "__self" && et !== "__source" && (at[et] = F[et]);
    var Et = arguments.length - 2;
    if (Et === 1) at.children = $;
    else if (1 < Et) {
      for (var Ot = Array(Et), Tt = 0; Tt < Et; Tt++)
        Ot[Tt] = arguments[Tt + 2];
      at.children = Ot;
    }
    if (O && O.defaultProps)
      for (et in Et = O.defaultProps, Et)
        at[et] === void 0 && (at[et] = Et[et]);
    return ft(O, mt, at);
  }, Dt.createRef = function() {
    return { current: null };
  }, Dt.forwardRef = function(O) {
    return { $$typeof: v, render: O };
  }, Dt.isValidElement = tt, Dt.lazy = function(O) {
    return {
      $$typeof: T,
      _payload: { _status: -1, _result: O },
      _init: J
    };
  }, Dt.memo = function(O, F) {
    return {
      $$typeof: S,
      type: O,
      compare: F === void 0 ? null : F
    };
  }, Dt.startTransition = function(O) {
    var F = V.T, $ = {};
    V.T = $;
    try {
      var et = O(), at = V.S;
      at !== null && at($, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(nt, bt);
    } catch (mt) {
      bt(mt);
    } finally {
      F !== null && $.types !== null && (F.types = $.types), V.T = F;
    }
  }, Dt.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, Dt.use = function(O) {
    return V.H.use(O);
  }, Dt.useActionState = function(O, F, $) {
    return V.H.useActionState(O, F, $);
  }, Dt.useCallback = function(O, F) {
    return V.H.useCallback(O, F);
  }, Dt.useContext = function(O) {
    return V.H.useContext(O);
  }, Dt.useDebugValue = function() {
  }, Dt.useDeferredValue = function(O, F) {
    return V.H.useDeferredValue(O, F);
  }, Dt.useEffect = function(O, F) {
    return V.H.useEffect(O, F);
  }, Dt.useEffectEvent = function(O) {
    return V.H.useEffectEvent(O);
  }, Dt.useId = function() {
    return V.H.useId();
  }, Dt.useImperativeHandle = function(O, F, $) {
    return V.H.useImperativeHandle(O, F, $);
  }, Dt.useInsertionEffect = function(O, F) {
    return V.H.useInsertionEffect(O, F);
  }, Dt.useLayoutEffect = function(O, F) {
    return V.H.useLayoutEffect(O, F);
  }, Dt.useMemo = function(O, F) {
    return V.H.useMemo(O, F);
  }, Dt.useOptimistic = function(O, F) {
    return V.H.useOptimistic(O, F);
  }, Dt.useReducer = function(O, F, $) {
    return V.H.useReducer(O, F, $);
  }, Dt.useRef = function(O) {
    return V.H.useRef(O);
  }, Dt.useState = function(O) {
    return V.H.useState(O);
  }, Dt.useSyncExternalStore = function(O, F, $) {
    return V.H.useSyncExternalStore(
      O,
      F,
      $
    );
  }, Dt.useTransition = function() {
    return V.H.useTransition();
  }, Dt.version = "19.2.8", Dt;
}
var Ay;
function Fh() {
  return Ay || (Ay = 1, ph.exports = Zb()), ph.exports;
}
var M = Fh();
const zt = /* @__PURE__ */ Wc(M), $c = /* @__PURE__ */ Pb({
  __proto__: null,
  default: zt
}, [M]);
var Ll = { exports: {} };
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var jb = Ll.exports, Oy;
function $b() {
  return Oy || (Oy = 1, (function(i, s) {
    (function(l, u) {
      u(s);
    })(jb, (function(l) {
      var u = "1.9.4";
      function d(n) {
        var r, c, m, y;
        for (c = 1, m = arguments.length; c < m; c++) {
          y = arguments[c];
          for (r in y)
            n[r] = y[r];
        }
        return n;
      }
      var p = Object.create || /* @__PURE__ */ (function() {
        function n() {
        }
        return function(r) {
          return n.prototype = r, new n();
        };
      })();
      function g(n, r) {
        var c = Array.prototype.slice;
        if (n.bind)
          return n.bind.apply(n, c.call(arguments, 1));
        var m = c.call(arguments, 2);
        return function() {
          return n.apply(r, m.length ? m.concat(c.call(arguments)) : arguments);
        };
      }
      var v = 0;
      function b(n) {
        return "_leaflet_id" in n || (n._leaflet_id = ++v), n._leaflet_id;
      }
      function S(n, r, c) {
        var m, y, E, B;
        return B = function() {
          m = !1, y && (E.apply(c, y), y = !1);
        }, E = function() {
          m ? y = arguments : (n.apply(c, arguments), setTimeout(B, r), m = !0);
        }, E;
      }
      function T(n, r, c) {
        var m = r[1], y = r[0], E = m - y;
        return n === m && c ? n : ((n - y) % E + E) % E + y;
      }
      function x() {
        return !1;
      }
      function z(n, r) {
        if (r === !1)
          return n;
        var c = Math.pow(10, r === void 0 ? 6 : r);
        return Math.round(n * c) / c;
      }
      function k(n) {
        return n.trim ? n.trim() : n.replace(/^\s+|\s+$/g, "");
      }
      function A(n) {
        return k(n).split(/\s+/);
      }
      function R(n, r) {
        Object.prototype.hasOwnProperty.call(n, "options") || (n.options = n.options ? p(n.options) : {});
        for (var c in r)
          n.options[c] = r[c];
        return n.options;
      }
      function D(n, r, c) {
        var m = [];
        for (var y in n)
          m.push(encodeURIComponent(c ? y.toUpperCase() : y) + "=" + encodeURIComponent(n[y]));
        return (!r || r.indexOf("?") === -1 ? "?" : "&") + m.join("&");
      }
      var H = /\{ *([\w_ -]+) *\}/g;
      function W(n, r) {
        return n.replace(H, function(c, m) {
          var y = r[m];
          if (y === void 0)
            throw new Error("No value provided for variable " + c);
          return typeof y == "function" && (y = y(r)), y;
        });
      }
      var Z = Array.isArray || function(n) {
        return Object.prototype.toString.call(n) === "[object Array]";
      };
      function Y(n, r) {
        for (var c = 0; c < n.length; c++)
          if (n[c] === r)
            return c;
        return -1;
      }
      var P = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function nt(n) {
        return window["webkit" + n] || window["moz" + n] || window["ms" + n];
      }
      var V = 0;
      function dt(n) {
        var r = +/* @__PURE__ */ new Date(), c = Math.max(0, 16 - (r - V));
        return V = r + c, window.setTimeout(n, c);
      }
      var ft = window.requestAnimationFrame || nt("RequestAnimationFrame") || dt, w = window.cancelAnimationFrame || nt("CancelAnimationFrame") || nt("CancelRequestAnimationFrame") || function(n) {
        window.clearTimeout(n);
      };
      function tt(n, r, c) {
        if (c && ft === dt)
          n.call(r);
        else
          return ft.call(window, g(n, r));
      }
      function ht(n) {
        n && w.call(window, n);
      }
      var vt = {
        __proto__: null,
        extend: d,
        create: p,
        bind: g,
        get lastId() {
          return v;
        },
        stamp: b,
        throttle: S,
        wrapNum: T,
        falseFn: x,
        formatNum: z,
        trim: k,
        splitWords: A,
        setOptions: R,
        getParamString: D,
        template: W,
        isArray: Z,
        indexOf: Y,
        emptyImageUrl: P,
        requestFn: ft,
        cancelFn: w,
        requestAnimFrame: tt,
        cancelAnimFrame: ht
      };
      function _t() {
      }
      _t.extend = function(n) {
        var r = function() {
          R(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }, c = r.__super__ = this.prototype, m = p(c);
        m.constructor = r, r.prototype = m;
        for (var y in this)
          Object.prototype.hasOwnProperty.call(this, y) && y !== "prototype" && y !== "__super__" && (r[y] = this[y]);
        return n.statics && d(r, n.statics), n.includes && (yt(n.includes), d.apply(null, [m].concat(n.includes))), d(m, n), delete m.statics, delete m.includes, m.options && (m.options = c.options ? p(c.options) : {}, d(m.options, n.options)), m._initHooks = [], m.callInitHooks = function() {
          if (!this._initHooksCalled) {
            c.callInitHooks && c.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var E = 0, B = m._initHooks.length; E < B; E++)
              m._initHooks[E].call(this);
          }
        }, r;
      }, _t.include = function(n) {
        var r = this.prototype.options;
        return d(this.prototype, n), n.options && (this.prototype.options = r, this.mergeOptions(n.options)), this;
      }, _t.mergeOptions = function(n) {
        return d(this.prototype.options, n), this;
      }, _t.addInitHook = function(n) {
        var r = Array.prototype.slice.call(arguments, 1), c = typeof n == "function" ? n : function() {
          this[n].apply(this, r);
        };
        return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(c), this;
      };
      function yt(n) {
        if (!(typeof L > "u" || !L || !L.Mixin)) {
          n = Z(n) ? n : [n];
          for (var r = 0; r < n.length; r++)
            n[r] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
        }
      }
      var j = {
        /* @method on(type: String, fn: Function, context?: Object): this
         * Adds a listener function (`fn`) to a particular event type of the object. You can optionally specify the context of the listener (object the this keyword will point to). You can also pass several space-separated types (e.g. `'click dblclick'`).
         *
         * @alternative
         * @method on(eventMap: Object): this
         * Adds a set of type/listener pairs, e.g. `{click: onClick, mousemove: onMouseMove}`
         */
        on: function(n, r, c) {
          if (typeof n == "object")
            for (var m in n)
              this._on(m, n[m], r);
          else {
            n = A(n);
            for (var y = 0, E = n.length; y < E; y++)
              this._on(n[y], r, c);
          }
          return this;
        },
        /* @method off(type: String, fn?: Function, context?: Object): this
         * Removes a previously added listener function. If no function is specified, it will remove all the listeners of that particular event from the object. Note that if you passed a custom context to `on`, you must pass the same context to `off` in order to remove the listener.
         *
         * @alternative
         * @method off(eventMap: Object): this
         * Removes a set of type/listener pairs.
         *
         * @alternative
         * @method off: this
         * Removes all listeners to all events on the object. This includes implicitly attached events.
         */
        off: function(n, r, c) {
          if (!arguments.length)
            delete this._events;
          else if (typeof n == "object")
            for (var m in n)
              this._off(m, n[m], r);
          else {
            n = A(n);
            for (var y = arguments.length === 1, E = 0, B = n.length; E < B; E++)
              y ? this._off(n[E]) : this._off(n[E], r, c);
          }
          return this;
        },
        // attach listener (without syntactic sugar now)
        _on: function(n, r, c, m) {
          if (typeof r != "function") {
            console.warn("wrong listener type: " + typeof r);
            return;
          }
          if (this._listens(n, r, c) === !1) {
            c === this && (c = void 0);
            var y = { fn: r, ctx: c };
            m && (y.once = !0), this._events = this._events || {}, this._events[n] = this._events[n] || [], this._events[n].push(y);
          }
        },
        _off: function(n, r, c) {
          var m, y, E;
          if (this._events && (m = this._events[n], !!m)) {
            if (arguments.length === 1) {
              if (this._firingCount)
                for (y = 0, E = m.length; y < E; y++)
                  m[y].fn = x;
              delete this._events[n];
              return;
            }
            if (typeof r != "function") {
              console.warn("wrong listener type: " + typeof r);
              return;
            }
            var B = this._listens(n, r, c);
            if (B !== !1) {
              var G = m[B];
              this._firingCount && (G.fn = x, this._events[n] = m = m.slice()), m.splice(B, 1);
            }
          }
        },
        // @method fire(type: String, data?: Object, propagate?: Boolean): this
        // Fires an event of the specified type. You can optionally provide a data
        // object — the first argument of the listener function will contain its
        // properties. The event can optionally be propagated to event parents.
        fire: function(n, r, c) {
          if (!this.listens(n, c))
            return this;
          var m = d({}, r, {
            type: n,
            target: this,
            sourceTarget: r && r.sourceTarget || this
          });
          if (this._events) {
            var y = this._events[n];
            if (y) {
              this._firingCount = this._firingCount + 1 || 1;
              for (var E = 0, B = y.length; E < B; E++) {
                var G = y[E], K = G.fn;
                G.once && this.off(n, K, G.ctx), K.call(G.ctx || this, m);
              }
              this._firingCount--;
            }
          }
          return c && this._propagateEvent(m), this;
        },
        // @method listens(type: String, propagate?: Boolean): Boolean
        // @method listens(type: String, fn: Function, context?: Object, propagate?: Boolean): Boolean
        // Returns `true` if a particular event type has any listeners attached to it.
        // The verification can optionally be propagated, it will return `true` if parents have the listener attached to it.
        listens: function(n, r, c, m) {
          typeof n != "string" && console.warn('"string" type argument expected');
          var y = r;
          typeof r != "function" && (m = !!r, y = void 0, c = void 0);
          var E = this._events && this._events[n];
          if (E && E.length && this._listens(n, y, c) !== !1)
            return !0;
          if (m) {
            for (var B in this._eventParents)
              if (this._eventParents[B].listens(n, r, c, m))
                return !0;
          }
          return !1;
        },
        // returns the index (number) or false
        _listens: function(n, r, c) {
          if (!this._events)
            return !1;
          var m = this._events[n] || [];
          if (!r)
            return !!m.length;
          c === this && (c = void 0);
          for (var y = 0, E = m.length; y < E; y++)
            if (m[y].fn === r && m[y].ctx === c)
              return y;
          return !1;
        },
        // @method once(…): this
        // Behaves as [`on(…)`](#evented-on), except the listener will only get fired once and then removed.
        once: function(n, r, c) {
          if (typeof n == "object")
            for (var m in n)
              this._on(m, n[m], r, !0);
          else {
            n = A(n);
            for (var y = 0, E = n.length; y < E; y++)
              this._on(n[y], r, c, !0);
          }
          return this;
        },
        // @method addEventParent(obj: Evented): this
        // Adds an event parent - an `Evented` that will receive propagated events
        addEventParent: function(n) {
          return this._eventParents = this._eventParents || {}, this._eventParents[b(n)] = n, this;
        },
        // @method removeEventParent(obj: Evented): this
        // Removes an event parent, so it will stop receiving propagated events
        removeEventParent: function(n) {
          return this._eventParents && delete this._eventParents[b(n)], this;
        },
        _propagateEvent: function(n) {
          for (var r in this._eventParents)
            this._eventParents[r].fire(n.type, d({
              layer: n.target,
              propagatedFrom: n.target
            }, n), !0);
        }
      };
      j.addEventListener = j.on, j.removeEventListener = j.clearAllEventListeners = j.off, j.addOneTimeEventListener = j.once, j.fireEvent = j.fire, j.hasEventListeners = j.listens;
      var st = _t.extend(j);
      function J(n, r, c) {
        this.x = c ? Math.round(n) : n, this.y = c ? Math.round(r) : r;
      }
      var bt = Math.trunc || function(n) {
        return n > 0 ? Math.floor(n) : Math.ceil(n);
      };
      J.prototype = {
        // @method clone(): Point
        // Returns a copy of the current point.
        clone: function() {
          return new J(this.x, this.y);
        },
        // @method add(otherPoint: Point): Point
        // Returns the result of addition of the current and the given points.
        add: function(n) {
          return this.clone()._add(gt(n));
        },
        _add: function(n) {
          return this.x += n.x, this.y += n.y, this;
        },
        // @method subtract(otherPoint: Point): Point
        // Returns the result of subtraction of the given point from the current.
        subtract: function(n) {
          return this.clone()._subtract(gt(n));
        },
        _subtract: function(n) {
          return this.x -= n.x, this.y -= n.y, this;
        },
        // @method divideBy(num: Number): Point
        // Returns the result of division of the current point by the given number.
        divideBy: function(n) {
          return this.clone()._divideBy(n);
        },
        _divideBy: function(n) {
          return this.x /= n, this.y /= n, this;
        },
        // @method multiplyBy(num: Number): Point
        // Returns the result of multiplication of the current point by the given number.
        multiplyBy: function(n) {
          return this.clone()._multiplyBy(n);
        },
        _multiplyBy: function(n) {
          return this.x *= n, this.y *= n, this;
        },
        // @method scaleBy(scale: Point): Point
        // Multiply each coordinate of the current point by each coordinate of
        // `scale`. In linear algebra terms, multiply the point by the
        // [scaling matrix](https://en.wikipedia.org/wiki/Scaling_%28geometry%29#Matrix_representation)
        // defined by `scale`.
        scaleBy: function(n) {
          return new J(this.x * n.x, this.y * n.y);
        },
        // @method unscaleBy(scale: Point): Point
        // Inverse of `scaleBy`. Divide each coordinate of the current point by
        // each coordinate of `scale`.
        unscaleBy: function(n) {
          return new J(this.x / n.x, this.y / n.y);
        },
        // @method round(): Point
        // Returns a copy of the current point with rounded coordinates.
        round: function() {
          return this.clone()._round();
        },
        _round: function() {
          return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
        },
        // @method floor(): Point
        // Returns a copy of the current point with floored coordinates (rounded down).
        floor: function() {
          return this.clone()._floor();
        },
        _floor: function() {
          return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
        },
        // @method ceil(): Point
        // Returns a copy of the current point with ceiled coordinates (rounded up).
        ceil: function() {
          return this.clone()._ceil();
        },
        _ceil: function() {
          return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
        },
        // @method trunc(): Point
        // Returns a copy of the current point with truncated coordinates (rounded towards zero).
        trunc: function() {
          return this.clone()._trunc();
        },
        _trunc: function() {
          return this.x = bt(this.x), this.y = bt(this.y), this;
        },
        // @method distanceTo(otherPoint: Point): Number
        // Returns the cartesian distance between the current and the given points.
        distanceTo: function(n) {
          n = gt(n);
          var r = n.x - this.x, c = n.y - this.y;
          return Math.sqrt(r * r + c * c);
        },
        // @method equals(otherPoint: Point): Boolean
        // Returns `true` if the given point has the same coordinates.
        equals: function(n) {
          return n = gt(n), n.x === this.x && n.y === this.y;
        },
        // @method contains(otherPoint: Point): Boolean
        // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
        contains: function(n) {
          return n = gt(n), Math.abs(n.x) <= Math.abs(this.x) && Math.abs(n.y) <= Math.abs(this.y);
        },
        // @method toString(): String
        // Returns a string representation of the point for debugging purposes.
        toString: function() {
          return "Point(" + z(this.x) + ", " + z(this.y) + ")";
        }
      };
      function gt(n, r, c) {
        return n instanceof J ? n : Z(n) ? new J(n[0], n[1]) : n == null ? n : typeof n == "object" && "x" in n && "y" in n ? new J(n.x, n.y) : new J(n, r, c);
      }
      function O(n, r) {
        if (n)
          for (var c = r ? [n, r] : n, m = 0, y = c.length; m < y; m++)
            this.extend(c[m]);
      }
      O.prototype = {
        // @method extend(point: Point): this
        // Extends the bounds to contain the given point.
        // @alternative
        // @method extend(otherBounds: Bounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var r, c;
          if (!n)
            return this;
          if (n instanceof J || typeof n[0] == "number" || "x" in n)
            r = c = gt(n);
          else if (n = F(n), r = n.min, c = n.max, !r || !c)
            return this;
          return !this.min && !this.max ? (this.min = r.clone(), this.max = c.clone()) : (this.min.x = Math.min(r.x, this.min.x), this.max.x = Math.max(c.x, this.max.x), this.min.y = Math.min(r.y, this.min.y), this.max.y = Math.max(c.y, this.max.y)), this;
        },
        // @method getCenter(round?: Boolean): Point
        // Returns the center point of the bounds.
        getCenter: function(n) {
          return gt(
            (this.min.x + this.max.x) / 2,
            (this.min.y + this.max.y) / 2,
            n
          );
        },
        // @method getBottomLeft(): Point
        // Returns the bottom-left point of the bounds.
        getBottomLeft: function() {
          return gt(this.min.x, this.max.y);
        },
        // @method getTopRight(): Point
        // Returns the top-right point of the bounds.
        getTopRight: function() {
          return gt(this.max.x, this.min.y);
        },
        // @method getTopLeft(): Point
        // Returns the top-left point of the bounds (i.e. [`this.min`](#bounds-min)).
        getTopLeft: function() {
          return this.min;
        },
        // @method getBottomRight(): Point
        // Returns the bottom-right point of the bounds (i.e. [`this.max`](#bounds-max)).
        getBottomRight: function() {
          return this.max;
        },
        // @method getSize(): Point
        // Returns the size of the given bounds
        getSize: function() {
          return this.max.subtract(this.min);
        },
        // @method contains(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle contains the given one.
        // @alternative
        // @method contains(point: Point): Boolean
        // Returns `true` if the rectangle contains the given point.
        contains: function(n) {
          var r, c;
          return typeof n[0] == "number" || n instanceof J ? n = gt(n) : n = F(n), n instanceof O ? (r = n.min, c = n.max) : r = c = n, r.x >= this.min.x && c.x <= this.max.x && r.y >= this.min.y && c.y <= this.max.y;
        },
        // @method intersects(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds
        // intersect if they have at least one point in common.
        intersects: function(n) {
          n = F(n);
          var r = this.min, c = this.max, m = n.min, y = n.max, E = y.x >= r.x && m.x <= c.x, B = y.y >= r.y && m.y <= c.y;
          return E && B;
        },
        // @method overlaps(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds
        // overlap if their intersection is an area.
        overlaps: function(n) {
          n = F(n);
          var r = this.min, c = this.max, m = n.min, y = n.max, E = y.x > r.x && m.x < c.x, B = y.y > r.y && m.y < c.y;
          return E && B;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this.min && this.max);
        },
        // @method pad(bufferRatio: Number): Bounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var r = this.min, c = this.max, m = Math.abs(r.x - c.x) * n, y = Math.abs(r.y - c.y) * n;
          return F(
            gt(r.x - m, r.y - y),
            gt(c.x + m, c.y + y)
          );
        },
        // @method equals(otherBounds: Bounds): Boolean
        // Returns `true` if the rectangle is equivalent to the given bounds.
        equals: function(n) {
          return n ? (n = F(n), this.min.equals(n.getTopLeft()) && this.max.equals(n.getBottomRight())) : !1;
        }
      };
      function F(n, r) {
        return !n || n instanceof O ? n : new O(n, r);
      }
      function $(n, r) {
        if (n)
          for (var c = r ? [n, r] : n, m = 0, y = c.length; m < y; m++)
            this.extend(c[m]);
      }
      $.prototype = {
        // @method extend(latlng: LatLng): this
        // Extend the bounds to contain the given point
        // @alternative
        // @method extend(otherBounds: LatLngBounds): this
        // Extend the bounds to contain the given bounds
        extend: function(n) {
          var r = this._southWest, c = this._northEast, m, y;
          if (n instanceof at)
            m = n, y = n;
          else if (n instanceof $) {
            if (m = n._southWest, y = n._northEast, !m || !y)
              return this;
          } else
            return n ? this.extend(mt(n) || et(n)) : this;
          return !r && !c ? (this._southWest = new at(m.lat, m.lng), this._northEast = new at(y.lat, y.lng)) : (r.lat = Math.min(m.lat, r.lat), r.lng = Math.min(m.lng, r.lng), c.lat = Math.max(y.lat, c.lat), c.lng = Math.max(y.lng, c.lng)), this;
        },
        // @method pad(bufferRatio: Number): LatLngBounds
        // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
        // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
        // Negative values will retract the bounds.
        pad: function(n) {
          var r = this._southWest, c = this._northEast, m = Math.abs(r.lat - c.lat) * n, y = Math.abs(r.lng - c.lng) * n;
          return new $(
            new at(r.lat - m, r.lng - y),
            new at(c.lat + m, c.lng + y)
          );
        },
        // @method getCenter(): LatLng
        // Returns the center point of the bounds.
        getCenter: function() {
          return new at(
            (this._southWest.lat + this._northEast.lat) / 2,
            (this._southWest.lng + this._northEast.lng) / 2
          );
        },
        // @method getSouthWest(): LatLng
        // Returns the south-west point of the bounds.
        getSouthWest: function() {
          return this._southWest;
        },
        // @method getNorthEast(): LatLng
        // Returns the north-east point of the bounds.
        getNorthEast: function() {
          return this._northEast;
        },
        // @method getNorthWest(): LatLng
        // Returns the north-west point of the bounds.
        getNorthWest: function() {
          return new at(this.getNorth(), this.getWest());
        },
        // @method getSouthEast(): LatLng
        // Returns the south-east point of the bounds.
        getSouthEast: function() {
          return new at(this.getSouth(), this.getEast());
        },
        // @method getWest(): Number
        // Returns the west longitude of the bounds
        getWest: function() {
          return this._southWest.lng;
        },
        // @method getSouth(): Number
        // Returns the south latitude of the bounds
        getSouth: function() {
          return this._southWest.lat;
        },
        // @method getEast(): Number
        // Returns the east longitude of the bounds
        getEast: function() {
          return this._northEast.lng;
        },
        // @method getNorth(): Number
        // Returns the north latitude of the bounds
        getNorth: function() {
          return this._northEast.lat;
        },
        // @method contains(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle contains the given one.
        // @alternative
        // @method contains (latlng: LatLng): Boolean
        // Returns `true` if the rectangle contains the given point.
        contains: function(n) {
          typeof n[0] == "number" || n instanceof at || "lat" in n ? n = mt(n) : n = et(n);
          var r = this._southWest, c = this._northEast, m, y;
          return n instanceof $ ? (m = n.getSouthWest(), y = n.getNorthEast()) : m = y = n, m.lat >= r.lat && y.lat <= c.lat && m.lng >= r.lng && y.lng <= c.lng;
        },
        // @method intersects(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
        intersects: function(n) {
          n = et(n);
          var r = this._southWest, c = this._northEast, m = n.getSouthWest(), y = n.getNorthEast(), E = y.lat >= r.lat && m.lat <= c.lat, B = y.lng >= r.lng && m.lng <= c.lng;
          return E && B;
        },
        // @method overlaps(otherBounds: LatLngBounds): Boolean
        // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
        overlaps: function(n) {
          n = et(n);
          var r = this._southWest, c = this._northEast, m = n.getSouthWest(), y = n.getNorthEast(), E = y.lat > r.lat && m.lat < c.lat, B = y.lng > r.lng && m.lng < c.lng;
          return E && B;
        },
        // @method toBBoxString(): String
        // Returns a string with bounding box coordinates in a 'southwest_lng,southwest_lat,northeast_lng,northeast_lat' format. Useful for sending requests to web services that return geo data.
        toBBoxString: function() {
          return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
        },
        // @method equals(otherBounds: LatLngBounds, maxMargin?: Number): Boolean
        // Returns `true` if the rectangle is equivalent (within a small margin of error) to the given bounds. The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, r) {
          return n ? (n = et(n), this._southWest.equals(n.getSouthWest(), r) && this._northEast.equals(n.getNorthEast(), r)) : !1;
        },
        // @method isValid(): Boolean
        // Returns `true` if the bounds are properly initialized.
        isValid: function() {
          return !!(this._southWest && this._northEast);
        }
      };
      function et(n, r) {
        return n instanceof $ ? n : new $(n, r);
      }
      function at(n, r, c) {
        if (isNaN(n) || isNaN(r))
          throw new Error("Invalid LatLng object: (" + n + ", " + r + ")");
        this.lat = +n, this.lng = +r, c !== void 0 && (this.alt = +c);
      }
      at.prototype = {
        // @method equals(otherLatLng: LatLng, maxMargin?: Number): Boolean
        // Returns `true` if the given `LatLng` point is at the same position (within a small margin of error). The margin of error can be overridden by setting `maxMargin` to a small number.
        equals: function(n, r) {
          if (!n)
            return !1;
          n = mt(n);
          var c = Math.max(
            Math.abs(this.lat - n.lat),
            Math.abs(this.lng - n.lng)
          );
          return c <= (r === void 0 ? 1e-9 : r);
        },
        // @method toString(): String
        // Returns a string representation of the point (for debugging purposes).
        toString: function(n) {
          return "LatLng(" + z(this.lat, n) + ", " + z(this.lng, n) + ")";
        },
        // @method distanceTo(otherLatLng: LatLng): Number
        // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
        distanceTo: function(n) {
          return Ot.distance(this, mt(n));
        },
        // @method wrap(): LatLng
        // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
        wrap: function() {
          return Ot.wrapLatLng(this);
        },
        // @method toBounds(sizeInMeters: Number): LatLngBounds
        // Returns a new `LatLngBounds` object in which each boundary is `sizeInMeters/2` meters apart from the `LatLng`.
        toBounds: function(n) {
          var r = 180 * n / 40075017, c = r / Math.cos(Math.PI / 180 * this.lat);
          return et(
            [this.lat - r, this.lng - c],
            [this.lat + r, this.lng + c]
          );
        },
        clone: function() {
          return new at(this.lat, this.lng, this.alt);
        }
      };
      function mt(n, r, c) {
        return n instanceof at ? n : Z(n) && typeof n[0] != "object" ? n.length === 3 ? new at(n[0], n[1], n[2]) : n.length === 2 ? new at(n[0], n[1]) : null : n == null ? n : typeof n == "object" && "lat" in n ? new at(n.lat, "lng" in n ? n.lng : n.lon, n.alt) : r === void 0 ? null : new at(n, r, c);
      }
      var Et = {
        // @method latLngToPoint(latlng: LatLng, zoom: Number): Point
        // Projects geographical coordinates into pixel coordinates for a given zoom.
        latLngToPoint: function(n, r) {
          var c = this.projection.project(n), m = this.scale(r);
          return this.transformation._transform(c, m);
        },
        // @method pointToLatLng(point: Point, zoom: Number): LatLng
        // The inverse of `latLngToPoint`. Projects pixel coordinates on a given
        // zoom into geographical coordinates.
        pointToLatLng: function(n, r) {
          var c = this.scale(r), m = this.transformation.untransform(n, c);
          return this.projection.unproject(m);
        },
        // @method project(latlng: LatLng): Point
        // Projects geographical coordinates into coordinates in units accepted for
        // this CRS (e.g. meters for EPSG:3857, for passing it to WMS services).
        project: function(n) {
          return this.projection.project(n);
        },
        // @method unproject(point: Point): LatLng
        // Given a projected coordinate returns the corresponding LatLng.
        // The inverse of `project`.
        unproject: function(n) {
          return this.projection.unproject(n);
        },
        // @method scale(zoom: Number): Number
        // Returns the scale used when transforming projected coordinates into
        // pixel coordinates for a particular zoom. For example, it returns
        // `256 * 2^zoom` for Mercator-based CRS.
        scale: function(n) {
          return 256 * Math.pow(2, n);
        },
        // @method zoom(scale: Number): Number
        // Inverse of `scale()`, returns the zoom level corresponding to a scale
        // factor of `scale`.
        zoom: function(n) {
          return Math.log(n / 256) / Math.LN2;
        },
        // @method getProjectedBounds(zoom: Number): Bounds
        // Returns the projection's bounds scaled and transformed for the provided `zoom`.
        getProjectedBounds: function(n) {
          if (this.infinite)
            return null;
          var r = this.projection.bounds, c = this.scale(n), m = this.transformation.transform(r.min, c), y = this.transformation.transform(r.max, c);
          return new O(m, y);
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates.
        // @property code: String
        // Standard code name of the CRS passed into WMS services (e.g. `'EPSG:3857'`)
        //
        // @property wrapLng: Number[]
        // An array of two numbers defining whether the longitude (horizontal) coordinate
        // axis wraps around a given range and how. Defaults to `[-180, 180]` in most
        // geographical CRSs. If `undefined`, the longitude axis does not wrap around.
        //
        // @property wrapLat: Number[]
        // Like `wrapLng`, but for the latitude (vertical) axis.
        // wrapLng: [min, max],
        // wrapLat: [min, max],
        // @property infinite: Boolean
        // If true, the coordinate space will be unbounded (infinite in both axes)
        infinite: !1,
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where lat and lng has been wrapped according to the
        // CRS's `wrapLat` and `wrapLng` properties, if they are outside the CRS's bounds.
        wrapLatLng: function(n) {
          var r = this.wrapLng ? T(n.lng, this.wrapLng, !0) : n.lng, c = this.wrapLat ? T(n.lat, this.wrapLat, !0) : n.lat, m = n.alt;
          return new at(c, r, m);
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring
        // that its center is within the CRS's bounds.
        // Only accepts actual `L.LatLngBounds` instances, not arrays.
        wrapLatLngBounds: function(n) {
          var r = n.getCenter(), c = this.wrapLatLng(r), m = r.lat - c.lat, y = r.lng - c.lng;
          if (m === 0 && y === 0)
            return n;
          var E = n.getSouthWest(), B = n.getNorthEast(), G = new at(E.lat - m, E.lng - y), K = new at(B.lat - m, B.lng - y);
          return new $(G, K);
        }
      }, Ot = d({}, Et, {
        wrapLng: [-180, 180],
        // Mean Earth Radius, as recommended for use by
        // the International Union of Geodesy and Geophysics,
        // see https://rosettacode.org/wiki/Haversine_formula
        R: 6371e3,
        // distance between two geographical points using spherical law of cosines approximation
        distance: function(n, r) {
          var c = Math.PI / 180, m = n.lat * c, y = r.lat * c, E = Math.sin((r.lat - n.lat) * c / 2), B = Math.sin((r.lng - n.lng) * c / 2), G = E * E + Math.cos(m) * Math.cos(y) * B * B, K = 2 * Math.atan2(Math.sqrt(G), Math.sqrt(1 - G));
          return this.R * K;
        }
      }), Tt = 6378137, jt = {
        R: Tt,
        MAX_LATITUDE: 85.0511287798,
        project: function(n) {
          var r = Math.PI / 180, c = this.MAX_LATITUDE, m = Math.max(Math.min(c, n.lat), -c), y = Math.sin(m * r);
          return new J(
            this.R * n.lng * r,
            this.R * Math.log((1 + y) / (1 - y)) / 2
          );
        },
        unproject: function(n) {
          var r = 180 / Math.PI;
          return new at(
            (2 * Math.atan(Math.exp(n.y / this.R)) - Math.PI / 2) * r,
            n.x * r / this.R
          );
        },
        bounds: (function() {
          var n = Tt * Math.PI;
          return new O([-n, -n], [n, n]);
        })()
      };
      function Zt(n, r, c, m) {
        if (Z(n)) {
          this._a = n[0], this._b = n[1], this._c = n[2], this._d = n[3];
          return;
        }
        this._a = n, this._b = r, this._c = c, this._d = m;
      }
      Zt.prototype = {
        // @method transform(point: Point, scale?: Number): Point
        // Returns a transformed point, optionally multiplied by the given scale.
        // Only accepts actual `L.Point` instances, not arrays.
        transform: function(n, r) {
          return this._transform(n.clone(), r);
        },
        // destructive transform (faster)
        _transform: function(n, r) {
          return r = r || 1, n.x = r * (this._a * n.x + this._b), n.y = r * (this._c * n.y + this._d), n;
        },
        // @method untransform(point: Point, scale?: Number): Point
        // Returns the reverse transformation of the given point, optionally divided
        // by the given scale. Only accepts actual `L.Point` instances, not arrays.
        untransform: function(n, r) {
          return r = r || 1, new J(
            (n.x / r - this._b) / this._a,
            (n.y / r - this._d) / this._c
          );
        }
      };
      function Kt(n, r, c, m) {
        return new Zt(n, r, c, m);
      }
      var Ze = d({}, Ot, {
        code: "EPSG:3857",
        projection: jt,
        transformation: (function() {
          var n = 0.5 / (Math.PI * jt.R);
          return Kt(n, 0.5, -n, 0.5);
        })()
      }), be = d({}, Ze, {
        code: "EPSG:900913"
      });
      function hn(n) {
        return document.createElementNS("http://www.w3.org/2000/svg", n);
      }
      function Se(n, r) {
        var c = "", m, y, E, B, G, K;
        for (m = 0, E = n.length; m < E; m++) {
          for (G = n[m], y = 0, B = G.length; y < B; y++)
            K = G[y], c += (y ? "L" : "M") + K.x + " " + K.y;
          c += r ? wt.svg ? "z" : "x" : "";
        }
        return c || "M0 0";
      }
      var Ft = document.documentElement.style, Qt = "ActiveXObject" in window, Te = Qt && !document.addEventListener, je = "msLaunchUri" in navigator && !("documentMode" in document), pn = Cn("webkit"), kt = Cn("android"), xr = Cn("android 2") || Cn("android 3"), Je = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), _o = kt && Cn("Google") && Je < 537 && !("AudioNode" in window), ea = !!window.opera, Oa = !je && Cn("chrome"), Re = Cn("gecko") && !pn && !ea && !Qt, tn = !Oa && Cn("safari"), Ke = Cn("phantom"), Mi = "OTransition" in Ft, _n = navigator.platform.indexOf("Win") === 0, en = Qt && "transition" in Ft, sn = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !xr, mi = "MozPerspective" in Ft, bn = !window.L_DISABLE_3D && (en || sn || mi) && !Mi && !Ke, Er = typeof orientation < "u" || Cn("mobile"), vf = Er && pn, _f = Er && sn, Tr = !window.PointerEvent && window.MSPointerEvent, Cr = !!(window.PointerEvent || Tr), wr = "ontouchstart" in window || !!window.TouchEvent, na = !window.L_NO_TOUCH && (wr || Cr), bo = Er && ea, Mr = Er && Re, bf = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, nu = (function() {
        var n = !1;
        try {
          var r = Object.defineProperty({}, "passive", {
            get: function() {
              n = !0;
            }
          });
          window.addEventListener("testPassiveEventSupport", x, r), window.removeEventListener("testPassiveEventSupport", x, r);
        } catch {
        }
        return n;
      })(), Ts = (function() {
        return !!document.createElement("canvas").getContext;
      })(), ia = !!(document.createElementNS && hn("svg").createSVGRect), Sf = !!ia && (function() {
        var n = document.createElement("div");
        return n.innerHTML = "<svg/>", (n.firstChild && n.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
      })(), iu = !ia && (function() {
        try {
          var n = document.createElement("div");
          n.innerHTML = '<v:shape adj="1"/>';
          var r = n.firstChild;
          return r.style.behavior = "url(#default#VML)", r && typeof r.adj == "object";
        } catch {
          return !1;
        }
      })(), au = navigator.platform.indexOf("Mac") === 0, ru = navigator.platform.indexOf("Linux") === 0;
      function Cn(n) {
        return navigator.userAgent.toLowerCase().indexOf(n) >= 0;
      }
      var wt = {
        ie: Qt,
        ielt9: Te,
        edge: je,
        webkit: pn,
        android: kt,
        android23: xr,
        androidStock: _o,
        opera: ea,
        chrome: Oa,
        gecko: Re,
        safari: tn,
        phantom: Ke,
        opera12: Mi,
        win: _n,
        ie3d: en,
        webkit3d: sn,
        gecko3d: mi,
        any3d: bn,
        mobile: Er,
        mobileWebkit: vf,
        mobileWebkit3d: _f,
        msPointer: Tr,
        pointer: Cr,
        touch: na,
        touchNative: wr,
        mobileOpera: bo,
        mobileGecko: Mr,
        retina: bf,
        passiveEvents: nu,
        canvas: Ts,
        svg: ia,
        vml: iu,
        inlineSvg: Sf,
        mac: au,
        linux: ru
      }, Cs = wt.msPointer ? "MSPointerDown" : "pointerdown", ws = wt.msPointer ? "MSPointerMove" : "pointermove", gi = wt.msPointer ? "MSPointerUp" : "pointerup", $e = wt.msPointer ? "MSPointerCancel" : "pointercancel", nn = {
        touchstart: Cs,
        touchmove: ws,
        touchend: gi,
        touchcancel: $e
      }, aa = {
        touchstart: Ba,
        touchmove: zi,
        touchend: zi,
        touchcancel: zi
      }, Ri = {}, ou = !1;
      function xf(n, r, c) {
        return r === "touchstart" && La(), aa[r] ? (c = aa[r].bind(this, c), n.addEventListener(nn[r], c, !1), c) : (console.warn("wrong event specified:", r), x);
      }
      function su(n, r, c) {
        if (!nn[r]) {
          console.warn("wrong event specified:", r);
          return;
        }
        n.removeEventListener(nn[r], c, !1);
      }
      function Rr(n) {
        Ri[n.pointerId] = n;
      }
      function Ms(n) {
        Ri[n.pointerId] && (Ri[n.pointerId] = n);
      }
      function ra(n) {
        delete Ri[n.pointerId];
      }
      function La() {
        ou || (document.addEventListener(Cs, Rr, !0), document.addEventListener(ws, Ms, !0), document.addEventListener(gi, ra, !0), document.addEventListener($e, ra, !0), ou = !0);
      }
      function zi(n, r) {
        if (r.pointerType !== (r.MSPOINTER_TYPE_MOUSE || "mouse")) {
          r.touches = [];
          for (var c in Ri)
            r.touches.push(Ri[c]);
          r.changedTouches = [r], n(r);
        }
      }
      function Ba(n, r) {
        r.MSPOINTER_TYPE_TOUCH && r.pointerType === r.MSPOINTER_TYPE_TOUCH && Oe(r), zi(n, r);
      }
      function qe(n) {
        var r = {}, c, m;
        for (m in n)
          c = n[m], r[m] = c && c.bind ? c.bind(n) : c;
        return n = r, r.type = "dblclick", r.detail = 2, r.isTrusted = !1, r._simulated = !0, r;
      }
      var lu = 200;
      function uu(n, r) {
        n.addEventListener("dblclick", r);
        var c = 0, m;
        function y(E) {
          if (E.detail !== 1) {
            m = E.detail;
            return;
          }
          if (!(E.pointerType === "mouse" || E.sourceCapabilities && !E.sourceCapabilities.firesTouchEvents)) {
            var B = Nr(E);
            if (!(B.some(function(K) {
              return K instanceof HTMLLabelElement && K.attributes.for;
            }) && !B.some(function(K) {
              return K instanceof HTMLInputElement || K instanceof HTMLSelectElement;
            }))) {
              var G = Date.now();
              G - c <= lu ? (m++, m === 2 && r(qe(E))) : m = 1, c = G;
            }
          }
        }
        return n.addEventListener("click", y), {
          dblclick: r,
          simDblclick: y
        };
      }
      function oa(n, r) {
        n.removeEventListener("dblclick", r.dblclick), n.removeEventListener("click", r.simDblclick);
      }
      var Ai = Or(
        ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
      ), zr = Or(
        ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
      ), Rs = zr === "webkitTransition" || zr === "OTransition" ? zr + "End" : "transitionend";
      function zs(n) {
        return typeof n == "string" ? document.getElementById(n) : n;
      }
      function Ar(n, r) {
        var c = n.style[r] || n.currentStyle && n.currentStyle[r];
        if ((!c || c === "auto") && document.defaultView) {
          var m = document.defaultView.getComputedStyle(n, null);
          c = m ? m[r] : null;
        }
        return c === "auto" ? null : c;
      }
      function $t(n, r, c) {
        var m = document.createElement(n);
        return m.className = r || "", c && c.appendChild(m), m;
      }
      function ce(n) {
        var r = n.parentNode;
        r && r.removeChild(n);
      }
      function wn(n) {
        for (; n.firstChild; )
          n.removeChild(n.firstChild);
      }
      function Qe(n) {
        var r = n.parentNode;
        r && r.lastChild !== n && r.appendChild(n);
      }
      function sa(n) {
        var r = n.parentNode;
        r && r.firstChild !== n && r.insertBefore(n, r.firstChild);
      }
      function As(n, r) {
        if (n.classList !== void 0)
          return n.classList.contains(r);
        var c = So(n);
        return c.length > 0 && new RegExp("(^|\\s)" + r + "(\\s|$)").test(c);
      }
      function Nt(n, r) {
        if (n.classList !== void 0)
          for (var c = A(r), m = 0, y = c.length; m < y; m++)
            n.classList.add(c[m]);
        else if (!As(n, r)) {
          var E = So(n);
          ka(n, (E ? E + " " : "") + r);
        }
      }
      function Ce(n, r) {
        n.classList !== void 0 ? n.classList.remove(r) : ka(n, k((" " + So(n) + " ").replace(" " + r + " ", " ")));
      }
      function ka(n, r) {
        n.className.baseVal === void 0 ? n.className = r : n.className.baseVal = r;
      }
      function So(n) {
        return n.correspondingElement && (n = n.correspondingElement), n.className.baseVal === void 0 ? n.className : n.className.baseVal;
      }
      function xe(n, r) {
        "opacity" in n.style ? n.style.opacity = r : "filter" in n.style && Os(n, r);
      }
      function Os(n, r) {
        var c = !1, m = "DXImageTransform.Microsoft.Alpha";
        try {
          c = n.filters.item(m);
        } catch {
          if (r === 1)
            return;
        }
        r = Math.round(r * 100), c ? (c.Enabled = r !== 100, c.Opacity = r) : n.style.filter += " progid:" + m + "(opacity=" + r + ")";
      }
      function Or(n) {
        for (var r = document.documentElement.style, c = 0; c < n.length; c++)
          if (n[c] in r)
            return n[c];
        return !1;
      }
      function yi(n, r, c) {
        var m = r || new J(0, 0);
        n.style[Ai] = (wt.ie3d ? "translate(" + m.x + "px," + m.y + "px)" : "translate3d(" + m.x + "px," + m.y + "px,0)") + (c ? " scale(" + c + ")" : "");
      }
      function me(n, r) {
        n._leaflet_pos = r, wt.any3d ? yi(n, r) : (n.style.left = r.x + "px", n.style.top = r.y + "px");
      }
      function Oi(n) {
        return n._leaflet_pos || new J(0, 0);
      }
      var Na, Jn, Ls;
      if ("onselectstart" in document)
        Na = function() {
          Bt(window, "selectstart", Oe);
        }, Jn = function() {
          oe(window, "selectstart", Oe);
        };
      else {
        var Da = Or(
          ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
        );
        Na = function() {
          if (Da) {
            var n = document.documentElement.style;
            Ls = n[Da], n[Da] = "none";
          }
        }, Jn = function() {
          Da && (document.documentElement.style[Da] = Ls, Ls = void 0);
        };
      }
      function xo() {
        Bt(window, "dragstart", Oe);
      }
      function Lr() {
        oe(window, "dragstart", Oe);
      }
      var Eo, Bs;
      function Pa(n) {
        for (; n.tabIndex === -1; )
          n = n.parentNode;
        n.style && (Mn(), Eo = n, Bs = n.style.outlineStyle, n.style.outlineStyle = "none", Bt(window, "keydown", Mn));
      }
      function Mn() {
        Eo && (Eo.style.outlineStyle = Bs, Eo = void 0, Bs = void 0, oe(window, "keydown", Mn));
      }
      function To(n) {
        do
          n = n.parentNode;
        while ((!n.offsetWidth || !n.offsetHeight) && n !== document.body);
        return n;
      }
      function Br(n) {
        var r = n.getBoundingClientRect();
        return {
          x: r.width / n.offsetWidth || 1,
          y: r.height / n.offsetHeight || 1,
          boundingClientRect: r
        };
      }
      var Ua = {
        __proto__: null,
        TRANSFORM: Ai,
        TRANSITION: zr,
        TRANSITION_END: Rs,
        get: zs,
        getStyle: Ar,
        create: $t,
        remove: ce,
        empty: wn,
        toFront: Qe,
        toBack: sa,
        hasClass: As,
        addClass: Nt,
        removeClass: Ce,
        setClass: ka,
        getClass: So,
        setOpacity: xe,
        testProp: Or,
        setTransform: yi,
        setPosition: me,
        getPosition: Oi,
        get disableTextSelection() {
          return Na;
        },
        get enableTextSelection() {
          return Jn;
        },
        disableImageDrag: xo,
        enableImageDrag: Lr,
        preventOutline: Pa,
        restoreOutline: Mn,
        getSizedParentNode: To,
        getScale: Br
      };
      function Bt(n, r, c, m) {
        if (r && typeof r == "object")
          for (var y in r)
            Zn(n, y, r[y], c);
        else {
          r = A(r);
          for (var E = 0, B = r.length; E < B; E++)
            Zn(n, r[E], c, m);
        }
        return this;
      }
      var Hn = "_leaflet_events";
      function oe(n, r, c, m) {
        if (arguments.length === 1)
          ks(n), delete n[Hn];
        else if (r && typeof r == "object")
          for (var y in r)
            kr(n, y, r[y], c);
        else if (r = A(r), arguments.length === 2)
          ks(n, function(G) {
            return Y(r, G) !== -1;
          });
        else
          for (var E = 0, B = r.length; E < B; E++)
            kr(n, r[E], c, m);
        return this;
      }
      function ks(n, r) {
        for (var c in n[Hn]) {
          var m = c.split(/\d/)[0];
          (!r || r(m)) && kr(n, m, null, null, c);
        }
      }
      var la = {
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        wheel: !("onwheel" in window) && "mousewheel"
      };
      function Zn(n, r, c, m) {
        var y = r + b(c) + (m ? "_" + b(m) : "");
        if (n[Hn] && n[Hn][y])
          return this;
        var E = function(G) {
          return c.call(m || n, G || window.event);
        }, B = E;
        !wt.touchNative && wt.pointer && r.indexOf("touch") === 0 ? E = xf(n, r, E) : wt.touch && r === "dblclick" ? E = uu(n, E) : "addEventListener" in n ? r === "touchstart" || r === "touchmove" || r === "wheel" || r === "mousewheel" ? n.addEventListener(la[r] || r, E, wt.passiveEvents ? { passive: !1 } : !1) : r === "mouseenter" || r === "mouseleave" ? (E = function(G) {
          G = G || window.event, vi(n, G) && B(G);
        }, n.addEventListener(la[r], E, !1)) : n.addEventListener(r, B, !1) : n.attachEvent("on" + r, E), n[Hn] = n[Hn] || {}, n[Hn][y] = E;
      }
      function kr(n, r, c, m, y) {
        y = y || r + b(c) + (m ? "_" + b(m) : "");
        var E = n[Hn] && n[Hn][y];
        if (!E)
          return this;
        !wt.touchNative && wt.pointer && r.indexOf("touch") === 0 ? su(n, r, E) : wt.touch && r === "dblclick" ? oa(n, E) : "removeEventListener" in n ? n.removeEventListener(la[r] || r, E, !1) : n.detachEvent("on" + r, E), n[Hn][y] = null;
      }
      function jn(n) {
        return n.stopPropagation ? n.stopPropagation() : n.originalEvent ? n.originalEvent._stopped = !0 : n.cancelBubble = !0, this;
      }
      function ti(n) {
        return Zn(n, "wheel", jn), this;
      }
      function ua(n) {
        return Bt(n, "mousedown touchstart dblclick contextmenu", jn), n._leaflet_disable_click = !0, this;
      }
      function Oe(n) {
        return n.preventDefault ? n.preventDefault() : n.returnValue = !1, this;
      }
      function Li(n) {
        return Oe(n), jn(n), this;
      }
      function Nr(n) {
        if (n.composedPath)
          return n.composedPath();
        for (var r = [], c = n.target; c; )
          r.push(c), c = c.parentNode;
        return r;
      }
      function Dr(n, r) {
        if (!r)
          return new J(n.clientX, n.clientY);
        var c = Br(r), m = c.boundingClientRect;
        return new J(
          // offset.left/top values are in page scale (like clientX/Y),
          // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
          (n.clientX - m.left) / c.x - r.clientLeft,
          (n.clientY - m.top) / c.y - r.clientTop
        );
      }
      var cu = wt.linux && wt.chrome ? window.devicePixelRatio : wt.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
      function ln(n) {
        return wt.edge ? n.wheelDeltaY / 2 : (
          // Don't trust window-geometry-based delta
          n.deltaY && n.deltaMode === 0 ? -n.deltaY / cu : (
            // Pixels
            n.deltaY && n.deltaMode === 1 ? -n.deltaY * 20 : (
              // Lines
              n.deltaY && n.deltaMode === 2 ? -n.deltaY * 60 : (
                // Pages
                n.deltaX || n.deltaZ ? 0 : (
                  // Skip horizontal/depth wheel events
                  n.wheelDelta ? (n.wheelDeltaY || n.wheelDelta) / 2 : (
                    // Legacy IE pixels
                    n.detail && Math.abs(n.detail) < 32765 ? -n.detail * 20 : (
                      // Legacy Moz lines
                      n.detail ? n.detail / -32765 * 60 : (
                        // Legacy Moz pages
                        0
                      )
                    )
                  )
                )
              )
            )
          )
        );
      }
      function vi(n, r) {
        var c = r.relatedTarget;
        if (!c)
          return !0;
        try {
          for (; c && c !== n; )
            c = c.parentNode;
        } catch {
          return !1;
        }
        return c !== n;
      }
      var Co = {
        __proto__: null,
        on: Bt,
        off: oe,
        stopPropagation: jn,
        disableScrollPropagation: ti,
        disableClickPropagation: ua,
        preventDefault: Oe,
        stop: Li,
        getPropagationPath: Nr,
        getMousePosition: Dr,
        getWheelDelta: ln,
        isExternalTarget: vi,
        addListener: Bt,
        removeListener: oe
      }, Ha = st.extend({
        // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
        // Run an animation of a given element to a new position, optionally setting
        // duration in seconds (`0.25` by default) and easing linearity factor (3rd
        // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
        // `0.5` by default).
        run: function(n, r, c, m) {
          this.stop(), this._el = n, this._inProgress = !0, this._duration = c || 0.25, this._easeOutPower = 1 / Math.max(m || 0.5, 0.2), this._startPos = Oi(n), this._offset = r.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
        },
        // @method stop()
        // Stops the animation (if currently running).
        stop: function() {
          this._inProgress && (this._step(!0), this._complete());
        },
        _animate: function() {
          this._animId = tt(this._animate, this), this._step();
        },
        _step: function(n) {
          var r = +/* @__PURE__ */ new Date() - this._startTime, c = this._duration * 1e3;
          r < c ? this._runFrame(this._easeOut(r / c), n) : (this._runFrame(1), this._complete());
        },
        _runFrame: function(n, r) {
          var c = this._startPos.add(this._offset.multiplyBy(n));
          r && c._round(), me(this._el, c), this.fire("step");
        },
        _complete: function() {
          ht(this._animId), this._inProgress = !1, this.fire("end");
        },
        _easeOut: function(n) {
          return 1 - Math.pow(1 - n, this._easeOutPower);
        }
      }), It = st.extend({
        options: {
          // @section Map State Options
          // @option crs: CRS = L.CRS.EPSG3857
          // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
          // sure what it means.
          crs: Ze,
          // @option center: LatLng = undefined
          // Initial geographic center of the map
          center: void 0,
          // @option zoom: Number = undefined
          // Initial map zoom level
          zoom: void 0,
          // @option minZoom: Number = *
          // Minimum zoom level of the map.
          // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
          // the lowest of their `minZoom` options will be used instead.
          minZoom: void 0,
          // @option maxZoom: Number = *
          // Maximum zoom level of the map.
          // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
          // the highest of their `maxZoom` options will be used instead.
          maxZoom: void 0,
          // @option layers: Layer[] = []
          // Array of layers that will be added to the map initially
          layers: [],
          // @option maxBounds: LatLngBounds = null
          // When this option is set, the map restricts the view to the given
          // geographical bounds, bouncing the user back if the user tries to pan
          // outside the view. To set the restriction dynamically, use
          // [`setMaxBounds`](#map-setmaxbounds) method.
          maxBounds: void 0,
          // @option renderer: Renderer = *
          // The default method for drawing vector layers on the map. `L.SVG`
          // or `L.Canvas` by default depending on browser support.
          renderer: void 0,
          // @section Animation Options
          // @option zoomAnimation: Boolean = true
          // Whether the map zoom animation is enabled. By default it's enabled
          // in all browsers that support CSS3 Transitions except Android.
          zoomAnimation: !0,
          // @option zoomAnimationThreshold: Number = 4
          // Won't animate zoom if the zoom difference exceeds this value.
          zoomAnimationThreshold: 4,
          // @option fadeAnimation: Boolean = true
          // Whether the tile fade animation is enabled. By default it's enabled
          // in all browsers that support CSS3 Transitions except Android.
          fadeAnimation: !0,
          // @option markerZoomAnimation: Boolean = true
          // Whether markers animate their zoom with the zoom animation, if disabled
          // they will disappear for the length of the animation. By default it's
          // enabled in all browsers that support CSS3 Transitions except Android.
          markerZoomAnimation: !0,
          // @option transform3DLimit: Number = 2^23
          // Defines the maximum size of a CSS translation transform. The default
          // value should not be changed unless a web browser positions layers in
          // the wrong place after doing a large `panBy`.
          transform3DLimit: 8388608,
          // Precision limit of a 32-bit float
          // @section Interaction Options
          // @option zoomSnap: Number = 1
          // Forces the map's zoom level to always be a multiple of this, particularly
          // right after a [`fitBounds()`](#map-fitbounds) or a pinch-zoom.
          // By default, the zoom level snaps to the nearest integer; lower values
          // (e.g. `0.5` or `0.1`) allow for greater granularity. A value of `0`
          // means the zoom level will not be snapped after `fitBounds` or a pinch-zoom.
          zoomSnap: 1,
          // @option zoomDelta: Number = 1
          // Controls how much the map's zoom level will change after a
          // [`zoomIn()`](#map-zoomin), [`zoomOut()`](#map-zoomout), pressing `+`
          // or `-` on the keyboard, or using the [zoom controls](#control-zoom).
          // Values smaller than `1` (e.g. `0.5`) allow for greater granularity.
          zoomDelta: 1,
          // @option trackResize: Boolean = true
          // Whether the map automatically handles browser window resize to update itself.
          trackResize: !0
        },
        initialize: function(n, r) {
          r = R(this, r), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(n), this._initLayout(), this._onResize = g(this._onResize, this), this._initEvents(), r.maxBounds && this.setMaxBounds(r.maxBounds), r.zoom !== void 0 && (this._zoom = this._limitZoom(r.zoom)), r.center && r.zoom !== void 0 && this.setView(mt(r.center), r.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = zr && wt.any3d && !wt.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), Bt(this._proxy, Rs, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
        },
        // @section Methods for modifying map state
        // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) with the given
        // animation options.
        setView: function(n, r, c) {
          if (r = r === void 0 ? this._zoom : this._limitZoom(r), n = this._limitCenter(mt(n), r, this.options.maxBounds), c = c || {}, this._stop(), this._loaded && !c.reset && c !== !0) {
            c.animate !== void 0 && (c.zoom = d({ animate: c.animate }, c.zoom), c.pan = d({ animate: c.animate, duration: c.duration }, c.pan));
            var m = this._zoom !== r ? this._tryAnimatedZoom && this._tryAnimatedZoom(n, r, c.zoom) : this._tryAnimatedPan(n, c.pan);
            if (m)
              return clearTimeout(this._sizeTimer), this;
          }
          return this._resetView(n, r, c.pan && c.pan.noMoveStart), this;
        },
        // @method setZoom(zoom: Number, options?: Zoom/pan options): this
        // Sets the zoom of the map.
        setZoom: function(n, r) {
          return this._loaded ? this.setView(this.getCenter(), n, { zoom: r }) : (this._zoom = n, this);
        },
        // @method zoomIn(delta?: Number, options?: Zoom options): this
        // Increases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomIn: function(n, r) {
          return n = n || (wt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + n, r);
        },
        // @method zoomOut(delta?: Number, options?: Zoom options): this
        // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
        zoomOut: function(n, r) {
          return n = n || (wt.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - n, r);
        },
        // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified geographical point on the map
        // stationary (e.g. used internally for scroll zoom and double-click zoom).
        // @alternative
        // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
        // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
        setZoomAround: function(n, r, c) {
          var m = this.getZoomScale(r), y = this.getSize().divideBy(2), E = n instanceof J ? n : this.latLngToContainerPoint(n), B = E.subtract(y).multiplyBy(1 - 1 / m), G = this.containerPointToLatLng(y.add(B));
          return this.setView(G, r, { zoom: c });
        },
        _getBoundsCenterZoom: function(n, r) {
          r = r || {}, n = n.getBounds ? n.getBounds() : et(n);
          var c = gt(r.paddingTopLeft || r.padding || [0, 0]), m = gt(r.paddingBottomRight || r.padding || [0, 0]), y = this.getBoundsZoom(n, !1, c.add(m));
          if (y = typeof r.maxZoom == "number" ? Math.min(r.maxZoom, y) : y, y === 1 / 0)
            return {
              center: n.getCenter(),
              zoom: y
            };
          var E = m.subtract(c).divideBy(2), B = this.project(n.getSouthWest(), y), G = this.project(n.getNorthEast(), y), K = this.unproject(B.add(G).divideBy(2).add(E), y);
          return {
            center: K,
            zoom: y
          };
        },
        // @method fitBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets a map view that contains the given geographical bounds with the
        // maximum zoom level possible.
        fitBounds: function(n, r) {
          if (n = et(n), !n.isValid())
            throw new Error("Bounds are not valid.");
          var c = this._getBoundsCenterZoom(n, r);
          return this.setView(c.center, c.zoom, r);
        },
        // @method fitWorld(options?: fitBounds options): this
        // Sets a map view that mostly contains the whole world with the maximum
        // zoom level possible.
        fitWorld: function(n) {
          return this.fitBounds([[-90, -180], [90, 180]], n);
        },
        // @method panTo(latlng: LatLng, options?: Pan options): this
        // Pans the map to a given center.
        panTo: function(n, r) {
          return this.setView(n, this._zoom, { pan: r });
        },
        // @method panBy(offset: Point, options?: Pan options): this
        // Pans the map by a given number of pixels (animated).
        panBy: function(n, r) {
          if (n = gt(n).round(), r = r || {}, !n.x && !n.y)
            return this.fire("moveend");
          if (r.animate !== !0 && !this.getSize().contains(n))
            return this._resetView(this.unproject(this.project(this.getCenter()).add(n)), this.getZoom()), this;
          if (this._panAnim || (this._panAnim = new Ha(), this._panAnim.on({
            step: this._onPanTransitionStep,
            end: this._onPanTransitionEnd
          }, this)), r.noMoveStart || this.fire("movestart"), r.animate !== !1) {
            Nt(this._mapPane, "leaflet-pan-anim");
            var c = this._getMapPanePos().subtract(n).round();
            this._panAnim.run(this._mapPane, c, r.duration || 0.25, r.easeLinearity);
          } else
            this._rawPanBy(n), this.fire("move").fire("moveend");
          return this;
        },
        // @method flyTo(latlng: LatLng, zoom?: Number, options?: Zoom/pan options): this
        // Sets the view of the map (geographical center and zoom) performing a smooth
        // pan-zoom animation.
        flyTo: function(n, r, c) {
          if (c = c || {}, c.animate === !1 || !wt.any3d)
            return this.setView(n, r, c);
          this._stop();
          var m = this.project(this.getCenter()), y = this.project(n), E = this.getSize(), B = this._zoom;
          n = mt(n), r = r === void 0 ? B : r;
          var G = Math.max(E.x, E.y), K = G * this.getZoomScale(B, r), ut = y.distanceTo(m) || 1, St = 1.42, Mt = St * St;
          function Ut(ze) {
            var xi = ze ? -1 : 1, ha = ze ? K : G, Ks = K * K - G * G + xi * Mt * Mt * ut * ut, Wr = 2 * ha * Mt * ut, Jr = Ks / Wr, ji = Math.sqrt(Jr * Jr + 1) - Jr, Ei = ji < 1e-9 ? -18 : Math.log(ji);
            return Ei;
          }
          function Fe(ze) {
            return (Math.exp(ze) - Math.exp(-ze)) / 2;
          }
          function Le(ze) {
            return (Math.exp(ze) + Math.exp(-ze)) / 2;
          }
          function xn(ze) {
            return Fe(ze) / Le(ze);
          }
          var Wt = Ut(0);
          function Jt(ze) {
            return G * (Le(Wt) / Le(Wt + St * ze));
          }
          function qt(ze) {
            return G * (Le(Wt) * xn(Wt + St * ze) - Fe(Wt)) / Mt;
          }
          function Hi(ze) {
            return 1 - Math.pow(1 - ze, 1.5);
          }
          var On = Date.now(), Ho = (Ut(1) - Wt) / St, Zi = c.duration ? 1e3 * c.duration : 1e3 * Ho * 0.8;
          function Xs() {
            var ze = (Date.now() - On) / Zi, xi = Hi(ze) * Ho;
            ze <= 1 ? (this._flyToFrame = tt(Xs, this), this._move(
              this.unproject(m.add(y.subtract(m).multiplyBy(qt(xi) / ut)), B),
              this.getScaleZoom(G / Jt(xi), B),
              { flyTo: !0 }
            )) : this._move(n, r)._moveEnd(!0);
          }
          return this._moveStart(!0, c.noMoveStart), Xs.call(this), this;
        },
        // @method flyToBounds(bounds: LatLngBounds, options?: fitBounds options): this
        // Sets the view of the map with a smooth animation like [`flyTo`](#map-flyto),
        // but takes a bounds parameter like [`fitBounds`](#map-fitbounds).
        flyToBounds: function(n, r) {
          var c = this._getBoundsCenterZoom(n, r);
          return this.flyTo(c.center, c.zoom, r);
        },
        // @method setMaxBounds(bounds: LatLngBounds): this
        // Restricts the map view to the given bounds (see the [maxBounds](#map-maxbounds) option).
        setMaxBounds: function(n) {
          return n = et(n), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), n.isValid() ? (this.options.maxBounds = n, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
        },
        // @method setMinZoom(zoom: Number): this
        // Sets the lower limit for the available zoom levels (see the [minZoom](#map-minzoom) option).
        setMinZoom: function(n) {
          var r = this.options.minZoom;
          return this.options.minZoom = n, this._loaded && r !== n && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(n) : this;
        },
        // @method setMaxZoom(zoom: Number): this
        // Sets the upper limit for the available zoom levels (see the [maxZoom](#map-maxzoom) option).
        setMaxZoom: function(n) {
          var r = this.options.maxZoom;
          return this.options.maxZoom = n, this._loaded && r !== n && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(n) : this;
        },
        // @method panInsideBounds(bounds: LatLngBounds, options?: Pan options): this
        // Pans the map to the closest view that would lie inside the given bounds (if it's not already), controlling the animation using the options specific, if any.
        panInsideBounds: function(n, r) {
          this._enforcingBounds = !0;
          var c = this.getCenter(), m = this._limitCenter(c, this._zoom, et(n));
          return c.equals(m) || this.panTo(m, r), this._enforcingBounds = !1, this;
        },
        // @method panInside(latlng: LatLng, options?: padding options): this
        // Pans the map the minimum amount to make the `latlng` visible. Use
        // padding options to fit the display to more restricted bounds.
        // If `latlng` is already within the (optionally padded) display bounds,
        // the map will not be panned.
        panInside: function(n, r) {
          r = r || {};
          var c = gt(r.paddingTopLeft || r.padding || [0, 0]), m = gt(r.paddingBottomRight || r.padding || [0, 0]), y = this.project(this.getCenter()), E = this.project(n), B = this.getPixelBounds(), G = F([B.min.add(c), B.max.subtract(m)]), K = G.getSize();
          if (!G.contains(E)) {
            this._enforcingBounds = !0;
            var ut = E.subtract(G.getCenter()), St = G.extend(E).getSize().subtract(K);
            y.x += ut.x < 0 ? -St.x : St.x, y.y += ut.y < 0 ? -St.y : St.y, this.panTo(this.unproject(y), r), this._enforcingBounds = !1;
          }
          return this;
        },
        // @method invalidateSize(options: Zoom/pan options): this
        // Checks if the map container size changed and updates the map if so —
        // call it after you've changed the map size dynamically, also animating
        // pan by default. If `options.pan` is `false`, panning will not occur.
        // If `options.debounceMoveend` is `true`, it will delay `moveend` event so
        // that it doesn't happen often even if the method is called many
        // times in a row.
        // @alternative
        // @method invalidateSize(animate: Boolean): this
        // Checks if the map container size changed and updates the map if so —
        // call it after you've changed the map size dynamically, also animating
        // pan by default.
        invalidateSize: function(n) {
          if (!this._loaded)
            return this;
          n = d({
            animate: !1,
            pan: !0
          }, n === !0 ? { animate: !0 } : n);
          var r = this.getSize();
          this._sizeChanged = !0, this._lastCenter = null;
          var c = this.getSize(), m = r.divideBy(2).round(), y = c.divideBy(2).round(), E = m.subtract(y);
          return !E.x && !E.y ? this : (n.animate && n.pan ? this.panBy(E) : (n.pan && this._rawPanBy(E), this.fire("move"), n.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(g(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
            oldSize: r,
            newSize: c
          }));
        },
        // @section Methods for modifying map state
        // @method stop(): this
        // Stops the currently running `panTo` or `flyTo` animation, if any.
        stop: function() {
          return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
        },
        // @section Geolocation methods
        // @method locate(options?: Locate options): this
        // Tries to locate the user using the Geolocation API, firing a [`locationfound`](#map-locationfound)
        // event with location data on success or a [`locationerror`](#map-locationerror) event on failure,
        // and optionally sets the map view to the user's location with respect to
        // detection accuracy (or to the world view if geolocation failed).
        // Note that, if your page doesn't use HTTPS, this method will fail in
        // modern browsers ([Chrome 50 and newer](https://sites.google.com/a/chromium.org/dev/Home/chromium-security/deprecating-powerful-features-on-insecure-origins))
        // See `Locate options` for more details.
        locate: function(n) {
          if (n = this._locateOptions = d({
            timeout: 1e4,
            watch: !1
            // setView: false
            // maxZoom: <Number>
            // maximumAge: 0
            // enableHighAccuracy: false
          }, n), !("geolocation" in navigator))
            return this._handleGeolocationError({
              code: 0,
              message: "Geolocation not supported."
            }), this;
          var r = g(this._handleGeolocationResponse, this), c = g(this._handleGeolocationError, this);
          return n.watch ? this._locationWatchId = navigator.geolocation.watchPosition(r, c, n) : navigator.geolocation.getCurrentPosition(r, c, n), this;
        },
        // @method stopLocate(): this
        // Stops watching location previously initiated by `map.locate({watch: true})`
        // and aborts resetting the map view if map.locate was called with
        // `{setView: true}`.
        stopLocate: function() {
          return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this;
        },
        _handleGeolocationError: function(n) {
          if (this._container._leaflet_id) {
            var r = n.code, c = n.message || (r === 1 ? "permission denied" : r === 2 ? "position unavailable" : "timeout");
            this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", {
              code: r,
              message: "Geolocation error: " + c + "."
            });
          }
        },
        _handleGeolocationResponse: function(n) {
          if (this._container._leaflet_id) {
            var r = n.coords.latitude, c = n.coords.longitude, m = new at(r, c), y = m.toBounds(n.coords.accuracy * 2), E = this._locateOptions;
            if (E.setView) {
              var B = this.getBoundsZoom(y);
              this.setView(m, E.maxZoom ? Math.min(B, E.maxZoom) : B);
            }
            var G = {
              latlng: m,
              bounds: y,
              timestamp: n.timestamp
            };
            for (var K in n.coords)
              typeof n.coords[K] == "number" && (G[K] = n.coords[K]);
            this.fire("locationfound", G);
          }
        },
        // TODO Appropriate docs section?
        // @section Other Methods
        // @method addHandler(name: String, HandlerClass: Function): this
        // Adds a new `Handler` to the map, given its name and constructor function.
        addHandler: function(n, r) {
          if (!r)
            return this;
          var c = this[n] = new r(this);
          return this._handlers.push(c), this.options[n] && c.enable(), this;
        },
        // @method remove(): this
        // Destroys the map and clears all related event listeners.
        remove: function() {
          if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id)
            throw new Error("Map container is being reused by another instance");
          try {
            delete this._container._leaflet_id, delete this._containerId;
          } catch {
            this._container._leaflet_id = void 0, this._containerId = void 0;
          }
          this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), ce(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (ht(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
          var n;
          for (n in this._layers)
            this._layers[n].remove();
          for (n in this._panes)
            ce(this._panes[n]);
          return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
        },
        // @section Other Methods
        // @method createPane(name: String, container?: HTMLElement): HTMLElement
        // Creates a new [map pane](#map-pane) with the given name if it doesn't exist already,
        // then returns it. The pane is created as a child of `container`, or
        // as a child of the main map pane if not set.
        createPane: function(n, r) {
          var c = "leaflet-pane" + (n ? " leaflet-" + n.replace("Pane", "") + "-pane" : ""), m = $t("div", c, r || this._mapPane);
          return n && (this._panes[n] = m), m;
        },
        // @section Methods for Getting Map State
        // @method getCenter(): LatLng
        // Returns the geographical center of the map view
        getCenter: function() {
          return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
        },
        // @method getZoom(): Number
        // Returns the current zoom level of the map view
        getZoom: function() {
          return this._zoom;
        },
        // @method getBounds(): LatLngBounds
        // Returns the geographical bounds visible in the current map view
        getBounds: function() {
          var n = this.getPixelBounds(), r = this.unproject(n.getBottomLeft()), c = this.unproject(n.getTopRight());
          return new $(r, c);
        },
        // @method getMinZoom(): Number
        // Returns the minimum zoom level of the map (if set in the `minZoom` option of the map or of any layers), or `0` by default.
        getMinZoom: function() {
          return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
        },
        // @method getMaxZoom(): Number
        // Returns the maximum zoom level of the map (if set in the `maxZoom` option of the map or of any layers).
        getMaxZoom: function() {
          return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1 / 0 : this._layersMaxZoom : this.options.maxZoom;
        },
        // @method getBoundsZoom(bounds: LatLngBounds, inside?: Boolean, padding?: Point): Number
        // Returns the maximum zoom level on which the given bounds fit to the map
        // view in its entirety. If `inside` (optional) is set to `true`, the method
        // instead returns the minimum zoom level on which the map view fits into
        // the given bounds in its entirety.
        getBoundsZoom: function(n, r, c) {
          n = et(n), c = gt(c || [0, 0]);
          var m = this.getZoom() || 0, y = this.getMinZoom(), E = this.getMaxZoom(), B = n.getNorthWest(), G = n.getSouthEast(), K = this.getSize().subtract(c), ut = F(this.project(G, m), this.project(B, m)).getSize(), St = wt.any3d ? this.options.zoomSnap : 1, Mt = K.x / ut.x, Ut = K.y / ut.y, Fe = r ? Math.max(Mt, Ut) : Math.min(Mt, Ut);
          return m = this.getScaleZoom(Fe, m), St && (m = Math.round(m / (St / 100)) * (St / 100), m = r ? Math.ceil(m / St) * St : Math.floor(m / St) * St), Math.max(y, Math.min(E, m));
        },
        // @method getSize(): Point
        // Returns the current size of the map container (in pixels).
        getSize: function() {
          return (!this._size || this._sizeChanged) && (this._size = new J(
            this._container.clientWidth || 0,
            this._container.clientHeight || 0
          ), this._sizeChanged = !1), this._size.clone();
        },
        // @method getPixelBounds(): Bounds
        // Returns the bounds of the current map view in projected pixel
        // coordinates (sometimes useful in layer and overlay implementations).
        getPixelBounds: function(n, r) {
          var c = this._getTopLeftPoint(n, r);
          return new O(c, c.add(this.getSize()));
        },
        // TODO: Check semantics - isn't the pixel origin the 0,0 coord relative to
        // the map pane? "left point of the map layer" can be confusing, specially
        // since there can be negative offsets.
        // @method getPixelOrigin(): Point
        // Returns the projected pixel coordinates of the top left point of
        // the map layer (useful in custom layer and overlay implementations).
        getPixelOrigin: function() {
          return this._checkIfLoaded(), this._pixelOrigin;
        },
        // @method getPixelWorldBounds(zoom?: Number): Bounds
        // Returns the world's bounds in pixel coordinates for zoom level `zoom`.
        // If `zoom` is omitted, the map's current zoom level is used.
        getPixelWorldBounds: function(n) {
          return this.options.crs.getProjectedBounds(n === void 0 ? this.getZoom() : n);
        },
        // @section Other Methods
        // @method getPane(pane: String|HTMLElement): HTMLElement
        // Returns a [map pane](#map-pane), given its name or its HTML element (its identity).
        getPane: function(n) {
          return typeof n == "string" ? this._panes[n] : n;
        },
        // @method getPanes(): Object
        // Returns a plain object containing the names of all [panes](#map-pane) as keys and
        // the panes as values.
        getPanes: function() {
          return this._panes;
        },
        // @method getContainer: HTMLElement
        // Returns the HTML element that contains the map.
        getContainer: function() {
          return this._container;
        },
        // @section Conversion Methods
        // @method getZoomScale(toZoom: Number, fromZoom: Number): Number
        // Returns the scale factor to be applied to a map transition from zoom level
        // `fromZoom` to `toZoom`. Used internally to help with zoom animations.
        getZoomScale: function(n, r) {
          var c = this.options.crs;
          return r = r === void 0 ? this._zoom : r, c.scale(n) / c.scale(r);
        },
        // @method getScaleZoom(scale: Number, fromZoom: Number): Number
        // Returns the zoom level that the map would end up at, if it is at `fromZoom`
        // level and everything is scaled by a factor of `scale`. Inverse of
        // [`getZoomScale`](#map-getZoomScale).
        getScaleZoom: function(n, r) {
          var c = this.options.crs;
          r = r === void 0 ? this._zoom : r;
          var m = c.zoom(n * c.scale(r));
          return isNaN(m) ? 1 / 0 : m;
        },
        // @method project(latlng: LatLng, zoom: Number): Point
        // Projects a geographical coordinate `LatLng` according to the projection
        // of the map's CRS, then scales it according to `zoom` and the CRS's
        // `Transformation`. The result is pixel coordinate relative to
        // the CRS origin.
        project: function(n, r) {
          return r = r === void 0 ? this._zoom : r, this.options.crs.latLngToPoint(mt(n), r);
        },
        // @method unproject(point: Point, zoom: Number): LatLng
        // Inverse of [`project`](#map-project).
        unproject: function(n, r) {
          return r = r === void 0 ? this._zoom : r, this.options.crs.pointToLatLng(gt(n), r);
        },
        // @method layerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding geographical coordinate (for the current zoom level).
        layerPointToLatLng: function(n) {
          var r = gt(n).add(this.getPixelOrigin());
          return this.unproject(r);
        },
        // @method latLngToLayerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the [origin pixel](#map-getpixelorigin).
        latLngToLayerPoint: function(n) {
          var r = this.project(mt(n))._round();
          return r._subtract(this.getPixelOrigin());
        },
        // @method wrapLatLng(latlng: LatLng): LatLng
        // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
        // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
        // CRS's bounds.
        // By default this means longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees.
        wrapLatLng: function(n) {
          return this.options.crs.wrapLatLng(mt(n));
        },
        // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
        // Returns a `LatLngBounds` with the same size as the given one, ensuring that
        // its center is within the CRS's bounds.
        // By default this means the center longitude is wrapped around the dateline so its
        // value is between -180 and +180 degrees, and the majority of the bounds
        // overlaps the CRS's bounds.
        wrapLatLngBounds: function(n) {
          return this.options.crs.wrapLatLngBounds(et(n));
        },
        // @method distance(latlng1: LatLng, latlng2: LatLng): Number
        // Returns the distance between two geographical coordinates according to
        // the map's CRS. By default this measures distance in meters.
        distance: function(n, r) {
          return this.options.crs.distance(mt(n), mt(r));
        },
        // @method containerPointToLayerPoint(point: Point): Point
        // Given a pixel coordinate relative to the map container, returns the corresponding
        // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
        containerPointToLayerPoint: function(n) {
          return gt(n).subtract(this._getMapPanePos());
        },
        // @method layerPointToContainerPoint(point: Point): Point
        // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
        // returns the corresponding pixel coordinate relative to the map container.
        layerPointToContainerPoint: function(n) {
          return gt(n).add(this._getMapPanePos());
        },
        // @method containerPointToLatLng(point: Point): LatLng
        // Given a pixel coordinate relative to the map container, returns
        // the corresponding geographical coordinate (for the current zoom level).
        containerPointToLatLng: function(n) {
          var r = this.containerPointToLayerPoint(gt(n));
          return this.layerPointToLatLng(r);
        },
        // @method latLngToContainerPoint(latlng: LatLng): Point
        // Given a geographical coordinate, returns the corresponding pixel coordinate
        // relative to the map container.
        latLngToContainerPoint: function(n) {
          return this.layerPointToContainerPoint(this.latLngToLayerPoint(mt(n)));
        },
        // @method mouseEventToContainerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to the
        // map container where the event took place.
        mouseEventToContainerPoint: function(n) {
          return Dr(n, this._container);
        },
        // @method mouseEventToLayerPoint(ev: MouseEvent): Point
        // Given a MouseEvent object, returns the pixel coordinate relative to
        // the [origin pixel](#map-getpixelorigin) where the event took place.
        mouseEventToLayerPoint: function(n) {
          return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n));
        },
        // @method mouseEventToLatLng(ev: MouseEvent): LatLng
        // Given a MouseEvent object, returns geographical coordinate where the
        // event took place.
        mouseEventToLatLng: function(n) {
          return this.layerPointToLatLng(this.mouseEventToLayerPoint(n));
        },
        // map initialization methods
        _initContainer: function(n) {
          var r = this._container = zs(n);
          if (r) {
            if (r._leaflet_id)
              throw new Error("Map container is already initialized.");
          } else throw new Error("Map container not found.");
          Bt(r, "scroll", this._onScroll, this), this._containerId = b(r);
        },
        _initLayout: function() {
          var n = this._container;
          this._fadeAnimated = this.options.fadeAnimation && wt.any3d, Nt(n, "leaflet-container" + (wt.touch ? " leaflet-touch" : "") + (wt.retina ? " leaflet-retina" : "") + (wt.ielt9 ? " leaflet-oldie" : "") + (wt.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
          var r = Ar(n, "position");
          r !== "absolute" && r !== "relative" && r !== "fixed" && r !== "sticky" && (n.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
        },
        _initPanes: function() {
          var n = this._panes = {};
          this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), me(this._mapPane, new J(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (Nt(n.markerPane, "leaflet-zoom-hide"), Nt(n.shadowPane, "leaflet-zoom-hide"));
        },
        // private methods that modify map state
        // @section Map state change events
        _resetView: function(n, r, c) {
          me(this._mapPane, new J(0, 0));
          var m = !this._loaded;
          this._loaded = !0, r = this._limitZoom(r), this.fire("viewprereset");
          var y = this._zoom !== r;
          this._moveStart(y, c)._move(n, r)._moveEnd(y), this.fire("viewreset"), m && this.fire("load");
        },
        _moveStart: function(n, r) {
          return n && this.fire("zoomstart"), r || this.fire("movestart"), this;
        },
        _move: function(n, r, c, m) {
          r === void 0 && (r = this._zoom);
          var y = this._zoom !== r;
          return this._zoom = r, this._lastCenter = n, this._pixelOrigin = this._getNewPixelOrigin(n), m ? c && c.pinch && this.fire("zoom", c) : ((y || c && c.pinch) && this.fire("zoom", c), this.fire("move", c)), this;
        },
        _moveEnd: function(n) {
          return n && this.fire("zoomend"), this.fire("moveend");
        },
        _stop: function() {
          return ht(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
        },
        _rawPanBy: function(n) {
          me(this._mapPane, this._getMapPanePos().subtract(n));
        },
        _getZoomSpan: function() {
          return this.getMaxZoom() - this.getMinZoom();
        },
        _panInsideMaxBounds: function() {
          this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
        },
        _checkIfLoaded: function() {
          if (!this._loaded)
            throw new Error("Set map center and zoom first.");
        },
        // DOM event handling
        // @section Interaction events
        _initEvents: function(n) {
          this._targets = {}, this._targets[b(this._container)] = this;
          var r = n ? oe : Bt;
          r(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && r(window, "resize", this._onResize, this), wt.any3d && this.options.transform3DLimit && (n ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
        },
        _onResize: function() {
          ht(this._resizeRequest), this._resizeRequest = tt(
            function() {
              this.invalidateSize({ debounceMoveend: !0 });
            },
            this
          );
        },
        _onScroll: function() {
          this._container.scrollTop = 0, this._container.scrollLeft = 0;
        },
        _onMoveEnd: function() {
          var n = this._getMapPanePos();
          Math.max(Math.abs(n.x), Math.abs(n.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
        },
        _findEventTargets: function(n, r) {
          for (var c = [], m, y = r === "mouseout" || r === "mouseover", E = n.target || n.srcElement, B = !1; E; ) {
            if (m = this._targets[b(E)], m && (r === "click" || r === "preclick") && this._draggableMoved(m)) {
              B = !0;
              break;
            }
            if (m && m.listens(r, !0) && (y && !vi(E, n) || (c.push(m), y)) || E === this._container)
              break;
            E = E.parentNode;
          }
          return !c.length && !B && !y && this.listens(r, !0) && (c = [this]), c;
        },
        _isClickDisabled: function(n) {
          for (; n && n !== this._container; ) {
            if (n._leaflet_disable_click)
              return !0;
            n = n.parentNode;
          }
        },
        _handleDOMEvent: function(n) {
          var r = n.target || n.srcElement;
          if (!(!this._loaded || r._leaflet_disable_events || n.type === "click" && this._isClickDisabled(r))) {
            var c = n.type;
            c === "mousedown" && Pa(r), this._fireDOMEvent(n, c);
          }
        },
        _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"],
        _fireDOMEvent: function(n, r, c) {
          if (n.type === "click") {
            var m = d({}, n);
            m.type = "preclick", this._fireDOMEvent(m, m.type, c);
          }
          var y = this._findEventTargets(n, r);
          if (c) {
            for (var E = [], B = 0; B < c.length; B++)
              c[B].listens(r, !0) && E.push(c[B]);
            y = E.concat(y);
          }
          if (y.length) {
            r === "contextmenu" && Oe(n);
            var G = y[0], K = {
              originalEvent: n
            };
            if (n.type !== "keypress" && n.type !== "keydown" && n.type !== "keyup") {
              var ut = G.getLatLng && (!G._radius || G._radius <= 10);
              K.containerPoint = ut ? this.latLngToContainerPoint(G.getLatLng()) : this.mouseEventToContainerPoint(n), K.layerPoint = this.containerPointToLayerPoint(K.containerPoint), K.latlng = ut ? G.getLatLng() : this.layerPointToLatLng(K.layerPoint);
            }
            for (B = 0; B < y.length; B++)
              if (y[B].fire(r, K, !0), K.originalEvent._stopped || y[B].options.bubblingMouseEvents === !1 && Y(this._mouseEvents, r) !== -1)
                return;
          }
        },
        _draggableMoved: function(n) {
          return n = n.dragging && n.dragging.enabled() ? n : this, n.dragging && n.dragging.moved() || this.boxZoom && this.boxZoom.moved();
        },
        _clearHandlers: function() {
          for (var n = 0, r = this._handlers.length; n < r; n++)
            this._handlers[n].disable();
        },
        // @section Other Methods
        // @method whenReady(fn: Function, context?: Object): this
        // Runs the given function `fn` when the map gets initialized with
        // a view (center and zoom) and at least one layer, or immediately
        // if it's already initialized, optionally passing a function context.
        whenReady: function(n, r) {
          return this._loaded ? n.call(r || this, { target: this }) : this.on("load", n, r), this;
        },
        // private methods for getting map state
        _getMapPanePos: function() {
          return Oi(this._mapPane) || new J(0, 0);
        },
        _moved: function() {
          var n = this._getMapPanePos();
          return n && !n.equals([0, 0]);
        },
        _getTopLeftPoint: function(n, r) {
          var c = n && r !== void 0 ? this._getNewPixelOrigin(n, r) : this.getPixelOrigin();
          return c.subtract(this._getMapPanePos());
        },
        _getNewPixelOrigin: function(n, r) {
          var c = this.getSize()._divideBy(2);
          return this.project(n, r)._subtract(c)._add(this._getMapPanePos())._round();
        },
        _latLngToNewLayerPoint: function(n, r, c) {
          var m = this._getNewPixelOrigin(c, r);
          return this.project(n, r)._subtract(m);
        },
        _latLngBoundsToNewLayerBounds: function(n, r, c) {
          var m = this._getNewPixelOrigin(c, r);
          return F([
            this.project(n.getSouthWest(), r)._subtract(m),
            this.project(n.getNorthWest(), r)._subtract(m),
            this.project(n.getSouthEast(), r)._subtract(m),
            this.project(n.getNorthEast(), r)._subtract(m)
          ]);
        },
        // layer point of the current center
        _getCenterLayerPoint: function() {
          return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
        },
        // offset of the specified place to the current center in pixels
        _getCenterOffset: function(n) {
          return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint());
        },
        // adjust center for view to get inside bounds
        _limitCenter: function(n, r, c) {
          if (!c)
            return n;
          var m = this.project(n, r), y = this.getSize().divideBy(2), E = new O(m.subtract(y), m.add(y)), B = this._getBoundsOffset(E, c, r);
          return Math.abs(B.x) <= 1 && Math.abs(B.y) <= 1 ? n : this.unproject(m.add(B), r);
        },
        // adjust offset for view to get inside bounds
        _limitOffset: function(n, r) {
          if (!r)
            return n;
          var c = this.getPixelBounds(), m = new O(c.min.add(n), c.max.add(n));
          return n.add(this._getBoundsOffset(m, r));
        },
        // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
        _getBoundsOffset: function(n, r, c) {
          var m = F(
            this.project(r.getNorthEast(), c),
            this.project(r.getSouthWest(), c)
          ), y = m.min.subtract(n.min), E = m.max.subtract(n.max), B = this._rebound(y.x, -E.x), G = this._rebound(y.y, -E.y);
          return new J(B, G);
        },
        _rebound: function(n, r) {
          return n + r > 0 ? Math.round(n - r) / 2 : Math.max(0, Math.ceil(n)) - Math.max(0, Math.floor(r));
        },
        _limitZoom: function(n) {
          var r = this.getMinZoom(), c = this.getMaxZoom(), m = wt.any3d ? this.options.zoomSnap : 1;
          return m && (n = Math.round(n / m) * m), Math.max(r, Math.min(c, n));
        },
        _onPanTransitionStep: function() {
          this.fire("move");
        },
        _onPanTransitionEnd: function() {
          Ce(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
        },
        _tryAnimatedPan: function(n, r) {
          var c = this._getCenterOffset(n)._trunc();
          return (r && r.animate) !== !0 && !this.getSize().contains(c) ? !1 : (this.panBy(c, r), !0);
        },
        _createAnimProxy: function() {
          var n = this._proxy = $t("div", "leaflet-proxy leaflet-zoom-animated");
          this._panes.mapPane.appendChild(n), this.on("zoomanim", function(r) {
            var c = Ai, m = this._proxy.style[c];
            yi(this._proxy, this.project(r.center, r.zoom), this.getZoomScale(r.zoom, 1)), m === this._proxy.style[c] && this._animatingZoom && this._onZoomTransitionEnd();
          }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
        },
        _destroyAnimProxy: function() {
          ce(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
        },
        _animMoveEnd: function() {
          var n = this.getCenter(), r = this.getZoom();
          yi(this._proxy, this.project(n, r), this.getZoomScale(r, 1));
        },
        _catchTransitionEnd: function(n) {
          this._animatingZoom && n.propertyName.indexOf("transform") >= 0 && this._onZoomTransitionEnd();
        },
        _nothingToAnimate: function() {
          return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
        },
        _tryAnimatedZoom: function(n, r, c) {
          if (this._animatingZoom)
            return !0;
          if (c = c || {}, !this._zoomAnimated || c.animate === !1 || this._nothingToAnimate() || Math.abs(r - this._zoom) > this.options.zoomAnimationThreshold)
            return !1;
          var m = this.getZoomScale(r), y = this._getCenterOffset(n)._divideBy(1 - 1 / m);
          return c.animate !== !0 && !this.getSize().contains(y) ? !1 : (tt(function() {
            this._moveStart(!0, c.noMoveStart || !1)._animateZoom(n, r, !0);
          }, this), !0);
        },
        _animateZoom: function(n, r, c, m) {
          this._mapPane && (c && (this._animatingZoom = !0, this._animateToCenter = n, this._animateToZoom = r, Nt(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
            center: n,
            zoom: r,
            noUpdate: m
          }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(g(this._onZoomTransitionEnd, this), 250));
        },
        _onZoomTransitionEnd: function() {
          this._animatingZoom && (this._mapPane && Ce(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
        }
      });
      function Ns(n, r) {
        return new It(n, r);
      }
      var Sn = _t.extend({
        // @section
        // @aka Control Options
        options: {
          // @option position: String = 'topright'
          // The position of the control (one of the map corners). Possible values are `'topleft'`,
          // `'topright'`, `'bottomleft'` or `'bottomright'`
          position: "topright"
        },
        initialize: function(n) {
          R(this, n);
        },
        /* @section
         * Classes extending L.Control will inherit the following methods:
         *
         * @method getPosition: string
         * Returns the position of the control.
         */
        getPosition: function() {
          return this.options.position;
        },
        // @method setPosition(position: string): this
        // Sets the position of the control.
        setPosition: function(n) {
          var r = this._map;
          return r && r.removeControl(this), this.options.position = n, r && r.addControl(this), this;
        },
        // @method getContainer: HTMLElement
        // Returns the HTMLElement that contains the control.
        getContainer: function() {
          return this._container;
        },
        // @method addTo(map: Map): this
        // Adds the control to the given map.
        addTo: function(n) {
          this.remove(), this._map = n;
          var r = this._container = this.onAdd(n), c = this.getPosition(), m = n._controlCorners[c];
          return Nt(r, "leaflet-control"), c.indexOf("bottom") !== -1 ? m.insertBefore(r, m.firstChild) : m.appendChild(r), this._map.on("unload", this.remove, this), this;
        },
        // @method remove: this
        // Removes the control from the map it is currently active on.
        remove: function() {
          return this._map ? (ce(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this;
        },
        _refocusOnMap: function(n) {
          this._map && n && n.screenX > 0 && n.screenY > 0 && this._map.getContainer().focus();
        }
      }), _i = function(n) {
        return new Sn(n);
      };
      It.include({
        // @method addControl(control: Control): this
        // Adds the given control to the map
        addControl: function(n) {
          return n.addTo(this), this;
        },
        // @method removeControl(control: Control): this
        // Removes the given control from the map
        removeControl: function(n) {
          return n.remove(), this;
        },
        _initControlPos: function() {
          var n = this._controlCorners = {}, r = "leaflet-", c = this._controlContainer = $t("div", r + "control-container", this._container);
          function m(y, E) {
            var B = r + y + " " + r + E;
            n[y + E] = $t("div", B, c);
          }
          m("top", "left"), m("top", "right"), m("bottom", "left"), m("bottom", "right");
        },
        _clearControlPos: function() {
          for (var n in this._controlCorners)
            ce(this._controlCorners[n]);
          ce(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
        }
      });
      var Pr = Sn.extend({
        // @section
        // @aka Control.Layers options
        options: {
          // @option collapsed: Boolean = true
          // If `true`, the control will be collapsed into an icon and expanded on mouse hover, touch, or keyboard activation.
          collapsed: !0,
          position: "topright",
          // @option autoZIndex: Boolean = true
          // If `true`, the control will assign zIndexes in increasing order to all of its layers so that the order is preserved when switching them on/off.
          autoZIndex: !0,
          // @option hideSingleBase: Boolean = false
          // If `true`, the base layers in the control will be hidden when there is only one.
          hideSingleBase: !1,
          // @option sortLayers: Boolean = false
          // Whether to sort the layers. When `false`, layers will keep the order
          // in which they were added to the control.
          sortLayers: !1,
          // @option sortFunction: Function = *
          // A [compare function](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
          // that will be used for sorting the layers, when `sortLayers` is `true`.
          // The function receives both the `L.Layer` instances and their names, as in
          // `sortFunction(layerA, layerB, nameA, nameB)`.
          // By default, it sorts layers alphabetically by their name.
          sortFunction: function(n, r, c, m) {
            return c < m ? -1 : m < c ? 1 : 0;
          }
        },
        initialize: function(n, r, c) {
          R(this, c), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
          for (var m in n)
            this._addLayer(n[m], m);
          for (m in r)
            this._addLayer(r[m], m, !0);
        },
        onAdd: function(n) {
          this._initLayout(), this._update(), this._map = n, n.on("zoomend", this._checkDisabledLayers, this);
          for (var r = 0; r < this._layers.length; r++)
            this._layers[r].layer.on("add remove", this._onLayerChange, this);
          return this._container;
        },
        addTo: function(n) {
          return Sn.prototype.addTo.call(this, n), this._expandIfNotCollapsed();
        },
        onRemove: function() {
          this._map.off("zoomend", this._checkDisabledLayers, this);
          for (var n = 0; n < this._layers.length; n++)
            this._layers[n].layer.off("add remove", this._onLayerChange, this);
        },
        // @method addBaseLayer(layer: Layer, name: String): this
        // Adds a base layer (radio button entry) with the given name to the control.
        addBaseLayer: function(n, r) {
          return this._addLayer(n, r), this._map ? this._update() : this;
        },
        // @method addOverlay(layer: Layer, name: String): this
        // Adds an overlay (checkbox entry) with the given name to the control.
        addOverlay: function(n, r) {
          return this._addLayer(n, r, !0), this._map ? this._update() : this;
        },
        // @method removeLayer(layer: Layer): this
        // Remove the given layer from the control.
        removeLayer: function(n) {
          n.off("add remove", this._onLayerChange, this);
          var r = this._getLayer(b(n));
          return r && this._layers.splice(this._layers.indexOf(r), 1), this._map ? this._update() : this;
        },
        // @method expand(): this
        // Expand the control container if collapsed.
        expand: function() {
          Nt(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
          var n = this._map.getSize().y - (this._container.offsetTop + 50);
          return n < this._section.clientHeight ? (Nt(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = n + "px") : Ce(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
        },
        // @method collapse(): this
        // Collapse the control container if expanded.
        collapse: function() {
          return Ce(this._container, "leaflet-control-layers-expanded"), this;
        },
        _initLayout: function() {
          var n = "leaflet-control-layers", r = this._container = $t("div", n), c = this.options.collapsed;
          r.setAttribute("aria-haspopup", !0), ua(r), ti(r);
          var m = this._section = $t("section", n + "-list");
          c && (this._map.on("click", this.collapse, this), Bt(r, {
            mouseenter: this._expandSafely,
            mouseleave: this.collapse
          }, this));
          var y = this._layersLink = $t("a", n + "-toggle", r);
          y.href = "#", y.title = "Layers", y.setAttribute("role", "button"), Bt(y, {
            keydown: function(E) {
              E.keyCode === 13 && this._expandSafely();
            },
            // Certain screen readers intercept the key event and instead send a click event
            click: function(E) {
              Oe(E), this._expandSafely();
            }
          }, this), c || this.expand(), this._baseLayersList = $t("div", n + "-base", m), this._separator = $t("div", n + "-separator", m), this._overlaysList = $t("div", n + "-overlays", m), r.appendChild(m);
        },
        _getLayer: function(n) {
          for (var r = 0; r < this._layers.length; r++)
            if (this._layers[r] && b(this._layers[r].layer) === n)
              return this._layers[r];
        },
        _addLayer: function(n, r, c) {
          this._map && n.on("add remove", this._onLayerChange, this), this._layers.push({
            layer: n,
            name: r,
            overlay: c
          }), this.options.sortLayers && this._layers.sort(g(function(m, y) {
            return this.options.sortFunction(m.layer, y.layer, m.name, y.name);
          }, this)), this.options.autoZIndex && n.setZIndex && (this._lastZIndex++, n.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
        },
        _update: function() {
          if (!this._container)
            return this;
          wn(this._baseLayersList), wn(this._overlaysList), this._layerControlInputs = [];
          var n, r, c, m, y = 0;
          for (c = 0; c < this._layers.length; c++)
            m = this._layers[c], this._addItem(m), r = r || m.overlay, n = n || !m.overlay, y += m.overlay ? 0 : 1;
          return this.options.hideSingleBase && (n = n && y > 1, this._baseLayersList.style.display = n ? "" : "none"), this._separator.style.display = r && n ? "" : "none", this;
        },
        _onLayerChange: function(n) {
          this._handlingClick || this._update();
          var r = this._getLayer(b(n.target)), c = r.overlay ? n.type === "add" ? "overlayadd" : "overlayremove" : n.type === "add" ? "baselayerchange" : null;
          c && this._map.fire(c, r);
        },
        // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
        _createRadioElement: function(n, r) {
          var c = '<input type="radio" class="leaflet-control-layers-selector" name="' + n + '"' + (r ? ' checked="checked"' : "") + "/>", m = document.createElement("div");
          return m.innerHTML = c, m.firstChild;
        },
        _addItem: function(n) {
          var r = document.createElement("label"), c = this._map.hasLayer(n.layer), m;
          n.overlay ? (m = document.createElement("input"), m.type = "checkbox", m.className = "leaflet-control-layers-selector", m.defaultChecked = c) : m = this._createRadioElement("leaflet-base-layers_" + b(this), c), this._layerControlInputs.push(m), m.layerId = b(n.layer), Bt(m, "click", this._onInputClick, this);
          var y = document.createElement("span");
          y.innerHTML = " " + n.name;
          var E = document.createElement("span");
          r.appendChild(E), E.appendChild(m), E.appendChild(y);
          var B = n.overlay ? this._overlaysList : this._baseLayersList;
          return B.appendChild(r), this._checkDisabledLayers(), r;
        },
        _onInputClick: function() {
          if (!this._preventClick) {
            var n = this._layerControlInputs, r, c, m = [], y = [];
            this._handlingClick = !0;
            for (var E = n.length - 1; E >= 0; E--)
              r = n[E], c = this._getLayer(r.layerId).layer, r.checked ? m.push(c) : r.checked || y.push(c);
            for (E = 0; E < y.length; E++)
              this._map.hasLayer(y[E]) && this._map.removeLayer(y[E]);
            for (E = 0; E < m.length; E++)
              this._map.hasLayer(m[E]) || this._map.addLayer(m[E]);
            this._handlingClick = !1, this._refocusOnMap();
          }
        },
        _checkDisabledLayers: function() {
          for (var n = this._layerControlInputs, r, c, m = this._map.getZoom(), y = n.length - 1; y >= 0; y--)
            r = n[y], c = this._getLayer(r.layerId).layer, r.disabled = c.options.minZoom !== void 0 && m < c.options.minZoom || c.options.maxZoom !== void 0 && m > c.options.maxZoom;
        },
        _expandIfNotCollapsed: function() {
          return this._map && !this.options.collapsed && this.expand(), this;
        },
        _expandSafely: function() {
          var n = this._section;
          this._preventClick = !0, Bt(n, "click", Oe), this.expand();
          var r = this;
          setTimeout(function() {
            oe(n, "click", Oe), r._preventClick = !1;
          });
        }
      }), fu = function(n, r, c) {
        return new Pr(n, r, c);
      }, Ds = Sn.extend({
        // @section
        // @aka Control.Zoom options
        options: {
          position: "topleft",
          // @option zoomInText: String = '<span aria-hidden="true">+</span>'
          // The text set on the 'zoom in' button.
          zoomInText: '<span aria-hidden="true">+</span>',
          // @option zoomInTitle: String = 'Zoom in'
          // The title set on the 'zoom in' button.
          zoomInTitle: "Zoom in",
          // @option zoomOutText: String = '<span aria-hidden="true">&#x2212;</span>'
          // The text set on the 'zoom out' button.
          zoomOutText: '<span aria-hidden="true">&#x2212;</span>',
          // @option zoomOutTitle: String = 'Zoom out'
          // The title set on the 'zoom out' button.
          zoomOutTitle: "Zoom out"
        },
        onAdd: function(n) {
          var r = "leaflet-control-zoom", c = $t("div", r + " leaflet-bar"), m = this.options;
          return this._zoomInButton = this._createButton(
            m.zoomInText,
            m.zoomInTitle,
            r + "-in",
            c,
            this._zoomIn
          ), this._zoomOutButton = this._createButton(
            m.zoomOutText,
            m.zoomOutTitle,
            r + "-out",
            c,
            this._zoomOut
          ), this._updateDisabled(), n.on("zoomend zoomlevelschange", this._updateDisabled, this), c;
        },
        onRemove: function(n) {
          n.off("zoomend zoomlevelschange", this._updateDisabled, this);
        },
        disable: function() {
          return this._disabled = !0, this._updateDisabled(), this;
        },
        enable: function() {
          return this._disabled = !1, this._updateDisabled(), this;
        },
        _zoomIn: function(n) {
          !this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (n.shiftKey ? 3 : 1));
        },
        _zoomOut: function(n) {
          !this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (n.shiftKey ? 3 : 1));
        },
        _createButton: function(n, r, c, m, y) {
          var E = $t("a", c, m);
          return E.innerHTML = n, E.href = "#", E.title = r, E.setAttribute("role", "button"), E.setAttribute("aria-label", r), ua(E), Bt(E, "click", Li), Bt(E, "click", y, this), Bt(E, "click", this._refocusOnMap, this), E;
        },
        _updateDisabled: function() {
          var n = this._map, r = "leaflet-disabled";
          Ce(this._zoomInButton, r), Ce(this._zoomOutButton, r), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || n._zoom === n.getMinZoom()) && (Nt(this._zoomOutButton, r), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || n._zoom === n.getMaxZoom()) && (Nt(this._zoomInButton, r), this._zoomInButton.setAttribute("aria-disabled", "true"));
        }
      });
      It.mergeOptions({
        zoomControl: !0
      }), It.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new Ds(), this.addControl(this.zoomControl));
      });
      var Ef = function(n) {
        return new Ds(n);
      }, du = Sn.extend({
        // @section
        // @aka Control.Scale options
        options: {
          position: "bottomleft",
          // @option maxWidth: Number = 100
          // Maximum width of the control in pixels. The width is set dynamically to show round values (e.g. 100, 200, 500).
          maxWidth: 100,
          // @option metric: Boolean = True
          // Whether to show the metric scale line (m/km).
          metric: !0,
          // @option imperial: Boolean = True
          // Whether to show the imperial scale line (mi/ft).
          imperial: !0
          // @option updateWhenIdle: Boolean = false
          // If `true`, the control is updated on [`moveend`](#map-moveend), otherwise it's always up-to-date (updated on [`move`](#map-move)).
        },
        onAdd: function(n) {
          var r = "leaflet-control-scale", c = $t("div", r), m = this.options;
          return this._addScales(m, r + "-line", c), n.on(m.updateWhenIdle ? "moveend" : "move", this._update, this), n.whenReady(this._update, this), c;
        },
        onRemove: function(n) {
          n.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
        },
        _addScales: function(n, r, c) {
          n.metric && (this._mScale = $t("div", r, c)), n.imperial && (this._iScale = $t("div", r, c));
        },
        _update: function() {
          var n = this._map, r = n.getSize().y / 2, c = n.distance(
            n.containerPointToLatLng([0, r]),
            n.containerPointToLatLng([this.options.maxWidth, r])
          );
          this._updateScales(c);
        },
        _updateScales: function(n) {
          this.options.metric && n && this._updateMetric(n), this.options.imperial && n && this._updateImperial(n);
        },
        _updateMetric: function(n) {
          var r = this._getRoundNum(n), c = r < 1e3 ? r + " m" : r / 1e3 + " km";
          this._updateScale(this._mScale, c, r / n);
        },
        _updateImperial: function(n) {
          var r = n * 3.2808399, c, m, y;
          r > 5280 ? (c = r / 5280, m = this._getRoundNum(c), this._updateScale(this._iScale, m + " mi", m / c)) : (y = this._getRoundNum(r), this._updateScale(this._iScale, y + " ft", y / r));
        },
        _updateScale: function(n, r, c) {
          n.style.width = Math.round(this.options.maxWidth * c) + "px", n.innerHTML = r;
        },
        _getRoundNum: function(n) {
          var r = Math.pow(10, (Math.floor(n) + "").length - 1), c = n / r;
          return c = c >= 10 ? 10 : c >= 5 ? 5 : c >= 3 ? 3 : c >= 2 ? 2 : 1, r * c;
        }
      }), Ps = function(n) {
        return new du(n);
      }, Tf = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>', Us = Sn.extend({
        // @section
        // @aka Control.Attribution options
        options: {
          position: "bottomright",
          // @option prefix: String|false = 'Leaflet'
          // The HTML text shown before the attributions. Pass `false` to disable.
          prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (wt.inlineSvg ? Tf + " " : "") + "Leaflet</a>"
        },
        initialize: function(n) {
          R(this, n), this._attributions = {};
        },
        onAdd: function(n) {
          n.attributionControl = this, this._container = $t("div", "leaflet-control-attribution"), ua(this._container);
          for (var r in n._layers)
            n._layers[r].getAttribution && this.addAttribution(n._layers[r].getAttribution());
          return this._update(), n.on("layeradd", this._addAttribution, this), this._container;
        },
        onRemove: function(n) {
          n.off("layeradd", this._addAttribution, this);
        },
        _addAttribution: function(n) {
          n.layer.getAttribution && (this.addAttribution(n.layer.getAttribution()), n.layer.once("remove", function() {
            this.removeAttribution(n.layer.getAttribution());
          }, this));
        },
        // @method setPrefix(prefix: String|false): this
        // The HTML text shown before the attributions. Pass `false` to disable.
        setPrefix: function(n) {
          return this.options.prefix = n, this._update(), this;
        },
        // @method addAttribution(text: String): this
        // Adds an attribution text (e.g. `'&copy; OpenStreetMap contributors'`).
        addAttribution: function(n) {
          return n ? (this._attributions[n] || (this._attributions[n] = 0), this._attributions[n]++, this._update(), this) : this;
        },
        // @method removeAttribution(text: String): this
        // Removes an attribution text.
        removeAttribution: function(n) {
          return n ? (this._attributions[n] && (this._attributions[n]--, this._update()), this) : this;
        },
        _update: function() {
          if (this._map) {
            var n = [];
            for (var r in this._attributions)
              this._attributions[r] && n.push(r);
            var c = [];
            this.options.prefix && c.push(this.options.prefix), n.length && c.push(n.join(", ")), this._container.innerHTML = c.join(' <span aria-hidden="true">|</span> ');
          }
        }
      });
      It.mergeOptions({
        attributionControl: !0
      }), It.addInitHook(function() {
        this.options.attributionControl && new Us().addTo(this);
      });
      var Cf = function(n) {
        return new Us(n);
      };
      Sn.Layers = Pr, Sn.Zoom = Ds, Sn.Scale = du, Sn.Attribution = Us, _i.layers = fu, _i.zoom = Ef, _i.scale = Ps, _i.attribution = Cf;
      var ei = _t.extend({
        initialize: function(n) {
          this._map = n;
        },
        // @method enable(): this
        // Enables the handler
        enable: function() {
          return this._enabled ? this : (this._enabled = !0, this.addHooks(), this);
        },
        // @method disable(): this
        // Disables the handler
        disable: function() {
          return this._enabled ? (this._enabled = !1, this.removeHooks(), this) : this;
        },
        // @method enabled(): Boolean
        // Returns `true` if the handler is enabled
        enabled: function() {
          return !!this._enabled;
        }
        // @section Extension methods
        // Classes inheriting from `Handler` must implement the two following methods:
        // @method addHooks()
        // Called when the handler is enabled, should add event hooks.
        // @method removeHooks()
        // Called when the handler is disabled, should remove the event hooks added previously.
      });
      ei.addTo = function(n, r) {
        return n.addHandler(r, this), this;
      };
      var wf = { Events: j }, Hs = wt.touch ? "touchstart mousedown" : "mousedown", Bi = st.extend({
        options: {
          // @section
          // @aka Draggable options
          // @option clickTolerance: Number = 3
          // The max number of pixels a user can shift the mouse pointer during a click
          // for it to be considered a valid click (as opposed to a mouse drag).
          clickTolerance: 3
        },
        // @constructor L.Draggable(el: HTMLElement, dragHandle?: HTMLElement, preventOutline?: Boolean, options?: Draggable options)
        // Creates a `Draggable` object for moving `el` when you start dragging the `dragHandle` element (equals `el` itself by default).
        initialize: function(n, r, c, m) {
          R(this, m), this._element = n, this._dragStartTarget = r || n, this._preventOutline = c;
        },
        // @method enable()
        // Enables the dragging ability
        enable: function() {
          this._enabled || (Bt(this._dragStartTarget, Hs, this._onDown, this), this._enabled = !0);
        },
        // @method disable()
        // Disables the dragging ability
        disable: function() {
          this._enabled && (Bi._dragging === this && this.finishDrag(!0), oe(this._dragStartTarget, Hs, this._onDown, this), this._enabled = !1, this._moved = !1);
        },
        _onDown: function(n) {
          if (this._enabled && (this._moved = !1, !As(this._element, "leaflet-zoom-anim"))) {
            if (n.touches && n.touches.length !== 1) {
              Bi._dragging === this && this.finishDrag();
              return;
            }
            if (!(Bi._dragging || n.shiftKey || n.which !== 1 && n.button !== 1 && !n.touches) && (Bi._dragging = this, this._preventOutline && Pa(this._element), xo(), Na(), !this._moving)) {
              this.fire("down");
              var r = n.touches ? n.touches[0] : n, c = To(this._element);
              this._startPoint = new J(r.clientX, r.clientY), this._startPos = Oi(this._element), this._parentScale = Br(c);
              var m = n.type === "mousedown";
              Bt(document, m ? "mousemove" : "touchmove", this._onMove, this), Bt(document, m ? "mouseup" : "touchend touchcancel", this._onUp, this);
            }
          }
        },
        _onMove: function(n) {
          if (this._enabled) {
            if (n.touches && n.touches.length > 1) {
              this._moved = !0;
              return;
            }
            var r = n.touches && n.touches.length === 1 ? n.touches[0] : n, c = new J(r.clientX, r.clientY)._subtract(this._startPoint);
            !c.x && !c.y || Math.abs(c.x) + Math.abs(c.y) < this.options.clickTolerance || (c.x /= this._parentScale.x, c.y /= this._parentScale.y, Oe(n), this._moved || (this.fire("dragstart"), this._moved = !0, Nt(document.body, "leaflet-dragging"), this._lastTarget = n.target || n.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), Nt(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(c), this._moving = !0, this._lastEvent = n, this._updatePosition());
          }
        },
        _updatePosition: function() {
          var n = { originalEvent: this._lastEvent };
          this.fire("predrag", n), me(this._element, this._newPos), this.fire("drag", n);
        },
        _onUp: function() {
          this._enabled && this.finishDrag();
        },
        finishDrag: function(n) {
          Ce(document.body, "leaflet-dragging"), this._lastTarget && (Ce(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), oe(document, "mousemove touchmove", this._onMove, this), oe(document, "mouseup touchend touchcancel", this._onUp, this), Lr(), Jn();
          var r = this._moved && this._moving;
          this._moving = !1, Bi._dragging = !1, r && this.fire("dragend", {
            noInertia: n,
            distance: this._newPos.distanceTo(this._startPos)
          });
        }
      });
      function hu(n, r, c) {
        var m, y = [1, 4, 2, 8], E, B, G, K, ut, St, Mt, Ut;
        for (E = 0, St = n.length; E < St; E++)
          n[E]._code = ca(n[E], r);
        for (G = 0; G < 4; G++) {
          for (Mt = y[G], m = [], E = 0, St = n.length, B = St - 1; E < St; B = E++)
            K = n[E], ut = n[B], K._code & Mt ? ut._code & Mt || (Ut = wo(ut, K, Mt, r, c), Ut._code = ca(Ut, r), m.push(Ut)) : (ut._code & Mt && (Ut = wo(ut, K, Mt, r, c), Ut._code = ca(Ut, r), m.push(Ut)), m.push(K));
          n = m;
        }
        return n;
      }
      function pu(n, r) {
        var c, m, y, E, B, G, K, ut, St;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        Rn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var Mt = mt([0, 0]), Ut = et(n), Fe = Ut.getNorthWest().distanceTo(Ut.getSouthWest()) * Ut.getNorthEast().distanceTo(Ut.getNorthWest());
        Fe < 1700 && (Mt = Zs(n));
        var Le = n.length, xn = [];
        for (c = 0; c < Le; c++) {
          var Wt = mt(n[c]);
          xn.push(r.project(mt([Wt.lat - Mt.lat, Wt.lng - Mt.lng])));
        }
        for (G = K = ut = 0, c = 0, m = Le - 1; c < Le; m = c++)
          y = xn[c], E = xn[m], B = y.y * E.x - E.y * y.x, K += (y.x + E.x) * B, ut += (y.y + E.y) * B, G += B * 3;
        G === 0 ? St = xn[0] : St = [K / G, ut / G];
        var Jt = r.unproject(gt(St));
        return mt([Jt.lat + Mt.lat, Jt.lng + Mt.lng]);
      }
      function Zs(n) {
        for (var r = 0, c = 0, m = 0, y = 0; y < n.length; y++) {
          var E = mt(n[y]);
          r += E.lat, c += E.lng, m++;
        }
        return mt([r / m, c / m]);
      }
      var js = {
        __proto__: null,
        clipPolygon: hu,
        polygonCenter: pu,
        centroid: Zs
      };
      function mu(n, r) {
        if (!r || !n.length)
          return n.slice();
        var c = r * r;
        return n = Rf(n, c), n = yu(n, c), n;
      }
      function gu(n, r, c) {
        return Math.sqrt(Ur(n, r, c, !0));
      }
      function Mf(n, r, c) {
        return Ur(n, r, c);
      }
      function yu(n, r) {
        var c = n.length, m = typeof Uint8Array < "u" ? Uint8Array : Array, y = new m(c);
        y[0] = y[c - 1] = 1, $s(n, y, r, 0, c - 1);
        var E, B = [];
        for (E = 0; E < c; E++)
          y[E] && B.push(n[E]);
        return B;
      }
      function $s(n, r, c, m, y) {
        var E = 0, B, G, K;
        for (G = m + 1; G <= y - 1; G++)
          K = Ur(n[G], n[m], n[y], !0), K > E && (B = G, E = K);
        E > c && (r[B] = 1, $s(n, r, c, m, B), $s(n, r, c, B, y));
      }
      function Rf(n, r) {
        for (var c = [n[0]], m = 1, y = 0, E = n.length; m < E; m++)
          zf(n[m], n[y]) > r && (c.push(n[m]), y = m);
        return y < E - 1 && c.push(n[E - 1]), c;
      }
      var vu;
      function _u(n, r, c, m, y) {
        var E = m ? vu : ca(n, c), B = ca(r, c), G, K, ut;
        for (vu = B; ; ) {
          if (!(E | B))
            return [n, r];
          if (E & B)
            return !1;
          G = E || B, K = wo(n, r, G, c, y), ut = ca(K, c), G === E ? (n = K, E = ut) : (r = K, B = ut);
        }
      }
      function wo(n, r, c, m, y) {
        var E = r.x - n.x, B = r.y - n.y, G = m.min, K = m.max, ut, St;
        return c & 8 ? (ut = n.x + E * (K.y - n.y) / B, St = K.y) : c & 4 ? (ut = n.x + E * (G.y - n.y) / B, St = G.y) : c & 2 ? (ut = K.x, St = n.y + B * (K.x - n.x) / E) : c & 1 && (ut = G.x, St = n.y + B * (G.x - n.x) / E), new J(ut, St, y);
      }
      function ca(n, r) {
        var c = 0;
        return n.x < r.min.x ? c |= 1 : n.x > r.max.x && (c |= 2), n.y < r.min.y ? c |= 4 : n.y > r.max.y && (c |= 8), c;
      }
      function zf(n, r) {
        var c = r.x - n.x, m = r.y - n.y;
        return c * c + m * m;
      }
      function Ur(n, r, c, m) {
        var y = r.x, E = r.y, B = c.x - y, G = c.y - E, K = B * B + G * G, ut;
        return K > 0 && (ut = ((n.x - y) * B + (n.y - E) * G) / K, ut > 1 ? (y = c.x, E = c.y) : ut > 0 && (y += B * ut, E += G * ut)), B = n.x - y, G = n.y - E, m ? B * B + G * G : new J(y, E);
      }
      function Rn(n) {
        return !Z(n[0]) || typeof n[0][0] != "object" && typeof n[0][0] < "u";
      }
      function Mo(n) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), Rn(n);
      }
      function Za(n, r) {
        var c, m, y, E, B, G, K, ut;
        if (!n || n.length === 0)
          throw new Error("latlngs not passed");
        Rn(n) || (console.warn("latlngs are not flat! Only the first ring will be used"), n = n[0]);
        var St = mt([0, 0]), Mt = et(n), Ut = Mt.getNorthWest().distanceTo(Mt.getSouthWest()) * Mt.getNorthEast().distanceTo(Mt.getNorthWest());
        Ut < 1700 && (St = Zs(n));
        var Fe = n.length, Le = [];
        for (c = 0; c < Fe; c++) {
          var xn = mt(n[c]);
          Le.push(r.project(mt([xn.lat - St.lat, xn.lng - St.lng])));
        }
        for (c = 0, m = 0; c < Fe - 1; c++)
          m += Le[c].distanceTo(Le[c + 1]) / 2;
        if (m === 0)
          ut = Le[0];
        else
          for (c = 0, E = 0; c < Fe - 1; c++)
            if (B = Le[c], G = Le[c + 1], y = B.distanceTo(G), E += y, E > m) {
              K = (E - m) / y, ut = [
                G.x - K * (G.x - B.x),
                G.y - K * (G.y - B.y)
              ];
              break;
            }
        var Wt = r.unproject(gt(ut));
        return mt([Wt.lat + St.lat, Wt.lng + St.lng]);
      }
      var Af = {
        __proto__: null,
        simplify: mu,
        pointToSegmentDistance: gu,
        closestPointOnSegment: Mf,
        clipSegment: _u,
        _getEdgeIntersection: wo,
        _getBitCode: ca,
        _sqClosestPointOnSegment: Ur,
        isFlat: Rn,
        _flat: Mo,
        polylineCenter: Za
      }, Ro = {
        project: function(n) {
          return new J(n.lng, n.lat);
        },
        unproject: function(n) {
          return new at(n.y, n.x);
        },
        bounds: new O([-180, -90], [180, 90])
      }, zo = {
        R: 6378137,
        R_MINOR: 6356752314245179e-9,
        bounds: new O([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
        project: function(n) {
          var r = Math.PI / 180, c = this.R, m = n.lat * r, y = this.R_MINOR / c, E = Math.sqrt(1 - y * y), B = E * Math.sin(m), G = Math.tan(Math.PI / 4 - m / 2) / Math.pow((1 - B) / (1 + B), E / 2);
          return m = -c * Math.log(Math.max(G, 1e-10)), new J(n.lng * r * c, m);
        },
        unproject: function(n) {
          for (var r = 180 / Math.PI, c = this.R, m = this.R_MINOR / c, y = Math.sqrt(1 - m * m), E = Math.exp(-n.y / c), B = Math.PI / 2 - 2 * Math.atan(E), G = 0, K = 0.1, ut; G < 15 && Math.abs(K) > 1e-7; G++)
            ut = y * Math.sin(B), ut = Math.pow((1 - ut) / (1 + ut), y / 2), K = Math.PI / 2 - 2 * Math.atan(E * ut) - B, B += K;
          return new at(B * r, n.x * r / c);
        }
      }, bu = {
        __proto__: null,
        LonLat: Ro,
        Mercator: zo,
        SphericalMercator: jt
      }, Su = d({}, Ot, {
        code: "EPSG:3395",
        projection: zo,
        transformation: (function() {
          var n = 0.5 / (Math.PI * zo.R);
          return Kt(n, 0.5, -n, 0.5);
        })()
      }), qs = d({}, Ot, {
        code: "EPSG:4326",
        projection: Ro,
        transformation: Kt(1 / 180, 1, -1 / 180, 0.5)
      }), ja = d({}, Et, {
        projection: Ro,
        transformation: Kt(1, 0, -1, 0),
        scale: function(n) {
          return Math.pow(2, n);
        },
        zoom: function(n) {
          return Math.log(n) / Math.LN2;
        },
        distance: function(n, r) {
          var c = r.lng - n.lng, m = r.lat - n.lat;
          return Math.sqrt(c * c + m * m);
        },
        infinite: !0
      });
      Et.Earth = Ot, Et.EPSG3395 = Su, Et.EPSG3857 = Ze, Et.EPSG900913 = be, Et.EPSG4326 = qs, Et.Simple = ja;
      var $n = st.extend({
        // Classes extending `L.Layer` will inherit the following options:
        options: {
          // @option pane: String = 'overlayPane'
          // By default the layer will be added to the map's [overlay pane](#map-overlaypane). Overriding this option will cause the layer to be placed on another pane by default.
          pane: "overlayPane",
          // @option attribution: String = null
          // String to be shown in the attribution control, e.g. "© OpenStreetMap contributors". It describes the layer data and is often a legal obligation towards copyright holders and tile providers.
          attribution: null,
          bubblingMouseEvents: !0
        },
        /* @section
         * Classes extending `L.Layer` will inherit the following methods:
         *
         * @method addTo(map: Map|LayerGroup): this
         * Adds the layer to the given map or layer group.
         */
        addTo: function(n) {
          return n.addLayer(this), this;
        },
        // @method remove: this
        // Removes the layer from the map it is currently active on.
        remove: function() {
          return this.removeFrom(this._map || this._mapToAdd);
        },
        // @method removeFrom(map: Map): this
        // Removes the layer from the given map
        //
        // @alternative
        // @method removeFrom(group: LayerGroup): this
        // Removes the layer from the given `LayerGroup`
        removeFrom: function(n) {
          return n && n.removeLayer(this), this;
        },
        // @method getPane(name? : String): HTMLElement
        // Returns the `HTMLElement` representing the named pane on the map. If `name` is omitted, returns the pane for this layer.
        getPane: function(n) {
          return this._map.getPane(n ? this.options[n] || n : this.options.pane);
        },
        addInteractiveTarget: function(n) {
          return this._map._targets[b(n)] = this, this;
        },
        removeInteractiveTarget: function(n) {
          return delete this._map._targets[b(n)], this;
        },
        // @method getAttribution: String
        // Used by the `attribution control`, returns the [attribution option](#gridlayer-attribution).
        getAttribution: function() {
          return this.options.attribution;
        },
        _layerAdd: function(n) {
          var r = n.target;
          if (r.hasLayer(this)) {
            if (this._map = r, this._zoomAnimated = r._zoomAnimated, this.getEvents) {
              var c = this.getEvents();
              r.on(c, this), this.once("remove", function() {
                r.off(c, this);
              }, this);
            }
            this.onAdd(r), this.fire("add"), r.fire("layeradd", { layer: this });
          }
        }
      });
      It.include({
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the map
        addLayer: function(n) {
          if (!n._layerAdd)
            throw new Error("The provided object is not a Layer.");
          var r = b(n);
          return this._layers[r] ? this : (this._layers[r] = n, n._mapToAdd = this, n.beforeAdd && n.beforeAdd(this), this.whenReady(n._layerAdd, n), this);
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the map.
        removeLayer: function(n) {
          var r = b(n);
          return this._layers[r] ? (this._loaded && n.onRemove(this), delete this._layers[r], this._loaded && (this.fire("layerremove", { layer: n }), n.fire("remove")), n._map = n._mapToAdd = null, this) : this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the map
        hasLayer: function(n) {
          return b(n) in this._layers;
        },
        /* @method eachLayer(fn: Function, context?: Object): this
         * Iterates over the layers of the map, optionally specifying context of the iterator function.
         * ```
         * map.eachLayer(function(layer){
         *     layer.bindPopup('Hello');
         * });
         * ```
         */
        eachLayer: function(n, r) {
          for (var c in this._layers)
            n.call(r, this._layers[c]);
          return this;
        },
        _addLayers: function(n) {
          n = n ? Z(n) ? n : [n] : [];
          for (var r = 0, c = n.length; r < c; r++)
            this.addLayer(n[r]);
        },
        _addZoomLimit: function(n) {
          (!isNaN(n.options.maxZoom) || !isNaN(n.options.minZoom)) && (this._zoomBoundLayers[b(n)] = n, this._updateZoomLevels());
        },
        _removeZoomLimit: function(n) {
          var r = b(n);
          this._zoomBoundLayers[r] && (delete this._zoomBoundLayers[r], this._updateZoomLevels());
        },
        _updateZoomLevels: function() {
          var n = 1 / 0, r = -1 / 0, c = this._getZoomSpan();
          for (var m in this._zoomBoundLayers) {
            var y = this._zoomBoundLayers[m].options;
            n = y.minZoom === void 0 ? n : Math.min(n, y.minZoom), r = y.maxZoom === void 0 ? r : Math.max(r, y.maxZoom);
          }
          this._layersMaxZoom = r === -1 / 0 ? void 0 : r, this._layersMinZoom = n === 1 / 0 ? void 0 : n, c !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
        }
      });
      var $a = $n.extend({
        initialize: function(n, r) {
          R(this, r), this._layers = {};
          var c, m;
          if (n)
            for (c = 0, m = n.length; c < m; c++)
              this.addLayer(n[c]);
        },
        // @method addLayer(layer: Layer): this
        // Adds the given layer to the group.
        addLayer: function(n) {
          var r = this.getLayerId(n);
          return this._layers[r] = n, this._map && this._map.addLayer(n), this;
        },
        // @method removeLayer(layer: Layer): this
        // Removes the given layer from the group.
        // @alternative
        // @method removeLayer(id: Number): this
        // Removes the layer with the given internal ID from the group.
        removeLayer: function(n) {
          var r = n in this._layers ? n : this.getLayerId(n);
          return this._map && this._layers[r] && this._map.removeLayer(this._layers[r]), delete this._layers[r], this;
        },
        // @method hasLayer(layer: Layer): Boolean
        // Returns `true` if the given layer is currently added to the group.
        // @alternative
        // @method hasLayer(id: Number): Boolean
        // Returns `true` if the given internal ID is currently added to the group.
        hasLayer: function(n) {
          var r = typeof n == "number" ? n : this.getLayerId(n);
          return r in this._layers;
        },
        // @method clearLayers(): this
        // Removes all the layers from the group.
        clearLayers: function() {
          return this.eachLayer(this.removeLayer, this);
        },
        // @method invoke(methodName: String, …): this
        // Calls `methodName` on every layer contained in this group, passing any
        // additional parameters. Has no effect if the layers contained do not
        // implement `methodName`.
        invoke: function(n) {
          var r = Array.prototype.slice.call(arguments, 1), c, m;
          for (c in this._layers)
            m = this._layers[c], m[n] && m[n].apply(m, r);
          return this;
        },
        onAdd: function(n) {
          this.eachLayer(n.addLayer, n);
        },
        onRemove: function(n) {
          this.eachLayer(n.removeLayer, n);
        },
        // @method eachLayer(fn: Function, context?: Object): this
        // Iterates over the layers of the group, optionally specifying context of the iterator function.
        // ```js
        // group.eachLayer(function (layer) {
        // 	layer.bindPopup('Hello');
        // });
        // ```
        eachLayer: function(n, r) {
          for (var c in this._layers)
            n.call(r, this._layers[c]);
          return this;
        },
        // @method getLayer(id: Number): Layer
        // Returns the layer with the given internal ID.
        getLayer: function(n) {
          return this._layers[n];
        },
        // @method getLayers(): Layer[]
        // Returns an array of all the layers added to the group.
        getLayers: function() {
          var n = [];
          return this.eachLayer(n.push, n), n;
        },
        // @method setZIndex(zIndex: Number): this
        // Calls `setZIndex` on every layer contained in this group, passing the z-index.
        setZIndex: function(n) {
          return this.invoke("setZIndex", n);
        },
        // @method getLayerId(layer: Layer): Number
        // Returns the internal ID for a layer
        getLayerId: function(n) {
          return b(n);
        }
      }), Of = function(n, r) {
        return new $a(n, r);
      }, ni = $a.extend({
        addLayer: function(n) {
          return this.hasLayer(n) ? this : (n.addEventParent(this), $a.prototype.addLayer.call(this, n), this.fire("layeradd", { layer: n }));
        },
        removeLayer: function(n) {
          return this.hasLayer(n) ? (n in this._layers && (n = this._layers[n]), n.removeEventParent(this), $a.prototype.removeLayer.call(this, n), this.fire("layerremove", { layer: n })) : this;
        },
        // @method setStyle(style: Path options): this
        // Sets the given path options to each layer of the group that has a `setStyle` method.
        setStyle: function(n) {
          return this.invoke("setStyle", n);
        },
        // @method bringToFront(): this
        // Brings the layer group to the top of all other layers
        bringToFront: function() {
          return this.invoke("bringToFront");
        },
        // @method bringToBack(): this
        // Brings the layer group to the back of all other layers
        bringToBack: function() {
          return this.invoke("bringToBack");
        },
        // @method getBounds(): LatLngBounds
        // Returns the LatLngBounds of the Feature Group (created from bounds and coordinates of its children).
        getBounds: function() {
          var n = new $();
          for (var r in this._layers) {
            var c = this._layers[r];
            n.extend(c.getBounds ? c.getBounds() : c.getLatLng());
          }
          return n;
        }
      }), xu = function(n, r) {
        return new ni(n, r);
      }, ii = _t.extend({
        /* @section
         * @aka Icon options
         *
         * @option iconUrl: String = null
         * **(required)** The URL to the icon image (absolute or relative to your script path).
         *
         * @option iconRetinaUrl: String = null
         * The URL to a retina sized version of the icon image (absolute or relative to your
         * script path). Used for Retina screen devices.
         *
         * @option iconSize: Point = null
         * Size of the icon image in pixels.
         *
         * @option iconAnchor: Point = null
         * The coordinates of the "tip" of the icon (relative to its top left corner). The icon
         * will be aligned so that this point is at the marker's geographical location. Centered
         * by default if size is specified, also can be set in CSS with negative margins.
         *
         * @option popupAnchor: Point = [0, 0]
         * The coordinates of the point from which popups will "open", relative to the icon anchor.
         *
         * @option tooltipAnchor: Point = [0, 0]
         * The coordinates of the point from which tooltips will "open", relative to the icon anchor.
         *
         * @option shadowUrl: String = null
         * The URL to the icon shadow image. If not specified, no shadow image will be created.
         *
         * @option shadowRetinaUrl: String = null
         *
         * @option shadowSize: Point = null
         * Size of the shadow image in pixels.
         *
         * @option shadowAnchor: Point = null
         * The coordinates of the "tip" of the shadow (relative to its top left corner) (the same
         * as iconAnchor if not specified).
         *
         * @option className: String = ''
         * A custom class name to assign to both icon and shadow images. Empty by default.
         */
        options: {
          popupAnchor: [0, 0],
          tooltipAnchor: [0, 0],
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the tiles.
          // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1
        },
        initialize: function(n) {
          R(this, n);
        },
        // @method createIcon(oldIcon?: HTMLElement): HTMLElement
        // Called internally when the icon has to be shown, returns a `<img>` HTML element
        // styled according to the options.
        createIcon: function(n) {
          return this._createIcon("icon", n);
        },
        // @method createShadow(oldIcon?: HTMLElement): HTMLElement
        // As `createIcon`, but for the shadow beneath it.
        createShadow: function(n) {
          return this._createIcon("shadow", n);
        },
        _createIcon: function(n, r) {
          var c = this._getIconUrl(n);
          if (!c) {
            if (n === "icon")
              throw new Error("iconUrl not set in Icon options (see the docs).");
            return null;
          }
          var m = this._createImg(c, r && r.tagName === "IMG" ? r : null);
          return this._setIconStyles(m, n), (this.options.crossOrigin || this.options.crossOrigin === "") && (m.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), m;
        },
        _setIconStyles: function(n, r) {
          var c = this.options, m = c[r + "Size"];
          typeof m == "number" && (m = [m, m]);
          var y = gt(m), E = gt(r === "shadow" && c.shadowAnchor || c.iconAnchor || y && y.divideBy(2, !0));
          n.className = "leaflet-marker-" + r + " " + (c.className || ""), E && (n.style.marginLeft = -E.x + "px", n.style.marginTop = -E.y + "px"), y && (n.style.width = y.x + "px", n.style.height = y.y + "px");
        },
        _createImg: function(n, r) {
          return r = r || document.createElement("img"), r.src = n, r;
        },
        _getIconUrl: function(n) {
          return wt.retina && this.options[n + "RetinaUrl"] || this.options[n + "Url"];
        }
      });
      function Hr(n) {
        return new ii(n);
      }
      var Zr = ii.extend({
        options: {
          iconUrl: "marker-icon.png",
          iconRetinaUrl: "marker-icon-2x.png",
          shadowUrl: "marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          tooltipAnchor: [16, -28],
          shadowSize: [41, 41]
        },
        _getIconUrl: function(n) {
          return typeof Zr.imagePath != "string" && (Zr.imagePath = this._detectIconPath()), (this.options.imagePath || Zr.imagePath) + ii.prototype._getIconUrl.call(this, n);
        },
        _stripUrl: function(n) {
          var r = function(c, m, y) {
            var E = m.exec(c);
            return E && E[y];
          };
          return n = r(n, /^url\((['"])?(.+)\1\)$/, 2), n && r(n, /^(.*)marker-icon\.png$/, 1);
        },
        _detectIconPath: function() {
          var n = $t("div", "leaflet-default-icon-path", document.body), r = Ar(n, "background-image") || Ar(n, "backgroundImage");
          if (document.body.removeChild(n), r = this._stripUrl(r), r)
            return r;
          var c = document.querySelector('link[href$="leaflet.css"]');
          return c ? c.href.substring(0, c.href.length - 11 - 1) : "";
        }
      }), jr = ei.extend({
        initialize: function(n) {
          this._marker = n;
        },
        addHooks: function() {
          var n = this._marker._icon;
          this._draggable || (this._draggable = new Bi(n, n, !0)), this._draggable.on({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).enable(), Nt(n, "leaflet-marker-draggable");
        },
        removeHooks: function() {
          this._draggable.off({
            dragstart: this._onDragStart,
            predrag: this._onPreDrag,
            drag: this._onDrag,
            dragend: this._onDragEnd
          }, this).disable(), this._marker._icon && Ce(this._marker._icon, "leaflet-marker-draggable");
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        _adjustPan: function(n) {
          var r = this._marker, c = r._map, m = this._marker.options.autoPanSpeed, y = this._marker.options.autoPanPadding, E = Oi(r._icon), B = c.getPixelBounds(), G = c.getPixelOrigin(), K = F(
            B.min._subtract(G).add(y),
            B.max._subtract(G).subtract(y)
          );
          if (!K.contains(E)) {
            var ut = gt(
              (Math.max(K.max.x, E.x) - K.max.x) / (B.max.x - K.max.x) - (Math.min(K.min.x, E.x) - K.min.x) / (B.min.x - K.min.x),
              (Math.max(K.max.y, E.y) - K.max.y) / (B.max.y - K.max.y) - (Math.min(K.min.y, E.y) - K.min.y) / (B.min.y - K.min.y)
            ).multiplyBy(m);
            c.panBy(ut, { animate: !1 }), this._draggable._newPos._add(ut), this._draggable._startPos._add(ut), me(r._icon, this._draggable._newPos), this._onDrag(n), this._panRequest = tt(this._adjustPan.bind(this, n));
          }
        },
        _onDragStart: function() {
          this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
        },
        _onPreDrag: function(n) {
          this._marker.options.autoPan && (ht(this._panRequest), this._panRequest = tt(this._adjustPan.bind(this, n)));
        },
        _onDrag: function(n) {
          var r = this._marker, c = r._shadow, m = Oi(r._icon), y = r._map.layerPointToLatLng(m);
          c && me(c, m), r._latlng = y, n.latlng = y, n.oldLatLng = this._oldLatLng, r.fire("move", n).fire("drag", n);
        },
        _onDragEnd: function(n) {
          ht(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", n);
        }
      }), $r = $n.extend({
        // @section
        // @aka Marker options
        options: {
          // @option icon: Icon = *
          // Icon instance to use for rendering the marker.
          // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
          // If not specified, a common instance of `L.Icon.Default` is used.
          icon: new Zr(),
          // Option inherited from "Interactive layer" abstract class
          interactive: !0,
          // @option keyboard: Boolean = true
          // Whether the marker can be tabbed to with a keyboard and clicked by pressing enter.
          keyboard: !0,
          // @option title: String = ''
          // Text for the browser tooltip that appear on marker hover (no tooltip by default).
          // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
          title: "",
          // @option alt: String = 'Marker'
          // Text for the `alt` attribute of the icon image.
          // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
          alt: "Marker",
          // @option zIndexOffset: Number = 0
          // By default, marker images zIndex is set automatically based on its latitude. Use this option if you want to put the marker on top of all others (or below), specifying a high value like `1000` (or high negative value, respectively).
          zIndexOffset: 0,
          // @option opacity: Number = 1.0
          // The opacity of the marker.
          opacity: 1,
          // @option riseOnHover: Boolean = false
          // If `true`, the marker will get on top of others when you hover the mouse over it.
          riseOnHover: !1,
          // @option riseOffset: Number = 250
          // The z-index offset used for the `riseOnHover` feature.
          riseOffset: 250,
          // @option pane: String = 'markerPane'
          // `Map pane` where the markers icon will be added.
          pane: "markerPane",
          // @option shadowPane: String = 'shadowPane'
          // `Map pane` where the markers shadow will be added.
          shadowPane: "shadowPane",
          // @option bubblingMouseEvents: Boolean = false
          // When `true`, a mouse event on this marker will trigger the same event on the map
          // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
          bubblingMouseEvents: !1,
          // @option autoPanOnFocus: Boolean = true
          // When `true`, the map will pan whenever the marker is focused (via
          // e.g. pressing `tab` on the keyboard) to ensure the marker is
          // visible within the map's bounds
          autoPanOnFocus: !0,
          // @section Draggable marker options
          // @option draggable: Boolean = false
          // Whether the marker is draggable with mouse/touch or not.
          draggable: !1,
          // @option autoPan: Boolean = false
          // Whether to pan the map when dragging this marker near its edge or not.
          autoPan: !1,
          // @option autoPanPadding: Point = Point(50, 50)
          // Distance (in pixels to the left/right and to the top/bottom) of the
          // map edge to start panning the map.
          autoPanPadding: [50, 50],
          // @option autoPanSpeed: Number = 10
          // Number of pixels the map should pan by.
          autoPanSpeed: 10
        },
        /* @section
         *
         * In addition to [shared layer methods](#Layer) like `addTo()` and `remove()` and [popup methods](#Popup) like bindPopup() you can also use the following methods:
         */
        initialize: function(n, r) {
          R(this, r), this._latlng = mt(n);
        },
        onAdd: function(n) {
          this._zoomAnimated = this._zoomAnimated && n.options.markerZoomAnimation, this._zoomAnimated && n.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
        },
        onRemove: function(n) {
          this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && n.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
        },
        getEvents: function() {
          return {
            zoom: this.update,
            viewreset: this.update
          };
        },
        // @method getLatLng: LatLng
        // Returns the current geographical position of the marker.
        getLatLng: function() {
          return this._latlng;
        },
        // @method setLatLng(latlng: LatLng): this
        // Changes the marker position to the given point.
        setLatLng: function(n) {
          var r = this._latlng;
          return this._latlng = mt(n), this.update(), this.fire("move", { oldLatLng: r, latlng: this._latlng });
        },
        // @method setZIndexOffset(offset: Number): this
        // Changes the [zIndex offset](#marker-zindexoffset) of the marker.
        setZIndexOffset: function(n) {
          return this.options.zIndexOffset = n, this.update();
        },
        // @method getIcon: Icon
        // Returns the current icon used by the marker
        getIcon: function() {
          return this.options.icon;
        },
        // @method setIcon(icon: Icon): this
        // Changes the marker icon.
        setIcon: function(n) {
          return this.options.icon = n, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
        },
        getElement: function() {
          return this._icon;
        },
        update: function() {
          if (this._icon && this._map) {
            var n = this._map.latLngToLayerPoint(this._latlng).round();
            this._setPos(n);
          }
          return this;
        },
        _initIcon: function() {
          var n = this.options, r = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), c = n.icon.createIcon(this._icon), m = !1;
          c !== this._icon && (this._icon && this._removeIcon(), m = !0, n.title && (c.title = n.title), c.tagName === "IMG" && (c.alt = n.alt || "")), Nt(c, r), n.keyboard && (c.tabIndex = "0", c.setAttribute("role", "button")), this._icon = c, n.riseOnHover && this.on({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && Bt(c, "focus", this._panOnFocus, this);
          var y = n.icon.createShadow(this._shadow), E = !1;
          y !== this._shadow && (this._removeShadow(), E = !0), y && (Nt(y, r), y.alt = ""), this._shadow = y, n.opacity < 1 && this._updateOpacity(), m && this.getPane().appendChild(this._icon), this._initInteraction(), y && E && this.getPane(n.shadowPane).appendChild(this._shadow);
        },
        _removeIcon: function() {
          this.options.riseOnHover && this.off({
            mouseover: this._bringToFront,
            mouseout: this._resetZIndex
          }), this.options.autoPanOnFocus && oe(this._icon, "focus", this._panOnFocus, this), ce(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
        },
        _removeShadow: function() {
          this._shadow && ce(this._shadow), this._shadow = null;
        },
        _setPos: function(n) {
          this._icon && me(this._icon, n), this._shadow && me(this._shadow, n), this._zIndex = n.y + this.options.zIndexOffset, this._resetZIndex();
        },
        _updateZIndex: function(n) {
          this._icon && (this._icon.style.zIndex = this._zIndex + n);
        },
        _animateZoom: function(n) {
          var r = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center).round();
          this._setPos(r);
        },
        _initInteraction: function() {
          if (this.options.interactive && (Nt(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), jr)) {
            var n = this.options.draggable;
            this.dragging && (n = this.dragging.enabled(), this.dragging.disable()), this.dragging = new jr(this), n && this.dragging.enable();
          }
        },
        // @method setOpacity(opacity: Number): this
        // Changes the opacity of the marker.
        setOpacity: function(n) {
          return this.options.opacity = n, this._map && this._updateOpacity(), this;
        },
        _updateOpacity: function() {
          var n = this.options.opacity;
          this._icon && xe(this._icon, n), this._shadow && xe(this._shadow, n);
        },
        _bringToFront: function() {
          this._updateZIndex(this.options.riseOffset);
        },
        _resetZIndex: function() {
          this._updateZIndex(0);
        },
        _panOnFocus: function() {
          var n = this._map;
          if (n) {
            var r = this.options.icon.options, c = r.iconSize ? gt(r.iconSize) : gt(0, 0), m = r.iconAnchor ? gt(r.iconAnchor) : gt(0, 0);
            n.panInside(this._latlng, {
              paddingTopLeft: m,
              paddingBottomRight: c.subtract(m)
            });
          }
        },
        _getPopupAnchor: function() {
          return this.options.icon.options.popupAnchor;
        },
        _getTooltipAnchor: function() {
          return this.options.icon.options.tooltipAnchor;
        }
      });
      function Eu(n, r) {
        return new $r(n, r);
      }
      var ai = $n.extend({
        // @section
        // @aka Path options
        options: {
          // @option stroke: Boolean = true
          // Whether to draw stroke along the path. Set it to `false` to disable borders on polygons or circles.
          stroke: !0,
          // @option color: String = '#3388ff'
          // Stroke color
          color: "#3388ff",
          // @option weight: Number = 3
          // Stroke width in pixels
          weight: 3,
          // @option opacity: Number = 1.0
          // Stroke opacity
          opacity: 1,
          // @option lineCap: String= 'round'
          // A string that defines [shape to be used at the end](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) of the stroke.
          lineCap: "round",
          // @option lineJoin: String = 'round'
          // A string that defines [shape to be used at the corners](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linejoin) of the stroke.
          lineJoin: "round",
          // @option dashArray: String = null
          // A string that defines the stroke [dash pattern](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dasharray). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
          dashArray: null,
          // @option dashOffset: String = null
          // A string that defines the [distance into the dash pattern to start the dash](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dashoffset). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
          dashOffset: null,
          // @option fill: Boolean = depends
          // Whether to fill the path with color. Set it to `false` to disable filling on polygons or circles.
          fill: !1,
          // @option fillColor: String = *
          // Fill color. Defaults to the value of the [`color`](#path-color) option
          fillColor: null,
          // @option fillOpacity: Number = 0.2
          // Fill opacity.
          fillOpacity: 0.2,
          // @option fillRule: String = 'evenodd'
          // A string that defines [how the inside of a shape](https://developer.mozilla.org/docs/Web/SVG/Attribute/fill-rule) is determined.
          fillRule: "evenodd",
          // className: '',
          // Option inherited from "Interactive layer" abstract class
          interactive: !0,
          // @option bubblingMouseEvents: Boolean = true
          // When `true`, a mouse event on this path will trigger the same event on the map
          // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
          bubblingMouseEvents: !0
        },
        beforeAdd: function(n) {
          this._renderer = n.getRenderer(this);
        },
        onAdd: function() {
          this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
        },
        onRemove: function() {
          this._renderer._removePath(this);
        },
        // @method redraw(): this
        // Redraws the layer. Sometimes useful after you changed the coordinates that the path uses.
        redraw: function() {
          return this._map && this._renderer._updatePath(this), this;
        },
        // @method setStyle(style: Path options): this
        // Changes the appearance of a Path based on the options in the `Path options` object.
        setStyle: function(n) {
          return R(this, n), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && n && Object.prototype.hasOwnProperty.call(n, "weight") && this._updateBounds()), this;
        },
        // @method bringToFront(): this
        // Brings the layer to the top of all path layers.
        bringToFront: function() {
          return this._renderer && this._renderer._bringToFront(this), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all path layers.
        bringToBack: function() {
          return this._renderer && this._renderer._bringToBack(this), this;
        },
        getElement: function() {
          return this._path;
        },
        _reset: function() {
          this._project(), this._update();
        },
        _clickTolerance: function() {
          return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
        }
      }), qa = ai.extend({
        // @section
        // @aka CircleMarker options
        options: {
          fill: !0,
          // @option radius: Number = 10
          // Radius of the circle marker, in pixels
          radius: 10
        },
        initialize: function(n, r) {
          R(this, r), this._latlng = mt(n), this._radius = this.options.radius;
        },
        // @method setLatLng(latLng: LatLng): this
        // Sets the position of a circle marker to a new location.
        setLatLng: function(n) {
          var r = this._latlng;
          return this._latlng = mt(n), this.redraw(), this.fire("move", { oldLatLng: r, latlng: this._latlng });
        },
        // @method getLatLng(): LatLng
        // Returns the current geographical position of the circle marker
        getLatLng: function() {
          return this._latlng;
        },
        // @method setRadius(radius: Number): this
        // Sets the radius of a circle marker. Units are in pixels.
        setRadius: function(n) {
          return this.options.radius = this._radius = n, this.redraw();
        },
        // @method getRadius(): Number
        // Returns the current radius of the circle
        getRadius: function() {
          return this._radius;
        },
        setStyle: function(n) {
          var r = n && n.radius || this._radius;
          return ai.prototype.setStyle.call(this, n), this.setRadius(r), this;
        },
        _project: function() {
          this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
        },
        _updateBounds: function() {
          var n = this._radius, r = this._radiusY || n, c = this._clickTolerance(), m = [n + c, r + c];
          this._pxBounds = new O(this._point.subtract(m), this._point.add(m));
        },
        _update: function() {
          this._map && this._updatePath();
        },
        _updatePath: function() {
          this._renderer._updateCircle(this);
        },
        _empty: function() {
          return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n) {
          return n.distanceTo(this._point) <= this._radius + this._clickTolerance();
        }
      });
      function Tu(n, r) {
        return new qa(n, r);
      }
      var Ao = qa.extend({
        initialize: function(n, r, c) {
          if (typeof r == "number" && (r = d({}, c, { radius: r })), R(this, r), this._latlng = mt(n), isNaN(this.options.radius))
            throw new Error("Circle radius cannot be NaN");
          this._mRadius = this.options.radius;
        },
        // @method setRadius(radius: Number): this
        // Sets the radius of a circle. Units are in meters.
        setRadius: function(n) {
          return this._mRadius = n, this.redraw();
        },
        // @method getRadius(): Number
        // Returns the current radius of a circle. Units are in meters.
        getRadius: function() {
          return this._mRadius;
        },
        // @method getBounds(): LatLngBounds
        // Returns the `LatLngBounds` of the path.
        getBounds: function() {
          var n = [this._radius, this._radiusY || this._radius];
          return new $(
            this._map.layerPointToLatLng(this._point.subtract(n)),
            this._map.layerPointToLatLng(this._point.add(n))
          );
        },
        setStyle: ai.prototype.setStyle,
        _project: function() {
          var n = this._latlng.lng, r = this._latlng.lat, c = this._map, m = c.options.crs;
          if (m.distance === Ot.distance) {
            var y = Math.PI / 180, E = this._mRadius / Ot.R / y, B = c.project([r + E, n]), G = c.project([r - E, n]), K = B.add(G).divideBy(2), ut = c.unproject(K).lat, St = Math.acos((Math.cos(E * y) - Math.sin(r * y) * Math.sin(ut * y)) / (Math.cos(r * y) * Math.cos(ut * y))) / y;
            (isNaN(St) || St === 0) && (St = E / Math.cos(Math.PI / 180 * r)), this._point = K.subtract(c.getPixelOrigin()), this._radius = isNaN(St) ? 0 : K.x - c.project([ut, n - St]).x, this._radiusY = K.y - B.y;
          } else {
            var Mt = m.unproject(m.project(this._latlng).subtract([this._mRadius, 0]));
            this._point = c.latLngToLayerPoint(this._latlng), this._radius = this._point.x - c.latLngToLayerPoint(Mt).x;
          }
          this._updateBounds();
        }
      });
      function Cu(n, r, c) {
        return new Ao(n, r, c);
      }
      var bi = ai.extend({
        // @section
        // @aka Polyline options
        options: {
          // @option smoothFactor: Number = 1.0
          // How much to simplify the polyline on each zoom level. More means
          // better performance and smoother look, and less means more accurate representation.
          smoothFactor: 1,
          // @option noClip: Boolean = false
          // Disable polyline clipping.
          noClip: !1
        },
        initialize: function(n, r) {
          R(this, r), this._setLatLngs(n);
        },
        // @method getLatLngs(): LatLng[]
        // Returns an array of the points in the path, or nested arrays of points in case of multi-polyline.
        getLatLngs: function() {
          return this._latlngs;
        },
        // @method setLatLngs(latlngs: LatLng[]): this
        // Replaces all the points in the polyline with the given array of geographical points.
        setLatLngs: function(n) {
          return this._setLatLngs(n), this.redraw();
        },
        // @method isEmpty(): Boolean
        // Returns `true` if the Polyline has no LatLngs.
        isEmpty: function() {
          return !this._latlngs.length;
        },
        // @method closestLayerPoint(p: Point): Point
        // Returns the point closest to `p` on the Polyline.
        closestLayerPoint: function(n) {
          for (var r = 1 / 0, c = null, m = Ur, y, E, B = 0, G = this._parts.length; B < G; B++)
            for (var K = this._parts[B], ut = 1, St = K.length; ut < St; ut++) {
              y = K[ut - 1], E = K[ut];
              var Mt = m(n, y, E, !0);
              Mt < r && (r = Mt, c = m(n, y, E));
            }
          return c && (c.distance = Math.sqrt(r)), c;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](https://en.wikipedia.org/wiki/Centroid)) of the polyline.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return Za(this._defaultShape(), this._map.options.crs);
        },
        // @method getBounds(): LatLngBounds
        // Returns the `LatLngBounds` of the path.
        getBounds: function() {
          return this._bounds;
        },
        // @method addLatLng(latlng: LatLng, latlngs?: LatLng[]): this
        // Adds a given point to the polyline. By default, adds to the first ring of
        // the polyline in case of a multi-polyline, but can be overridden by passing
        // a specific ring as a LatLng array (that you can earlier access with [`getLatLngs`](#polyline-getlatlngs)).
        addLatLng: function(n, r) {
          return r = r || this._defaultShape(), n = mt(n), r.push(n), this._bounds.extend(n), this.redraw();
        },
        _setLatLngs: function(n) {
          this._bounds = new $(), this._latlngs = this._convertLatLngs(n);
        },
        _defaultShape: function() {
          return Rn(this._latlngs) ? this._latlngs : this._latlngs[0];
        },
        // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
        _convertLatLngs: function(n) {
          for (var r = [], c = Rn(n), m = 0, y = n.length; m < y; m++)
            c ? (r[m] = mt(n[m]), this._bounds.extend(r[m])) : r[m] = this._convertLatLngs(n[m]);
          return r;
        },
        _project: function() {
          var n = new O();
          this._rings = [], this._projectLatlngs(this._latlngs, this._rings, n), this._bounds.isValid() && n.isValid() && (this._rawPxBounds = n, this._updateBounds());
        },
        _updateBounds: function() {
          var n = this._clickTolerance(), r = new J(n, n);
          this._rawPxBounds && (this._pxBounds = new O([
            this._rawPxBounds.min.subtract(r),
            this._rawPxBounds.max.add(r)
          ]));
        },
        // recursively turns latlngs into a set of rings with projected coordinates
        _projectLatlngs: function(n, r, c) {
          var m = n[0] instanceof at, y = n.length, E, B;
          if (m) {
            for (B = [], E = 0; E < y; E++)
              B[E] = this._map.latLngToLayerPoint(n[E]), c.extend(B[E]);
            r.push(B);
          } else
            for (E = 0; E < y; E++)
              this._projectLatlngs(n[E], r, c);
        },
        // clip polyline by renderer bounds so that we have less to render for performance
        _clipPoints: function() {
          var n = this._renderer._bounds;
          if (this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            var r = this._parts, c, m, y, E, B, G, K;
            for (c = 0, y = 0, E = this._rings.length; c < E; c++)
              for (K = this._rings[c], m = 0, B = K.length; m < B - 1; m++)
                G = _u(K[m], K[m + 1], n, m, !0), G && (r[y] = r[y] || [], r[y].push(G[0]), (G[1] !== K[m + 1] || m === B - 2) && (r[y].push(G[1]), y++));
          }
        },
        // simplify each clipped part of the polyline for performance
        _simplifyPoints: function() {
          for (var n = this._parts, r = this.options.smoothFactor, c = 0, m = n.length; c < m; c++)
            n[c] = mu(n[c], r);
        },
        _update: function() {
          this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
        },
        _updatePath: function() {
          this._renderer._updatePoly(this);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n, r) {
          var c, m, y, E, B, G, K = this._clickTolerance();
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (c = 0, E = this._parts.length; c < E; c++)
            for (G = this._parts[c], m = 0, B = G.length, y = B - 1; m < B; y = m++)
              if (!(!r && m === 0) && gu(n, G[y], G[m]) <= K)
                return !0;
          return !1;
        }
      });
      function Lf(n, r) {
        return new bi(n, r);
      }
      bi._flat = Mo;
      var Ga = bi.extend({
        options: {
          fill: !0
        },
        isEmpty: function() {
          return !this._latlngs.length || !this._latlngs[0].length;
        },
        // @method getCenter(): LatLng
        // Returns the center ([centroid](http://en.wikipedia.org/wiki/Centroid)) of the Polygon.
        getCenter: function() {
          if (!this._map)
            throw new Error("Must add layer to map before using getCenter()");
          return pu(this._defaultShape(), this._map.options.crs);
        },
        _convertLatLngs: function(n) {
          var r = bi.prototype._convertLatLngs.call(this, n), c = r.length;
          return c >= 2 && r[0] instanceof at && r[0].equals(r[c - 1]) && r.pop(), r;
        },
        _setLatLngs: function(n) {
          bi.prototype._setLatLngs.call(this, n), Rn(this._latlngs) && (this._latlngs = [this._latlngs]);
        },
        _defaultShape: function() {
          return Rn(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
        },
        _clipPoints: function() {
          var n = this._renderer._bounds, r = this.options.weight, c = new J(r, r);
          if (n = new O(n.min.subtract(c), n.max.add(c)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(n))) {
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            for (var m = 0, y = this._rings.length, E; m < y; m++)
              E = hu(this._rings[m], n, !0), E.length && this._parts.push(E);
          }
        },
        _updatePath: function() {
          this._renderer._updatePoly(this, !0);
        },
        // Needed by the `Canvas` renderer for interactivity
        _containsPoint: function(n) {
          var r = !1, c, m, y, E, B, G, K, ut;
          if (!this._pxBounds || !this._pxBounds.contains(n))
            return !1;
          for (E = 0, K = this._parts.length; E < K; E++)
            for (c = this._parts[E], B = 0, ut = c.length, G = ut - 1; B < ut; G = B++)
              m = c[B], y = c[G], m.y > n.y != y.y > n.y && n.x < (y.x - m.x) * (n.y - m.y) / (y.y - m.y) + m.x && (r = !r);
          return r || bi.prototype._containsPoint.call(this, n, !0);
        }
      });
      function Bf(n, r) {
        return new Ga(n, r);
      }
      var Si = ni.extend({
        /* @section
         * @aka GeoJSON options
         *
         * @option pointToLayer: Function = *
         * A `Function` defining how GeoJSON points spawn Leaflet layers. It is internally
         * called when data is added, passing the GeoJSON point feature and its `LatLng`.
         * The default is to spawn a default `Marker`:
         * ```js
         * function(geoJsonPoint, latlng) {
         * 	return L.marker(latlng);
         * }
         * ```
         *
         * @option style: Function = *
         * A `Function` defining the `Path options` for styling GeoJSON lines and polygons,
         * called internally when data is added.
         * The default value is to not override any defaults:
         * ```js
         * function (geoJsonFeature) {
         * 	return {}
         * }
         * ```
         *
         * @option onEachFeature: Function = *
         * A `Function` that will be called once for each created `Feature`, after it has
         * been created and styled. Useful for attaching events and popups to features.
         * The default is to do nothing with the newly created layers:
         * ```js
         * function (feature, layer) {}
         * ```
         *
         * @option filter: Function = *
         * A `Function` that will be used to decide whether to include a feature or not.
         * The default is to include all features:
         * ```js
         * function (geoJsonFeature) {
         * 	return true;
         * }
         * ```
         * Note: dynamically changing the `filter` option will have effect only on newly
         * added data. It will _not_ re-evaluate already included features.
         *
         * @option coordsToLatLng: Function = *
         * A `Function` that will be used for converting GeoJSON coordinates to `LatLng`s.
         * The default is the `coordsToLatLng` static method.
         *
         * @option markersInheritOptions: Boolean = false
         * Whether default Markers for "Point" type Features inherit from group options.
         */
        initialize: function(n, r) {
          R(this, r), this._layers = {}, n && this.addData(n);
        },
        // @method addData( <GeoJSON> data ): this
        // Adds a GeoJSON object to the layer.
        addData: function(n) {
          var r = Z(n) ? n : n.features, c, m, y;
          if (r) {
            for (c = 0, m = r.length; c < m; c++)
              y = r[c], (y.geometries || y.geometry || y.features || y.coordinates) && this.addData(y);
            return this;
          }
          var E = this.options;
          if (E.filter && !E.filter(n))
            return this;
          var B = an(n, E);
          return B ? (B.feature = Bo(n), B.defaultOptions = B.options, this.resetStyle(B), E.onEachFeature && E.onEachFeature(n, B), this.addLayer(B)) : this;
        },
        // @method resetStyle( <Path> layer? ): this
        // Resets the given vector layer's style to the original GeoJSON style, useful for resetting style after hover events.
        // If `layer` is omitted, the style of all features in the current layer is reset.
        resetStyle: function(n) {
          return n === void 0 ? this.eachLayer(this.resetStyle, this) : (n.options = d({}, n.defaultOptions), this._setLayerStyle(n, this.options.style), this);
        },
        // @method setStyle( <Function> style ): this
        // Changes styles of GeoJSON vector layers with the given style function.
        setStyle: function(n) {
          return this.eachLayer(function(r) {
            this._setLayerStyle(r, n);
          }, this);
        },
        _setLayerStyle: function(n, r) {
          n.setStyle && (typeof r == "function" && (r = r(n.feature)), n.setStyle(r));
        }
      });
      function an(n, r) {
        var c = n.type === "Feature" ? n.geometry : n, m = c ? c.coordinates : null, y = [], E = r && r.pointToLayer, B = r && r.coordsToLatLng || Oo, G, K, ut, St;
        if (!m && !c)
          return null;
        switch (c.type) {
          case "Point":
            return G = B(m), Ya(E, n, G, r);
          case "MultiPoint":
            for (ut = 0, St = m.length; ut < St; ut++)
              G = B(m[ut]), y.push(Ya(E, n, G, r));
            return new ni(y);
          case "LineString":
          case "MultiLineString":
            return K = qr(m, c.type === "LineString" ? 0 : 1, B), new bi(K, r);
          case "Polygon":
          case "MultiPolygon":
            return K = qr(m, c.type === "Polygon" ? 1 : 2, B), new Ga(K, r);
          case "GeometryCollection":
            for (ut = 0, St = c.geometries.length; ut < St; ut++) {
              var Mt = an({
                geometry: c.geometries[ut],
                type: "Feature",
                properties: n.properties
              }, r);
              Mt && y.push(Mt);
            }
            return new ni(y);
          case "FeatureCollection":
            for (ut = 0, St = c.features.length; ut < St; ut++) {
              var Ut = an(c.features[ut], r);
              Ut && y.push(Ut);
            }
            return new ni(y);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function Ya(n, r, c, m) {
        return n ? n(r, c) : new $r(c, m && m.markersInheritOptions && m);
      }
      function Oo(n) {
        return new at(n[1], n[0], n[2]);
      }
      function qr(n, r, c) {
        for (var m = [], y = 0, E = n.length, B; y < E; y++)
          B = r ? qr(n[y], r - 1, c) : (c || Oo)(n[y]), m.push(B);
        return m;
      }
      function Lo(n, r) {
        return n = mt(n), n.alt !== void 0 ? [z(n.lng, r), z(n.lat, r), z(n.alt, r)] : [z(n.lng, r), z(n.lat, r)];
      }
      function Gr(n, r, c, m) {
        for (var y = [], E = 0, B = n.length; E < B; E++)
          y.push(r ? Gr(n[E], Rn(n[E]) ? 0 : r - 1, c, m) : Lo(n[E], m));
        return !r && c && y.length > 0 && y.push(y[0].slice()), y;
      }
      function ki(n, r) {
        return n.feature ? d({}, n.feature, { geometry: r }) : Bo(r);
      }
      function Bo(n) {
        return n.type === "Feature" || n.type === "FeatureCollection" ? n : {
          type: "Feature",
          properties: {},
          geometry: n
        };
      }
      var Ni = {
        toGeoJSON: function(n) {
          return ki(this, {
            type: "Point",
            coordinates: Lo(this.getLatLng(), n)
          });
        }
      };
      $r.include(Ni), Ao.include(Ni), qa.include(Ni), bi.include({
        toGeoJSON: function(n) {
          var r = !Rn(this._latlngs), c = Gr(this._latlngs, r ? 1 : 0, !1, n);
          return ki(this, {
            type: (r ? "Multi" : "") + "LineString",
            coordinates: c
          });
        }
      }), Ga.include({
        toGeoJSON: function(n) {
          var r = !Rn(this._latlngs), c = r && !Rn(this._latlngs[0]), m = Gr(this._latlngs, c ? 2 : r ? 1 : 0, !0, n);
          return r || (m = [m]), ki(this, {
            type: (c ? "Multi" : "") + "Polygon",
            coordinates: m
          });
        }
      }), $a.include({
        toMultiPoint: function(n) {
          var r = [];
          return this.eachLayer(function(c) {
            r.push(c.toGeoJSON(n).geometry.coordinates);
          }), ki(this, {
            type: "MultiPoint",
            coordinates: r
          });
        },
        // @method toGeoJSON(precision?: Number|false): Object
        // Coordinates values are rounded with [`formatNum`](#util-formatnum) function with given `precision`.
        // Returns a [`GeoJSON`](https://en.wikipedia.org/wiki/GeoJSON) representation of the layer group (as a GeoJSON `FeatureCollection`, `GeometryCollection`, or `MultiPoint`).
        toGeoJSON: function(n) {
          var r = this.feature && this.feature.geometry && this.feature.geometry.type;
          if (r === "MultiPoint")
            return this.toMultiPoint(n);
          var c = r === "GeometryCollection", m = [];
          return this.eachLayer(function(y) {
            if (y.toGeoJSON) {
              var E = y.toGeoJSON(n);
              if (c)
                m.push(E.geometry);
              else {
                var B = Bo(E);
                B.type === "FeatureCollection" ? m.push.apply(m, B.features) : m.push(B);
              }
            }
          }), c ? ki(this, {
            geometries: m,
            type: "GeometryCollection"
          }) : {
            type: "FeatureCollection",
            features: m
          };
        }
      });
      function ko(n, r) {
        return new Si(n, r);
      }
      var Yr = ko, Ia = $n.extend({
        // @section
        // @aka ImageOverlay options
        options: {
          // @option opacity: Number = 1.0
          // The opacity of the image overlay.
          opacity: 1,
          // @option alt: String = ''
          // Text for the `alt` attribute of the image (useful for accessibility).
          alt: "",
          // @option interactive: Boolean = false
          // If `true`, the image overlay will emit [mouse events](#interactive-layer) when clicked or hovered.
          interactive: !1,
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the image.
          // If a String is provided, the image will have its crossOrigin attribute set to the String provided. This is needed if you want to access image pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1,
          // @option errorOverlayUrl: String = ''
          // URL to the overlay image to show in place of the overlay that failed to load.
          errorOverlayUrl: "",
          // @option zIndex: Number = 1
          // The explicit [zIndex](https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index) of the overlay layer.
          zIndex: 1,
          // @option className: String = ''
          // A custom class name to assign to the image. Empty by default.
          className: ""
        },
        initialize: function(n, r, c) {
          this._url = n, this._bounds = et(r), R(this, c);
        },
        onAdd: function() {
          this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (Nt(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
        },
        onRemove: function() {
          ce(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
        },
        // @method setOpacity(opacity: Number): this
        // Sets the opacity of the overlay.
        setOpacity: function(n) {
          return this.options.opacity = n, this._image && this._updateOpacity(), this;
        },
        setStyle: function(n) {
          return n.opacity && this.setOpacity(n.opacity), this;
        },
        // @method bringToFront(): this
        // Brings the layer to the top of all overlays.
        bringToFront: function() {
          return this._map && Qe(this._image), this;
        },
        // @method bringToBack(): this
        // Brings the layer to the bottom of all overlays.
        bringToBack: function() {
          return this._map && sa(this._image), this;
        },
        // @method setUrl(url: String): this
        // Changes the URL of the image.
        setUrl: function(n) {
          return this._url = n, this._image && (this._image.src = n), this;
        },
        // @method setBounds(bounds: LatLngBounds): this
        // Update the bounds that this ImageOverlay covers
        setBounds: function(n) {
          return this._bounds = et(n), this._map && this._reset(), this;
        },
        getEvents: function() {
          var n = {
            zoom: this._reset,
            viewreset: this._reset
          };
          return this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
        },
        // @method setZIndex(value: Number): this
        // Changes the [zIndex](#imageoverlay-zindex) of the image overlay.
        setZIndex: function(n) {
          return this.options.zIndex = n, this._updateZIndex(), this;
        },
        // @method getBounds(): LatLngBounds
        // Get the bounds that this ImageOverlay covers
        getBounds: function() {
          return this._bounds;
        },
        // @method getElement(): HTMLElement
        // Returns the instance of [`HTMLImageElement`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement)
        // used by this overlay.
        getElement: function() {
          return this._image;
        },
        _initImage: function() {
          var n = this._url.tagName === "IMG", r = this._image = n ? this._url : $t("img");
          if (Nt(r, "leaflet-image-layer"), this._zoomAnimated && Nt(r, "leaflet-zoom-animated"), this.options.className && Nt(r, this.options.className), r.onselectstart = x, r.onmousemove = x, r.onload = g(this.fire, this, "load"), r.onerror = g(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (r.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), n) {
            this._url = r.src;
            return;
          }
          r.src = this._url, r.alt = this.options.alt;
        },
        _animateZoom: function(n) {
          var r = this._map.getZoomScale(n.zoom), c = this._map._latLngBoundsToNewLayerBounds(this._bounds, n.zoom, n.center).min;
          yi(this._image, c, r);
        },
        _reset: function() {
          var n = this._image, r = new O(
            this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
            this._map.latLngToLayerPoint(this._bounds.getSouthEast())
          ), c = r.getSize();
          me(n, r.min), n.style.width = c.x + "px", n.style.height = c.y + "px";
        },
        _updateOpacity: function() {
          xe(this._image, this.options.opacity);
        },
        _updateZIndex: function() {
          this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex);
        },
        _overlayOnError: function() {
          this.fire("error");
          var n = this.options.errorOverlayUrl;
          n && this._url !== n && (this._url = n, this._image.src = n);
        },
        // @method getCenter(): LatLng
        // Returns the center of the ImageOverlay.
        getCenter: function() {
          return this._bounds.getCenter();
        }
      }), wu = function(n, r, c) {
        return new Ia(n, r, c);
      }, Di = Ia.extend({
        // @section
        // @aka VideoOverlay options
        options: {
          // @option autoplay: Boolean = true
          // Whether the video starts playing automatically when loaded.
          // On some browsers autoplay will only work with `muted: true`
          autoplay: !0,
          // @option loop: Boolean = true
          // Whether the video will loop back to the beginning when played.
          loop: !0,
          // @option keepAspectRatio: Boolean = true
          // Whether the video will save aspect ratio after the projection.
          // Relevant for supported browsers. See [browser compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
          keepAspectRatio: !0,
          // @option muted: Boolean = false
          // Whether the video starts on mute when loaded.
          muted: !1,
          // @option playsInline: Boolean = true
          // Mobile browsers will play the video right where it is instead of open it up in fullscreen mode.
          playsInline: !0
        },
        _initImage: function() {
          var n = this._url.tagName === "VIDEO", r = this._image = n ? this._url : $t("video");
          if (Nt(r, "leaflet-image-layer"), this._zoomAnimated && Nt(r, "leaflet-zoom-animated"), this.options.className && Nt(r, this.options.className), r.onselectstart = x, r.onmousemove = x, r.onloadeddata = g(this.fire, this, "load"), n) {
            for (var c = r.getElementsByTagName("source"), m = [], y = 0; y < c.length; y++)
              m.push(c[y].src);
            this._url = c.length > 0 ? m : [r.src];
            return;
          }
          Z(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(r.style, "objectFit") && (r.style.objectFit = "fill"), r.autoplay = !!this.options.autoplay, r.loop = !!this.options.loop, r.muted = !!this.options.muted, r.playsInline = !!this.options.playsInline;
          for (var E = 0; E < this._url.length; E++) {
            var B = $t("source");
            B.src = this._url[E], r.appendChild(B);
          }
        }
        // @method getElement(): HTMLVideoElement
        // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
        // used by this overlay.
      });
      function Va(n, r, c) {
        return new Di(n, r, c);
      }
      var No = Ia.extend({
        _initImage: function() {
          var n = this._image = this._url;
          Nt(n, "leaflet-image-layer"), this._zoomAnimated && Nt(n, "leaflet-zoom-animated"), this.options.className && Nt(n, this.options.className), n.onselectstart = x, n.onmousemove = x;
        }
        // @method getElement(): SVGElement
        // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
        // used by this overlay.
      });
      function Mu(n, r, c) {
        return new No(n, r, c);
      }
      var rn = $n.extend({
        // @section
        // @aka DivOverlay options
        options: {
          // @option interactive: Boolean = false
          // If true, the popup/tooltip will listen to the mouse events.
          interactive: !1,
          // @option offset: Point = Point(0, 0)
          // The offset of the overlay position.
          offset: [0, 0],
          // @option className: String = ''
          // A custom CSS class name to assign to the overlay.
          className: "",
          // @option pane: String = undefined
          // `Map pane` where the overlay will be added.
          pane: void 0,
          // @option content: String|HTMLElement|Function = ''
          // Sets the HTML content of the overlay while initializing. If a function is passed the source layer will be
          // passed to the function. The function should return a `String` or `HTMLElement` to be used in the overlay.
          content: ""
        },
        initialize: function(n, r) {
          n && (n instanceof at || Z(n)) ? (this._latlng = mt(n), R(this, r)) : (R(this, n), this._source = r), this.options.content && (this._content = this.options.content);
        },
        // @method openOn(map: Map): this
        // Adds the overlay to the map.
        // Alternative to `map.openPopup(popup)`/`.openTooltip(tooltip)`.
        openOn: function(n) {
          return n = arguments.length ? n : this._source._map, n.hasLayer(this) || n.addLayer(this), this;
        },
        // @method close(): this
        // Closes the overlay.
        // Alternative to `map.closePopup(popup)`/`.closeTooltip(tooltip)`
        // and `layer.closePopup()`/`.closeTooltip()`.
        close: function() {
          return this._map && this._map.removeLayer(this), this;
        },
        // @method toggle(layer?: Layer): this
        // Opens or closes the overlay bound to layer depending on its current state.
        // Argument may be omitted only for overlay bound to layer.
        // Alternative to `layer.togglePopup()`/`.toggleTooltip()`.
        toggle: function(n) {
          return this._map ? this.close() : (arguments.length ? this._source = n : n = this._source, this._prepareOpen(), this.openOn(n._map)), this;
        },
        onAdd: function(n) {
          this._zoomAnimated = n._zoomAnimated, this._container || this._initLayout(), n._fadeAnimated && xe(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), n._fadeAnimated && xe(this._container, 1), this.bringToFront(), this.options.interactive && (Nt(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
        },
        onRemove: function(n) {
          n._fadeAnimated ? (xe(this._container, 0), this._removeTimeout = setTimeout(g(ce, void 0, this._container), 200)) : ce(this._container), this.options.interactive && (Ce(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
        },
        // @namespace DivOverlay
        // @method getLatLng: LatLng
        // Returns the geographical point of the overlay.
        getLatLng: function() {
          return this._latlng;
        },
        // @method setLatLng(latlng: LatLng): this
        // Sets the geographical point where the overlay will open.
        setLatLng: function(n) {
          return this._latlng = mt(n), this._map && (this._updatePosition(), this._adjustPan()), this;
        },
        // @method getContent: String|HTMLElement
        // Returns the content of the overlay.
        getContent: function() {
          return this._content;
        },
        // @method setContent(htmlContent: String|HTMLElement|Function): this
        // Sets the HTML content of the overlay. If a function is passed the source layer will be passed to the function.
        // The function should return a `String` or `HTMLElement` to be used in the overlay.
        setContent: function(n) {
          return this._content = n, this.update(), this;
        },
        // @method getElement: String|HTMLElement
        // Returns the HTML container of the overlay.
        getElement: function() {
          return this._container;
        },
        // @method update: null
        // Updates the overlay content, layout and position. Useful for updating the overlay after something inside changed, e.g. image loaded.
        update: function() {
          this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
        },
        getEvents: function() {
          var n = {
            zoom: this._updatePosition,
            viewreset: this._updatePosition
          };
          return this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
        },
        // @method isOpen: Boolean
        // Returns `true` when the overlay is visible on the map.
        isOpen: function() {
          return !!this._map && this._map.hasLayer(this);
        },
        // @method bringToFront: this
        // Brings this overlay in front of other overlays (in the same map pane).
        bringToFront: function() {
          return this._map && Qe(this._container), this;
        },
        // @method bringToBack: this
        // Brings this overlay to the back of other overlays (in the same map pane).
        bringToBack: function() {
          return this._map && sa(this._container), this;
        },
        // prepare bound overlay to open: update latlng pos / content source (for FeatureGroup)
        _prepareOpen: function(n) {
          var r = this._source;
          if (!r._map)
            return !1;
          if (r instanceof ni) {
            r = null;
            var c = this._source._layers;
            for (var m in c)
              if (c[m]._map) {
                r = c[m];
                break;
              }
            if (!r)
              return !1;
            this._source = r;
          }
          if (!n)
            if (r.getCenter)
              n = r.getCenter();
            else if (r.getLatLng)
              n = r.getLatLng();
            else if (r.getBounds)
              n = r.getBounds().getCenter();
            else
              throw new Error("Unable to get source layer LatLng.");
          return this.setLatLng(n), this._map && this.update(), !0;
        },
        _updateContent: function() {
          if (this._content) {
            var n = this._contentNode, r = typeof this._content == "function" ? this._content(this._source || this) : this._content;
            if (typeof r == "string")
              n.innerHTML = r;
            else {
              for (; n.hasChildNodes(); )
                n.removeChild(n.firstChild);
              n.appendChild(r);
            }
            this.fire("contentupdate");
          }
        },
        _updatePosition: function() {
          if (this._map) {
            var n = this._map.latLngToLayerPoint(this._latlng), r = gt(this.options.offset), c = this._getAnchor();
            this._zoomAnimated ? me(this._container, n.add(c)) : r = r.add(n).add(c);
            var m = this._containerBottom = -r.y, y = this._containerLeft = -Math.round(this._containerWidth / 2) + r.x;
            this._container.style.bottom = m + "px", this._container.style.left = y + "px";
          }
        },
        _getAnchor: function() {
          return [0, 0];
        }
      });
      It.include({
        _initOverlay: function(n, r, c, m) {
          var y = r;
          return y instanceof n || (y = new n(m).setContent(r)), c && y.setLatLng(c), y;
        }
      }), $n.include({
        _initOverlay: function(n, r, c, m) {
          var y = c;
          return y instanceof n ? (R(y, m), y._source = this) : (y = r && !m ? r : new n(m, this), y.setContent(c)), y;
        }
      });
      var Ir = rn.extend({
        // @section
        // @aka Popup options
        options: {
          // @option pane: String = 'popupPane'
          // `Map pane` where the popup will be added.
          pane: "popupPane",
          // @option offset: Point = Point(0, 7)
          // The offset of the popup position.
          offset: [0, 7],
          // @option maxWidth: Number = 300
          // Max width of the popup, in pixels.
          maxWidth: 300,
          // @option minWidth: Number = 50
          // Min width of the popup, in pixels.
          minWidth: 50,
          // @option maxHeight: Number = null
          // If set, creates a scrollable container of the given height
          // inside a popup if its content exceeds it.
          // The scrollable container can be styled using the
          // `leaflet-popup-scrolled` CSS class selector.
          maxHeight: null,
          // @option autoPan: Boolean = true
          // Set it to `false` if you don't want the map to do panning animation
          // to fit the opened popup.
          autoPan: !0,
          // @option autoPanPaddingTopLeft: Point = null
          // The margin between the popup and the top left corner of the map
          // view after autopanning was performed.
          autoPanPaddingTopLeft: null,
          // @option autoPanPaddingBottomRight: Point = null
          // The margin between the popup and the bottom right corner of the map
          // view after autopanning was performed.
          autoPanPaddingBottomRight: null,
          // @option autoPanPadding: Point = Point(5, 5)
          // Equivalent of setting both top left and bottom right autopan padding to the same value.
          autoPanPadding: [5, 5],
          // @option keepInView: Boolean = false
          // Set it to `true` if you want to prevent users from panning the popup
          // off of the screen while it is open.
          keepInView: !1,
          // @option closeButton: Boolean = true
          // Controls the presence of a close button in the popup.
          closeButton: !0,
          // @option autoClose: Boolean = true
          // Set it to `false` if you want to override the default behavior of
          // the popup closing when another popup is opened.
          autoClose: !0,
          // @option closeOnEscapeKey: Boolean = true
          // Set it to `false` if you want to override the default behavior of
          // the ESC key for closing of the popup.
          closeOnEscapeKey: !0,
          // @option closeOnClick: Boolean = *
          // Set it if you want to override the default behavior of the popup closing when user clicks
          // on the map. Defaults to the map's [`closePopupOnClick`](#map-closepopuponclick) option.
          // @option className: String = ''
          // A custom CSS class name to assign to the popup.
          className: ""
        },
        // @namespace Popup
        // @method openOn(map: Map): this
        // Alternative to `map.openPopup(popup)`.
        // Adds the popup to the map and closes the previous one.
        openOn: function(n) {
          return n = arguments.length ? n : this._source._map, !n.hasLayer(this) && n._popup && n._popup.options.autoClose && n.removeLayer(n._popup), n._popup = this, rn.prototype.openOn.call(this, n);
        },
        onAdd: function(n) {
          rn.prototype.onAdd.call(this, n), n.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof ai || this._source.on("preclick", jn));
        },
        onRemove: function(n) {
          rn.prototype.onRemove.call(this, n), n.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof ai || this._source.off("preclick", jn));
        },
        getEvents: function() {
          var n = rn.prototype.getEvents.call(this);
          return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (n.preclick = this.close), this.options.keepInView && (n.moveend = this._adjustPan), n;
        },
        _initLayout: function() {
          var n = "leaflet-popup", r = this._container = $t(
            "div",
            n + " " + (this.options.className || "") + " leaflet-zoom-animated"
          ), c = this._wrapper = $t("div", n + "-content-wrapper", r);
          if (this._contentNode = $t("div", n + "-content", c), ua(r), ti(this._contentNode), Bt(r, "contextmenu", jn), this._tipContainer = $t("div", n + "-tip-container", r), this._tip = $t("div", n + "-tip", this._tipContainer), this.options.closeButton) {
            var m = this._closeButton = $t("a", n + "-close-button", r);
            m.setAttribute("role", "button"), m.setAttribute("aria-label", "Close popup"), m.href = "#close", m.innerHTML = '<span aria-hidden="true">&#215;</span>', Bt(m, "click", function(y) {
              Oe(y), this.close();
            }, this);
          }
        },
        _updateLayout: function() {
          var n = this._contentNode, r = n.style;
          r.width = "", r.whiteSpace = "nowrap";
          var c = n.offsetWidth;
          c = Math.min(c, this.options.maxWidth), c = Math.max(c, this.options.minWidth), r.width = c + 1 + "px", r.whiteSpace = "", r.height = "";
          var m = n.offsetHeight, y = this.options.maxHeight, E = "leaflet-popup-scrolled";
          y && m > y ? (r.height = y + "px", Nt(n, E)) : Ce(n, E), this._containerWidth = this._container.offsetWidth;
        },
        _animateZoom: function(n) {
          var r = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center), c = this._getAnchor();
          me(this._container, r.add(c));
        },
        _adjustPan: function() {
          if (this.options.autoPan) {
            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
              this._autopanning = !1;
              return;
            }
            var n = this._map, r = parseInt(Ar(this._container, "marginBottom"), 10) || 0, c = this._container.offsetHeight + r, m = this._containerWidth, y = new J(this._containerLeft, -c - this._containerBottom);
            y._add(Oi(this._container));
            var E = n.layerPointToContainerPoint(y), B = gt(this.options.autoPanPadding), G = gt(this.options.autoPanPaddingTopLeft || B), K = gt(this.options.autoPanPaddingBottomRight || B), ut = n.getSize(), St = 0, Mt = 0;
            E.x + m + K.x > ut.x && (St = E.x + m - ut.x + K.x), E.x - St - G.x < 0 && (St = E.x - G.x), E.y + c + K.y > ut.y && (Mt = E.y + c - ut.y + K.y), E.y - Mt - G.y < 0 && (Mt = E.y - G.y), (St || Mt) && (this.options.keepInView && (this._autopanning = !0), n.fire("autopanstart").panBy([St, Mt]));
          }
        },
        _getAnchor: function() {
          return gt(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
        }
      }), Ru = function(n, r) {
        return new Ir(n, r);
      };
      It.mergeOptions({
        closePopupOnClick: !0
      }), It.include({
        // @method openPopup(popup: Popup): this
        // Opens the specified popup while closing the previously opened (to make sure only one is opened at one time for usability).
        // @alternative
        // @method openPopup(content: String|HTMLElement, latlng: LatLng, options?: Popup options): this
        // Creates a popup with the specified content and options and opens it in the given point on a map.
        openPopup: function(n, r, c) {
          return this._initOverlay(Ir, n, r, c).openOn(this), this;
        },
        // @method closePopup(popup?: Popup): this
        // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
        closePopup: function(n) {
          return n = arguments.length ? n : this._popup, n && n.close(), this;
        }
      }), $n.include({
        // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
        // Binds a popup to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindPopup: function(n, r) {
          return this._popup = this._initOverlay(Ir, this._popup, n, r), this._popupHandlersAdded || (this.on({
            click: this._openPopup,
            keypress: this._onKeyPress,
            remove: this.closePopup,
            move: this._movePopup
          }), this._popupHandlersAdded = !0), this;
        },
        // @method unbindPopup(): this
        // Removes the popup previously bound with `bindPopup`.
        unbindPopup: function() {
          return this._popup && (this.off({
            click: this._openPopup,
            keypress: this._onKeyPress,
            remove: this.closePopup,
            move: this._movePopup
          }), this._popupHandlersAdded = !1, this._popup = null), this;
        },
        // @method openPopup(latlng?: LatLng): this
        // Opens the bound popup at the specified `latlng` or at the default popup anchor if no `latlng` is passed.
        openPopup: function(n) {
          return this._popup && (this instanceof ni || (this._popup._source = this), this._popup._prepareOpen(n || this._latlng) && this._popup.openOn(this._map)), this;
        },
        // @method closePopup(): this
        // Closes the popup bound to this layer if it is open.
        closePopup: function() {
          return this._popup && this._popup.close(), this;
        },
        // @method togglePopup(): this
        // Opens or closes the popup bound to this layer depending on its current state.
        togglePopup: function() {
          return this._popup && this._popup.toggle(this), this;
        },
        // @method isPopupOpen(): boolean
        // Returns `true` if the popup bound to this layer is currently open.
        isPopupOpen: function() {
          return this._popup ? this._popup.isOpen() : !1;
        },
        // @method setPopupContent(content: String|HTMLElement|Popup): this
        // Sets the content of the popup bound to this layer.
        setPopupContent: function(n) {
          return this._popup && this._popup.setContent(n), this;
        },
        // @method getPopup(): Popup
        // Returns the popup bound to this layer.
        getPopup: function() {
          return this._popup;
        },
        _openPopup: function(n) {
          if (!(!this._popup || !this._map)) {
            Li(n);
            var r = n.layer || n.target;
            if (this._popup._source === r && !(r instanceof ai)) {
              this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(n.latlng);
              return;
            }
            this._popup._source = r, this.openPopup(n.latlng);
          }
        },
        _movePopup: function(n) {
          this._popup.setLatLng(n.latlng);
        },
        _onKeyPress: function(n) {
          n.originalEvent.keyCode === 13 && this._openPopup(n);
        }
      });
      var Vr = rn.extend({
        // @section
        // @aka Tooltip options
        options: {
          // @option pane: String = 'tooltipPane'
          // `Map pane` where the tooltip will be added.
          pane: "tooltipPane",
          // @option offset: Point = Point(0, 0)
          // Optional offset of the tooltip position.
          offset: [0, 0],
          // @option direction: String = 'auto'
          // Direction where to open the tooltip. Possible values are: `right`, `left`,
          // `top`, `bottom`, `center`, `auto`.
          // `auto` will dynamically switch between `right` and `left` according to the tooltip
          // position on the map.
          direction: "auto",
          // @option permanent: Boolean = false
          // Whether to open the tooltip permanently or only on mouseover.
          permanent: !1,
          // @option sticky: Boolean = false
          // If true, the tooltip will follow the mouse instead of being fixed at the feature center.
          sticky: !1,
          // @option opacity: Number = 0.9
          // Tooltip container opacity.
          opacity: 0.9
        },
        onAdd: function(n) {
          rn.prototype.onAdd.call(this, n), this.setOpacity(this.options.opacity), n.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
        },
        onRemove: function(n) {
          rn.prototype.onRemove.call(this, n), n.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
        },
        getEvents: function() {
          var n = rn.prototype.getEvents.call(this);
          return this.options.permanent || (n.preclick = this.close), n;
        },
        _initLayout: function() {
          var n = "leaflet-tooltip", r = n + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
          this._contentNode = this._container = $t("div", r), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + b(this));
        },
        _updateLayout: function() {
        },
        _adjustPan: function() {
        },
        _setPosition: function(n) {
          var r, c, m = this._map, y = this._container, E = m.latLngToContainerPoint(m.getCenter()), B = m.layerPointToContainerPoint(n), G = this.options.direction, K = y.offsetWidth, ut = y.offsetHeight, St = gt(this.options.offset), Mt = this._getAnchor();
          G === "top" ? (r = K / 2, c = ut) : G === "bottom" ? (r = K / 2, c = 0) : G === "center" ? (r = K / 2, c = ut / 2) : G === "right" ? (r = 0, c = ut / 2) : G === "left" ? (r = K, c = ut / 2) : B.x < E.x ? (G = "right", r = 0, c = ut / 2) : (G = "left", r = K + (St.x + Mt.x) * 2, c = ut / 2), n = n.subtract(gt(r, c, !0)).add(St).add(Mt), Ce(y, "leaflet-tooltip-right"), Ce(y, "leaflet-tooltip-left"), Ce(y, "leaflet-tooltip-top"), Ce(y, "leaflet-tooltip-bottom"), Nt(y, "leaflet-tooltip-" + G), me(y, n);
        },
        _updatePosition: function() {
          var n = this._map.latLngToLayerPoint(this._latlng);
          this._setPosition(n);
        },
        setOpacity: function(n) {
          this.options.opacity = n, this._container && xe(this._container, n);
        },
        _animateZoom: function(n) {
          var r = this._map._latLngToNewLayerPoint(this._latlng, n.zoom, n.center);
          this._setPosition(r);
        },
        _getAnchor: function() {
          return gt(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
        }
      }), kf = function(n, r) {
        return new Vr(n, r);
      };
      It.include({
        // @method openTooltip(tooltip: Tooltip): this
        // Opens the specified tooltip.
        // @alternative
        // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
        // Creates a tooltip with the specified content and options and open it.
        openTooltip: function(n, r, c) {
          return this._initOverlay(Vr, n, r, c).openOn(this), this;
        },
        // @method closeTooltip(tooltip: Tooltip): this
        // Closes the tooltip given as parameter.
        closeTooltip: function(n) {
          return n.close(), this;
        }
      }), $n.include({
        // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
        // Binds a tooltip to the layer with the passed `content` and sets up the
        // necessary event listeners. If a `Function` is passed it will receive
        // the layer as the first argument and should return a `String` or `HTMLElement`.
        bindTooltip: function(n, r) {
          return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(Vr, this._tooltip, n, r), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
        },
        // @method unbindTooltip(): this
        // Removes the tooltip previously bound with `bindTooltip`.
        unbindTooltip: function() {
          return this._tooltip && (this._initTooltipInteractions(!0), this.closeTooltip(), this._tooltip = null), this;
        },
        _initTooltipInteractions: function(n) {
          if (!(!n && this._tooltipHandlersAdded)) {
            var r = n ? "off" : "on", c = {
              remove: this.closeTooltip,
              move: this._moveTooltip
            };
            this._tooltip.options.permanent ? c.add = this._openTooltip : (c.mouseover = this._openTooltip, c.mouseout = this.closeTooltip, c.click = this._openTooltip, this._map ? this._addFocusListeners() : c.add = this._addFocusListeners), this._tooltip.options.sticky && (c.mousemove = this._moveTooltip), this[r](c), this._tooltipHandlersAdded = !n;
          }
        },
        // @method openTooltip(latlng?: LatLng): this
        // Opens the bound tooltip at the specified `latlng` or at the default tooltip anchor if no `latlng` is passed.
        openTooltip: function(n) {
          return this._tooltip && (this instanceof ni || (this._tooltip._source = this), this._tooltip._prepareOpen(n) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
        },
        // @method closeTooltip(): this
        // Closes the tooltip bound to this layer if it is open.
        closeTooltip: function() {
          if (this._tooltip)
            return this._tooltip.close();
        },
        // @method toggleTooltip(): this
        // Opens or closes the tooltip bound to this layer depending on its current state.
        toggleTooltip: function() {
          return this._tooltip && this._tooltip.toggle(this), this;
        },
        // @method isTooltipOpen(): boolean
        // Returns `true` if the tooltip bound to this layer is currently open.
        isTooltipOpen: function() {
          return this._tooltip.isOpen();
        },
        // @method setTooltipContent(content: String|HTMLElement|Tooltip): this
        // Sets the content of the tooltip bound to this layer.
        setTooltipContent: function(n) {
          return this._tooltip && this._tooltip.setContent(n), this;
        },
        // @method getTooltip(): Tooltip
        // Returns the tooltip bound to this layer.
        getTooltip: function() {
          return this._tooltip;
        },
        _addFocusListeners: function() {
          this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
        },
        _addFocusListenersOnLayer: function(n) {
          var r = typeof n.getElement == "function" && n.getElement();
          r && (Bt(r, "focus", function() {
            this._tooltip._source = n, this.openTooltip();
          }, this), Bt(r, "blur", this.closeTooltip, this));
        },
        _setAriaDescribedByOnLayer: function(n) {
          var r = typeof n.getElement == "function" && n.getElement();
          r && r.setAttribute("aria-describedby", this._tooltip._container.id);
        },
        _openTooltip: function(n) {
          if (!(!this._tooltip || !this._map)) {
            if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
              this._openOnceFlag = !0;
              var r = this;
              this._map.once("moveend", function() {
                r._openOnceFlag = !1, r._openTooltip(n);
              });
              return;
            }
            this._tooltip._source = n.layer || n.target, this.openTooltip(this._tooltip.options.sticky ? n.latlng : void 0);
          }
        },
        _moveTooltip: function(n) {
          var r = n.latlng, c, m;
          this._tooltip.options.sticky && n.originalEvent && (c = this._map.mouseEventToContainerPoint(n.originalEvent), m = this._map.containerPointToLayerPoint(c), r = this._map.layerPointToLatLng(m)), this._tooltip.setLatLng(r);
        }
      });
      var zu = ii.extend({
        options: {
          // @section
          // @aka DivIcon options
          iconSize: [12, 12],
          // also can be set through CSS
          // iconAnchor: (Point),
          // popupAnchor: (Point),
          // @option html: String|HTMLElement = ''
          // Custom HTML code to put inside the div element, empty by default. Alternatively,
          // an instance of `HTMLElement`.
          html: !1,
          // @option bgPos: Point = [0, 0]
          // Optional relative position of the background, in pixels
          bgPos: null,
          className: "leaflet-div-icon"
        },
        createIcon: function(n) {
          var r = n && n.tagName === "DIV" ? n : document.createElement("div"), c = this.options;
          if (c.html instanceof Element ? (wn(r), r.appendChild(c.html)) : r.innerHTML = c.html !== !1 ? c.html : "", c.bgPos) {
            var m = gt(c.bgPos);
            r.style.backgroundPosition = -m.x + "px " + -m.y + "px";
          }
          return this._setIconStyles(r, "icon"), r;
        },
        createShadow: function() {
          return null;
        }
      });
      function Nf(n) {
        return new zu(n);
      }
      ii.Default = Zr;
      var Xa = $n.extend({
        // @section
        // @aka GridLayer options
        options: {
          // @option tileSize: Number|Point = 256
          // Width and height of tiles in the grid. Use a number if width and height are equal, or `L.point(width, height)` otherwise.
          tileSize: 256,
          // @option opacity: Number = 1.0
          // Opacity of the tiles. Can be used in the `createTile()` function.
          opacity: 1,
          // @option updateWhenIdle: Boolean = (depends)
          // Load new tiles only when panning ends.
          // `true` by default on mobile browsers, in order to avoid too many requests and keep smooth navigation.
          // `false` otherwise in order to display new tiles _during_ panning, since it is easy to pan outside the
          // [`keepBuffer`](#gridlayer-keepbuffer) option in desktop browsers.
          updateWhenIdle: wt.mobile,
          // @option updateWhenZooming: Boolean = true
          // By default, a smooth zoom animation (during a [touch zoom](#map-touchzoom) or a [`flyTo()`](#map-flyto)) will update grid layers every integer zoom level. Setting this option to `false` will update the grid layer only when the smooth animation ends.
          updateWhenZooming: !0,
          // @option updateInterval: Number = 200
          // Tiles will not update more than once every `updateInterval` milliseconds when panning.
          updateInterval: 200,
          // @option zIndex: Number = 1
          // The explicit zIndex of the tile layer.
          zIndex: 1,
          // @option bounds: LatLngBounds = undefined
          // If set, tiles will only be loaded inside the set `LatLngBounds`.
          bounds: null,
          // @option minZoom: Number = 0
          // The minimum zoom level down to which this layer will be displayed (inclusive).
          minZoom: 0,
          // @option maxZoom: Number = undefined
          // The maximum zoom level up to which this layer will be displayed (inclusive).
          maxZoom: void 0,
          // @option maxNativeZoom: Number = undefined
          // Maximum zoom number the tile source has available. If it is specified,
          // the tiles on all zoom levels higher than `maxNativeZoom` will be loaded
          // from `maxNativeZoom` level and auto-scaled.
          maxNativeZoom: void 0,
          // @option minNativeZoom: Number = undefined
          // Minimum zoom number the tile source has available. If it is specified,
          // the tiles on all zoom levels lower than `minNativeZoom` will be loaded
          // from `minNativeZoom` level and auto-scaled.
          minNativeZoom: void 0,
          // @option noWrap: Boolean = false
          // Whether the layer is wrapped around the antimeridian. If `true`, the
          // GridLayer will only be displayed once at low zoom levels. Has no
          // effect when the [map CRS](#map-crs) doesn't wrap around. Can be used
          // in combination with [`bounds`](#gridlayer-bounds) to prevent requesting
          // tiles outside the CRS limits.
          noWrap: !1,
          // @option pane: String = 'tilePane'
          // `Map pane` where the grid layer will be added.
          pane: "tilePane",
          // @option className: String = ''
          // A custom class name to assign to the tile layer. Empty by default.
          className: "",
          // @option keepBuffer: Number = 2
          // When panning the map, keep this many rows and columns of tiles before unloading them.
          keepBuffer: 2
        },
        initialize: function(n) {
          R(this, n);
        },
        onAdd: function() {
          this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
        },
        beforeAdd: function(n) {
          n._addZoomLimit(this);
        },
        onRemove: function(n) {
          this._removeAllTiles(), ce(this._container), n._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
        },
        // @method bringToFront: this
        // Brings the tile layer to the top of all tile layers.
        bringToFront: function() {
          return this._map && (Qe(this._container), this._setAutoZIndex(Math.max)), this;
        },
        // @method bringToBack: this
        // Brings the tile layer to the bottom of all tile layers.
        bringToBack: function() {
          return this._map && (sa(this._container), this._setAutoZIndex(Math.min)), this;
        },
        // @method getContainer: HTMLElement
        // Returns the HTML element that contains the tiles for this layer.
        getContainer: function() {
          return this._container;
        },
        // @method setOpacity(opacity: Number): this
        // Changes the [opacity](#gridlayer-opacity) of the grid layer.
        setOpacity: function(n) {
          return this.options.opacity = n, this._updateOpacity(), this;
        },
        // @method setZIndex(zIndex: Number): this
        // Changes the [zIndex](#gridlayer-zindex) of the grid layer.
        setZIndex: function(n) {
          return this.options.zIndex = n, this._updateZIndex(), this;
        },
        // @method isLoading: Boolean
        // Returns `true` if any tile in the grid layer has not finished loading.
        isLoading: function() {
          return this._loading;
        },
        // @method redraw: this
        // Causes the layer to clear all the tiles and request them again.
        redraw: function() {
          if (this._map) {
            this._removeAllTiles();
            var n = this._clampZoom(this._map.getZoom());
            n !== this._tileZoom && (this._tileZoom = n, this._updateLevels()), this._update();
          }
          return this;
        },
        getEvents: function() {
          var n = {
            viewprereset: this._invalidateAll,
            viewreset: this._resetView,
            zoom: this._resetView,
            moveend: this._onMoveEnd
          };
          return this.options.updateWhenIdle || (this._onMove || (this._onMove = S(this._onMoveEnd, this.options.updateInterval, this)), n.move = this._onMove), this._zoomAnimated && (n.zoomanim = this._animateZoom), n;
        },
        // @section Extension methods
        // Layers extending `GridLayer` shall reimplement the following method.
        // @method createTile(coords: Object, done?: Function): HTMLElement
        // Called only internally, must be overridden by classes extending `GridLayer`.
        // Returns the `HTMLElement` corresponding to the given `coords`. If the `done` callback
        // is specified, it must be called when the tile has finished loading and drawing.
        createTile: function() {
          return document.createElement("div");
        },
        // @section
        // @method getTileSize: Point
        // Normalizes the [tileSize option](#gridlayer-tilesize) into a point. Used by the `createTile()` method.
        getTileSize: function() {
          var n = this.options.tileSize;
          return n instanceof J ? n : new J(n, n);
        },
        _updateZIndex: function() {
          this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
        },
        _setAutoZIndex: function(n) {
          for (var r = this.getPane().children, c = -n(-1 / 0, 1 / 0), m = 0, y = r.length, E; m < y; m++)
            E = r[m].style.zIndex, r[m] !== this._container && E && (c = n(c, +E));
          isFinite(c) && (this.options.zIndex = c + n(-1, 1), this._updateZIndex());
        },
        _updateOpacity: function() {
          if (this._map && !wt.ielt9) {
            xe(this._container, this.options.opacity);
            var n = +/* @__PURE__ */ new Date(), r = !1, c = !1;
            for (var m in this._tiles) {
              var y = this._tiles[m];
              if (!(!y.current || !y.loaded)) {
                var E = Math.min(1, (n - y.loaded) / 200);
                xe(y.el, E), E < 1 ? r = !0 : (y.active ? c = !0 : this._onOpaqueTile(y), y.active = !0);
              }
            }
            c && !this._noPrune && this._pruneTiles(), r && (ht(this._fadeFrame), this._fadeFrame = tt(this._updateOpacity, this));
          }
        },
        _onOpaqueTile: x,
        _initContainer: function() {
          this._container || (this._container = $t("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
        },
        _updateLevels: function() {
          var n = this._tileZoom, r = this.options.maxZoom;
          if (n !== void 0) {
            for (var c in this._levels)
              c = Number(c), this._levels[c].el.children.length || c === n ? (this._levels[c].el.style.zIndex = r - Math.abs(n - c), this._onUpdateLevel(c)) : (ce(this._levels[c].el), this._removeTilesAtZoom(c), this._onRemoveLevel(c), delete this._levels[c]);
            var m = this._levels[n], y = this._map;
            return m || (m = this._levels[n] = {}, m.el = $t("div", "leaflet-tile-container leaflet-zoom-animated", this._container), m.el.style.zIndex = r, m.origin = y.project(y.unproject(y.getPixelOrigin()), n).round(), m.zoom = n, this._setZoomTransform(m, y.getCenter(), y.getZoom()), x(m.el.offsetWidth), this._onCreateLevel(m)), this._level = m, m;
          }
        },
        _onUpdateLevel: x,
        _onRemoveLevel: x,
        _onCreateLevel: x,
        _pruneTiles: function() {
          if (this._map) {
            var n, r, c = this._map.getZoom();
            if (c > this.options.maxZoom || c < this.options.minZoom) {
              this._removeAllTiles();
              return;
            }
            for (n in this._tiles)
              r = this._tiles[n], r.retain = r.current;
            for (n in this._tiles)
              if (r = this._tiles[n], r.current && !r.active) {
                var m = r.coords;
                this._retainParent(m.x, m.y, m.z, m.z - 5) || this._retainChildren(m.x, m.y, m.z, m.z + 2);
              }
            for (n in this._tiles)
              this._tiles[n].retain || this._removeTile(n);
          }
        },
        _removeTilesAtZoom: function(n) {
          for (var r in this._tiles)
            this._tiles[r].coords.z === n && this._removeTile(r);
        },
        _removeAllTiles: function() {
          for (var n in this._tiles)
            this._removeTile(n);
        },
        _invalidateAll: function() {
          for (var n in this._levels)
            ce(this._levels[n].el), this._onRemoveLevel(Number(n)), delete this._levels[n];
          this._removeAllTiles(), this._tileZoom = void 0;
        },
        _retainParent: function(n, r, c, m) {
          var y = Math.floor(n / 2), E = Math.floor(r / 2), B = c - 1, G = new J(+y, +E);
          G.z = +B;
          var K = this._tileCoordsToKey(G), ut = this._tiles[K];
          return ut && ut.active ? (ut.retain = !0, !0) : (ut && ut.loaded && (ut.retain = !0), B > m ? this._retainParent(y, E, B, m) : !1);
        },
        _retainChildren: function(n, r, c, m) {
          for (var y = 2 * n; y < 2 * n + 2; y++)
            for (var E = 2 * r; E < 2 * r + 2; E++) {
              var B = new J(y, E);
              B.z = c + 1;
              var G = this._tileCoordsToKey(B), K = this._tiles[G];
              if (K && K.active) {
                K.retain = !0;
                continue;
              } else K && K.loaded && (K.retain = !0);
              c + 1 < m && this._retainChildren(y, E, c + 1, m);
            }
        },
        _resetView: function(n) {
          var r = n && (n.pinch || n.flyTo);
          this._setView(this._map.getCenter(), this._map.getZoom(), r, r);
        },
        _animateZoom: function(n) {
          this._setView(n.center, n.zoom, !0, n.noUpdate);
        },
        _clampZoom: function(n) {
          var r = this.options;
          return r.minNativeZoom !== void 0 && n < r.minNativeZoom ? r.minNativeZoom : r.maxNativeZoom !== void 0 && r.maxNativeZoom < n ? r.maxNativeZoom : n;
        },
        _setView: function(n, r, c, m) {
          var y = Math.round(r);
          this.options.maxZoom !== void 0 && y > this.options.maxZoom || this.options.minZoom !== void 0 && y < this.options.minZoom ? y = void 0 : y = this._clampZoom(y);
          var E = this.options.updateWhenZooming && y !== this._tileZoom;
          (!m || E) && (this._tileZoom = y, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), y !== void 0 && this._update(n), c || this._pruneTiles(), this._noPrune = !!c), this._setZoomTransforms(n, r);
        },
        _setZoomTransforms: function(n, r) {
          for (var c in this._levels)
            this._setZoomTransform(this._levels[c], n, r);
        },
        _setZoomTransform: function(n, r, c) {
          var m = this._map.getZoomScale(c, n.zoom), y = n.origin.multiplyBy(m).subtract(this._map._getNewPixelOrigin(r, c)).round();
          wt.any3d ? yi(n.el, y, m) : me(n.el, y);
        },
        _resetGrid: function() {
          var n = this._map, r = n.options.crs, c = this._tileSize = this.getTileSize(), m = this._tileZoom, y = this._map.getPixelWorldBounds(this._tileZoom);
          y && (this._globalTileRange = this._pxBoundsToTileRange(y)), this._wrapX = r.wrapLng && !this.options.noWrap && [
            Math.floor(n.project([0, r.wrapLng[0]], m).x / c.x),
            Math.ceil(n.project([0, r.wrapLng[1]], m).x / c.y)
          ], this._wrapY = r.wrapLat && !this.options.noWrap && [
            Math.floor(n.project([r.wrapLat[0], 0], m).y / c.x),
            Math.ceil(n.project([r.wrapLat[1], 0], m).y / c.y)
          ];
        },
        _onMoveEnd: function() {
          !this._map || this._map._animatingZoom || this._update();
        },
        _getTiledPixelBounds: function(n) {
          var r = this._map, c = r._animatingZoom ? Math.max(r._animateToZoom, r.getZoom()) : r.getZoom(), m = r.getZoomScale(c, this._tileZoom), y = r.project(n, this._tileZoom).floor(), E = r.getSize().divideBy(m * 2);
          return new O(y.subtract(E), y.add(E));
        },
        // Private method to load tiles in the grid's active zoom level according to map bounds
        _update: function(n) {
          var r = this._map;
          if (r) {
            var c = this._clampZoom(r.getZoom());
            if (n === void 0 && (n = r.getCenter()), this._tileZoom !== void 0) {
              var m = this._getTiledPixelBounds(n), y = this._pxBoundsToTileRange(m), E = y.getCenter(), B = [], G = this.options.keepBuffer, K = new O(
                y.getBottomLeft().subtract([G, -G]),
                y.getTopRight().add([G, -G])
              );
              if (!(isFinite(y.min.x) && isFinite(y.min.y) && isFinite(y.max.x) && isFinite(y.max.y)))
                throw new Error("Attempted to load an infinite number of tiles");
              for (var ut in this._tiles) {
                var St = this._tiles[ut].coords;
                (St.z !== this._tileZoom || !K.contains(new J(St.x, St.y))) && (this._tiles[ut].current = !1);
              }
              if (Math.abs(c - this._tileZoom) > 1) {
                this._setView(n, c);
                return;
              }
              for (var Mt = y.min.y; Mt <= y.max.y; Mt++)
                for (var Ut = y.min.x; Ut <= y.max.x; Ut++) {
                  var Fe = new J(Ut, Mt);
                  if (Fe.z = this._tileZoom, !!this._isValidTile(Fe)) {
                    var Le = this._tiles[this._tileCoordsToKey(Fe)];
                    Le ? Le.current = !0 : B.push(Fe);
                  }
                }
              if (B.sort(function(Wt, Jt) {
                return Wt.distanceTo(E) - Jt.distanceTo(E);
              }), B.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                var xn = document.createDocumentFragment();
                for (Ut = 0; Ut < B.length; Ut++)
                  this._addTile(B[Ut], xn);
                this._level.el.appendChild(xn);
              }
            }
          }
        },
        _isValidTile: function(n) {
          var r = this._map.options.crs;
          if (!r.infinite) {
            var c = this._globalTileRange;
            if (!r.wrapLng && (n.x < c.min.x || n.x > c.max.x) || !r.wrapLat && (n.y < c.min.y || n.y > c.max.y))
              return !1;
          }
          if (!this.options.bounds)
            return !0;
          var m = this._tileCoordsToBounds(n);
          return et(this.options.bounds).overlaps(m);
        },
        _keyToBounds: function(n) {
          return this._tileCoordsToBounds(this._keyToTileCoords(n));
        },
        _tileCoordsToNwSe: function(n) {
          var r = this._map, c = this.getTileSize(), m = n.scaleBy(c), y = m.add(c), E = r.unproject(m, n.z), B = r.unproject(y, n.z);
          return [E, B];
        },
        // converts tile coordinates to its geographical bounds
        _tileCoordsToBounds: function(n) {
          var r = this._tileCoordsToNwSe(n), c = new $(r[0], r[1]);
          return this.options.noWrap || (c = this._map.wrapLatLngBounds(c)), c;
        },
        // converts tile coordinates to key for the tile cache
        _tileCoordsToKey: function(n) {
          return n.x + ":" + n.y + ":" + n.z;
        },
        // converts tile cache key to coordinates
        _keyToTileCoords: function(n) {
          var r = n.split(":"), c = new J(+r[0], +r[1]);
          return c.z = +r[2], c;
        },
        _removeTile: function(n) {
          var r = this._tiles[n];
          r && (ce(r.el), delete this._tiles[n], this.fire("tileunload", {
            tile: r.el,
            coords: this._keyToTileCoords(n)
          }));
        },
        _initTile: function(n) {
          Nt(n, "leaflet-tile");
          var r = this.getTileSize();
          n.style.width = r.x + "px", n.style.height = r.y + "px", n.onselectstart = x, n.onmousemove = x, wt.ielt9 && this.options.opacity < 1 && xe(n, this.options.opacity);
        },
        _addTile: function(n, r) {
          var c = this._getTilePos(n), m = this._tileCoordsToKey(n), y = this.createTile(this._wrapCoords(n), g(this._tileReady, this, n));
          this._initTile(y), this.createTile.length < 2 && tt(g(this._tileReady, this, n, null, y)), me(y, c), this._tiles[m] = {
            el: y,
            coords: n,
            current: !0
          }, r.appendChild(y), this.fire("tileloadstart", {
            tile: y,
            coords: n
          });
        },
        _tileReady: function(n, r, c) {
          r && this.fire("tileerror", {
            error: r,
            tile: c,
            coords: n
          });
          var m = this._tileCoordsToKey(n);
          c = this._tiles[m], c && (c.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (xe(c.el, 0), ht(this._fadeFrame), this._fadeFrame = tt(this._updateOpacity, this)) : (c.active = !0, this._pruneTiles()), r || (Nt(c.el, "leaflet-tile-loaded"), this.fire("tileload", {
            tile: c.el,
            coords: n
          })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), wt.ielt9 || !this._map._fadeAnimated ? tt(this._pruneTiles, this) : setTimeout(g(this._pruneTiles, this), 250)));
        },
        _getTilePos: function(n) {
          return n.scaleBy(this.getTileSize()).subtract(this._level.origin);
        },
        _wrapCoords: function(n) {
          var r = new J(
            this._wrapX ? T(n.x, this._wrapX) : n.x,
            this._wrapY ? T(n.y, this._wrapY) : n.y
          );
          return r.z = n.z, r;
        },
        _pxBoundsToTileRange: function(n) {
          var r = this.getTileSize();
          return new O(
            n.min.unscaleBy(r).floor(),
            n.max.unscaleBy(r).ceil().subtract([1, 1])
          );
        },
        _noTilesToLoad: function() {
          for (var n in this._tiles)
            if (!this._tiles[n].loaded)
              return !1;
          return !0;
        }
      });
      function Au(n) {
        return new Xa(n);
      }
      var Pi = Xa.extend({
        // @section
        // @aka TileLayer options
        options: {
          // @option minZoom: Number = 0
          // The minimum zoom level down to which this layer will be displayed (inclusive).
          minZoom: 0,
          // @option maxZoom: Number = 18
          // The maximum zoom level up to which this layer will be displayed (inclusive).
          maxZoom: 18,
          // @option subdomains: String|String[] = 'abc'
          // Subdomains of the tile service. Can be passed in the form of one string (where each letter is a subdomain name) or an array of strings.
          subdomains: "abc",
          // @option errorTileUrl: String = ''
          // URL to the tile image to show in place of the tile that failed to load.
          errorTileUrl: "",
          // @option zoomOffset: Number = 0
          // The zoom number used in tile URLs will be offset with this value.
          zoomOffset: 0,
          // @option tms: Boolean = false
          // If `true`, inverses Y axis numbering for tiles (turn this on for [TMS](https://en.wikipedia.org/wiki/Tile_Map_Service) services).
          tms: !1,
          // @option zoomReverse: Boolean = false
          // If set to true, the zoom number used in tile URLs will be reversed (`maxZoom - zoom` instead of `zoom`)
          zoomReverse: !1,
          // @option detectRetina: Boolean = false
          // If `true` and user is on a retina display, it will request four tiles of half the specified size and a bigger zoom level in place of one to utilize the high resolution.
          detectRetina: !1,
          // @option crossOrigin: Boolean|String = false
          // Whether the crossOrigin attribute will be added to the tiles.
          // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
          // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
          crossOrigin: !1,
          // @option referrerPolicy: Boolean|String = false
          // Whether the referrerPolicy attribute will be added to the tiles.
          // If a String is provided, all tiles will have their referrerPolicy attribute set to the String provided.
          // This may be needed if your map's rendering context has a strict default but your tile provider expects a valid referrer
          // (e.g. to validate an API token).
          // Refer to [HTMLImageElement.referrerPolicy](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/referrerPolicy) for valid String values.
          referrerPolicy: !1
        },
        initialize: function(n, r) {
          this._url = n, r = R(this, r), r.detectRetina && wt.retina && r.maxZoom > 0 ? (r.tileSize = Math.floor(r.tileSize / 2), r.zoomReverse ? (r.zoomOffset--, r.minZoom = Math.min(r.maxZoom, r.minZoom + 1)) : (r.zoomOffset++, r.maxZoom = Math.max(r.minZoom, r.maxZoom - 1)), r.minZoom = Math.max(0, r.minZoom)) : r.zoomReverse ? r.minZoom = Math.min(r.maxZoom, r.minZoom) : r.maxZoom = Math.max(r.minZoom, r.maxZoom), typeof r.subdomains == "string" && (r.subdomains = r.subdomains.split("")), this.on("tileunload", this._onTileRemove);
        },
        // @method setUrl(url: String, noRedraw?: Boolean): this
        // Updates the layer's URL template and redraws it (unless `noRedraw` is set to `true`).
        // If the URL does not change, the layer will not be redrawn unless
        // the noRedraw parameter is set to false.
        setUrl: function(n, r) {
          return this._url === n && r === void 0 && (r = !0), this._url = n, r || this.redraw(), this;
        },
        // @method createTile(coords: Object, done?: Function): HTMLElement
        // Called only internally, overrides GridLayer's [`createTile()`](#gridlayer-createtile)
        // to return an `<img>` HTML element with the appropriate image URL given `coords`. The `done`
        // callback is called when the tile has been loaded.
        createTile: function(n, r) {
          var c = document.createElement("img");
          return Bt(c, "load", g(this._tileOnLoad, this, r, c)), Bt(c, "error", g(this._tileOnError, this, r, c)), (this.options.crossOrigin || this.options.crossOrigin === "") && (c.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (c.referrerPolicy = this.options.referrerPolicy), c.alt = "", c.src = this.getTileUrl(n), c;
        },
        // @section Extension methods
        // @uninheritable
        // Layers extending `TileLayer` might reimplement the following method.
        // @method getTileUrl(coords: Object): String
        // Called only internally, returns the URL for a tile given its coordinates.
        // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
        getTileUrl: function(n) {
          var r = {
            r: wt.retina ? "@2x" : "",
            s: this._getSubdomain(n),
            x: n.x,
            y: n.y,
            z: this._getZoomForUrl()
          };
          if (this._map && !this._map.options.crs.infinite) {
            var c = this._globalTileRange.max.y - n.y;
            this.options.tms && (r.y = c), r["-y"] = c;
          }
          return W(this._url, d(r, this.options));
        },
        _tileOnLoad: function(n, r) {
          wt.ielt9 ? setTimeout(g(n, this, null, r), 0) : n(null, r);
        },
        _tileOnError: function(n, r, c) {
          var m = this.options.errorTileUrl;
          m && r.getAttribute("src") !== m && (r.src = m), n(c, r);
        },
        _onTileRemove: function(n) {
          n.tile.onload = null;
        },
        _getZoomForUrl: function() {
          var n = this._tileZoom, r = this.options.maxZoom, c = this.options.zoomReverse, m = this.options.zoomOffset;
          return c && (n = r - n), n + m;
        },
        _getSubdomain: function(n) {
          var r = Math.abs(n.x + n.y) % this.options.subdomains.length;
          return this.options.subdomains[r];
        },
        // stops loading all tiles in the background layer
        _abortLoading: function() {
          var n, r;
          for (n in this._tiles)
            if (this._tiles[n].coords.z !== this._tileZoom && (r = this._tiles[n].el, r.onload = x, r.onerror = x, !r.complete)) {
              r.src = P;
              var c = this._tiles[n].coords;
              ce(r), delete this._tiles[n], this.fire("tileabort", {
                tile: r,
                coords: c
              });
            }
        },
        _removeTile: function(n) {
          var r = this._tiles[n];
          if (r)
            return r.el.setAttribute("src", P), Xa.prototype._removeTile.call(this, n);
        },
        _tileReady: function(n, r, c) {
          if (!(!this._map || c && c.getAttribute("src") === P))
            return Xa.prototype._tileReady.call(this, n, r, c);
        }
      });
      function zn(n, r) {
        return new Pi(n, r);
      }
      var Xr = Pi.extend({
        // @section
        // @aka TileLayer.WMS options
        // If any custom options not documented here are used, they will be sent to the
        // WMS server as extra parameters in each request URL. This can be useful for
        // [non-standard vendor WMS parameters](https://docs.geoserver.org/stable/en/user/services/wms/vendor.html).
        defaultWmsParams: {
          service: "WMS",
          request: "GetMap",
          // @option layers: String = ''
          // **(required)** Comma-separated list of WMS layers to show.
          layers: "",
          // @option styles: String = ''
          // Comma-separated list of WMS styles.
          styles: "",
          // @option format: String = 'image/jpeg'
          // WMS image format (use `'image/png'` for layers with transparency).
          format: "image/jpeg",
          // @option transparent: Boolean = false
          // If `true`, the WMS service will return images with transparency.
          transparent: !1,
          // @option version: String = '1.1.1'
          // Version of the WMS service to use
          version: "1.1.1"
        },
        options: {
          // @option crs: CRS = null
          // Coordinate Reference System to use for the WMS requests, defaults to
          // map CRS. Don't change this if you're not sure what it means.
          crs: null,
          // @option uppercase: Boolean = false
          // If `true`, WMS request parameter keys will be uppercase.
          uppercase: !1
        },
        initialize: function(n, r) {
          this._url = n;
          var c = d({}, this.defaultWmsParams);
          for (var m in r)
            m in this.options || (c[m] = r[m]);
          r = R(this, r);
          var y = r.detectRetina && wt.retina ? 2 : 1, E = this.getTileSize();
          c.width = E.x * y, c.height = E.y * y, this.wmsParams = c;
        },
        onAdd: function(n) {
          this._crs = this.options.crs || n.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
          var r = this._wmsVersion >= 1.3 ? "crs" : "srs";
          this.wmsParams[r] = this._crs.code, Pi.prototype.onAdd.call(this, n);
        },
        getTileUrl: function(n) {
          var r = this._tileCoordsToNwSe(n), c = this._crs, m = F(c.project(r[0]), c.project(r[1])), y = m.min, E = m.max, B = (this._wmsVersion >= 1.3 && this._crs === qs ? [y.y, y.x, E.y, E.x] : [y.x, y.y, E.x, E.y]).join(","), G = Pi.prototype.getTileUrl.call(this, n);
          return G + D(this.wmsParams, G, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + B;
        },
        // @method setParams(params: Object, noRedraw?: Boolean): this
        // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
        setParams: function(n, r) {
          return d(this.wmsParams, n), r || this.redraw(), this;
        }
      });
      function An(n, r) {
        return new Xr(n, r);
      }
      Pi.WMS = Xr, zn.wms = An;
      var mn = $n.extend({
        // @section
        // @aka Renderer options
        options: {
          // @option padding: Number = 0.1
          // How much to extend the clip area around the map view (relative to its size)
          // e.g. 0.1 would be 10% of map view in each direction
          padding: 0.1
        },
        initialize: function(n) {
          R(this, n), b(this), this._layers = this._layers || {};
        },
        onAdd: function() {
          this._container || (this._initContainer(), Nt(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
        },
        onRemove: function() {
          this.off("update", this._updatePaths, this), this._destroyContainer();
        },
        getEvents: function() {
          var n = {
            viewreset: this._reset,
            zoom: this._onZoom,
            moveend: this._update,
            zoomend: this._onZoomEnd
          };
          return this._zoomAnimated && (n.zoomanim = this._onAnimZoom), n;
        },
        _onAnimZoom: function(n) {
          this._updateTransform(n.center, n.zoom);
        },
        _onZoom: function() {
          this._updateTransform(this._map.getCenter(), this._map.getZoom());
        },
        _updateTransform: function(n, r) {
          var c = this._map.getZoomScale(r, this._zoom), m = this._map.getSize().multiplyBy(0.5 + this.options.padding), y = this._map.project(this._center, r), E = m.multiplyBy(-c).add(y).subtract(this._map._getNewPixelOrigin(n, r));
          wt.any3d ? yi(this._container, E, c) : me(this._container, E);
        },
        _reset: function() {
          this._update(), this._updateTransform(this._center, this._zoom);
          for (var n in this._layers)
            this._layers[n]._reset();
        },
        _onZoomEnd: function() {
          for (var n in this._layers)
            this._layers[n]._project();
        },
        _updatePaths: function() {
          for (var n in this._layers)
            this._layers[n]._update();
        },
        _update: function() {
          var n = this.options.padding, r = this._map.getSize(), c = this._map.containerPointToLayerPoint(r.multiplyBy(-n)).round();
          this._bounds = new O(c, c.add(r.multiplyBy(1 + n * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
        }
      }), Do = mn.extend({
        // @section
        // @aka Canvas options
        options: {
          // @option tolerance: Number = 0
          // How much to extend the click tolerance around a path/object on the map.
          tolerance: 0
        },
        getEvents: function() {
          var n = mn.prototype.getEvents.call(this);
          return n.viewprereset = this._onViewPreReset, n;
        },
        _onViewPreReset: function() {
          this._postponeUpdatePaths = !0;
        },
        onAdd: function() {
          mn.prototype.onAdd.call(this), this._draw();
        },
        _initContainer: function() {
          var n = this._container = document.createElement("canvas");
          Bt(n, "mousemove", this._onMouseMove, this), Bt(n, "click dblclick mousedown mouseup contextmenu", this._onClick, this), Bt(n, "mouseout", this._handleMouseOut, this), n._leaflet_disable_events = !0, this._ctx = n.getContext("2d");
        },
        _destroyContainer: function() {
          ht(this._redrawRequest), delete this._ctx, ce(this._container), oe(this._container), delete this._container;
        },
        _updatePaths: function() {
          if (!this._postponeUpdatePaths) {
            var n;
            this._redrawBounds = null;
            for (var r in this._layers)
              n = this._layers[r], n._update();
            this._redraw();
          }
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            mn.prototype._update.call(this);
            var n = this._bounds, r = this._container, c = n.getSize(), m = wt.retina ? 2 : 1;
            me(r, n.min), r.width = m * c.x, r.height = m * c.y, r.style.width = c.x + "px", r.style.height = c.y + "px", wt.retina && this._ctx.scale(2, 2), this._ctx.translate(-n.min.x, -n.min.y), this.fire("update");
          }
        },
        _reset: function() {
          mn.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
        },
        _initPath: function(n) {
          this._updateDashArray(n), this._layers[b(n)] = n;
          var r = n._order = {
            layer: n,
            prev: this._drawLast,
            next: null
          };
          this._drawLast && (this._drawLast.next = r), this._drawLast = r, this._drawFirst = this._drawFirst || this._drawLast;
        },
        _addPath: function(n) {
          this._requestRedraw(n);
        },
        _removePath: function(n) {
          var r = n._order, c = r.next, m = r.prev;
          c ? c.prev = m : this._drawLast = m, m ? m.next = c : this._drawFirst = c, delete n._order, delete this._layers[b(n)], this._requestRedraw(n);
        },
        _updatePath: function(n) {
          this._extendRedrawBounds(n), n._project(), n._update(), this._requestRedraw(n);
        },
        _updateStyle: function(n) {
          this._updateDashArray(n), this._requestRedraw(n);
        },
        _updateDashArray: function(n) {
          if (typeof n.options.dashArray == "string") {
            var r = n.options.dashArray.split(/[, ]+/), c = [], m, y;
            for (y = 0; y < r.length; y++) {
              if (m = Number(r[y]), isNaN(m))
                return;
              c.push(m);
            }
            n.options._dashArray = c;
          } else
            n.options._dashArray = n.options.dashArray;
        },
        _requestRedraw: function(n) {
          this._map && (this._extendRedrawBounds(n), this._redrawRequest = this._redrawRequest || tt(this._redraw, this));
        },
        _extendRedrawBounds: function(n) {
          if (n._pxBounds) {
            var r = (n.options.weight || 0) + 1;
            this._redrawBounds = this._redrawBounds || new O(), this._redrawBounds.extend(n._pxBounds.min.subtract([r, r])), this._redrawBounds.extend(n._pxBounds.max.add([r, r]));
          }
        },
        _redraw: function() {
          this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
        },
        _clear: function() {
          var n = this._redrawBounds;
          if (n) {
            var r = n.getSize();
            this._ctx.clearRect(n.min.x, n.min.y, r.x, r.y);
          } else
            this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore();
        },
        _draw: function() {
          var n, r = this._redrawBounds;
          if (this._ctx.save(), r) {
            var c = r.getSize();
            this._ctx.beginPath(), this._ctx.rect(r.min.x, r.min.y, c.x, c.y), this._ctx.clip();
          }
          this._drawing = !0;
          for (var m = this._drawFirst; m; m = m.next)
            n = m.layer, (!r || n._pxBounds && n._pxBounds.intersects(r)) && n._updatePath();
          this._drawing = !1, this._ctx.restore();
        },
        _updatePoly: function(n, r) {
          if (this._drawing) {
            var c, m, y, E, B = n._parts, G = B.length, K = this._ctx;
            if (G) {
              for (K.beginPath(), c = 0; c < G; c++) {
                for (m = 0, y = B[c].length; m < y; m++)
                  E = B[c][m], K[m ? "lineTo" : "moveTo"](E.x, E.y);
                r && K.closePath();
              }
              this._fillStroke(K, n);
            }
          }
        },
        _updateCircle: function(n) {
          if (!(!this._drawing || n._empty())) {
            var r = n._point, c = this._ctx, m = Math.max(Math.round(n._radius), 1), y = (Math.max(Math.round(n._radiusY), 1) || m) / m;
            y !== 1 && (c.save(), c.scale(1, y)), c.beginPath(), c.arc(r.x, r.y / y, m, 0, Math.PI * 2, !1), y !== 1 && c.restore(), this._fillStroke(c, n);
          }
        },
        _fillStroke: function(n, r) {
          var c = r.options;
          c.fill && (n.globalAlpha = c.fillOpacity, n.fillStyle = c.fillColor || c.color, n.fill(c.fillRule || "evenodd")), c.stroke && c.weight !== 0 && (n.setLineDash && n.setLineDash(r.options && r.options._dashArray || []), n.globalAlpha = c.opacity, n.lineWidth = c.weight, n.strokeStyle = c.color, n.lineCap = c.lineCap, n.lineJoin = c.lineJoin, n.stroke());
        },
        // Canvas obviously doesn't have mouse events for individual drawn objects,
        // so we emulate that by calculating what's under the mouse on mousemove/click manually
        _onClick: function(n) {
          for (var r = this._map.mouseEventToLayerPoint(n), c, m, y = this._drawFirst; y; y = y.next)
            c = y.layer, c.options.interactive && c._containsPoint(r) && (!(n.type === "click" || n.type === "preclick") || !this._map._draggableMoved(c)) && (m = c);
          this._fireEvent(m ? [m] : !1, n);
        },
        _onMouseMove: function(n) {
          if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
            var r = this._map.mouseEventToLayerPoint(n);
            this._handleMouseHover(n, r);
          }
        },
        _handleMouseOut: function(n) {
          var r = this._hoveredLayer;
          r && (Ce(this._container, "leaflet-interactive"), this._fireEvent([r], n, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
        },
        _handleMouseHover: function(n, r) {
          if (!this._mouseHoverThrottled) {
            for (var c, m, y = this._drawFirst; y; y = y.next)
              c = y.layer, c.options.interactive && c._containsPoint(r) && (m = c);
            m !== this._hoveredLayer && (this._handleMouseOut(n), m && (Nt(this._container, "leaflet-interactive"), this._fireEvent([m], n, "mouseover"), this._hoveredLayer = m)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, n), this._mouseHoverThrottled = !0, setTimeout(g(function() {
              this._mouseHoverThrottled = !1;
            }, this), 32);
          }
        },
        _fireEvent: function(n, r, c) {
          this._map._fireDOMEvent(r, c || r.type, n);
        },
        _bringToFront: function(n) {
          var r = n._order;
          if (r) {
            var c = r.next, m = r.prev;
            if (c)
              c.prev = m;
            else
              return;
            m ? m.next = c : c && (this._drawFirst = c), r.prev = this._drawLast, this._drawLast.next = r, r.next = null, this._drawLast = r, this._requestRedraw(n);
          }
        },
        _bringToBack: function(n) {
          var r = n._order;
          if (r) {
            var c = r.next, m = r.prev;
            if (m)
              m.next = c;
            else
              return;
            c ? c.prev = m : m && (this._drawLast = m), r.prev = null, r.next = this._drawFirst, this._drawFirst.prev = r, this._drawFirst = r, this._requestRedraw(n);
          }
        }
      });
      function Kr(n) {
        return wt.canvas ? new Do(n) : null;
      }
      var Ui = (function() {
        try {
          return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(n) {
            return document.createElement("<lvml:" + n + ' class="lvml">');
          };
        } catch {
        }
        return function(n) {
          return document.createElement("<" + n + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
        };
      })(), Gs = {
        _initContainer: function() {
          this._container = $t("div", "leaflet-vml-container");
        },
        _update: function() {
          this._map._animatingZoom || (mn.prototype._update.call(this), this.fire("update"));
        },
        _initPath: function(n) {
          var r = n._container = Ui("shape");
          Nt(r, "leaflet-vml-shape " + (this.options.className || "")), r.coordsize = "1 1", n._path = Ui("path"), r.appendChild(n._path), this._updateStyle(n), this._layers[b(n)] = n;
        },
        _addPath: function(n) {
          var r = n._container;
          this._container.appendChild(r), n.options.interactive && n.addInteractiveTarget(r);
        },
        _removePath: function(n) {
          var r = n._container;
          ce(r), n.removeInteractiveTarget(r), delete this._layers[b(n)];
        },
        _updateStyle: function(n) {
          var r = n._stroke, c = n._fill, m = n.options, y = n._container;
          y.stroked = !!m.stroke, y.filled = !!m.fill, m.stroke ? (r || (r = n._stroke = Ui("stroke")), y.appendChild(r), r.weight = m.weight + "px", r.color = m.color, r.opacity = m.opacity, m.dashArray ? r.dashStyle = Z(m.dashArray) ? m.dashArray.join(" ") : m.dashArray.replace(/( *, *)/g, " ") : r.dashStyle = "", r.endcap = m.lineCap.replace("butt", "flat"), r.joinstyle = m.lineJoin) : r && (y.removeChild(r), n._stroke = null), m.fill ? (c || (c = n._fill = Ui("fill")), y.appendChild(c), c.color = m.fillColor || m.color, c.opacity = m.fillOpacity) : c && (y.removeChild(c), n._fill = null);
        },
        _updateCircle: function(n) {
          var r = n._point.round(), c = Math.round(n._radius), m = Math.round(n._radiusY || c);
          this._setPath(n, n._empty() ? "M0 0" : "AL " + r.x + "," + r.y + " " + c + "," + m + " 0," + 65535 * 360);
        },
        _setPath: function(n, r) {
          n._path.v = r;
        },
        _bringToFront: function(n) {
          Qe(n._container);
        },
        _bringToBack: function(n) {
          sa(n._container);
        }
      }, ri = wt.vml ? Ui : hn, Ka = mn.extend({
        _initContainer: function() {
          this._container = ri("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = ri("g"), this._container.appendChild(this._rootGroup);
        },
        _destroyContainer: function() {
          ce(this._container), oe(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
        },
        _update: function() {
          if (!(this._map._animatingZoom && this._bounds)) {
            mn.prototype._update.call(this);
            var n = this._bounds, r = n.getSize(), c = this._container;
            (!this._svgSize || !this._svgSize.equals(r)) && (this._svgSize = r, c.setAttribute("width", r.x), c.setAttribute("height", r.y)), me(c, n.min), c.setAttribute("viewBox", [n.min.x, n.min.y, r.x, r.y].join(" ")), this.fire("update");
          }
        },
        // methods below are called by vector layers implementations
        _initPath: function(n) {
          var r = n._path = ri("path");
          n.options.className && Nt(r, n.options.className), n.options.interactive && Nt(r, "leaflet-interactive"), this._updateStyle(n), this._layers[b(n)] = n;
        },
        _addPath: function(n) {
          this._rootGroup || this._initContainer(), this._rootGroup.appendChild(n._path), n.addInteractiveTarget(n._path);
        },
        _removePath: function(n) {
          ce(n._path), n.removeInteractiveTarget(n._path), delete this._layers[b(n)];
        },
        _updatePath: function(n) {
          n._project(), n._update();
        },
        _updateStyle: function(n) {
          var r = n._path, c = n.options;
          r && (c.stroke ? (r.setAttribute("stroke", c.color), r.setAttribute("stroke-opacity", c.opacity), r.setAttribute("stroke-width", c.weight), r.setAttribute("stroke-linecap", c.lineCap), r.setAttribute("stroke-linejoin", c.lineJoin), c.dashArray ? r.setAttribute("stroke-dasharray", c.dashArray) : r.removeAttribute("stroke-dasharray"), c.dashOffset ? r.setAttribute("stroke-dashoffset", c.dashOffset) : r.removeAttribute("stroke-dashoffset")) : r.setAttribute("stroke", "none"), c.fill ? (r.setAttribute("fill", c.fillColor || c.color), r.setAttribute("fill-opacity", c.fillOpacity), r.setAttribute("fill-rule", c.fillRule || "evenodd")) : r.setAttribute("fill", "none"));
        },
        _updatePoly: function(n, r) {
          this._setPath(n, Se(n._parts, r));
        },
        _updateCircle: function(n) {
          var r = n._point, c = Math.max(Math.round(n._radius), 1), m = Math.max(Math.round(n._radiusY), 1) || c, y = "a" + c + "," + m + " 0 1,0 ", E = n._empty() ? "M0 0" : "M" + (r.x - c) + "," + r.y + y + c * 2 + ",0 " + y + -c * 2 + ",0 ";
          this._setPath(n, E);
        },
        _setPath: function(n, r) {
          n._path.setAttribute("d", r);
        },
        // SVG does not have the concept of zIndex so we resort to changing the DOM order of elements
        _bringToFront: function(n) {
          Qe(n._path);
        },
        _bringToBack: function(n) {
          sa(n._path);
        }
      });
      wt.vml && Ka.include(Gs);
      function Qr(n) {
        return wt.svg || wt.vml ? new Ka(n) : null;
      }
      It.include({
        // @namespace Map; @method getRenderer(layer: Path): Renderer
        // Returns the instance of `Renderer` that should be used to render the given
        // `Path`. It will ensure that the `renderer` options of the map and paths
        // are respected, and that the renderers do exist on the map.
        getRenderer: function(n) {
          var r = n.options.renderer || this._getPaneRenderer(n.options.pane) || this.options.renderer || this._renderer;
          return r || (r = this._renderer = this._createRenderer()), this.hasLayer(r) || this.addLayer(r), r;
        },
        _getPaneRenderer: function(n) {
          if (n === "overlayPane" || n === void 0)
            return !1;
          var r = this._paneRenderers[n];
          return r === void 0 && (r = this._createRenderer({ pane: n }), this._paneRenderers[n] = r), r;
        },
        _createRenderer: function(n) {
          return this.options.preferCanvas && Kr(n) || Qr(n);
        }
      });
      var fa = Ga.extend({
        initialize: function(n, r) {
          Ga.prototype.initialize.call(this, this._boundsToLatLngs(n), r);
        },
        // @method setBounds(latLngBounds: LatLngBounds): this
        // Redraws the rectangle with the passed bounds.
        setBounds: function(n) {
          return this.setLatLngs(this._boundsToLatLngs(n));
        },
        _boundsToLatLngs: function(n) {
          return n = et(n), [
            n.getSouthWest(),
            n.getNorthWest(),
            n.getNorthEast(),
            n.getSouthEast()
          ];
        }
      });
      function Df(n, r) {
        return new fa(n, r);
      }
      Ka.create = ri, Ka.pointsToPath = Se, Si.geometryToLayer = an, Si.coordsToLatLng = Oo, Si.coordsToLatLngs = qr, Si.latLngToCoords = Lo, Si.latLngsToCoords = Gr, Si.getFeature = ki, Si.asFeature = Bo, It.mergeOptions({
        // @option boxZoom: Boolean = true
        // Whether the map can be zoomed to a rectangular area specified by
        // dragging the mouse while pressing the shift key.
        boxZoom: !0
      });
      var gn = ei.extend({
        initialize: function(n) {
          this._map = n, this._container = n._container, this._pane = n._panes.overlayPane, this._resetStateTimeout = 0, n.on("unload", this._destroy, this);
        },
        addHooks: function() {
          Bt(this._container, "mousedown", this._onMouseDown, this);
        },
        removeHooks: function() {
          oe(this._container, "mousedown", this._onMouseDown, this);
        },
        moved: function() {
          return this._moved;
        },
        _destroy: function() {
          ce(this._pane), delete this._pane;
        },
        _resetState: function() {
          this._resetStateTimeout = 0, this._moved = !1;
        },
        _clearDeferredResetState: function() {
          this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
        },
        _onMouseDown: function(n) {
          if (!n.shiftKey || n.which !== 1 && n.button !== 1)
            return !1;
          this._clearDeferredResetState(), this._resetState(), Na(), xo(), this._startPoint = this._map.mouseEventToContainerPoint(n), Bt(document, {
            contextmenu: Li,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseMove: function(n) {
          this._moved || (this._moved = !0, this._box = $t("div", "leaflet-zoom-box", this._container), Nt(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(n);
          var r = new O(this._point, this._startPoint), c = r.getSize();
          me(this._box, r.min), this._box.style.width = c.x + "px", this._box.style.height = c.y + "px";
        },
        _finish: function() {
          this._moved && (ce(this._box), Ce(this._container, "leaflet-crosshair")), Jn(), Lr(), oe(document, {
            contextmenu: Li,
            mousemove: this._onMouseMove,
            mouseup: this._onMouseUp,
            keydown: this._onKeyDown
          }, this);
        },
        _onMouseUp: function(n) {
          if (!(n.which !== 1 && n.button !== 1) && (this._finish(), !!this._moved)) {
            this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(g(this._resetState, this), 0);
            var r = new $(
              this._map.containerPointToLatLng(this._startPoint),
              this._map.containerPointToLatLng(this._point)
            );
            this._map.fitBounds(r).fire("boxzoomend", { boxZoomBounds: r });
          }
        },
        _onKeyDown: function(n) {
          n.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState());
        }
      });
      It.addInitHook("addHandler", "boxZoom", gn), It.mergeOptions({
        // @option doubleClickZoom: Boolean|String = true
        // Whether the map can be zoomed in by double clicking on it and
        // zoomed out by double clicking while holding shift. If passed
        // `'center'`, double-click zoom will zoom to the center of the
        //  view regardless of where the mouse was.
        doubleClickZoom: !0
      });
      var Po = ei.extend({
        addHooks: function() {
          this._map.on("dblclick", this._onDoubleClick, this);
        },
        removeHooks: function() {
          this._map.off("dblclick", this._onDoubleClick, this);
        },
        _onDoubleClick: function(n) {
          var r = this._map, c = r.getZoom(), m = r.options.zoomDelta, y = n.originalEvent.shiftKey ? c - m : c + m;
          r.options.doubleClickZoom === "center" ? r.setZoom(y) : r.setZoomAround(n.containerPoint, y);
        }
      });
      It.addInitHook("addHandler", "doubleClickZoom", Po), It.mergeOptions({
        // @option dragging: Boolean = true
        // Whether the map is draggable with mouse/touch or not.
        dragging: !0,
        // @section Panning Inertia Options
        // @option inertia: Boolean = *
        // If enabled, panning of the map will have an inertia effect where
        // the map builds momentum while dragging and continues moving in
        // the same direction for some time. Feels especially nice on touch
        // devices. Enabled by default.
        inertia: !0,
        // @option inertiaDeceleration: Number = 3000
        // The rate with which the inertial movement slows down, in pixels/second².
        inertiaDeceleration: 3400,
        // px/s^2
        // @option inertiaMaxSpeed: Number = Infinity
        // Max speed of the inertial movement, in pixels/second.
        inertiaMaxSpeed: 1 / 0,
        // px/s
        // @option easeLinearity: Number = 0.2
        easeLinearity: 0.2,
        // TODO refactor, move to CRS
        // @option worldCopyJump: Boolean = false
        // With this option enabled, the map tracks when you pan to another "copy"
        // of the world and seamlessly jumps to the original one so that all overlays
        // like markers and vector layers are still visible.
        worldCopyJump: !1,
        // @option maxBoundsViscosity: Number = 0.0
        // If `maxBounds` is set, this option will control how solid the bounds
        // are when dragging the map around. The default value of `0.0` allows the
        // user to drag outside the bounds at normal speed, higher values will
        // slow down map dragging outside bounds, and `1.0` makes the bounds fully
        // solid, preventing the user from dragging outside the bounds.
        maxBoundsViscosity: 0
      });
      var oi = ei.extend({
        addHooks: function() {
          if (!this._draggable) {
            var n = this._map;
            this._draggable = new Bi(n._mapPane, n._container), this._draggable.on({
              dragstart: this._onDragStart,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this), this._draggable.on("predrag", this._onPreDragLimit, this), n.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), n.on("zoomend", this._onZoomEnd, this), n.whenReady(this._onZoomEnd, this));
          }
          Nt(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
        },
        removeHooks: function() {
          Ce(this._map._container, "leaflet-grab"), Ce(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
        },
        moved: function() {
          return this._draggable && this._draggable._moved;
        },
        moving: function() {
          return this._draggable && this._draggable._moving;
        },
        _onDragStart: function() {
          var n = this._map;
          if (n._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
            var r = et(this._map.options.maxBounds);
            this._offsetLimit = F(
              this._map.latLngToContainerPoint(r.getNorthWest()).multiplyBy(-1),
              this._map.latLngToContainerPoint(r.getSouthEast()).multiplyBy(-1).add(this._map.getSize())
            ), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
          } else
            this._offsetLimit = null;
          n.fire("movestart").fire("dragstart"), n.options.inertia && (this._positions = [], this._times = []);
        },
        _onDrag: function(n) {
          if (this._map.options.inertia) {
            var r = this._lastTime = +/* @__PURE__ */ new Date(), c = this._lastPos = this._draggable._absPos || this._draggable._newPos;
            this._positions.push(c), this._times.push(r), this._prunePositions(r);
          }
          this._map.fire("move", n).fire("drag", n);
        },
        _prunePositions: function(n) {
          for (; this._positions.length > 1 && n - this._times[0] > 50; )
            this._positions.shift(), this._times.shift();
        },
        _onZoomEnd: function() {
          var n = this._map.getSize().divideBy(2), r = this._map.latLngToLayerPoint([0, 0]);
          this._initialWorldOffset = r.subtract(n).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
        },
        _viscousLimit: function(n, r) {
          return n - (n - r) * this._viscosity;
        },
        _onPreDragLimit: function() {
          if (!(!this._viscosity || !this._offsetLimit)) {
            var n = this._draggable._newPos.subtract(this._draggable._startPos), r = this._offsetLimit;
            n.x < r.min.x && (n.x = this._viscousLimit(n.x, r.min.x)), n.y < r.min.y && (n.y = this._viscousLimit(n.y, r.min.y)), n.x > r.max.x && (n.x = this._viscousLimit(n.x, r.max.x)), n.y > r.max.y && (n.y = this._viscousLimit(n.y, r.max.y)), this._draggable._newPos = this._draggable._startPos.add(n);
          }
        },
        _onPreDragWrap: function() {
          var n = this._worldWidth, r = Math.round(n / 2), c = this._initialWorldOffset, m = this._draggable._newPos.x, y = (m - r + c) % n + r - c, E = (m + r + c) % n - r - c, B = Math.abs(y + c) < Math.abs(E + c) ? y : E;
          this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = B;
        },
        _onDragEnd: function(n) {
          var r = this._map, c = r.options, m = !c.inertia || n.noInertia || this._times.length < 2;
          if (r.fire("dragend", n), m)
            r.fire("moveend");
          else {
            this._prunePositions(+/* @__PURE__ */ new Date());
            var y = this._lastPos.subtract(this._positions[0]), E = (this._lastTime - this._times[0]) / 1e3, B = c.easeLinearity, G = y.multiplyBy(B / E), K = G.distanceTo([0, 0]), ut = Math.min(c.inertiaMaxSpeed, K), St = G.multiplyBy(ut / K), Mt = ut / (c.inertiaDeceleration * B), Ut = St.multiplyBy(-Mt / 2).round();
            !Ut.x && !Ut.y ? r.fire("moveend") : (Ut = r._limitOffset(Ut, r.options.maxBounds), tt(function() {
              r.panBy(Ut, {
                duration: Mt,
                easeLinearity: B,
                noMoveStart: !0,
                animate: !0
              });
            }));
          }
        }
      });
      It.addInitHook("addHandler", "dragging", oi), It.mergeOptions({
        // @option keyboard: Boolean = true
        // Makes the map focusable and allows users to navigate the map with keyboard
        // arrows and `+`/`-` keys.
        keyboard: !0,
        // @option keyboardPanDelta: Number = 80
        // Amount of pixels to pan when pressing an arrow key.
        keyboardPanDelta: 80
      });
      var Ys = ei.extend({
        keyCodes: {
          left: [37],
          right: [39],
          down: [40],
          up: [38],
          zoomIn: [187, 107, 61, 171],
          zoomOut: [189, 109, 54, 173]
        },
        initialize: function(n) {
          this._map = n, this._setPanDelta(n.options.keyboardPanDelta), this._setZoomDelta(n.options.zoomDelta);
        },
        addHooks: function() {
          var n = this._map._container;
          n.tabIndex <= 0 && (n.tabIndex = "0"), Bt(n, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.on({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        removeHooks: function() {
          this._removeHooks(), oe(this._map._container, {
            focus: this._onFocus,
            blur: this._onBlur,
            mousedown: this._onMouseDown
          }, this), this._map.off({
            focus: this._addHooks,
            blur: this._removeHooks
          }, this);
        },
        _onMouseDown: function() {
          if (!this._focused) {
            var n = document.body, r = document.documentElement, c = n.scrollTop || r.scrollTop, m = n.scrollLeft || r.scrollLeft;
            this._map._container.focus(), window.scrollTo(m, c);
          }
        },
        _onFocus: function() {
          this._focused = !0, this._map.fire("focus");
        },
        _onBlur: function() {
          this._focused = !1, this._map.fire("blur");
        },
        _setPanDelta: function(n) {
          var r = this._panKeys = {}, c = this.keyCodes, m, y;
          for (m = 0, y = c.left.length; m < y; m++)
            r[c.left[m]] = [-1 * n, 0];
          for (m = 0, y = c.right.length; m < y; m++)
            r[c.right[m]] = [n, 0];
          for (m = 0, y = c.down.length; m < y; m++)
            r[c.down[m]] = [0, n];
          for (m = 0, y = c.up.length; m < y; m++)
            r[c.up[m]] = [0, -1 * n];
        },
        _setZoomDelta: function(n) {
          var r = this._zoomKeys = {}, c = this.keyCodes, m, y;
          for (m = 0, y = c.zoomIn.length; m < y; m++)
            r[c.zoomIn[m]] = n;
          for (m = 0, y = c.zoomOut.length; m < y; m++)
            r[c.zoomOut[m]] = -n;
        },
        _addHooks: function() {
          Bt(document, "keydown", this._onKeyDown, this);
        },
        _removeHooks: function() {
          oe(document, "keydown", this._onKeyDown, this);
        },
        _onKeyDown: function(n) {
          if (!(n.altKey || n.ctrlKey || n.metaKey)) {
            var r = n.keyCode, c = this._map, m;
            if (r in this._panKeys) {
              if (!c._panAnim || !c._panAnim._inProgress)
                if (m = this._panKeys[r], n.shiftKey && (m = gt(m).multiplyBy(3)), c.options.maxBounds && (m = c._limitOffset(gt(m), c.options.maxBounds)), c.options.worldCopyJump) {
                  var y = c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(m)));
                  c.panTo(y);
                } else
                  c.panBy(m);
            } else if (r in this._zoomKeys)
              c.setZoom(c.getZoom() + (n.shiftKey ? 3 : 1) * this._zoomKeys[r]);
            else if (r === 27 && c._popup && c._popup.options.closeOnEscapeKey)
              c.closePopup();
            else
              return;
            Li(n);
          }
        }
      });
      It.addInitHook("addHandler", "keyboard", Ys), It.mergeOptions({
        // @section Mouse wheel options
        // @option scrollWheelZoom: Boolean|String = true
        // Whether the map can be zoomed by using the mouse wheel. If passed `'center'`,
        // it will zoom to the center of the view regardless of where the mouse was.
        scrollWheelZoom: !0,
        // @option wheelDebounceTime: Number = 40
        // Limits the rate at which a wheel can fire (in milliseconds). By default
        // user can't zoom via wheel more often than once per 40 ms.
        wheelDebounceTime: 40,
        // @option wheelPxPerZoomLevel: Number = 60
        // How many scroll pixels (as reported by [L.DomEvent.getWheelDelta](#domevent-getwheeldelta))
        // mean a change of one full zoom level. Smaller values will make wheel-zooming
        // faster (and vice versa).
        wheelPxPerZoomLevel: 60
      });
      var Fr = ei.extend({
        addHooks: function() {
          Bt(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
        },
        removeHooks: function() {
          oe(this._map._container, "wheel", this._onWheelScroll, this);
        },
        _onWheelScroll: function(n) {
          var r = ln(n), c = this._map.options.wheelDebounceTime;
          this._delta += r, this._lastMousePos = this._map.mouseEventToContainerPoint(n), this._startTime || (this._startTime = +/* @__PURE__ */ new Date());
          var m = Math.max(c - (+/* @__PURE__ */ new Date() - this._startTime), 0);
          clearTimeout(this._timer), this._timer = setTimeout(g(this._performZoom, this), m), Li(n);
        },
        _performZoom: function() {
          var n = this._map, r = n.getZoom(), c = this._map.options.zoomSnap || 0;
          n._stop();
          var m = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), y = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(m)))) / Math.LN2, E = c ? Math.ceil(y / c) * c : y, B = n._limitZoom(r + (this._delta > 0 ? E : -E)) - r;
          this._delta = 0, this._startTime = null, B && (n.options.scrollWheelZoom === "center" ? n.setZoom(r + B) : n.setZoomAround(this._lastMousePos, r + B));
        }
      });
      It.addInitHook("addHandler", "scrollWheelZoom", Fr);
      var da = 600;
      It.mergeOptions({
        // @section Touch interaction options
        // @option tapHold: Boolean
        // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
        tapHold: wt.touchNative && wt.safari && wt.mobile,
        // @option tapTolerance: Number = 15
        // The max number of pixels a user can shift his finger during touch
        // for it to be considered a valid tap.
        tapTolerance: 15
      });
      var Uo = ei.extend({
        addHooks: function() {
          Bt(this._map._container, "touchstart", this._onDown, this);
        },
        removeHooks: function() {
          oe(this._map._container, "touchstart", this._onDown, this);
        },
        _onDown: function(n) {
          if (clearTimeout(this._holdTimeout), n.touches.length === 1) {
            var r = n.touches[0];
            this._startPos = this._newPos = new J(r.clientX, r.clientY), this._holdTimeout = setTimeout(g(function() {
              this._cancel(), this._isTapValid() && (Bt(document, "touchend", Oe), Bt(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", r));
            }, this), da), Bt(document, "touchend touchcancel contextmenu", this._cancel, this), Bt(document, "touchmove", this._onMove, this);
          }
        },
        _cancelClickPrevent: function n() {
          oe(document, "touchend", Oe), oe(document, "touchend touchcancel", n);
        },
        _cancel: function() {
          clearTimeout(this._holdTimeout), oe(document, "touchend touchcancel contextmenu", this._cancel, this), oe(document, "touchmove", this._onMove, this);
        },
        _onMove: function(n) {
          var r = n.touches[0];
          this._newPos = new J(r.clientX, r.clientY);
        },
        _isTapValid: function() {
          return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
        },
        _simulateEvent: function(n, r) {
          var c = new MouseEvent(n, {
            bubbles: !0,
            cancelable: !0,
            view: window,
            // detail: 1,
            screenX: r.screenX,
            screenY: r.screenY,
            clientX: r.clientX,
            clientY: r.clientY
            // button: 2,
            // buttons: 2
          });
          c._simulated = !0, r.target.dispatchEvent(c);
        }
      });
      It.addInitHook("addHandler", "tapHold", Uo), It.mergeOptions({
        // @section Touch interaction options
        // @option touchZoom: Boolean|String = *
        // Whether the map can be zoomed by touch-dragging with two fingers. If
        // passed `'center'`, it will zoom to the center of the view regardless of
        // where the touch events (fingers) were. Enabled for touch-capable web
        // browsers.
        touchZoom: wt.touch,
        // @option bounceAtZoomLimits: Boolean = true
        // Set it to false if you don't want the map to zoom beyond min/max zoom
        // and then bounce back when pinch-zooming.
        bounceAtZoomLimits: !0
      });
      var Is = ei.extend({
        addHooks: function() {
          Nt(this._map._container, "leaflet-touch-zoom"), Bt(this._map._container, "touchstart", this._onTouchStart, this);
        },
        removeHooks: function() {
          Ce(this._map._container, "leaflet-touch-zoom"), oe(this._map._container, "touchstart", this._onTouchStart, this);
        },
        _onTouchStart: function(n) {
          var r = this._map;
          if (!(!n.touches || n.touches.length !== 2 || r._animatingZoom || this._zooming)) {
            var c = r.mouseEventToContainerPoint(n.touches[0]), m = r.mouseEventToContainerPoint(n.touches[1]);
            this._centerPoint = r.getSize()._divideBy(2), this._startLatLng = r.containerPointToLatLng(this._centerPoint), r.options.touchZoom !== "center" && (this._pinchStartLatLng = r.containerPointToLatLng(c.add(m)._divideBy(2))), this._startDist = c.distanceTo(m), this._startZoom = r.getZoom(), this._moved = !1, this._zooming = !0, r._stop(), Bt(document, "touchmove", this._onTouchMove, this), Bt(document, "touchend touchcancel", this._onTouchEnd, this), Oe(n);
          }
        },
        _onTouchMove: function(n) {
          if (!(!n.touches || n.touches.length !== 2 || !this._zooming)) {
            var r = this._map, c = r.mouseEventToContainerPoint(n.touches[0]), m = r.mouseEventToContainerPoint(n.touches[1]), y = c.distanceTo(m) / this._startDist;
            if (this._zoom = r.getScaleZoom(y, this._startZoom), !r.options.bounceAtZoomLimits && (this._zoom < r.getMinZoom() && y < 1 || this._zoom > r.getMaxZoom() && y > 1) && (this._zoom = r._limitZoom(this._zoom)), r.options.touchZoom === "center") {
              if (this._center = this._startLatLng, y === 1)
                return;
            } else {
              var E = c._add(m)._divideBy(2)._subtract(this._centerPoint);
              if (y === 1 && E.x === 0 && E.y === 0)
                return;
              this._center = r.unproject(r.project(this._pinchStartLatLng, this._zoom).subtract(E), this._zoom);
            }
            this._moved || (r._moveStart(!0, !1), this._moved = !0), ht(this._animRequest);
            var B = g(r._move, r, this._center, this._zoom, { pinch: !0, round: !1 }, void 0);
            this._animRequest = tt(B, this, !0), Oe(n);
          }
        },
        _onTouchEnd: function() {
          if (!this._moved || !this._zooming) {
            this._zooming = !1;
            return;
          }
          this._zooming = !1, ht(this._animRequest), oe(document, "touchmove", this._onTouchMove, this), oe(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom));
        }
      });
      It.addInitHook("addHandler", "touchZoom", Is), It.BoxZoom = gn, It.DoubleClickZoom = Po, It.Drag = oi, It.Keyboard = Ys, It.ScrollWheelZoom = Fr, It.TapHold = Uo, It.TouchZoom = Is, l.Bounds = O, l.Browser = wt, l.CRS = Et, l.Canvas = Do, l.Circle = Ao, l.CircleMarker = qa, l.Class = _t, l.Control = Sn, l.DivIcon = zu, l.DivOverlay = rn, l.DomEvent = Co, l.DomUtil = Ua, l.Draggable = Bi, l.Evented = st, l.FeatureGroup = ni, l.GeoJSON = Si, l.GridLayer = Xa, l.Handler = ei, l.Icon = ii, l.ImageOverlay = Ia, l.LatLng = at, l.LatLngBounds = $, l.Layer = $n, l.LayerGroup = $a, l.LineUtil = Af, l.Map = It, l.Marker = $r, l.Mixin = wf, l.Path = ai, l.Point = J, l.PolyUtil = js, l.Polygon = Ga, l.Polyline = bi, l.Popup = Ir, l.PosAnimation = Ha, l.Projection = bu, l.Rectangle = fa, l.Renderer = mn, l.SVG = Ka, l.SVGOverlay = No, l.TileLayer = Pi, l.Tooltip = Vr, l.Transformation = Zt, l.Util = vt, l.VideoOverlay = Di, l.bind = g, l.bounds = F, l.canvas = Kr, l.circle = Cu, l.circleMarker = Tu, l.control = _i, l.divIcon = Nf, l.extend = d, l.featureGroup = xu, l.geoJSON = ko, l.geoJson = Yr, l.gridLayer = Au, l.icon = Hr, l.imageOverlay = wu, l.latLng = mt, l.latLngBounds = et, l.layerGroup = Of, l.map = Ns, l.marker = Eu, l.point = gt, l.polygon = Bf, l.polyline = Lf, l.popup = Ru, l.rectangle = Df, l.setOptions = R, l.stamp = b, l.svg = Qr, l.svgOverlay = Mu, l.tileLayer = zn, l.tooltip = kf, l.transformation = Kt, l.version = u, l.videoOverlay = Va;
      var Vs = window.L;
      l.noConflict = function() {
        return window.L = Vs, this;
      }, window.L = l;
    }));
  })(Ll, Ll.exports)), Ll.exports;
}
var qb = $b();
const ss = /* @__PURE__ */ Wc(qb), Ly = (i, s, l, u) => {
  const p = (l - i) * Math.PI / 180, g = (u - s) * Math.PI / 180, v = Math.sin(p / 2) * Math.sin(p / 2) + Math.cos(i * Math.PI / 180) * Math.cos(l * Math.PI / 180) * Math.sin(g / 2) * Math.sin(g / 2);
  return (6371 * (2 * Math.atan2(Math.sqrt(v), Math.sqrt(1 - v)))).toFixed(1);
}, Gb = (i) => {
  const s = Math.round(parseFloat(i) / 5 * 60);
  if (s < 60) return `${s} min`;
  const l = Math.floor(s / 60), u = s % 60;
  return u > 0 ? `${l}h ${u}m` : `${l}h`;
}, Yb = [
  "tourist attractions?",
  "things to do",
  "places to visit",
  "landmarks",
  "sights",
  "points of interest",
  "attractions",
  "tourism"
], Ib = new RegExp(`\\b(?:${Yb.join("|")})\\b`, "gi"), Vb = /\b(?:in|near|around|to see in|to do in|of)\b/gi, Xb = /\b(?:show me|find|what to (?:see|do)|explore|discover)\b/gi, By = (i) => i.replace(Xb, " ").replace(Ib, " ").replace(Vb, " ").replace(/\s+/g, " ").trim(), ky = (i) => !i || /^[\x00-\x7F\u00C0-\u024F\s.,'’\-()&]*$/.test(i), Kb = (i) => /[\u3040-\u30ff]/.test(i) ? "ja" : /[\u4e00-\u9fff]/.test(i) ? "zh" : /[\uac00-\ud7af]/.test(i) ? "ko" : /[\u0400-\u04FF]/.test(i) ? "ru" : /[\u0600-\u06FF]/.test(i) ? "ar" : /[\u0900-\u097F]/.test(i) ? "hi" : null, Qb = async (i, s) => {
  var l, u, d, p;
  try {
    const g = `https://${s}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(i)}&gsrlimit=1&prop=langlinks|pageimages|extracts&lllang=en&exintro&explaintext&exchars=200&piprop=thumbnail&pithumbsize=400&format=json&origin=*`, b = await (await fetch(g)).json(), S = Object.values(((l = b.query) == null ? void 0 : l.pages) || {});
    if (!S.length) return null;
    const T = S[0];
    return {
      enName: ((d = (u = T.langlinks) == null ? void 0 : u[0]) == null ? void 0 : d["*"]) || null,
      // null if this article has no English version
      description: (T.extract || "").trim(),
      image: ((p = T.thumbnail) == null ? void 0 : p.source) || null
    };
  } catch {
    return null;
  }
}, Fb = {
  JP: "ja",
  CN: "zh",
  TW: "zh",
  HK: "zh",
  MO: "zh",
  KR: "ko",
  RU: "ru",
  SA: "ar",
  AE: "ar",
  EG: "ar",
  QA: "ar",
  KW: "ar",
  IQ: "ar",
  MA: "ar",
  JO: "ar",
  LB: "ar",
  IN: "hi",
  TH: "th",
  VN: "vi",
  IL: "he",
  GR: "el",
  IR: "fa"
}, co = {
  "tourism.sights": { label: "Sight", bg: "#e0e7ff", text: "#3730a3", border: "#c7d2fe", icon: "📍" },
  "tourism.attraction.viewpoint": { label: "Viewpoint", bg: "#d1fae5", text: "#065f46", border: "#a7f3d0", icon: "🌄" },
  "entertainment.museum": { label: "Museum", bg: "#fef3c7", text: "#92400e", border: "#fde68a", icon: "🏛" },
  "building.historic": { label: "Landmark", bg: "#ffe4e6", text: "#9f1239", border: "#fecdd3", icon: "🏰" }
}, Wb = [
  "building.historic",
  "entertainment.museum",
  "tourism.attraction.viewpoint",
  "tourism.sights"
], Jb = {
  landmark: ["building.historic"],
  landmarks: ["building.historic"],
  historic: ["building.historic"],
  museum: ["entertainment.museum"],
  museums: ["entertainment.museum"],
  viewpoint: ["tourism.attraction.viewpoint"],
  viewpoints: ["tourism.attraction.viewpoint"],
  sight: ["tourism.sights"],
  sights: ["tourism.sights"]
}, t1 = (i, s) => {
  const l = [];
  Array.isArray(i == null ? void 0 : i.keyword) && i.keyword.forEach((u) => (u == null ? void 0 : u.word) && l.push(String(u.word).toLowerCase())), s && l.push(String(s).toLowerCase());
  for (const u of l)
    for (const [d, p] of Object.entries(Jb))
      if (new RegExp(`\\b${d}\\b`).test(u)) return p;
  return Object.keys(co);
}, e1 = `
  .rich-popup .leaflet-popup-content-wrapper {
    border-radius: 14px !important;
    padding: 0 !important;
    overflow: hidden;
    box-shadow: 0 16px 48px rgba(0,0,0,0.2) !important;
    border: none !important;
  }
  .rich-popup .leaflet-popup-content {
    margin: 0 !important;
    width: auto !important;
    line-height: 1.4;
  }
  .rich-popup .leaflet-popup-close-button {
    top: 6px !important;
    right: 6px !important;
    z-index: 10;
    background: rgba(0,0,0,0.45);
    color: #fff !important;
    border: none;
    border-radius: 50%;
    width: 22px !important;
    height: 22px !important;
    font-size: 13px !important;
    line-height: 22px !important;
    text-align: center;
    padding: 0 !important;
    backdrop-filter: blur(4px);
  }
  .rich-popup .leaflet-popup-close-button:hover {
    background: rgba(0,0,0,0.7);
  }
  .rich-popup .leaflet-popup-tip {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
`, n1 = "@keyframes hd-spin { to { transform: rotate(360deg) } }";
function i1({ searchData: i, manualCity: s = "Kyoto", apiKey: l }) {
  const [u, d] = M.useState(null), [p, g] = M.useState([]), [v, b] = M.useState({}), [S, T] = M.useState(!1), [x, z] = M.useState(!0), [k, A] = M.useState(null), [R, D] = M.useState("ALL"), [H, W] = M.useState(null), [Z, Y] = M.useState(!1), [P, nt] = M.useState(null), [V, dt] = M.useState(!1), ft = M.useRef(null), w = M.useRef(null), tt = M.useRef({}), ht = M.useRef(!1), vt = M.useRef(/* @__PURE__ */ new Set()), _t = M.useRef(0), yt = l || "6d5d33cef710499ebf735793ac328c53";
  M.useEffect(() => {
    var $;
    try {
      ($ = window.parent) == null || $.postMessage({ type: "componentLoaded" }, "*");
    } catch {
    }
  }, []), M.useEffect(() => {
    if (ht.current) return;
    if (!document.getElementById("leaflet-css")) {
      const at = document.createElement("link");
      at.id = "leaflet-css", at.rel = "stylesheet", at.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", document.head.appendChild(at);
    }
    const $ = document.createElement("style");
    $.textContent = e1, document.head.appendChild($);
    const et = document.createElement("style");
    et.textContent = n1, document.head.appendChild(et), delete ss.Icon.Default.prototype._getIconUrl, ss.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png"
    }), ht.current = !0;
  }, []);
  const j = () => {
    navigator.geolocation && (Y(!0), navigator.geolocation.getCurrentPosition(
      ($) => {
        Y(!1), nt({ lat: $.coords.latitude, lon: $.coords.longitude }), dt(!0);
      },
      () => {
        Y(!1), alert("Unable to retrieve your location.");
      },
      { enableHighAccuracy: !1, timeout: 8e3 }
    ));
  };
  M.useEffect(() => {
    var Kt, Ze, be, hn;
    let $ = !1;
    z(!0), g([]), b({}), W(null), A(null), vt.current = /* @__PURE__ */ new Set();
    const et = (Kt = i == null ? void 0 : i.entities) == null ? void 0 : Kt[0], at = ((Ze = et == null ? void 0 : et.entityInfo) == null ? void 0 : Ze.geo) || ((be = i == null ? void 0 : i.entityInfo) == null ? void 0 : be.geo) || (i == null ? void 0 : i.geo), mt = (at == null ? void 0 : at.city) || (et == null ? void 0 : et.word) || ((hn = i == null ? void 0 : i.entityInfo) == null ? void 0 : hn.name), Et = (i == null ? void 0 : i.query) || (i == null ? void 0 : i.rawQuery) || (i == null ? void 0 : i.userQuery) || (i == null ? void 0 : i.searchText) || "", Ot = t1(i, Et);
    D(Ot.length === 1 ? Ot[0] : "ALL");
    const Tt = (Se, Ft, Qt, Te) => {
      $ || (d({ lat: Se, lon: Ft, cityName: Qt, countryCode: Te }), z(!1));
    }, jt = (at == null ? void 0 : at.long) ?? (at == null ? void 0 : at.lon) ?? (at == null ? void 0 : at.lng);
    if (at != null && at.lat && jt) {
      const Se = mt || s, Ft = By(Se) || Se, Qt = (at == null ? void 0 : at.countryCode) || (at == null ? void 0 : at.country_code);
      return Tt(
        parseFloat(at.lat),
        parseFloat(jt),
        Ft.replace(/\b\w/g, (Te) => Te.toUpperCase()),
        Qt
      ), () => {
        $ = !0;
      };
    }
    const Zt = mt || Et;
    if (Zt && yt) {
      const Se = By(Zt);
      if (!Se)
        return Tt(35.0116, 135.7681, s, "JP"), () => {
          $ = !0;
        };
      fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(Se)}&limit=1&apiKey=${yt}&lang=en`).then((Ft) => Ft.json()).then((Ft) => {
        var Qt;
        if (!$)
          if (((Qt = Ft.features) == null ? void 0 : Qt.length) > 0) {
            const Te = Ft.features[0].properties;
            Tt(
              Ft.features[0].geometry.coordinates[1],
              Ft.features[0].geometry.coordinates[0],
              (Te.city || Te.name || Se).replace(/\b\w/g, (je) => je.toUpperCase()),
              Te.country_code ? Te.country_code.toUpperCase() : void 0
            );
          } else
            Tt(35.0116, 135.7681, s, "JP");
      }).catch(() => {
        $ || Tt(35.0116, 135.7681, s, "JP");
      });
    } else
      Tt(35.0116, 135.7681, s, "JP");
    return () => {
      $ = !0;
    };
  }, [i, s, yt]), M.useEffect(() => {
    if (!u) return;
    const $ = ++_t.current, et = (Et) => (Et.features || []).map((Ot) => {
      const Tt = Ot.properties, [jt, Zt] = Ot.geometry.coordinates, Kt = Wb.find((Ze) => {
        var be;
        return (be = Tt.categories) == null ? void 0 : be.includes(Ze);
      }) || "tourism.sights";
      return {
        id: Tt.place_id || `${Zt}-${jt}`,
        name: Tt.name || Tt.street || "Unnamed",
        address: Tt.formatted || `${Tt.city || ""}, ${Tt.country || ""}`,
        category: Kt,
        lat: Zt,
        lon: jt,
        // distance from the searched city center — used only to pick/sort
        // the nearest 20 results, NOT necessarily what's displayed
        searchDistanceKm: Ly(u.lat, u.lon, Zt, jt)
      };
    }).filter((Ot) => Ot.name !== "Unnamed").sort((Ot, Tt) => parseFloat(Ot.searchDistanceKm) - parseFloat(Tt.searchDistanceKm)), at = async (Et) => {
      const Ot = `https://api.geoapify.com/v2/places?categories=${Et.join(",")}&filter=circle:${u.lon},${u.lat},5000&limit=20&apiKey=${yt}&lang=en`, jt = await (await fetch(Ot)).json();
      return et(jt);
    };
    (async () => {
      T(!0), A(null);
      try {
        const Et = await at(Object.keys(co));
        if ($ !== _t.current) return;
        g(Et);
      } catch (Et) {
        $ === _t.current && A(Et.message || "Unable to retrieve sights.");
      } finally {
        $ === _t.current && T(!1);
      }
    })();
  }, [u, yt]), M.useEffect(() => {
    var Ot;
    if (!p.length || !u) return;
    const $ = p.filter((Tt) => !vt.current.has(Tt.id));
    if (!$.length) return;
    $.forEach((Tt) => vt.current.add(Tt.id));
    let et = !1;
    const at = u.cityName || "", mt = Fb[(Ot = u.countryCode) == null ? void 0 : Ot.toUpperCase()] || null, Et = async (Tt) => {
      var be, hn;
      let jt = null, Zt = "", Kt = null, Ze = null;
      try {
        const Se = `${Tt.name} ${at}`.trim(), Ft = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(Se)}&gsrlimit=1&prop=extracts|pageimages|info&exintro&explaintext&exchars=200&piprop=thumbnail&pithumbsize=400&inprop=url&format=json&origin=*`, Te = await (await fetch(Ft)).json(), je = Object.values(((be = Te.query) == null ? void 0 : be.pages) || {});
        if (je.length) {
          const pn = je[0];
          jt = pn.title || null, Zt = (pn.extract || "").trim(), Kt = ((hn = pn.thumbnail) == null ? void 0 : hn.source) || null, Ze = pn.fullurl || null;
        }
      } catch {
      }
      if ((!jt || !ky(jt)) && !ky(Tt.name)) {
        const Se = mt || Kb(Tt.name);
        if (Se) {
          const Ft = await Qb(Tt.name, Se);
          Ft && (jt = Ft.enName || jt, Zt = Zt || Ft.description, Kt = Kt || Ft.image);
        }
      }
      return !jt && !Zt && !Kt && !Ze ? null : { id: Tt.id, enName: jt, description: Zt, image: Kt, wikiUrl: Ze };
    };
    return (async () => {
      const Tt = await Promise.all($.map(Et));
      et || b((jt) => {
        const Zt = { ...jt };
        return Tt.forEach((Kt) => {
          Kt && (Zt[Kt.id] = Kt);
        }), Zt;
      });
    })(), () => {
      et = !0;
    };
  }, [p, u]);
  const st = M.useMemo(() => R === "ALL" ? p : p.filter(($) => $.category === R), [p, R]), J = V && P ? P : u, bt = M.useCallback(
    ($) => J ? Ly(J.lat, J.lon, $.lat, $.lon) : $.searchDistanceKm,
    [J]
  ), gt = M.useCallback(
    ($) => {
      const et = co[$.category] || co["tourism.sights"], at = v[$.id] || {}, mt = bt($), Et = Gb(mt), Ot = at.enName || $.name, Tt = at.image || "", jt = at.description || "", Zt = V && P ? "from you" : `from ${(u == null ? void 0 : u.cityName) || "center"}`;
      return `
        <div style="width:310px;font-family:system-ui,-apple-system,sans-serif;">
          <div style="width:100%;height:150px;background:linear-gradient(135deg,#6366f1 0%,#a78bfa 100%);overflow:hidden;border-radius:14px 14px 0 0;position:relative;">
            ${Tt ? `<img src="${Tt}" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" />` : ""}
            <div style="position:absolute;bottom:0;left:0;right:0;height:50px;background:linear-gradient(transparent,rgba(0,0,0,0.35));pointer-events:none;"></div>
          </div>
          <div style="padding:14px 16px 16px;">
            <p style="margin:0 0 8px;font-size:16px;font-weight:700;color:#111827;line-height:1.35;">${Ot}</p>
            <span style="display:inline-block;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;padding:3px 8px;border-radius:5px;background:${et.bg};color:${et.text};border:1px solid ${et.border};margin-bottom:10px;">${et.label}</span>
            <p style="margin:0 0 12px;font-size:12px;color:#6b7280;line-height:1.45;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${$.address}</p>
            ${jt ? `<p style="margin:0 0 12px;font-size:12px;color:#4b5563;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${jt} ${at.wikiUrl ? `<a href="${at.wikiUrl}" target="_blank" rel="noopener" style="color:#6366f1;font-weight:600;text-decoration:none;">Read more →</a>` : ""}</p>` : ""}
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px;border-radius:14px;background:#eef2ff;color:#4338ca;">🚶 ${Et} walk</span>
              <span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px;border-radius:14px;background:#f0fdf4;color:#166534;">📍 ${mt} km ${Zt}</span>
            </div>
          </div>
        </div>`;
    },
    [v, bt, V, P, u]
  ), O = M.useRef(gt);
  M.useEffect(() => {
    O.current = gt;
  }, [gt]), M.useEffect(() => {
    !ft.current || w.current || (w.current = ss.map(ft.current, { zoomControl: !1 }).setView([35.0116, 135.7681], 13), ss.control.zoom({ position: "bottomright" }).addTo(w.current), ss.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      maxZoom: 19
    }).addTo(w.current), setTimeout(() => {
      var $;
      return ($ = w.current) == null ? void 0 : $.invalidateSize();
    }, 200));
  }, []), M.useEffect(() => {
    !w.current || !u || (w.current.setView([u.lat, u.lon], 13), setTimeout(() => {
      var $;
      return ($ = w.current) == null ? void 0 : $.invalidateSize();
    }, 200), Object.values(tt.current).forEach(($) => $.remove()), tt.current = {}, st.forEach(($) => {
      const et = ss.marker([$.lat, $.lon]).addTo(w.current).bindPopup(() => O.current($), {
        className: "rich-popup",
        maxWidth: 340,
        minWidth: 310,
        closeButton: !0,
        autoPan: !0,
        autoPanPaddingTopLeft: [16, 90]
      });
      et.on("click", () => W($.id)), tt.current[$.id] = et;
    }));
  }, [u, st]), M.useEffect(() => {
    const $ = tt.current[H], et = p.find((at) => at.id === H);
    $ && et && $.isPopupOpen() && $.setPopupContent(gt(et));
  }, [v, H, p, gt]);
  const F = ($) => {
    W($.id), w.current && (w.current.panTo([$.lat, $.lon], { animate: !0, duration: 0.4 }), setTimeout(() => {
      var et;
      return (et = tt.current[$.id]) == null ? void 0 : et.openPopup();
    }, 350));
  };
  return /* @__PURE__ */ pt.jsxs("div", { style: { fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: "20px", backgroundColor: "#ffffff", borderRadius: "16px", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", border: "1px solid #f3f4f6", maxWidth: "1200px", margin: "0 auto" }, children: [
    /* @__PURE__ */ pt.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }, children: [
      /* @__PURE__ */ pt.jsxs("div", { children: [
        /* @__PURE__ */ pt.jsx("h2", { style: { fontSize: "22px", fontWeight: 700, margin: 0, color: "#111827" }, children: x || !u ? "Finding your destination…" : `Exploring ${u.cityName}` }),
        /* @__PURE__ */ pt.jsx("p", { style: { fontSize: "13px", color: "#6b7280", margin: "4px 0 0" }, children: x || !u ? " " : `${p.length} attraction${p.length !== 1 ? "s" : ""} within 5 km` })
      ] }),
      /* @__PURE__ */ pt.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
        V && P && /* @__PURE__ */ pt.jsx(
          "button",
          {
            onClick: () => dt(!1),
            style: {
              padding: "8px 14px",
              fontSize: "12px",
              fontWeight: 600,
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              backgroundColor: "#fff",
              color: "#6b7280",
              cursor: "pointer"
            },
            children: "Distances from center"
          }
        ),
        /* @__PURE__ */ pt.jsx(
          "button",
          {
            onClick: j,
            disabled: Z,
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 16px",
              fontSize: "12px",
              fontWeight: 600,
              borderRadius: "8px",
              border: V && P ? "1.5px solid #6366f1" : "1px solid #e5e7eb",
              backgroundColor: V && P ? "#eef2ff" : "#fff",
              color: V && P ? "#4338ca" : "#374151",
              cursor: Z ? "default" : "pointer",
              opacity: Z ? 0.6 : 1
            },
            children: Z ? "Locating…" : "📍 Distances from my location"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ pt.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }, children: [
      { key: "ALL", label: "All Sights", bc: "#374151" },
      ...Object.entries(co).map(([$, et]) => ({ key: $, label: et.label, bc: "#e5e7eb" }))
    ].map(({ key: $, label: et, bc: at }) => /* @__PURE__ */ pt.jsx(
      "button",
      {
        onClick: () => D($),
        style: {
          padding: "6px 14px",
          fontSize: "12px",
          fontWeight: 600,
          borderRadius: "20px",
          border: `1px solid ${at}`,
          backgroundColor: R === $ ? "#111827" : "#fff",
          color: R === $ ? "#fff" : "#4b5563",
          cursor: "pointer",
          transition: "all .12s"
        },
        children: et
      },
      $
    )) }),
    /* @__PURE__ */ pt.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px", minHeight: "500px", position: "relative" }, children: [
      /* @__PURE__ */ pt.jsxs("div", { style: { maxHeight: "540px", overflowY: "auto", paddingRight: "4px" }, children: [
        (x || !u || S) && /* @__PURE__ */ pt.jsxs("div", { style: { textAlign: "center", padding: "50px 0" }, children: [
          /* @__PURE__ */ pt.jsx("div", { style: { width: 28, height: 28, margin: "0 auto 12px", border: "3px solid #e5e7eb", borderTopColor: "#6366f1", borderRadius: "50%", animation: "hd-spin .7s linear infinite" } }),
          /* @__PURE__ */ pt.jsx("p", { style: { fontSize: "14px", color: "#6b7280", margin: 0 }, children: x || !u ? "Locating destination…" : "Loading attractions…" })
        ] }),
        k && /* @__PURE__ */ pt.jsx("div", { style: { padding: "12px", backgroundColor: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", color: "#991b1b", fontSize: "13px" }, children: k }),
        !x && u && !S && !k && st.length === 0 && /* @__PURE__ */ pt.jsx("p", { style: { fontSize: "13px", color: "#6b7280", textAlign: "center", marginTop: "40px" }, children: "No sights found for this category." }),
        !x && u && !S && !k && st.map(($) => {
          const et = co[$.category] || co["tourism.sights"], at = v[$.id] || {}, mt = H === $.id, Et = at.enName || $.name, Ot = bt($);
          return /* @__PURE__ */ pt.jsxs(
            "div",
            {
              onClick: () => F($),
              style: {
                display: "flex",
                gap: "12px",
                padding: "14px",
                borderRadius: "10px",
                border: mt ? "2px solid #6366f1" : "1px solid #e5e7eb",
                backgroundColor: mt ? "#f5f3ff" : "#fff",
                marginBottom: "10px",
                cursor: "pointer",
                transition: "all .15s"
              },
              children: [
                /* @__PURE__ */ pt.jsx("div", { style: {
                  width: "52px",
                  height: "52px",
                  borderRadius: "8px",
                  flexShrink: 0,
                  overflow: "hidden",
                  background: at.image ? `url('${at.image}') center/cover no-repeat` : et.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "22px",
                  color: et.text
                }, children: !at.image && et.icon }),
                /* @__PURE__ */ pt.jsxs("div", { style: { minWidth: 0, flex: 1 }, children: [
                  /* @__PURE__ */ pt.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }, children: [
                    /* @__PURE__ */ pt.jsx("h3", { style: { fontSize: "15px", fontWeight: 700, margin: 0, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: Et }),
                    /* @__PURE__ */ pt.jsxs("span", { style: { fontSize: "11px", fontWeight: 700, backgroundColor: "#f3f4f6", padding: "2px 8px", borderRadius: "12px", color: "#374151", whiteSpace: "nowrap" }, children: [
                      Ot,
                      " km"
                    ] })
                  ] }),
                  /* @__PURE__ */ pt.jsx("div", { style: { marginTop: "6px" }, children: /* @__PURE__ */ pt.jsx("span", { style: { fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".5px", padding: "2px 6px", borderRadius: "4px", backgroundColor: et.bg, color: et.text, border: `1px solid ${et.border}` }, children: et.label }) }),
                  at.description ? /* @__PURE__ */ pt.jsx("p", { style: { fontSize: "12px", color: "#6b7280", margin: "8px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: at.description }) : /* @__PURE__ */ pt.jsx("p", { style: { fontSize: "12px", color: "#6b7280", margin: "8px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: $.address })
                ] })
              ]
            },
            $.id
          );
        })
      ] }),
      /* @__PURE__ */ pt.jsx("div", { style: { height: "540px", width: "100%", borderRadius: "12px", overflow: "hidden", border: "1px solid #e5e7eb", position: "relative" }, children: /* @__PURE__ */ pt.jsx("div", { ref: ft, style: { width: "100%", height: "100%" } }) })
    ] })
  ] });
}
/**
 * react-router v7.18.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Wh = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, Qv = /^[\\/]{2}/;
function a1(i, s) {
  return s + i.replace(/\\/g, "/");
}
var Ny = "popstate";
function Dy(i) {
  return typeof i == "object" && i != null && "pathname" in i && "search" in i && "hash" in i && "state" in i && "key" in i;
}
function r1(i = {}) {
  function s(u, d) {
    var S;
    let p = (S = d.state) == null ? void 0 : S.masked, { pathname: g, search: v, hash: b } = p || u.location;
    return Dh(
      "",
      { pathname: g, search: v, hash: b },
      // state defaults to `null` because `window.history.state` does
      d.state && d.state.usr || null,
      d.state && d.state.key || "default",
      p ? {
        pathname: u.location.pathname,
        search: u.location.search,
        hash: u.location.hash
      } : void 0
    );
  }
  function l(u, d) {
    return typeof d == "string" ? d : Ul(d);
  }
  return s1(
    s,
    l,
    null,
    i
  );
}
function Ae(i, s) {
  if (i === !1 || i === null || typeof i > "u")
    throw new Error(s);
}
function Wi(i, s) {
  if (!i) {
    typeof console < "u" && console.warn(s);
    try {
      throw new Error(s);
    } catch {
    }
  }
}
function o1() {
  return Math.random().toString(36).substring(2, 10);
}
function Py(i, s) {
  return {
    usr: i.state,
    key: i.key,
    idx: s,
    masked: i.mask ? {
      pathname: i.pathname,
      search: i.search,
      hash: i.hash
    } : void 0
  };
}
function Dh(i, s, l = null, u, d) {
  return {
    pathname: typeof i == "string" ? i : i.pathname,
    search: "",
    hash: "",
    ...typeof s == "string" ? Ss(s) : s,
    state: l,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: s && s.key || u || o1(),
    mask: d
  };
}
function Ul({
  pathname: i = "/",
  search: s = "",
  hash: l = ""
}) {
  return s && s !== "?" && (i += s.charAt(0) === "?" ? s : "?" + s), l && l !== "#" && (i += l.charAt(0) === "#" ? l : "#" + l), i;
}
function Ss(i) {
  let s = {};
  if (i) {
    let l = i.indexOf("#");
    l >= 0 && (s.hash = i.substring(l), i = i.substring(0, l));
    let u = i.indexOf("?");
    u >= 0 && (s.search = i.substring(u), i = i.substring(0, u)), i && (s.pathname = i);
  }
  return s;
}
function s1(i, s, l, u = {}) {
  let { window: d = document.defaultView, v5Compat: p = !1 } = u, g = d.history, v = "POP", b = null, S = T();
  S == null && (S = 0, g.replaceState({ ...g.state, idx: S }, ""));
  function T() {
    return (g.state || { idx: null }).idx;
  }
  function x() {
    v = "POP";
    let D = T(), H = D == null ? null : D - S;
    S = D, b && b({ action: v, location: R.location, delta: H });
  }
  function z(D, H) {
    v = "PUSH";
    let W = Dy(D) ? D : Dh(R.location, D, H);
    S = T() + 1;
    let Z = Py(W, S), Y = R.createHref(W.mask || W);
    try {
      g.pushState(Z, "", Y);
    } catch (P) {
      if (P instanceof DOMException && P.name === "DataCloneError")
        throw P;
      d.location.assign(Y);
    }
    p && b && b({ action: v, location: R.location, delta: 1 });
  }
  function k(D, H) {
    v = "REPLACE";
    let W = Dy(D) ? D : Dh(R.location, D, H);
    S = T();
    let Z = Py(W, S), Y = R.createHref(W.mask || W);
    g.replaceState(Z, "", Y), p && b && b({ action: v, location: R.location, delta: 0 });
  }
  function A(D) {
    return l1(d, D);
  }
  let R = {
    get action() {
      return v;
    },
    get location() {
      return i(d, g);
    },
    listen(D) {
      if (b)
        throw new Error("A history only accepts one active listener");
      return d.addEventListener(Ny, x), b = D, () => {
        d.removeEventListener(Ny, x), b = null;
      };
    },
    createHref(D) {
      return s(d, D);
    },
    createURL: A,
    encodeLocation(D) {
      let H = A(D);
      return {
        pathname: H.pathname,
        search: H.search,
        hash: H.hash
      };
    },
    push: z,
    replace: k,
    go(D) {
      return g.go(D);
    }
  };
  return R;
}
function l1(i, s, l = !1) {
  let u = "http://localhost";
  i && (u = i.location.origin !== "null" ? i.location.origin : i.location.href), Ae(u, "No window.location.(origin|href) available to create URL");
  let d = typeof s == "string" ? s : Ul(s);
  return d = d.replace(/ $/, "%20"), !l && Qv.test(d) && (d = u + d), new URL(d, u);
}
function Fv(i, s, l = "/") {
  return u1(i, s, l, !1);
}
function u1(i, s, l, u, d) {
  let p = typeof s == "string" ? Ss(s) : s, g = Ra(p.pathname || "/", l);
  if (g == null)
    return null;
  let v = c1(i), b = null, S = S1(g);
  for (let T = 0; b == null && T < v.length; ++T)
    b = b1(
      v[T],
      S,
      u
    );
  return b;
}
function c1(i) {
  let s = Wv(i);
  return f1(s), s;
}
function Wv(i, s = [], l = [], u = "", d = !1) {
  let p = (g, v, b = d, S) => {
    let T = {
      relativePath: S === void 0 ? g.path || "" : S,
      caseSensitive: g.caseSensitive === !0,
      childrenIndex: v,
      route: g
    };
    if (T.relativePath.startsWith("/")) {
      if (!T.relativePath.startsWith(u) && b)
        return;
      Ae(
        T.relativePath.startsWith(u),
        `Absolute route path "${T.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), T.relativePath = T.relativePath.slice(u.length);
    }
    let x = wi([u, T.relativePath]), z = l.concat(T);
    g.children && g.children.length > 0 && (Ae(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      g.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${x}".`
    ), Wv(
      g.children,
      s,
      z,
      x,
      b
    )), !(g.path == null && !g.index) && s.push({
      path: x,
      score: v1(x, g.index),
      routesMeta: z.map((k, A) => {
        let [R, D] = e_(
          k.relativePath,
          k.caseSensitive,
          A === z.length - 1
        );
        return {
          ...k,
          matcher: R,
          compiledParams: D
        };
      })
    });
  };
  return i.forEach((g, v) => {
    var b;
    if (g.path === "" || !((b = g.path) != null && b.includes("?")))
      p(g, v);
    else
      for (let S of Jv(g.path))
        p(g, v, !0, S);
  }), s;
}
function Jv(i) {
  let s = i.split("/");
  if (s.length === 0) return [];
  let [l, ...u] = s, d = l.endsWith("?"), p = l.replace(/\?$/, "");
  if (u.length === 0)
    return d ? [p, ""] : [p];
  let g = Jv(u.join("/")), v = [];
  return v.push(
    ...g.map(
      (b) => b === "" ? p : [p, b].join("/")
    )
  ), d && v.push(...g), v.map(
    (b) => i.startsWith("/") && b === "" ? "/" : b
  );
}
function f1(i) {
  i.sort(
    (s, l) => s.score !== l.score ? l.score - s.score : _1(
      s.routesMeta.map((u) => u.childrenIndex),
      l.routesMeta.map((u) => u.childrenIndex)
    )
  );
}
var d1 = /^:[\w-]+$/, h1 = 3, p1 = 2, m1 = 1, g1 = 10, y1 = -2, Uy = (i) => i === "*";
function v1(i, s) {
  let l = i.split("/"), u = l.length;
  return l.some(Uy) && (u += y1), s && (u += p1), l.filter((d) => !Uy(d)).reduce(
    (d, p) => d + (d1.test(p) ? h1 : p === "" ? m1 : g1),
    u
  );
}
function _1(i, s) {
  return i.length === s.length && i.slice(0, -1).every((u, d) => u === s[d]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    i[i.length - 1] - s[s.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function b1(i, s, l = !1) {
  let { routesMeta: u } = i, d = {}, p = "/", g = [];
  for (let v = 0; v < u.length; ++v) {
    let b = u[v], S = v === u.length - 1, T = p === "/" ? s : s.slice(p.length) || "/", x = {
      path: b.relativePath,
      caseSensitive: b.caseSensitive,
      end: S
    }, z = (
      // Use precomputed matcher if it exists
      b.matcher && b.compiledParams ? t_(
        x,
        T,
        b.matcher,
        b.compiledParams
      ) : qc(x, T)
    ), k = b.route;
    if (!z && S && l && !u[u.length - 1].route.index && (z = qc(
      {
        path: b.relativePath,
        caseSensitive: b.caseSensitive,
        end: !1
      },
      T
    )), !z)
      return null;
    Object.assign(d, z.params), g.push({
      // TODO: Can this as be avoided?
      params: d,
      pathname: wi([p, z.pathname]),
      pathnameBase: T1(
        wi([p, z.pathnameBase])
      ),
      route: k
    }), z.pathnameBase !== "/" && (p = wi([p, z.pathnameBase]));
  }
  return g;
}
function qc(i, s) {
  typeof i == "string" && (i = { path: i, caseSensitive: !1, end: !0 });
  let [l, u] = e_(
    i.path,
    i.caseSensitive,
    i.end
  );
  return t_(i, s, l, u);
}
function t_(i, s, l, u) {
  let d = s.match(l);
  if (!d) return null;
  let p = d[0], g = p.replace(/(.)\/+$/, "$1"), v = d.slice(1);
  return {
    params: u.reduce(
      (S, { paramName: T, isOptional: x }, z) => {
        if (T === "*") {
          let A = v[z] || "";
          g = p.slice(0, p.length - A.length).replace(/(.)\/+$/, "$1");
        }
        const k = v[z];
        return x && !k ? S[T] = void 0 : S[T] = (k || "").replace(/%2F/g, "/"), S;
      },
      {}
    ),
    pathname: p,
    pathnameBase: g,
    pattern: i
  };
}
function e_(i, s = !1, l = !0) {
  Wi(
    i === "*" || !i.endsWith("*") || i.endsWith("/*"),
    `Route path "${i}" will be treated as if it were "${i.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/, "/*")}".`
  );
  let u = [], d = "^" + i.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (g, v, b, S, T) => {
      if (u.push({ paramName: v, isOptional: b != null }), b) {
        let x = T.charAt(S + g.length);
        return x && x !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return i.endsWith("*") ? (u.push({ paramName: "*" }), d += i === "*" || i === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : l ? d += "\\/*$" : i !== "" && i !== "/" && (d += "(?:(?=\\/|$))"), [new RegExp(d, s ? void 0 : "i"), u];
}
function S1(i) {
  try {
    return i.split("/").map((s) => decodeURIComponent(s).replace(/\//g, "%2F")).join("/");
  } catch (s) {
    return Wi(
      !1,
      `The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${s}).`
    ), i;
  }
}
function Ra(i, s) {
  if (s === "/") return i;
  if (!i.toLowerCase().startsWith(s.toLowerCase()))
    return null;
  let l = s.endsWith("/") ? s.length - 1 : s.length, u = i.charAt(l);
  return u && u !== "/" ? null : i.slice(l) || "/";
}
function x1(i, s = "/") {
  let {
    pathname: l,
    search: u = "",
    hash: d = ""
  } = typeof i == "string" ? Ss(i) : i, p;
  return l ? (l = i_(l), l.startsWith("/") ? p = Hy(l.substring(1), "/") : p = Hy(l, s)) : p = s, {
    pathname: p,
    search: C1(u),
    hash: w1(d)
  };
}
function Hy(i, s) {
  let l = Gc(s).split("/");
  return i.split("/").forEach((d) => {
    d === ".." ? l.length > 1 && l.pop() : d !== "." && l.push(d);
  }), l.length > 1 ? l.join("/") : "/";
}
function mh(i, s, l, u) {
  return `Cannot include a '${i}' character in a manually specified \`to.${s}\` field [${JSON.stringify(
    u
  )}].  Please separate it out to the \`to.${l}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function E1(i) {
  return i.filter(
    (s, l) => l === 0 || s.route.path && s.route.path.length > 0
  );
}
function n_(i) {
  let s = E1(i);
  return s.map(
    (l, u) => u === s.length - 1 ? l.pathname : l.pathnameBase
  );
}
function Jh(i, s, l, u = !1) {
  let d;
  typeof i == "string" ? d = Ss(i) : (d = { ...i }, Ae(
    !d.pathname || !d.pathname.includes("?"),
    mh("?", "pathname", "search", d)
  ), Ae(
    !d.pathname || !d.pathname.includes("#"),
    mh("#", "pathname", "hash", d)
  ), Ae(
    !d.search || !d.search.includes("#"),
    mh("#", "search", "hash", d)
  ));
  let p = i === "" || d.pathname === "", g = p ? "/" : d.pathname, v;
  if (g == null)
    v = l;
  else {
    let x = s.length - 1;
    if (!u && g.startsWith("..")) {
      let z = g.split("/");
      for (; z[0] === ".."; )
        z.shift(), x -= 1;
      d.pathname = z.join("/");
    }
    v = x >= 0 ? s[x] : "/";
  }
  let b = x1(d, v), S = g && g !== "/" && g.endsWith("/"), T = (p || g === ".") && l.endsWith("/");
  return !b.pathname.endsWith("/") && (S || T) && (b.pathname += "/"), b;
}
var i_ = (i) => i.replace(/[\\/]{2,}/g, "/"), wi = (i) => i_(i.join("/")), Gc = (i) => i.replace(/\/+$/, ""), T1 = (i) => Gc(i).replace(/^\/*/, "/"), C1 = (i) => !i || i === "?" ? "" : i.startsWith("?") ? i : "?" + i, w1 = (i) => !i || i === "#" ? "" : i.startsWith("#") ? i : "#" + i, M1 = class {
  constructor(i, s, l, u = !1) {
    this.status = i, this.statusText = s || "", this.internal = u, l instanceof Error ? (this.data = l.toString(), this.error = l) : this.data = l;
  }
};
function R1(i) {
  return i != null && typeof i.status == "number" && typeof i.statusText == "string" && typeof i.internal == "boolean" && "data" in i;
}
function z1(i) {
  let s = i.map((l) => l.route.path).filter(Boolean);
  return wi(s) || "/";
}
var a_ = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function r_(i, s) {
  let l = i;
  if (typeof l != "string" || !Wh.test(l))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: l
    };
  let u = l, d = !1;
  if (a_)
    try {
      let p = new URL(window.location.href), g = Qv.test(l) ? new URL(a1(l, p.protocol)) : new URL(l), v = Ra(g.pathname, s);
      g.origin === p.origin && v != null ? l = v + g.search + g.hash : d = !0;
    } catch {
      Wi(
        !1,
        `<Link to="${l}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: u,
    isExternal: d,
    to: l
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var o_ = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  o_
);
var A1 = [
  "GET",
  ...o_
];
new Set(A1);
var O1 = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function L1(i) {
  try {
    return O1.includes(new URL(i).protocol);
  } catch {
    return !1;
  }
}
var xs = M.createContext(null);
xs.displayName = "DataRouter";
var Jc = M.createContext(null);
Jc.displayName = "DataRouterState";
var s_ = M.createContext(!1);
function B1() {
  return M.useContext(s_);
}
var l_ = M.createContext({
  isTransitioning: !1
});
l_.displayName = "ViewTransition";
var k1 = M.createContext(
  /* @__PURE__ */ new Map()
);
k1.displayName = "Fetchers";
var N1 = M.createContext(null);
N1.displayName = "Await";
var di = M.createContext(
  null
);
di.displayName = "Navigation";
var Yl = M.createContext(
  null
);
Yl.displayName = "Location";
var Aa = M.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
Aa.displayName = "Route";
var tp = M.createContext(null);
tp.displayName = "RouteError";
var u_ = "REACT_ROUTER_ERROR", D1 = "REDIRECT", P1 = "ROUTE_ERROR_RESPONSE";
function U1(i) {
  if (i.startsWith(`${u_}:${D1}:{`))
    try {
      let s = JSON.parse(i.slice(28));
      if (typeof s == "object" && s && typeof s.status == "number" && typeof s.statusText == "string" && typeof s.location == "string" && typeof s.reloadDocument == "boolean" && typeof s.replace == "boolean")
        return s;
    } catch {
    }
}
function H1(i) {
  if (i.startsWith(
    `${u_}:${P1}:{`
  ))
    try {
      let s = JSON.parse(i.slice(40));
      if (typeof s == "object" && s && typeof s.status == "number" && typeof s.statusText == "string")
        return new M1(
          s.status,
          s.statusText,
          s.data
        );
    } catch {
    }
}
function Z1(i, { relative: s } = {}) {
  Ae(
    Il(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: l, navigator: u } = M.useContext(di), { hash: d, pathname: p, search: g } = Vl(i, { relative: s }), v = p;
  return l !== "/" && (v = p === "/" ? l : wi([l, p])), u.createHref({ pathname: v, search: g, hash: d });
}
function Il() {
  return M.useContext(Yl) != null;
}
function Ji() {
  return Ae(
    Il(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), M.useContext(Yl).location;
}
var c_ = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function f_(i) {
  M.useContext(di).static || M.useLayoutEffect(i);
}
function d_() {
  let { isDataRoute: i } = M.useContext(Aa);
  return i ? J1() : j1();
}
function j1() {
  Ae(
    Il(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let i = M.useContext(xs), { basename: s, navigator: l } = M.useContext(di), { matches: u } = M.useContext(Aa), { pathname: d } = Ji(), p = JSON.stringify(n_(u)), g = M.useRef(!1);
  return f_(() => {
    g.current = !0;
  }), M.useCallback(
    (b, S = {}) => {
      if (Wi(g.current, c_), !g.current) return;
      if (typeof b == "number") {
        l.go(b);
        return;
      }
      let T = Jh(
        b,
        JSON.parse(p),
        d,
        S.relative === "path"
      );
      i == null && s !== "/" && (T.pathname = T.pathname === "/" ? s : wi([s, T.pathname])), (S.replace ? l.replace : l.push)(
        T,
        S.state,
        S
      );
    },
    [
      s,
      l,
      p,
      d,
      i
    ]
  );
}
M.createContext(null);
function Vl(i, { relative: s } = {}) {
  let { matches: l } = M.useContext(Aa), { pathname: u } = Ji(), d = JSON.stringify(n_(l));
  return M.useMemo(
    () => Jh(
      i,
      JSON.parse(d),
      u,
      s === "path"
    ),
    [i, d, u, s]
  );
}
function $1(i, s) {
  return h_(i, s);
}
function h_(i, s, l) {
  var D;
  Ae(
    Il(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: u } = M.useContext(di), { matches: d } = M.useContext(Aa), p = d[d.length - 1], g = p ? p.params : {}, v = p ? p.pathname : "/", b = p ? p.pathnameBase : "/", S = p && p.route;
  {
    let H = S && S.path || "";
    m_(
      v,
      !S || H.endsWith("*") || H.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${H}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${H}"> to <Route path="${H === "/" ? "*" : `${H}/*`}">.`
    );
  }
  let T = Ji(), x;
  if (s) {
    let H = typeof s == "string" ? Ss(s) : s;
    Ae(
      b === "/" || ((D = H.pathname) == null ? void 0 : D.startsWith(b)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${H.pathname}" was given in the \`location\` prop.`
    ), x = H;
  } else
    x = T;
  let z = x.pathname || "/", k = z;
  if (b !== "/") {
    let H = b.replace(/^\//, "").split("/");
    k = "/" + z.replace(/^\//, "").split("/").slice(H.length).join("/");
  }
  let A = l && l.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    l.state.matches.map(
      (H) => Object.assign(H, {
        route: l.manifest[H.route.id] || H.route
      })
    )
  ) : Fv(i, { pathname: k });
  Wi(
    S || A != null,
    `No routes matched location "${x.pathname}${x.search}${x.hash}" `
  ), Wi(
    A == null || A[A.length - 1].route.element !== void 0 || A[A.length - 1].route.Component !== void 0 || A[A.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${x.pathname}${x.search}${x.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let R = V1(
    A && A.map(
      (H) => Object.assign({}, H, {
        params: Object.assign({}, g, H.params),
        pathname: wi([
          b,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          u.encodeLocation ? u.encodeLocation(
            H.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : H.pathname
        ]),
        pathnameBase: H.pathnameBase === "/" ? b : wi([
          b,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          u.encodeLocation ? u.encodeLocation(
            H.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : H.pathnameBase
        ])
      })
    ),
    d,
    l
  );
  return s && R ? /* @__PURE__ */ M.createElement(
    Yl.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...x
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    R
  ) : R;
}
function q1() {
  let i = W1(), s = R1(i) ? `${i.status} ${i.statusText}` : i instanceof Error ? i.message : JSON.stringify(i), l = i instanceof Error ? i.stack : null, u = "rgba(200,200,200, 0.5)", d = { padding: "0.5rem", backgroundColor: u }, p = { padding: "2px 4px", backgroundColor: u }, g = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    i
  ), g = /* @__PURE__ */ M.createElement(M.Fragment, null, /* @__PURE__ */ M.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ M.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ M.createElement("code", { style: p }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ M.createElement("code", { style: p }, "errorElement"), " prop on your route.")), /* @__PURE__ */ M.createElement(M.Fragment, null, /* @__PURE__ */ M.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ M.createElement("h3", { style: { fontStyle: "italic" } }, s), l ? /* @__PURE__ */ M.createElement("pre", { style: d }, l) : null, g);
}
var G1 = /* @__PURE__ */ M.createElement(q1, null), p_ = class extends M.Component {
  constructor(i) {
    super(i), this.state = {
      location: i.location,
      revalidation: i.revalidation,
      error: i.error
    };
  }
  static getDerivedStateFromError(i) {
    return { error: i };
  }
  static getDerivedStateFromProps(i, s) {
    return s.location !== i.location || s.revalidation !== "idle" && i.revalidation === "idle" ? {
      error: i.error,
      location: i.location,
      revalidation: i.revalidation
    } : {
      error: i.error !== void 0 ? i.error : s.error,
      location: s.location,
      revalidation: i.revalidation || s.revalidation
    };
  }
  componentDidCatch(i, s) {
    this.props.onError ? this.props.onError(i, s) : console.error(
      "React Router caught the following error during render",
      i
    );
  }
  render() {
    let i = this.state.error;
    if (this.context && typeof i == "object" && i && "digest" in i && typeof i.digest == "string") {
      const l = H1(i.digest);
      l && (i = l);
    }
    let s = i !== void 0 ? /* @__PURE__ */ M.createElement(Aa.Provider, { value: this.props.routeContext }, /* @__PURE__ */ M.createElement(
      tp.Provider,
      {
        value: i,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ M.createElement(Y1, { error: i }, s) : s;
  }
};
p_.contextType = s_;
var gh = /* @__PURE__ */ new WeakMap();
function Y1({
  children: i,
  error: s
}) {
  let { basename: l } = M.useContext(di);
  if (typeof s == "object" && s && "digest" in s && typeof s.digest == "string") {
    let u = U1(s.digest);
    if (u) {
      let d = gh.get(s);
      if (d) throw d;
      let p = r_(u.location, l), g = p.absoluteURL || p.to;
      if (L1(g))
        throw new Error("Invalid redirect location");
      if (a_ && !gh.get(s))
        if (p.isExternal || u.reloadDocument)
          window.location.href = g;
        else {
          const v = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(p.to, {
              replace: u.replace
            })
          );
          throw gh.set(s, v), v;
        }
      return /* @__PURE__ */ M.createElement("meta", { httpEquiv: "refresh", content: `0;url=${g}` });
    }
  }
  return i;
}
function I1({ routeContext: i, match: s, children: l }) {
  let u = M.useContext(xs);
  return u && u.static && u.staticContext && (s.route.errorElement || s.route.ErrorBoundary) && (u.staticContext._deepestRenderedBoundaryId = s.route.id), /* @__PURE__ */ M.createElement(Aa.Provider, { value: i }, l);
}
function V1(i, s = [], l) {
  let u = l == null ? void 0 : l.state;
  if (i == null) {
    if (!u)
      return null;
    if (u.errors)
      i = u.matches;
    else if (s.length === 0 && !u.initialized && u.matches.length > 0)
      i = u.matches;
    else
      return null;
  }
  let d = i, p = u == null ? void 0 : u.errors;
  if (p != null) {
    let T = d.findIndex(
      (x) => x.route.id && (p == null ? void 0 : p[x.route.id]) !== void 0
    );
    Ae(
      T >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        p
      ).join(",")}`
    ), d = d.slice(
      0,
      Math.min(d.length, T + 1)
    );
  }
  let g = !1, v = -1;
  if (l && u) {
    g = u.renderFallback;
    for (let T = 0; T < d.length; T++) {
      let x = d[T];
      if ((x.route.HydrateFallback || x.route.hydrateFallbackElement) && (v = T), x.route.id) {
        let { loaderData: z, errors: k } = u, A = x.route.loader && !z.hasOwnProperty(x.route.id) && (!k || k[x.route.id] === void 0);
        if (x.route.lazy || A) {
          l.isStatic && (g = !0), v >= 0 ? d = d.slice(0, v + 1) : d = [d[0]];
          break;
        }
      }
    }
  }
  let b = l == null ? void 0 : l.onError, S = u && b ? (T, x) => {
    var z, k;
    b(T, {
      location: u.location,
      params: ((k = (z = u.matches) == null ? void 0 : z[0]) == null ? void 0 : k.params) ?? {},
      pattern: z1(u.matches),
      errorInfo: x
    });
  } : void 0;
  return d.reduceRight(
    (T, x, z) => {
      let k, A = !1, R = null, D = null;
      u && (k = p && x.route.id ? p[x.route.id] : void 0, R = x.route.errorElement || G1, g && (v < 0 && z === 0 ? (m_(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), A = !0, D = null) : v === z && (A = !0, D = x.route.hydrateFallbackElement || null)));
      let H = s.concat(d.slice(0, z + 1)), W = () => {
        let Z;
        return k ? Z = R : A ? Z = D : x.route.Component ? Z = /* @__PURE__ */ M.createElement(x.route.Component, null) : x.route.element ? Z = x.route.element : Z = T, /* @__PURE__ */ M.createElement(
          I1,
          {
            match: x,
            routeContext: {
              outlet: T,
              matches: H,
              isDataRoute: u != null
            },
            children: Z
          }
        );
      };
      return u && (x.route.ErrorBoundary || x.route.errorElement || z === 0) ? /* @__PURE__ */ M.createElement(
        p_,
        {
          location: u.location,
          revalidation: u.revalidation,
          component: R,
          error: k,
          children: W(),
          routeContext: { outlet: null, matches: H, isDataRoute: !0 },
          onError: S
        }
      ) : W();
    },
    null
  );
}
function ep(i) {
  return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function X1(i) {
  let s = M.useContext(xs);
  return Ae(s, ep(i)), s;
}
function K1(i) {
  let s = M.useContext(Jc);
  return Ae(s, ep(i)), s;
}
function Q1(i) {
  let s = M.useContext(Aa);
  return Ae(s, ep(i)), s;
}
function np(i) {
  let s = Q1(i), l = s.matches[s.matches.length - 1];
  return Ae(
    l.route.id,
    `${i} can only be used on routes that contain a unique "id"`
  ), l.route.id;
}
function F1() {
  return np(
    "useRouteId"
    /* UseRouteId */
  );
}
function W1() {
  var u;
  let i = M.useContext(tp), s = K1(
    "useRouteError"
    /* UseRouteError */
  ), l = np(
    "useRouteError"
    /* UseRouteError */
  );
  return i !== void 0 ? i : (u = s.errors) == null ? void 0 : u[l];
}
function J1() {
  let { router: i } = X1(
    "useNavigate"
    /* UseNavigateStable */
  ), s = np(
    "useNavigate"
    /* UseNavigateStable */
  ), l = M.useRef(!1);
  return f_(() => {
    l.current = !0;
  }), M.useCallback(
    async (d, p = {}) => {
      Wi(l.current, c_), l.current && (typeof d == "number" ? await i.navigate(d) : await i.navigate(d, { fromRouteId: s, ...p }));
    },
    [i, s]
  );
}
var Zy = {};
function m_(i, s, l) {
  !s && !Zy[i] && (Zy[i] = !0, Wi(!1, l));
}
M.memo(tS);
function tS({
  routes: i,
  manifest: s,
  future: l,
  state: u,
  isStatic: d,
  onError: p
}) {
  return h_(i, void 0, {
    manifest: s,
    state: u,
    isStatic: d,
    onError: p
  });
}
function g_(i) {
  Ae(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function eS({
  basename: i = "/",
  children: s = null,
  location: l,
  navigationType: u = "POP",
  navigator: d,
  static: p = !1,
  useTransitions: g
}) {
  Ae(
    !Il(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let v = i.replace(/^\/*/, "/"), b = M.useMemo(
    () => ({
      basename: v,
      navigator: d,
      static: p,
      useTransitions: g,
      future: {}
    }),
    [v, d, p, g]
  );
  typeof l == "string" && (l = Ss(l));
  let {
    pathname: S = "/",
    search: T = "",
    hash: x = "",
    state: z = null,
    key: k = "default",
    mask: A
  } = l, R = M.useMemo(() => {
    let D = Ra(S, v);
    return D == null ? null : {
      location: {
        pathname: D,
        search: T,
        hash: x,
        state: z,
        key: k,
        mask: A
      },
      navigationType: u
    };
  }, [v, S, T, x, z, k, u, A]);
  return Wi(
    R != null,
    `<Router basename="${v}"> is not able to match the URL "${S}${T}${x}" because it does not start with the basename, so the <Router> won't render anything.`
  ), R == null ? null : /* @__PURE__ */ M.createElement(di.Provider, { value: b }, /* @__PURE__ */ M.createElement(Yl.Provider, { children: s, value: R }));
}
function nS({
  children: i,
  location: s
}) {
  return $1(Ph(i), s);
}
function Ph(i, s = []) {
  let l = [];
  return M.Children.forEach(i, (u, d) => {
    if (!M.isValidElement(u))
      return;
    let p = [...s, d];
    if (u.type === M.Fragment) {
      l.push.apply(
        l,
        Ph(u.props.children, p)
      );
      return;
    }
    Ae(
      u.type === g_,
      `[${typeof u.type == "string" ? u.type : u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), Ae(
      !u.props.index || !u.props.children,
      "An index route cannot have child routes."
    );
    let g = {
      id: u.props.id || p.join("-"),
      caseSensitive: u.props.caseSensitive,
      element: u.props.element,
      Component: u.props.Component,
      index: u.props.index,
      path: u.props.path,
      middleware: u.props.middleware,
      loader: u.props.loader,
      action: u.props.action,
      hydrateFallbackElement: u.props.hydrateFallbackElement,
      HydrateFallback: u.props.HydrateFallback,
      errorElement: u.props.errorElement,
      ErrorBoundary: u.props.ErrorBoundary,
      hasErrorBoundary: u.props.hasErrorBoundary === !0 || u.props.ErrorBoundary != null || u.props.errorElement != null,
      shouldRevalidate: u.props.shouldRevalidate,
      handle: u.props.handle,
      lazy: u.props.lazy
    };
    u.props.children && (g.children = Ph(
      u.props.children,
      p
    )), l.push(g);
  }), l;
}
var Dc = "get", Pc = "application/x-www-form-urlencoded";
function tf(i) {
  return typeof HTMLElement < "u" && i instanceof HTMLElement;
}
function iS(i) {
  return tf(i) && i.tagName.toLowerCase() === "button";
}
function aS(i) {
  return tf(i) && i.tagName.toLowerCase() === "form";
}
function rS(i) {
  return tf(i) && i.tagName.toLowerCase() === "input";
}
function oS(i) {
  return !!(i.metaKey || i.altKey || i.ctrlKey || i.shiftKey);
}
function sS(i, s) {
  return i.button === 0 && // Ignore everything but left clicks
  (!s || s === "_self") && // Let browser handle "target=_blank" etc.
  !oS(i);
}
var Mc = null;
function lS() {
  if (Mc === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), Mc = !1;
    } catch {
      Mc = !0;
    }
  return Mc;
}
var uS = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function yh(i) {
  return i != null && !uS.has(i) ? (Wi(
    !1,
    `"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Pc}"`
  ), null) : i;
}
function cS(i, s) {
  let l, u, d, p, g;
  if (aS(i)) {
    let v = i.getAttribute("action");
    u = v ? Ra(v, s) : null, l = i.getAttribute("method") || Dc, d = yh(i.getAttribute("enctype")) || Pc, p = new FormData(i);
  } else if (iS(i) || rS(i) && (i.type === "submit" || i.type === "image")) {
    let v = i.form;
    if (v == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let b = i.getAttribute("formaction") || v.getAttribute("action");
    if (u = b ? Ra(b, s) : null, l = i.getAttribute("formmethod") || v.getAttribute("method") || Dc, d = yh(i.getAttribute("formenctype")) || yh(v.getAttribute("enctype")) || Pc, p = new FormData(v, i), !lS()) {
      let { name: S, type: T, value: x } = i;
      if (T === "image") {
        let z = S ? `${S}.` : "";
        p.append(`${z}x`, "0"), p.append(`${z}y`, "0");
      } else S && p.append(S, x);
    }
  } else {
    if (tf(i))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    l = Dc, u = null, d = Pc, g = i;
  }
  return p && d === "text/plain" && (g = p, p = void 0), { action: u, method: l.toLowerCase(), encType: d, formData: p, body: g };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function ip(i, s) {
  if (i === !1 || i === null || typeof i > "u")
    throw new Error(s);
}
function y_(i, s, l, u) {
  let d = typeof i == "string" ? new URL(
    i,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : i;
  return l ? d.pathname.endsWith("/") ? d.pathname = `${d.pathname}_.${u}` : d.pathname = `${d.pathname}.${u}` : d.pathname === "/" ? d.pathname = `_root.${u}` : s && Ra(d.pathname, s) === "/" ? d.pathname = `${Gc(s)}/_root.${u}` : d.pathname = `${Gc(d.pathname)}.${u}`, d;
}
async function fS(i, s) {
  if (i.id in s)
    return s[i.id];
  try {
    let l = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      i.module
    );
    return s[i.id] = l, l;
  } catch (l) {
    return console.error(
      `Error loading route module \`${i.module}\`, reloading page...`
    ), console.error(l), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function dS(i) {
  return i == null ? !1 : i.href == null ? i.rel === "preload" && typeof i.imageSrcSet == "string" && typeof i.imageSizes == "string" : typeof i.rel == "string" && typeof i.href == "string";
}
async function hS(i, s, l) {
  let u = await Promise.all(
    i.map(async (d) => {
      let p = s.routes[d.route.id];
      if (p) {
        let g = await fS(p, l);
        return g.links ? g.links() : [];
      }
      return [];
    })
  );
  return yS(
    u.flat(1).filter(dS).filter((d) => d.rel === "stylesheet" || d.rel === "preload").map(
      (d) => d.rel === "stylesheet" ? { ...d, rel: "prefetch", as: "style" } : { ...d, rel: "prefetch" }
    )
  );
}
function jy(i, s, l, u, d, p) {
  let g = (b, S) => l[S] ? b.route.id !== l[S].route.id : !0, v = (b, S) => {
    var T;
    return (
      // param change, /users/123 -> /users/456
      l[S].pathname !== b.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((T = l[S].route.path) == null ? void 0 : T.endsWith("*")) && l[S].params["*"] !== b.params["*"]
    );
  };
  return p === "assets" ? s.filter(
    (b, S) => g(b, S) || v(b, S)
  ) : p === "data" ? s.filter((b, S) => {
    var x;
    let T = u.routes[b.route.id];
    if (!T || !T.hasLoader)
      return !1;
    if (g(b, S) || v(b, S))
      return !0;
    if (b.route.shouldRevalidate) {
      let z = b.route.shouldRevalidate({
        currentUrl: new URL(
          d.pathname + d.search + d.hash,
          window.origin
        ),
        currentParams: ((x = l[0]) == null ? void 0 : x.params) || {},
        nextUrl: new URL(i, window.origin),
        nextParams: b.params,
        defaultShouldRevalidate: !0
      });
      if (typeof z == "boolean")
        return z;
    }
    return !0;
  }) : [];
}
function pS(i, s, { includeHydrateFallback: l } = {}) {
  return mS(
    i.map((u) => {
      let d = s.routes[u.route.id];
      if (!d) return [];
      let p = [d.module];
      return d.clientActionModule && (p = p.concat(d.clientActionModule)), d.clientLoaderModule && (p = p.concat(d.clientLoaderModule)), l && d.hydrateFallbackModule && (p = p.concat(d.hydrateFallbackModule)), d.imports && (p = p.concat(d.imports)), p;
    }).flat(1)
  );
}
function mS(i) {
  return [...new Set(i)];
}
function gS(i) {
  let s = {}, l = Object.keys(i).sort();
  for (let u of l)
    s[u] = i[u];
  return s;
}
function yS(i, s) {
  let l = /* @__PURE__ */ new Set();
  return new Set(s), i.reduce((u, d) => {
    let p = JSON.stringify(gS(d));
    return l.has(p) || (l.add(p), u.push({ key: p, link: d })), u;
  }, []);
}
function ap() {
  let i = M.useContext(xs);
  return ip(
    i,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), i;
}
function vS() {
  let i = M.useContext(Jc);
  return ip(
    i,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), i;
}
var rp = M.createContext(void 0);
rp.displayName = "FrameworkContext";
function ef() {
  let i = M.useContext(rp);
  return ip(
    i,
    "You must render this element inside a <HydratedRouter> element"
  ), i;
}
function _S(i, s) {
  let l = M.useContext(rp), [u, d] = M.useState(!1), [p, g] = M.useState(!1), { onFocus: v, onBlur: b, onMouseEnter: S, onMouseLeave: T, onTouchStart: x } = s, z = M.useRef(null);
  M.useEffect(() => {
    if (i === "render" && g(!0), i === "viewport") {
      let R = (H) => {
        H.forEach((W) => {
          g(W.isIntersecting);
        });
      }, D = new IntersectionObserver(R, { threshold: 0.5 });
      return z.current && D.observe(z.current), () => {
        D.disconnect();
      };
    }
  }, [i]), M.useEffect(() => {
    if (u) {
      let R = setTimeout(() => {
        g(!0);
      }, 100);
      return () => {
        clearTimeout(R);
      };
    }
  }, [u]);
  let k = () => {
    d(!0);
  }, A = () => {
    d(!1), g(!1);
  };
  return l ? i !== "intent" ? [p, z, {}] : [
    p,
    z,
    {
      onFocus: Rl(v, k),
      onBlur: Rl(b, A),
      onMouseEnter: Rl(S, k),
      onMouseLeave: Rl(T, A),
      onTouchStart: Rl(x, k)
    }
  ] : [!1, z, {}];
}
function Rl(i, s) {
  return (l) => {
    i && i(l), l.defaultPrevented || s(l);
  };
}
function bS({ page: i, ...s }) {
  let l = B1(), { nonce: u } = ef(), { router: d } = ap(), p = M.useMemo(
    () => Fv(d.routes, i, d.basename),
    [d.routes, i, d.basename]
  );
  return p ? (s.nonce == null && u && (s = { ...s, nonce: u }), l ? /* @__PURE__ */ M.createElement(xS, { page: i, matches: p, ...s }) : /* @__PURE__ */ M.createElement(ES, { page: i, matches: p, ...s })) : null;
}
function SS(i) {
  let { manifest: s, routeModules: l } = ef(), [u, d] = M.useState([]);
  return M.useEffect(() => {
    let p = !1;
    return hS(i, s, l).then(
      (g) => {
        p || d(g);
      }
    ), () => {
      p = !0;
    };
  }, [i, s, l]), u;
}
function xS({
  page: i,
  matches: s,
  ...l
}) {
  let u = Ji(), { future: d } = ef(), { basename: p } = ap(), g = M.useMemo(() => {
    if (i === u.pathname + u.search + u.hash)
      return [];
    let v = y_(
      i,
      p,
      d.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), b = !1, S = [];
    for (let T of s)
      typeof T.route.shouldRevalidate == "function" ? b = !0 : S.push(T.route.id);
    return b && S.length > 0 && v.searchParams.set("_routes", S.join(",")), [v.pathname + v.search];
  }, [
    p,
    d.v8_trailingSlashAwareDataRequests,
    i,
    u,
    s
  ]);
  return /* @__PURE__ */ M.createElement(M.Fragment, null, g.map((v) => /* @__PURE__ */ M.createElement("link", { key: v, rel: "prefetch", as: "fetch", href: v, ...l })));
}
function ES({
  page: i,
  matches: s,
  ...l
}) {
  let u = Ji(), { future: d, manifest: p, routeModules: g } = ef(), { basename: v } = ap(), { loaderData: b, matches: S } = vS(), T = M.useMemo(
    () => jy(
      i,
      s,
      S,
      p,
      u,
      "data"
    ),
    [i, s, S, p, u]
  ), x = M.useMemo(
    () => jy(
      i,
      s,
      S,
      p,
      u,
      "assets"
    ),
    [i, s, S, p, u]
  ), z = M.useMemo(() => {
    if (i === u.pathname + u.search + u.hash)
      return [];
    let R = /* @__PURE__ */ new Set(), D = !1;
    if (s.forEach((W) => {
      var Y;
      let Z = p.routes[W.route.id];
      !Z || !Z.hasLoader || (!T.some((P) => P.route.id === W.route.id) && W.route.id in b && ((Y = g[W.route.id]) != null && Y.shouldRevalidate) || Z.hasClientLoader ? D = !0 : R.add(W.route.id));
    }), R.size === 0)
      return [];
    let H = y_(
      i,
      v,
      d.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return D && R.size > 0 && H.searchParams.set(
      "_routes",
      s.filter((W) => R.has(W.route.id)).map((W) => W.route.id).join(",")
    ), [H.pathname + H.search];
  }, [
    v,
    d.v8_trailingSlashAwareDataRequests,
    b,
    u,
    p,
    T,
    s,
    i,
    g
  ]), k = M.useMemo(
    () => pS(x, p),
    [x, p]
  ), A = SS(x);
  return /* @__PURE__ */ M.createElement(M.Fragment, null, z.map((R) => /* @__PURE__ */ M.createElement("link", { key: R, rel: "prefetch", as: "fetch", href: R, ...l })), k.map((R) => /* @__PURE__ */ M.createElement("link", { key: R, rel: "modulepreload", href: R, ...l })), A.map(({ key: R, link: D }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ M.createElement(
      "link",
      {
        key: R,
        nonce: l.nonce,
        ...D,
        crossOrigin: D.crossOrigin ?? l.crossOrigin
      }
    )
  )));
}
function TS(...i) {
  return (s) => {
    i.forEach((l) => {
      typeof l == "function" ? l(s) : l != null && (l.current = s);
    });
  };
}
var CS = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  CS && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.2");
} catch {
}
function wS({
  basename: i,
  children: s,
  useTransitions: l,
  window: u
}) {
  let d = M.useRef();
  d.current == null && (d.current = r1({ window: u, v5Compat: !0 }));
  let p = d.current, [g, v] = M.useState({
    action: p.action,
    location: p.location
  }), b = M.useCallback(
    (S) => {
      l === !1 ? v(S) : M.startTransition(() => v(S));
    },
    [l]
  );
  return M.useLayoutEffect(() => p.listen(b), [p, b]), /* @__PURE__ */ M.createElement(
    eS,
    {
      basename: i,
      children: s,
      location: g.location,
      navigationType: g.action,
      navigator: p,
      useTransitions: l
    }
  );
}
var v_ = M.forwardRef(
  function({
    onClick: s,
    discover: l = "render",
    prefetch: u = "none",
    relative: d,
    reloadDocument: p,
    replace: g,
    mask: v,
    state: b,
    target: S,
    to: T,
    preventScrollReset: x,
    viewTransition: z,
    defaultShouldRevalidate: k,
    ...A
  }, R) {
    let { basename: D, navigator: H, useTransitions: W } = M.useContext(di), Z = typeof T == "string" && Wh.test(T), Y = r_(T, D);
    T = Y.to;
    let P = Z1(T, { relative: d }), nt = Ji(), V = null;
    if (v) {
      let yt = Jh(
        v,
        [],
        nt.mask ? nt.mask.pathname : "/",
        !0
      );
      D !== "/" && (yt.pathname = yt.pathname === "/" ? D : wi([D, yt.pathname])), V = H.createHref(yt);
    }
    let [dt, ft, w] = _S(
      u,
      A
    ), tt = AS(T, {
      replace: g,
      mask: v,
      state: b,
      target: S,
      preventScrollReset: x,
      relative: d,
      viewTransition: z,
      defaultShouldRevalidate: k,
      useTransitions: W
    });
    function ht(yt) {
      s && s(yt), yt.defaultPrevented || tt(yt);
    }
    let vt = !(Y.isExternal || p), _t = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ M.createElement(
        "a",
        {
          ...A,
          ...w,
          href: (vt ? V : void 0) || Y.absoluteURL || P,
          onClick: vt ? ht : s,
          ref: TS(R, ft),
          target: S,
          "data-discover": !Z && l === "render" ? "true" : void 0
        }
      )
    );
    return dt && !Z ? /* @__PURE__ */ M.createElement(M.Fragment, null, _t, /* @__PURE__ */ M.createElement(bS, { page: P })) : _t;
  }
);
v_.displayName = "Link";
var MS = M.forwardRef(
  function({
    "aria-current": s = "page",
    caseSensitive: l = !1,
    className: u = "",
    end: d = !1,
    style: p,
    to: g,
    viewTransition: v,
    children: b,
    ...S
  }, T) {
    let x = Vl(g, { relative: S.relative }), z = Ji(), k = M.useContext(Jc), { navigator: A, basename: R } = M.useContext(di), D = k != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    NS(x) && v === !0, H = A.encodeLocation ? A.encodeLocation(x).pathname : x.pathname, W = z.pathname, Z = k && k.navigation && k.navigation.location ? k.navigation.location.pathname : null;
    l || (W = W.toLowerCase(), Z = Z ? Z.toLowerCase() : null, H = H.toLowerCase()), Z && R && (Z = Ra(Z, R) || Z);
    const Y = H !== "/" && H.endsWith("/") ? H.length - 1 : H.length;
    let P = W === H || !d && W.startsWith(H) && W.charAt(Y) === "/", nt = Z != null && (Z === H || !d && Z.startsWith(H) && Z.charAt(H.length) === "/"), V = {
      isActive: P,
      isPending: nt,
      isTransitioning: D
    }, dt = P ? s : void 0, ft;
    typeof u == "function" ? ft = u(V) : ft = [
      u,
      P ? "active" : null,
      nt ? "pending" : null,
      D ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let w = typeof p == "function" ? p(V) : p;
    return /* @__PURE__ */ M.createElement(
      v_,
      {
        ...S,
        "aria-current": dt,
        className: ft,
        ref: T,
        style: w,
        to: g,
        viewTransition: v
      },
      typeof b == "function" ? b(V) : b
    );
  }
);
MS.displayName = "NavLink";
var RS = M.forwardRef(
  ({
    discover: i = "render",
    fetcherKey: s,
    navigate: l,
    reloadDocument: u,
    replace: d,
    state: p,
    method: g = Dc,
    action: v,
    onSubmit: b,
    relative: S,
    preventScrollReset: T,
    viewTransition: x,
    defaultShouldRevalidate: z,
    ...k
  }, A) => {
    let { useTransitions: R } = M.useContext(di), D = BS(), H = kS(v, { relative: S }), W = g.toLowerCase() === "get" ? "get" : "post", Z = typeof v == "string" && Wh.test(v), Y = (P) => {
      if (b && b(P), P.defaultPrevented) return;
      P.preventDefault();
      let nt = P.nativeEvent.submitter, V = (nt == null ? void 0 : nt.getAttribute("formmethod")) || g, dt = () => D(nt || P.currentTarget, {
        fetcherKey: s,
        method: V,
        navigate: l,
        replace: d,
        state: p,
        relative: S,
        preventScrollReset: T,
        viewTransition: x,
        defaultShouldRevalidate: z
      });
      R && l !== !1 ? M.startTransition(() => dt()) : dt();
    };
    return /* @__PURE__ */ M.createElement(
      "form",
      {
        ref: A,
        method: W,
        action: H,
        onSubmit: u ? b : Y,
        ...k,
        "data-discover": !Z && i === "render" ? "true" : void 0
      }
    );
  }
);
RS.displayName = "Form";
function zS(i) {
  return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function __(i) {
  let s = M.useContext(xs);
  return Ae(s, zS(i)), s;
}
function AS(i, {
  target: s,
  replace: l,
  mask: u,
  state: d,
  preventScrollReset: p,
  relative: g,
  viewTransition: v,
  defaultShouldRevalidate: b,
  useTransitions: S
} = {}) {
  let T = d_(), x = Ji(), z = Vl(i, { relative: g });
  return M.useCallback(
    (k) => {
      if (sS(k, s)) {
        k.preventDefault();
        let A = l !== void 0 ? l : Ul(x) === Ul(z), R = () => T(i, {
          replace: A,
          mask: u,
          state: d,
          preventScrollReset: p,
          relative: g,
          viewTransition: v,
          defaultShouldRevalidate: b
        });
        S ? M.startTransition(() => R()) : R();
      }
    },
    [
      x,
      T,
      z,
      l,
      u,
      d,
      s,
      i,
      p,
      g,
      v,
      b,
      S
    ]
  );
}
var OS = 0, LS = () => `__${String(++OS)}__`;
function BS() {
  let { router: i } = __(
    "useSubmit"
    /* UseSubmit */
  ), { basename: s } = M.useContext(di), l = F1(), u = i.fetch, d = i.navigate;
  return M.useCallback(
    async (p, g = {}) => {
      let { action: v, method: b, encType: S, formData: T, body: x } = cS(
        p,
        s
      );
      if (g.navigate === !1) {
        let z = g.fetcherKey || LS();
        await u(z, l, g.action || v, {
          defaultShouldRevalidate: g.defaultShouldRevalidate,
          preventScrollReset: g.preventScrollReset,
          formData: T,
          body: x,
          formMethod: g.method || b,
          formEncType: g.encType || S,
          flushSync: g.flushSync
        });
      } else
        await d(g.action || v, {
          defaultShouldRevalidate: g.defaultShouldRevalidate,
          preventScrollReset: g.preventScrollReset,
          formData: T,
          body: x,
          formMethod: g.method || b,
          formEncType: g.encType || S,
          replace: g.replace,
          state: g.state,
          fromRouteId: l,
          flushSync: g.flushSync,
          viewTransition: g.viewTransition
        });
    },
    [u, d, s, l]
  );
}
function kS(i, { relative: s } = {}) {
  let { basename: l } = M.useContext(di), u = M.useContext(Aa);
  Ae(u, "useFormAction must be used inside a RouteContext");
  let [d] = u.matches.slice(-1), p = { ...Vl(i || ".", { relative: s }) }, g = Ji();
  if (i == null) {
    p.search = g.search;
    let v = new URLSearchParams(p.search), b = v.getAll("index");
    if (b.some((T) => T === "")) {
      v.delete("index"), b.filter((x) => x).forEach((x) => v.append("index", x));
      let T = v.toString();
      p.search = T ? `?${T}` : "";
    }
  }
  return (!i || i === ".") && d.route.index && (p.search = p.search ? p.search.replace(/^\?/, "?index&") : "?index"), l !== "/" && (p.pathname = p.pathname === "/" ? l : wi([l, p.pathname])), Ul(p);
}
function NS(i, { relative: s } = {}) {
  let l = M.useContext(l_);
  Ae(
    l != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: u } = __(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), d = Vl(i, { relative: s });
  if (!l.isTransitioning)
    return !1;
  let p = Ra(l.currentLocation.pathname, u) || l.currentLocation.pathname, g = Ra(l.nextLocation.pathname, u) || l.nextLocation.pathname;
  return qc(d.pathname, g) != null || qc(d.pathname, p) != null;
}
var vh = { exports: {} }, yn = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $y;
function DS() {
  if ($y) return yn;
  $y = 1;
  var i = Fh();
  function s(b) {
    var S = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        S += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + b + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var u = {
    d: {
      f: l,
      r: function() {
        throw Error(s(522));
      },
      D: l,
      C: l,
      L: l,
      m: l,
      X: l,
      S: l,
      M: l
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function p(b, S, T) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: x == null ? null : "" + x,
      children: b,
      containerInfo: S,
      implementation: T
    };
  }
  var g = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(b, S) {
    if (b === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return yn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, yn.createPortal = function(b, S) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(s(299));
    return p(b, S, null, T);
  }, yn.flushSync = function(b) {
    var S = g.T, T = u.p;
    try {
      if (g.T = null, u.p = 2, b) return b();
    } finally {
      g.T = S, u.p = T, u.d.f();
    }
  }, yn.preconnect = function(b, S) {
    typeof b == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, u.d.C(b, S));
  }, yn.prefetchDNS = function(b) {
    typeof b == "string" && u.d.D(b);
  }, yn.preinit = function(b, S) {
    if (typeof b == "string" && S && typeof S.as == "string") {
      var T = S.as, x = v(T, S.crossOrigin), z = typeof S.integrity == "string" ? S.integrity : void 0, k = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      T === "style" ? u.d.S(
        b,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: x,
          integrity: z,
          fetchPriority: k
        }
      ) : T === "script" && u.d.X(b, {
        crossOrigin: x,
        integrity: z,
        fetchPriority: k,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, yn.preinitModule = function(b, S) {
    if (typeof b == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var T = v(
            S.as,
            S.crossOrigin
          );
          u.d.M(b, {
            crossOrigin: T,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0
          });
        }
      } else S == null && u.d.M(b);
  }, yn.preload = function(b, S) {
    if (typeof b == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var T = S.as, x = v(T, S.crossOrigin);
      u.d.L(b, T, {
        crossOrigin: x,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, yn.preloadModule = function(b, S) {
    if (typeof b == "string")
      if (S) {
        var T = v(S.as, S.crossOrigin);
        u.d.m(b, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: T,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0
        });
      } else u.d.m(b);
  }, yn.requestFormReset = function(b) {
    u.d.r(b);
  }, yn.unstable_batchedUpdates = function(b, S) {
    return b(S);
  }, yn.useFormState = function(b, S, T) {
    return g.H.useFormState(b, S, T);
  }, yn.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, yn.version = "19.2.8", yn;
}
var qy;
function b_() {
  if (qy) return vh.exports;
  qy = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (s) {
        console.error(s);
      }
  }
  return i(), vh.exports = DS(), vh.exports;
}
var S_ = b_();
const Rc = /* @__PURE__ */ Wc(S_);
function go(i, ...s) {
  const l = new URL(`https://mui.com/production-error/?code=${i}`);
  return s.forEach((u) => l.searchParams.append("args[]", u)), `Minified MUI error #${i}; visit ${l} for the full message.`;
}
const Qi = "$$material";
function Yc() {
  return Yc = Object.assign ? Object.assign.bind() : function(i) {
    for (var s = 1; s < arguments.length; s++) {
      var l = arguments[s];
      for (var u in l) ({}).hasOwnProperty.call(l, u) && (i[u] = l[u]);
    }
    return i;
  }, Yc.apply(null, arguments);
}
function PS(i) {
  if (i.sheet)
    return i.sheet;
  for (var s = 0; s < document.styleSheets.length; s++)
    if (document.styleSheets[s].ownerNode === i)
      return document.styleSheets[s];
}
function US(i) {
  var s = document.createElement("style");
  return s.setAttribute("data-emotion", i.key), i.nonce !== void 0 && s.setAttribute("nonce", i.nonce), s.appendChild(document.createTextNode("")), s.setAttribute("data-s", ""), s;
}
var x_ = /* @__PURE__ */ (function() {
  function i(l) {
    var u = this;
    this._insertTag = function(d) {
      var p;
      u.tags.length === 0 ? u.insertionPoint ? p = u.insertionPoint.nextSibling : u.prepend ? p = u.container.firstChild : p = u.before : p = u.tags[u.tags.length - 1].nextSibling, u.container.insertBefore(d, p), u.tags.push(d);
    }, this.isSpeedy = l.speedy === void 0 ? !0 : l.speedy, this.tags = [], this.ctr = 0, this.nonce = l.nonce, this.key = l.key, this.container = l.container, this.prepend = l.prepend, this.insertionPoint = l.insertionPoint, this.before = null;
  }
  var s = i.prototype;
  return s.hydrate = function(u) {
    u.forEach(this._insertTag);
  }, s.insert = function(u) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(US(this));
    var d = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var p = PS(d);
      try {
        p.insertRule(u, p.cssRules.length);
      } catch {
      }
    } else
      d.appendChild(document.createTextNode(u));
    this.ctr++;
  }, s.flush = function() {
    this.tags.forEach(function(u) {
      var d;
      return (d = u.parentNode) == null ? void 0 : d.removeChild(u);
    }), this.tags = [], this.ctr = 0;
  }, i;
})(), vn = "-ms-", Ic = "-moz-", ie = "-webkit-", E_ = "comm", op = "rule", sp = "decl", HS = "@import", T_ = "@keyframes", ZS = "@layer", jS = Math.abs, nf = String.fromCharCode, $S = Object.assign;
function qS(i, s) {
  return dn(i, 0) ^ 45 ? (((s << 2 ^ dn(i, 0)) << 2 ^ dn(i, 1)) << 2 ^ dn(i, 2)) << 2 ^ dn(i, 3) : 0;
}
function C_(i) {
  return i.trim();
}
function GS(i, s) {
  return (i = s.exec(i)) ? i[0] : i;
}
function ae(i, s, l) {
  return i.replace(s, l);
}
function Uh(i, s) {
  return i.indexOf(s);
}
function dn(i, s) {
  return i.charCodeAt(s) | 0;
}
function Hl(i, s, l) {
  return i.slice(s, l);
}
function Yi(i) {
  return i.length;
}
function lp(i) {
  return i.length;
}
function zc(i, s) {
  return s.push(i), i;
}
function YS(i, s) {
  return i.map(s).join("");
}
var af = 1, vs = 1, w_ = 0, Pn = 0, Xe = 0, Es = "";
function rf(i, s, l, u, d, p, g) {
  return { value: i, root: s, parent: l, type: u, props: d, children: p, line: af, column: vs, length: g, return: "" };
}
function zl(i, s) {
  return $S(rf("", null, null, "", null, null, 0), i, { length: -i.length }, s);
}
function IS() {
  return Xe;
}
function VS() {
  return Xe = Pn > 0 ? dn(Es, --Pn) : 0, vs--, Xe === 10 && (vs = 1, af--), Xe;
}
function Kn() {
  return Xe = Pn < w_ ? dn(Es, Pn++) : 0, vs++, Xe === 10 && (vs = 1, af++), Xe;
}
function Fi() {
  return dn(Es, Pn);
}
function Uc() {
  return Pn;
}
function Xl(i, s) {
  return Hl(Es, i, s);
}
function Zl(i) {
  switch (i) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function M_(i) {
  return af = vs = 1, w_ = Yi(Es = i), Pn = 0, [];
}
function R_(i) {
  return Es = "", i;
}
function Hc(i) {
  return C_(Xl(Pn - 1, Hh(i === 91 ? i + 2 : i === 40 ? i + 1 : i)));
}
function XS(i) {
  for (; (Xe = Fi()) && Xe < 33; )
    Kn();
  return Zl(i) > 2 || Zl(Xe) > 3 ? "" : " ";
}
function KS(i, s) {
  for (; --s && Kn() && !(Xe < 48 || Xe > 102 || Xe > 57 && Xe < 65 || Xe > 70 && Xe < 97); )
    ;
  return Xl(i, Uc() + (s < 6 && Fi() == 32 && Kn() == 32));
}
function Hh(i) {
  for (; Kn(); )
    switch (Xe) {
      // ] ) " '
      case i:
        return Pn;
      // " '
      case 34:
      case 39:
        i !== 34 && i !== 39 && Hh(Xe);
        break;
      // (
      case 40:
        i === 41 && Hh(i);
        break;
      // \
      case 92:
        Kn();
        break;
    }
  return Pn;
}
function QS(i, s) {
  for (; Kn() && i + Xe !== 57; )
    if (i + Xe === 84 && Fi() === 47)
      break;
  return "/*" + Xl(s, Pn - 1) + "*" + nf(i === 47 ? i : Kn());
}
function FS(i) {
  for (; !Zl(Fi()); )
    Kn();
  return Xl(i, Pn);
}
function WS(i) {
  return R_(Zc("", null, null, null, [""], i = M_(i), 0, [0], i));
}
function Zc(i, s, l, u, d, p, g, v, b) {
  for (var S = 0, T = 0, x = g, z = 0, k = 0, A = 0, R = 1, D = 1, H = 1, W = 0, Z = "", Y = d, P = p, nt = u, V = Z; D; )
    switch (A = W, W = Kn()) {
      // (
      case 40:
        if (A != 108 && dn(V, x - 1) == 58) {
          Uh(V += ae(Hc(W), "&", "&\f"), "&\f") != -1 && (H = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        V += Hc(W);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        V += XS(A);
        break;
      // \
      case 92:
        V += KS(Uc() - 1, 7);
        continue;
      // /
      case 47:
        switch (Fi()) {
          case 42:
          case 47:
            zc(JS(QS(Kn(), Uc()), s, l), b);
            break;
          default:
            V += "/";
        }
        break;
      // {
      case 123 * R:
        v[S++] = Yi(V) * H;
      // } ; \0
      case 125 * R:
      case 59:
      case 0:
        switch (W) {
          // \0 }
          case 0:
          case 125:
            D = 0;
          // ;
          case 59 + T:
            H == -1 && (V = ae(V, /\f/g, "")), k > 0 && Yi(V) - x && zc(k > 32 ? Yy(V + ";", u, l, x - 1) : Yy(ae(V, " ", "") + ";", u, l, x - 2), b);
            break;
          // @ ;
          case 59:
            V += ";";
          // { rule/at-rule
          default:
            if (zc(nt = Gy(V, s, l, S, T, d, v, Z, Y = [], P = [], x), p), W === 123)
              if (T === 0)
                Zc(V, s, nt, nt, Y, p, x, v, P);
              else
                switch (z === 99 && dn(V, 3) === 110 ? 100 : z) {
                  // d l m s
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    Zc(i, nt, nt, u && zc(Gy(i, nt, nt, 0, 0, d, v, Z, d, Y = [], x), P), d, P, x, v, u ? Y : P);
                    break;
                  default:
                    Zc(V, nt, nt, nt, [""], P, 0, v, P);
                }
        }
        S = T = k = 0, R = H = 1, Z = V = "", x = g;
        break;
      // :
      case 58:
        x = 1 + Yi(V), k = A;
      default:
        if (R < 1) {
          if (W == 123)
            --R;
          else if (W == 125 && R++ == 0 && VS() == 125)
            continue;
        }
        switch (V += nf(W), W * R) {
          // &
          case 38:
            H = T > 0 ? 1 : (V += "\f", -1);
            break;
          // ,
          case 44:
            v[S++] = (Yi(V) - 1) * H, H = 1;
            break;
          // @
          case 64:
            Fi() === 45 && (V += Hc(Kn())), z = Fi(), T = x = Yi(Z = V += FS(Uc())), W++;
            break;
          // -
          case 45:
            A === 45 && Yi(V) == 2 && (R = 0);
        }
    }
  return p;
}
function Gy(i, s, l, u, d, p, g, v, b, S, T) {
  for (var x = d - 1, z = d === 0 ? p : [""], k = lp(z), A = 0, R = 0, D = 0; A < u; ++A)
    for (var H = 0, W = Hl(i, x + 1, x = jS(R = g[A])), Z = i; H < k; ++H)
      (Z = C_(R > 0 ? z[H] + " " + W : ae(W, /&\f/g, z[H]))) && (b[D++] = Z);
  return rf(i, s, l, d === 0 ? op : v, b, S, T);
}
function JS(i, s, l) {
  return rf(i, s, l, E_, nf(IS()), Hl(i, 2, -2), 0);
}
function Yy(i, s, l, u) {
  return rf(i, s, l, sp, Hl(i, 0, u), Hl(i, u + 1, -1), u);
}
function ms(i, s) {
  for (var l = "", u = lp(i), d = 0; d < u; d++)
    l += s(i[d], d, i, s) || "";
  return l;
}
function tx(i, s, l, u) {
  switch (i.type) {
    case ZS:
      if (i.children.length) break;
    case HS:
    case sp:
      return i.return = i.return || i.value;
    case E_:
      return "";
    case T_:
      return i.return = i.value + "{" + ms(i.children, u) + "}";
    case op:
      i.value = i.props.join(",");
  }
  return Yi(l = ms(i.children, u)) ? i.return = i.value + "{" + l + "}" : "";
}
function ex(i) {
  var s = lp(i);
  return function(l, u, d, p) {
    for (var g = "", v = 0; v < s; v++)
      g += i[v](l, u, d, p) || "";
    return g;
  };
}
function nx(i) {
  return function(s) {
    s.root || (s = s.return) && i(s);
  };
}
function z_(i) {
  var s = /* @__PURE__ */ Object.create(null);
  return function(l) {
    return s[l] === void 0 && (s[l] = i(l)), s[l];
  };
}
var ix = function(s, l, u) {
  for (var d = 0, p = 0; d = p, p = Fi(), d === 38 && p === 12 && (l[u] = 1), !Zl(p); )
    Kn();
  return Xl(s, Pn);
}, ax = function(s, l) {
  var u = -1, d = 44;
  do
    switch (Zl(d)) {
      case 0:
        d === 38 && Fi() === 12 && (l[u] = 1), s[u] += ix(Pn - 1, l, u);
        break;
      case 2:
        s[u] += Hc(d);
        break;
      case 4:
        if (d === 44) {
          s[++u] = Fi() === 58 ? "&\f" : "", l[u] = s[u].length;
          break;
        }
      // fallthrough
      default:
        s[u] += nf(d);
    }
  while (d = Kn());
  return s;
}, rx = function(s, l) {
  return R_(ax(M_(s), l));
}, Iy = /* @__PURE__ */ new WeakMap(), ox = function(s) {
  if (!(s.type !== "rule" || !s.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  s.length < 1)) {
    for (var l = s.value, u = s.parent, d = s.column === u.column && s.line === u.line; u.type !== "rule"; )
      if (u = u.parent, !u) return;
    if (!(s.props.length === 1 && l.charCodeAt(0) !== 58 && !Iy.get(u)) && !d) {
      Iy.set(s, !0);
      for (var p = [], g = rx(l, p), v = u.props, b = 0, S = 0; b < g.length; b++)
        for (var T = 0; T < v.length; T++, S++)
          s.props[S] = p[b] ? g[b].replace(/&\f/g, v[T]) : v[T] + " " + g[b];
    }
  }
}, sx = function(s) {
  if (s.type === "decl") {
    var l = s.value;
    // charcode for l
    l.charCodeAt(0) === 108 && // charcode for b
    l.charCodeAt(2) === 98 && (s.return = "", s.value = "");
  }
};
function A_(i, s) {
  switch (qS(i, s)) {
    // color-adjust
    case 5103:
      return ie + "print-" + i + i;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return ie + i + i;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return ie + i + Ic + i + vn + i + i;
    // flex, flex-direction
    case 6828:
    case 4268:
      return ie + i + vn + i + i;
    // order
    case 6165:
      return ie + i + vn + "flex-" + i + i;
    // align-items
    case 5187:
      return ie + i + ae(i, /(\w+).+(:[^]+)/, ie + "box-$1$2" + vn + "flex-$1$2") + i;
    // align-self
    case 5443:
      return ie + i + vn + "flex-item-" + ae(i, /flex-|-self/, "") + i;
    // align-content
    case 4675:
      return ie + i + vn + "flex-line-pack" + ae(i, /align-content|flex-|-self/, "") + i;
    // flex-shrink
    case 5548:
      return ie + i + vn + ae(i, "shrink", "negative") + i;
    // flex-basis
    case 5292:
      return ie + i + vn + ae(i, "basis", "preferred-size") + i;
    // flex-grow
    case 6060:
      return ie + "box-" + ae(i, "-grow", "") + ie + i + vn + ae(i, "grow", "positive") + i;
    // transition
    case 4554:
      return ie + ae(i, /([^-])(transform)/g, "$1" + ie + "$2") + i;
    // cursor
    case 6187:
      return ae(ae(ae(i, /(zoom-|grab)/, ie + "$1"), /(image-set)/, ie + "$1"), i, "") + i;
    // background, background-image
    case 5495:
    case 3959:
      return ae(i, /(image-set\([^]*)/, ie + "$1$`$1");
    // justify-content
    case 4968:
      return ae(ae(i, /(.+:)(flex-)?(.*)/, ie + "box-pack:$3" + vn + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + ie + i + i;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return ae(i, /(.+)-inline(.+)/, ie + "$1$2") + i;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (Yi(i) - 1 - s > 6) switch (dn(i, s + 1)) {
        // (m)ax-content, (m)in-content
        case 109:
          if (dn(i, s + 4) !== 45) break;
        // (f)ill-available, (f)it-content
        case 102:
          return ae(i, /(.+:)(.+)-([^]+)/, "$1" + ie + "$2-$3$1" + Ic + (dn(i, s + 3) == 108 ? "$3" : "$2-$3")) + i;
        // (s)tretch
        case 115:
          return ~Uh(i, "stretch") ? A_(ae(i, "stretch", "fill-available"), s) + i : i;
      }
      break;
    // position: sticky
    case 4949:
      if (dn(i, s + 1) !== 115) break;
    // display: (flex|inline-flex)
    case 6444:
      switch (dn(i, Yi(i) - 3 - (~Uh(i, "!important") && 10))) {
        // stic(k)y
        case 107:
          return ae(i, ":", ":" + ie) + i;
        // (inline-)?fl(e)x
        case 101:
          return ae(i, /(.+:)([^;!]+)(;|!.+)?/, "$1" + ie + (dn(i, 14) === 45 ? "inline-" : "") + "box$3$1" + ie + "$2$3$1" + vn + "$2box$3") + i;
      }
      break;
    // writing-mode
    case 5936:
      switch (dn(i, s + 11)) {
        // vertical-l(r)
        case 114:
          return ie + i + vn + ae(i, /[svh]\w+-[tblr]{2}/, "tb") + i;
        // vertical-r(l)
        case 108:
          return ie + i + vn + ae(i, /[svh]\w+-[tblr]{2}/, "tb-rl") + i;
        // horizontal(-)tb
        case 45:
          return ie + i + vn + ae(i, /[svh]\w+-[tblr]{2}/, "lr") + i;
      }
      return ie + i + vn + i + i;
  }
  return i;
}
var lx = function(s, l, u, d) {
  if (s.length > -1 && !s.return) switch (s.type) {
    case sp:
      s.return = A_(s.value, s.length);
      break;
    case T_:
      return ms([zl(s, {
        value: ae(s.value, "@", "@" + ie)
      })], d);
    case op:
      if (s.length) return YS(s.props, function(p) {
        switch (GS(p, /(::plac\w+|:read-\w+)/)) {
          // :read-(only|write)
          case ":read-only":
          case ":read-write":
            return ms([zl(s, {
              props: [ae(p, /:(read-\w+)/, ":" + Ic + "$1")]
            })], d);
          // :placeholder
          case "::placeholder":
            return ms([zl(s, {
              props: [ae(p, /:(plac\w+)/, ":" + ie + "input-$1")]
            }), zl(s, {
              props: [ae(p, /:(plac\w+)/, ":" + Ic + "$1")]
            }), zl(s, {
              props: [ae(p, /:(plac\w+)/, vn + "input-$1")]
            })], d);
        }
        return "";
      });
  }
}, ux = [lx], O_ = function(s) {
  var l = s.key;
  if (l === "css") {
    var u = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(u, function(R) {
      var D = R.getAttribute("data-emotion");
      D.indexOf(" ") !== -1 && (document.head.appendChild(R), R.setAttribute("data-s", ""));
    });
  }
  var d = s.stylisPlugins || ux, p = {}, g, v = [];
  g = s.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + l + ' "]'),
    function(R) {
      for (var D = R.getAttribute("data-emotion").split(" "), H = 1; H < D.length; H++)
        p[D[H]] = !0;
      v.push(R);
    }
  );
  var b, S = [ox, sx];
  {
    var T, x = [tx, nx(function(R) {
      T.insert(R);
    })], z = ex(S.concat(d, x)), k = function(D) {
      return ms(WS(D), z);
    };
    b = function(D, H, W, Z) {
      T = W, k(D ? D + "{" + H.styles + "}" : H.styles), Z && (A.inserted[H.name] = !0);
    };
  }
  var A = {
    key: l,
    sheet: new x_({
      key: l,
      container: g,
      nonce: s.nonce,
      speedy: s.speedy,
      prepend: s.prepend,
      insertionPoint: s.insertionPoint
    }),
    nonce: s.nonce,
    inserted: p,
    registered: {},
    insert: b
  };
  return A.sheet.hydrate(v), A;
}, _h = { exports: {} }, se = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vy;
function cx() {
  if (Vy) return se;
  Vy = 1;
  var i = typeof Symbol == "function" && Symbol.for, s = i ? Symbol.for("react.element") : 60103, l = i ? Symbol.for("react.portal") : 60106, u = i ? Symbol.for("react.fragment") : 60107, d = i ? Symbol.for("react.strict_mode") : 60108, p = i ? Symbol.for("react.profiler") : 60114, g = i ? Symbol.for("react.provider") : 60109, v = i ? Symbol.for("react.context") : 60110, b = i ? Symbol.for("react.async_mode") : 60111, S = i ? Symbol.for("react.concurrent_mode") : 60111, T = i ? Symbol.for("react.forward_ref") : 60112, x = i ? Symbol.for("react.suspense") : 60113, z = i ? Symbol.for("react.suspense_list") : 60120, k = i ? Symbol.for("react.memo") : 60115, A = i ? Symbol.for("react.lazy") : 60116, R = i ? Symbol.for("react.block") : 60121, D = i ? Symbol.for("react.fundamental") : 60117, H = i ? Symbol.for("react.responder") : 60118, W = i ? Symbol.for("react.scope") : 60119;
  function Z(P) {
    if (typeof P == "object" && P !== null) {
      var nt = P.$$typeof;
      switch (nt) {
        case s:
          switch (P = P.type, P) {
            case b:
            case S:
            case u:
            case p:
            case d:
            case x:
              return P;
            default:
              switch (P = P && P.$$typeof, P) {
                case v:
                case T:
                case A:
                case k:
                case g:
                  return P;
                default:
                  return nt;
              }
          }
        case l:
          return nt;
      }
    }
  }
  function Y(P) {
    return Z(P) === S;
  }
  return se.AsyncMode = b, se.ConcurrentMode = S, se.ContextConsumer = v, se.ContextProvider = g, se.Element = s, se.ForwardRef = T, se.Fragment = u, se.Lazy = A, se.Memo = k, se.Portal = l, se.Profiler = p, se.StrictMode = d, se.Suspense = x, se.isAsyncMode = function(P) {
    return Y(P) || Z(P) === b;
  }, se.isConcurrentMode = Y, se.isContextConsumer = function(P) {
    return Z(P) === v;
  }, se.isContextProvider = function(P) {
    return Z(P) === g;
  }, se.isElement = function(P) {
    return typeof P == "object" && P !== null && P.$$typeof === s;
  }, se.isForwardRef = function(P) {
    return Z(P) === T;
  }, se.isFragment = function(P) {
    return Z(P) === u;
  }, se.isLazy = function(P) {
    return Z(P) === A;
  }, se.isMemo = function(P) {
    return Z(P) === k;
  }, se.isPortal = function(P) {
    return Z(P) === l;
  }, se.isProfiler = function(P) {
    return Z(P) === p;
  }, se.isStrictMode = function(P) {
    return Z(P) === d;
  }, se.isSuspense = function(P) {
    return Z(P) === x;
  }, se.isValidElementType = function(P) {
    return typeof P == "string" || typeof P == "function" || P === u || P === S || P === p || P === d || P === x || P === z || typeof P == "object" && P !== null && (P.$$typeof === A || P.$$typeof === k || P.$$typeof === g || P.$$typeof === v || P.$$typeof === T || P.$$typeof === D || P.$$typeof === H || P.$$typeof === W || P.$$typeof === R);
  }, se.typeOf = Z, se;
}
var Xy;
function fx() {
  return Xy || (Xy = 1, _h.exports = cx()), _h.exports;
}
var bh, Ky;
function dx() {
  if (Ky) return bh;
  Ky = 1;
  var i = fx(), s = {
    childContextTypes: !0,
    contextType: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    getDerivedStateFromError: !0,
    getDerivedStateFromProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0
  }, l = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0
  }, u = {
    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
  }, d = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
  }, p = {};
  p[i.ForwardRef] = u, p[i.Memo] = d;
  function g(A) {
    return i.isMemo(A) ? d : p[A.$$typeof] || s;
  }
  var v = Object.defineProperty, b = Object.getOwnPropertyNames, S = Object.getOwnPropertySymbols, T = Object.getOwnPropertyDescriptor, x = Object.getPrototypeOf, z = Object.prototype;
  function k(A, R, D) {
    if (typeof R != "string") {
      if (z) {
        var H = x(R);
        H && H !== z && k(A, H, D);
      }
      var W = b(R);
      S && (W = W.concat(S(R)));
      for (var Z = g(A), Y = g(R), P = 0; P < W.length; ++P) {
        var nt = W[P];
        if (!l[nt] && !(D && D[nt]) && !(Y && Y[nt]) && !(Z && Z[nt])) {
          var V = T(R, nt);
          try {
            v(A, nt, V);
          } catch {
          }
        }
      }
    }
    return A;
  }
  return bh = k, bh;
}
dx();
var hx = !0;
function L_(i, s, l) {
  var u = "";
  return l.split(" ").forEach(function(d) {
    i[d] !== void 0 ? s.push(i[d] + ";") : d && (u += d + " ");
  }), u;
}
var up = function(s, l, u) {
  var d = s.key + "-" + l.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (u === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  hx === !1) && s.registered[d] === void 0 && (s.registered[d] = l.styles);
}, cp = function(s, l, u) {
  up(s, l, u);
  var d = s.key + "-" + l.name;
  if (s.inserted[l.name] === void 0) {
    var p = l;
    do
      s.insert(l === p ? "." + d : "", p, s.sheet, !0), p = p.next;
    while (p !== void 0);
  }
};
function px(i) {
  for (var s = 0, l, u = 0, d = i.length; d >= 4; ++u, d -= 4)
    l = i.charCodeAt(u) & 255 | (i.charCodeAt(++u) & 255) << 8 | (i.charCodeAt(++u) & 255) << 16 | (i.charCodeAt(++u) & 255) << 24, l = /* Math.imul(k, m): */
    (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16), l ^= /* k >>> r: */
    l >>> 24, s = /* Math.imul(k, m): */
    (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (s & 65535) * 1540483477 + ((s >>> 16) * 59797 << 16);
  switch (d) {
    case 3:
      s ^= (i.charCodeAt(u + 2) & 255) << 16;
    case 2:
      s ^= (i.charCodeAt(u + 1) & 255) << 8;
    case 1:
      s ^= i.charCodeAt(u) & 255, s = /* Math.imul(h, m): */
      (s & 65535) * 1540483477 + ((s >>> 16) * 59797 << 16);
  }
  return s ^= s >>> 13, s = /* Math.imul(h, m): */
  (s & 65535) * 1540483477 + ((s >>> 16) * 59797 << 16), ((s ^ s >>> 15) >>> 0).toString(36);
}
var mx = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, gx = /[A-Z]|^ms/g, yx = /_EMO_([^_]+?)_([^]*?)_EMO_/g, B_ = function(s) {
  return s.charCodeAt(1) === 45;
}, Qy = function(s) {
  return s != null && typeof s != "boolean";
}, Sh = /* @__PURE__ */ z_(function(i) {
  return B_(i) ? i : i.replace(gx, "-$&").toLowerCase();
}), Fy = function(s, l) {
  switch (s) {
    case "animation":
    case "animationName":
      if (typeof l == "string")
        return l.replace(yx, function(u, d, p) {
          return Ii = {
            name: d,
            styles: p,
            next: Ii
          }, d;
        });
  }
  return mx[s] !== 1 && !B_(s) && typeof l == "number" && l !== 0 ? l + "px" : l;
};
function jl(i, s, l) {
  if (l == null)
    return "";
  var u = l;
  if (u.__emotion_styles !== void 0)
    return u;
  switch (typeof l) {
    case "boolean":
      return "";
    case "object": {
      var d = l;
      if (d.anim === 1)
        return Ii = {
          name: d.name,
          styles: d.styles,
          next: Ii
        }, d.name;
      var p = l;
      if (p.styles !== void 0) {
        var g = p.next;
        if (g !== void 0)
          for (; g !== void 0; )
            Ii = {
              name: g.name,
              styles: g.styles,
              next: Ii
            }, g = g.next;
        var v = p.styles + ";";
        return v;
      }
      return vx(i, s, l);
    }
    case "function": {
      if (i !== void 0) {
        var b = Ii, S = l(i);
        return Ii = b, jl(i, s, S);
      }
      break;
    }
  }
  var T = l;
  if (s == null)
    return T;
  var x = s[T];
  return x !== void 0 ? x : T;
}
function vx(i, s, l) {
  var u = "";
  if (Array.isArray(l))
    for (var d = 0; d < l.length; d++)
      u += jl(i, s, l[d]) + ";";
  else
    for (var p in l) {
      var g = l[p];
      if (typeof g != "object") {
        var v = g;
        s != null && s[v] !== void 0 ? u += p + "{" + s[v] + "}" : Qy(v) && (u += Sh(p) + ":" + Fy(p, v) + ";");
      } else if (Array.isArray(g) && typeof g[0] == "string" && (s == null || s[g[0]] === void 0))
        for (var b = 0; b < g.length; b++)
          Qy(g[b]) && (u += Sh(p) + ":" + Fy(p, g[b]) + ";");
      else {
        var S = jl(i, s, g);
        switch (p) {
          case "animation":
          case "animationName": {
            u += Sh(p) + ":" + S + ";";
            break;
          }
          default:
            u += p + "{" + S + "}";
        }
      }
    }
  return u;
}
var Wy = /label:\s*([^\s;{]+)\s*(;|$)/g, Ii;
function Kl(i, s, l) {
  if (i.length === 1 && typeof i[0] == "object" && i[0] !== null && i[0].styles !== void 0)
    return i[0];
  var u = !0, d = "";
  Ii = void 0;
  var p = i[0];
  if (p == null || p.raw === void 0)
    u = !1, d += jl(l, s, p);
  else {
    var g = p;
    d += g[0];
  }
  for (var v = 1; v < i.length; v++)
    if (d += jl(l, s, i[v]), u) {
      var b = p;
      d += b[v];
    }
  Wy.lastIndex = 0;
  for (var S = "", T; (T = Wy.exec(d)) !== null; )
    S += "-" + T[1];
  var x = px(d) + S;
  return {
    name: x,
    styles: d,
    next: Ii
  };
}
var _x = function(s) {
  return s();
}, k_ = $c.useInsertionEffect ? $c.useInsertionEffect : !1, N_ = k_ || _x, Jy = k_ || M.useLayoutEffect, D_ = /* @__PURE__ */ M.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ O_({
    key: "css"
  }) : null
), bx = D_.Provider, fp = function(s) {
  return /* @__PURE__ */ M.forwardRef(function(l, u) {
    var d = M.useContext(D_);
    return s(l, d, u);
  });
}, Ql = /* @__PURE__ */ M.createContext({}), dp = {}.hasOwnProperty, Zh = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", Sx = function(s, l) {
  var u = {};
  for (var d in l)
    dp.call(l, d) && (u[d] = l[d]);
  return u[Zh] = s, u;
}, xx = function(s) {
  var l = s.cache, u = s.serialized, d = s.isStringTag;
  return up(l, u, d), N_(function() {
    return cp(l, u, d);
  }), null;
}, Ex = /* @__PURE__ */ fp(function(i, s, l) {
  var u = i.css;
  typeof u == "string" && s.registered[u] !== void 0 && (u = s.registered[u]);
  var d = i[Zh], p = [u], g = "";
  typeof i.className == "string" ? g = L_(s.registered, p, i.className) : i.className != null && (g = i.className + " ");
  var v = Kl(p, void 0, M.useContext(Ql));
  g += s.key + "-" + v.name;
  var b = {};
  for (var S in i)
    dp.call(i, S) && S !== "css" && S !== Zh && (b[S] = i[S]);
  return b.className = g, l && (b.ref = l), /* @__PURE__ */ M.createElement(M.Fragment, null, /* @__PURE__ */ M.createElement(xx, {
    cache: s,
    serialized: v,
    isStringTag: typeof d == "string"
  }), /* @__PURE__ */ M.createElement(d, b));
}), Tx = Ex, tv = function(s, l) {
  var u = arguments;
  if (l == null || !dp.call(l, "css"))
    return M.createElement.apply(void 0, u);
  var d = u.length, p = new Array(d);
  p[0] = Tx, p[1] = Sx(s, l);
  for (var g = 2; g < d; g++)
    p[g] = u[g];
  return M.createElement.apply(null, p);
};
(function(i) {
  var s;
  s || (s = i.JSX || (i.JSX = {}));
})(tv || (tv = {}));
var Cx = /* @__PURE__ */ fp(function(i, s) {
  var l = i.styles, u = Kl([l], void 0, M.useContext(Ql)), d = M.useRef();
  return Jy(function() {
    var p = s.key + "-global", g = new s.sheet.constructor({
      key: p,
      nonce: s.sheet.nonce,
      container: s.sheet.container,
      speedy: s.sheet.isSpeedy
    }), v = !1, b = document.querySelector('style[data-emotion="' + p + " " + u.name + '"]');
    return s.sheet.tags.length && (g.before = s.sheet.tags[0]), b !== null && (v = !0, b.setAttribute("data-emotion", p), g.hydrate([b])), d.current = [g, v], function() {
      g.flush();
    };
  }, [s]), Jy(function() {
    var p = d.current, g = p[0], v = p[1];
    if (v) {
      p[1] = !1;
      return;
    }
    if (u.next !== void 0 && cp(s, u.next, !0), g.tags.length) {
      var b = g.tags[g.tags.length - 1].nextElementSibling;
      g.before = b, g.flush();
    }
    s.insert("", u, g, !1);
  }, [s, u.name]), null;
});
function hp() {
  for (var i = arguments.length, s = new Array(i), l = 0; l < i; l++)
    s[l] = arguments[l];
  return Kl(s);
}
function Fl() {
  var i = hp.apply(void 0, arguments), s = "animation-" + i.name;
  return {
    name: s,
    styles: "@keyframes " + s + "{" + i.styles + "}",
    anim: 1,
    toString: function() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}
var wx = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, Mx = /* @__PURE__ */ z_(
  function(i) {
    return wx.test(i) || i.charCodeAt(0) === 111 && i.charCodeAt(1) === 110 && i.charCodeAt(2) < 91;
  }
  /* Z+1 */
), Rx = Mx, zx = function(s) {
  return s !== "theme";
}, ev = function(s) {
  return typeof s == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  s.charCodeAt(0) > 96 ? Rx : zx;
}, nv = function(s, l, u) {
  var d;
  if (l) {
    var p = l.shouldForwardProp;
    d = s.__emotion_forwardProp && p ? function(g) {
      return s.__emotion_forwardProp(g) && p(g);
    } : p;
  }
  return typeof d != "function" && u && (d = s.__emotion_forwardProp), d;
}, Ax = function(s) {
  var l = s.cache, u = s.serialized, d = s.isStringTag;
  return up(l, u, d), N_(function() {
    return cp(l, u, d);
  }), null;
}, Ox = function i(s, l) {
  var u = s.__emotion_real === s, d = u && s.__emotion_base || s, p, g;
  l !== void 0 && (p = l.label, g = l.target);
  var v = nv(s, l, u), b = v || ev(d), S = !b("as");
  return function() {
    var T = arguments, x = u && s.__emotion_styles !== void 0 ? s.__emotion_styles.slice(0) : [];
    if (p !== void 0 && x.push("label:" + p + ";"), T[0] == null || T[0].raw === void 0)
      x.push.apply(x, T);
    else {
      var z = T[0];
      x.push(z[0]);
      for (var k = T.length, A = 1; A < k; A++)
        x.push(T[A], z[A]);
    }
    var R = fp(function(D, H, W) {
      var Z = S && D.as || d, Y = "", P = [], nt = D;
      if (D.theme == null) {
        nt = {};
        for (var V in D)
          nt[V] = D[V];
        nt.theme = M.useContext(Ql);
      }
      typeof D.className == "string" ? Y = L_(H.registered, P, D.className) : D.className != null && (Y = D.className + " ");
      var dt = Kl(x.concat(P), H.registered, nt);
      Y += H.key + "-" + dt.name, g !== void 0 && (Y += " " + g);
      var ft = S && v === void 0 ? ev(Z) : b, w = {};
      for (var tt in D)
        S && tt === "as" || ft(tt) && (w[tt] = D[tt]);
      return w.className = Y, W && (w.ref = W), /* @__PURE__ */ M.createElement(M.Fragment, null, /* @__PURE__ */ M.createElement(Ax, {
        cache: H,
        serialized: dt,
        isStringTag: typeof Z == "string"
      }), /* @__PURE__ */ M.createElement(Z, w));
    });
    return R.displayName = p !== void 0 ? p : "Styled(" + (typeof d == "string" ? d : d.displayName || d.name || "Component") + ")", R.defaultProps = s.defaultProps, R.__emotion_real = R, R.__emotion_base = d, R.__emotion_styles = x, R.__emotion_forwardProp = v, Object.defineProperty(R, "toString", {
      value: function() {
        return "." + g;
      }
    }), R.withComponent = function(D, H) {
      var W = i(D, Yc({}, l, H, {
        shouldForwardProp: nv(R, H, !0)
      }));
      return W.apply(void 0, x);
    }, R;
  };
}, Lx = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "big",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "keygen",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "param",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  // SVG
  "circle",
  "clipPath",
  "defs",
  "ellipse",
  "foreignObject",
  "g",
  "image",
  "line",
  "linearGradient",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "text",
  "tspan"
], jh = Ox.bind(null);
Lx.forEach(function(i) {
  jh[i] = jh(i);
});
const xh = /* @__PURE__ */ new Map(), Bx = (i, s) => {
  const l = O_(i);
  return l.sheet = new s({
    key: l.key,
    nonce: l.sheet.nonce,
    container: l.sheet.container,
    speedy: l.sheet.isSpeedy,
    prepend: l.sheet.prepend,
    insertionPoint: l.sheet.insertionPoint
  }), l;
};
let yr;
if (typeof document == "object" && (yr = document.querySelector('[name="emotion-insertion-point"]'), !yr)) {
  yr = document.createElement("meta"), yr.setAttribute("name", "emotion-insertion-point"), yr.setAttribute("content", "");
  const i = document.querySelector("head");
  i && i.prepend(yr);
}
function kx(i, s) {
  if (i || s) {
    class l extends x_ {
      insert(p, g) {
        return this.key && this.key.endsWith("global") && (this.before = yr), super.insert(p, g);
      }
    }
    const u = Bx({
      key: "css",
      insertionPoint: i ? yr : void 0
    }, l);
    if (s) {
      const d = u.insert;
      u.insert = (...p) => (p[1].styles.match(/^@layer\s+[^{]*$/) || (p[1].styles = `@layer mui {${p[1].styles}}`), d(...p));
    }
    return u;
  }
}
function Nx(i) {
  const {
    injectFirst: s,
    enableCssLayer: l,
    children: u
  } = i, d = M.useMemo(() => {
    const p = `${s}-${l}`;
    if (typeof document == "object" && xh.has(p))
      return xh.get(p);
    const g = kx(s, l);
    return xh.set(p, g), g;
  }, [s, l]);
  return d ? /* @__PURE__ */ pt.jsx(bx, {
    value: d,
    children: u
  }) : u;
}
function Dx(i) {
  return i == null || Object.keys(i).length === 0;
}
function P_(i) {
  const {
    styles: s,
    defaultTheme: l = {}
  } = i, u = typeof s == "function" ? (d) => s(Dx(d) ? l : d) : s;
  return /* @__PURE__ */ pt.jsx(Cx, {
    styles: u
  });
}
/**
 * @mui/styled-engine v6.5.0
 *
 * @license MIT
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function U_(i, s) {
  return jh(i, s);
}
function Px(i, s) {
  Array.isArray(i.__emotion_styles) && (i.__emotion_styles = s(i.__emotion_styles));
}
const iv = [];
function vr(i) {
  return iv[0] = i, Kl(iv);
}
var Eh = { exports: {} }, pe = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var av;
function Ux() {
  if (av) return pe;
  av = 1;
  var i = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), p = Symbol.for("react.consumer"), g = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), S = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), z = Symbol.for("react.view_transition"), k = Symbol.for("react.client.reference");
  function A(R) {
    if (typeof R == "object" && R !== null) {
      var D = R.$$typeof;
      switch (D) {
        case i:
          switch (R = R.type, R) {
            case l:
            case d:
            case u:
            case b:
            case S:
            case z:
              return R;
            default:
              switch (R = R && R.$$typeof, R) {
                case g:
                case v:
                case x:
                case T:
                  return R;
                case p:
                  return R;
                default:
                  return D;
              }
          }
        case s:
          return D;
      }
    }
  }
  return pe.ContextConsumer = p, pe.ContextProvider = g, pe.Element = i, pe.ForwardRef = v, pe.Fragment = l, pe.Lazy = x, pe.Memo = T, pe.Portal = s, pe.Profiler = d, pe.StrictMode = u, pe.Suspense = b, pe.SuspenseList = S, pe.isContextConsumer = function(R) {
    return A(R) === p;
  }, pe.isContextProvider = function(R) {
    return A(R) === g;
  }, pe.isElement = function(R) {
    return typeof R == "object" && R !== null && R.$$typeof === i;
  }, pe.isForwardRef = function(R) {
    return A(R) === v;
  }, pe.isFragment = function(R) {
    return A(R) === l;
  }, pe.isLazy = function(R) {
    return A(R) === x;
  }, pe.isMemo = function(R) {
    return A(R) === T;
  }, pe.isPortal = function(R) {
    return A(R) === s;
  }, pe.isProfiler = function(R) {
    return A(R) === d;
  }, pe.isStrictMode = function(R) {
    return A(R) === u;
  }, pe.isSuspense = function(R) {
    return A(R) === b;
  }, pe.isSuspenseList = function(R) {
    return A(R) === S;
  }, pe.isValidElementType = function(R) {
    return typeof R == "string" || typeof R == "function" || R === l || R === d || R === u || R === b || R === S || typeof R == "object" && R !== null && (R.$$typeof === x || R.$$typeof === T || R.$$typeof === g || R.$$typeof === p || R.$$typeof === v || R.$$typeof === k || R.getModuleId !== void 0);
  }, pe.typeOf = A, pe;
}
var rv;
function Hx() {
  return rv || (rv = 1, Eh.exports = /* @__PURE__ */ Ux()), Eh.exports;
}
var H_ = /* @__PURE__ */ Hx();
function Vi(i) {
  if (typeof i != "object" || i === null)
    return !1;
  const s = Object.getPrototypeOf(i);
  return (s === null || s === Object.prototype || Object.getPrototypeOf(s) === null) && !(Symbol.toStringTag in i) && !(Symbol.iterator in i);
}
function Z_(i) {
  if (/* @__PURE__ */ M.isValidElement(i) || H_.isValidElementType(i) || !Vi(i))
    return i;
  const s = {};
  return Object.keys(i).forEach((l) => {
    s[l] = Z_(i[l]);
  }), s;
}
function Qn(i, s, l = {
  clone: !0
}) {
  const u = l.clone ? {
    ...i
  } : i;
  return Vi(i) && Vi(s) && Object.keys(s).forEach((d) => {
    /* @__PURE__ */ M.isValidElement(s[d]) || H_.isValidElementType(s[d]) ? u[d] = s[d] : Vi(s[d]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(i, d) && Vi(i[d]) ? u[d] = Qn(i[d], s[d], l) : l.clone ? u[d] = Vi(s[d]) ? Z_(s[d]) : s[d] : u[d] = s[d];
  }), u;
}
const Zx = (i) => {
  const s = Object.keys(i).map((l) => ({
    key: l,
    val: i[l]
  })) || [];
  return s.sort((l, u) => l.val - u.val), s.reduce((l, u) => ({
    ...l,
    [u.key]: u.val
  }), {});
};
function j_(i) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: s = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: l = "px",
    step: u = 5,
    ...d
  } = i, p = Zx(s), g = Object.keys(p);
  function v(z) {
    return `@media (min-width:${typeof s[z] == "number" ? s[z] : z}${l})`;
  }
  function b(z) {
    return `@media (max-width:${(typeof s[z] == "number" ? s[z] : z) - u / 100}${l})`;
  }
  function S(z, k) {
    const A = g.indexOf(k);
    return `@media (min-width:${typeof s[z] == "number" ? s[z] : z}${l}) and (max-width:${(A !== -1 && typeof s[g[A]] == "number" ? s[g[A]] : k) - u / 100}${l})`;
  }
  function T(z) {
    return g.indexOf(z) + 1 < g.length ? S(z, g[g.indexOf(z) + 1]) : v(z);
  }
  function x(z) {
    const k = g.indexOf(z);
    return k === 0 ? v(g[1]) : k === g.length - 1 ? b(g[k]) : S(z, g[g.indexOf(z) + 1]).replace("@media", "@media not all and");
  }
  return {
    keys: g,
    values: p,
    up: v,
    down: b,
    between: S,
    only: T,
    not: x,
    unit: l,
    ...d
  };
}
function ov(i, s) {
  if (!i.containerQueries)
    return s;
  const l = Object.keys(s).filter((u) => u.startsWith("@container")).sort((u, d) => {
    var g, v;
    const p = /min-width:\s*([0-9.]+)/;
    return +(((g = u.match(p)) == null ? void 0 : g[1]) || 0) - +(((v = d.match(p)) == null ? void 0 : v[1]) || 0);
  });
  return l.length ? l.reduce((u, d) => {
    const p = s[d];
    return delete u[d], u[d] = p, u;
  }, {
    ...s
  }) : s;
}
function jx(i, s) {
  return s === "@" || s.startsWith("@") && (i.some((l) => s.startsWith(`@${l}`)) || !!s.match(/^@\d/));
}
function $x(i, s) {
  const l = s.match(/^@([^/]+)?\/?(.+)?$/);
  if (!l)
    return null;
  const [, u, d] = l, p = Number.isNaN(+u) ? u || 0 : +u;
  return i.containerQueries(d).up(p);
}
function qx(i) {
  const s = (p, g) => p.replace("@media", g ? `@container ${g}` : "@container");
  function l(p, g) {
    p.up = (...v) => s(i.breakpoints.up(...v), g), p.down = (...v) => s(i.breakpoints.down(...v), g), p.between = (...v) => s(i.breakpoints.between(...v), g), p.only = (...v) => s(i.breakpoints.only(...v), g), p.not = (...v) => {
      const b = s(i.breakpoints.not(...v), g);
      return b.includes("not all and") ? b.replace("not all and ", "").replace("min-width:", "width<").replace("max-width:", "width>").replace("and", "or") : b;
    };
  }
  const u = {}, d = (p) => (l(u, p), u);
  return l(d), {
    ...i,
    containerQueries: d
  };
}
const Gx = {
  borderRadius: 4
};
function Dl(i, s) {
  return s ? Qn(i, s, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : i;
}
const of = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, sv = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (i) => `@media (min-width:${of[i]}px)`
}, Yx = {
  containerQueries: (i) => ({
    up: (s) => {
      let l = typeof s == "number" ? s : of[s] || s;
      return typeof l == "number" && (l = `${l}px`), i ? `@container ${i} (min-width:${l})` : `@container (min-width:${l})`;
    }
  })
};
function za(i, s, l) {
  const u = i.theme || {};
  if (Array.isArray(s)) {
    const p = u.breakpoints || sv;
    return s.reduce((g, v, b) => (g[p.up(p.keys[b])] = l(s[b]), g), {});
  }
  if (typeof s == "object") {
    const p = u.breakpoints || sv;
    return Object.keys(s).reduce((g, v) => {
      if (jx(p.keys, v)) {
        const b = $x(u.containerQueries ? u : Yx, v);
        b && (g[b] = l(s[v], v));
      } else if (Object.keys(p.values || of).includes(v)) {
        const b = p.up(v);
        g[b] = l(s[v], v);
      } else {
        const b = v;
        g[b] = s[b];
      }
      return g;
    }, {});
  }
  return l(s);
}
function Ix(i = {}) {
  var l;
  return ((l = i.keys) == null ? void 0 : l.reduce((u, d) => {
    const p = i.up(d);
    return u[p] = {}, u;
  }, {})) || {};
}
function lv(i, s) {
  return i.reduce((l, u) => {
    const d = l[u];
    return (!d || Object.keys(d).length === 0) && delete l[u], l;
  }, s);
}
function Lt(i) {
  if (typeof i != "string")
    throw new Error(go(7));
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function sf(i, s, l = !0) {
  if (!s || typeof s != "string")
    return null;
  if (i && i.vars && l) {
    const u = `vars.${s}`.split(".").reduce((d, p) => d && d[p] ? d[p] : null, i);
    if (u != null)
      return u;
  }
  return s.split(".").reduce((u, d) => u && u[d] != null ? u[d] : null, i);
}
function Vc(i, s, l, u = l) {
  let d;
  return typeof i == "function" ? d = i(l) : Array.isArray(i) ? d = i[l] || u : d = sf(i, l) || u, s && (d = s(d, u, i)), d;
}
function He(i) {
  const {
    prop: s,
    cssProperty: l = i.prop,
    themeKey: u,
    transform: d
  } = i, p = (g) => {
    if (g[s] == null)
      return null;
    const v = g[s], b = g.theme, S = sf(b, u) || {};
    return za(g, v, (x) => {
      let z = Vc(S, d, x);
      return x === z && typeof x == "string" && (z = Vc(S, d, `${s}${x === "default" ? "" : Lt(x)}`, x)), l === !1 ? z : {
        [l]: z
      };
    });
  };
  return p.propTypes = {}, p.filterProps = [s], p;
}
function Vx(i) {
  const s = {};
  return (l) => (s[l] === void 0 && (s[l] = i(l)), s[l]);
}
const Xx = {
  m: "margin",
  p: "padding"
}, Kx = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, uv = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, Qx = Vx((i) => {
  if (i.length > 2)
    if (uv[i])
      i = uv[i];
    else
      return [i];
  const [s, l] = i.split(""), u = Xx[s], d = Kx[l] || "";
  return Array.isArray(d) ? d.map((p) => u + p) : [u + d];
}), pp = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], mp = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"];
[...pp, ...mp];
function Wl(i, s, l, u) {
  const d = sf(i, s, !0) ?? l;
  return typeof d == "number" || typeof d == "string" ? (p) => typeof p == "string" ? p : typeof d == "string" ? `calc(${p} * ${d})` : d * p : Array.isArray(d) ? (p) => {
    if (typeof p == "string")
      return p;
    const g = Math.abs(p), v = d[g];
    return p >= 0 ? v : typeof v == "number" ? -v : `-${v}`;
  } : typeof d == "function" ? d : () => {
  };
}
function gp(i) {
  return Wl(i, "spacing", 8);
}
function Jl(i, s) {
  return typeof s == "string" || s == null ? s : i(s);
}
function Fx(i, s) {
  return (l) => i.reduce((u, d) => (u[d] = Jl(s, l), u), {});
}
function Wx(i, s, l, u) {
  if (!s.includes(l))
    return null;
  const d = Qx(l), p = Fx(d, u), g = i[l];
  return za(i, g, p);
}
function $_(i, s) {
  const l = gp(i.theme);
  return Object.keys(i).map((u) => Wx(i, s, u, l)).reduce(Dl, {});
}
function Ne(i) {
  return $_(i, pp);
}
Ne.propTypes = {};
Ne.filterProps = pp;
function De(i) {
  return $_(i, mp);
}
De.propTypes = {};
De.filterProps = mp;
function yp(i = 8, s = gp({
  spacing: i
})) {
  if (i.mui)
    return i;
  const l = (...u) => (u.length === 0 ? [1] : u).map((p) => {
    const g = s(p);
    return typeof g == "number" ? `${g}px` : g;
  }).join(" ");
  return l.mui = !0, l;
}
function lf(...i) {
  const s = i.reduce((u, d) => (d.filterProps.forEach((p) => {
    u[p] = d;
  }), u), {}), l = (u) => Object.keys(u).reduce((d, p) => s[p] ? Dl(d, s[p](u)) : d, {});
  return l.propTypes = {}, l.filterProps = i.reduce((u, d) => u.concat(d.filterProps), []), l;
}
function fi(i) {
  return typeof i != "number" ? i : `${i}px solid`;
}
function hi(i, s) {
  return He({
    prop: i,
    themeKey: "borders",
    transform: s
  });
}
const Jx = hi("border", fi), tE = hi("borderTop", fi), eE = hi("borderRight", fi), nE = hi("borderBottom", fi), iE = hi("borderLeft", fi), aE = hi("borderColor"), rE = hi("borderTopColor"), oE = hi("borderRightColor"), sE = hi("borderBottomColor"), lE = hi("borderLeftColor"), uE = hi("outline", fi), cE = hi("outlineColor"), uf = (i) => {
  if (i.borderRadius !== void 0 && i.borderRadius !== null) {
    const s = Wl(i.theme, "shape.borderRadius", 4), l = (u) => ({
      borderRadius: Jl(s, u)
    });
    return za(i, i.borderRadius, l);
  }
  return null;
};
uf.propTypes = {};
uf.filterProps = ["borderRadius"];
lf(Jx, tE, eE, nE, iE, aE, rE, oE, sE, lE, uf, uE, cE);
const cf = (i) => {
  if (i.gap !== void 0 && i.gap !== null) {
    const s = Wl(i.theme, "spacing", 8), l = (u) => ({
      gap: Jl(s, u)
    });
    return za(i, i.gap, l);
  }
  return null;
};
cf.propTypes = {};
cf.filterProps = ["gap"];
const ff = (i) => {
  if (i.columnGap !== void 0 && i.columnGap !== null) {
    const s = Wl(i.theme, "spacing", 8), l = (u) => ({
      columnGap: Jl(s, u)
    });
    return za(i, i.columnGap, l);
  }
  return null;
};
ff.propTypes = {};
ff.filterProps = ["columnGap"];
const df = (i) => {
  if (i.rowGap !== void 0 && i.rowGap !== null) {
    const s = Wl(i.theme, "spacing", 8), l = (u) => ({
      rowGap: Jl(s, u)
    });
    return za(i, i.rowGap, l);
  }
  return null;
};
df.propTypes = {};
df.filterProps = ["rowGap"];
const fE = He({
  prop: "gridColumn"
}), dE = He({
  prop: "gridRow"
}), hE = He({
  prop: "gridAutoFlow"
}), pE = He({
  prop: "gridAutoColumns"
}), mE = He({
  prop: "gridAutoRows"
}), gE = He({
  prop: "gridTemplateColumns"
}), yE = He({
  prop: "gridTemplateRows"
}), vE = He({
  prop: "gridTemplateAreas"
}), _E = He({
  prop: "gridArea"
});
lf(cf, ff, df, fE, dE, hE, pE, mE, gE, yE, vE, _E);
function gs(i, s) {
  return s === "grey" ? s : i;
}
const bE = He({
  prop: "color",
  themeKey: "palette",
  transform: gs
}), SE = He({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: gs
}), xE = He({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: gs
});
lf(bE, SE, xE);
function Xn(i) {
  return i <= 1 && i !== 0 ? `${i * 100}%` : i;
}
const EE = He({
  prop: "width",
  transform: Xn
}), vp = (i) => {
  if (i.maxWidth !== void 0 && i.maxWidth !== null) {
    const s = (l) => {
      var d, p, g, v, b;
      const u = ((g = (p = (d = i.theme) == null ? void 0 : d.breakpoints) == null ? void 0 : p.values) == null ? void 0 : g[l]) || of[l];
      return u ? ((b = (v = i.theme) == null ? void 0 : v.breakpoints) == null ? void 0 : b.unit) !== "px" ? {
        maxWidth: `${u}${i.theme.breakpoints.unit}`
      } : {
        maxWidth: u
      } : {
        maxWidth: Xn(l)
      };
    };
    return za(i, i.maxWidth, s);
  }
  return null;
};
vp.filterProps = ["maxWidth"];
const TE = He({
  prop: "minWidth",
  transform: Xn
}), CE = He({
  prop: "height",
  transform: Xn
}), wE = He({
  prop: "maxHeight",
  transform: Xn
}), ME = He({
  prop: "minHeight",
  transform: Xn
});
He({
  prop: "size",
  cssProperty: "width",
  transform: Xn
});
He({
  prop: "size",
  cssProperty: "height",
  transform: Xn
});
const RE = He({
  prop: "boxSizing"
});
lf(EE, vp, TE, CE, wE, ME, RE);
const tu = {
  // borders
  border: {
    themeKey: "borders",
    transform: fi
  },
  borderTop: {
    themeKey: "borders",
    transform: fi
  },
  borderRight: {
    themeKey: "borders",
    transform: fi
  },
  borderBottom: {
    themeKey: "borders",
    transform: fi
  },
  borderLeft: {
    themeKey: "borders",
    transform: fi
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: fi
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: uf
  },
  // palette
  color: {
    themeKey: "palette",
    transform: gs
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: gs
  },
  backgroundColor: {
    themeKey: "palette",
    transform: gs
  },
  // spacing
  p: {
    style: De
  },
  pt: {
    style: De
  },
  pr: {
    style: De
  },
  pb: {
    style: De
  },
  pl: {
    style: De
  },
  px: {
    style: De
  },
  py: {
    style: De
  },
  padding: {
    style: De
  },
  paddingTop: {
    style: De
  },
  paddingRight: {
    style: De
  },
  paddingBottom: {
    style: De
  },
  paddingLeft: {
    style: De
  },
  paddingX: {
    style: De
  },
  paddingY: {
    style: De
  },
  paddingInline: {
    style: De
  },
  paddingInlineStart: {
    style: De
  },
  paddingInlineEnd: {
    style: De
  },
  paddingBlock: {
    style: De
  },
  paddingBlockStart: {
    style: De
  },
  paddingBlockEnd: {
    style: De
  },
  m: {
    style: Ne
  },
  mt: {
    style: Ne
  },
  mr: {
    style: Ne
  },
  mb: {
    style: Ne
  },
  ml: {
    style: Ne
  },
  mx: {
    style: Ne
  },
  my: {
    style: Ne
  },
  margin: {
    style: Ne
  },
  marginTop: {
    style: Ne
  },
  marginRight: {
    style: Ne
  },
  marginBottom: {
    style: Ne
  },
  marginLeft: {
    style: Ne
  },
  marginX: {
    style: Ne
  },
  marginY: {
    style: Ne
  },
  marginInline: {
    style: Ne
  },
  marginInlineStart: {
    style: Ne
  },
  marginInlineEnd: {
    style: Ne
  },
  marginBlock: {
    style: Ne
  },
  marginBlockStart: {
    style: Ne
  },
  marginBlockEnd: {
    style: Ne
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (i) => ({
      "@media print": {
        display: i
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: cf
  },
  rowGap: {
    style: df
  },
  columnGap: {
    style: ff
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: Xn
  },
  maxWidth: {
    style: vp
  },
  minWidth: {
    transform: Xn
  },
  height: {
    transform: Xn
  },
  maxHeight: {
    transform: Xn
  },
  minHeight: {
    transform: Xn
  },
  boxSizing: {},
  // typography
  font: {
    themeKey: "font"
  },
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function zE(...i) {
  const s = i.reduce((u, d) => u.concat(Object.keys(d)), []), l = new Set(s);
  return i.every((u) => l.size === Object.keys(u).length);
}
function AE(i, s) {
  return typeof i == "function" ? i(s) : i;
}
function OE() {
  function i(l, u, d, p) {
    const g = {
      [l]: u,
      theme: d
    }, v = p[l];
    if (!v)
      return {
        [l]: u
      };
    const {
      cssProperty: b = l,
      themeKey: S,
      transform: T,
      style: x
    } = v;
    if (u == null)
      return null;
    if (S === "typography" && u === "inherit")
      return {
        [l]: u
      };
    const z = sf(d, S) || {};
    return x ? x(g) : za(g, u, (A) => {
      let R = Vc(z, T, A);
      return A === R && typeof A == "string" && (R = Vc(z, T, `${l}${A === "default" ? "" : Lt(A)}`, A)), b === !1 ? R : {
        [b]: R
      };
    });
  }
  function s(l) {
    const {
      sx: u,
      theme: d = {},
      nested: p
    } = l || {};
    if (!u)
      return null;
    const g = d.unstable_sxConfig ?? tu;
    function v(b) {
      let S = b;
      if (typeof b == "function")
        S = b(d);
      else if (typeof b != "object")
        return b;
      if (!S)
        return null;
      const T = Ix(d.breakpoints), x = Object.keys(T);
      let z = T;
      return Object.keys(S).forEach((k) => {
        const A = AE(S[k], d);
        if (A != null)
          if (typeof A == "object")
            if (g[k])
              z = Dl(z, i(k, A, d, g));
            else {
              const R = za({
                theme: d
              }, A, (D) => ({
                [k]: D
              }));
              zE(R, A) ? z[k] = s({
                sx: A,
                theme: d,
                nested: !0
              }) : z = Dl(z, R);
            }
          else
            z = Dl(z, i(k, A, d, g));
      }), !p && d.modularCssLayers ? {
        "@layer sx": ov(d, lv(x, z))
      } : ov(d, lv(x, z));
    }
    return Array.isArray(u) ? u.map(v) : v(u);
  }
  return s;
}
const _r = OE();
_r.filterProps = ["sx"];
function LE(i, s) {
  var u;
  const l = this;
  if (l.vars) {
    if (!((u = l.colorSchemes) != null && u[i]) || typeof l.getColorSchemeSelector != "function")
      return {};
    let d = l.getColorSchemeSelector(i);
    return d === "&" ? s : ((d.includes("data-") || d.includes(".")) && (d = `*:where(${d.replace(/\s*&$/, "")}) &`), {
      [d]: s
    });
  }
  return l.palette.mode === i ? s : {};
}
function _p(i = {}, ...s) {
  const {
    breakpoints: l = {},
    palette: u = {},
    spacing: d,
    shape: p = {},
    ...g
  } = i, v = j_(l), b = yp(d);
  let S = Qn({
    breakpoints: v,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: {
      mode: "light",
      ...u
    },
    spacing: b,
    shape: {
      ...Gx,
      ...p
    }
  }, g);
  return S = qx(S), S.applyStyles = LE, S = s.reduce((T, x) => Qn(T, x), S), S.unstable_sxConfig = {
    ...tu,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, S.unstable_sx = function(x) {
    return _r({
      sx: x,
      theme: this
    });
  }, S;
}
function BE(i) {
  return Object.keys(i).length === 0;
}
function hf(i = null) {
  const s = M.useContext(Ql);
  return !s || BE(s) ? i : s;
}
const kE = _p();
function bp(i = kE) {
  return hf(i);
}
function Th(i) {
  const s = vr(i);
  return i !== s && s.styles ? (s.styles.match(/^@layer\s+[^{]*$/) || (s.styles = `@layer global{${s.styles}}`), s) : i;
}
function NE({
  styles: i,
  themeId: s,
  defaultTheme: l = {}
}) {
  const u = bp(l), d = s && u[s] || u;
  let p = typeof i == "function" ? i(d) : i;
  return d.modularCssLayers && (Array.isArray(p) ? p = p.map((g) => Th(typeof g == "function" ? g(d) : g)) : p = Th(p)), /* @__PURE__ */ pt.jsx(P_, {
    styles: p
  });
}
const DE = (i) => {
  var u;
  const s = {
    systemProps: {},
    otherProps: {}
  }, l = ((u = i == null ? void 0 : i.theme) == null ? void 0 : u.unstable_sxConfig) ?? tu;
  return Object.keys(i).forEach((d) => {
    l[d] ? s.systemProps[d] = i[d] : s.otherProps[d] = i[d];
  }), s;
};
function q_(i) {
  const {
    sx: s,
    ...l
  } = i, {
    systemProps: u,
    otherProps: d
  } = DE(l);
  let p;
  return Array.isArray(s) ? p = [u, ...s] : typeof s == "function" ? p = (...g) => {
    const v = s(...g);
    return Vi(v) ? {
      ...u,
      ...v
    } : u;
  } : p = {
    ...u,
    ...s
  }, {
    ...d,
    sx: p
  };
}
const cv = (i) => i, PE = () => {
  let i = cv;
  return {
    configure(s) {
      i = s;
    },
    generate(s) {
      return i(s);
    },
    reset() {
      i = cv;
    }
  };
}, G_ = PE();
function Y_(i) {
  var s, l, u = "";
  if (typeof i == "string" || typeof i == "number") u += i;
  else if (typeof i == "object") if (Array.isArray(i)) {
    var d = i.length;
    for (s = 0; s < d; s++) i[s] && (l = Y_(i[s])) && (u && (u += " "), u += l);
  } else for (l in i) i[l] && (u && (u += " "), u += l);
  return u;
}
function re() {
  for (var i, s, l = 0, u = "", d = arguments.length; l < d; l++) (i = arguments[l]) && (s = Y_(i)) && (u && (u += " "), u += s);
  return u;
}
function UE(i = {}) {
  const {
    themeId: s,
    defaultTheme: l,
    defaultClassName: u = "MuiBox-root",
    generateClassName: d
  } = i, p = U_("div", {
    shouldForwardProp: (v) => v !== "theme" && v !== "sx" && v !== "as"
  })(_r);
  return /* @__PURE__ */ M.forwardRef(function(b, S) {
    const T = bp(l), {
      className: x,
      component: z = "div",
      ...k
    } = q_(b);
    return /* @__PURE__ */ pt.jsx(p, {
      as: z,
      ref: S,
      className: re(x, d ? d(u) : u),
      theme: s && T[s] || T,
      ...k
    });
  });
}
const HE = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function Fn(i, s, l = "Mui") {
  const u = HE[s];
  return u ? `${l}-${u}` : `${G_.generate(i)}-${s}`;
}
function Un(i, s, l = "Mui") {
  const u = {};
  return s.forEach((d) => {
    u[d] = Fn(i, d, l);
  }), u;
}
function I_(i) {
  const {
    variants: s,
    ...l
  } = i, u = {
    variants: s,
    style: vr(l),
    isProcessed: !0
  };
  return u.style === l || s && s.forEach((d) => {
    typeof d.style != "function" && (d.style = vr(d.style));
  }), u;
}
const ZE = _p();
function Ch(i) {
  return i !== "ownerState" && i !== "theme" && i !== "sx" && i !== "as";
}
function po(i, s) {
  return s && i && typeof i == "object" && i.styles && !i.styles.startsWith("@layer") && (i.styles = `@layer ${s}{${String(i.styles)}}`), i;
}
function jE(i) {
  return i ? (s, l) => l[i] : null;
}
function $E(i, s, l) {
  i.theme = YE(i.theme) ? l : i.theme[s] || i.theme;
}
function jc(i, s, l) {
  const u = typeof s == "function" ? s(i) : s;
  if (Array.isArray(u))
    return u.flatMap((d) => jc(i, d, l));
  if (Array.isArray(u == null ? void 0 : u.variants)) {
    let d;
    if (u.isProcessed)
      d = l ? po(u.style, l) : u.style;
    else {
      const {
        variants: p,
        ...g
      } = u;
      d = l ? po(vr(g), l) : g;
    }
    return V_(i, u.variants, [d], l);
  }
  return u != null && u.isProcessed ? l ? po(vr(u.style), l) : u.style : l ? po(vr(u), l) : u;
}
function V_(i, s, l = [], u = void 0) {
  var p;
  let d;
  t: for (let g = 0; g < s.length; g += 1) {
    const v = s[g];
    if (typeof v.props == "function") {
      if (d ?? (d = {
        ...i,
        ...i.ownerState,
        ownerState: i.ownerState
      }), !v.props(d))
        continue;
    } else
      for (const b in v.props)
        if (i[b] !== v.props[b] && ((p = i.ownerState) == null ? void 0 : p[b]) !== v.props[b])
          continue t;
    typeof v.style == "function" ? (d ?? (d = {
      ...i,
      ...i.ownerState,
      ownerState: i.ownerState
    }), l.push(u ? po(vr(v.style(d)), u) : v.style(d))) : l.push(u ? po(vr(v.style), u) : v.style);
  }
  return l;
}
function qE(i = {}) {
  const {
    themeId: s,
    defaultTheme: l = ZE,
    rootShouldForwardProp: u = Ch,
    slotShouldForwardProp: d = Ch
  } = i;
  function p(v) {
    $E(v, s, l);
  }
  return (v, b = {}) => {
    Px(v, (nt) => nt.filter((V) => V !== _r));
    const {
      name: S,
      slot: T,
      skipVariantsResolver: x,
      skipSx: z,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: k = jE(VE(T)),
      ...A
    } = b, R = S && S.startsWith("Mui") || T ? "components" : "custom", D = x !== void 0 ? x : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      T && T !== "Root" && T !== "root" || !1
    ), H = z || !1;
    let W = Ch;
    T === "Root" || T === "root" ? W = u : T ? W = d : IE(v) && (W = void 0);
    const Z = U_(v, {
      shouldForwardProp: W,
      label: GE(),
      ...A
    }), Y = (nt) => {
      if (nt.__emotion_real === nt)
        return nt;
      if (typeof nt == "function")
        return function(dt) {
          return jc(dt, nt, dt.theme.modularCssLayers ? R : void 0);
        };
      if (Vi(nt)) {
        const V = I_(nt);
        return function(ft) {
          return V.variants ? jc(ft, V, ft.theme.modularCssLayers ? R : void 0) : ft.theme.modularCssLayers ? po(V.style, R) : V.style;
        };
      }
      return nt;
    }, P = (...nt) => {
      const V = [], dt = nt.map(Y), ft = [];
      if (V.push(p), S && k && ft.push(function(vt) {
        var st, J;
        const yt = (J = (st = vt.theme.components) == null ? void 0 : st[S]) == null ? void 0 : J.styleOverrides;
        if (!yt)
          return null;
        const j = {};
        for (const bt in yt)
          j[bt] = jc(vt, yt[bt], vt.theme.modularCssLayers ? "theme" : void 0);
        return k(vt, j);
      }), S && !D && ft.push(function(vt) {
        var j, st;
        const _t = vt.theme, yt = (st = (j = _t == null ? void 0 : _t.components) == null ? void 0 : j[S]) == null ? void 0 : st.variants;
        return yt ? V_(vt, yt, [], vt.theme.modularCssLayers ? "theme" : void 0) : null;
      }), H || ft.push(_r), Array.isArray(dt[0])) {
        const ht = dt.shift(), vt = new Array(V.length).fill(""), _t = new Array(ft.length).fill("");
        let yt;
        yt = [...vt, ...ht, ..._t], yt.raw = [...vt, ...ht.raw, ..._t], V.unshift(yt);
      }
      const w = [...V, ...dt, ...ft], tt = Z(...w);
      return v.muiName && (tt.muiName = v.muiName), tt;
    };
    return Z.withConfig && (P.withConfig = Z.withConfig), P;
  };
}
function GE(i, s) {
  return void 0;
}
function YE(i) {
  for (const s in i)
    return !1;
  return !0;
}
function IE(i) {
  return typeof i == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  i.charCodeAt(0) > 96;
}
function VE(i) {
  return i && i.charAt(0).toLowerCase() + i.slice(1);
}
function $l(i, s) {
  const l = {
    ...s
  };
  for (const u in i)
    if (Object.prototype.hasOwnProperty.call(i, u)) {
      const d = u;
      if (d === "components" || d === "slots")
        l[d] = {
          ...i[d],
          ...l[d]
        };
      else if (d === "componentsProps" || d === "slotProps") {
        const p = i[d], g = s[d];
        if (!g)
          l[d] = p || {};
        else if (!p)
          l[d] = g;
        else {
          l[d] = {
            ...g
          };
          for (const v in p)
            if (Object.prototype.hasOwnProperty.call(p, v)) {
              const b = v;
              l[d][b] = $l(p[b], g[b]);
            }
        }
      } else l[d] === void 0 && (l[d] = i[d]);
    }
  return l;
}
function XE(i) {
  const {
    theme: s,
    name: l,
    props: u
  } = i;
  return !s || !s.components || !s.components[l] || !s.components[l].defaultProps ? u : $l(s.components[l].defaultProps, u);
}
const _s = typeof window < "u" ? M.useLayoutEffect : M.useEffect;
function KE(i, s, l, u, d) {
  const [p, g] = M.useState(() => d && l ? l(i).matches : u ? u(i).matches : s);
  return _s(() => {
    if (!l)
      return;
    const v = l(i), b = () => {
      g(v.matches);
    };
    return b(), v.addEventListener("change", b), () => {
      v.removeEventListener("change", b);
    };
  }, [i, l]), p;
}
const QE = {
  ...$c
}, X_ = QE.useSyncExternalStore;
function FE(i, s, l, u, d) {
  const p = M.useCallback(() => s, [s]), g = M.useMemo(() => {
    if (d && l)
      return () => l(i).matches;
    if (u !== null) {
      const {
        matches: T
      } = u(i);
      return () => T;
    }
    return p;
  }, [p, i, u, d, l]), [v, b] = M.useMemo(() => {
    if (l === null)
      return [p, () => () => {
      }];
    const T = l(i);
    return [() => T.matches, (x) => (T.addEventListener("change", x), () => {
      T.removeEventListener("change", x);
    })];
  }, [p, l, i]);
  return X_(b, v, g);
}
function K_(i = {}) {
  const {
    themeId: s
  } = i;
  return function(u, d = {}) {
    let p = hf();
    p && s && (p = p[s] || p);
    const g = typeof window < "u" && typeof window.matchMedia < "u", {
      defaultMatches: v = !1,
      matchMedia: b = g ? window.matchMedia : null,
      ssrMatchMedia: S = null,
      noSsr: T = !1
    } = XE({
      name: "MuiUseMediaQuery",
      props: d,
      theme: p
    });
    let x = typeof u == "function" ? u(p) : u;
    return x = x.replace(/^@media( ?)/m, ""), x.includes("print") && console.warn(["MUI: You have provided a `print` query to the `useMediaQuery` hook.", "Using the print media query to modify print styles can lead to unexpected results.", "Consider using the `displayPrint` field in the `sx` prop instead.", "More information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print."].join(`
`)), (X_ !== void 0 ? FE : KE)(x, v, b, S, T);
  };
}
K_();
function WE(i, s = Number.MIN_SAFE_INTEGER, l = Number.MAX_SAFE_INTEGER) {
  return Math.max(s, Math.min(i, l));
}
function Sp(i, s = 0, l = 1) {
  return WE(i, s, l);
}
function JE(i) {
  i = i.slice(1);
  const s = new RegExp(`.{1,${i.length >= 6 ? 2 : 1}}`, "g");
  let l = i.match(s);
  return l && l[0].length === 1 && (l = l.map((u) => u + u)), l ? `rgb${l.length === 4 ? "a" : ""}(${l.map((u, d) => d < 3 ? parseInt(u, 16) : Math.round(parseInt(u, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function br(i) {
  if (i.type)
    return i;
  if (i.charAt(0) === "#")
    return br(JE(i));
  const s = i.indexOf("("), l = i.substring(0, s);
  if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(l))
    throw new Error(go(9, i));
  let u = i.substring(s + 1, i.length - 1), d;
  if (l === "color") {
    if (u = u.split(" "), d = u.shift(), u.length === 4 && u[3].charAt(0) === "/" && (u[3] = u[3].slice(1)), !["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].includes(d))
      throw new Error(go(10, d));
  } else
    u = u.split(",");
  return u = u.map((p) => parseFloat(p)), {
    type: l,
    values: u,
    colorSpace: d
  };
}
const tT = (i) => {
  const s = br(i);
  return s.values.slice(0, 3).map((l, u) => s.type.includes("hsl") && u !== 0 ? `${l}%` : l).join(" ");
}, Bl = (i, s) => {
  try {
    return tT(i);
  } catch {
    return i;
  }
};
function pf(i) {
  const {
    type: s,
    colorSpace: l
  } = i;
  let {
    values: u
  } = i;
  return s.includes("rgb") ? u = u.map((d, p) => p < 3 ? parseInt(d, 10) : d) : s.includes("hsl") && (u[1] = `${u[1]}%`, u[2] = `${u[2]}%`), s.includes("color") ? u = `${l} ${u.join(" ")}` : u = `${u.join(", ")}`, `${s}(${u})`;
}
function Q_(i) {
  i = br(i);
  const {
    values: s
  } = i, l = s[0], u = s[1] / 100, d = s[2] / 100, p = u * Math.min(d, 1 - d), g = (S, T = (S + l / 30) % 12) => d - p * Math.max(Math.min(T - 3, 9 - T, 1), -1);
  let v = "rgb";
  const b = [Math.round(g(0) * 255), Math.round(g(8) * 255), Math.round(g(4) * 255)];
  return i.type === "hsla" && (v += "a", b.push(s[3])), pf({
    type: v,
    values: b
  });
}
function $h(i) {
  i = br(i);
  let s = i.type === "hsl" || i.type === "hsla" ? br(Q_(i)).values : i.values;
  return s = s.map((l) => (i.type !== "color" && (l /= 255), l <= 0.03928 ? l / 12.92 : ((l + 0.055) / 1.055) ** 2.4)), Number((0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2]).toFixed(3));
}
function eT(i, s) {
  const l = $h(i), u = $h(s);
  return (Math.max(l, u) + 0.05) / (Math.min(l, u) + 0.05);
}
function Xi(i, s) {
  return i = br(i), s = Sp(s), (i.type === "rgb" || i.type === "hsl") && (i.type += "a"), i.type === "color" ? i.values[3] = `/${s}` : i.values[3] = s, pf(i);
}
function Ac(i, s, l) {
  try {
    return Xi(i, s);
  } catch {
    return i;
  }
}
function xp(i, s) {
  if (i = br(i), s = Sp(s), i.type.includes("hsl"))
    i.values[2] *= 1 - s;
  else if (i.type.includes("rgb") || i.type.includes("color"))
    for (let l = 0; l < 3; l += 1)
      i.values[l] *= 1 - s;
  return pf(i);
}
function ye(i, s, l) {
  try {
    return xp(i, s);
  } catch {
    return i;
  }
}
function Ep(i, s) {
  if (i = br(i), s = Sp(s), i.type.includes("hsl"))
    i.values[2] += (100 - i.values[2]) * s;
  else if (i.type.includes("rgb"))
    for (let l = 0; l < 3; l += 1)
      i.values[l] += (255 - i.values[l]) * s;
  else if (i.type.includes("color"))
    for (let l = 0; l < 3; l += 1)
      i.values[l] += (1 - i.values[l]) * s;
  return pf(i);
}
function ve(i, s, l) {
  try {
    return Ep(i, s);
  } catch {
    return i;
  }
}
function nT(i, s = 0.15) {
  return $h(i) > 0.5 ? xp(i, s) : Ep(i, s);
}
function Oc(i, s, l) {
  try {
    return nT(i, s);
  } catch {
    return i;
  }
}
function fv(...i) {
  return i.reduce((s, l) => l == null ? s : function(...d) {
    s.apply(this, d), l.apply(this, d);
  }, () => {
  });
}
function iT(i, s = 166) {
  let l;
  function u(...d) {
    const p = () => {
      i.apply(this, d);
    };
    clearTimeout(l), l = setTimeout(p, s);
  }
  return u.clear = () => {
    clearTimeout(l);
  }, u;
}
function yo(i) {
  return i && i.ownerDocument || document;
}
function bs(i) {
  return yo(i).defaultView || window;
}
function dv(i, s) {
  typeof i == "function" ? i(s) : i && (i.current = s);
}
let hv = 0;
function aT(i) {
  const [s, l] = M.useState(i), u = i || s;
  return M.useEffect(() => {
    s == null && (hv += 1, l(`mui-${hv}`));
  }, [s]), u;
}
const rT = {
  ...$c
}, pv = rT.useId;
function Tp(i) {
  if (pv !== void 0) {
    const s = pv();
    return i ?? s;
  }
  return aT(i);
}
function ys(i) {
  const s = M.useRef(i);
  return _s(() => {
    s.current = i;
  }), M.useRef((...l) => (
    // @ts-expect-error hide `this`
    (0, s.current)(...l)
  )).current;
}
function Sr(...i) {
  const s = M.useRef(void 0), l = M.useCallback((u) => {
    const d = i.map((p) => {
      if (p == null)
        return null;
      if (typeof p == "function") {
        const g = p, v = g(u);
        return typeof v == "function" ? v : () => {
          g(null);
        };
      }
      return p.current = u, () => {
        p.current = null;
      };
    });
    return () => {
      d.forEach((p) => p == null ? void 0 : p());
    };
  }, i);
  return M.useMemo(() => i.every((u) => u == null) ? null : (u) => {
    s.current && (s.current(), s.current = void 0), u != null && (s.current = l(u));
  }, i);
}
const mv = {};
function F_(i, s) {
  const l = M.useRef(mv);
  return l.current === mv && (l.current = i(s)), l;
}
const oT = [];
function sT(i) {
  M.useEffect(i, oT);
}
class Cp {
  constructor() {
    wl(this, "currentId", null);
    wl(this, "clear", () => {
      this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
    });
    wl(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new Cp();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(s, l) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, l();
    }, s);
  }
}
function lT() {
  const i = F_(Cp.create).current;
  return sT(i.disposeEffect), i;
}
function gv(i) {
  try {
    return i.matches(":focus-visible");
  } catch {
  }
  return !1;
}
function uT(i = window) {
  const s = i.document.documentElement.clientWidth;
  return i.innerWidth - s;
}
const W_ = (i) => {
  const s = M.useRef({});
  return M.useEffect(() => {
    s.current = i;
  }), s.current;
};
function pi(i, s, l = void 0) {
  const u = {};
  for (const d in i) {
    const p = i[d];
    let g = "", v = !0;
    for (let b = 0; b < p.length; b += 1) {
      const S = p[b];
      S && (g += (v === !0 ? "" : " ") + s(S), v = !1, l && l[S] && (g += " " + l[S]));
    }
    u[d] = g;
  }
  return u;
}
function cT(i) {
  return typeof i == "string";
}
function fT(i, s, l) {
  return i === void 0 || cT(i) ? s : {
    ...s,
    ownerState: {
      ...s.ownerState,
      ...l
    }
  };
}
function J_(i, s = []) {
  if (i === void 0)
    return {};
  const l = {};
  return Object.keys(i).filter((u) => u.match(/^on[A-Z]/) && typeof i[u] == "function" && !s.includes(u)).forEach((u) => {
    l[u] = i[u];
  }), l;
}
function yv(i) {
  if (i === void 0)
    return {};
  const s = {};
  return Object.keys(i).filter((l) => !(l.match(/^on[A-Z]/) && typeof i[l] == "function")).forEach((l) => {
    s[l] = i[l];
  }), s;
}
function dT(i) {
  const {
    getSlotProps: s,
    additionalProps: l,
    externalSlotProps: u,
    externalForwardedProps: d,
    className: p
  } = i;
  if (!s) {
    const k = re(l == null ? void 0 : l.className, p, d == null ? void 0 : d.className, u == null ? void 0 : u.className), A = {
      ...l == null ? void 0 : l.style,
      ...d == null ? void 0 : d.style,
      ...u == null ? void 0 : u.style
    }, R = {
      ...l,
      ...d,
      ...u
    };
    return k.length > 0 && (R.className = k), Object.keys(A).length > 0 && (R.style = A), {
      props: R,
      internalRef: void 0
    };
  }
  const g = J_({
    ...d,
    ...u
  }), v = yv(u), b = yv(d), S = s(g), T = re(S == null ? void 0 : S.className, l == null ? void 0 : l.className, p, d == null ? void 0 : d.className, u == null ? void 0 : u.className), x = {
    ...S == null ? void 0 : S.style,
    ...l == null ? void 0 : l.style,
    ...d == null ? void 0 : d.style,
    ...u == null ? void 0 : u.style
  }, z = {
    ...S,
    ...l,
    ...b,
    ...v
  };
  return T.length > 0 && (z.className = T), Object.keys(x).length > 0 && (z.style = x), {
    props: z,
    internalRef: S.ref
  };
}
function hT(i, s, l) {
  return typeof i == "function" ? i(s, l) : i;
}
function mf(i) {
  var s;
  return parseInt(M.version, 10) >= 19 ? ((s = i == null ? void 0 : i.props) == null ? void 0 : s.ref) || null : (i == null ? void 0 : i.ref) || null;
}
const t0 = /* @__PURE__ */ M.createContext(null);
function wp() {
  return M.useContext(t0);
}
const pT = typeof Symbol == "function" && Symbol.for, mT = pT ? Symbol.for("mui.nested") : "__THEME_NESTED__";
function gT(i, s) {
  return typeof s == "function" ? s(i) : {
    ...i,
    ...s
  };
}
function yT(i) {
  const {
    children: s,
    theme: l
  } = i, u = wp(), d = M.useMemo(() => {
    const p = u === null ? {
      ...l
    } : gT(u, l);
    return p != null && (p[mT] = u !== null), p;
  }, [l, u]);
  return /* @__PURE__ */ pt.jsx(t0.Provider, {
    value: d,
    children: s
  });
}
const e0 = /* @__PURE__ */ M.createContext();
function vT({
  value: i,
  ...s
}) {
  return /* @__PURE__ */ pt.jsx(e0.Provider, {
    value: i ?? !0,
    ...s
  });
}
const _T = () => M.useContext(e0) ?? !1, n0 = /* @__PURE__ */ M.createContext(void 0);
function bT({
  value: i,
  children: s
}) {
  return /* @__PURE__ */ pt.jsx(n0.Provider, {
    value: i,
    children: s
  });
}
function ST(i) {
  const {
    theme: s,
    name: l,
    props: u
  } = i;
  if (!s || !s.components || !s.components[l])
    return u;
  const d = s.components[l];
  return d.defaultProps ? $l(d.defaultProps, u) : !d.styleOverrides && !d.variants ? $l(d, u) : u;
}
function xT({
  props: i,
  name: s
}) {
  const l = M.useContext(n0);
  return ST({
    props: i,
    name: s,
    theme: {
      components: l
    }
  });
}
function ET(i) {
  const s = hf(), l = Tp() || "", {
    modularCssLayers: u
  } = i;
  let d = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
  return !u || s !== null ? d = "" : typeof u == "string" ? d = u.replace(/mui(?!\.)/g, d) : d = `@layer ${d};`, _s(() => {
    var v, b;
    const p = document.querySelector("head");
    if (!p)
      return;
    const g = p.firstChild;
    if (d) {
      if (g && ((v = g.hasAttribute) != null && v.call(g, "data-mui-layer-order")) && g.getAttribute("data-mui-layer-order") === l)
        return;
      const S = document.createElement("style");
      S.setAttribute("data-mui-layer-order", l), S.textContent = d, p.prepend(S);
    } else
      (b = p.querySelector(`style[data-mui-layer-order="${l}"]`)) == null || b.remove();
  }, [d, l]), d ? /* @__PURE__ */ pt.jsx(NE, {
    styles: d
  }) : null;
}
const vv = {};
function _v(i, s, l, u = !1) {
  return M.useMemo(() => {
    const d = i && s[i] || s;
    if (typeof l == "function") {
      const p = l(d), g = i ? {
        ...s,
        [i]: p
      } : p;
      return u ? () => g : g;
    }
    return i ? {
      ...s,
      [i]: l
    } : {
      ...s,
      ...l
    };
  }, [i, s, l, u]);
}
function i0(i) {
  const {
    children: s,
    theme: l,
    themeId: u
  } = i, d = hf(vv), p = wp() || vv, g = _v(u, d, l), v = _v(u, p, l, !0), b = (u ? g[u] : g).direction === "rtl", S = ET(g);
  return /* @__PURE__ */ pt.jsx(yT, {
    theme: v,
    children: /* @__PURE__ */ pt.jsx(Ql.Provider, {
      value: g,
      children: /* @__PURE__ */ pt.jsx(vT, {
        value: b,
        children: /* @__PURE__ */ pt.jsxs(bT, {
          value: u ? g[u].components : g.components,
          children: [S, s]
        })
      })
    })
  });
}
const bv = {
  theme: void 0
};
function TT(i) {
  let s, l;
  return function(d) {
    let p = s;
    return (p === void 0 || d.theme !== l) && (bv.theme = d.theme, p = I_(i(bv)), s = p, l = d.theme), p;
  };
}
const Mp = "mode", Rp = "color-scheme", CT = "data-color-scheme";
function wT(i) {
  const {
    defaultMode: s = "system",
    defaultLightColorScheme: l = "light",
    defaultDarkColorScheme: u = "dark",
    modeStorageKey: d = Mp,
    colorSchemeStorageKey: p = Rp,
    attribute: g = CT,
    colorSchemeNode: v = "document.documentElement",
    nonce: b
  } = i || {};
  let S = "", T = g;
  if (g === "class" && (T = ".%s"), g === "data" && (T = "[data-%s]"), T.startsWith(".")) {
    const z = T.substring(1);
    S += `${v}.classList.remove('${z}'.replace('%s', light), '${z}'.replace('%s', dark));
      ${v}.classList.add('${z}'.replace('%s', colorScheme));`;
  }
  const x = T.match(/\[([^\]]+)\]/);
  if (x) {
    const [z, k] = x[1].split("=");
    k || (S += `${v}.removeAttribute('${z}'.replace('%s', light));
      ${v}.removeAttribute('${z}'.replace('%s', dark));`), S += `
      ${v}.setAttribute('${z}'.replace('%s', colorScheme), ${k ? `${k}.replace('%s', colorScheme)` : '""'});`;
  } else
    S += `${v}.setAttribute('${T}', colorScheme);`;
  return /* @__PURE__ */ pt.jsx("script", {
    suppressHydrationWarning: !0,
    nonce: typeof window > "u" ? b : "",
    dangerouslySetInnerHTML: {
      __html: `(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem('${d}') || '${s}';
  const dark = localStorage.getItem('${p}-dark') || '${u}';
  const light = localStorage.getItem('${p}-light') || '${l}';
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${S}
  }
} catch(e){}})();`
    }
  }, "mui-color-scheme-init");
}
function MT() {
}
const RT = ({
  key: i,
  storageWindow: s
}) => (!s && typeof window < "u" && (s = window), {
  get(l) {
    if (typeof window > "u")
      return;
    if (!s)
      return l;
    let u;
    try {
      u = s.localStorage.getItem(i);
    } catch {
    }
    return u || l;
  },
  set: (l) => {
    if (s)
      try {
        s.localStorage.setItem(i, l);
      } catch {
      }
  },
  subscribe: (l) => {
    if (!s)
      return MT;
    const u = (d) => {
      const p = d.newValue;
      d.key === i && l(p);
    };
    return s.addEventListener("storage", u), () => {
      s.removeEventListener("storage", u);
    };
  }
});
function wh() {
}
function Sv(i) {
  if (typeof window < "u" && typeof window.matchMedia == "function" && i === "system")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function a0(i, s) {
  if (i.mode === "light" || i.mode === "system" && i.systemMode === "light")
    return s("light");
  if (i.mode === "dark" || i.mode === "system" && i.systemMode === "dark")
    return s("dark");
}
function zT(i) {
  return a0(i, (s) => {
    if (s === "light")
      return i.lightColorScheme;
    if (s === "dark")
      return i.darkColorScheme;
  });
}
function AT(i) {
  const {
    defaultMode: s = "light",
    defaultLightColorScheme: l,
    defaultDarkColorScheme: u,
    supportedColorSchemes: d = [],
    modeStorageKey: p = Mp,
    colorSchemeStorageKey: g = Rp,
    storageWindow: v = typeof window > "u" ? void 0 : window,
    storageManager: b = RT,
    noSsr: S = !1
  } = i, T = d.join(","), x = d.length > 1, z = M.useMemo(() => b == null ? void 0 : b({
    key: p,
    storageWindow: v
  }), [b, p, v]), k = M.useMemo(() => b == null ? void 0 : b({
    key: `${g}-light`,
    storageWindow: v
  }), [b, g, v]), A = M.useMemo(() => b == null ? void 0 : b({
    key: `${g}-dark`,
    storageWindow: v
  }), [b, g, v]), [R, D] = M.useState(() => {
    const dt = (z == null ? void 0 : z.get(s)) || s, ft = (k == null ? void 0 : k.get(l)) || l, w = (A == null ? void 0 : A.get(u)) || u;
    return {
      mode: dt,
      systemMode: Sv(dt),
      lightColorScheme: ft,
      darkColorScheme: w
    };
  }), [H, W] = M.useState(S || !x);
  M.useEffect(() => {
    W(!0);
  }, []);
  const Z = zT(R), Y = M.useCallback((dt) => {
    D((ft) => {
      if (dt === ft.mode)
        return ft;
      const w = dt ?? s;
      return z == null || z.set(w), {
        ...ft,
        mode: w,
        systemMode: Sv(w)
      };
    });
  }, [z, s]), P = M.useCallback((dt) => {
    dt ? typeof dt == "string" ? dt && !T.includes(dt) ? console.error(`\`${dt}\` does not exist in \`theme.colorSchemes\`.`) : D((ft) => {
      const w = {
        ...ft
      };
      return a0(ft, (tt) => {
        tt === "light" && (k == null || k.set(dt), w.lightColorScheme = dt), tt === "dark" && (A == null || A.set(dt), w.darkColorScheme = dt);
      }), w;
    }) : D((ft) => {
      const w = {
        ...ft
      }, tt = dt.light === null ? l : dt.light, ht = dt.dark === null ? u : dt.dark;
      return tt && (T.includes(tt) ? (w.lightColorScheme = tt, k == null || k.set(tt)) : console.error(`\`${tt}\` does not exist in \`theme.colorSchemes\`.`)), ht && (T.includes(ht) ? (w.darkColorScheme = ht, A == null || A.set(ht)) : console.error(`\`${ht}\` does not exist in \`theme.colorSchemes\`.`)), w;
    }) : D((ft) => (k == null || k.set(l), A == null || A.set(u), {
      ...ft,
      lightColorScheme: l,
      darkColorScheme: u
    }));
  }, [T, k, A, l, u]), nt = M.useCallback((dt) => {
    R.mode === "system" && D((ft) => {
      const w = dt != null && dt.matches ? "dark" : "light";
      return ft.systemMode === w ? ft : {
        ...ft,
        systemMode: w
      };
    });
  }, [R.mode]), V = M.useRef(nt);
  return V.current = nt, M.useEffect(() => {
    if (typeof window.matchMedia != "function" || !x)
      return;
    const dt = (...w) => V.current(...w), ft = window.matchMedia("(prefers-color-scheme: dark)");
    return ft.addListener(dt), dt(ft), () => {
      ft.removeListener(dt);
    };
  }, [x]), M.useEffect(() => {
    if (x) {
      const dt = (z == null ? void 0 : z.subscribe((tt) => {
        (!tt || ["light", "dark", "system"].includes(tt)) && Y(tt || s);
      })) || wh, ft = (k == null ? void 0 : k.subscribe((tt) => {
        (!tt || T.match(tt)) && P({
          light: tt
        });
      })) || wh, w = (A == null ? void 0 : A.subscribe((tt) => {
        (!tt || T.match(tt)) && P({
          dark: tt
        });
      })) || wh;
      return () => {
        dt(), ft(), w();
      };
    }
  }, [P, Y, T, s, v, x, z, k, A]), {
    ...R,
    mode: H ? R.mode : void 0,
    systemMode: H ? R.systemMode : void 0,
    colorScheme: H ? Z : void 0,
    setMode: Y,
    setColorScheme: P
  };
}
const OT = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function LT(i) {
  const {
    themeId: s,
    /**
     * This `theme` object needs to follow a certain structure to
     * be used correctly by the finel `CssVarsProvider`. It should have a
     * `colorSchemes` key with the light and dark (and any other) palette.
     * It should also ideally have a vars object created using `prepareCssVars`.
     */
    theme: l = {},
    modeStorageKey: u = Mp,
    colorSchemeStorageKey: d = Rp,
    disableTransitionOnChange: p = !1,
    defaultColorScheme: g,
    resolveTheme: v
  } = i, b = {
    allColorSchemes: [],
    colorScheme: void 0,
    darkColorScheme: void 0,
    lightColorScheme: void 0,
    mode: void 0,
    setColorScheme: () => {
    },
    setMode: () => {
    },
    systemMode: void 0
  }, S = /* @__PURE__ */ M.createContext(void 0), T = () => M.useContext(S) || b, x = {}, z = {};
  function k(H) {
    var Je, _o, ea, Oa;
    const {
      children: W,
      theme: Z,
      modeStorageKey: Y = u,
      colorSchemeStorageKey: P = d,
      disableTransitionOnChange: nt = p,
      storageManager: V,
      storageWindow: dt = typeof window > "u" ? void 0 : window,
      documentNode: ft = typeof document > "u" ? void 0 : document,
      colorSchemeNode: w = typeof document > "u" ? void 0 : document.documentElement,
      disableNestedContext: tt = !1,
      disableStyleSheetGeneration: ht = !1,
      defaultMode: vt = "system",
      noSsr: _t
    } = H, yt = M.useRef(!1), j = wp(), st = M.useContext(S), J = !!st && !tt, bt = M.useMemo(() => Z || (typeof l == "function" ? l() : l), [Z]), gt = bt[s], O = gt || bt, {
      colorSchemes: F = x,
      components: $ = z,
      cssVarPrefix: et
    } = O, at = Object.keys(F).filter((Re) => !!F[Re]).join(","), mt = M.useMemo(() => at.split(","), [at]), Et = typeof g == "string" ? g : g.light, Ot = typeof g == "string" ? g : g.dark, Tt = F[Et] && F[Ot] ? vt : ((_o = (Je = F[O.defaultColorScheme]) == null ? void 0 : Je.palette) == null ? void 0 : _o.mode) || ((ea = O.palette) == null ? void 0 : ea.mode), {
      mode: jt,
      setMode: Zt,
      systemMode: Kt,
      lightColorScheme: Ze,
      darkColorScheme: be,
      colorScheme: hn,
      setColorScheme: Se
    } = AT({
      supportedColorSchemes: mt,
      defaultLightColorScheme: Et,
      defaultDarkColorScheme: Ot,
      modeStorageKey: Y,
      colorSchemeStorageKey: P,
      defaultMode: Tt,
      storageManager: V,
      storageWindow: dt,
      noSsr: _t
    });
    let Ft = jt, Qt = hn;
    J && (Ft = st.mode, Qt = st.colorScheme);
    const Te = M.useMemo(() => {
      var Mi;
      const Re = Qt || O.defaultColorScheme, tn = ((Mi = O.generateThemeVars) == null ? void 0 : Mi.call(O)) || O.vars, Ke = {
        ...O,
        components: $,
        colorSchemes: F,
        cssVarPrefix: et,
        vars: tn
      };
      if (typeof Ke.generateSpacing == "function" && (Ke.spacing = Ke.generateSpacing()), Re) {
        const _n = F[Re];
        _n && typeof _n == "object" && Object.keys(_n).forEach((en) => {
          _n[en] && typeof _n[en] == "object" ? Ke[en] = {
            ...Ke[en],
            ..._n[en]
          } : Ke[en] = _n[en];
        });
      }
      return v ? v(Ke) : Ke;
    }, [O, Qt, $, F, et]), je = O.colorSchemeSelector;
    _s(() => {
      if (Qt && w && je && je !== "media") {
        const Re = je;
        let tn = je;
        if (Re === "class" && (tn = ".%s"), Re === "data" && (tn = "[data-%s]"), Re != null && Re.startsWith("data-") && !Re.includes("%s") && (tn = `[${Re}="%s"]`), tn.startsWith("."))
          w.classList.remove(...mt.map((Ke) => tn.substring(1).replace("%s", Ke))), w.classList.add(tn.substring(1).replace("%s", Qt));
        else {
          const Ke = tn.replace("%s", Qt).match(/\[([^\]]+)\]/);
          if (Ke) {
            const [Mi, _n] = Ke[1].split("=");
            _n || mt.forEach((en) => {
              w.removeAttribute(Mi.replace(Qt, en));
            }), w.setAttribute(Mi, _n ? _n.replace(/"|'/g, "") : "");
          } else
            w.setAttribute(tn, Qt);
        }
      }
    }, [Qt, je, w, mt]), M.useEffect(() => {
      let Re;
      if (nt && yt.current && ft) {
        const tn = ft.createElement("style");
        tn.appendChild(ft.createTextNode(OT)), ft.head.appendChild(tn), window.getComputedStyle(ft.body), Re = setTimeout(() => {
          ft.head.removeChild(tn);
        }, 1);
      }
      return () => {
        clearTimeout(Re);
      };
    }, [Qt, nt, ft]), M.useEffect(() => (yt.current = !0, () => {
      yt.current = !1;
    }), []);
    const pn = M.useMemo(() => ({
      allColorSchemes: mt,
      colorScheme: Qt,
      darkColorScheme: be,
      lightColorScheme: Ze,
      mode: Ft,
      setColorScheme: Se,
      setMode: Zt,
      systemMode: Kt
    }), [mt, Qt, be, Ze, Ft, Se, Zt, Kt, Te.colorSchemeSelector]);
    let kt = !0;
    (ht || O.cssVariables === !1 || J && (j == null ? void 0 : j.cssVarPrefix) === et) && (kt = !1);
    const xr = /* @__PURE__ */ pt.jsxs(M.Fragment, {
      children: [/* @__PURE__ */ pt.jsx(i0, {
        themeId: gt ? s : void 0,
        theme: Te,
        children: W
      }), kt && /* @__PURE__ */ pt.jsx(P_, {
        styles: ((Oa = Te.generateStyleSheets) == null ? void 0 : Oa.call(Te)) || []
      })]
    });
    return J ? xr : /* @__PURE__ */ pt.jsx(S.Provider, {
      value: pn,
      children: xr
    });
  }
  const A = typeof g == "string" ? g : g.light, R = typeof g == "string" ? g : g.dark;
  return {
    CssVarsProvider: k,
    useColorScheme: T,
    getInitColorSchemeScript: (H) => wT({
      colorSchemeStorageKey: d,
      defaultLightColorScheme: A,
      defaultDarkColorScheme: R,
      modeStorageKey: u,
      ...H
    })
  };
}
function BT(i = "") {
  function s(...u) {
    if (!u.length)
      return "";
    const d = u[0];
    return typeof d == "string" && !d.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${i ? `${i}-` : ""}${d}${s(...u.slice(1))})` : `, ${d}`;
  }
  return (u, ...d) => `var(--${i ? `${i}-` : ""}${u}${s(...d)})`;
}
const xv = (i, s, l, u = []) => {
  let d = i;
  s.forEach((p, g) => {
    g === s.length - 1 ? Array.isArray(d) ? d[Number(p)] = l : d && typeof d == "object" && (d[p] = l) : d && typeof d == "object" && (d[p] || (d[p] = u.includes(p) ? [] : {}), d = d[p]);
  });
}, kT = (i, s, l) => {
  function u(d, p = [], g = []) {
    Object.entries(d).forEach(([v, b]) => {
      (!l || l && !l([...p, v])) && b != null && (typeof b == "object" && Object.keys(b).length > 0 ? u(b, [...p, v], Array.isArray(b) ? [...g, v] : g) : s([...p, v], b, g));
    });
  }
  u(i);
}, NT = (i, s) => typeof s == "number" ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((u) => i.includes(u)) || i[i.length - 1].toLowerCase().includes("opacity") ? s : `${s}px` : s;
function Mh(i, s) {
  const {
    prefix: l,
    shouldSkipGeneratingVar: u
  } = s || {}, d = {}, p = {}, g = {};
  return kT(
    i,
    (v, b, S) => {
      if ((typeof b == "string" || typeof b == "number") && (!u || !u(v, b))) {
        const T = `--${l ? `${l}-` : ""}${v.join("-")}`, x = NT(v, b);
        Object.assign(d, {
          [T]: x
        }), xv(p, v, `var(${T})`, S), xv(g, v, `var(${T}, ${x})`, S);
      }
    },
    (v) => v[0] === "vars"
    // skip 'vars/*' paths
  ), {
    css: d,
    vars: p,
    varsWithDefaults: g
  };
}
function DT(i, s = {}) {
  const {
    getSelector: l = D,
    disableCssColorScheme: u,
    colorSchemeSelector: d
  } = s, {
    colorSchemes: p = {},
    components: g,
    defaultColorScheme: v = "light",
    ...b
  } = i, {
    vars: S,
    css: T,
    varsWithDefaults: x
  } = Mh(b, s);
  let z = x;
  const k = {}, {
    [v]: A,
    ...R
  } = p;
  if (Object.entries(R || {}).forEach(([Z, Y]) => {
    const {
      vars: P,
      css: nt,
      varsWithDefaults: V
    } = Mh(Y, s);
    z = Qn(z, V), k[Z] = {
      css: nt,
      vars: P
    };
  }), A) {
    const {
      css: Z,
      vars: Y,
      varsWithDefaults: P
    } = Mh(A, s);
    z = Qn(z, P), k[v] = {
      css: Z,
      vars: Y
    };
  }
  function D(Z, Y) {
    var nt, V;
    let P = d;
    if (d === "class" && (P = ".%s"), d === "data" && (P = "[data-%s]"), d != null && d.startsWith("data-") && !d.includes("%s") && (P = `[${d}="%s"]`), Z) {
      if (P === "media")
        return i.defaultColorScheme === Z ? ":root" : {
          [`@media (prefers-color-scheme: ${((V = (nt = p[Z]) == null ? void 0 : nt.palette) == null ? void 0 : V.mode) || Z})`]: {
            ":root": Y
          }
        };
      if (P)
        return i.defaultColorScheme === Z ? `:root, ${P.replace("%s", String(Z))}` : P.replace("%s", String(Z));
    }
    return ":root";
  }
  return {
    vars: z,
    generateThemeVars: () => {
      let Z = {
        ...S
      };
      return Object.entries(k).forEach(([, {
        vars: Y
      }]) => {
        Z = Qn(Z, Y);
      }), Z;
    },
    generateStyleSheets: () => {
      var dt, ft;
      const Z = [], Y = i.defaultColorScheme || "light";
      function P(w, tt) {
        Object.keys(tt).length && Z.push(typeof w == "string" ? {
          [w]: {
            ...tt
          }
        } : w);
      }
      P(l(void 0, {
        ...T
      }), T);
      const {
        [Y]: nt,
        ...V
      } = k;
      if (nt) {
        const {
          css: w
        } = nt, tt = (ft = (dt = p[Y]) == null ? void 0 : dt.palette) == null ? void 0 : ft.mode, ht = !u && tt ? {
          colorScheme: tt,
          ...w
        } : {
          ...w
        };
        P(l(Y, {
          ...ht
        }), ht);
      }
      return Object.entries(V).forEach(([w, {
        css: tt
      }]) => {
        var _t, yt;
        const ht = (yt = (_t = p[w]) == null ? void 0 : _t.palette) == null ? void 0 : yt.mode, vt = !u && ht ? {
          colorScheme: ht,
          ...tt
        } : {
          ...tt
        };
        P(l(w, {
          ...vt
        }), vt);
      }), Z;
    }
  };
}
function PT(i) {
  return function(l) {
    return i === "media" ? `@media (prefers-color-scheme: ${l})` : i ? i.startsWith("data-") && !i.includes("%s") ? `[${i}="${l}"] &` : i === "class" ? `.${l} &` : i === "data" ? `[data-${l}] &` : `${i.replace("%s", l)} &` : "&";
  };
}
function Ev(i) {
  const {
    defaultProps: s = {},
    mixins: l = {},
    overrides: u = {},
    palette: d = {},
    props: p = {},
    styleOverrides: g = {},
    ...v
  } = i, b = {
    ...v,
    components: {}
  };
  Object.keys(s).forEach((R) => {
    const D = b.components[R] || {};
    D.defaultProps = s[R], b.components[R] = D;
  }), Object.keys(p).forEach((R) => {
    const D = b.components[R] || {};
    D.defaultProps = p[R], b.components[R] = D;
  }), Object.keys(g).forEach((R) => {
    const D = b.components[R] || {};
    D.styleOverrides = g[R], b.components[R] = D;
  }), Object.keys(u).forEach((R) => {
    const D = b.components[R] || {};
    D.styleOverrides = u[R], b.components[R] = D;
  }), b.spacing = yp(i.spacing);
  const S = j_(i.breakpoints || {}), T = b.spacing;
  b.mixins = {
    gutters: (R = {}) => ({
      paddingLeft: T(2),
      paddingRight: T(2),
      ...R,
      [S.up("sm")]: {
        paddingLeft: T(3),
        paddingRight: T(3),
        ...R[S.up("sm")]
      }
    }),
    ...l
  };
  const {
    type: x,
    mode: z,
    ...k
  } = d, A = z || x || "light";
  return b.palette = {
    // theme.palette.text.hint
    text: {
      hint: A === "dark" ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.38)"
    },
    mode: A,
    type: A,
    ...k
  }, b;
}
const ql = {
  black: "#000",
  white: "#fff"
}, UT = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
}, ls = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, us = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, Al = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, cs = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, fs = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, ds = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
};
function r0() {
  return {
    // The colors used to style the text.
    text: {
      // The most important text.
      primary: "rgba(0, 0, 0, 0.87)",
      // Secondary text.
      secondary: "rgba(0, 0, 0, 0.6)",
      // Disabled text have even lower visual prominence.
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    // The color used to divide different elements.
    divider: "rgba(0, 0, 0, 0.12)",
    // The background colors used to style the surfaces.
    // Consistency between these values is important.
    background: {
      paper: ql.white,
      default: ql.white
    },
    // The colors used to style the action elements.
    action: {
      // The color of an active action like an icon button.
      active: "rgba(0, 0, 0, 0.54)",
      // The color of an hovered action.
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      // The color of a selected action.
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      // The color of a disabled action.
      disabled: "rgba(0, 0, 0, 0.26)",
      // The background color of a disabled action.
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  };
}
const HT = r0();
function o0() {
  return {
    text: {
      primary: ql.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: ql.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
}
const Tv = o0();
function Cv(i, s, l, u) {
  const d = u.light || u, p = u.dark || u * 1.5;
  i[s] || (i.hasOwnProperty(l) ? i[s] = i[l] : s === "light" ? i.light = Ep(i.main, d) : s === "dark" && (i.dark = xp(i.main, p)));
}
function ZT(i = "light") {
  return i === "dark" ? {
    main: cs[200],
    light: cs[50],
    dark: cs[400]
  } : {
    main: cs[700],
    light: cs[400],
    dark: cs[800]
  };
}
function jT(i = "light") {
  return i === "dark" ? {
    main: ls[200],
    light: ls[50],
    dark: ls[400]
  } : {
    main: ls[500],
    light: ls[300],
    dark: ls[700]
  };
}
function $T(i = "light") {
  return i === "dark" ? {
    main: us[500],
    light: us[300],
    dark: us[700]
  } : {
    main: us[700],
    light: us[400],
    dark: us[800]
  };
}
function qT(i = "light") {
  return i === "dark" ? {
    main: fs[400],
    light: fs[300],
    dark: fs[700]
  } : {
    main: fs[700],
    light: fs[500],
    dark: fs[900]
  };
}
function GT(i = "light") {
  return i === "dark" ? {
    main: ds[400],
    light: ds[300],
    dark: ds[700]
  } : {
    main: ds[800],
    light: ds[500],
    dark: ds[900]
  };
}
function YT(i = "light") {
  return i === "dark" ? {
    main: Al[400],
    light: Al[300],
    dark: Al[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: Al[500],
    dark: Al[900]
  };
}
function zp(i) {
  const {
    mode: s = "light",
    contrastThreshold: l = 3,
    tonalOffset: u = 0.2,
    ...d
  } = i, p = i.primary || ZT(s), g = i.secondary || jT(s), v = i.error || $T(s), b = i.info || qT(s), S = i.success || GT(s), T = i.warning || YT(s);
  function x(R) {
    return eT(R, Tv.text.primary) >= l ? Tv.text.primary : HT.text.primary;
  }
  const z = ({
    color: R,
    name: D,
    mainShade: H = 500,
    lightShade: W = 300,
    darkShade: Z = 700
  }) => {
    if (R = {
      ...R
    }, !R.main && R[H] && (R.main = R[H]), !R.hasOwnProperty("main"))
      throw new Error(go(11, D ? ` (${D})` : "", H));
    if (typeof R.main != "string")
      throw new Error(go(12, D ? ` (${D})` : "", JSON.stringify(R.main)));
    return Cv(R, "light", W, u), Cv(R, "dark", Z, u), R.contrastText || (R.contrastText = x(R.main)), R;
  };
  let k;
  return s === "light" ? k = r0() : s === "dark" && (k = o0()), Qn({
    // A collection of common colors.
    common: {
      ...ql
    },
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: s,
    // The colors used to represent primary interface elements for a user.
    primary: z({
      color: p,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: z({
      color: g,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: z({
      color: v,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: z({
      color: T,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: z({
      color: b,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: z({
      color: S,
      name: "success"
    }),
    // The grey colors.
    grey: UT,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: l,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: x,
    // Generate a rich color object.
    augmentColor: z,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: u,
    // The light and dark mode object.
    ...k
  }, d);
}
function IT(i) {
  const s = {};
  return Object.entries(i).forEach((u) => {
    const [d, p] = u;
    typeof p == "object" && (s[d] = `${p.fontStyle ? `${p.fontStyle} ` : ""}${p.fontVariant ? `${p.fontVariant} ` : ""}${p.fontWeight ? `${p.fontWeight} ` : ""}${p.fontStretch ? `${p.fontStretch} ` : ""}${p.fontSize || ""}${p.lineHeight ? `/${p.lineHeight} ` : ""}${p.fontFamily || ""}`);
  }), s;
}
function VT(i, s) {
  return {
    toolbar: {
      minHeight: 56,
      [i.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [i.up("sm")]: {
        minHeight: 64
      }
    },
    ...s
  };
}
function XT(i) {
  return Math.round(i * 1e5) / 1e5;
}
const wv = {
  textTransform: "uppercase"
}, Mv = '"Roboto", "Helvetica", "Arial", sans-serif';
function s0(i, s) {
  const {
    fontFamily: l = Mv,
    // The default font size of the Material Specification.
    fontSize: u = 14,
    // px
    fontWeightLight: d = 300,
    fontWeightRegular: p = 400,
    fontWeightMedium: g = 500,
    fontWeightBold: v = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: b = 16,
    // Apply the CSS properties to all the variants.
    allVariants: S,
    pxToRem: T,
    ...x
  } = typeof s == "function" ? s(i) : s, z = u / 14, k = T || ((D) => `${D / b * z}rem`), A = (D, H, W, Z, Y) => ({
    fontFamily: l,
    fontWeight: D,
    fontSize: k(H),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: W,
    // The letter spacing was designed for the Roboto font-family. Using the same letter-spacing
    // across font-families can cause issues with the kerning.
    ...l === Mv ? {
      letterSpacing: `${XT(Z / H)}em`
    } : {},
    ...Y,
    ...S
  }), R = {
    h1: A(d, 96, 1.167, -1.5),
    h2: A(d, 60, 1.2, -0.5),
    h3: A(p, 48, 1.167, 0),
    h4: A(p, 34, 1.235, 0.25),
    h5: A(p, 24, 1.334, 0),
    h6: A(g, 20, 1.6, 0.15),
    subtitle1: A(p, 16, 1.75, 0.15),
    subtitle2: A(g, 14, 1.57, 0.1),
    body1: A(p, 16, 1.5, 0.15),
    body2: A(p, 14, 1.43, 0.15),
    button: A(g, 14, 1.75, 0.4, wv),
    caption: A(p, 12, 1.66, 0.4),
    overline: A(p, 12, 2.66, 1, wv),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return Qn({
    htmlFontSize: b,
    pxToRem: k,
    fontFamily: l,
    fontSize: u,
    fontWeightLight: d,
    fontWeightRegular: p,
    fontWeightMedium: g,
    fontWeightBold: v,
    ...R
  }, x, {
    clone: !1
    // No need to clone deep
  });
}
const KT = 0.2, QT = 0.14, FT = 0.12;
function Me(...i) {
  return [`${i[0]}px ${i[1]}px ${i[2]}px ${i[3]}px rgba(0,0,0,${KT})`, `${i[4]}px ${i[5]}px ${i[6]}px ${i[7]}px rgba(0,0,0,${QT})`, `${i[8]}px ${i[9]}px ${i[10]}px ${i[11]}px rgba(0,0,0,${FT})`].join(",");
}
const WT = ["none", Me(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), Me(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), Me(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), Me(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), Me(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), Me(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), Me(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), Me(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), Me(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), Me(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), Me(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), Me(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), Me(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), Me(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), Me(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), Me(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), Me(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), Me(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), Me(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), Me(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), Me(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), Me(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), Me(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), Me(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], JT = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, tC = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function Rv(i) {
  return `${Math.round(i)}ms`;
}
function eC(i) {
  if (!i)
    return 0;
  const s = i / 36;
  return Math.min(Math.round((4 + 15 * s ** 0.25 + s / 5) * 10), 3e3);
}
function nC(i) {
  const s = {
    ...JT,
    ...i.easing
  }, l = {
    ...tC,
    ...i.duration
  };
  return {
    getAutoHeightDuration: eC,
    create: (d = ["all"], p = {}) => {
      const {
        duration: g = l.standard,
        easing: v = s.easeInOut,
        delay: b = 0,
        ...S
      } = p;
      return (Array.isArray(d) ? d : [d]).map((T) => `${T} ${typeof g == "string" ? g : Rv(g)} ${v} ${typeof b == "string" ? b : Rv(b)}`).join(",");
    },
    ...i,
    easing: s,
    duration: l
  };
}
const iC = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
function aC(i) {
  return Vi(i) || typeof i > "u" || typeof i == "string" || typeof i == "boolean" || typeof i == "number" || Array.isArray(i);
}
function l0(i = {}) {
  const s = {
    ...i
  };
  function l(u) {
    const d = Object.entries(u);
    for (let p = 0; p < d.length; p++) {
      const [g, v] = d[p];
      !aC(v) || g.startsWith("unstable_") ? delete u[g] : Vi(v) && (u[g] = {
        ...v
      }, l(u[g]));
    }
  }
  return l(s), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(s, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function qh(i = {}, ...s) {
  const {
    breakpoints: l,
    mixins: u = {},
    spacing: d,
    palette: p = {},
    transitions: g = {},
    typography: v = {},
    shape: b,
    ...S
  } = i;
  if (i.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateThemeVars` is the closest identifier for checking that the `options` is a result of `createTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  i.generateThemeVars === void 0)
    throw new Error(go(20));
  const T = zp(p), x = _p(i);
  let z = Qn(x, {
    mixins: VT(x.breakpoints, u),
    palette: T,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: WT.slice(),
    typography: s0(T, v),
    transitions: nC(g),
    zIndex: {
      ...iC
    }
  });
  return z = Qn(z, S), z = s.reduce((k, A) => Qn(k, A), z), z.unstable_sxConfig = {
    ...tu,
    ...S == null ? void 0 : S.unstable_sxConfig
  }, z.unstable_sx = function(A) {
    return _r({
      sx: A,
      theme: this
    });
  }, z.toRuntimeSource = l0, z;
}
function Gh(i) {
  let s;
  return i < 1 ? s = 5.11916 * i ** 2 : s = 4.5 * Math.log(i + 1) + 2, Math.round(s * 10) / 1e3;
}
const rC = [...Array(25)].map((i, s) => {
  if (s === 0)
    return "none";
  const l = Gh(s);
  return `linear-gradient(rgba(255 255 255 / ${l}), rgba(255 255 255 / ${l}))`;
});
function u0(i) {
  return {
    inputPlaceholder: i === "dark" ? 0.5 : 0.42,
    inputUnderline: i === "dark" ? 0.7 : 0.42,
    switchTrackDisabled: i === "dark" ? 0.2 : 0.12,
    switchTrack: i === "dark" ? 0.3 : 0.38
  };
}
function c0(i) {
  return i === "dark" ? rC : [];
}
function oC(i) {
  const {
    palette: s = {
      mode: "light"
    },
    // need to cast to avoid module augmentation test
    opacity: l,
    overlays: u,
    ...d
  } = i, p = zp(s);
  return {
    palette: p,
    opacity: {
      ...u0(p.mode),
      ...l
    },
    overlays: u || c0(p.mode),
    ...d
  };
}
function sC(i) {
  var s;
  return !!i[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!i[0].match(/sxConfig$/) || // ends with sxConfig
  i[0] === "palette" && !!((s = i[1]) != null && s.match(/(mode|contrastThreshold|tonalOffset)/));
}
const lC = (i) => [...[...Array(25)].map((s, l) => `--${i ? `${i}-` : ""}overlays-${l}`), `--${i ? `${i}-` : ""}palette-AppBar-darkBg`, `--${i ? `${i}-` : ""}palette-AppBar-darkColor`], uC = (i) => (s, l) => {
  const u = i.rootSelector || ":root", d = i.colorSchemeSelector;
  let p = d;
  if (d === "class" && (p = ".%s"), d === "data" && (p = "[data-%s]"), d != null && d.startsWith("data-") && !d.includes("%s") && (p = `[${d}="%s"]`), i.defaultColorScheme === s) {
    if (s === "dark") {
      const g = {};
      return lC(i.cssVarPrefix).forEach((v) => {
        g[v] = l[v], delete l[v];
      }), p === "media" ? {
        [u]: l,
        "@media (prefers-color-scheme: dark)": {
          [u]: g
        }
      } : p ? {
        [p.replace("%s", s)]: g,
        [`${u}, ${p.replace("%s", s)}`]: l
      } : {
        [u]: {
          ...l,
          ...g
        }
      };
    }
    if (p && p !== "media")
      return `${u}, ${p.replace("%s", String(s))}`;
  } else if (s) {
    if (p === "media")
      return {
        [`@media (prefers-color-scheme: ${String(s)})`]: {
          [u]: l
        }
      };
    if (p)
      return p.replace("%s", String(s));
  }
  return u;
};
function cC(i, s) {
  s.forEach((l) => {
    i[l] || (i[l] = {});
  });
}
function ot(i, s, l) {
  !i[s] && l && (i[s] = l);
}
function kl(i) {
  return typeof i != "string" || !i.startsWith("hsl") ? i : Q_(i);
}
function wa(i, s) {
  `${s}Channel` in i || (i[`${s}Channel`] = Bl(kl(i[s])));
}
function fC(i) {
  return typeof i == "number" ? `${i}px` : typeof i == "string" || typeof i == "function" || Array.isArray(i) ? i : "8px";
}
const Gi = (i) => {
  try {
    return i();
  } catch {
  }
}, dC = (i = "mui") => BT(i);
function Rh(i, s, l, u) {
  if (!s)
    return;
  s = s === !0 ? {} : s;
  const d = u === "dark" ? "dark" : "light";
  if (!l) {
    i[u] = oC({
      ...s,
      palette: {
        mode: d,
        ...s == null ? void 0 : s.palette
      }
    });
    return;
  }
  const {
    palette: p,
    ...g
  } = qh({
    ...l,
    palette: {
      mode: d,
      ...s == null ? void 0 : s.palette
    }
  });
  return i[u] = {
    ...s,
    palette: p,
    opacity: {
      ...u0(d),
      ...s == null ? void 0 : s.opacity
    },
    overlays: (s == null ? void 0 : s.overlays) || c0(d)
  }, g;
}
function hC(i = {}, ...s) {
  const {
    colorSchemes: l = {
      light: !0
    },
    defaultColorScheme: u,
    disableCssColorScheme: d = !1,
    cssVarPrefix: p = "mui",
    shouldSkipGeneratingVar: g = sC,
    colorSchemeSelector: v = l.light && l.dark ? "media" : void 0,
    rootSelector: b = ":root",
    ...S
  } = i, T = Object.keys(l)[0], x = u || (l.light && T !== "light" ? "light" : T), z = dC(p), {
    [x]: k,
    light: A,
    dark: R,
    ...D
  } = l, H = {
    ...D
  };
  let W = k;
  if ((x === "dark" && !("dark" in l) || x === "light" && !("light" in l)) && (W = !0), !W)
    throw new Error(go(21, x));
  const Z = Rh(H, W, S, x);
  A && !H.light && Rh(H, A, void 0, "light"), R && !H.dark && Rh(H, R, void 0, "dark");
  let Y = {
    defaultColorScheme: x,
    ...Z,
    cssVarPrefix: p,
    colorSchemeSelector: v,
    rootSelector: b,
    getCssVar: z,
    colorSchemes: H,
    font: {
      ...IT(Z.typography),
      ...Z.font
    },
    spacing: fC(S.spacing)
  };
  Object.keys(Y.colorSchemes).forEach((ft) => {
    const w = Y.colorSchemes[ft].palette, tt = (ht) => {
      const vt = ht.split("-"), _t = vt[1], yt = vt[2];
      return z(ht, w[_t][yt]);
    };
    if (w.mode === "light" && (ot(w.common, "background", "#fff"), ot(w.common, "onBackground", "#000")), w.mode === "dark" && (ot(w.common, "background", "#000"), ot(w.common, "onBackground", "#fff")), cC(w, ["Alert", "AppBar", "Avatar", "Button", "Chip", "FilledInput", "LinearProgress", "Skeleton", "Slider", "SnackbarContent", "SpeedDialAction", "StepConnector", "StepContent", "Switch", "TableCell", "Tooltip"]), w.mode === "light") {
      ot(w.Alert, "errorColor", ye(w.error.light, 0.6)), ot(w.Alert, "infoColor", ye(w.info.light, 0.6)), ot(w.Alert, "successColor", ye(w.success.light, 0.6)), ot(w.Alert, "warningColor", ye(w.warning.light, 0.6)), ot(w.Alert, "errorFilledBg", tt("palette-error-main")), ot(w.Alert, "infoFilledBg", tt("palette-info-main")), ot(w.Alert, "successFilledBg", tt("palette-success-main")), ot(w.Alert, "warningFilledBg", tt("palette-warning-main")), ot(w.Alert, "errorFilledColor", Gi(() => w.getContrastText(w.error.main))), ot(w.Alert, "infoFilledColor", Gi(() => w.getContrastText(w.info.main))), ot(w.Alert, "successFilledColor", Gi(() => w.getContrastText(w.success.main))), ot(w.Alert, "warningFilledColor", Gi(() => w.getContrastText(w.warning.main))), ot(w.Alert, "errorStandardBg", ve(w.error.light, 0.9)), ot(w.Alert, "infoStandardBg", ve(w.info.light, 0.9)), ot(w.Alert, "successStandardBg", ve(w.success.light, 0.9)), ot(w.Alert, "warningStandardBg", ve(w.warning.light, 0.9)), ot(w.Alert, "errorIconColor", tt("palette-error-main")), ot(w.Alert, "infoIconColor", tt("palette-info-main")), ot(w.Alert, "successIconColor", tt("palette-success-main")), ot(w.Alert, "warningIconColor", tt("palette-warning-main")), ot(w.AppBar, "defaultBg", tt("palette-grey-100")), ot(w.Avatar, "defaultBg", tt("palette-grey-400")), ot(w.Button, "inheritContainedBg", tt("palette-grey-300")), ot(w.Button, "inheritContainedHoverBg", tt("palette-grey-A100")), ot(w.Chip, "defaultBorder", tt("palette-grey-400")), ot(w.Chip, "defaultAvatarColor", tt("palette-grey-700")), ot(w.Chip, "defaultIconColor", tt("palette-grey-700")), ot(w.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"), ot(w.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"), ot(w.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"), ot(w.LinearProgress, "primaryBg", ve(w.primary.main, 0.62)), ot(w.LinearProgress, "secondaryBg", ve(w.secondary.main, 0.62)), ot(w.LinearProgress, "errorBg", ve(w.error.main, 0.62)), ot(w.LinearProgress, "infoBg", ve(w.info.main, 0.62)), ot(w.LinearProgress, "successBg", ve(w.success.main, 0.62)), ot(w.LinearProgress, "warningBg", ve(w.warning.main, 0.62)), ot(w.Skeleton, "bg", `rgba(${tt("palette-text-primaryChannel")} / 0.11)`), ot(w.Slider, "primaryTrack", ve(w.primary.main, 0.62)), ot(w.Slider, "secondaryTrack", ve(w.secondary.main, 0.62)), ot(w.Slider, "errorTrack", ve(w.error.main, 0.62)), ot(w.Slider, "infoTrack", ve(w.info.main, 0.62)), ot(w.Slider, "successTrack", ve(w.success.main, 0.62)), ot(w.Slider, "warningTrack", ve(w.warning.main, 0.62));
      const ht = Oc(w.background.default, 0.8);
      ot(w.SnackbarContent, "bg", ht), ot(w.SnackbarContent, "color", Gi(() => w.getContrastText(ht))), ot(w.SpeedDialAction, "fabHoverBg", Oc(w.background.paper, 0.15)), ot(w.StepConnector, "border", tt("palette-grey-400")), ot(w.StepContent, "border", tt("palette-grey-400")), ot(w.Switch, "defaultColor", tt("palette-common-white")), ot(w.Switch, "defaultDisabledColor", tt("palette-grey-100")), ot(w.Switch, "primaryDisabledColor", ve(w.primary.main, 0.62)), ot(w.Switch, "secondaryDisabledColor", ve(w.secondary.main, 0.62)), ot(w.Switch, "errorDisabledColor", ve(w.error.main, 0.62)), ot(w.Switch, "infoDisabledColor", ve(w.info.main, 0.62)), ot(w.Switch, "successDisabledColor", ve(w.success.main, 0.62)), ot(w.Switch, "warningDisabledColor", ve(w.warning.main, 0.62)), ot(w.TableCell, "border", ve(Ac(w.divider, 1), 0.88)), ot(w.Tooltip, "bg", Ac(w.grey[700], 0.92));
    }
    if (w.mode === "dark") {
      ot(w.Alert, "errorColor", ve(w.error.light, 0.6)), ot(w.Alert, "infoColor", ve(w.info.light, 0.6)), ot(w.Alert, "successColor", ve(w.success.light, 0.6)), ot(w.Alert, "warningColor", ve(w.warning.light, 0.6)), ot(w.Alert, "errorFilledBg", tt("palette-error-dark")), ot(w.Alert, "infoFilledBg", tt("palette-info-dark")), ot(w.Alert, "successFilledBg", tt("palette-success-dark")), ot(w.Alert, "warningFilledBg", tt("palette-warning-dark")), ot(w.Alert, "errorFilledColor", Gi(() => w.getContrastText(w.error.dark))), ot(w.Alert, "infoFilledColor", Gi(() => w.getContrastText(w.info.dark))), ot(w.Alert, "successFilledColor", Gi(() => w.getContrastText(w.success.dark))), ot(w.Alert, "warningFilledColor", Gi(() => w.getContrastText(w.warning.dark))), ot(w.Alert, "errorStandardBg", ye(w.error.light, 0.9)), ot(w.Alert, "infoStandardBg", ye(w.info.light, 0.9)), ot(w.Alert, "successStandardBg", ye(w.success.light, 0.9)), ot(w.Alert, "warningStandardBg", ye(w.warning.light, 0.9)), ot(w.Alert, "errorIconColor", tt("palette-error-main")), ot(w.Alert, "infoIconColor", tt("palette-info-main")), ot(w.Alert, "successIconColor", tt("palette-success-main")), ot(w.Alert, "warningIconColor", tt("palette-warning-main")), ot(w.AppBar, "defaultBg", tt("palette-grey-900")), ot(w.AppBar, "darkBg", tt("palette-background-paper")), ot(w.AppBar, "darkColor", tt("palette-text-primary")), ot(w.Avatar, "defaultBg", tt("palette-grey-600")), ot(w.Button, "inheritContainedBg", tt("palette-grey-800")), ot(w.Button, "inheritContainedHoverBg", tt("palette-grey-700")), ot(w.Chip, "defaultBorder", tt("palette-grey-700")), ot(w.Chip, "defaultAvatarColor", tt("palette-grey-300")), ot(w.Chip, "defaultIconColor", tt("palette-grey-300")), ot(w.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"), ot(w.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"), ot(w.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"), ot(w.LinearProgress, "primaryBg", ye(w.primary.main, 0.5)), ot(w.LinearProgress, "secondaryBg", ye(w.secondary.main, 0.5)), ot(w.LinearProgress, "errorBg", ye(w.error.main, 0.5)), ot(w.LinearProgress, "infoBg", ye(w.info.main, 0.5)), ot(w.LinearProgress, "successBg", ye(w.success.main, 0.5)), ot(w.LinearProgress, "warningBg", ye(w.warning.main, 0.5)), ot(w.Skeleton, "bg", `rgba(${tt("palette-text-primaryChannel")} / 0.13)`), ot(w.Slider, "primaryTrack", ye(w.primary.main, 0.5)), ot(w.Slider, "secondaryTrack", ye(w.secondary.main, 0.5)), ot(w.Slider, "errorTrack", ye(w.error.main, 0.5)), ot(w.Slider, "infoTrack", ye(w.info.main, 0.5)), ot(w.Slider, "successTrack", ye(w.success.main, 0.5)), ot(w.Slider, "warningTrack", ye(w.warning.main, 0.5));
      const ht = Oc(w.background.default, 0.98);
      ot(w.SnackbarContent, "bg", ht), ot(w.SnackbarContent, "color", Gi(() => w.getContrastText(ht))), ot(w.SpeedDialAction, "fabHoverBg", Oc(w.background.paper, 0.15)), ot(w.StepConnector, "border", tt("palette-grey-600")), ot(w.StepContent, "border", tt("palette-grey-600")), ot(w.Switch, "defaultColor", tt("palette-grey-300")), ot(w.Switch, "defaultDisabledColor", tt("palette-grey-600")), ot(w.Switch, "primaryDisabledColor", ye(w.primary.main, 0.55)), ot(w.Switch, "secondaryDisabledColor", ye(w.secondary.main, 0.55)), ot(w.Switch, "errorDisabledColor", ye(w.error.main, 0.55)), ot(w.Switch, "infoDisabledColor", ye(w.info.main, 0.55)), ot(w.Switch, "successDisabledColor", ye(w.success.main, 0.55)), ot(w.Switch, "warningDisabledColor", ye(w.warning.main, 0.55)), ot(w.TableCell, "border", ye(Ac(w.divider, 1), 0.68)), ot(w.Tooltip, "bg", Ac(w.grey[700], 0.92));
    }
    wa(w.background, "default"), wa(w.background, "paper"), wa(w.common, "background"), wa(w.common, "onBackground"), wa(w, "divider"), Object.keys(w).forEach((ht) => {
      const vt = w[ht];
      ht !== "tonalOffset" && vt && typeof vt == "object" && (vt.main && ot(w[ht], "mainChannel", Bl(kl(vt.main))), vt.light && ot(w[ht], "lightChannel", Bl(kl(vt.light))), vt.dark && ot(w[ht], "darkChannel", Bl(kl(vt.dark))), vt.contrastText && ot(w[ht], "contrastTextChannel", Bl(kl(vt.contrastText))), ht === "text" && (wa(w[ht], "primary"), wa(w[ht], "secondary")), ht === "action" && (vt.active && wa(w[ht], "active"), vt.selected && wa(w[ht], "selected")));
    });
  }), Y = s.reduce((ft, w) => Qn(ft, w), Y);
  const P = {
    prefix: p,
    disableCssColorScheme: d,
    shouldSkipGeneratingVar: g,
    getSelector: uC(Y)
  }, {
    vars: nt,
    generateThemeVars: V,
    generateStyleSheets: dt
  } = DT(Y, P);
  return Y.vars = nt, Object.entries(Y.colorSchemes[Y.defaultColorScheme]).forEach(([ft, w]) => {
    Y[ft] = w;
  }), Y.generateThemeVars = V, Y.generateStyleSheets = dt, Y.generateSpacing = function() {
    return yp(S.spacing, gp(this));
  }, Y.getColorSchemeSelector = PT(v), Y.spacing = Y.generateSpacing(), Y.shouldSkipGeneratingVar = g, Y.unstable_sxConfig = {
    ...tu,
    ...S == null ? void 0 : S.unstable_sxConfig
  }, Y.unstable_sx = function(w) {
    return _r({
      sx: w,
      theme: this
    });
  }, Y.toRuntimeSource = l0, Y;
}
function zv(i, s, l) {
  i.colorSchemes && l && (i.colorSchemes[s] = {
    ...l !== !0 && l,
    palette: zp({
      ...l === !0 ? {} : l.palette,
      mode: s
    })
    // cast type to skip module augmentation test
  });
}
function Gl(i = {}, ...s) {
  const {
    palette: l,
    cssVariables: u = !1,
    colorSchemes: d = l ? void 0 : {
      light: !0
    },
    defaultColorScheme: p = l == null ? void 0 : l.mode,
    ...g
  } = i, v = p || "light", b = d == null ? void 0 : d[v], S = {
    ...d,
    ...l ? {
      [v]: {
        ...typeof b != "boolean" && b,
        palette: l
      }
    } : void 0
  };
  if (u === !1) {
    if (!("colorSchemes" in i))
      return qh(i, ...s);
    let T = l;
    "palette" in i || S[v] && (S[v] !== !0 ? T = S[v].palette : v === "dark" && (T = {
      mode: "dark"
    }));
    const x = qh({
      ...i,
      palette: T
    }, ...s);
    return x.defaultColorScheme = v, x.colorSchemes = S, x.palette.mode === "light" && (x.colorSchemes.light = {
      ...S.light !== !0 && S.light,
      palette: x.palette
    }, zv(x, "dark", S.dark)), x.palette.mode === "dark" && (x.colorSchemes.dark = {
      ...S.dark !== !0 && S.dark,
      palette: x.palette
    }, zv(x, "light", S.light)), x;
  }
  return !l && !("light" in S) && v === "light" && (S.light = !0), hC({
    ...g,
    colorSchemes: S,
    defaultColorScheme: v,
    ...typeof u != "boolean" && u
  }, ...s);
}
const f0 = Gl();
function eu() {
  const i = bp(f0);
  return i[Qi] || i;
}
function pC(i) {
  return i !== "ownerState" && i !== "theme" && i !== "sx" && i !== "as";
}
const gf = (i) => pC(i) && i !== "classes", _e = qE({
  themeId: Qi,
  defaultTheme: f0,
  rootShouldForwardProp: gf
});
function mC({
  theme: i,
  ...s
}) {
  const l = Qi in i ? i[Qi] : void 0;
  return /* @__PURE__ */ pt.jsx(i0, {
    ...s,
    themeId: l ? Qi : void 0,
    theme: l || i
  });
}
const Lc = {
  colorSchemeStorageKey: "mui-color-scheme",
  defaultLightColorScheme: "light",
  defaultDarkColorScheme: "dark",
  modeStorageKey: "mui-mode"
}, {
  CssVarsProvider: gC
} = LT({
  themeId: Qi,
  // @ts-ignore ignore module augmentation tests
  theme: () => Gl({
    cssVariables: !0
  }),
  colorSchemeStorageKey: Lc.colorSchemeStorageKey,
  modeStorageKey: Lc.modeStorageKey,
  defaultColorScheme: {
    light: Lc.defaultLightColorScheme,
    dark: Lc.defaultDarkColorScheme
  },
  resolveTheme: (i) => {
    const s = {
      ...i,
      typography: s0(i.palette, i.typography)
    };
    return s.unstable_sx = function(u) {
      return _r({
        sx: u,
        theme: this
      });
    }, s;
  }
}), yC = gC;
function vC({
  theme: i,
  ...s
}) {
  const l = M.useMemo(() => {
    if (typeof i == "function")
      return i;
    const u = Qi in i ? i[Qi] : i;
    return "colorSchemes" in u ? null : "vars" in u ? i : {
      ...i,
      vars: null
    };
  }, [i]);
  return l ? /* @__PURE__ */ pt.jsx(mC, {
    theme: l,
    ...s
  }) : /* @__PURE__ */ pt.jsx(yC, {
    theme: i,
    ...s
  });
}
var zh = { exports: {} }, Ol = {}, Ah = { exports: {} }, Oh = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Av;
function _C() {
  return Av || (Av = 1, (function(i) {
    function s(j, st) {
      var J = j.length;
      j.push(st);
      t: for (; 0 < J; ) {
        var bt = J - 1 >>> 1, gt = j[bt];
        if (0 < d(gt, st))
          j[bt] = st, j[J] = gt, J = bt;
        else break t;
      }
    }
    function l(j) {
      return j.length === 0 ? null : j[0];
    }
    function u(j) {
      if (j.length === 0) return null;
      var st = j[0], J = j.pop();
      if (J !== st) {
        j[0] = J;
        t: for (var bt = 0, gt = j.length, O = gt >>> 1; bt < O; ) {
          var F = 2 * (bt + 1) - 1, $ = j[F], et = F + 1, at = j[et];
          if (0 > d($, J))
            et < gt && 0 > d(at, $) ? (j[bt] = at, j[et] = J, bt = et) : (j[bt] = $, j[F] = J, bt = F);
          else if (et < gt && 0 > d(at, J))
            j[bt] = at, j[et] = J, bt = et;
          else break t;
        }
      }
      return st;
    }
    function d(j, st) {
      var J = j.sortIndex - st.sortIndex;
      return J !== 0 ? J : j.id - st.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      i.unstable_now = function() {
        return p.now();
      };
    } else {
      var g = Date, v = g.now();
      i.unstable_now = function() {
        return g.now() - v;
      };
    }
    var b = [], S = [], T = 1, x = null, z = 3, k = !1, A = !1, R = !1, D = !1, H = typeof setTimeout == "function" ? setTimeout : null, W = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    function Y(j) {
      for (var st = l(S); st !== null; ) {
        if (st.callback === null) u(S);
        else if (st.startTime <= j)
          u(S), st.sortIndex = st.expirationTime, s(b, st);
        else break;
        st = l(S);
      }
    }
    function P(j) {
      if (R = !1, Y(j), !A)
        if (l(b) !== null)
          A = !0, nt || (nt = !0, ht());
        else {
          var st = l(S);
          st !== null && yt(P, st.startTime - j);
        }
    }
    var nt = !1, V = -1, dt = 5, ft = -1;
    function w() {
      return D ? !0 : !(i.unstable_now() - ft < dt);
    }
    function tt() {
      if (D = !1, nt) {
        var j = i.unstable_now();
        ft = j;
        var st = !0;
        try {
          t: {
            A = !1, R && (R = !1, W(V), V = -1), k = !0;
            var J = z;
            try {
              e: {
                for (Y(j), x = l(b); x !== null && !(x.expirationTime > j && w()); ) {
                  var bt = x.callback;
                  if (typeof bt == "function") {
                    x.callback = null, z = x.priorityLevel;
                    var gt = bt(
                      x.expirationTime <= j
                    );
                    if (j = i.unstable_now(), typeof gt == "function") {
                      x.callback = gt, Y(j), st = !0;
                      break e;
                    }
                    x === l(b) && u(b), Y(j);
                  } else u(b);
                  x = l(b);
                }
                if (x !== null) st = !0;
                else {
                  var O = l(S);
                  O !== null && yt(
                    P,
                    O.startTime - j
                  ), st = !1;
                }
              }
              break t;
            } finally {
              x = null, z = J, k = !1;
            }
            st = void 0;
          }
        } finally {
          st ? ht() : nt = !1;
        }
      }
    }
    var ht;
    if (typeof Z == "function")
      ht = function() {
        Z(tt);
      };
    else if (typeof MessageChannel < "u") {
      var vt = new MessageChannel(), _t = vt.port2;
      vt.port1.onmessage = tt, ht = function() {
        _t.postMessage(null);
      };
    } else
      ht = function() {
        H(tt, 0);
      };
    function yt(j, st) {
      V = H(function() {
        j(i.unstable_now());
      }, st);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, i.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : dt = 0 < j ? Math.floor(1e3 / j) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, i.unstable_next = function(j) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var st = 3;
          break;
        default:
          st = z;
      }
      var J = z;
      z = st;
      try {
        return j();
      } finally {
        z = J;
      }
    }, i.unstable_requestPaint = function() {
      D = !0;
    }, i.unstable_runWithPriority = function(j, st) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var J = z;
      z = j;
      try {
        return st();
      } finally {
        z = J;
      }
    }, i.unstable_scheduleCallback = function(j, st, J) {
      var bt = i.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? bt + J : bt) : J = bt, j) {
        case 1:
          var gt = -1;
          break;
        case 2:
          gt = 250;
          break;
        case 5:
          gt = 1073741823;
          break;
        case 4:
          gt = 1e4;
          break;
        default:
          gt = 5e3;
      }
      return gt = J + gt, j = {
        id: T++,
        callback: st,
        priorityLevel: j,
        startTime: J,
        expirationTime: gt,
        sortIndex: -1
      }, J > bt ? (j.sortIndex = J, s(S, j), l(b) === null && j === l(S) && (R ? (W(V), V = -1) : R = !0, yt(P, J - bt))) : (j.sortIndex = gt, s(b, j), A || k || (A = !0, nt || (nt = !0, ht()))), j;
    }, i.unstable_shouldYield = w, i.unstable_wrapCallback = function(j) {
      var st = z;
      return function() {
        var J = z;
        z = st;
        try {
          return j.apply(this, arguments);
        } finally {
          z = J;
        }
      };
    };
  })(Oh)), Oh;
}
var Ov;
function bC() {
  return Ov || (Ov = 1, Ah.exports = _C()), Ah.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lv;
function SC() {
  if (Lv) return Ol;
  Lv = 1;
  var i = bC(), s = Fh(), l = b_();
  function u(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function p(t) {
    var e = t, a = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do
        e = t, (e.flags & 4098) !== 0 && (a = e.return), t = e.return;
      while (t);
    }
    return e.tag === 3 ? a : null;
  }
  function g(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function b(t) {
    if (p(t) !== t)
      throw Error(u(188));
  }
  function S(t) {
    var e = t.alternate;
    if (!e) {
      if (e = p(t), e === null) throw Error(u(188));
      return e !== t ? null : t;
    }
    for (var a = t, o = e; ; ) {
      var f = a.return;
      if (f === null) break;
      var h = f.alternate;
      if (h === null) {
        if (o = f.return, o !== null) {
          a = o;
          continue;
        }
        break;
      }
      if (f.child === h.child) {
        for (h = f.child; h; ) {
          if (h === a) return b(f), t;
          if (h === o) return b(f), e;
          h = h.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== o.return) a = f, o = h;
      else {
        for (var _ = !1, C = f.child; C; ) {
          if (C === a) {
            _ = !0, a = f, o = h;
            break;
          }
          if (C === o) {
            _ = !0, o = f, a = h;
            break;
          }
          C = C.sibling;
        }
        if (!_) {
          for (C = h.child; C; ) {
            if (C === a) {
              _ = !0, a = h, o = f;
              break;
            }
            if (C === o) {
              _ = !0, o = h, a = f;
              break;
            }
            C = C.sibling;
          }
          if (!_) throw Error(u(189));
        }
      }
      if (a.alternate !== o) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? t : e;
  }
  function T(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = T(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  var x = Object.assign, z = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), R = Symbol.for("react.fragment"), D = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), W = Symbol.for("react.consumer"), Z = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), nt = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), dt = Symbol.for("react.lazy"), ft = Symbol.for("react.activity"), w = Symbol.for("react.memo_cache_sentinel"), tt = Symbol.iterator;
  function ht(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var vt = Symbol.for("react.client.reference");
  function _t(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === vt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case R:
        return "Fragment";
      case H:
        return "Profiler";
      case D:
        return "StrictMode";
      case P:
        return "Suspense";
      case nt:
        return "SuspenseList";
      case ft:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case A:
          return "Portal";
        case Z:
          return t.displayName || "Context";
        case W:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case V:
          return e = t.displayName || null, e !== null ? e : _t(t.type) || "Memo";
        case dt:
          e = t._payload, t = t._init;
          try {
            return _t(t(e));
          } catch {
          }
      }
    return null;
  }
  var yt = Array.isArray, j = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, st = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, J = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, bt = [], gt = -1;
  function O(t) {
    return { current: t };
  }
  function F(t) {
    0 > gt || (t.current = bt[gt], bt[gt] = null, gt--);
  }
  function $(t, e) {
    gt++, bt[gt] = t.current, t.current = e;
  }
  var et = O(null), at = O(null), mt = O(null), Et = O(null);
  function Ot(t, e) {
    switch ($(mt, e), $(at, t), $(et, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Qg(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Qg(e), t = Fg(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    F(et), $(et, t);
  }
  function Tt() {
    F(et), F(at), F(mt);
  }
  function jt(t) {
    t.memoizedState !== null && $(Et, t);
    var e = et.current, a = Fg(e, t.type);
    e !== a && ($(at, t), $(et, a));
  }
  function Zt(t) {
    at.current === t && (F(et), F(at)), Et.current === t && (F(Et), xl._currentValue = J);
  }
  var Kt, Ze;
  function be(t) {
    if (Kt === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        Kt = e && e[1] || "", Ze = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Kt + t + Ze;
  }
  var hn = !1;
  function Se(t, e) {
    if (!t || hn) return "";
    hn = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var ct = function() {
                throw Error();
              };
              if (Object.defineProperty(ct.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(ct, []);
                } catch (it) {
                  var Q = it;
                }
                Reflect.construct(t, [], ct);
              } else {
                try {
                  ct.call();
                } catch (it) {
                  Q = it;
                }
                t.call(ct.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (it) {
                Q = it;
              }
              (ct = t()) && typeof ct.catch == "function" && ct.catch(function() {
              });
            }
          } catch (it) {
            if (it && Q && typeof it.stack == "string")
              return [it.stack, Q.stack];
          }
          return [null, null];
        }
      };
      o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var f = Object.getOwnPropertyDescriptor(
        o.DetermineComponentFrameRoot,
        "name"
      );
      f && f.configurable && Object.defineProperty(
        o.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var h = o.DetermineComponentFrameRoot(), _ = h[0], C = h[1];
      if (_ && C) {
        var N = _.split(`
`), X = C.split(`
`);
        for (f = o = 0; o < N.length && !N[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; f < X.length && !X[f].includes(
          "DetermineComponentFrameRoot"
        ); )
          f++;
        if (o === N.length || f === X.length)
          for (o = N.length - 1, f = X.length - 1; 1 <= o && 0 <= f && N[o] !== X[f]; )
            f--;
        for (; 1 <= o && 0 <= f; o--, f--)
          if (N[o] !== X[f]) {
            if (o !== 1 || f !== 1)
              do
                if (o--, f--, 0 > f || N[o] !== X[f]) {
                  var rt = `
` + N[o].replace(" at new ", " at ");
                  return t.displayName && rt.includes("<anonymous>") && (rt = rt.replace("<anonymous>", t.displayName)), rt;
                }
              while (1 <= o && 0 <= f);
            break;
          }
      }
    } finally {
      hn = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? be(a) : "";
  }
  function Ft(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return be(t.type);
      case 16:
        return be("Lazy");
      case 13:
        return t.child !== e && e !== null ? be("Suspense Fallback") : be("Suspense");
      case 19:
        return be("SuspenseList");
      case 0:
      case 15:
        return Se(t.type, !1);
      case 11:
        return Se(t.type.render, !1);
      case 1:
        return Se(t.type, !0);
      case 31:
        return be("Activity");
      default:
        return "";
    }
  }
  function Qt(t) {
    try {
      var e = "", a = null;
      do
        e += Ft(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var Te = Object.prototype.hasOwnProperty, je = i.unstable_scheduleCallback, pn = i.unstable_cancelCallback, kt = i.unstable_shouldYield, xr = i.unstable_requestPaint, Je = i.unstable_now, _o = i.unstable_getCurrentPriorityLevel, ea = i.unstable_ImmediatePriority, Oa = i.unstable_UserBlockingPriority, Re = i.unstable_NormalPriority, tn = i.unstable_LowPriority, Ke = i.unstable_IdlePriority, Mi = i.log, _n = i.unstable_setDisableYieldValue, en = null, sn = null;
  function mi(t) {
    if (typeof Mi == "function" && _n(t), sn && typeof sn.setStrictMode == "function")
      try {
        sn.setStrictMode(en, t);
      } catch {
      }
  }
  var bn = Math.clz32 ? Math.clz32 : _f, Er = Math.log, vf = Math.LN2;
  function _f(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Er(t) / vf | 0) | 0;
  }
  var Tr = 256, Cr = 262144, wr = 4194304;
  function na(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function bo(t, e, a) {
    var o = t.pendingLanes;
    if (o === 0) return 0;
    var f = 0, h = t.suspendedLanes, _ = t.pingedLanes;
    t = t.warmLanes;
    var C = o & 134217727;
    return C !== 0 ? (o = C & ~h, o !== 0 ? f = na(o) : (_ &= C, _ !== 0 ? f = na(_) : a || (a = C & ~t, a !== 0 && (f = na(a))))) : (C = o & ~h, C !== 0 ? f = na(C) : _ !== 0 ? f = na(_) : a || (a = o & ~t, a !== 0 && (f = na(a)))), f === 0 ? 0 : e !== 0 && e !== f && (e & h) === 0 && (h = f & -f, a = e & -e, h >= a || h === 32 && (a & 4194048) !== 0) ? e : f;
  }
  function Mr(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function bf(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function nu() {
    var t = wr;
    return wr <<= 1, (wr & 62914560) === 0 && (wr = 4194304), t;
  }
  function Ts(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function ia(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Sf(t, e, a, o, f, h) {
    var _ = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var C = t.entanglements, N = t.expirationTimes, X = t.hiddenUpdates;
    for (a = _ & ~a; 0 < a; ) {
      var rt = 31 - bn(a), ct = 1 << rt;
      C[rt] = 0, N[rt] = -1;
      var Q = X[rt];
      if (Q !== null)
        for (X[rt] = null, rt = 0; rt < Q.length; rt++) {
          var it = Q[rt];
          it !== null && (it.lane &= -536870913);
        }
      a &= ~ct;
    }
    o !== 0 && iu(t, o, 0), h !== 0 && f === 0 && t.tag !== 0 && (t.suspendedLanes |= h & ~(_ & ~e));
  }
  function iu(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var o = 31 - bn(e);
    t.entangledLanes |= e, t.entanglements[o] = t.entanglements[o] | 1073741824 | a & 261930;
  }
  function au(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var o = 31 - bn(a), f = 1 << o;
      f & e | t[o] & e && (t[o] |= e), a &= ~f;
    }
  }
  function ru(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : Cn(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function Cn(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function wt(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Cs() {
    var t = st.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : by(t.type));
  }
  function ws(t, e) {
    var a = st.p;
    try {
      return st.p = t, e();
    } finally {
      st.p = a;
    }
  }
  var gi = Math.random().toString(36).slice(2), $e = "__reactFiber$" + gi, nn = "__reactProps$" + gi, aa = "__reactContainer$" + gi, Ri = "__reactEvents$" + gi, ou = "__reactListeners$" + gi, xf = "__reactHandles$" + gi, su = "__reactResources$" + gi, Rr = "__reactMarker$" + gi;
  function Ms(t) {
    delete t[$e], delete t[nn], delete t[Ri], delete t[ou], delete t[xf];
  }
  function ra(t) {
    var e = t[$e];
    if (e) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[aa] || a[$e]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = ay(t); t !== null; ) {
            if (a = t[$e]) return a;
            t = ay(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function La(t) {
    if (t = t[$e] || t[aa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function zi(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(u(33));
  }
  function Ba(t) {
    var e = t[su];
    return e || (e = t[su] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function qe(t) {
    t[Rr] = !0;
  }
  var lu = /* @__PURE__ */ new Set(), uu = {};
  function oa(t, e) {
    Ai(t, e), Ai(t + "Capture", e);
  }
  function Ai(t, e) {
    for (uu[t] = e, t = 0; t < e.length; t++)
      lu.add(e[t]);
  }
  var zr = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Rs = {}, zs = {};
  function Ar(t) {
    return Te.call(zs, t) ? !0 : Te.call(Rs, t) ? !1 : zr.test(t) ? zs[t] = !0 : (Rs[t] = !0, !1);
  }
  function $t(t, e, a) {
    if (Ar(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var o = e.toLowerCase().slice(0, 5);
            if (o !== "data-" && o !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + a);
      }
  }
  function ce(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + a);
    }
  }
  function wn(t, e, a, o) {
    if (o === null) t.removeAttribute(a);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, "" + o);
    }
  }
  function Qe(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function sa(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function As(t, e, a) {
    var o = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var f = o.get, h = o.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return f.call(this);
        },
        set: function(_) {
          a = "" + _, h.call(this, _);
        }
      }), Object.defineProperty(t, e, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(_) {
          a = "" + _;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Nt(t) {
    if (!t._valueTracker) {
      var e = sa(t) ? "checked" : "value";
      t._valueTracker = As(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Ce(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), o = "";
    return t && (o = sa(t) ? t.checked ? "true" : "false" : t.value), t = o, t !== a ? (e.setValue(t), !0) : !1;
  }
  function ka(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var So = /[\n"\\]/g;
  function xe(t) {
    return t.replace(
      So,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Os(t, e, a, o, f, h, _, C) {
    t.name = "", _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? t.type = _ : t.removeAttribute("type"), e != null ? _ === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Qe(e)) : t.value !== "" + Qe(e) && (t.value = "" + Qe(e)) : _ !== "submit" && _ !== "reset" || t.removeAttribute("value"), e != null ? yi(t, _, Qe(e)) : a != null ? yi(t, _, Qe(a)) : o != null && t.removeAttribute("value"), f == null && h != null && (t.defaultChecked = !!h), f != null && (t.checked = f && typeof f != "function" && typeof f != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? t.name = "" + Qe(C) : t.removeAttribute("name");
  }
  function Or(t, e, a, o, f, h, _, C) {
    if (h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (t.type = h), e != null || a != null) {
      if (!(h !== "submit" && h !== "reset" || e != null)) {
        Nt(t);
        return;
      }
      a = a != null ? "" + Qe(a) : "", e = e != null ? "" + Qe(e) : a, C || e === t.value || (t.value = e), t.defaultValue = e;
    }
    o = o ?? f, o = typeof o != "function" && typeof o != "symbol" && !!o, t.checked = C ? t.checked : !!o, t.defaultChecked = !!o, _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" && (t.name = _), Nt(t);
  }
  function yi(t, e, a) {
    e === "number" && ka(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
  }
  function me(t, e, a, o) {
    if (t = t.options, e) {
      e = {};
      for (var f = 0; f < a.length; f++)
        e["$" + a[f]] = !0;
      for (a = 0; a < t.length; a++)
        f = e.hasOwnProperty("$" + t[a].value), t[a].selected !== f && (t[a].selected = f), f && o && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + Qe(a), e = null, f = 0; f < t.length; f++) {
        if (t[f].value === a) {
          t[f].selected = !0, o && (t[f].defaultSelected = !0);
          return;
        }
        e !== null || t[f].disabled || (e = t[f]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Oi(t, e, a) {
    if (e != null && (e = "" + Qe(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + Qe(a) : "";
  }
  function Na(t, e, a, o) {
    if (e == null) {
      if (o != null) {
        if (a != null) throw Error(u(92));
        if (yt(o)) {
          if (1 < o.length) throw Error(u(93));
          o = o[0];
        }
        a = o;
      }
      a == null && (a = ""), e = a;
    }
    a = Qe(e), t.defaultValue = a, o = t.textContent, o === a && o !== "" && o !== null && (t.value = o), Nt(t);
  }
  function Jn(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Ls = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Da(t, e, a) {
    var o = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? o ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : o ? t.setProperty(e, a) : typeof a != "number" || a === 0 || Ls.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function xo(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(u(62));
    if (t = t.style, a != null) {
      for (var o in a)
        !a.hasOwnProperty(o) || e != null && e.hasOwnProperty(o) || (o.indexOf("--") === 0 ? t.setProperty(o, "") : o === "float" ? t.cssFloat = "" : t[o] = "");
      for (var f in e)
        o = e[f], e.hasOwnProperty(f) && a[f] !== o && Da(t, f, o);
    } else
      for (var h in e)
        e.hasOwnProperty(h) && Da(t, h, e[h]);
  }
  function Lr(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Eo = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Bs = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pa(t) {
    return Bs.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Mn() {
  }
  var To = null;
  function Br(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ua = null, Bt = null;
  function Hn(t) {
    var e = La(t);
    if (e && (t = e.stateNode)) {
      var a = t[nn] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Os(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), e = a.name, a.type === "radio" && e != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + xe(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < a.length; e++) {
              var o = a[e];
              if (o !== t && o.form === t.form) {
                var f = o[nn] || null;
                if (!f) throw Error(u(90));
                Os(
                  o,
                  f.value,
                  f.defaultValue,
                  f.defaultValue,
                  f.checked,
                  f.defaultChecked,
                  f.type,
                  f.name
                );
              }
            }
            for (e = 0; e < a.length; e++)
              o = a[e], o.form === t.form && Ce(o);
          }
          break t;
        case "textarea":
          Oi(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && me(t, !!a.multiple, e, !1);
      }
    }
  }
  var oe = !1;
  function ks(t, e, a) {
    if (oe) return t(e, a);
    oe = !0;
    try {
      var o = t(e);
      return o;
    } finally {
      if (oe = !1, (Ua !== null || Bt !== null) && (rc(), Ua && (e = Ua, t = Bt, Bt = Ua = null, Hn(e), t)))
        for (e = 0; e < t.length; e++) Hn(t[e]);
    }
  }
  function la(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var o = a[nn] || null;
    if (o === null) return null;
    a = o[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (o = !o.disabled) || (t = t.type, o = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !o;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        u(231, e, typeof a)
      );
    return a;
  }
  var Zn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), kr = !1;
  if (Zn)
    try {
      var jn = {};
      Object.defineProperty(jn, "passive", {
        get: function() {
          kr = !0;
        }
      }), window.addEventListener("test", jn, jn), window.removeEventListener("test", jn, jn);
    } catch {
      kr = !1;
    }
  var ti = null, ua = null, Oe = null;
  function Li() {
    if (Oe) return Oe;
    var t, e = ua, a = e.length, o, f = "value" in ti ? ti.value : ti.textContent, h = f.length;
    for (t = 0; t < a && e[t] === f[t]; t++) ;
    var _ = a - t;
    for (o = 1; o <= _ && e[a - o] === f[h - o]; o++) ;
    return Oe = f.slice(t, 1 < o ? 1 - o : void 0);
  }
  function Nr(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Dr() {
    return !0;
  }
  function cu() {
    return !1;
  }
  function ln(t) {
    function e(a, o, f, h, _) {
      this._reactName = a, this._targetInst = f, this.type = o, this.nativeEvent = h, this.target = _, this.currentTarget = null;
      for (var C in t)
        t.hasOwnProperty(C) && (a = t[C], this[C] = a ? a(h) : h[C]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Dr : cu, this.isPropagationStopped = cu, this;
    }
    return x(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Dr);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Dr);
      },
      persist: function() {
      },
      isPersistent: Dr
    }), e;
  }
  var vi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Co = ln(vi), Ha = x({}, vi, { view: 0, detail: 0 }), It = ln(Ha), Ns, Sn, _i, Pr = x({}, Ha, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: js,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== _i && (_i && t.type === "mousemove" ? (Ns = t.screenX - _i.screenX, Sn = t.screenY - _i.screenY) : Sn = Ns = 0, _i = t), Ns);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Sn;
    }
  }), fu = ln(Pr), Ds = x({}, Pr, { dataTransfer: 0 }), Ef = ln(Ds), du = x({}, Ha, { relatedTarget: 0 }), Ps = ln(du), Tf = x({}, vi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Us = ln(Tf), Cf = x({}, vi, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), ei = ln(Cf), wf = x({}, vi, { data: 0 }), Hs = ln(wf), Bi = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, hu = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, pu = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Zs(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = pu[t]) ? !!e[t] : !1;
  }
  function js() {
    return Zs;
  }
  var mu = x({}, Ha, {
    key: function(t) {
      if (t.key) {
        var e = Bi[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Nr(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? hu[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: js,
    charCode: function(t) {
      return t.type === "keypress" ? Nr(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Nr(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), gu = ln(mu), Mf = x({}, Pr, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), yu = ln(Mf), $s = x({}, Ha, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: js
  }), Rf = ln($s), vu = x({}, vi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _u = ln(vu), wo = x({}, Pr, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ca = ln(wo), zf = x({}, vi, {
    newState: 0,
    oldState: 0
  }), Ur = ln(zf), Rn = [9, 13, 27, 32], Mo = Zn && "CompositionEvent" in window, Za = null;
  Zn && "documentMode" in document && (Za = document.documentMode);
  var Af = Zn && "TextEvent" in window && !Za, Ro = Zn && (!Mo || Za && 8 < Za && 11 >= Za), zo = " ", bu = !1;
  function Su(t, e) {
    switch (t) {
      case "keyup":
        return Rn.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qs(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ja = !1;
  function $n(t, e) {
    switch (t) {
      case "compositionend":
        return qs(e);
      case "keypress":
        return e.which !== 32 ? null : (bu = !0, zo);
      case "textInput":
        return t = e.data, t === zo && bu ? null : t;
      default:
        return null;
    }
  }
  function $a(t, e) {
    if (ja)
      return t === "compositionend" || !Mo && Su(t, e) ? (t = Li(), Oe = ua = ti = null, ja = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Ro && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Of = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ni(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Of[t.type] : e === "textarea";
  }
  function xu(t, e, a, o) {
    Ua ? Bt ? Bt.push(o) : Bt = [o] : Ua = o, e = dc(e, "onChange"), 0 < e.length && (a = new Co(
      "onChange",
      "change",
      null,
      a,
      o
    ), t.push({ event: a, listeners: e }));
  }
  var ii = null, Hr = null;
  function Zr(t) {
    Gg(t, 0);
  }
  function jr(t) {
    var e = zi(t);
    if (Ce(e)) return t;
  }
  function $r(t, e) {
    if (t === "change") return e;
  }
  var Eu = !1;
  if (Zn) {
    var ai;
    if (Zn) {
      var qa = "oninput" in document;
      if (!qa) {
        var Tu = document.createElement("div");
        Tu.setAttribute("oninput", "return;"), qa = typeof Tu.oninput == "function";
      }
      ai = qa;
    } else ai = !1;
    Eu = ai && (!document.documentMode || 9 < document.documentMode);
  }
  function Ao() {
    ii && (ii.detachEvent("onpropertychange", Cu), Hr = ii = null);
  }
  function Cu(t) {
    if (t.propertyName === "value" && jr(Hr)) {
      var e = [];
      xu(
        e,
        Hr,
        t,
        Br(t)
      ), ks(Zr, e);
    }
  }
  function bi(t, e, a) {
    t === "focusin" ? (Ao(), ii = e, Hr = a, ii.attachEvent("onpropertychange", Cu)) : t === "focusout" && Ao();
  }
  function Lf(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return jr(Hr);
  }
  function Ga(t, e) {
    if (t === "click") return jr(e);
  }
  function Bf(t, e) {
    if (t === "input" || t === "change")
      return jr(e);
  }
  function Si(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var an = typeof Object.is == "function" ? Object.is : Si;
  function Ya(t, e) {
    if (an(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), o = Object.keys(e);
    if (a.length !== o.length) return !1;
    for (o = 0; o < a.length; o++) {
      var f = a[o];
      if (!Te.call(e, f) || !an(t[f], e[f]))
        return !1;
    }
    return !0;
  }
  function Oo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function qr(t, e) {
    var a = Oo(t);
    t = 0;
    for (var o; a; ) {
      if (a.nodeType === 3) {
        if (o = t + a.textContent.length, t <= e && o >= e)
          return { node: a, offset: e - t };
        t = o;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Oo(a);
    }
  }
  function Lo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Lo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Gr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = ka(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = ka(t.document);
    }
    return e;
  }
  function ki(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Bo = Zn && "documentMode" in document && 11 >= document.documentMode, Ni = null, ko = null, Yr = null, Ia = !1;
  function wu(t, e, a) {
    var o = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ia || Ni == null || Ni !== ka(o) || (o = Ni, "selectionStart" in o && ki(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), Yr && Ya(Yr, o) || (Yr = o, o = dc(ko, "onSelect"), 0 < o.length && (e = new Co(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: o }), e.target = Ni)));
  }
  function Di(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var Va = {
    animationend: Di("Animation", "AnimationEnd"),
    animationiteration: Di("Animation", "AnimationIteration"),
    animationstart: Di("Animation", "AnimationStart"),
    transitionrun: Di("Transition", "TransitionRun"),
    transitionstart: Di("Transition", "TransitionStart"),
    transitioncancel: Di("Transition", "TransitionCancel"),
    transitionend: Di("Transition", "TransitionEnd")
  }, No = {}, Mu = {};
  Zn && (Mu = document.createElement("div").style, "AnimationEvent" in window || (delete Va.animationend.animation, delete Va.animationiteration.animation, delete Va.animationstart.animation), "TransitionEvent" in window || delete Va.transitionend.transition);
  function rn(t) {
    if (No[t]) return No[t];
    if (!Va[t]) return t;
    var e = Va[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in Mu)
        return No[t] = e[a];
    return t;
  }
  var Ir = rn("animationend"), Ru = rn("animationiteration"), Vr = rn("animationstart"), kf = rn("transitionrun"), zu = rn("transitionstart"), Nf = rn("transitioncancel"), Xa = rn("transitionend"), Au = /* @__PURE__ */ new Map(), Pi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Pi.push("scrollEnd");
  function zn(t, e) {
    Au.set(t, e), oa(e, [t]);
  }
  var Xr = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, An = [], mn = 0, Do = 0;
  function Kr() {
    for (var t = mn, e = Do = mn = 0; e < t; ) {
      var a = An[e];
      An[e++] = null;
      var o = An[e];
      An[e++] = null;
      var f = An[e];
      An[e++] = null;
      var h = An[e];
      if (An[e++] = null, o !== null && f !== null) {
        var _ = o.pending;
        _ === null ? f.next = f : (f.next = _.next, _.next = f), o.pending = f;
      }
      h !== 0 && Ka(a, f, h);
    }
  }
  function Ui(t, e, a, o) {
    An[mn++] = t, An[mn++] = e, An[mn++] = a, An[mn++] = o, Do |= o, t.lanes |= o, t = t.alternate, t !== null && (t.lanes |= o);
  }
  function Gs(t, e, a, o) {
    return Ui(t, e, a, o), Qr(t);
  }
  function ri(t, e) {
    return Ui(t, null, null, e), Qr(t);
  }
  function Ka(t, e, a) {
    t.lanes |= a;
    var o = t.alternate;
    o !== null && (o.lanes |= a);
    for (var f = !1, h = t.return; h !== null; )
      h.childLanes |= a, o = h.alternate, o !== null && (o.childLanes |= a), h.tag === 22 && (t = h.stateNode, t === null || t._visibility & 1 || (f = !0)), t = h, h = h.return;
    return t.tag === 3 ? (h = t.stateNode, f && e !== null && (f = 31 - bn(a), t = h.hiddenUpdates, o = t[f], o === null ? t[f] = [e] : o.push(e), e.lane = a | 536870912), h) : null;
  }
  function Qr(t) {
    if (50 < ml)
      throw ml = 0, Pd = null, Error(u(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var fa = {};
  function Df(t, e, a, o) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function gn(t, e, a, o) {
    return new Df(t, e, a, o);
  }
  function Po(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function oi(t, e) {
    var a = t.alternate;
    return a === null ? (a = gn(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function Ys(t, e) {
    t.flags &= 65011714;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Fr(t, e, a, o, f, h) {
    var _ = 0;
    if (o = t, typeof t == "function") Po(t) && (_ = 1);
    else if (typeof t == "string")
      _ = Eb(
        t,
        a,
        et.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case ft:
          return t = gn(31, a, e, f), t.elementType = ft, t.lanes = h, t;
        case R:
          return da(a.children, f, h, e);
        case D:
          _ = 8, f |= 24;
          break;
        case H:
          return t = gn(12, a, e, f | 2), t.elementType = H, t.lanes = h, t;
        case P:
          return t = gn(13, a, e, f), t.elementType = P, t.lanes = h, t;
        case nt:
          return t = gn(19, a, e, f), t.elementType = nt, t.lanes = h, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case Z:
                _ = 10;
                break t;
              case W:
                _ = 9;
                break t;
              case Y:
                _ = 11;
                break t;
              case V:
                _ = 14;
                break t;
              case dt:
                _ = 16, o = null;
                break t;
            }
          _ = 29, a = Error(
            u(130, t === null ? "null" : typeof t, "")
          ), o = null;
      }
    return e = gn(_, a, e, f), e.elementType = t, e.type = o, e.lanes = h, e;
  }
  function da(t, e, a, o) {
    return t = gn(7, t, o, e), t.lanes = a, t;
  }
  function Uo(t, e, a) {
    return t = gn(6, t, null, e), t.lanes = a, t;
  }
  function Is(t) {
    var e = gn(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Vs(t, e, a) {
    return e = gn(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = a, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var n = /* @__PURE__ */ new WeakMap();
  function r(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = n.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: Qt(e)
      }, n.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Qt(e)
    };
  }
  var c = [], m = 0, y = null, E = 0, B = [], G = 0, K = null, ut = 1, St = "";
  function Mt(t, e) {
    c[m++] = E, c[m++] = y, y = t, E = e;
  }
  function Ut(t, e, a) {
    B[G++] = ut, B[G++] = St, B[G++] = K, K = t;
    var o = ut;
    t = St;
    var f = 32 - bn(o) - 1;
    o &= ~(1 << f), a += 1;
    var h = 32 - bn(e) + f;
    if (30 < h) {
      var _ = f - f % 5;
      h = (o & (1 << _) - 1).toString(32), o >>= _, f -= _, ut = 1 << 32 - bn(e) + f | a << f | o, St = h + t;
    } else
      ut = 1 << h | a << f | o, St = t;
  }
  function Fe(t) {
    t.return !== null && (Mt(t, 1), Ut(t, 1, 0));
  }
  function Le(t) {
    for (; t === y; )
      y = c[--m], c[m] = null, E = c[--m], c[m] = null;
    for (; t === K; )
      K = B[--G], B[G] = null, St = B[--G], B[G] = null, ut = B[--G], B[G] = null;
  }
  function xn(t, e) {
    B[G++] = ut, B[G++] = St, B[G++] = K, ut = e.id, St = e.overflow, K = t;
  }
  var Wt = null, Jt = null, qt = !1, Hi = null, On = !1, Ho = Error(u(519));
  function Zi(t) {
    var e = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Wr(r(e, t)), Ho;
  }
  function Xs(t) {
    var e = t.stateNode, a = t.type, o = t.memoizedProps;
    switch (e[$e] = t, e[nn] = o, a) {
      case "dialog":
        Yt("cancel", e), Yt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Yt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < yl.length; a++)
          Yt(yl[a], e);
        break;
      case "source":
        Yt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Yt("error", e), Yt("load", e);
        break;
      case "details":
        Yt("toggle", e);
        break;
      case "input":
        Yt("invalid", e), Or(
          e,
          o.value,
          o.defaultValue,
          o.checked,
          o.defaultChecked,
          o.type,
          o.name,
          !0
        );
        break;
      case "select":
        Yt("invalid", e);
        break;
      case "textarea":
        Yt("invalid", e), Na(e, o.value, o.defaultValue, o.children);
    }
    a = o.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || o.suppressHydrationWarning === !0 || Xg(e.textContent, a) ? (o.popover != null && (Yt("beforetoggle", e), Yt("toggle", e)), o.onScroll != null && Yt("scroll", e), o.onScrollEnd != null && Yt("scrollend", e), o.onClick != null && (e.onclick = Mn), e = !0) : e = !1, e || Zi(t, !0);
  }
  function ze(t) {
    for (Wt = t.return; Wt; )
      switch (Wt.tag) {
        case 5:
        case 31:
        case 13:
          On = !1;
          return;
        case 27:
        case 3:
          On = !0;
          return;
        default:
          Wt = Wt.return;
      }
  }
  function xi(t) {
    if (t !== Wt) return !1;
    if (!qt) return ze(t), qt = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || Wd(t.type, t.memoizedProps)), a = !a), a && Jt && Zi(t), ze(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(u(317));
      Jt = iy(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(u(317));
      Jt = iy(t);
    } else
      e === 27 ? (e = Jt, ur(t.type) ? (t = ih, ih = null, Jt = t) : Jt = e) : Jt = Wt ? li(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ha() {
    Jt = Wt = null, qt = !1;
  }
  function Ks() {
    var t = Hi;
    return t !== null && (Nn === null ? Nn = t : Nn.push.apply(
      Nn,
      t
    ), Hi = null), t;
  }
  function Wr(t) {
    Hi === null ? Hi = [t] : Hi.push(t);
  }
  var Jr = O(null), ji = null, Ei = null;
  function Qa(t, e, a) {
    $(Jr, e._currentValue), e._currentValue = a;
  }
  function pa(t) {
    t._currentValue = Jr.current, F(Jr);
  }
  function Pf(t, e, a) {
    for (; t !== null; ) {
      var o = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, o !== null && (o.childLanes |= e)) : o !== null && (o.childLanes & e) !== e && (o.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function Uf(t, e, a, o) {
    var f = t.child;
    for (f !== null && (f.return = t); f !== null; ) {
      var h = f.dependencies;
      if (h !== null) {
        var _ = f.child;
        h = h.firstContext;
        t: for (; h !== null; ) {
          var C = h;
          h = f;
          for (var N = 0; N < e.length; N++)
            if (C.context === e[N]) {
              h.lanes |= a, C = h.alternate, C !== null && (C.lanes |= a), Pf(
                h.return,
                a,
                t
              ), o || (_ = null);
              break t;
            }
          h = C.next;
        }
      } else if (f.tag === 18) {
        if (_ = f.return, _ === null) throw Error(u(341));
        _.lanes |= a, h = _.alternate, h !== null && (h.lanes |= a), Pf(_, a, t), _ = null;
      } else _ = f.child;
      if (_ !== null) _.return = f;
      else
        for (_ = f; _ !== null; ) {
          if (_ === t) {
            _ = null;
            break;
          }
          if (f = _.sibling, f !== null) {
            f.return = _.return, _ = f;
            break;
          }
          _ = _.return;
        }
      f = _;
    }
  }
  function Zo(t, e, a, o) {
    t = null;
    for (var f = e, h = !1; f !== null; ) {
      if (!h) {
        if ((f.flags & 524288) !== 0) h = !0;
        else if ((f.flags & 262144) !== 0) break;
      }
      if (f.tag === 10) {
        var _ = f.alternate;
        if (_ === null) throw Error(u(387));
        if (_ = _.memoizedProps, _ !== null) {
          var C = f.type;
          an(f.pendingProps.value, _.value) || (t !== null ? t.push(C) : t = [C]);
        }
      } else if (f === Et.current) {
        if (_ = f.alternate, _ === null) throw Error(u(387));
        _.memoizedState.memoizedState !== f.memoizedState.memoizedState && (t !== null ? t.push(xl) : t = [xl]);
      }
      f = f.return;
    }
    t !== null && Uf(
      e,
      t,
      a,
      o
    ), e.flags |= 262144;
  }
  function Ou(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!an(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function to(t) {
    ji = t, Ei = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function un(t) {
    return Bp(ji, t);
  }
  function Lu(t, e) {
    return ji === null && to(t), Bp(t, e);
  }
  function Bp(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, Ei === null) {
      if (t === null) throw Error(u(308));
      Ei = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Ei = Ei.next = e;
    return a;
  }
  var _0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(a, o) {
        t.push(o);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, b0 = i.unstable_scheduleCallback, S0 = i.unstable_NormalPriority, Ge = {
    $$typeof: Z,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hf() {
    return {
      controller: new _0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Qs(t) {
    t.refCount--, t.refCount === 0 && b0(S0, function() {
      t.controller.abort();
    });
  }
  var Fs = null, Zf = 0, jo = 0, $o = null;
  function x0(t, e) {
    if (Fs === null) {
      var a = Fs = [];
      Zf = 0, jo = qd(), $o = {
        status: "pending",
        value: void 0,
        then: function(o) {
          a.push(o);
        }
      };
    }
    return Zf++, e.then(kp, kp), e;
  }
  function kp() {
    if (--Zf === 0 && Fs !== null) {
      $o !== null && ($o.status = "fulfilled");
      var t = Fs;
      Fs = null, jo = 0, $o = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function E0(t, e) {
    var a = [], o = {
      status: "pending",
      value: null,
      reason: null,
      then: function(f) {
        a.push(f);
      }
    };
    return t.then(
      function() {
        o.status = "fulfilled", o.value = e;
        for (var f = 0; f < a.length; f++) (0, a[f])(e);
      },
      function(f) {
        for (o.status = "rejected", o.reason = f, f = 0; f < a.length; f++)
          (0, a[f])(void 0);
      }
    ), o;
  }
  var Np = j.S;
  j.S = function(t, e) {
    vg = Je(), typeof e == "object" && e !== null && typeof e.then == "function" && x0(t, e), Np !== null && Np(t, e);
  };
  var eo = O(null);
  function jf() {
    var t = eo.current;
    return t !== null ? t : ge.pooledCache;
  }
  function Bu(t, e) {
    e === null ? $(eo, eo.current) : $(eo, e.pool);
  }
  function Dp() {
    var t = jf();
    return t === null ? null : { parent: Ge._currentValue, pool: t };
  }
  var qo = Error(u(460)), $f = Error(u(474)), ku = Error(u(542)), Nu = { then: function() {
  } };
  function Pp(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Up(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(Mn, Mn), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Zp(t), t;
      default:
        if (typeof e.status == "string") e.then(Mn, Mn);
        else {
          if (t = ge, t !== null && 100 < t.shellSuspendCounter)
            throw Error(u(482));
          t = e, t.status = "pending", t.then(
            function(o) {
              if (e.status === "pending") {
                var f = e;
                f.status = "fulfilled", f.value = o;
              }
            },
            function(o) {
              if (e.status === "pending") {
                var f = e;
                f.status = "rejected", f.reason = o;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Zp(t), t;
        }
        throw io = e, qo;
    }
  }
  function no(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (io = a, qo) : a;
    }
  }
  var io = null;
  function Hp() {
    if (io === null) throw Error(u(459));
    var t = io;
    return io = null, t;
  }
  function Zp(t) {
    if (t === qo || t === ku)
      throw Error(u(483));
  }
  var Go = null, Ws = 0;
  function Du(t) {
    var e = Ws;
    return Ws += 1, Go === null && (Go = []), Up(Go, t, e);
  }
  function Js(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Pu(t, e) {
    throw e.$$typeof === z ? Error(u(525)) : (t = Object.prototype.toString.call(e), Error(
      u(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function jp(t) {
    function e(q, U) {
      if (t) {
        var I = q.deletions;
        I === null ? (q.deletions = [U], q.flags |= 16) : I.push(U);
      }
    }
    function a(q, U) {
      if (!t) return null;
      for (; U !== null; )
        e(q, U), U = U.sibling;
      return null;
    }
    function o(q) {
      for (var U = /* @__PURE__ */ new Map(); q !== null; )
        q.key !== null ? U.set(q.key, q) : U.set(q.index, q), q = q.sibling;
      return U;
    }
    function f(q, U) {
      return q = oi(q, U), q.index = 0, q.sibling = null, q;
    }
    function h(q, U, I) {
      return q.index = I, t ? (I = q.alternate, I !== null ? (I = I.index, I < U ? (q.flags |= 67108866, U) : I) : (q.flags |= 67108866, U)) : (q.flags |= 1048576, U);
    }
    function _(q) {
      return t && q.alternate === null && (q.flags |= 67108866), q;
    }
    function C(q, U, I, lt) {
      return U === null || U.tag !== 6 ? (U = Uo(I, q.mode, lt), U.return = q, U) : (U = f(U, I), U.return = q, U);
    }
    function N(q, U, I, lt) {
      var Rt = I.type;
      return Rt === R ? rt(
        q,
        U,
        I.props.children,
        lt,
        I.key
      ) : U !== null && (U.elementType === Rt || typeof Rt == "object" && Rt !== null && Rt.$$typeof === dt && no(Rt) === U.type) ? (U = f(U, I.props), Js(U, I), U.return = q, U) : (U = Fr(
        I.type,
        I.key,
        I.props,
        null,
        q.mode,
        lt
      ), Js(U, I), U.return = q, U);
    }
    function X(q, U, I, lt) {
      return U === null || U.tag !== 4 || U.stateNode.containerInfo !== I.containerInfo || U.stateNode.implementation !== I.implementation ? (U = Vs(I, q.mode, lt), U.return = q, U) : (U = f(U, I.children || []), U.return = q, U);
    }
    function rt(q, U, I, lt, Rt) {
      return U === null || U.tag !== 7 ? (U = da(
        I,
        q.mode,
        lt,
        Rt
      ), U.return = q, U) : (U = f(U, I), U.return = q, U);
    }
    function ct(q, U, I) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return U = Uo(
          "" + U,
          q.mode,
          I
        ), U.return = q, U;
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case k:
            return I = Fr(
              U.type,
              U.key,
              U.props,
              null,
              q.mode,
              I
            ), Js(I, U), I.return = q, I;
          case A:
            return U = Vs(
              U,
              q.mode,
              I
            ), U.return = q, U;
          case dt:
            return U = no(U), ct(q, U, I);
        }
        if (yt(U) || ht(U))
          return U = da(
            U,
            q.mode,
            I,
            null
          ), U.return = q, U;
        if (typeof U.then == "function")
          return ct(q, Du(U), I);
        if (U.$$typeof === Z)
          return ct(
            q,
            Lu(q, U),
            I
          );
        Pu(q, U);
      }
      return null;
    }
    function Q(q, U, I, lt) {
      var Rt = U !== null ? U.key : null;
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return Rt !== null ? null : C(q, U, "" + I, lt);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case k:
            return I.key === Rt ? N(q, U, I, lt) : null;
          case A:
            return I.key === Rt ? X(q, U, I, lt) : null;
          case dt:
            return I = no(I), Q(q, U, I, lt);
        }
        if (yt(I) || ht(I))
          return Rt !== null ? null : rt(q, U, I, lt, null);
        if (typeof I.then == "function")
          return Q(
            q,
            U,
            Du(I),
            lt
          );
        if (I.$$typeof === Z)
          return Q(
            q,
            U,
            Lu(q, I),
            lt
          );
        Pu(q, I);
      }
      return null;
    }
    function it(q, U, I, lt, Rt) {
      if (typeof lt == "string" && lt !== "" || typeof lt == "number" || typeof lt == "bigint")
        return q = q.get(I) || null, C(U, q, "" + lt, Rt);
      if (typeof lt == "object" && lt !== null) {
        switch (lt.$$typeof) {
          case k:
            return q = q.get(
              lt.key === null ? I : lt.key
            ) || null, N(U, q, lt, Rt);
          case A:
            return q = q.get(
              lt.key === null ? I : lt.key
            ) || null, X(U, q, lt, Rt);
          case dt:
            return lt = no(lt), it(
              q,
              U,
              I,
              lt,
              Rt
            );
        }
        if (yt(lt) || ht(lt))
          return q = q.get(I) || null, rt(U, q, lt, Rt, null);
        if (typeof lt.then == "function")
          return it(
            q,
            U,
            I,
            Du(lt),
            Rt
          );
        if (lt.$$typeof === Z)
          return it(
            q,
            U,
            I,
            Lu(U, lt),
            Rt
          );
        Pu(U, lt);
      }
      return null;
    }
    function xt(q, U, I, lt) {
      for (var Rt = null, te = null, Ct = U, Ht = U = 0, Xt = null; Ct !== null && Ht < I.length; Ht++) {
        Ct.index > Ht ? (Xt = Ct, Ct = null) : Xt = Ct.sibling;
        var ee = Q(
          q,
          Ct,
          I[Ht],
          lt
        );
        if (ee === null) {
          Ct === null && (Ct = Xt);
          break;
        }
        t && Ct && ee.alternate === null && e(q, Ct), U = h(ee, U, Ht), te === null ? Rt = ee : te.sibling = ee, te = ee, Ct = Xt;
      }
      if (Ht === I.length)
        return a(q, Ct), qt && Mt(q, Ht), Rt;
      if (Ct === null) {
        for (; Ht < I.length; Ht++)
          Ct = ct(q, I[Ht], lt), Ct !== null && (U = h(
            Ct,
            U,
            Ht
          ), te === null ? Rt = Ct : te.sibling = Ct, te = Ct);
        return qt && Mt(q, Ht), Rt;
      }
      for (Ct = o(Ct); Ht < I.length; Ht++)
        Xt = it(
          Ct,
          q,
          Ht,
          I[Ht],
          lt
        ), Xt !== null && (t && Xt.alternate !== null && Ct.delete(
          Xt.key === null ? Ht : Xt.key
        ), U = h(
          Xt,
          U,
          Ht
        ), te === null ? Rt = Xt : te.sibling = Xt, te = Xt);
      return t && Ct.forEach(function(pr) {
        return e(q, pr);
      }), qt && Mt(q, Ht), Rt;
    }
    function At(q, U, I, lt) {
      if (I == null) throw Error(u(151));
      for (var Rt = null, te = null, Ct = U, Ht = U = 0, Xt = null, ee = I.next(); Ct !== null && !ee.done; Ht++, ee = I.next()) {
        Ct.index > Ht ? (Xt = Ct, Ct = null) : Xt = Ct.sibling;
        var pr = Q(q, Ct, ee.value, lt);
        if (pr === null) {
          Ct === null && (Ct = Xt);
          break;
        }
        t && Ct && pr.alternate === null && e(q, Ct), U = h(pr, U, Ht), te === null ? Rt = pr : te.sibling = pr, te = pr, Ct = Xt;
      }
      if (ee.done)
        return a(q, Ct), qt && Mt(q, Ht), Rt;
      if (Ct === null) {
        for (; !ee.done; Ht++, ee = I.next())
          ee = ct(q, ee.value, lt), ee !== null && (U = h(ee, U, Ht), te === null ? Rt = ee : te.sibling = ee, te = ee);
        return qt && Mt(q, Ht), Rt;
      }
      for (Ct = o(Ct); !ee.done; Ht++, ee = I.next())
        ee = it(Ct, q, Ht, ee.value, lt), ee !== null && (t && ee.alternate !== null && Ct.delete(ee.key === null ? Ht : ee.key), U = h(ee, U, Ht), te === null ? Rt = ee : te.sibling = ee, te = ee);
      return t && Ct.forEach(function(kb) {
        return e(q, kb);
      }), qt && Mt(q, Ht), Rt;
    }
    function he(q, U, I, lt) {
      if (typeof I == "object" && I !== null && I.type === R && I.key === null && (I = I.props.children), typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case k:
            t: {
              for (var Rt = I.key; U !== null; ) {
                if (U.key === Rt) {
                  if (Rt = I.type, Rt === R) {
                    if (U.tag === 7) {
                      a(
                        q,
                        U.sibling
                      ), lt = f(
                        U,
                        I.props.children
                      ), lt.return = q, q = lt;
                      break t;
                    }
                  } else if (U.elementType === Rt || typeof Rt == "object" && Rt !== null && Rt.$$typeof === dt && no(Rt) === U.type) {
                    a(
                      q,
                      U.sibling
                    ), lt = f(U, I.props), Js(lt, I), lt.return = q, q = lt;
                    break t;
                  }
                  a(q, U);
                  break;
                } else e(q, U);
                U = U.sibling;
              }
              I.type === R ? (lt = da(
                I.props.children,
                q.mode,
                lt,
                I.key
              ), lt.return = q, q = lt) : (lt = Fr(
                I.type,
                I.key,
                I.props,
                null,
                q.mode,
                lt
              ), Js(lt, I), lt.return = q, q = lt);
            }
            return _(q);
          case A:
            t: {
              for (Rt = I.key; U !== null; ) {
                if (U.key === Rt)
                  if (U.tag === 4 && U.stateNode.containerInfo === I.containerInfo && U.stateNode.implementation === I.implementation) {
                    a(
                      q,
                      U.sibling
                    ), lt = f(U, I.children || []), lt.return = q, q = lt;
                    break t;
                  } else {
                    a(q, U);
                    break;
                  }
                else e(q, U);
                U = U.sibling;
              }
              lt = Vs(I, q.mode, lt), lt.return = q, q = lt;
            }
            return _(q);
          case dt:
            return I = no(I), he(
              q,
              U,
              I,
              lt
            );
        }
        if (yt(I))
          return xt(
            q,
            U,
            I,
            lt
          );
        if (ht(I)) {
          if (Rt = ht(I), typeof Rt != "function") throw Error(u(150));
          return I = Rt.call(I), At(
            q,
            U,
            I,
            lt
          );
        }
        if (typeof I.then == "function")
          return he(
            q,
            U,
            Du(I),
            lt
          );
        if (I.$$typeof === Z)
          return he(
            q,
            U,
            Lu(q, I),
            lt
          );
        Pu(q, I);
      }
      return typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint" ? (I = "" + I, U !== null && U.tag === 6 ? (a(q, U.sibling), lt = f(U, I), lt.return = q, q = lt) : (a(q, U), lt = Uo(I, q.mode, lt), lt.return = q, q = lt), _(q)) : a(q, U);
    }
    return function(q, U, I, lt) {
      try {
        Ws = 0;
        var Rt = he(
          q,
          U,
          I,
          lt
        );
        return Go = null, Rt;
      } catch (Ct) {
        if (Ct === qo || Ct === ku) throw Ct;
        var te = gn(29, Ct, null, q.mode);
        return te.lanes = lt, te.return = q, te;
      } finally {
      }
    };
  }
  var ao = jp(!0), $p = jp(!1), Fa = !1;
  function qf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gf(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Wa(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ja(t, e, a) {
    var o = t.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (ne & 2) !== 0) {
      var f = o.pending;
      return f === null ? e.next = e : (e.next = f.next, f.next = e), o.pending = e, e = Qr(t), Ka(t, null, a), e;
    }
    return Ui(t, o, e, a), Qr(t);
  }
  function tl(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var o = e.lanes;
      o &= t.pendingLanes, a |= o, e.lanes = a, au(t, a);
    }
  }
  function Yf(t, e) {
    var a = t.updateQueue, o = t.alternate;
    if (o !== null && (o = o.updateQueue, a === o)) {
      var f = null, h = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var _ = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          h === null ? f = h = _ : h = h.next = _, a = a.next;
        } while (a !== null);
        h === null ? f = h = e : h = h.next = e;
      } else f = h = e;
      a = {
        baseState: o.baseState,
        firstBaseUpdate: f,
        lastBaseUpdate: h,
        shared: o.shared,
        callbacks: o.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var If = !1;
  function el() {
    if (If) {
      var t = $o;
      if (t !== null) throw t;
    }
  }
  function nl(t, e, a, o) {
    If = !1;
    var f = t.updateQueue;
    Fa = !1;
    var h = f.firstBaseUpdate, _ = f.lastBaseUpdate, C = f.shared.pending;
    if (C !== null) {
      f.shared.pending = null;
      var N = C, X = N.next;
      N.next = null, _ === null ? h = X : _.next = X, _ = N;
      var rt = t.alternate;
      rt !== null && (rt = rt.updateQueue, C = rt.lastBaseUpdate, C !== _ && (C === null ? rt.firstBaseUpdate = X : C.next = X, rt.lastBaseUpdate = N));
    }
    if (h !== null) {
      var ct = f.baseState;
      _ = 0, rt = X = N = null, C = h;
      do {
        var Q = C.lane & -536870913, it = Q !== C.lane;
        if (it ? (Vt & Q) === Q : (o & Q) === Q) {
          Q !== 0 && Q === jo && (If = !0), rt !== null && (rt = rt.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          t: {
            var xt = t, At = C;
            Q = e;
            var he = a;
            switch (At.tag) {
              case 1:
                if (xt = At.payload, typeof xt == "function") {
                  ct = xt.call(he, ct, Q);
                  break t;
                }
                ct = xt;
                break t;
              case 3:
                xt.flags = xt.flags & -65537 | 128;
              case 0:
                if (xt = At.payload, Q = typeof xt == "function" ? xt.call(he, ct, Q) : xt, Q == null) break t;
                ct = x({}, ct, Q);
                break t;
              case 2:
                Fa = !0;
            }
          }
          Q = C.callback, Q !== null && (t.flags |= 64, it && (t.flags |= 8192), it = f.callbacks, it === null ? f.callbacks = [Q] : it.push(Q));
        } else
          it = {
            lane: Q,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, rt === null ? (X = rt = it, N = ct) : rt = rt.next = it, _ |= Q;
        if (C = C.next, C === null) {
          if (C = f.shared.pending, C === null)
            break;
          it = C, C = it.next, it.next = null, f.lastBaseUpdate = it, f.shared.pending = null;
        }
      } while (!0);
      rt === null && (N = ct), f.baseState = N, f.firstBaseUpdate = X, f.lastBaseUpdate = rt, h === null && (f.shared.lanes = 0), ar |= _, t.lanes = _, t.memoizedState = ct;
    }
  }
  function qp(t, e) {
    if (typeof t != "function")
      throw Error(u(191, t));
    t.call(e);
  }
  function Gp(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        qp(a[t], e);
  }
  var Yo = O(null), Uu = O(0);
  function Yp(t, e) {
    t = Ea, $(Uu, t), $(Yo, e), Ea = t | e.baseLanes;
  }
  function Vf() {
    $(Uu, Ea), $(Yo, Yo.current);
  }
  function Xf() {
    Ea = Uu.current, F(Yo), F(Uu);
  }
  var qn = O(null), si = null;
  function tr(t) {
    var e = t.alternate;
    $(Pe, Pe.current & 1), $(qn, t), si === null && (e === null || Yo.current !== null || e.memoizedState !== null) && (si = t);
  }
  function Kf(t) {
    $(Pe, Pe.current), $(qn, t), si === null && (si = t);
  }
  function Ip(t) {
    t.tag === 22 ? ($(Pe, Pe.current), $(qn, t), si === null && (si = t)) : er();
  }
  function er() {
    $(Pe, Pe.current), $(qn, qn.current);
  }
  function Gn(t) {
    F(qn), si === t && (si = null), F(Pe);
  }
  var Pe = O(0);
  function Hu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || eh(a) || nh(a)))
          return e;
      } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var ma = 0, Pt = null, fe = null, Ye = null, Zu = !1, Io = !1, ro = !1, ju = 0, il = 0, Vo = null, T0 = 0;
  function Be() {
    throw Error(u(321));
  }
  function Qf(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!an(t[a], e[a])) return !1;
    return !0;
  }
  function Ff(t, e, a, o, f, h) {
    return ma = h, Pt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, j.H = t === null || t.memoizedState === null ? zm : dd, ro = !1, h = a(o, f), ro = !1, Io && (h = Xp(
      e,
      a,
      o,
      f
    )), Vp(t), h;
  }
  function Vp(t) {
    j.H = ol;
    var e = fe !== null && fe.next !== null;
    if (ma = 0, Ye = fe = Pt = null, Zu = !1, il = 0, Vo = null, e) throw Error(u(300));
    t === null || Ie || (t = t.dependencies, t !== null && Ou(t) && (Ie = !0));
  }
  function Xp(t, e, a, o) {
    Pt = t;
    var f = 0;
    do {
      if (Io && (Vo = null), il = 0, Io = !1, 25 <= f) throw Error(u(301));
      if (f += 1, Ye = fe = null, t.updateQueue != null) {
        var h = t.updateQueue;
        h.lastEffect = null, h.events = null, h.stores = null, h.memoCache != null && (h.memoCache.index = 0);
      }
      j.H = Am, h = e(a, o);
    } while (Io);
    return h;
  }
  function C0() {
    var t = j.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? al(e) : e, t = t.useState()[0], (fe !== null ? fe.memoizedState : null) !== t && (Pt.flags |= 1024), e;
  }
  function Wf() {
    var t = ju !== 0;
    return ju = 0, t;
  }
  function Jf(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function td(t) {
    if (Zu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Zu = !1;
    }
    ma = 0, Ye = fe = Pt = null, Io = !1, il = ju = 0, Vo = null;
  }
  function En() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ye === null ? Pt.memoizedState = Ye = t : Ye = Ye.next = t, Ye;
  }
  function Ue() {
    if (fe === null) {
      var t = Pt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = fe.next;
    var e = Ye === null ? Pt.memoizedState : Ye.next;
    if (e !== null)
      Ye = e, fe = t;
    else {
      if (t === null)
        throw Pt.alternate === null ? Error(u(467)) : Error(u(310));
      fe = t, t = {
        memoizedState: fe.memoizedState,
        baseState: fe.baseState,
        baseQueue: fe.baseQueue,
        queue: fe.queue,
        next: null
      }, Ye === null ? Pt.memoizedState = Ye = t : Ye = Ye.next = t;
    }
    return Ye;
  }
  function $u() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function al(t) {
    var e = il;
    return il += 1, Vo === null && (Vo = []), t = Up(Vo, t, e), e = Pt, (Ye === null ? e.memoizedState : Ye.next) === null && (e = e.alternate, j.H = e === null || e.memoizedState === null ? zm : dd), t;
  }
  function qu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return al(t);
      if (t.$$typeof === Z) return un(t);
    }
    throw Error(u(438, String(t)));
  }
  function ed(t) {
    var e = null, a = Pt.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var o = Pt.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (e = {
        data: o.data.map(function(f) {
          return f.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = $u(), Pt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), o = 0; o < t; o++)
        a[o] = w;
    return e.index++, a;
  }
  function ga(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Gu(t) {
    var e = Ue();
    return nd(e, fe, t);
  }
  function nd(t, e, a) {
    var o = t.queue;
    if (o === null) throw Error(u(311));
    o.lastRenderedReducer = a;
    var f = t.baseQueue, h = o.pending;
    if (h !== null) {
      if (f !== null) {
        var _ = f.next;
        f.next = h.next, h.next = _;
      }
      e.baseQueue = f = h, o.pending = null;
    }
    if (h = t.baseState, f === null) t.memoizedState = h;
    else {
      e = f.next;
      var C = _ = null, N = null, X = e, rt = !1;
      do {
        var ct = X.lane & -536870913;
        if (ct !== X.lane ? (Vt & ct) === ct : (ma & ct) === ct) {
          var Q = X.revertLane;
          if (Q === 0)
            N !== null && (N = N.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: X.action,
              hasEagerState: X.hasEagerState,
              eagerState: X.eagerState,
              next: null
            }), ct === jo && (rt = !0);
          else if ((ma & Q) === Q) {
            X = X.next, Q === jo && (rt = !0);
            continue;
          } else
            ct = {
              lane: 0,
              revertLane: X.revertLane,
              gesture: null,
              action: X.action,
              hasEagerState: X.hasEagerState,
              eagerState: X.eagerState,
              next: null
            }, N === null ? (C = N = ct, _ = h) : N = N.next = ct, Pt.lanes |= Q, ar |= Q;
          ct = X.action, ro && a(h, ct), h = X.hasEagerState ? X.eagerState : a(h, ct);
        } else
          Q = {
            lane: ct,
            revertLane: X.revertLane,
            gesture: X.gesture,
            action: X.action,
            hasEagerState: X.hasEagerState,
            eagerState: X.eagerState,
            next: null
          }, N === null ? (C = N = Q, _ = h) : N = N.next = Q, Pt.lanes |= ct, ar |= ct;
        X = X.next;
      } while (X !== null && X !== e);
      if (N === null ? _ = h : N.next = C, !an(h, t.memoizedState) && (Ie = !0, rt && (a = $o, a !== null)))
        throw a;
      t.memoizedState = h, t.baseState = _, t.baseQueue = N, o.lastRenderedState = h;
    }
    return f === null && (o.lanes = 0), [t.memoizedState, o.dispatch];
  }
  function id(t) {
    var e = Ue(), a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = t;
    var o = a.dispatch, f = a.pending, h = e.memoizedState;
    if (f !== null) {
      a.pending = null;
      var _ = f = f.next;
      do
        h = t(h, _.action), _ = _.next;
      while (_ !== f);
      an(h, e.memoizedState) || (Ie = !0), e.memoizedState = h, e.baseQueue === null && (e.baseState = h), a.lastRenderedState = h;
    }
    return [h, o];
  }
  function Kp(t, e, a) {
    var o = Pt, f = Ue(), h = qt;
    if (h) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = e();
    var _ = !an(
      (fe || f).memoizedState,
      a
    );
    if (_ && (f.memoizedState = a, Ie = !0), f = f.queue, od(Wp.bind(null, o, f, t), [
      t
    ]), f.getSnapshot !== e || _ || Ye !== null && Ye.memoizedState.tag & 1) {
      if (o.flags |= 2048, Xo(
        9,
        { destroy: void 0 },
        Fp.bind(
          null,
          o,
          f,
          a,
          e
        ),
        null
      ), ge === null) throw Error(u(349));
      h || (ma & 127) !== 0 || Qp(o, e, a);
    }
    return a;
  }
  function Qp(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = Pt.updateQueue, e === null ? (e = $u(), Pt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function Fp(t, e, a, o) {
    e.value = a, e.getSnapshot = o, Jp(e) && tm(t);
  }
  function Wp(t, e, a) {
    return a(function() {
      Jp(e) && tm(t);
    });
  }
  function Jp(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !an(t, a);
    } catch {
      return !0;
    }
  }
  function tm(t) {
    var e = ri(t, 2);
    e !== null && Dn(e, t, 2);
  }
  function ad(t) {
    var e = En();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), ro) {
        mi(!0);
        try {
          a();
        } finally {
          mi(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ga,
      lastRenderedState: t
    }, e;
  }
  function em(t, e, a, o) {
    return t.baseState = a, nd(
      t,
      fe,
      typeof o == "function" ? o : ga
    );
  }
  function w0(t, e, a, o, f) {
    if (Vu(t)) throw Error(u(485));
    if (t = e.action, t !== null) {
      var h = {
        payload: f,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(_) {
          h.listeners.push(_);
        }
      };
      j.T !== null ? a(!0) : h.isTransition = !1, o(h), a = e.pending, a === null ? (h.next = e.pending = h, nm(e, h)) : (h.next = a.next, e.pending = a.next = h);
    }
  }
  function nm(t, e) {
    var a = e.action, o = e.payload, f = t.state;
    if (e.isTransition) {
      var h = j.T, _ = {};
      j.T = _;
      try {
        var C = a(f, o), N = j.S;
        N !== null && N(_, C), im(t, e, C);
      } catch (X) {
        rd(t, e, X);
      } finally {
        h !== null && _.types !== null && (h.types = _.types), j.T = h;
      }
    } else
      try {
        h = a(f, o), im(t, e, h);
      } catch (X) {
        rd(t, e, X);
      }
  }
  function im(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(o) {
        am(t, e, o);
      },
      function(o) {
        return rd(t, e, o);
      }
    ) : am(t, e, a);
  }
  function am(t, e, a) {
    e.status = "fulfilled", e.value = a, rm(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, nm(t, a)));
  }
  function rd(t, e, a) {
    var o = t.pending;
    if (t.pending = null, o !== null) {
      o = o.next;
      do
        e.status = "rejected", e.reason = a, rm(e), e = e.next;
      while (e !== o);
    }
    t.action = null;
  }
  function rm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function om(t, e) {
    return e;
  }
  function sm(t, e) {
    if (qt) {
      var a = ge.formState;
      if (a !== null) {
        t: {
          var o = Pt;
          if (qt) {
            if (Jt) {
              e: {
                for (var f = Jt, h = On; f.nodeType !== 8; ) {
                  if (!h) {
                    f = null;
                    break e;
                  }
                  if (f = li(
                    f.nextSibling
                  ), f === null) {
                    f = null;
                    break e;
                  }
                }
                h = f.data, f = h === "F!" || h === "F" ? f : null;
              }
              if (f) {
                Jt = li(
                  f.nextSibling
                ), o = f.data === "F!";
                break t;
              }
            }
            Zi(o);
          }
          o = !1;
        }
        o && (e = a[0]);
      }
    }
    return a = En(), a.memoizedState = a.baseState = e, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: om,
      lastRenderedState: e
    }, a.queue = o, a = wm.bind(
      null,
      Pt,
      o
    ), o.dispatch = a, o = ad(!1), h = fd.bind(
      null,
      Pt,
      !1,
      o.queue
    ), o = En(), f = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, o.queue = f, a = w0.bind(
      null,
      Pt,
      f,
      h,
      a
    ), f.dispatch = a, o.memoizedState = t, [e, a, !1];
  }
  function lm(t) {
    var e = Ue();
    return um(e, fe, t);
  }
  function um(t, e, a) {
    if (e = nd(
      t,
      e,
      om
    )[0], t = Gu(ga)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var o = al(e);
      } catch (_) {
        throw _ === qo ? ku : _;
      }
    else o = e;
    e = Ue();
    var f = e.queue, h = f.dispatch;
    return a !== e.memoizedState && (Pt.flags |= 2048, Xo(
      9,
      { destroy: void 0 },
      M0.bind(null, f, a),
      null
    )), [o, h, t];
  }
  function M0(t, e) {
    t.action = e;
  }
  function cm(t) {
    var e = Ue(), a = fe;
    if (a !== null)
      return um(e, a, t);
    Ue(), e = e.memoizedState, a = Ue();
    var o = a.queue.dispatch;
    return a.memoizedState = t, [e, o, !1];
  }
  function Xo(t, e, a, o) {
    return t = { tag: t, create: a, deps: o, inst: e, next: null }, e = Pt.updateQueue, e === null && (e = $u(), Pt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (o = a.next, a.next = t, t.next = o, e.lastEffect = t), t;
  }
  function fm() {
    return Ue().memoizedState;
  }
  function Yu(t, e, a, o) {
    var f = En();
    Pt.flags |= t, f.memoizedState = Xo(
      1 | e,
      { destroy: void 0 },
      a,
      o === void 0 ? null : o
    );
  }
  function Iu(t, e, a, o) {
    var f = Ue();
    o = o === void 0 ? null : o;
    var h = f.memoizedState.inst;
    fe !== null && o !== null && Qf(o, fe.memoizedState.deps) ? f.memoizedState = Xo(e, h, a, o) : (Pt.flags |= t, f.memoizedState = Xo(
      1 | e,
      h,
      a,
      o
    ));
  }
  function dm(t, e) {
    Yu(8390656, 8, t, e);
  }
  function od(t, e) {
    Iu(2048, 8, t, e);
  }
  function R0(t) {
    Pt.flags |= 4;
    var e = Pt.updateQueue;
    if (e === null)
      e = $u(), Pt.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function hm(t) {
    var e = Ue().memoizedState;
    return R0({ ref: e, nextImpl: t }), function() {
      if ((ne & 2) !== 0) throw Error(u(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function pm(t, e) {
    return Iu(4, 2, t, e);
  }
  function mm(t, e) {
    return Iu(4, 4, t, e);
  }
  function gm(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function() {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function ym(t, e, a) {
    a = a != null ? a.concat([t]) : null, Iu(4, 4, gm.bind(null, e, t), a);
  }
  function sd() {
  }
  function vm(t, e) {
    var a = Ue();
    e = e === void 0 ? null : e;
    var o = a.memoizedState;
    return e !== null && Qf(e, o[1]) ? o[0] : (a.memoizedState = [t, e], t);
  }
  function _m(t, e) {
    var a = Ue();
    e = e === void 0 ? null : e;
    var o = a.memoizedState;
    if (e !== null && Qf(e, o[1]))
      return o[0];
    if (o = t(), ro) {
      mi(!0);
      try {
        t();
      } finally {
        mi(!1);
      }
    }
    return a.memoizedState = [o, e], o;
  }
  function ld(t, e, a) {
    return a === void 0 || (ma & 1073741824) !== 0 && (Vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = bg(), Pt.lanes |= t, ar |= t, a);
  }
  function bm(t, e, a, o) {
    return an(a, e) ? a : Yo.current !== null ? (t = ld(t, a, o), an(t, e) || (Ie = !0), t) : (ma & 42) === 0 || (ma & 1073741824) !== 0 && (Vt & 261930) === 0 ? (Ie = !0, t.memoizedState = a) : (t = bg(), Pt.lanes |= t, ar |= t, e);
  }
  function Sm(t, e, a, o, f) {
    var h = st.p;
    st.p = h !== 0 && 8 > h ? h : 8;
    var _ = j.T, C = {};
    j.T = C, fd(t, !1, e, a);
    try {
      var N = f(), X = j.S;
      if (X !== null && X(C, N), N !== null && typeof N == "object" && typeof N.then == "function") {
        var rt = E0(
          N,
          o
        );
        rl(
          t,
          e,
          rt,
          Vn(t)
        );
      } else
        rl(
          t,
          e,
          o,
          Vn(t)
        );
    } catch (ct) {
      rl(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: ct },
        Vn()
      );
    } finally {
      st.p = h, _ !== null && C.types !== null && (_.types = C.types), j.T = _;
    }
  }
  function z0() {
  }
  function ud(t, e, a, o) {
    if (t.tag !== 5) throw Error(u(476));
    var f = xm(t).queue;
    Sm(
      t,
      f,
      e,
      J,
      a === null ? z0 : function() {
        return Em(t), a(o);
      }
    );
  }
  function xm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: J,
      baseState: J,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ga,
        lastRenderedState: J
      },
      next: null
    };
    var a = {};
    return e.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ga,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Em(t) {
    var e = xm(t);
    e.next === null && (e = t.alternate.memoizedState), rl(
      t,
      e.next.queue,
      {},
      Vn()
    );
  }
  function cd() {
    return un(xl);
  }
  function Tm() {
    return Ue().memoizedState;
  }
  function Cm() {
    return Ue().memoizedState;
  }
  function A0(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = Vn();
          t = Wa(a);
          var o = Ja(e, t, a);
          o !== null && (Dn(o, e, a), tl(o, e, a)), e = { cache: Hf() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function O0(t, e, a) {
    var o = Vn();
    a = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Vu(t) ? Mm(e, a) : (a = Gs(t, e, a, o), a !== null && (Dn(a, t, o), Rm(a, e, o)));
  }
  function wm(t, e, a) {
    var o = Vn();
    rl(t, e, a, o);
  }
  function rl(t, e, a, o) {
    var f = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Vu(t)) Mm(e, f);
    else {
      var h = t.alternate;
      if (t.lanes === 0 && (h === null || h.lanes === 0) && (h = e.lastRenderedReducer, h !== null))
        try {
          var _ = e.lastRenderedState, C = h(_, a);
          if (f.hasEagerState = !0, f.eagerState = C, an(C, _))
            return Ui(t, e, f, 0), ge === null && Kr(), !1;
        } catch {
        } finally {
        }
      if (a = Gs(t, e, f, o), a !== null)
        return Dn(a, t, o), Rm(a, e, o), !0;
    }
    return !1;
  }
  function fd(t, e, a, o) {
    if (o = {
      lane: 2,
      revertLane: qd(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Vu(t)) {
      if (e) throw Error(u(479));
    } else
      e = Gs(
        t,
        a,
        o,
        2
      ), e !== null && Dn(e, t, 2);
  }
  function Vu(t) {
    var e = t.alternate;
    return t === Pt || e !== null && e === Pt;
  }
  function Mm(t, e) {
    Io = Zu = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function Rm(t, e, a) {
    if ((a & 4194048) !== 0) {
      var o = e.lanes;
      o &= t.pendingLanes, a |= o, e.lanes = a, au(t, a);
    }
  }
  var ol = {
    readContext: un,
    use: qu,
    useCallback: Be,
    useContext: Be,
    useEffect: Be,
    useImperativeHandle: Be,
    useLayoutEffect: Be,
    useInsertionEffect: Be,
    useMemo: Be,
    useReducer: Be,
    useRef: Be,
    useState: Be,
    useDebugValue: Be,
    useDeferredValue: Be,
    useTransition: Be,
    useSyncExternalStore: Be,
    useId: Be,
    useHostTransitionStatus: Be,
    useFormState: Be,
    useActionState: Be,
    useOptimistic: Be,
    useMemoCache: Be,
    useCacheRefresh: Be
  };
  ol.useEffectEvent = Be;
  var zm = {
    readContext: un,
    use: qu,
    useCallback: function(t, e) {
      return En().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: un,
    useEffect: dm,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, Yu(
        4194308,
        4,
        gm.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return Yu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Yu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = En();
      e = e === void 0 ? null : e;
      var o = t();
      if (ro) {
        mi(!0);
        try {
          t();
        } finally {
          mi(!1);
        }
      }
      return a.memoizedState = [o, e], o;
    },
    useReducer: function(t, e, a) {
      var o = En();
      if (a !== void 0) {
        var f = a(e);
        if (ro) {
          mi(!0);
          try {
            a(e);
          } finally {
            mi(!1);
          }
        }
      } else f = e;
      return o.memoizedState = o.baseState = f, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: f
      }, o.queue = t, t = t.dispatch = O0.bind(
        null,
        Pt,
        t
      ), [o.memoizedState, t];
    },
    useRef: function(t) {
      var e = En();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = ad(t);
      var e = t.queue, a = wm.bind(null, Pt, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: sd,
    useDeferredValue: function(t, e) {
      var a = En();
      return ld(a, t, e);
    },
    useTransition: function() {
      var t = ad(!1);
      return t = Sm.bind(
        null,
        Pt,
        t.queue,
        !0,
        !1
      ), En().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var o = Pt, f = En();
      if (qt) {
        if (a === void 0)
          throw Error(u(407));
        a = a();
      } else {
        if (a = e(), ge === null)
          throw Error(u(349));
        (Vt & 127) !== 0 || Qp(o, e, a);
      }
      f.memoizedState = a;
      var h = { value: a, getSnapshot: e };
      return f.queue = h, dm(Wp.bind(null, o, h, t), [
        t
      ]), o.flags |= 2048, Xo(
        9,
        { destroy: void 0 },
        Fp.bind(
          null,
          o,
          h,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = En(), e = ge.identifierPrefix;
      if (qt) {
        var a = St, o = ut;
        a = (o & ~(1 << 32 - bn(o) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = ju++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = T0++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: cd,
    useFormState: sm,
    useActionState: sm,
    useOptimistic: function(t) {
      var e = En();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = fd.bind(
        null,
        Pt,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: ed,
    useCacheRefresh: function() {
      return En().memoizedState = A0.bind(
        null,
        Pt
      );
    },
    useEffectEvent: function(t) {
      var e = En(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((ne & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, dd = {
    readContext: un,
    use: qu,
    useCallback: vm,
    useContext: un,
    useEffect: od,
    useImperativeHandle: ym,
    useInsertionEffect: pm,
    useLayoutEffect: mm,
    useMemo: _m,
    useReducer: Gu,
    useRef: fm,
    useState: function() {
      return Gu(ga);
    },
    useDebugValue: sd,
    useDeferredValue: function(t, e) {
      var a = Ue();
      return bm(
        a,
        fe.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Gu(ga)[0], e = Ue().memoizedState;
      return [
        typeof t == "boolean" ? t : al(t),
        e
      ];
    },
    useSyncExternalStore: Kp,
    useId: Tm,
    useHostTransitionStatus: cd,
    useFormState: lm,
    useActionState: lm,
    useOptimistic: function(t, e) {
      var a = Ue();
      return em(a, fe, t, e);
    },
    useMemoCache: ed,
    useCacheRefresh: Cm
  };
  dd.useEffectEvent = hm;
  var Am = {
    readContext: un,
    use: qu,
    useCallback: vm,
    useContext: un,
    useEffect: od,
    useImperativeHandle: ym,
    useInsertionEffect: pm,
    useLayoutEffect: mm,
    useMemo: _m,
    useReducer: id,
    useRef: fm,
    useState: function() {
      return id(ga);
    },
    useDebugValue: sd,
    useDeferredValue: function(t, e) {
      var a = Ue();
      return fe === null ? ld(a, t, e) : bm(
        a,
        fe.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = id(ga)[0], e = Ue().memoizedState;
      return [
        typeof t == "boolean" ? t : al(t),
        e
      ];
    },
    useSyncExternalStore: Kp,
    useId: Tm,
    useHostTransitionStatus: cd,
    useFormState: cm,
    useActionState: cm,
    useOptimistic: function(t, e) {
      var a = Ue();
      return fe !== null ? em(a, fe, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: ed,
    useCacheRefresh: Cm
  };
  Am.useEffectEvent = hm;
  function hd(t, e, a, o) {
    e = t.memoizedState, a = a(o, e), a = a == null ? e : x({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var pd = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var o = Vn(), f = Wa(o);
      f.payload = e, a != null && (f.callback = a), e = Ja(t, f, o), e !== null && (Dn(e, t, o), tl(e, t, o));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var o = Vn(), f = Wa(o);
      f.tag = 1, f.payload = e, a != null && (f.callback = a), e = Ja(t, f, o), e !== null && (Dn(e, t, o), tl(e, t, o));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = Vn(), o = Wa(a);
      o.tag = 2, e != null && (o.callback = e), e = Ja(t, o, a), e !== null && (Dn(e, t, a), tl(e, t, a));
    }
  };
  function Om(t, e, a, o, f, h, _) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(o, h, _) : e.prototype && e.prototype.isPureReactComponent ? !Ya(a, o) || !Ya(f, h) : !0;
  }
  function Lm(t, e, a, o) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, o), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, o), e.state !== t && pd.enqueueReplaceState(e, e.state, null);
  }
  function oo(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var o in e)
        o !== "ref" && (a[o] = e[o]);
    }
    if (t = t.defaultProps) {
      a === e && (a = x({}, a));
      for (var f in t)
        a[f] === void 0 && (a[f] = t[f]);
    }
    return a;
  }
  function Bm(t) {
    Xr(t);
  }
  function km(t) {
    console.error(t);
  }
  function Nm(t) {
    Xr(t);
  }
  function Xu(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Dm(t, e, a) {
    try {
      var o = t.onCaughtError;
      o(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (f) {
      setTimeout(function() {
        throw f;
      });
    }
  }
  function md(t, e, a) {
    return a = Wa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Xu(t, e);
    }, a;
  }
  function Pm(t) {
    return t = Wa(t), t.tag = 3, t;
  }
  function Um(t, e, a, o) {
    var f = a.type.getDerivedStateFromError;
    if (typeof f == "function") {
      var h = o.value;
      t.payload = function() {
        return f(h);
      }, t.callback = function() {
        Dm(e, a, o);
      };
    }
    var _ = a.stateNode;
    _ !== null && typeof _.componentDidCatch == "function" && (t.callback = function() {
      Dm(e, a, o), typeof f != "function" && (rr === null ? rr = /* @__PURE__ */ new Set([this]) : rr.add(this));
      var C = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function L0(t, e, a, o, f) {
    if (a.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (e = a.alternate, e !== null && Zo(
        e,
        a,
        f,
        !0
      ), a = qn.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return si === null ? oc() : a.alternate === null && ke === 0 && (ke = 3), a.flags &= -257, a.flags |= 65536, a.lanes = f, o === Nu ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([o]) : e.add(o), Zd(t, o, f)), !1;
          case 22:
            return a.flags |= 65536, o === Nu ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([o]) : a.add(o)), Zd(t, o, f)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return Zd(t, o, f), oc(), !1;
    }
    if (qt)
      return e = qn.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = f, o !== Ho && (t = Error(u(422), { cause: o }), Wr(r(t, a)))) : (o !== Ho && (e = Error(u(423), {
        cause: o
      }), Wr(
        r(e, a)
      )), t = t.current.alternate, t.flags |= 65536, f &= -f, t.lanes |= f, o = r(o, a), f = md(
        t.stateNode,
        o,
        f
      ), Yf(t, f), ke !== 4 && (ke = 2)), !1;
    var h = Error(u(520), { cause: o });
    if (h = r(h, a), pl === null ? pl = [h] : pl.push(h), ke !== 4 && (ke = 2), e === null) return !0;
    o = r(o, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = f & -f, a.lanes |= t, t = md(a.stateNode, o, t), Yf(a, t), !1;
        case 1:
          if (e = a.type, h = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (rr === null || !rr.has(h))))
            return a.flags |= 65536, f &= -f, a.lanes |= f, f = Pm(f), Um(
              f,
              t,
              a,
              o
            ), Yf(a, f), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var gd = Error(u(461)), Ie = !1;
  function cn(t, e, a, o) {
    e.child = t === null ? $p(e, null, a, o) : ao(
      e,
      t.child,
      a,
      o
    );
  }
  function Hm(t, e, a, o, f) {
    a = a.render;
    var h = e.ref;
    if ("ref" in o) {
      var _ = {};
      for (var C in o)
        C !== "ref" && (_[C] = o[C]);
    } else _ = o;
    return to(e), o = Ff(
      t,
      e,
      a,
      _,
      h,
      f
    ), C = Wf(), t !== null && !Ie ? (Jf(t, e, f), ya(t, e, f)) : (qt && C && Fe(e), e.flags |= 1, cn(t, e, o, f), e.child);
  }
  function Zm(t, e, a, o, f) {
    if (t === null) {
      var h = a.type;
      return typeof h == "function" && !Po(h) && h.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = h, jm(
        t,
        e,
        h,
        o,
        f
      )) : (t = Fr(
        a.type,
        null,
        o,
        e,
        e.mode,
        f
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (h = t.child, !Td(t, f)) {
      var _ = h.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ya, a(_, o) && t.ref === e.ref)
        return ya(t, e, f);
    }
    return e.flags |= 1, t = oi(h, o), t.ref = e.ref, t.return = e, e.child = t;
  }
  function jm(t, e, a, o, f) {
    if (t !== null) {
      var h = t.memoizedProps;
      if (Ya(h, o) && t.ref === e.ref)
        if (Ie = !1, e.pendingProps = o = h, Td(t, f))
          (t.flags & 131072) !== 0 && (Ie = !0);
        else
          return e.lanes = t.lanes, ya(t, e, f);
    }
    return yd(
      t,
      e,
      a,
      o,
      f
    );
  }
  function $m(t, e, a, o) {
    var f = o.children, h = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), o.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (h = h !== null ? h.baseLanes | a : a, t !== null) {
          for (o = e.child = t.child, f = 0; o !== null; )
            f = f | o.lanes | o.childLanes, o = o.sibling;
          o = f & ~h;
        } else o = 0, e.child = null;
        return qm(
          t,
          e,
          h,
          a,
          o
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Bu(
          e,
          h !== null ? h.cachePool : null
        ), h !== null ? Yp(e, h) : Vf(), Ip(e);
      else
        return o = e.lanes = 536870912, qm(
          t,
          e,
          h !== null ? h.baseLanes | a : a,
          a,
          o
        );
    } else
      h !== null ? (Bu(e, h.cachePool), Yp(e, h), er(), e.memoizedState = null) : (t !== null && Bu(e, null), Vf(), er());
    return cn(t, e, f, a), e.child;
  }
  function sl(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function qm(t, e, a, o, f) {
    var h = jf();
    return h = h === null ? null : { parent: Ge._currentValue, pool: h }, e.memoizedState = {
      baseLanes: a,
      cachePool: h
    }, t !== null && Bu(e, null), Vf(), Ip(e), t !== null && Zo(t, e, o, !0), e.childLanes = f, null;
  }
  function Ku(t, e) {
    return e = Fu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Gm(t, e, a) {
    return ao(e, t.child, null, a), t = Ku(e, e.pendingProps), t.flags |= 2, Gn(e), e.memoizedState = null, t;
  }
  function B0(t, e, a) {
    var o = e.pendingProps, f = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (qt) {
        if (o.mode === "hidden")
          return t = Ku(e, o), e.lanes = 536870912, sl(null, t);
        if (Kf(e), (t = Jt) ? (t = ny(
          t,
          On
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: K !== null ? { id: ut, overflow: St } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Is(t), a.return = e, e.child = a, Wt = e, Jt = null)) : t = null, t === null) throw Zi(e);
        return e.lanes = 536870912, null;
      }
      return Ku(e, o);
    }
    var h = t.memoizedState;
    if (h !== null) {
      var _ = h.dehydrated;
      if (Kf(e), f)
        if (e.flags & 256)
          e.flags &= -257, e = Gm(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(u(558));
      else if (Ie || Zo(t, e, a, !1), f = (a & t.childLanes) !== 0, Ie || f) {
        if (o = ge, o !== null && (_ = ru(o, a), _ !== 0 && _ !== h.retryLane))
          throw h.retryLane = _, ri(t, _), Dn(o, t, _), gd;
        oc(), e = Gm(
          t,
          e,
          a
        );
      } else
        t = h.treeContext, Jt = li(_.nextSibling), Wt = e, qt = !0, Hi = null, On = !1, t !== null && xn(e, t), e = Ku(e, o), e.flags |= 4096;
      return e;
    }
    return t = oi(t.child, {
      mode: o.mode,
      children: o.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Qu(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function yd(t, e, a, o, f) {
    return to(e), a = Ff(
      t,
      e,
      a,
      o,
      void 0,
      f
    ), o = Wf(), t !== null && !Ie ? (Jf(t, e, f), ya(t, e, f)) : (qt && o && Fe(e), e.flags |= 1, cn(t, e, a, f), e.child);
  }
  function Ym(t, e, a, o, f, h) {
    return to(e), e.updateQueue = null, a = Xp(
      e,
      o,
      a,
      f
    ), Vp(t), o = Wf(), t !== null && !Ie ? (Jf(t, e, h), ya(t, e, h)) : (qt && o && Fe(e), e.flags |= 1, cn(t, e, a, h), e.child);
  }
  function Im(t, e, a, o, f) {
    if (to(e), e.stateNode === null) {
      var h = fa, _ = a.contextType;
      typeof _ == "object" && _ !== null && (h = un(_)), h = new a(o, h), e.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null, h.updater = pd, e.stateNode = h, h._reactInternals = e, h = e.stateNode, h.props = o, h.state = e.memoizedState, h.refs = {}, qf(e), _ = a.contextType, h.context = typeof _ == "object" && _ !== null ? un(_) : fa, h.state = e.memoizedState, _ = a.getDerivedStateFromProps, typeof _ == "function" && (hd(
        e,
        a,
        _,
        o
      ), h.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (_ = h.state, typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(), _ !== h.state && pd.enqueueReplaceState(h, h.state, null), nl(e, o, h, f), el(), h.state = e.memoizedState), typeof h.componentDidMount == "function" && (e.flags |= 4194308), o = !0;
    } else if (t === null) {
      h = e.stateNode;
      var C = e.memoizedProps, N = oo(a, C);
      h.props = N;
      var X = h.context, rt = a.contextType;
      _ = fa, typeof rt == "object" && rt !== null && (_ = un(rt));
      var ct = a.getDerivedStateFromProps;
      rt = typeof ct == "function" || typeof h.getSnapshotBeforeUpdate == "function", C = e.pendingProps !== C, rt || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (C || X !== _) && Lm(
        e,
        h,
        o,
        _
      ), Fa = !1;
      var Q = e.memoizedState;
      h.state = Q, nl(e, o, h, f), el(), X = e.memoizedState, C || Q !== X || Fa ? (typeof ct == "function" && (hd(
        e,
        a,
        ct,
        o
      ), X = e.memoizedState), (N = Fa || Om(
        e,
        a,
        N,
        o,
        Q,
        X,
        _
      )) ? (rt || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = o, e.memoizedState = X), h.props = o, h.state = X, h.context = _, o = N) : (typeof h.componentDidMount == "function" && (e.flags |= 4194308), o = !1);
    } else {
      h = e.stateNode, Gf(t, e), _ = e.memoizedProps, rt = oo(a, _), h.props = rt, ct = e.pendingProps, Q = h.context, X = a.contextType, N = fa, typeof X == "object" && X !== null && (N = un(X)), C = a.getDerivedStateFromProps, (X = typeof C == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (_ !== ct || Q !== N) && Lm(
        e,
        h,
        o,
        N
      ), Fa = !1, Q = e.memoizedState, h.state = Q, nl(e, o, h, f), el();
      var it = e.memoizedState;
      _ !== ct || Q !== it || Fa || t !== null && t.dependencies !== null && Ou(t.dependencies) ? (typeof C == "function" && (hd(
        e,
        a,
        C,
        o
      ), it = e.memoizedState), (rt = Fa || Om(
        e,
        a,
        rt,
        o,
        Q,
        it,
        N
      ) || t !== null && t.dependencies !== null && Ou(t.dependencies)) ? (X || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(o, it, N), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(
        o,
        it,
        N
      )), typeof h.componentDidUpdate == "function" && (e.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || _ === t.memoizedProps && Q === t.memoizedState || (e.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || _ === t.memoizedProps && Q === t.memoizedState || (e.flags |= 1024), e.memoizedProps = o, e.memoizedState = it), h.props = o, h.state = it, h.context = N, o = rt) : (typeof h.componentDidUpdate != "function" || _ === t.memoizedProps && Q === t.memoizedState || (e.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || _ === t.memoizedProps && Q === t.memoizedState || (e.flags |= 1024), o = !1);
    }
    return h = o, Qu(t, e), o = (e.flags & 128) !== 0, h || o ? (h = e.stateNode, a = o && typeof a.getDerivedStateFromError != "function" ? null : h.render(), e.flags |= 1, t !== null && o ? (e.child = ao(
      e,
      t.child,
      null,
      f
    ), e.child = ao(
      e,
      null,
      a,
      f
    )) : cn(t, e, a, f), e.memoizedState = h.state, t = e.child) : t = ya(
      t,
      e,
      f
    ), t;
  }
  function Vm(t, e, a, o) {
    return ha(), e.flags |= 256, cn(t, e, a, o), e.child;
  }
  var vd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _d(t) {
    return { baseLanes: t, cachePool: Dp() };
  }
  function bd(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= In), t;
  }
  function Xm(t, e, a) {
    var o = e.pendingProps, f = !1, h = (e.flags & 128) !== 0, _;
    if ((_ = h) || (_ = t !== null && t.memoizedState === null ? !1 : (Pe.current & 2) !== 0), _ && (f = !0, e.flags &= -129), _ = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (qt) {
        if (f ? tr(e) : er(), (t = Jt) ? (t = ny(
          t,
          On
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: K !== null ? { id: ut, overflow: St } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Is(t), a.return = e, e.child = a, Wt = e, Jt = null)) : t = null, t === null) throw Zi(e);
        return nh(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      var C = o.children;
      return o = o.fallback, f ? (er(), f = e.mode, C = Fu(
        { mode: "hidden", children: C },
        f
      ), o = da(
        o,
        f,
        a,
        null
      ), C.return = e, o.return = e, C.sibling = o, e.child = C, o = e.child, o.memoizedState = _d(a), o.childLanes = bd(
        t,
        _,
        a
      ), e.memoizedState = vd, sl(null, o)) : (tr(e), Sd(e, C));
    }
    var N = t.memoizedState;
    if (N !== null && (C = N.dehydrated, C !== null)) {
      if (h)
        e.flags & 256 ? (tr(e), e.flags &= -257, e = xd(
          t,
          e,
          a
        )) : e.memoizedState !== null ? (er(), e.child = t.child, e.flags |= 128, e = null) : (er(), C = o.fallback, f = e.mode, o = Fu(
          { mode: "visible", children: o.children },
          f
        ), C = da(
          C,
          f,
          a,
          null
        ), C.flags |= 2, o.return = e, C.return = e, o.sibling = C, e.child = o, ao(
          e,
          t.child,
          null,
          a
        ), o = e.child, o.memoizedState = _d(a), o.childLanes = bd(
          t,
          _,
          a
        ), e.memoizedState = vd, e = sl(null, o));
      else if (tr(e), nh(C)) {
        if (_ = C.nextSibling && C.nextSibling.dataset, _) var X = _.dgst;
        _ = X, o = Error(u(419)), o.stack = "", o.digest = _, Wr({ value: o, source: null, stack: null }), e = xd(
          t,
          e,
          a
        );
      } else if (Ie || Zo(t, e, a, !1), _ = (a & t.childLanes) !== 0, Ie || _) {
        if (_ = ge, _ !== null && (o = ru(_, a), o !== 0 && o !== N.retryLane))
          throw N.retryLane = o, ri(t, o), Dn(_, t, o), gd;
        eh(C) || oc(), e = xd(
          t,
          e,
          a
        );
      } else
        eh(C) ? (e.flags |= 192, e.child = t.child, e = null) : (t = N.treeContext, Jt = li(
          C.nextSibling
        ), Wt = e, qt = !0, Hi = null, On = !1, t !== null && xn(e, t), e = Sd(
          e,
          o.children
        ), e.flags |= 4096);
      return e;
    }
    return f ? (er(), C = o.fallback, f = e.mode, N = t.child, X = N.sibling, o = oi(N, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = N.subtreeFlags & 65011712, X !== null ? C = oi(
      X,
      C
    ) : (C = da(
      C,
      f,
      a,
      null
    ), C.flags |= 2), C.return = e, o.return = e, o.sibling = C, e.child = o, sl(null, o), o = e.child, C = t.child.memoizedState, C === null ? C = _d(a) : (f = C.cachePool, f !== null ? (N = Ge._currentValue, f = f.parent !== N ? { parent: N, pool: N } : f) : f = Dp(), C = {
      baseLanes: C.baseLanes | a,
      cachePool: f
    }), o.memoizedState = C, o.childLanes = bd(
      t,
      _,
      a
    ), e.memoizedState = vd, sl(t.child, o)) : (tr(e), a = t.child, t = a.sibling, a = oi(a, {
      mode: "visible",
      children: o.children
    }), a.return = e, a.sibling = null, t !== null && (_ = e.deletions, _ === null ? (e.deletions = [t], e.flags |= 16) : _.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function Sd(t, e) {
    return e = Fu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Fu(t, e) {
    return t = gn(22, t, null, e), t.lanes = 0, t;
  }
  function xd(t, e, a) {
    return ao(e, t.child, null, a), t = Sd(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Km(t, e, a) {
    t.lanes |= e;
    var o = t.alternate;
    o !== null && (o.lanes |= e), Pf(t.return, e, a);
  }
  function Ed(t, e, a, o, f, h) {
    var _ = t.memoizedState;
    _ === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: a,
      tailMode: f,
      treeForkCount: h
    } : (_.isBackwards = e, _.rendering = null, _.renderingStartTime = 0, _.last = o, _.tail = a, _.tailMode = f, _.treeForkCount = h);
  }
  function Qm(t, e, a) {
    var o = e.pendingProps, f = o.revealOrder, h = o.tail;
    o = o.children;
    var _ = Pe.current, C = (_ & 2) !== 0;
    if (C ? (_ = _ & 1 | 2, e.flags |= 128) : _ &= 1, $(Pe, _), cn(t, e, o, a), o = qt ? E : 0, !C && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Km(t, a, e);
        else if (t.tag === 19)
          Km(t, a, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (f) {
      case "forwards":
        for (a = e.child, f = null; a !== null; )
          t = a.alternate, t !== null && Hu(t) === null && (f = a), a = a.sibling;
        a = f, a === null ? (f = e.child, e.child = null) : (f = a.sibling, a.sibling = null), Ed(
          e,
          !1,
          f,
          a,
          h,
          o
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, f = e.child, e.child = null; f !== null; ) {
          if (t = f.alternate, t !== null && Hu(t) === null) {
            e.child = f;
            break;
          }
          t = f.sibling, f.sibling = a, a = f, f = t;
        }
        Ed(
          e,
          !0,
          a,
          null,
          h,
          o
        );
        break;
      case "together":
        Ed(
          e,
          !1,
          null,
          null,
          void 0,
          o
        );
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function ya(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), ar |= e.lanes, (a & e.childLanes) === 0)
      if (t !== null) {
        if (Zo(
          t,
          e,
          a,
          !1
        ), (a & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(u(153));
    if (e.child !== null) {
      for (t = e.child, a = oi(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = oi(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function Td(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ou(t)));
  }
  function k0(t, e, a) {
    switch (e.tag) {
      case 3:
        Ot(e, e.stateNode.containerInfo), Qa(e, Ge, t.memoizedState.cache), ha();
        break;
      case 27:
      case 5:
        jt(e);
        break;
      case 4:
        Ot(e, e.stateNode.containerInfo);
        break;
      case 10:
        Qa(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Kf(e), null;
        break;
      case 13:
        var o = e.memoizedState;
        if (o !== null)
          return o.dehydrated !== null ? (tr(e), e.flags |= 128, null) : (a & e.child.childLanes) !== 0 ? Xm(t, e, a) : (tr(e), t = ya(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        tr(e);
        break;
      case 19:
        var f = (t.flags & 128) !== 0;
        if (o = (a & e.childLanes) !== 0, o || (Zo(
          t,
          e,
          a,
          !1
        ), o = (a & e.childLanes) !== 0), f) {
          if (o)
            return Qm(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (f = e.memoizedState, f !== null && (f.rendering = null, f.tail = null, f.lastEffect = null), $(Pe, Pe.current), o) break;
        return null;
      case 22:
        return e.lanes = 0, $m(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        Qa(e, Ge, t.memoizedState.cache);
    }
    return ya(t, e, a);
  }
  function Fm(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ie = !0;
      else {
        if (!Td(t, a) && (e.flags & 128) === 0)
          return Ie = !1, k0(
            t,
            e,
            a
          );
        Ie = (t.flags & 131072) !== 0;
      }
    else
      Ie = !1, qt && (e.flags & 1048576) !== 0 && Ut(e, E, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var o = e.pendingProps;
          if (t = no(e.elementType), e.type = t, typeof t == "function")
            Po(t) ? (o = oo(t, o), e.tag = 1, e = Im(
              null,
              e,
              t,
              o,
              a
            )) : (e.tag = 0, e = yd(
              null,
              e,
              t,
              o,
              a
            ));
          else {
            if (t != null) {
              var f = t.$$typeof;
              if (f === Y) {
                e.tag = 11, e = Hm(
                  null,
                  e,
                  t,
                  o,
                  a
                );
                break t;
              } else if (f === V) {
                e.tag = 14, e = Zm(
                  null,
                  e,
                  t,
                  o,
                  a
                );
                break t;
              }
            }
            throw e = _t(t) || t, Error(u(306, e, ""));
          }
        }
        return e;
      case 0:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 1:
        return o = e.type, f = oo(
          o,
          e.pendingProps
        ), Im(
          t,
          e,
          o,
          f,
          a
        );
      case 3:
        t: {
          if (Ot(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(u(387));
          o = e.pendingProps;
          var h = e.memoizedState;
          f = h.element, Gf(t, e), nl(e, o, null, a);
          var _ = e.memoizedState;
          if (o = _.cache, Qa(e, Ge, o), o !== h.cache && Uf(
            e,
            [Ge],
            a,
            !0
          ), el(), o = _.element, h.isDehydrated)
            if (h = {
              element: o,
              isDehydrated: !1,
              cache: _.cache
            }, e.updateQueue.baseState = h, e.memoizedState = h, e.flags & 256) {
              e = Vm(
                t,
                e,
                o,
                a
              );
              break t;
            } else if (o !== f) {
              f = r(
                Error(u(424)),
                e
              ), Wr(f), e = Vm(
                t,
                e,
                o,
                a
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Jt = li(t.firstChild), Wt = e, qt = !0, Hi = null, On = !0, a = $p(
                e,
                null,
                o,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (ha(), o === f) {
              e = ya(
                t,
                e,
                a
              );
              break t;
            }
            cn(t, e, o, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Qu(t, e), t === null ? (a = ly(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : qt || (a = e.type, t = e.pendingProps, o = hc(
          mt.current
        ).createElement(a), o[$e] = e, o[nn] = t, fn(o, a, t), qe(o), e.stateNode = o) : e.memoizedState = ly(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return jt(e), t === null && qt && (o = e.stateNode = ry(
          e.type,
          e.pendingProps,
          mt.current
        ), Wt = e, On = !0, f = Jt, ur(e.type) ? (ih = f, Jt = li(o.firstChild)) : Jt = f), cn(
          t,
          e,
          e.pendingProps.children,
          a
        ), Qu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && qt && ((f = o = Jt) && (o = cb(
          o,
          e.type,
          e.pendingProps,
          On
        ), o !== null ? (e.stateNode = o, Wt = e, Jt = li(o.firstChild), On = !1, f = !0) : f = !1), f || Zi(e)), jt(e), f = e.type, h = e.pendingProps, _ = t !== null ? t.memoizedProps : null, o = h.children, Wd(f, h) ? o = null : _ !== null && Wd(f, _) && (e.flags |= 32), e.memoizedState !== null && (f = Ff(
          t,
          e,
          C0,
          null,
          null,
          a
        ), xl._currentValue = f), Qu(t, e), cn(t, e, o, a), e.child;
      case 6:
        return t === null && qt && ((t = a = Jt) && (a = fb(
          a,
          e.pendingProps,
          On
        ), a !== null ? (e.stateNode = a, Wt = e, Jt = null, t = !0) : t = !1), t || Zi(e)), null;
      case 13:
        return Xm(t, e, a);
      case 4:
        return Ot(
          e,
          e.stateNode.containerInfo
        ), o = e.pendingProps, t === null ? e.child = ao(
          e,
          null,
          o,
          a
        ) : cn(t, e, o, a), e.child;
      case 11:
        return Hm(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return cn(
          t,
          e,
          e.pendingProps,
          a
        ), e.child;
      case 8:
        return cn(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return cn(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return o = e.pendingProps, Qa(e, e.type, o.value), cn(t, e, o.children, a), e.child;
      case 9:
        return f = e.type._context, o = e.pendingProps.children, to(e), f = un(f), o = o(f), e.flags |= 1, cn(t, e, o, a), e.child;
      case 14:
        return Zm(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return jm(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return Qm(t, e, a);
      case 31:
        return B0(t, e, a);
      case 22:
        return $m(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return to(e), o = un(Ge), t === null ? (f = jf(), f === null && (f = ge, h = Hf(), f.pooledCache = h, h.refCount++, h !== null && (f.pooledCacheLanes |= a), f = h), e.memoizedState = { parent: o, cache: f }, qf(e), Qa(e, Ge, f)) : ((t.lanes & a) !== 0 && (Gf(t, e), nl(e, null, null, a), el()), f = t.memoizedState, h = e.memoizedState, f.parent !== o ? (f = { parent: o, cache: o }, e.memoizedState = f, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = f), Qa(e, Ge, o)) : (o = h.cache, Qa(e, Ge, o), o !== f.cache && Uf(
          e,
          [Ge],
          a,
          !0
        ))), cn(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(u(156, e.tag));
  }
  function va(t) {
    t.flags |= 4;
  }
  function Cd(t, e, a, o, f) {
    if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
      if (t.flags |= 16777216, (f & 335544128) === f)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Tg()) t.flags |= 8192;
        else
          throw io = Nu, $f;
    } else t.flags &= -16777217;
  }
  function Wm(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !hy(e))
      if (Tg()) t.flags |= 8192;
      else
        throw io = Nu, $f;
  }
  function Wu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? nu() : 536870912, t.lanes |= e, Wo |= e);
  }
  function ll(t, e) {
    if (!qt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = t.tail;
          for (var o = null; a !== null; )
            a.alternate !== null && (o = a), a = a.sibling;
          o === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : o.sibling = null;
      }
  }
  function Ee(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, o = 0;
    if (e)
      for (var f = t.child; f !== null; )
        a |= f.lanes | f.childLanes, o |= f.subtreeFlags & 65011712, o |= f.flags & 65011712, f.return = t, f = f.sibling;
    else
      for (f = t.child; f !== null; )
        a |= f.lanes | f.childLanes, o |= f.subtreeFlags, o |= f.flags, f.return = t, f = f.sibling;
    return t.subtreeFlags |= o, t.childLanes = a, e;
  }
  function N0(t, e, a) {
    var o = e.pendingProps;
    switch (Le(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ee(e), null;
      case 1:
        return Ee(e), null;
      case 3:
        return a = e.stateNode, o = null, t !== null && (o = t.memoizedState.cache), e.memoizedState.cache !== o && (e.flags |= 2048), pa(Ge), Tt(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (xi(e) ? va(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Ks())), Ee(e), null;
      case 26:
        var f = e.type, h = e.memoizedState;
        return t === null ? (va(e), h !== null ? (Ee(e), Wm(e, h)) : (Ee(e), Cd(
          e,
          f,
          null,
          o,
          a
        ))) : h ? h !== t.memoizedState ? (va(e), Ee(e), Wm(e, h)) : (Ee(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== o && va(e), Ee(e), Cd(
          e,
          f,
          t,
          o,
          a
        )), null;
      case 27:
        if (Zt(e), a = mt.current, f = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== o && va(e);
        else {
          if (!o) {
            if (e.stateNode === null)
              throw Error(u(166));
            return Ee(e), null;
          }
          t = et.current, xi(e) ? Xs(e) : (t = ry(f, o, a), e.stateNode = t, va(e));
        }
        return Ee(e), null;
      case 5:
        if (Zt(e), f = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== o && va(e);
        else {
          if (!o) {
            if (e.stateNode === null)
              throw Error(u(166));
            return Ee(e), null;
          }
          if (h = et.current, xi(e))
            Xs(e);
          else {
            var _ = hc(
              mt.current
            );
            switch (h) {
              case 1:
                h = _.createElementNS(
                  "http://www.w3.org/2000/svg",
                  f
                );
                break;
              case 2:
                h = _.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  f
                );
                break;
              default:
                switch (f) {
                  case "svg":
                    h = _.createElementNS(
                      "http://www.w3.org/2000/svg",
                      f
                    );
                    break;
                  case "math":
                    h = _.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      f
                    );
                    break;
                  case "script":
                    h = _.createElement("div"), h.innerHTML = "<script><\/script>", h = h.removeChild(
                      h.firstChild
                    );
                    break;
                  case "select":
                    h = typeof o.is == "string" ? _.createElement("select", {
                      is: o.is
                    }) : _.createElement("select"), o.multiple ? h.multiple = !0 : o.size && (h.size = o.size);
                    break;
                  default:
                    h = typeof o.is == "string" ? _.createElement(f, { is: o.is }) : _.createElement(f);
                }
            }
            h[$e] = e, h[nn] = o;
            t: for (_ = e.child; _ !== null; ) {
              if (_.tag === 5 || _.tag === 6)
                h.appendChild(_.stateNode);
              else if (_.tag !== 4 && _.tag !== 27 && _.child !== null) {
                _.child.return = _, _ = _.child;
                continue;
              }
              if (_ === e) break t;
              for (; _.sibling === null; ) {
                if (_.return === null || _.return === e)
                  break t;
                _ = _.return;
              }
              _.sibling.return = _.return, _ = _.sibling;
            }
            e.stateNode = h;
            t: switch (fn(h, f, o), f) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                o = !!o.autoFocus;
                break t;
              case "img":
                o = !0;
                break t;
              default:
                o = !1;
            }
            o && va(e);
          }
        }
        return Ee(e), Cd(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== o && va(e);
        else {
          if (typeof o != "string" && e.stateNode === null)
            throw Error(u(166));
          if (t = mt.current, xi(e)) {
            if (t = e.stateNode, a = e.memoizedProps, o = null, f = Wt, f !== null)
              switch (f.tag) {
                case 27:
                case 5:
                  o = f.memoizedProps;
              }
            t[$e] = e, t = !!(t.nodeValue === a || o !== null && o.suppressHydrationWarning === !0 || Xg(t.nodeValue, a)), t || Zi(e, !0);
          } else
            t = hc(t).createTextNode(
              o
            ), t[$e] = e, e.stateNode = t;
        }
        return Ee(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (o = xi(e), a !== null) {
            if (t === null) {
              if (!o) throw Error(u(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(u(557));
              t[$e] = e;
            } else
              ha(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ee(e), t = !1;
          } else
            a = Ks(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (Gn(e), e) : (Gn(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Ee(e), null;
      case 13:
        if (o = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (f = xi(e), o !== null && o.dehydrated !== null) {
            if (t === null) {
              if (!f) throw Error(u(318));
              if (f = e.memoizedState, f = f !== null ? f.dehydrated : null, !f) throw Error(u(317));
              f[$e] = e;
            } else
              ha(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ee(e), f = !1;
          } else
            f = Ks(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = f), f = !0;
          if (!f)
            return e.flags & 256 ? (Gn(e), e) : (Gn(e), null);
        }
        return Gn(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = o !== null, t = t !== null && t.memoizedState !== null, a && (o = e.child, f = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (f = o.alternate.memoizedState.cachePool.pool), h = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (h = o.memoizedState.cachePool.pool), h !== f && (o.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Wu(e, e.updateQueue), Ee(e), null);
      case 4:
        return Tt(), t === null && Vd(e.stateNode.containerInfo), Ee(e), null;
      case 10:
        return pa(e.type), Ee(e), null;
      case 19:
        if (F(Pe), o = e.memoizedState, o === null) return Ee(e), null;
        if (f = (e.flags & 128) !== 0, h = o.rendering, h === null)
          if (f) ll(o, !1);
          else {
            if (ke !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (h = Hu(t), h !== null) {
                  for (e.flags |= 128, ll(o, !1), t = h.updateQueue, e.updateQueue = t, Wu(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    Ys(a, t), a = a.sibling;
                  return $(
                    Pe,
                    Pe.current & 1 | 2
                  ), qt && Mt(e, o.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            o.tail !== null && Je() > ic && (e.flags |= 128, f = !0, ll(o, !1), e.lanes = 4194304);
          }
        else {
          if (!f)
            if (t = Hu(h), t !== null) {
              if (e.flags |= 128, f = !0, t = t.updateQueue, e.updateQueue = t, Wu(e, t), ll(o, !0), o.tail === null && o.tailMode === "hidden" && !h.alternate && !qt)
                return Ee(e), null;
            } else
              2 * Je() - o.renderingStartTime > ic && a !== 536870912 && (e.flags |= 128, f = !0, ll(o, !1), e.lanes = 4194304);
          o.isBackwards ? (h.sibling = e.child, e.child = h) : (t = o.last, t !== null ? t.sibling = h : e.child = h, o.last = h);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Je(), t.sibling = null, a = Pe.current, $(
          Pe,
          f ? a & 1 | 2 : a & 1
        ), qt && Mt(e, o.treeForkCount), t) : (Ee(e), null);
      case 22:
      case 23:
        return Gn(e), Xf(), o = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== o && (e.flags |= 8192) : o && (e.flags |= 8192), o ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (Ee(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ee(e), a = e.updateQueue, a !== null && Wu(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), o = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), o !== a && (e.flags |= 2048), t !== null && F(eo), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), pa(Ge), Ee(e), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, e.tag));
  }
  function D0(t, e) {
    switch (Le(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return pa(Ge), Tt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Zt(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Gn(e), e.alternate === null)
            throw Error(u(340));
          ha();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Gn(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(u(340));
          ha();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return F(Pe), null;
      case 4:
        return Tt(), null;
      case 10:
        return pa(e.type), null;
      case 22:
      case 23:
        return Gn(e), Xf(), t !== null && F(eo), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return pa(Ge), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Jm(t, e) {
    switch (Le(e), e.tag) {
      case 3:
        pa(Ge), Tt();
        break;
      case 26:
      case 27:
      case 5:
        Zt(e);
        break;
      case 4:
        Tt();
        break;
      case 31:
        e.memoizedState !== null && Gn(e);
        break;
      case 13:
        Gn(e);
        break;
      case 19:
        F(Pe);
        break;
      case 10:
        pa(e.type);
        break;
      case 22:
      case 23:
        Gn(e), Xf(), t !== null && F(eo);
        break;
      case 24:
        pa(Ge);
    }
  }
  function ul(t, e) {
    try {
      var a = e.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var f = o.next;
        a = f;
        do {
          if ((a.tag & t) === t) {
            o = void 0;
            var h = a.create, _ = a.inst;
            o = h(), _.destroy = o;
          }
          a = a.next;
        } while (a !== f);
      }
    } catch (C) {
      ue(e, e.return, C);
    }
  }
  function nr(t, e, a) {
    try {
      var o = e.updateQueue, f = o !== null ? o.lastEffect : null;
      if (f !== null) {
        var h = f.next;
        o = h;
        do {
          if ((o.tag & t) === t) {
            var _ = o.inst, C = _.destroy;
            if (C !== void 0) {
              _.destroy = void 0, f = e;
              var N = a, X = C;
              try {
                X();
              } catch (rt) {
                ue(
                  f,
                  N,
                  rt
                );
              }
            }
          }
          o = o.next;
        } while (o !== h);
      }
    } catch (rt) {
      ue(e, e.return, rt);
    }
  }
  function tg(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        Gp(e, a);
      } catch (o) {
        ue(t, t.return, o);
      }
    }
  }
  function eg(t, e, a) {
    a.props = oo(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (o) {
      ue(t, e, o);
    }
  }
  function cl(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var o = t.stateNode;
            break;
          case 30:
            o = t.stateNode;
            break;
          default:
            o = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(o) : a.current = o;
      }
    } catch (f) {
      ue(t, e, f);
    }
  }
  function $i(t, e) {
    var a = t.ref, o = t.refCleanup;
    if (a !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (f) {
          ue(t, e, f);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (f) {
          ue(t, e, f);
        }
      else a.current = null;
  }
  function ng(t) {
    var e = t.type, a = t.memoizedProps, o = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && o.focus();
          break t;
        case "img":
          a.src ? o.src = a.src : a.srcSet && (o.srcset = a.srcSet);
      }
    } catch (f) {
      ue(t, t.return, f);
    }
  }
  function wd(t, e, a) {
    try {
      var o = t.stateNode;
      ab(o, t.type, a, e), o[nn] = e;
    } catch (f) {
      ue(t, t.return, f);
    }
  }
  function ig(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ur(t.type) || t.tag === 4;
  }
  function Md(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || ig(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ur(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rd(t, e, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      t = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(t), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = Mn));
    else if (o !== 4 && (o === 27 && ur(t.type) && (a = t.stateNode, e = null), t = t.child, t !== null))
      for (Rd(t, e, a), t = t.sibling; t !== null; )
        Rd(t, e, a), t = t.sibling;
  }
  function Ju(t, e, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);
    else if (o !== 4 && (o === 27 && ur(t.type) && (a = t.stateNode), t = t.child, t !== null))
      for (Ju(t, e, a), t = t.sibling; t !== null; )
        Ju(t, e, a), t = t.sibling;
  }
  function ag(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var o = t.type, f = e.attributes; f.length; )
        e.removeAttributeNode(f[0]);
      fn(e, o, a), e[$e] = t, e[nn] = a;
    } catch (h) {
      ue(t, t.return, h);
    }
  }
  var _a = !1, Ve = !1, zd = !1, rg = typeof WeakSet == "function" ? WeakSet : Set, on = null;
  function P0(t, e) {
    if (t = t.containerInfo, Qd = bc, t = Gr(t), ki(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var o = a.getSelection && a.getSelection();
          if (o && o.rangeCount !== 0) {
            a = o.anchorNode;
            var f = o.anchorOffset, h = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, h.nodeType;
            } catch {
              a = null;
              break t;
            }
            var _ = 0, C = -1, N = -1, X = 0, rt = 0, ct = t, Q = null;
            e: for (; ; ) {
              for (var it; ct !== a || f !== 0 && ct.nodeType !== 3 || (C = _ + f), ct !== h || o !== 0 && ct.nodeType !== 3 || (N = _ + o), ct.nodeType === 3 && (_ += ct.nodeValue.length), (it = ct.firstChild) !== null; )
                Q = ct, ct = it;
              for (; ; ) {
                if (ct === t) break e;
                if (Q === a && ++X === f && (C = _), Q === h && ++rt === o && (N = _), (it = ct.nextSibling) !== null) break;
                ct = Q, Q = ct.parentNode;
              }
              ct = it;
            }
            a = C === -1 || N === -1 ? null : { start: C, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Fd = { focusedElem: t, selectionRange: a }, bc = !1, on = e; on !== null; )
      if (e = on, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null)
        t.return = e, on = t;
      else
        for (; on !== null; ) {
          switch (e = on, h = e.alternate, t = e.flags, e.tag) {
            case 0:
              if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
                for (a = 0; a < t.length; a++)
                  f = t[a], f.ref.impl = f.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && h !== null) {
                t = void 0, a = e, f = h.memoizedProps, h = h.memoizedState, o = a.stateNode;
                try {
                  var xt = oo(
                    a.type,
                    f
                  );
                  t = o.getSnapshotBeforeUpdate(
                    xt,
                    h
                  ), o.__reactInternalSnapshotBeforeUpdate = t;
                } catch (At) {
                  ue(
                    a,
                    a.return,
                    At
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = e.stateNode.containerInfo, a = t.nodeType, a === 9)
                  th(t);
                else if (a === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      th(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(u(163));
          }
          if (t = e.sibling, t !== null) {
            t.return = e.return, on = t;
            break;
          }
          on = e.return;
        }
  }
  function og(t, e, a) {
    var o = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Sa(t, a), o & 4 && ul(5, a);
        break;
      case 1:
        if (Sa(t, a), o & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (_) {
              ue(a, a.return, _);
            }
          else {
            var f = oo(
              a.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                f,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (_) {
              ue(
                a,
                a.return,
                _
              );
            }
          }
        o & 64 && tg(a), o & 512 && cl(a, a.return);
        break;
      case 3:
        if (Sa(t, a), o & 64 && (t = a.updateQueue, t !== null)) {
          if (e = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            Gp(t, e);
          } catch (_) {
            ue(a, a.return, _);
          }
        }
        break;
      case 27:
        e === null && o & 4 && ag(a);
      case 26:
      case 5:
        Sa(t, a), e === null && o & 4 && ng(a), o & 512 && cl(a, a.return);
        break;
      case 12:
        Sa(t, a);
        break;
      case 31:
        Sa(t, a), o & 4 && ug(t, a);
        break;
      case 13:
        Sa(t, a), o & 4 && cg(t, a), o & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = I0.bind(
          null,
          a
        ), db(t, a))));
        break;
      case 22:
        if (o = a.memoizedState !== null || _a, !o) {
          e = e !== null && e.memoizedState !== null || Ve, f = _a;
          var h = Ve;
          _a = o, (Ve = e) && !h ? xa(
            t,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Sa(t, a), _a = f, Ve = h;
        }
        break;
      case 30:
        break;
      default:
        Sa(t, a);
    }
  }
  function sg(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, sg(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ms(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var we = null, Ln = !1;
  function ba(t, e, a) {
    for (a = a.child; a !== null; )
      lg(t, e, a), a = a.sibling;
  }
  function lg(t, e, a) {
    if (sn && typeof sn.onCommitFiberUnmount == "function")
      try {
        sn.onCommitFiberUnmount(en, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Ve || $i(a, e), ba(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Ve || $i(a, e);
        var o = we, f = Ln;
        ur(a.type) && (we = a.stateNode, Ln = !1), ba(
          t,
          e,
          a
        ), _l(a.stateNode), we = o, Ln = f;
        break;
      case 5:
        Ve || $i(a, e);
      case 6:
        if (o = we, f = Ln, we = null, ba(
          t,
          e,
          a
        ), we = o, Ln = f, we !== null)
          if (Ln)
            try {
              (we.nodeType === 9 ? we.body : we.nodeName === "HTML" ? we.ownerDocument.body : we).removeChild(a.stateNode);
            } catch (h) {
              ue(
                a,
                e,
                h
              );
            }
          else
            try {
              we.removeChild(a.stateNode);
            } catch (h) {
              ue(
                a,
                e,
                h
              );
            }
        break;
      case 18:
        we !== null && (Ln ? (t = we, ty(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), os(t)) : ty(we, a.stateNode));
        break;
      case 4:
        o = we, f = Ln, we = a.stateNode.containerInfo, Ln = !0, ba(
          t,
          e,
          a
        ), we = o, Ln = f;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        nr(2, a, e), Ve || nr(4, a, e), ba(
          t,
          e,
          a
        );
        break;
      case 1:
        Ve || ($i(a, e), o = a.stateNode, typeof o.componentWillUnmount == "function" && eg(
          a,
          e,
          o
        )), ba(
          t,
          e,
          a
        );
        break;
      case 21:
        ba(
          t,
          e,
          a
        );
        break;
      case 22:
        Ve = (o = Ve) || a.memoizedState !== null, ba(
          t,
          e,
          a
        ), Ve = o;
        break;
      default:
        ba(
          t,
          e,
          a
        );
    }
  }
  function ug(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        os(t);
      } catch (a) {
        ue(e, e.return, a);
      }
    }
  }
  function cg(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        os(t);
      } catch (a) {
        ue(e, e.return, a);
      }
  }
  function U0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new rg()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new rg()), e;
      default:
        throw Error(u(435, t.tag));
    }
  }
  function tc(t, e) {
    var a = U0(t);
    e.forEach(function(o) {
      if (!a.has(o)) {
        a.add(o);
        var f = V0.bind(null, t, o);
        o.then(f, f);
      }
    });
  }
  function Bn(t, e) {
    var a = e.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var f = a[o], h = t, _ = e, C = _;
        t: for (; C !== null; ) {
          switch (C.tag) {
            case 27:
              if (ur(C.type)) {
                we = C.stateNode, Ln = !1;
                break t;
              }
              break;
            case 5:
              we = C.stateNode, Ln = !1;
              break t;
            case 3:
            case 4:
              we = C.stateNode.containerInfo, Ln = !0;
              break t;
          }
          C = C.return;
        }
        if (we === null) throw Error(u(160));
        lg(h, _, f), we = null, Ln = !1, h = f.alternate, h !== null && (h.return = null), f.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        fg(e, t), e = e.sibling;
  }
  var Ti = null;
  function fg(t, e) {
    var a = t.alternate, o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Bn(e, t), kn(t), o & 4 && (nr(3, t, t.return), ul(3, t), nr(5, t, t.return));
        break;
      case 1:
        Bn(e, t), kn(t), o & 512 && (Ve || a === null || $i(a, a.return)), o & 64 && _a && (t = t.updateQueue, t !== null && (o = t.callbacks, o !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? o : a.concat(o))));
        break;
      case 26:
        var f = Ti;
        if (Bn(e, t), kn(t), o & 512 && (Ve || a === null || $i(a, a.return)), o & 4) {
          var h = a !== null ? a.memoizedState : null;
          if (o = t.memoizedState, a === null)
            if (o === null)
              if (t.stateNode === null) {
                t: {
                  o = t.type, a = t.memoizedProps, f = f.ownerDocument || f;
                  e: switch (o) {
                    case "title":
                      h = f.getElementsByTagName("title")[0], (!h || h[Rr] || h[$e] || h.namespaceURI === "http://www.w3.org/2000/svg" || h.hasAttribute("itemprop")) && (h = f.createElement(o), f.head.insertBefore(
                        h,
                        f.querySelector("head > title")
                      )), fn(h, o, a), h[$e] = t, qe(h), o = h;
                      break t;
                    case "link":
                      var _ = fy(
                        "link",
                        "href",
                        f
                      ).get(o + (a.href || ""));
                      if (_) {
                        for (var C = 0; C < _.length; C++)
                          if (h = _[C], h.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && h.getAttribute("rel") === (a.rel == null ? null : a.rel) && h.getAttribute("title") === (a.title == null ? null : a.title) && h.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            _.splice(C, 1);
                            break e;
                          }
                      }
                      h = f.createElement(o), fn(h, o, a), f.head.appendChild(h);
                      break;
                    case "meta":
                      if (_ = fy(
                        "meta",
                        "content",
                        f
                      ).get(o + (a.content || ""))) {
                        for (C = 0; C < _.length; C++)
                          if (h = _[C], h.getAttribute("content") === (a.content == null ? null : "" + a.content) && h.getAttribute("name") === (a.name == null ? null : a.name) && h.getAttribute("property") === (a.property == null ? null : a.property) && h.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && h.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            _.splice(C, 1);
                            break e;
                          }
                      }
                      h = f.createElement(o), fn(h, o, a), f.head.appendChild(h);
                      break;
                    default:
                      throw Error(u(468, o));
                  }
                  h[$e] = t, qe(h), o = h;
                }
                t.stateNode = o;
              } else
                dy(
                  f,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = cy(
                f,
                o,
                t.memoizedProps
              );
          else
            h !== o ? (h === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : h.count--, o === null ? dy(
              f,
              t.type,
              t.stateNode
            ) : cy(
              f,
              o,
              t.memoizedProps
            )) : o === null && t.stateNode !== null && wd(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Bn(e, t), kn(t), o & 512 && (Ve || a === null || $i(a, a.return)), a !== null && o & 4 && wd(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Bn(e, t), kn(t), o & 512 && (Ve || a === null || $i(a, a.return)), t.flags & 32) {
          f = t.stateNode;
          try {
            Jn(f, "");
          } catch (xt) {
            ue(t, t.return, xt);
          }
        }
        o & 4 && t.stateNode != null && (f = t.memoizedProps, wd(
          t,
          f,
          a !== null ? a.memoizedProps : f
        )), o & 1024 && (zd = !0);
        break;
      case 6:
        if (Bn(e, t), kn(t), o & 4) {
          if (t.stateNode === null)
            throw Error(u(162));
          o = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = o;
          } catch (xt) {
            ue(t, t.return, xt);
          }
        }
        break;
      case 3:
        if (gc = null, f = Ti, Ti = pc(e.containerInfo), Bn(e, t), Ti = f, kn(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            os(e.containerInfo);
          } catch (xt) {
            ue(t, t.return, xt);
          }
        zd && (zd = !1, dg(t));
        break;
      case 4:
        o = Ti, Ti = pc(
          t.stateNode.containerInfo
        ), Bn(e, t), kn(t), Ti = o;
        break;
      case 12:
        Bn(e, t), kn(t);
        break;
      case 31:
        Bn(e, t), kn(t), o & 4 && (o = t.updateQueue, o !== null && (t.updateQueue = null, tc(t, o)));
        break;
      case 13:
        Bn(e, t), kn(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (nc = Je()), o & 4 && (o = t.updateQueue, o !== null && (t.updateQueue = null, tc(t, o)));
        break;
      case 22:
        f = t.memoizedState !== null;
        var N = a !== null && a.memoizedState !== null, X = _a, rt = Ve;
        if (_a = X || f, Ve = rt || N, Bn(e, t), Ve = rt, _a = X, kn(t), o & 8192)
          t: for (e = t.stateNode, e._visibility = f ? e._visibility & -2 : e._visibility | 1, f && (a === null || N || _a || Ve || so(t)), a = null, e = t; ; ) {
            if (e.tag === 5 || e.tag === 26) {
              if (a === null) {
                N = a = e;
                try {
                  if (h = N.stateNode, f)
                    _ = h.style, typeof _.setProperty == "function" ? _.setProperty("display", "none", "important") : _.display = "none";
                  else {
                    C = N.stateNode;
                    var ct = N.memoizedProps.style, Q = ct != null && ct.hasOwnProperty("display") ? ct.display : null;
                    C.style.display = Q == null || typeof Q == "boolean" ? "" : ("" + Q).trim();
                  }
                } catch (xt) {
                  ue(N, N.return, xt);
                }
              }
            } else if (e.tag === 6) {
              if (a === null) {
                N = e;
                try {
                  N.stateNode.nodeValue = f ? "" : N.memoizedProps;
                } catch (xt) {
                  ue(N, N.return, xt);
                }
              }
            } else if (e.tag === 18) {
              if (a === null) {
                N = e;
                try {
                  var it = N.stateNode;
                  f ? ey(it, !0) : ey(N.stateNode, !1);
                } catch (xt) {
                  ue(N, N.return, xt);
                }
              }
            } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
              e.child.return = e, e = e.child;
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              a === e && (a = null), e = e.return;
            }
            a === e && (a = null), e.sibling.return = e.return, e = e.sibling;
          }
        o & 4 && (o = t.updateQueue, o !== null && (a = o.retryQueue, a !== null && (o.retryQueue = null, tc(t, a))));
        break;
      case 19:
        Bn(e, t), kn(t), o & 4 && (o = t.updateQueue, o !== null && (t.updateQueue = null, tc(t, o)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Bn(e, t), kn(t);
    }
  }
  function kn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, o = t.return; o !== null; ) {
          if (ig(o)) {
            a = o;
            break;
          }
          o = o.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var f = a.stateNode, h = Md(t);
            Ju(t, h, f);
            break;
          case 5:
            var _ = a.stateNode;
            a.flags & 32 && (Jn(_, ""), a.flags &= -33);
            var C = Md(t);
            Ju(t, C, _);
            break;
          case 3:
          case 4:
            var N = a.stateNode.containerInfo, X = Md(t);
            Rd(
              t,
              X,
              N
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (rt) {
        ue(t, t.return, rt);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function dg(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        dg(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
      }
  }
  function Sa(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        og(t, e.alternate, e), e = e.sibling;
  }
  function so(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          nr(4, e, e.return), so(e);
          break;
        case 1:
          $i(e, e.return);
          var a = e.stateNode;
          typeof a.componentWillUnmount == "function" && eg(
            e,
            e.return,
            a
          ), so(e);
          break;
        case 27:
          _l(e.stateNode);
        case 26:
        case 5:
          $i(e, e.return), so(e);
          break;
        case 22:
          e.memoizedState === null && so(e);
          break;
        case 30:
          so(e);
          break;
        default:
          so(e);
      }
      t = t.sibling;
    }
  }
  function xa(t, e, a) {
    for (a = a && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var o = e.alternate, f = t, h = e, _ = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          xa(
            f,
            h,
            a
          ), ul(4, h);
          break;
        case 1:
          if (xa(
            f,
            h,
            a
          ), o = h, f = o.stateNode, typeof f.componentDidMount == "function")
            try {
              f.componentDidMount();
            } catch (X) {
              ue(o, o.return, X);
            }
          if (o = h, f = o.updateQueue, f !== null) {
            var C = o.stateNode;
            try {
              var N = f.shared.hiddenCallbacks;
              if (N !== null)
                for (f.shared.hiddenCallbacks = null, f = 0; f < N.length; f++)
                  qp(N[f], C);
            } catch (X) {
              ue(o, o.return, X);
            }
          }
          a && _ & 64 && tg(h), cl(h, h.return);
          break;
        case 27:
          ag(h);
        case 26:
        case 5:
          xa(
            f,
            h,
            a
          ), a && o === null && _ & 4 && ng(h), cl(h, h.return);
          break;
        case 12:
          xa(
            f,
            h,
            a
          );
          break;
        case 31:
          xa(
            f,
            h,
            a
          ), a && _ & 4 && ug(f, h);
          break;
        case 13:
          xa(
            f,
            h,
            a
          ), a && _ & 4 && cg(f, h);
          break;
        case 22:
          h.memoizedState === null && xa(
            f,
            h,
            a
          ), cl(h, h.return);
          break;
        case 30:
          break;
        default:
          xa(
            f,
            h,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Ad(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Qs(a));
  }
  function Od(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Qs(t));
  }
  function Ci(t, e, a, o) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        hg(
          t,
          e,
          a,
          o
        ), e = e.sibling;
  }
  function hg(t, e, a, o) {
    var f = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ci(
          t,
          e,
          a,
          o
        ), f & 2048 && ul(9, e);
        break;
      case 1:
        Ci(
          t,
          e,
          a,
          o
        );
        break;
      case 3:
        Ci(
          t,
          e,
          a,
          o
        ), f & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Qs(t)));
        break;
      case 12:
        if (f & 2048) {
          Ci(
            t,
            e,
            a,
            o
          ), t = e.stateNode;
          try {
            var h = e.memoizedProps, _ = h.id, C = h.onPostCommit;
            typeof C == "function" && C(
              _,
              e.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (N) {
            ue(e, e.return, N);
          }
        } else
          Ci(
            t,
            e,
            a,
            o
          );
        break;
      case 31:
        Ci(
          t,
          e,
          a,
          o
        );
        break;
      case 13:
        Ci(
          t,
          e,
          a,
          o
        );
        break;
      case 23:
        break;
      case 22:
        h = e.stateNode, _ = e.alternate, e.memoizedState !== null ? h._visibility & 2 ? Ci(
          t,
          e,
          a,
          o
        ) : fl(t, e) : h._visibility & 2 ? Ci(
          t,
          e,
          a,
          o
        ) : (h._visibility |= 2, Ko(
          t,
          e,
          a,
          o,
          (e.subtreeFlags & 10256) !== 0 || !1
        )), f & 2048 && Ad(_, e);
        break;
      case 24:
        Ci(
          t,
          e,
          a,
          o
        ), f & 2048 && Od(e.alternate, e);
        break;
      default:
        Ci(
          t,
          e,
          a,
          o
        );
    }
  }
  function Ko(t, e, a, o, f) {
    for (f = f && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var h = t, _ = e, C = a, N = o, X = _.flags;
      switch (_.tag) {
        case 0:
        case 11:
        case 15:
          Ko(
            h,
            _,
            C,
            N,
            f
          ), ul(8, _);
          break;
        case 23:
          break;
        case 22:
          var rt = _.stateNode;
          _.memoizedState !== null ? rt._visibility & 2 ? Ko(
            h,
            _,
            C,
            N,
            f
          ) : fl(
            h,
            _
          ) : (rt._visibility |= 2, Ko(
            h,
            _,
            C,
            N,
            f
          )), f && X & 2048 && Ad(
            _.alternate,
            _
          );
          break;
        case 24:
          Ko(
            h,
            _,
            C,
            N,
            f
          ), f && X & 2048 && Od(_.alternate, _);
          break;
        default:
          Ko(
            h,
            _,
            C,
            N,
            f
          );
      }
      e = e.sibling;
    }
  }
  function fl(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t, o = e, f = o.flags;
        switch (o.tag) {
          case 22:
            fl(a, o), f & 2048 && Ad(
              o.alternate,
              o
            );
            break;
          case 24:
            fl(a, o), f & 2048 && Od(o.alternate, o);
            break;
          default:
            fl(a, o);
        }
        e = e.sibling;
      }
  }
  var dl = 8192;
  function Qo(t, e, a) {
    if (t.subtreeFlags & dl)
      for (t = t.child; t !== null; )
        pg(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function pg(t, e, a) {
    switch (t.tag) {
      case 26:
        Qo(
          t,
          e,
          a
        ), t.flags & dl && t.memoizedState !== null && Tb(
          a,
          Ti,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Qo(
          t,
          e,
          a
        );
        break;
      case 3:
      case 4:
        var o = Ti;
        Ti = pc(t.stateNode.containerInfo), Qo(
          t,
          e,
          a
        ), Ti = o;
        break;
      case 22:
        t.memoizedState === null && (o = t.alternate, o !== null && o.memoizedState !== null ? (o = dl, dl = 16777216, Qo(
          t,
          e,
          a
        ), dl = o) : Qo(
          t,
          e,
          a
        ));
        break;
      default:
        Qo(
          t,
          e,
          a
        );
    }
  }
  function mg(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function hl(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var o = e[a];
          on = o, yg(
            o,
            t
          );
        }
      mg(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        gg(t), t = t.sibling;
  }
  function gg(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        hl(t), t.flags & 2048 && nr(9, t, t.return);
        break;
      case 3:
        hl(t);
        break;
      case 12:
        hl(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ec(t)) : hl(t);
        break;
      default:
        hl(t);
    }
  }
  function ec(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var o = e[a];
          on = o, yg(
            o,
            t
          );
        }
      mg(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          nr(8, e, e.return), ec(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, ec(e));
          break;
        default:
          ec(e);
      }
      t = t.sibling;
    }
  }
  function yg(t, e) {
    for (; on !== null; ) {
      var a = on;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          nr(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var o = a.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          Qs(a.memoizedState.cache);
      }
      if (o = a.child, o !== null) o.return = a, on = o;
      else
        t: for (a = t; on !== null; ) {
          o = on;
          var f = o.sibling, h = o.return;
          if (sg(o), o === a) {
            on = null;
            break t;
          }
          if (f !== null) {
            f.return = h, on = f;
            break t;
          }
          on = h;
        }
    }
  }
  var H0 = {
    getCacheForType: function(t) {
      var e = un(Ge), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return un(Ge).controller.signal;
    }
  }, Z0 = typeof WeakMap == "function" ? WeakMap : Map, ne = 0, ge = null, Gt = null, Vt = 0, le = 0, Yn = null, ir = !1, Fo = !1, Ld = !1, Ea = 0, ke = 0, ar = 0, lo = 0, Bd = 0, In = 0, Wo = 0, pl = null, Nn = null, kd = !1, nc = 0, vg = 0, ic = 1 / 0, ac = null, rr = null, We = 0, or = null, Jo = null, Ta = 0, Nd = 0, Dd = null, _g = null, ml = 0, Pd = null;
  function Vn() {
    return (ne & 2) !== 0 && Vt !== 0 ? Vt & -Vt : j.T !== null ? qd() : Cs();
  }
  function bg() {
    if (In === 0)
      if ((Vt & 536870912) === 0 || qt) {
        var t = Cr;
        Cr <<= 1, (Cr & 3932160) === 0 && (Cr = 262144), In = t;
      } else In = 536870912;
    return t = qn.current, t !== null && (t.flags |= 32), In;
  }
  function Dn(t, e, a) {
    (t === ge && (le === 2 || le === 9) || t.cancelPendingCommit !== null) && (ts(t, 0), sr(
      t,
      Vt,
      In,
      !1
    )), ia(t, a), ((ne & 2) === 0 || t !== ge) && (t === ge && ((ne & 2) === 0 && (lo |= a), ke === 4 && sr(
      t,
      Vt,
      In,
      !1
    )), qi(t));
  }
  function Sg(t, e, a) {
    if ((ne & 6) !== 0) throw Error(u(327));
    var o = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Mr(t, e), f = o ? q0(t, e) : Hd(t, e, !0), h = o;
    do {
      if (f === 0) {
        Fo && !o && sr(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, h && !j0(a)) {
          f = Hd(t, e, !1), h = !1;
          continue;
        }
        if (f === 2) {
          if (h = e, t.errorRecoveryDisabledLanes & h)
            var _ = 0;
          else
            _ = t.pendingLanes & -536870913, _ = _ !== 0 ? _ : _ & 536870912 ? 536870912 : 0;
          if (_ !== 0) {
            e = _;
            t: {
              var C = t;
              f = pl;
              var N = C.current.memoizedState.isDehydrated;
              if (N && (ts(C, _).flags |= 256), _ = Hd(
                C,
                _,
                !1
              ), _ !== 2) {
                if (Ld && !N) {
                  C.errorRecoveryDisabledLanes |= h, lo |= h, f = 4;
                  break t;
                }
                h = Nn, Nn = f, h !== null && (Nn === null ? Nn = h : Nn.push.apply(
                  Nn,
                  h
                ));
              }
              f = _;
            }
            if (h = !1, f !== 2) continue;
          }
        }
        if (f === 1) {
          ts(t, 0), sr(t, e, 0, !0);
          break;
        }
        t: {
          switch (o = t, h = f, h) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              sr(
                o,
                e,
                In,
                !ir
              );
              break t;
            case 2:
              Nn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((e & 62914560) === e && (f = nc + 300 - Je(), 10 < f)) {
            if (sr(
              o,
              e,
              In,
              !ir
            ), bo(o, 0, !0) !== 0) break t;
            Ta = e, o.timeoutHandle = Wg(
              xg.bind(
                null,
                o,
                a,
                Nn,
                ac,
                kd,
                e,
                In,
                lo,
                Wo,
                ir,
                h,
                "Throttled",
                -0,
                0
              ),
              f
            );
            break t;
          }
          xg(
            o,
            a,
            Nn,
            ac,
            kd,
            e,
            In,
            lo,
            Wo,
            ir,
            h,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    qi(t);
  }
  function xg(t, e, a, o, f, h, _, C, N, X, rt, ct, Q, it) {
    if (t.timeoutHandle = -1, ct = e.subtreeFlags, ct & 8192 || (ct & 16785408) === 16785408) {
      ct = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Mn
      }, pg(
        e,
        h,
        ct
      );
      var xt = (h & 62914560) === h ? nc - Je() : (h & 4194048) === h ? vg - Je() : 0;
      if (xt = Cb(
        ct,
        xt
      ), xt !== null) {
        Ta = h, t.cancelPendingCommit = xt(
          Ag.bind(
            null,
            t,
            e,
            h,
            a,
            o,
            f,
            _,
            C,
            N,
            rt,
            ct,
            null,
            Q,
            it
          )
        ), sr(t, h, _, !X);
        return;
      }
    }
    Ag(
      t,
      e,
      h,
      a,
      o,
      f,
      _,
      C,
      N
    );
  }
  function j0(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var o = 0; o < a.length; o++) {
          var f = a[o], h = f.getSnapshot;
          f = f.value;
          try {
            if (!an(h(), f)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = e.child, e.subtreeFlags & 16384 && a !== null)
        a.return = e, e = a;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function sr(t, e, a, o) {
    e &= ~Bd, e &= ~lo, t.suspendedLanes |= e, t.pingedLanes &= ~e, o && (t.warmLanes |= e), o = t.expirationTimes;
    for (var f = e; 0 < f; ) {
      var h = 31 - bn(f), _ = 1 << h;
      o[h] = -1, f &= ~_;
    }
    a !== 0 && iu(t, a, e);
  }
  function rc() {
    return (ne & 6) === 0 ? (gl(0), !1) : !0;
  }
  function Ud() {
    if (Gt !== null) {
      if (le === 0)
        var t = Gt.return;
      else
        t = Gt, Ei = ji = null, td(t), Go = null, Ws = 0, t = Gt;
      for (; t !== null; )
        Jm(t.alternate, t), t = t.return;
      Gt = null;
    }
  }
  function ts(t, e) {
    var a = t.timeoutHandle;
    a !== -1 && (t.timeoutHandle = -1, sb(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ta = 0, Ud(), ge = t, Gt = a = oi(t.current, null), Vt = e, le = 0, Yn = null, ir = !1, Fo = Mr(t, e), Ld = !1, Wo = In = Bd = lo = ar = ke = 0, Nn = pl = null, kd = !1, (e & 8) !== 0 && (e |= e & 32);
    var o = t.entangledLanes;
    if (o !== 0)
      for (t = t.entanglements, o &= e; 0 < o; ) {
        var f = 31 - bn(o), h = 1 << f;
        e |= t[f], o &= ~h;
      }
    return Ea = e, Kr(), a;
  }
  function Eg(t, e) {
    Pt = null, j.H = ol, e === qo || e === ku ? (e = Hp(), le = 3) : e === $f ? (e = Hp(), le = 4) : le = e === gd ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Yn = e, Gt === null && (ke = 1, Xu(
      t,
      r(e, t.current)
    ));
  }
  function Tg() {
    var t = qn.current;
    return t === null ? !0 : (Vt & 4194048) === Vt ? si === null : (Vt & 62914560) === Vt || (Vt & 536870912) !== 0 ? t === si : !1;
  }
  function Cg() {
    var t = j.H;
    return j.H = ol, t === null ? ol : t;
  }
  function wg() {
    var t = j.A;
    return j.A = H0, t;
  }
  function oc() {
    ke = 4, ir || (Vt & 4194048) !== Vt && qn.current !== null || (Fo = !0), (ar & 134217727) === 0 && (lo & 134217727) === 0 || ge === null || sr(
      ge,
      Vt,
      In,
      !1
    );
  }
  function Hd(t, e, a) {
    var o = ne;
    ne |= 2;
    var f = Cg(), h = wg();
    (ge !== t || Vt !== e) && (ac = null, ts(t, e)), e = !1;
    var _ = ke;
    t: do
      try {
        if (le !== 0 && Gt !== null) {
          var C = Gt, N = Yn;
          switch (le) {
            case 8:
              Ud(), _ = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              qn.current === null && (e = !0);
              var X = le;
              if (le = 0, Yn = null, es(t, C, N, X), a && Fo) {
                _ = 0;
                break t;
              }
              break;
            default:
              X = le, le = 0, Yn = null, es(t, C, N, X);
          }
        }
        $0(), _ = ke;
        break;
      } catch (rt) {
        Eg(t, rt);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Ei = ji = null, ne = o, j.H = f, j.A = h, Gt === null && (ge = null, Vt = 0, Kr()), _;
  }
  function $0() {
    for (; Gt !== null; ) Mg(Gt);
  }
  function q0(t, e) {
    var a = ne;
    ne |= 2;
    var o = Cg(), f = wg();
    ge !== t || Vt !== e ? (ac = null, ic = Je() + 500, ts(t, e)) : Fo = Mr(
      t,
      e
    );
    t: do
      try {
        if (le !== 0 && Gt !== null) {
          e = Gt;
          var h = Yn;
          e: switch (le) {
            case 1:
              le = 0, Yn = null, es(t, e, h, 1);
              break;
            case 2:
            case 9:
              if (Pp(h)) {
                le = 0, Yn = null, Rg(e);
                break;
              }
              e = function() {
                le !== 2 && le !== 9 || ge !== t || (le = 7), qi(t);
              }, h.then(e, e);
              break t;
            case 3:
              le = 7;
              break t;
            case 4:
              le = 5;
              break t;
            case 7:
              Pp(h) ? (le = 0, Yn = null, Rg(e)) : (le = 0, Yn = null, es(t, e, h, 7));
              break;
            case 5:
              var _ = null;
              switch (Gt.tag) {
                case 26:
                  _ = Gt.memoizedState;
                case 5:
                case 27:
                  var C = Gt;
                  if (_ ? hy(_) : C.stateNode.complete) {
                    le = 0, Yn = null;
                    var N = C.sibling;
                    if (N !== null) Gt = N;
                    else {
                      var X = C.return;
                      X !== null ? (Gt = X, sc(X)) : Gt = null;
                    }
                    break e;
                  }
              }
              le = 0, Yn = null, es(t, e, h, 5);
              break;
            case 6:
              le = 0, Yn = null, es(t, e, h, 6);
              break;
            case 8:
              Ud(), ke = 6;
              break t;
            default:
              throw Error(u(462));
          }
        }
        G0();
        break;
      } catch (rt) {
        Eg(t, rt);
      }
    while (!0);
    return Ei = ji = null, j.H = o, j.A = f, ne = a, Gt !== null ? 0 : (ge = null, Vt = 0, Kr(), ke);
  }
  function G0() {
    for (; Gt !== null && !kt(); )
      Mg(Gt);
  }
  function Mg(t) {
    var e = Fm(t.alternate, t, Ea);
    t.memoizedProps = t.pendingProps, e === null ? sc(t) : Gt = e;
  }
  function Rg(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ym(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Vt
        );
        break;
      case 11:
        e = Ym(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Vt
        );
        break;
      case 5:
        td(e);
      default:
        Jm(a, e), e = Gt = Ys(e, Ea), e = Fm(a, e, Ea);
    }
    t.memoizedProps = t.pendingProps, e === null ? sc(t) : Gt = e;
  }
  function es(t, e, a, o) {
    Ei = ji = null, td(e), Go = null, Ws = 0;
    var f = e.return;
    try {
      if (L0(
        t,
        f,
        e,
        a,
        Vt
      )) {
        ke = 1, Xu(
          t,
          r(a, t.current)
        ), Gt = null;
        return;
      }
    } catch (h) {
      if (f !== null) throw Gt = f, h;
      ke = 1, Xu(
        t,
        r(a, t.current)
      ), Gt = null;
      return;
    }
    e.flags & 32768 ? (qt || o === 1 ? t = !0 : Fo || (Vt & 536870912) !== 0 ? t = !1 : (ir = t = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = qn.current, o !== null && o.tag === 13 && (o.flags |= 16384))), zg(e, t)) : sc(e);
  }
  function sc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        zg(
          e,
          ir
        );
        return;
      }
      t = e.return;
      var a = N0(
        e.alternate,
        e,
        Ea
      );
      if (a !== null) {
        Gt = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        Gt = e;
        return;
      }
      Gt = e = t;
    } while (e !== null);
    ke === 0 && (ke = 5);
  }
  function zg(t, e) {
    do {
      var a = D0(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, Gt = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        Gt = t;
        return;
      }
      Gt = t = a;
    } while (t !== null);
    ke = 6, Gt = null;
  }
  function Ag(t, e, a, o, f, h, _, C, N) {
    t.cancelPendingCommit = null;
    do
      lc();
    while (We !== 0);
    if ((ne & 6) !== 0) throw Error(u(327));
    if (e !== null) {
      if (e === t.current) throw Error(u(177));
      if (h = e.lanes | e.childLanes, h |= Do, Sf(
        t,
        a,
        h,
        _,
        C,
        N
      ), t === ge && (Gt = ge = null, Vt = 0), Jo = e, or = t, Ta = a, Nd = h, Dd = f, _g = o, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, X0(Re, function() {
        return Ng(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), o = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || o) {
        o = j.T, j.T = null, f = st.p, st.p = 2, _ = ne, ne |= 4;
        try {
          P0(t, e, a);
        } finally {
          ne = _, st.p = f, j.T = o;
        }
      }
      We = 1, Og(), Lg(), Bg();
    }
  }
  function Og() {
    if (We === 1) {
      We = 0;
      var t = or, e = Jo, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = j.T, j.T = null;
        var o = st.p;
        st.p = 2;
        var f = ne;
        ne |= 4;
        try {
          fg(e, t);
          var h = Fd, _ = Gr(t.containerInfo), C = h.focusedElem, N = h.selectionRange;
          if (_ !== C && C && C.ownerDocument && Lo(
            C.ownerDocument.documentElement,
            C
          )) {
            if (N !== null && ki(C)) {
              var X = N.start, rt = N.end;
              if (rt === void 0 && (rt = X), "selectionStart" in C)
                C.selectionStart = X, C.selectionEnd = Math.min(
                  rt,
                  C.value.length
                );
              else {
                var ct = C.ownerDocument || document, Q = ct && ct.defaultView || window;
                if (Q.getSelection) {
                  var it = Q.getSelection(), xt = C.textContent.length, At = Math.min(N.start, xt), he = N.end === void 0 ? At : Math.min(N.end, xt);
                  !it.extend && At > he && (_ = he, he = At, At = _);
                  var q = qr(
                    C,
                    At
                  ), U = qr(
                    C,
                    he
                  );
                  if (q && U && (it.rangeCount !== 1 || it.anchorNode !== q.node || it.anchorOffset !== q.offset || it.focusNode !== U.node || it.focusOffset !== U.offset)) {
                    var I = ct.createRange();
                    I.setStart(q.node, q.offset), it.removeAllRanges(), At > he ? (it.addRange(I), it.extend(U.node, U.offset)) : (I.setEnd(U.node, U.offset), it.addRange(I));
                  }
                }
              }
            }
            for (ct = [], it = C; it = it.parentNode; )
              it.nodeType === 1 && ct.push({
                element: it,
                left: it.scrollLeft,
                top: it.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < ct.length; C++) {
              var lt = ct[C];
              lt.element.scrollLeft = lt.left, lt.element.scrollTop = lt.top;
            }
          }
          bc = !!Qd, Fd = Qd = null;
        } finally {
          ne = f, st.p = o, j.T = a;
        }
      }
      t.current = e, We = 2;
    }
  }
  function Lg() {
    if (We === 2) {
      We = 0;
      var t = or, e = Jo, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = j.T, j.T = null;
        var o = st.p;
        st.p = 2;
        var f = ne;
        ne |= 4;
        try {
          og(t, e.alternate, e);
        } finally {
          ne = f, st.p = o, j.T = a;
        }
      }
      We = 3;
    }
  }
  function Bg() {
    if (We === 4 || We === 3) {
      We = 0, xr();
      var t = or, e = Jo, a = Ta, o = _g;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? We = 5 : (We = 0, Jo = or = null, kg(t, t.pendingLanes));
      var f = t.pendingLanes;
      if (f === 0 && (rr = null), wt(a), e = e.stateNode, sn && typeof sn.onCommitFiberRoot == "function")
        try {
          sn.onCommitFiberRoot(
            en,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        e = j.T, f = st.p, st.p = 2, j.T = null;
        try {
          for (var h = t.onRecoverableError, _ = 0; _ < o.length; _++) {
            var C = o[_];
            h(C.value, {
              componentStack: C.stack
            });
          }
        } finally {
          j.T = e, st.p = f;
        }
      }
      (Ta & 3) !== 0 && lc(), qi(t), f = t.pendingLanes, (a & 261930) !== 0 && (f & 42) !== 0 ? t === Pd ? ml++ : (ml = 0, Pd = t) : ml = 0, gl(0);
    }
  }
  function kg(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Qs(e)));
  }
  function lc() {
    return Og(), Lg(), Bg(), Ng();
  }
  function Ng() {
    if (We !== 5) return !1;
    var t = or, e = Nd;
    Nd = 0;
    var a = wt(Ta), o = j.T, f = st.p;
    try {
      st.p = 32 > a ? 32 : a, j.T = null, a = Dd, Dd = null;
      var h = or, _ = Ta;
      if (We = 0, Jo = or = null, Ta = 0, (ne & 6) !== 0) throw Error(u(331));
      var C = ne;
      if (ne |= 4, gg(h.current), hg(
        h,
        h.current,
        _,
        a
      ), ne = C, gl(0, !1), sn && typeof sn.onPostCommitFiberRoot == "function")
        try {
          sn.onPostCommitFiberRoot(en, h);
        } catch {
        }
      return !0;
    } finally {
      st.p = f, j.T = o, kg(t, e);
    }
  }
  function Dg(t, e, a) {
    e = r(a, e), e = md(t.stateNode, e, 2), t = Ja(t, e, 2), t !== null && (ia(t, 2), qi(t));
  }
  function ue(t, e, a) {
    if (t.tag === 3)
      Dg(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Dg(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var o = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (rr === null || !rr.has(o))) {
            t = r(a, t), a = Pm(2), o = Ja(e, a, 2), o !== null && (Um(
              a,
              o,
              e,
              t
            ), ia(o, 2), qi(o));
            break;
          }
        }
        e = e.return;
      }
  }
  function Zd(t, e, a) {
    var o = t.pingCache;
    if (o === null) {
      o = t.pingCache = new Z0();
      var f = /* @__PURE__ */ new Set();
      o.set(e, f);
    } else
      f = o.get(e), f === void 0 && (f = /* @__PURE__ */ new Set(), o.set(e, f));
    f.has(a) || (Ld = !0, f.add(a), t = Y0.bind(null, t, e, a), e.then(t, t));
  }
  function Y0(t, e, a) {
    var o = t.pingCache;
    o !== null && o.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, ge === t && (Vt & a) === a && (ke === 4 || ke === 3 && (Vt & 62914560) === Vt && 300 > Je() - nc ? (ne & 2) === 0 && ts(t, 0) : Bd |= a, Wo === Vt && (Wo = 0)), qi(t);
  }
  function Pg(t, e) {
    e === 0 && (e = nu()), t = ri(t, e), t !== null && (ia(t, e), qi(t));
  }
  function I0(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), Pg(t, a);
  }
  function V0(t, e) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var o = t.stateNode, f = t.memoizedState;
        f !== null && (a = f.retryLane);
        break;
      case 19:
        o = t.stateNode;
        break;
      case 22:
        o = t.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    o !== null && o.delete(e), Pg(t, a);
  }
  function X0(t, e) {
    return je(t, e);
  }
  var uc = null, ns = null, jd = !1, cc = !1, $d = !1, lr = 0;
  function qi(t) {
    t !== ns && t.next === null && (ns === null ? uc = ns = t : ns = ns.next = t), cc = !0, jd || (jd = !0, Q0());
  }
  function gl(t, e) {
    if (!$d && cc) {
      $d = !0;
      do
        for (var a = !1, o = uc; o !== null; ) {
          if (t !== 0) {
            var f = o.pendingLanes;
            if (f === 0) var h = 0;
            else {
              var _ = o.suspendedLanes, C = o.pingedLanes;
              h = (1 << 31 - bn(42 | t) + 1) - 1, h &= f & ~(_ & ~C), h = h & 201326741 ? h & 201326741 | 1 : h ? h | 2 : 0;
            }
            h !== 0 && (a = !0, jg(o, h));
          } else
            h = Vt, h = bo(
              o,
              o === ge ? h : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (h & 3) === 0 || Mr(o, h) || (a = !0, jg(o, h));
          o = o.next;
        }
      while (a);
      $d = !1;
    }
  }
  function K0() {
    Ug();
  }
  function Ug() {
    cc = jd = !1;
    var t = 0;
    lr !== 0 && ob() && (t = lr);
    for (var e = Je(), a = null, o = uc; o !== null; ) {
      var f = o.next, h = Hg(o, e);
      h === 0 ? (o.next = null, a === null ? uc = f : a.next = f, f === null && (ns = a)) : (a = o, (t !== 0 || (h & 3) !== 0) && (cc = !0)), o = f;
    }
    We !== 0 && We !== 5 || gl(t), lr !== 0 && (lr = 0);
  }
  function Hg(t, e) {
    for (var a = t.suspendedLanes, o = t.pingedLanes, f = t.expirationTimes, h = t.pendingLanes & -62914561; 0 < h; ) {
      var _ = 31 - bn(h), C = 1 << _, N = f[_];
      N === -1 ? ((C & a) === 0 || (C & o) !== 0) && (f[_] = bf(C, e)) : N <= e && (t.expiredLanes |= C), h &= ~C;
    }
    if (e = ge, a = Vt, a = bo(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), o = t.callbackNode, a === 0 || t === e && (le === 2 || le === 9) || t.cancelPendingCommit !== null)
      return o !== null && o !== null && pn(o), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || Mr(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (o !== null && pn(o), wt(a)) {
        case 2:
        case 8:
          a = Oa;
          break;
        case 32:
          a = Re;
          break;
        case 268435456:
          a = Ke;
          break;
        default:
          a = Re;
      }
      return o = Zg.bind(null, t), a = je(a, o), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return o !== null && o !== null && pn(o), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Zg(t, e) {
    if (We !== 0 && We !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (lc() && t.callbackNode !== a)
      return null;
    var o = Vt;
    return o = bo(
      t,
      t === ge ? o : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), o === 0 ? null : (Sg(t, o, e), Hg(t, Je()), t.callbackNode != null && t.callbackNode === a ? Zg.bind(null, t) : null);
  }
  function jg(t, e) {
    if (lc()) return null;
    Sg(t, e, !0);
  }
  function Q0() {
    lb(function() {
      (ne & 6) !== 0 ? je(
        ea,
        K0
      ) : Ug();
    });
  }
  function qd() {
    if (lr === 0) {
      var t = jo;
      t === 0 && (t = Tr, Tr <<= 1, (Tr & 261888) === 0 && (Tr = 256)), lr = t;
    }
    return lr;
  }
  function $g(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Pa("" + t);
  }
  function qg(t, e) {
    var a = e.ownerDocument.createElement("input");
    return a.name = e.name, a.value = e.value, t.id && a.setAttribute("form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t;
  }
  function F0(t, e, a, o, f) {
    if (e === "submit" && a && a.stateNode === f) {
      var h = $g(
        (f[nn] || null).action
      ), _ = o.submitter;
      _ && (e = (e = _[nn] || null) ? $g(e.formAction) : _.getAttribute("formAction"), e !== null && (h = e, _ = null));
      var C = new Co(
        "action",
        "action",
        null,
        o,
        f
      );
      t.push({
        event: C,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (lr !== 0) {
                  var N = _ ? qg(f, _) : new FormData(f);
                  ud(
                    a,
                    {
                      pending: !0,
                      data: N,
                      method: f.method,
                      action: h
                    },
                    null,
                    N
                  );
                }
              } else
                typeof h == "function" && (C.preventDefault(), N = _ ? qg(f, _) : new FormData(f), ud(
                  a,
                  {
                    pending: !0,
                    data: N,
                    method: f.method,
                    action: h
                  },
                  h,
                  N
                ));
            },
            currentTarget: f
          }
        ]
      });
    }
  }
  for (var Gd = 0; Gd < Pi.length; Gd++) {
    var Yd = Pi[Gd], W0 = Yd.toLowerCase(), J0 = Yd[0].toUpperCase() + Yd.slice(1);
    zn(
      W0,
      "on" + J0
    );
  }
  zn(Ir, "onAnimationEnd"), zn(Ru, "onAnimationIteration"), zn(Vr, "onAnimationStart"), zn("dblclick", "onDoubleClick"), zn("focusin", "onFocus"), zn("focusout", "onBlur"), zn(kf, "onTransitionRun"), zn(zu, "onTransitionStart"), zn(Nf, "onTransitionCancel"), zn(Xa, "onTransitionEnd"), Ai("onMouseEnter", ["mouseout", "mouseover"]), Ai("onMouseLeave", ["mouseout", "mouseover"]), Ai("onPointerEnter", ["pointerout", "pointerover"]), Ai("onPointerLeave", ["pointerout", "pointerover"]), oa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), oa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), oa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), oa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), oa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), oa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var yl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), tb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl)
  );
  function Gg(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var o = t[a], f = o.event;
      o = o.listeners;
      t: {
        var h = void 0;
        if (e)
          for (var _ = o.length - 1; 0 <= _; _--) {
            var C = o[_], N = C.instance, X = C.currentTarget;
            if (C = C.listener, N !== h && f.isPropagationStopped())
              break t;
            h = C, f.currentTarget = X;
            try {
              h(f);
            } catch (rt) {
              Xr(rt);
            }
            f.currentTarget = null, h = N;
          }
        else
          for (_ = 0; _ < o.length; _++) {
            if (C = o[_], N = C.instance, X = C.currentTarget, C = C.listener, N !== h && f.isPropagationStopped())
              break t;
            h = C, f.currentTarget = X;
            try {
              h(f);
            } catch (rt) {
              Xr(rt);
            }
            f.currentTarget = null, h = N;
          }
      }
    }
  }
  function Yt(t, e) {
    var a = e[Ri];
    a === void 0 && (a = e[Ri] = /* @__PURE__ */ new Set());
    var o = t + "__bubble";
    a.has(o) || (Yg(e, t, 2, !1), a.add(o));
  }
  function Id(t, e, a) {
    var o = 0;
    e && (o |= 4), Yg(
      a,
      t,
      o,
      e
    );
  }
  var fc = "_reactListening" + Math.random().toString(36).slice(2);
  function Vd(t) {
    if (!t[fc]) {
      t[fc] = !0, lu.forEach(function(a) {
        a !== "selectionchange" && (tb.has(a) || Id(a, !1, t), Id(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[fc] || (e[fc] = !0, Id("selectionchange", !1, e));
    }
  }
  function Yg(t, e, a, o) {
    switch (by(e)) {
      case 2:
        var f = Rb;
        break;
      case 8:
        f = zb;
        break;
      default:
        f = lh;
    }
    a = f.bind(
      null,
      e,
      a,
      t
    ), f = void 0, !kr || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (f = !0), o ? f !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: f
    }) : t.addEventListener(e, a, !0) : f !== void 0 ? t.addEventListener(e, a, {
      passive: f
    }) : t.addEventListener(e, a, !1);
  }
  function Xd(t, e, a, o, f) {
    var h = o;
    if ((e & 1) === 0 && (e & 2) === 0 && o !== null)
      t: for (; ; ) {
        if (o === null) return;
        var _ = o.tag;
        if (_ === 3 || _ === 4) {
          var C = o.stateNode.containerInfo;
          if (C === f) break;
          if (_ === 4)
            for (_ = o.return; _ !== null; ) {
              var N = _.tag;
              if ((N === 3 || N === 4) && _.stateNode.containerInfo === f)
                return;
              _ = _.return;
            }
          for (; C !== null; ) {
            if (_ = ra(C), _ === null) return;
            if (N = _.tag, N === 5 || N === 6 || N === 26 || N === 27) {
              o = h = _;
              continue t;
            }
            C = C.parentNode;
          }
        }
        o = o.return;
      }
    ks(function() {
      var X = h, rt = Br(a), ct = [];
      t: {
        var Q = Au.get(t);
        if (Q !== void 0) {
          var it = Co, xt = t;
          switch (t) {
            case "keypress":
              if (Nr(a) === 0) break t;
            case "keydown":
            case "keyup":
              it = gu;
              break;
            case "focusin":
              xt = "focus", it = Ps;
              break;
            case "focusout":
              xt = "blur", it = Ps;
              break;
            case "beforeblur":
            case "afterblur":
              it = Ps;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              it = fu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              it = Ef;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              it = Rf;
              break;
            case Ir:
            case Ru:
            case Vr:
              it = Us;
              break;
            case Xa:
              it = _u;
              break;
            case "scroll":
            case "scrollend":
              it = It;
              break;
            case "wheel":
              it = ca;
              break;
            case "copy":
            case "cut":
            case "paste":
              it = ei;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              it = yu;
              break;
            case "toggle":
            case "beforetoggle":
              it = Ur;
          }
          var At = (e & 4) !== 0, he = !At && (t === "scroll" || t === "scrollend"), q = At ? Q !== null ? Q + "Capture" : null : Q;
          At = [];
          for (var U = X, I; U !== null; ) {
            var lt = U;
            if (I = lt.stateNode, lt = lt.tag, lt !== 5 && lt !== 26 && lt !== 27 || I === null || q === null || (lt = la(U, q), lt != null && At.push(
              vl(U, lt, I)
            )), he) break;
            U = U.return;
          }
          0 < At.length && (Q = new it(
            Q,
            xt,
            null,
            a,
            rt
          ), ct.push({ event: Q, listeners: At }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (Q = t === "mouseover" || t === "pointerover", it = t === "mouseout" || t === "pointerout", Q && a !== To && (xt = a.relatedTarget || a.fromElement) && (ra(xt) || xt[aa]))
            break t;
          if ((it || Q) && (Q = rt.window === rt ? rt : (Q = rt.ownerDocument) ? Q.defaultView || Q.parentWindow : window, it ? (xt = a.relatedTarget || a.toElement, it = X, xt = xt ? ra(xt) : null, xt !== null && (he = p(xt), At = xt.tag, xt !== he || At !== 5 && At !== 27 && At !== 6) && (xt = null)) : (it = null, xt = X), it !== xt)) {
            if (At = fu, lt = "onMouseLeave", q = "onMouseEnter", U = "mouse", (t === "pointerout" || t === "pointerover") && (At = yu, lt = "onPointerLeave", q = "onPointerEnter", U = "pointer"), he = it == null ? Q : zi(it), I = xt == null ? Q : zi(xt), Q = new At(
              lt,
              U + "leave",
              it,
              a,
              rt
            ), Q.target = he, Q.relatedTarget = I, lt = null, ra(rt) === X && (At = new At(
              q,
              U + "enter",
              xt,
              a,
              rt
            ), At.target = I, At.relatedTarget = he, lt = At), he = lt, it && xt)
              e: {
                for (At = eb, q = it, U = xt, I = 0, lt = q; lt; lt = At(lt))
                  I++;
                lt = 0;
                for (var Rt = U; Rt; Rt = At(Rt))
                  lt++;
                for (; 0 < I - lt; )
                  q = At(q), I--;
                for (; 0 < lt - I; )
                  U = At(U), lt--;
                for (; I--; ) {
                  if (q === U || U !== null && q === U.alternate) {
                    At = q;
                    break e;
                  }
                  q = At(q), U = At(U);
                }
                At = null;
              }
            else At = null;
            it !== null && Ig(
              ct,
              Q,
              it,
              At,
              !1
            ), xt !== null && he !== null && Ig(
              ct,
              he,
              xt,
              At,
              !0
            );
          }
        }
        t: {
          if (Q = X ? zi(X) : window, it = Q.nodeName && Q.nodeName.toLowerCase(), it === "select" || it === "input" && Q.type === "file")
            var te = $r;
          else if (ni(Q))
            if (Eu)
              te = Bf;
            else {
              te = Lf;
              var Ct = bi;
            }
          else
            it = Q.nodeName, !it || it.toLowerCase() !== "input" || Q.type !== "checkbox" && Q.type !== "radio" ? X && Lr(X.elementType) && (te = $r) : te = Ga;
          if (te && (te = te(t, X))) {
            xu(
              ct,
              te,
              a,
              rt
            );
            break t;
          }
          Ct && Ct(t, Q, X), t === "focusout" && X && Q.type === "number" && X.memoizedProps.value != null && yi(Q, "number", Q.value);
        }
        switch (Ct = X ? zi(X) : window, t) {
          case "focusin":
            (ni(Ct) || Ct.contentEditable === "true") && (Ni = Ct, ko = X, Yr = null);
            break;
          case "focusout":
            Yr = ko = Ni = null;
            break;
          case "mousedown":
            Ia = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ia = !1, wu(ct, a, rt);
            break;
          case "selectionchange":
            if (Bo) break;
          case "keydown":
          case "keyup":
            wu(ct, a, rt);
        }
        var Ht;
        if (Mo)
          t: {
            switch (t) {
              case "compositionstart":
                var Xt = "onCompositionStart";
                break t;
              case "compositionend":
                Xt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Xt = "onCompositionUpdate";
                break t;
            }
            Xt = void 0;
          }
        else
          ja ? Su(t, a) && (Xt = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (Xt = "onCompositionStart");
        Xt && (Ro && a.locale !== "ko" && (ja || Xt !== "onCompositionStart" ? Xt === "onCompositionEnd" && ja && (Ht = Li()) : (ti = rt, ua = "value" in ti ? ti.value : ti.textContent, ja = !0)), Ct = dc(X, Xt), 0 < Ct.length && (Xt = new Hs(
          Xt,
          t,
          null,
          a,
          rt
        ), ct.push({ event: Xt, listeners: Ct }), Ht ? Xt.data = Ht : (Ht = qs(a), Ht !== null && (Xt.data = Ht)))), (Ht = Af ? $n(t, a) : $a(t, a)) && (Xt = dc(X, "onBeforeInput"), 0 < Xt.length && (Ct = new Hs(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          rt
        ), ct.push({
          event: Ct,
          listeners: Xt
        }), Ct.data = Ht)), F0(
          ct,
          t,
          X,
          a,
          rt
        );
      }
      Gg(ct, e);
    });
  }
  function vl(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function dc(t, e) {
    for (var a = e + "Capture", o = []; t !== null; ) {
      var f = t, h = f.stateNode;
      if (f = f.tag, f !== 5 && f !== 26 && f !== 27 || h === null || (f = la(t, a), f != null && o.unshift(
        vl(t, f, h)
      ), f = la(t, e), f != null && o.push(
        vl(t, f, h)
      )), t.tag === 3) return o;
      t = t.return;
    }
    return [];
  }
  function eb(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Ig(t, e, a, o, f) {
    for (var h = e._reactName, _ = []; a !== null && a !== o; ) {
      var C = a, N = C.alternate, X = C.stateNode;
      if (C = C.tag, N !== null && N === o) break;
      C !== 5 && C !== 26 && C !== 27 || X === null || (N = X, f ? (X = la(a, h), X != null && _.unshift(
        vl(a, X, N)
      )) : f || (X = la(a, h), X != null && _.push(
        vl(a, X, N)
      ))), a = a.return;
    }
    _.length !== 0 && t.push({ event: e, listeners: _ });
  }
  var nb = /\r\n?/g, ib = /\u0000|\uFFFD/g;
  function Vg(t) {
    return (typeof t == "string" ? t : "" + t).replace(nb, `
`).replace(ib, "");
  }
  function Xg(t, e) {
    return e = Vg(e), Vg(t) === e;
  }
  function de(t, e, a, o, f, h) {
    switch (a) {
      case "children":
        typeof o == "string" ? e === "body" || e === "textarea" && o === "" || Jn(t, o) : (typeof o == "number" || typeof o == "bigint") && e !== "body" && Jn(t, "" + o);
        break;
      case "className":
        ce(t, "class", o);
        break;
      case "tabIndex":
        ce(t, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ce(t, a, o);
        break;
      case "style":
        xo(t, o, h);
        break;
      case "data":
        if (e !== "object") {
          ce(t, "data", o);
          break;
        }
      case "src":
      case "href":
        if (o === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
          t.removeAttribute(a);
          break;
        }
        o = Pa("" + o), t.setAttribute(a, o);
        break;
      case "action":
      case "formAction":
        if (typeof o == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof h == "function" && (a === "formAction" ? (e !== "input" && de(t, e, "name", f.name, f, null), de(
            t,
            e,
            "formEncType",
            f.formEncType,
            f,
            null
          ), de(
            t,
            e,
            "formMethod",
            f.formMethod,
            f,
            null
          ), de(
            t,
            e,
            "formTarget",
            f.formTarget,
            f,
            null
          )) : (de(t, e, "encType", f.encType, f, null), de(t, e, "method", f.method, f, null), de(t, e, "target", f.target, f, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          t.removeAttribute(a);
          break;
        }
        o = Pa("" + o), t.setAttribute(a, o);
        break;
      case "onClick":
        o != null && (t.onclick = Mn);
        break;
      case "onScroll":
        o != null && Yt("scroll", t);
        break;
      case "onScrollEnd":
        o != null && Yt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(u(61));
          if (a = o.__html, a != null) {
            if (f.children != null) throw Error(u(60));
            t.innerHTML = a;
          }
        }
        break;
      case "multiple":
        t.multiple = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "muted":
        t.muted = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (o == null || typeof o == "function" || typeof o == "boolean" || typeof o == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = Pa("" + o), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        o != null && typeof o != "function" && typeof o != "symbol" ? t.setAttribute(a, "" + o) : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        o && typeof o != "function" && typeof o != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        o === !0 ? t.setAttribute(a, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? t.setAttribute(a, o) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? t.setAttribute(a, o) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? t.removeAttribute(a) : t.setAttribute(a, o);
        break;
      case "popover":
        Yt("beforetoggle", t), Yt("toggle", t), $t(t, "popover", o);
        break;
      case "xlinkActuate":
        wn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        wn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        wn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        wn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        wn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        wn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        wn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        wn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        wn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        $t(t, "is", o);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Eo.get(a) || a, $t(t, a, o));
    }
  }
  function Kd(t, e, a, o, f, h) {
    switch (a) {
      case "style":
        xo(t, o, h);
        break;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(u(61));
          if (a = o.__html, a != null) {
            if (f.children != null) throw Error(u(60));
            t.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof o == "string" ? Jn(t, o) : (typeof o == "number" || typeof o == "bigint") && Jn(t, "" + o);
        break;
      case "onScroll":
        o != null && Yt("scroll", t);
        break;
      case "onScrollEnd":
        o != null && Yt("scrollend", t);
        break;
      case "onClick":
        o != null && (t.onclick = Mn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!uu.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (f = a.endsWith("Capture"), e = a.slice(2, f ? a.length - 7 : void 0), h = t[nn] || null, h = h != null ? h[a] : null, typeof h == "function" && t.removeEventListener(e, h, f), typeof o == "function")) {
              typeof h != "function" && h !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, o, f);
              break t;
            }
            a in t ? t[a] = o : o === !0 ? t.setAttribute(a, "") : $t(t, a, o);
          }
    }
  }
  function fn(t, e, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Yt("error", t), Yt("load", t);
        var o = !1, f = !1, h;
        for (h in a)
          if (a.hasOwnProperty(h)) {
            var _ = a[h];
            if (_ != null)
              switch (h) {
                case "src":
                  o = !0;
                  break;
                case "srcSet":
                  f = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, e));
                default:
                  de(t, e, h, _, a, null);
              }
          }
        f && de(t, e, "srcSet", a.srcSet, a, null), o && de(t, e, "src", a.src, a, null);
        return;
      case "input":
        Yt("invalid", t);
        var C = h = _ = f = null, N = null, X = null;
        for (o in a)
          if (a.hasOwnProperty(o)) {
            var rt = a[o];
            if (rt != null)
              switch (o) {
                case "name":
                  f = rt;
                  break;
                case "type":
                  _ = rt;
                  break;
                case "checked":
                  N = rt;
                  break;
                case "defaultChecked":
                  X = rt;
                  break;
                case "value":
                  h = rt;
                  break;
                case "defaultValue":
                  C = rt;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (rt != null)
                    throw Error(u(137, e));
                  break;
                default:
                  de(t, e, o, rt, a, null);
              }
          }
        Or(
          t,
          h,
          C,
          N,
          X,
          _,
          f,
          !1
        );
        return;
      case "select":
        Yt("invalid", t), o = _ = h = null;
        for (f in a)
          if (a.hasOwnProperty(f) && (C = a[f], C != null))
            switch (f) {
              case "value":
                h = C;
                break;
              case "defaultValue":
                _ = C;
                break;
              case "multiple":
                o = C;
              default:
                de(t, e, f, C, a, null);
            }
        e = h, a = _, t.multiple = !!o, e != null ? me(t, !!o, e, !1) : a != null && me(t, !!o, a, !0);
        return;
      case "textarea":
        Yt("invalid", t), h = f = o = null;
        for (_ in a)
          if (a.hasOwnProperty(_) && (C = a[_], C != null))
            switch (_) {
              case "value":
                o = C;
                break;
              case "defaultValue":
                f = C;
                break;
              case "children":
                h = C;
                break;
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(u(91));
                break;
              default:
                de(t, e, _, C, a, null);
            }
        Na(t, o, f, h);
        return;
      case "option":
        for (N in a)
          if (a.hasOwnProperty(N) && (o = a[N], o != null))
            switch (N) {
              case "selected":
                t.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                de(t, e, N, o, a, null);
            }
        return;
      case "dialog":
        Yt("beforetoggle", t), Yt("toggle", t), Yt("cancel", t), Yt("close", t);
        break;
      case "iframe":
      case "object":
        Yt("load", t);
        break;
      case "video":
      case "audio":
        for (o = 0; o < yl.length; o++)
          Yt(yl[o], t);
        break;
      case "image":
        Yt("error", t), Yt("load", t);
        break;
      case "details":
        Yt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Yt("error", t), Yt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (X in a)
          if (a.hasOwnProperty(X) && (o = a[X], o != null))
            switch (X) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, e));
              default:
                de(t, e, X, o, a, null);
            }
        return;
      default:
        if (Lr(e)) {
          for (rt in a)
            a.hasOwnProperty(rt) && (o = a[rt], o !== void 0 && Kd(
              t,
              e,
              rt,
              o,
              a,
              void 0
            ));
          return;
        }
    }
    for (C in a)
      a.hasOwnProperty(C) && (o = a[C], o != null && de(t, e, C, o, a, null));
  }
  function ab(t, e, a, o) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var f = null, h = null, _ = null, C = null, N = null, X = null, rt = null;
        for (it in a) {
          var ct = a[it];
          if (a.hasOwnProperty(it) && ct != null)
            switch (it) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                N = ct;
              default:
                o.hasOwnProperty(it) || de(t, e, it, null, o, ct);
            }
        }
        for (var Q in o) {
          var it = o[Q];
          if (ct = a[Q], o.hasOwnProperty(Q) && (it != null || ct != null))
            switch (Q) {
              case "type":
                h = it;
                break;
              case "name":
                f = it;
                break;
              case "checked":
                X = it;
                break;
              case "defaultChecked":
                rt = it;
                break;
              case "value":
                _ = it;
                break;
              case "defaultValue":
                C = it;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (it != null)
                  throw Error(u(137, e));
                break;
              default:
                it !== ct && de(
                  t,
                  e,
                  Q,
                  it,
                  o,
                  ct
                );
            }
        }
        Os(
          t,
          _,
          C,
          N,
          X,
          rt,
          h,
          f
        );
        return;
      case "select":
        it = _ = C = Q = null;
        for (h in a)
          if (N = a[h], a.hasOwnProperty(h) && N != null)
            switch (h) {
              case "value":
                break;
              case "multiple":
                it = N;
              default:
                o.hasOwnProperty(h) || de(
                  t,
                  e,
                  h,
                  null,
                  o,
                  N
                );
            }
        for (f in o)
          if (h = o[f], N = a[f], o.hasOwnProperty(f) && (h != null || N != null))
            switch (f) {
              case "value":
                Q = h;
                break;
              case "defaultValue":
                C = h;
                break;
              case "multiple":
                _ = h;
              default:
                h !== N && de(
                  t,
                  e,
                  f,
                  h,
                  o,
                  N
                );
            }
        e = C, a = _, o = it, Q != null ? me(t, !!a, Q, !1) : !!o != !!a && (e != null ? me(t, !!a, e, !0) : me(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        it = Q = null;
        for (C in a)
          if (f = a[C], a.hasOwnProperty(C) && f != null && !o.hasOwnProperty(C))
            switch (C) {
              case "value":
                break;
              case "children":
                break;
              default:
                de(t, e, C, null, o, f);
            }
        for (_ in o)
          if (f = o[_], h = a[_], o.hasOwnProperty(_) && (f != null || h != null))
            switch (_) {
              case "value":
                Q = f;
                break;
              case "defaultValue":
                it = f;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(u(91));
                break;
              default:
                f !== h && de(t, e, _, f, o, h);
            }
        Oi(t, Q, it);
        return;
      case "option":
        for (var xt in a)
          if (Q = a[xt], a.hasOwnProperty(xt) && Q != null && !o.hasOwnProperty(xt))
            switch (xt) {
              case "selected":
                t.selected = !1;
                break;
              default:
                de(
                  t,
                  e,
                  xt,
                  null,
                  o,
                  Q
                );
            }
        for (N in o)
          if (Q = o[N], it = a[N], o.hasOwnProperty(N) && Q !== it && (Q != null || it != null))
            switch (N) {
              case "selected":
                t.selected = Q && typeof Q != "function" && typeof Q != "symbol";
                break;
              default:
                de(
                  t,
                  e,
                  N,
                  Q,
                  o,
                  it
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var At in a)
          Q = a[At], a.hasOwnProperty(At) && Q != null && !o.hasOwnProperty(At) && de(t, e, At, null, o, Q);
        for (X in o)
          if (Q = o[X], it = a[X], o.hasOwnProperty(X) && Q !== it && (Q != null || it != null))
            switch (X) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (Q != null)
                  throw Error(u(137, e));
                break;
              default:
                de(
                  t,
                  e,
                  X,
                  Q,
                  o,
                  it
                );
            }
        return;
      default:
        if (Lr(e)) {
          for (var he in a)
            Q = a[he], a.hasOwnProperty(he) && Q !== void 0 && !o.hasOwnProperty(he) && Kd(
              t,
              e,
              he,
              void 0,
              o,
              Q
            );
          for (rt in o)
            Q = o[rt], it = a[rt], !o.hasOwnProperty(rt) || Q === it || Q === void 0 && it === void 0 || Kd(
              t,
              e,
              rt,
              Q,
              o,
              it
            );
          return;
        }
    }
    for (var q in a)
      Q = a[q], a.hasOwnProperty(q) && Q != null && !o.hasOwnProperty(q) && de(t, e, q, null, o, Q);
    for (ct in o)
      Q = o[ct], it = a[ct], !o.hasOwnProperty(ct) || Q === it || Q == null && it == null || de(t, e, ct, Q, o, it);
  }
  function Kg(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function rb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), o = 0; o < a.length; o++) {
        var f = a[o], h = f.transferSize, _ = f.initiatorType, C = f.duration;
        if (h && C && Kg(_)) {
          for (_ = 0, C = f.responseEnd, o += 1; o < a.length; o++) {
            var N = a[o], X = N.startTime;
            if (X > C) break;
            var rt = N.transferSize, ct = N.initiatorType;
            rt && Kg(ct) && (N = N.responseEnd, _ += rt * (N < C ? 1 : (C - X) / (N - X)));
          }
          if (--o, e += 8 * (h + _) / (f.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Qd = null, Fd = null;
  function hc(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Qg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Fg(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Wd(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Jd = null;
  function ob() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Jd ? !1 : (Jd = t, !0) : (Jd = null, !1);
  }
  var Wg = typeof setTimeout == "function" ? setTimeout : void 0, sb = typeof clearTimeout == "function" ? clearTimeout : void 0, Jg = typeof Promise == "function" ? Promise : void 0, lb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Jg < "u" ? function(t) {
    return Jg.resolve(null).then(t).catch(ub);
  } : Wg;
  function ub(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ur(t) {
    return t === "head";
  }
  function ty(t, e) {
    var a = e, o = 0;
    do {
      var f = a.nextSibling;
      if (t.removeChild(a), f && f.nodeType === 8)
        if (a = f.data, a === "/$" || a === "/&") {
          if (o === 0) {
            t.removeChild(f), os(e);
            return;
          }
          o--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          o++;
        else if (a === "html")
          _l(t.ownerDocument.documentElement);
        else if (a === "head") {
          a = t.ownerDocument.head, _l(a);
          for (var h = a.firstChild; h; ) {
            var _ = h.nextSibling, C = h.nodeName;
            h[Rr] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && h.rel.toLowerCase() === "stylesheet" || a.removeChild(h), h = _;
          }
        } else
          a === "body" && _l(t.ownerDocument.body);
      a = f;
    } while (a);
    os(e);
  }
  function ey(t, e) {
    var a = t;
    t = 0;
    do {
      var o = a.nextSibling;
      if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), o && o.nodeType === 8)
        if (a = o.data, a === "/$") {
          if (t === 0) break;
          t--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = o;
    } while (a);
  }
  function th(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          th(a), Ms(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function cb(t, e, a, o) {
    for (; t.nodeType === 1; ) {
      var f = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!o && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (o) {
        if (!t[Rr])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (h = t.getAttribute("rel"), h === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (h !== f.rel || t.getAttribute("href") !== (f.href == null || f.href === "" ? null : f.href) || t.getAttribute("crossorigin") !== (f.crossOrigin == null ? null : f.crossOrigin) || t.getAttribute("title") !== (f.title == null ? null : f.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (h = t.getAttribute("src"), (h !== (f.src == null ? null : f.src) || t.getAttribute("type") !== (f.type == null ? null : f.type) || t.getAttribute("crossorigin") !== (f.crossOrigin == null ? null : f.crossOrigin)) && h && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var h = f.name == null ? null : "" + f.name;
        if (f.type === "hidden" && t.getAttribute("name") === h)
          return t;
      } else return t;
      if (t = li(t.nextSibling), t === null) break;
    }
    return null;
  }
  function fb(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = li(t.nextSibling), t === null)) return null;
    return t;
  }
  function ny(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = li(t.nextSibling), t === null)) return null;
    return t;
  }
  function eh(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function nh(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function db(t, e) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || a.readyState !== "loading")
      e();
    else {
      var o = function() {
        e(), a.removeEventListener("DOMContentLoaded", o);
      };
      a.addEventListener("DOMContentLoaded", o), t._reactRetry = o;
    }
  }
  function li(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var ih = null;
  function iy(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (e === 0)
            return li(t.nextSibling);
          e--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function ay(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (e === 0) return t;
          e--;
        } else a !== "/$" && a !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function ry(t, e, a) {
    switch (e = hc(a), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(u(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(u(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(u(454));
        return t;
      default:
        throw Error(u(451));
    }
  }
  function _l(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ms(t);
  }
  var ui = /* @__PURE__ */ new Map(), oy = /* @__PURE__ */ new Set();
  function pc(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ca = st.d;
  st.d = {
    f: hb,
    r: pb,
    D: mb,
    C: gb,
    L: yb,
    m: vb,
    X: bb,
    S: _b,
    M: Sb
  };
  function hb() {
    var t = Ca.f(), e = rc();
    return t || e;
  }
  function pb(t) {
    var e = La(t);
    e !== null && e.tag === 5 && e.type === "form" ? Em(e) : Ca.r(t);
  }
  var is = typeof document > "u" ? null : document;
  function sy(t, e, a) {
    var o = is;
    if (o && typeof e == "string" && e) {
      var f = xe(e);
      f = 'link[rel="' + t + '"][href="' + f + '"]', typeof a == "string" && (f += '[crossorigin="' + a + '"]'), oy.has(f) || (oy.add(f), t = { rel: t, crossOrigin: a, href: e }, o.querySelector(f) === null && (e = o.createElement("link"), fn(e, "link", t), qe(e), o.head.appendChild(e)));
    }
  }
  function mb(t) {
    Ca.D(t), sy("dns-prefetch", t, null);
  }
  function gb(t, e) {
    Ca.C(t, e), sy("preconnect", t, e);
  }
  function yb(t, e, a) {
    Ca.L(t, e, a);
    var o = is;
    if (o && t && e) {
      var f = 'link[rel="preload"][as="' + xe(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (f += '[imagesrcset="' + xe(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (f += '[imagesizes="' + xe(
        a.imageSizes
      ) + '"]')) : f += '[href="' + xe(t) + '"]';
      var h = f;
      switch (e) {
        case "style":
          h = as(t);
          break;
        case "script":
          h = rs(t);
      }
      ui.has(h) || (t = x(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), ui.set(h, t), o.querySelector(f) !== null || e === "style" && o.querySelector(bl(h)) || e === "script" && o.querySelector(Sl(h)) || (e = o.createElement("link"), fn(e, "link", t), qe(e), o.head.appendChild(e)));
    }
  }
  function vb(t, e) {
    Ca.m(t, e);
    var a = is;
    if (a && t) {
      var o = e && typeof e.as == "string" ? e.as : "script", f = 'link[rel="modulepreload"][as="' + xe(o) + '"][href="' + xe(t) + '"]', h = f;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          h = rs(t);
      }
      if (!ui.has(h) && (t = x({ rel: "modulepreload", href: t }, e), ui.set(h, t), a.querySelector(f) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Sl(h)))
              return;
        }
        o = a.createElement("link"), fn(o, "link", t), qe(o), a.head.appendChild(o);
      }
    }
  }
  function _b(t, e, a) {
    Ca.S(t, e, a);
    var o = is;
    if (o && t) {
      var f = Ba(o).hoistableStyles, h = as(t);
      e = e || "default";
      var _ = f.get(h);
      if (!_) {
        var C = { loading: 0, preload: null };
        if (_ = o.querySelector(
          bl(h)
        ))
          C.loading = 5;
        else {
          t = x(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = ui.get(h)) && ah(t, a);
          var N = _ = o.createElement("link");
          qe(N), fn(N, "link", t), N._p = new Promise(function(X, rt) {
            N.onload = X, N.onerror = rt;
          }), N.addEventListener("load", function() {
            C.loading |= 1;
          }), N.addEventListener("error", function() {
            C.loading |= 2;
          }), C.loading |= 4, mc(_, e, o);
        }
        _ = {
          type: "stylesheet",
          instance: _,
          count: 1,
          state: C
        }, f.set(h, _);
      }
    }
  }
  function bb(t, e) {
    Ca.X(t, e);
    var a = is;
    if (a && t) {
      var o = Ba(a).hoistableScripts, f = rs(t), h = o.get(f);
      h || (h = a.querySelector(Sl(f)), h || (t = x({ src: t, async: !0 }, e), (e = ui.get(f)) && rh(t, e), h = a.createElement("script"), qe(h), fn(h, "link", t), a.head.appendChild(h)), h = {
        type: "script",
        instance: h,
        count: 1,
        state: null
      }, o.set(f, h));
    }
  }
  function Sb(t, e) {
    Ca.M(t, e);
    var a = is;
    if (a && t) {
      var o = Ba(a).hoistableScripts, f = rs(t), h = o.get(f);
      h || (h = a.querySelector(Sl(f)), h || (t = x({ src: t, async: !0, type: "module" }, e), (e = ui.get(f)) && rh(t, e), h = a.createElement("script"), qe(h), fn(h, "link", t), a.head.appendChild(h)), h = {
        type: "script",
        instance: h,
        count: 1,
        state: null
      }, o.set(f, h));
    }
  }
  function ly(t, e, a, o) {
    var f = (f = mt.current) ? pc(f) : null;
    if (!f) throw Error(u(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (e = as(a.href), a = Ba(
          f
        ).hoistableStyles, o = a.get(e), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(e, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = as(a.href);
          var h = Ba(
            f
          ).hoistableStyles, _ = h.get(t);
          if (_ || (f = f.ownerDocument || f, _ = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, h.set(t, _), (h = f.querySelector(
            bl(t)
          )) && !h._p && (_.instance = h, _.state.loading = 5), ui.has(t) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, ui.set(t, a), h || xb(
            f,
            t,
            a,
            _.state
          ))), e && o === null)
            throw Error(u(528, ""));
          return _;
        }
        if (e && o !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = rs(a), a = Ba(
          f
        ).hoistableScripts, o = a.get(e), o || (o = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(e, o)), o) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, t));
    }
  }
  function as(t) {
    return 'href="' + xe(t) + '"';
  }
  function bl(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function uy(t) {
    return x({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function xb(t, e, a, o) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? o.loading = 1 : (e = t.createElement("link"), o.preload = e, e.addEventListener("load", function() {
      return o.loading |= 1;
    }), e.addEventListener("error", function() {
      return o.loading |= 2;
    }), fn(e, "link", a), qe(e), t.head.appendChild(e));
  }
  function rs(t) {
    return '[src="' + xe(t) + '"]';
  }
  function Sl(t) {
    return "script[async]" + t;
  }
  function cy(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var o = t.querySelector(
            'style[data-href~="' + xe(a.href) + '"]'
          );
          if (o)
            return e.instance = o, qe(o), o;
          var f = x({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return o = (t.ownerDocument || t).createElement(
            "style"
          ), qe(o), fn(o, "style", f), mc(o, a.precedence, t), e.instance = o;
        case "stylesheet":
          f = as(a.href);
          var h = t.querySelector(
            bl(f)
          );
          if (h)
            return e.state.loading |= 4, e.instance = h, qe(h), h;
          o = uy(a), (f = ui.get(f)) && ah(o, f), h = (t.ownerDocument || t).createElement("link"), qe(h);
          var _ = h;
          return _._p = new Promise(function(C, N) {
            _.onload = C, _.onerror = N;
          }), fn(h, "link", o), e.state.loading |= 4, mc(h, a.precedence, t), e.instance = h;
        case "script":
          return h = rs(a.src), (f = t.querySelector(
            Sl(h)
          )) ? (e.instance = f, qe(f), f) : (o = a, (f = ui.get(h)) && (o = x({}, a), rh(o, f)), t = t.ownerDocument || t, f = t.createElement("script"), qe(f), fn(f, "link", o), t.head.appendChild(f), e.instance = f);
        case "void":
          return null;
        default:
          throw Error(u(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (o = e.instance, e.state.loading |= 4, mc(o, a.precedence, t));
    return e.instance;
  }
  function mc(t, e, a) {
    for (var o = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), f = o.length ? o[o.length - 1] : null, h = f, _ = 0; _ < o.length; _++) {
      var C = o[_];
      if (C.dataset.precedence === e) h = C;
      else if (h !== f) break;
    }
    h ? h.parentNode.insertBefore(t, h.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function ah(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function rh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var gc = null;
  function fy(t, e, a) {
    if (gc === null) {
      var o = /* @__PURE__ */ new Map(), f = gc = /* @__PURE__ */ new Map();
      f.set(a, o);
    } else
      f = gc, o = f.get(a), o || (o = /* @__PURE__ */ new Map(), f.set(a, o));
    if (o.has(t)) return o;
    for (o.set(t, null), a = a.getElementsByTagName(t), f = 0; f < a.length; f++) {
      var h = a[f];
      if (!(h[Rr] || h[$e] || t === "link" && h.getAttribute("rel") === "stylesheet") && h.namespaceURI !== "http://www.w3.org/2000/svg") {
        var _ = h.getAttribute(e) || "";
        _ = t + _;
        var C = o.get(_);
        C ? C.push(h) : o.set(_, [h]);
      }
    }
    return o;
  }
  function dy(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Eb(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function hy(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Tb(t, e, a, o) {
    if (a.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var f = as(o.href), h = e.querySelector(
          bl(f)
        );
        if (h) {
          e = h._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = yc.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = h, qe(h);
          return;
        }
        h = e.ownerDocument || e, o = uy(o), (f = ui.get(f)) && ah(o, f), h = h.createElement("link"), qe(h);
        var _ = h;
        _._p = new Promise(function(C, N) {
          _.onload = C, _.onerror = N;
        }), fn(h, "link", o), a.instance = h;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = yc.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var oh = 0;
  function Cb(t, e) {
    return t.stylesheets && t.count === 0 && _c(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var o = setTimeout(function() {
        if (t.stylesheets && _c(t, t.stylesheets), t.unsuspend) {
          var h = t.unsuspend;
          t.unsuspend = null, h();
        }
      }, 6e4 + e);
      0 < t.imgBytes && oh === 0 && (oh = 62500 * rb());
      var f = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && _c(t, t.stylesheets), t.unsuspend)) {
            var h = t.unsuspend;
            t.unsuspend = null, h();
          }
        },
        (t.imgBytes > oh ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(o), clearTimeout(f);
      };
    } : null;
  }
  function yc() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) _c(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var vc = null;
  function _c(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, vc = /* @__PURE__ */ new Map(), e.forEach(wb, t), vc = null, yc.call(t));
  }
  function wb(t, e) {
    if (!(e.state.loading & 4)) {
      var a = vc.get(t);
      if (a) var o = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), vc.set(t, a);
        for (var f = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), h = 0; h < f.length; h++) {
          var _ = f[h];
          (_.nodeName === "LINK" || _.getAttribute("media") !== "not all") && (a.set(_.dataset.precedence, _), o = _);
        }
        o && a.set(null, o);
      }
      f = e.instance, _ = f.getAttribute("data-precedence"), h = a.get(_) || o, h === o && a.set(null, f), a.set(_, f), this.count++, o = yc.bind(this), f.addEventListener("load", o), f.addEventListener("error", o), h ? h.parentNode.insertBefore(f, h.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(f, t.firstChild)), e.state.loading |= 4;
    }
  }
  var xl = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: J,
    _currentValue2: J,
    _threadCount: 0
  };
  function Mb(t, e, a, o, f, h, _, C, N) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ts(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ts(0), this.hiddenUpdates = Ts(null), this.identifierPrefix = o, this.onUncaughtError = f, this.onCaughtError = h, this.onRecoverableError = _, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function py(t, e, a, o, f, h, _, C, N, X, rt, ct) {
    return t = new Mb(
      t,
      e,
      a,
      _,
      N,
      X,
      rt,
      ct,
      C
    ), e = 1, h === !0 && (e |= 24), h = gn(3, null, null, e), t.current = h, h.stateNode = t, e = Hf(), e.refCount++, t.pooledCache = e, e.refCount++, h.memoizedState = {
      element: o,
      isDehydrated: a,
      cache: e
    }, qf(h), t;
  }
  function my(t) {
    return t ? (t = fa, t) : fa;
  }
  function gy(t, e, a, o, f, h) {
    f = my(f), o.context === null ? o.context = f : o.pendingContext = f, o = Wa(e), o.payload = { element: a }, h = h === void 0 ? null : h, h !== null && (o.callback = h), a = Ja(t, o, e), a !== null && (Dn(a, t, e), tl(a, t, e));
  }
  function yy(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function sh(t, e) {
    yy(t, e), (t = t.alternate) && yy(t, e);
  }
  function vy(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ri(t, 67108864);
      e !== null && Dn(e, t, 67108864), sh(t, 67108864);
    }
  }
  function _y(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Vn();
      e = Cn(e);
      var a = ri(t, e);
      a !== null && Dn(a, t, e), sh(t, e);
    }
  }
  var bc = !0;
  function Rb(t, e, a, o) {
    var f = j.T;
    j.T = null;
    var h = st.p;
    try {
      st.p = 2, lh(t, e, a, o);
    } finally {
      st.p = h, j.T = f;
    }
  }
  function zb(t, e, a, o) {
    var f = j.T;
    j.T = null;
    var h = st.p;
    try {
      st.p = 8, lh(t, e, a, o);
    } finally {
      st.p = h, j.T = f;
    }
  }
  function lh(t, e, a, o) {
    if (bc) {
      var f = uh(o);
      if (f === null)
        Xd(
          t,
          e,
          o,
          Sc,
          a
        ), Sy(t, o);
      else if (Ob(
        f,
        t,
        e,
        a,
        o
      ))
        o.stopPropagation();
      else if (Sy(t, o), e & 4 && -1 < Ab.indexOf(t)) {
        for (; f !== null; ) {
          var h = La(f);
          if (h !== null)
            switch (h.tag) {
              case 3:
                if (h = h.stateNode, h.current.memoizedState.isDehydrated) {
                  var _ = na(h.pendingLanes);
                  if (_ !== 0) {
                    var C = h;
                    for (C.pendingLanes |= 2, C.entangledLanes |= 2; _; ) {
                      var N = 1 << 31 - bn(_);
                      C.entanglements[1] |= N, _ &= ~N;
                    }
                    qi(h), (ne & 6) === 0 && (ic = Je() + 500, gl(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = ri(h, 2), C !== null && Dn(C, h, 2), rc(), sh(h, 2);
            }
          if (h = uh(o), h === null && Xd(
            t,
            e,
            o,
            Sc,
            a
          ), h === f) break;
          f = h;
        }
        f !== null && o.stopPropagation();
      } else
        Xd(
          t,
          e,
          o,
          null,
          a
        );
    }
  }
  function uh(t) {
    return t = Br(t), ch(t);
  }
  var Sc = null;
  function ch(t) {
    if (Sc = null, t = ra(t), t !== null) {
      var e = p(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = g(e), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = v(e), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Sc = t, null;
  }
  function by(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (_o()) {
          case ea:
            return 2;
          case Oa:
            return 8;
          case Re:
          case tn:
            return 32;
          case Ke:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var fh = !1, cr = null, fr = null, dr = null, El = /* @__PURE__ */ new Map(), Tl = /* @__PURE__ */ new Map(), hr = [], Ab = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Sy(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        cr = null;
        break;
      case "dragenter":
      case "dragleave":
        fr = null;
        break;
      case "mouseover":
      case "mouseout":
        dr = null;
        break;
      case "pointerover":
      case "pointerout":
        El.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Tl.delete(e.pointerId);
    }
  }
  function Cl(t, e, a, o, f, h) {
    return t === null || t.nativeEvent !== h ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: o,
      nativeEvent: h,
      targetContainers: [f]
    }, e !== null && (e = La(e), e !== null && vy(e)), t) : (t.eventSystemFlags |= o, e = t.targetContainers, f !== null && e.indexOf(f) === -1 && e.push(f), t);
  }
  function Ob(t, e, a, o, f) {
    switch (e) {
      case "focusin":
        return cr = Cl(
          cr,
          t,
          e,
          a,
          o,
          f
        ), !0;
      case "dragenter":
        return fr = Cl(
          fr,
          t,
          e,
          a,
          o,
          f
        ), !0;
      case "mouseover":
        return dr = Cl(
          dr,
          t,
          e,
          a,
          o,
          f
        ), !0;
      case "pointerover":
        var h = f.pointerId;
        return El.set(
          h,
          Cl(
            El.get(h) || null,
            t,
            e,
            a,
            o,
            f
          )
        ), !0;
      case "gotpointercapture":
        return h = f.pointerId, Tl.set(
          h,
          Cl(
            Tl.get(h) || null,
            t,
            e,
            a,
            o,
            f
          )
        ), !0;
    }
    return !1;
  }
  function xy(t) {
    var e = ra(t.target);
    if (e !== null) {
      var a = p(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = g(a), e !== null) {
            t.blockedOn = e, ws(t.priority, function() {
              _y(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = v(a), e !== null) {
            t.blockedOn = e, ws(t.priority, function() {
              _y(a);
            });
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function xc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = uh(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var o = new a.constructor(
          a.type,
          a
        );
        To = o, a.target.dispatchEvent(o), To = null;
      } else
        return e = La(a), e !== null && vy(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function Ey(t, e, a) {
    xc(t) && a.delete(e);
  }
  function Lb() {
    fh = !1, cr !== null && xc(cr) && (cr = null), fr !== null && xc(fr) && (fr = null), dr !== null && xc(dr) && (dr = null), El.forEach(Ey), Tl.forEach(Ey);
  }
  function Ec(t, e) {
    t.blockedOn === e && (t.blockedOn = null, fh || (fh = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      Lb
    )));
  }
  var Tc = null;
  function Ty(t) {
    Tc !== t && (Tc = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        Tc === t && (Tc = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], o = t[e + 1], f = t[e + 2];
          if (typeof o != "function") {
            if (ch(o || a) === null)
              continue;
            break;
          }
          var h = La(a);
          h !== null && (t.splice(e, 3), e -= 3, ud(
            h,
            {
              pending: !0,
              data: f,
              method: a.method,
              action: o
            },
            o,
            f
          ));
        }
      }
    ));
  }
  function os(t) {
    function e(N) {
      return Ec(N, t);
    }
    cr !== null && Ec(cr, t), fr !== null && Ec(fr, t), dr !== null && Ec(dr, t), El.forEach(e), Tl.forEach(e);
    for (var a = 0; a < hr.length; a++) {
      var o = hr[a];
      o.blockedOn === t && (o.blockedOn = null);
    }
    for (; 0 < hr.length && (a = hr[0], a.blockedOn === null); )
      xy(a), a.blockedOn === null && hr.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (o = 0; o < a.length; o += 3) {
        var f = a[o], h = a[o + 1], _ = f[nn] || null;
        if (typeof h == "function")
          _ || Ty(a);
        else if (_) {
          var C = null;
          if (h && h.hasAttribute("formAction")) {
            if (f = h, _ = h[nn] || null)
              C = _.formAction;
            else if (ch(f) !== null) continue;
          } else C = _.action;
          typeof C == "function" ? a[o + 1] = C : (a.splice(o, 3), o -= 3), Ty(a);
        }
      }
  }
  function Cy() {
    function t(h) {
      h.canIntercept && h.info === "react-transition" && h.intercept({
        handler: function() {
          return new Promise(function(_) {
            return f = _;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      f !== null && (f(), f = null), o || setTimeout(a, 20);
    }
    function a() {
      if (!o && !navigation.transition) {
        var h = navigation.currentEntry;
        h && h.url != null && navigation.navigate(h.url, {
          state: h.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var o = !1, f = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function() {
        o = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), f !== null && (f(), f = null);
      };
    }
  }
  function dh(t) {
    this._internalRoot = t;
  }
  Cc.prototype.render = dh.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(u(409));
    var a = e.current, o = Vn();
    gy(a, o, t, e, null, null);
  }, Cc.prototype.unmount = dh.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      gy(t.current, 2, null, t, null, null), rc(), e[aa] = null;
    }
  };
  function Cc(t) {
    this._internalRoot = t;
  }
  Cc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Cs();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < hr.length && e !== 0 && e < hr[a].priority; a++) ;
      hr.splice(a, 0, t), a === 0 && xy(t);
    }
  };
  var wy = s.version;
  if (wy !== "19.2.8")
    throw Error(
      u(
        527,
        wy,
        "19.2.8"
      )
    );
  st.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(u(188)) : (t = Object.keys(t).join(","), Error(u(268, t)));
    return t = S(e), t = t !== null ? T(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Bb = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: j,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wc.isDisabled && wc.supportsFiber)
      try {
        en = wc.inject(
          Bb
        ), sn = wc;
      } catch {
      }
  }
  return Ol.createRoot = function(t, e) {
    if (!d(t)) throw Error(u(299));
    var a = !1, o = "", f = Bm, h = km, _ = Nm;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (o = e.identifierPrefix), e.onUncaughtError !== void 0 && (f = e.onUncaughtError), e.onCaughtError !== void 0 && (h = e.onCaughtError), e.onRecoverableError !== void 0 && (_ = e.onRecoverableError)), e = py(
      t,
      1,
      !1,
      null,
      null,
      a,
      o,
      null,
      f,
      h,
      _,
      Cy
    ), t[aa] = e.current, Vd(t), new dh(e);
  }, Ol.hydrateRoot = function(t, e, a) {
    if (!d(t)) throw Error(u(299));
    var o = !1, f = "", h = Bm, _ = km, C = Nm, N = null;
    return a != null && (a.unstable_strictMode === !0 && (o = !0), a.identifierPrefix !== void 0 && (f = a.identifierPrefix), a.onUncaughtError !== void 0 && (h = a.onUncaughtError), a.onCaughtError !== void 0 && (_ = a.onCaughtError), a.onRecoverableError !== void 0 && (C = a.onRecoverableError), a.formState !== void 0 && (N = a.formState)), e = py(
      t,
      1,
      !0,
      e,
      a ?? null,
      o,
      f,
      N,
      h,
      _,
      C,
      Cy
    ), e.context = my(null), a = e.current, o = Vn(), o = Cn(o), f = Wa(o), f.callback = null, Ja(a, f, o), a = o, e.current.lanes = a, ia(e, a), qi(e), t[aa] = e.current, Vd(t), new Cc(e);
  }, Ol.version = "19.2.8", Ol;
}
var Bv;
function xC() {
  if (Bv) return zh.exports;
  Bv = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (s) {
        console.error(s);
      }
  }
  return i(), zh.exports = SC(), zh.exports;
}
var EC = xC();
const TC = /* @__PURE__ */ Wc(EC);
function CC() {
  return q_;
}
const Tn = TT;
function Wn(i) {
  return xT(i);
}
function wC(i) {
  return Fn("MuiSvgIcon", i);
}
Un("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const MC = (i) => {
  const {
    color: s,
    fontSize: l,
    classes: u
  } = i, d = {
    root: ["root", s !== "inherit" && `color${Lt(s)}`, `fontSize${Lt(l)}`]
  };
  return pi(d, wC, u);
}, RC = _e("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, l.color !== "inherit" && s[`color${Lt(l.color)}`], s[`fontSize${Lt(l.fontSize)}`]];
  }
})(Tn(({
  theme: i
}) => {
  var s, l, u, d, p, g, v, b, S, T, x, z, k, A;
  return {
    userSelect: "none",
    width: "1em",
    height: "1em",
    display: "inline-block",
    flexShrink: 0,
    transition: (d = (s = i.transitions) == null ? void 0 : s.create) == null ? void 0 : d.call(s, "fill", {
      duration: (u = (l = (i.vars ?? i).transitions) == null ? void 0 : l.duration) == null ? void 0 : u.shorter
    }),
    variants: [
      {
        props: (R) => !R.hasSvgAsChild,
        style: {
          // the <svg> will define the property that has `currentColor`
          // for example heroicons uses fill="none" and stroke="currentColor"
          fill: "currentColor"
        }
      },
      {
        props: {
          fontSize: "inherit"
        },
        style: {
          fontSize: "inherit"
        }
      },
      {
        props: {
          fontSize: "small"
        },
        style: {
          fontSize: ((g = (p = i.typography) == null ? void 0 : p.pxToRem) == null ? void 0 : g.call(p, 20)) || "1.25rem"
        }
      },
      {
        props: {
          fontSize: "medium"
        },
        style: {
          fontSize: ((b = (v = i.typography) == null ? void 0 : v.pxToRem) == null ? void 0 : b.call(v, 24)) || "1.5rem"
        }
      },
      {
        props: {
          fontSize: "large"
        },
        style: {
          fontSize: ((T = (S = i.typography) == null ? void 0 : S.pxToRem) == null ? void 0 : T.call(S, 35)) || "2.1875rem"
        }
      },
      // TODO v5 deprecate color prop, v6 remove for sx
      ...Object.entries((i.vars ?? i).palette).filter(([, R]) => R && R.main).map(([R]) => {
        var D, H;
        return {
          props: {
            color: R
          },
          style: {
            color: (H = (D = (i.vars ?? i).palette) == null ? void 0 : D[R]) == null ? void 0 : H.main
          }
        };
      }),
      {
        props: {
          color: "action"
        },
        style: {
          color: (z = (x = (i.vars ?? i).palette) == null ? void 0 : x.action) == null ? void 0 : z.active
        }
      },
      {
        props: {
          color: "disabled"
        },
        style: {
          color: (A = (k = (i.vars ?? i).palette) == null ? void 0 : k.action) == null ? void 0 : A.disabled
        }
      },
      {
        props: {
          color: "inherit"
        },
        style: {
          color: void 0
        }
      }
    ]
  };
})), Yh = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiSvgIcon"
  }), {
    children: d,
    className: p,
    color: g = "inherit",
    component: v = "svg",
    fontSize: b = "medium",
    htmlColor: S,
    inheritViewBox: T = !1,
    titleAccess: x,
    viewBox: z = "0 0 24 24",
    ...k
  } = u, A = /* @__PURE__ */ M.isValidElement(d) && d.type === "svg", R = {
    ...u,
    color: g,
    component: v,
    fontSize: b,
    instanceFontSize: s.fontSize,
    inheritViewBox: T,
    viewBox: z,
    hasSvgAsChild: A
  }, D = {};
  T || (D.viewBox = z);
  const H = MC(R);
  return /* @__PURE__ */ pt.jsxs(RC, {
    as: v,
    className: re(H.root, p),
    focusable: "false",
    color: S,
    "aria-hidden": x ? void 0 : !0,
    role: x ? "img" : void 0,
    ref: l,
    ...D,
    ...k,
    ...A && d.props,
    ownerState: R,
    children: [A ? d.props.children : d, x ? /* @__PURE__ */ pt.jsx("title", {
      children: x
    }) : null]
  });
});
Yh.muiName = "SvgIcon";
function yf(i, s) {
  function l(u, d) {
    return /* @__PURE__ */ pt.jsx(Yh, {
      "data-testid": `${s}Icon`,
      ref: d,
      ...u,
      children: i
    });
  }
  return l.muiName = Yh.muiName, /* @__PURE__ */ M.memo(/* @__PURE__ */ M.forwardRef(l));
}
function zC(i, s) {
  if (!i)
    return s;
  if (typeof i == "function" || typeof s == "function")
    return (d) => {
      const p = typeof s == "function" ? s(d) : s, g = typeof i == "function" ? i({
        ...d,
        ...p
      }) : i, v = re(d == null ? void 0 : d.className, p == null ? void 0 : p.className, g == null ? void 0 : g.className);
      return {
        ...p,
        ...g,
        ...!!v && {
          className: v
        },
        ...(p == null ? void 0 : p.style) && (g == null ? void 0 : g.style) && {
          style: {
            ...p.style,
            ...g.style
          }
        },
        ...(p == null ? void 0 : p.sx) && (g == null ? void 0 : g.sx) && {
          sx: [...Array.isArray(p.sx) ? p.sx : [p.sx], ...Array.isArray(g.sx) ? g.sx : [g.sx]]
        }
      };
    };
  const l = s, u = re(l == null ? void 0 : l.className, i == null ? void 0 : i.className);
  return {
    ...s,
    ...i,
    ...!!u && {
      className: u
    },
    ...(l == null ? void 0 : l.style) && (i == null ? void 0 : i.style) && {
      style: {
        ...l.style,
        ...i.style
      }
    },
    ...(l == null ? void 0 : l.sx) && (i == null ? void 0 : i.sx) && {
      sx: [...Array.isArray(l.sx) ? l.sx : [l.sx], ...Array.isArray(i.sx) ? i.sx : [i.sx]]
    }
  };
}
function d0(i, s) {
  if (i == null) return {};
  var l = {};
  for (var u in i) if ({}.hasOwnProperty.call(i, u)) {
    if (s.indexOf(u) !== -1) continue;
    l[u] = i[u];
  }
  return l;
}
function Ih(i, s) {
  return Ih = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(l, u) {
    return l.__proto__ = u, l;
  }, Ih(i, s);
}
function h0(i, s) {
  i.prototype = Object.create(s.prototype), i.prototype.constructor = i, Ih(i, s);
}
const kv = {
  disabled: !1
}, Xc = zt.createContext(null);
var AC = function(s) {
  return s.scrollTop;
}, Nl = "unmounted", fo = "exited", ho = "entering", ps = "entered", Vh = "exiting", ta = /* @__PURE__ */ (function(i) {
  h0(s, i);
  function s(u, d) {
    var p;
    p = i.call(this, u, d) || this;
    var g = d, v = g && !g.isMounting ? u.enter : u.appear, b;
    return p.appearStatus = null, u.in ? v ? (b = fo, p.appearStatus = ho) : b = ps : u.unmountOnExit || u.mountOnEnter ? b = Nl : b = fo, p.state = {
      status: b
    }, p.nextCallback = null, p;
  }
  s.getDerivedStateFromProps = function(d, p) {
    var g = d.in;
    return g && p.status === Nl ? {
      status: fo
    } : null;
  };
  var l = s.prototype;
  return l.componentDidMount = function() {
    this.updateStatus(!0, this.appearStatus);
  }, l.componentDidUpdate = function(d) {
    var p = null;
    if (d !== this.props) {
      var g = this.state.status;
      this.props.in ? g !== ho && g !== ps && (p = ho) : (g === ho || g === ps) && (p = Vh);
    }
    this.updateStatus(!1, p);
  }, l.componentWillUnmount = function() {
    this.cancelNextCallback();
  }, l.getTimeouts = function() {
    var d = this.props.timeout, p, g, v;
    return p = g = v = d, d != null && typeof d != "number" && (p = d.exit, g = d.enter, v = d.appear !== void 0 ? d.appear : g), {
      exit: p,
      enter: g,
      appear: v
    };
  }, l.updateStatus = function(d, p) {
    if (d === void 0 && (d = !1), p !== null)
      if (this.cancelNextCallback(), p === ho) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var g = this.props.nodeRef ? this.props.nodeRef.current : Rc.findDOMNode(this);
          g && AC(g);
        }
        this.performEnter(d);
      } else
        this.performExit();
    else this.props.unmountOnExit && this.state.status === fo && this.setState({
      status: Nl
    });
  }, l.performEnter = function(d) {
    var p = this, g = this.props.enter, v = this.context ? this.context.isMounting : d, b = this.props.nodeRef ? [v] : [Rc.findDOMNode(this), v], S = b[0], T = b[1], x = this.getTimeouts(), z = v ? x.appear : x.enter;
    if (!d && !g || kv.disabled) {
      this.safeSetState({
        status: ps
      }, function() {
        p.props.onEntered(S);
      });
      return;
    }
    this.props.onEnter(S, T), this.safeSetState({
      status: ho
    }, function() {
      p.props.onEntering(S, T), p.onTransitionEnd(z, function() {
        p.safeSetState({
          status: ps
        }, function() {
          p.props.onEntered(S, T);
        });
      });
    });
  }, l.performExit = function() {
    var d = this, p = this.props.exit, g = this.getTimeouts(), v = this.props.nodeRef ? void 0 : Rc.findDOMNode(this);
    if (!p || kv.disabled) {
      this.safeSetState({
        status: fo
      }, function() {
        d.props.onExited(v);
      });
      return;
    }
    this.props.onExit(v), this.safeSetState({
      status: Vh
    }, function() {
      d.props.onExiting(v), d.onTransitionEnd(g.exit, function() {
        d.safeSetState({
          status: fo
        }, function() {
          d.props.onExited(v);
        });
      });
    });
  }, l.cancelNextCallback = function() {
    this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
  }, l.safeSetState = function(d, p) {
    p = this.setNextCallback(p), this.setState(d, p);
  }, l.setNextCallback = function(d) {
    var p = this, g = !0;
    return this.nextCallback = function(v) {
      g && (g = !1, p.nextCallback = null, d(v));
    }, this.nextCallback.cancel = function() {
      g = !1;
    }, this.nextCallback;
  }, l.onTransitionEnd = function(d, p) {
    this.setNextCallback(p);
    var g = this.props.nodeRef ? this.props.nodeRef.current : Rc.findDOMNode(this), v = d == null && !this.props.addEndListener;
    if (!g || v) {
      setTimeout(this.nextCallback, 0);
      return;
    }
    if (this.props.addEndListener) {
      var b = this.props.nodeRef ? [this.nextCallback] : [g, this.nextCallback], S = b[0], T = b[1];
      this.props.addEndListener(S, T);
    }
    d != null && setTimeout(this.nextCallback, d);
  }, l.render = function() {
    var d = this.state.status;
    if (d === Nl)
      return null;
    var p = this.props, g = p.children;
    p.in, p.mountOnEnter, p.unmountOnExit, p.appear, p.enter, p.exit, p.timeout, p.addEndListener, p.onEnter, p.onEntering, p.onEntered, p.onExit, p.onExiting, p.onExited, p.nodeRef;
    var v = d0(p, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
    return (
      // allows for nested Transitions
      /* @__PURE__ */ zt.createElement(Xc.Provider, {
        value: null
      }, typeof g == "function" ? g(d, v) : zt.cloneElement(zt.Children.only(g), v))
    );
  }, s;
})(zt.Component);
ta.contextType = Xc;
ta.propTypes = {};
function hs() {
}
ta.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: hs,
  onEntering: hs,
  onEntered: hs,
  onExit: hs,
  onExiting: hs,
  onExited: hs
};
ta.UNMOUNTED = Nl;
ta.EXITED = fo;
ta.ENTERING = ho;
ta.ENTERED = ps;
ta.EXITING = Vh;
function OC(i) {
  if (i === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return i;
}
function Ap(i, s) {
  var l = function(p) {
    return s && M.isValidElement(p) ? s(p) : p;
  }, u = /* @__PURE__ */ Object.create(null);
  return i && M.Children.map(i, function(d) {
    return d;
  }).forEach(function(d) {
    u[d.key] = l(d);
  }), u;
}
function LC(i, s) {
  i = i || {}, s = s || {};
  function l(T) {
    return T in s ? s[T] : i[T];
  }
  var u = /* @__PURE__ */ Object.create(null), d = [];
  for (var p in i)
    p in s ? d.length && (u[p] = d, d = []) : d.push(p);
  var g, v = {};
  for (var b in s) {
    if (u[b])
      for (g = 0; g < u[b].length; g++) {
        var S = u[b][g];
        v[u[b][g]] = l(S);
      }
    v[b] = l(b);
  }
  for (g = 0; g < d.length; g++)
    v[d[g]] = l(d[g]);
  return v;
}
function mo(i, s, l) {
  return l[s] != null ? l[s] : i.props[s];
}
function BC(i, s) {
  return Ap(i.children, function(l) {
    return M.cloneElement(l, {
      onExited: s.bind(null, l),
      in: !0,
      appear: mo(l, "appear", i),
      enter: mo(l, "enter", i),
      exit: mo(l, "exit", i)
    });
  });
}
function kC(i, s, l) {
  var u = Ap(i.children), d = LC(s, u);
  return Object.keys(d).forEach(function(p) {
    var g = d[p];
    if (M.isValidElement(g)) {
      var v = p in s, b = p in u, S = s[p], T = M.isValidElement(S) && !S.props.in;
      b && (!v || T) ? d[p] = M.cloneElement(g, {
        onExited: l.bind(null, g),
        in: !0,
        exit: mo(g, "exit", i),
        enter: mo(g, "enter", i)
      }) : !b && v && !T ? d[p] = M.cloneElement(g, {
        in: !1
      }) : b && v && M.isValidElement(S) && (d[p] = M.cloneElement(g, {
        onExited: l.bind(null, g),
        in: S.props.in,
        exit: mo(g, "exit", i),
        enter: mo(g, "enter", i)
      }));
    }
  }), d;
}
var NC = Object.values || function(i) {
  return Object.keys(i).map(function(s) {
    return i[s];
  });
}, DC = {
  component: "div",
  childFactory: function(s) {
    return s;
  }
}, Op = /* @__PURE__ */ (function(i) {
  h0(s, i);
  function s(u, d) {
    var p;
    p = i.call(this, u, d) || this;
    var g = p.handleExited.bind(OC(p));
    return p.state = {
      contextValue: {
        isMounting: !0
      },
      handleExited: g,
      firstRender: !0
    }, p;
  }
  var l = s.prototype;
  return l.componentDidMount = function() {
    this.mounted = !0, this.setState({
      contextValue: {
        isMounting: !1
      }
    });
  }, l.componentWillUnmount = function() {
    this.mounted = !1;
  }, s.getDerivedStateFromProps = function(d, p) {
    var g = p.children, v = p.handleExited, b = p.firstRender;
    return {
      children: b ? BC(d, v) : kC(d, g, v),
      firstRender: !1
    };
  }, l.handleExited = function(d, p) {
    var g = Ap(this.props.children);
    d.key in g || (d.props.onExited && d.props.onExited(p), this.mounted && this.setState(function(v) {
      var b = Yc({}, v.children);
      return delete b[d.key], {
        children: b
      };
    }));
  }, l.render = function() {
    var d = this.props, p = d.component, g = d.childFactory, v = d0(d, ["component", "childFactory"]), b = this.state.contextValue, S = NC(this.state.children).map(g);
    return delete v.appear, delete v.enter, delete v.exit, p === null ? /* @__PURE__ */ zt.createElement(Xc.Provider, {
      value: b
    }, S) : /* @__PURE__ */ zt.createElement(Xc.Provider, {
      value: b
    }, /* @__PURE__ */ zt.createElement(p, v, S));
  }, s;
})(zt.Component);
Op.propTypes = {};
Op.defaultProps = DC;
const p0 = (i) => i.scrollTop;
function Kc(i, s) {
  const {
    timeout: l,
    easing: u,
    style: d = {}
  } = i;
  return {
    duration: d.transitionDuration ?? (typeof l == "number" ? l : l[s.mode] || 0),
    easing: d.transitionTimingFunction ?? (typeof u == "object" ? u[s.mode] : u),
    delay: d.transitionDelay
  };
}
function PC(i) {
  return Fn("MuiPaper", i);
}
Un("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const UC = (i) => {
  const {
    square: s,
    elevation: l,
    variant: u,
    classes: d
  } = i, p = {
    root: ["root", u, !s && "rounded", u === "elevation" && `elevation${l}`]
  };
  return pi(p, PC, d);
}, HC = _e("div", {
  name: "MuiPaper",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, s[l.variant], !l.square && s.rounded, l.variant === "elevation" && s[`elevation${l.elevation}`]];
  }
})(Tn(({
  theme: i
}) => ({
  backgroundColor: (i.vars || i).palette.background.paper,
  color: (i.vars || i).palette.text.primary,
  transition: i.transitions.create("box-shadow"),
  variants: [{
    props: ({
      ownerState: s
    }) => !s.square,
    style: {
      borderRadius: i.shape.borderRadius
    }
  }, {
    props: {
      variant: "outlined"
    },
    style: {
      border: `1px solid ${(i.vars || i).palette.divider}`
    }
  }, {
    props: {
      variant: "elevation"
    },
    style: {
      boxShadow: "var(--Paper-shadow)",
      backgroundImage: "var(--Paper-overlay)"
    }
  }]
}))), ZC = /* @__PURE__ */ M.forwardRef(function(s, l) {
  var k;
  const u = Wn({
    props: s,
    name: "MuiPaper"
  }), d = eu(), {
    className: p,
    component: g = "div",
    elevation: v = 1,
    square: b = !1,
    variant: S = "elevation",
    ...T
  } = u, x = {
    ...u,
    component: g,
    elevation: v,
    square: b,
    variant: S
  }, z = UC(x);
  return /* @__PURE__ */ pt.jsx(HC, {
    as: g,
    ownerState: x,
    className: re(z.root, p),
    ref: l,
    ...T,
    style: {
      ...S === "elevation" && {
        "--Paper-shadow": (d.vars || d).shadows[v],
        ...d.vars && {
          "--Paper-overlay": (k = d.vars.overlays) == null ? void 0 : k[v]
        },
        ...!d.vars && d.palette.mode === "dark" && {
          "--Paper-overlay": `linear-gradient(${Xi("#fff", Gh(v))}, ${Xi("#fff", Gh(v))})`
        }
      },
      ...T.style
    }
  });
});
function Ki(i, s) {
  const {
    className: l,
    elementType: u,
    ownerState: d,
    externalForwardedProps: p,
    internalForwardedProps: g,
    shouldForwardComponentProp: v = !1,
    ...b
  } = s, {
    component: S,
    slots: T = {
      [i]: void 0
    },
    slotProps: x = {
      [i]: void 0
    },
    ...z
  } = p, k = T[i] || u, A = hT(x[i], d), {
    props: {
      component: R,
      ...D
    },
    internalRef: H
  } = dT({
    className: l,
    ...b,
    externalForwardedProps: i === "root" ? z : void 0,
    externalSlotProps: A
  }), W = Sr(H, A == null ? void 0 : A.ref, s.ref), Z = i === "root" ? R || S : R, Y = fT(k, {
    ...i === "root" && !S && !T[i] && g,
    ...i !== "root" && !T[i] && g,
    ...D,
    ...Z && !v && {
      as: Z
    },
    ...Z && v && {
      component: Z
    },
    ref: W
  }, d);
  return [k, Y];
}
class Qc {
  constructor() {
    wl(this, "mountEffect", () => {
      this.shouldMount && !this.didMount && this.ref.current !== null && (this.didMount = !0, this.mounted.resolve());
    });
    this.ref = {
      current: null
    }, this.mounted = null, this.didMount = !1, this.shouldMount = !1, this.setShouldMount = null;
  }
  /** React ref to the ripple instance */
  /** If the ripple component should be mounted */
  /** Promise that resolves when the ripple component is mounted */
  /** If the ripple component has been mounted */
  /** React state hook setter */
  static create() {
    return new Qc();
  }
  static use() {
    const s = F_(Qc.create).current, [l, u] = M.useState(!1);
    return s.shouldMount = l, s.setShouldMount = u, M.useEffect(s.mountEffect, [l]), s;
  }
  mount() {
    return this.mounted || (this.mounted = $C(), this.shouldMount = !0, this.setShouldMount(this.shouldMount)), this.mounted;
  }
  /* Ripple API */
  start(...s) {
    this.mount().then(() => {
      var l;
      return (l = this.ref.current) == null ? void 0 : l.start(...s);
    });
  }
  stop(...s) {
    this.mount().then(() => {
      var l;
      return (l = this.ref.current) == null ? void 0 : l.stop(...s);
    });
  }
  pulsate(...s) {
    this.mount().then(() => {
      var l;
      return (l = this.ref.current) == null ? void 0 : l.pulsate(...s);
    });
  }
}
function jC() {
  return Qc.use();
}
function $C() {
  let i, s;
  const l = new Promise((u, d) => {
    i = u, s = d;
  });
  return l.resolve = i, l.reject = s, l;
}
function qC(i) {
  const {
    className: s,
    classes: l,
    pulsate: u = !1,
    rippleX: d,
    rippleY: p,
    rippleSize: g,
    in: v,
    onExited: b,
    timeout: S
  } = i, [T, x] = M.useState(!1), z = re(s, l.ripple, l.rippleVisible, u && l.ripplePulsate), k = {
    width: g,
    height: g,
    top: -(g / 2) + p,
    left: -(g / 2) + d
  }, A = re(l.child, T && l.childLeaving, u && l.childPulsate);
  return !v && !T && x(!0), M.useEffect(() => {
    if (!v && b != null) {
      const R = setTimeout(b, S);
      return () => {
        clearTimeout(R);
      };
    }
  }, [b, v, S]), /* @__PURE__ */ pt.jsx("span", {
    className: z,
    style: k,
    children: /* @__PURE__ */ pt.jsx("span", {
      className: A
    })
  });
}
const ci = Un("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]), Xh = 550, GC = 80, YC = Fl`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`, IC = Fl`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`, VC = Fl`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`, XC = _e("span", {
  name: "MuiTouchRipple",
  slot: "Root"
})({
  overflow: "hidden",
  pointerEvents: "none",
  position: "absolute",
  zIndex: 0,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  borderRadius: "inherit"
}), KC = _e(qC, {
  name: "MuiTouchRipple",
  slot: "Ripple"
})`
  opacity: 0;
  position: absolute;

  &.${ci.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${YC};
    animation-duration: ${Xh}ms;
    animation-timing-function: ${({
  theme: i
}) => i.transitions.easing.easeInOut};
  }

  &.${ci.ripplePulsate} {
    animation-duration: ${({
  theme: i
}) => i.transitions.duration.shorter}ms;
  }

  & .${ci.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${ci.childLeaving} {
    opacity: 0;
    animation-name: ${IC};
    animation-duration: ${Xh}ms;
    animation-timing-function: ${({
  theme: i
}) => i.transitions.easing.easeInOut};
  }

  & .${ci.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${VC};
    animation-duration: 2500ms;
    animation-timing-function: ${({
  theme: i
}) => i.transitions.easing.easeInOut};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`, QC = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiTouchRipple"
  }), {
    center: d = !1,
    classes: p = {},
    className: g,
    ...v
  } = u, [b, S] = M.useState([]), T = M.useRef(0), x = M.useRef(null);
  M.useEffect(() => {
    x.current && (x.current(), x.current = null);
  }, [b]);
  const z = M.useRef(!1), k = lT(), A = M.useRef(null), R = M.useRef(null), D = M.useCallback((Y) => {
    const {
      pulsate: P,
      rippleX: nt,
      rippleY: V,
      rippleSize: dt,
      cb: ft
    } = Y;
    S((w) => [...w, /* @__PURE__ */ pt.jsx(KC, {
      classes: {
        ripple: re(p.ripple, ci.ripple),
        rippleVisible: re(p.rippleVisible, ci.rippleVisible),
        ripplePulsate: re(p.ripplePulsate, ci.ripplePulsate),
        child: re(p.child, ci.child),
        childLeaving: re(p.childLeaving, ci.childLeaving),
        childPulsate: re(p.childPulsate, ci.childPulsate)
      },
      timeout: Xh,
      pulsate: P,
      rippleX: nt,
      rippleY: V,
      rippleSize: dt
    }, T.current)]), T.current += 1, x.current = ft;
  }, [p]), H = M.useCallback((Y = {}, P = {}, nt = () => {
  }) => {
    const {
      pulsate: V = !1,
      center: dt = d || P.pulsate,
      fakeElement: ft = !1
      // For test purposes
    } = P;
    if ((Y == null ? void 0 : Y.type) === "mousedown" && z.current) {
      z.current = !1;
      return;
    }
    (Y == null ? void 0 : Y.type) === "touchstart" && (z.current = !0);
    const w = ft ? null : R.current, tt = w ? w.getBoundingClientRect() : {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    };
    let ht, vt, _t;
    if (dt || Y === void 0 || Y.clientX === 0 && Y.clientY === 0 || !Y.clientX && !Y.touches)
      ht = Math.round(tt.width / 2), vt = Math.round(tt.height / 2);
    else {
      const {
        clientX: yt,
        clientY: j
      } = Y.touches && Y.touches.length > 0 ? Y.touches[0] : Y;
      ht = Math.round(yt - tt.left), vt = Math.round(j - tt.top);
    }
    if (dt)
      _t = Math.sqrt((2 * tt.width ** 2 + tt.height ** 2) / 3), _t % 2 === 0 && (_t += 1);
    else {
      const yt = Math.max(Math.abs((w ? w.clientWidth : 0) - ht), ht) * 2 + 2, j = Math.max(Math.abs((w ? w.clientHeight : 0) - vt), vt) * 2 + 2;
      _t = Math.sqrt(yt ** 2 + j ** 2);
    }
    Y != null && Y.touches ? A.current === null && (A.current = () => {
      D({
        pulsate: V,
        rippleX: ht,
        rippleY: vt,
        rippleSize: _t,
        cb: nt
      });
    }, k.start(GC, () => {
      A.current && (A.current(), A.current = null);
    })) : D({
      pulsate: V,
      rippleX: ht,
      rippleY: vt,
      rippleSize: _t,
      cb: nt
    });
  }, [d, D, k]), W = M.useCallback(() => {
    H({}, {
      pulsate: !0
    });
  }, [H]), Z = M.useCallback((Y, P) => {
    if (k.clear(), (Y == null ? void 0 : Y.type) === "touchend" && A.current) {
      A.current(), A.current = null, k.start(0, () => {
        Z(Y, P);
      });
      return;
    }
    A.current = null, S((nt) => nt.length > 0 ? nt.slice(1) : nt), x.current = P;
  }, [k]);
  return M.useImperativeHandle(l, () => ({
    pulsate: W,
    start: H,
    stop: Z
  }), [W, H, Z]), /* @__PURE__ */ pt.jsx(XC, {
    className: re(ci.root, p.root, g),
    ref: R,
    ...v,
    children: /* @__PURE__ */ pt.jsx(Op, {
      component: null,
      exit: !0,
      children: b
    })
  });
});
function FC(i) {
  return Fn("MuiButtonBase", i);
}
const WC = Un("MuiButtonBase", ["root", "disabled", "focusVisible"]), JC = (i) => {
  const {
    disabled: s,
    focusVisible: l,
    focusVisibleClassName: u,
    classes: d
  } = i, g = pi({
    root: ["root", s && "disabled", l && "focusVisible"]
  }, FC, d);
  return l && u && (g.root += ` ${u}`), g;
}, tw = _e("button", {
  name: "MuiButtonBase",
  slot: "Root",
  overridesResolver: (i, s) => s.root
})({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxSizing: "border-box",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "transparent",
  // Reset default value
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0,
  border: 0,
  margin: 0,
  // Remove the margin in Safari
  borderRadius: 0,
  padding: 0,
  // Remove the padding in Firefox
  cursor: "pointer",
  userSelect: "none",
  verticalAlign: "middle",
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  textDecoration: "none",
  // So we take precedent over the style of a native <a /> element.
  color: "inherit",
  "&::-moz-focus-inner": {
    borderStyle: "none"
    // Remove Firefox dotted outline.
  },
  [`&.${WC.disabled}`]: {
    pointerEvents: "none",
    // Disable link interactions
    cursor: "default"
  },
  "@media print": {
    colorAdjust: "exact"
  }
}), Lp = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiButtonBase"
  }), {
    action: d,
    centerRipple: p = !1,
    children: g,
    className: v,
    component: b = "button",
    disabled: S = !1,
    disableRipple: T = !1,
    disableTouchRipple: x = !1,
    focusRipple: z = !1,
    focusVisibleClassName: k,
    LinkComponent: A = "a",
    onBlur: R,
    onClick: D,
    onContextMenu: H,
    onDragLeave: W,
    onFocus: Z,
    onFocusVisible: Y,
    onKeyDown: P,
    onKeyUp: nt,
    onMouseDown: V,
    onMouseLeave: dt,
    onMouseUp: ft,
    onTouchEnd: w,
    onTouchMove: tt,
    onTouchStart: ht,
    tabIndex: vt = 0,
    TouchRippleProps: _t,
    touchRippleRef: yt,
    type: j,
    ...st
  } = u, J = M.useRef(null), bt = jC(), gt = Sr(bt.ref, yt), [O, F] = M.useState(!1);
  S && O && F(!1), M.useImperativeHandle(d, () => ({
    focusVisible: () => {
      F(!0), J.current.focus();
    }
  }), []);
  const $ = bt.shouldMount && !T && !S;
  M.useEffect(() => {
    O && z && !T && bt.pulsate();
  }, [T, z, O, bt]);
  const et = Ma(bt, "start", V, x), at = Ma(bt, "stop", H, x), mt = Ma(bt, "stop", W, x), Et = Ma(bt, "stop", ft, x), Ot = Ma(bt, "stop", (kt) => {
    O && kt.preventDefault(), dt && dt(kt);
  }, x), Tt = Ma(bt, "start", ht, x), jt = Ma(bt, "stop", w, x), Zt = Ma(bt, "stop", tt, x), Kt = Ma(bt, "stop", (kt) => {
    gv(kt.target) || F(!1), R && R(kt);
  }, !1), Ze = ys((kt) => {
    J.current || (J.current = kt.currentTarget), gv(kt.target) && (F(!0), Y && Y(kt)), Z && Z(kt);
  }), be = () => {
    const kt = J.current;
    return b && b !== "button" && !(kt.tagName === "A" && kt.href);
  }, hn = ys((kt) => {
    z && !kt.repeat && O && kt.key === " " && bt.stop(kt, () => {
      bt.start(kt);
    }), kt.target === kt.currentTarget && be() && kt.key === " " && kt.preventDefault(), P && P(kt), kt.target === kt.currentTarget && be() && kt.key === "Enter" && !S && (kt.preventDefault(), D && D(kt));
  }), Se = ys((kt) => {
    z && kt.key === " " && O && !kt.defaultPrevented && bt.stop(kt, () => {
      bt.pulsate(kt);
    }), nt && nt(kt), D && kt.target === kt.currentTarget && be() && kt.key === " " && !kt.defaultPrevented && D(kt);
  });
  let Ft = b;
  Ft === "button" && (st.href || st.to) && (Ft = A);
  const Qt = {};
  Ft === "button" ? (Qt.type = j === void 0 ? "button" : j, Qt.disabled = S) : (!st.href && !st.to && (Qt.role = "button"), S && (Qt["aria-disabled"] = S));
  const Te = Sr(l, J), je = {
    ...u,
    centerRipple: p,
    component: b,
    disabled: S,
    disableRipple: T,
    disableTouchRipple: x,
    focusRipple: z,
    tabIndex: vt,
    focusVisible: O
  }, pn = JC(je);
  return /* @__PURE__ */ pt.jsxs(tw, {
    as: Ft,
    className: re(pn.root, v),
    ownerState: je,
    onBlur: Kt,
    onClick: D,
    onContextMenu: at,
    onFocus: Ze,
    onKeyDown: hn,
    onKeyUp: Se,
    onMouseDown: et,
    onMouseLeave: Ot,
    onMouseUp: Et,
    onDragLeave: mt,
    onTouchEnd: jt,
    onTouchMove: Zt,
    onTouchStart: Tt,
    ref: Te,
    tabIndex: S ? -1 : vt,
    type: j,
    ...Qt,
    ...st,
    children: [g, $ ? /* @__PURE__ */ pt.jsx(QC, {
      ref: gt,
      center: p,
      ..._t
    }) : null]
  });
});
function Ma(i, s, l, u = !1) {
  return ys((d) => (l && l(d), u || i[s](d), !0));
}
function ew(i) {
  return typeof i.main == "string";
}
function nw(i, s = []) {
  if (!ew(i))
    return !1;
  for (const l of s)
    if (!i.hasOwnProperty(l) || typeof i[l] != "string")
      return !1;
  return !0;
}
function vo(i = []) {
  return ([, s]) => s && nw(s, i);
}
function iw(i) {
  return Fn("MuiCircularProgress", i);
}
Un("MuiCircularProgress", ["root", "determinate", "indeterminate", "colorPrimary", "colorSecondary", "svg", "circle", "circleDeterminate", "circleIndeterminate", "circleDisableShrink"]);
const mr = 44, Kh = Fl`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`, Qh = Fl`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`, aw = typeof Kh != "string" ? hp`
        animation: ${Kh} 1.4s linear infinite;
      ` : null, rw = typeof Qh != "string" ? hp`
        animation: ${Qh} 1.4s ease-in-out infinite;
      ` : null, ow = (i) => {
  const {
    classes: s,
    variant: l,
    color: u,
    disableShrink: d
  } = i, p = {
    root: ["root", l, `color${Lt(u)}`],
    svg: ["svg"],
    circle: ["circle", `circle${Lt(l)}`, d && "circleDisableShrink"]
  };
  return pi(p, iw, s);
}, sw = _e("span", {
  name: "MuiCircularProgress",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, s[l.variant], s[`color${Lt(l.color)}`]];
  }
})(Tn(({
  theme: i
}) => ({
  display: "inline-block",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: i.transitions.create("transform")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: aw || {
      animation: `${Kh} 1.4s linear infinite`
    }
  }, ...Object.entries(i.palette).filter(vo()).map(([s]) => ({
    props: {
      color: s
    },
    style: {
      color: (i.vars || i).palette[s].main
    }
  }))]
}))), lw = _e("svg", {
  name: "MuiCircularProgress",
  slot: "Svg",
  overridesResolver: (i, s) => s.svg
})({
  display: "block"
  // Keeps the progress centered
}), uw = _e("circle", {
  name: "MuiCircularProgress",
  slot: "Circle",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.circle, s[`circle${Lt(l.variant)}`], l.disableShrink && s.circleDisableShrink];
  }
})(Tn(({
  theme: i
}) => ({
  stroke: "currentColor",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: i.transitions.create("stroke-dashoffset")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: {
      // Some default value that looks fine waiting for the animation to kicks in.
      strokeDasharray: "80px, 200px",
      strokeDashoffset: 0
      // Add the unit to fix a Edge 16 and below bug.
    }
  }, {
    props: ({
      ownerState: s
    }) => s.variant === "indeterminate" && !s.disableShrink,
    style: rw || {
      // At runtime for Pigment CSS, `bufferAnimation` will be null and the generated keyframe will be used.
      animation: `${Qh} 1.4s ease-in-out infinite`
    }
  }]
}))), m0 = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiCircularProgress"
  }), {
    className: d,
    color: p = "primary",
    disableShrink: g = !1,
    size: v = 40,
    style: b,
    thickness: S = 3.6,
    value: T = 0,
    variant: x = "indeterminate",
    ...z
  } = u, k = {
    ...u,
    color: p,
    disableShrink: g,
    size: v,
    thickness: S,
    value: T,
    variant: x
  }, A = ow(k), R = {}, D = {}, H = {};
  if (x === "determinate") {
    const W = 2 * Math.PI * ((mr - S) / 2);
    R.strokeDasharray = W.toFixed(3), H["aria-valuenow"] = Math.round(T), R.strokeDashoffset = `${((100 - T) / 100 * W).toFixed(3)}px`, D.transform = "rotate(-90deg)";
  }
  return /* @__PURE__ */ pt.jsx(sw, {
    className: re(A.root, d),
    style: {
      width: v,
      height: v,
      ...D,
      ...b
    },
    ownerState: k,
    ref: l,
    role: "progressbar",
    ...H,
    ...z,
    children: /* @__PURE__ */ pt.jsx(lw, {
      className: A.svg,
      ownerState: k,
      viewBox: `${mr / 2} ${mr / 2} ${mr} ${mr}`,
      children: /* @__PURE__ */ pt.jsx(uw, {
        className: A.circle,
        style: R,
        ownerState: k,
        cx: mr,
        cy: mr,
        r: (mr - S) / 2,
        fill: "none",
        strokeWidth: S
      })
    })
  });
});
function cw(i) {
  return Fn("MuiIconButton", i);
}
const Nv = Un("MuiIconButton", ["root", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorError", "colorInfo", "colorSuccess", "colorWarning", "edgeStart", "edgeEnd", "sizeSmall", "sizeMedium", "sizeLarge", "loading", "loadingIndicator", "loadingWrapper"]), fw = (i) => {
  const {
    classes: s,
    disabled: l,
    color: u,
    edge: d,
    size: p,
    loading: g
  } = i, v = {
    root: ["root", g && "loading", l && "disabled", u !== "default" && `color${Lt(u)}`, d && `edge${Lt(d)}`, `size${Lt(p)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  };
  return pi(v, cw, s);
}, dw = _e(Lp, {
  name: "MuiIconButton",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, l.loading && s.loading, l.color !== "default" && s[`color${Lt(l.color)}`], l.edge && s[`edge${Lt(l.edge)}`], s[`size${Lt(l.size)}`]];
  }
})(Tn(({
  theme: i
}) => ({
  textAlign: "center",
  flex: "0 0 auto",
  fontSize: i.typography.pxToRem(24),
  padding: 8,
  borderRadius: "50%",
  color: (i.vars || i).palette.action.active,
  transition: i.transitions.create("background-color", {
    duration: i.transitions.duration.shortest
  }),
  variants: [{
    props: (s) => !s.disableRipple,
    style: {
      "--IconButton-hoverBg": i.vars ? `rgba(${i.vars.palette.action.activeChannel} / ${i.vars.palette.action.hoverOpacity})` : Xi(i.palette.action.active, i.palette.action.hoverOpacity),
      "&:hover": {
        backgroundColor: "var(--IconButton-hoverBg)",
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }
    }
  }, {
    props: {
      edge: "start"
    },
    style: {
      marginLeft: -12
    }
  }, {
    props: {
      edge: "start",
      size: "small"
    },
    style: {
      marginLeft: -3
    }
  }, {
    props: {
      edge: "end"
    },
    style: {
      marginRight: -12
    }
  }, {
    props: {
      edge: "end",
      size: "small"
    },
    style: {
      marginRight: -3
    }
  }]
})), Tn(({
  theme: i
}) => ({
  variants: [{
    props: {
      color: "inherit"
    },
    style: {
      color: "inherit"
    }
  }, ...Object.entries(i.palette).filter(vo()).map(([s]) => ({
    props: {
      color: s
    },
    style: {
      color: (i.vars || i).palette[s].main
    }
  })), ...Object.entries(i.palette).filter(vo()).map(([s]) => ({
    props: {
      color: s
    },
    style: {
      "--IconButton-hoverBg": i.vars ? `rgba(${(i.vars || i).palette[s].mainChannel} / ${i.vars.palette.action.hoverOpacity})` : Xi((i.vars || i).palette[s].main, i.palette.action.hoverOpacity)
    }
  })), {
    props: {
      size: "small"
    },
    style: {
      padding: 5,
      fontSize: i.typography.pxToRem(18)
    }
  }, {
    props: {
      size: "large"
    },
    style: {
      padding: 12,
      fontSize: i.typography.pxToRem(28)
    }
  }],
  [`&.${Nv.disabled}`]: {
    backgroundColor: "transparent",
    color: (i.vars || i).palette.action.disabled
  },
  [`&.${Nv.loading}`]: {
    color: "transparent"
  }
}))), hw = _e("span", {
  name: "MuiIconButton",
  slot: "LoadingIndicator",
  overridesResolver: (i, s) => s.loadingIndicator
})(({
  theme: i
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  color: (i.vars || i).palette.action.disabled,
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }]
})), pw = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiIconButton"
  }), {
    edge: d = !1,
    children: p,
    className: g,
    color: v = "default",
    disabled: b = !1,
    disableFocusRipple: S = !1,
    size: T = "medium",
    id: x,
    loading: z = null,
    loadingIndicator: k,
    ...A
  } = u, R = Tp(x), D = k ?? /* @__PURE__ */ pt.jsx(m0, {
    "aria-labelledby": R,
    color: "inherit",
    size: 16
  }), H = {
    ...u,
    edge: d,
    color: v,
    disabled: b,
    disableFocusRipple: S,
    loading: z,
    loadingIndicator: D,
    size: T
  }, W = fw(H);
  return /* @__PURE__ */ pt.jsxs(dw, {
    id: z ? R : x,
    className: re(W.root, g),
    centerRipple: !0,
    focusRipple: !S,
    disabled: b || z,
    ref: l,
    ...A,
    ownerState: H,
    children: [typeof z == "boolean" && // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ pt.jsx("span", {
      className: W.loadingWrapper,
      style: {
        display: "contents"
      },
      children: /* @__PURE__ */ pt.jsx(hw, {
        className: W.loadingIndicator,
        ownerState: H,
        children: z && D
      })
    }), p]
  });
});
function mw(i) {
  return Fn("MuiTypography", i);
}
Un("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
const gw = {
  primary: !0,
  secondary: !0,
  error: !0,
  info: !0,
  success: !0,
  warning: !0,
  textPrimary: !0,
  textSecondary: !0,
  textDisabled: !0
}, yw = CC(), vw = (i) => {
  const {
    align: s,
    gutterBottom: l,
    noWrap: u,
    paragraph: d,
    variant: p,
    classes: g
  } = i, v = {
    root: ["root", p, i.align !== "inherit" && `align${Lt(s)}`, l && "gutterBottom", u && "noWrap", d && "paragraph"]
  };
  return pi(v, mw, g);
}, _w = _e("span", {
  name: "MuiTypography",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, l.variant && s[l.variant], l.align !== "inherit" && s[`align${Lt(l.align)}`], l.noWrap && s.noWrap, l.gutterBottom && s.gutterBottom, l.paragraph && s.paragraph];
  }
})(Tn(({
  theme: i
}) => {
  var s;
  return {
    margin: 0,
    variants: [{
      props: {
        variant: "inherit"
      },
      style: {
        // Some elements, like <button> on Chrome have default font that doesn't inherit, reset this.
        font: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    }, ...Object.entries(i.typography).filter(([l, u]) => l !== "inherit" && u && typeof u == "object").map(([l, u]) => ({
      props: {
        variant: l
      },
      style: u
    })), ...Object.entries(i.palette).filter(vo()).map(([l]) => ({
      props: {
        color: l
      },
      style: {
        color: (i.vars || i).palette[l].main
      }
    })), ...Object.entries(((s = i.palette) == null ? void 0 : s.text) || {}).filter(([, l]) => typeof l == "string").map(([l]) => ({
      props: {
        color: `text${Lt(l)}`
      },
      style: {
        color: (i.vars || i).palette.text[l]
      }
    })), {
      props: ({
        ownerState: l
      }) => l.align !== "inherit",
      style: {
        textAlign: "var(--Typography-textAlign)"
      }
    }, {
      props: ({
        ownerState: l
      }) => l.noWrap,
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, {
      props: ({
        ownerState: l
      }) => l.gutterBottom,
      style: {
        marginBottom: "0.35em"
      }
    }, {
      props: ({
        ownerState: l
      }) => l.paragraph,
      style: {
        marginBottom: 16
      }
    }]
  };
})), Dv = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  inherit: "p"
}, bw = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const {
    color: u,
    ...d
  } = Wn({
    props: s,
    name: "MuiTypography"
  }), p = !gw[u], g = yw({
    ...d,
    ...p && {
      color: u
    }
  }), {
    align: v = "inherit",
    className: b,
    component: S,
    gutterBottom: T = !1,
    noWrap: x = !1,
    paragraph: z = !1,
    variant: k = "body1",
    variantMapping: A = Dv,
    ...R
  } = g, D = {
    ...g,
    align: v,
    color: u,
    className: b,
    component: S,
    gutterBottom: T,
    noWrap: x,
    paragraph: z,
    variant: k,
    variantMapping: A
  }, H = S || (z ? "p" : A[k] || Dv[k]) || "span", W = vw(D);
  return /* @__PURE__ */ pt.jsx(_w, {
    as: H,
    ref: l,
    className: re(W.root, b),
    ...R,
    ownerState: D,
    style: {
      ...v !== "inherit" && {
        "--Typography-textAlign": v
      },
      ...R.style
    }
  });
});
function Sw(i) {
  return typeof i == "function" ? i() : i;
}
const xw = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const {
    children: u,
    container: d,
    disablePortal: p = !1
  } = s, [g, v] = M.useState(null), b = Sr(/* @__PURE__ */ M.isValidElement(u) ? mf(u) : null, l);
  if (_s(() => {
    p || v(Sw(d) || document.body);
  }, [d, p]), _s(() => {
    if (g && !p)
      return dv(l, g), () => {
        dv(l, null);
      };
  }, [l, g, p]), p) {
    if (/* @__PURE__ */ M.isValidElement(u)) {
      const S = {
        ref: b
      };
      return /* @__PURE__ */ M.cloneElement(u, S);
    }
    return u;
  }
  return g && /* @__PURE__ */ S_.createPortal(u, g);
}), Ew = {
  entering: {
    opacity: 1
  },
  entered: {
    opacity: 1
  }
}, Tw = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = eu(), d = {
    enter: u.transitions.duration.enteringScreen,
    exit: u.transitions.duration.leavingScreen
  }, {
    addEndListener: p,
    appear: g = !0,
    children: v,
    easing: b,
    in: S,
    onEnter: T,
    onEntered: x,
    onEntering: z,
    onExit: k,
    onExited: A,
    onExiting: R,
    style: D,
    timeout: H = d,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: W = ta,
    ...Z
  } = s, Y = M.useRef(null), P = Sr(Y, mf(v), l), nt = (_t) => (yt) => {
    if (_t) {
      const j = Y.current;
      yt === void 0 ? _t(j) : _t(j, yt);
    }
  }, V = nt(z), dt = nt((_t, yt) => {
    p0(_t);
    const j = Kc({
      style: D,
      timeout: H,
      easing: b
    }, {
      mode: "enter"
    });
    _t.style.webkitTransition = u.transitions.create("opacity", j), _t.style.transition = u.transitions.create("opacity", j), T && T(_t, yt);
  }), ft = nt(x), w = nt(R), tt = nt((_t) => {
    const yt = Kc({
      style: D,
      timeout: H,
      easing: b
    }, {
      mode: "exit"
    });
    _t.style.webkitTransition = u.transitions.create("opacity", yt), _t.style.transition = u.transitions.create("opacity", yt), k && k(_t);
  }), ht = nt(A), vt = (_t) => {
    p && p(Y.current, _t);
  };
  return /* @__PURE__ */ pt.jsx(W, {
    appear: g,
    in: S,
    nodeRef: Y,
    onEnter: dt,
    onEntered: ft,
    onEntering: V,
    onExit: tt,
    onExited: ht,
    onExiting: w,
    addEndListener: vt,
    timeout: H,
    ...Z,
    children: (_t, {
      ownerState: yt,
      ...j
    }) => /* @__PURE__ */ M.cloneElement(v, {
      style: {
        opacity: 0,
        visibility: _t === "exited" && !S ? "hidden" : void 0,
        ...Ew[_t],
        ...D,
        ...v.props.style
      },
      ref: P,
      ...j
    })
  });
});
function Cw(i) {
  return Fn("MuiBackdrop", i);
}
Un("MuiBackdrop", ["root", "invisible"]);
const ww = (i) => {
  const {
    classes: s,
    invisible: l
  } = i;
  return pi({
    root: ["root", l && "invisible"]
  }, Cw, s);
}, Mw = _e("div", {
  name: "MuiBackdrop",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, l.invisible && s.invisible];
  }
})({
  position: "fixed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  WebkitTapHighlightColor: "transparent",
  variants: [{
    props: {
      invisible: !0
    },
    style: {
      backgroundColor: "transparent"
    }
  }]
}), Rw = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiBackdrop"
  }), {
    children: d,
    className: p,
    component: g = "div",
    invisible: v = !1,
    open: b,
    components: S = {},
    componentsProps: T = {},
    slotProps: x = {},
    slots: z = {},
    TransitionComponent: k,
    transitionDuration: A,
    ...R
  } = u, D = {
    ...u,
    component: g,
    invisible: v
  }, H = ww(D), W = {
    transition: k,
    root: S.Root,
    ...z
  }, Z = {
    ...T,
    ...x
  }, Y = {
    slots: W,
    slotProps: Z
  }, [P, nt] = Ki("root", {
    elementType: Mw,
    externalForwardedProps: Y,
    className: re(H.root, p),
    ownerState: D
  }), [V, dt] = Ki("transition", {
    elementType: Tw,
    externalForwardedProps: Y,
    ownerState: D
  });
  return /* @__PURE__ */ pt.jsx(V, {
    in: b,
    timeout: A,
    ...R,
    ...dt,
    children: /* @__PURE__ */ pt.jsx(P, {
      "aria-hidden": !0,
      ...nt,
      classes: H,
      ref: l,
      children: d
    })
  });
});
function zw(i) {
  const {
    badgeContent: s,
    invisible: l = !1,
    max: u = 99,
    showZero: d = !1
  } = i, p = W_({
    badgeContent: s,
    max: u
  });
  let g = l;
  l === !1 && s === 0 && !d && (g = !0);
  const {
    badgeContent: v,
    max: b = u
  } = g ? p : i, S = v && Number(v) > b ? `${b}+` : v;
  return {
    badgeContent: v,
    invisible: g,
    max: b,
    displayValue: S
  };
}
function Aw(i) {
  return Fn("MuiBadge", i);
}
const gr = Un("MuiBadge", [
  "root",
  "badge",
  "dot",
  "standard",
  "anchorOriginTopRight",
  "anchorOriginBottomRight",
  "anchorOriginTopLeft",
  "anchorOriginBottomLeft",
  "invisible",
  "colorError",
  "colorInfo",
  "colorPrimary",
  "colorSecondary",
  "colorSuccess",
  "colorWarning",
  "overlapRectangular",
  "overlapCircular",
  // TODO: v6 remove the overlap value from these class keys
  "anchorOriginTopLeftCircular",
  "anchorOriginTopLeftRectangular",
  "anchorOriginTopRightCircular",
  "anchorOriginTopRightRectangular",
  "anchorOriginBottomLeftCircular",
  "anchorOriginBottomLeftRectangular",
  "anchorOriginBottomRightCircular",
  "anchorOriginBottomRightRectangular"
]), Lh = 10, Bh = 4, Ow = (i) => {
  const {
    color: s,
    anchorOrigin: l,
    invisible: u,
    overlap: d,
    variant: p,
    classes: g = {}
  } = i, v = {
    root: ["root"],
    badge: ["badge", p, u && "invisible", `anchorOrigin${Lt(l.vertical)}${Lt(l.horizontal)}`, `anchorOrigin${Lt(l.vertical)}${Lt(l.horizontal)}${Lt(d)}`, `overlap${Lt(d)}`, s !== "default" && `color${Lt(s)}`]
  };
  return pi(v, Aw, g);
}, Lw = _e("span", {
  name: "MuiBadge",
  slot: "Root",
  overridesResolver: (i, s) => s.root
})({
  position: "relative",
  display: "inline-flex",
  // For correct alignment with the text.
  verticalAlign: "middle",
  flexShrink: 0
}), Bw = _e("span", {
  name: "MuiBadge",
  slot: "Badge",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.badge, s[l.variant], s[`anchorOrigin${Lt(l.anchorOrigin.vertical)}${Lt(l.anchorOrigin.horizontal)}${Lt(l.overlap)}`], l.color !== "default" && s[`color${Lt(l.color)}`], l.invisible && s.invisible];
  }
})(Tn(({
  theme: i
}) => ({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
  position: "absolute",
  boxSizing: "border-box",
  fontFamily: i.typography.fontFamily,
  fontWeight: i.typography.fontWeightMedium,
  fontSize: i.typography.pxToRem(12),
  minWidth: Lh * 2,
  lineHeight: 1,
  padding: "0 6px",
  height: Lh * 2,
  borderRadius: Lh,
  zIndex: 1,
  // Render the badge on top of potential ripples.
  transition: i.transitions.create("transform", {
    easing: i.transitions.easing.easeInOut,
    duration: i.transitions.duration.enteringScreen
  }),
  variants: [...Object.entries(i.palette).filter(vo(["contrastText"])).map(([s]) => ({
    props: {
      color: s
    },
    style: {
      backgroundColor: (i.vars || i).palette[s].main,
      color: (i.vars || i).palette[s].contrastText
    }
  })), {
    props: {
      variant: "dot"
    },
    style: {
      borderRadius: Bh,
      height: Bh * 2,
      minWidth: Bh * 2,
      padding: 0
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "top" && s.anchorOrigin.horizontal === "right" && s.overlap === "rectangular",
    style: {
      top: 0,
      right: 0,
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "bottom" && s.anchorOrigin.horizontal === "right" && s.overlap === "rectangular",
    style: {
      bottom: 0,
      right: 0,
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "top" && s.anchorOrigin.horizontal === "left" && s.overlap === "rectangular",
    style: {
      top: 0,
      left: 0,
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "bottom" && s.anchorOrigin.horizontal === "left" && s.overlap === "rectangular",
    style: {
      bottom: 0,
      left: 0,
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "top" && s.anchorOrigin.horizontal === "right" && s.overlap === "circular",
    style: {
      top: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "bottom" && s.anchorOrigin.horizontal === "right" && s.overlap === "circular",
    style: {
      bottom: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "top" && s.anchorOrigin.horizontal === "left" && s.overlap === "circular",
    style: {
      top: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchorOrigin.vertical === "bottom" && s.anchorOrigin.horizontal === "left" && s.overlap === "circular",
    style: {
      bottom: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${gr.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: {
      invisible: !0
    },
    style: {
      transition: i.transitions.create("transform", {
        easing: i.transitions.easing.easeInOut,
        duration: i.transitions.duration.leavingScreen
      })
    }
  }]
})));
function Pv(i) {
  return {
    vertical: (i == null ? void 0 : i.vertical) ?? "top",
    horizontal: (i == null ? void 0 : i.horizontal) ?? "right"
  };
}
const kw = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiBadge"
  }), {
    anchorOrigin: d,
    className: p,
    classes: g,
    component: v,
    components: b = {},
    componentsProps: S = {},
    children: T,
    overlap: x = "rectangular",
    color: z = "default",
    invisible: k = !1,
    max: A = 99,
    badgeContent: R,
    slots: D,
    slotProps: H,
    showZero: W = !1,
    variant: Z = "standard",
    ...Y
  } = u, {
    badgeContent: P,
    invisible: nt,
    max: V,
    displayValue: dt
  } = zw({
    max: A,
    invisible: k,
    badgeContent: R,
    showZero: W
  }), ft = W_({
    anchorOrigin: Pv(d),
    color: z,
    overlap: x,
    variant: Z,
    badgeContent: R
  }), w = nt || P == null && Z !== "dot", {
    color: tt = z,
    overlap: ht = x,
    anchorOrigin: vt,
    variant: _t = Z
  } = w ? ft : u, yt = Pv(vt), j = _t !== "dot" ? dt : void 0, st = {
    ...u,
    badgeContent: P,
    invisible: w,
    max: V,
    displayValue: j,
    showZero: W,
    anchorOrigin: yt,
    color: tt,
    overlap: ht,
    variant: _t
  }, J = Ow(st), bt = {
    slots: {
      root: (D == null ? void 0 : D.root) ?? b.Root,
      badge: (D == null ? void 0 : D.badge) ?? b.Badge
    },
    slotProps: {
      root: (H == null ? void 0 : H.root) ?? S.root,
      badge: (H == null ? void 0 : H.badge) ?? S.badge
    }
  }, [gt, O] = Ki("root", {
    elementType: Lw,
    externalForwardedProps: {
      ...bt,
      ...Y
    },
    ownerState: st,
    className: re(J.root, p),
    ref: l,
    additionalProps: {
      as: v
    }
  }), [F, $] = Ki("badge", {
    elementType: Bw,
    externalForwardedProps: bt,
    ownerState: st,
    className: J.badge
  });
  return /* @__PURE__ */ pt.jsxs(gt, {
    ...O,
    children: [T, /* @__PURE__ */ pt.jsx(F, {
      ...$,
      children: j
    })]
  });
}), Nw = Un("MuiBox", ["root"]), Dw = Gl(), Uv = UE({
  themeId: Qi,
  defaultTheme: Dw,
  defaultClassName: Nw.root,
  generateClassName: G_.generate
});
function Pw(i) {
  return Fn("MuiButton", i);
}
const uo = Un("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "loading", "loadingWrapper", "loadingIconPlaceholder", "loadingIndicator", "loadingPositionCenter", "loadingPositionStart", "loadingPositionEnd"]), Uw = /* @__PURE__ */ M.createContext({}), Hw = /* @__PURE__ */ M.createContext(void 0), Zw = (i) => {
  const {
    color: s,
    disableElevation: l,
    fullWidth: u,
    size: d,
    variant: p,
    loading: g,
    loadingPosition: v,
    classes: b
  } = i, S = {
    root: ["root", g && "loading", p, `${p}${Lt(s)}`, `size${Lt(d)}`, `${p}Size${Lt(d)}`, `color${Lt(s)}`, l && "disableElevation", u && "fullWidth", g && `loadingPosition${Lt(v)}`],
    startIcon: ["icon", "startIcon", `iconSize${Lt(d)}`],
    endIcon: ["icon", "endIcon", `iconSize${Lt(d)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  }, T = pi(S, Pw, b);
  return {
    ...b,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...T
  };
}, g0 = [{
  props: {
    size: "small"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }
}, {
  props: {
    size: "medium"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }
}, {
  props: {
    size: "large"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }
}], jw = _e(Lp, {
  shouldForwardProp: (i) => gf(i) || i === "classes",
  name: "MuiButton",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, s[l.variant], s[`${l.variant}${Lt(l.color)}`], s[`size${Lt(l.size)}`], s[`${l.variant}Size${Lt(l.size)}`], l.color === "inherit" && s.colorInherit, l.disableElevation && s.disableElevation, l.fullWidth && s.fullWidth, l.loading && s.loading];
  }
})(Tn(({
  theme: i
}) => {
  const s = i.palette.mode === "light" ? i.palette.grey[300] : i.palette.grey[800], l = i.palette.mode === "light" ? i.palette.grey.A100 : i.palette.grey[700];
  return {
    ...i.typography.button,
    minWidth: 64,
    padding: "6px 16px",
    border: 0,
    borderRadius: (i.vars || i).shape.borderRadius,
    transition: i.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
      duration: i.transitions.duration.short
    }),
    "&:hover": {
      textDecoration: "none"
    },
    [`&.${uo.disabled}`]: {
      color: (i.vars || i).palette.action.disabled
    },
    variants: [{
      props: {
        variant: "contained"
      },
      style: {
        color: "var(--variant-containedColor)",
        backgroundColor: "var(--variant-containedBg)",
        boxShadow: (i.vars || i).shadows[2],
        "&:hover": {
          boxShadow: (i.vars || i).shadows[4],
          // Reset on touch devices, it doesn't add specificity
          "@media (hover: none)": {
            boxShadow: (i.vars || i).shadows[2]
          }
        },
        "&:active": {
          boxShadow: (i.vars || i).shadows[8]
        },
        [`&.${uo.focusVisible}`]: {
          boxShadow: (i.vars || i).shadows[6]
        },
        [`&.${uo.disabled}`]: {
          color: (i.vars || i).palette.action.disabled,
          boxShadow: (i.vars || i).shadows[0],
          backgroundColor: (i.vars || i).palette.action.disabledBackground
        }
      }
    }, {
      props: {
        variant: "outlined"
      },
      style: {
        padding: "5px 15px",
        border: "1px solid currentColor",
        borderColor: "var(--variant-outlinedBorder, currentColor)",
        backgroundColor: "var(--variant-outlinedBg)",
        color: "var(--variant-outlinedColor)",
        [`&.${uo.disabled}`]: {
          border: `1px solid ${(i.vars || i).palette.action.disabledBackground}`
        }
      }
    }, {
      props: {
        variant: "text"
      },
      style: {
        padding: "6px 8px",
        color: "var(--variant-textColor)",
        backgroundColor: "var(--variant-textBg)"
      }
    }, ...Object.entries(i.palette).filter(vo()).map(([u]) => ({
      props: {
        color: u
      },
      style: {
        "--variant-textColor": (i.vars || i).palette[u].main,
        "--variant-outlinedColor": (i.vars || i).palette[u].main,
        "--variant-outlinedBorder": i.vars ? `rgba(${i.vars.palette[u].mainChannel} / 0.5)` : Xi(i.palette[u].main, 0.5),
        "--variant-containedColor": (i.vars || i).palette[u].contrastText,
        "--variant-containedBg": (i.vars || i).palette[u].main,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": (i.vars || i).palette[u].dark,
            "--variant-textBg": i.vars ? `rgba(${i.vars.palette[u].mainChannel} / ${i.vars.palette.action.hoverOpacity})` : Xi(i.palette[u].main, i.palette.action.hoverOpacity),
            "--variant-outlinedBorder": (i.vars || i).palette[u].main,
            "--variant-outlinedBg": i.vars ? `rgba(${i.vars.palette[u].mainChannel} / ${i.vars.palette.action.hoverOpacity})` : Xi(i.palette[u].main, i.palette.action.hoverOpacity)
          }
        }
      }
    })), {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit",
        borderColor: "currentColor",
        "--variant-containedBg": i.vars ? i.vars.palette.Button.inheritContainedBg : s,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": i.vars ? i.vars.palette.Button.inheritContainedHoverBg : l,
            "--variant-textBg": i.vars ? `rgba(${i.vars.palette.text.primaryChannel} / ${i.vars.palette.action.hoverOpacity})` : Xi(i.palette.text.primary, i.palette.action.hoverOpacity),
            "--variant-outlinedBg": i.vars ? `rgba(${i.vars.palette.text.primaryChannel} / ${i.vars.palette.action.hoverOpacity})` : Xi(i.palette.text.primary, i.palette.action.hoverOpacity)
          }
        }
      }
    }, {
      props: {
        size: "small",
        variant: "text"
      },
      style: {
        padding: "4px 5px",
        fontSize: i.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "text"
      },
      style: {
        padding: "8px 11px",
        fontSize: i.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "outlined"
      },
      style: {
        padding: "3px 9px",
        fontSize: i.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "outlined"
      },
      style: {
        padding: "7px 21px",
        fontSize: i.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "contained"
      },
      style: {
        padding: "4px 10px",
        fontSize: i.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "contained"
      },
      style: {
        padding: "8px 22px",
        fontSize: i.typography.pxToRem(15)
      }
    }, {
      props: {
        disableElevation: !0
      },
      style: {
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none"
        },
        [`&.${uo.focusVisible}`]: {
          boxShadow: "none"
        },
        "&:active": {
          boxShadow: "none"
        },
        [`&.${uo.disabled}`]: {
          boxShadow: "none"
        }
      }
    }, {
      props: {
        fullWidth: !0
      },
      style: {
        width: "100%"
      }
    }, {
      props: {
        loadingPosition: "center"
      },
      style: {
        transition: i.transitions.create(["background-color", "box-shadow", "border-color"], {
          duration: i.transitions.duration.short
        }),
        [`&.${uo.loading}`]: {
          color: "transparent"
        }
      }
    }]
  };
})), $w = _e("span", {
  name: "MuiButton",
  slot: "StartIcon",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.startIcon, l.loading && s.startIconLoadingStart, s[`iconSize${Lt(l.size)}`]];
  }
})(({
  theme: i
}) => ({
  display: "inherit",
  marginRight: 8,
  marginLeft: -4,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginLeft: -2
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0
    },
    style: {
      transition: i.transitions.create(["opacity"], {
        duration: i.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginRight: -8
    }
  }, ...g0]
})), qw = _e("span", {
  name: "MuiButton",
  slot: "EndIcon",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.endIcon, l.loading && s.endIconLoadingEnd, s[`iconSize${Lt(l.size)}`]];
  }
})(({
  theme: i
}) => ({
  display: "inherit",
  marginRight: -4,
  marginLeft: 8,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginRight: -2
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0
    },
    style: {
      transition: i.transitions.create(["opacity"], {
        duration: i.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginLeft: -8
    }
  }, ...g0]
})), Gw = _e("span", {
  name: "MuiButton",
  slot: "LoadingIndicator",
  overridesResolver: (i, s) => s.loadingIndicator
})(({
  theme: i
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }, {
    props: {
      loadingPosition: "start"
    },
    style: {
      left: 14
    }
  }, {
    props: {
      loadingPosition: "start",
      size: "small"
    },
    style: {
      left: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "start"
    },
    style: {
      left: 6
    }
  }, {
    props: {
      loadingPosition: "center"
    },
    style: {
      left: "50%",
      transform: "translate(-50%)",
      color: (i.vars || i).palette.action.disabled
    }
  }, {
    props: {
      loadingPosition: "end"
    },
    style: {
      right: 14
    }
  }, {
    props: {
      loadingPosition: "end",
      size: "small"
    },
    style: {
      right: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "end"
    },
    style: {
      right: 6
    }
  }, {
    props: {
      loadingPosition: "start",
      fullWidth: !0
    },
    style: {
      position: "relative",
      left: -10
    }
  }, {
    props: {
      loadingPosition: "end",
      fullWidth: !0
    },
    style: {
      position: "relative",
      right: -10
    }
  }]
})), Hv = _e("span", {
  name: "MuiButton",
  slot: "LoadingIconPlaceholder",
  overridesResolver: (i, s) => s.loadingIconPlaceholder
})({
  display: "inline-block",
  width: "1em",
  height: "1em"
}), Bc = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = M.useContext(Uw), d = M.useContext(Hw), p = $l(u, s), g = Wn({
    props: p,
    name: "MuiButton"
  }), {
    children: v,
    color: b = "primary",
    component: S = "button",
    className: T,
    disabled: x = !1,
    disableElevation: z = !1,
    disableFocusRipple: k = !1,
    endIcon: A,
    focusVisibleClassName: R,
    fullWidth: D = !1,
    id: H,
    loading: W = null,
    loadingIndicator: Z,
    loadingPosition: Y = "center",
    size: P = "medium",
    startIcon: nt,
    type: V,
    variant: dt = "text",
    ...ft
  } = g, w = Tp(H), tt = Z ?? /* @__PURE__ */ pt.jsx(m0, {
    "aria-labelledby": w,
    color: "inherit",
    size: 16
  }), ht = {
    ...g,
    color: b,
    component: S,
    disabled: x,
    disableElevation: z,
    disableFocusRipple: k,
    fullWidth: D,
    loading: W,
    loadingIndicator: tt,
    loadingPosition: Y,
    size: P,
    type: V,
    variant: dt
  }, vt = Zw(ht), _t = (nt || W && Y === "start") && /* @__PURE__ */ pt.jsx($w, {
    className: vt.startIcon,
    ownerState: ht,
    children: nt || /* @__PURE__ */ pt.jsx(Hv, {
      className: vt.loadingIconPlaceholder,
      ownerState: ht
    })
  }), yt = (A || W && Y === "end") && /* @__PURE__ */ pt.jsx(qw, {
    className: vt.endIcon,
    ownerState: ht,
    children: A || /* @__PURE__ */ pt.jsx(Hv, {
      className: vt.loadingIconPlaceholder,
      ownerState: ht
    })
  }), j = d || "", st = typeof W == "boolean" ? (
    // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ pt.jsx("span", {
      className: vt.loadingWrapper,
      style: {
        display: "contents"
      },
      children: W && /* @__PURE__ */ pt.jsx(Gw, {
        className: vt.loadingIndicator,
        ownerState: ht,
        children: tt
      })
    })
  ) : null;
  return /* @__PURE__ */ pt.jsxs(jw, {
    ownerState: ht,
    className: re(u.className, vt.root, T, j),
    component: S,
    disabled: x || W,
    focusRipple: !k,
    focusVisibleClassName: re(vt.focusVisible, R),
    ref: l,
    type: V,
    id: W ? w : H,
    ...ft,
    classes: vt,
    children: [_t, Y !== "end" && st, v, Y === "end" && st, yt]
  });
});
function Yw(i) {
  const s = yo(i);
  return s.body === i ? bs(i).innerWidth > s.documentElement.clientWidth : i.scrollHeight > i.clientHeight;
}
function Pl(i, s) {
  s ? i.setAttribute("aria-hidden", "true") : i.removeAttribute("aria-hidden");
}
function Zv(i) {
  return parseInt(bs(i).getComputedStyle(i).paddingRight, 10) || 0;
}
function Iw(i) {
  const l = ["TEMPLATE", "SCRIPT", "STYLE", "LINK", "MAP", "META", "NOSCRIPT", "PICTURE", "COL", "COLGROUP", "PARAM", "SLOT", "SOURCE", "TRACK"].includes(i.tagName), u = i.tagName === "INPUT" && i.getAttribute("type") === "hidden";
  return l || u;
}
function jv(i, s, l, u, d) {
  const p = [s, l, ...u];
  [].forEach.call(i.children, (g) => {
    const v = !p.includes(g), b = !Iw(g);
    v && b && Pl(g, d);
  });
}
function kh(i, s) {
  let l = -1;
  return i.some((u, d) => s(u) ? (l = d, !0) : !1), l;
}
function Vw(i, s) {
  const l = [], u = i.container;
  if (!s.disableScrollLock) {
    if (Yw(u)) {
      const g = uT(bs(u));
      l.push({
        value: u.style.paddingRight,
        property: "padding-right",
        el: u
      }), u.style.paddingRight = `${Zv(u) + g}px`;
      const v = yo(u).querySelectorAll(".mui-fixed");
      [].forEach.call(v, (b) => {
        l.push({
          value: b.style.paddingRight,
          property: "padding-right",
          el: b
        }), b.style.paddingRight = `${Zv(b) + g}px`;
      });
    }
    let p;
    if (u.parentNode instanceof DocumentFragment)
      p = yo(u).body;
    else {
      const g = u.parentElement, v = bs(u);
      p = (g == null ? void 0 : g.nodeName) === "HTML" && v.getComputedStyle(g).overflowY === "scroll" ? g : u;
    }
    l.push({
      value: p.style.overflow,
      property: "overflow",
      el: p
    }, {
      value: p.style.overflowX,
      property: "overflow-x",
      el: p
    }, {
      value: p.style.overflowY,
      property: "overflow-y",
      el: p
    }), p.style.overflow = "hidden";
  }
  return () => {
    l.forEach(({
      value: p,
      el: g,
      property: v
    }) => {
      p ? g.style.setProperty(v, p) : g.style.removeProperty(v);
    });
  };
}
function Xw(i) {
  const s = [];
  return [].forEach.call(i.children, (l) => {
    l.getAttribute("aria-hidden") === "true" && s.push(l);
  }), s;
}
class Kw {
  constructor() {
    this.modals = [], this.containers = [];
  }
  add(s, l) {
    let u = this.modals.indexOf(s);
    if (u !== -1)
      return u;
    u = this.modals.length, this.modals.push(s), s.modalRef && Pl(s.modalRef, !1);
    const d = Xw(l);
    jv(l, s.mount, s.modalRef, d, !0);
    const p = kh(this.containers, (g) => g.container === l);
    return p !== -1 ? (this.containers[p].modals.push(s), u) : (this.containers.push({
      modals: [s],
      container: l,
      restore: null,
      hiddenSiblings: d
    }), u);
  }
  mount(s, l) {
    const u = kh(this.containers, (p) => p.modals.includes(s)), d = this.containers[u];
    d.restore || (d.restore = Vw(d, l));
  }
  remove(s, l = !0) {
    const u = this.modals.indexOf(s);
    if (u === -1)
      return u;
    const d = kh(this.containers, (g) => g.modals.includes(s)), p = this.containers[d];
    if (p.modals.splice(p.modals.indexOf(s), 1), this.modals.splice(u, 1), p.modals.length === 0)
      p.restore && p.restore(), s.modalRef && Pl(s.modalRef, l), jv(p.container, s.mount, s.modalRef, p.hiddenSiblings, !1), this.containers.splice(d, 1);
    else {
      const g = p.modals[p.modals.length - 1];
      g.modalRef && Pl(g.modalRef, !1);
    }
    return u;
  }
  isTopModal(s) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === s;
  }
}
const Qw = ["input", "select", "textarea", "a[href]", "button", "[tabindex]", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])'].join(",");
function Fw(i) {
  const s = parseInt(i.getAttribute("tabindex") || "", 10);
  return Number.isNaN(s) ? i.contentEditable === "true" || (i.nodeName === "AUDIO" || i.nodeName === "VIDEO" || i.nodeName === "DETAILS") && i.getAttribute("tabindex") === null ? 0 : i.tabIndex : s;
}
function Ww(i) {
  if (i.tagName !== "INPUT" || i.type !== "radio" || !i.name)
    return !1;
  const s = (u) => i.ownerDocument.querySelector(`input[type="radio"]${u}`);
  let l = s(`[name="${i.name}"]:checked`);
  return l || (l = s(`[name="${i.name}"]`)), l !== i;
}
function Jw(i) {
  return !(i.disabled || i.tagName === "INPUT" && i.type === "hidden" || Ww(i));
}
function t2(i) {
  const s = [], l = [];
  return Array.from(i.querySelectorAll(Qw)).forEach((u, d) => {
    const p = Fw(u);
    p === -1 || !Jw(u) || (p === 0 ? s.push(u) : l.push({
      documentOrder: d,
      tabIndex: p,
      node: u
    }));
  }), l.sort((u, d) => u.tabIndex === d.tabIndex ? u.documentOrder - d.documentOrder : u.tabIndex - d.tabIndex).map((u) => u.node).concat(s);
}
function e2() {
  return !0;
}
function n2(i) {
  const {
    children: s,
    disableAutoFocus: l = !1,
    disableEnforceFocus: u = !1,
    disableRestoreFocus: d = !1,
    getTabbable: p = t2,
    isEnabled: g = e2,
    open: v
  } = i, b = M.useRef(!1), S = M.useRef(null), T = M.useRef(null), x = M.useRef(null), z = M.useRef(null), k = M.useRef(!1), A = M.useRef(null), R = Sr(mf(s), A), D = M.useRef(null);
  M.useEffect(() => {
    !v || !A.current || (k.current = !l);
  }, [l, v]), M.useEffect(() => {
    if (!v || !A.current)
      return;
    const Z = yo(A.current);
    return A.current.contains(Z.activeElement) || (A.current.hasAttribute("tabIndex") || A.current.setAttribute("tabIndex", "-1"), k.current && A.current.focus()), () => {
      d || (x.current && x.current.focus && (b.current = !0, x.current.focus()), x.current = null);
    };
  }, [v]), M.useEffect(() => {
    if (!v || !A.current)
      return;
    const Z = yo(A.current), Y = (V) => {
      D.current = V, !(u || !g() || V.key !== "Tab") && Z.activeElement === A.current && V.shiftKey && (b.current = !0, T.current && T.current.focus());
    }, P = () => {
      var ft, w;
      const V = A.current;
      if (V === null)
        return;
      if (!Z.hasFocus() || !g() || b.current) {
        b.current = !1;
        return;
      }
      if (V.contains(Z.activeElement) || u && Z.activeElement !== S.current && Z.activeElement !== T.current)
        return;
      if (Z.activeElement !== z.current)
        z.current = null;
      else if (z.current !== null)
        return;
      if (!k.current)
        return;
      let dt = [];
      if ((Z.activeElement === S.current || Z.activeElement === T.current) && (dt = p(A.current)), dt.length > 0) {
        const tt = !!((ft = D.current) != null && ft.shiftKey && ((w = D.current) == null ? void 0 : w.key) === "Tab"), ht = dt[0], vt = dt[dt.length - 1];
        typeof ht != "string" && typeof vt != "string" && (tt ? vt.focus() : ht.focus());
      } else
        V.focus();
    };
    Z.addEventListener("focusin", P), Z.addEventListener("keydown", Y, !0);
    const nt = setInterval(() => {
      Z.activeElement && Z.activeElement.tagName === "BODY" && P();
    }, 50);
    return () => {
      clearInterval(nt), Z.removeEventListener("focusin", P), Z.removeEventListener("keydown", Y, !0);
    };
  }, [l, u, d, g, v, p]);
  const H = (Z) => {
    x.current === null && (x.current = Z.relatedTarget), k.current = !0, z.current = Z.target;
    const Y = s.props.onFocus;
    Y && Y(Z);
  }, W = (Z) => {
    x.current === null && (x.current = Z.relatedTarget), k.current = !0;
  };
  return /* @__PURE__ */ pt.jsxs(M.Fragment, {
    children: [/* @__PURE__ */ pt.jsx("div", {
      tabIndex: v ? 0 : -1,
      onFocus: W,
      ref: S,
      "data-testid": "sentinelStart"
    }), /* @__PURE__ */ M.cloneElement(s, {
      ref: R,
      onFocus: H
    }), /* @__PURE__ */ pt.jsx("div", {
      tabIndex: v ? 0 : -1,
      onFocus: W,
      ref: T,
      "data-testid": "sentinelEnd"
    })]
  });
}
function i2(i) {
  return typeof i == "function" ? i() : i;
}
function a2(i) {
  return i ? i.props.hasOwnProperty("in") : !1;
}
const $v = () => {
}, kc = new Kw();
function r2(i) {
  const {
    container: s,
    disableEscapeKeyDown: l = !1,
    disableScrollLock: u = !1,
    closeAfterTransition: d = !1,
    onTransitionEnter: p,
    onTransitionExited: g,
    children: v,
    onClose: b,
    open: S,
    rootRef: T
  } = i, x = M.useRef({}), z = M.useRef(null), k = M.useRef(null), A = Sr(k, T), [R, D] = M.useState(!S), H = a2(v);
  let W = !0;
  (i["aria-hidden"] === "false" || i["aria-hidden"] === !1) && (W = !1);
  const Z = () => yo(z.current), Y = () => (x.current.modalRef = k.current, x.current.mount = z.current, x.current), P = () => {
    kc.mount(Y(), {
      disableScrollLock: u
    }), k.current && (k.current.scrollTop = 0);
  }, nt = ys(() => {
    const yt = i2(s) || Z().body;
    kc.add(Y(), yt), k.current && P();
  }), V = () => kc.isTopModal(Y()), dt = ys((yt) => {
    z.current = yt, yt && (S && V() ? P() : k.current && Pl(k.current, W));
  }), ft = M.useCallback(() => {
    kc.remove(Y(), W);
  }, [W]);
  M.useEffect(() => () => {
    ft();
  }, [ft]), M.useEffect(() => {
    S ? nt() : (!H || !d) && ft();
  }, [S, ft, H, d, nt]);
  const w = (yt) => (j) => {
    var st;
    (st = yt.onKeyDown) == null || st.call(yt, j), !(j.key !== "Escape" || j.which === 229 || // Wait until IME is settled.
    !V()) && (l || (j.stopPropagation(), b && b(j, "escapeKeyDown")));
  }, tt = (yt) => (j) => {
    var st;
    (st = yt.onClick) == null || st.call(yt, j), j.target === j.currentTarget && b && b(j, "backdropClick");
  };
  return {
    getRootProps: (yt = {}) => {
      const j = J_(i);
      delete j.onTransitionEnter, delete j.onTransitionExited;
      const st = {
        ...j,
        ...yt
      };
      return {
        /*
         * Marking an element with the role presentation indicates to assistive technology
         * that this element should be ignored; it exists to support the web application and
         * is not meant for humans to interact with directly.
         * https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/no-static-element-interactions.md
         */
        role: "presentation",
        ...st,
        onKeyDown: w(st),
        ref: A
      };
    },
    getBackdropProps: (yt = {}) => {
      const j = yt;
      return {
        "aria-hidden": !0,
        ...j,
        onClick: tt(j),
        open: S
      };
    },
    getTransitionProps: () => {
      const yt = () => {
        D(!1), p && p();
      }, j = () => {
        D(!0), g && g(), d && ft();
      };
      return {
        onEnter: fv(yt, (v == null ? void 0 : v.props.onEnter) ?? $v),
        onExited: fv(j, (v == null ? void 0 : v.props.onExited) ?? $v)
      };
    },
    rootRef: A,
    portalRef: dt,
    isTopModal: V,
    exited: R,
    hasTransition: H
  };
}
function o2(i) {
  return Fn("MuiModal", i);
}
Un("MuiModal", ["root", "hidden", "backdrop"]);
const s2 = (i) => {
  const {
    open: s,
    exited: l,
    classes: u
  } = i;
  return pi({
    root: ["root", !s && l && "hidden"],
    backdrop: ["backdrop"]
  }, o2, u);
}, l2 = _e("div", {
  name: "MuiModal",
  slot: "Root",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, !l.open && l.exited && s.hidden];
  }
})(Tn(({
  theme: i
}) => ({
  position: "fixed",
  zIndex: (i.vars || i).zIndex.modal,
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  variants: [{
    props: ({
      ownerState: s
    }) => !s.open && s.exited,
    style: {
      visibility: "hidden"
    }
  }]
}))), u2 = _e(Rw, {
  name: "MuiModal",
  slot: "Backdrop",
  overridesResolver: (i, s) => s.backdrop
})({
  zIndex: -1
}), c2 = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    name: "MuiModal",
    props: s
  }), {
    BackdropComponent: d = u2,
    BackdropProps: p,
    classes: g,
    className: v,
    closeAfterTransition: b = !1,
    children: S,
    container: T,
    component: x,
    components: z = {},
    componentsProps: k = {},
    disableAutoFocus: A = !1,
    disableEnforceFocus: R = !1,
    disableEscapeKeyDown: D = !1,
    disablePortal: H = !1,
    disableRestoreFocus: W = !1,
    disableScrollLock: Z = !1,
    hideBackdrop: Y = !1,
    keepMounted: P = !1,
    onBackdropClick: nt,
    onClose: V,
    onTransitionEnter: dt,
    onTransitionExited: ft,
    open: w,
    slotProps: tt = {},
    slots: ht = {},
    // eslint-disable-next-line react/prop-types
    theme: vt,
    ..._t
  } = u, yt = {
    ...u,
    closeAfterTransition: b,
    disableAutoFocus: A,
    disableEnforceFocus: R,
    disableEscapeKeyDown: D,
    disablePortal: H,
    disableRestoreFocus: W,
    disableScrollLock: Z,
    hideBackdrop: Y,
    keepMounted: P
  }, {
    getRootProps: j,
    getBackdropProps: st,
    getTransitionProps: J,
    portalRef: bt,
    isTopModal: gt,
    exited: O,
    hasTransition: F
  } = r2({
    ...yt,
    rootRef: l
  }), $ = {
    ...yt,
    exited: O
  }, et = s2($), at = {};
  if (S.props.tabIndex === void 0 && (at.tabIndex = "-1"), F) {
    const {
      onEnter: Zt,
      onExited: Kt
    } = J();
    at.onEnter = Zt, at.onExited = Kt;
  }
  const mt = {
    slots: {
      root: z.Root,
      backdrop: z.Backdrop,
      ...ht
    },
    slotProps: {
      ...k,
      ...tt
    }
  }, [Et, Ot] = Ki("root", {
    ref: l,
    elementType: l2,
    externalForwardedProps: {
      ...mt,
      ..._t,
      component: x
    },
    getSlotProps: j,
    ownerState: $,
    className: re(v, et == null ? void 0 : et.root, !$.open && $.exited && (et == null ? void 0 : et.hidden))
  }), [Tt, jt] = Ki("backdrop", {
    ref: p == null ? void 0 : p.ref,
    elementType: d,
    externalForwardedProps: mt,
    shouldForwardComponentProp: !0,
    additionalProps: p,
    getSlotProps: (Zt) => st({
      ...Zt,
      onClick: (Kt) => {
        nt && nt(Kt), Zt != null && Zt.onClick && Zt.onClick(Kt);
      }
    }),
    className: re(p == null ? void 0 : p.className, et == null ? void 0 : et.backdrop),
    ownerState: $
  });
  return !P && !w && (!F || O) ? null : /* @__PURE__ */ pt.jsx(xw, {
    ref: bt,
    container: T,
    disablePortal: H,
    children: /* @__PURE__ */ pt.jsxs(Et, {
      ...Ot,
      children: [!Y && d ? /* @__PURE__ */ pt.jsx(Tt, {
        ...jt
      }) : null, /* @__PURE__ */ pt.jsx(n2, {
        disableEnforceFocus: R,
        disableAutoFocus: A,
        disableRestoreFocus: W,
        isEnabled: gt,
        open: w,
        children: /* @__PURE__ */ M.cloneElement(S, at)
      })]
    })
  });
});
function f2(i, s, l) {
  const u = s.getBoundingClientRect(), d = l && l.getBoundingClientRect(), p = bs(s);
  let g;
  if (s.fakeTransform)
    g = s.fakeTransform;
  else {
    const S = p.getComputedStyle(s);
    g = S.getPropertyValue("-webkit-transform") || S.getPropertyValue("transform");
  }
  let v = 0, b = 0;
  if (g && g !== "none" && typeof g == "string") {
    const S = g.split("(")[1].split(")")[0].split(",");
    v = parseInt(S[4], 10), b = parseInt(S[5], 10);
  }
  return i === "left" ? d ? `translateX(${d.right + v - u.left}px)` : `translateX(${p.innerWidth + v - u.left}px)` : i === "right" ? d ? `translateX(-${u.right - d.left - v}px)` : `translateX(-${u.left + u.width - v}px)` : i === "up" ? d ? `translateY(${d.bottom + b - u.top}px)` : `translateY(${p.innerHeight + b - u.top}px)` : d ? `translateY(-${u.top - d.top + u.height - b}px)` : `translateY(-${u.top + u.height - b}px)`;
}
function d2(i) {
  return typeof i == "function" ? i() : i;
}
function Nc(i, s, l) {
  const u = d2(l), d = f2(i, s, u);
  d && (s.style.webkitTransform = d, s.style.transform = d);
}
const h2 = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = eu(), d = {
    enter: u.transitions.easing.easeOut,
    exit: u.transitions.easing.sharp
  }, p = {
    enter: u.transitions.duration.enteringScreen,
    exit: u.transitions.duration.leavingScreen
  }, {
    addEndListener: g,
    appear: v = !0,
    children: b,
    container: S,
    direction: T = "down",
    easing: x = d,
    in: z,
    onEnter: k,
    onEntered: A,
    onEntering: R,
    onExit: D,
    onExited: H,
    onExiting: W,
    style: Z,
    timeout: Y = p,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: P = ta,
    ...nt
  } = s, V = M.useRef(null), dt = Sr(mf(b), V, l), ft = (J) => (bt) => {
    J && (bt === void 0 ? J(V.current) : J(V.current, bt));
  }, w = ft((J, bt) => {
    Nc(T, J, S), p0(J), k && k(J, bt);
  }), tt = ft((J, bt) => {
    const gt = Kc({
      timeout: Y,
      style: Z,
      easing: x
    }, {
      mode: "enter"
    });
    J.style.webkitTransition = u.transitions.create("-webkit-transform", {
      ...gt
    }), J.style.transition = u.transitions.create("transform", {
      ...gt
    }), J.style.webkitTransform = "none", J.style.transform = "none", R && R(J, bt);
  }), ht = ft(A), vt = ft(W), _t = ft((J) => {
    const bt = Kc({
      timeout: Y,
      style: Z,
      easing: x
    }, {
      mode: "exit"
    });
    J.style.webkitTransition = u.transitions.create("-webkit-transform", bt), J.style.transition = u.transitions.create("transform", bt), Nc(T, J, S), D && D(J);
  }), yt = ft((J) => {
    J.style.webkitTransition = "", J.style.transition = "", H && H(J);
  }), j = (J) => {
    g && g(V.current, J);
  }, st = M.useCallback(() => {
    V.current && Nc(T, V.current, S);
  }, [T, S]);
  return M.useEffect(() => {
    if (z || T === "down" || T === "right")
      return;
    const J = iT(() => {
      V.current && Nc(T, V.current, S);
    }), bt = bs(V.current);
    return bt.addEventListener("resize", J), () => {
      J.clear(), bt.removeEventListener("resize", J);
    };
  }, [T, z, S]), M.useEffect(() => {
    z || st();
  }, [z, st]), /* @__PURE__ */ pt.jsx(P, {
    nodeRef: V,
    onEnter: w,
    onEntered: ht,
    onEntering: tt,
    onExit: _t,
    onExited: yt,
    onExiting: vt,
    addEndListener: j,
    appear: v,
    in: z,
    timeout: Y,
    ...nt,
    children: (J, {
      ownerState: bt,
      ...gt
    }) => /* @__PURE__ */ M.cloneElement(b, {
      ref: dt,
      style: {
        visibility: J === "exited" && !z ? "hidden" : void 0,
        ...Z,
        ...b.props.style
      },
      ...gt
    })
  });
});
function p2(i) {
  return Fn("MuiDrawer", i);
}
Un("MuiDrawer", ["root", "docked", "paper", "anchorLeft", "anchorRight", "anchorTop", "anchorBottom", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "paperAnchorDockedLeft", "paperAnchorDockedRight", "paperAnchorDockedTop", "paperAnchorDockedBottom", "modal"]);
const y0 = (i, s) => {
  const {
    ownerState: l
  } = i;
  return [s.root, (l.variant === "permanent" || l.variant === "persistent") && s.docked, s.modal];
}, m2 = (i) => {
  const {
    classes: s,
    anchor: l,
    variant: u
  } = i, d = {
    root: ["root", `anchor${Lt(l)}`],
    docked: [(u === "permanent" || u === "persistent") && "docked"],
    modal: ["modal"],
    paper: ["paper", `paperAnchor${Lt(l)}`, u !== "temporary" && `paperAnchorDocked${Lt(l)}`]
  };
  return pi(d, p2, s);
}, g2 = _e(c2, {
  name: "MuiDrawer",
  slot: "Root",
  overridesResolver: y0
})(Tn(({
  theme: i
}) => ({
  zIndex: (i.vars || i).zIndex.drawer
}))), y2 = _e("div", {
  shouldForwardProp: gf,
  name: "MuiDrawer",
  slot: "Docked",
  skipVariantsResolver: !1,
  overridesResolver: y0
})({
  flex: "0 0 auto"
}), v2 = _e(ZC, {
  name: "MuiDrawer",
  slot: "Paper",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.paper, s[`paperAnchor${Lt(l.anchor)}`], l.variant !== "temporary" && s[`paperAnchorDocked${Lt(l.anchor)}`]];
  }
})(Tn(({
  theme: i
}) => ({
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  flex: "1 0 auto",
  zIndex: (i.vars || i).zIndex.drawer,
  // Add iOS momentum scrolling for iOS < 13.0
  WebkitOverflowScrolling: "touch",
  // temporary style
  position: "fixed",
  top: 0,
  // We disable the focus ring for mouse, touch and keyboard users.
  // At some point, it would be better to keep it for keyboard users.
  // :focus-ring CSS pseudo-class will help.
  outline: 0,
  variants: [{
    props: {
      anchor: "left"
    },
    style: {
      left: 0
    }
  }, {
    props: {
      anchor: "top"
    },
    style: {
      top: 0,
      left: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: {
      anchor: "right"
    },
    style: {
      right: 0
    }
  }, {
    props: {
      anchor: "bottom"
    },
    style: {
      top: "auto",
      left: 0,
      bottom: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchor === "left" && s.variant !== "temporary",
    style: {
      borderRight: `1px solid ${(i.vars || i).palette.divider}`
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchor === "top" && s.variant !== "temporary",
    style: {
      borderBottom: `1px solid ${(i.vars || i).palette.divider}`
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchor === "right" && s.variant !== "temporary",
    style: {
      borderLeft: `1px solid ${(i.vars || i).palette.divider}`
    }
  }, {
    props: ({
      ownerState: s
    }) => s.anchor === "bottom" && s.variant !== "temporary",
    style: {
      borderTop: `1px solid ${(i.vars || i).palette.divider}`
    }
  }]
}))), v0 = {
  left: "right",
  right: "left",
  top: "down",
  bottom: "up"
};
function _2(i) {
  return ["left", "right"].includes(i);
}
function b2({
  direction: i
}, s) {
  return i === "rtl" && _2(s) ? v0[s] : s;
}
const qv = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiDrawer"
  }), d = eu(), p = _T(), g = {
    enter: d.transitions.duration.enteringScreen,
    exit: d.transitions.duration.leavingScreen
  }, {
    anchor: v = "left",
    BackdropProps: b,
    children: S,
    className: T,
    elevation: x = 16,
    hideBackdrop: z = !1,
    ModalProps: {
      BackdropProps: k,
      ...A
    } = {},
    onClose: R,
    open: D = !1,
    PaperProps: H = {},
    SlideProps: W,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: Z,
    transitionDuration: Y = g,
    variant: P = "temporary",
    slots: nt = {},
    slotProps: V = {},
    ...dt
  } = u, ft = M.useRef(!1);
  M.useEffect(() => {
    ft.current = !0;
  }, []);
  const w = b2({
    direction: p ? "rtl" : "ltr"
  }, v), ht = {
    ...u,
    anchor: v,
    elevation: x,
    open: D,
    variant: P,
    ...dt
  }, vt = m2(ht), _t = {
    slots: {
      transition: Z,
      ...nt
    },
    slotProps: {
      paper: H,
      transition: W,
      ...V,
      backdrop: zC(V.backdrop || {
        ...b,
        ...k
      }, {
        transitionDuration: Y
      })
    }
  }, [yt, j] = Ki("root", {
    ref: l,
    elementType: g2,
    className: re(vt.root, vt.modal, T),
    shouldForwardComponentProp: !0,
    ownerState: ht,
    externalForwardedProps: {
      ..._t,
      ...dt,
      ...A
    },
    additionalProps: {
      open: D,
      onClose: R,
      hideBackdrop: z,
      slots: {
        backdrop: _t.slots.backdrop
      },
      slotProps: {
        backdrop: _t.slotProps.backdrop
      }
    }
  }), [st, J] = Ki("paper", {
    elementType: v2,
    shouldForwardComponentProp: !0,
    className: re(vt.paper, H.className),
    ownerState: ht,
    externalForwardedProps: _t,
    additionalProps: {
      elevation: P === "temporary" ? x : 0,
      square: !0
    }
  }), [bt, gt] = Ki("docked", {
    elementType: y2,
    ref: l,
    className: re(vt.root, vt.docked, T),
    ownerState: ht,
    externalForwardedProps: _t,
    additionalProps: dt
    // pass `other` here because `DockedSlot` is also a root slot for some variants
  }), [O, F] = Ki("transition", {
    elementType: h2,
    ownerState: ht,
    externalForwardedProps: _t,
    additionalProps: {
      in: D,
      direction: v0[w],
      timeout: Y,
      appear: ft.current
    }
  }), $ = /* @__PURE__ */ pt.jsx(st, {
    ...J,
    children: S
  });
  if (P === "permanent")
    return /* @__PURE__ */ pt.jsx(bt, {
      ...gt,
      children: $
    });
  const et = /* @__PURE__ */ pt.jsx(O, {
    ...F,
    children: $
  });
  return P === "persistent" ? /* @__PURE__ */ pt.jsx(bt, {
    ...gt,
    children: et
  }) : /* @__PURE__ */ pt.jsx(yt, {
    ...j,
    children: et
  });
});
function S2(i) {
  return Fn("MuiFab", i);
}
const Gv = Un("MuiFab", ["root", "primary", "secondary", "extended", "circular", "focusVisible", "disabled", "colorInherit", "sizeSmall", "sizeMedium", "sizeLarge", "info", "error", "warning", "success"]), x2 = (i) => {
  const {
    color: s,
    variant: l,
    classes: u,
    size: d
  } = i, p = {
    root: ["root", l, `size${Lt(d)}`, s === "inherit" ? "colorInherit" : s]
  }, g = pi(p, S2, u);
  return {
    ...u,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...g
  };
}, E2 = _e(Lp, {
  name: "MuiFab",
  slot: "Root",
  shouldForwardProp: (i) => gf(i) || i === "classes",
  overridesResolver: (i, s) => {
    const {
      ownerState: l
    } = i;
    return [s.root, s[l.variant], s[`size${Lt(l.size)}`], l.color === "inherit" && s.colorInherit, s[Lt(l.size)], s[l.color]];
  }
})(Tn(({
  theme: i
}) => {
  var s, l;
  return {
    ...i.typography.button,
    minHeight: 36,
    transition: i.transitions.create(["background-color", "box-shadow", "border-color"], {
      duration: i.transitions.duration.short
    }),
    borderRadius: "50%",
    padding: 0,
    minWidth: 0,
    width: 56,
    height: 56,
    zIndex: (i.vars || i).zIndex.fab,
    boxShadow: (i.vars || i).shadows[6],
    "&:active": {
      boxShadow: (i.vars || i).shadows[12]
    },
    color: i.vars ? i.vars.palette.text.primary : (l = (s = i.palette).getContrastText) == null ? void 0 : l.call(s, i.palette.grey[300]),
    backgroundColor: (i.vars || i).palette.grey[300],
    "&:hover": {
      backgroundColor: (i.vars || i).palette.grey.A100,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: (i.vars || i).palette.grey[300]
      },
      textDecoration: "none"
    },
    [`&.${Gv.focusVisible}`]: {
      boxShadow: (i.vars || i).shadows[6]
    },
    variants: [{
      props: {
        size: "small"
      },
      style: {
        width: 40,
        height: 40
      }
    }, {
      props: {
        size: "medium"
      },
      style: {
        width: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended"
      },
      style: {
        borderRadius: 48 / 2,
        padding: "0 16px",
        width: "auto",
        minHeight: "auto",
        minWidth: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended",
        size: "small"
      },
      style: {
        width: "auto",
        padding: "0 8px",
        borderRadius: 34 / 2,
        minWidth: 34,
        height: 34
      }
    }, {
      props: {
        variant: "extended",
        size: "medium"
      },
      style: {
        width: "auto",
        padding: "0 16px",
        borderRadius: 40 / 2,
        minWidth: 40,
        height: 40
      }
    }, {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit"
      }
    }]
  };
}), Tn(({
  theme: i
}) => ({
  variants: [...Object.entries(i.palette).filter(vo(["dark", "contrastText"])).map(([s]) => ({
    props: {
      color: s
    },
    style: {
      color: (i.vars || i).palette[s].contrastText,
      backgroundColor: (i.vars || i).palette[s].main,
      "&:hover": {
        backgroundColor: (i.vars || i).palette[s].dark,
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: (i.vars || i).palette[s].main
        }
      }
    }
  }))]
})), Tn(({
  theme: i
}) => ({
  [`&.${Gv.disabled}`]: {
    color: (i.vars || i).palette.action.disabled,
    boxShadow: (i.vars || i).shadows[0],
    backgroundColor: (i.vars || i).palette.action.disabledBackground
  }
}))), T2 = /* @__PURE__ */ M.forwardRef(function(s, l) {
  const u = Wn({
    props: s,
    name: "MuiFab"
  }), {
    children: d,
    className: p,
    color: g = "default",
    component: v = "button",
    disabled: b = !1,
    disableFocusRipple: S = !1,
    focusVisibleClassName: T,
    size: x = "large",
    variant: z = "circular",
    ...k
  } = u, A = {
    ...u,
    color: g,
    component: v,
    disabled: b,
    disableFocusRipple: S,
    size: x,
    variant: z
  }, R = x2(A);
  return /* @__PURE__ */ pt.jsx(E2, {
    className: re(R.root, p),
    component: v,
    disabled: b,
    focusRipple: !S,
    focusVisibleClassName: re(R.focusVisible, T),
    ownerState: A,
    ref: l,
    ...k,
    classes: R,
    children: d
  });
}), C2 = K_({
  themeId: Qi
}), w2 = yf(/* @__PURE__ */ pt.jsx("path", {
  d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"
}), "Add"), Yv = yf(/* @__PURE__ */ pt.jsx("path", {
  d: "M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"
}), "FilterList"), M2 = yf([/* @__PURE__ */ pt.jsx("path", {
  d: "M15.5 5H11l5 7-5 7h4.5l5-7z"
}, "0"), /* @__PURE__ */ pt.jsx("path", {
  d: "M8.5 5H4l5 7-5 7h4.5l5-7z"
}, "1")], "DoubleArrow"), R2 = yf(/* @__PURE__ */ pt.jsx("path", {
  d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), "Close");
function Fc() {
  return Fc = Object.assign ? Object.assign.bind() : function(i) {
    for (var s = 1; s < arguments.length; s++) {
      var l = arguments[s];
      for (var u in l) ({}).hasOwnProperty.call(l, u) && (i[u] = l[u]);
    }
    return i;
  }, Fc.apply(null, arguments);
}
const z2 = { default: { palette: { mode: "light" }, typography: {}, shape: { borderRadius: 12 } }, light: { components: { MuiTableRow: { styleOverrides: { head: { background: "#EEEEEE" } } } }, palette: { primary: { main: "#F05F40" }, secondary: { main: "#40f0bb" }, mode: "light", background: { default: "#F5F5F5", cardContainer: "#fafafa" }, customShadow: "0px 6px 9px 0px #00000014" }, typography: {}, shape: { borderRadius: 12 } }, dark: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#303030", paper: "#424242", cardContainer: "#424242" }, customShadow: "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)" }, typography: {}, shape: { borderRadius: 12 } }, lightsOut: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#000", paper: "#000", cardContainer: "#000" } }, shadows: Array(25).fill("0px 4px 12px #888888"), typography: {}, shape: { borderRadius: 12 } } };
let Nh = null;
function Iv(i, s, l, u, d) {
  const p = document.getElementById("root");
  Nh || (Nh = TC.createRoot(p));
  const g = location.pathname.indexOf(s) < 0 ? "" : location.pathname.slice(0, location.pathname.indexOf(s));
  Nh.render(zt.createElement(i, { baseURL: s, basename: g, searchData: l, UIOptions: u, deployedBackendURL: d }));
}
function A2(i, s, l) {
  window.onmessage = function(p) {
    if (p.data.type === "dataRefresh") {
      const g = p.data.searchData && p.data.searchData[0];
      Iv(i, s, g, p.data.UIOptions, l);
    }
  }, Iv(i, s, {}, {}, l);
  const u = new ResizeObserver((p) => {
    if (p.length > 0) {
      const g = p[0].target.clientHeight;
      window.parent.postMessage({ type: "resizeIframe", height: g }, "*");
    }
  }), d = document.getElementById("root");
  d && u.observe(d);
}
const O2 = _e(T2)(({ theme: i }) => ({ zIndex: "5", position: "fixed", bottom: 58, right: 10, opacity: 0.8, width: "48px", height: "48px", [i.breakpoints.up("lg")]: { bottom: 58, right: "calc(100% - 1140px)" } })), Vv = _e("div")(({ theme: i }) => ({ display: "flex", justifyContent: "space-evenly", cursor: "pointer", position: "sticky", bottom: 0, backgroundColor: i.palette.background.default, zIndex: 1e3 }));
var L2 = M.memo((i) => {
  var Z;
  const { isMdUp: s } = i, [l, u] = M.useState(s), [d, p] = M.useState(!1);
  M.useEffect(() => {
    u(s);
  }, [s]);
  const { menu: g, componentFullWidth: v, fullHeight: b, applyBtnMdUp: S, applyBtnMdUpOnClick: T, applyBtnSmDown: x, applyBtnSmDownOnClick: z, filters: k, noOfFilters: A, preventAutoClose: R } = i.secondaryMenu, D = () => {
    u(!l), p(!d);
  }, H = (Y) => {
    D(), Y();
  }, W = () => {
    D();
  };
  return M.useEffect(() => {
    var Y;
    if ((Y = i.secondaryMenu) != null && Y.menu && document.getElementById("secondaryMenu")) {
      const P = document.getElementById("secondaryMenu").clientHeight > window.innerHeight;
      i.setHeightOverflow(P);
    }
  }, [(Z = i.secondaryMenu) == null ? void 0 : Z.menu]), zt.createElement(zt.Fragment, null, !l && zt.createElement(O2, { onClick: D, color: "primary", className: v ? "fabButtonClose" : "fabButton" }, k ? A ? zt.createElement(kw, { badgeContent: A, color: "primary" }, zt.createElement(Yv, null)) : zt.createElement(Yv, null) : zt.createElement(w2, null)), s && l && zt.createElement(qv, { variant: "persistent", anchor: "right", open: l, PaperProps: { elevation: 1, id: "secondaryMenu", sx: { boxSizing: "border-box", paddingTop: "4px", width: l ? "100%" : 0, position: "static", height: b ? "inherit" : "auto" } } }, g, S && T ? zt.createElement(Vv, null, zt.createElement(Bc, { variant: "outlined", sx: { width: "50%" }, color: "primary", onClick: W }, "Close"), zt.createElement(Bc, { variant: "contained", sx: { width: "50%" }, color: "primary", onClick: () => H(T) }, "Apply")) : zt.createElement(Uv, { sx: { display: "flex", padding: "16px", cursor: "pointer" }, onClick: D }, zt.createElement(bw, { variant: "caption" }, "Hide Menu"), zt.createElement(M2, { sx: { color: "grey", width: 16, height: 20 } }))), !s && zt.createElement(qv, { anchor: "right", open: d, onClose: D, PaperProps: { sx: { width: "80%" } } }, zt.createElement("div", { tabIndex: 0, role: "button", onClick: x && z || R ? void 0 : D, onKeyDown: x && z || R ? void 0 : D }, R && zt.createElement(Uv, { sx: { display: "flex", justifyContent: "flex-start", padding: "10px" } }, zt.createElement(pw, { onClick: D, edge: "end", "aria-label": "close", size: "large" }, zt.createElement(R2, null))), g, x && z && zt.createElement(Vv, null, zt.createElement(Bc, { variant: "outlined", color: "primary", style: { width: "50%" }, onClick: W }, "Close"), zt.createElement(Bc, { variant: "contained", color: "primary", style: { width: "50%" }, onClick: () => H(z) }, "Apply")))));
});
const B2 = ({ secondaryMenuProps: i, isMdUp: s }) => {
  const [l, u] = M.useState(!1), [d, p] = M.useState({ scrollPos: 0, top: 0 }), g = M.useRef(null);
  return M.useEffect(() => {
    const v = () => {
      var T;
      const b = (T = g == null ? void 0 : g.current) == null ? void 0 : T.offsetHeight, S = window.innerHeight;
      p((x) => {
        const z = x.scrollPos - window.scrollY;
        let k = x.top + z;
        return k > 0 && (k = 0), k < S - b && (k = S - b), { top: k, scrollPos: window.scrollY };
      });
    };
    return window.addEventListener("scroll", v), () => {
      window.removeEventListener("scroll", v);
    };
  }, []), i && i !== "" && i.menu !== "" ? zt.createElement("div", { ref: g, style: { position: "sticky", top: 0, bottom: "auto", display: "flex", flexDirection: "column", top: l ? d == null ? void 0 : d.top : 0, width: s ? "240px" : 0, height: "100%" } }, zt.createElement(L2, { setHeightOverflow: u, secondaryMenu: i, isMdUp: s })) : null;
}, Xv = (i) => ({ MuiCard: { styleOverrides: { root: ({ theme: s }) => {
  var l, u;
  return { backgroundColor: s.palette.mode === "dark" ? ((u = (l = i.palette) == null ? void 0 : l.background) == null ? void 0 : u.cardContainer) || "#424242" : void 0, backgroundImage: "none" };
} } }, MuiPaper: { styleOverrides: { root: ({ theme: s }) => {
  var l, u;
  return { backgroundColor: s.palette.mode === "dark" ? ((u = (l = i.palette) == null ? void 0 : l.background) == null ? void 0 : u.paper) || "#424242" : void 0, backgroundImage: "none" };
} } } });
class k2 extends M.Component {
  constructor(s) {
    super(s), this.state = { themeName: s.themeName || "light" }, this.themeSource = s.theme || z2;
    const l = this.themeSource[this.state.themeName];
    this.theme = Gl({ ...Ev(l), components: { ...Xv(l) } });
  }
  componentDidUpdate(s) {
    if (this.props.themeName !== s.themeName) {
      const l = this.themeSource[this.props.themeName];
      this.theme = Gl({ ...Ev(l), components: { ...Xv(l) } }), this.setState({ themeName: this.props.themeName });
    }
  }
  render() {
    return zt.createElement(Nx, { injectFirst: !0 }, zt.createElement(vC, { theme: this.theme }, this.props.children));
  }
}
const Kv = (i) => {
  var Z, Y;
  const s = M.useRef(!1), l = d_(), u = Ji(), d = eu(), p = C2(d.breakpoints.up("md")), [g, v] = M.useState(null), { format: b, UIOptions: S, searchData: T, baseURL: x = "", basename: z = "" } = i, k = b === "fullscreen", A = z + x, { componentStyles: R, ...D } = S || {};
  let H = { setWebsearchHeader: (P) => {
    window.parent.postMessage({ type: "setWebsearchHeader", header: P }, "*");
  }, secondaryMenu: (P) => {
    v(P);
  }, searchQuery: (P) => {
    window.parent.postMessage({ type: "searchQuery", query: P }, "*");
  }, switchFullScreen: (P = !0, nt = !1) => {
    window.parent.postMessage({ type: "switchFullScreen", fullScreen: P, navigatedViaRoute: nt }, "*");
  }, componentLoaded: () => {
    window.parent.postMessage({ type: "componentLoaded" });
  }, loadAiGeneratedResponse: (P) => new Promise((nt, V) => {
    const dt = Date.now();
    window.addEventListener("message", function ft(w) {
      var tt, ht;
      ((tt = w.data) == null ? void 0 : tt.type) === "loadAiGeneratedResponseResult" && ((ht = w.data) == null ? void 0 : ht.requestId) === dt && (window.removeEventListener("message", ft), w.data.error ? V(new Error(w.data.error)) : nt(w.data.response));
    }), window.parent.postMessage({ type: "loadAiGeneratedResponse", payload: P, requestId: dt }, "*");
  }), unload: (P = "") => {
    window.parent.postMessage({ type: "unload", message: P });
  } };
  M.useEffect(() => {
    if (!k) return;
    const P = (nt) => {
      nt.key !== "/" && nt.code !== "Slash" || window.parent.postMessage({ type: "searchShortcutPressed", event: { key: nt.key, code: nt.code } }, "*");
    };
    return document.addEventListener("keydown", P), () => {
      document.removeEventListener("keydown", P);
    };
  }, [k]), M.useEffect(() => {
    if (i.searchData && i.searchData.componentPath) {
      const P = i.searchData.componentPath, nt = P.startsWith(A) ? P.substring(A.length) : P;
      l(nt, { replace: !0 });
    }
  }, [(Z = i == null ? void 0 : i.searchData) == null ? void 0 : Z.componentPath]), M.useEffect(() => {
    const P = A + u.pathname + u.search;
    u.pathname, u.search, s.current ? P && (!i.searchData || !i.searchData.componentPath || i.searchData && i.searchData.componentPath && P !== i.searchData.componentPath) && window.parent.postMessage({ type: "updateComponentPath", componentPath: P }, "*") : s.current = !0;
  }, [u == null ? void 0 : u.pathname, u == null ? void 0 : u.search]);
  const W = T && typeof T == "object" && "componentPath" in T ? (({ componentPath: P, ...nt }) => Object.keys(nt).length > 0 ? nt : {})(T) : T;
  return zt.createElement("div", { style: { display: "flex", position: "relative", flexDirection: "row", width: "100%" } }, zt.createElement("div", { style: { width: p && k && g && g.menu !== "" ? "calc(100% - 400px)" : "100%", maxWidth: p && k && g && g.menu !== "" ? "966px" : "1160px", margin: p && k && ((Y = S == null ? void 0 : S.componentStyles) == null ? void 0 : Y.margin) || "" } }, zt.createElement(i.comp, Fc({}, i, { UIOptions: D, searchData: W, messageHandlers: H }))), k ? ((P, nt) => zt.createElement(B2, { secondaryMenuProps: P, isMdUp: nt }))(g, p) : null);
}, N2 = (i) => {
  const s = (l) => {
    let { quickPanel: u, basename: d, searchData: p, UIOptions: g, ...v } = l ? { ...l } : {};
    u = u || !0, d = d || "", v.search = v.search || ((T) => console.log("New query = ", T));
    const b = p && (typeof p == "object" || Array.isArray(p) && p.length > 0);
    let S = !0;
    try {
      S = window.self !== window.top;
    } catch {
      S = !0;
    }
    return zt.createElement(M.Fragment, null, b || g && g.sandbox || !S ? l.match ? zt.createElement(Kv, l) : zt.createElement(wS, { basename: d + l.baseURL }, zt.createElement(k2, { themeName: g && g.themeName, theme: g && g.theme }, zt.createElement(nS, null, zt.createElement(g_, { path: "*", element: zt.createElement(Kv, Fc({}, l, { comp: i, quickPanel: u, format: g.format })) })))) : zt.createElement(zt.Fragment, null), !b && g && g.sandbox ? zt.createElement("div", { style: { position: "fixed", top: 0, width: "100%", display: "flex", justifyContent: "center", backgroundColor: "red", color: "white" } }, zt.createElement("h6", { style: { margin: "5px" } }, " No search data received. Component will not be loaded... ")) : zt.createElement(zt.Fragment, null));
  };
  return s.initHD = A2, s;
};
(function(i, s) {
  s === void 0 && (s = {});
  var l = s.insertAt;
  if (typeof document < "u") {
    var u = document.head || document.getElementsByTagName("head")[0], d = document.createElement("style");
    d.type = "text/css", l === "top" && u.firstChild ? u.insertBefore(d, u.firstChild) : u.appendChild(d), d.styleSheet ? d.styleSheet.cssText = i : d.appendChild(document.createTextNode(i));
  }
})(`/* placeholder animations */
.imgComponentStyles_placeholder__GXJke {
    margin: 0 auto;
    width: 100%;
    height: 18px;
    border-radius: 8px;
    background-color: #eee;
}

@keyframes imgComponentStyles_placeHolderShimmer__5-fnD {
    0% {
        background-position: -468px 0
    }

    100% {
        background-position: 468px 0
    }
}

.imgComponentStyles_animated-background__vGXc6 {
    animation-duration: 1s;
    animation-fill-mode: forwards;
    animation-iteration-count: infinite;
    animation-name: imgComponentStyles_placeHolderShimmer__5-fnD;
    animation-timing-function: linear;
    background: darkgray;
    background: linear-gradient(to right, #eeeeee 15%, #b2b2b2 18%, #eeeeee 33%);
    background-size: 800px 104px;
    height: 100%;
    border-radius: 20px;
    position: relative;
}

/* blinking dot */
@keyframes imgComponentStyles_up-right__Y-xzl {
    0% {
        transform: scale(1);
        opacity: .25
    }

    50% {
        transform: scale (1, 5);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: .25;
    }
}

.imgComponentStyles_border__Lvjsc {
    border-radius: 50%;
    width: 8px;
    height: 8px;
    opacity: .25;
}

.imgComponentStyles_dot-animation__T9Onq {
    background-color: white;
    position: relative;
    top: -12px;
    left: 30px;
    -webkit-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -moz-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -o-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
}`);
const P2 = N2(i1);
export {
  P2 as default
};
