function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
(function () {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = function __commonJS(cb, mod) {
    return function __require() {
      try {
        return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = {
          exports: {}
        }).exports, mod), mod.exports;
      } catch (e) {
        throw mod = 0, e;
      }
    };
  };
  var __copyProps = function __copyProps(to, from, except, desc) {
    if (from && _typeof(from) === "object" || typeof from === "function") {
      var _iterator = _createForOfIteratorHelper(__getOwnPropNames(from)),
        _step;
      try {
        var _loop = function _loop() {
          var key = _step.value;
          if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
            get: function get() {
              return from[key];
            },
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
        };
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return to;
  };
  var __toESM = function __toESM(mod, isNodeMode, target) {
    return target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
      value: mod,
      enumerable: true
    }) : target, mod);
  };

  // node_modules/core-js/internals/fails.js
  var require_fails = __commonJS({
    "node_modules/core-js/internals/fails.js": function node_modules_coreJs_internals_failsJs(exports, module) {
      "use strict";

      module.exports = function (exec) {
        try {
          return !!exec();
        } catch (error) {
          return true;
        }
      };
    }
  });

  // node_modules/core-js/internals/function-bind-native.js
  var require_function_bind_native = __commonJS({
    "node_modules/core-js/internals/function-bind-native.js": function node_modules_coreJs_internals_functionBindNativeJs(exports, module) {
      "use strict";

      var fails = require_fails();
      module.exports = !fails(function () {
        var test = function () {}.bind();
        return typeof test != "function" || test.hasOwnProperty("prototype");
      });
    }
  });

  // node_modules/core-js/internals/function-uncurry-this.js
  var require_function_uncurry_this = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this.js": function node_modules_coreJs_internals_functionUncurryThisJs(exports, module) {
      "use strict";

      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var call = FunctionPrototype.call;
      var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
      module.exports = NATIVE_BIND ? uncurryThisWithBind : function (fn) {
        return function () {
          return call.apply(fn, arguments);
        };
      };
    }
  });

  // node_modules/core-js/internals/classof-raw.js
  var require_classof_raw = __commonJS({
    "node_modules/core-js/internals/classof-raw.js": function node_modules_coreJs_internals_classofRawJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toString = uncurryThis({}.toString);
      var stringSlice = uncurryThis("".slice);
      module.exports = function (it) {
        return stringSlice(toString(it), 8, -1);
      };
    }
  });

  // node_modules/core-js/internals/indexed-object.js
  var require_indexed_object = __commonJS({
    "node_modules/core-js/internals/indexed-object.js": function node_modules_coreJs_internals_indexedObjectJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var classof = require_classof_raw();
      var $Object = Object;
      var split = uncurryThis("".split);
      module.exports = fails(function () {
        return !$Object("z").propertyIsEnumerable(0);
      }) ? function (it) {
        return classof(it) === "String" ? split(it, "") : $Object(it);
      } : $Object;
    }
  });

  // node_modules/core-js/internals/is-null-or-undefined.js
  var require_is_null_or_undefined = __commonJS({
    "node_modules/core-js/internals/is-null-or-undefined.js": function node_modules_coreJs_internals_isNullOrUndefinedJs(exports, module) {
      "use strict";

      module.exports = function (it) {
        return it === null || it === void 0;
      };
    }
  });

  // node_modules/core-js/internals/require-object-coercible.js
  var require_require_object_coercible = __commonJS({
    "node_modules/core-js/internals/require-object-coercible.js": function node_modules_coreJs_internals_requireObjectCoercibleJs(exports, module) {
      "use strict";

      var isNullOrUndefined = require_is_null_or_undefined();
      var $TypeError = TypeError;
      module.exports = function (it) {
        if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
        return it;
      };
    }
  });

  // node_modules/core-js/internals/to-indexed-object.js
  var require_to_indexed_object = __commonJS({
    "node_modules/core-js/internals/to-indexed-object.js": function node_modules_coreJs_internals_toIndexedObjectJs(exports, module) {
      "use strict";

      var IndexedObject = require_indexed_object();
      var requireObjectCoercible = require_require_object_coercible();
      module.exports = function (it) {
        return IndexedObject(requireObjectCoercible(it));
      };
    }
  });

  // node_modules/core-js/internals/global-this.js
  var require_global_this = __commonJS({
    "node_modules/core-js/internals/global-this.js": function node_modules_coreJs_internals_globalThisJs(exports, module) {
      "use strict";

      var check = function check(it) {
        return it && it.Math === Math && it;
      };
      module.exports =
      // eslint-disable-next-line es/no-global-this -- safe
      check((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) == "object" && globalThis) || check((typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && window) ||
      // eslint-disable-next-line no-restricted-globals -- safe
      check((typeof self === "undefined" ? "undefined" : _typeof(self)) == "object" && self) || check((typeof global === "undefined" ? "undefined" : _typeof(global)) == "object" && global) || check(_typeof(exports) == "object" && exports) ||
      // eslint-disable-next-line no-new-func -- fallback
      /* @__PURE__ */
      function () {
        return this;
      }() || Function("return this")();
    }
  });

  // node_modules/core-js/internals/is-pure.js
  var require_is_pure = __commonJS({
    "node_modules/core-js/internals/is-pure.js": function node_modules_coreJs_internals_isPureJs(exports, module) {
      "use strict";

      module.exports = false;
    }
  });

  // node_modules/core-js/internals/define-global-property.js
  var require_define_global_property = __commonJS({
    "node_modules/core-js/internals/define-global-property.js": function node_modules_coreJs_internals_defineGlobalPropertyJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var defineProperty = Object.defineProperty;
      module.exports = function (key, value) {
        try {
          defineProperty(globalThis2, key, {
            value: value,
            configurable: true,
            writable: true
          });
        } catch (error) {
          globalThis2[key] = value;
        }
        return value;
      };
    }
  });

  // node_modules/core-js/internals/shared-store.js
  var require_shared_store = __commonJS({
    "node_modules/core-js/internals/shared-store.js": function node_modules_coreJs_internals_sharedStoreJs(exports, module) {
      "use strict";

      var IS_PURE = require_is_pure();
      var globalThis2 = require_global_this();
      var defineGlobalProperty = require_define_global_property();
      var SHARED = "__core-js_shared__";
      var store = module.exports = globalThis2[SHARED] || defineGlobalProperty(SHARED, {});
      (store.versions || (store.versions = [])).push({
        version: "3.51.0",
        mode: IS_PURE ? "pure" : "global",
        copyright: "\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",
        license: "https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",
        source: "https://github.com/zloirock/core-js"
      });
    }
  });

  // node_modules/core-js/internals/shared.js
  var require_shared = __commonJS({
    "node_modules/core-js/internals/shared.js": function node_modules_coreJs_internals_sharedJs(exports, module) {
      "use strict";

      var store = require_shared_store();
      var create = Object.create || Object;
      module.exports = function (key, value) {
        return store[key] || (store[key] = value || create(null));
      };
    }
  });

  // node_modules/core-js/internals/to-object.js
  var require_to_object = __commonJS({
    "node_modules/core-js/internals/to-object.js": function node_modules_coreJs_internals_toObjectJs(exports, module) {
      "use strict";

      var requireObjectCoercible = require_require_object_coercible();
      var $Object = Object;
      module.exports = function (argument) {
        return $Object(requireObjectCoercible(argument));
      };
    }
  });

  // node_modules/core-js/internals/has-own-property.js
  var require_has_own_property = __commonJS({
    "node_modules/core-js/internals/has-own-property.js": function node_modules_coreJs_internals_hasOwnPropertyJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toObject = require_to_object();
      var hasOwnProperty = uncurryThis({}.hasOwnProperty);
      module.exports = Object.hasOwn || function hasOwn(it, key) {
        return hasOwnProperty(toObject(it), key);
      };
    }
  });

  // node_modules/core-js/internals/uid.js
  var require_uid = __commonJS({
    "node_modules/core-js/internals/uid.js": function node_modules_coreJs_internals_uidJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var id = 0;
      var postfix = Math.random();
      var toString = uncurryThis(1.1.toString);
      module.exports = function (key) {
        return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
      };
    }
  });

  // node_modules/core-js/internals/environment-user-agent.js
  var require_environment_user_agent = __commonJS({
    "node_modules/core-js/internals/environment-user-agent.js": function node_modules_coreJs_internals_environmentUserAgentJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var navigator = globalThis2.navigator;
      var userAgent = navigator && navigator.userAgent;
      module.exports = userAgent ? String(userAgent) : "";
    }
  });

  // node_modules/core-js/internals/environment-v8-version.js
  var require_environment_v8_version = __commonJS({
    "node_modules/core-js/internals/environment-v8-version.js": function node_modules_coreJs_internals_environmentV8VersionJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var userAgent = require_environment_user_agent();
      var process = globalThis2.process;
      var Deno = globalThis2.Deno;
      var versions = process && process.versions || Deno && Deno.version;
      var v8 = versions && versions.v8;
      var match;
      var version;
      if (v8) {
        match = v8.split(".");
        version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
      }
      if (!version && userAgent) {
        match = userAgent.match(/Edge\/(\d+)/);
        if (!match || match[1] >= 74) {
          match = userAgent.match(/Chrome\/(\d+)/);
          if (match) version = +match[1];
        }
      }
      module.exports = version;
    }
  });

  // node_modules/core-js/internals/symbol-constructor-detection.js
  var require_symbol_constructor_detection = __commonJS({
    "node_modules/core-js/internals/symbol-constructor-detection.js": function node_modules_coreJs_internals_symbolConstructorDetectionJs(exports, module) {
      "use strict";

      var V8_VERSION = require_environment_v8_version();
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $String = globalThis2.String;
      module.exports = !!Object.getOwnPropertySymbols && !fails(function () {
        var symbol = /* @__PURE__ */Symbol("symbol detection");
        return !$String(symbol) || !(Object(symbol) instanceof Symbol) ||
        // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
        !Symbol.sham && V8_VERSION && V8_VERSION < 41;
      });
    }
  });

  // node_modules/core-js/internals/use-symbol-as-uid.js
  var require_use_symbol_as_uid = __commonJS({
    "node_modules/core-js/internals/use-symbol-as-uid.js": function node_modules_coreJs_internals_useSymbolAsUidJs(exports, module) {
      "use strict";

      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      module.exports = NATIVE_SYMBOL && !Symbol.sham && _typeof(Symbol.iterator) == "symbol";
    }
  });

  // node_modules/core-js/internals/well-known-symbol.js
  var require_well_known_symbol = __commonJS({
    "node_modules/core-js/internals/well-known-symbol.js": function node_modules_coreJs_internals_wellKnownSymbolJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var shared = require_shared();
      var hasOwn = require_has_own_property();
      var uid = require_uid();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var Symbol2 = globalThis2.Symbol;
      var WellKnownSymbolsStore = shared("wks");
      var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2["for"] || Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
      module.exports = function (name) {
        if (!hasOwn(WellKnownSymbolsStore, name)) {
          WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol2, name) ? Symbol2[name] : createWellKnownSymbol("Symbol." + name);
        }
        return WellKnownSymbolsStore[name];
      };
    }
  });

  // node_modules/core-js/internals/is-callable.js
  var require_is_callable = __commonJS({
    "node_modules/core-js/internals/is-callable.js": function node_modules_coreJs_internals_isCallableJs(exports, module) {
      "use strict";

      var documentAll = (typeof document === "undefined" ? "undefined" : _typeof(document)) == "object" && document.all;
      module.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function (argument) {
        return typeof argument == "function" || argument === documentAll;
      } : function (argument) {
        return typeof argument == "function";
      };
    }
  });

  // node_modules/core-js/internals/is-object.js
  var require_is_object = __commonJS({
    "node_modules/core-js/internals/is-object.js": function node_modules_coreJs_internals_isObjectJs(exports, module) {
      "use strict";

      var isCallable = require_is_callable();
      module.exports = function (it) {
        return _typeof(it) == "object" ? it !== null : isCallable(it);
      };
    }
  });

  // node_modules/core-js/internals/an-object.js
  var require_an_object = __commonJS({
    "node_modules/core-js/internals/an-object.js": function node_modules_coreJs_internals_anObjectJs(exports, module) {
      "use strict";

      var isObject = require_is_object();
      var $String = String;
      var $TypeError = TypeError;
      module.exports = function (argument) {
        if (isObject(argument)) return argument;
        throw new $TypeError($String(argument) + " is not an object");
      };
    }
  });

  // node_modules/core-js/internals/descriptors.js
  var require_descriptors = __commonJS({
    "node_modules/core-js/internals/descriptors.js": function node_modules_coreJs_internals_descriptorsJs(exports, module) {
      "use strict";

      var fails = require_fails();
      module.exports = !fails(function () {
        return Object.defineProperty({}, 1, {
          get: function get() {
            return 7;
          }
        })[1] !== 7;
      });
    }
  });

  // node_modules/core-js/internals/v8-prototype-define-bug.js
  var require_v8_prototype_define_bug = __commonJS({
    "node_modules/core-js/internals/v8-prototype-define-bug.js": function node_modules_coreJs_internals_v8PrototypeDefineBugJs(exports, module) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      module.exports = DESCRIPTORS && fails(function () {
        return Object.defineProperty(function () {}, "prototype", {
          value: 42,
          writable: false
        }).prototype !== 42;
      });
    }
  });

  // node_modules/core-js/internals/document-create-element.js
  var require_document_create_element = __commonJS({
    "node_modules/core-js/internals/document-create-element.js": function node_modules_coreJs_internals_documentCreateElementJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var document2 = globalThis2.document;
      var EXISTS = isObject(document2) && isObject(document2.createElement);
      module.exports = function (it) {
        return EXISTS ? document2.createElement(it) : {};
      };
    }
  });

  // node_modules/core-js/internals/ie8-dom-define.js
  var require_ie8_dom_define = __commonJS({
    "node_modules/core-js/internals/ie8-dom-define.js": function node_modules_coreJs_internals_ie8DomDefineJs(exports, module) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var createElement = require_document_create_element();
      module.exports = !DESCRIPTORS && !fails(function () {
        return Object.defineProperty(createElement("div"), "a", {
          get: function get() {
            return 7;
          }
        }).a !== 7;
      });
    }
  });

  // node_modules/core-js/internals/function-call.js
  var require_function_call = __commonJS({
    "node_modules/core-js/internals/function-call.js": function node_modules_coreJs_internals_functionCallJs(exports, module) {
      "use strict";

      var NATIVE_BIND = require_function_bind_native();
      var call = Function.prototype.call;
      module.exports = NATIVE_BIND ? call.bind(call) : function () {
        return call.apply(call, arguments);
      };
    }
  });

  // node_modules/core-js/internals/get-built-in.js
  var require_get_built_in = __commonJS({
    "node_modules/core-js/internals/get-built-in.js": function node_modules_coreJs_internals_getBuiltInJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var aFunction = function aFunction(argument) {
        return isCallable(argument) ? argument : void 0;
      };
      module.exports = function (namespace, method) {
        return arguments.length < 2 ? aFunction(globalThis2[namespace]) : globalThis2[namespace] && globalThis2[namespace][method];
      };
    }
  });

  // node_modules/core-js/internals/object-is-prototype-of.js
  var require_object_is_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-is-prototype-of.js": function node_modules_coreJs_internals_objectIsPrototypeOfJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis({}.isPrototypeOf);
    }
  });

  // node_modules/core-js/internals/is-symbol.js
  var require_is_symbol = __commonJS({
    "node_modules/core-js/internals/is-symbol.js": function node_modules_coreJs_internals_isSymbolJs(exports, module) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var isPrototypeOf = require_object_is_prototype_of();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var $Object = Object;
      module.exports = USE_SYMBOL_AS_UID ? function (it) {
        return _typeof(it) == "symbol";
      } : function (it) {
        var $Symbol = getBuiltIn("Symbol");
        return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
      };
    }
  });

  // node_modules/core-js/internals/try-to-string.js
  var require_try_to_string = __commonJS({
    "node_modules/core-js/internals/try-to-string.js": function node_modules_coreJs_internals_tryToStringJs(exports, module) {
      "use strict";

      var $String = String;
      module.exports = function (argument) {
        try {
          return $String(argument);
        } catch (error) {
          return "Object";
        }
      };
    }
  });

  // node_modules/core-js/internals/a-callable.js
  var require_a_callable = __commonJS({
    "node_modules/core-js/internals/a-callable.js": function node_modules_coreJs_internals_aCallableJs(exports, module) {
      "use strict";

      var isCallable = require_is_callable();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function (argument) {
        if (isCallable(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a function");
      };
    }
  });

  // node_modules/core-js/internals/get-method.js
  var require_get_method = __commonJS({
    "node_modules/core-js/internals/get-method.js": function node_modules_coreJs_internals_getMethodJs(exports, module) {
      "use strict";

      var aCallable = require_a_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      module.exports = function (V, P) {
        var func = V[P];
        return isNullOrUndefined(func) ? void 0 : aCallable(func);
      };
    }
  });

  // node_modules/core-js/internals/ordinary-to-primitive.js
  var require_ordinary_to_primitive = __commonJS({
    "node_modules/core-js/internals/ordinary-to-primitive.js": function node_modules_coreJs_internals_ordinaryToPrimitiveJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var $TypeError = TypeError;
      module.exports = function (input, pref) {
        var fn, val;
        if (pref === "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
        if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
        if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
        throw new $TypeError("Can't convert object to primitive value");
      };
    }
  });

  // node_modules/core-js/internals/to-primitive.js
  var require_to_primitive = __commonJS({
    "node_modules/core-js/internals/to-primitive.js": function node_modules_coreJs_internals_toPrimitiveJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var isObject = require_is_object();
      var isSymbol = require_is_symbol();
      var getMethod = require_get_method();
      var ordinaryToPrimitive = require_ordinary_to_primitive();
      var wellKnownSymbol = require_well_known_symbol();
      var $TypeError = TypeError;
      var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
      module.exports = function (input, pref) {
        if (!isObject(input) || isSymbol(input)) return input;
        var exoticToPrim = getMethod(input, TO_PRIMITIVE);
        var result;
        if (exoticToPrim) {
          if (pref === void 0) pref = "default";
          result = call(exoticToPrim, input, pref);
          if (!isObject(result) || isSymbol(result)) return result;
          throw new $TypeError("Can't convert object to primitive value");
        }
        if (pref === void 0) pref = "number";
        return ordinaryToPrimitive(input, pref);
      };
    }
  });

  // node_modules/core-js/internals/to-property-key.js
  var require_to_property_key = __commonJS({
    "node_modules/core-js/internals/to-property-key.js": function node_modules_coreJs_internals_toPropertyKeyJs(exports, module) {
      "use strict";

      var toPrimitive = require_to_primitive();
      var isSymbol = require_is_symbol();
      module.exports = function (argument) {
        var key = toPrimitive(argument, "string");
        return isSymbol(key) ? key : key + "";
      };
    }
  });

  // node_modules/core-js/internals/object-define-property.js
  var require_object_define_property = __commonJS({
    "node_modules/core-js/internals/object-define-property.js": function node_modules_coreJs_internals_objectDefinePropertyJs(exports) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var anObject = require_an_object();
      var toPropertyKey = require_to_property_key();
      var $TypeError = TypeError;
      var $defineProperty = Object.defineProperty;
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var ENUMERABLE = "enumerable";
      var CONFIGURABLE = "configurable";
      var WRITABLE = "writable";
      exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPropertyKey(P);
        anObject(Attributes);
        if (typeof O === "function" && P === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
          var current = $getOwnPropertyDescriptor(O, P);
          if (current && current[WRITABLE]) {
            O[P] = Attributes.value;
            Attributes = {
              configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
              enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
              writable: false
            };
          }
        }
        return $defineProperty(O, P, Attributes);
      } : $defineProperty : function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPropertyKey(P);
        anObject(Attributes);
        if (IE8_DOM_DEFINE) try {
          return $defineProperty(O, P, Attributes);
        } catch (error) {}
        if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
        if ("value" in Attributes) O[P] = Attributes.value;
        return O;
      };
    }
  });

  // node_modules/core-js/internals/math-trunc.js
  var require_math_trunc = __commonJS({
    "node_modules/core-js/internals/math-trunc.js": function node_modules_coreJs_internals_mathTruncJs(exports, module) {
      "use strict";

      var ceil = Math.ceil;
      var floor = Math.floor;
      module.exports = Math.trunc || function trunc(x) {
        var n = +x;
        return (n > 0 ? floor : ceil)(n);
      };
    }
  });

  // node_modules/core-js/internals/to-integer-or-infinity.js
  var require_to_integer_or_infinity = __commonJS({
    "node_modules/core-js/internals/to-integer-or-infinity.js": function node_modules_coreJs_internals_toIntegerOrInfinityJs(exports, module) {
      "use strict";

      var trunc = require_math_trunc();
      module.exports = function (argument) {
        var number = +argument;
        return number !== number || number === 0 ? 0 : trunc(number);
      };
    }
  });

  // node_modules/core-js/internals/to-absolute-index.js
  var require_to_absolute_index = __commonJS({
    "node_modules/core-js/internals/to-absolute-index.js": function node_modules_coreJs_internals_toAbsoluteIndexJs(exports, module) {
      "use strict";

      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var max = Math.max;
      var min = Math.min;
      module.exports = function (index, length) {
        var integer = toIntegerOrInfinity(index);
        return integer < 0 ? max(integer + length, 0) : min(integer, length);
      };
    }
  });

  // node_modules/core-js/internals/to-length.js
  var require_to_length = __commonJS({
    "node_modules/core-js/internals/to-length.js": function node_modules_coreJs_internals_toLengthJs(exports, module) {
      "use strict";

      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var min = Math.min;
      module.exports = function (argument) {
        var len = toIntegerOrInfinity(argument);
        return len > 0 ? min(len, 9007199254740991) : 0;
      };
    }
  });

  // node_modules/core-js/internals/length-of-array-like.js
  var require_length_of_array_like = __commonJS({
    "node_modules/core-js/internals/length-of-array-like.js": function node_modules_coreJs_internals_lengthOfArrayLikeJs(exports, module) {
      "use strict";

      var toLength = require_to_length();
      module.exports = function (obj) {
        return toLength(obj.length);
      };
    }
  });

  // node_modules/core-js/internals/array-includes.js
  var require_array_includes = __commonJS({
    "node_modules/core-js/internals/array-includes.js": function node_modules_coreJs_internals_arrayIncludesJs(exports, module) {
      "use strict";

      var toIndexedObject = require_to_indexed_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var lengthOfArrayLike = require_length_of_array_like();
      var createMethod = function createMethod(IS_INCLUDES) {
        return function ($this, el, fromIndex) {
          var O = toIndexedObject($this);
          var length = lengthOfArrayLike(O);
          if (length === 0) return !IS_INCLUDES && -1;
          var index = toAbsoluteIndex(fromIndex, length);
          var value;
          if (IS_INCLUDES && el !== el) while (length > index) {
            value = O[index++];
            if (value !== value) return true;
          } else for (; length > index; index++) {
            if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
          }
          return !IS_INCLUDES && -1;
        };
      };
      module.exports = {
        // `Array.prototype.includes` method
        // https://tc39.es/ecma262/#sec-array.prototype.includes
        includes: createMethod(true),
        // `Array.prototype.indexOf` method
        // https://tc39.es/ecma262/#sec-array.prototype.indexof
        indexOf: createMethod(false)
      };
    }
  });

  // node_modules/core-js/internals/hidden-keys.js
  var require_hidden_keys = __commonJS({
    "node_modules/core-js/internals/hidden-keys.js": function node_modules_coreJs_internals_hiddenKeysJs(exports, module) {
      "use strict";

      module.exports = {};
    }
  });

  // node_modules/core-js/internals/object-keys-internal.js
  var require_object_keys_internal = __commonJS({
    "node_modules/core-js/internals/object-keys-internal.js": function node_modules_coreJs_internals_objectKeysInternalJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var toIndexedObject = require_to_indexed_object();
      var indexOf = require_array_includes().indexOf;
      var hiddenKeys = require_hidden_keys();
      var push = uncurryThis([].push);
      module.exports = function (object, names) {
        var O = toIndexedObject(object);
        var i = 0;
        var result = [];
        var key;
        for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
        while (names.length > i) if (hasOwn(O, key = names[i++])) {
          ~indexOf(result, key) || push(result, key);
        }
        return result;
      };
    }
  });

  // node_modules/core-js/internals/enum-bug-keys.js
  var require_enum_bug_keys = __commonJS({
    "node_modules/core-js/internals/enum-bug-keys.js": function node_modules_coreJs_internals_enumBugKeysJs(exports, module) {
      "use strict";

      module.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"];
    }
  });

  // node_modules/core-js/internals/object-keys.js
  var require_object_keys = __commonJS({
    "node_modules/core-js/internals/object-keys.js": function node_modules_coreJs_internals_objectKeysJs(exports, module) {
      "use strict";

      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      module.exports = Object.keys || function keys(O) {
        return internalObjectKeys(O, enumBugKeys);
      };
    }
  });

  // node_modules/core-js/internals/object-define-properties.js
  var require_object_define_properties = __commonJS({
    "node_modules/core-js/internals/object-define-properties.js": function node_modules_coreJs_internals_objectDefinePropertiesJs(exports) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var definePropertyModule = require_object_define_property();
      var anObject = require_an_object();
      var toIndexedObject = require_to_indexed_object();
      var objectKeys = require_object_keys();
      exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
        anObject(O);
        var props = toIndexedObject(Properties);
        var keys = objectKeys(Properties);
        var length = keys.length;
        var index = 0;
        var key;
        while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
        return O;
      };
    }
  });

  // node_modules/core-js/internals/html.js
  var require_html = __commonJS({
    "node_modules/core-js/internals/html.js": function node_modules_coreJs_internals_htmlJs(exports, module) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      module.exports = getBuiltIn("document", "documentElement");
    }
  });

  // node_modules/core-js/internals/shared-key.js
  var require_shared_key = __commonJS({
    "node_modules/core-js/internals/shared-key.js": function node_modules_coreJs_internals_sharedKeyJs(exports, module) {
      "use strict";

      var shared = require_shared();
      var uid = require_uid();
      var keys = shared("keys");
      module.exports = function (key) {
        return keys[key] || (keys[key] = uid(key));
      };
    }
  });

  // node_modules/core-js/internals/object-create.js
  var require_object_create = __commonJS({
    "node_modules/core-js/internals/object-create.js": function node_modules_coreJs_internals_objectCreateJs(exports, module) {
      "use strict";

      var anObject = require_an_object();
      var definePropertiesModule = require_object_define_properties();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = require_hidden_keys();
      var html = require_html();
      var documentCreateElement = require_document_create_element();
      var sharedKey = require_shared_key();
      var GT = ">";
      var LT = "<";
      var PROTOTYPE = "prototype";
      var SCRIPT = "script";
      var IE_PROTO = sharedKey("IE_PROTO");
      var EmptyConstructor = function EmptyConstructor() {};
      var scriptTag = function scriptTag(content) {
        return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
      };
      var NullProtoObjectViaActiveX = function NullProtoObjectViaActiveX(activeXDocument2) {
        activeXDocument2.write(scriptTag(""));
        activeXDocument2.close();
        var temp = activeXDocument2.parentWindow.Object;
        activeXDocument2 = null;
        return temp;
      };
      var NullProtoObjectViaIFrame = function NullProtoObjectViaIFrame() {
        var iframe = documentCreateElement("iframe");
        var JS = "java" + SCRIPT + ":";
        var iframeDocument;
        iframe.style.display = "none";
        html.appendChild(iframe);
        iframe.src = String(JS);
        iframeDocument = iframe.contentWindow.document;
        iframeDocument.open();
        iframeDocument.write(scriptTag("document.F=Object"));
        iframeDocument.close();
        return iframeDocument.F;
      };
      var activeXDocument;
      var _NullProtoObject = function NullProtoObject() {
        try {
          activeXDocument = new ActiveXObject("htmlfile");
        } catch (error) {}
        _NullProtoObject = typeof document != "undefined" ? document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame() : NullProtoObjectViaActiveX(activeXDocument);
        var length = enumBugKeys.length;
        while (length--) delete _NullProtoObject[PROTOTYPE][enumBugKeys[length]];
        return _NullProtoObject();
      };
      hiddenKeys[IE_PROTO] = true;
      module.exports = Object.create || function create(O, Properties) {
        var result;
        if (O !== null) {
          EmptyConstructor[PROTOTYPE] = anObject(O);
          result = new EmptyConstructor();
          EmptyConstructor[PROTOTYPE] = null;
          result[IE_PROTO] = O;
        } else result = _NullProtoObject();
        return Properties === void 0 ? result : definePropertiesModule.f(result, Properties);
      };
    }
  });

  // node_modules/core-js/internals/add-to-unscopables.js
  var require_add_to_unscopables = __commonJS({
    "node_modules/core-js/internals/add-to-unscopables.js": function node_modules_coreJs_internals_addToUnscopablesJs(exports, module) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var create = require_object_create();
      var defineProperty = require_object_define_property().f;
      var UNSCOPABLES = wellKnownSymbol("unscopables");
      var ArrayPrototype = Array.prototype;
      if (ArrayPrototype[UNSCOPABLES] === void 0) {
        defineProperty(ArrayPrototype, UNSCOPABLES, {
          configurable: true,
          value: create(null)
        });
      }
      module.exports = function (key) {
        ArrayPrototype[UNSCOPABLES][key] = true;
      };
    }
  });

  // node_modules/core-js/internals/iterators.js
  var require_iterators = __commonJS({
    "node_modules/core-js/internals/iterators.js": function node_modules_coreJs_internals_iteratorsJs(exports, module) {
      "use strict";

      module.exports = Object.create ? /* @__PURE__ */Object.create(null) : {};
    }
  });

  // node_modules/core-js/internals/weak-map-basic-detection.js
  var require_weak_map_basic_detection = __commonJS({
    "node_modules/core-js/internals/weak-map-basic-detection.js": function node_modules_coreJs_internals_weakMapBasicDetectionJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var WeakMap = globalThis2.WeakMap;
      module.exports = isCallable(WeakMap) && /native code/.test(String(WeakMap));
    }
  });

  // node_modules/core-js/internals/create-property-descriptor.js
  var require_create_property_descriptor = __commonJS({
    "node_modules/core-js/internals/create-property-descriptor.js": function node_modules_coreJs_internals_createPropertyDescriptorJs(exports, module) {
      "use strict";

      module.exports = function (bitmap, value) {
        return {
          enumerable: !(bitmap & 1),
          configurable: !(bitmap & 2),
          writable: !(bitmap & 4),
          value: value
        };
      };
    }
  });

  // node_modules/core-js/internals/create-non-enumerable-property.js
  var require_create_non_enumerable_property = __commonJS({
    "node_modules/core-js/internals/create-non-enumerable-property.js": function node_modules_coreJs_internals_createNonEnumerablePropertyJs(exports, module) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = DESCRIPTORS ? function (object, key, value) {
        return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
      } : function (object, key, value) {
        object[key] = value;
        return object;
      };
    }
  });

  // node_modules/core-js/internals/internal-state.js
  var require_internal_state = __commonJS({
    "node_modules/core-js/internals/internal-state.js": function node_modules_coreJs_internals_internalStateJs(exports, module) {
      "use strict";

      var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var hasOwn = require_has_own_property();
      var shared = require_shared_store();
      var sharedKey = require_shared_key();
      var hiddenKeys = require_hidden_keys();
      var OBJECT_ALREADY_INITIALIZED = "Object already initialized";
      var TypeError2 = globalThis2.TypeError;
      var WeakMap = globalThis2.WeakMap;
      var set;
      var get;
      var has;
      var enforce = function enforce(it) {
        return has(it) ? get(it) : set(it, {});
      };
      var getterFor = function getterFor(TYPE) {
        return function (it) {
          var state;
          if (!isObject(it) || (state = get(it)).type !== TYPE) {
            throw new TypeError2("Incompatible receiver, " + TYPE + " required");
          }
          return state;
        };
      };
      if (NATIVE_WEAK_MAP || shared.state) {
        store = shared.state || (shared.state = new WeakMap());
        store.get = store.get;
        store.has = store.has;
        store.set = store.set;
        set = function set(it, metadata) {
          if (store.has(it)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          store.set(it, metadata);
          return metadata;
        };
        get = function get(it) {
          return store.get(it) || {};
        };
        has = function has(it) {
          return store.has(it);
        };
      } else {
        STATE = sharedKey("state");
        hiddenKeys[STATE] = true;
        set = function set(it, metadata) {
          if (hasOwn(it, STATE)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          createNonEnumerableProperty(it, STATE, metadata);
          return metadata;
        };
        get = function get(it) {
          return hasOwn(it, STATE) ? it[STATE] : {};
        };
        has = function has(it) {
          return hasOwn(it, STATE);
        };
      }
      var store;
      var STATE;
      module.exports = {
        set: set,
        get: get,
        has: has,
        enforce: enforce,
        getterFor: getterFor
      };
    }
  });

  // node_modules/core-js/internals/object-property-is-enumerable.js
  var require_object_property_is_enumerable = __commonJS({
    "node_modules/core-js/internals/object-property-is-enumerable.js": function node_modules_coreJs_internals_objectPropertyIsEnumerableJs(exports) {
      "use strict";

      var $propertyIsEnumerable = {}.propertyIsEnumerable;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({
        1: 2
      }, 1);
      exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
        var descriptor = getOwnPropertyDescriptor(this, V);
        return !!descriptor && descriptor.enumerable;
      } : $propertyIsEnumerable;
    }
  });

  // node_modules/core-js/internals/object-get-own-property-descriptor.js
  var require_object_get_own_property_descriptor = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-descriptor.js": function node_modules_coreJs_internals_objectGetOwnPropertyDescriptorJs(exports) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var call = require_function_call();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var createPropertyDescriptor = require_create_property_descriptor();
      var toIndexedObject = require_to_indexed_object();
      var toPropertyKey = require_to_property_key();
      var hasOwn = require_has_own_property();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
        O = toIndexedObject(O);
        P = toPropertyKey(P);
        if (IE8_DOM_DEFINE) try {
          return $getOwnPropertyDescriptor(O, P);
        } catch (error) {}
        if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
      };
    }
  });

  // node_modules/core-js/internals/function-name.js
  var require_function_name = __commonJS({
    "node_modules/core-js/internals/function-name.js": function node_modules_coreJs_internals_functionNameJs(exports, module) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var hasOwn = require_has_own_property();
      var FunctionPrototype = Function.prototype;
      var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
      var EXISTS = hasOwn(FunctionPrototype, "name");
      var PROPER = EXISTS && function something() {}.name === "something";
      var CONFIGURABLE = EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, "name").configurable);
      module.exports = {
        EXISTS: EXISTS,
        PROPER: PROPER,
        CONFIGURABLE: CONFIGURABLE
      };
    }
  });

  // node_modules/core-js/internals/inspect-source.js
  var require_inspect_source = __commonJS({
    "node_modules/core-js/internals/inspect-source.js": function node_modules_coreJs_internals_inspectSourceJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var isCallable = require_is_callable();
      var store = require_shared_store();
      var functionToString = uncurryThis(Function.toString);
      if (!isCallable(store.inspectSource)) {
        store.inspectSource = function (it) {
          return functionToString(it);
        };
      }
      module.exports = store.inspectSource;
    }
  });

  // node_modules/core-js/internals/make-built-in.js
  var require_make_built_in = __commonJS({
    "node_modules/core-js/internals/make-built-in.js": function node_modules_coreJs_internals_makeBuiltInJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var DESCRIPTORS = require_descriptors();
      var CONFIGURABLE_FUNCTION_NAME = require_function_name().CONFIGURABLE;
      var inspectSource = require_inspect_source();
      var InternalStateModule = require_internal_state();
      var enforceInternalState = InternalStateModule.enforce;
      var getInternalState = InternalStateModule.get;
      var $String = String;
      var defineProperty = Object.defineProperty;
      var stringSlice = uncurryThis("".slice);
      var replace = uncurryThis("".replace);
      var join = uncurryThis([].join);
      var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function () {
        return defineProperty(function () {}, "length", {
          value: 8
        }).length !== 8;
      });
      var TEMPLATE = String(String).split("String");
      var makeBuiltIn = module.exports = function (value, name, options) {
        if (stringSlice($String(name), 0, 7) === "Symbol(") {
          name = "[" + replace($String(name), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
        }
        if (options && options.getter) name = "get " + name;
        if (options && options.setter) name = "set " + name;
        if (!hasOwn(value, "name") || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
          if (DESCRIPTORS) defineProperty(value, "name", {
            value: name,
            configurable: true
          });else value.name = name;
        }
        if (CONFIGURABLE_LENGTH && options && hasOwn(options, "arity") && value.length !== options.arity) {
          defineProperty(value, "length", {
            value: options.arity
          });
        }
        try {
          if (options && hasOwn(options, "constructor") && options.constructor) {
            if (DESCRIPTORS) defineProperty(value, "prototype", {
              writable: false
            });
          } else if (value.prototype) value.prototype = void 0;
        } catch (error) {}
        var state = enforceInternalState(value);
        if (!hasOwn(state, "source")) {
          state.source = join(TEMPLATE, typeof name == "string" ? name : "");
        }
        return value;
      };
      Function.prototype.toString = makeBuiltIn(function toString() {
        return isCallable(this) && getInternalState(this).source || inspectSource(this);
      }, "toString");
    }
  });

  // node_modules/core-js/internals/define-built-in.js
  var require_define_built_in = __commonJS({
    "node_modules/core-js/internals/define-built-in.js": function node_modules_coreJs_internals_defineBuiltInJs(exports, module) {
      "use strict";

      var isCallable = require_is_callable();
      var definePropertyModule = require_object_define_property();
      var makeBuiltIn = require_make_built_in();
      var defineGlobalProperty = require_define_global_property();
      module.exports = function (O, key, value, options) {
        if (!options) options = {};
        var simple = options.enumerable;
        var name = options.name !== void 0 ? options.name : key;
        if (isCallable(value)) makeBuiltIn(value, name, options);
        if (options.global) {
          if (simple) O[key] = value;else defineGlobalProperty(key, value);
        } else {
          try {
            if (!options.unsafe) delete O[key];else if (O[key]) simple = true;
          } catch (error) {}
          if (simple) O[key] = value;else definePropertyModule.f(O, key, {
            value: value,
            enumerable: false,
            configurable: !options.nonConfigurable,
            writable: !options.nonWritable
          });
        }
        return O;
      };
    }
  });

  // node_modules/core-js/internals/object-get-own-property-names.js
  var require_object_get_own_property_names = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names.js": function node_modules_coreJs_internals_objectGetOwnPropertyNamesJs(exports) {
      "use strict";

      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = enumBugKeys.concat("length", "prototype");
      exports.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
        return internalObjectKeys(O, hiddenKeys);
      };
    }
  });

  // node_modules/core-js/internals/object-get-own-property-symbols.js
  var require_object_get_own_property_symbols = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-symbols.js": function node_modules_coreJs_internals_objectGetOwnPropertySymbolsJs(exports) {
      "use strict";

      exports.f = Object.getOwnPropertySymbols;
    }
  });

  // node_modules/core-js/internals/own-keys.js
  var require_own_keys = __commonJS({
    "node_modules/core-js/internals/own-keys.js": function node_modules_coreJs_internals_ownKeysJs(exports, module) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var uncurryThis = require_function_uncurry_this();
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var anObject = require_an_object();
      var concat = uncurryThis([].concat);
      module.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys(it) {
        var keys = getOwnPropertyNamesModule.f(anObject(it));
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
      };
    }
  });

  // node_modules/core-js/internals/copy-constructor-properties.js
  var require_copy_constructor_properties = __commonJS({
    "node_modules/core-js/internals/copy-constructor-properties.js": function node_modules_coreJs_internals_copyConstructorPropertiesJs(exports, module) {
      "use strict";

      var hasOwn = require_has_own_property();
      var ownKeys = require_own_keys();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var definePropertyModule = require_object_define_property();
      module.exports = function (target, source, exceptions) {
        var keys = ownKeys(source);
        var defineProperty = definePropertyModule.f;
        var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
            defineProperty(target, key, getOwnPropertyDescriptor(source, key));
          }
        }
      };
    }
  });

  // node_modules/core-js/internals/is-forced.js
  var require_is_forced = __commonJS({
    "node_modules/core-js/internals/is-forced.js": function node_modules_coreJs_internals_isForcedJs(exports, module) {
      "use strict";

      var fails = require_fails();
      var isCallable = require_is_callable();
      var replacement = /#|\.prototype\./;
      var isForced = function isForced(feature, detection) {
        var value = data[normalize(feature)];
        return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
      };
      var normalize = isForced.normalize = function (string) {
        return String(string).replace(replacement, ".").toLowerCase();
      };
      var data = isForced.data = {};
      var NATIVE = isForced.NATIVE = "N";
      var POLYFILL = isForced.POLYFILL = "P";
      module.exports = isForced;
    }
  });

  // node_modules/core-js/internals/export.js
  var require_export = __commonJS({
    "node_modules/core-js/internals/export.js": function node_modules_coreJs_internals_exportJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var defineGlobalProperty = require_define_global_property();
      var copyConstructorProperties = require_copy_constructor_properties();
      var isForced = require_is_forced();
      module.exports = function (options, source) {
        var TARGET = options.target;
        var GLOBAL = options.global;
        var STATIC = options.stat;
        var FORCED, target, key, targetProperty, sourceProperty, descriptor;
        if (GLOBAL) {
          target = globalThis2;
        } else if (STATIC) {
          target = globalThis2[TARGET] || defineGlobalProperty(TARGET, {});
        } else {
          target = globalThis2[TARGET] && globalThis2[TARGET].prototype;
        }
        if (target) for (key in source) {
          sourceProperty = source[key];
          if (options.dontCallGetSet) {
            descriptor = getOwnPropertyDescriptor(target, key);
            targetProperty = descriptor && descriptor.value;
          } else targetProperty = target[key];
          FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
          if (!FORCED && targetProperty !== void 0) {
            if (_typeof(sourceProperty) == _typeof(targetProperty)) continue;
            copyConstructorProperties(sourceProperty, targetProperty);
          }
          if (options.sham || targetProperty && targetProperty.sham) {
            createNonEnumerableProperty(sourceProperty, "sham", true);
          }
          defineBuiltIn(target, key, sourceProperty, options);
        }
      };
    }
  });

  // node_modules/core-js/internals/correct-prototype-getter.js
  var require_correct_prototype_getter = __commonJS({
    "node_modules/core-js/internals/correct-prototype-getter.js": function node_modules_coreJs_internals_correctPrototypeGetterJs(exports, module) {
      "use strict";

      var fails = require_fails();
      module.exports = !fails(function () {
        function F() {}
        F.prototype.constructor = null;
        return Object.getPrototypeOf(new F()) !== F.prototype;
      });
    }
  });

  // node_modules/core-js/internals/object-get-prototype-of.js
  var require_object_get_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-get-prototype-of.js": function node_modules_coreJs_internals_objectGetPrototypeOfJs(exports, module) {
      "use strict";

      var hasOwn = require_has_own_property();
      var isCallable = require_is_callable();
      var toObject = require_to_object();
      var sharedKey = require_shared_key();
      var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
      var IE_PROTO = sharedKey("IE_PROTO");
      var $Object = Object;
      var ObjectPrototype = $Object.prototype;
      module.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function (O) {
        var object = toObject(O);
        if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
        var constructor = object.constructor;
        if (isCallable(constructor) && object instanceof constructor) {
          return constructor.prototype;
        }
        return object instanceof $Object ? ObjectPrototype : null;
      };
    }
  });

  // node_modules/core-js/internals/iterators-core.js
  var require_iterators_core = __commonJS({
    "node_modules/core-js/internals/iterators-core.js": function node_modules_coreJs_internals_iteratorsCoreJs(exports, module) {
      "use strict";

      var fails = require_fails();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var create = require_object_create();
      var getPrototypeOf = require_object_get_prototype_of();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var IS_PURE = require_is_pure();
      var ITERATOR = wellKnownSymbol("iterator");
      var BUGGY_SAFARI_ITERATORS = false;
      var IteratorPrototype;
      var PrototypeOfArrayIteratorPrototype;
      var arrayIterator;
      if ([].keys) {
        arrayIterator = [].keys();
        if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;else {
          PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
          if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
        }
      }
      var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function () {
        var test = {};
        return IteratorPrototype[ITERATOR].call(test) !== test;
      });
      if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);
      if (!isCallable(IteratorPrototype[ITERATOR])) {
        defineBuiltIn(IteratorPrototype, ITERATOR, function () {
          return this;
        });
      }
      module.exports = {
        IteratorPrototype: IteratorPrototype,
        BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
      };
    }
  });

  // node_modules/core-js/internals/set-to-string-tag.js
  var require_set_to_string_tag = __commonJS({
    "node_modules/core-js/internals/set-to-string-tag.js": function node_modules_coreJs_internals_setToStringTagJs(exports, module) {
      "use strict";

      var defineProperty = require_object_define_property().f;
      var hasOwn = require_has_own_property();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      module.exports = function (target, TAG, STATIC) {
        if (target && !STATIC) target = target.prototype;
        if (target && !hasOwn(target, TO_STRING_TAG)) {
          defineProperty(target, TO_STRING_TAG, {
            configurable: true,
            value: TAG
          });
        }
      };
    }
  });

  // node_modules/core-js/internals/iterator-create-constructor.js
  var require_iterator_create_constructor = __commonJS({
    "node_modules/core-js/internals/iterator-create-constructor.js": function node_modules_coreJs_internals_iteratorCreateConstructorJs(exports, module) {
      "use strict";

      var IteratorPrototype = require_iterators_core().IteratorPrototype;
      var create = require_object_create();
      var createPropertyDescriptor = require_create_property_descriptor();
      var setToStringTag = require_set_to_string_tag();
      var Iterators = require_iterators();
      var returnThis = function returnThis() {
        return this;
      };
      module.exports = function (IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
        var TO_STRING_TAG = NAME + " Iterator";
        IteratorConstructor.prototype = create(IteratorPrototype, {
          next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next)
        });
        setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
        Iterators[TO_STRING_TAG] = returnThis;
        return IteratorConstructor;
      };
    }
  });

  // node_modules/core-js/internals/function-uncurry-this-accessor.js
  var require_function_uncurry_this_accessor = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-accessor.js": function node_modules_coreJs_internals_functionUncurryThisAccessorJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      module.exports = function (object, key, method) {
        try {
          return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
        } catch (error) {}
      };
    }
  });

  // node_modules/core-js/internals/is-possible-prototype.js
  var require_is_possible_prototype = __commonJS({
    "node_modules/core-js/internals/is-possible-prototype.js": function node_modules_coreJs_internals_isPossiblePrototypeJs(exports, module) {
      "use strict";

      var isObject = require_is_object();
      module.exports = function (argument) {
        return isObject(argument) || argument === null;
      };
    }
  });

  // node_modules/core-js/internals/a-possible-prototype.js
  var require_a_possible_prototype = __commonJS({
    "node_modules/core-js/internals/a-possible-prototype.js": function node_modules_coreJs_internals_aPossiblePrototypeJs(exports, module) {
      "use strict";

      var isPossiblePrototype = require_is_possible_prototype();
      var $String = String;
      var $TypeError = TypeError;
      module.exports = function (argument) {
        if (isPossiblePrototype(argument)) return argument;
        throw new $TypeError("Can't set " + $String(argument) + " as a prototype");
      };
    }
  });

  // node_modules/core-js/internals/object-set-prototype-of.js
  var require_object_set_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-set-prototype-of.js": function node_modules_coreJs_internals_objectSetPrototypeOfJs(exports, module) {
      "use strict";

      var uncurryThisAccessor = require_function_uncurry_this_accessor();
      var isObject = require_is_object();
      var requireObjectCoercible = require_require_object_coercible();
      var aPossiblePrototype = require_a_possible_prototype();
      module.exports = Object.setPrototypeOf || ("__proto__" in {} ? function () {
        var CORRECT_SETTER = false;
        var test = {};
        var setter;
        try {
          setter = uncurryThisAccessor(Object.prototype, "__proto__", "set");
          setter(test, []);
          CORRECT_SETTER = test instanceof Array;
        } catch (error) {}
        return function setPrototypeOf(O, proto) {
          requireObjectCoercible(O);
          aPossiblePrototype(proto);
          if (!isObject(O)) return O;
          if (CORRECT_SETTER) setter(O, proto);else O.__proto__ = proto;
          return O;
        };
      }() : void 0);
    }
  });

  // node_modules/core-js/internals/iterator-define.js
  var require_iterator_define = __commonJS({
    "node_modules/core-js/internals/iterator-define.js": function node_modules_coreJs_internals_iteratorDefineJs(exports, module) {
      "use strict";

      var $ = require_export();
      var call = require_function_call();
      var IS_PURE = require_is_pure();
      var FunctionName = require_function_name();
      var isCallable = require_is_callable();
      var createIteratorConstructor = require_iterator_create_constructor();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var setToStringTag = require_set_to_string_tag();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var IteratorsCore = require_iterators_core();
      var PROPER_FUNCTION_NAME = FunctionName.PROPER;
      var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
      var IteratorPrototype = IteratorsCore.IteratorPrototype;
      var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
      var ITERATOR = wellKnownSymbol("iterator");
      var KEYS = "keys";
      var VALUES = "values";
      var ENTRIES = "entries";
      var returnThis = function returnThis() {
        return this;
      };
      module.exports = function (Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
        createIteratorConstructor(IteratorConstructor, NAME, next);
        var getIterationMethod = function getIterationMethod(KIND) {
          if (KIND === DEFAULT && defaultIterator) return defaultIterator;
          if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];
          switch (KIND) {
            case KEYS:
              return function keys() {
                return new IteratorConstructor(this, KIND);
              };
            case VALUES:
              return function values() {
                return new IteratorConstructor(this, KIND);
              };
            case ENTRIES:
              return function entries() {
                return new IteratorConstructor(this, KIND);
              };
          }
          return function () {
            return new IteratorConstructor(this);
          };
        };
        var TO_STRING_TAG = NAME + " Iterator";
        var INCORRECT_VALUES_NAME = false;
        var IterablePrototype = Iterable.prototype;
        var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype["@@iterator"] || DEFAULT && IterablePrototype[DEFAULT];
        var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
        var anyNativeIterator = NAME === "Array" ? IterablePrototype.entries || nativeIterator : nativeIterator;
        var CurrentIteratorPrototype, methods, KEY;
        if (anyNativeIterator) {
          CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
          if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
            if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
              if (setPrototypeOf) {
                setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
              } else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
                defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
              }
            }
            setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
            if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
          }
        }
        if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
          if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
            createNonEnumerableProperty(IterablePrototype, "name", VALUES);
          } else {
            INCORRECT_VALUES_NAME = true;
            defaultIterator = function values() {
              return call(nativeIterator, this);
            };
          }
        }
        if (DEFAULT) {
          methods = {
            values: getIterationMethod(VALUES),
            keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
            entries: getIterationMethod(ENTRIES)
          };
          if (FORCED) for (KEY in methods) {
            if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
              defineBuiltIn(IterablePrototype, KEY, methods[KEY]);
            }
          } else $({
            target: NAME,
            proto: true,
            forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME
          }, methods);
        }
        if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
          defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, {
            name: DEFAULT
          });
        }
        Iterators[NAME] = defaultIterator;
        return methods;
      };
    }
  });

  // node_modules/core-js/internals/create-iter-result-object.js
  var require_create_iter_result_object = __commonJS({
    "node_modules/core-js/internals/create-iter-result-object.js": function node_modules_coreJs_internals_createIterResultObjectJs(exports, module) {
      "use strict";

      module.exports = function (value, done) {
        return {
          value: value,
          done: done
        };
      };
    }
  });

  // node_modules/core-js/modules/es.array.iterator.js
  var require_es_array_iterator = __commonJS({
    "node_modules/core-js/modules/es.array.iterator.js": function node_modules_coreJs_modules_esArrayIteratorJs(exports, module) {
      "use strict";

      var toIndexedObject = require_to_indexed_object();
      var addToUnscopables = require_add_to_unscopables();
      var Iterators = require_iterators();
      var InternalStateModule = require_internal_state();
      var defineProperty = require_object_define_property().f;
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var IS_PURE = require_is_pure();
      var DESCRIPTORS = require_descriptors();
      var ARRAY_ITERATOR = "Array Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);
      module.exports = defineIterator(Array, "Array", function (iterated, kind) {
        setInternalState(this, {
          type: ARRAY_ITERATOR,
          target: toIndexedObject(iterated),
          // target
          index: 0,
          // next index
          kind: kind
          // kind
        });
      }, function () {
        var state = getInternalState(this);
        var target = state.target;
        var index = state.index++;
        if (!target || index >= target.length) {
          state.target = null;
          return createIterResultObject(void 0, true);
        }
        switch (state.kind) {
          case "keys":
            return createIterResultObject(index, false);
          case "values":
            return createIterResultObject(target[index], false);
        }
        return createIterResultObject([index, target[index]], false);
      }, "values");
      var values = Iterators.Arguments = Iterators.Array;
      addToUnscopables("keys");
      addToUnscopables("values");
      addToUnscopables("entries");
      if (!IS_PURE && DESCRIPTORS && values.name !== "values") try {
        defineProperty(values, "name", {
          value: "values"
        });
      } catch (error) {}
    }
  });

  // node_modules/core-js/internals/array-slice.js
  var require_array_slice = __commonJS({
    "node_modules/core-js/internals/array-slice.js": function node_modules_coreJs_internals_arraySliceJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis([].slice);
    }
  });

  // node_modules/core-js/internals/object-get-own-property-names-external.js
  var require_object_get_own_property_names_external = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names-external.js": function node_modules_coreJs_internals_objectGetOwnPropertyNamesExternalJs(exports, module) {
      "use strict";

      var classof = require_classof_raw();
      var toIndexedObject = require_to_indexed_object();
      var $getOwnPropertyNames = require_object_get_own_property_names().f;
      var arraySlice = require_array_slice();
      var windowNames = (typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
      var getWindowNames = function getWindowNames(it) {
        try {
          return $getOwnPropertyNames(it);
        } catch (error) {
          return arraySlice(windowNames);
        }
      };
      module.exports.f = function getOwnPropertyNames(it) {
        return windowNames && classof(it) === "Window" ? getWindowNames(it) : $getOwnPropertyNames(toIndexedObject(it));
      };
    }
  });

  // node_modules/core-js/internals/array-buffer-non-extensible.js
  var require_array_buffer_non_extensible = __commonJS({
    "node_modules/core-js/internals/array-buffer-non-extensible.js": function node_modules_coreJs_internals_arrayBufferNonExtensibleJs(exports, module) {
      "use strict";

      var fails = require_fails();
      module.exports = fails(function () {
        if (typeof ArrayBuffer == "function") {
          var buffer = new ArrayBuffer(8);
          if (Object.isExtensible(buffer)) Object.defineProperty(buffer, "a", {
            value: 8
          });
        }
      });
    }
  });

  // node_modules/core-js/internals/object-is-extensible.js
  var require_object_is_extensible = __commonJS({
    "node_modules/core-js/internals/object-is-extensible.js": function node_modules_coreJs_internals_objectIsExtensibleJs(exports, module) {
      "use strict";

      var fails = require_fails();
      var isObject = require_is_object();
      var classof = require_classof_raw();
      var ARRAY_BUFFER_NON_EXTENSIBLE = require_array_buffer_non_extensible();
      var $isExtensible = Object.isExtensible;
      var FAILS_ON_PRIMITIVES = fails(function () {
        $isExtensible(1);
      });
      module.exports = FAILS_ON_PRIMITIVES || ARRAY_BUFFER_NON_EXTENSIBLE ? function isExtensible(it) {
        if (!isObject(it)) return false;
        if (ARRAY_BUFFER_NON_EXTENSIBLE && classof(it) === "ArrayBuffer") return false;
        return $isExtensible ? $isExtensible(it) : true;
      } : $isExtensible;
    }
  });

  // node_modules/core-js/internals/freezing.js
  var require_freezing = __commonJS({
    "node_modules/core-js/internals/freezing.js": function node_modules_coreJs_internals_freezingJs(exports, module) {
      "use strict";

      var fails = require_fails();
      module.exports = !fails(function () {
        return Object.isExtensible(Object.preventExtensions({}));
      });
    }
  });

  // node_modules/core-js/internals/internal-metadata.js
  var require_internal_metadata = __commonJS({
    "node_modules/core-js/internals/internal-metadata.js": function node_modules_coreJs_internals_internalMetadataJs(exports, module) {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var hiddenKeys = require_hidden_keys();
      var isObject = require_is_object();
      var hasOwn = require_has_own_property();
      var defineProperty = require_object_define_property().f;
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertyNamesExternalModule = require_object_get_own_property_names_external();
      var isExtensible = require_object_is_extensible();
      var uid = require_uid();
      var FREEZING = require_freezing();
      var REQUIRED = false;
      var METADATA = uid("meta");
      var id = 0;
      var setMetadata = function setMetadata(it) {
        defineProperty(it, METADATA, {
          value: {
            objectID: "O" + id++,
            // object ID
            weakData: {}
            // weak collections IDs
          }
        });
      };
      var fastKey = function fastKey(it, create) {
        if (!isObject(it)) return _typeof(it) == "symbol" ? it : (typeof it == "string" ? "S" : "P") + it;
        if (!hasOwn(it, METADATA)) {
          if (!isExtensible(it)) return "F";
          if (!create) return "E";
          setMetadata(it);
        }
        return it[METADATA].objectID;
      };
      var getWeakData = function getWeakData(it, create) {
        if (!hasOwn(it, METADATA)) {
          if (!isExtensible(it)) return true;
          if (!create) return false;
          setMetadata(it);
        }
        return it[METADATA].weakData;
      };
      var onFreeze = function onFreeze(it) {
        if (FREEZING && REQUIRED && isExtensible(it) && !hasOwn(it, METADATA)) setMetadata(it);
        return it;
      };
      var enable = function enable() {
        meta.enable = function () {};
        REQUIRED = true;
        var getOwnPropertyNames = getOwnPropertyNamesModule.f;
        var splice = uncurryThis([].splice);
        var test = {};
        test[METADATA] = 1;
        if (getOwnPropertyNames(test).length) {
          getOwnPropertyNamesModule.f = function (it) {
            var result = getOwnPropertyNames(it);
            for (var i = 0, length = result.length; i < length; i++) {
              if (result[i] === METADATA) {
                splice(result, i, 1);
                break;
              }
            }
            return result;
          };
          $({
            target: "Object",
            stat: true,
            forced: true
          }, {
            getOwnPropertyNames: getOwnPropertyNamesExternalModule.f
          });
        }
      };
      var meta = module.exports = {
        enable: enable,
        fastKey: fastKey,
        getWeakData: getWeakData,
        onFreeze: onFreeze
      };
      hiddenKeys[METADATA] = true;
    }
  });

  // node_modules/core-js/internals/function-uncurry-this-clause.js
  var require_function_uncurry_this_clause = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-clause.js": function node_modules_coreJs_internals_functionUncurryThisClauseJs(exports, module) {
      "use strict";

      var classofRaw = require_classof_raw();
      var uncurryThis = require_function_uncurry_this();
      module.exports = function (fn) {
        if (classofRaw(fn) === "Function") return uncurryThis(fn);
      };
    }
  });

  // node_modules/core-js/internals/function-bind-context.js
  var require_function_bind_context = __commonJS({
    "node_modules/core-js/internals/function-bind-context.js": function node_modules_coreJs_internals_functionBindContextJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this_clause();
      var aCallable = require_a_callable();
      var NATIVE_BIND = require_function_bind_native();
      var bind = uncurryThis(uncurryThis.bind);
      module.exports = function (fn, that) {
        aCallable(fn);
        return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function () {
          return fn.apply(that, arguments);
        };
      };
    }
  });

  // node_modules/core-js/internals/is-array-iterator-method.js
  var require_is_array_iterator_method = __commonJS({
    "node_modules/core-js/internals/is-array-iterator-method.js": function node_modules_coreJs_internals_isArrayIteratorMethodJs(exports, module) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module.exports = function (it) {
        return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
      };
    }
  });

  // node_modules/core-js/internals/get-iterator-method-internal.js
  var require_get_iterator_method_internal = __commonJS({
    "node_modules/core-js/internals/get-iterator-method-internal.js": function node_modules_coreJs_internals_getIteratorMethodInternalJs(exports, module) {
      "use strict";

      var classof = require_classof_raw();
      var isNullOrUndefined = require_is_null_or_undefined();
      var getMethod = require_get_method();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module.exports = function (it) {
        if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR) || getMethod(it, "@@iterator") || (classof(it) === "Arguments" ? ArrayPrototype[ITERATOR] : void 0);
      };
    }
  });

  // node_modules/core-js/internals/get-iterator-internal.js
  var require_get_iterator_internal = __commonJS({
    "node_modules/core-js/internals/get-iterator-internal.js": function node_modules_coreJs_internals_getIteratorInternalJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var isCallable = require_is_callable();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var getIteratorMethod = require_get_iterator_method_internal();
      var $TypeError = TypeError;
      module.exports = function (argument, usingIterator) {
        var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
        if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
        throw new $TypeError(tryToString(argument) + " is not iterable");
      };
    }
  });

  // node_modules/core-js/internals/iterator-close.js
  var require_iterator_close = __commonJS({
    "node_modules/core-js/internals/iterator-close.js": function node_modules_coreJs_internals_iteratorCloseJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var anObject = require_an_object();
      var getMethod = require_get_method();
      module.exports = function (iterator, kind, value) {
        var innerResult, innerError;
        anObject(iterator);
        try {
          innerResult = getMethod(iterator, "return");
          if (!innerResult) {
            if (kind === "throw") throw value;
            return value;
          }
          innerResult = call(innerResult, iterator);
        } catch (error) {
          innerError = true;
          innerResult = error;
        }
        if (kind === "throw") throw value;
        if (innerError) throw innerResult;
        anObject(innerResult);
        return value;
      };
    }
  });

  // node_modules/core-js/internals/iterate.js
  var require_iterate = __commonJS({
    "node_modules/core-js/internals/iterate.js": function node_modules_coreJs_internals_iterateJs(exports, module) {
      "use strict";

      var bind = require_function_bind_context();
      var call = require_function_call();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var lengthOfArrayLike = require_length_of_array_like();
      var isPrototypeOf = require_object_is_prototype_of();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var $TypeError = TypeError;
      var Result = function Result(stopped, result) {
        this.stopped = stopped;
        this.result = result;
      };
      var ResultPrototype = Result.prototype;
      module.exports = function (iterable, unboundFunction, options) {
        var that = options && options.that;
        var AS_ENTRIES = !!(options && options.AS_ENTRIES);
        var IS_RECORD = !!(options && options.IS_RECORD);
        var IS_ITERATOR = !!(options && options.IS_ITERATOR);
        var INTERRUPTED = !!(options && options.INTERRUPTED);
        var fn = bind(unboundFunction, that);
        var iterator, iterFn, index, length, result, next, step;
        var stop = function stop(condition) {
          var $iterator = iterator;
          iterator = void 0;
          if ($iterator) iteratorClose($iterator, "normal");
          return new Result(true, condition);
        };
        var callFn = function callFn(value2) {
          if (AS_ENTRIES) {
            anObject(value2);
            return INTERRUPTED ? fn(value2[0], value2[1], stop) : fn(value2[0], value2[1]);
          }
          return INTERRUPTED ? fn(value2, stop) : fn(value2);
        };
        if (IS_RECORD) {
          iterator = iterable.iterator;
        } else if (IS_ITERATOR) {
          iterator = iterable;
        } else {
          iterFn = getIteratorMethod(iterable);
          if (!iterFn) throw new $TypeError(tryToString(iterable) + " is not iterable");
          if (isArrayIteratorMethod(iterFn)) {
            for (index = 0, length = lengthOfArrayLike(iterable); length > index; index++) {
              result = callFn(iterable[index]);
              if (result && isPrototypeOf(ResultPrototype, result)) return result;
            }
            return new Result(false);
          }
          iterator = getIterator(iterable, iterFn);
        }
        next = IS_RECORD ? iterable.next : iterator.next;
        while (!(step = call(next, iterator)).done) {
          var value = step.value;
          try {
            result = callFn(value);
          } catch (error) {
            if (iterator) iteratorClose(iterator, "throw", error);else throw error;
          }
          if (_typeof(result) == "object" && result && isPrototypeOf(ResultPrototype, result)) return result;
        }
        return new Result(false);
      };
    }
  });

  // node_modules/core-js/internals/an-instance.js
  var require_an_instance = __commonJS({
    "node_modules/core-js/internals/an-instance.js": function node_modules_coreJs_internals_anInstanceJs(exports, module) {
      "use strict";

      var isPrototypeOf = require_object_is_prototype_of();
      var $TypeError = TypeError;
      module.exports = function (it, Prototype) {
        if (isPrototypeOf(Prototype, it)) return it;
        throw new $TypeError("Incorrect invocation");
      };
    }
  });

  // node_modules/core-js/internals/check-correctness-of-iteration.js
  var require_check_correctness_of_iteration = __commonJS({
    "node_modules/core-js/internals/check-correctness-of-iteration.js": function node_modules_coreJs_internals_checkCorrectnessOfIterationJs(exports, module) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var SAFE_CLOSING = false;
      try {
        called = 0;
        iteratorWithReturn = {
          next: function next() {
            return {
              done: !!called++
            };
          },
          "return": function _return() {
            SAFE_CLOSING = true;
          }
        };
        iteratorWithReturn[ITERATOR] = function () {
          return this;
        };
        Array.from(iteratorWithReturn, function () {
          throw 2;
        });
      } catch (error) {}
      var called;
      var iteratorWithReturn;
      module.exports = function (exec, SKIP_CLOSING) {
        try {
          if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
        } catch (error) {
          return false;
        }
        var ITERATION_SUPPORT = false;
        try {
          var object = {};
          object[ITERATOR] = function () {
            return {
              next: function next() {
                return {
                  done: ITERATION_SUPPORT = true
                };
              }
            };
          };
          exec(object);
        } catch (error) {}
        return ITERATION_SUPPORT;
      };
    }
  });

  // node_modules/core-js/internals/inherit-if-required.js
  var require_inherit_if_required = __commonJS({
    "node_modules/core-js/internals/inherit-if-required.js": function node_modules_coreJs_internals_inheritIfRequiredJs(exports, module) {
      "use strict";

      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var setPrototypeOf = require_object_set_prototype_of();
      module.exports = function ($this, dummy, Wrapper) {
        var NewTarget, NewTargetPrototype;
        if (
        // it can work only with native `setPrototypeOf`
        setPrototypeOf &&
        // we haven't completely correct pre-ES6 way for getting `new.target`, so use this
        isCallable(NewTarget = dummy.constructor) && NewTarget !== Wrapper && isObject(NewTargetPrototype = NewTarget.prototype) && NewTargetPrototype !== Wrapper.prototype) setPrototypeOf($this, NewTargetPrototype);
        return $this;
      };
    }
  });

  // node_modules/core-js/internals/collection.js
  var require_collection = __commonJS({
    "node_modules/core-js/internals/collection.js": function node_modules_coreJs_internals_collectionJs(exports, module) {
      "use strict";

      var $ = require_export();
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      var isForced = require_is_forced();
      var defineBuiltIn = require_define_built_in();
      var InternalMetadataModule = require_internal_metadata();
      var iterate = require_iterate();
      var anInstance = require_an_instance();
      var isCallable = require_is_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      var isObject = require_is_object();
      var fails = require_fails();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var setToStringTag = require_set_to_string_tag();
      var inheritIfRequired = require_inherit_if_required();
      module.exports = function (CONSTRUCTOR_NAME, wrapper, common) {
        var IS_MAP = CONSTRUCTOR_NAME.indexOf("Map") !== -1;
        var IS_WEAK = CONSTRUCTOR_NAME.indexOf("Weak") !== -1;
        var ADDER = IS_MAP ? "set" : "add";
        var NativeConstructor = globalThis2[CONSTRUCTOR_NAME];
        var NativePrototype = NativeConstructor && NativeConstructor.prototype;
        var Constructor = NativeConstructor;
        var exported = {};
        var fixMethod = function fixMethod(KEY) {
          var uncurriedNativeMethod = uncurryThis(NativePrototype[KEY]);
          defineBuiltIn(NativePrototype, KEY, KEY === "add" ? function add(value) {
            uncurriedNativeMethod(this, value === 0 ? 0 : value);
            return this;
          } : KEY === "delete" ? function (key) {
            return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
          } : KEY === "get" ? function get(key) {
            return IS_WEAK && !isObject(key) ? void 0 : uncurriedNativeMethod(this, key === 0 ? 0 : key);
          } : KEY === "has" ? function has(key) {
            return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
          } : function set(key, value) {
            uncurriedNativeMethod(this, key === 0 ? 0 : key, value);
            return this;
          });
        };
        var REPLACE = isForced(CONSTRUCTOR_NAME, !isCallable(NativeConstructor) || !(IS_WEAK || NativePrototype.forEach && !fails(function () {
          new NativeConstructor().entries().next();
        })));
        if (REPLACE) {
          Constructor = common.getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER);
          InternalMetadataModule.enable();
        } else if (isForced(CONSTRUCTOR_NAME, true)) {
          var instance = new Constructor();
          var HASNT_CHAINING = instance[ADDER](IS_WEAK ? {} : -0, 1) !== instance;
          var THROWS_ON_PRIMITIVES = fails(function () {
            instance.has(1);
          });
          var ACCEPT_ITERABLES = checkCorrectnessOfIteration(function (iterable) {
            new NativeConstructor(iterable);
          });
          var BUGGY_ZERO = !IS_WEAK && fails(function () {
            var $instance = new NativeConstructor();
            var index = 5;
            while (index--) $instance[ADDER](index, index);
            return !$instance.has(-0);
          });
          if (!ACCEPT_ITERABLES) {
            Constructor = wrapper(function (dummy, iterable) {
              anInstance(dummy, NativePrototype);
              var that = inheritIfRequired(new NativeConstructor(), dummy, Constructor);
              if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
                that: that,
                AS_ENTRIES: IS_MAP
              });
              return that;
            });
            Constructor.prototype = NativePrototype;
            NativePrototype.constructor = Constructor;
          }
          if (THROWS_ON_PRIMITIVES || BUGGY_ZERO) {
            fixMethod("delete");
            fixMethod("has");
            IS_MAP && fixMethod("get");
          }
          if (BUGGY_ZERO || HASNT_CHAINING) fixMethod(ADDER);
          if (IS_WEAK && NativePrototype.clear) delete NativePrototype.clear;
        }
        exported[CONSTRUCTOR_NAME] = Constructor;
        $({
          global: true,
          constructor: true,
          forced: Constructor !== NativeConstructor
        }, exported);
        setToStringTag(Constructor, CONSTRUCTOR_NAME);
        if (!IS_WEAK) common.setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP);
        return Constructor;
      };
    }
  });

  // node_modules/core-js/internals/define-built-in-accessor.js
  var require_define_built_in_accessor = __commonJS({
    "node_modules/core-js/internals/define-built-in-accessor.js": function node_modules_coreJs_internals_defineBuiltInAccessorJs(exports, module) {
      "use strict";

      var makeBuiltIn = require_make_built_in();
      var defineProperty = require_object_define_property();
      module.exports = function (target, name, descriptor) {
        if (descriptor.get) makeBuiltIn(descriptor.get, name, {
          getter: true
        });
        if (descriptor.set) makeBuiltIn(descriptor.set, name, {
          setter: true
        });
        return defineProperty.f(target, name, descriptor);
      };
    }
  });

  // node_modules/core-js/internals/define-built-ins.js
  var require_define_built_ins = __commonJS({
    "node_modules/core-js/internals/define-built-ins.js": function node_modules_coreJs_internals_defineBuiltInsJs(exports, module) {
      "use strict";

      var defineBuiltIn = require_define_built_in();
      module.exports = function (target, src, options) {
        for (var key in src) defineBuiltIn(target, key, src[key], options);
        return target;
      };
    }
  });

  // node_modules/core-js/internals/set-species.js
  var require_set_species = __commonJS({
    "node_modules/core-js/internals/set-species.js": function node_modules_coreJs_internals_setSpeciesJs(exports, module) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var wellKnownSymbol = require_well_known_symbol();
      var DESCRIPTORS = require_descriptors();
      var SPECIES = wellKnownSymbol("species");
      module.exports = function (CONSTRUCTOR_NAME) {
        var Constructor = getBuiltIn(CONSTRUCTOR_NAME);
        if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
          defineBuiltInAccessor(Constructor, SPECIES, {
            configurable: true,
            get: function get() {
              return this;
            }
          });
        }
      };
    }
  });

  // node_modules/core-js/internals/collection-strong.js
  var require_collection_strong = __commonJS({
    "node_modules/core-js/internals/collection-strong.js": function node_modules_coreJs_internals_collectionStrongJs(exports, module) {
      "use strict";

      var create = require_object_create();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var defineBuiltIns = require_define_built_ins();
      var bind = require_function_bind_context();
      var anInstance = require_an_instance();
      var isNullOrUndefined = require_is_null_or_undefined();
      var iterate = require_iterate();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var setSpecies = require_set_species();
      var DESCRIPTORS = require_descriptors();
      var fastKey = require_internal_metadata().fastKey;
      var InternalStateModule = require_internal_state();
      var setInternalState = InternalStateModule.set;
      var internalStateGetterFor = InternalStateModule.getterFor;
      module.exports = {
        getConstructor: function getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
          var Constructor = wrapper(function (that, iterable) {
            anInstance(that, Prototype);
            setInternalState(that, {
              type: CONSTRUCTOR_NAME,
              index: create(null),
              first: null,
              last: null,
              size: 0
            });
            if (!DESCRIPTORS) that.size = 0;
            if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
              that: that,
              AS_ENTRIES: IS_MAP
            });
          });
          var Prototype = Constructor.prototype;
          var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var define = function define(that, key, value) {
            var state = getInternalState(that);
            var entry = getEntry(that, key);
            var previous, index;
            if (entry) {
              entry.value = value;
            } else {
              state.last = entry = {
                index: index = fastKey(key, true),
                key: key,
                value: value,
                previous: previous = state.last,
                next: null,
                removed: false
              };
              if (!state.first) state.first = entry;
              if (previous) previous.next = entry;
              if (DESCRIPTORS) state.size++;else that.size++;
              if (index !== "F") state.index[index] = entry;
            }
            return that;
          };
          var getEntry = function getEntry(that, key) {
            var state = getInternalState(that);
            var index = fastKey(key);
            var entry;
            if (index !== "F") return state.index[index];
            for (entry = state.first; entry; entry = entry.next) {
              if (entry.key === key) return entry;
            }
          };
          defineBuiltIns(Prototype, {
            // `{ Map, Set }.prototype.clear()` methods
            // https://tc39.es/ecma262/#sec-map.prototype.clear
            // https://tc39.es/ecma262/#sec-set.prototype.clear
            clear: function clear() {
              var that = this;
              var state = getInternalState(that);
              var entry = state.first;
              while (entry) {
                entry.removed = true;
                if (entry.previous) entry.previous = entry.previous.next = null;
                entry = entry.next;
              }
              state.first = state.last = null;
              state.index = create(null);
              if (DESCRIPTORS) state.size = 0;else that.size = 0;
            },
            // `{ Map, Set }.prototype.delete(key)` methods
            // https://tc39.es/ecma262/#sec-map.prototype.delete
            // https://tc39.es/ecma262/#sec-set.prototype.delete
            "delete": function _delete(key) {
              var that = this;
              var state = getInternalState(that);
              var entry = getEntry(that, key);
              if (entry) {
                var next = entry.next;
                var prev = entry.previous;
                delete state.index[entry.index];
                entry.removed = true;
                if (prev) prev.next = next;
                if (next) next.previous = prev;
                if (state.first === entry) state.first = next;
                if (state.last === entry) state.last = prev;
                if (DESCRIPTORS) state.size--;else that.size--;
              }
              return !!entry;
            },
            // `{ Map, Set }.prototype.forEach(callbackfn, thisArg = undefined)` methods
            // https://tc39.es/ecma262/#sec-map.prototype.foreach
            // https://tc39.es/ecma262/#sec-set.prototype.foreach
            forEach: function forEach(callbackfn) {
              var state = getInternalState(this);
              var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : void 0);
              var entry;
              while (entry = entry ? entry.next : state.first) {
                boundFunction(entry.value, entry.key, this);
                while (entry && entry.removed) entry = entry.previous;
              }
            },
            // `{ Map, Set}.prototype.has(key)` methods
            // https://tc39.es/ecma262/#sec-map.prototype.has
            // https://tc39.es/ecma262/#sec-set.prototype.has
            has: function has(key) {
              return !!getEntry(this, key);
            }
          });
          defineBuiltIns(Prototype, IS_MAP ? {
            // `Map.prototype.get(key)` method
            // https://tc39.es/ecma262/#sec-map.prototype.get
            get: function get(key) {
              var entry = getEntry(this, key);
              return entry && entry.value;
            },
            // `Map.prototype.set(key, value)` method
            // https://tc39.es/ecma262/#sec-map.prototype.set
            set: function set(key, value) {
              return define(this, key === 0 ? 0 : key, value);
            }
          } : {
            // `Set.prototype.add(value)` method
            // https://tc39.es/ecma262/#sec-set.prototype.add
            add: function add(value) {
              return define(this, value = value === 0 ? 0 : value, value);
            }
          });
          if (DESCRIPTORS) defineBuiltInAccessor(Prototype, "size", {
            configurable: true,
            get: function get() {
              return getInternalState(this).size;
            }
          });
          return Constructor;
        },
        setStrong: function setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP) {
          var ITERATOR_NAME = CONSTRUCTOR_NAME + " Iterator";
          var getInternalCollectionState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var getInternalIteratorState = internalStateGetterFor(ITERATOR_NAME);
          defineIterator(Constructor, CONSTRUCTOR_NAME, function (iterated, kind) {
            setInternalState(this, {
              type: ITERATOR_NAME,
              target: iterated,
              state: getInternalCollectionState(iterated),
              kind: kind,
              last: null
            });
          }, function () {
            var state = getInternalIteratorState(this);
            var kind = state.kind;
            var entry = state.last;
            while (entry && entry.removed) entry = entry.previous;
            if (!state.target || !(state.last = entry = entry ? entry.next : state.state.first)) {
              state.target = null;
              return createIterResultObject(void 0, true);
            }
            if (kind === "keys") return createIterResultObject(entry.key, false);
            if (kind === "values") return createIterResultObject(entry.value, false);
            return createIterResultObject([entry.key, entry.value], false);
          }, IS_MAP ? "entries" : "values", !IS_MAP, true);
          setSpecies(CONSTRUCTOR_NAME);
        }
      };
    }
  });

  // node_modules/core-js/modules/es.map.constructor.js
  var require_es_map_constructor = __commonJS({
    "node_modules/core-js/modules/es.map.constructor.js": function node_modules_coreJs_modules_esMapConstructorJs() {
      "use strict";

      var collection = require_collection();
      var collectionStrong = require_collection_strong();
      collection("Map", function (init) {
        return function Map2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionStrong);
    }
  });

  // node_modules/core-js/modules/es.map.js
  var require_es_map = __commonJS({
    "node_modules/core-js/modules/es.map.js": function node_modules_coreJs_modules_esMapJs() {
      "use strict";

      require_es_map_constructor();
    }
  });

  // node_modules/core-js/internals/does-not-exceed-safe-integer.js
  var require_does_not_exceed_safe_integer = __commonJS({
    "node_modules/core-js/internals/does-not-exceed-safe-integer.js": function node_modules_coreJs_internals_doesNotExceedSafeIntegerJs(exports, module) {
      "use strict";

      var $TypeError = TypeError;
      var MAX_SAFE_INTEGER = 9007199254740991;
      module.exports = function (it) {
        if (it > MAX_SAFE_INTEGER) throw new $TypeError("Maximum allowed index exceeded");
        return it;
      };
    }
  });

  // node_modules/core-js/internals/map-helpers.js
  var require_map_helpers = __commonJS({
    "node_modules/core-js/internals/map-helpers.js": function node_modules_coreJs_internals_mapHelpersJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var MapPrototype = Map.prototype;
      module.exports = {
        // eslint-disable-next-line es/no-map -- safe
        Map: Map,
        set: uncurryThis(MapPrototype.set),
        get: uncurryThis(MapPrototype.get),
        has: uncurryThis(MapPrototype.has),
        remove: uncurryThis(MapPrototype["delete"]),
        proto: MapPrototype
      };
    }
  });

  // node_modules/core-js/modules/es.map.group-by.js
  var require_es_map_group_by = __commonJS({
    "node_modules/core-js/modules/es.map.group-by.js": function node_modules_coreJs_modules_esMapGroupByJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      var requireObjectCoercible = require_require_object_coercible();
      var iterate = require_iterate();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var MapHelpers = require_map_helpers();
      var IS_PURE = require_is_pure();
      var fails = require_fails();
      var Map2 = MapHelpers.Map;
      var has = MapHelpers.has;
      var get = MapHelpers.get;
      var set = MapHelpers.set;
      var push = uncurryThis([].push);
      var DOES_NOT_WORK_WITH_PRIMITIVES = IS_PURE || fails(function () {
        return Map2.groupBy("ab", function (it) {
          return it;
        }).get("a").length !== 1;
      });
      $({
        target: "Map",
        stat: true,
        forced: IS_PURE || DOES_NOT_WORK_WITH_PRIMITIVES
      }, {
        groupBy: function groupBy(items, callbackfn) {
          requireObjectCoercible(items);
          aCallable(callbackfn);
          var map = new Map2();
          var k = 0;
          iterate(items, function (value) {
            doesNotExceedSafeInteger(k);
            var key = callbackfn(value, k++);
            if (!has(map, key)) set(map, key, [value]);else push(get(map, key), value);
          });
          return map;
        }
      });
    }
  });

  // node_modules/core-js/modules/es.map.get-or-insert.js
  var require_es_map_get_or_insert = __commonJS({
    "node_modules/core-js/modules/es.map.get-or-insert.js": function node_modules_coreJs_modules_esMapGetOrInsertJs() {
      "use strict";

      var $ = require_export();
      var MapHelpers = require_map_helpers();
      var IS_PURE = require_is_pure();
      var get = MapHelpers.get;
      var has = MapHelpers.has;
      var set = MapHelpers.set;
      $({
        target: "Map",
        proto: true,
        real: true,
        forced: IS_PURE
      }, {
        getOrInsert: function getOrInsert(key, value) {
          if (has(this, key)) return get(this, key);
          set(this, key, value);
          return value;
        }
      });
    }
  });

  // node_modules/core-js/modules/es.map.get-or-insert-computed.js
  var require_es_map_get_or_insert_computed = __commonJS({
    "node_modules/core-js/modules/es.map.get-or-insert-computed.js": function node_modules_coreJs_modules_esMapGetOrInsertComputedJs() {
      "use strict";

      var $ = require_export();
      var aCallable = require_a_callable();
      var MapHelpers = require_map_helpers();
      var IS_PURE = require_is_pure();
      var get = MapHelpers.get;
      var has = MapHelpers.has;
      var set = MapHelpers.set;
      $({
        target: "Map",
        proto: true,
        real: true,
        forced: IS_PURE
      }, {
        getOrInsertComputed: function getOrInsertComputed(key, callbackfn) {
          var hasKey = has(this, key);
          aCallable(callbackfn);
          if (hasKey) return get(this, key);
          if (key === 0 && 1 / key === -Infinity) key = 0;
          var value = callbackfn(key);
          set(this, key, value);
          return value;
        }
      });
    }
  });

  // node_modules/core-js/internals/to-string-tag-support.js
  var require_to_string_tag_support = __commonJS({
    "node_modules/core-js/internals/to-string-tag-support.js": function node_modules_coreJs_internals_toStringTagSupportJs(exports, module) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var test = {};
      test[TO_STRING_TAG] = "z";
      module.exports = String(test) === "[object z]";
    }
  });

  // node_modules/core-js/internals/classof.js
  var require_classof = __commonJS({
    "node_modules/core-js/internals/classof.js": function node_modules_coreJs_internals_classofJs(exports, module) {
      "use strict";

      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var isCallable = require_is_callable();
      var classofRaw = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var $Object = Object;
      var CORRECT_ARGUMENTS = classofRaw(/* @__PURE__ */function () {
        return arguments;
      }()) === "Arguments";
      var tryGet = function tryGet(it, key) {
        try {
          return it[key];
        } catch (error) {}
      };
      module.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function (it) {
        var O, tag, result;
        return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
      };
    }
  });

  // node_modules/core-js/internals/object-to-string.js
  var require_object_to_string = __commonJS({
    "node_modules/core-js/internals/object-to-string.js": function node_modules_coreJs_internals_objectToStringJs(exports, module) {
      "use strict";

      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var classof = require_classof();
      module.exports = TO_STRING_TAG_SUPPORT ? {}.toString : function toString() {
        return "[object " + classof(this) + "]";
      };
    }
  });

  // node_modules/core-js/modules/es.object.to-string.js
  var require_es_object_to_string = __commonJS({
    "node_modules/core-js/modules/es.object.to-string.js": function node_modules_coreJs_modules_esObjectToStringJs() {
      "use strict";

      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var defineBuiltIn = require_define_built_in();
      var toString = require_object_to_string();
      if (!TO_STRING_TAG_SUPPORT) {
        defineBuiltIn(Object.prototype, "toString", toString, {
          unsafe: true
        });
      }
    }
  });

  // node_modules/core-js/internals/to-string.js
  var require_to_string = __commonJS({
    "node_modules/core-js/internals/to-string.js": function node_modules_coreJs_internals_toStringJs(exports, module) {
      "use strict";

      var classof = require_classof();
      var $String = String;
      module.exports = function (argument) {
        if (classof(argument) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
        return $String(argument);
      };
    }
  });

  // node_modules/core-js/internals/string-multibyte.js
  var require_string_multibyte = __commonJS({
    "node_modules/core-js/internals/string-multibyte.js": function node_modules_coreJs_internals_stringMultibyteJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var charAt = uncurryThis("".charAt);
      var charCodeAt = uncurryThis("".charCodeAt);
      var stringSlice = uncurryThis("".slice);
      var createMethod = function createMethod(CONVERT_TO_STRING) {
        return function ($this, pos) {
          var S = toString(requireObjectCoercible($this));
          var position = toIntegerOrInfinity(pos);
          var size = S.length;
          var first, second;
          if (position < 0 || position >= size) return CONVERT_TO_STRING ? "" : void 0;
          first = charCodeAt(S, position);
          return first < 55296 || first > 56319 || position + 1 === size || (second = charCodeAt(S, position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ? charAt(S, position) : first : CONVERT_TO_STRING ? stringSlice(S, position, position + 2) : (first - 55296 << 10) + (second - 56320) + 65536;
        };
      };
      module.exports = {
        // `String.prototype.codePointAt` method
        // https://tc39.es/ecma262/#sec-string.prototype.codepointat
        codeAt: createMethod(false),
        // `String.prototype.at` method
        // https://github.com/mathiasbynens/String.prototype.at
        charAt: createMethod(true)
      };
    }
  });

  // node_modules/core-js/modules/es.string.iterator.js
  var require_es_string_iterator = __commonJS({
    "node_modules/core-js/modules/es.string.iterator.js": function node_modules_coreJs_modules_esStringIteratorJs() {
      "use strict";

      var charAt = require_string_multibyte().charAt;
      var toString = require_to_string();
      var InternalStateModule = require_internal_state();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var STRING_ITERATOR = "String Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);
      defineIterator(String, "String", function (iterated) {
        setInternalState(this, {
          type: STRING_ITERATOR,
          string: toString(iterated),
          index: 0
        });
      }, function next() {
        var state = getInternalState(this);
        var string = state.string;
        var index = state.index;
        var point;
        if (index >= string.length) return createIterResultObject(void 0, true);
        point = charAt(string, index);
        state.index += point.length;
        return createIterResultObject(point, false);
      });
    }
  });

  // node_modules/core-js/internals/path.js
  var require_path = __commonJS({
    "node_modules/core-js/internals/path.js": function node_modules_coreJs_internals_pathJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      module.exports = globalThis2;
    }
  });

  // node_modules/core-js/es/map/index.js
  var require_map = __commonJS({
    "node_modules/core-js/es/map/index.js": function node_modules_coreJs_es_map_indexJs(exports, module) {
      "use strict";

      require_es_array_iterator();
      require_es_map();
      require_es_map_group_by();
      require_es_map_get_or_insert();
      require_es_map_get_or_insert_computed();
      require_es_object_to_string();
      require_es_string_iterator();
      var path = require_path();
      module.exports = path.Map;
    }
  });

  // node_modules/core-js/internals/dom-iterables.js
  var require_dom_iterables = __commonJS({
    "node_modules/core-js/internals/dom-iterables.js": function node_modules_coreJs_internals_domIterablesJs(exports, module) {
      "use strict";

      module.exports = {
        CSSRuleList: 0,
        CSSStyleDeclaration: 0,
        CSSValueList: 0,
        ClientRectList: 0,
        DOMRectList: 0,
        DOMStringList: 0,
        DOMTokenList: 1,
        DataTransferItemList: 0,
        FileList: 0,
        HTMLAllCollection: 0,
        HTMLCollection: 0,
        HTMLFormElement: 0,
        HTMLSelectElement: 0,
        MediaList: 0,
        MimeTypeArray: 0,
        NamedNodeMap: 0,
        NodeList: 1,
        PaintRequestList: 0,
        Plugin: 0,
        PluginArray: 0,
        SVGLengthList: 0,
        SVGNumberList: 0,
        SVGPathSegList: 0,
        SVGPointList: 0,
        SVGStringList: 0,
        SVGTransformList: 0,
        SourceBufferList: 0,
        StyleSheetList: 0,
        TextTrackCueList: 0,
        TextTrackList: 0,
        TouchList: 0
      };
    }
  });

  // node_modules/core-js/internals/dom-token-list-prototype.js
  var require_dom_token_list_prototype = __commonJS({
    "node_modules/core-js/internals/dom-token-list-prototype.js": function node_modules_coreJs_internals_domTokenListPrototypeJs(exports, module) {
      "use strict";

      var documentCreateElement = require_document_create_element();
      var classList = documentCreateElement("span").classList;
      var DOMTokenListPrototype = classList && classList.constructor && classList.constructor.prototype;
      module.exports = DOMTokenListPrototype === Object.prototype ? void 0 : DOMTokenListPrototype;
    }
  });

  // node_modules/core-js/modules/web.dom-collections.iterator.js
  var require_web_dom_collections_iterator = __commonJS({
    "node_modules/core-js/modules/web.dom-collections.iterator.js": function node_modules_coreJs_modules_webDomCollectionsIteratorJs() {
      "use strict";

      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var ArrayIteratorMethods = require_es_array_iterator();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var setToStringTag = require_set_to_string_tag();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayValues = ArrayIteratorMethods.values;
      var handlePrototype = function handlePrototype(CollectionPrototype, COLLECTION_NAME2) {
        if (CollectionPrototype) {
          if (CollectionPrototype[ITERATOR] !== ArrayValues) try {
            createNonEnumerableProperty(CollectionPrototype, ITERATOR, ArrayValues);
          } catch (error) {
            CollectionPrototype[ITERATOR] = ArrayValues;
          }
          setToStringTag(CollectionPrototype, COLLECTION_NAME2, true);
          if (DOMIterables[COLLECTION_NAME2]) for (var METHOD_NAME in ArrayIteratorMethods) {
            if (CollectionPrototype[METHOD_NAME] !== ArrayIteratorMethods[METHOD_NAME]) try {
              createNonEnumerableProperty(CollectionPrototype, METHOD_NAME, ArrayIteratorMethods[METHOD_NAME]);
            } catch (error) {
              CollectionPrototype[METHOD_NAME] = ArrayIteratorMethods[METHOD_NAME];
            }
          }
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype, COLLECTION_NAME);
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype, "DOMTokenList");
    }
  });

  // node_modules/core-js/stable/map/index.js
  var require_map2 = __commonJS({
    "node_modules/core-js/stable/map/index.js": function node_modules_coreJs_stable_map_indexJs(exports, module) {
      "use strict";

      var parent = require_map();
      require_web_dom_collections_iterator();
      module.exports = parent;
    }
  });

  // node_modules/core-js/modules/es.set.constructor.js
  var require_es_set_constructor = __commonJS({
    "node_modules/core-js/modules/es.set.constructor.js": function node_modules_coreJs_modules_esSetConstructorJs() {
      "use strict";

      var collection = require_collection();
      var collectionStrong = require_collection_strong();
      collection("Set", function (init) {
        return function Set2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionStrong);
    }
  });

  // node_modules/core-js/modules/es.set.js
  var require_es_set = __commonJS({
    "node_modules/core-js/modules/es.set.js": function node_modules_coreJs_modules_esSetJs() {
      "use strict";

      require_es_set_constructor();
    }
  });

  // node_modules/core-js/internals/set-helpers.js
  var require_set_helpers = __commonJS({
    "node_modules/core-js/internals/set-helpers.js": function node_modules_coreJs_internals_setHelpersJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var SetPrototype = Set.prototype;
      module.exports = {
        // eslint-disable-next-line es/no-set -- safe
        Set: Set,
        add: uncurryThis(SetPrototype.add),
        has: uncurryThis(SetPrototype.has),
        remove: uncurryThis(SetPrototype["delete"]),
        proto: SetPrototype
      };
    }
  });

  // node_modules/core-js/internals/a-set.js
  var require_a_set = __commonJS({
    "node_modules/core-js/internals/a-set.js": function node_modules_coreJs_internals_aSetJs(exports, module) {
      "use strict";

      var has = require_set_helpers().has;
      module.exports = function (it) {
        has(it);
        return it;
      };
    }
  });

  // node_modules/core-js/internals/iterate-simple.js
  var require_iterate_simple = __commonJS({
    "node_modules/core-js/internals/iterate-simple.js": function node_modules_coreJs_internals_iterateSimpleJs(exports, module) {
      "use strict";

      var call = require_function_call();
      module.exports = function (record, fn, ITERATOR_INSTEAD_OF_RECORD) {
        var iterator = ITERATOR_INSTEAD_OF_RECORD ? record : record.iterator;
        var next = record.next;
        var step, result;
        while (!(step = call(next, iterator)).done) {
          result = fn(step.value);
          if (result !== void 0) return result;
        }
      };
    }
  });

  // node_modules/core-js/internals/set-iterate.js
  var require_set_iterate = __commonJS({
    "node_modules/core-js/internals/set-iterate.js": function node_modules_coreJs_internals_setIterateJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var iterateSimple = require_iterate_simple();
      var SetHelpers = require_set_helpers();
      var Set2 = SetHelpers.Set;
      var SetPrototype = SetHelpers.proto;
      var forEach = uncurryThis(SetPrototype.forEach);
      var keys = uncurryThis(SetPrototype.keys);
      var next = keys(new Set2()).next;
      module.exports = function (set, fn, interruptible) {
        return interruptible ? iterateSimple({
          iterator: keys(set),
          next: next
        }, fn) : forEach(set, fn);
      };
    }
  });

  // node_modules/core-js/internals/set-clone.js
  var require_set_clone = __commonJS({
    "node_modules/core-js/internals/set-clone.js": function node_modules_coreJs_internals_setCloneJs(exports, module) {
      "use strict";

      var SetHelpers = require_set_helpers();
      var iterate = require_set_iterate();
      var Set2 = SetHelpers.Set;
      var add = SetHelpers.add;
      module.exports = function (set) {
        var result = new Set2();
        iterate(set, function (it) {
          add(result, it);
        });
        return result;
      };
    }
  });

  // node_modules/core-js/internals/set-size.js
  var require_set_size = __commonJS({
    "node_modules/core-js/internals/set-size.js": function node_modules_coreJs_internals_setSizeJs(exports, module) {
      "use strict";

      var uncurryThisAccessor = require_function_uncurry_this_accessor();
      var SetHelpers = require_set_helpers();
      module.exports = uncurryThisAccessor(SetHelpers.proto, "size", "get") || function (set) {
        return set.size;
      };
    }
  });

  // node_modules/core-js/internals/get-iterator-direct.js
  var require_get_iterator_direct = __commonJS({
    "node_modules/core-js/internals/get-iterator-direct.js": function node_modules_coreJs_internals_getIteratorDirectJs(exports, module) {
      "use strict";

      module.exports = function (obj) {
        return {
          iterator: obj,
          next: obj.next,
          done: false
        };
      };
    }
  });

  // node_modules/core-js/internals/get-set-record.js
  var require_get_set_record = __commonJS({
    "node_modules/core-js/internals/get-set-record.js": function node_modules_coreJs_internals_getSetRecordJs(exports, module) {
      "use strict";

      var aCallable = require_a_callable();
      var anObject = require_an_object();
      var call = require_function_call();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var getIteratorDirect = require_get_iterator_direct();
      var INVALID_SIZE = "Invalid size";
      var $RangeError = RangeError;
      var $TypeError = TypeError;
      var max = Math.max;
      var SetRecord = function SetRecord(set, intSize) {
        this.set = set;
        this.size = max(intSize, 0);
        this.has = aCallable(set.has);
        this.keys = aCallable(set.keys);
      };
      SetRecord.prototype = {
        getIterator: function getIterator() {
          return getIteratorDirect(anObject(call(this.keys, this.set)));
        },
        includes: function includes(it) {
          return call(this.has, this.set, it);
        }
      };
      module.exports = function (obj) {
        anObject(obj);
        var numSize = +obj.size;
        if (numSize !== numSize) throw new $TypeError(INVALID_SIZE);
        var intSize = toIntegerOrInfinity(numSize);
        if (intSize < 0) throw new $RangeError(INVALID_SIZE);
        return new SetRecord(obj, intSize);
      };
    }
  });

  // node_modules/core-js/internals/set-difference.js
  var require_set_difference = __commonJS({
    "node_modules/core-js/internals/set-difference.js": function node_modules_coreJs_internals_setDifferenceJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var SetHelpers = require_set_helpers();
      var clone = require_set_clone();
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSet = require_set_iterate();
      var iterateSimple = require_iterate_simple();
      var has = SetHelpers.has;
      var remove = SetHelpers.remove;
      module.exports = function difference(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        var result = clone(O);
        if (size(result) <= otherRec.size) iterateSet(result, function (e) {
          if (otherRec.includes(e)) remove(result, e);
        });else iterateSimple(otherRec.getIterator(), function (e) {
          if (has(result, e)) remove(result, e);
        });
        return result;
      };
    }
  });

  // node_modules/core-js/internals/set-method-accept-set-like.js
  var require_set_method_accept_set_like = __commonJS({
    "node_modules/core-js/internals/set-method-accept-set-like.js": function node_modules_coreJs_internals_setMethodAcceptSetLikeJs(exports, module) {
      "use strict";

      var getBuiltIn = require_get_built_in();
      var createSetLike = function createSetLike(size) {
        return {
          size: size,
          has: function has() {
            return false;
          },
          keys: function keys() {
            return {
              next: function next() {
                return {
                  done: true
                };
              }
            };
          }
        };
      };
      var createSetLikeWithInfinitySize = function createSetLikeWithInfinitySize(size) {
        return {
          size: size,
          has: function has() {
            return true;
          },
          keys: function keys() {
            throw new Error("e");
          }
        };
      };
      module.exports = function (name, callback) {
        var Set2 = getBuiltIn("Set");
        try {
          new Set2()[name](createSetLike(0));
          try {
            new Set2()[name](createSetLike(-1));
            return false;
          } catch (error2) {
            if (!callback) return true;
            try {
              new Set2()[name](createSetLikeWithInfinitySize(-Infinity));
              return false;
            } catch (error) {
              var set = new Set2([1, 2]);
              return callback(set[name](createSetLikeWithInfinitySize(Infinity)));
            }
          }
        } catch (error) {
          return false;
        }
      };
    }
  });

  // node_modules/core-js/modules/es.set.difference.v2.js
  var require_es_set_difference_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.difference.v2.js": function node_modules_coreJs_modules_esSetDifferenceV2Js() {
      "use strict";

      var $ = require_export();
      var difference = require_set_difference();
      var fails = require_fails();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var SET_LIKE_INCORRECT_BEHAVIOR = !setMethodAcceptSetLike("difference", function (result) {
        return result.size === 0;
      });
      var FORCED = SET_LIKE_INCORRECT_BEHAVIOR || fails(function () {
        var setLike = {
          size: 1,
          has: function has() {
            return true;
          },
          keys: function keys() {
            var index = 0;
            return {
              next: function next() {
                var done = index++ > 1;
                if (baseSet.has(1)) baseSet.clear();
                return {
                  done: done,
                  value: 2
                };
              }
            };
          }
        };
        var baseSet = /* @__PURE__ */new Set([1, 2, 3, 4]);
        return baseSet.difference(setLike).size !== 3;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        difference: difference
      });
    }
  });

  // node_modules/core-js/internals/set-intersection.js
  var require_set_intersection = __commonJS({
    "node_modules/core-js/internals/set-intersection.js": function node_modules_coreJs_internals_setIntersectionJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var SetHelpers = require_set_helpers();
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSet = require_set_iterate();
      var iterateSimple = require_iterate_simple();
      var Set2 = SetHelpers.Set;
      var add = SetHelpers.add;
      var has = SetHelpers.has;
      module.exports = function intersection(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        var result = new Set2();
        if (size(O) > otherRec.size) {
          iterateSimple(otherRec.getIterator(), function (e) {
            if (has(O, e)) add(result, e);
          });
        } else {
          iterateSet(O, function (e) {
            if (otherRec.includes(e)) add(result, e);
          });
        }
        return result;
      };
    }
  });

  // node_modules/core-js/modules/es.set.intersection.v2.js
  var require_es_set_intersection_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.intersection.v2.js": function node_modules_coreJs_modules_esSetIntersectionV2Js() {
      "use strict";

      var $ = require_export();
      var fails = require_fails();
      var intersection = require_set_intersection();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("intersection", function (result) {
        return result.size === 2 && result.has(1) && result.has(2);
      }) || fails(function () {
        return String(Array.from((/* @__PURE__ */new Set([1, 2, 3])).intersection(/* @__PURE__ */new Set([3, 2])))) !== "3,2";
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        intersection: intersection
      });
    }
  });

  // node_modules/core-js/internals/set-is-disjoint-from.js
  var require_set_is_disjoint_from = __commonJS({
    "node_modules/core-js/internals/set-is-disjoint-from.js": function node_modules_coreJs_internals_setIsDisjointFromJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var has = require_set_helpers().has;
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSet = require_set_iterate();
      var iterateSimple = require_iterate_simple();
      var iteratorClose = require_iterator_close();
      module.exports = function isDisjointFrom(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        if (size(O) <= otherRec.size) return iterateSet(O, function (e) {
          if (otherRec.includes(e)) return false;
        }, true) !== false;
        var iterator = otherRec.getIterator();
        return iterateSimple(iterator, function (e) {
          if (has(O, e)) return iteratorClose(iterator.iterator, "normal", false);
        }) !== false;
      };
    }
  });

  // node_modules/core-js/modules/es.set.is-disjoint-from.v2.js
  var require_es_set_is_disjoint_from_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.is-disjoint-from.v2.js": function node_modules_coreJs_modules_esSetIsDisjointFromV2Js() {
      "use strict";

      var $ = require_export();
      var isDisjointFrom = require_set_is_disjoint_from();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("isDisjointFrom", function (result) {
        return !result;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        isDisjointFrom: isDisjointFrom
      });
    }
  });

  // node_modules/core-js/internals/set-is-subset-of.js
  var require_set_is_subset_of = __commonJS({
    "node_modules/core-js/internals/set-is-subset-of.js": function node_modules_coreJs_internals_setIsSubsetOfJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var size = require_set_size();
      var iterate = require_set_iterate();
      var getSetRecord = require_get_set_record();
      module.exports = function isSubsetOf(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        if (size(O) > otherRec.size) return false;
        return iterate(O, function (e) {
          if (!otherRec.includes(e)) return false;
        }, true) !== false;
      };
    }
  });

  // node_modules/core-js/modules/es.set.is-subset-of.v2.js
  var require_es_set_is_subset_of_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.is-subset-of.v2.js": function node_modules_coreJs_modules_esSetIsSubsetOfV2Js() {
      "use strict";

      var $ = require_export();
      var isSubsetOf = require_set_is_subset_of();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("isSubsetOf", function (result) {
        return result;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        isSubsetOf: isSubsetOf
      });
    }
  });

  // node_modules/core-js/internals/set-is-superset-of.js
  var require_set_is_superset_of = __commonJS({
    "node_modules/core-js/internals/set-is-superset-of.js": function node_modules_coreJs_internals_setIsSupersetOfJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var has = require_set_helpers().has;
      var size = require_set_size();
      var getSetRecord = require_get_set_record();
      var iterateSimple = require_iterate_simple();
      var iteratorClose = require_iterator_close();
      module.exports = function isSupersetOf(other) {
        var O = aSet(this);
        var otherRec = getSetRecord(other);
        if (size(O) < otherRec.size) return false;
        var iterator = otherRec.getIterator();
        return iterateSimple(iterator, function (e) {
          if (!has(O, e)) return iteratorClose(iterator.iterator, "normal", false);
        }) !== false;
      };
    }
  });

  // node_modules/core-js/modules/es.set.is-superset-of.v2.js
  var require_es_set_is_superset_of_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.is-superset-of.v2.js": function node_modules_coreJs_modules_esSetIsSupersetOfV2Js() {
      "use strict";

      var $ = require_export();
      var isSupersetOf = require_set_is_superset_of();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var INCORRECT = !setMethodAcceptSetLike("isSupersetOf", function (result) {
        return !result;
      });
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: INCORRECT
      }, {
        isSupersetOf: isSupersetOf
      });
    }
  });

  // node_modules/core-js/internals/set-symmetric-difference.js
  var require_set_symmetric_difference = __commonJS({
    "node_modules/core-js/internals/set-symmetric-difference.js": function node_modules_coreJs_internals_setSymmetricDifferenceJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var SetHelpers = require_set_helpers();
      var clone = require_set_clone();
      var getSetRecord = require_get_set_record();
      var iterateSimple = require_iterate_simple();
      var add = SetHelpers.add;
      var has = SetHelpers.has;
      var remove = SetHelpers.remove;
      module.exports = function symmetricDifference(other) {
        var O = aSet(this);
        var keysIter = getSetRecord(other).getIterator();
        var result = clone(O);
        iterateSimple(keysIter, function (e) {
          if (has(O, e)) remove(result, e);else add(result, e);
        });
        return result;
      };
    }
  });

  // node_modules/core-js/internals/set-method-get-keys-before-cloning-detection.js
  var require_set_method_get_keys_before_cloning_detection = __commonJS({
    "node_modules/core-js/internals/set-method-get-keys-before-cloning-detection.js": function node_modules_coreJs_internals_setMethodGetKeysBeforeCloningDetectionJs(exports, module) {
      "use strict";

      module.exports = function (METHOD_NAME) {
        try {
          var baseSet = /* @__PURE__ */new Set();
          var setLike = {
            size: 0,
            has: function has() {
              return true;
            },
            keys: function keys() {
              return Object.defineProperty({}, "next", {
                get: function get() {
                  baseSet.clear();
                  baseSet.add(4);
                  return function () {
                    return {
                      done: true
                    };
                  };
                }
              });
            }
          };
          var result = baseSet[METHOD_NAME](setLike);
          return result.size === 1 && result.values().next().value === 4;
        } catch (error) {
          return false;
        }
      };
    }
  });

  // node_modules/core-js/modules/es.set.symmetric-difference.v2.js
  var require_es_set_symmetric_difference_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.symmetric-difference.v2.js": function node_modules_coreJs_modules_esSetSymmetricDifferenceV2Js() {
      "use strict";

      var $ = require_export();
      var symmetricDifference = require_set_symmetric_difference();
      var setMethodGetKeysBeforeCloning = require_set_method_get_keys_before_cloning_detection();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var FORCED = !setMethodAcceptSetLike("symmetricDifference") || !setMethodGetKeysBeforeCloning("symmetricDifference");
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        symmetricDifference: symmetricDifference
      });
    }
  });

  // node_modules/core-js/internals/set-union.js
  var require_set_union = __commonJS({
    "node_modules/core-js/internals/set-union.js": function node_modules_coreJs_internals_setUnionJs(exports, module) {
      "use strict";

      var aSet = require_a_set();
      var add = require_set_helpers().add;
      var clone = require_set_clone();
      var getSetRecord = require_get_set_record();
      var iterateSimple = require_iterate_simple();
      module.exports = function union(other) {
        var O = aSet(this);
        var keysIter = getSetRecord(other).getIterator();
        var result = clone(O);
        iterateSimple(keysIter, function (it) {
          add(result, it);
        });
        return result;
      };
    }
  });

  // node_modules/core-js/modules/es.set.union.v2.js
  var require_es_set_union_v2 = __commonJS({
    "node_modules/core-js/modules/es.set.union.v2.js": function node_modules_coreJs_modules_esSetUnionV2Js() {
      "use strict";

      var $ = require_export();
      var union = require_set_union();
      var setMethodGetKeysBeforeCloning = require_set_method_get_keys_before_cloning_detection();
      var setMethodAcceptSetLike = require_set_method_accept_set_like();
      var FORCED = !setMethodAcceptSetLike("union") || !setMethodGetKeysBeforeCloning("union");
      $({
        target: "Set",
        proto: true,
        real: true,
        forced: FORCED
      }, {
        union: union
      });
    }
  });

  // node_modules/core-js/es/set/index.js
  var require_set = __commonJS({
    "node_modules/core-js/es/set/index.js": function node_modules_coreJs_es_set_indexJs(exports, module) {
      "use strict";

      require_es_array_iterator();
      require_es_object_to_string();
      require_es_set();
      require_es_set_difference_v2();
      require_es_set_intersection_v2();
      require_es_set_is_disjoint_from_v2();
      require_es_set_is_subset_of_v2();
      require_es_set_is_superset_of_v2();
      require_es_set_symmetric_difference_v2();
      require_es_set_union_v2();
      require_es_string_iterator();
      var path = require_path();
      module.exports = path.Set;
    }
  });

  // node_modules/core-js/stable/set/index.js
  var require_set2 = __commonJS({
    "node_modules/core-js/stable/set/index.js": function node_modules_coreJs_stable_set_indexJs(exports, module) {
      "use strict";

      var parent = require_set();
      require_web_dom_collections_iterator();
      module.exports = parent;
    }
  });

  // node_modules/core-js/internals/call-with-safe-iteration-closing.js
  var require_call_with_safe_iteration_closing = __commonJS({
    "node_modules/core-js/internals/call-with-safe-iteration-closing.js": function node_modules_coreJs_internals_callWithSafeIterationClosingJs(exports, module) {
      "use strict";

      var anObject = require_an_object();
      var iteratorClose = require_iterator_close();
      module.exports = function (iterator, fn, value, ENTRIES) {
        try {
          return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
        } catch (error) {
          iteratorClose(iterator, "throw", error);
        }
      };
    }
  });

  // node_modules/core-js/internals/is-constructor.js
  var require_is_constructor = __commonJS({
    "node_modules/core-js/internals/is-constructor.js": function node_modules_coreJs_internals_isConstructorJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var classof = require_classof();
      var getBuiltIn = require_get_built_in();
      var inspectSource = require_inspect_source();
      var noop = function noop() {};
      var construct = getBuiltIn("Reflect", "construct");
      var constructorRegExp = /^\s*(?:class|function)\b/;
      var exec = uncurryThis(constructorRegExp.exec);
      var INCORRECT_TO_STRING = !constructorRegExp.test(noop);
      var isConstructorModern = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        try {
          construct(noop, [], argument);
          return true;
        } catch (error) {
          return false;
        }
      };
      var isConstructorLegacy = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        switch (classof(argument)) {
          case "AsyncFunction":
          case "GeneratorFunction":
          case "AsyncGeneratorFunction":
            return false;
        }
        try {
          return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
        } catch (error) {
          return true;
        }
      };
      isConstructorLegacy.sham = true;
      module.exports = !construct || fails(function () {
        var called;
        return isConstructorModern(isConstructorModern.call) || !isConstructorModern(Object) || !isConstructorModern(function () {
          called = true;
        }) || called;
      }) ? isConstructorLegacy : isConstructorModern;
    }
  });

  // node_modules/core-js/internals/create-property.js
  var require_create_property = __commonJS({
    "node_modules/core-js/internals/create-property.js": function node_modules_coreJs_internals_createPropertyJs(exports, module) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = function (object, key, value) {
        if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));else object[key] = value;
      };
    }
  });

  // node_modules/core-js/internals/is-array.js
  var require_is_array = __commonJS({
    "node_modules/core-js/internals/is-array.js": function node_modules_coreJs_internals_isArrayJs(exports, module) {
      "use strict";

      var classof = require_classof_raw();
      module.exports = Array.isArray || function isArray(argument) {
        return classof(argument) === "Array";
      };
    }
  });

  // node_modules/core-js/internals/array-set-length.js
  var require_array_set_length = __commonJS({
    "node_modules/core-js/internals/array-set-length.js": function node_modules_coreJs_internals_arraySetLengthJs(exports, module) {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var isArray = require_is_array();
      var $TypeError = TypeError;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function () {
        if (this !== void 0) return true;
        try {
          Object.defineProperty([], "length", {
            writable: false
          }).length = 1;
        } catch (error) {
          return error instanceof TypeError;
        }
      }();
      module.exports = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function (O, length) {
        if (isArray(O) && !getOwnPropertyDescriptor(O, "length").writable) {
          throw new $TypeError("Cannot set read only .length");
        }
        return O.length = length;
      } : function (O, length) {
        return O.length = length;
      };
    }
  });

  // node_modules/core-js/internals/array-from.js
  var require_array_from = __commonJS({
    "node_modules/core-js/internals/array-from.js": function node_modules_coreJs_internals_arrayFromJs(exports, module) {
      "use strict";

      var bind = require_function_bind_context();
      var call = require_function_call();
      var toObject = require_to_object();
      var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var isConstructor = require_is_constructor();
      var lengthOfArrayLike = require_length_of_array_like();
      var createProperty = require_create_property();
      var setArrayLength = require_array_set_length();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var $Array = Array;
      module.exports = function from(arrayLike) {
        var IS_CONSTRUCTOR = isConstructor(this);
        var argumentsLength = arguments.length;
        var mapfn = argumentsLength > 1 ? arguments[1] : void 0;
        var mapping = mapfn !== void 0;
        if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : void 0);
        var O = toObject(arrayLike);
        var iteratorMethod = getIteratorMethod(O);
        var index = 0;
        var length, result, step, iterator, next, value;
        if (iteratorMethod && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
          result = IS_CONSTRUCTOR ? new this() : [];
          iterator = getIterator(O, iteratorMethod);
          next = iterator.next;
          for (; !(step = call(next, iterator)).done; index++) {
            try {
              doesNotExceedSafeInteger(index);
            } catch (error) {
              iteratorClose(iterator, "throw", error);
            }
            value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [step.value, index], true) : step.value;
            try {
              createProperty(result, index, value);
            } catch (error) {
              iteratorClose(iterator, "throw", error);
            }
          }
        } else {
          length = lengthOfArrayLike(O);
          result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
          for (; length > index; index++) {
            value = mapping ? mapfn(O[index], index) : O[index];
            createProperty(result, index, value);
          }
        }
        setArrayLength(result, index);
        return result;
      };
    }
  });

  // node_modules/core-js/modules/es.array.from.js
  var require_es_array_from = __commonJS({
    "node_modules/core-js/modules/es.array.from.js": function node_modules_coreJs_modules_esArrayFromJs() {
      "use strict";

      var $ = require_export();
      var from = require_array_from();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var INCORRECT_ITERATION = !checkCorrectnessOfIteration(function (iterable) {
        Array.from(iterable);
      });
      $({
        target: "Array",
        stat: true,
        forced: INCORRECT_ITERATION
      }, {
        from: from
      });
    }
  });

  // node_modules/core-js/es/array/from.js
  var require_from = __commonJS({
    "node_modules/core-js/es/array/from.js": function node_modules_coreJs_es_array_fromJs(exports, module) {
      "use strict";

      require_es_string_iterator();
      require_es_array_from();
      var path = require_path();
      module.exports = path.Array.from;
    }
  });

  // node_modules/core-js/stable/array/from.js
  var require_from2 = __commonJS({
    "node_modules/core-js/stable/array/from.js": function node_modules_coreJs_stable_array_fromJs(exports, module) {
      "use strict";

      var parent = require_from();
      module.exports = parent;
    }
  });

  // node_modules/core-js/internals/is-regexp.js
  var require_is_regexp = __commonJS({
    "node_modules/core-js/internals/is-regexp.js": function node_modules_coreJs_internals_isRegexpJs(exports, module) {
      "use strict";

      var isObject = require_is_object();
      var classof = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module.exports = function (it) {
        var isRegExp;
        return isObject(it) && ((isRegExp = it[MATCH]) !== void 0 ? !!isRegExp : classof(it) === "RegExp");
      };
    }
  });

  // node_modules/core-js/internals/not-a-regexp.js
  var require_not_a_regexp = __commonJS({
    "node_modules/core-js/internals/not-a-regexp.js": function node_modules_coreJs_internals_notARegexpJs(exports, module) {
      "use strict";

      var isRegExp = require_is_regexp();
      var $TypeError = TypeError;
      module.exports = function (it) {
        if (isRegExp(it)) {
          throw new $TypeError("The method doesn't accept regular expressions");
        }
        return it;
      };
    }
  });

  // node_modules/core-js/internals/correct-is-regexp-logic.js
  var require_correct_is_regexp_logic = __commonJS({
    "node_modules/core-js/internals/correct-is-regexp-logic.js": function node_modules_coreJs_internals_correctIsRegexpLogicJs(exports, module) {
      "use strict";

      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module.exports = function (METHOD_NAME) {
        var regexp = /./;
        try {
          "/./"[METHOD_NAME](regexp);
        } catch (error1) {
          try {
            regexp[MATCH] = false;
            return "/./"[METHOD_NAME](regexp);
          } catch (error2) {}
        }
        return false;
      };
    }
  });

  // node_modules/core-js/modules/es.string.ends-with.js
  var require_es_string_ends_with = __commonJS({
    "node_modules/core-js/modules/es.string.ends-with.js": function node_modules_coreJs_modules_esStringEndsWithJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this_clause();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var toLength = require_to_length();
      var toString = require_to_string();
      var notARegExp = require_not_a_regexp();
      var requireObjectCoercible = require_require_object_coercible();
      var correctIsRegExpLogic = require_correct_is_regexp_logic();
      var IS_PURE = require_is_pure();
      var slice = uncurryThis("".slice);
      var min = Math.min;
      var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic("endsWith");
      var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!function () {
        var descriptor = getOwnPropertyDescriptor(String.prototype, "endsWith");
        return descriptor && !descriptor.writable;
      }();
      $({
        target: "String",
        proto: true,
        forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC
      }, {
        endsWith: function endsWith(searchString) {
          var that = toString(requireObjectCoercible(this));
          notARegExp(searchString);
          var search = toString(searchString);
          var endPosition = arguments.length > 1 ? arguments[1] : void 0;
          var len = that.length;
          var end = endPosition === void 0 ? len : min(toLength(endPosition), len);
          return slice(that, end - search.length, end) === search;
        }
      });
    }
  });

  // node_modules/core-js/internals/entry-unbind.js
  var require_entry_unbind = __commonJS({
    "node_modules/core-js/internals/entry-unbind.js": function node_modules_coreJs_internals_entryUnbindJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      module.exports = function (CONSTRUCTOR, METHOD) {
        return uncurryThis(globalThis2[CONSTRUCTOR].prototype[METHOD]);
      };
    }
  });

  // node_modules/core-js/es/string/ends-with.js
  var require_ends_with = __commonJS({
    "node_modules/core-js/es/string/ends-with.js": function node_modules_coreJs_es_string_endsWithJs(exports, module) {
      "use strict";

      require_es_string_ends_with();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("String", "endsWith");
    }
  });

  // node_modules/core-js/stable/string/ends-with.js
  var require_ends_with2 = __commonJS({
    "node_modules/core-js/stable/string/ends-with.js": function node_modules_coreJs_stable_string_endsWithJs(exports, module) {
      "use strict";

      var parent = require_ends_with();
      module.exports = parent;
    }
  });

  // node_modules/core-js/internals/regexp-flags-detection.js
  var require_regexp_flags_detection = __commonJS({
    "node_modules/core-js/internals/regexp-flags-detection.js": function node_modules_coreJs_internals_regexpFlagsDetectionJs(exports, module) {
      "use strict";

      var globalThis2 = require_global_this();
      var fails = require_fails();
      var RegExp2 = globalThis2.RegExp;
      var FLAGS_GETTER_IS_CORRECT = !fails(function () {
        var INDICES_SUPPORT = true;
        try {
          RegExp2(".", "d");
        } catch (error) {
          INDICES_SUPPORT = false;
        }
        var O = {};
        var calls = "";
        var expected = INDICES_SUPPORT ? "dgimsy" : "gimsy";
        var addGetter = function addGetter(key2, chr) {
          Object.defineProperty(O, key2, {
            get: function get() {
              calls += chr;
              return true;
            }
          });
        };
        var pairs = {
          dotAll: "s",
          global: "g",
          ignoreCase: "i",
          multiline: "m",
          sticky: "y"
        };
        if (INDICES_SUPPORT) pairs.hasIndices = "d";
        for (var key in pairs) addGetter(key, pairs[key]);
        var result = Object.getOwnPropertyDescriptor(RegExp2.prototype, "flags").get.call(O);
        return result !== expected || calls !== expected;
      });
      module.exports = {
        correct: FLAGS_GETTER_IS_CORRECT
      };
    }
  });

  // node_modules/core-js/internals/regexp-flags.js
  var require_regexp_flags = __commonJS({
    "node_modules/core-js/internals/regexp-flags.js": function node_modules_coreJs_internals_regexpFlagsJs(exports, module) {
      "use strict";

      var anObject = require_an_object();
      module.exports = function () {
        var that = anObject(this);
        var result = "";
        if (that.hasIndices) result += "d";
        if (that.global) result += "g";
        if (that.ignoreCase) result += "i";
        if (that.multiline) result += "m";
        if (that.dotAll) result += "s";
        if (that.unicode) result += "u";
        if (that.unicodeSets) result += "v";
        if (that.sticky) result += "y";
        return result;
      };
    }
  });

  // node_modules/core-js/internals/regexp-get-flags.js
  var require_regexp_get_flags = __commonJS({
    "node_modules/core-js/internals/regexp-get-flags.js": function node_modules_coreJs_internals_regexpGetFlagsJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var hasOwn = require_has_own_property();
      var isPrototypeOf = require_object_is_prototype_of();
      var regExpFlagsDetection = require_regexp_flags_detection();
      var regExpFlagsGetterImplementation = require_regexp_flags();
      var RegExpPrototype = RegExp.prototype;
      module.exports = regExpFlagsDetection.correct ? function (it) {
        return it.flags;
      } : function (it) {
        return !regExpFlagsDetection.correct && isPrototypeOf(RegExpPrototype, it) && !hasOwn(it, "flags") ? call(regExpFlagsGetterImplementation, it) : it.flags;
      };
    }
  });

  // node_modules/core-js/internals/regexp-sticky-helpers.js
  var require_regexp_sticky_helpers = __commonJS({
    "node_modules/core-js/internals/regexp-sticky-helpers.js": function node_modules_coreJs_internals_regexpStickyHelpersJs(exports, module) {
      "use strict";

      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $RegExp = globalThis2.RegExp;
      var UNSUPPORTED_Y = fails(function () {
        var re = $RegExp("a", "y");
        re.lastIndex = 2;
        return re.exec("abcd") !== null;
      });
      var MISSED_STICKY = UNSUPPORTED_Y || fails(function () {
        return !$RegExp("a", "y").sticky;
      });
      var BROKEN_CARET = UNSUPPORTED_Y || fails(function () {
        var re = $RegExp("^r", "gy");
        re.lastIndex = 2;
        return re.exec("str") !== null;
      });
      module.exports = {
        BROKEN_CARET: BROKEN_CARET,
        MISSED_STICKY: MISSED_STICKY,
        UNSUPPORTED_Y: UNSUPPORTED_Y
      };
    }
  });

  // node_modules/core-js/internals/proxy-accessor.js
  var require_proxy_accessor = __commonJS({
    "node_modules/core-js/internals/proxy-accessor.js": function node_modules_coreJs_internals_proxyAccessorJs(exports, module) {
      "use strict";

      var defineProperty = require_object_define_property().f;
      module.exports = function (Target, Source, key) {
        key in Target || defineProperty(Target, key, {
          configurable: true,
          get: function get() {
            return Source[key];
          },
          set: function set(it) {
            Source[key] = it;
          }
        });
      };
    }
  });

  // node_modules/core-js/internals/regexp-unsupported-dot-all.js
  var require_regexp_unsupported_dot_all = __commonJS({
    "node_modules/core-js/internals/regexp-unsupported-dot-all.js": function node_modules_coreJs_internals_regexpUnsupportedDotAllJs(exports, module) {
      "use strict";

      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $RegExp = globalThis2.RegExp;
      module.exports = fails(function () {
        var re = $RegExp(".", "s");
        return !(re.dotAll && re.test("\n") && re.flags === "s");
      });
    }
  });

  // node_modules/core-js/internals/regexp-unsupported-ncg.js
  var require_regexp_unsupported_ncg = __commonJS({
    "node_modules/core-js/internals/regexp-unsupported-ncg.js": function node_modules_coreJs_internals_regexpUnsupportedNcgJs(exports, module) {
      "use strict";

      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $RegExp = globalThis2.RegExp;
      module.exports = fails(function () {
        var re = $RegExp("(?<a>b)", "g");
        return re.exec("b").groups.a !== "b" || "b".replace(re, "$<a>c") !== "bc";
      });
    }
  });

  // node_modules/core-js/modules/es.regexp.constructor.js
  var require_es_regexp_constructor = __commonJS({
    "node_modules/core-js/modules/es.regexp.constructor.js": function node_modules_coreJs_modules_esRegexpConstructorJs() {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      var isForced = require_is_forced();
      var inheritIfRequired = require_inherit_if_required();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var create = require_object_create();
      var getOwnPropertyNames = require_object_get_own_property_names().f;
      var isPrototypeOf = require_object_is_prototype_of();
      var isRegExp = require_is_regexp();
      var toString = require_to_string();
      var getRegExpFlags = require_regexp_get_flags();
      var stickyHelpers = require_regexp_sticky_helpers();
      var proxyAccessor = require_proxy_accessor();
      var defineBuiltIn = require_define_built_in();
      var fails = require_fails();
      var hasOwn = require_has_own_property();
      var enforceInternalState = require_internal_state().enforce;
      var setSpecies = require_set_species();
      var wellKnownSymbol = require_well_known_symbol();
      var UNSUPPORTED_DOT_ALL = require_regexp_unsupported_dot_all();
      var UNSUPPORTED_NCG = require_regexp_unsupported_ncg();
      var MATCH = wellKnownSymbol("match");
      var NativeRegExp = globalThis2.RegExp;
      var RegExpPrototype = NativeRegExp.prototype;
      var SyntaxError = globalThis2.SyntaxError;
      var exec = uncurryThis(RegExpPrototype.exec);
      var charAt = uncurryThis("".charAt);
      var replace = uncurryThis("".replace);
      var stringIndexOf = uncurryThis("".indexOf);
      var stringSlice = uncurryThis("".slice);
      var IS_NCG = /^\?<[^\s\d!#%&*+<=>@^][^\s!#%&*+<=>@^]*>/;
      var re1 = /a/g;
      var re2 = /a/g;
      var CORRECT_NEW = new NativeRegExp(re1) !== re1;
      var MISSED_STICKY = stickyHelpers.MISSED_STICKY;
      var UNSUPPORTED_Y = stickyHelpers.UNSUPPORTED_Y;
      var BASE_FORCED = DESCRIPTORS && (!CORRECT_NEW || MISSED_STICKY || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG || fails(function () {
        re2[MATCH] = false;
        return NativeRegExp(re1) !== re1 || NativeRegExp(re2) === re2 || String(NativeRegExp(re1, "i")) !== "/a/i";
      }));
      var handleDotAll = function handleDotAll(string) {
        var length = string.length;
        var index2 = 0;
        var result = "";
        var brackets = false;
        var chr;
        for (; index2 < length; index2++) {
          chr = charAt(string, index2);
          if (chr === "\\") {
            result += chr + charAt(string, ++index2);
            continue;
          }
          if (!brackets && chr === ".") {
            result += "[\\s\\S]";
          } else {
            if (chr === "[") {
              brackets = true;
            } else if (chr === "]") {
              brackets = false;
            }
            result += chr;
          }
        }
        return result;
      };
      var handleNCG = function handleNCG(string) {
        var length = string.length;
        var index2 = 0;
        var result = "";
        var named = [];
        var names = create(null);
        var brackets = false;
        var ncg = false;
        var groupid = 0;
        var groupname = "";
        var chr;
        for (; index2 < length; index2++) {
          chr = charAt(string, index2);
          if (chr === "\\") {
            chr += charAt(string, ++index2);
            if (!ncg && charAt(chr, 1) === "\\") {
              result += "\\x5c";
              continue;
            }
          } else if (chr === "]") {
            brackets = false;
          } else if (!brackets) switch (true) {
            case chr === "[":
              brackets = true;
              break;
            case chr === "(":
              result += chr;
              if (exec(IS_NCG, stringSlice(string, index2 + 1))) {
                index2 += 2;
                ncg = true;
                groupid++;
              } else if (charAt(string, index2 + 1) !== "?") {
                groupid++;
              }
              continue;
            case chr === ">" && ncg:
              if (groupname === "" || hasOwn(names, groupname)) {
                throw new SyntaxError("Invalid capture group name");
              }
              names[groupname] = true;
              named[named.length] = [groupname, groupid];
              ncg = false;
              groupname = "";
              continue;
          }
          if (ncg) groupname += chr;else result += chr;
        }
        for (var ni = 0; ni < named.length; ni++) {
          var backref = "\\k<" + named[ni][0] + ">";
          var numRef = "\\" + named[ni][1];
          while (stringIndexOf(result, backref) > -1) {
            result = replace(result, backref, numRef);
          }
        }
        return [result, named];
      };
      if (isForced("RegExp", BASE_FORCED)) {
        RegExpWrapper = function RegExp2(pattern, flags) {
          var thisIsRegExp = isPrototypeOf(RegExpPrototype, this);
          var patternIsRegExp = isRegExp(pattern);
          var flagsAreUndefined = flags === void 0;
          var groups = [];
          var rawPattern = pattern;
          var rawFlags, dotAll, sticky, handled, result, state;
          if (!thisIsRegExp && patternIsRegExp && flagsAreUndefined && pattern.constructor === RegExpWrapper) {
            return pattern;
          }
          if (patternIsRegExp || isPrototypeOf(RegExpPrototype, pattern)) {
            pattern = pattern.source;
            if (flagsAreUndefined) flags = getRegExpFlags(rawPattern);
          }
          pattern = pattern === void 0 ? "" : toString(pattern);
          flags = flags === void 0 ? "" : toString(flags);
          rawPattern = pattern;
          if (UNSUPPORTED_DOT_ALL && "dotAll" in re1) {
            dotAll = !!flags && stringIndexOf(flags, "s") > -1;
            if (dotAll) flags = replace(flags, /s/g, "");
          }
          rawFlags = flags;
          if (MISSED_STICKY && "sticky" in re1) {
            sticky = !!flags && stringIndexOf(flags, "y") > -1;
            if (sticky && UNSUPPORTED_Y) flags = replace(flags, /y/g, "");
          }
          if (UNSUPPORTED_NCG) {
            handled = handleNCG(pattern);
            pattern = handled[0];
            groups = handled[1];
          }
          result = inheritIfRequired(NativeRegExp(pattern, flags), thisIsRegExp ? this : RegExpPrototype, RegExpWrapper);
          if (dotAll || sticky || groups.length) {
            state = enforceInternalState(result);
            if (dotAll) {
              state.dotAll = true;
              state.raw = RegExpWrapper(handleDotAll(pattern), rawFlags);
            }
            if (sticky) state.sticky = true;
            if (groups.length) state.groups = groups;
          }
          if (pattern !== rawPattern) try {
            createNonEnumerableProperty(result, "source", rawPattern === "" ? "(?:)" : rawPattern);
          } catch (error) {}
          return result;
        };
        for (keys = getOwnPropertyNames(NativeRegExp), index = 0; keys.length > index;) {
          proxyAccessor(RegExpWrapper, NativeRegExp, keys[index++]);
        }
        RegExpPrototype.constructor = RegExpWrapper;
        RegExpWrapper.prototype = RegExpPrototype;
        defineBuiltIn(globalThis2, "RegExp", RegExpWrapper, {
          constructor: true
        });
      }
      var RegExpWrapper;
      var keys;
      var index;
      setSpecies("RegExp");
    }
  });

  // node_modules/core-js/internals/a-string.js
  var require_a_string = __commonJS({
    "node_modules/core-js/internals/a-string.js": function node_modules_coreJs_internals_aStringJs(exports, module) {
      "use strict";

      var $TypeError = TypeError;
      module.exports = function (argument) {
        if (typeof argument == "string") return argument;
        throw new $TypeError("Argument is not a string");
      };
    }
  });

  // node_modules/core-js/internals/string-repeat.js
  var require_string_repeat = __commonJS({
    "node_modules/core-js/internals/string-repeat.js": function node_modules_coreJs_internals_stringRepeatJs(exports, module) {
      "use strict";

      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var $RangeError = RangeError;
      var floor = Math.floor;
      module.exports = function repeat(count) {
        var str = toString(requireObjectCoercible(this));
        var result = "";
        var n = toIntegerOrInfinity(count);
        if (n < 0 || n === Infinity) throw new $RangeError("Wrong number of repetitions");
        for (; n > 0; (n = floor(n / 2)) && (str += str)) if (n % 2) result += str;
        return result;
      };
    }
  });

  // node_modules/core-js/internals/string-pad.js
  var require_string_pad = __commonJS({
    "node_modules/core-js/internals/string-pad.js": function node_modules_coreJs_internals_stringPadJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toLength = require_to_length();
      var toString = require_to_string();
      var $repeat = require_string_repeat();
      var requireObjectCoercible = require_require_object_coercible();
      var repeat = uncurryThis($repeat);
      var stringSlice = uncurryThis("".slice);
      var ceil = Math.ceil;
      var createMethod = function createMethod(IS_END) {
        return function ($this, maxLength, fillString) {
          var S = toString(requireObjectCoercible($this));
          var intMaxLength = toLength(maxLength);
          var stringLength = S.length;
          if (intMaxLength <= stringLength) return S;
          var fillStr = fillString === void 0 ? " " : toString(fillString);
          var fillLen, stringFiller;
          if (fillStr === "") return S;
          fillLen = intMaxLength - stringLength;
          stringFiller = repeat(fillStr, ceil(fillLen / fillStr.length));
          if (stringFiller.length > fillLen) stringFiller = stringSlice(stringFiller, 0, fillLen);
          return IS_END ? S + stringFiller : stringFiller + S;
        };
      };
      module.exports = {
        // `String.prototype.padStart` method
        // https://tc39.es/ecma262/#sec-string.prototype.padstart
        start: createMethod(false),
        // `String.prototype.padEnd` method
        // https://tc39.es/ecma262/#sec-string.prototype.padend
        end: createMethod(true)
      };
    }
  });

  // node_modules/core-js/internals/whitespaces.js
  var require_whitespaces = __commonJS({
    "node_modules/core-js/internals/whitespaces.js": function node_modules_coreJs_internals_whitespacesJs(exports, module) {
      "use strict";

      module.exports = "\t\n\x0B\f\r \xA0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";
    }
  });

  // node_modules/core-js/modules/es.regexp.escape.js
  var require_es_regexp_escape = __commonJS({
    "node_modules/core-js/modules/es.regexp.escape.js": function node_modules_coreJs_modules_esRegexpEscapeJs() {
      "use strict";

      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var aString = require_a_string();
      var hasOwn = require_has_own_property();
      var padStart = require_string_pad().start;
      var WHITESPACES = require_whitespaces();
      var $Array = Array;
      var $escape = RegExp.escape;
      var charAt = uncurryThis("".charAt);
      var charCodeAt = uncurryThis("".charCodeAt);
      var numberToString = uncurryThis(1.1.toString);
      var join = uncurryThis([].join);
      var FIRST_DIGIT_OR_ASCII = /^[0-9a-z]/i;
      var SYNTAX_SOLIDUS = /^[$()*+./?[\\\]^{|}]/;
      var OTHER_PUNCTUATORS_AND_WHITESPACES = RegExp("^[!\"#%&',\\-:;<=>@`~" + WHITESPACES + "]");
      var exec = uncurryThis(FIRST_DIGIT_OR_ASCII.exec);
      var ControlEscape = {
        "	": "t",
        "\n": "n",
        "\v": "v",
        "\f": "f",
        "\r": "r"
      };
      var escapeChar = function escapeChar(chr) {
        var hex = numberToString(charCodeAt(chr, 0), 16);
        return hex.length < 3 ? "\\x" + padStart(hex, 2, "0") : "\\u" + padStart(hex, 4, "0");
      };
      var FORCED = !$escape || $escape("ab\uD840\uDC2A") !== "\\x61b\uD840\uDC2A";
      $({
        target: "RegExp",
        stat: true,
        forced: FORCED
      }, {
        escape: function escape(S) {
          aString(S);
          var length = S.length;
          var result = $Array(length);
          for (var i = 0; i < length; i++) {
            var chr = charAt(S, i);
            if (i === 0 && exec(FIRST_DIGIT_OR_ASCII, chr)) {
              result[i] = escapeChar(chr);
            } else if (hasOwn(ControlEscape, chr)) {
              result[i] = "\\" + ControlEscape[chr];
            } else if (exec(SYNTAX_SOLIDUS, chr)) {
              result[i] = "\\" + chr;
            } else if (exec(OTHER_PUNCTUATORS_AND_WHITESPACES, chr)) {
              result[i] = escapeChar(chr);
            } else {
              var charCode = charCodeAt(chr, 0);
              if ((charCode & 63488) !== 55296) result[i] = chr;else if (charCode >= 56320 || i + 1 >= length || (charCodeAt(S, i + 1) & 64512) !== 56320) result[i] = escapeChar(chr);else {
                result[i] = chr;
                result[++i] = charAt(S, i);
              }
            }
          }
          return join(result, "");
        }
      });
    }
  });

  // node_modules/core-js/modules/es.regexp.to-string.js
  var require_es_regexp_to_string = __commonJS({
    "node_modules/core-js/modules/es.regexp.to-string.js": function node_modules_coreJs_modules_esRegexpToStringJs() {
      "use strict";

      var PROPER_FUNCTION_NAME = require_function_name().PROPER;
      var defineBuiltIn = require_define_built_in();
      var anObject = require_an_object();
      var $toString = require_to_string();
      var fails = require_fails();
      var getRegExpFlags = require_regexp_get_flags();
      var TO_STRING = "toString";
      var RegExpPrototype = RegExp.prototype;
      var nativeToString = RegExpPrototype[TO_STRING];
      var NOT_GENERIC = fails(function () {
        return nativeToString.call({
          source: "a",
          flags: "b"
        }) !== "/a/b";
      });
      var INCORRECT_NAME = PROPER_FUNCTION_NAME && nativeToString.name !== TO_STRING;
      if (NOT_GENERIC || INCORRECT_NAME) {
        defineBuiltIn(RegExpPrototype, TO_STRING, function toString() {
          var R = anObject(this);
          var pattern = $toString(R.source);
          var flags = $toString(getRegExpFlags(R));
          return "/" + pattern + "/" + flags;
        }, {
          unsafe: true
        });
      }
    }
  });

  // node_modules/core-js/modules/es.regexp.dot-all.js
  var require_es_regexp_dot_all = __commonJS({
    "node_modules/core-js/modules/es.regexp.dot-all.js": function node_modules_coreJs_modules_esRegexpDotAllJs() {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var UNSUPPORTED_DOT_ALL = require_regexp_unsupported_dot_all();
      var classof = require_classof_raw();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var getInternalState = require_internal_state().get;
      var RegExpPrototype = RegExp.prototype;
      var $TypeError = TypeError;
      if (DESCRIPTORS && UNSUPPORTED_DOT_ALL) {
        defineBuiltInAccessor(RegExpPrototype, "dotAll", {
          configurable: true,
          get: function dotAll() {
            if (this === RegExpPrototype) return;
            if (classof(this) === "RegExp") {
              return !!getInternalState(this).dotAll;
            }
            throw new $TypeError("Incompatible receiver, RegExp required");
          }
        });
      }
    }
  });

  // node_modules/core-js/internals/regexp-exec.js
  var require_regexp_exec = __commonJS({
    "node_modules/core-js/internals/regexp-exec.js": function node_modules_coreJs_internals_regexpExecJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var toString = require_to_string();
      var regexpFlags = require_regexp_flags();
      var stickyHelpers = require_regexp_sticky_helpers();
      var shared = require_shared();
      var create = require_object_create();
      var getInternalState = require_internal_state().get;
      var UNSUPPORTED_DOT_ALL = require_regexp_unsupported_dot_all();
      var UNSUPPORTED_NCG = require_regexp_unsupported_ncg();
      var nativeReplace = shared("native-string-replace", String.prototype.replace);
      var nativeExec = RegExp.prototype.exec;
      var patchedExec = nativeExec;
      var charAt = uncurryThis("".charAt);
      var indexOf = uncurryThis("".indexOf);
      var replace = uncurryThis("".replace);
      var stringSlice = uncurryThis("".slice);
      var UPDATES_LAST_INDEX_WRONG = function () {
        var re1 = /a/;
        var re2 = /b*/g;
        call(nativeExec, re1, "a");
        call(nativeExec, re2, "a");
        return re1.lastIndex !== 0 || re2.lastIndex !== 0;
      }();
      var UNSUPPORTED_Y = stickyHelpers.BROKEN_CARET;
      var NPCG_INCLUDED = /()??/.exec("")[1] !== void 0;
      var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG;
      var setGroups = function setGroups(re, groups) {
        var object = re.groups = create(null);
        for (var i = 0; i < groups.length; i++) {
          var group = groups[i];
          object[group[0]] = re[group[1]];
        }
      };
      if (PATCH) {
        patchedExec = function exec(string) {
          var re = this;
          var state = getInternalState(re);
          var str = toString(string);
          var raw = state.raw;
          var result, reCopy, lastIndex;
          if (raw) {
            raw.lastIndex = re.lastIndex;
            result = call(patchedExec, raw, str);
            re.lastIndex = raw.lastIndex;
            if (result && state.groups) setGroups(result, state.groups);
            return result;
          }
          var groups = state.groups;
          var sticky = UNSUPPORTED_Y && re.sticky;
          var flags = call(regexpFlags, re);
          var source = re.source;
          var charsAdded = 0;
          var strCopy = str;
          if (sticky) {
            flags = replace(flags, "y", "");
            if (indexOf(flags, "g") === -1) {
              flags += "g";
            }
            strCopy = stringSlice(str, re.lastIndex);
            var prevChar = re.lastIndex > 0 && charAt(str, re.lastIndex - 1);
            if (re.lastIndex > 0 && (!re.multiline || re.multiline && prevChar !== "\n" && prevChar !== "\r" && prevChar !== "\u2028" && prevChar !== "\u2029")) {
              source = "(?: (?:" + source + "))";
              strCopy = " " + strCopy;
              charsAdded++;
            }
            reCopy = new RegExp("^(?:" + source + ")", flags);
          }
          if (NPCG_INCLUDED) {
            reCopy = new RegExp("^" + source + "$(?!\\s)", flags);
          }
          if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;
          var match = call(nativeExec, sticky ? reCopy : re, strCopy);
          if (sticky) {
            if (match) {
              match.input = str;
              match[0] = stringSlice(match[0], charsAdded);
              match.index = re.lastIndex;
              re.lastIndex += match[0].length;
            } else re.lastIndex = 0;
          } else if (UPDATES_LAST_INDEX_WRONG && match) {
            re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
          }
          if (NPCG_INCLUDED && match && match.length > 1) {
            call(nativeReplace, match[0], reCopy, function () {
              for (var i = 1; i < arguments.length - 2; i++) {
                if (arguments[i] === void 0) match[i] = void 0;
              }
            });
          }
          if (match && groups) setGroups(match, groups);
          return match;
        };
      }
      module.exports = patchedExec;
    }
  });

  // node_modules/core-js/modules/es.regexp.exec.js
  var require_es_regexp_exec = __commonJS({
    "node_modules/core-js/modules/es.regexp.exec.js": function node_modules_coreJs_modules_esRegexpExecJs() {
      "use strict";

      var $ = require_export();
      var exec = require_regexp_exec();
      $({
        target: "RegExp",
        proto: true,
        forced: /./.exec !== exec
      }, {
        exec: exec
      });
    }
  });

  // node_modules/core-js/modules/es.regexp.flags.js
  var require_es_regexp_flags = __commonJS({
    "node_modules/core-js/modules/es.regexp.flags.js": function node_modules_coreJs_modules_esRegexpFlagsJs() {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var regExpFlagsDetection = require_regexp_flags_detection();
      var regExpFlagsGetterImplementation = require_regexp_flags();
      if (DESCRIPTORS && !regExpFlagsDetection.correct) {
        defineBuiltInAccessor(RegExp.prototype, "flags", {
          configurable: true,
          get: regExpFlagsGetterImplementation
        });
        regExpFlagsDetection.correct = true;
      }
    }
  });

  // node_modules/core-js/modules/es.regexp.sticky.js
  var require_es_regexp_sticky = __commonJS({
    "node_modules/core-js/modules/es.regexp.sticky.js": function node_modules_coreJs_modules_esRegexpStickyJs() {
      "use strict";

      var DESCRIPTORS = require_descriptors();
      var MISSED_STICKY = require_regexp_sticky_helpers().MISSED_STICKY;
      var classof = require_classof_raw();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var getInternalState = require_internal_state().get;
      var RegExpPrototype = RegExp.prototype;
      var $TypeError = TypeError;
      if (DESCRIPTORS && MISSED_STICKY) {
        defineBuiltInAccessor(RegExpPrototype, "sticky", {
          configurable: true,
          get: function sticky() {
            if (this === RegExpPrototype) return;
            if (classof(this) === "RegExp") {
              return !!getInternalState(this).sticky;
            }
            throw new $TypeError("Incompatible receiver, RegExp required");
          }
        });
      }
    }
  });

  // node_modules/core-js/modules/es.regexp.test.js
  var require_es_regexp_test = __commonJS({
    "node_modules/core-js/modules/es.regexp.test.js": function node_modules_coreJs_modules_esRegexpTestJs() {
      "use strict";

      require_es_regexp_exec();
      var $ = require_export();
      var call = require_function_call();
      var isCallable = require_is_callable();
      var anObject = require_an_object();
      var toString = require_to_string();
      var DELEGATES_TO_EXEC = function () {
        var execCalled = false;
        var re = /[ac]/;
        re.exec = function () {
          execCalled = true;
          return /./.exec.apply(this, arguments);
        };
        return re.test("abc") === true && execCalled;
      }();
      var nativeTest = /./.test;
      $({
        target: "RegExp",
        proto: true,
        forced: !DELEGATES_TO_EXEC
      }, {
        test: function test(S) {
          var R = anObject(this);
          var string = toString(S);
          var exec = R.exec;
          if (!isCallable(exec)) return call(nativeTest, R, string);
          var result = call(exec, R, string);
          if (result === null) return false;
          anObject(result);
          return true;
        }
      });
    }
  });

  // node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js
  var require_fix_regexp_well_known_symbol_logic = __commonJS({
    "node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js": function node_modules_coreJs_internals_fixRegexpWellKnownSymbolLogicJs(exports, module) {
      "use strict";

      require_es_regexp_exec();
      var call = require_function_call();
      var defineBuiltIn = require_define_built_in();
      var regexpExec = require_regexp_exec();
      var fails = require_fails();
      var wellKnownSymbol = require_well_known_symbol();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var SPECIES = wellKnownSymbol("species");
      var RegExpPrototype = RegExp.prototype;
      module.exports = function (KEY, exec, FORCED, SHAM) {
        var SYMBOL = wellKnownSymbol(KEY);
        var DELEGATES_TO_SYMBOL = !fails(function () {
          var O = {};
          O[SYMBOL] = function () {
            return 7;
          };
          return ""[KEY](O) !== 7;
        });
        var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function () {
          var execCalled = false;
          var re = /a/;
          if (KEY === "split") {
            var constructor = {};
            constructor[SPECIES] = function () {
              return re;
            };
            re = {
              constructor: constructor,
              flags: ""
            };
            re[SYMBOL] = /./[SYMBOL];
          }
          re.exec = function () {
            execCalled = true;
            return null;
          };
          re[SYMBOL]("");
          return !execCalled;
        });
        if (!DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || FORCED) {
          var nativeRegExpMethod = /./[SYMBOL];
          var methods = exec(SYMBOL, ""[KEY], function (nativeMethod, regexp, str, arg2, forceStringMethod) {
            var $exec = regexp.exec;
            if ($exec === regexpExec || $exec === RegExpPrototype.exec) {
              if (DELEGATES_TO_SYMBOL && !forceStringMethod) {
                return {
                  done: true,
                  value: call(nativeRegExpMethod, regexp, str, arg2)
                };
              }
              return {
                done: true,
                value: call(nativeMethod, str, regexp, arg2)
              };
            }
            return {
              done: false
            };
          });
          defineBuiltIn(String.prototype, KEY, methods[0]);
          defineBuiltIn(RegExpPrototype, SYMBOL, methods[1]);
        }
        if (SHAM) createNonEnumerableProperty(RegExpPrototype[SYMBOL], "sham", true);
      };
    }
  });

  // node_modules/core-js/internals/advance-string-index.js
  var require_advance_string_index = __commonJS({
    "node_modules/core-js/internals/advance-string-index.js": function node_modules_coreJs_internals_advanceStringIndexJs(exports, module) {
      "use strict";

      var charAt = require_string_multibyte().charAt;
      module.exports = function (S, index, unicode) {
        return index + (unicode ? charAt(S, index).length || 1 : 1);
      };
    }
  });

  // node_modules/core-js/internals/regexp-exec-abstract.js
  var require_regexp_exec_abstract = __commonJS({
    "node_modules/core-js/internals/regexp-exec-abstract.js": function node_modules_coreJs_internals_regexpExecAbstractJs(exports, module) {
      "use strict";

      var call = require_function_call();
      var anObject = require_an_object();
      var isCallable = require_is_callable();
      var classof = require_classof_raw();
      var regexpExec = require_regexp_exec();
      var $TypeError = TypeError;
      module.exports = function (R, S) {
        var exec = R.exec;
        if (isCallable(exec)) {
          var result = call(exec, R, S);
          if (result !== null) anObject(result);
          return result;
        }
        if (classof(R) === "RegExp") return call(regexpExec, R, S);
        throw new $TypeError("RegExp#exec called on incompatible receiver");
      };
    }
  });

  // node_modules/core-js/modules/es.string.match.js
  var require_es_string_match = __commonJS({
    "node_modules/core-js/modules/es.string.match.js": function node_modules_coreJs_modules_esStringMatchJs() {
      "use strict";

      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var anObject = require_an_object();
      var isObject = require_is_object();
      var toLength = require_to_length();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var getMethod = require_get_method();
      var advanceStringIndex = require_advance_string_index();
      var getRegExpFlags = require_regexp_get_flags();
      var regExpExec = require_regexp_exec_abstract();
      var stringIndexOf = uncurryThis("".indexOf);
      fixRegExpWellKnownSymbolLogic("match", function (MATCH, nativeMatch, maybeCallNative) {
        return [
        // `String.prototype.match` method
        // https://tc39.es/ecma262/#sec-string.prototype.match
        function match(regexp) {
          var O = requireObjectCoercible(this);
          var matcher = isObject(regexp) ? getMethod(regexp, MATCH) : void 0;
          if (matcher) return call(matcher, regexp, O);
          var S = toString(O);
          return new RegExp(regexp)[MATCH](S);
        },
        // `RegExp.prototype[@@match]` method
        // https://tc39.es/ecma262/#sec-regexp.prototype-@@match
        function (string) {
          var rx = anObject(this);
          var S = toString(string);
          var res = maybeCallNative(nativeMatch, rx, S);
          if (res.done) return res.value;
          var flags = toString(getRegExpFlags(rx));
          if (!~stringIndexOf(flags, "g")) return regExpExec(rx, S);
          var fullUnicode = !!~stringIndexOf(flags, "u") || !!~stringIndexOf(flags, "v");
          rx.lastIndex = 0;
          var A = [];
          var n = 0;
          var result;
          while ((result = regExpExec(rx, S)) !== null) {
            var matchStr = toString(result[0]);
            A[n] = matchStr;
            if (matchStr === "") rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
            n++;
          }
          return n === 0 ? null : A;
        }];
      });
    }
  });

  // node_modules/core-js/internals/function-apply.js
  var require_function_apply = __commonJS({
    "node_modules/core-js/internals/function-apply.js": function node_modules_coreJs_internals_functionApplyJs(exports, module) {
      "use strict";

      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var apply = FunctionPrototype.apply;
      var call = FunctionPrototype.call;
      module.exports = (typeof Reflect === "undefined" ? "undefined" : _typeof(Reflect)) == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function () {
        return call.apply(apply, arguments);
      });
    }
  });

  // node_modules/core-js/internals/get-substitution.js
  var require_get_substitution = __commonJS({
    "node_modules/core-js/internals/get-substitution.js": function node_modules_coreJs_internals_getSubstitutionJs(exports, module) {
      "use strict";

      var uncurryThis = require_function_uncurry_this();
      var toObject = require_to_object();
      var floor = Math.floor;
      var charAt = uncurryThis("".charAt);
      var replace = uncurryThis("".replace);
      var stringSlice = uncurryThis("".slice);
      var SUBSTITUTION_SYMBOLS = /\$([$&'`]|\d{1,2}|<[^>]*>)/g;
      var SUBSTITUTION_SYMBOLS_NO_NAMED = /\$([$&'`]|\d{1,2})/g;
      module.exports = function (matched, str, position, captures, namedCaptures, replacement) {
        var tailPos = position + matched.length;
        var m = captures.length;
        var symbols = SUBSTITUTION_SYMBOLS_NO_NAMED;
        if (namedCaptures !== void 0) {
          namedCaptures = toObject(namedCaptures);
          symbols = SUBSTITUTION_SYMBOLS;
        }
        return replace(replacement, symbols, function (match, ch) {
          var capture;
          switch (charAt(ch, 0)) {
            case "$":
              return "$";
            case "&":
              return matched;
            case "`":
              return stringSlice(str, 0, position);
            case "'":
              return stringSlice(str, tailPos);
            case "<":
              capture = namedCaptures[stringSlice(ch, 1, -1)];
              break;
            default:
              var n = +ch;
              if (n === 0) return match;
              if (n > m) {
                var f = floor(n / 10);
                if (f === 0) return match;
                if (f <= m) return captures[f - 1] === void 0 ? charAt(ch, 1) : captures[f - 1] + charAt(ch, 1);
                return match;
              }
              capture = captures[n - 1];
          }
          return capture === void 0 ? "" : capture;
        });
      };
    }
  });

  // node_modules/core-js/modules/es.string.replace.js
  var require_es_string_replace = __commonJS({
    "node_modules/core-js/modules/es.string.replace.js": function node_modules_coreJs_modules_esStringReplaceJs() {
      "use strict";

      var apply = require_function_apply();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var fails = require_fails();
      var anObject = require_an_object();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toLength = require_to_length();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var advanceStringIndex = require_advance_string_index();
      var getMethod = require_get_method();
      var getSubstitution = require_get_substitution();
      var getRegExpFlags = require_regexp_get_flags();
      var regExpExec = require_regexp_exec_abstract();
      var wellKnownSymbol = require_well_known_symbol();
      var REPLACE = wellKnownSymbol("replace");
      var max = Math.max;
      var min = Math.min;
      var concat = uncurryThis([].concat);
      var push = uncurryThis([].push);
      var stringIndexOf = uncurryThis("".indexOf);
      var stringSlice = uncurryThis("".slice);
      var maybeToString = function maybeToString(it) {
        return it === void 0 ? it : String(it);
      };
      var REPLACE_KEEPS_$0 = function () {
        return "a".replace(/./, "$0") === "$0";
      }();
      var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = function () {
        if (/./[REPLACE]) {
          return /./[REPLACE]("a", "$0") === "";
        }
        return false;
      }();
      var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function () {
        var re = /./;
        re.exec = function () {
          var result = [];
          result.groups = {
            a: "7"
          };
          return result;
        };
        return "".replace(re, "$<a>") !== "7";
      });
      fixRegExpWellKnownSymbolLogic("replace", function (_, nativeReplace, maybeCallNative) {
        var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? "$" : "$0";
        return [
        // `String.prototype.replace` method
        // https://tc39.es/ecma262/#sec-string.prototype.replace
        function replace(searchValue, replaceValue) {
          var O = requireObjectCoercible(this);
          var replacer = isObject(searchValue) ? getMethod(searchValue, REPLACE) : void 0;
          return replacer ? call(replacer, searchValue, O, replaceValue) : call(nativeReplace, toString(O), searchValue, replaceValue);
        },
        // `RegExp.prototype[@@replace]` method
        // https://tc39.es/ecma262/#sec-regexp.prototype-@@replace
        function (string, replaceValue) {
          var rx = anObject(this);
          var S = toString(string);
          var functionalReplace = isCallable(replaceValue);
          if (!functionalReplace) replaceValue = toString(replaceValue);
          var flags = toString(getRegExpFlags(rx));
          if (typeof replaceValue == "string" && !~stringIndexOf(replaceValue, UNSAFE_SUBSTITUTE) && !~stringIndexOf(replaceValue, "$<") && !~stringIndexOf(flags, "y")) {
            var res = maybeCallNative(nativeReplace, rx, S, replaceValue);
            if (res.done) return res.value;
          }
          var global2 = !!~stringIndexOf(flags, "g");
          var fullUnicode;
          if (global2) {
            fullUnicode = !!~stringIndexOf(flags, "u") || !!~stringIndexOf(flags, "v");
            rx.lastIndex = 0;
          }
          var results = [];
          var result;
          while (true) {
            result = regExpExec(rx, S);
            if (result === null) break;
            push(results, result);
            if (!global2) break;
            var matchStr = toString(result[0]);
            if (matchStr === "") rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
          }
          var accumulatedResult = "";
          var nextSourcePosition = 0;
          for (var i = 0; i < results.length; i++) {
            result = results[i];
            var matched = toString(result[0]);
            var position = max(min(toIntegerOrInfinity(result.index), S.length), 0);
            var captures = [];
            var replacement;
            for (var j = 1; j < result.length; j++) push(captures, maybeToString(result[j]));
            var namedCaptures = result.groups;
            if (functionalReplace) {
              var replacerArgs = concat([matched], captures, position, S);
              if (namedCaptures !== void 0) push(replacerArgs, namedCaptures);
              replacement = toString(apply(replaceValue, void 0, replacerArgs));
            } else {
              replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
            }
            if (position >= nextSourcePosition) {
              accumulatedResult += stringSlice(S, nextSourcePosition, position) + replacement;
              nextSourcePosition = position + matched.length;
            }
          }
          return accumulatedResult + stringSlice(S, nextSourcePosition);
        }];
      }, !REPLACE_SUPPORTS_NAMED_GROUPS || !REPLACE_KEEPS_$0 || REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE);
    }
  });

  // node_modules/core-js/internals/same-value.js
  var require_same_value = __commonJS({
    "node_modules/core-js/internals/same-value.js": function node_modules_coreJs_internals_sameValueJs(exports, module) {
      "use strict";

      module.exports = Object.is || function is(x, y) {
        return x === y ? x !== 0 || 1 / x === 1 / y : x !== x && y !== y;
      };
    }
  });

  // node_modules/core-js/modules/es.string.search.js
  var require_es_string_search = __commonJS({
    "node_modules/core-js/modules/es.string.search.js": function node_modules_coreJs_modules_esStringSearchJs() {
      "use strict";

      var call = require_function_call();
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var anObject = require_an_object();
      var isObject = require_is_object();
      var requireObjectCoercible = require_require_object_coercible();
      var sameValue = require_same_value();
      var toString = require_to_string();
      var getMethod = require_get_method();
      var regExpExec = require_regexp_exec_abstract();
      fixRegExpWellKnownSymbolLogic("search", function (SEARCH, nativeSearch, maybeCallNative) {
        return [
        // `String.prototype.search` method
        // https://tc39.es/ecma262/#sec-string.prototype.search
        function search(regexp) {
          var O = requireObjectCoercible(this);
          var searcher = isObject(regexp) ? getMethod(regexp, SEARCH) : void 0;
          if (searcher) return call(searcher, regexp, O);
          var S = toString(O);
          return new RegExp(regexp)[SEARCH](S);
        },
        // `RegExp.prototype[@@search]` method
        // https://tc39.es/ecma262/#sec-regexp.prototype-@@search
        function (string) {
          var rx = anObject(this);
          var S = toString(string);
          var res = maybeCallNative(nativeSearch, rx, S);
          if (res.done) return res.value;
          var previousLastIndex = rx.lastIndex;
          if (!sameValue(previousLastIndex, 0)) rx.lastIndex = 0;
          var result = regExpExec(rx, S);
          if (!sameValue(rx.lastIndex, previousLastIndex)) rx.lastIndex = previousLastIndex;
          return result === null ? -1 : result.index;
        }];
      });
    }
  });

  // node_modules/core-js/internals/a-constructor.js
  var require_a_constructor = __commonJS({
    "node_modules/core-js/internals/a-constructor.js": function node_modules_coreJs_internals_aConstructorJs(exports, module) {
      "use strict";

      var isConstructor = require_is_constructor();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function (argument) {
        if (isConstructor(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a constructor");
      };
    }
  });

  // node_modules/core-js/internals/species-constructor.js
  var require_species_constructor = __commonJS({
    "node_modules/core-js/internals/species-constructor.js": function node_modules_coreJs_internals_speciesConstructorJs(exports, module) {
      "use strict";

      var anObject = require_an_object();
      var aConstructor = require_a_constructor();
      var isNullOrUndefined = require_is_null_or_undefined();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      module.exports = function (O, defaultConstructor) {
        var C = anObject(O).constructor;
        var S;
        return C === void 0 || isNullOrUndefined(S = anObject(C)[SPECIES]) ? defaultConstructor : aConstructor(S);
      };
    }
  });

  // node_modules/core-js/modules/es.string.split.js
  var require_es_string_split = __commonJS({
    "node_modules/core-js/modules/es.string.split.js": function node_modules_coreJs_modules_esStringSplitJs() {
      "use strict";

      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var anObject = require_an_object();
      var isObject = require_is_object();
      var requireObjectCoercible = require_require_object_coercible();
      var speciesConstructor = require_species_constructor();
      var advanceStringIndex = require_advance_string_index();
      var toLength = require_to_length();
      var toString = require_to_string();
      var getMethod = require_get_method();
      var getRegExpFlags = require_regexp_get_flags();
      var regExpExec = require_regexp_exec_abstract();
      var stickyHelpers = require_regexp_sticky_helpers();
      var fails = require_fails();
      var UNSUPPORTED_Y = stickyHelpers.UNSUPPORTED_Y;
      var MAX_UINT32 = 4294967295;
      var min = Math.min;
      var push = uncurryThis([].push);
      var stringSlice = uncurryThis("".slice);
      var stringIndexOf = uncurryThis("".indexOf);
      var SPLIT_WORKS_WITH_OVERWRITTEN_EXEC = !fails(function () {
        var re = /(?:)/;
        var originalExec = re.exec;
        re.exec = function () {
          return originalExec.apply(this, arguments);
        };
        var result = "ab".split(re);
        return result.length !== 2 || result[0] !== "a" || result[1] !== "b";
      });
      var BUGGY = "abbc".split(/(b)*/)[1] === "c" ||
      // eslint-disable-next-line regexp/no-empty-group -- required for testing
      "test".split(/(?:)/, -1).length !== 4 || "ab".split(/(?:ab)*/).length !== 2 || ".".split(/(.?)(.?)/).length !== 4 ||
      // eslint-disable-next-line regexp/no-empty-capturing-group, regexp/no-empty-group -- required for testing
      ".".split(/()()/).length > 1 || "".split(/.?/).length;
      fixRegExpWellKnownSymbolLogic("split", function (SPLIT, nativeSplit, maybeCallNative) {
        var internalSplit = "0".split(void 0, 0).length ? function (separator, limit) {
          return separator === void 0 && limit === 0 ? [] : call(nativeSplit, this, separator, limit);
        } : nativeSplit;
        return [
        // `String.prototype.split` method
        // https://tc39.es/ecma262/#sec-string.prototype.split
        function split(separator, limit) {
          var O = requireObjectCoercible(this);
          var splitter = isObject(separator) ? getMethod(separator, SPLIT) : void 0;
          return splitter ? call(splitter, separator, O, limit) : call(internalSplit, toString(O), separator, limit);
        },
        // `RegExp.prototype[@@split]` method
        // https://tc39.es/ecma262/#sec-regexp.prototype-@@split
        //
        // NOTE: This cannot be properly polyfilled in engines that don't support
        // the 'y' flag.
        function (string, limit) {
          var rx = anObject(this);
          var S = toString(string);
          if (!BUGGY) {
            var res = maybeCallNative(internalSplit, rx, S, limit, internalSplit !== nativeSplit);
            if (res.done) return res.value;
          }
          var C = speciesConstructor(rx, RegExp);
          var flags = toString(getRegExpFlags(rx));
          var unicodeMatching = !!~stringIndexOf(flags, "u") || !!~stringIndexOf(flags, "v");
          if (UNSUPPORTED_Y) {
            if (!~stringIndexOf(flags, "g")) flags += "g";
          } else if (!~stringIndexOf(flags, "y")) flags += "y";
          var splitter = new C(UNSUPPORTED_Y ? "^(?:" + rx.source + ")" : rx, flags);
          var lim = limit === void 0 ? MAX_UINT32 : limit >>> 0;
          if (lim === 0) return [];
          if (S.length === 0) return regExpExec(splitter, S) === null ? [S] : [];
          var p = 0;
          var q = 0;
          var A = [];
          while (q < S.length) {
            splitter.lastIndex = UNSUPPORTED_Y ? 0 : q;
            var z = regExpExec(splitter, UNSUPPORTED_Y ? stringSlice(S, q) : S);
            var e;
            if (z === null || (e = min(toLength(splitter.lastIndex + (UNSUPPORTED_Y ? q : 0)), S.length)) === p) {
              q = advanceStringIndex(S, q, unicodeMatching);
            } else {
              push(A, stringSlice(S, p, q));
              if (A.length === lim) return A;
              for (var i = 1; i <= z.length - 1; i++) {
                push(A, z[i]);
                if (A.length === lim) return A;
              }
              q = p = e;
            }
          }
          push(A, stringSlice(S, p));
          return A;
        }];
      }, BUGGY || !SPLIT_WORKS_WITH_OVERWRITTEN_EXEC, UNSUPPORTED_Y);
    }
  });

  // node_modules/core-js/es/regexp/index.js
  var require_regexp = __commonJS({
    "node_modules/core-js/es/regexp/index.js": function node_modules_coreJs_es_regexp_indexJs() {
      "use strict";

      require_es_regexp_constructor();
      require_es_regexp_escape();
      require_es_regexp_to_string();
      require_es_regexp_dot_all();
      require_es_regexp_exec();
      require_es_regexp_flags();
      require_es_regexp_sticky();
      require_es_regexp_test();
      require_es_string_match();
      require_es_string_replace();
      require_es_string_search();
      require_es_string_split();
    }
  });

  // node_modules/core-js/stable/regexp/index.js
  var require_regexp2 = __commonJS({
    "node_modules/core-js/stable/regexp/index.js": function node_modules_coreJs_stable_regexp_indexJs(exports, module) {
      "use strict";

      var parent = require_regexp();
      module.exports = parent;
    }
  });

  // bijoy_entry.js
  var import_map = __toESM(require_map2());
  var import_set = __toESM(require_set2());
  var import_from = __toESM(require_from2());
  var import_ends_with = __toESM(require_ends_with2());
  var import_regexp = __toESM(require_regexp2());

  // bijoy_src/index.js
  var HASANTA = "\u09CD";
  var BIJOY_TO_UNICODE = {
    // --- independent vowels -------------------------------------------------
    A: "\u0985",
    // "Av" = আ is handled as a two-code sequence (see BIJOY_SEQUENCES)
    B: "\u0987",
    C: "\u0988",
    D: "\u0989",
    E: "\u098A",
    F: "\u098B",
    G: "\u098F",
    H: "\u0990",
    I: "\u0993",
    J: "\u0994",
    // --- consonants -----------------------------------------------------------
    K: "\u0995",
    L: "\u0996",
    M: "\u0997",
    N: "\u0998",
    O: "\u0999",
    P: "\u099A",
    Q: "\u099B",
    R: "\u099C",
    S: "\u099D",
    T: "\u099E",
    U: "\u099F",
    V: "\u09A0",
    W: "\u09A1",
    X: "\u09A2",
    Y: "\u09A3",
    Z: "\u09A4",
    _: "\u09A5",
    "`": "\u09A6",
    a: "\u09A7",
    b: "\u09A8",
    c: "\u09AA",
    d: "\u09AB",
    e: "\u09AC",
    f: "\u09AD",
    g: "\u09AE",
    h: "\u09AF",
    i: "\u09B0",
    j: "\u09B2",
    k: "\u09B6",
    l: "\u09B7",
    m: "\u09B8",
    n: "\u09B9",
    o: "\u09DC",
    // ড়
    p: "\u09DD",
    // ঢ়
    q: "\u09DF",
    // য়
    // --- signs ---------------------------------------------------------------
    r: "\u09CE",
    // khanda-ta
    s: "\u0982",
    // anusvara
    t: "\u0983",
    // visarga (Bijoy typists also use a lone "t" as a colon: "welq t")
    u: "\u0981",
    // chandrabindu (typed before or after the vowel sign; reordered)
    // --- vowel signs (kars); several glyph variants per sign -----------------
    v: "\u09BE",
    w: "\u09BF",
    // pre-base
    x: "\u09C0",
    y: "\u09C1",
    // ু, variant for most consonants
    z: "\u09C1",
    // ু, variant for ক চ ছ জ ট ঠ ত ... (narrow stems)
    "~": "\u09C2",
    "\u0192": "\u09C2",
    // ূ under র (রূ = iƒ)
    "\u2020": "\u09C7",
    // pre-base, word-initial glyph
    "\u2021": "\u09C7",
    // pre-base, mid-word glyph
    "\u02C6": "\u09C8",
    // pre-base, word-initial glyph
    "\u2030": "\u09C8",
    // pre-base, mid-word glyph
    "\u0160": "\u09D7",
    // au length mark: "‡" + cluster + "Š" = ৌ
    // --- kar ligatures (consonant + vowel sign in one glyph) ------------------
    "\xB8": "\u0997\u09C1",
    "\xEF": "\u09B6\u09C1",
    "\xFB": "\u09B9\u09C1",
    "\xFC": "\u09B9\u09C3",
    // --- digits --------------------------------------------------------------
    "0": "\u09E6",
    "1": "\u09E7",
    "2": "\u09E8",
    "3": "\u09E9",
    "4": "\u09EA",
    "5": "\u09EB",
    "6": "\u09EC",
    "7": "\u09ED",
    "8": "\u09EE",
    "9": "\u09EF",
    // --- punctuation -------------------------------------------------------------
    "|": "\u0964",
    // danda
    "\\": "\u0965",
    // double danda (Avro: A_DoubleDanda = "\")
    $: "\u09F3",
    // taka sign (Avro: A_Taka = "$"; UNCERTAIN in real documents)
    "\xD2": "\u201C",
    "\xD3": "\u201D",
    "\xD4": "\u2018",
    "\xD5": "\u2019",
    // also used as an apostrophe inside words: "nÕj" = হ’ল
    "\xD1": "\u2014",
    // dash (both generations); Unicode – and — are both written as Ñ
    // --- ya-phala / ra-phala -----------------------------------------------------
    "\xA8": "\u09CD\u09AF",
    // ya-phala
    "\xAA": "\u09CD\u09B0",
    // ra-phala, general
    "\xD6": "\u09CD\u09B0",
    // ra-phala under প and গ (প্র = cÖ, গ্র = MÖ)
    "\xAB": "\u09CD\u09B0",
    // ra-phala under ফ (ফ্র = d«)
    // --- first-half forms (dead consonant drawn as a half glyph) -------------
    "\xA4": "\u09AE\u09CD",
    // ম্প = ¤ú, ম্ব = ¤^, ম্ম = ¤§
    "\xAE": "\u09B7\u09CD",
    // ষ্ক = ®‹, ষ্প = ®ú
    "\xAF": "\u09B8\u09CD",
    // স্ক = ¯‹, স্থ = ¯’, স্ব = ¯^
    "\u0161": "\u09A8\u09CD",
    // ন্ত = šÍ / š—, ন্থ = š’, ন্ব = š^
    "\u203A": "\u09A8\u09CD",
    // ন্দ = ›`, ন্ট = ›U, ন্ড = ›W
    "\u02DC": "\u09A6\u09CD",
    // দ্গ = ˜M, দ্ঘ = ˜N
    "\u2122": "\u09A6\u09CD",
    // দ্ভ = ™¢
    "\u201D": "\u099A\u09CD",
    // চ্চ = ”P, চ্ছ = ”Q (contextual: a closing quote otherwise)
    "\u2022": "\u0999\u09CD",
    // ঙ্খ = •L, ঙ্ঘ = •N (contextual: a bullet otherwise)
    // --- second-half forms (consonant drawn under / after another) ------------
    "^": "\u09CD\u09AC",
    // after স ম ন ষ দ half forms: স্ব ¯^, ম্ব ¤^, ন্ব š^
    "\u0178": "\u09CD\u09AC",
    // after ধ ব হ: ধ্ব aŸ, ব্ব eŸ, হ্ব nŸ
    "\xA1": "\u09CD\u09AC",
    // after most consonants: জ্ব R¡, ত্ব Z¡
    "\xA6": "\u09CD\u09AC",
    // after শ গ প ল: শ্ব k¦
    "\xA2": "\u09CD\u09AD",
    // দ্ভ ™¢, ম্ভ ¤¢
    "\xA3": "\u09CD\u09AD\u09CD\u09B0",
    // ম্ভ্র ¤£
    "\xA5": "\u09CD\u09AE",
    // after full consonants: ত্ম Z¥, ন্ম b¥
    "\xA7": "\u09CD\u09AE",
    // after half forms: ম্ম ¤§, স্ম ¯§
    "\xAC": "\u09CD\u09B2",
    // classic ্ল
    "\xAD": "\u09CD\u09B2",
    // soft hyphen: classic ্ল variant (invisible in most apps)
    "\u0153": "\u09CD\u09A8",
    // প্ন cœ, ম্ন gœ, ন্ন bœ
    "\xE8": "\u09CD\u09A3",
    // হ্ণ nè, ক্ষ্ণ ¶è
    "\xFA": "\u09CD\u09AA",
    // ম্প ¤ú, স্প ¯ú, ষ্প ®ú
    "\u2039": "\u09CD\u0995",
    // স্ক ¯‹, ষ্ক ®‹
    "\u0152": "\u09CD\u0995\u09CD\u09B0",
    // স্ক্র ¯Œ, ষ্ক্র ®Œ
    "\xBF": "\u09CD\u09A4\u09CD\u09B0",
    // ন্ত্র š¿, স্ত্র ¯¿
    "\u2018": "\u09CD\u09A4\u09C1",
    // স্তু ¯‘, ন্তু š‘ (contextual: an opening quote otherwise)
    "\u2019": "\u09CD\u09A5",
    // স্থ ¯’, ন্থ š’ (contextual: a closing quote otherwise)
    "\u2014": "\u09CD\u09A4",
    // classic ন্ত š—, স্ত ¯— (contextual: em dash otherwise)
    // --- ligature glyphs (whole conjuncts) ----------------------------------------
    "\xB0": "\u0995\u09CD\u0995",
    "\xB1": "\u0995\u09CD\u099F",
    "\xB2": "\u0995\u09CD\u09B7\u09CD\u09AE",
    // সূক্ষ্ম m~², লক্ষ্মী j²x (the old bahar table's ক্ষ্ণ is wrong)
    "\xB3": "\u0995\u09CD\u09A4",
    "\xB4": "\u0995\u09CD\u09AE",
    // UNCERTAIN (Avro A_K_M; not seen in real text)
    "\xB5": "\u0995\u09CD\u09B0",
    "\xB6": "\u0995\u09CD\u09B7",
    // classic ক্ষ
    "\xFF": "\u0995\u09CD\u09B7",
    // modern ক্ষ (Gazette: 77x, ¶ 0x)
    "\xB7": "\u0995\u09CD\u09B8",
    "\xB9": "\u0997\u09CD\u0997",
    // UNCERTAIN: Avro says গ্গ, the bahar table says জ্ঞ
    "\xBA": "\u0997\u09CD\u09A6",
    // UNCERTAIN (Avro A_G_D)
    "\xBB": "\u0997\u09CD\u09A7",
    // দুগ্ধ `y»
    "\xBC": "\u0999\u09CD\u0995",
    "\xBD": "\u0999\u09CD\u0997",
    "\xBE": "\u099C\u09CD\u099C",
    "\xC0": "\u099C\u09CD\u099D",
    "\xC1": "\u099C\u09CD\u099E",
    "\xC2": "\u099E\u09CD\u099A",
    "\xC3": "\u099E\u09CD\u099B",
    "\xC4": "\u099E\u09CD\u099C",
    "\xC5": "\u099E\u09CD\u099D",
    "\xC6": "\u099F\u09CD\u099F",
    "\xC7": "\u09A1\u09CD\u09A1",
    "\xC8": "\u09A3\u09CD\u099F",
    "\xC9": "\u09A3\u09CD\u09A0",
    "\xCA": "\u09A3\u09CD\u09A1",
    // classic ণ্ড
    "\xCB": "\u09A4\u09CD\u09A4",
    "\xCC": "\u09A4\u09CD\u09A5",
    "\xCE": "\u09A4\u09CD\u09B0",
    "\xCF": "\u09A6\u09CD\u09A6",
    "\xD7": "\u09A6\u09CD\u09A7",
    "\xD8": "\u09A6\u09CD\u09AC",
    "\xD9": "\u09A6\u09CD\u09AE",
    "\xDA": "\u09A8\u09CD\u09A0",
    "\xDB": "\u09A8\u09CD\u09A1",
    "\xDC": "\u09A8\u09CD\u09A7",
    "\xDD": "\u09A8\u09CD\u09B8",
    "\xDE": "\u09AA\u09CD\u099F",
    "\xDF": "\u09AA\u09CD\u09A4",
    "\xE0": "\u09AA\u09CD\u09AA",
    "\xE1": "\u09AA\u09CD\u09B8",
    "\xE2": "\u09AC\u09CD\u099C",
    "\xE3": "\u09AC\u09CD\u09A6",
    "\xE4": "\u09AC\u09CD\u09A7",
    "\xE5": "\u09AD\u09CD\u09B0",
    "\xE7": "\u09AE\u09CD\u09AB",
    "\xE9": "\u09B2\u09CD\u0995",
    "\xEA": "\u09B2\u09CD\u0997",
    "\xEB": "\u09B2\u09CD\u099F",
    "\xEC": "\u09B2\u09CD\u09A1",
    "\xED": "\u09B2\u09CD\u09AA",
    "\xEE": "\u09B2\u09CD\u09AB",
    "\xF0": "\u09B6\u09CD\u099A",
    "\xF1": "\u09B6\u09CD\u099B",
    "\xF2": "\u09B7\u09CD\u09A3",
    "\xF3": "\u09B7\u09CD\u099F",
    "\xF4": "\u09B7\u09CD\u09A0",
    "\xF5": "\u09B7\u09CD\u09AB",
    "\xF6": "\u09B8\u09CD\u0996",
    "\xF7": "\u09B8\u09CD\u099F",
    "\xF9": "\u09B8\u09CD\u09AB",
    "\xFD": "\u09B9\u09CD\u09A8",
    "\xFE": "\u09B9\u09CD\u09AE"
  };
  var CP1252_C1 = ["\u20AC", "", "\u201A", "\u0192", "\u201E", "\u2026", "\u2020", "\u2021", "\u02C6", "\u2030", "\u0160", "\u2039", "\u0152", "", "\u017D", "", "", "\u2018", "\u2019", "\u201C", "\u201D", "\u2022", "\u2013", "\u2014", "\u02DC", "\u2122", "\u0161", "\u203A", "\u0153", "", "\u017E", "\u0178"];
  var U2B_VOWELS = {
    "\u0985": "A",
    "\u0986": "Av",
    "\u0987": "B",
    "\u0988": "C",
    "\u0989": "D",
    "\u098A": "E",
    "\u098B": "F",
    "\u098F": "G",
    "\u0990": "H",
    "\u0993": "I",
    "\u0994": "J"
  };
  var U2B_CONSONANTS = {
    "\u0995": "K",
    "\u0996": "L",
    "\u0997": "M",
    "\u0998": "N",
    "\u0999": "O",
    "\u099A": "P",
    "\u099B": "Q",
    "\u099C": "R",
    "\u099D": "S",
    "\u099E": "T",
    "\u099F": "U",
    "\u09A0": "V",
    "\u09A1": "W",
    "\u09A2": "X",
    "\u09A3": "Y",
    "\u09A4": "Z",
    "\u09A5": "_",
    "\u09A6": "`",
    "\u09A7": "a",
    "\u09A8": "b",
    "\u09AA": "c",
    "\u09AB": "d",
    "\u09AC": "e",
    "\u09AD": "f",
    "\u09AE": "g",
    "\u09AF": "h",
    "\u09B0": "i",
    "\u09B2": "j",
    "\u09B6": "k",
    "\u09B7": "l",
    "\u09B8": "m",
    "\u09B9": "n",
    "\u09DC": "o",
    "\u09DD": "p",
    "\u09DF": "q"
  };
  var U2B_SIGNS = {
    "\u09CE": "r",
    "\u0982": "s",
    "\u0983": "t",
    "\u0981": "u",
    "\u09E6": "0",
    "\u09E7": "1",
    "\u09E8": "2",
    "\u09E9": "3",
    "\u09EA": "4",
    "\u09EB": "5",
    "\u09EC": "6",
    "\u09ED": "7",
    "\u09EE": "8",
    "\u09EF": "9",
    "\u0964": "|",
    "\u0965": "\\",
    "\u09F3": "$",
    // Curly quotes must not pass through: in SutonnyMJ “ ” ‘ ’ are the glyphs
    // ু, চ্, ্তু, ্থ.
    "\u201C": "\xD2",
    "\u201D": "\xD3",
    "\u2018": "\xD4",
    "\u2019": "\xD5",
    // Dashes and the ellipsis are glyph codes too (ু, ্ত, ৃ): use Bijoy's dash
    // and three dots.
    "\u2013": "\xD1",
    "\u2014": "\xD1",
    "\u2026": "..."
  };
  var U2B_CONJUNCTS = {
    // ক
    "\u0995\u09CD\u0995": "\xB0",
    "\u0995\u09CD\u099F": "\xB1",
    "\u0995\u09CD\u09A4": "\xB3",
    "\u0995\u09CD\u09B0": "\xB5",
    "\u0995\u09CD\u09B8": "\xB7",
    "\u0995\u09CD\u09B7": {
      modern: "\xFF",
      classic: "\xB6"
    },
    "\u0995\u09CD\u09B7\u09CD\u09AE": "\xB2",
    "\u0995\u09CD\u09AE": "K\xA5",
    // ´ is UNCERTAIN, so write the safe half+second-half form
    // গ ঘ ঙ
    "\u0997\u09CD\u09A7": "\xBB",
    "\u0997\u09CD\u0997": "\xB9",
    // UNCERTAIN: Avro's font table; no other way to draw it without "&"
    "\u0997\u09CD\u09A6": "\xBA",
    // UNCERTAIN: Avro's font table (বাগ্দত্তা)
    "\u0999\u09CD\u0995": "\xBC",
    "\u0999\u09CD\u0997": "\xBD",
    "\u0999\u09CD\u0996": "\u2022L",
    "\u0999\u09CD\u0998": "\u2022N",
    "\u0999\u09CD\u0995\u09CD\u09B7": {
      modern: "\u2022\xFF",
      classic: "\u2022\xB6"
    },
    // চ জ ঞ
    "\u099A\u09CD\u099A": "\u201DP",
    "\u099A\u09CD\u099B": "\u201DQ",
    "\u099A\u09CD\u099B\u09CD\u09AC": "\u201DQ\xA1",
    "\u099A\u09CD\u099E": "\u201DT",
    "\u099C\u09CD\u099C": "\xBE",
    "\u099C\u09CD\u099C\u09CD\u09AC": "\xBE\xA1",
    "\u099C\u09CD\u099D": "\xC0",
    "\u099C\u09CD\u099E": "\xC1",
    "\u099E\u09CD\u099A": "\xC2",
    "\u099E\u09CD\u099B": "\xC3",
    "\u099E\u09CD\u099C": "\xC4",
    "\u099E\u09CD\u099D": "\xC5",
    // ট ড ণ
    "\u099F\u09CD\u099F": "\xC6",
    "\u09A1\u09CD\u09A1": "\xC7",
    "\u09A3\u09CD\u099F": "\xC8",
    "\u09A3\u09CD\u09A0": "\xC9",
    "\u09A3\u09CD\u09A1": {
      modern: "\xD0",
      classic: "\xCA"
    },
    // ত থ দ ধ
    "\u09A4\u09CD\u09A4": "\xCB",
    "\u09A4\u09CD\u09A4\u09CD\u09AC": "\xCB\xA1",
    "\u09A4\u09CD\u09A5": "\xCC",
    "\u09A4\u09CD\u09B0": "\xCE",
    "\u09A4\u09CD\u09AE": {
      modern: "Z\xA5",
      classic: "\xCD"
    },
    "\u09A6\u09CD\u09A6": "\xCF",
    "\u09A6\u09CD\u09A7": "\xD7",
    "\u09A6\u09CD\u09AC": "\xD8",
    "\u09A6\u09CD\u09AE": "\xD9",
    "\u09A6\u09CD\u09AD": "\u2122\xA2",
    "\u09A6\u09CD\u0997": "\u02DCM",
    "\u09A6\u09CD\u0998": "\u02DCN",
    // ন
    "\u09A8\u09CD\u09A0": "\xDA",
    "\u09A8\u09CD\u09A1": "\xDB",
    "\u09A8\u09CD\u09A7": "\xDC",
    "\u09A8\u09CD\u09B8": "\xDD",
    "\u09A8\u09CD\u09A4": {
      modern: "\u0161\xCD",
      classic: "\u0161\u2014"
    },
    "\u09A8\u09CD\u09A4\u09CD\u09B0": "\u0161\xBF",
    "\u09A8\u09CD\u09A5": "\u0161\u2019",
    "\u09A8\u09CD\u09A6": "\u203A`",
    "\u09A8\u09CD\u099F": "\u203AU",
    "\u09A8\u09CD\u09AC": "\u0161^",
    "\u09A8\u09CD\u09A6\u09CD\u09AC": "\u203A\xD8",
    "\u09A8\u09CD\u09A4\u09CD\u09AC": {
      modern: "\u0161\xCD\xA1",
      classic: "\u0161\u2014\xA1"
    },
    // প ফ ব ভ ম
    "\u09AA\u09CD\u099F": "\xDE",
    "\u09AA\u09CD\u09A4": "\xDF",
    "\u09AA\u09CD\u09AA": "\xE0",
    "\u09AA\u09CD\u09B8": "\xE1",
    "\u09AC\u09CD\u099C": "\xE2",
    "\u09AC\u09CD\u09A6": "\xE3",
    "\u09AC\u09CD\u09A7": "\xE4",
    "\u09AD\u09CD\u09B0": "\xE5",
    "\u09AE\u09CD\u09A8": "g\u0153",
    "\u09AE\u09CD\u09AB": "\xE7",
    "\u09AE\u09CD\u09AA": "\xA4\xFA",
    "\u09AE\u09CD\u09AC": "\xA4^",
    "\u09AE\u09CD\u09AD": "\xA4\xA2",
    "\u09AE\u09CD\u09AD\u09CD\u09B0": "\xA4\xA3",
    "\u09AE\u09CD\u09AE": "\xA4\xA7",
    "\u09AE\u09CD\u09B2": {
      modern: "\xA4\xF8",
      classic: "\xA4\xAC"
    },
    // ল শ ষ স হ
    "\u09B2\u09CD\u0995": "\xE9",
    "\u09B2\u09CD\u0997": "\xEA",
    "\u09B2\u09CD\u099F": "\xEB",
    "\u09B2\u09CD\u09A1": "\xEC",
    "\u09B2\u09CD\u09AA": "\xED",
    "\u09B2\u09CD\u09AB": "\xEE",
    "\u09B6\u09CD\u099A": "\xF0",
    "\u09B6\u09CD\u099B": "\xF1",
    "\u09B7\u09CD\u09A3": "\xF2",
    "\u09B7\u09CD\u099F": "\xF3",
    "\u09B7\u09CD\u09A0": "\xF4",
    "\u09B7\u09CD\u09AB": "\xF5",
    "\u09B7\u09CD\u0995": "\xAE\u2039",
    "\u09B7\u09CD\u09AA": "\xAE\xFA",
    "\u09B7\u09CD\u09AE": "\xAE\xA7",
    "\u09B7\u09CD\u0995\u09CD\u09B0": "\xAE\u0152",
    "\u09B8\u09CD\u0996": "\xF6",
    "\u09B8\u09CD\u099F": "\xF7",
    "\u09B8\u09CD\u09AB": "\xF9",
    "\u09B8\u09CD\u0995": "\xAF\u2039",
    "\u09B8\u09CD\u0995\u09CD\u09B0": "\xAF\u0152",
    "\u09B8\u09CD\u09A4": {
      modern: "\xAF\xCD",
      classic: "\xAF\u2014"
    },
    "\u09B8\u09CD\u09A4\u09CD\u09B0": "\xAF\xBF",
    "\u09B8\u09CD\u09A5": "\xAF\u2019",
    "\u09B8\u09CD\u09AA": "\xAF\xFA",
    "\u09B8\u09CD\u09AC": "\xAF^",
    "\u09B8\u09CD\u09AE": "\xAF\xA7",
    "\u09B8\u09CD\u09B2": {
      modern: "\xAF\xF8",
      classic: "\xAF\xAC"
    },
    "\u09B9\u09CD\u09A8": "\xFD",
    "\u09B9\u09CD\u09AE": "\xFE"
  };
  var U2B_FIRST_HALF = {
    "\u09AE": "\xA4",
    "\u09B7": "\xAE",
    "\u09B8": "\xAF",
    "\u099A": "\u201D",
    "\u0999": "\u2022",
    "\u09A8": "\u203A",
    // 'š' before ত থ ব (and ্ত্র ্তু)
    "\u09A6": "\u02DC"
    // '™' before ভ
  };
  var U2B_SECOND_HALF = {
    "\u09AF": "\xA8",
    "\u09B0": "\xAA",
    "\u09AC": "\xA1",
    "\u09AE": "\xA5",
    "\u09B2": "\xF8",
    "\u09A8": "\u0153",
    "\u09A3": "\xE8",
    "\u0995": "\u2039",
    "\u09A4": "\xCD",
    "\u09A5": "\u2019",
    "\u09AD": "\xA2",
    "\u09AA": "\xFA",
    "\u0995\u09CD\u09B0": "\u0152",
    "\u09A4\u09CD\u09B0": "\xBF",
    "\u09AD\u09CD\u09B0": "\xA3"
  };
  var U2B_WIDE_KAR_CONSONANTS = "\u0996\u0997\u0998\u09A3\u09A5\u09A6\u09A7\u09A8\u09AA\u09AC\u09AE\u09AF\u09B0\u09B2\u09B6\u09B7\u09B8\u09B9\u09DF";
  var BIJOY_FONT_NAMES = ["SutonnyMJ", "SutonnyOMJ", "SutonnyCMJ", "SutonnyEMJ", "SutonnySushreeMJ", "SutonnySushreeOMJ", "AnandaMJ", "AtraiMJ", "BhagirathiMJ", "BongshaiMJ", "BurigangaMJ", "ChandrabatiMJ", "ChandrabatiOMJ", "ChitraMJ", "DhakaMJ", "DhanshirhiMJ", "GangaMJ", "GoomtiMJ", "GorayMJ", "IchamotiMJ", "JamunaMJ", "JomunaMJ", "KarnaphuliMJ", "KarotoaMJ", "KongshoMJ", "MadhumatiMJ", "MeghnaMJ", "MohanandaMJ", "MoyurakshiMJ", "PadmaMJ", "ProtikMJ", "RupshaMJ", "SalimarMJ", "SandhyaMJ", "ShitalakshyaMJ", "SugondhaMJ", "SulekhaMJ", "SurmaMJ", "TeestaMJ", "TitasMJ", "TuragMJ", "BijoyMJ"];
  var EN_WORDS =
  // function words, pronouns, auxiliaries
  "a about above across after again against ago all almost alone along already also although always am among an and another any anybody anyone anything anyway anywhere are around as at away back be because been before behind being below beside besides between beyond both but by can cannot could did do does doing done down during each either else enough even ever every everybody everyone everything everywhere except few for from further had has have having he her here hers herself him himself his how however i if in inside instead into is it its itself just least less like many may me might mine more most much must my myself near neither never no nobody none nor not nothing now of off often on once one only onto or other others otherwise our ours ourselves out outside over own per perhaps please quite rather same several shall she should since so some somebody someone something sometimes somewhere soon still such than that the their theirs them themselves then there therefore these they this those though through throughout thus till to together too toward towards under unless until up upon us very via was we well were what whatever when whenever where wherever whether which while who whoever whole whom whose why will with within without would yes yet you your yours yourself yourselves ate awoke became began begun bent bet bit bitten blew blown bore born bought bound bred broke broken brought built burnt burst caught chose chosen clung came cost crept cut dealt dug dove drew drawn dreamt drank drunk drove driven eaten fell fallen fed felt fought found fled flew flown forbade forbidden forgot forgotten forgave forgiven froze frozen gave given went gone got gotten grew grown hung heard hid hidden hit held hurt kept knelt knew known laid led leant leapt learnt left lent let lay lain lit lost made meant met mistook paid proved put quit read rode ridden rang rung rose risen ran said saw seen sought sold sent set shook shaken shed shone shot showed shown shrank shut sang sung sank sunk sat slept slid spoke spoken sped spent spun spat split spread sprang stood stole stolen stuck stung struck strove swore sworn swept swam swum swung took taken taught tore torn told thought threw thrown understood undertook woke woken wore worn wove won wound wrote written children men women people feet teeth geese mice data criteria phenomena media analyses ability able abroad absence absent absolute absolutely absorb abstract abuse academic academy accept acceptable acceptance access accessible accident accommodation accompany accomplish accord accordance according account accountant accounting accuracy accurate accuse achieve achievement acid acknowledge acquire acquisition acre act action active activity actor actress actual actually adapt add addition additional address adequate adjust adjustment administration administrative administrator admire admission admit adopt adult advance advanced advantage adventure advertise advertisement advertising advice advise adviser advisor advocate affair affect afford afraid afternoon afterwards age agency agenda agent aggressive agree agreement agricultural agriculture ahead aid aim air aircraft airline airport alarm album alcohol alert alike alive allocate allocation allow allowance ally alongside alter alternative amazing ambassador ambition ambulance amend amendment amount amuse analysis analyst analyze analyse ancient anger angle angry animal annex announce announcement annual answer anticipate anxiety anxious apart apartment apologize apology apparent apparently appeal appear appearance appendix apple applicant application apply appoint appointment appreciate approach appropriate approval approve approximately april architect architecture area argue argument arise arm armed army arrange arrangement arrest arrival arrive arrow art article artificial artist artistic ask aspect assault assembly assess assessment asset assign assignment assist assistance assistant associate association assume assumption assure atmosphere attach attachment attack attempt attend attendance attention attitude attorney attract attraction attractive audience audio audit auditor august aunt author authority authorize auto automatic automatically autumn availability available average avoid award aware awareness awful baby bachelor background backup bad badly bag bake balance ball ban band bank banker banking bar barrier base baseball based basic basically basis basket bath bathroom battery battle bay beach bean bear beat beautiful beauty become bed bedroom beer beg begin beginning behalf behave behavior behaviour belief believe bell belong beloved belt bench beneficial beneficiary benefit best bet better bicycle bid big bike bill billion bin biology bird birth birthday bit bite bitter black blade blame blank blind block blog blood blow blue board boat body boil bold bomb bond bone bonus book booking boost boot border bored boring borrow boss both bother bottle bottom bounce boundary bowl box boy brain branch brand brave bread break breakfast breast breath breathe brick bridge brief briefly bright brilliant bring broad broadcast brother brown brush budget buffer bug build builder building bulk bullet bunch burden bureau burn bus bush business businessman busy butter button buy buyer cab cabin cabinet cable cafe cake calculate calculation calculator calendar call calm camera camp campaign campus cancel cancer candidate candle cap capable capacity capital captain capture car carbon card care career careful carefully carpet carry cart cartoon case cash cast casual cat catalog catalogue catch category cattle cause caution cease ceiling celebrate celebration cell cellphone center centre central century ceremony certain certainly certificate certification certify chain chair chairman chairperson challenge chamber champion championship chance change channel chapter character characteristic charge charity chart charter chase chat cheap check checklist cheek cheese chemical chemistry cheque chest chicken chief child childhood chip chocolate choice choose church cigarette cinema circle circular circumstance citizen citizenship city civil civilian claim clarify class classic classical classification classify classroom clean clear clearly clerk clever click client climate climb clinic clinical clock close closely clothes clothing cloud club clue cluster coach coal coast coat code coffee cognitive cold collaborate collapse colleague collect collection collective collector college colonel colony color colour column combat combination combine come comedy comfort comfortable command commander comment commerce commercial commission commissioner commit commitment committee commodity common commonly communicate communication community company comparable compare comparison compensation compete competent competition competitive competitor compile complain complaint complete completely completion complex compliance complicated comply component compose composition compound comprehensive comprise compromise compulsory computer computing concentrate concentration concept concern concerned concert conclude conclusion concrete condition conduct conference confidence confident confidential confirm confirmation conflict confuse confusion congratulate congress connect connection conscious consent consequence consequently conservation conservative consider considerable consideration consist consistent constant constantly constitute constitution constitutional construct construction consult consultant consultation consume consumer consumption contact contain container contemporary content contest context continent continue continuous contract contractor contrast contribute contribution control controller controversial convenient convention conventional conversation conversion convert convince cook cookie cool cooperate cooperation cooperative coordinate coordinator cope copy copyright core corner corporate corporation correct correction correctly correspond correspondence cost cotton cough council councillor counsel counselor count counter country county couple courage course court cousin cover coverage cow crack craft crash crazy cream create creation creative creature credit crew crime criminal crisis critical criticism criticize crop cross crowd crucial cry cultural culture cup cure curious currency current currently curriculum custom customer customs cut cycle dad daily damage dance danger dangerous dare dark data database date daughter day dead deadline deal dealer dear death debate debt decade december decent decide decision declaration declare decline decrease dedicate deep deeply default defeat defence defend defense deficit define definitely definition degree delay delegate delegation delete deliberately delicate delight deliver delivery demand democracy democratic demonstrate demonstration deny department departure depend dependent deposit depth deputy derive describe description desert deserve design designer desire desk desktop despite destination destroy destruction detail detailed detect detection determination determine develop developer development device devote diagram dial dialog dialogue diary dictionary die diet differ difference different differently difficult difficulty dig digital dimension dinner direct direction directly director directory dirty disability disabled disadvantage disagree disappear disaster discipline discount discover discovery discuss discussion disease dish dismiss disorder display dispose disposal dispute distance distinct distinction distinguish distribute distribution district disturb diverse divide division divorce doctor doctorate document documentation dog dollar domain domestic dominant donate donation donor door dose double doubt download dozen draft drag drama dramatic draw drawing dream dress drink drive driver drop drug dry due dull duplicate duration during dust duty dynamic eager ear early earn earnings earth ease easily east eastern easy eat economic economics economy edge edit edition editor editorial educate educated education educational effect effective effectively efficiency efficient effort egg eight eighteen eighty elderly elect election electric electrical electricity electronic electronics element elementary elephant eleven eligible eligibility eliminate email embassy emerge emergency emotion emotional emphasis emphasize empire employ employee employer employment empty enable encounter encourage end ending enemy energy enforce enforcement engage engagement engine engineer engineering english enhance enjoy enormous enquiry ensure enter enterprise entertainment enthusiasm entire entirely entitle entity entrance entry envelope environment environmental episode equal equally equipment equivalent era error escape especially essay essential establish establishment estate estimate ethnic evaluate evaluation evening event eventually evidence evil exact exactly exam examination examine example exceed excellent exception exchange excite excited exciting exclude exclusive excuse execute execution executive exercise exhibition exist existence existing exit expand expansion expect expectation expenditure expense expensive experience experiment expert expertise explain explanation explore export expose exposure express expression extend extension extensive extent external extra extract extraordinary extreme extremely eye face facebook facility fact factor factory faculty fail failure fair fairly faith fall false familiar family famous fan fancy far farm farmer fashion fast fat father fault favor favour favorite favourite fear feature february federal fee feed feedback feel feeling fellow female fence festival fever few fiction field fifteen fifth fifty fight fighter figure file fill film filter final finally finance financial find finding fine finger finish fire firm first fiscal fish fit five fix fixed flag flat flexible flight float flood floor flow flower fly focus fold folder folk follow following food foot football force foreign forest forever forget forgive fork form formal format former formula forth fortune forum forward foundation founder four fourteen fourth fraction frame framework free freedom freeze frequency frequent frequently fresh friday fridge friend friendly friendship front fruit fuel full fully fun function fund fundamental funding funeral funny furniture future gain gallery game gap garage garden gas gate gather gazette gear gender general generally generate generation generous gentle gentleman genuine geography get ghost giant gift girl give glad glass global glove go goal god gold golden golf good goods govern governance government governor grab grade gradually graduate graduation grain grand grandfather grandmother grant graph graphic graphics grass grateful grave great green greet grey gray grocery gross ground group grow growth guarantee guard guess guest guidance guide guideline guilty guitar gun guy habit hair half hall hand handle handling hang happen happy hard hardly hardware harm hat hate head headline headquarters health healthy hear hearing heart heat heaven heavy height hello help helpful hence heritage hero hesitate hi hide high highlight highly highway hill hire historic historical history hold holder holiday hollow holy home homework honest honey honor honour hope horizon horrible horse hospital host hot hotel hour house household housing huge human humor hundred hunger hungry hunt hurry husband hydrogen ice icon idea ideal identical identification identify identity ignore ill illegal illness illustrate image imagination imagine immediate immediately immigrant immigration impact implement implementation implication imply import importance important impose impossible impress impression impressive improve improvement incentive inch incident include including income incorporate increase increasingly incredible indeed independence independent index indicate indication indicator individual indoor industrial industry inevitable infant infection inflation influence inform informal information infrastructure ingredient initial initially initiative injury inner innocent innovation input inquiry insert insist inspect inspection inspector install installation instance instant institute institution institutional instruction instructor instrument insurance intellectual intelligence intelligent intend intense intention interaction interest interested interesting interface interim internal international internet interpret interpretation interval intervention interview introduce introduction invest investigate investigation investment investor invitation invite invoice involve involvement iron island issue item jacket jail january job join joint joke journal journalist journey joy judge judgment judgement juice july jump june junior jury justice justify keen keep key keyboard kick kid kill kind king kiss kit kitchen knee knife knock know knowledge lab label labor labour laboratory lack lady lake land landscape language laptop large largely last late later latest latter laugh launch law lawyer lay layer layout lazy lead leader leadership leading leaf league lean learn learning lease leave lecture lecturer left leg legacy legal legislation leisure lemon lend length lesson letter level liability liberal library licence license lid lie life lifestyle lift light likely limit limitation limited line link lip liquid list listen literacy literally literature little live lively living load loan local locate location lock log login logo logout lonely long look loose lord lose loss lot loud love lovely lover low lower loyal luck lucky lunch lung luxury machine mad magazine magic mail main mainly maintain maintenance major majority make maker male mall man manage management manager mandatory manner manual manufacture manufacturer manufacturing map march margin mark marker market marketing marriage married marry mass massive master match mate material mathematics maths matter maximum maybe mayor meal mean meaning means meanwhile measure measurement meat mechanism medal medical medicine medium meet meeting member membership memo memorandum memory mental mention menu mercy mere merely merge merit message metal meter method metre middle midnight might mild mile military milk million mind minimum minister ministry minor minority minute miracle mirror miss missing mission mistake mix mixed mixture mobile mode model modem moderate modern modify module mom moment monday money monitor month monthly mood moon moral morning mortgage mother motion motivate motivation motor mount mountain mouse mouth move movement movie moving mrs ms mr multiple municipal murder muscle museum music musical muslim mutual mystery nail naked name narrow nation national nationality native natural naturally nature navy nearby nearly neat necessarily necessary neck need negative negotiate negotiation neighbor neighbour neighborhood nephew nerve nervous net network neutral new newly news newspaper next nice niece night nine nineteen ninety noise noisy nominate nomination nominee non normal normally north northern nose note notebook notice notification notify novel november number numerous nurse nursery nut object objection objective obligation observation observe obtain obvious obviously occasion occasionally occupation occupy occur ocean october odd offence offense offer office officer official offline oil okay ok old online open opening operate operation operational operator opinion opponent opportunity oppose opposite opposition option optional orange order ordinary organ organic organisation organise organization organize orientation origin original originally outcome outdoor outline output outstanding overall overcome overseas overtime owe owner ownership oxygen pace pack package page pain paint painting pair palace pale panel panic paper paragraph parent park parking parliament part participant participate participation particular particularly partly partner partnership party pass passage passenger passion passport password past patch path patience patient pattern pause pay payable payment peace peaceful peak pen penalty pencil pending pension percent percentage perfect perfectly perform performance period permanent permission permit person personal personally personnel perspective persuade pet petition petrol phase philosophy phone photo photograph photographer phrase physical physically physician physics piano pick picture pie piece pig pile pilot pin pink pipe pitch pity place plain plan plane planet planning plant plastic plate platform play player pleasant pleased pleasure pledge plenty plot plus pocket poem poet poetry point police policy polite political politician politics poll pollution pool poor pop popular population port portal portfolio portion position positive possess possession possibility possible possibly post postal poster postpone pot potato potential pound pour poverty powder power powerful practical practice practise praise pray prayer precise precisely predict prefer preference pregnant preliminary premier premises premium preparation prepare prescribe presence present presentation preserve president press pressure presume pretend pretty prevent prevention previous previously price pride priest primary prime prince princess principal principle print printer printing prior priority prison prisoner privacy private privilege prize probably problem procedure proceed proceeding process processing produce producer product production productive profession professional professor profile profit program programme programming progress prohibit project promise promote promotion prompt proof proper properly property proportion proposal propose prosecution prospect protect protection protest proud prove provide provided provider province provision public publication publicity publish publisher pull punish punishment pupil purchase pure purple purpose pursue push qualification qualified qualify quality quantity quarter queen query question questionnaire queue quick quickly quiet quote race racial radio rail railway rain raise range rank rapid rapidly rare rarely rate ratio raw reach react reaction reader reading ready real realistic reality realize realise really reason reasonable recall receipt receive receiver recent recently reception recipient recognition recognize recommend recommendation record recording recover recovery recruit recruitment red reduce reduction redundant refer referee reference reflect reform refugee refund refuse regard regarding region regional register registered registrar registration regret regular regularly regulate regulation reject relate related relation relationship relative relatively relax release relevant reliable relief relieve religion religious reluctant rely remain remaining remark remarkable remember remind reminder remote removal remove renew renewal rent repair repeat replace replacement reply report reporter represent representation representative republic reputation request require requirement rescue research researcher reservation reserve resident residential resign resignation resist resistance resolution resolve resort resource respect respective respectively respond response responsibility responsible rest restaurant restore restrict restriction result retail retain retire retired retirement return reveal revenue reverse review revise revision revolution reward rice rich rid ride right ring rise risk river road rock role roll romantic roof room root rope rough round route routine row royal rub rubbish rude ruin rule ruler rumour run rural rush sad safe safety sake salary sale salt sample sanction sand satellite satisfaction satisfied satisfy saturday sauce save saving savings say scale scan scanner scenario scene schedule scheme scholar scholarship school science scientific scientist scope score screen script sea seal search season seat second secondary secret secretary section sector secure security see seed seek seem segment seize select selection self sell seller seminar senate senator send senior sense sensitive sentence separate separately september sequence series serious seriously servant serve server service session settle settlement seven seventeen seventy severe sex sexual shade shadow shake shall shape share shareholder sharp sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop shopping shore short shortly shot shoulder shout show shower shut sick side sight sign signal signature significance significant significantly signed silence silent silk silly silver similar similarly simple simply sing singer single sink sir sister site situation six sixteen sixty size skill skin sky sleep slide slight slightly slip slow slowly small smart smell smile smoke smooth snake snow social society soft software soil soldier sole solid solution solve son song sophisticated sorry sort soul sound soup source south southern space spare speak speaker special specialist specific specifically specify speech speed spell spend spirit spiritual split sponsor sport spot spread spring square stable staff stage stair stake stamp stand standard star start state statement station statistic statistics status stay steady steal steel step stick stock stomach stone stop storage store storm story straight strange stranger strategic strategy stream street strength strengthen stress stretch strict strike string strip stroke strong strongly structure struggle student studio study stuff stupid style subject submission submit subscribe subscription subsequent subsidy substance substantial succeed success successful successfully sudden suddenly suffer sufficient sugar suggest suggestion suit suitable sum summary summer summit sun sunday super superior supervise supervision supervisor supply support supporter suppose supreme sure surely surface surgery surname surplus surprise surprised surround surrounding survey survival survive suspect suspend suspension sustainable swear sweet swim switch symbol sympathy symptom system systematic table tablet tackle tag tail take tale talent talk tall tank tap tape target task taste tax taxi tea teach teacher teaching team tear technical technique technology teen telephone television tell temperature temple temporary tend tendency tender tennis tension tent term terminal terrible territory terror terrorist test testing text textbook thank thanks theatre theater theme theory therapy thick thief thin thing think third thirsty thirteen thirty thought thousand thread threat threaten three throat throw thursday ticket tidy tie tight time timetable tiny tip tired title today toe toilet tomorrow tone tongue tonight tool tooth top topic total totally touch tough tour tourism tourist towel tower town toy trace track trade trader trading tradition traditional traffic tragedy train trainee trainer training transaction transfer transform transition translate translation transmit transparent transport transportation trap travel treasure treasurer treasury treat treatment treaty tree tremendous trend trial tribe trick trip troop trouble truck true truly trust trustee truth try tube tuesday tune turn tutor twelve twenty twice twin two type typical typically tyre ugly ultimate ultimately umbrella unable uncle uncomfortable understand understanding unemployed unemployment unexpected unfair unfortunately uniform union unique unit unite united unity universal universe university unknown unlike unlikely unusual update upgrade upload upper upset upstairs urban urge urgent usage use used useful user usual usually utility vacancy vacation valid validity valley valuable value van variable variation variety various vary vast vegetable vehicle venture venue verify version versus vessel veteran via victim victory video view viewer village violence violent virtual virus visa visible vision visit visitor visual vital voice volume voluntary volunteer vote voter voucher wage wait waiter wake walk wall wallet want war warm warn warning warranty wash waste watch water wave way weak wealth weapon wear weather web website wedding wednesday week weekend weekly weigh weight weird welcome welfare west western wet wheel whereas white wide widely wife wild willing win wind window wine wing winner winter wire wise wish withdraw withdrawal witness woman wonder wonderful wood wooden word work worker working workplace workshop world worried worry worse worst worth worthy wound wrap write writer writing wrong yard yeah year yearly yellow yesterday young youth zero zone zoom about account acrobat add adobe admin agent ai ajax alt android api app apps apple archive attachment audio avro backup bangla bangladesh bar barcode beta bijoy bing bit bkash blackberry blog blogger bluetooth bold bookmark boot bootstrap brac broadband browser bug bullet byte cache camera canva captcha cc checkbox chrome chromebook click clipboard cloud cmd codec comma compress compressed compression config configure console converter cookie cpu crop css csv ctrl cursor cyber dashboard debug decrypt delete desktop dialog dhaka digital docs docx domain dot dotnet download dpi drive dropbox dropdown dvd ebook ecommerce edge edit editor email emoji encrypt encryption enter error esc ethernet excel exe export extension facebook fax feed file filename filter firefox firewall flash folder font footer format forum frame freeware gallery gb gif github gmail google gps grameenphone graphics grid gui hack hacker hashtag header helpline homepage host hosting hotline html http https huawei hyperlink icon ict ieee imo inbox indesign index install instagram internet intranet ios ip iphone ipad italic java javascript jpeg jpg js json kb kernel keyboard keyword kindle kova kovapdf laptop layout lenovo linkedin linux localhost login logout mac macbook macos malware margin mb media megabyte menu merge messenger meta microsoft modem monitor motherboard mouse mozilla mp mpeg ms msword multimedia mysql nagad netflix netbook newsletter nikosh nokia notepad notepadplus nvidia ocr office offline onedrive online opera oppo oracle orientation outlook overlay pagination paint password paste patch pathao payoneer paypal pc pdf pdfs pen pendrive photoshop php pixel pixels playstore plugin png podcast popup portal portrait powerpoint ppt pptx preview printer processor profile programmer proxy publisher python qr query ram realme redo refresh register reload remote render reset resize resolution restore robi rom rotate router rss safari samsung sans scan scanner screenshot scroll sdk sd search selfie seo serif server setup sharepoint shortcut sidebar signin signout signup sim sitemap skype slack slideshow sms smartphone snapchat software spam spreadsheet sql ssd ssl startup storage submit subtitle sutonny sutonnymj symbian sync tab tablet tag taskbar teams telegram teletalk template terminal textbox thumbnail tiff tiktok timeline toolbar toolkit touchpad tweet twitter txt typeface typing ubuntu uber undo unicode uninstall unlock unzip upazila upload url usb username utf ux ui validate vector verify viber video vimeo virus vivo vpn walton wallpaper web webcam webinar webmail webpage webp website whatsapp widget wifi wiki wikipedia windows wireless wizard word wordpress workbook worksheet www xiaomi xls xlsx xml yahoo youtube zip abandon abbey absorb abundant academy accent accessory accidental acclaim accustomed ache acquaint acre acting adapter addict adjacent admiral adolescent adore adorable adverse aerial affection affordable afloat agile aging agony ahead aide aisle alarm alias alien align alley allergy alliance alligator alphabet altar alumni amateur amber ambiguous ample anchor ankle anniversary annoy antenna anthem antique anybody apron aquarium arch arena armour armor arrogant arrow artwork ash ashamed aside asleep assemble assert asthma astonish astronaut athlete atom attic auction aunt autograph avenue avocado await awake awkward axe axis bacon badge bait bakery balcony bald ballet balloon ballot bamboo banana bandage bang banner banquet bare bargain bark barn barrel basin bat batch bathe bead beak beam beard beast bee beef beetle beggar belly berry bias bible bid billion bin bingo biscuit blanket blast blaze bleed blend bless blink bliss blossom blouse blunt blur blush boast bold bolt bomb bonnet boom booth bore borrow bosom bottle boulder bow bowel brace bracelet bracket brake bran brass bravery breed breeze brew bribe bride brisk broom brow bruise brutal bubble bucket buckle bud buddy bulb bull bullet bump bundle burger burglar burst butcher butterfly buzz cabbage cactus cage calf calorie camel canal canoe canvas canyon cape carbon cargo carrot carve castle catalogue cattle cave cedar celery cellar cement cemetery cereal chalk chant chaos chapel charm chef cherry chess chew chick chill chimney chin chip chop chord chore chorus cider cinnamon circus citrus clam clap clay cliff clinic cloak clog closet clown clumsy coach coconut coil coin collar comb comet comic compass comrade cone copper coral cord cork corn cosy cottage couch coward cozy crab cradle cramp crane crate crawl crayon creek crib cricket crisp crocodile crook crow crown crumb crust crystal cub cuckoo cucumber cupboard curl curtain curve cushion dagger dairy daisy dam damp dawn deaf debris decay deck deer delta den dentist deputy desert dessert dew diamond diaper dice dinosaur dirt ditch dive dizzy dock doll dolphin dome donkey doom dough dove drain drawer drift drill drip drown drum duck dumb dump dune dusk dwarf eagle earring earthquake echo eel elbow elegant elf embrace emerald engage envy erase erupt evergreen exhaust fable fairy falcon fame fang farewell feast feather fern ferry fetch fiber fibre fig finch fireworks fist flame flap flash flask flavor flavour flea flee flesh flip flock flour flute foam fog foil forehead fossil fountain fox fragile fragrance frog frost frown fudge fur fuss gadget gallon gamble garlic gasp gaze gem germ giggle ginger giraffe glacier glance glare glide glimpse glitter globe gloom glory glow glue goat goose gorilla gossip gown grace grape grasp grasshopper gravel gravy grease greed grief grill grin grind grip groan groom growl grumble guava gulf gum gust gutter hail hammer hamster handkerchief handsome harbor harbour hare harvest haste hatch hawk hay hazard haze hedge heel hen herb herd hermit hiccup hike hinge hip hippo hive hobby hoe hog hood hoof hook hoop hop horn hose hug hum hump hut hymn igloo illusion imitate inherit ink insect itch ivory jaguar jam jar jaw jazz jealous jeans jelly jewel jewelry jog jolly jungle kangaroo kettle kidney kite kitten knight knit knob knot koala ladder ladle lamb lamp lance lantern lap lark laundry lava lawn leak leap leash leather ledge leek lens leopard lettuce lever lily limb limp linen lion lipstick lizard llama lobster locker locust lollipop loop lotion lotus lump lung lure lush lyric magnet maid mailbox mammal mane mango mansion maple marble mare marsh mask mast mat mattress maze meadow melody melon mermaid mess meteor mice microwave mint mist mitten moan mob mock mold mole monk monkey monster moose mop moss moth motto mould mound mow mud mug mule mumble mural mushroom mustard mutter muzzle napkin nectar needle nest net nibble nickel noodle noon nostril nugget nun oak oar oath oatmeal octopus olive omelet onion orbit orchard orchestra orchid ostrich otter oven owl ox oyster paddle padlock pail palm pancake panda pants papaya parade parrot pasta pastry paw pea peach peacock peanut pear pearl pebble pedal peel pelican penguin pepper perfume pest petal pickle pigeon pillow pine pineapple pirate pistol plank plum plumber pole pond pony poodle popcorn porch porridge possum potter pouch prawn prism prune puddle puff pulse pump pumpkin punch puppet puppy purse puzzle python quack quail quilt rabbit raccoon radish raft rag rake ranch rash rat rattle raven razor reef reindeer rhino rhyme rib ribbon riddle rifle rim ripe ripple roar robe robin rocket rod rodent rooster rose rot rug rust saddle sail salad salmon sandal sardine satin saucer sausage saw scarf scissors scold scoop scooter scorpion scramble scrap scratch scream screw scrub seagull seal seaweed shark shawl sheep shepherd shield shiver shrimp shrub shrug sieve silk sip siren skate skeleton sketch ski skirt skull skunk sled sleeve slice slipper slope slot sloth slug slum smash snack snail sneeze sniff snore snout soap sock sofa soldier soup spade spark sparrow spear spice spider spike spinach spine spit sponge spoon squash squeeze squid squirrel stable stack stag stain stake stall stapler starch statue steam stem stew sting stir stool stork stove straw strawberry stripe stroll stump suitcase sunflower swamp swan sweater sweat swing sword syrup tadpole tangle tar teapot teddy telescope thorn thumb thunder tiger tile timber toad toast toffee tomato tortoise towel trail tram trolley trophy trousers trumpet trunk tulip tummy turkey turtle tusk twig udder unicorn utensil valve vase velvet vest vine vinegar violin vulture waddle wagon waist walnut walrus wand wardrobe wasp waterfall wax weasel weave web wheat whale whip whisker whisper whistle wick wig windmill wolf worm wrist yacht yak yarn yawn yogurt yolk zebra zipper able accept add admit afford agree allow answer appear apply argue arrange arrive ask attack avoid bake bathe beg behave belong bend blame bless boil bomb book bore borrow bounce bow box brake branch breathe brush bump burn bury buzz calculate call camp care carry cause challenge change charge chase cheat check cheer chew choke chop claim clap clean clear clip close coach collect comb command complain complete concentrate concern confess confuse connect consider contain continue copy correct cough count cover crack crash crawl cross crush cry cure curl curve cycle dam damage dance dare decay deceive decide decorate delay delight deliver depend describe desert deserve destroy detect develop disagree disappear disapprove discover dislike divide double doubt drag drain dream dress drip drop drown dry dust earn educate embarrass employ empty encourage end enjoy enter entertain escape examine excite excuse exercise exist expand expect explain explode extend face fade fail fancy fasten fax fear fence fetch file fill film fire fit fix flap flash float flood flow flower fold follow fool force form found frame frighten fry gather gaze glow glue grab grate grease greet grin grip groan guarantee guard guess guide hammer hand handle hang happen harm hate haunt head heal heap heat help hook hop hope hover hug hum hunt hurry identify ignore imagine impress improve include increase influence inform inject injure instruct intend interest interfere interrupt introduce invent invite irritate itch jail jam jog join joke judge juggle jump kick kill kiss kneel knit knock knot label land last laugh launch learn level license lick lie lighten like list listen live load lock long look love manage march mark marry match mate matter measure melt memorise mend mess mine miss mix moan moor mourn move muddle mug multiply murder nail name need nest nod note notice number obey object observe obtain occur offend offer open order overflow owe own pack paddle paint park part pass pause peck pedal peel peep perform permit phone pick pinch pine place plan plant play please plug point poke polish pop possess post pour practise pray preach precede prefer prepare present preserve press pretend prevent prick print produce program promise protect provide pull pump punch puncture punish push question queue race radiate rain raise reach realise receive recognise record reduce reflect refuse regret reign reject rejoice relax release rely remain remember remind remove repair repeat replace reply report reproduce request rescue retire return rhyme rinse risk rob rock roll rot rub ruin rule rush sack sail satisfy save saw scare scatter scold scorch scrape scratch scream screw scribble scrub seal search separate serve settle shade share shave shelter shiver shock shop shrug sigh sign signal sin sip ski skip slap slip slow smash smell smile smoke snatch sneeze sniff snore snow soak soothe sound spare spark sparkle spell spill spoil spot spray sprout squash squeak squeal squeeze stain stamp stare start stay steer step stir stitch stop store strap strengthen stretch strip stroke stuff subtract succeed suck suffer suggest suit supply support suppose surprise surround suspect suspend switch talk tame tap taste tease telephone tempt terrify test thank thaw tick tickle tie time tip tire touch tour tow trace trade train transport trap travel treat tremble trick trip trot trouble trust try tug tumble turn twist type undress unfasten unite unlock unpack untidy use vanish visit wail wait walk wander want warm warn wash waste watch water wave weigh welcome whine whip whirl whisper whistle wink wipe wish wobble wonder work worry wrap wreck wrestle wriggle yawn yell zip zoom absurd accurate active actual adult afraid aggressive alert alive amazing ambitious ancient angry annual anxious apparent appropriate arrogant ashamed asleep attractive automatic available average awake aware awful bad basic beautiful beneficial bitter blank bold boring brave brief bright brilliant broad broken busy calm capable careful careless casual cautious certain charming cheap cheerful chemical chronic civil classic clean clever close cloudy clumsy coastal cold colorful comfortable comic common competent complex confident conscious constant content convenient cool correct cosy costly crazy creative critical crowded crucial cruel cultural curious current cute damp dangerous dark dead deaf dear decent decisive deep defensive delicate delicious dense dependent desperate different difficult digital direct dirty distant divine domestic double dramatic dry due dull dusty eager early eastern easy economic educational effective efficient elderly electric electronic elegant emotional empty endless energetic enormous entire equal essential eternal ethical even evil exact excellent exciting exotic expensive experienced expert explicit extensive external extra extreme fabulous fair faithful false familiar famous fancy fantastic far fast fat fatal favorable fearful federal fierce final financial fine firm fiscal fit flat flexible fluffy fluent foolish foreign formal former fortunate frank free frequent fresh friendly frozen full funny furious future general generous gentle genuine giant glad global gloomy glorious golden gorgeous graceful gradual grand grateful great greedy grim gross guilty handsome happy hard harmful harsh healthy heavy helpful helpless hidden high hollow holy honest hopeful horrible hostile hot huge humble humid hungry idle ill illegal immediate immense important impossible impressive incredible independent industrial inevitable informal initial innocent inner intelligent intense interior internal invisible jealous joint jolly junior just keen kind large late lazy legal lengthy liberal light likely limited liquid little live lively local logical lonely long loose loud lovely low loyal lucky mad magic main major male mature maximum mean medical medium mental mere mild military minimum minor misty mixed modern modest moist moral mutual narrow nasty national native natural naughty near neat necessary negative nervous neutral new nice noble noisy normal notable novel nuclear numerous obvious occasional odd official old open optimistic oral ordinary organic original outdoor overall painful pale parallel partial passive past patient peaceful perfect permanent personal pleasant plain plastic polite political poor popular positive possible potential powerful practical precious precise pregnant present pretty previous primary prime principal prior private professional profound prominent proper proud public pure quick quiet radical random rapid rare raw ready real realistic reasonable recent regular relative relevant reliable religious remarkable remote responsible rich rigid ripe rough round royal rude rural sad safe salty satisfied scared secondary secret secure senior sensible sensitive separate serious severe shallow sharp shiny short shy sick significant silent silly similar simple sincere single slight slim slow small smart smooth soft solar sole solid sore sorry sour spare special specific spicy splendid square stable steady steep sticky stiff still strange strict strong stupid subtle successful sudden sufficient suitable sunny super superb superior sure surprised suspicious sweet swift tall tame tender terrible thick thin thirsty tidy tight tiny tired total tough tragic tremendous tropical true typical ugly ultimate unable uncertain unfair unhappy unique universal unknown unlikely unusual upper upset urban urgent useful useless usual vague valid valuable various vast violent virtual visible visual vital vivid warm weak wealthy weekly weird welcome western wet whole wicked wide wild wise wonderful wooden worried worthy wrong young barisal barishal bogra bogura chittagong chattogram comilla cumilla cox coxs bazar dinajpur faridpur gazipur jessore jashore khulna kushtia mymensingh narayanganj noakhali pabna rajshahi rangpur savar sylhet tangail ltd limited plc inc corp co pvt";
  var ACRONYMS_LIST = "AC ACC ADB ADC AGM AI AIDS AM API ASEAN ATM AU BA BB BBA BBC BBS BCC BCS BD BDT BEPZA BERC BGB BGMEA BIDA BIWTA BKMEA BMET BNP BOI BPO BRAC BRTA BRTC BSc BSC BSTI BTCL BTRC BTV BUET CA CAB CCTV CD CDC CEO CFO CGPA CID CIF CMM CNG CNN COO COVID CPA CPU CSR CSS CV DC DCCI DESCO DFID DG DGHS DIG DIT DMP DNA DOB DPE DPP DSE DUET DVD EC EEE EIA EPZ EU EVM FAQ FBCCI FBI FCA FDI FIR FOB GB GDP GMT GP GPA GPS GST HR HSC HTML HTTP HTTPS IBA ICAB ICC ICDDR ICT ID IDB IDRA IELTS IFC ILO IMF IMO INGO IOM IP IPO IQ ISBN ISO ISP IT ITC IUT JSC KB KPI KUET LC LED LGED LGRD LLB LLM LPG MA MB MBA MBBS MD MDG MFS MIS MOU MP MPO MSc MSC MTB NASA NATO NBR NDC NEC NGO NHS NID NOC NRB NSI NSU OCR OK OMR OTP PC PDB PDF PDS PhD PHD PIN PKSF PM PMO PPE PPP PPT PR PS PSC PSD PWD QR RAB RAJUK RAM RJSC ROM RMG SAARC SDG SEO SIM SME SMS SOP SSC SSD SSL TIN TOEFL TT TV UAE UCB UGC UK UN UNDP UNESCO UNFPA UNHCR UNICEF UNO URL USA USAID USB USD UV VAT VGD VGF VIP VPN WASA WFP WHO WTO WWW XML ZIP";
  var BANGLA_FIRST_LIST = "GB Ask is me big mr beg KB gb be Pig we MY ai Ai dig Pvt i A a I";
  var BANGLA_FIRST = null;
  function isBanglaFirst(token) {
    if (BANGLA_FIRST === null) BANGLA_FIRST = new Set(BANGLA_FIRST_LIST.split(" "));
    return BANGLA_FIRST.has(token);
  }
  var EN_SET = null;
  var ACRONYM_SET = null;
  function enSet() {
    if (EN_SET === null) {
      EN_SET = new Set(EN_WORDS.split(" ").filter(Boolean));
    }
    return EN_SET;
  }
  function isKnownAcronym(s) {
    if (ACRONYM_SET === null) ACRONYM_SET = new Set(ACRONYMS_LIST.split(" "));
    return ACRONYM_SET.has(s) || ACRONYM_SET.has(s.toUpperCase());
  }
  function isEnglishWordForm(lower) {
    var set = enSet();
    var w = lower.replace(/['’]s$/, "").replace(/['’]/g, "");
    if (w.length < 2) return w === "a" || w === "i";
    if (set.has(w)) return true;
    if (w.indexOf("-") > 0) {
      var parts = w.split("-");
      return parts.every(function (p) {
        return p.length > 0 && (set.has(p) || isEnglishWordForm(p));
      });
    }
    var tryBase = function tryBase(b) {
      return b.length >= 2 && (set.has(b) || set.has(b + "e"));
    };
    var undouble = function undouble(b) {
      return b.length >= 3 && b[b.length - 1] === b[b.length - 2] ? b.slice(0, -1) : b;
    };
    if (w.endsWith("ies") && tryBase(w.slice(0, -3) + "y")) return true;
    if (w.endsWith("ied") && tryBase(w.slice(0, -3) + "y")) return true;
    if (w.endsWith("es") && tryBase(w.slice(0, -2))) return true;
    if (w.endsWith("s") && !w.endsWith("ss") && set.has(w.slice(0, -1))) return true;
    if (w.endsWith("ed")) {
      var b = w.slice(0, -2);
      if (tryBase(b) || set.has(undouble(b))) return true;
    }
    if (w.endsWith("ing")) {
      var _b = w.slice(0, -3);
      if (tryBase(_b) || set.has(undouble(_b))) return true;
    }
    if (w.endsWith("ers") || w.endsWith("er")) {
      var _b2 = w.endsWith("ers") ? w.slice(0, -3) : w.slice(0, -2);
      if (tryBase(_b2) || set.has(undouble(_b2))) return true;
    }
    if (w.endsWith("est")) {
      var _b3 = w.slice(0, -3);
      if (tryBase(_b3) || set.has(undouble(_b3))) return true;
    }
    if (w.endsWith("ily") && set.has(w.slice(0, -3) + "y")) return true;
    if (w.endsWith("ly") && tryBase(w.slice(0, -2))) return true;
    if (w.endsWith("ment") && tryBase(w.slice(0, -4))) return true;
    if (w.endsWith("ness") && tryBase(w.slice(0, -4))) return true;
    return false;
  }
  var BN_ALPHABET = "^$\u0985\u0986\u0987\u0988\u0989\u098A\u098B\u098F\u0990\u0993\u0994\u0995\u0996\u0997\u0998\u0999\u099A\u099B\u099C\u099D\u099E\u099F\u09A0\u09A1\u09A2\u09A3\u09A4\u09A5\u09A6\u09A7\u09A8\u09AA\u09AB\u09AC\u09AD\u09AE\u09AF\u09B0\u09B2\u09B6\u09B7\u09B8\u09B9\u09DC\u09DD\u09DF\u09CE\u0982\u0983\u0981\u09CD\u09BE\u09BF\u09C0\u09C1\u09C2\u09C3\u09C7\u09C8\u09CB\u09CC";
  var BN_PAIRS_B64 = "XO+99/8fAAAAAAAAAAAAAACotPxvgwQACt0b6nVXASAEai3xnygAAAAAAAAAAABIgFBKDS4GAAAAAAAAAAAAAAAACAAAAAAJdEyp3xQMAAAAAQAAAABAAgwwarIUAAAAAAAAAAAA0ECHndtdhX8LgCJiJCbApSRAsLL+Q+BbAACACKAgUCkBAAAIAAC4hAAqIER6IP1aAAAAKjEULCWBCgm1ugmfEgADgFAAAEMAAABACADAIDTQASH2E+BSAiAAEAEAYAgNVECAnQW4FAAAAAAAAEhKAhUQYg0BHiGBjgnXm0DfFwAlhEgJgE9JoAIirC7C/yVAASECAeBfUqiQcruv9nsJVG79/lf4twAAIEBgAlxaCpxTen/XvicAAgCACAi/lkAl1l7NjF9LoEPC7SrCpS3QvfH/N+1XEqiYELuJ8CkBUECI1Qj4lwAqJBYqIXxKAtV66j9nfi2FQpGRngj/EgAAgEAAAEsIAAAAAAAAACRAITF2EeRRAiAAABIIAAABcAAA5U0AgAAAAAASAABAAIQTGhAUACAA3r2//wAA0EL33f//fwBIoX/u/38eACRQAbB2EwkAEui82P+/CQAAEAKo0RwAAACIAJSIBQBAC91b+/cXAQAAABAdCAAAkEDn1f/tZQAIAEDAhm4gAAA=";
  var PAIRS = null;
  var ALPHA_INDEX = null;
  function b64decode(s) {
    var tbl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    var clean = s.replace(/=+$/, "");
    var out = new Uint8Array(Math.floor(clean.length * 6 / 8));
    var buf = 0;
    var bits = 0;
    var o = 0;
    for (var i = 0; i < clean.length; i++) {
      buf = buf << 6 | tbl.indexOf(clean[i]);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out[o++] = buf >> bits & 255;
      }
    }
    return out;
  }
  function pairsReady() {
    if (PAIRS === null) {
      if (!BN_PAIRS_B64) return false;
      PAIRS = b64decode(BN_PAIRS_B64);
      ALPHA_INDEX = /* @__PURE__ */new Map();
      for (var i = 0; i < BN_ALPHABET.length; i++) ALPHA_INDEX.set(BN_ALPHABET[i], i);
    }
    return true;
  }
  function banglaWordPlausible(uni) {
    if (!pairsReady()) return true;
    var N = BN_ALPHABET.length;
    var idx = ALPHA_INDEX;
    var pairs = PAIRS;
    var prev = 0;
    var any = false;
    for (var i = 0; i < uni.length; i++) {
      var k = idx.get(uni[i]);
      if (k === void 0 || k < 2) {
        if (any && !(pairs[prev * N + 1 >> 3] & 1 << (prev * N + 1 & 7))) return false;
        prev = 0;
        any = false;
        continue;
      }
      var bit = prev * N + k;
      if (!(pairs[bit >> 3] & 1 << (bit & 7))) return false;
      prev = k;
      any = true;
    }
    if (any) {
      var _bit = prev * N + 1;
      if (!(pairs[_bit >> 3] & 1 << (_bit & 7))) return false;
    }
    return true;
  }
  var RA = "\u09B0";
  function isBanglaChar(c) {
    return c >= 2432 && c <= 2559;
  }
  function isSpaceCode(c) {
    return c === 32 || c === 9 || c === 10 || c === 13 || c === 11 || c === 12 || c === 160 || c === 8232 || c === 8233 || c === 12288 || c >= 8192 && c <= 8202;
  }
  function isDigitCode(c) {
    return c >= 48 && c <= 57;
  }
  var C_HAS = 2509;
  var C_NUKTA = 2492;
  var C_ZWJ = 8205;
  var C_ZWNJ = 8204;
  var C_RA = 2480;
  var C_E = 2503;
  var C_AA = 2494;
  var C_AU = 2519;
  var C_CHANDRA = 2433;
  var C_U = 2497;
  var C_UU = 2498;
  var C_RI = 2499;
  var C_REF = 57344;
  function consCode(c) {
    if (c >= 2453 && c <= 2489) return c !== 2473 && c !== 2481 && (c < 2483 || c > 2485);
    return c === 2524 || c === 2525 || c === 2527;
  }
  function preKarCode(c) {
    return c === 2495 || c === C_E || c === 2504;
  }
  function postKarCode(c) {
    return c === C_AA || c >= 2496 && c <= 2500 || c === C_AU || c === 2507 || c === 2508;
  }
  function vowelLetterCode(c) {
    return c >= 2437 && c <= 2452 && c !== 2445 && c !== 2446 && c !== 2449 && c !== 2450;
  }
  function banglaLetterish(c) {
    return c >= 2432 && c <= 2559 && (c < 2534 || c > 2543);
  }
  var TAB_SIZE = 8960;
  var B2U_TAB = new Array(TAB_SIZE);
  var FLAGS = new Uint8Array(TAB_SIZE);
  var F_SECOND = 1;
  var F_FIRST = 2;
  var F_DIGITSYM = 4;
  var F_STANDALONE = 8;
  var F_LETTERSTART = 16;
  var F_CONSSTART = 32;
  var F_CTX = 64;
  for (var _i = 0, _Object$keys = Object.keys(BIJOY_TO_UNICODE); _i < _Object$keys.length; _i++) {
    var k = _Object$keys[_i];
    var c = k.charCodeAt(0);
    if (k.length !== 1 || c >= TAB_SIZE) continue;
    var v = Array.from(BIJOY_TO_UNICODE[k], function (ch) {
      return ch.charCodeAt(0);
    });
    B2U_TAB[c] = v;
    if (consCode(v[0])) FLAGS[c] |= F_LETTERSTART | F_CONSSTART;else if (v[0] === C_HAS) FLAGS[c] |= F_LETTERSTART;
  }
  var setFlag = function setFlag(chars, f) {
    var _iterator2 = _createForOfIteratorHelper(chars),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var ch = _step2.value;
        FLAGS[ch.charCodeAt(0)] |= f;
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  };
  setFlag("\xCD\xE6\xF8\xD0", F_LETTERSTART | F_CONSSTART);
  setFlag("\u2014@\u2212", F_LETTERSTART);
  setFlag("\xA8\xAA\xD6\xAB^\u0178\xA1\xA6\xA2\xA3\xA5\xA7\xAC\xAD\u0153\xE8\xFA\u2039\u0152\xBF\u2212", F_SECOND);
  setFlag("\xA4\xAE\xAF\u0161\u203A\u02DC\u2122\u2022\u201D", F_FIRST);
  setFlag("\xD7\xB1\xB0\xB5\xB9\xB2\xB3\xBC\xBD\xBE", F_DIGITSYM);
  setFlag("\xB7\xB0\xB1\xD7\xF7\xB9\xB2\xB3\xBC\xBD\xBE\xBB\xA7", F_STANDALONE);
  setFlag("\xA9\xCD@\xE6\xF8\xD0\u201C\u2013\u201A\u0192~\u201E\u2026\u2018\u2019\u2014\u201D&\xF7\xB6t", F_CTX);
  function foldInputChar(c) {
    if (c >= 128 && c <= 159) {
      var m = CP1252_C1[c - 128];
      return m ? m : null;
    }
    if (c >= 61472 && c <= 61695) {
      var b = c - 61440;
      if (b >= 128 && b <= 159) {
        var _m = CP1252_C1[b - 128];
        return _m ? _m : null;
      }
      return String.fromCharCode(b);
    }
    if (c === 956) return "\xB5";
    return null;
  }
  function foldInput(src) {
    var out = null;
    for (var i = 0; i < src.length; i++) {
      var _c = src.charCodeAt(i);
      if (_c < 128 || _c > 159 && _c < 956) continue;
      var f = foldInputChar(_c);
      if (f !== null) {
        if (out === null) out = src.split("");
        out[i] = f;
      }
    }
    return out === null ? src : out.join("");
  }
  var CU_TA = 2468;
  var CU_THA = 2469;
  var CU_MA = 2478;
  var CU_NA = 2472;
  var CU_LA = 2482;
  var CU_SA = 2488;
  var CU_NNA = 2467;
  var CU_DDA = 2465;
  var CU_CA = 2458;
  var CU_YA = 2479;
  function mapBijoy(s, ctx) {
    var n = s.length;
    var cap = n * 2 + 16;
    var A = new Uint16Array(cap);
    var O = new Uint8Array(cap);
    var len = 0;
    var last = 0;
    var keep = ctx.keep;
    var unknown = ctx.unknown;
    var grow = function grow(need) {
      if (len + need <= cap) return;
      var nc = cap * 2;
      while (nc < len + need) nc *= 2;
      var a2 = new Uint16Array(nc);
      a2.set(A.subarray(0, len));
      var o2 = new Uint8Array(nc);
      o2.set(O.subarray(0, len));
      A = a2;
      O = o2;
      cap = nc;
    };
    var push = function push(c) {
      if (c === C_HAS && last === C_HAS) return;
      if (len >= cap) grow(1);
      A[len] = c;
      O[len++] = 0;
      last = c;
    };
    var pushArr = function pushArr(arr) {
      for (var _k = 0; _k < arr.length; _k++) push(arr[_k]);
    };
    var opaque = function opaque(c) {
      if (len >= cap) grow(1);
      A[len] = c;
      O[len++] = 1;
      last = 0;
    };
    var lastIsCons = function lastIsCons() {
      return consCode(last) || last === C_NUKTA;
    };
    var lastIsConsOrHas = function lastIsConsOrHas() {
      return lastIsCons() || last === C_HAS;
    };
    var lastIsBangla = function lastIsBangla() {
      return banglaLetterish(last);
    };
    var kept = function kept(i) {
      return keep !== null && i < n && keep[i] === 1;
    };
    var spaceAt = function spaceAt(i) {
      return i < 0 || i >= n || isSpaceCode(s.charCodeAt(i));
    };
    for (var i = 0; i < n; i++) {
      if (keep !== null && keep[i] === 1) {
        opaque(s.charCodeAt(i));
        continue;
      }
      var _c2 = s.charCodeAt(i);
      var nx = i + 1 < n && !kept(i + 1) ? s.charCodeAt(i + 1) : -1;
      if (_c2 === 65 && nx === 118) {
        push(2438);
        i++;
        continue;
      }
      if (_c2 === 105 && nx === 168) {
        push(C_RA);
        if (len >= cap) grow(1);
        A[len] = C_ZWJ;
        O[len++] = 0;
        last = C_ZWJ;
        push(C_HAS);
        push(CU_YA);
        i++;
        continue;
      }
      var fl = _c2 < TAB_SIZE ? FLAGS[_c2] : 0;
      if (fl === 0 || fl === F_LETTERSTART || fl === (F_LETTERSTART | F_CONSSTART)) {
        var v0 = _c2 < TAB_SIZE ? B2U_TAB[_c2] : void 0;
        if (v0 !== void 0) {
          if (v0.length === 1) {
            var cc = v0[0];
            if (!(cc === C_HAS && last === C_HAS)) {
              if (len >= cap) grow(1);
              A[len] = cc;
              O[len++] = 0;
              last = cc;
            }
          } else pushArr(v0);
          continue;
        }
      }
      if (fl & F_STANDALONE) {
        var after = spaceAt(i + 1) || kept(i + 1) || nx >= 0 && ",.;:!?)]".indexOf(String.fromCharCode(nx)) >= 0;
        if ((spaceAt(i - 1) || kept(i - 1)) && after) {
          opaque(_c2);
          continue;
        }
      }
      if (fl & F_CTX) switch (_c2) {
        case 169:
          if (lastIsCons() || postKarCode(last)) {
            if (len >= cap) grow(1);
            A[len] = C_REF;
            O[len++] = 0;
          } else opaque(_c2);
          continue;
        case 205:
          if (last === C_HAS) push(CU_TA);else if (lastIsBangla()) pushArr([CU_TA, C_HAS, CU_MA]);else opaque(_c2);
          continue;
        case 64:
          if (last === C_HAS) push(CU_TA);else opaque(_c2);
          continue;
        case 230:
          if (last === C_RA) push(C_U);else if (lastIsBangla()) pushArr([CU_MA, C_HAS, CU_NA]);else opaque(_c2);
          continue;
        case 248:
          if (lastIsConsOrHas()) pushArr([C_HAS, CU_LA]);else pushArr([CU_SA, C_HAS, CU_NA]);
          continue;
        case 208:
          if (lastIsBangla()) pushArr([CU_NNA, C_HAS, CU_DDA]);else opaque(8211);
          continue;
        case 8220:
        // “
        case 8211:
          if (lastIsCons()) push(C_U);else opaque(_c2);
          continue;
        case 8218:
        // ‚
        case 402:
        // ƒ
        case 126:
          if (lastIsCons()) push(C_UU);else opaque(_c2);
          continue;
        case 8222:
        // „
        case 8230:
          if (lastIsCons()) push(C_RI);else opaque(_c2);
          continue;
        case 8216:
          if (last === C_HAS) {
            push(CU_TA);
            push(C_U);
          } else opaque(_c2);
          continue;
        case 8217:
          if (last === C_HAS) push(CU_THA);else opaque(_c2);
          continue;
        case 8212:
          if (last === C_HAS) push(CU_TA);else opaque(_c2);
          continue;
        case 8221:
          if (nx === 80 || nx === 81 || nx === 84) {
            push(CU_CA);
            push(C_HAS);
          } else opaque(_c2);
          continue;
        case 38:
          if (lastIsCons()) {
            push(C_HAS);
            if (nx >= 0 && nx < TAB_SIZE && FLAGS[nx] & F_CONSSTART) {
              if (len >= cap) grow(1);
              A[len] = C_ZWNJ;
              O[len++] = 0;
              last = C_ZWNJ;
            }
          } else opaque(_c2);
          continue;
        case 247:
          {
            var a = i - 1;
            while (a >= 0 && s.charCodeAt(a) === 32) a--;
            var b = i + 1;
            while (b < n && s.charCodeAt(b) === 32) b++;
            if (a >= 0 && b < n && isDigitCode(s.charCodeAt(a)) && isDigitCode(s.charCodeAt(b))) opaque(_c2);else pushArr(B2U_TAB[_c2]);
            continue;
          }
        case 182:
          if (spaceAt(i - 1) && spaceAt(i + 1)) opaque(_c2);else pushArr(B2U_TAB[_c2]);
          continue;
        case 116:
          if (ctx.visargaColon && spaceAt(i - 1) && spaceAt(i + 1)) {
            opaque(58);
            continue;
          }
          break;
        default:
          break;
      }
      if (fl & F_DIGITSYM) {
        var _a2 = i - 1;
        if (_c2 === 215) while (_a2 >= 0 && s.charCodeAt(_a2) === 32) _a2--;
        if (_a2 >= 0 && isDigitCode(s.charCodeAt(_a2)) && !kept(_a2)) {
          opaque(_c2);
          continue;
        }
        if (_c2 === 215 && !lastIsBangla()) {
          opaque(_c2);
          continue;
        }
      }
      if (fl & F_SECOND) {
        var ok = lastIsConsOrHas() || last === C_ZWJ || _c2 === 168 && (vowelLetterCode(last) || last === C_U || last === C_UU || last === C_RI);
        if (!ok) {
          opaque(_c2);
          continue;
        }
        if (_c2 === 8722) {
          pushArr([C_HAS, CU_LA]);
          continue;
        }
      } else if (fl & F_FIRST) {
        var nf = nx >= 0 && nx < TAB_SIZE ? FLAGS[nx] : 0;
        var _ok = _c2 === 8226 ? (nf & F_CONSSTART) !== 0 : (nf & F_LETTERSTART) !== 0;
        if (!_ok) {
          opaque(_c2);
          continue;
        }
      }
      var _v = _c2 < TAB_SIZE ? B2U_TAB[_c2] : void 0;
      if (_v !== void 0) {
        if (_v.length === 1) push(_v[0]);else pushArr(_v);
        continue;
      }
      if (_c2 >= 55296 && _c2 <= 56319 && i + 1 < n) {
        var lo = s.charCodeAt(i + 1);
        if (lo >= 56320 && lo <= 57343) {
          opaque(_c2);
          opaque(lo);
          if (unknown) unknown.add(s.slice(i, i + 2));
          i++;
          continue;
        }
      }
      opaque(_c2);
      if (unknown && _c2 > 126 && !isSpaceCode(_c2) && !isBanglaChar(_c2) && _c2 !== C_ZWJ && _c2 !== C_ZWNJ) unknown.add(s[i]);
    }
    return {
      a: A,
      o: O,
      n: len
    };
  }
  function reorder(at, nfc) {
    var A = at.a;
    var F = at.o;
    var n = at.n;
    var cap = n + (n >> 1) + 16;
    var O = new Uint16Array(cap);
    var len = 0;
    var lastClusterStart = -1;
    var ensure = function ensure(k) {
      if (len + k <= cap) return;
      var nc = cap * 2;
      while (nc < len + k) nc *= 2;
      var o2 = new Uint16Array(nc);
      o2.set(O.subarray(0, len));
      O = o2;
      cap = nc;
    };
    var put = function put(c) {
      if (len + 2 > cap) ensure(2);
      if (nfc && (c === 2524 || c === 2525 || c === 2527)) {
        O[len++] = c === 2524 ? 2465 : c === 2525 ? 2466 : 2479;
        O[len++] = C_NUKTA;
      } else O[len++] = c;
    };
    var insertRef = function insertRef(pos) {
      ensure(2);
      O.copyWithin(pos + 2, pos, len);
      O[pos] = C_RA;
      O[pos + 1] = C_HAS;
      len += 2;
    };
    var live = function live(j) {
      return j < n && F[j] === 0;
    };
    var isConsAt = function isConsAt(j) {
      return live(j) && consCode(A[j]);
    };
    var emitCluster = function emitCluster(j) {
      put(A[j]);
      j++;
      for (;;) {
        if (!live(j)) break;
        var a = A[j];
        if (a === C_NUKTA) {
          put(a);
          j++;
          continue;
        }
        if (a === C_HAS) {
          if (isConsAt(j + 1)) {
            put(a);
            put(A[j + 1]);
            j += 2;
            continue;
          }
          if (live(j + 1) && A[j + 1] === C_ZWNJ && isConsAt(j + 2)) {
            put(a);
            put(C_ZWNJ);
            put(A[j + 2]);
            j += 3;
            continue;
          }
          break;
        }
        if (a === C_ZWJ && live(j + 1) && A[j + 1] === C_HAS && isConsAt(j + 2)) {
          put(a);
          put(C_HAS);
          put(A[j + 2]);
          j += 3;
          continue;
        }
        break;
      }
      return j;
    };
    var i = 0;
    while (i < n) {
      var a = A[i];
      if (F[i] === 1) {
        put(a);
        lastClusterStart = -1;
        i++;
        continue;
      }
      if (a === C_REF) {
        if (lastClusterStart >= 0) {
          insertRef(lastClusterStart);
          lastClusterStart = -1;
        } else {
          put(C_RA);
          put(C_HAS);
        }
        i++;
        continue;
      }
      if (preKarCode(a)) {
        var j = i + 1;
        var chandra = false;
        while (live(j) && A[j] === C_CHANDRA) {
          chandra = true;
          j++;
        }
        if (!isConsAt(j)) {
          put(a);
          if (chandra) put(C_CHANDRA);
          lastClusterStart = -1;
          i = j;
          continue;
        }
        var start = len;
        j = emitCluster(j);
        var hasRef = false;
        while (live(j) && (A[j] === C_REF || A[j] === C_CHANDRA)) {
          if (A[j] === C_REF) hasRef = true;else chandra = true;
          j++;
        }
        var kar = a;
        if (hasRef) {
          while (live(j) && A[j] === C_HAS && isConsAt(j + 1)) {
            put(C_HAS);
            put(A[j + 1]);
            j += 2;
          }
        }
        if (a === C_E && live(j) && A[j] === C_AA) {
          kar = 2507;
          j++;
        } else if (a === C_E && live(j) && A[j] === C_AU) {
          kar = 2508;
          j++;
        }
        put(kar);
        if (live(j) && A[j] === C_CHANDRA) {
          chandra = true;
          j++;
        }
        if (chandra) put(C_CHANDRA);
        if (hasRef) insertRef(start);
        lastClusterStart = hasRef ? -1 : start;
        i = j;
        continue;
      }
      if (consCode(a)) {
        var _start = len;
        i = emitCluster(i);
        lastClusterStart = _start;
        continue;
      }
      if (a === C_CHANDRA && live(i + 1) && postKarCode(A[i + 1])) {
        put(A[i + 1]);
        put(C_CHANDRA);
        i += 2;
        continue;
      }
      if ((a === C_U || a === C_UU || a === C_RI) && lastClusterStart >= 0 && live(i + 1) && A[i + 1] === C_HAS && isConsAt(i + 2)) {
        var _j = i + 1;
        while (live(_j) && A[_j] === C_HAS && isConsAt(_j + 1)) {
          put(C_HAS);
          put(A[_j + 1]);
          _j += 2;
        }
        put(a);
        i = _j;
        continue;
      }
      put(a);
      if (!(postKarCode(a) || a === 2434 || a === 2435 || a === C_CHANDRA || a === C_HAS || a === C_ZWNJ)) lastClusterStart = -1;
      i++;
    }
    if (len <= 8192) return String.fromCharCode.apply(null, Array.from(O.subarray(0, len)));
    var parts = [];
    for (var _k2 = 0; _k2 < len; _k2 += 8192) {
      parts.push(String.fromCharCode.apply(null, O.subarray(_k2, Math.min(len, _k2 + 8192))));
    }
    return parts.join("");
  }
  function decodeBijoy(src, keep, unknown, opts) {
    if (!src) return "";
    var s = foldInput(src);
    var atoms = mapBijoy(s, {
      keep: keep,
      unknown: unknown,
      visargaColon: !!opts.visargaColon
    });
    return reorder(atoms, opts.nukta !== "precomposed");
  }
  var LEAD_PUNCT = "([{<\"'\xD2\xD4\u201C\u2018\xAB";
  var TRAIL_PUNCT = ")]}>\"'.,;:!?\xD3\xD5\u201D\u2019|\xBB";
  var URL_RE = /^(?:https?:\/\/|ftp:\/\/|www\.)[^\s]+$/i;
  var EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  var FILE_RE = /^[A-Za-z0-9][A-Za-z0-9_\-.]*\.(?:pdf|docx?|xlsx?|pptx?|txt|csv|rtf|odt|ods|odp|jpe?g|png|gif|bmp|webp|tiff?|svg|heic|zip|rar|7z|html?|css|js|ts|json|xml|md|mp[34]|wav|avi|mkv|mov|exe|apk|msi|epub|psd|ai|eps)$/i;
  var NUMBER_RE = /^[0-9]+(?:[.,:/-][0-9]+)*%?$/;
  var ORDINAL_RE = /^[0-9]+(?:st|nd|rd|th)$/i;
  var ALNUM_CODE_RE = /^[A-Z]{1,6}-?[0-9]{1,6}$/;
  var WORD_RE = /^[A-Za-z](?:[A-Za-z'’-]*[A-Za-z])?$/;
  var WHOLE_TRAIL = "|.,;:!?)]}\"'\xD3\xD5\u201D\u2019";
  var BIJOY_ASCII_SPECIALS = "`_|&^~$\\";
  function hasNonAscii(s) {
    for (var i = 0; i < s.length; i++) if (s.charCodeAt(i) > 126) return true;
    return false;
  }
  function bijoyTokenPlausible(core) {
    var uni = decodeBijoy(core, null, null, {
      nukta: "precomposed"
    });
    return banglaWordPlausible(uni);
  }
  function classifyToken(core, whole) {
    if (whole.length <= 512 && /[.@:/]/.test(whole)) {
      if (URL_RE.test(whole) || EMAIL_RE.test(whole) || FILE_RE.test(whole)) return "E";
      if (URL_RE.test(core) || EMAIL_RE.test(core) || FILE_RE.test(core)) return "E";
    }
    if (core.length > 64 || hasNonAscii(core)) return "B";
    var c0 = core.charCodeAt(0);
    if (c0 >= 48 && c0 <= 57) {
      if (NUMBER_RE.test(core)) return "N";
      if (ORDINAL_RE.test(core)) return "E";
    }
    for (var i = 0; i < core.length; i++) if (BIJOY_ASCII_SPECIALS.indexOf(core[i]) >= 0) return "B";
    if (ALNUM_CODE_RE.test(core)) return isKnownAcronym(core.replace(/[-0-9]/g, "")) || !bijoyTokenPlausible(core) ? "E" : "e";
    if (!WORD_RE.test(core)) return "B";
    var letters = core.replace(/['’-]/g, "");
    if (letters.length === 1) {
      if (letters === "a" || letters === "A") return "a";
      if (letters === "I") return "I";
      return "B";
    }
    if (isBanglaFirst(letters)) return "f";
    var lower = letters.toLowerCase();
    var allCaps = letters === letters.toUpperCase();
    var capitalised = !allCaps && letters[0] === letters[0].toUpperCase() && letters.slice(1) === letters.slice(1).toLowerCase();
    var allLower = letters === lower;
    var inList = isEnglishWordForm(lower);
    if (allCaps) {
      if (inList || isKnownAcronym(letters)) return bijoyTokenPlausible(letters) ? "e" : "E";
      if (letters.length >= 3 && !bijoyTokenPlausible(letters)) return "E";
      return "B";
    }
    if (inList) return bijoyTokenPlausible(letters) ? "e" : "E";
    if ((allLower || capitalised) && letters.length >= 3) return "U";
    return "B";
  }
  function findEnglish(s, kept) {
    var toks = [];
    var clsCache = /* @__PURE__ */new Map();
    var n = s.length;
    var line = 0;
    var i = 0;
    while (i < n) {
      var _c3 = s.charCodeAt(i);
      if (isSpaceCode(_c3)) {
        if (_c3 === 10) line++;
        i++;
        continue;
      }
      var j = i;
      while (j < n && !isSpaceCode(s.charCodeAt(j))) j++;
      var a = i;
      var b = j;
      while (a < b && LEAD_PUNCT.indexOf(s[a]) >= 0) a++;
      while (b > a && TRAIL_PUNCT.indexOf(s[b - 1]) >= 0) b--;
      if (b > a) {
        var core = s.slice(a, b);
        var we = j;
        while (we > i && WHOLE_TRAIL.indexOf(s[we - 1]) >= 0) we--;
        var whole = s.slice(i, we);
        var cls = void 0;
        if (whole === core) {
          var hit = clsCache.get(core);
          if (hit === void 0) {
            cls = classifyToken(core, whole);
            clsCache.set(core, cls);
          } else cls = hit;
        } else cls = classifyToken(core, whole);
        if (cls === "E" && (URL_RE.test(whole) || EMAIL_RE.test(whole))) {
          b = i + whole.length;
          a = i;
        }
        if (core.length > 64 && cls !== "E") cls = "B";
        toks.push({
          start: a,
          end: b,
          line: line,
          cls: cls,
          english: cls === "E",
          lowerFirst: /^[a-z]/.test(core),
          bare: a === i && b === j
        });
      } else {
        toks.push({
          start: i,
          end: i,
          line: line,
          cls: "P",
          english: false,
          lowerFirst: false,
          bare: false
        });
      }
      i = j;
    }
    if (toks.length === 0) return null;
    var candidate = function candidate(t, line0) {
      return t !== void 0 && t.line === line0 && t.cls !== "B" && t.cls !== "U" && t.cls !== "P";
    };
    var plausibleCache = /* @__PURE__ */new Map();
    for (var _k3 = 0; _k3 < toks.length; _k3++) {
      var t = toks[_k3];
      if (t.cls !== "U") continue;
      var p = _k3 - 1;
      while (p >= 0 && toks[p].cls === "P") p--;
      var q = _k3 + 1;
      while (q < toks.length && toks[q].cls === "P") q++;
      var prev = p >= 0 ? toks[p] : void 0;
      if (candidate(prev, t.line) || prev !== void 0 && prev.cls === "u" && prev.line === t.line || candidate(toks[q], t.line)) {
        var w = s.slice(t.start, t.end).replace(/['’-]/g, "");
        var pl = plausibleCache.get(w);
        if (pl === void 0) {
          pl = bijoyTokenPlausible(w);
          plausibleCache.set(w, pl);
        }
        t.cls = pl ? "B" : "u";
      } else t.cls = "B";
    }
    for (var _k4 = 1; _k4 < toks.length; _k4++) {
      var _t = toks[_k4];
      if (_t.cls === "f" && toks[_k4 - 1].cls === "N" && toks[_k4 - 1].bare && toks[_k4 - 1].line === _t.line && /^(?:GB|KB|MB|gb|kb|mb)$/.test(s.slice(_t.start, _t.end))) _t.cls = "E";
    }
    var k0 = 0;
    while (k0 < toks.length) {
      var t0 = toks[k0];
      if (t0.cls === "B" || t0.cls === "P") {
        k0++;
        continue;
      }
      var run = [];
      var _k5 = k0;
      var line0 = t0.line;
      while (_k5 < toks.length && toks[_k5].line === line0 && toks[_k5].cls !== "B") {
        if (toks[_k5].cls !== "P") run.push(toks[_k5]);
        _k5++;
      }
      var leftB = false;
      for (var m = k0 - 1; m >= 0 && toks[m].line === line0; m--) {
        if (toks[m].cls === "P") continue;
        leftB = toks[m].cls === "B";
        break;
      }
      var rightB = _k5 < toks.length && toks[_k5].line === line0 && toks[_k5].cls === "B";
      var sure = 0;
      for (var _i2 = 0, _run = run; _i2 < _run.length; _i2++) {
        var _t2 = _run[_i2];
        if (_t2.cls === "E") sure++;
      }
      if (sure > 0) {
        var last = run.length - 1;
        for (var _m2 = 0; _m2 <= last; _m2++) {
          var _t3 = run[_m2];
          var leftOk = _m2 > 0 || !leftB && sure >= 2;
          var rightOk = _m2 < last || !rightB && sure >= 2;
          switch (_t3.cls) {
            case "E":
            case "e":
              _t3.english = true;
              break;
            case "N":
              _t3.english = run.length > 1;
              break;
            case "f":
            case "u":
              _t3.english = leftOk && rightOk;
              break;
            case "a":
              _t3.english = _m2 < last;
              break;
            case "I":
              _t3.english = leftOk && _m2 < last && run[_m2 + 1].lowerFirst;
              break;
            default:
              break;
          }
        }
      }
      k0 = _k5;
    }
    var mask = null;
    var seen = /* @__PURE__ */new Set();
    for (var _i3 = 0, _toks = toks; _i3 < _toks.length; _i3++) {
      var _t4 = _toks[_i3];
      if (!_t4.english || _t4.end <= _t4.start) continue;
      if (mask === null) mask = new Uint8Array(n);
      mask.fill(1, _t4.start, _t4.end);
      var _w = s.slice(_t4.start, _t4.end);
      if (_t4.cls !== "N" && !seen.has(_w)) {
        seen.add(_w);
        if (kept.length < 1e3) kept.push(_w);
      }
    }
    return mask;
  }
  var WIDE = new Set(Array.from(U2B_WIDE_KAR_CONSONANTS));
  var RA_GLYPHS = /* @__PURE__ */new Set(["i", "\xAA", "\xD6", "\xAB", "\xCE", "\xB5", "\xE5", "\xBF", "\u0152", "\xA3"]);
  function conj(key, classic) {
    var v = U2B_CONJUNCTS[key];
    if (v === void 0) return void 0;
    return typeof v === "string" ? v : classic ? v.classic : v.modern;
  }
  function secondHalf(key, prev, classic) {
    var base = U2B_SECOND_HALF[key];
    if (base === void 0) return void 0;
    var pc = prev ? prev.code : "";
    var half = prev !== void 0 && prev.kind === "half";
    switch (key) {
      case "\u09AC":
        {
          if (half) return "^";
          var _c4 = prev ? prev.cons : "";
          if (prev && prev.kind !== "full") return "\xA1";
          if ("\u09B8\u09B7\u09AE\u09A8\u09A6\u09A3".indexOf(_c4) >= 0) return "^";
          if ("\u09A7\u09AC\u09B9".indexOf(_c4) >= 0) return "\u0178";
          if ("\u09B6\u0997\u09AA\u09B2".indexOf(_c4) >= 0) return "\xA6";
          return "\xA1";
        }
      case "\u09AE":
        return half ? "\xA7" : "\xA5";
      case "\u09B0":
        if (prev && prev.kind === "full") {
          if (pc === "c" || pc === "M") return "\xD6";
          if (pc === "d") return "\xAB";
        }
        return "\xAA";
      case "\u09A4":
        if (half) return classic ? "\u2014" : "\xCD";
        return "\u2014";
      case "\u09B2":
        return classic ? "\xAC" : "\xF8";
      default:
        return base;
    }
  }
  function firstHalf(c, next) {
    var h = U2B_FIRST_HALF[c];
    if (h === void 0) return void 0;
    if (c === "\u09A8") return next === "\u09A4" || next === "\u09A5" || next === "\u09AC" ? "\u0161" : "\u203A";
    if (c === "\u09A6") return next === "\u09AD" ? "\u2122" : "\u02DC";
    return h;
  }
  function clusterGlyphs(cons, classic) {
    var g = [];
    var n = cons.length;
    var pos = 0;
    var fresh = true;
    while (pos < n) {
      if (fresh) {
        var matched = false;
        for (var _k6 = Math.min(4, n - pos); _k6 >= 2; _k6--) {
          var key = cons.slice(pos, pos + _k6).join(HASANTA);
          var v2 = conj(key, classic);
          if (v2 !== void 0) {
            g.push({
              code: v2,
              kind: "lig",
              cons: cons[pos + _k6 - 1]
            });
            pos += _k6;
            matched = true;
            break;
          }
        }
        if (matched) {
          fresh = false;
          continue;
        }
        var _c5 = cons[pos];
        var full = U2B_CONSONANTS[_c5];
        if (pos + 1 < n) {
          var nx = cons[pos + 1];
          var hasSecond = U2B_SECOND_HALF[nx] !== void 0 || pos + 2 < n && U2B_SECOND_HALF[nx + HASANTA + cons[pos + 2]] !== void 0;
          if (!hasSecond) {
            var h = firstHalf(_c5, nx);
            if (h !== void 0) {
              g.push({
                code: h,
                kind: "half",
                cons: _c5
              });
              pos++;
              fresh = true;
              continue;
            }
          }
        }
        g.push({
          code: full,
          kind: "full",
          cons: _c5
        });
        pos++;
        fresh = false;
        continue;
      }
      var prev = g[g.length - 1];
      if (pos + 1 < n) {
        var two = cons[pos] + HASANTA + cons[pos + 1];
        var _v2 = secondHalf(two, prev, classic);
        if (_v2 !== void 0) {
          g.push({
            code: _v2,
            kind: "second",
            cons: cons[pos + 1]
          });
          pos += 2;
          continue;
        }
      }
      var _v3 = secondHalf(cons[pos], prev, classic);
      if (_v3 !== void 0) {
        g.push({
          code: _v3,
          kind: "second",
          cons: cons[pos]
        });
        pos++;
        continue;
      }
      g.push({
        code: "&",
        kind: "has",
        cons: ""
      });
      fresh = true;
    }
    return g;
  }
  var CodeWriter = /*#__PURE__*/function () {
    function CodeWriter(n) {
      _classCallCheck(this, CodeWriter);
      this.len = 0;
      this.buf = new Uint16Array(Math.max(16, n));
    }
    return _createClass(CodeWriter, [{
      key: "grow",
      value: function grow(k) {
        var nc = this.buf.length * 2;
        while (nc < this.len + k) nc *= 2;
        var b = new Uint16Array(nc);
        b.set(this.buf.subarray(0, this.len));
        this.buf = b;
      }
    }, {
      key: "c",
      value: function c(code) {
        if (this.len >= this.buf.length) this.grow(1);
        this.buf[this.len++] = code;
      }
    }, {
      key: "s",
      value: function s(str) {
        if (this.len + str.length > this.buf.length) this.grow(str.length);
        for (var _k7 = 0; _k7 < str.length; _k7++) this.buf[this.len++] = str.charCodeAt(_k7);
      }
      /** At a word start: nothing written yet, or after a space / opening punctuation. */
    }, {
      key: "wordStart",
      value: function wordStart() {
        if (this.len === 0) return true;
        var c = this.buf[this.len - 1];
        return isSpaceCode(c) || c === 40 || c === 91 || c === 123 || c === 34 || c === 39 || c === 210 || c === 212 || c === 45 || c === 47;
      }
    }, {
      key: "toString",
      value: function toString() {
        var parts = [];
        for (var _k8 = 0; _k8 < this.len; _k8 += 8192) {
          parts.push(String.fromCharCode.apply(null, this.buf.subarray(_k8, Math.min(this.len, _k8 + 8192))));
        }
        return parts.join("");
      }
    }]);
  }();
  var U2B_CONS_CODE = new Int32Array(2560).fill(-1);
  for (var _i4 = 0, _Object$keys2 = Object.keys(U2B_CONSONANTS); _i4 < _Object$keys2.length; _i4++) {
    var _k9 = _Object$keys2[_i4];
    U2B_CONS_CODE[_k9.charCodeAt(0)] = U2B_CONSONANTS[_k9].charCodeAt(0);
  }
  var WIDE_CODE = new Uint8Array(2560);
  var _iterator3 = _createForOfIteratorHelper(U2B_WIDE_KAR_CONSONANTS),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var ch = _step3.value;
      WIDE_CODE[ch.charCodeAt(0)] = 1;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  var U2B_SIGN_CODE = new Array(8448);
  for (var _i5 = 0, _Object$keys3 = Object.keys(U2B_SIGNS); _i5 < _Object$keys3.length; _i5++) {
    var _k0 = _Object$keys3[_i5];
    U2B_SIGN_CODE[_k0.charCodeAt(0)] = U2B_SIGNS[_k0];
  }
  function karAlone(c, wordStart) {
    switch (c) {
      case "\u09BE":
        return "v";
      case "\u09BF":
        return "w";
      case "\u09C0":
        return "x";
      case "\u09C1":
        return "y";
      case "\u09C2":
        return "~";
      case "\u09C3":
        return "\u2026";
      case "\u09C7":
        return wordStart ? "\u2020" : "\u2021";
      case "\u09C8":
        return wordStart ? "\u02C6" : "\u2030";
      case "\u09CB":
        return "\u2021v";
      case "\u09CC":
        return "\u2021\u0160";
      case "\u09D7":
        return "\u0160";
      default:
        return c;
    }
  }
  function syllableString(cons, hasRef, kar, mods, finalHas, classic, wordStart) {
    var g = clusterGlyphs(cons, classic);
    var last = g[g.length - 1];
    var endsYa = g.length > 1 && last.code === "\xA8";
    var karGlyph = endsYa ? g[g.length - 2] : last;
    var karCons = endsYa ? cons[cons.length - 2] : cons[cons.length - 1];
    var pre = "";
    var post = "";
    if (kar !== null) {
      switch (kar) {
        case "\u09BF":
          pre = "w";
          break;
        case "\u09C7":
        case "\u09CB":
        case "\u09CC":
          pre = wordStart ? "\u2020" : "\u2021";
          post = kar === "\u09CB" ? "v" : kar === "\u09CC" ? "\u0160" : "";
          break;
        case "\u09C8":
          pre = wordStart ? "\u02C6" : "\u2030";
          break;
        case "\u09BE":
          post = "v";
          break;
        case "\u09C0":
          post = "x";
          break;
        case "\u09D7":
          post = "\u0160";
          break;
        case "\u09C1":
          {
            if (karGlyph.kind === "full" && karGlyph.code === "M") {
              karGlyph.code = "\xB8";
              break;
            }
            if (karGlyph.kind === "full" && karGlyph.code === "k") {
              karGlyph.code = "\xEF";
              break;
            }
            if (karGlyph.kind === "full" && karGlyph.code === "n") {
              karGlyph.code = "\xFB";
              break;
            }
            if (!endsYa && karCons === "\u09A4" && karGlyph.kind !== "full" && (karGlyph.code.endsWith("\xCD") || karGlyph.code.endsWith("\u2014")) && karGlyph.code.length <= 2) {
              karGlyph.code = karGlyph.code.slice(0, -1) + "\u2018";
              break;
            }
            if (karCons === RA && RA_GLYPHS.has(karGlyph.code[karGlyph.code.length - 1])) {
              post = classic ? "\u201C" : "\xE6";
              break;
            }
            if (karCons === "\u09DC" || karCons === "\u09DD") {
              post = "z";
              break;
            }
            if (!endsYa && cons.length >= 2 && cons[cons.length - 2] === "\u09B7" && karCons === "\u09A3") {
              post = "z";
              break;
            }
            post = WIDE.has(karCons) ? "y" : "z";
            break;
          }
        case "\u09C2":
          if (karCons === RA && RA_GLYPHS.has(karGlyph.code[karGlyph.code.length - 1])) post = "\u0192";else post = classic && !WIDE.has(karCons) ? "\u201A" : "~";
          break;
        case "\u09C3":
          if (karGlyph.kind === "full" && karGlyph.code === "n") {
            karGlyph.code = "\xFC";
            break;
          }
          post = WIDE.has(karCons) ? "\u201E" : "\u2026";
          break;
        default:
          post = kar;
          break;
      }
    }
    var body = "";
    var belowKar = kar === "\u09C1" || kar === "\u09C2" || kar === "\u09C3";
    for (var _k1 = 0; _k1 < g.length; _k1++) {
      if (endsYa && _k1 === g.length - 1) {
        if (belowKar) {
          body += post;
          post = "";
        }
        if (hasRef) body += "\xA9";
      }
      body += g[_k1].code;
    }
    return pre + body + post + (hasRef && !endsYa ? "\xA9" : "") + mods + (finalHas ? "&" : "");
  }
  var C_II = 2496;
  var C_I_KAR = 2495;
  var C_AI = 2504;
  var C_O_KAR = 2507;
  var C_AU_KAR = 2508;
  var C_KHANDA = 2510;
  var B_W = 119;
  var B_E_START = 8224;
  var B_E_MID = 8225;
  var B_AI_START = 710;
  var B_AI_MID = 8240;
  var SYLLABLE_CACHE = /* @__PURE__ */new Map();
  function karCode(c) {
    return preKarCode(c) || postKarCode(c);
  }
  function modCode(c) {
    return c === 2434 ? 115 : c === 2435 ? 116 : 117;
  }
  function encodeUnicode(src, ctx) {
    var _a;
    if (!src) return "";
    var classic = ctx.classic;
    var unknown = ctx.unknown;
    var m0 = src.length;
    var u = new Uint16Array(m0 + 4);
    var m = 0;
    for (var i2 = 0; i2 < m0; i2++) {
      var _c6 = src.charCodeAt(i2);
      if (_c6 < 2432 || _c6 > 2559) {
        u[m++] = _c6;
        continue;
      }
      var nx = i2 + 1 < m0 ? src.charCodeAt(i2 + 1) : -1;
      if (nx === C_NUKTA && (_c6 === 2465 || _c6 === 2466 || _c6 === CU_YA)) {
        u[m++] = _c6 === 2465 ? 2524 : _c6 === 2466 ? 2525 : 2527;
        i2++;
      } else if (_c6 === C_E && nx === C_AA) {
        u[m++] = C_O_KAR;
        i2++;
      } else if (_c6 === C_E && nx === C_AU) {
        u[m++] = C_AU_KAR;
        i2++;
      } else if (_c6 === CU_TA && nx === C_HAS && i2 + 2 < m0 && src.charCodeAt(i2 + 2) === C_ZWJ) {
        u[m++] = C_KHANDA;
        i2 += 2;
      } else u[m++] = _c6;
    }
    var at = function at(k) {
      return u[k];
    };
    var out = new CodeWriter(m0 + (m0 >> 2));
    var cons = [];
    var i = 0;
    while (i < m) {
      var _c7 = u[i];
      if (consCode(_c7)) {
        var hasRef = false;
        if (_c7 === C_RA && at(i + 1) === C_HAS) {
          if (consCode(at(i + 2))) {
            hasRef = true;
            i += 2;
          } else if (at(i + 2) === C_ZWJ && consCode(at(i + 3))) {
            hasRef = true;
            i += 3;
          }
        }
        cons.length = 0;
        cons.push(u[i]);
        i++;
        var finalHas = false;
        for (;;) {
          var a = at(i);
          if (a === C_HAS) {
            var b = at(i + 1);
            if (consCode(b)) {
              cons.push(b);
              i += 2;
              continue;
            }
            finalHas = true;
            i += b === C_ZWNJ || b === C_ZWJ ? 2 : 1;
            break;
          }
          if (a === C_ZWJ && at(i + 1) === C_HAS && consCode(at(i + 2))) {
            cons.push(at(i + 2));
            i += 3;
            continue;
          }
          break;
        }
        var kar = -1;
        var chandraFirst = false;
        if (!finalHas) {
          if (at(i) === C_CHANDRA && karCode(at(i + 1))) {
            kar = at(i + 1);
            chandraFirst = true;
            i += 2;
          } else if (karCode(at(i))) {
            kar = at(i);
            i++;
          }
        }
        var mods = chandraFirst ? "u" : "";
        while (at(i) === 2434 || at(i) === 2435 || at(i) === C_CHANDRA) {
          mods += String.fromCharCode(modCode(at(i)));
          i++;
        }
        if (cons.length === 1) {
          var c0 = cons[0];
          var g = U2B_CONS_CODE[c0];
          var pre = -1;
          var post = -1;
          var post2 = "";
          switch (kar) {
            case -1:
              break;
            case C_I_KAR:
              pre = B_W;
              break;
            case C_E:
            case C_O_KAR:
            case C_AU_KAR:
              pre = out.wordStart() ? B_E_START : B_E_MID;
              if (kar === C_O_KAR) post = 118;else if (kar === C_AU_KAR) post = 352;
              break;
            case C_AI:
              pre = out.wordStart() ? B_AI_START : B_AI_MID;
              break;
            case C_AA:
              post = 118;
              break;
            case C_II:
              post = 120;
              break;
            case C_AU:
              post = 352;
              break;
            case C_U:
              if (c0 === 2455) g = 184;else if (c0 === 2486) g = 239;else if (c0 === 2489) g = 251;else if (c0 === C_RA) post = classic ? 8220 : 230;else if (c0 === 2524 || c0 === 2525) post = 122;else post = WIDE_CODE[c0] ? 121 : 122;
              break;
            case C_UU:
              if (c0 === C_RA) post = 402;else post = classic && !WIDE_CODE[c0] ? 8218 : 126;
              break;
            case C_RI:
              if (c0 === 2489) g = 252;else post = WIDE_CODE[c0] ? 8222 : 8230;
              break;
            default:
              post2 = String.fromCharCode(kar);
              if (unknown) unknown.add(post2);
              break;
          }
          if (pre >= 0) out.c(pre);
          out.c(g);
          if (post >= 0) out.c(post);
          if (post2) out.s(post2);
          if (hasRef) out.c(169);
          if (mods) out.s(mods);
          if (finalHas) out.c(38);
        } else {
          var ws = out.wordStart();
          var key = String.fromCharCode.apply(null, cons) + String.fromCharCode(kar >= 0 ? kar : 48, hasRef ? 49 : 48, finalHas ? 49 : 48, ws ? 49 : 48, classic ? 49 : 48) + mods;
          var hit = SYLLABLE_CACHE.get(key);
          if (hit === void 0) {
            var consStr = cons.map(function (x) {
              return String.fromCharCode(x);
            });
            hit = syllableString(consStr, hasRef, kar >= 0 ? String.fromCharCode(kar) : null, mods, finalHas, classic, ws);
            if (SYLLABLE_CACHE.size > 2e4) SYLLABLE_CACHE.clear();
            SYLLABLE_CACHE.set(key, hit);
          }
          key = "";
          if (kar === 2500 && unknown) unknown.add("\u09C4");
          out.s(hit);
        }
        continue;
      }
      if (vowelLetterCode(_c7)) {
        out.s((_a = U2B_VOWELS[String.fromCharCode(_c7)]) != null ? _a : String.fromCharCode(_c7));
        i++;
        if (at(i) === C_HAS && consCode(at(i + 1))) {
          var _v4 = secondHalf(String.fromCharCode(at(i + 1)), void 0, classic);
          if (_v4 !== void 0) {
            out.s(_v4);
            i += 2;
            if (at(i) === C_AA) {
              out.c(118);
              i++;
            }
          }
        }
        continue;
      }
      var sign = _c7 < 8448 ? U2B_SIGN_CODE[_c7] : void 0;
      if (sign !== void 0) {
        if (sign.length === 1) out.c(sign.charCodeAt(0));else out.s(sign);
        i++;
        continue;
      }
      if (karCode(_c7)) {
        out.s(karAlone(String.fromCharCode(_c7), out.wordStart()));
        i++;
        continue;
      }
      if (_c7 === C_HAS) {
        out.c(38);
        i++;
        if (at(i) === C_ZWNJ || at(i) === C_ZWJ) i++;
        continue;
      }
      if (_c7 === C_ZWJ || _c7 === C_ZWNJ) {
        var p = i > 0 ? u[i - 1] : -1;
        var q = at(i + 1);
        if (!isBanglaChar(p) && !isBanglaChar(q)) out.c(_c7);
        i++;
        continue;
      }
      if (_c7 === C_NUKTA) {
        if (unknown) unknown.add("\u09BC");
        i++;
        continue;
      }
      if (_c7 >= 55296 && _c7 <= 56319 && i + 1 < m) {
        out.c(_c7);
        out.c(u[i + 1]);
        if (unknown) unknown.add(String.fromCharCode(_c7, u[i + 1]));
        i += 2;
        continue;
      }
      out.c(_c7);
      if (unknown && _c7 > 126 && !isSpaceCode(_c7)) unknown.add(String.fromCharCode(_c7));
      i++;
    }
    return out.toString();
  }
  function bijoyToUnicode(text, opts) {
    if (!text) return "";
    var o = opts != null ? opts : {};
    var keep = o.keepEnglish ? findEnglish(foldInput(text), []) : null;
    return decodeBijoy(text, keep, null, o);
  }
  function unicodeToBijoy(text, opts) {
    if (!text) return "";
    return encodeUnicode(text, {
      classic: (opts == null ? void 0 : opts.flavour) === "classic",
      unknown: null
    });
  }
  var BIJOY_MARKERS = new Set(Array.from("\u2020\u2021\u02C6\u2030\xAA\xA8\xAF\xA4\xD6\xFF\xB6\xCD\xD2\xD3\xD4\xD5\xB8\xEF\xA1\xA6\xA7\xA5\u0153\xFA\xB3\xB5\xC1\xBD\xF7\xF3\xF4\xCE\xD7"));
  function detectEncoding(text) {
    var s0 = text != null ? text : "";
    var s = s0.length > 2e5 ? s0.slice(0, 2e5) : s0;
    var uni = 0;
    var bij = 0;
    var eng = 0;
    var other = 0;
    var n = s.length;
    var i = 0;
    while (i < n) {
      while (i < n && isSpaceCode(s.charCodeAt(i))) i++;
      if (i >= n) break;
      var j = i;
      while (j < n && !isSpaceCode(s.charCodeAt(j))) j++;
      var tok = foldInput(s.slice(i, j));
      i = j;
      var bn = 0;
      var marker = 0;
      var letters = 0;
      for (var _k10 = 0; _k10 < tok.length; _k10++) {
        var _c8 = tok.charCodeAt(_k10);
        if (isBanglaChar(_c8)) bn++;else if (BIJOY_MARKERS.has(tok[_k10])) marker++;
        if (_c8 >= 65 && _c8 <= 90 || _c8 >= 97 && _c8 <= 122) letters++;
      }
      if (bn > 0) {
        uni++;
        continue;
      }
      var a = 0;
      var b = tok.length;
      while (a < b && LEAD_PUNCT.indexOf(tok[a]) >= 0) a++;
      while (b > a && TRAIL_PUNCT.indexOf(tok[b - 1]) >= 0) b--;
      var core = tok.slice(a, b);
      if (letters > 0 && (marker > 0 || /[`|]/.test(tok) || /[A-Za-z]\|$/.test(tok))) {
        bij++;
        continue;
      }
      if (letters === 0) {
        other++;
        continue;
      }
      var cls = classifyToken(core, core);
      if (cls === "E") eng++;else if (cls === "e" || cls === "a" || cls === "I") eng += 0.6, bij += 0.4;else if ((cls === "B" || cls === "U") && bijoyTokenPlausible(core)) bij++;else if (cls === "U") eng++;else eng += 0.5;
    }
    var total = uni + bij + eng;
    if (total === 0) {
      if (other === 0) return {
        kind: "empty",
        confidence: 1,
        detail: {
          unicodeWords: 0,
          bijoyWords: 0,
          englishWords: 0
        }
      };
      return {
        kind: "english",
        confidence: 0.3,
        detail: {
          unicodeWords: 0,
          bijoyWords: 0,
          englishWords: 0
        }
      };
    }
    var detail = {
      unicodeWords: uni,
      bijoyWords: Math.round(bij),
      englishWords: Math.round(eng)
    };
    var size = Math.min(1, 0.5 + total / 20);
    var pu = uni / total;
    var pb = bij / total;
    var pe = eng / total;
    var round = function round(x) {
      return Math.round(x * 100) / 100;
    };
    if (pu >= 0.8) return {
      kind: "unicode",
      confidence: round(pu * size),
      detail: detail
    };
    if (pb >= 0.7) return {
      kind: "bijoy",
      confidence: round(pb * size),
      detail: detail
    };
    if (pe >= 0.8) return {
      kind: "english",
      confidence: round(pe * size),
      detail: detail
    };
    if (uni === 0 && pb >= 0.5) return {
      kind: "bijoy",
      confidence: round(pb * size * 0.8),
      detail: detail
    };
    return {
      kind: "mixed",
      confidence: round(Math.max(pu, pb, pe) * size),
      detail: detail
    };
  }
  function isBijoyFont(name) {
    if (!name) return false;
    var n = name.trim().replace(/^[A-Z]{6}\+/, "");
    n = n.split(/[,]/)[0];
    n = n.replace(/-\d{3,}$/, "");
    n = n.replace(/[-_\s]+(bold|italic|oblique|regular|normal|light|medium|semibold|black|condensed|narrow|bolditalic|boldoblique)+$/i, "");
    n = n.replace(/(bold|italic|oblique|regular)+$/i, "");
    n = n.replace(/[-_\s]+/g, "").toLowerCase();
    if (!n) return false;
    var _iterator4 = _createForOfIteratorHelper(BIJOY_FONT_NAMES),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var f = _step4.value;
        if (f.toLowerCase() === n) return true;
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    return /[a-z]{2,}o?mj$/.test(n);
  }

  // bijoy_entry.js
  window.BijoyConverter = {
    bijoyToUnicode: bijoyToUnicode,
    unicodeToBijoy: unicodeToBijoy,
    detectEncoding: detectEncoding,
    isBijoyFont: isBijoyFont
  };
})();
/*! @kovapdf/bijoy-unicode | MIT | Built by KovaPDF, https://www.kovapdf.com */
