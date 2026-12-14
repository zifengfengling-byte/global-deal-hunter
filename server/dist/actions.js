// @bun
// ../node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType?._zod?.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType?._zod?.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType?._zod?.optin ?? undefined);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
// ../node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
// ../node_modules/@hatch/space-sdk/dist/server-contract.js
var ACTION_BRAND = "@hatch/space-sdk/action/v1";
var LEGACY_ACTION_BRAND = Symbol.for("@hatch/space-sdk/action");
function createDefineAction() {
  return function defineAction(spec) {
    return {
      __brand: ACTION_BRAND,
      request: spec.request,
      response: spec.response,
      ...spec.description !== undefined ? { description: spec.description } : {},
      ...spec.privileged !== undefined ? { privileged: spec.privileged } : {},
      handler: spec.handler
    };
  };
}
// ../node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// ../node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// ../node_modules/drizzle-orm/column-builder.js
class ColumnBuilder {
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}

// ../node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// ../node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// ../node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// ../node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

// ../node_modules/drizzle-orm/version.js
var version2 = "0.45.2";

// ../node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version2);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// ../node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// ../node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}

// ../node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// ../node_modules/drizzle-orm/utils.js
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// ../node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};

// ../node_modules/drizzle-orm/sql/expressions/select.js
function desc(column) {
  return sql`${column} desc`;
}
// ../node_modules/@hatch/space-sdk/dist/saved_product_lists.js
var SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE = "saved_product_lists_owner_only";
var SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND = "@hatch/space-sdk/SavedProductListsUnavailableError/v1";

class SavedProductListsUnavailableError extends Error {
  __brand = SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  code = SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE;
  constructor(message = "Live saved products are available only to the Space owner", options) {
    super(message, options);
    this.name = "SavedProductListsUnavailableError";
  }
  static is(value) {
    if (value instanceof SavedProductListsUnavailableError)
      return true;
    return typeof value === "object" && value !== null && value.__brand === SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  }
}
var CHECKED_FIELDS = ["name", "price", "sale_price", "currency"];
function sameSave(a, b) {
  return a.product.citation_id !== undefined && a.product.citation_id === b.product.citation_id && a.product.url === b.product.url && a.savedAt !== null && a.savedAt === b.savedAt;
}
function mergeSavedProductListsCache(previous, next) {
  if (!previous)
    return next;
  return {
    lists: next.lists.map((list) => {
      const earlier = previous.lists.find((candidate) => candidate.list === list.list);
      if (!earlier)
        return list;
      return {
        ...list,
        items: list.items.map((item) => {
          if (item.product.type !== "catalog" || item.price !== "saved" && item.price !== "refreshing") {
            return item;
          }
          const checked = earlier.items.find((candidate) => (candidate.price === "current" || candidate.price === "cached") && sameSave(candidate, item));
          if (!checked)
            return item;
          const product = { ...item.product };
          for (const field of CHECKED_FIELDS) {
            if (checked.product[field] === undefined)
              delete product[field];
            else
              product[field] = checked.product[field];
          }
          return { ...item, product, price: "cached" };
        })
      };
    })
  };
}

// ../node_modules/@hatch/space-sdk/dist/saved_products_action.js
var MAX_LISTS = 20;
var MAX_LIST_NAME_BYTES = 256;
var CACHE_TABLE = "hatch_saved_products";
var IMAGE_KEY = /^saved-products\/[0-9a-f]{64}\.img$/;
var IMAGE_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
var MAX_COMMIT_ATTEMPTS = 5;
var displayMessage = string2().refine((message) => message.trim().length > 0);
var savedProductsMessagesSchema = object({
  currentPrice: displayMessage,
  lastCheckedPrice: displayMessage,
  savedPrice: displayMessage,
  snapshotNotice: displayMessage,
  unavailableNotice: displayMessage,
  ownerSharedCopyNotice: displayMessage
});
var ENGLISH_MESSAGES = {
  currentPrice: "Current price",
  lastCheckedPrice: "Last checked price",
  savedPrice: "Saved price",
  snapshotNotice: "These are the saved products from the owner's last visit; prices may have changed since.",
  unavailableNotice: "Saved products aren't available in this copy.",
  ownerSharedCopyNotice: "This is your shared copy. Open the original Space in Muse to see live saved products."
};
var SAVED_PRODUCTS_REQUEST_SCHEMA = object({}).strict();
var PRODUCT_SCHEMA = object({
  type: _enum(["catalog", "marketplace", "browser"]),
  url: string2(),
  name: string2(),
  image_url: string2().nullable().optional(),
  citation_id: string2().optional(),
  product_id: string2().optional(),
  provider: string2().optional(),
  retailer_name: string2().optional(),
  brand: string2().optional(),
  price: string2().optional(),
  sale_price: string2().optional(),
  currency: string2().optional()
}).catchall(json());
var SAVED_PRODUCTS_RESPONSE_SCHEMA = object({
  lists: array(object({
    list: string2(),
    missing: boolean2(),
    items: array(object({
      product: PRODUCT_SCHEMA,
      image: string2().nullable(),
      priceLabel: string2().nullable()
    }))
  })),
  snapshotAt: string2().nullable(),
  notice: string2().nullable()
});
function savedProductsActionFor() {
  const defineAction = createDefineAction();
  return function savedProductsAction(options) {
    const configured = options?.messages;
    const messages = configured === "en" ? ENGLISH_MESSAGES : authoredMessages(configured);
    const selection = selectionOf(options);
    return defineAction({
      request: SAVED_PRODUCTS_REQUEST_SCHEMA,
      response: SAVED_PRODUCTS_RESPONSE_SCHEMA,
      description: "Returns the owner's saved product lists for this page: live for the owner, and the owner's last saved copy for anyone else.",
      handler: (ctx) => readSavedProducts(ctx, selection, messages)
    });
  };
}
function authoredMessages(configured) {
  const result = savedProductsMessagesSchema.safeParse(configured);
  if (!result.success) {
    throw new TypeError(`savedProductsAction requires messages: "en" for an English Space or all six display messages in the Space's language`);
  }
  return result.data;
}
function selectionOf(options) {
  if (options.lists === undefined)
    return { key: "declared", lists: [] };
  const lists = [...options.lists];
  if (lists.length === 0 || lists.length > MAX_LISTS) {
    throw new TypeError("savedProductsAction takes 1 to 20 list names");
  }
  const encoder = new TextEncoder;
  for (const name of lists) {
    if (typeof name !== "string" || name.length === 0 || encoder.encode(name).length > MAX_LIST_NAME_BYTES) {
      throw new TypeError("savedProductsAction takes list names of 1 to 256 UTF-8 bytes");
    }
  }
  if (new Set(lists).size !== lists.length) {
    throw new TypeError("savedProductsAction takes unique list names");
  }
  return { key: `lists:${JSON.stringify(lists)}`, lists };
}
async function readSavedProducts(ctx, selection, messages) {
  const startedMs = Date.now();
  let live;
  try {
    live = await ctx.tool.saved_product_lists(selection.lists);
  } catch (error) {
    if (!SavedProductListsUnavailableError.is(error))
      throw error;
    return savedCopy(ctx, selection, messages);
  }
  const lists = await commitLiveRead(ctx, selection, live, startedMs);
  return {
    lists: await publicLists(ctx, lists, { live: true, messages }),
    snapshotAt: null,
    notice: null
  };
}
async function savedCopy(ctx, selection, messages) {
  const ownerCopy = ctx.viewer?.source === "cloudflare" && ctx.viewer.isOwner === true;
  const unavailable = { lists: [], snapshotAt: null, notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.unavailableNotice };
  const declared = ctx.savedProductLists;
  const names = selection.lists.length === 0 ? declared : selection.lists;
  if (declared === undefined || names === undefined || names.some((name) => !declared.includes(name))) {
    return unavailable;
  }
  const db = ctx.db();
  const row = await cacheTableExists(db) ? await readRow(db, selection) : null;
  if (row === null)
    return unavailable;
  const saved = new Map(row.lists.lists.map((list) => [list.list, list]));
  const lists = names.flatMap((name) => saved.get(name) ?? []);
  if (lists.length === 0)
    return unavailable;
  return {
    lists: await publicLists(ctx, { lists }, { live: false, messages }),
    snapshotAt: row.readAt,
    notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.snapshotNotice
  };
}
async function commitLiveRead(ctx, selection, live, startedMs) {
  const db = ctx.db();
  await db.run(sql`CREATE TABLE IF NOT EXISTS hatch_saved_products (
      selection TEXT PRIMARY KEY NOT NULL,
      revision INTEGER NOT NULL,
      started_ms INTEGER NOT NULL,
      read_at TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      lists TEXT NOT NULL
    )`);
  const readAt = new Date().toISOString();
  const fresh = withoutPhotoUrls(live);
  for (let attempt = 0;attempt < MAX_COMMIT_ATTEMPTS; attempt += 1) {
    const row = await readRow(db, selection);
    if (row !== null && row.startedMs > startedMs)
      return row.lists;
    const merged = mergeSavedProductListsCache(row?.lists, fresh);
    const fingerprint = await fingerprintOf(merged);
    const body = JSON.stringify(merged);
    const committed = row === null ? await db.all(sql`INSERT INTO hatch_saved_products (selection, revision, started_ms, read_at, fingerprint, lists)
              VALUES (${selection.key}, 1, ${startedMs}, ${readAt}, ${fingerprint}, ${body})
              ON CONFLICT(selection) DO NOTHING RETURNING revision`) : await db.all(sql`UPDATE hatch_saved_products
              SET revision = revision + 1, started_ms = ${startedMs}, read_at = ${readAt},
                fingerprint = ${fingerprint}, lists = ${body}
              WHERE selection = ${selection.key} AND revision = ${row.revision} RETURNING revision`);
    if (committed.length === 0)
      continue;
    if (row?.fingerprint !== fingerprint)
      ctx.invalidateQueries();
    return merged;
  }
  throw new Error("the saved products cache kept changing during this read; try again");
}
async function cacheTableExists(db) {
  const rows = await db.all(sql`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${CACHE_TABLE}`);
  return rows.length > 0;
}
var STORED_ITEM = object({
  product: PRODUCT_SCHEMA,
  image: _null3(),
  imageKey: string2().regex(IMAGE_KEY).nullable(),
  imageVersion: string2().min(1).nullable(),
  savedAt: string2().nullable(),
  price: _enum(["current", "saved", "refreshing", "cached"])
});
var STORED_LISTS = object({
  lists: array(object({ list: string2(), missing: boolean2(), items: array(STORED_ITEM) }))
});
var STORED_ROW = object({
  revision: number2().int(),
  started_ms: number2().int(),
  read_at: string2(),
  fingerprint: string2(),
  lists: string2()
});
async function readRow(db, selection) {
  const rows = await db.all(sql`SELECT revision, started_ms, read_at, fingerprint, lists FROM hatch_saved_products
      WHERE selection = ${selection.key}`);
  if (rows.length === 0)
    return null;
  const row = STORED_ROW.safeParse(rows[0]);
  let lists;
  try {
    lists = row.success ? JSON.parse(row.data.lists) : undefined;
  } catch {
    lists = undefined;
  }
  const parsed = STORED_LISTS.safeParse(lists);
  if (!row.success || !parsed.success) {
    throw new Error("the saved products cache in this Space's database is unreadable");
  }
  return {
    revision: row.data.revision,
    startedMs: row.data.started_ms,
    readAt: row.data.read_at,
    fingerprint: row.data.fingerprint,
    lists: parsed.data
  };
}
function withoutPhotoUrls(lists) {
  return {
    lists: lists.lists.map((list) => ({
      ...list,
      items: list.items.map((item) => ({ ...item, image: null }))
    }))
  };
}
async function fingerprintOf(lists) {
  const shown = lists.lists.map((list) => ({
    list: list.list,
    missing: list.missing,
    items: list.items.map((item) => {
      const { image_url: _expiring, ...product } = item.product;
      return {
        product,
        imageKey: item.imageKey,
        imageVersion: item.imageVersion,
        savedAt: item.savedAt,
        price: item.price === "current" || item.price === "cached" ? "checked" : "saved"
      };
    })
  }));
  const bytes = new TextEncoder().encode(canonicalJson(shown));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function canonicalJson(value) {
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).filter(([, field]) => field !== undefined).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    return `{${entries.map(([key, field]) => `${JSON.stringify(key)}:${canonicalJson(field)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}
async function publicLists(ctx, lists, { live, messages }) {
  const photos = new Map;
  const photo = (item) => {
    const { imageKey: key, imageVersion: version } = item;
    if (key === null || version === null)
      return Promise.resolve(null);
    const cacheKey = `${key}
${version}`;
    let url = photos.get(cacheKey);
    if (url === undefined) {
      url = live ? versionedUrl(ctx, key, version) : storedPhotoUrl(ctx, key);
      photos.set(cacheKey, url);
    }
    return url;
  };
  return Promise.all(lists.lists.map(async (list) => ({
    list: list.list,
    missing: list.missing,
    items: await Promise.all(list.items.map(async (item) => ({
      product: item.product,
      image: await photo(item),
      priceLabel: priceLabel(item, live, messages)
    })))
  })));
}
async function storedPhotoUrl(ctx, key) {
  const stored = await ctx.blobs.head(key);
  if (stored === null || stored.key !== key || !IMAGE_CONTENT_TYPES.has(stored.contentType) || stored.size <= 0 || stored.etag.length === 0) {
    return null;
  }
  return versionedUrl(ctx, key, stored.etag);
}
async function versionedUrl(ctx, key, version) {
  const url = await ctx.blobs.getUrl(key);
  const hash = url.indexOf("#");
  const [base, fragment] = hash === -1 ? [url, ""] : [url.slice(0, hash), url.slice(hash)];
  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}${fragment}`;
}
function priceLabel(item, live, messages) {
  const { price, sale_price: sale } = item.product;
  if (!price && !sale)
    return null;
  switch (item.price) {
    case "current":
      return live ? messages.currentPrice : messages.lastCheckedPrice;
    case "cached":
      return messages.lastCheckedPrice;
    case "saved":
    case "refreshing":
      return messages.savedPrice;
  }
}

// ../node_modules/@hatch/space-sdk/dist/index.js
var defineAction = createDefineAction();
var savedProductsAction = savedProductsActionFor();

// ../node_modules/drizzle-orm/sqlite-core/foreign-keys.js
class ForeignKeyBuilder {
  static [entityKind] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}

// ../node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// ../node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// ../node_modules/drizzle-orm/sqlite-core/columns/blob.js
class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/custom.js
class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn {
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

// ../node_modules/drizzle-orm/sqlite-core/columns/integer.js
class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn {
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer2(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/numeric.js
class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn {
  static [entityKind] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/real.js
class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn {
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

// ../node_modules/drizzle-orm/sqlite-core/columns/text.js
class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn {
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn {
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/all.js
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer: integer2,
    numeric,
    real,
    text
  };
}

// ../node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};

// src/schema.ts
var deals = sqliteTable("deals", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  vendor: text("vendor").notNull(),
  summary: text("summary").notNull(),
  quota: text("quota").notNull(),
  conditions: text("conditions").notNull(),
  region: text("region").notNull(),
  cost: text("cost").notNull(),
  risk: text("risk").notNull(),
  category: text("category", {
    enum: ["\u5927\u6A21\u578B API", "AI \u5E94\u7528\u8BD5\u7528", "\u4E91\u670D\u52A1", "\u5F00\u53D1\u5DE5\u5177", "\u514D\u8D39\u7B97\u529B", "\u5F85\u5206\u7C7B"]
  }).notNull(),
  expiresAt: text("expires_at"),
  expiryLabel: text("expiry_label").notNull(),
  verificationStatus: text("verification_status", {
    enum: ["\u5DF2\u6838\u5B9E", "\u672A\u6838\u5B9E", "\u90E8\u5206\u6838\u5B9E"]
  }).notNull(),
  lifecycleStatus: text("lifecycle_status", {
    enum: ["\u5728\u67B6", "\u5DF2\u7ED3\u675F"]
  }).notNull().default("\u5728\u67B6"),
  quotaHeadline: text("quota_headline").notNull().default(""),
  sourceName: text("source_name").notNull(),
  sourceUrl: text("source_url").notNull(),
  officialUrl: text("official_url").notNull(),
  firstSeen: text("first_seen").notNull(),
  lastVerified: text("last_verified"),
  lastChecked: text("last_checked").notNull(),
  scoreQuota: integer2("score_quota"),
  scoreTrust: integer2("score_trust"),
  scoreDifficulty: integer2("score_difficulty"),
  scoreUtility: integer2("score_utility"),
  scoreAudience: integer2("score_audience"),
  scoreUrgency: integer2("score_urgency"),
  scoreRisk: integer2("score_risk"),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var sweepSeen = sqliteTable("sweep_seen", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  sourceKey: text("source_key").notNull(),
  externalId: text("external_id").notNull(),
  title: text("title").notNull(),
  sourceUrl: text("source_url").notNull(),
  disposition: text("disposition", { enum: ["added", "matched"] }).notNull(),
  matchedSlug: text("matched_slug"),
  firstSeen: text("first_seen").notNull(),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var checks2 = sqliteTable("checks", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  dealSlug: text("deal_slug"),
  sourceName: text("source_name").notNull(),
  sourceUrl: text("source_url").notNull(),
  status: text("status").notNull(),
  note: text("note").notNull(),
  checkedAt: integer2("checked_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});

// src/aihot-deals.ts
var AIHOT_SOURCE_URL = "https://aihot.news/free-tokens";
var AIHOT_DEALS = [
  ["aihot-doubao-daily-checkin", "\u6BCF\u5929\u90FD\u80FD\u9886", "\u8C46\u5305\u7535\u8111\u7248\u6BCF\u5929\u7B7E\u5230\u9886 200 \u989D\u5EA6", "\u8C46\u5305\uFF08\u5B57\u8282\u8DF3\u52A8\uFF09", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 200 \u989D\u5EA6", "\u6BCF\u5929\u7B7E\u5230\u9886 200 \u989D\u5EA6\uFF08AIHot \u6CE8\uFF1A\u672A\u6709\u9002\u7528\u7684\u989D\u5EA6\u5355\u72EC\u552E\u4EF7\uFF0C\u4E0D\u6298\u94B1\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u4E0D\u542B Pro \xB7 \u4E0D\u542B\u89C6\u9891\u751F\u6210", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u7B7E\u5230\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u67088\u65E5\u6838\u5B9E"],
  ["aihot-officeace-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "\u534E\u4E3A\u679C\u529E OfficeAce \u514D\u8D39\u7248\u6BCF\u65E5\u767B\u5F55\u9001 50 \u79EF\u5206", "\u534E\u4E3A\u679C\u529E OfficeAce", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 50 \u79EF\u5206", "\u514D\u8D39\u7248\uFF08\u4E2A\u4EBA\u4F53\u9A8C\u7248 \xA50\uFF09\u6BCF\u65E5\u767B\u5F55\u8D60\u9001 50 \u79EF\u5206\uFF0C\u5F53\u65E5\u6709\u6548", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u5BA2\u6237\u7AEF\u6216\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F \xB7 \u9650\u65F6\u6D3B\u52A8", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\u6D3B\u52A8\uFF0C\u6BCF\u65E5\u767B\u5F55\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670810\u65E5\u6838\u5B9E\uFF1B2026-12-06 \u5B98\u65B9\u590D\u6838\u66F4\u6B63\uFF1A\u514D\u8D39\u7248\u4E3A\u6BCF\u65E5 50 \u79EF\u5206\uFF0C100 \u79EF\u5206\u662F\u7545\u4EAB\u7248/\u4F18\u4EAB\u7248\u53E3\u5F84"],
  ["aihot-meoo-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "\u79D2\u609F\u6BCF\u5929\u767B\u5F55\u9886 2000 \u79EF\u5206", "\u79D2\u609F Meoo", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 2000 \u79EF\u5206", "\u6BCF\u5929\u767B\u5F55\u9886 2000 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u767B\u5F55\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B\u8D5B\u535A\u9E21\u86CB\u6709\u540C\u540D\u6761\u76EE\uFF08\u79D2\u609F Meoo \u6BCF\u5929\u767B\u5F55\u9001 2000 \u79EF\u5206\uFF09\u4EA4\u53C9\u5370\u8BC1"],
  ["aihot-modelscope-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "\u9B54\u642D\u793E\u533A\u6BCF\u5929\u9001 200 \u9B54\u7C92\u8C03\u6A21\u578B API", "\u9B54\u642D\u793E\u533A\uFF08\u963F\u91CC\uFF09", "\u5927\u6A21\u578B API", "\u6BCF\u5929 200 \u9B54\u7C92", "\u6BCF\u5929\u9001 200 \u9B54\u7C92\uFF0C\u53EF\u8C03\u6A21\u578B API", "\u6240\u6709\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u8981\u7ED1\u963F\u91CC\u4E91\u8D26\u53F7 \xB7 \u9700\u9A8C\u8BC1\u90AE\u7BB1", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-sensetime-raccoon-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "\u5546\u6C64\u5C0F\u6D63\u718A\u514D\u8D39\u7248\u6BCF\u5929\u9001 300 \u79EF\u5206", "\u5546\u6C64\u5C0F\u6D63\u718A", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 300 \u79EF\u5206", "\u514D\u8D39\u7248\u6BCF\u5929\u9001 300 \u79EF\u5206", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-tencent-ima-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "\u817E\u8BAF ima \u6BCF\u65E5\u7B7E\u5230\u9886 50 \u7B97\u529B", "\u817E\u8BAF ima", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 50 \u7B97\u529B", "\u6BCF\u65E5\u7B7E\u5230\u9886 50 \u7B97\u529B", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u5BA2\u6237\u7AEF\u7B7E\u5230", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u7B7E\u5230\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u67089\u65E5\u6838\u5B9E\uFF1B\u8D5B\u535A\u9E21\u86CB\u6709\u540C\u540D\u6761\u76EE\uFF08\u817E\u8BAF ima \u6BCF\u5929\u7B7E\u5230\u9886 50 \u7B97\u529B\uFF09\u4EA4\u53C9\u5370\u8BC1"],
  ["aihot-ace-music-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "ACE Music \u514D\u8D39\u6863\u6BCF\u5929\u53EF\u751F\u6210 4 \u9996\u6B4C", "ACE Music", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 4 \u9996\u6B4C", "\u514D\u8D39\u6863\u6BCF\u5929\u53EF\u751F\u6210 4 \u9996\u6B4C\uFF08\u6BCF\u6B21\u751F\u6210 2 \u9996\u3001\u8017 4 \u79EF\u5206\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 v1 \u7CFB\u5217\u4E0D\u53EF\u4E0B\u8F7D \xB7 v1 \u7CFB\u5217\u9650\u975E\u5546\u7528", "\u5730\u533A\u4EE5\u5B98\u65B9\u4E3A\u51C6", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B2026-12-06 \u5B98\u65B9\u590D\u6838\u66F4\u6B63\uFF1A\u514D\u8D39\u6863\u73B0\u4E3A\u6BCF\u5929 4 \u9996\u6B4C\uFF0C\u5B98\u65B9\u5DF2\u65E0\u300C20 \u79EF\u5206\u300D\u8868\u8FF0"],
  ["aihot-astudio-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "AStudio \u4F53\u9A8C\u7248\u6BCF\u5929\u767B\u5F55\u9886 100 \u79EF\u5206", "AStudio", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 100 \u79EF\u5206", "\u4F53\u9A8C\u7248\u6BCF\u5929\u767B\u5F55\u9886 100 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 Mac \u9700\u82F9\u679C\u82AF\u7247", "\u5730\u533A\u4EE5\u5B98\u65B9\u4E3A\u51C6", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u767B\u5F55\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-cloudflare-workers-ai-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "Cloudflare Workers AI \u6BCF\u5929\u514D\u8D39 1 \u4E07 Neurons", "Cloudflare", "\u4E91\u670D\u52A1", "\u6BCF\u5929 1 \u4E07 Neurons", "\u6BCF\u5929\u514D\u8D39 10,000 Neurons\uFF08Cloudflare \u5B98\u65B9\u5B9A\u4EF7\u6587\u6863\u539F\u6587\uFF1A10,000 Neurons per day at no charge\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u514D\u8D39\u8BA1\u5212\u8D85\u989D\u5373\u505C", "\u5168\u7403", null, "\u672A\u516C\u5E03\uFF08\u5E38\u9A7B\u514D\u8D39\u5C42\uFF0C\u6BCF\u65E5\u91CD\u7F6E\uFF09", "\u5DF2\u6253\u5F00 Cloudflare \u5B98\u65B9\u5B9A\u4EF7\u6587\u6863\u6838\u5BF9\uFF0C\u989D\u5EA6\u539F\u6587\u547D\u4E2D"],
  ["aihot-ernie-flash-openrouter", "\u6BCF\u5929\u90FD\u80FD\u9886", "ERNIE 5.5 Flash Preview \u9650\u514D\uFF08\u7ECF OpenRouter\uFF09", "\u767E\u5EA6\u6587\u5FC3 \xB7 OpenRouter", "\u5927\u6A21\u578B API", "\u6BCF\u5929\u5171\u4EAB 50 \u6B21", "\u9650\u514D\u8C03\u7528\uFF0C\u5171\u4EAB\u6BCF\u65E5 50 \u6B21\u3001\u6BCF\u5206\u949F 20 \u6B21", "\u90E8\u5206\u6A21\u578B \xB7 \u5171\u4EAB\u6BCF\u65E5 50 \u6B21 \xB7 \u6BCF\u5206\u949F 20 \u6B21", "\u5168\u7403", null, "\u672A\u516C\u5E03\uFF08\u9650\u514D\uFF0C\u989D\u5EA6\u548C\u767D\u5AD6\u8BA1 OpenRouter \u901A\u7528\u514D\u8D39\u5C42\u53E3\u5F84\u4E00\u81F4\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B\u767D\u5AD6\u8BA1 OpenRouter \u6761\u76EE\u8F7D\u660E :free \u6A21\u578B\u6BCF\u5929 50 \u6B21\u3001\u6BCF\u5206\u949F 20 \u6B21\uFF0C\u53EF\u4EA4\u53C9\u5370\u8BC1"],
  ["aihot-minimax-code-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "MiniMax Code \u65B0\u7528\u6237\u6BCF\u5929\u81EA\u52A8\u83B7 400 \u79EF\u5206", "MiniMax", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u5929 400 \u79EF\u5206", "\u65B0\u7528\u6237\u6BCF\u5929\u81EA\u52A8\u83B7 400 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u6BCF\u65E5\u81EA\u52A8\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B2026-12-06 \u5B98\u65B9\u590D\u6838\u66F4\u6B63\uFF1A\u5B98\u65B9 FAQ \u53EA\u8BF4\u65B0\u7528\u6237\u6BCF\u5929\u83B7 400 \u79EF\u5206\u3001\u672A\u63D0\u300C\u7B7E\u5230\u300D\uFF0C\u5DF2\u6309\u5B98\u65B9\u53E3\u5F84\u6539\u5199"],
  ["aihot-qoder-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "Qoder \u6BCF\u5929 10 \u70B9\u9886 100 Credits\uFF08\u9650 Pro \u8BD5\u7528/\u4ED8\u8D39\u4E2A\u4EBA\u7248\uFF09", "Qoder\uFF08\u963F\u91CC\uFF09", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u5929 100 Credits", "\u6BCF\u5929 10 \u70B9\u53EF\u9886 100 Credits\uFF08\u81EA 2026-11-19 10:00 \u8D77\u4EC5 Pro \u8BD5\u7528\u6216\u4ED8\u8D39\u4E2A\u4EBA\u7248\u7528\u6237\u53EF\u9886\uFF0C\u514D\u8D39\u7528\u6237\u4E0D\u53EF\u9886\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u4EC5\u4E2A\u4EBA\u8D26\u53F7 \xB7 2026-11-19 \u8D77\u514D\u8D39\u7528\u6237\u4E0D\u53EF\u9886", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B2026-12-06 \u5B98\u65B9\u590D\u6838\u52A0\u6CE8\u9886\u53D6\u8D44\u683C\u6536\u7D27\uFF082026-11-19 10:00 \u8D77\uFF09"],
  ["aihot-trae-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "TRAE \u6BCF\u5929\u7B7E\u5230\u9886 100 \u79EF\u5206", "TRAE\uFF08\u5B57\u8282\u8DF3\u52A8\uFF09", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u5929 100 \u79EF\u5206", "\u6BCF\u5929\u7B7E\u5230\u9886 100 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u7B7E\u5230\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-workbuddy-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "WorkBuddy \u6BCF\u5929\u9886 100 \u79EF\u5206", "WorkBuddy\uFF08\u817E\u8BAF\uFF09", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u5929 100 \u79EF\u5206", "\u6BCF\u5929\u9886 100 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u67088\u65E5\u6838\u5B9E\uFF1B\u8D5B\u535A\u9E21\u86CB\u6709\u540C\u540D\u6761\u76EE\uFF08WorkBuddy \u6BCF\u5929\u9886 100 \u79EF\u5206\uFF09\u4EA4\u53C9\u5370\u8BC1"],
  ["aihot-wps-lingxi-daily", "\u6BCF\u5929\u90FD\u80FD\u9886", "WPS \u7075\u7280\u7B7E\u5230\u9886 100 \u667A\u70B9\uFF0C\u7B2C 7 \u5929\u8D77\u6BCF\u5929 200", "WPS \u7075\u7280\uFF08\u91D1\u5C71\u529E\u516C\uFF09", "AI \u5E94\u7528\u8BD5\u7528", "\u6BCF\u5929 100\u2013200 \u667A\u70B9", "\u7B7E\u5230\u9886 100 \u667A\u70B9\uFF0C\u7B2C 7 \u5929\u8D77\u6BCF\u5929 200 \u667A\u70B9", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u65E5\u7B7E\u5230\u53EF\u9886\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B\u8D5B\u535A\u9E21\u86CB\u6709\u540C\u540D\u6761\u76EE\uFF08WPS \u7075\u7280\u6BCF\u5929\u7B7E\u5230\u9886\u667A\u70B9\uFF09\u4EA4\u53C9\u5370\u8BC1"],
  ["aihot-rime-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "Rime \u6BCF\u6708 50 \u7F8E\u5143\u8BED\u97F3\u6A21\u578B\u989D\u5EA6", "Rime", "\u5927\u6A21\u578B API", "\u6BCF\u6708 $50 \u989D\u5EA6", "\u6BCF\u6708 50 \u7F8E\u5143\u8BED\u97F3\u6A21\u578B\u989D\u5EA6\uFF08AIHot \u6298\u7B97\u7EA6 \xA5334\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u65E0\u9700\u7ED1\u5361 \xB7 \u9650\u5546\u4E1A\u7528\u9014 \xB7 \u9650\u8BC4\u4F30\u548C\u5F00\u53D1 \xB7 \u5E74\u6EE1 18 \u5C81", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-drex-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "Drex \u6BCF\u6708 5 \u7F8E\u5143\u6A21\u578B\u8C03\u7528\u989D\u5EA6", "Drex\uFF08Nace AI\uFF09", "\u5927\u6A21\u578B API", "\u6BCF\u6708 $5 \u989D\u5EA6", "\u6BCF\u6708 5 \u7F8E\u5143\u6A21\u578B\u8C03\u7528\u989D\u5EA6\uFF08AIHot \u6298\u7B97\u7EA6 \xA533\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u6CE8\u518C\u6EE1\u4E00\u4E2A\u6708 \xB7 \u771F\u4EBA\u8D26\u53F7\u8BA4\u8BC1 \xB7 \u53EF\u514D\u7ED1\u5361 \xB7 \u514D\u8D39\u53D1\u653E\u6709\u9650\u989D", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-livekit-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "LiveKit \u6BCF\u6708\u9001 2.50 \u7F8E\u5143\u6A21\u578B\u63A8\u7406\u989D\u5EA6", "LiveKit", "\u5927\u6A21\u578B API", "\u6BCF\u6708 $2.50 \u989D\u5EA6", "\u6BCF\u6708\u9001 2.50 \u7F8E\u5143\u6A21\u578B\u63A8\u7406\u989D\u5EA6\uFF08AIHot \u6298\u7B97\u7EA6 \xA517\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u65E0\u9700\u7ED1\u5361 \xB7 \u9700\u5F00\u53D1\u63A5\u5165", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-ling-monthly-coupon", "\u6BCF\u6708\u90FD\u80FD\u9886", "\u8682\u8681\u767E\u7075\u6BCF\u6708 1 \u65E5\u9001 10 \u5143\u62B5\u6263\u5238", "\u8682\u8681\u767E\u7075", "\u5927\u6A21\u578B API", "\u6BCF\u6708 \xA510 \u62B5\u6263\u5238", "\u6BCF\u6708 1 \u65E5\u9001 10 \u5143\u62B5\u6263\u5238\uFF08\u9762\u503C\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u65B0\u8BA1\u8D39\u5E73\u53F0 \xB7 \u6708\u4E2D\u5347\u7EA7\u4E0D\u8865\u53D1", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708 1 \u65E5\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-edgeone-makers-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "EdgeOne Makers \u6BCF\u6708 50 \u4E07 Token", "\u817E\u8BAF\u4E91 EdgeOne Makers", "\u4E91\u670D\u52A1", "\u6BCF\u6708 50 \u4E07 Token", "\u6BCF\u6708 50 \u4E07 Token\uFF08AIHot \u6298\u7B97\u7EA6 \xA50.3\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u4EC5\u9650\u6280\u672F\u9A8C\u8BC1 \xB7 \u8D26\u53F7\u5171\u4EAB\u989D\u5EA6 \xB7 \u81EA\u63A5\u5BC6\u94A5\u53E6\u6536\u8D39", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-intern-dianyan-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "\u4E66\u751F\xB7\u7AEF\u781A\u6D4B\u8BD5\u671F\u6BCF\u6708\u9001\u514D\u8D39\u58A8\u70B9", "\u4E66\u751F\xB7\u7AEF\u781A\uFF08\u4E0A\u6D77 AI \u5B9E\u9A8C\u5BA4\uFF09", "\u5927\u6A21\u578B API", "\u6BCF\u6708\u514D\u8D39\u58A8\u70B9", "\u6D4B\u8BD5\u671F\u6BCF\u6708\u9001\u514D\u8D39\u58A8\u70B9\uFF08\u6570\u91CF\u4EE5\u8D26\u6237\u4E3A\u51C6\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u6D4B\u8BD5\u671F\u798F\u5229 \xB7 \u989D\u5EA6\u4EE5\u8D26\u6237\u4E3A\u51C6", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6D4B\u8BD5\u671F\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u67089\u65E5\u6838\u5B9E"],
  ["aihot-tencent-adp-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "\u817E\u8BAF\u4E91 ADP \u4F53\u9A8C\u7248\u6BCF\u6708\u9001 15,000 PU", "\u817E\u8BAF\u4E91 ADP", "\u4E91\u670D\u52A1", "\u6BCF\u6708 15,000 PU", "\u4F53\u9A8C\u7248\u6BCF\u6708\u9001 15,000 PU", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u817E\u8BAF\u4E91\u4E3B\u8D26\u53F7", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-elevenlabs-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "ElevenLabs \u514D\u8D39\u6863\u6BCF\u6708 1 \u4E07\u79EF\u5206", "ElevenLabs", "\u5927\u6A21\u578B API", "\u6BCF\u6708 10,000 \u79EF\u5206", "\u514D\u8D39\u6863\u6BCF\u6708 10,000 \u79EF\u5206\uFF08\u5B98\u65B9\u5B9A\u4EF7\u9875 Free \u6863\u8F7D\u660E 10,000 credits\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u4E0D\u53EF\u5546\u7528 \xB7 \u516C\u5F00\u53D1\u5E03\u987B\u7F72\u540D \xB7 \u4E0D\u542B\u89C6\u9891\u751F\u6210", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF08\u5E38\u9A7B\u514D\u8D39\u6863\uFF0C\u6BCF\u6708\u91CD\u7F6E\uFF09", "\u5DF2\u6253\u5F00 ElevenLabs \u5B98\u65B9\u5B9A\u4EF7\u9875\u6838\u5BF9\uFF0CFree \u6863 10,000 credits \u547D\u4E2D"],
  ["aihot-trae-cn-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "TRAE \u56FD\u5185\u7248\u6BCF\u6708 500 \u79EF\u5206", "TRAE \u56FD\u5185\u7248\uFF08\u5B57\u8282\u8DF3\u52A8\uFF09", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u6708 500 \u79EF\u5206", "\u56FD\u5185\u7248\u6BCF\u6708 500 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-workbuddy-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "WorkBuddy \u4F53\u9A8C\u7248\u6BCF\u6708 500 \u79EF\u5206", "WorkBuddy\uFF08\u817E\u8BAF\uFF09", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u6708 500 \u79EF\u5206", "\u4F53\u9A8C\u7248\u6BCF\u6708 500 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u6BCF\u6708\u53D1\u653E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-zed-student-monthly", "\u6BCF\u6708\u90FD\u80FD\u9886", "Zed \u5728\u8BFB\u5927\u5B66\u751F\u6BCF\u6708 10 \u7F8E\u5143 AI \u989D\u5EA6\uFF0C\u6301\u7EED\u4E00\u5E74", "Zed", "\u5F00\u53D1\u5DE5\u5177", "\u6BCF\u6708 $10 \u989D\u5EA6 \xD7 12 \u4E2A\u6708", "\u5728\u8BFB\u5927\u5B66\u751F\u6BCF\u6708 10 \u7F8E\u5143 AI \u989D\u5EA6\uFF0C\u6301\u7EED\u4E00\u5E74\uFF08AIHot \u6298\u7B97\u7EA6 \xA567/\u6708\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u4EC5\u5728\u8BFB\u5B66\u751F \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u5B66\u6821\u90AE\u7BB1\u9A8C\u8BC1 \xB7 GitHub \u8D26\u53F7 30 \u5929\u4EE5\u4E0A", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF08\u5B66\u751F\u6743\u76CA\uFF0C\u6301\u7EED\u4E00\u5E74\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-huawei-madao-invite", "\u5176\u4ED6\u798F\u5229", "\u534E\u4E3A\u7801\u9053\u53D7\u9080\u6CE8\u518C\u989D\u5916\u9886 1000 \u79EF\u5206", "\u534E\u4E3A\u4E91\u7801\u9053", "\u5F00\u53D1\u5DE5\u5177", "1000 \u79EF\u5206", "\u53D7\u9080\u6CE8\u518C\u989D\u5916\u9886 1000 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u9700\u597D\u53CB\u9080\u8BF7 \xB7 \u9996\u6B21\u4F7F\u7528\u7801\u9053 \xB7 \u79EF\u5206\u5236\u5957\u9910", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\uFF0CAIHot \u6807\u6CE8\u8FD8\u5269\u7EA6 3 \u5929\uFF0C2026-11-11 \u6838\u5B9E\uFF09", "\u8D5B\u535A\u9E21\u86CB\u6709\u540C\u540D\u6761\u76EE\uFF08\u534E\u4E3A\u4E91\u7801\u9053\u9080\u8BF7\u597D\u53CB\u6CE8\u518C\uFF0C\u53CC\u65B9\u5404\u5F97 1000 \u79EF\u5206\uFF09\u4EA4\u53C9\u5370\u8BC1"],
  ["aihot-autoclaw-double11", "\u5176\u4ED6\u798F\u5229", "\u667A\u8C31 AutoClaw \u56FD\u5185\u7248\u53CC\u5341\u4E00\u767B\u5F55\u9886 5000 \u4E07 Tokens", "\u667A\u8C31 AutoClaw", "AI \u5E94\u7528\u8BD5\u7528", "5000 \u4E07 Token", "\u53CC\u5341\u4E00\u671F\u95F4\u767B\u5F55\u56FD\u5185\u7248\u9886 5000 \u4E07 Tokens", "\u6240\u6709\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u56FD\u5185\u7248\u8D26\u53F7 \xB7 \u6BCF\u8D26\u53F7\u4E00\u6B21", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\uFF0CAIHot \u6807\u6CE8\u8FD8\u5269\u7EA6 3 \u5929\uFF0C2026-11-11 \u6838\u5B9E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-ling-flash-free", "\u5176\u4ED6\u798F\u5229", "\u8682\u8681\u767E\u7075 Ling-3.2-flash \u9650\u65F6\u514D\u8D39\u8C03\u7528\uFF08\u5DF2\u7ED3\u675F\uFF0C\u73B0\u6536\u8D39\uFF09", "\u8682\u8681\u767E\u7075", "\u5927\u6A21\u578B API", "\u9650\u65F6\u514D\u8D39\u5DF2\u7ED3\u675F", "\u9650\u65F6\u514D\u8D39\u5DF2\u7ED3\u675F\uFF08\u514D\u8D39\u671F\u7EA6 2026-11-05 \u81F3 11-19\uFF09\uFF1B\u73B0\u6309 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA\u6536\u8D39", "\u90E8\u5206\u6A21\u578B \xB7 \u9700\u7ED1\u5B9A\u652F\u4ED8\u5B9D \xB7 \u514D\u8D39\u671F\u5DF2\u7ED3\u675F\uFF0C\u73B0\u6536\u8D39", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-11-19", "\u514D\u8D39\u671F\u5DF2\u7ED3\u675F\uFF08\u7EA6 2026-11-05 \u81F3 11-19\uFF09\uFF1B\u73B0\u4EF7 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B2026-12-06 \u5B98\u65B9\u590D\u6838\uFF1A\u9650\u65F6\u514D\u8D39\u5DF2\u7ED3\u675F\u3001\u73B0\u6309\u5B98\u65B9\u73B0\u4EF7\u6536\u8D39\uFF0C\u5DF2\u5F52\u6863"],
  ["aihot-minimax-h3-image", "\u5176\u4ED6\u798F\u5229", "MiniMax Code \u9650\u65F6\u514D\u8D39\u751F\u6210 10 \u5F20 H3 Image \u56FE\u7247", "MiniMax", "\u5F00\u53D1\u5DE5\u5177", "\u514D\u8D39\u751F\u6210 10 \u5F20\u56FE", "\u9650\u65F6\u514D\u8D39\u751F\u6210 10 \u5F20 H3 Image \u56FE\u7247", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u7528\u5B8C\u540E\u6D88\u8017\u989D\u5EA6", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\uFF0CAIHot \u6807\u6CE8\u8FD8\u5269\u7EA6 5 \u5929\uFF0C2026-11-11 \u6838\u5B9E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-stepaudio3-free", "\u5176\u4ED6\u798F\u5229", "StepAudio 3 \u56DB\u6B3E\u9884\u89C8\u6A21\u578B\u9650\u65F6\u514D\u8D39\u8C03\u7528", "\u9636\u8DC3\u661F\u8FB0 StepAudio", "\u5927\u6A21\u578B API", "\u9650\u65F6\u514D\u8D39\u8C03\u7528", "StepAudio 3 \u56DB\u6B3E\u9884\u89C8\u6A21\u578B\u9650\u65F6\u514D\u8D39\u8C03\u7528", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 TTS\u3001ASR \u6536\u8D39 \xB7 \u97F3\u8272\u670D\u52A1\u53E6\u6536\u8D39", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\uFF0CAIHot \u6807\u6CE8\u8FD8\u5269\u7EA6 5 \u5929\uFF0C2026-11-11 \u6838\u5B9E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-workbuddy-hy4-free", "\u5176\u4ED6\u798F\u5229", "WorkBuddy\uFF0FCodeBuddy Hy4 \u9650\u65F6\u514D\u8D39\u989D\u5EA6", "WorkBuddy\uFF0FCodeBuddy\uFF08\u817E\u8BAF\uFF09", "\u5F00\u53D1\u5DE5\u5177", "\u9650\u65F6\u514D\u8D39\u989D\u5EA6", "Hy4 \u6A21\u578B\u9650\u65F6\u514D\u8D39\u989D\u5EA6", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u514D\u8D39\u989D\u5EA6\u6709\u9650 \xB7 \u8D85\u989D\u7559\u610F\u79EF\u5206", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\uFF0CAIHot \u6807\u6CE8\u8FD8\u5269\u7EA6 3 \u5929\uFF0C2026-11-11 \u6838\u5B9E\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-scnet-100m", "\u5176\u4ED6\u798F\u5229", "\u8D85\u7B97\u4E92\u8054\u7F51\u65B0\u7528\u6237\u9886 1 \u4EBF Token", "\u8D85\u7B97\u4E92\u8054\u7F51\uFF08\u56FD\u5BB6\u8D85\u7B97\u4E92\u8054\u7F51\uFF09", "\u514D\u8D39\u7B97\u529B", "1 \u4EBF Token", "\u65B0\u7528\u6237\u9886 1 \u4EBF Token\uFF08AIHot \u6298\u7B97\u7EA6 \xA560\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u5BA2\u6237\u7AEF\u9886\u53D6 \xB7 \u6BCF\u65E5\u9650\u91CF \xB7 \u7528\u5B8C\u6263\u73B0\u91D1\u4F59\u989D", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-12-31", "2026-12-31 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B\u6CE8\u610F\u989D\u5EA6\u7528\u5B8C\u4F1A\u6263\u73B0\u91D1\u4F59\u989D"],
  ["aihot-drex-newuser", "\u5176\u4ED6\u798F\u5229", "Drex \u65B0\u4EBA 5 \u7F8E\u5143\u6A21\u578B\u8C03\u7528\u989D\u5EA6", "Drex\uFF08Nace AI\uFF09", "\u5927\u6A21\u578B API", "$5 \u65B0\u4EBA\u989D\u5EA6", "\u65B0\u4EBA 5 \u7F8E\u5143\u6A21\u578B\u8C03\u7528\u989D\u5EA6\uFF08AIHot \u6298\u7B97\u7EA6 \xA533\uFF09", "\u6240\u6709\u6A21\u578B \xB7 \u65B0\u4EBA\u4E13\u4EAB \xB7 \u771F\u4EBA\u8D26\u53F7\u8BA4\u8BC1 \xB7 \u53EF\u514D\u7ED1\u5361 \xB7 \u514D\u8D39\u53D1\u653E\u6709\u9650\u989D", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u4E00\u6B21\u6027\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-zed-trial", "\u5176\u4ED6\u798F\u5229", "Zed 14 \u5929\u8BD5\u7528\u9886 5 \u7F8E\u5143\u6A21\u578B\u989D\u5EA6", "Zed", "\u5F00\u53D1\u5DE5\u5177", "14 \u5929\u8BD5\u7528 \xB7 $5 \u989D\u5EA6", "14 \u5929\u8BD5\u7528\u9886 5 \u7F8E\u5143\u6A21\u578B\u989D\u5EA6\uFF08AIHot \u6298\u7B97\u7EA6 \xA533\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u6D77\u5916", null, "\u672A\u516C\u5E03\uFF0814 \u5929\u8BD5\u7528\uFF0C\u81EA\u9886\u53D6\u8D77\u7B97\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-qianfan-coupon", "\u5176\u4ED6\u798F\u5229", "\u767E\u5EA6\u5343\u5E06\u65B0\u7528\u6237\u9001 20 \u5143\u4EE3\u91D1\u5238", "\u767E\u5EA6\u5343\u5E06", "\u5927\u6A21\u578B API", "\xA520 \u4EE3\u91D1\u5238", "\u65B0\u7528\u6237\u9001 20 \u5143\u4EE3\u91D1\u5238", "\u6240\u6709\u6A21\u578B \xB7 \u8981\u5B9E\u540D", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-11-30", "2026-11-30 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-ling-newuser-20", "\u5176\u4ED6\u798F\u5229", "\u8682\u8681\u767E\u7075\u65B0\u7528\u6237\u6216\u5347\u7EA7\u8D26\u6237\u9001 20 \u5143", "\u8682\u8681\u767E\u7075", "\u5927\u6A21\u578B API", "\xA520", "\u65B0\u7528\u6237\u6216\u5347\u7EA7\u8D26\u6237\u9001 20 \u5143", "AIHot \u6CE8\uFF1A\u65B0\u4EBA\u5238\u5B98\u65B9\u6CA1\u5355\u72EC\u5199\u8303\u56F4\uFF0C\u4EE5\u63A7\u5236\u53F0\u4E3A\u51C6", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA/\u5347\u7EA7\u8D26\u6237\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-siliconflow-16", "\u5176\u4ED6\u798F\u5229", "\u7845\u57FA\u6D41\u52A8\u5B9E\u540D\u8BA4\u8BC1\u9001 16 \u5143\u4EE3\u91D1\u5238", "\u7845\u57FA\u6D41\u52A8 SiliconFlow", "\u5927\u6A21\u578B API", "\xA516 \u4EE3\u91D1\u5238", "\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\u9001 16 \u5143\u4EE3\u91D1\u5238", "\u6240\u6709\u6A21\u578B \xB7 \u8981\u5B9E\u540D", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-12-31", "2026-12-31 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-bailian-newuser", "\u5176\u4ED6\u798F\u5229", "\u963F\u91CC\u4E91\u767E\u70BC\u65B0\u4EBA\u5404\u6A21\u578B\u901A\u5E38\u9001 100 \u4E07 Token", "\u963F\u91CC\u4E91\u767E\u70BC", "\u5927\u6A21\u578B API", "\u6BCF\u6A21\u578B 100 \u4E07 Token", "\u9996\u6B21\u5F00\u901A\u767E\u70BC\u7684\u65B0\u7528\u6237\uFF0C\u5E73\u53F0\u4E3B\u6D41\u6A21\u578B\u6BCF\u6B3E\u901A\u5E38\u9001 100 \u4E07 Token \u514D\u8D39\u989D\u5EA6\uFF08AIHot \u6298\u7B97\u7EA6 \xA57.1 \u8D77\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u53EA\u9650\u5317\u4EAC\u5730\u57DF \xB7 \u9700\u901A\u7528 API Key \xB7 \u7528\u5B8C\u81EA\u52A8\u8F6C\u4ED8\u8D39", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u989D\u5EA6\uFF0C\u6709\u6548\u671F\u4EE5\u767E\u70BC\u63A7\u5236\u53F0\u4E3A\u51C6\uFF09", "AIHot \u6807\u6CE8 11\u670812\u65E5\u6838\u5B9E\uFF1B\u6CE8\u610F\u7528\u5B8C\u81EA\u52A8\u8F6C\u4ED8\u8D39"],
  ["aihot-scnet-10m", "\u5176\u4ED6\u798F\u5229", "\u8D85\u7B97\u4E92\u8054\u7F51\u65B0\u7528\u6237\u9886 1000 \u4E07 Token", "\u8D85\u7B97\u4E92\u8054\u7F51\uFF08\u56FD\u5BB6\u8D85\u7B97\u4E92\u8054\u7F51\uFF09", "\u514D\u8D39\u7B97\u529B", "1000 \u4E07 Token", "\u65B0\u7528\u6237\u9886 1000 \u4E07 Token\uFF08AIHot \u6298\u7B97\u7EA6 \xA56\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u9650\u91CF\u5148\u5230\u5148\u5F97 \xB7 \u7528\u5B8C\u6263\u73B0\u91D1\u4F59\u989D \xB7 \u578B\u53F7\u53EF\u80FD\u8C03\u6574", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-12-31", "2026-12-31 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B\u6CE8\u610F\u989D\u5EA6\u7528\u5B8C\u4F1A\u6263\u73B0\u91D1\u4F59\u989D"],
  ["aihot-deepseek-harness-6", "\u5176\u4ED6\u798F\u5229", "DeepSeek Harness \u767B\u5F55\u9001 6 \u5143", "DeepSeek Harness", "\u5927\u6A21\u578B API", "\xA56", "\u767B\u5F55\u9001 6 \u5143", "\u6240\u6709\u6A21\u578B \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 +86 \u624B\u673A\u53F7 \xB7 \u9650\u91CF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u9650\u91CF\uFF09", "AIHot \u6807\u6CE8 11\u67088\u65E5\u6838\u5B9E"],
  ["aihot-tokenhub-newuser", "\u5176\u4ED6\u798F\u5229", "TokenHub \u65B0\u4EBA\u8BED\u8A00\u4E0E\u591A\u6A21\u6001\u6A21\u578B\u9001 100 \u4E07 Token", "TokenHub", "\u5927\u6A21\u578B API", "100 \u4E07 Token", "\u65B0\u4EBA\u8BED\u8A00\u4E0E\u591A\u6A21\u6001\u6A21\u578B\u9001 100 \u4E07 Token\uFF08AIHot \u6298\u7B97\u7EA6 \xA52.4\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u989D\u5EA6\u4EE5\u63A7\u5236\u53F0\u4E3A\u51C6", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-12-31", "2026-12-31 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-doubao-newuser-30d", "\u5176\u4ED6\u798F\u5229", "\u8C46\u5305\u7535\u8111\u7248\u65B0\u7528\u6237\u9886 30 \u5929\u514D\u8D39\u4F53\u9A8C", "\u8C46\u5305\uFF08\u5B57\u8282\u8DF3\u52A8\uFF09", "AI \u5E94\u7528\u8BD5\u7528", "30 \u5929\u514D\u8D39\u4F53\u9A8C", "\u65B0\u7528\u6237\u9886 30 \u5929\u514D\u8D39\u4F53\u9A8C\u5957\u9910", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u4E0D\u542B Pro \xB7 \u4E0D\u542B\u89C6\u9891\u751F\u6210", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237 30 \u5929\u4F53\u9A8C\uFF09", "AIHot \u6807\u6CE8 11\u67088\u65E5\u6838\u5B9E"],
  ["aihot-volcano-newuser", "\u5176\u4ED6\u798F\u5229", "\u706B\u5C71\u65B9\u821F\u65B0\u7528\u6237 4 \u6B3E\u8C46\u5305\u6A21\u578B\u5404\u9001 50 \u4E07 Token", "\u706B\u5C71\u65B9\u821F\uFF08\u706B\u5C71\u5F15\u64CE\uFF09", "\u5927\u6A21\u578B API", "\u6BCF\u6A21\u578B 50 \u4E07 Token", "\u65B0\u7528\u6237 4 \u6B3E\u8C46\u5305\u6A21\u578B\u5404\u9001 50 \u4E07 Token\uFF08\u6BCF\u4E2A\u6A21\u578B\u5404\u4E00\u4EFD\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u4EC5\u5728\u7EBF\u63A8\u7406 \xB7 \u4E0D\u542B\u63D2\u4EF6\u548C\u5B58\u50A8", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u989D\u5EA6\uFF09", "AIHot \u6807\u6CE8 11\u670812\u65E5\u6838\u5B9E"],
  ["aihot-meoo-newuser", "\u5176\u4ED6\u798F\u5229", "\u79D2\u609F\u65B0\u7528\u6237\u9996\u6708 5000 \u79EF\u5206", "\u79D2\u609F Meoo", "AI \u5E94\u7528\u8BD5\u7528", "\u9996\u6708 5000 \u79EF\u5206", "\u65B0\u7528\u6237\u9996\u6708 5000 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u9996\u6708\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-wx-miniprogram-cloud", "\u5176\u4ED6\u798F\u5229", "\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F\u9001 10 \u4EBF Token \u4E0E 10 \u4E07\u5F20\u751F\u56FE", "\u817E\u8BAF\u4E91\u5F00\u53D1\uFF08\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F\uFF09", "\u4E91\u670D\u52A1", "10 \u4EBF Token + 10 \u4E07\u5F20\u751F\u56FE", "\u9001 10 \u4EBF Token \u4E0E 10 \u4E07\u5F20\u751F\u56FE\uFF08\u6587\u751F\u56FE\u3001\u56FE\u751F\u56FE\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u9700\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F\u8D26\u53F7 \xB7 \u4EC5\u9650\u4E91\u5F00\u53D1\u5185\u4F7F\u7528 \xB7 Token \u7528\u5B8C\u6263\u5957\u9910", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2026-12-31", "2026-12-31 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-astudio-newuser", "\u5176\u4ED6\u798F\u5229", "AStudio \u65B0\u7528\u6237\u4E0B\u8F7D\u767B\u5F55\u9886 1000 \u79EF\u5206", "AStudio", "AI \u5E94\u7528\u8BD5\u7528", "1000 \u79EF\u5206", "\u65B0\u7528\u6237\u4E0B\u8F7D\u767B\u5F55\u9886 1000 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 Mac \u9700\u82F9\u679C\u82AF\u7247", "\u5730\u533A\u4EE5\u5B98\u65B9\u4E3A\u51C6", null, "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u4E00\u6B21\u6027\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-qoder-newuser", "\u5176\u4ED6\u798F\u5229", "Qoder \u65B0\u4EBA 300 Credits \u52A0\u4E24\u5468 Pro", "Qoder\uFF08\u963F\u91CC\uFF09", "\u5F00\u53D1\u5DE5\u5177", "300 Credits + \u4E24\u5468 Pro", "\u65B0\u4EBA 300 Credits \u52A0\u4E24\u5468 Pro", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u4E00\u6B21\u6027\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-trae-cn-newuser", "\u5176\u4ED6\u798F\u5229", "TRAE \u56FD\u5185\u7248\u65B0\u7528\u6237\u6CE8\u518C\u9001 2000 \u79EF\u5206", "TRAE \u56FD\u5185\u7248\uFF08\u5B57\u8282\u8DF3\u52A8\uFF09", "\u5F00\u53D1\u5DE5\u5177", "2000 \u79EF\u5206", "\u65B0\u7528\u6237\u6CE8\u518C\u9001 2000 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u4E00\u6B21\u6027\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-workbuddy-buddyone", "\u5176\u4ED6\u798F\u5229", "WorkBuddy \u5173\u8054 Buddy One \u9001 100 \u79EF\u5206", "WorkBuddy\uFF08\u817E\u8BAF\uFF09", "\u5F00\u53D1\u5DE5\u5177", "100 \u79EF\u5206", "\u5173\u8054 Buddy One \u9001 100 \u79EF\u5206", "\u6240\u6709\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u4EC5\u7535\u8111\u7AEF \xB7 \u6682\u4E0D\u652F\u6301\u89E3\u7ED1", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u5173\u8054\u8D60\u9001\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-bailian-student", "\u5176\u4ED6\u798F\u5229", "\u963F\u91CC\u4E91\u5728\u8BFB\u5B66\u751F\u9886 300 \u5143\u6A21\u578B\u62B5\u6263\u91D1", "\u963F\u91CC\u4E91\u767E\u70BC", "\u5927\u6A21\u578B API", "\xA5300 \u62B5\u6263\u91D1", "\u5728\u8BFB\u5B66\u751F\u9886 300 \u5143\u6A21\u578B\u62B5\u6263\u91D1", "\u90E8\u5206\u6A21\u578B \xB7 \u4EC5\u5728\u8BFB\u5B66\u751F \xB7 \u8981\u5B9E\u540D \xB7 \u8D85\u989D\u6309\u91CF\u6536\u8D39 \xB7 \u6BCF\u65E5\u9650\u91CF \xB7 \u4F18\u60E0\u8D26\u5355\u4E0D\u53EF\u62B5\u6263", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", "2027-03-31", "2027-03-31 \u622A\u6B62\uFF08AIHot \u6807\u6CE8\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-opencode-free", "\u5176\u4ED6\u798F\u5229", "OpenCode \u9650\u65F6\u514D\u8D39\u6A21\u578B\uFF08DeepSeek V4.1 Flash Free \u7B49\uFF09", "OpenCode", "\u5F00\u53D1\u5DE5\u5177", "\u9650\u65F6\u514D\u8D39\u6A21\u578B", "\u9650\u65F6\u514D\u8D39\u6A21\u578B\u4E3A DeepSeek V4.1 Flash Free \u7B49\uFF08\u4EE5\u5B98\u65B9\u6A21\u578B\u9875\u4E3A\u51C6\uFF09\uFF1BMiniMax \u4E3A\u4ED8\u8D39\u6A21\u578B\uFF08M3 $0.30\u3001M2.7 $1.20\u3001M2.5 $0.06\uFF0C\u975E\u514D\u8D39\uFF09\uFF1BLongCat-2.0 \u5DF2\u4E8E 2026-11-22 \u4E0B\u7EBF", "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u90E8\u5206\u6570\u636E\u7528\u4E8E\u8BAD\u7EC3 \xB7 Beam \u9650\u6D77\u5916", "\u5730\u533A\u4EE5\u5B98\u65B9\u4E3A\u51C6", null, "\u672A\u516C\u5E03\uFF08\u9650\u65F6\u514D\u8D39\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E\uFF1B2026-12-06 \u5B98\u65B9\u590D\u6838\u91CD\u5199\uFF1A\u5220\u9664\u300C\u9650\u65F6\u514D\u8D39\u7528 MiniMax\u3001LongCat\u300D\u65E7\u8BF4\u6CD5\uFF08MiniMax \u5DF2\u6536\u8D39\u3001LongCat-2.0 \u5DF2\u4E0B\u7EBF\uFF09"],
  ["aihot-minicpm-ocr-free", "\u5176\u4ED6\u798F\u5229", "\u9762\u58C1 MiniCPM-OCR \u514D\u8D39 API", "\u9762\u58C1\u667A\u80FD MiniCPM", "\u5927\u6A21\u578B API", "\u514D\u8D39 API", "MiniCPM-OCR \u514D\u8D39 API", "\u90E8\u5206\u6A21\u578B \xB7 \u624B\u673A\u53F7\u9A8C\u8BC1", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u5E38\u9A7B\u514D\u8D39\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-siliconflow-free-models", "\u5176\u4ED6\u798F\u5229", "\u7845\u57FA\u6D41\u52A8 OCR\u3001\u8BED\u97F3\u3001\u5411\u91CF\u4E0E\u751F\u56FE\u6A21\u578B\u514D\u8D39\u8C03\u7528", "\u7845\u57FA\u6D41\u52A8 SiliconFlow", "\u5927\u6A21\u578B API", "\u6307\u5B9A\u6A21\u578B\u514D\u8D39\u8C03\u7528", "OCR\u3001\u8BED\u97F3\u3001\u5411\u91CF\u4E0E\u751F\u56FE\u7B49\u6307\u5B9A\u6A21\u578B\u514D\u8D39\u8C03\u7528\uFF08\u6309\u6A21\u578B\u9650\u901F\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u8981\u5B9E\u540D \xB7 \u6309\u6A21\u578B\u9650\u901F \xB7 \u6587\u751F\u56FE", "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09", null, "\u672A\u516C\u5E03\uFF08\u5E38\u9A7B\u514D\u8D39\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"],
  ["aihot-somark-oxr-free", "\u5176\u4ED6\u798F\u5229", "SoMark OXR \u514D\u8D39\u89E3\u6790\u6587\u6863 API", "SoMark", "\u5927\u6A21\u578B API", "\u514D\u8D39\u6587\u6863\u89E3\u6790 API", "OXR \u514D\u8D39\u89E3\u6790\u6587\u6863 API\uFF08\u6B21\u6570\u4EE5\u5B98\u65B9\u4E3A\u51C6\uFF09", "\u90E8\u5206\u6A21\u578B \xB7 \u65E0\u9700\u6CE8\u518C \xB7 \u8BF7\u6C42\u6392\u961F \xB7 \u4E0D\u5EFA\u8BAE\u751F\u4EA7\u4F7F\u7528", "\u5730\u533A\u4EE5\u5B98\u65B9\u4E3A\u51C6", null, "\u672A\u516C\u5E03\uFF08\u5E38\u9A7B\u514D\u8D39\uFF09", "AIHot \u6807\u6CE8 11\u670811\u65E5\u6838\u5B9E"]
];
var AIHOT_OFFICIAL_VERIFIED = {
  "aihot-cloudflare-workers-ai-daily": {
    officialUrl: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    note: "Cloudflare \u5B98\u65B9\u5B9A\u4EF7\u6587\u6863\u539F\u6587\u8F7D\u660E\u6BCF\u5929 10,000 Neurons \u514D\u8D39"
  },
  "aihot-elevenlabs-monthly": {
    officialUrl: "https://elevenlabs.io/pricing",
    note: "ElevenLabs \u5B98\u65B9\u5B9A\u4EF7\u9875 Free \u6863\u8F7D\u660E\u6BCF\u6708 10,000 credits"
  },
  "aihot-modelscope-daily": {
    officialUrl: "https://modelscope.cn/docs/magicube/intro",
    note: "\u9B54\u642D\u5B98\u65B9\u6587\u6863\uFF1A\u6BCF\u65E5\u767B\u5F55\u5956\u52B1 200 \u9B54\u7C92/\u5929\uFF08\u5F53\u65E5\u6709\u6548\uFF09\uFF1B\u7ED1\u5B9A\u963F\u91CC\u4E91\u8D26\u53F7\u662F\u53E6\u4E00\u9879\u5956\u52B1 50 \u9B54\u7C92/\u5929\uFF0C\u4E0E AIHot \u5361\u9762\u628A\u4E24\u8005\u6DF7\u5728\u4E00\u8D77\u7684\u5199\u6CD5\u4E0D\u540C\uFF1B\u5B98\u65B9\u6587\u6863\u672A\u89C1\u300C\u8981\u5B9E\u540D\u300D\u539F\u6587"
  },
  "aihot-livekit-monthly": {
    officialUrl: "https://livekit.io/pricing",
    note: "LiveKit \u5B98\u65B9\u5B9A\u4EF7\u9875\uFF08\u53CA\u5176\u5B98\u65B9 markdown \u7248\uFF09\uFF1ABuild \u6863 $0/\u6708\u3001\u65E0\u9700\u7ED1\u5361\uFF0C\u542B LiveKit Inference credits $2.50\uFF08\u7EA6 50 \u5206\u949F\uFF09"
  },
  "aihot-rime-monthly": {
    officialUrl: "https://www.rime.ai/pricing",
    note: "Rime \u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1A\u514D\u8D39\u6863 $0/\u6708\u3001\u65E0\u9700\u7ED1\u5361\uFF0C\u6BCF\u6708 $50 \u7528\u91CF\u3001\u6309\u6708\u7EED\u53D1\uFF1BFAQ \u540C\u4E49\u590D\u8FF0"
  },
  "aihot-zed-student-monthly": {
    officialUrl: "https://zed.dev/education",
    note: "Zed \u5B98\u65B9\u6559\u80B2\u9875\u4E0E\u6587\u6863\uFF1A\u5B66\u751F\u8BA1\u5212\u542B $10/\u6708 token credits\u3001\u514D\u8D39\u4E00\u5E74\uFF0C\u5BF9\u8C61\u4E3A verified university students\uFF1B\u5B98\u65B9\u672A\u7528\u300C\u5B66\u6821\u90AE\u7BB1\u9A8C\u8BC1\u300D\u539F\u8BDD"
  },
  "aihot-zed-trial": {
    officialUrl: "https://zed.dev/pricing",
    note: "Zed \u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1A14 \u5929 Pro \u514D\u8D39\u8BD5\u7528\u542B $5 \u7528\u91CF\u3001\u65E0\u9700\u7ED1\u5361\uFF0C\u7528\u5B8C $5 \u6216\u6EE1 14 \u5929\u5148\u5230\u8005\u7ED3\u675F"
  },
  "aihot-opencode-free": {
    officialUrl: "https://opencode.ai/docs/console/models/",
    note: "2026-12-06 \u5B98\u65B9\u590D\u6838\uFF08OpenCode \u5B98\u65B9\u6A21\u578B\u9875\uFF09\uFF1A\u9650\u65F6\u514D\u8D39\u6A21\u578B\u4E3A DeepSeek V4.1 Flash Free \u7B49\uFF1BMiniMax \u662F\u4ED8\u8D39\u6A21\u578B\uFF08M3 $0.30\u3001M2.7 $1.20\u3001M2.5 $0.06\uFF09\uFF0C\u4E0D\u662F\u514D\u8D39\uFF1BLongCat-2.0 \u5DF2\u4E8E 2026-11-22 \u4E0B\u7EBF\u3002\u65E7\u5361\u9762\u300C\u9650\u65F6\u514D\u8D39\u7528 MiniMax\u3001LongCat\u300D\u8BF4\u6CD5\u5DF2\u5220\u9664\uFF1B\u5B98\u65B9\u672A\u7ED9\u514D\u8D39\u7ED3\u675F\u65E5\u671F"
  },
  "aihot-siliconflow-free-models": {
    officialUrl: "https://www.siliconflow.cn/pricing",
    note: "\u7845\u57FA\u6D41\u52A8\u5B98\u65B9\u5B9A\u4EF7\u9875\u6807\u300C\u514D\u8D39\u300D\uFF1APaddleOCR-VL-1.5\uFF08OCR\uFF09\u3001bge \u7CFB\u5217\uFF08\u5411\u91CF/\u91CD\u6392\uFF09\u3001Kwai-Kolors\uFF08\u751F\u56FE\uFF09\u3001XingChenASR/SenseVoiceSmall\uFF08\u8BED\u97F3\uFF09\uFF1B\u6CE8\u610F\u5E76\u975E\u5168\u90E8\u8BED\u97F3\u6A21\u578B\u514D\u8D39\uFF08\u5982 Qwen3-ASR\u3001CosyVoice2 \u6536\u8D39\uFF09"
  },
  "aihot-siliconflow-16": {
    officialUrl: "https://www.siliconflow.cn/news/yj02gsluu233nit05mtf8m9m",
    note: "\u90E8\u5206\u6838\u5B9E\uFF1A\u7845\u57FA\u6D41\u52A8\u5B98\u65B9\u65B0\u95FB\uFF082026-11-04\uFF09\u786E\u8BA4\u65B0\u7528\u6237\u53EF\u83B7 16 \u5143\u8D60\u91D1\uFF1B\u4F46\u5B98\u65B9\u9875\u672A\u5199\u300C\u5B9E\u540D\u8BA4\u8BC1\u5238\u300D\u53E3\u5F84\u3001\u4E5F\u672A\u5199 2026-12-31 \u622A\u6B62\u65E5\u2014\u2014\u672C\u5361\u5230\u671F\u65E5\u4ECD\u53EA\u662F AIHot \u6807\u6CE8\uFF0C\u672A\u83B7\u5B98\u65B9\u786E\u8BA4"
  },
  "aihot-bailian-newuser": {
    officialUrl: "https://help.aliyun.com/en/model-studio/new-free-quota",
    note: "\u963F\u91CC\u4E91\u767E\u70BC\u5B98\u65B9\u6587\u6863\uFF1A\u4EC5\u5317\u4EAC\u5730\u57DF\u6A21\u578B\u6709\u514D\u8D39\u989D\u5EA6\u3001\u6BCF\u6A21\u578B\u72EC\u7ACB\uFF08\u901A\u5E38 100 \u4E07 Token\uFF09\u3001\u6709\u6548\u671F 90 \u5929\u3001\u7528\u5B8C\u81EA\u52A8\u8F6C\u6309\u91CF\u4ED8\u8D39\uFF08\u53EF\u5F00\u542F\u300C\u4EC5\u514D\u8D39\u989D\u5EA6\u300D\u9632\u6263\u8D39\uFF09\uFF1B\u6CE8\u610F\u5B98\u65B9 2026-10-29 \u5DF2\u79FB\u9664 209 \u4E2A\u6A21\u578B\u7684\u65B0\u7528\u6237\u514D\u8D39\u989D\u5EA6\uFF08\u542B qwen-max/plus\u3001deepseek-v3.2 \u7B49\uFF09\uFF0C\u5DF2\u53D1\u653E\u7684\u4ECD\u53EF\u7528\uFF0C\u65B0\u53D1\u5E03\u6A21\u578B\u4ECD\u6709\u989D\u5EA6"
  },
  "aihot-tencent-adp-monthly": {
    officialUrl: "https://main.qcloudimg.com/raw/document/product/pdf/1759_104196_cn.pdf",
    note: "\u817E\u8BAF\u4E91 ADP \u5B98\u65B9\u8D2D\u4E70\u6307\u5357\uFF082026-10-30 \u7248\uFF09\uFF1A\u5DF2\u5B9E\u540D\u4E3B\u8D26\u53F7\u9996\u6B21\u5F00\u901A\u53EF\u9886\u4F53\u9A8C\u7248\uFF0C\u957F\u671F\u6709\u6548\u3001\u6BCF\u6708\u8D60\u9001 15,000 PU\uFF1B\u5F00\u901A\u524D\u9700\u5B8C\u6210\u817E\u8BAF\u4E91\u5B9E\u540D\u8BA4\u8BC1"
  },
  "aihot-edgeone-makers-monthly": {
    officialUrl: "https://cloud.tencent.com/document/product/1552/132789",
    note: "\u817E\u8BAF\u4E91\u5B98\u65B9\u914D\u989D\u6587\u6863\uFF1AEdgeOne Makers \u514D\u8D39\u7248\u5185\u7F6E\u6A21\u578B\u514D\u8D39\u989D\u5EA6 50 \u4E07 token/\u6708\uFF1B\u6587\u6863\u6CE8\u660E\u5546\u7528\u540E\u914D\u989D\u53EF\u80FD\u8C03\u6574"
  },
  "aihot-somark-oxr-free": {
    officialUrl: "https://www.somark.ai/blogs/somark-api-update-free-monthly-pages-and-configurable-parsing-output",
    note: "SoMark \u5B98\u65B9\u535A\u5BA2\u539F\u6587\uFF1ANo signup or API key needed\uFF0C\u8BF7\u6C42\u6392\u961F\u3001\u7A33\u5B9A\u6027\u4E0D\u4FDD\u8BC1\u3001\u4E0D\u5EFA\u8BAE\u751F\u4EA7\u4F7F\u7528\uFF0C\u514D\u8D39\u6301\u7EED\u5230\u670D\u52A1\u5668\u625B\u4E0D\u4F4F\u4E3A\u6B62\uFF08\u65E0\u56FA\u5B9A\u622A\u6B62\u65E5\uFF09"
  },
  "aihot-autoclaw-double11": {
    officialUrl: "https://autoclaw.zhipuai.cn/blog/news/M11W2/",
    note: "\u667A\u8C31 AutoClaw \u5B98\u65B9\u6D3B\u52A8\u9875\u539F\u6587\uFF1A11 \u6708 9\u201315 \u65E5\u767B\u5F55\u5373\u5F97 50M Tokens\u3001\u6BCF\u8D26\u53F7\u9650\u9886\u4E00\u6B21\u3001\u79EF\u5206\u6709\u6548\u671F\u81F3 11 \u6708 15 \u65E5 23:59\uFF1B\u5B98\u65B9\u9875\u672A\u63D0\u5B9E\u540D\u4E0E\u4EC5\u7535\u8111\u7AEF\uFF0C\u4E0E AIHot \u5361\u9762\u6807\u7B7E\u4E0D\u4E00\u81F4\uFF0C\u4EE5\u5B98\u65B9\u9875\u4E3A\u51C6\u30022026-12-06 \u590D\u6838\uFF1A\u6D3B\u52A8\u5DF2\u7ED3\u675F\u3001\u65E0\u5EF6\u671F\uFF0C\u672C\u5361\u5DF2\u5F52\u6863\u4E3A\u5DF2\u7ED3\u675F"
  },
  "aihot-huawei-madao-invite": {
    officialUrl: "https://activity.huaweicloud.com/codearts_invite.html",
    note: "\u534E\u4E3A\u4E91\u5B98\u65B9\u6D3B\u52A8\u9875\uFF1A\u9080\u8BF7\u4EBA\u5F97 1000 \u79EF\u5206\uFF0C\u88AB\u9080\u8BF7\u4EBA\u5F53\u5929\u9886 5000\uFF08\u6CE8\u518C 4000 + \u53D7\u9080 1000\uFF09\uFF1B\u6D3B\u52A8\u81F3 2026-11-15 23:59\uFF0C\u79EF\u5206\u6709\u6548\u671F 1 \u4E2A\u6708\uFF0C\u5355\u4EBA\u7D2F\u8BA1\u4E0A\u9650 50,000\u30022026-12-06 \u590D\u6838\uFF1A\u6D3B\u52A8\u5DF2\u7ED3\u675F\u3001\u65E0\u5EF6\u671F\uFF0C\u672C\u5361\u5DF2\u5F52\u6863\u4E3A\u5DF2\u7ED3\u675F"
  },
  "aihot-workbuddy-hy4-free": {
    officialUrl: "https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/",
    note: "\u817E\u8BAF\u5B98\u65B9\u65B0\u95FB\u7A3F\u786E\u8BA4 11 \u6708 4\u201315 \u65E5 WorkBuddy \u4E0E CodeBuddy \u514D\u8D39\uFF1B\u4F46\u5B98\u65B9\u672A\u516C\u5E03\u514D\u8D39\u989D\u5EA6\u6570\u5B57\uFF0C\u672C\u5361\u4E0D\u5199\u5177\u4F53\u989D\u5EA6\uFF0C\u4EE5\u4EA7\u54C1\u5185\u663E\u793A\u4E3A\u51C6\u30022026-12-06 \u590D\u6838\uFF1A\u514D\u8D39\u671F\uFF0811 \u6708 4\u201315 \u65E5\uFF09\u5DF2\u7ED3\u675F\uFF0C\u672C\u5361\u5DF2\u5F52\u6863\u4E3A\u5DF2\u7ED3\u675F\uFF1BTokenHub \u4E94\u6298\u81F3 12 \u6708 31 \u65E5\u662F\u4ED8\u8D39\u6298\u6263\u3001\u4E0D\u662F\u514D\u8D39\uFF0C\u52FF\u6DF7\u6DC6"
  },
  "aihot-stepaudio3-free": {
    officialUrl: "https://platform.stepfun.ai/docs/en/guides/pricing/details",
    note: "\u90E8\u5206\u6838\u5B9E\uFF1A\u9636\u8DC3\u5B98\u65B9\u5B9A\u4EF7\u9875\u901A\u77E5\u2014\u2014\u514D\u8D39\u5B9E\u9645\u5230 2026-11-23 12:00 \u7ED3\u675F\uFF082026-12-06 \u590D\u6838\u66F4\u6B63\uFF0C\u539F\u8BB0\u5F55\u7684 2026-11-17 \u4E0D\u51C6\uFF09\uFF0C\u672C\u5361\u5DF2\u5F52\u6863\u4E3A\u5DF2\u7ED3\u675F\uFF1B\u4E2A\u4EBA\u8D26\u53F7\u9700\u5148\u5B8C\u6210\u5B9E\u540D\uFF1BTTS/ASR \u4E3A\u6536\u8D39\u9879\u3002\u300C\u56DB\u6B3E\u300D\u4E4B\u6570\u5B98\u65B9\u5B9A\u4EF7\u9875\u672A\u9010\u4E00\u70B9\u540D\uFF0C\u6B64\u70B9\u4E3A\u90E8\u5206\u6838\u5B9E"
  },
  "aihot-ling-flash-free": {
    officialUrl: "https://developer.ant-ling.com/en/docs/models/price/",
    note: "\u8682\u8681\u767E\u7075\u5B98\u65B9\u6587\u6863\u539F\u6587\uFF1ALing-3.2-flash \u4E0A\u7EBF\u540E\u524D\u4E24\u5468\u514D\u8D39\uFF1B\u9996\u6B21\u8C03\u7528\u524D\u9700\u7ED1\u5B9A\u652F\u4ED8\u5B9D\uFF08\u4EC5\u4E2A\u4EBA\u652F\u4ED8\u5B9D\uFF09\u30022026-12-06 \u590D\u6838\uFF1A\u9650\u65F6\u514D\u8D39\u5DF2\u7ED3\u675F\uFF08\u514D\u8D39\u671F\u7EA6 2026-11-05 \u81F3 11-19\uFF09\uFF0C\u73B0\u6309 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA\u6536\u8D39\uFF0C\u672C\u5361\u5DF2\u5F52\u6863\u4E3A\u5DF2\u7ED3\u675F\u3001\u4E0D\u518D\u514D\u8D39"
  },
  "aihot-ling-monthly-coupon": {
    officialUrl: "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",
    note: "\u8682\u8681\u767E\u7075\u5B98\u65B9\u8BA1\u8D39\u5347\u7EA7\u6587\u6863\uFF1A\u6BCF\u6708 1 \u65E5\u5411\u65B0\u8BA1\u8D39\u5E73\u53F0\u8D26\u6237\u53D1\u653E 1 \u5F20 10 \u5143 Token \u62B5\u6263\u5238\uFF0C\u4EC5\u5F53\u6708\u6709\u6548"
  },
  "aihot-ling-newuser-20": {
    officialUrl: "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",
    note: "\u8682\u8681\u767E\u7075\u5B98\u65B9\u8BA1\u8D39\u5347\u7EA7\u6587\u6863 FAQ\uFF1A\u65B0\u7528\u6237\u6CE8\u518C\u540E\u7ACB\u5373\u83B7\u5F97 20 \u5143 Token \u6D88\u8D39\u5238\uFF1B\u5386\u53F2\u8D26\u6237\u5B8C\u6210\u5347\u7EA7\u540C\u6837\u5F97 20 \u5143\uFF0C\u81EA\u5230\u8D26\u8D77 60 \u5929\u5185\u6709\u6548"
  },
  "aihot-ernie-flash-openrouter": {
    officialUrl: "https://openrouter.ai/baidu/ernie-5.5-flash-preview:free",
    note: "OpenRouter \u5B98\u65B9\u6A21\u578B\u9875\uFF1AERNIE-5.5-Flash-Preview (free) \u4EF7\u683C\u4E3A\u96F6\u3001\u514D\u8D39\u7AEF\u70B9\u6709\u9650\u6D41\uFF1B\u5B98\u65B9 limits \u6587\u6863\u786E\u8BA4 :free \u53D8\u4F53\u6309\u8D26\u6237\u5171\u4EAB\u9650\u989D\uFF08\u672A\u8D2D\u989D\u5EA6\u6863\u4E3A\u6BCF\u5929 50 \u6B21\u3001\u6BCF\u5206\u949F 20 \u6B21\uFF0C\u4E0E\u767D\u5AD6\u8BA1 OpenRouter \u6761\u76EE\u4E00\u81F4\uFF09\uFF0C50 \u6B21\u4E3A\u5168 :free \u6A21\u578B\u5171\u4EAB\u3001\u975E\u5355\u6A21\u578B\u72EC\u4EAB"
  },
  "aihot-scnet-10m": {
    officialUrl: "https://www.scnet.cn/home/subject/maas/index.html",
    note: "\u8D85\u7B97\u4E92\u8054\u7F51\u5B98\u65B9\u6D3B\u52A8\u9875\uFF1A1000 \u4E07 Token \u91CF\u5305\uFF08GLM-5.3-Flash\uFF09\u4EC5\u65B0\u7528\u6237\u3001\u6D3B\u52A8\u81F3 2026-12-31 23:59\uFF1B\u91CF\u5305\u5230\u8D26\u540E\u6709\u6548\u671F 30 \u5929\uFF08\u4E0D\u662F\u5230 12-31\uFF09\uFF0C\u7528\u5B8C\u81EA\u52A8\u6263\u73B0\u91D1\u4F59\u989D"
  },
  "aihot-tokenhub-newuser": {
    officialUrl: "https://cloud.tencent.com/document/product/1823/130053",
    note: "\u817E\u8BAF\u4E91 TokenHub \u5B98\u65B9\u6587\u6863\uFF1A\u8BED\u8A00\u6A21\u578B\u4E0E\u591A\u6A21\u6001\u7406\u89E3\u6A21\u578B\u6BCF\u6A21\u578B\u5404 100 \u4E07 Token \u514D\u8D39\u4F53\u9A8C\u5305\u3001\u6BCF\u4E3B\u8D26\u53F7\u6BCF\u6A21\u578B\u9650\u9886\u4E00\u6B21\u3001\u6709\u6548\u671F 1 \u5E74\uFF1B\u6D3B\u52A8\u622A\u81F3 2026-12-31\uFF08\u662F\u6D3B\u52A8\u7A97\u53E3\uFF0C\u4E0D\u662F\u989D\u5EA6\u5230\u671F\u65E5\uFF09\uFF1B\u8BE5\u9875\u672A\u5199\u5B9E\u540D\u8981\u6C42"
  },
  "aihot-trae-cn-monthly": {
    officialUrl: "https://forum.trae.cn/t/topic/326467/2",
    note: "TRAE \u5B98\u65B9\u793E\u533A\u5F15\u7528\u5B98\u65B9\u6587\u6863\u300A\u5957\u9910\u4E0E\u8BA1\u8D39\u300B\uFF1A\u6BCF\u6708\u767B\u5F55\u8D60\u9001 500 \u79EF\u5206\uFF08\u5F53\u6708\u6709\u6548\uFF09\uFF1B\u540C\u8868\u53E6\u8F7D\u514D\u8D39\u7528\u6237\u6BCF\u65E5\u7B7E\u5230 100 \u79EF\u5206\u3002\u76F4\u8FDE\u6587\u6863\u9875\u672C\u8F6E\u672A\u80FD\u6253\u5F00\uFF0C\u6B64\u6761\u4EE5\u5B98\u65B9\u793E\u533A\u5F15\u6587\u6838\u5B9E"
  },
  "aihot-officeace-daily": {
    officialUrl: "https://activity.huaweicloud.com/officeace.html",
    note: "\u534E\u4E3A\u4E91\u679C\u529E\u5B98\u65B9\u6D3B\u52A8\u9875\uFF082026-12-06 \u590D\u6838\u66F4\u6B63\uFF09\uFF1A\u514D\u8D39\u7248\uFF08\u4E2A\u4EBA\u4F53\u9A8C\u7248 \xA50\uFF09\u6BCF\u65E5\u767B\u5F55\u8D60\u9001 50 \u79EF\u5206\u3001\u5F53\u65E5\u6709\u6548\uFF1B100 \u79EF\u5206\u662F\u7545\u4EAB\u7248/\u4F18\u4EAB\u7248\u7684\u53E3\u5F84\uFF0C\u4E0D\u662F\u514D\u8D39\u7248\u2014\u2014\u65E7\u5361\u9762\u300C\u6BCF\u65E5\u767B\u5F55\u9001 100 \u79EF\u5206\u300D\u5DF2\u6309\u514D\u8D39\u7248\u66F4\u6B63\u4E3A 50"
  },
  "aihot-meoo-daily": {
    officialUrl: "https://www.aliyun.com/benefit/scene/meoo",
    note: "\u963F\u91CC\u4E91\u5B98\u65B9\u79D2\u609F\u6743\u76CA\u9875\u539F\u6587\uFF1A\u6BCF\u65E5\u767B\u5F55\u518D\u9001 2,000 \u79EF\u5206\uFF08\u5382\u5546\u4E3A\u963F\u91CC\u4E91\uFF09"
  },
  "aihot-meoo-newuser": {
    officialUrl: "https://www.aliyun.com/benefit/scene/meoo",
    note: "\u963F\u91CC\u4E91\u5B98\u65B9\u79D2\u609F\u6743\u76CA\u9875\u539F\u6587\uFF1A\u4E2A\u4EBA\u7248\u65B0\u7528\u6237\u6CE8\u518C\u9001 5000 \u79EF\u5206\u2014\u2014\u662F\u6CE8\u518C\u8D60\u9001\uFF0C\u4E0D\u662F AIHot \u5361\u9762\u6240\u5199\u7684\u300C\u9996\u6708 5000\u300D\u5206\u671F\u53E3\u5F84"
  },
  "aihot-sensetime-raccoon-daily": {
    officialUrl: "https://xiaohuanxiong.com/pricing",
    note: "\u5546\u6C64\u5C0F\u6D63\u718A\u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1A\u514D\u8D39\u7248 300 \u79EF\u5206/\u65E5\uFF0C\u6BCF\u65E5 0 \u70B9\u91CD\u7F6E\u3001\u4E0D\u7D2F\u8BA1\u3001\u4EC5\u9650\u6807\u51C6\u6A21\u578B\uFF08\u662F\u6BCF\u65E5\u53D1\u653E\uFF0C\u4E0D\u662F\u7B7E\u5230\u673A\u5236\uFF09"
  },
  "aihot-ace-music-daily": {
    officialUrl: "https://acemusic.ai/",
    note: "ACE Music \u5B98\u65B9\u7AD9\uFF08acemusic.ai\uFF09\u5B9A\u4EF7\uFF082026-12-06 \u590D\u6838\u66F4\u6B63\uFF09\uFF1A\u514D\u8D39\u6863\u73B0\u4E3A\u6BCF\u5929 4 \u9996\u6B4C\uFF08\u6BCF\u6B21\u751F\u6210 2 \u9996\u3001\u8017 4 \u79EF\u5206\uFF09\uFF0C\u5B98\u65B9\u5DF2\u65E0\u300C20 \u79EF\u5206\u300D\u8868\u8FF0\u2014\u2014\u65E7\u5361\u9762\u300C\u6BCF\u5929 20 \u79EF\u5206\uFF0C\u6700\u591A\u751F\u6210 10 \u9996\u6B4C\u300D\u5DF2\u66F4\u6B63"
  },
  "aihot-astudio-daily": {
    officialUrl: "https://agent.xfyun.cn/studio-price/",
    note: "\u79D1\u5927\u8BAF\u98DE AStudio \u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1A\u4F53\u9A8C\u7248\u6BCF\u65E5\u767B\u5F55\u8D60\u9001 100 \u79EF\u5206\uFF0C\u6807\u6CE8\u4E3A\u9650\u65F6\u798F\u5229\uFF08\u5382\u5546\u4E3A\u79D1\u5927\u8BAF\u98DE\uFF0C\u5B98\u65B9\u95E8\u6237 agent.xfyun.cn\uFF09"
  },
  "aihot-astudio-newuser": {
    officialUrl: "https://agent.xfyun.cn/overview/",
    note: "\u79D1\u5927\u8BAF\u98DE AStudio \u5B98\u65B9\u603B\u89C8\u9875\uFF1A\u65B0\u7528\u6237\u8D60\u9001 1,000 \u79EF\u5206\uFF08\u5728\u4E0B\u8F7D\u5BA2\u6237\u7AEF\u5165\u53E3\u65C1\u6807\u6CE8\uFF09\uFF1B\u5B98\u65B9\u5B9A\u4EF7\u9875\u4F53\u9A8C\u7248\u4EA6\u8F7D\u300C\u9650\u65F6\u8D60\u9001 1,000 \u79EF\u5206\u300D"
  },
  "aihot-minimax-code-daily": {
    officialUrl: "https://code.minimax.io/tools/ai-website-builder",
    note: "\u90E8\u5206\u6838\u5B9E\uFF1AMiniMax Code \u5B98\u65B9 FAQ \u53EA\u8BF4\u65B0\u7528\u6237\u6BCF\u5929\u83B7 400 \u79EF\u5206\u3001\u672A\u63D0\u300C\u7B7E\u5230\u300D\uFF082026-12-06 \u590D\u6838\uFF09\u2014\u2014\u672C\u5361\u5DF2\u6309\u5B98\u65B9\u53E3\u5F84\u6539\u4E3A\u300C\u65B0\u7528\u6237\u6BCF\u5929\u81EA\u52A8\u83B7 400 \u79EF\u5206\u300D\uFF1B\u53D1\u653E\u7EC6\u8282\u5B98\u65B9\u672A\u9010\u4E00\u8F7D\u660E\uFF0C\u6570\u989D\u4EE5\u4EA7\u54C1\u5185\u4E3A\u51C6"
  },
  "aihot-qoder-daily": {
    officialUrl: "https://docs.qoder.com/events/100credits",
    note: "Qoder \u5B98\u65B9\u6D3B\u52A8\u6587\u6863\uFF1A\u4E2A\u4EBA\u7528\u6237\u6BCF\u5929 10 \u70B9\u8D77\u53EF\u5728\u684C\u9762\u7AEF\u9886 100 Credits\uFF0CTeams/\u4F01\u4E1A\u7248\u9664\u5916\uFF0C\u6BCF\u4EFD\u6709\u6548\u671F 30 \u5929\u30022026-12-06 \u590D\u6838\u52A0\u6CE8\uFF1A\u81EA 2026-11-19 10:00 \u8D77\uFF0C\u4EC5 Pro \u8BD5\u7528\u6216\u4ED8\u8D39\u4E2A\u4EBA\u7248\u7528\u6237\u53EF\u9886\u6BCF\u65E5 100 Credits\uFF0C\u514D\u8D39\u7528\u6237\u4E0D\u53EF\u9886"
  },
  "aihot-qoder-newuser": {
    officialUrl: "https://docs.qoder.com/account/pricing",
    note: "Qoder \u5B98\u65B9\u5B9A\u4EF7\u6587\u6863\uFF1A\u65B0\u7528\u6237\u9996\u6B21\u767B\u5F55\u5F97 14 \u5929 Pro \u8BD5\u7528\uFF0C\u542B 300 Credits\uFF08\u9700\u6700\u65B0\u7248\u5BA2\u6237\u7AEF\u3001\u865A\u62DF\u673A\u4E0D\u53EF\u7528\u3001\u6BCF\u4EBA\u9650\u4E00\u8D26\u53F7\uFF09"
  },
  "aihot-workbuddy-monthly": {
    officialUrl: "https://www.workbuddy.cn/pricing/",
    note: "WorkBuddy \u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1A\u4F53\u9A8C\u7248\u6BCF\u6708 500 \u79EF\u5206\u3001\u9650\u65F6\u514D\u8D39\uFF0C\u6709\u6548\u671F 1 \u4E2A\u6708"
  },
  "aihot-drex-monthly": {
    officialUrl: "https://console.nace.ai/docs/drex/reference/pricing",
    note: "Drex\uFF08Nace AI\uFF09\u5B98\u65B9\u5B9A\u4EF7\u6587\u6863\uFF1A\u6BCF\u6708 allowance $5\uFF0C\u9996\u7B14\u5728\u6CE8\u518C\u6EE1\u4E00\u4E2A\u6708\u540E\u5230\u8D26\u3001\u6309\u6708\u540C\u65E5\u53D1\u653E\u3001\u672A\u7528\u4E0D\u7ED3\u8F6C\uFF1B\u8D44\u683C\u9700\u771F\u4EBA\u6821\u9A8C\uFF08Google \u767B\u5F55 / GitHub \u6EE1 30 \u5929 / \u5DF2\u9A8C\u8BC1\u7684\u5361\uFF09\uFF1B\u5B98\u65B9\u672A\u5199\u300C\u514D\u8D39\u53D1\u653E\u6709\u9650\u989D\u300D\uFF0C\u9650\u5236\u4E3A\u6BCF\u90AE\u7BB1\u4E00\u6B21\u3001\u6BCF\u7F51\u7EDC 24 \u5C0F\u65F6\u540C\u57DF\u6700\u591A 3 \u8D26\u53F7"
  },
  "aihot-drex-newuser": {
    officialUrl: "https://console.nace.ai/docs/drex/reference/pricing",
    note: "Drex\uFF08Nace AI\uFF09\u5B98\u65B9\u5B9A\u4EF7\u6587\u6863\uFF1ASignup balance $5.00\uFF0C\u6CE8\u518C\u91D1\u81EA\u6CE8\u518C\u8D77 3 \u4E2A\u6708\u8FC7\u671F\uFF082026-12-06 \u590D\u6838\u8865\u8BB0\uFF09\uFF0C\u8D44\u683C\u6821\u9A8C\u540C\u6708\u5EA6\u989D\u5EA6"
  },
  "aihot-doubao-daily-checkin": {
    officialUrl: "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html",
    note: "\u90E8\u5206\u6838\u5B9E\uFF1A\u8C46\u5305\u5B98\u65B9\u6D3B\u52A8\u89C4\u5219\u6587\u6863\u539F\u6587\u786E\u8BA4\u2014\u2014\u6D3B\u52A8\u5728\u8C46\u5305\u7535\u8111\u7248\u4E0E\u8C46\u5305\u5DE5\u4F5C\u7535\u8111\u7248\uFF08PC \u53CC\u7AEF\uFF09\u5F00\u5C55\uFF0C\u53CC\u7AEF\u7B7E\u5230\u3001\u4EFB\u52A1\u8FDB\u5EA6\u6253\u901A\u3001\u5956\u52B1\u4E0D\u91CD\u590D\u53D1\u653E\uFF1B\u6BCF\u65E5\u7B7E\u5230\u6BCF\u5929\u53EF\u9886 1 \u6B21\u3001\u6B21\u65E5\u5237\u65B0\uFF1B\u6D3B\u52A8\u8D60\u9001\u989D\u5EA6\u81EA\u53D1\u653E\u8D77 30 \u5929\u6709\u6548\u3001\u4F18\u5148\u6D88\u8017\u3002\u4F46\u300C\u6BCF\u5929 200 \u989D\u5EA6\u3001\u5468\u4E00\u7FFB\u500D\u3001\u7D2F\u8BA1 500/2000/5000 \u53E6\u9001 200/500/1300\u300130 \u5929\u5408\u8BA1 8800\u300D\u7B49\u5177\u4F53\u6570\u5B57\u89C4\u5219\u6587\u6863\u672A\u5370\uFF0C\u7CFB IT\u4E4B\u5BB6 2026-10-30 \u5B98\u65B9\u6D3B\u52A8\u62A5\u9053\u4E0E GitHub awesome-free-token \u6E05\u5355\uFF08\u5F15\u5B98\u65B9\u89C4\u5219\u4E0E\u5B98\u65B9\u516C\u4F17\u53F7\uFF09\u591A\u65B9\u4E00\u81F4\u7684\u53E3\u5F84\uFF0C\u672A\u83B7\u5B98\u65B9\u89C4\u5219\u6587\u6863\u539F\u6587\u786E\u8BA4\uFF0C\u6545\u53EA\u6807\u90E8\u5206\u6838\u5B9E\uFF1B\u6D3B\u52A8\u5F00\u59CB\u4E0E\u7ED3\u675F\u65F6\u95F4\u4EE5\u6D3B\u52A8\u9875\u9762\u5C55\u793A\u4E3A\u51C6\uFF0C\u5230\u671F\u672A\u516C\u5E03\u3002\u5386\u53F2\uFF1A2026-11-12 \u5DF2\u67E5\u8C46\u5305\u5B98\u7F51 doubao.com\uFF0C\u65E0\u516C\u5F00\u9875\u9762\u8F7D\u660E\u6BCF\u65E5\u7B7E\u5230 200 \u989D\u5EA6\uFF0C\u6D3B\u52A8\u53EA\u5728\u7535\u8111\u7248\u5BA2\u6237\u7AEF\u5185"
  },
  "aihot-doubao-newuser-30d": {
    officialUrl: "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html",
    note: "\u90E8\u5206\u6838\u5B9E\uFF1AIT\u4E4B\u5BB6 2026-10-30 \u5B98\u65B9\u6D3B\u52A8\u62A5\u9053\u4E0E GitHub awesome-free-token \u6E05\u5355\uFF08\u5F15\u5B98\u65B9\u89C4\u5219\u4E0E\u5B98\u65B9\u516C\u4F17\u53F7\uFF09\u8F7D\u660E\u2014\u2014\u9996\u6B21\u767B\u5F55\u8C46\u5305\u7535\u8111\u7248\u6216\u8C46\u5305\u5DE5\u4F5C\u7535\u8111\u7248\u7684\u65B0\u7528\u6237\u53EF\u9886 30 \u5929\u514D\u8D39\u4F53\u9A8C\u5957\u9910\uFF0C\u8986\u76D6\u9664\u751F\u89C6\u9891\u3001Pro \u6A21\u578B\u4EE5\u5916\u7684\u80FD\u529B\uFF0C\u9886\u53D6\u540E 30 \u5929\u6709\u6548\uFF1B\u4F46\u8C46\u5305\u5B98\u65B9\u6D3B\u52A8\u89C4\u5219\u6587\u6863\u672C\u8EAB\u672A\u63D0\u53CA\u8BE5 30 \u5929\u4F53\u9A8C\uFF0C\u672A\u83B7\u5B98\u65B9\u6587\u6863\u539F\u6587\u786E\u8BA4\uFF0C\u6545\u53EA\u6807\u90E8\u5206\u6838\u5B9E\uFF1B\u5230\u671F\u672A\u516C\u5E03\u3002\u5386\u53F2\uFF1A2026-11-12 \u5DF2\u67E5\u8C46\u5305\u5B98\u7F51 doubao.com\uFF0C\u65E0\u516C\u5F00\u9875\u9762\u8F7D\u660E\u65B0\u7528\u6237 30 \u5929\u514D\u8D39\u4F53\u9A8C\uFF0C\u6D3B\u52A8\u53EA\u5728\u7535\u8111\u7248\u5BA2\u6237\u7AEF\u5185"
  }
};
var AIHOT_PARTIAL_VERIFIED = new Set([
  "aihot-siliconflow-16",
  "aihot-stepaudio3-free",
  "aihot-minimax-code-daily",
  "aihot-doubao-daily-checkin",
  "aihot-doubao-newuser-30d"
]);
var AIHOT_VERIFY_FIXES = {
  "aihot-autoclaw-double11": {
    expiresAt: "2026-11-15",
    expiryLabel: "2026-11-15 23:59 \u622A\u6B62\uFF08\u5B98\u65B9\u6D3B\u52A8\u9875\uFF09",
    conditions: "\u6D3B\u52A8\u671F\u95F4\u767B\u5F55 AutoClaw \u5373\u5F97\uFF0C\u6BCF\u4E2A\u8D26\u53F7\u9650\u9886\u4E00\u6B21\uFF0C\u79EF\u5206\u6709\u6548\u671F\u81F3 11 \u6708 15 \u65E5 23:59\uFF08\u5B98\u65B9\u6D3B\u52A8\u9875\u672A\u63D0\u5B9E\u540D\u4E0E\u4EC5\u7535\u8111\u7AEF\uFF0CAIHot \u5361\u9762\u6807\u7B7E\u4E0E\u5B98\u65B9\u9875\u4E0D\u4E00\u81F4\uFF0C\u4EE5\u5B98\u65B9\u9875\u4E3A\u51C6\uFF09"
  },
  "aihot-huawei-madao-invite": {
    expiresAt: "2026-11-15",
    expiryLabel: "2026-11-15 23:59 \u622A\u6B62\uFF08\u5B98\u65B9\u6D3B\u52A8\u9875\uFF1B\u79EF\u5206\u6709\u6548\u671F 1 \u4E2A\u6708\uFF09"
  },
  "aihot-workbuddy-hy4-free": {
    expiresAt: "2026-11-15",
    expiryLabel: "2026-11-15 \u622A\u6B62\uFF08\u817E\u8BAF\u5B98\u65B9\u7A3F\uFF1A11 \u6708 4\u201315 \u65E5\u514D\u8D39\uFF0C\u5B98\u65B9\u672A\u516C\u5E03\u989D\u5EA6\u6570\u5B57\uFF09"
  },
  "aihot-stepaudio3-free": {
    expiresAt: "2026-11-23",
    expiryLabel: "2026-11-23 12:00 \u7ED3\u675F\uFF08\u5B98\u65B9\u5B9A\u4EF7\u9875\u901A\u77E5\uFF0C2026-12-06 \u590D\u6838\u66F4\u6B63\uFF09"
  },
  "aihot-ling-flash-free": {
    expiresAt: "2026-11-19",
    expiryLabel: "\u514D\u8D39\u671F\u5DF2\u7ED3\u675F\uFF08\u7EA6 2026-11-05 \u81F3 11-19\uFF09\uFF1B\u73B0\u4EF7 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA",
    conditions: "\u90E8\u5206\u6A21\u578B \xB7 \u9700\u7ED1\u5B9A\u652F\u4ED8\u5B9D \xB7 \u514D\u8D39\u671F\u5DF2\u7ED3\u675F\uFF0C\u73B0\u6309 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA\u6536\u8D39\uFF08\u5B98\u65B9\u73B0\u4EF7\uFF09"
  },
  "aihot-ling-newuser-20": {
    expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA/\u5347\u7EA7\u8D26\u6237\uFF1B20 \u5143\u5238\u81EA\u5230\u8D26\u8D77 60 \u5929\u5185\u6709\u6548\uFF0C\u5B98\u65B9\u539F\u6587\uFF09"
  },
  "aihot-bailian-newuser": {
    expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u989D\u5EA6\uFF1B\u5404\u6A21\u578B\u514D\u8D39\u989D\u5EA6\u6709\u6548\u671F 90 \u5929\uFF0C\u5B98\u65B9\u539F\u6587\uFF09"
  },
  "aihot-tokenhub-newuser": {
    expiryLabel: "\u6D3B\u52A8\u622A\u81F3 2026-12-31\uFF1B\u4F53\u9A8C\u5305\u81EA\u9886\u53D6\u8D77\u6709\u6548\u671F 1 \u5E74\uFF08\u5B98\u65B9\u6587\u6863\uFF09",
    conditions: "\u90E8\u5206\u6A21\u578B \xB7 \u6BCF\u4E3B\u8D26\u53F7\u6BCF\u6A21\u578B\u9650\u9886\u4E00\u6B21 \xB7 \u989D\u5EA6\u4EE5\u63A7\u5236\u53F0\u4E3A\u51C6\uFF08\u817E\u8BAF\u4E91\u5B98\u65B9\u6587\u6863\u8BE5\u9875\u672A\u5199\u5B9E\u540D\u8981\u6C42\uFF0CAIHot \u5361\u9762\u300C\u8981\u5B9E\u540D\u300D\u672A\u83B7\u8BE5\u9875\u786E\u8BA4\uFF09"
  },
  "aihot-scnet-10m": {
    expiryLabel: "\u6D3B\u52A8\u81F3 2026-12-31 23:59\uFF1B\u91CF\u5305\u5230\u8D26\u540E\u6709\u6548\u671F 30 \u5929\uFF08\u5B98\u65B9\u6D3B\u52A8\u9875\uFF09"
  },
  "aihot-modelscope-daily": {
    conditions: "\u6BCF\u65E5\u767B\u5F55\u5956\u52B1 200 \u9B54\u7C92/\u5929\uFF08\u5F53\u65E5\u6709\u6548\uFF09\uFF1B\u7ED1\u5B9A\u963F\u91CC\u4E91\u8D26\u53F7\u53E6\u5F97 50 \u9B54\u7C92/\u5929\uFF08\u5B98\u65B9\u6587\u6863\u5206\u5217\u4E24\u9879\uFF09\uFF1BAIHot \u5361\u9762\u53E6\u6807\u8981\u5B9E\u540D\u3001\u9700\u9A8C\u8BC1\u90AE\u7BB1\uFF0C\u5B98\u65B9\u6587\u6863\u672A\u89C1\u5B9E\u540D\u539F\u6587"
  },
  "aihot-siliconflow-16": {
    expiresAt: null,
    expiryLabel: "\u672A\u516C\u5E03\uFF08\u5B98\u65B9\u65B0\u95FB\u672A\u8F7D\u660E\u622A\u6B62\u65E5\uFF1B2026-12-31 \u4EC5\u4E3A AIHot \u6807\u6CE8\uFF0C\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\uFF09",
    conditions: "\u65B0\u7528\u6237\u8D60\u91D1\uFF08\u7845\u57FA\u6D41\u52A8\u5B98\u65B9\u65B0\u95FB\u53E3\u5F84\uFF09\uFF1BAIHot \u5361\u9762\u79F0\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\u9001\uFF0C\u5B98\u65B9\u9875\u672A\u5199\u5B9E\u540D\u8BA4\u8BC1\u5238\u53E3\u5F84\uFF0C\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u4E3A\u51C6"
  },
  "aihot-meoo-daily": { vendor: "\u79D2\u609F Meoo\uFF08\u963F\u91CC\u4E91\uFF09" },
  "aihot-meoo-newuser": {
    vendor: "\u79D2\u609F Meoo\uFF08\u963F\u91CC\u4E91\uFF09",
    expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u6CE8\u518C\u8D60\u9001\uFF0C\u975E\u9996\u6708\u5206\u671F\uFF09"
  },
  "aihot-astudio-daily": { vendor: "AStudio\uFF08\u79D1\u5927\u8BAF\u98DE\uFF09" },
  "aihot-astudio-newuser": { vendor: "AStudio\uFF08\u79D1\u5927\u8BAF\u98DE\uFF09" },
  "aihot-qoder-daily": {
    conditions: "\u6BCF\u5929 10 \u70B9\u8D77\u9886\u53D6 100 Credits\uFF0C\u4EC5\u4E2A\u4EBA\u7528\u6237\uFF08Teams/\u4F01\u4E1A\u7248\u9664\u5916\uFF09\uFF0C\u9700\u684C\u9762\u7AEF\u9886\u53D6\uFF0C\u6BCF\u4EFD\u6709\u6548\u671F 30 \u5929\uFF08Qoder \u5B98\u65B9\u6D3B\u52A8\u6587\u6863\uFF09\uFF1B\u81EA 2026-11-19 10:00 \u8D77\u4EC5 Pro \u8BD5\u7528\u6216\u4ED8\u8D39\u4E2A\u4EBA\u7248\u7528\u6237\u53EF\u9886\uFF0C\u514D\u8D39\u7528\u6237\u4E0D\u53EF\u9886\uFF082026-12-06 \u5B98\u65B9\u590D\u6838\u52A0\u6CE8\uFF09"
  },
  "aihot-drex-monthly": {
    conditions: "\u6BCF\u6708 $5\uFF0C\u9996\u7B14\u4E8E\u6CE8\u518C\u6EE1\u4E00\u4E2A\u6708\u540E\u5230\u8D26\uFF1B\u8D44\u683C\u9700\u771F\u4EBA\u6821\u9A8C\uFF1AGoogle \u767B\u5F55 / GitHub \u8D26\u53F7\u6EE1 30 \u5929 / \u5DF2\u9A8C\u8BC1\u7684\u5361\uFF08\u5B98\u65B9\u6587\u6863\u53E3\u5F84\uFF09\uFF1B\u5B98\u65B9\u672A\u5199\u300C\u514D\u8D39\u53D1\u653E\u6709\u9650\u989D\u300D"
  },
  "aihot-drex-newuser": {
    expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u4E00\u6B21\u6027\uFF1B\u6CE8\u518C\u91D1\u81EA\u6CE8\u518C\u8D77 3 \u4E2A\u6708\u8FC7\u671F\uFF0C\u5B98\u65B9\u539F\u6587\uFF09"
  }
};
var AIHOT_OFFICIAL_NOT_FOUND = {
  "aihot-qianfan-coupon": "2026-11-12 \u5DF2\u67E5\u767E\u5EA6\u5343\u5E06\u5B98\u65B9\u6587\u6863\u300A\u65B0\u7528\u6237\u514D\u8D39\u989D\u5EA6\u300B\uFF082026-11-11 \u66F4\u65B0\uFF09\uFF1A\u5B98\u65B9\u5199\u7684\u662F 17 \u4E2A\u670D\u52A1\u5404 100 \u4E07 Token\u3001\u6709\u6548\u671F 3 \u4E2A\u6708\uFF0C\u672A\u89C1 20 \u5143\u4EE3\u91D1\u5238\u4E0E 11-30 \u622A\u6B62\uFF1B\u805A\u5408\u7AD9\u6240\u6307\u7684\u63A7\u5236\u53F0\u603B\u89C8\u9875\u9700\u767B\u5F55\uFF0C\u672A\u80FD\u6838\u5BF9\uFF0C\u4EE3\u91D1\u5238\u53E3\u5F84\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-volcano-newuser": "2026-11-12 \u5DF2\u5C1D\u8BD5\u6253\u5F00\u706B\u5C71\u65B9\u821F\u5B98\u65B9\u300A\u514D\u8D39\u63A8\u7406\u989D\u5EA6\u300B\u6587\u6863\u4F46\u672A\u80FD\u8BFB\u51FA\u6B63\u6587\uFF1B\u4E14\u4EFB\u4F55\u6765\u6E90\u90FD\u672A\u627E\u5230\u300C4 \u6B3E\u8C46\u5305\u6A21\u578B\u300D\u7684\u5B98\u65B9\u8BF4\u6CD5\uFF08\u5B98\u65B9\u53E3\u5F84\u66F4\u63A5\u8FD1\u6BCF\u6A21\u578B\u5355\u72EC\u8BA1 50 \u4E07\u7684\u793A\u4F8B\uFF09\uFF0C\u672C\u5361\u300C4 \u6B3E\u300D\u8BF4\u6CD5\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-bailian-student": "2026-11-12 \u5DF2\u67E5\u963F\u91CC\u4E91\u5B98\u65B9\u5B66\u751F\u9875\uFF08\u4E91\u5DE5\u5F00\u7269\u9996\u9875\uFF09\uFF1A\u672A\u89C1\u300C\u767E\u70BC 300 \u5143\u62B5\u6263\u91D1\u30012027-03-31 \u622A\u6B62\u300D\u7684\u5B98\u65B9\u539F\u6587\uFF0C\u8BE5\u53E3\u5F84\u53EA\u89C1\u4E8E\u975E\u5B98\u65B9\u7AD9\u70B9\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-minicpm-ocr-free": "2026-11-12 \u5DF2\u67E5\u9762\u58C1\u667A\u80FD\u5B98\u7F51 modelbest.cn \u9996\u9875\uFF1A\u672A\u89C1 MiniCPM-OCR \u514D\u8D39 API \u4E0E\u624B\u673A\u53F7\u9A8C\u8BC1\u7684\u8BF4\u6CD5\uFF08\u514D\u8D39 API \u53EA\u89C1\u4E8E Hugging Face/PyPI \u7684\u6A21\u578B\u5361\uFF09\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-minimax-h3-image": "2026-11-12 \u5DF2\u67E5 MiniMax \u5B98\u65B9 H3 Image \u535A\u5BA2\u4E0E MiniMax Code \u5DE5\u5177\u9875\uFF1A\u5B98\u65B9\u53EA\u5199\u53D1\u5E03\u5468 4K \u4EE5\u4E0A\u751F\u56FE 5 \u6298\uFF0C\u672A\u89C1\u300C\u514D\u8D39 10 \u5F20\u300D\u4E0E 11-17 \u65E5\u671F\uFF1B\u5982\u5B58\u5728\u5E94\u5728\u4EA7\u54C1\u5185\uFF08\u9700\u767B\u5F55\uFF09\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-scnet-100m": "2026-11-12 \u5DF2\u67E5\u8D85\u7B97\u4E92\u8054\u7F51\u5B98\u7F51\uFF1A\u672A\u627E\u5230 1 \u4EBF Token \u7684\u516C\u5F00\u5B98\u65B9\u9875\uFF08\u4EC5\u89C1\u5B98\u65B9\u516C\u4F17\u53F7\u5F15\u6587\u4E0E\u5A92\u4F53\u62A5\u9053\uFF09\uFF1B\u4E14\u62A5\u9053\u53E3\u5F84\u4E3A\u5BA2\u6237\u7AEF\u6D3B\u52A8\u81F3 2026-11-30\uFF0C\u4E0E\u672C\u5361 AIHot \u6807\u6CE8\u7684 12-31\uFF08\u90A3\u662F 1000 \u4E07 MaaS \u6D3B\u52A8\u7684\u65E5\u671F\uFF09\u51B2\u7A81\uFF0C1 \u4EBF\u6761\u4FDD\u6301\u672A\u6838\u5B9E\u3001\u5230\u671F\u65E5\u5B58\u7591\u3002",
  "aihot-trae-daily": "2026-11-12 \u5DF2\u67E5 TRAE \u56FD\u9645\u7248\u5B98\u65B9\u9875\uFF1A\u56FD\u9645\u7248\u7528 Dollar Usage \u8BA1\u8D39\uFF0C\u672A\u89C1\u6BCF\u65E5\u7B7E\u5230 100 \u79EF\u5206\uFF1B\u6BCF\u5929\u7B7E\u5230 100 \u79EF\u5206\u662F TRAE \u56FD\u5185\u7248\u7684\u53E3\u5F84\uFF0C\u672C\u5361\u7591\u4F3C\u7248\u672C\u6DF7\u6DC6\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-trae-cn-newuser": "2026-11-12 \u6838\u67E5\uFF1A\u5DF2\u6253\u5F00\u7684\u5B98\u65B9\u9875\u672A\u89C1\u300C\u6CE8\u518C\u9001 2000 \u79EF\u5206\u300D\uFF1B\u6709\u805A\u5408\u7AD9\u5F15\u7528 TRAE \u56FD\u5185\u7248\u5B98\u65B9\u5165\u53E3\u9875\u79F0\u6CE8\u518C\u9001 2500 \u79EF\u5206\uFF0C\u4E0E\u672C\u5361\u6570\u5B57\u51B2\u7A81\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-wx-miniprogram-cloud": "2026-11-12 \u6838\u67E5\uFF1A\u817E\u8BAF\u4E91\u5F00\u53D1\u5B98\u65B9\u6587\u6863\u7D22\u5F15\u663E\u793A\u6210\u957F\u8BA1\u5212\u4E8C\u671F\uFF08\u81F3 2026-12-31\uFF09\u4E3A 10 \u4EBF Token\uFF08\u5373 1 billion\uFF09+ 10 \u4E07\u5F20\u751F\u56FE\u3001\u8D44\u6E90\u5305\u6709\u6548\u671F 6 \u4E2A\u6708\uFF0C\u4E0E\u672C\u5361\u6570\u5B57\u4E00\u81F4\uFF1B\u4F46\u5B98\u65B9\u6587\u6863\u9875\u672C\u8F6E\u76F4\u8FDE\u6253\u5F00\u5931\u8D25\u3001\u4EC5\u6709\u7D22\u5F15\u6587\u672C\uFF0C\u672A\u6807\u5DF2\u6838\u5B9E\uFF0C\u5F85\u76F4\u8FDE\u590D\u6838\u3002\u6CE8\u610F\uFF1A\u989D\u5EA6\u7528\u5B8C\u6263\u5957\u9910\u3002",
  "aihot-tencent-ima-daily": "2026-11-12 \u5DF2\u67E5\u817E\u8BAF ima \u5B98\u7F51 ima.qq.com\uFF1A\u9996\u9875\u65E0\u4EFB\u4F55\u7B97\u529B\u6570\u989D\u4E0E\u7B7E\u5230\u89C4\u5219\uFF1B\u975E\u5B98\u65B9\u6765\u6E90\u751A\u81F3\u79F0\u6BCF\u65E5\u767B\u5F55\u9001 100 \u7B97\u529B\uFF08\u4E0E\u672C\u5361 50 \u4E0D\u7B26\uFF09\uFF0C\u53E6\u6709\u8BF4\u6CD5\u79F0 ima \u5E76\u65E0\u6BCF\u65E5\u7B7E\u5230\u3002\u672C\u5361 50 \u7B97\u529B\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-workbuddy-daily": "2026-11-12 \u5DF2\u67E5 WorkBuddy \u5B98\u7F51\u9996\u9875\u4E0E\u5B9A\u4EF7\u9875\uFF1A\u672A\u89C1\u6BCF\u5929\u9886 100 \u79EF\u5206\u7684\u516C\u5F00\u5B98\u65B9\u8BF4\u660E\uFF0C\u8BE5\u6D3B\u52A8\u4F3C\u53EA\u5728\u5BA2\u6237\u7AEF\u5185\uFF08Buddy \u52A0\u6CB9\u7AD9\uFF09\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-workbuddy-buddyone": "2026-11-12 \u5DF2\u67E5 WorkBuddy \u5B98\u65B9 Buddy One \u9875\uFF1A\u53EA\u5199\u5173\u8054\u514D\u8D39\u3001\u79EF\u5206\u5171\u4EAB\u4E0E VIP \u6BCF\u6708 50,000 \u79EF\u5206\uFF0C\u672A\u89C1\u5173\u8054\u9001 100 \u79EF\u5206\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-wps-lingxi-daily": "2026-11-12 \u5DF2\u67E5 WPS \u7075\u7280\u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1A\u53EA\u6709\u4F53\u9A8C\u7248\u6BCF\u6708 800 \u667A\u70B9\u7B49\u5957\u9910\u53E3\u5F84\uFF0C\u65E0\u7B7E\u5230\u89C4\u5219\uFF1B100/\u7B2C 7 \u5929 200 \u7684\u8BF4\u6CD5\u53EA\u89C1\u4E8E WPS \u5B98\u65B9\u8BBA\u575B\u7684\u7528\u6237\u5E16\uFF0C\u4E14\u4E24\u5E16\u4E92\u76F8\u77DB\u76FE\uFF087 \u5929\u5468\u671F\u7B2C 7 \u5929 200 vs \u7B2C 7 \u5929\u8D77\u6BCF\u5929 200\uFF09\uFF0C\u975E\u5382\u5546\u5B98\u65B9\u53E3\u5F84\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-intern-dianyan-monthly": "2026-11-12 \u5DF2\u67E5\u4E66\u751F\xB7\u7AEF\u781A\u5B98\u65B9\u5E73\u53F0\u9875\uFF1A\u9875\u9762\u4E3A JS \u5E94\u7528\u3001\u65E0\u53EF\u8BFB\u989D\u5EA6\u6587\u672C\uFF0C\u4E0A\u6D77 AI \u5B9E\u9A8C\u5BA4\u5B98\u7F51\u4EA6\u65E0\u6B64\u53E3\u5F84\uFF1B\u300C\u6D4B\u8BD5\u671F\u6BCF\u6708\u514D\u8D39\u300D\u53EA\u89C1\u805A\u5408\u7AD9\u8F6C\u8FF0\u5B98\u65B9\u516C\u544A\uFF0C\u672A\u80FD\u5728\u5B98\u65B9\u9875\u590D\u73B0\uFF0C\u4E14\u6570\u989D\u4EE5\u8D26\u6237\u4E3A\u51C6\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002",
  "aihot-deepseek-harness-6": "2026-11-12 \u5DF2\u901A\u8BFB DeepSeek \u5B98\u65B9 Harness \u9875\uFF08deepseek.com/harness\uFF09\uFF1A\u5168\u6587\u65E0 6 \u5143\u3001\u8D60\u91D1\u3001\u767B\u5F55\u8D60\u9001\u3001\u624B\u673A\u53F7\u6216\u9650\u91CF\u5B57\u6837\uFF0C\u8BE5\u53E3\u5F84\u53EA\u89C1\u4E8E\u805A\u5408\u7AD9\u4E0E\u5A92\u4F53\u62A5\u9053\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\u3002"
};

// src/actions.ts
var dealShape = object({
  id: number2(),
  slug: string2(),
  title: string2(),
  vendor: string2(),
  summary: string2(),
  quota: string2(),
  quota_headline: string2(),
  conditions: string2(),
  region: string2(),
  cost: string2(),
  risk: string2(),
  category: string2(),
  expires_at: string2().nullable(),
  expiry_label: string2(),
  verification_status: string2(),
  lifecycle_status: string2(),
  source_name: string2(),
  source_url: string2(),
  official_url: string2(),
  first_seen: string2(),
  last_verified: string2().nullable(),
  last_checked: string2(),
  score_quota: number2().nullable(),
  score_trust: number2().nullable(),
  score_difficulty: number2().nullable(),
  score_utility: number2().nullable(),
  score_audience: number2().nullable(),
  score_urgency: number2().nullable(),
  score_risk: number2().nullable()
});
function toDeal(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    vendor: row.vendor,
    summary: row.summary,
    quota: row.quota,
    quota_headline: row.quotaHeadline,
    conditions: row.conditions,
    region: row.region,
    cost: row.cost,
    risk: row.risk,
    category: row.category,
    expires_at: row.expiresAt,
    expiry_label: row.expiryLabel,
    verification_status: row.verificationStatus,
    lifecycle_status: row.lifecycleStatus,
    source_name: row.sourceName,
    source_url: row.sourceUrl,
    official_url: row.officialUrl,
    first_seen: row.firstSeen,
    last_verified: row.lastVerified,
    last_checked: row.lastChecked,
    score_quota: row.scoreQuota,
    score_trust: row.scoreTrust,
    score_difficulty: row.scoreDifficulty,
    score_utility: row.scoreUtility,
    score_audience: row.scoreAudience,
    score_urgency: row.scoreUrgency,
    score_risk: row.scoreRisk
  };
}
function shanghaiToday() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Shanghai" });
}
var CROUTON_FIX = {
  title: "OpenRouter Crouton Alpha\uFF08\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F\uFF09",
  vendor: "OpenRouter \xB7 Meta",
  summary: "OpenRouter \u5B98\u65B9\u9690\u8EAB\u9875\u5DF2\u63ED\u6653\uFF1ACrouton Alpha \u662F Meta \u7684\u9690\u8EAB\u6A21\u578B\uFF0C\u4E3A Muse Ember \u7684\u65E9\u671F\u7248\u672C\u3002\u5B98\u65B9\u539F\u6587\u5199\u660E\u300CThe stealth period has ended\uFF08\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F\uFF09\u300D\uFF0C\u5E76\u5F15\u5BFC\u6539\u7528 Muse Ember\u3002\u672C\u6761\u5DF2\u7ED3\u675F\uFF0C\u4E0D\u518D\u662F\u53EF\u9886\u53D6\u7684\u514D\u8D39\u989D\u5EA6\uFF0C\u4EC5\u4F5C\u5F52\u6863\u8BB0\u5F55\u3002",
  quota: "\u5DF2\u7ED3\u675F\uFF08\u9690\u8EAB\u671F\u5185\u66FE\u4E3A $0 \u514D\u8D39\u8C03\u7528\uFF0C1M \u4E0A\u4E0B\u6587\uFF1B\u9690\u8EAB\u671F\u7ED3\u675F\u540E\u4E0D\u518D\u63D0\u4F9B\uFF09",
  quotaHeadline: "\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F",
  conditions: "\u4E0D\u53EF\u9886\u53D6\uFF1A\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F\uFF0Cstealth/crouton-alpha \u5DF2\u4E0B\u7EBF\uFF1B\u540E\u7EED\u7248\u672C\u4E3A\u4ED8\u8D39\u7684 Muse Ember\uFF08\u89C1\u5B98\u65B9\u9875\u6307\u5F15\uFF09",
  region: "\u5168\u7403\uFF08\u9690\u8EAB\u671F\u5185\uFF1B\u73B0\u5DF2\u4E0B\u7EBF\uFF09",
  cost: "\u5DF2\u7ED3\u675F\uFF1A\u9690\u8EAB\u671F\u5185\u514D\u8D39\uFF0C\u73B0\u4E0D\u53EF\u8C03\u7528\uFF1B\u7EE7\u4EFB\u6A21\u578B Muse Ember \u4E3A\u4ED8\u8D39\u6A21\u578B",
  risk: "\u672C\u6761\u5DF2\u7ED3\u675F\uFF0C\u5207\u52FF\u518D\u6309\u300C\u514D\u8D39\u53EF\u9886\u300D\u4F7F\u7528\uFF1B\u5B98\u65B9\u9875 FAQ \u4ECD\u6B8B\u7559\u300C\u4EF7\u683C\u4E3A 0\u300D\u7684\u65E7\u95EE\u7B54\uFF0C\u4EE5\u9875\u9762\u6B63\u6587\u300C\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F\u300D\u4E3A\u51C6",
  category: "\u5927\u6A21\u578B API",
  expiresAt: null,
  expiryLabel: "\u672A\u516C\u5E03\uFF08\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F\uFF0C\u5B98\u65B9\u672A\u516C\u5E03\u7CBE\u786E\u622A\u6B62\u65E5\u671F\uFF09",
  verificationStatus: "\u5DF2\u6838\u5B9E",
  lifecycleStatus: "\u5DF2\u7ED3\u675F",
  sourceName: "OpenRouter \u5B98\u65B9\u9690\u8EAB\u9875",
  sourceUrl: "https://openrouter.ai/stealth/crouton-alpha:free",
  officialUrl: "https://openrouter.ai/stealth/crouton-alpha",
  lastVerified: "2026-11-12",
  scoreQuota: 2,
  scoreTrust: 5,
  scoreDifficulty: 5,
  scoreUtility: 2,
  scoreAudience: 2,
  scoreUrgency: 1,
  scoreRisk: 3
};
var SEED_DEALS = [
  {
    slug: "zcode-new-user-trial",
    title: "ZCode \u65B0\u7528\u6237 5 \u5929\u514D\u8D39\u4F53\u9A8C",
    vendor: "\u667A\u8C31 ZCode",
    summary: "\u667A\u8C31 ZCode \u65B0\u7528\u6237\u8FDE\u63A5 BigModel \u8D26\u53F7\u540E\u81EA\u52A8\u83B7\u5F97\u4F53\u9A8C\u5957\u9910\uFF1A\u9996\u6B21\u4F7F\u7528\u8D77 5 \u5929\u5185\uFF0C\u6BCF\u5929 800 \u4E07 Token \u514D\u8D39\u989D\u5EA6\uFF0C\u4E0D\u7528\u5148\u4ED8\u8D39\u5C31\u80FD\u5728\u771F\u5B9E\u9879\u76EE\u91CC\u8DD1 Agent\u3002",
    quota: "\u6BCF\u5929 800 \u4E07 Token\uFF08GLM-5.3 \u6BCF\u5929 300 \u4E07 + GLM-5.3-Flash \u6BCF\u5929 500 \u4E07\uFF09\uFF0C\u8FDE\u7EED 5 \u5929\uFF0C\u6BCF\u65E5\u5237\u65B0",
    quotaHeadline: "5 \u5929\u514D\u8D39 \xB7 \u6BCF\u5929 800 \u4E07 Token",
    conditions: "\u65B0\u7528\u6237\uFF1B\u4E0B\u8F7D ZCode \u5BA2\u6237\u7AEF\u5E76\u767B\u5F55\uFF0C\u9996\u6B21\u542F\u52A8\u6B22\u8FCE\u9875\u9009\u62E9\u300C\u8FDE\u63A5 BigModel\u300D\u5B8C\u6210\u8D26\u53F7\u6388\u6743\uFF1B\u514D\u7ED1\u5361\u3001\u65E0\u9700\u9884\u5145\u503C",
    region: "\u5168\u7403",
    cost: "\u514D\u8D39\uFF08\u4F53\u9A8C\u671F 5 \u5929\uFF0C\u7ED3\u675F\u540E\u5373\u5931\u6548\uFF1B\u989D\u5EA6\u4E0D\u8DB3\u53EF\u5728\u5BA2\u6237\u7AEF\u5185\u8BA2\u8D2D GLM Coding \u7F16\u7A0B\u5957\u9910\uFF09",
    risk: "\u4F53\u9A8C\u671F\u4EC5 5 \u5929\uFF0C\u8FC7\u671F\u5373\u5931\u6548\uFF1B\u989D\u5EA6\u6570\u5B57\u6765\u81EA\u8D5B\u535A\u9E21\u86CB\u6574\u7406\uFF0C\u5B98\u65B9\u6587\u6863\u5DF2\u786E\u8BA4\u8FDE\u63A5 BigModel \u4F7F\u7528 GLM-5.3 \u7684\u6D41\u7A0B\u4E0E\u514D\u8D39\u4F53\u9A8C\u989D\u5EA6\uFF0C\u5177\u4F53\u914D\u989D\u4EE5\u5BA2\u6237\u7AEF\u4F9B\u5E94\u5546\u9875\u9762\u7684\u4ECA\u65E5\u4F59\u989D\u4E3A\u51C6",
    category: "\u5F00\u53D1\u5DE5\u5177",
    expiresAt: null,
    expiryLabel: "\u672A\u516C\u5E03\uFF08\u81EA\u9996\u6B21\u4F7F\u7528\u8D77 5 \u5929\uFF09",
    verificationStatus: "\u5DF2\u6838\u5B9E",
    lifecycleStatus: "\u5728\u67B6",
    sourceName: "\u8D5B\u535A\u9E21\u86CB",
    sourceUrl: "https://jidan.si/free/252-zcode-new-user-5day-trial-8m-tokens-daily",
    officialUrl: "https://zcode.z.ai/cn",
    firstSeen: "2026-11-12",
    lastVerified: "2026-11-12",
    lastChecked: "2026-11-12",
    scoreQuota: 4,
    scoreTrust: 5,
    scoreDifficulty: 2,
    scoreUtility: 5,
    scoreAudience: 3,
    scoreUrgency: 3,
    scoreRisk: 2
  },
  {
    slug: "qiniu-conatus-free",
    title: "\u4E03\u725B\u4E91 Conatus \u9650\u65F6\u514D\u8D39\u6A21\u578B",
    vendor: "\u4E03\u725B\u4E91",
    summary: "1024 \u7A0B\u5E8F\u5458\u8282\u6D3B\u52A8\uFF1A\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\u7684\u8D26\u53F7\u6BCF\u65E5\u53EF\u514D\u8D39\u8C03\u7528 Conatus \u878D\u5408\u6A21\u578B 1 \u4EBF Token\uFF0C\u989D\u5EA6\u7528\u5B8C\u76F4\u63A5\u505C\u6B62\u8C03\u7528\uFF0C\u4E0D\u6263\u8D39\u3001\u4E0D\u81EA\u52A8\u5207\u6362\u6536\u8D39\u6A21\u578B\u3002",
    quota: "\u6BCF\u65E5 1 \u4EBF Token\uFF08\u8F93\u5165+\u8F93\u51FA\u5408\u8BA1\u8BA1\u91CF\uFF0C\u6BCF\u65E5 00:00 \u91CD\u7F6E\uFF0C\u5F53\u65E5\u4E0D\u7ED3\u8F6C\uFF09\uFF1B\u4EFB\u610F\u4E00\u7B14\u6EE1 100 \u5143\u4E14\u5DF2\u5230\u8D26\u7684\u5145\u503C\u53EF\u5347\u81F3\u6BCF\u65E5 10 \u4EBF Token",
    quotaHeadline: "\u6BCF\u5929 1 \u4EBF Token \u514D\u8D39",
    conditions: "\u4E03\u725B\u4E91\u8D26\u53F7\u5E76\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\uFF08\u672A\u767B\u5F55\u6216\u672A\u8BA4\u8BC1\u4E0D\u53D1\u653E\uFF09\uFF1B\u6A21\u578B ID \u4E3A qiniu/conatus-free\uFF0C1M \u4E0A\u4E0B\u6587\uFF0CBaseURL \u4E3A https://api.qnaigc.com/v1",
    region: "\u56FD\u5185\u76F4\u8FDE\uFF08\u4E2D\u56FD\u5927\u9646\uFF09",
    cost: "\u514D\u8D39\uFF08\u672C\u671F\u4E0D\u63D0\u4F9B\u6309\u91CF\u4ED8\u8D39\uFF0C\u989D\u5EA6\u7528\u5C3D\u540E\u8BF7\u6C42\u76F4\u63A5\u88AB\u62D2\u7EDD\uFF0C\u4E0D\u6263\u8D26\u6237\u4F59\u989D\u3001\u8D44\u6E90\u5305\u6216\u79EF\u5206\uFF09",
    risk: "Conatus \u4E3A\u533F\u540D\u878D\u5408\u6A21\u578B\uFF0C\u5B98\u65B9\u53EA\u79F0\u7531\u591A\u4E2A\u9876\u7EA7\u6A21\u578B\u7EC4\u6210\u3001\u672A\u516C\u5E03\u5177\u4F53\u6784\u6210\uFF0C\u6548\u679C\u4EE5\u5B9E\u6D4B\u4E3A\u51C6\uFF1B\u6D3B\u52A8\u7ED3\u675F\u5373\u505C\u6B62\u8C03\u7528\uFF0C\u4E0D\u8981\u628A\u751F\u4EA7\u6D41\u91CF\u538B\u5728\u4E0A\u9762",
    category: "\u5927\u6A21\u578B API",
    expiresAt: "2026-12-31",
    expiryLabel: "2026-12-31 23:59 \u622A\u6B62\uFF08\u5B98\u65B9\u6D3B\u52A8\u9875\uFF1A\u6D3B\u52A8\u8FDB\u884C\u4E2D\uFF0C2026-10-24 \u81F3 2026-12-31 23:59\uFF09",
    verificationStatus: "\u5DF2\u6838\u5B9E",
    lifecycleStatus: "\u5728\u67B6",
    sourceName: "\u61D2\u732B AI",
    sourceUrl: "https://lanmao.ai/zh/o/qiniu-conatus-free-daily-100m-tokens/",
    officialUrl: "https://www.qiniu.com/ai/free-models/conatus-2026",
    firstSeen: "2026-11-12",
    lastVerified: "2026-11-12",
    lastChecked: "2026-11-12",
    scoreQuota: 5,
    scoreTrust: 5,
    scoreDifficulty: 3,
    scoreUtility: 4,
    scoreAudience: 4,
    scoreUrgency: 5,
    scoreRisk: 3
  },
  {
    slug: "openrouter-crouton-alpha",
    title: CROUTON_FIX.title,
    vendor: CROUTON_FIX.vendor,
    summary: CROUTON_FIX.summary,
    quota: CROUTON_FIX.quota,
    quotaHeadline: CROUTON_FIX.quotaHeadline,
    conditions: CROUTON_FIX.conditions,
    region: CROUTON_FIX.region,
    cost: CROUTON_FIX.cost,
    risk: CROUTON_FIX.risk,
    category: "\u5927\u6A21\u578B API",
    expiresAt: null,
    expiryLabel: CROUTON_FIX.expiryLabel,
    verificationStatus: "\u5DF2\u6838\u5B9E",
    lifecycleStatus: "\u5DF2\u7ED3\u675F",
    sourceName: CROUTON_FIX.sourceName,
    sourceUrl: CROUTON_FIX.sourceUrl,
    officialUrl: CROUTON_FIX.officialUrl,
    firstSeen: "2026-11-12",
    lastVerified: "2026-11-12",
    lastChecked: "2026-11-12",
    scoreQuota: 2,
    scoreTrust: 5,
    scoreDifficulty: 5,
    scoreUtility: 2,
    scoreAudience: 2,
    scoreUrgency: 1,
    scoreRisk: 3
  }
];
var MIMO_TTS_DEAL = {
  slug: "xiaomi-mimo-tts-free",
  title: "\u5C0F\u7C73 MiMo TTS \u4E09\u6B3E\u8BED\u97F3\u6A21\u578B\u9650\u65F6\u514D\u8D39",
  vendor: "\u5C0F\u7C73 MiMo",
  summary: "\u5C0F\u7C73 MiMo \u5F00\u653E\u5E73\u53F0\u5B98\u65B9\u5B9A\u4EF7\u9875\uFF08\u56FD\u5185\u4E0E\u6D77\u5916\u5B9A\u4EF7\u4E24\u680F\u4E00\u81F4\uFF09\u539F\u6587\u6807\u6CE8 TTS \u7CFB\u5217\u9650\u65F6\u514D\u8D39\uFF1A\u6807\u51C6\u8BED\u97F3\u5408\u6210 mimo-v2.5-tts\uFF08\u81EA\u5E26\u591A\u97F3\u8272\uFF0C\u4E00\u53E5\u8BDD\u5373\u53EF\u63A7\u5236\u8BED\u6C14\u3001\u60C5\u7EEA\u3001\u8BED\u901F\uFF09\u3001\u58F0\u97F3\u514B\u9686 mimo-v2.5-tts-voiceclone\uFF08\u4F20\u4E00\u6BB5\u53C2\u8003\u97F3\u9891\u5373\u53EF\u7528\u8BE5\u58F0\u97F3\u8BFB\u65B0\u6587\u5B57\uFF09\u3001\u97F3\u8272\u8BBE\u8BA1 mimo-v2.5-tts-voicedesign\uFF08\u7528\u6587\u5B57\u63CF\u8FF0\u751F\u6210\u60F3\u8981\u7684\u58F0\u97F3\uFF09\u3002\u5DF2\u4E8E 2026-11-19 \u6253\u5F00\u5B98\u65B9\u5B9A\u4EF7\u9875\u9010\u5B57\u6838\u5BF9\uFF0C\u6807\u5DF2\u6838\u5B9E\uFF1B\u514D\u8D39\u622A\u6B62\u65E5\u671F\u5B98\u65B9\u672A\u516C\u5E03\u3002",
  quota: "TTS \u4E09\u6B3E\u6A21\u578B\u9650\u65F6\u514D\u8D39\uFF1Amimo-v2.5-tts\u3001mimo-v2.5-tts-voiceclone\u3001mimo-v2.5-tts-voicedesign\u3002\u6309\u91CF\u4ED8\u8D39 Key \u8C03\u7528\u4E0D\u6263\u8D26\u6237\u4F59\u989D\uFF0CToken Plan \u5957\u9910\u8C03\u7528\u4E0D\u8017\u5957\u9910\u989D\u5EA6\uFF1B\u9650\u6D41\u4E3A\u6BCF\u8D26\u53F7\u6BCF\u6A21\u578B 100 \u6B21/\u5206\u949F\uFF0C\u5355\u6B21\u6700\u591A 8K Token\uFF0C\u8F93\u51FA\u652F\u6301 wav\u3001mp3\u3001pcm \u5E76\u652F\u6301\u6D41\u5F0F",
  quotaHeadline: "TTS \u4E09\u6B3E\u6A21\u578B\u9650\u65F6\u514D\u8D39",
  conditions: "\u5C0F\u7C73\u8D26\u53F7\u767B\u5F55 MiMo \u5F00\u653E\u5E73\u53F0\uFF0C\u5728\u63A7\u5236\u53F0\u521B\u5EFA API Key \u540E\u8C03\u7528\uFF08\u5B98\u65B9\u672A\u63D0\u5B9E\u540D\u8981\u6C42\uFF09\uFF1B\u63A5\u53E3\u4E3A OpenAI \u517C\u5BB9\u7684 /v1/chat/completions\uFF0C\u5408\u6210\u6587\u5B57\u653E assistant role\u3001\u98CE\u683C\u63CF\u8FF0\u653E user role \u5E76\u5E26\u7A7A\u7684 audio \u5B57\u6BB5\uFF1B\u6CE8\u610F\u4E24\u79CD Key \u4E0D\u53EF\u6DF7\u7528\uFF1Ask- \u5F00\u5934\u4E3A\u6309\u91CF\u4ED8\u8D39 Key \u914D https://api.xiaomimimo.com/v1\uFF0Ctp- \u5F00\u5934\u4E3A Token Plan Key \u914D https://token-plan-cn.xiaomimimo.com/v1\uFF0C\u6DF7\u7528\u62A5 401\uFF1B\u53EA\u7528\u514D\u8D39 TTS \u65F6\u7528 sk- \u6309\u91CF\u5730\u5740\u5373\u53EF\uFF0C\u65E0\u9700\u8D2D\u4E70\u5957\u9910",
  region: "\u5168\u7403",
  cost: "\u514D\u8D39\uFF08\u9650\u65F6\u514D\u8D39\uFF1ATTS \u4E09\u6B3E\u8C03\u7528\u4E0D\u6263\u4F59\u989D\u3001\u4E0D\u8017\u5957\u9910\u989D\u5EA6\uFF1B\u540C\u5E73\u53F0\u8BED\u97F3\u8BC6\u522B ASR \u4E0E\u8BED\u8A00\u6A21\u578B\u7167\u5E38\u8BA1\u8D39\uFF0C\u4E0D\u5728\u514D\u8D39\u8303\u56F4\uFF09",
  risk: "\u9650\u65F6\u514D\u8D39\u4E14\u5B98\u65B9\u672A\u516C\u5E03\u622A\u6B62\u65E5\u671F\uFF0C\u968F\u65F6\u53EF\u80FD\u7ED3\u675F\uFF0C\u6B63\u5F0F\u63A5\u5165\u751F\u4EA7\u524D\u987B\u518D\u6838\u5B98\u65B9\u5B9A\u4EF7\u9875\uFF1B\u514D\u8D39\u4EC5\u9650 TTS \u4E09\u6B3E\uFF0CASR \u4E0E\u8BED\u8A00\u6A21\u578B\u7167\u5E38\u6536\u8D39\uFF0C\u52FF\u8BEF\u4EE5\u4E3A\u5168\u5E73\u53F0\u514D\u8D39\uFF1B\u7B2C\u4E09\u65B9\u7AD9\u70B9\u6240\u4F20\u300C\u6CE8\u518C\u9001 \xA510 \u4F53\u9A8C\u91D1\u300D\u672A\u5728\u5B98\u7F51\u6838\u5230\uFF0C\u672A\u8BA1\u5165\u672C\u5361\uFF0C\u4E0D\u8981\u6309\u5B83\u505A\u9884\u7B97",
  category: "\u5927\u6A21\u578B API",
  expiresAt: null,
  expiryLabel: "\u672A\u516C\u5E03\uFF08\u9650\u65F6\u514D\u8D39\uFF0C\u5B98\u65B9\u672A\u516C\u5E03\u622A\u6B62\u65E5\u671F\uFF09",
  verificationStatus: "\u5DF2\u6838\u5B9E",
  lifecycleStatus: "\u5728\u67B6",
  sourceName: "\u5C0F\u7C73 MiMo \u5B98\u65B9\u5B9A\u4EF7\u9875",
  sourceUrl: "https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go",
  officialUrl: "https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go",
  scoreQuota: 4,
  scoreTrust: 5,
  scoreDifficulty: 2,
  scoreUtility: 4,
  scoreAudience: 3,
  scoreUrgency: 4,
  scoreRisk: 2
};
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
async function fetchText(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "*/*" },
      redirect: "follow"
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text };
  } catch {
    return { ok: false, status: 0, text: "" };
  }
}
async function ensureMimoTts(ctx, today) {
  const db = ctx.db();
  const existing = await db.select({ slug: deals.slug }).from(deals).where(eq(deals.slug, MIMO_TTS_DEAL.slug));
  if (existing.length > 0)
    return 0;
  await db.insert(deals).values({
    ...MIMO_TTS_DEAL,
    firstSeen: today,
    lastVerified: today,
    lastChecked: today
  });
  return 1;
}
function decodeEntities(s) {
  return s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}
function titleHash(s) {
  let h = 5381;
  for (let i = 0;i < s.length; i++)
    h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function parseLanmao(text) {
  const out = [];
  for (const line of text.split(`
`)) {
    if (!line.includes("https://lanmao.ai/zh/o/"))
      continue;
    const parts = line.split("|").map((p) => p.trim());
    if (parts.length < 5)
      continue;
    const title = parts[0] ?? "";
    const url = parts[parts.length - 1] ?? "";
    const m = url.match(/^https:\/\/lanmao\.ai\/zh\/o\/([a-z0-9-]+)\/$/);
    if (!m || title.length < 2)
      continue;
    out.push({
      sourceKey: "lanmao",
      sourceName: "\u61D2\u732B AI",
      externalId: m[1],
      title: title.slice(0, 140),
      sourceUrl: url
    });
  }
  return out;
}
function parseJidan(html) {
  const out = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  for (const m of html.matchAll(re)) {
    try {
      const data = JSON.parse(m[1] ?? "");
      const blocks = Array.isArray(data) ? data : [data];
      for (const b of blocks) {
        if (!b || typeof b !== "object")
          continue;
        const block = b;
        if (block["@type"] !== "ItemList")
          continue;
        const els = Array.isArray(block.itemListElement) ? block.itemListElement : [];
        for (const el of els) {
          if (!el || typeof el !== "object")
            continue;
          const item = el;
          if (!item.url || !item.name)
            continue;
          const slugM = item.url.match(/\/free\/([a-z0-9-]+)/);
          out.push({
            sourceKey: "jidan",
            sourceName: "\u8D5B\u535A\u9E21\u86CB",
            externalId: slugM ? slugM[1] : item.url,
            title: decodeEntities(item.name.trim()).slice(0, 140),
            sourceUrl: item.url
          });
        }
      }
    } catch {}
  }
  return out;
}
function parseBaipiaoji(text) {
  try {
    const data = JSON.parse(text);
    const out = [];
    for (const t of data.tools ?? []) {
      if (!t.slug || !t.name)
        continue;
      out.push({
        sourceKey: "baipiaoji",
        sourceName: "\u767D\u5AD6\u8BA1",
        externalId: t.slug,
        title: t.name.trim().slice(0, 140),
        sourceUrl: t.page ?? `https://baipiaoji.com/tools/${t.slug}`
      });
    }
    return out;
  } catch {
    return [];
  }
}
function parseAihot(html) {
  const titles = new Set;
  const re = /font-semibold text-ink">([^<]{2,140})</g;
  for (const m of html.matchAll(re)) {
    const t = decodeEntities((m[1] ?? "").trim());
    if (t.length >= 5)
      titles.add(t);
  }
  return [...titles].map((t) => ({
    sourceKey: "aihot",
    sourceName: "AIHot Token \u7F8A\u6BDB",
    externalId: `t-${titleHash(t)}`,
    title: t,
    sourceUrl: AIHOT_SOURCE_URL
  }));
}
function normText(s) {
  return s.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");
}
var TOKEN_STOPWORDS = new Set([
  "api",
  "free",
  "token",
  "tokens",
  "model",
  "models",
  "chat",
  "code",
  "app",
  "web",
  "new",
  "daily",
  "monthly",
  "trial",
  "beta",
  "plus",
  "max",
  "tts",
  "asr",
  "ocr",
  "gpu",
  "sdk",
  "the",
  "and",
  "for",
  "with"
]);
function latinTokens(s) {
  const out = new Set;
  for (const m of s.toLowerCase().matchAll(/[a-z][a-z0-9.+-]{2,}/g)) {
    const t = m[0].replace(/[.+-]+$/, "");
    if (t.length >= 3 && !TOKEN_STOPWORDS.has(t))
      out.add(t);
  }
  return out;
}
function candidateMatches(candTitle, dealTitle, dealVendor, dealSlug) {
  const ct = normText(candTitle);
  const dt = normText(dealTitle);
  if (ct.length >= 6 && dt.length >= 6 && (ct.includes(dt) || dt.includes(ct)))
    return true;
  const vendorCore = normText(dealVendor.replace(/\uFF08.*?\uFF09|\(.*?\)/g, ""));
  if (/[\u4e00-\u9fff]/.test(vendorCore) && vendorCore.length >= 2 && ct.includes(vendorCore)) {
    return true;
  }
  const dealTokens = latinTokens(`${dealTitle} ${dealSlug.replace(/-/g, " ")}`);
  for (const t of latinTokens(candTitle))
    if (dealTokens.has(t))
      return true;
  return false;
}
function stubSlug(sourceKey, externalId, taken) {
  const base = `sweep-${sourceKey}-${externalId.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)}` || `sweep-${sourceKey}-${titleHash(externalId)}`;
  let slug = base;
  let n = 2;
  while (taken.has(slug)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  return slug;
}
var listDealsResponse = object({
  deals: array(dealShape),
  today: string2(),
  last_check_at: string2().nullable()
});
var seedResponse = object({ inserted: number2(), total: number2() });
var verifyResponse = object({
  updated: number2(),
  verified_total: number2(),
  total: number2()
});
var fixResponse = object({ updated: boolean2(), total: number2() });
var recheckResponse = object({
  slug: string2(),
  matched: boolean2(),
  preserved_last_verified: boolean2(),
  last_verified: string2().nullable(),
  last_checked: string2(),
  note: string2()
});
var sweepResponse = object({
  swept_at: string2(),
  added: number2(),
  matched: number2(),
  skipped_seen: number2(),
  total: number2(),
  per_source: array(object({
    source_name: string2(),
    found: number2(),
    added: number2(),
    matched: number2(),
    status: string2()
  }))
});
var officialUpdateResponse = object({
  updated: number2(),
  total: number2()
});
var refreshResponse = object({
  checked_at: string2(),
  probes: array(object({
    source_name: string2(),
    status: string2(),
    note: string2()
  }))
});
var Actions = {
  listDeals: defineAction({
    description: "Lists all free-quota deals sorted by expiry (dated first, ascending), plus today's date (Asia/Shanghai) and the latest recheck time.",
    request: object({}),
    response: listDealsResponse,
    async handler(ctx) {
      const db = ctx.db();
      const rows = await db.select().from(deals);
      const sorted = [...rows].sort((a, b) => {
        if (a.expiresAt && b.expiresAt)
          return a.expiresAt.localeCompare(b.expiresAt);
        if (a.expiresAt)
          return -1;
        if (b.expiresAt)
          return 1;
        return a.id - b.id;
      });
      const latest = await db.select().from(checks2).orderBy(desc(checks2.id)).limit(1);
      return {
        deals: sorted.map(toDeal),
        today: shanghaiToday(),
        last_check_at: latest[0] ? latest[0].checkedAt.toISOString() : null
      };
    }
  }),
  seedDeals: defineAction({
    description: "Idempotently inserts the three initially verified deals (ZCode, Qiniu Conatus, OpenRouter Crouton Alpha) when missing; never overwrites existing rows.",
    request: object({}),
    response: seedResponse,
    async handler(ctx) {
      const db = ctx.db();
      const existing = await db.select({ slug: deals.slug }).from(deals);
      const have = new Set(existing.map((r) => r.slug));
      let inserted = 0;
      for (const deal of SEED_DEALS) {
        if (!have.has(deal.slug)) {
          await db.insert(deals).values(deal);
          inserted += 1;
        }
      }
      const total = await db.select({ id: deals.id }).from(deals);
      if (inserted > 0)
        ctx.invalidateQueries();
      return { inserted, total: total.length };
    }
  }),
  importMimoTts: defineAction({
    description: "Idempotently inserts the Xiaomi MiMo TTS limited-time-free deal (three TTS models verified against the official MiMo pricing page on 2026-11-19; end date unpublished) when missing; never overwrites an existing row.",
    request: object({}),
    response: seedResponse,
    async handler(ctx) {
      const db = ctx.db();
      const inserted = await ensureMimoTts(ctx, shanghaiToday());
      const total = await db.select({ id: deals.id }).from(deals);
      if (inserted > 0)
        ctx.invalidateQueries();
      return { inserted, total: total.length };
    }
  }),
  sweepNewDeals: defineAction({
    description: "Daily new-entry sweep: fetches the full lists of the four specified sources (Lanmao full table, AIHot free-token page, Jidan credit category, Baipiaoji limits.json), diffs them against the board, and lists genuinely new entries as unverified stubs carrying only the source title, source link and first-seen date \u2014 no quota, expiry or scores are prefilled and no claim button is shown until a later per-card verification promotes them. Entries judged to duplicate an existing card are recorded in the sweep registry instead of being re-added. Also idempotently ensures the verified Xiaomi MiMo TTS card exists. Honest limits, stated in the sweep log: short-lived offers can start and end between two daily scans, and offers none of the four sources carry are still missed \u2014 the sweep does not promise zero misses.",
    request: object({}),
    response: sweepResponse,
    async handler(ctx) {
      const db = ctx.db();
      const today = shanghaiToday();
      await ensureMimoTts(ctx, today);
      const [lanmaoRes, jidanRes, bpjRes, aihotRes] = await Promise.all([
        fetchText("https://lanmao.ai/zh/offers.md"),
        fetchText("https://jidan.si/c/credit"),
        fetchText("https://baipiaoji.com/limits.json"),
        fetchText(AIHOT_SOURCE_URL)
      ]);
      const sources = [
        {
          source_name: "\u61D2\u732B AI \u5168\u91CF\u8868",
          ok: lanmaoRes.ok,
          http: lanmaoRes.status,
          candidates: lanmaoRes.ok ? parseLanmao(lanmaoRes.text) : []
        },
        {
          source_name: "\u8D5B\u535A\u9E21\u86CB \xB7 \u514D\u8D39\u989D\u5EA6\u5206\u7C7B",
          ok: jidanRes.ok,
          http: jidanRes.status,
          candidates: jidanRes.ok ? parseJidan(jidanRes.text) : []
        },
        {
          source_name: "\u767D\u5AD6\u8BA1 limits.json",
          ok: bpjRes.ok,
          http: bpjRes.status,
          candidates: bpjRes.ok ? parseBaipiaoji(bpjRes.text) : []
        },
        {
          source_name: "AIHot Token \u7F8A\u6BDB",
          ok: aihotRes.ok,
          http: aihotRes.status,
          candidates: aihotRes.ok ? parseAihot(aihotRes.text) : []
        }
      ];
      const seenRows = await db.select().from(sweepSeen);
      const seen = new Set(seenRows.map((r) => `${r.sourceKey}::${r.externalId}`));
      const dealRows = await db.select().from(deals);
      const dealIndex = dealRows.map((d) => ({
        slug: d.slug,
        title: d.title,
        vendor: d.vendor,
        sourceUrl: d.sourceUrl,
        officialUrl: d.officialUrl
      }));
      const takenSlugs = new Set(dealIndex.map((d) => d.slug));
      let added = 0;
      let matched = 0;
      let skippedSeen = 0;
      const perSource = [];
      for (const src of sources) {
        let sAdded = 0;
        let sMatched = 0;
        if (src.ok) {
          for (const cand of src.candidates) {
            const key = `${cand.sourceKey}::${cand.externalId}`;
            if (seen.has(key)) {
              skippedSeen += 1;
              continue;
            }
            const hit = dealIndex.find((d) => d.sourceUrl === cand.sourceUrl || d.officialUrl === cand.sourceUrl) ?? dealIndex.find((d) => candidateMatches(cand.title, d.title, d.vendor, d.slug));
            if (hit) {
              await db.insert(sweepSeen).values({
                sourceKey: cand.sourceKey,
                externalId: cand.externalId,
                title: cand.title,
                sourceUrl: cand.sourceUrl,
                disposition: "matched",
                matchedSlug: hit.slug,
                firstSeen: today
              });
              seen.add(key);
              matched += 1;
              sMatched += 1;
            } else {
              const slug = stubSlug(cand.sourceKey, cand.externalId, takenSlugs);
              takenSlugs.add(slug);
              await db.insert(deals).values({
                slug,
                title: cand.title,
                vendor: "\u5F85\u6838\u5B9E",
                summary: `\u6BCF\u65E5\u81EA\u52A8\u626B\u65B0\u4ECE\u300C${cand.sourceName}\u300D\u5168\u91CF\u6E05\u5355\u53D1\u73B0\u7684\u65B0\u6761\u76EE\uFF0C\u5C1A\u672A\u9010\u6761\u6838\u5B9E\u3002\u672C\u5361\u53EA\u8BB0\u5F55\u6807\u9898\u3001\u6765\u6E90\u94FE\u63A5\u4E0E\u9996\u6B21\u53D1\u73B0\u65E5\u671F\uFF08${today}\uFF09\uFF1B\u989D\u5EA6\u3001\u9886\u53D6\u6761\u4EF6\u3001\u5230\u671F\u4E0E\u8BC4\u5206\u4E00\u5F8B\u7559\u5F85\u9010\u6761\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5B9E\u540E\u8865\uFF0C\u5F53\u524D\u4E0D\u9884\u586B\u3001\u4E0D\u6302\u9886\u53D6\u6309\u94AE\u3002\u6838\u5B9E\u524D\u8BF7\u5148\u770B\u6765\u6E90\u9875\u539F\u6587\uFF0C\u4E0D\u8981\u4EC5\u51ED\u672C\u5361\u505A\u4ED8\u8D39\u51B3\u7B56\u3002`,
                quota: "\u5F85\u6838\u5B9E\uFF08\u81EA\u52A8\u626B\u65B0\u4EC5\u8BB0\u5F55\u6807\u9898\uFF0C\u989D\u5EA6\u6570\u5B57\u672A\u786E\u8BA4\uFF09",
                quotaHeadline: "\u5F85\u6838\u5B9E \xB7 \u65B0\u53D1\u73B0\u6761\u76EE",
                conditions: "\u9886\u53D6\u6761\u4EF6\u5F85\u6838\u5B9E\uFF1A\u5C1A\u672A\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u786E\u8BA4\uFF08\u8D26\u53F7\u3001\u7ED1\u5361\u3001\u65B0\u7528\u6237\u7B49\u95E8\u69DB\u5747\u672A\u786E\u8BA4\uFF09",
                region: "\u5F85\u6838\u5B9E",
                cost: "\u5F85\u6838\u5B9E\uFF08\u662F\u5426\u5B8C\u5168\u514D\u8D39\u672A\u786E\u8BA4\uFF0C\u6838\u5B9E\u524D\u52FF\u4ED8\u8D39\uFF09",
                risk: "\u672A\u6838\u5B9E\uFF1A\u672C\u6761\u7531\u6BCF\u65E5\u81EA\u52A8\u626B\u65B0\u4ECE\u6765\u6E90\u5168\u91CF\u6E05\u5355\u7684\u6807\u9898\u53D1\u73B0\uFF0C\u672A\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5BF9\uFF0C\u989D\u5EA6\u3001\u5230\u671F\u3001\u95E8\u69DB\u5747\u53EF\u80FD\u4E0E\u5B98\u65B9\u53E3\u5F84\u4E0D\u7B26\u6216\u5DF2\u7ECF\u8FC7\u671F\u3002\u6CE8\u610F\uFF1A\u77ED\u547D\u6D3B\u52A8\u53EF\u80FD\u5728\u4E24\u6B21\u6BCF\u65E5\u626B\u63CF\u4E4B\u95F4\u5F00\u59CB\u5E76\u7ED3\u675F\uFF0C\u626B\u65B0\u4E0D\u4FDD\u8BC1\u65F6\u6548\uFF1B\u56DB\u4E2A\u6765\u6E90\u90FD\u6CA1\u6709\u6536\u5F55\u7684\u4F18\u60E0\u540C\u6837\u6293\u4E0D\u5230\uFF0C\u672C\u770B\u677F\u4E0D\u627F\u8BFA\u96F6\u6F0F\u7F51\u3002",
                category: "\u5F85\u5206\u7C7B",
                expiresAt: null,
                expiryLabel: "\u672A\u516C\u5E03\uFF08\u81EA\u52A8\u626B\u65B0\u6761\u76EE\uFF0C\u5F85\u6838\u5B9E\uFF09",
                verificationStatus: "\u672A\u6838\u5B9E",
                lifecycleStatus: "\u5728\u67B6",
                sourceName: cand.sourceName,
                sourceUrl: cand.sourceUrl,
                officialUrl: cand.sourceUrl,
                firstSeen: today,
                lastVerified: null,
                lastChecked: today
              });
              await db.insert(sweepSeen).values({
                sourceKey: cand.sourceKey,
                externalId: cand.externalId,
                title: cand.title,
                sourceUrl: cand.sourceUrl,
                disposition: "added",
                matchedSlug: slug,
                firstSeen: today
              });
              seen.add(key);
              dealIndex.push({
                slug,
                title: cand.title,
                vendor: "\u5F85\u6838\u5B9E",
                sourceUrl: cand.sourceUrl,
                officialUrl: cand.sourceUrl
              });
              added += 1;
              sAdded += 1;
            }
          }
        }
        perSource.push({
          source_name: src.source_name,
          found: src.candidates.length,
          added: sAdded,
          matched: sMatched,
          status: src.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${src.http || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`
        });
      }
      const failedCount = perSource.filter((p) => p.status !== "\u53EF\u8FBE").length;
      await db.insert(checks2).values({
        dealSlug: null,
        sourceName: "\u6BCF\u65E5\u626B\u65B0 \xB7 \u56DB\u6E90\u5168\u91CF\u6BD4\u5BF9",
        sourceUrl: "",
        status: failedCount === 0 ? "\u53EF\u8FBE" : "\u90E8\u5206\u6765\u6E90\u5F02\u5E38",
        note: `\u626B\u65B0\u5B8C\u6210\uFF08${today}\uFF09\uFF1A${perSource.map((p) => `${p.source_name} \u6E05\u5355 ${p.found} \u6761\uFF08\u65B0\u4E0A\u67B6 ${p.added} / \u5224\u91CD\u590D ${p.matched}${p.status !== "\u53EF\u8FBE" ? `\uFF0C${p.status}` : ""}\uFF09`).join("\uFF1B")}\uFF1B\u5DF2\u767B\u8BB0\u8DF3\u8FC7 ${skippedSeen} \u6761\uFF0C\u672C\u8F6E\u5171\u65B0\u4E0A\u67B6\u672A\u6838\u5B9E\u5B58\u6839 ${added} \u6761\u3002\u5B58\u6839\u53EA\u5199\u6807\u9898\u3001\u6765\u6E90\u94FE\u63A5\u4E0E\u9996\u6B21\u53D1\u73B0\u65E5\u671F\uFF0C\u4E0D\u9884\u586B\u989D\u5EA6/\u5230\u671F/\u8BC4\u5206\u3001\u4E0D\u6302\u9886\u53D6\u6309\u94AE\uFF0C\u5F85\u9010\u6761\u6838\u5B9E\u540E\u8F6C\u6B63\u3002\u5982\u5B9E\u8BF4\u660E\uFF1A\u77ED\u547D\u6D3B\u52A8\u53EF\u80FD\u5728\u4E24\u6B21\u6BCF\u65E5\u626B\u63CF\u4E4B\u95F4\u5F00\u59CB\u5E76\u7ED3\u675F\uFF0C\u56DB\u7AD9\u90FD\u6CA1\u6709\u6536\u5F55\u7684\u4F18\u60E0\u4ECD\u6293\u4E0D\u5230\uFF0C\u626B\u65B0\u4E0D\u627F\u8BFA\u96F6\u6F0F\u7F51\u3002`
      });
      const total = await db.select({ id: deals.id }).from(deals);
      if (added > 0)
        ctx.invalidateQueries();
      return {
        swept_at: new Date().toISOString(),
        added,
        matched,
        skipped_seen: skippedSeen,
        total: total.length,
        per_source: perSource
      };
    }
  }),
  fixCrouton: defineAction({
    description: "Corrects the Crouton Alpha row to the verified ended state from the OpenRouter official stealth page (revealed as early Muse Ember by Meta, stealth period ended); expiry is set to unpublished (official page gives no exact end date) and the existing last_verified date is preserved, never overwritten. Idempotent; preserves first_seen.",
    request: object({}),
    response: fixResponse,
    async handler(ctx) {
      const db = ctx.db();
      const rows = await db.select().from(deals).where(eq(deals.slug, "openrouter-crouton-alpha"));
      const row = rows[0];
      let updated = false;
      if (row) {
        const needsFix = row.verificationStatus !== "\u5DF2\u6838\u5B9E" || row.lifecycleStatus !== "\u5DF2\u7ED3\u675F" || row.officialUrl !== "https://openrouter.ai/stealth/crouton-alpha" || row.expiresAt !== null || row.expiryLabel !== CROUTON_FIX.expiryLabel;
        if (needsFix) {
          await db.update(deals).set({
            title: CROUTON_FIX.title,
            vendor: CROUTON_FIX.vendor,
            summary: CROUTON_FIX.summary,
            quota: CROUTON_FIX.quota,
            quotaHeadline: CROUTON_FIX.quotaHeadline,
            conditions: CROUTON_FIX.conditions,
            region: CROUTON_FIX.region,
            cost: CROUTON_FIX.cost,
            risk: CROUTON_FIX.risk,
            expiresAt: null,
            expiryLabel: CROUTON_FIX.expiryLabel,
            verificationStatus: "\u5DF2\u6838\u5B9E",
            lifecycleStatus: "\u5DF2\u7ED3\u675F",
            sourceName: CROUTON_FIX.sourceName,
            sourceUrl: CROUTON_FIX.sourceUrl,
            officialUrl: CROUTON_FIX.officialUrl,
            lastVerified: row.lastVerified ?? "2026-11-12",
            lastChecked: shanghaiToday(),
            scoreQuota: 2,
            scoreTrust: 5,
            scoreDifficulty: 5,
            scoreUtility: 2,
            scoreAudience: 2,
            scoreUrgency: 1,
            scoreRisk: 3
          }).where(eq(deals.id, row.id));
          updated = true;
        }
      }
      const headlineBySlug = {
        "qiniu-conatus-free": "\u6BCF\u5929 1 \u4EBF Token \u514D\u8D39",
        "zcode-new-user-trial": "5 \u5929\u514D\u8D39 \xB7 \u6BCF\u5929 800 \u4E07 Token"
      };
      const allRows = await db.select().from(deals);
      for (const r of allRows) {
        const h = headlineBySlug[r.slug];
        if (h && (!r.quotaHeadline || r.quotaHeadline.trim() === "")) {
          await db.update(deals).set({ quotaHeadline: h }).where(eq(deals.id, r.id));
          updated = true;
        }
      }
      const total = await db.select({ id: deals.id }).from(deals);
      if (updated)
        ctx.invalidateQueries();
      return { updated, total: total.length };
    }
  }),
  importAihotDeals: defineAction({
    description: "Imports the full AIHot free-token card list (56 cards read from the rendered page on 2026-11-12; ZCode already on the board is skipped) as board deals. Idempotent by slug and never overwrites existing rows. Only the two cards re-verified against the vendor's own official page this round (Cloudflare Workers AI, ElevenLabs) are marked verified; all others are honestly marked unverified with AIHot as the recorded source.",
    request: object({}),
    response: seedResponse,
    async handler(ctx) {
      const db = ctx.db();
      const today = shanghaiToday();
      const existing = await db.select({ slug: deals.slug }).from(deals);
      const have = new Set(existing.map((r) => r.slug));
      let inserted = 0;
      for (const t of AIHOT_DEALS) {
        const [slug, group, title, vendor, category, headline, quota, conditions, region, expiresAt, expiryLabel, extra] = t;
        if (have.has(slug))
          continue;
        const official = AIHOT_OFFICIAL_VERIFIED[slug];
        const verified = official != null;
        const partial = AIHOT_PARTIAL_VERIFIED.has(slug);
        await db.insert(deals).values({
          slug,
          title,
          vendor,
          summary: `AIHot \u5361\u518C\u300C${group}\u300D\u6536\u5F55\uFF1A${title}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55${verified ? partial ? "\uFF0C\u5E76\u5DF2\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5BF9\uFF1A\u6838\u5FC3\u989D\u5EA6\u83B7\u5B98\u65B9\u8BC1\u5B9E\uFF0C\u4F46\u4E2A\u522B\u7EC6\u8282\u5B98\u65B9\u672A\u9010\u4E00\u8F7D\u660E\uFF0C\u5C5E\u90E8\u5206\u6838\u5B9E\uFF08\u89C1\u98CE\u9669\u63D0\u793A\uFF09" : "\uFF0C\u5E76\u5DF2\u5728\u672C\u8F6E\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5BF9\u989D\u5EA6\u539F\u6587" : "\uFF0C\u672C\u770B\u677F\u5C1A\u672A\u9010\u6761\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u590D\u6838"}\u3002${extra}`,
          quota,
          quotaHeadline: headline,
          conditions,
          region,
          cost: "\u514D\u8D39\uFF08\u6309 AIHot \u5361\u9762\uFF1A\u5468\u671F\u53D1\u653E\u6216\u4E00\u6B21\u6027\u8D60\u9001\u7684\u4EA7\u54C1\u5185\u989D\u5EA6/\u79EF\u5206\uFF1B\u6298\u7B97\u91D1\u989D\u4E3A AIHot \u6309\u5176\u6C47\u7387\u4F30\u7B97\uFF0C\u4E0D\u4EE3\u8868\u53EF\u63D0\u73B0\uFF09",
          risk: verified ? partial ? `\u90E8\u5206\u6838\u5B9E\uFF1A${official.note.replace(/^\u90E8\u5206\u6838\u5B9E\uFF1A/, "")}\u3002\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\u7684\u90E8\u5206\u4E0D\u8981\u5F53\u4F5C\u5DF2\u8BC1\u5B9E\uFF0C\u9886\u53D6\u524D\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u663E\u793A\u4E3A\u51C6\u3002` : `\u5DF2\u6838\u5B9E\uFF1A${official.note}\u3002\u5176\u4F59\u7EC6\u5219\uFF08\u9002\u7528\u6A21\u578B\u3001\u5546\u7528\u9650\u5236\u7B49\uFF09\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u8BF4\u660E\u4E3A\u51C6\u3002` : "\u672A\u6838\u5B9E\uFF1A\u672C\u6761\u76EE\u524D\u53EA\u6709 AIHot \u5355\u4E00\u6765\u6E90\uFF08AIHot \u6807\u6CE8\u5176\u5DF2\u4E8E 2026 \u5E74 11 \u6708\u6838\u5B9E\uFF09\uFF0C\u672C\u770B\u677F\u672A\u9010\u6761\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u590D\u6838\uFF1B\u9886\u53D6\u524D\u8BF7\u5230\u5382\u5546\u5B98\u65B9\u9875\u786E\u8BA4\u989D\u5EA6\u3001\u95E8\u69DB\u4E0E\u6709\u6548\u671F\u4ECD\u6709\u6548\uFF0C\u52FF\u4EC5\u51ED\u672C\u5361\u6570\u5B57\u505A\u4ED8\u8D39\u51B3\u7B56\u3002",
          category,
          expiresAt,
          expiryLabel,
          verificationStatus: verified ? partial ? "\u90E8\u5206\u6838\u5B9E" : "\u5DF2\u6838\u5B9E" : "\u672A\u6838\u5B9E",
          lifecycleStatus: "\u5728\u67B6",
          sourceName: "AIHot Token \u7F8A\u6BDB",
          sourceUrl: AIHOT_SOURCE_URL,
          officialUrl: official ? official.officialUrl : AIHOT_SOURCE_URL,
          firstSeen: today,
          lastVerified: verified ? today : null,
          lastChecked: today
        });
        inserted += 1;
      }
      const total = await db.select({ id: deals.id }).from(deals);
      if (inserted > 0)
        ctx.invalidateQueries();
      return { inserted, total: total.length };
    }
  }),
  verifyAihotDeals: defineAction({
    description: "Applies the official-page verification batches (2026-11-12) to the AIHot-imported deals: cards whose quota text was fully confirmed on the vendor's own official page are marked verified with the official URL, corrected expiry/conditions/vendor where the official wording differs, and a risk note quoting the official basis; cards where the official page confirmed only part of the claim (SiliconFlow \xA516, StepAudio 3, MiniMax Code daily) are marked partially verified (\u90E8\u5206\u6838\u5B9E) with the unconfirmed detail named in the risk note; cards checked against official pages but not confirmed keep their unverified status and gain an honest check conclusion in both summary and risk fields. Idempotent; never touches non-AIHot rows.",
    request: object({}),
    response: verifyResponse,
    async handler(ctx) {
      const db = ctx.db();
      const today = shanghaiToday();
      const tupleBySlug = new Map(AIHOT_DEALS.map((t) => [t[0], t]));
      const rows = await db.select().from(deals);
      let updated = 0;
      for (const row of rows) {
        const official = AIHOT_OFFICIAL_VERIFIED[row.slug];
        if (official && row.slug.startsWith("aihot-")) {
          const tuple = tupleBySlug.get(row.slug);
          const group = tuple ? tuple[1] : "";
          const extra = tuple ? tuple[11] : "";
          const fix = AIHOT_VERIFY_FIXES[row.slug];
          const partial = AIHOT_PARTIAL_VERIFIED.has(row.slug);
          const targetStatus = partial ? "\u90E8\u5206\u6838\u5B9E" : "\u5DF2\u6838\u5B9E";
          const targetRisk = partial ? `\u90E8\u5206\u6838\u5B9E\uFF1A${official.note.replace(/^\u90E8\u5206\u6838\u5B9E\uFF1A/, "")}\u3002\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\u7684\u90E8\u5206\u4E0D\u8981\u5F53\u4F5C\u5DF2\u8BC1\u5B9E\uFF0C\u9886\u53D6\u524D\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u663E\u793A\u4E3A\u51C6\u3002` : `\u5DF2\u6838\u5B9E\uFF1A${official.note}\u3002\u5176\u4F59\u7EC6\u5219\uFF08\u9002\u7528\u6A21\u578B\u3001\u5546\u7528\u9650\u5236\u7B49\uFF09\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u8BF4\u660E\u4E3A\u51C6\u3002`;
          const targetSummary = partial ? `AIHot \u5361\u518C\u300C${group}\u300D\u6536\u5F55\uFF1A${row.title}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55\uFF0C\u5E76\u5DF2\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5BF9\uFF082026-11-12\uFF09\uFF1A\u6838\u5FC3\u989D\u5EA6\u83B7\u5B98\u65B9\u8BC1\u5B9E\uFF0C\u4F46\u4E2A\u522B\u7EC6\u8282\u5B98\u65B9\u672A\u9010\u4E00\u8F7D\u660E\uFF0C\u5C5E\u90E8\u5206\u6838\u5B9E\uFF08\u89C1\u98CE\u9669\u63D0\u793A\uFF09\u3002${extra}` : `AIHot \u5361\u518C\u300C${group}\u300D\u6536\u5F55\uFF1A${row.title}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55\uFF0C\u5E76\u5DF2\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u9010\u6761\u6838\u5BF9\uFF082026-11-12\uFF09\u3002${extra}`;
          const targetExpiresAt = fix && "expiresAt" in fix ? fix.expiresAt : row.expiresAt;
          const targetExpiryLabel = fix?.expiryLabel ?? row.expiryLabel;
          const targetConditions = fix?.conditions ?? row.conditions;
          const targetVendor = fix?.vendor ?? row.vendor;
          const needsUpdate = row.verificationStatus !== targetStatus || row.officialUrl !== official.officialUrl || row.risk !== targetRisk || row.summary !== targetSummary || row.expiresAt !== targetExpiresAt || row.expiryLabel !== targetExpiryLabel || row.conditions !== targetConditions || row.vendor !== targetVendor;
          if (needsUpdate) {
            await db.update(deals).set({
              verificationStatus: targetStatus,
              officialUrl: official.officialUrl,
              risk: targetRisk,
              summary: targetSummary,
              expiresAt: targetExpiresAt,
              expiryLabel: targetExpiryLabel,
              conditions: targetConditions,
              vendor: targetVendor,
              lastVerified: today,
              lastChecked: today
            }).where(eq(deals.id, row.id));
            updated += 1;
          }
          continue;
        }
        const notFoundNote = AIHOT_OFFICIAL_NOT_FOUND[row.slug];
        if (notFoundNote && row.verificationStatus !== "\u5DF2\u6838\u5B9E") {
          const tuple = tupleBySlug.get(row.slug);
          const group = tuple ? tuple[1] : "";
          const extra = tuple ? tuple[11] : "";
          const targetSummary = `AIHot \u5361\u518C\u300C${group}\u300D\u6536\u5F55\uFF1A${row.title}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55\uFF1B\u672C\u770B\u677F\u5DF2\u4E8E 2026-11-12 \u67E5\u5382\u5546\u5B98\u65B9\u9875\uFF0C\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\uFF0C\u4FDD\u6301\u672A\u6838\u5B9E\uFF08\u6838\u67E5\u7ED3\u8BBA\u89C1\u98CE\u9669\u63D0\u793A\uFF09\u3002${extra}`;
          const riskNeedsNote = !row.risk.includes("2026-11-12");
          if (riskNeedsNote || row.summary !== targetSummary) {
            await db.update(deals).set({
              risk: riskNeedsNote ? `${row.risk} ${notFoundNote}` : row.risk,
              summary: targetSummary,
              lastChecked: today
            }).where(eq(deals.id, row.id));
            updated += 1;
          }
        }
      }
      if (updated > 0) {
        await db.insert(checks2).values({
          dealSlug: null,
          sourceName: "\u9010\u6761\u6838\u5B9E \xB7 AIHot \u8865\u5F55\u5361",
          sourceUrl: AIHOT_SOURCE_URL,
          status: "\u53EF\u8FBE",
          note: `2026-11-12 \u9010\u6761\u6838\u5B9E\uFF1A\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5BF9 AIHot \u8865\u5F55\u5361\uFF0C\u672C\u6B21\u66F4\u65B0 ${updated} \u6761\uFF08\u6838\u5B9E\u901A\u8FC7\u8005\u6807\u5DF2\u6838\u5B9E\u5E76\u7EA0\u6B63\u5230\u671F/\u6761\u4EF6/\u5382\u5546\u53E3\u5F84\uFF1B\u5B98\u65B9\u53EA\u8BC1\u5B9E\u4E00\u90E8\u5206\u8005\u6807\u90E8\u5206\u6838\u5B9E\u2014\u2014\u7845\u57FA\u6D41\u52A8 \xA516\u3001StepAudio 3\u3001MiniMax Code \u6BCF\u65E5\u79EF\u5206\uFF1B\u67E5\u8FC7\u5B98\u65B9\u9875\u4F46\u5BF9\u4E0D\u4E0A\u8005\u4FDD\u6301\u672A\u6838\u5B9E\uFF0C\u6458\u8981\u4E0E\u98CE\u9669\u63D0\u793A\u540C\u6B65\u5199\u5165\u6838\u67E5\u7ED3\u8BBA\uFF09\u3002`
        });
        ctx.invalidateQueries();
      }
      const all = await db.select().from(deals);
      const verifiedTotal = all.filter((r) => r.verificationStatus === "\u5DF2\u6838\u5B9E").length;
      return { updated, verified_total: verifiedTotal, total: all.length };
    }
  }),
  recheckDeal: defineAction({
    description: "Rechecks a single deal card against its recorded source (one of the four specified sites) and its vendor official page. Always updates last_checked and logs the probe; updates last_verified to today only when the source content still matches \u2014 otherwise the previous last_verified time is preserved untouched.",
    request: object({ slug: string2().min(1) }),
    response: recheckResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const today = shanghaiToday();
      const rows = await db.select().from(deals).where(eq(deals.slug, args.slug));
      const row = rows[0];
      if (!row) {
        return {
          slug: args.slug,
          matched: false,
          preserved_last_verified: false,
          last_verified: null,
          last_checked: today,
          note: "\u672A\u627E\u5230\u8FD9\u5F20\u5361\uFF0C\u6570\u636E\u672A\u6539\u52A8\u3002"
        };
      }
      const [src, off] = await Promise.all([
        fetchText(row.sourceUrl),
        fetchText(row.officialUrl)
      ]);
      let matched;
      if (row.slug === "openrouter-crouton-alpha") {
        matched = off.ok && /stealth period has ended/i.test(off.text) && /Muse Ember/i.test(off.text);
      } else if (row.slug === "qiniu-conatus-free") {
        matched = src.ok && /conatus/i.test(src.text) && off.ok;
      } else if (row.slug === "zcode-new-user-trial") {
        matched = src.ok && /ZCode/.test(src.text) && /800/.test(src.text) && off.ok;
      } else if (row.slug === "xiaomi-mimo-tts-free") {
        const md = await fetchText("https://mimo.mi.com/static/docs/price/pay-as-you-go.md");
        const mimoFree = (t) => /mimo-v2\.5-tts/i.test(t) && /mimo-v2\.5-tts-voiceclone/i.test(t) && /mimo-v2\.5-tts-voicedesign/i.test(t) && /(\u9650\u65F6\u514D\u8D39|free for a limited time)/i.test(t);
        matched = src.ok && off.ok && md.ok && mimoFree(md.text);
      } else {
        matched = src.ok && off.ok;
      }
      const aihotUnverified = row.slug.startsWith("aihot-") && AIHOT_OFFICIAL_VERIFIED[row.slug] == null;
      if (aihotUnverified)
        matched = false;
      const note = aihotUnverified ? "\u590D\u67E5\u5B8C\u6210\uFF1A\u672C\u6761\u4E3A AIHot \u8865\u5F55\u5361\uFF0C\u76EE\u524D\u53EA\u6709 AIHot \u5355\u4E00\u6765\u6E90\uFF1B\u6765\u6E90\u9875\u5B58\u6D3B\u4E0D\u4F5C\u4E3A\u6838\u5B9E\u4F9D\u636E\uFF0C\u9700\u4EBA\u5DE5\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u9010\u6761\u6838\u5BF9\u540E\u624D\u80FD\u6807\u5DF2\u6838\u5B9E\u3002\u6700\u540E\u6838\u5B9E\u65F6\u95F4\u4FDD\u6301\u4E0D\u53D8\uFF08\u5C1A\u672A\u6838\u5B9E\uFF09\uFF0C\u4EC5\u66F4\u65B0\u6700\u8FD1\u590D\u67E5\u65F6\u95F4\u3002" : matched ? `\u590D\u67E5\u5B8C\u6210\uFF1A\u6765\u6E90\u300C${row.sourceName}\u300D\u4E0E\u5B98\u65B9\u9875\u5185\u5BB9\u4ECD\u5BF9\u5F97\u4E0A\uFF08\u989D\u5EA6\u3001\u6761\u4EF6\u3001\u72B6\u6001\u65E0\u53D8\u5316\uFF09\uFF0C\u6700\u540E\u6838\u5B9E\u65F6\u95F4\u66F4\u65B0\u4E3A ${today}\u3002` : `\u590D\u67E5\u5B8C\u6210\uFF1A\u6765\u6E90\u6216\u5B98\u65B9\u9875\u5185\u5BB9\u672A\u80FD\u5BF9\u4E0A\uFF08\u6765\u6E90 HTTP ${src.status || "\u7F51\u7EDC\u9519\u8BEF"} / \u5B98\u65B9\u9875 HTTP ${off.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838\uFF1B\u6700\u540E\u6838\u5B9E\u65F6\u95F4\u4FDD\u7559\u4E3A ${row.lastVerified ?? "\u5C1A\u672A\u6838\u5B9E"}\uFF0C\u672A\u8986\u76D6\u3002`;
      await db.insert(checks2).values({
        dealSlug: row.slug,
        sourceName: `\u5355\u5361\u590D\u67E5 \xB7 ${row.title}`,
        sourceUrl: row.sourceUrl,
        status: matched ? "\u53EF\u8FBE" : "\u9700\u4EBA\u5DE5\u590D\u6838",
        note
      });
      await db.update(deals).set({
        lastChecked: today,
        lastVerified: matched ? today : row.lastVerified
      }).where(eq(deals.id, row.id));
      ctx.invalidateQueries();
      return {
        slug: row.slug,
        matched,
        preserved_last_verified: !matched && row.lastVerified != null,
        last_verified: matched ? today : row.lastVerified,
        last_checked: today,
        note
      };
    }
  }),
  refreshDeals: defineAction({
    description: "Rechecks the four specified source sites and vendor official pages (including the OpenRouter Crouton stealth page and the Xiaomi MiMo official pricing page) for expiry/quota changes, updates last-checked/verified dates only when content still matches, and logs each probe result.",
    request: object({}),
    response: refreshResponse,
    async handler(ctx) {
      const db = ctx.db();
      const today = shanghaiToday();
      const probes = [];
      const [lanmao, jidan, qiniuOfficial, zcodeDocs, orStealth, aihot, baipiaoji, mimoPricing] = await Promise.all([
        fetchText("https://lanmao.ai/zh/offers.md"),
        fetchText("https://jidan.si/free/252-zcode-new-user-5day-trial-8m-tokens-daily"),
        fetchText("https://www.qiniu.com/ai/free-models/conatus-2026"),
        fetchText("https://zcode.z.ai/cn/docs/configuration"),
        fetchText("https://openrouter.ai/stealth/crouton-alpha:free"),
        fetchText("https://aihot.news/free-tokens"),
        fetchText("https://baipiaoji.com/limits.json"),
        fetchText("https://mimo.mi.com/static/docs/price/pay-as-you-go.md")
      ]);
      const lanmaoHasConatus = /conatus/i.test(lanmao.text);
      probes.push({
        source_name: "\u61D2\u732B AI",
        status: lanmao.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${lanmao.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: lanmao.ok ? lanmaoHasConatus ? "\u5168\u91CF\u8868\u4ECD\u542B\u4E03\u725B\u4E91 Conatus \u6761\u76EE" : "\u5168\u91CF\u8868\u53EF\u8FBE\uFF0C\u4F46\u672A\u518D\u68C0\u51FA Conatus \u6761\u76EE\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838" : "\u672C\u6B21\u672A\u80FD\u6293\u53D6\uFF0C\u672A\u66F4\u65B0\u6838\u5B9E\u65E5\u671F"
      });
      const jidanHasZcode = /ZCode/.test(jidan.text) && /800/.test(jidan.text);
      probes.push({
        source_name: "\u8D5B\u535A\u9E21\u86CB \xB7 ZCode \u6761\u76EE",
        status: jidan.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${jidan.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: jidan.ok ? jidanHasZcode ? "ZCode \u6BCF\u5929 800 \u4E07 Token \u4F53\u9A8C\u6761\u76EE\u4ECD\u5728" : "\u9875\u9762\u53EF\u8FBE\uFF0C\u4F46\u5173\u952E\u989D\u5EA6\u6570\u5B57\u672A\u518D\u68C0\u51FA\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838" : "\u672C\u6B21\u672A\u80FD\u6293\u53D6\uFF0C\u672A\u66F4\u65B0\u6838\u5B9E\u65E5\u671F"
      });
      probes.push({
        source_name: "\u4E03\u725B\u4E91\u5B98\u65B9\u6D3B\u52A8\u9875",
        status: qiniuOfficial.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${qiniuOfficial.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: qiniuOfficial.ok ? "Conatus \u6D3B\u52A8\u9875\u4ECD\u53EF\u6253\u5F00" : "\u6D3B\u52A8\u9875\u4E0D\u53EF\u8FBE\uFF0C\u53EF\u80FD\u5DF2\u4E0B\u7EBF\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838"
      });
      probes.push({
        source_name: "ZCode \u5B98\u65B9\u6587\u6863",
        status: zcodeDocs.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${zcodeDocs.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: zcodeDocs.ok ? "\u8FDE\u63A5\u6A21\u578B\u6587\u6863\u4ECD\u53EF\u6253\u5F00" : "\u5B98\u65B9\u6587\u6863\u4E0D\u53EF\u8FBE\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838"
      });
      const stealthEnded = /stealth period has ended/i.test(orStealth.text) && /Muse Ember/i.test(orStealth.text);
      probes.push({
        source_name: "OpenRouter \u5B98\u65B9\u9690\u8EAB\u9875 \xB7 Crouton",
        status: orStealth.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${orStealth.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: orStealth.ok ? stealthEnded ? "\u5B98\u65B9\u9875\u4ECD\u5199\u660E\u5DF2\u63ED\u6653\u4E3A Muse Ember \u65E9\u671F\u7248\u4E14\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F\uFF0CCrouton \u4FDD\u6301\u300C\u5DF2\u6838\u5B9E \xB7 \u5DF2\u7ED3\u675F\u300D" : "\u5B98\u65B9\u9690\u8EAB\u9875\u53EF\u8FBE\uFF0C\u4F46\u672A\u518D\u68C0\u51FA\u300C\u9690\u8EAB\u671F\u5DF2\u7ED3\u675F / Muse Ember\u300D\u5B57\u6837\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838" : "\u672C\u6B21\u672A\u80FD\u6293\u53D6\uFF0C\u672A\u66F4\u65B0\u6838\u5B9E\u65E5\u671F"
      });
      probes.push({
        source_name: "AIHot Token \u7F8A\u6BDB",
        status: aihot.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${aihot.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: aihot.ok ? /crouton/i.test(aihot.text) ? "\u9875\u9762\u51FA\u73B0 Crouton \u5B57\u6837\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838" : "\u9875\u9762\u53EF\u8FBE\uFF0C\u672A\u68C0\u51FA Crouton \u6761\u76EE" : "\u672C\u6B21\u672A\u80FD\u6293\u53D6\uFF08\u8BE5\u7AD9\u9700\u6D4F\u89C8\u5668 UA\uFF0C\u5DF2\u5E26 UA \u91CD\u8BD5\u4ECD\u5931\u8D25\uFF09"
      });
      const mimoTtsFree = /mimo-v2\.5-tts/i.test(mimoPricing.text) && /mimo-v2\.5-tts-voiceclone/i.test(mimoPricing.text) && /mimo-v2\.5-tts-voicedesign/i.test(mimoPricing.text) && /(\u9650\u65F6\u514D\u8D39|free for a limited time)/i.test(mimoPricing.text);
      probes.push({
        source_name: "\u5C0F\u7C73 MiMo \u5B98\u65B9\u5B9A\u4EF7\u9875",
        status: mimoPricing.ok ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${mimoPricing.status || "\u7F51\u7EDC\u9519\u8BEF"}\uFF09`,
        note: mimoPricing.ok ? mimoTtsFree ? "\u5B9A\u4EF7\u9875\u4ECD\u6807\u6CE8 TTS \u4E09\u6B3E\u6A21\u578B\uFF08mimo-v2.5-tts / voiceclone / voicedesign\uFF09\u9650\u65F6\u514D\u8D39" : "\u5B9A\u4EF7\u9875\u53EF\u8FBE\uFF0C\u4F46\u672A\u518D\u68C0\u51FA TTS \u4E09\u6B3E\u300C\u9650\u65F6\u514D\u8D39\u300D\u5B57\u6837\uFF0C\u514D\u8D39\u53EF\u80FD\u5DF2\u7ED3\u675F\uFF0C\u9700\u4EBA\u5DE5\u590D\u6838" : "\u672C\u6B21\u672A\u80FD\u6293\u53D6\uFF0C\u672A\u66F4\u65B0\u6838\u5B9E\u65E5\u671F"
      });
      let bpOk = baipiaoji.ok;
      let bpCount = 0;
      if (baipiaoji.ok) {
        try {
          const parsed = JSON.parse(baipiaoji.text);
          bpCount = parsed.count ?? 0;
        } catch {
          bpOk = false;
        }
      }
      probes.push({
        source_name: "\u767D\u5AD6\u8BA1 limits.json",
        status: bpOk ? "\u53EF\u8FBE" : `\u6293\u53D6\u5931\u8D25\uFF08HTTP ${baipiaoji.status || "\u89E3\u6790\u5931\u8D25"}\uFF09`,
        note: bpOk ? `\u5DF2\u6838\u5B9E\u989D\u5EA6\u5E93\u5171 ${bpCount} \u6761\uFF0COpenRouter \u901A\u7528\u514D\u8D39\u5C42\u6761\u76EE\u4ECD\u5728` : "\u672C\u6B21\u672A\u80FD\u6293\u53D6\uFF0C\u672A\u66F4\u65B0\u6838\u5B9E\u65E5\u671F"
      });
      for (const p of probes) {
        await db.insert(checks2).values({
          dealSlug: null,
          sourceName: p.source_name,
          sourceUrl: "",
          status: p.status,
          note: p.note
        });
      }
      const all = await db.select().from(deals);
      for (const row of all) {
        let verified = row.lastVerified;
        let status = row.verificationStatus;
        if (row.slug === "qiniu-conatus-free" && lanmao.ok && lanmaoHasConatus && qiniuOfficial.ok) {
          verified = today;
        }
        if (row.slug === "zcode-new-user-trial" && jidan.ok && jidanHasZcode && zcodeDocs.ok) {
          verified = today;
        }
        if (row.slug === "openrouter-crouton-alpha" && orStealth.ok && stealthEnded) {
          verified = today;
          status = "\u5DF2\u6838\u5B9E";
        }
        if (row.slug === "xiaomi-mimo-tts-free" && mimoPricing.ok && mimoTtsFree) {
          verified = today;
        }
        await db.update(deals).set({ lastChecked: today, lastVerified: verified, verificationStatus: status }).where(eq(deals.id, row.id));
      }
      ctx.invalidateQueries();
      return { checked_at: new Date().toISOString(), probes };
    }
  }),
  applyOfficialUpdates20261206: defineAction({
    description: "Applies the 2026-12-06 full official-page recheck corrections to the 42 verified/partially-verified cards: Qiniu Conatus expiry extended to 2026-12-31; OfficeAce free tier corrected to 50 points/day; ACE Music free tier corrected to 4 songs/day; MiniMax Code wording corrected to new users automatically receiving 400 points daily (still partially verified); Qoder daily credits annotated as Pro-trial/paid-personal only since 2026-11-19 10:00; Huawei Madao, AutoClaw, WorkBuddy Hy4 archived as ended; Ant Ling flash free period ended with current paid prices recorded; StepAudio 3 end date corrected to 2026-11-23 and archived; OpenCode title/quota rewritten (DeepSeek V4.1 Flash Free etc.; MiniMax is paid, LongCat-2.0 delisted 2026-11-22); Xiaomi MiMo TTS official link switched to the live official static pricing doc; validity periods recorded for Drex signup balance (3 months), Ant Ling \xA520 coupon (60 days) and Alibaba Bailian free quotas (90 days). All values come from the vendor official pages opened on 2026-12-06; nothing is invented. Idempotent; only touches the listed slugs and never overwrites other rows.",
    request: object({}),
    response: officialUpdateResponse,
    async handler(ctx) {
      const db = ctx.db();
      const VERIFIED_ON = "2026-12-06";
      const tupleBySlug = new Map(AIHOT_DEALS.map((t) => [t[0], t]));
      const PATCHES = {
        "qiniu-conatus-free": {
          expiresAt: "2026-12-31",
          expiryLabel: "2026-12-31 23:59 \u622A\u6B62\uFF08\u5B98\u65B9\u6D3B\u52A8\u9875\uFF1A\u6D3B\u52A8\u8FDB\u884C\u4E2D\uFF0C2026-10-24 \u81F3 2026-12-31 23:59\uFF09"
        },
        "aihot-officeace-daily": {
          title: "\u534E\u4E3A\u679C\u529E OfficeAce \u514D\u8D39\u7248\u6BCF\u65E5\u767B\u5F55\u9001 50 \u79EF\u5206",
          quotaHeadline: "\u6BCF\u5929 50 \u79EF\u5206",
          quota: "\u514D\u8D39\u7248\uFF08\u4E2A\u4EBA\u4F53\u9A8C\u7248 \xA50\uFF09\u6BCF\u65E5\u767B\u5F55\u8D60\u9001 50 \u79EF\u5206\uFF0C\u5F53\u65E5\u6709\u6548",
          syncAihotText: true
        },
        "aihot-ace-music-daily": {
          title: "ACE Music \u514D\u8D39\u6863\u6BCF\u5929\u53EF\u751F\u6210 4 \u9996\u6B4C",
          quotaHeadline: "\u6BCF\u5929 4 \u9996\u6B4C",
          quota: "\u514D\u8D39\u6863\u6BCF\u5929\u53EF\u751F\u6210 4 \u9996\u6B4C\uFF08\u6BCF\u6B21\u751F\u6210 2 \u9996\u3001\u8017 4 \u79EF\u5206\uFF09",
          syncAihotText: true
        },
        "aihot-minimax-code-daily": {
          title: "MiniMax Code \u65B0\u7528\u6237\u6BCF\u5929\u81EA\u52A8\u83B7 400 \u79EF\u5206",
          quota: "\u65B0\u7528\u6237\u6BCF\u5929\u81EA\u52A8\u83B7 400 \u79EF\u5206",
          expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u7528\u6237\u6BCF\u65E5\u81EA\u52A8\u53D1\u653E\uFF09",
          syncAihotText: true
        },
        "aihot-qoder-daily": {
          title: "Qoder \u6BCF\u5929 10 \u70B9\u9886 100 Credits\uFF08\u9650 Pro \u8BD5\u7528/\u4ED8\u8D39\u4E2A\u4EBA\u7248\uFF09",
          quota: "\u6BCF\u5929 10 \u70B9\u53EF\u9886 100 Credits\uFF08\u81EA 2026-11-19 10:00 \u8D77\u4EC5 Pro \u8BD5\u7528\u6216\u4ED8\u8D39\u4E2A\u4EBA\u7248\u7528\u6237\u53EF\u9886\uFF0C\u514D\u8D39\u7528\u6237\u4E0D\u53EF\u9886\uFF09",
          conditions: "\u6BCF\u5929 10 \u70B9\u8D77\u9886\u53D6 100 Credits\uFF0C\u4EC5\u4E2A\u4EBA\u7528\u6237\uFF08Teams/\u4F01\u4E1A\u7248\u9664\u5916\uFF09\uFF0C\u9700\u684C\u9762\u7AEF\u9886\u53D6\uFF0C\u6BCF\u4EFD\u6709\u6548\u671F 30 \u5929\uFF08Qoder \u5B98\u65B9\u6D3B\u52A8\u6587\u6863\uFF09\uFF1B\u81EA 2026-11-19 10:00 \u8D77\u4EC5 Pro \u8BD5\u7528\u6216\u4ED8\u8D39\u4E2A\u4EBA\u7248\u7528\u6237\u53EF\u9886\uFF0C\u514D\u8D39\u7528\u6237\u4E0D\u53EF\u9886\uFF082026-12-06 \u5B98\u65B9\u590D\u6838\u52A0\u6CE8\uFF09",
          syncAihotText: true
        },
        "aihot-huawei-madao-invite": {
          lifecycleStatus: "\u5DF2\u7ED3\u675F",
          syncAihotText: true
        },
        "aihot-autoclaw-double11": {
          lifecycleStatus: "\u5DF2\u7ED3\u675F",
          syncAihotText: true
        },
        "aihot-ling-flash-free": {
          title: "\u8682\u8681\u767E\u7075 Ling-3.2-flash \u9650\u65F6\u514D\u8D39\u8C03\u7528\uFF08\u5DF2\u7ED3\u675F\uFF0C\u73B0\u6536\u8D39\uFF09",
          quotaHeadline: "\u9650\u65F6\u514D\u8D39\u5DF2\u7ED3\u675F",
          quota: "\u9650\u65F6\u514D\u8D39\u5DF2\u7ED3\u675F\uFF08\u514D\u8D39\u671F\u7EA6 2026-11-05 \u81F3 11-19\uFF09\uFF1B\u73B0\u6309 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA\u6536\u8D39",
          conditions: "\u90E8\u5206\u6A21\u578B \xB7 \u9700\u7ED1\u5B9A\u652F\u4ED8\u5B9D \xB7 \u514D\u8D39\u671F\u5DF2\u7ED3\u675F\uFF0C\u73B0\u6309 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA\u6536\u8D39\uFF08\u5B98\u65B9\u73B0\u4EF7\uFF09",
          cost: "\u5DF2\u7ED3\u675F\u514D\u8D39\uFF1A\u73B0\u6309 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA\u6536\u8D39\uFF08\u8682\u8681\u767E\u7075\u5B98\u65B9\u73B0\u4EF7\uFF0C2026-12-06 \u590D\u6838\uFF09",
          expiresAt: "2026-11-19",
          expiryLabel: "\u514D\u8D39\u671F\u5DF2\u7ED3\u675F\uFF08\u7EA6 2026-11-05 \u81F3 11-19\uFF09\uFF1B\u73B0\u4EF7 \xA52.00/1M \u8F93\u5165\u3001\xA56.00/1M \u8F93\u51FA",
          lifecycleStatus: "\u5DF2\u7ED3\u675F",
          syncAihotText: true
        },
        "aihot-stepaudio3-free": {
          expiresAt: "2026-11-23",
          expiryLabel: "2026-11-23 12:00 \u7ED3\u675F\uFF08\u5B98\u65B9\u5B9A\u4EF7\u9875\u901A\u77E5\uFF0C2026-12-06 \u590D\u6838\u66F4\u6B63\uFF09",
          lifecycleStatus: "\u5DF2\u7ED3\u675F",
          syncAihotText: true
        },
        "aihot-workbuddy-hy4-free": {
          lifecycleStatus: "\u5DF2\u7ED3\u675F",
          syncAihotText: true
        },
        "aihot-opencode-free": {
          title: "OpenCode \u9650\u65F6\u514D\u8D39\u6A21\u578B\uFF08DeepSeek V4.1 Flash Free \u7B49\uFF09",
          quota: "\u9650\u65F6\u514D\u8D39\u6A21\u578B\u4E3A DeepSeek V4.1 Flash Free \u7B49\uFF08\u4EE5\u5B98\u65B9\u6A21\u578B\u9875\u4E3A\u51C6\uFF09\uFF1BMiniMax \u4E3A\u4ED8\u8D39\u6A21\u578B\uFF08M3 $0.30\u3001M2.7 $1.20\u3001M2.5 $0.06\uFF0C\u975E\u514D\u8D39\uFF09\uFF1BLongCat-2.0 \u5DF2\u4E8E 2026-11-22 \u4E0B\u7EBF",
          conditions: "\u90E8\u5206\u6A21\u578B \xB7 \u9650\u4EA7\u54C1\u5185\u4F7F\u7528 \xB7 \u90E8\u5206\u6570\u636E\u7528\u4E8E\u8BAD\u7EC3 \xB7 Beam \u9650\u6D77\u5916\uFF08MiniMax \u4E3A\u4ED8\u8D39\u6A21\u578B\u3001LongCat-2.0 \u5DF2\u4E0B\u7EBF\uFF0C\u89C1\u989D\u5EA6\u680F\uFF09",
          syncAihotText: true
        },
        "xiaomi-mimo-tts-free": {
          officialUrl: "https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go"
        },
        "aihot-drex-newuser": {
          expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u4E00\u6B21\u6027\uFF1B\u6CE8\u518C\u91D1\u81EA\u6CE8\u518C\u8D77 3 \u4E2A\u6708\u8FC7\u671F\uFF0C\u5B98\u65B9\u539F\u6587\uFF09",
          syncAihotText: true
        },
        "aihot-ling-newuser-20": {
          expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA/\u5347\u7EA7\u8D26\u6237\uFF1B20 \u5143\u5238\u81EA\u5230\u8D26\u8D77 60 \u5929\u5185\u6709\u6548\uFF0C\u5B98\u65B9\u539F\u6587\uFF09",
          syncAihotText: true
        },
        "aihot-bailian-newuser": {
          expiryLabel: "\u672A\u516C\u5E03\uFF08\u65B0\u4EBA\u989D\u5EA6\uFF1B\u5404\u6A21\u578B\u514D\u8D39\u989D\u5EA6\u6709\u6548\u671F 90 \u5929\uFF0C\u5B98\u65B9\u539F\u6587\uFF09",
          syncAihotText: true
        }
      };
      const rows = await db.select().from(deals);
      let updated = 0;
      for (const row of rows) {
        const patch = PATCHES[row.slug];
        if (!patch)
          continue;
        const { syncAihotText, ...fields } = patch;
        const set = { ...fields };
        if (syncAihotText) {
          const official = AIHOT_OFFICIAL_VERIFIED[row.slug];
          const tuple = tupleBySlug.get(row.slug);
          if (official && tuple) {
            const partial = AIHOT_PARTIAL_VERIFIED.has(row.slug);
            const targetStatus = partial ? "\u90E8\u5206\u6838\u5B9E" : "\u5DF2\u6838\u5B9E";
            const targetRisk = partial ? `\u90E8\u5206\u6838\u5B9E\uFF1A${official.note.replace(/^\u90E8\u5206\u6838\u5B9E\uFF1A/, "")}\u3002\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\u7684\u90E8\u5206\u4E0D\u8981\u5F53\u4F5C\u5DF2\u8BC1\u5B9E\uFF0C\u9886\u53D6\u524D\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u663E\u793A\u4E3A\u51C6\u3002` : `\u5DF2\u6838\u5B9E\uFF1A${official.note}\u3002\u5176\u4F59\u7EC6\u5219\uFF08\u9002\u7528\u6A21\u578B\u3001\u5546\u7528\u9650\u5236\u7B49\uFF09\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u8BF4\u660E\u4E3A\u51C6\u3002`;
            const targetTitle = fields.title ?? row.title;
            const targetSummary = partial ? `AIHot \u5361\u518C\u300C${tuple[1]}\u300D\u6536\u5F55\uFF1A${targetTitle}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55\uFF0C\u5E76\u5DF2\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u6838\u5BF9\uFF082026-11-12\uFF09\uFF1A\u6838\u5FC3\u989D\u5EA6\u83B7\u5B98\u65B9\u8BC1\u5B9E\uFF0C\u4F46\u4E2A\u522B\u7EC6\u8282\u5B98\u65B9\u672A\u9010\u4E00\u8F7D\u660E\uFF0C\u5C5E\u90E8\u5206\u6838\u5B9E\uFF08\u89C1\u98CE\u9669\u63D0\u793A\uFF09\u3002${tuple[11]}` : `AIHot \u5361\u518C\u300C${tuple[1]}\u300D\u6536\u5F55\uFF1A${targetTitle}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55\uFF0C\u5E76\u5DF2\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u9010\u6761\u6838\u5BF9\uFF082026-11-12\uFF09\u3002${tuple[11]}`;
            set.verificationStatus = targetStatus;
            set.officialUrl = official.officialUrl;
            set.risk = targetRisk;
            set.summary = targetSummary;
          }
        }
        const changed = Object.keys(set).some((k) => row[k] !== set[k]);
        const datesStale = row.lastVerified !== VERIFIED_ON || row.lastChecked !== VERIFIED_ON;
        if (changed || datesStale) {
          await db.update(deals).set({ ...set, lastVerified: VERIFIED_ON, lastChecked: VERIFIED_ON }).where(eq(deals.id, row.id));
          updated += 1;
        }
      }
      if (updated > 0) {
        await db.insert(checks2).values({
          dealSlug: null,
          sourceName: "\u5168\u91CF\u5B98\u65B9\u590D\u6838 \xB7 2026-12-06",
          sourceUrl: "",
          status: "\u53EF\u8FBE",
          note: `2026-12-06 \u9010\u4E00\u6253\u5F00\u5382\u5546\u5B98\u65B9\u9875\u590D\u6838 42 \u5F20\u5DF2\u6838\u5B9E/\u90E8\u5206\u6838\u5B9E\u5361\uFF0C\u672C\u6B21\u6309\u5B98\u65B9\u539F\u6587\u66F4\u65B0 ${updated} \u6761\uFF1A\u4E03\u725B\u4E91 Conatus \u5EF6\u671F\u81F3 2026-12-31 23:59\uFF1B\u534E\u4E3A\u679C\u529E\u514D\u8D39\u7248\u66F4\u6B63\u4E3A\u6BCF\u65E5 50 \u79EF\u5206\uFF1BACE Music \u514D\u8D39\u6863\u66F4\u6B63\u4E3A\u6BCF\u5929 4 \u9996\u6B4C\uFF1BMiniMax Code \u6539\u4E3A\u65B0\u7528\u6237\u6BCF\u5929\u81EA\u52A8\u83B7 400 \u79EF\u5206\uFF08\u4ECD\u90E8\u5206\u6838\u5B9E\uFF09\uFF1BQoder \u52A0\u6CE8 2026-11-19 \u8D77\u4EC5 Pro \u8BD5\u7528/\u4ED8\u8D39\u4E2A\u4EBA\u7248\u53EF\u9886\uFF1B\u534E\u4E3A\u7801\u9053\u3001AutoClaw\u3001Hy4\u3001StepAudio 3\uFF08\u5230\u671F\u66F4\u6B63\u4E3A 2026-11-23\uFF09\u3001\u8682\u8681\u767E\u7075 Ling-3.2-flash\uFF08\u73B0\u4EF7 \xA52.00/\xA56.00 \u6BCF 1M\uFF09\u5F52\u6863\u4E3A\u5DF2\u7ED3\u675F\uFF1BOpenCode \u91CD\u5199\u4E3A DeepSeek V4.1 Flash Free \u7B49\u9650\u65F6\u514D\u8D39\uFF08MiniMax \u6536\u8D39\u3001LongCat-2.0 \u5DF2\u4E0B\u7EBF\uFF09\uFF1B\u5C0F\u7C73 MiMo TTS \u5B98\u65B9\u5165\u53E3\u6362\u4E3A\u5B98\u65B9\u9759\u6001\u5B9A\u4EF7\u6587\u6863\uFF1BDrex \u6CE8\u518C\u91D1 3 \u4E2A\u6708\u3001\u767E\u7075 20 \u5143\u5238 60 \u5929\u3001\u767E\u70BC\u989D\u5EA6 90 \u5929\u6709\u6548\u671F\u5DF2\u8865\u8BB0\u3002\u5176\u4F59\u5DF2\u6838\u5B9E/\u90E8\u5206\u6838\u5B9E\u5361\u4E0E\u5B98\u65B9\u9875\u4E00\u81F4\uFF0C\u672A\u6539\u52A8\u3002`
        });
        ctx.invalidateQueries();
      }
      const total = await db.select({ id: deals.id }).from(deals);
      return { updated, total: total.length };
    }
  }),
  applyDoubaoPartial20261210: defineAction({
    description: "Marks the two Doubao (\u8C46\u5305) AIHot cards \u2014 daily check-in 200 credits (aihot-doubao-daily-checkin) and new-user 30-day free trial (aihot-doubao-newuser-30d) \u2014 as partially verified (\u90E8\u5206\u6838\u5B9E) with verification date 2026-12-10 and the official Doubao campaign rules document as the official entry. The rules document confirms the campaign framework (runs on both Doubao desktop editions, check-in/task progress shared, rewards not duplicated; daily check-in once per day refreshing next day; gifted credits valid 30 days from issue and consumed first), but the specific numbers (200/day, Monday doubling, cumulative bonuses, 8,800 total) appear only in IT\u4E4B\u5BB6's 2026-10-30 official campaign report and the GitHub awesome-free-token list, and the 30-day new-user trial is not mentioned in the rules document at all \u2014 hence partial, not full, verification; the layered basis and the 2026-11-12 doubao.com history note are written into each card's risk text. Expiry stays unpublished; quota, conditions, category and region are untouched. Idempotent; only touches the two listed slugs.",
    request: object({}),
    response: officialUpdateResponse,
    async handler(ctx) {
      const db = ctx.db();
      const VERIFIED_ON = "2026-12-10";
      const SLUGS = ["aihot-doubao-daily-checkin", "aihot-doubao-newuser-30d"];
      const tupleBySlug = new Map(AIHOT_DEALS.map((t) => [t[0], t]));
      const rows = await db.select().from(deals);
      let updated = 0;
      for (const row of rows) {
        if (!SLUGS.includes(row.slug))
          continue;
        const official = AIHOT_OFFICIAL_VERIFIED[row.slug];
        const tuple = tupleBySlug.get(row.slug);
        if (!official || !tuple)
          continue;
        const targetRisk = `\u90E8\u5206\u6838\u5B9E\uFF1A${official.note.replace(/^\u90E8\u5206\u6838\u5B9E\uFF1A/, "")}\u3002\u672A\u83B7\u5B98\u65B9\u786E\u8BA4\u7684\u90E8\u5206\u4E0D\u8981\u5F53\u4F5C\u5DF2\u8BC1\u5B9E\uFF0C\u9886\u53D6\u524D\u4EE5\u5B98\u65B9\u9875\u4E0E\u4EA7\u54C1\u5185\u663E\u793A\u4E3A\u51C6\u3002`;
        const targetSummary = `AIHot \u5361\u518C\u300C${tuple[1]}\u300D\u6536\u5F55\uFF1A${row.title}\u3002\u989D\u5EA6\u4E0E\u6761\u4EF6\u6309 AIHot \u5361\u9762\u539F\u6587\u8F6C\u5F55\uFF1B2026-12-10 \u6253\u5F00\u8C46\u5305\u5B98\u65B9\u6D3B\u52A8\u89C4\u5219\u6587\u6863\u6838\u5BF9\uFF1A\u6D3B\u52A8\u6846\u67B6\u83B7\u5B98\u65B9\u539F\u6587\u8BC1\u5B9E\uFF0C\u4F46\u5177\u4F53\u6570\u5B57\u4E0E\u65B0\u7528\u6237\u4F53\u9A8C\u53E3\u5F84\u672A\u5168\u83B7\u5B98\u65B9\u6587\u6863\u786E\u8BA4\uFF0C\u5C5E\u90E8\u5206\u6838\u5B9E\uFF08\u5206\u5C42\u4F9D\u636E\u89C1\u98CE\u9669\u63D0\u793A\uFF09\u3002${tuple[11]}`;
        const changed = row.verificationStatus !== "\u90E8\u5206\u6838\u5B9E" || row.officialUrl !== official.officialUrl || row.risk !== targetRisk || row.summary !== targetSummary;
        const datesStale = row.lastVerified !== VERIFIED_ON || row.lastChecked !== VERIFIED_ON;
        if (changed || datesStale) {
          await db.update(deals).set({
            verificationStatus: "\u90E8\u5206\u6838\u5B9E",
            officialUrl: official.officialUrl,
            risk: targetRisk,
            summary: targetSummary,
            lastVerified: VERIFIED_ON,
            lastChecked: VERIFIED_ON
          }).where(eq(deals.id, row.id));
          updated += 1;
        }
      }
      if (updated > 0) {
        await db.insert(checks2).values({
          dealSlug: null,
          sourceName: "\u8C46\u5305\u4E24\u5361\u6539\u5224\u90E8\u5206\u6838\u5B9E \xB7 2026-12-10",
          sourceUrl: "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html",
          status: "\u53EF\u8FBE",
          note: `2026-12-10 \u6253\u5F00\u8C46\u5305\u5B98\u65B9\u6D3B\u52A8\u89C4\u5219\u6587\u6863\u6838\u5BF9\uFF0C\u672C\u6B21\u5C06 ${updated} \u5F20\u8C46\u5305\u5361\u7531\u300C\u672A\u6838\u5B9E\u300D\u6539\u5224\u300C\u90E8\u5206\u6838\u5B9E\u300D\uFF08\u6838\u5B9E\u65E5\u671F 2026-12-10\uFF0C\u5B98\u65B9\u5165\u53E3\u6362\u4E3A\u8BE5\u89C4\u5219\u6587\u6863\uFF09\uFF1A\u6BCF\u65E5\u7B7E\u5230\u5361\u2014\u2014\u89C4\u5219\u6587\u6863\u539F\u6587\u786E\u8BA4\u6D3B\u52A8\u5728\u8C46\u5305\u7535\u8111\u7248\u4E0E\u8C46\u5305\u5DE5\u4F5C\u7535\u8111\u7248\uFF08PC \u53CC\u7AEF\uFF09\u5F00\u5C55\u3001\u53CC\u7AEF\u7B7E\u5230\u4E0E\u4EFB\u52A1\u8FDB\u5EA6\u6253\u901A\u3001\u5956\u52B1\u4E0D\u91CD\u590D\u53D1\u653E\u3001\u6BCF\u65E5\u7B7E\u5230\u6BCF\u5929\u53EF\u9886 1 \u6B21\u6B21\u65E5\u5237\u65B0\u3001\u8D60\u9001\u989D\u5EA6\u81EA\u53D1\u653E\u8D77 30 \u5929\u6709\u6548\u4E14\u4F18\u5148\u6D88\u8017\uFF1B\u4F46 200 \u989D\u5EA6/\u5929\u3001\u5468\u4E00\u7FFB\u500D\u3001\u7D2F\u8BA1 500/2000/5000 \u53E6\u9001 200/500/1300\u300130 \u5929\u5408\u8BA1 8800 \u7B49\u6570\u5B57\u89C4\u5219\u6587\u6863\u672A\u5370\uFF0C\u7CFB IT\u4E4B\u5BB6 2026-10-30 \u5B98\u65B9\u6D3B\u52A8\u62A5\u9053\u4E0E GitHub awesome-free-token \u6E05\u5355\u591A\u65B9\u4E00\u81F4\u53E3\u5F84\uFF0C\u672A\u83B7\u5B98\u65B9\u6587\u6863\u786E\u8BA4\uFF0C\u6545\u53EA\u6807\u90E8\u5206\u6838\u5B9E\uFF0C\u5230\u671F\u4ECD\u672A\u516C\u5E03\uFF08\u5F00\u59CB\u4E0E\u7ED3\u675F\u65F6\u95F4\u4EE5\u6D3B\u52A8\u9875\u9762\u5C55\u793A\u4E3A\u51C6\uFF09\u3002\u65B0\u7528\u6237 30 \u5929\u4F53\u9A8C\u5361\u2014\u2014\u4F9D\u636E\u540C\u4E3A IT\u4E4B\u5BB6\u62A5\u9053\u4E0E GitHub \u6E05\u5355\uFF08\u9996\u6B21\u767B\u5F55\u53CC\u7AEF\u4EFB\u4E00\u7684\u65B0\u7528\u6237\u53EF\u9886 30 \u5929\u514D\u8D39\u4F53\u9A8C\uFF0C\u8986\u76D6\u9664\u751F\u89C6\u9891\u3001Pro \u6A21\u578B\u4EE5\u5916\u7684\u80FD\u529B\uFF0C\u9886\u53D6\u540E 30 \u5929\u6709\u6548\uFF09\uFF0C\u89C4\u5219\u6587\u6863\u672C\u8EAB\u672A\u63D0\u53CA\u8BE5\u4F53\u9A8C\uFF0C\u540C\u6837\u53EA\u6807\u90E8\u5206\u6838\u5B9E\uFF0C\u5230\u671F\u672A\u516C\u5E03\u3002\u4E24\u5361\u98CE\u9669\u63D0\u793A\u5747\u4FDD\u7559 2026-11-12 \u67E5 doubao.com \u65E0\u516C\u5F00\u9875\u9762\u7684\u65E7\u6CE8\u4F5C\u4E3A\u5386\u53F2\uFF1B\u989D\u5EA6\u3001\u6761\u4EF6\u3001\u5206\u7C7B\u3001\u5730\u533A\u672A\u6539\u52A8\u3002`
        });
        ctx.invalidateQueries();
      }
      const total = await db.select({ id: deals.id }).from(deals);
      return { updated, total: total.length };
    }
  }),
  verifyGpuCards20261211: defineAction({
    description: "Marks the two free-GPU sweep stubs \u2014 Baidu PaddlePaddle AI Studio daily free GPU (sweep-lanmao-baidu-aistudio-daily-gpu) and Kaggle Notebooks free GPU/TPU (sweep-lanmao-kaggle-notebooks-free-gpu) \u2014 as verified (\u5DF2\u6838\u5B9E) with verification date 2026-12-11, filling in vendor, category (\u514D\u8D39\u7B97\u529B), quota, conditions, region, cost, summary, risk and the official entry URL from the verification basis the user supplied: Lanmao's 2026-12-03 check against PaddlePaddle's official \u7B97\u529B\u5361 help doc (8 points/day, 1 point = 2h V100 16GB or 1h V100 32GB, \u224816h V100 16GB/day, beginner tasks +100 points valid 90 days, mainland phone + real-name required), and Kaggle's official docs (\u224830h GPU/week T4 x2, \u224820h TPU, 12h max session / 9h TPU, phone verification only, no credit card, possible queues). Both rechecked 2026-12-11 with source and official pages still matching. Expiry stays unpublished for both. Idempotent; only touches the two listed slugs.",
    request: object({}),
    response: officialUpdateResponse,
    async handler(ctx) {
      const db = ctx.db();
      const VERIFIED_ON = "2026-12-11";
      const TARGETS = [
        {
          slug: "sweep-lanmao-baidu-aistudio-daily-gpu",
          fields: {
            vendor: "\u767E\u5EA6\u98DE\u6868 AI Studio",
            category: "\u514D\u8D39\u7B97\u529B",
            quotaHeadline: "\u6BCF\u5929 8 \u7B97\u529B\u70B9 \u2248 16 \u5C0F\u65F6 V100 16GB",
            quota: "\u6BCF\u5929\u8FD0\u884C\u9879\u76EE\u9001 8 \u7B97\u529B\u70B9\uFF0C1 \u70B9 = 2 \u5C0F\u65F6 V100 16GB\uFF08\u6216 1 \u5C0F\u65F6 V100 32GB\uFF09\uFF0C\u7EA6\u5408\u6BCF\u5929 16 \u5C0F\u65F6 V100 16GB\uFF1B\u65B0\u624B\u4EFB\u52A1\u53E6\u9001 100 \u70B9\uFF0890 \u5929\u6709\u6548\uFF09",
            conditions: "\u9700\u5927\u9646\u624B\u673A\u53F7\u6CE8\u518C\u5E76\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\uFF1B\u6BCF\u5929\u8FD0\u884C\u9879\u76EE\uFF08\u70B9\u300C\u542F\u52A8\u73AF\u5883\u300D\uFF09\u53D1\u653E\u5F53\u65E5\u7B97\u529B\u70B9\uFF0C\u6309\u5206\u949F\u8BA1\u8D39\u3001\u6BCF 6 \u5206\u949F\u6C47\u603B\u4E00\u6B21",
            region: "\u56FD\u5185\uFF08\u4E2D\u56FD\u5927\u9646\uFF09",
            cost: "\u514D\u8D39\uFF08\u6BCF\u65E5\u8D60\u9001\u7684\u7B97\u529B\u70B9\u5185\u4F7F\u7528\u4E0D\u53E6\u6536\u8D39\uFF09",
            summary: "\u98DE\u6868 AI Studio \u7684\u514D\u8D39 GPU \u7B97\u529B\uFF1A\u6BCF\u5929\u8FD0\u884C\u9879\u76EE\u9001 8 \u7B97\u529B\u70B9\uFF0C1 \u70B9\u53EF\u6362 2 \u5C0F\u65F6 V100 16GB\uFF08\u6216 1 \u5C0F\u65F6 V100 32GB\uFF09\uFF0C\u7EA6\u5408\u6BCF\u5929 16 \u5C0F\u65F6 V100 16GB\uFF1B\u5B8C\u6210\u65B0\u624B\u4EFB\u52A1\u53E6\u9001 100 \u70B9\uFF0890 \u5929\u6709\u6548\uFF09\u3002Notebook \u5F0F\u4E91\u7AEF GPU\uFF0C\u9002\u5408\u5B66\u4E60\u4E0E\u8BAD\u7EC3\u5C0F\u6A21\u578B\u3002\u6838\u5B9E\u4F9D\u636E\uFF1A\u61D2\u732B AI \u4E8E 2026-12-03 \u5BF9\u7167\u98DE\u6868\u5B98\u65B9\u5E2E\u52A9\u6587\u6863\u300C\u7B97\u529B\u5361\u300D\u539F\u6587\u6838\u5BF9\uFF0C2026-12-11 \u590D\u67E5\u6765\u6E90\u9875\u4E0E\u5B98\u65B9\u6587\u6863\u5185\u5BB9\u4ECD\u5BF9\u5F97\u4E0A\u3002",
            risk: "\u5DF2\u6838\u5B9E\uFF1A\u61D2\u732B AI 2026-12-03 \u6838\u5BF9\u98DE\u6868\u5B98\u65B9\u5E2E\u52A9\u6587\u6863\u300C\u7B97\u529B\u5361\u300D\u539F\u6587\uFF08https://ai.baidu.com/ai-doc/AISTUDIO/nk39v9kec \uFF09\u2014\u2014\u6BCF\u5929\u8FD0\u884C\u9879\u76EE\u9001 8 \u70B9\u30011 \u70B9 = 2 \u5C0F\u65F6 V100 16GB \u6216 1 \u5C0F\u65F6 V100 32GB\u3001\u65B0\u624B\u4EFB\u52A1\u53E6\u9001 100 \u70B9\uFF1B2026-12-11 \u590D\u67E5\u6765\u6E90\u9875\u4E0E\u5B98\u65B9\u6587\u6863\u4ECD\u5BF9\u5F97\u4E0A\u3002\u6CE8\u610F\uFF1A\u5B98\u65B9\u6587\u6863\u672A\u6CE8\u660E\u6BCF\u65E5\u8D60\u9001\u7684\u6301\u7EED\u671F\u9650\uFF0C\u5B9E\u9645\u53EF\u9886\u989D\u5EA6\u4EE5\u4E2A\u4EBA\u4E2D\u5FC3\u300C\u7B97\u529B\u5361\u7BA1\u7406\u300D\u663E\u793A\u4E3A\u51C6\uFF1B\u5E73\u53F0\u53E6\u6709 A100 \u4E0E\u56FD\u4EA7 DCU \u8D44\u6E90\uFF0C\u5B9E\u9645\u53EF\u9009\u73AF\u5883\u4EE5\u542F\u52A8\u73AF\u5883\u9875\u4E3A\u51C6\u3002",
            officialUrl: "https://aistudio.baidu.com/",
            expiresAt: null,
            expiryLabel: "\u672A\u516C\u5E03\uFF08\u5B98\u65B9\u6587\u6863\u672A\u6CE8\u660E\u6BCF\u65E5\u8D60\u9001\u7684\u6301\u7EED\u671F\u9650\uFF09",
            verificationStatus: "\u5DF2\u6838\u5B9E",
            lastVerified: VERIFIED_ON,
            lastChecked: VERIFIED_ON
          }
        },
        {
          slug: "sweep-lanmao-kaggle-notebooks-free-gpu",
          fields: {
            vendor: "Kaggle\uFF08Google\uFF09",
            category: "\u514D\u8D39\u7B97\u529B",
            quotaHeadline: "\u6BCF\u5468\u7EA6 30 \u5C0F\u65F6\u514D\u8D39 GPU\uFF08T4 x2\uFF09",
            quota: "\u6BCF\u5468\u7EA6 30 \u5C0F\u65F6\u514D\u8D39 GPU\uFF08T4 x2\uFF0C\u4E24\u5757 T4 \u5404 16GB\uFF09\uFF0C\u53E6\u6709\u7EA6 20 \u5C0F\u65F6 TPU\uFF1B\u5355\u6B21\u4F1A\u8BDD\u6700\u957F 12 \u5C0F\u65F6\uFF08TPU 9 \u5C0F\u65F6\uFF09",
            conditions: "\u6CE8\u518C Kaggle \u8D26\u53F7\u5E76\u5B8C\u6210\u624B\u673A\u9A8C\u8BC1\u5373\u53EF\u4F7F\u7528\uFF0C\u65E0\u9700\u4FE1\u7528\u5361\uFF1B\u514D\u8D39\u989D\u5EA6\u6309\u5468\u5237\u65B0\uFF0C\u5FD9\u65F6\u53EF\u80FD\u6392\u961F\u7B49\u5F85\u8D44\u6E90",
            region: "\u6D77\u5916\uFF08\u5168\u7403\uFF09",
            cost: "\u514D\u8D39\uFF08\u6BCF\u5468\u514D\u8D39\u989D\u5EA6\u5185\u4E0D\u6536\u8D39\uFF0C\u65E0\u9700\u7ED1\u5361\uFF09",
            summary: "Kaggle Notebooks \u7684\u514D\u8D39\u52A0\u901F\u5668\u989D\u5EA6\uFF1A\u6BCF\u5468\u7EA6 30 \u5C0F\u65F6 GPU\uFF08T4 x2\uFF0C\u4E24\u5757 T4 \u5404 16GB\uFF09\u4E0E\u7EA6 20 \u5C0F\u65F6 TPU\uFF0C\u5355\u6B21\u4F1A\u8BDD\u6700\u957F 12 \u5C0F\u65F6\uFF08TPU 9 \u5C0F\u65F6\uFF09\uFF1B\u624B\u673A\u9A8C\u8BC1\u5373\u53EF\u3001\u65E0\u9700\u4FE1\u7528\u5361\uFF0C\u5FD9\u65F6\u53EF\u80FD\u6392\u961F\u3002\u6838\u5B9E\u4F9D\u636E\uFF1AKaggle \u5B98\u65B9\u6587\u6863\uFF08Notebooks \u6587\u6863\u4E0E Efficient GPU Usage \u6587\u6863\uFF09\uFF0C2026-12-11 \u590D\u67E5\u4E0E\u5B98\u65B9\u9875\u5185\u5BB9\u4ECD\u5BF9\u5F97\u4E0A\u3002",
            risk: "\u5DF2\u6838\u5B9E\uFF1AKaggle \u5B98\u65B9\u6587\u6863\u8F7D\u660E\u514D\u8D39 GPU/TPU \u7684\u5468\u989D\u5EA6\u4E0E\u5355\u6B21\u65F6\u957F\u4E0A\u9650\uFF08GPU \u6BCF\u5468\u7EA6 30 \u5C0F\u65F6\u3001TPU \u7EA6 20 \u5C0F\u65F6\u3001\u5355\u6B21\u6700\u957F 12 \u5C0F\u65F6 / TPU 9 \u5C0F\u65F6\uFF09\uFF0C\u624B\u673A\u9A8C\u8BC1\u5373\u53EF\u3001\u65E0\u9700\u4FE1\u7528\u5361\uFF1B2026-12-11 \u590D\u67E5\u5B98\u65B9\u6587\u6863\u5185\u5BB9\u4ECD\u5BF9\u5F97\u4E0A\u3002\u6CE8\u610F\uFF1A\u514D\u8D39\u8D44\u6E90\u4E3A\u5171\u4EAB\u6C60\uFF0C\u5FD9\u65F6\u53EF\u80FD\u6392\u961F\u6216\u4E34\u65F6\u8C03\u6574\uFF0C\u5B9E\u9645\u53EF\u7528\u65F6\u957F\u4EE5 Kaggle \u4EA7\u54C1\u5185\u663E\u793A\u4E3A\u51C6\u3002",
            officialUrl: "https://www.kaggle.com/docs/notebooks",
            expiresAt: null,
            expiryLabel: "\u672A\u516C\u5E03\uFF08\u957F\u671F\u514D\u8D39\u989D\u5EA6\u3001\u6309\u5468\u5237\u65B0\uFF0C\u5B98\u65B9\u672A\u516C\u5E03\u7ED3\u675F\u65E5\u671F\uFF09",
            verificationStatus: "\u5DF2\u6838\u5B9E",
            lastVerified: VERIFIED_ON,
            lastChecked: VERIFIED_ON
          }
        }
      ];
      const rows = await db.select().from(deals);
      let updated = 0;
      for (const t of TARGETS) {
        const row = rows.find((r) => r.slug === t.slug);
        if (!row)
          continue;
        const f = t.fields;
        const changed = row.vendor !== f.vendor || row.category !== f.category || row.quotaHeadline !== f.quotaHeadline || row.quota !== f.quota || row.conditions !== f.conditions || row.region !== f.region || row.cost !== f.cost || row.summary !== f.summary || row.risk !== f.risk || row.officialUrl !== f.officialUrl || row.expiresAt !== f.expiresAt || row.expiryLabel !== f.expiryLabel || row.verificationStatus !== f.verificationStatus || row.lastVerified !== f.lastVerified || row.lastChecked !== f.lastChecked;
        if (changed) {
          await db.update(deals).set(f).where(eq(deals.id, row.id));
          updated += 1;
        }
      }
      if (updated > 0) {
        await db.insert(checks2).values({
          dealSlug: null,
          sourceName: "\u98DE\u6868 AI Studio \u4E0E Kaggle \u4E24\u5361\u6807\u5DF2\u6838\u5B9E \xB7 2026-12-11",
          sourceUrl: "https://lanmao.ai/zh/o/baidu-aistudio-daily-gpu/",
          status: "\u53EF\u8FBE",
          note: `2026-12-11 \u5C06 ${updated} \u5F20\u514D\u8D39\u7B97\u529B\u5361\u7531\u300C\u672A\u6838\u5B9E\u300D\u5B58\u6839\u6539\u5224\u300C\u5DF2\u6838\u5B9E\u300D\uFF08\u6838\u5B9E\u65E5\u671F 2026-12-11\uFF09\uFF0C\u5E76\u8865\u5168\u989D\u5EA6\u3001\u6761\u4EF6\u3001\u5730\u533A\u4E0E\u5B98\u65B9\u5165\u53E3\uFF1A\u2460\u767E\u5EA6\u98DE\u6868 AI Studio \u6BCF\u65E5\u514D\u8D39 GPU \u7B97\u529B\u2014\u2014\u6BCF\u5929\u8FD0\u884C\u9879\u76EE\u9001 8 \u7B97\u529B\u70B9\uFF0C1 \u70B9 = 2 \u5C0F\u65F6 V100 16GB\uFF08\u6216 1 \u5C0F\u65F6 V100 32GB\uFF09\uFF0C\u7EA6\u5408\u6BCF\u5929 16 \u5C0F\u65F6 V100 16GB\uFF0C\u65B0\u624B\u4EFB\u52A1\u53E6\u9001 100 \u70B9\uFF0890 \u5929\u6709\u6548\uFF09\uFF0C\u9700\u5927\u9646\u624B\u673A\u53F7\u4E0E\u5B9E\u540D\u8BA4\u8BC1\uFF1B\u4F9D\u636E\u61D2\u732B AI 2026-12-03 \u5BF9\u7167\u98DE\u6868\u5B98\u65B9\u5E2E\u52A9\u6587\u6863\u300C\u7B97\u529B\u5361\u300D\u539F\u6587\u7684\u6838\u5BF9\uFF0C\u4ECA\u65E5\u590D\u67E5\u6765\u6E90\u9875\uFF08https://lanmao.ai/zh/o/baidu-aistudio-daily-gpu/ \uFF09\u4E0E\u5B98\u65B9\u6587\u6863\u4ECD\u5BF9\u5F97\u4E0A\uFF0C\u5B98\u65B9\u5165\u53E3 https://aistudio.baidu.com/ \u3002\u2461Kaggle Notebooks\u2014\u2014\u6BCF\u5468\u7EA6 30 \u5C0F\u65F6\u514D\u8D39 GPU\uFF08T4 x2\uFF0C\u5404 16GB\uFF09\u3001\u7EA6 20 \u5C0F\u65F6 TPU\uFF0C\u5355\u6B21\u6700\u957F 12 \u5C0F\u65F6\uFF08TPU 9 \u5C0F\u65F6\uFF09\uFF0C\u624B\u673A\u9A8C\u8BC1\u5373\u53EF\u3001\u65E0\u9700\u4FE1\u7528\u5361\u3001\u5FD9\u65F6\u53EF\u80FD\u6392\u961F\uFF1B\u4F9D\u636E Kaggle \u5B98\u65B9\u6587\u6863 https://www.kaggle.com/docs/notebooks \u4E0E https://www.kaggle.com/docs/efficient-gpu-usage \uFF0C\u4ECA\u65E5\u590D\u67E5\u4ECD\u5BF9\u5F97\u4E0A\u3002\u4E24\u5361\u5230\u671F\u5747\u4E3A\u672A\u516C\u5E03\uFF08\u5B98\u65B9\u672A\u516C\u5E03\u7ED3\u675F\u65E5\u671F\uFF09\uFF0C\u5176\u4F59\u5361\u7247\u672A\u6539\u52A8\u3002`
        });
        ctx.invalidateQueries();
      }
      const total = await db.select({ id: deals.id }).from(deals);
      return { updated, total: total.length };
    }
  }),
  listChecks: defineAction({
    description: "Lists the most recent recheck log entries, newest first.",
    request: object({ limit: number2().int().positive().max(50).default(14) }),
    response: object({
      checks: array(object({
        id: number2(),
        source_name: string2(),
        status: string2(),
        note: string2(),
        checked_at: string2()
      }))
    }),
    async handler(ctx, args) {
      const db = ctx.db();
      const rows = await db.select().from(checks2).orderBy(desc(checks2.id)).limit(args.limit);
      return {
        checks: rows.map((r) => ({
          id: r.id,
          source_name: r.sourceName,
          status: r.status,
          note: r.note,
          checked_at: r.checkedAt.toISOString()
        }))
      };
    }
  })
};
export {
  Actions
};
