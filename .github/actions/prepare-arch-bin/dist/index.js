var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// node_modules/effect/dist/PathFilter.js
var exports_PathFilter = {};
__export(exports_PathFilter, {
  concat: () => concat,
  empty: () => empty7,
  exclude: () => exclude,
  excludes: () => excludes,
  fromInput: () => fromInput3,
  include: () => include,
  isPathFilter: () => isPathFilter,
  make: () => make20,
  match: () => match6,
  restrict: () => restrict,
  select: () => select
});

// node_modules/effect/dist/Pipeable.js
var pipeArguments = (self, args) => {
  let ret = self;
  for (let i = 0;i < args.length; i++)
    ret = args[i](ret);
  return ret;
};
var Prototype = {
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var Class = /* @__PURE__ */ function() {
  function PipeableBase() {}
  PipeableBase.prototype = Prototype;
  return PipeableBase;
}();

// node_modules/effect/dist/Function.js
var dual = function(arity, body) {
  switch (arity) {
    case 0:
    case 1:
      throw new RangeError(`Invalid arity ${arity}`);
    case 2:
      return function(a, b) {
        if (arguments.length >= 2) {
          return body(a, b);
        }
        return function(self) {
          return body(self, a);
        };
      };
    case 3:
      return function(a, b, c) {
        if (arguments.length >= 3) {
          return body(a, b, c);
        }
        return function(self) {
          return body(self, a, b);
        };
      };
  }
  return function() {
    if (typeof arity === "function" ? arity(arguments) : arguments.length >= arity) {
      return body.apply(this, arguments);
    }
    const args = Array.prototype.slice.call(arguments);
    return (self) => body(self, ...args);
  };
};
var identity = (a) => a;
var constant = (value) => () => value;
var constTrue = /* @__PURE__ */ constant(true);
var constFalse = /* @__PURE__ */ constant(false);
var constNull = /* @__PURE__ */ constant(null);
var constUndefined = /* @__PURE__ */ constant(undefined);
var constVoid = constUndefined;
function pipe(a, ...args) {
  return pipeArguments(a, args);
}
function memoize(f) {
  const cache = new WeakMap;
  return (a) => {
    const cached = cache.get(a);
    if (cached !== undefined)
      return cached;
    const result = f(a);
    cache.set(a, result);
    return result;
  };
}
function memoizeIdempotent(f) {
  const cache = new WeakMap;
  return (a) => {
    const cached = cache.get(a);
    if (cached !== undefined)
      return cached;
    const result = f(a);
    cache.set(a, result);
    if (result !== a) {
      cache.set(result, result);
    }
    return result;
  };
}

// node_modules/effect/dist/internal/equal.js
var errorSiteKeys = ["line", "column", "sourceURL", "originalLine", "originalColumn"];
var ownKeys = (obj) => {
  const names = Object.getOwnPropertyNames(obj);
  const syms = Object.getOwnPropertySymbols(obj);
  return syms.length > 0 ? [...names, ...syms] : names;
};
var getAllObjectKeys = (obj) => {
  const own = ownKeys(obj);
  const proto = Object.getPrototypeOf(obj);
  if (proto === Object.prototype || proto === null)
    return own;
  const keys = new Set(own);
  if (obj instanceof Error) {
    keys.delete("stack");
    for (const key of errorSiteKeys) {
      if (!Object.prototype.propertyIsEnumerable.call(obj, key))
        keys.delete(key);
    }
  }
  let current = proto;
  while (current !== null && current !== Object.prototype) {
    for (const key of ownKeys(current))
      keys.add(key);
    current = Object.getPrototypeOf(current);
  }
  if (typeof obj.constructor === "function" && proto === obj.constructor.prototype) {
    keys.delete("constructor");
  }
  return keys;
};
var byReferenceInstances = /* @__PURE__ */ new WeakSet;
var isDomReference = (u) => {
  for (let p = Object.getPrototypeOf(u);p !== null; p = Object.getPrototypeOf(p)) {
    if (Object.hasOwn(p, "DOCUMENT_NODE") && Object.hasOwn(p, "nodeType") || Object.getOwnPropertyDescriptor(p, Symbol.toStringTag)?.value === "AbstractRange" || Object.hasOwn(p, "compareBoundaryPoints") && Object.hasOwn(p, "startOffset"))
      return true;
  }
  return false;
};
var objectKind = (u) => Array.isArray(u) ? 5 : ArrayBuffer.isView(u) ? u instanceof DataView ? 7 : 6 : Object.getPrototypeOf(u) === Object.prototype ? 0 : u instanceof Date ? 1 : u instanceof RegExp ? 2 : u instanceof Map ? 3 : u instanceof Set ? 4 : u instanceof ArrayBuffer ? 8 : typeof SharedArrayBuffer !== "undefined" && u instanceof SharedArrayBuffer ? 9 : 0;
var toBytes = (u, kind) => {
  try {
    return kind === 7 ? new Uint8Array(u.buffer, u.byteOffset, u.byteLength) : new Uint8Array(u);
  } catch {
    return;
  }
};
var backEdges = 0;
var addBackEdge = () => {
  backEdges++;
};
var hashCache = /* @__PURE__ */ new WeakMap;
var mix = (h) => {
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  return h ^ h >>> 16;
};
var combine = (self, b) => mix(Math.imul(self, 2654435761) + Math.imul(b, 2246822507));

// node_modules/effect/dist/internal/predicate.js
var hasProperty = (self, property) => (typeof self === "object" && self !== null || typeof self === "function") && (property in self);

// node_modules/effect/dist/Hash.js
var symbol = "~effect/Hash";
var hash = (self) => {
  switch (typeof self) {
    case "number":
      return number(self);
    case "bigint":
      return string(self.toString(10));
    case "string":
      return string(self);
    case "function":
    case "object": {
      if (self === null) {
        break;
      }
      const kind = objectKind(self);
      if (kind === 1) {
        if (Number.isNaN(self.getTime())) {
          return string("Invalid Date");
        }
        return string(self.toISOString());
      } else if (kind === 2) {
        return string(self.toString());
      } else {
        if (byReferenceInstances.has(self)) {
          return random(self);
        }
        const cached = hashCache.get(self);
        if (cached !== undefined) {
          return cached;
        }
        if (visitedObjects.has(self)) {
          addBackEdge();
          return string("[Circular]");
        }
        visitedObjects.add(self);
        const seen = backEdges;
        let h;
        try {
          if (isHash(self)) {
            h = self[symbol]();
          } else if (typeof self === "function") {
            h = random(self);
          } else if (kind >= 7) {
            const bytes = toBytes(self, kind);
            h = bytes === undefined ? random(self) : hashIndexed(bytes);
          } else if (kind >= 5) {
            h = hashIndexed(self);
          } else if (kind === 3) {
            h = hashUnordered(mapSeed, self, hashMapEntry);
          } else if (kind === 4) {
            h = hashUnordered(setSeed, self, hashSetElement);
          } else {
            h = isDomReference(self) ? random(self) : structure(self);
          }
        } finally {
          visitedObjects.delete(self);
        }
        if (seen === backEdges) {
          hashCache.set(self, h);
        }
        return h;
      }
    }
  }
  return optimize(mix(string(String(self))));
};
var random = (self) => {
  let h = randomHashCache.get(self);
  if (h === undefined) {
    randomHashCache.set(self, h = optimize(Math.random() * 4294967296 | 0));
  }
  return h;
};
var combine2 = /* @__PURE__ */ dual(2, combine);
var optimize = (n) => n & 3221225471 | n >>> 1 & 1073741824;
var isHash = (u) => hasProperty(u, symbol) && typeof u[symbol] === "function";
var float64 = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
var number = (n) => {
  const h = n | 0;
  if (h === n) {
    return optimize(h);
  }
  float64.setFloat64(0, n !== n ? NaN : n);
  return optimize(combine(float64.getInt32(0), float64.getInt32(4)));
};
var string = (str) => {
  let h = 5381, i = str.length;
  while (i) {
    h = h * 33 ^ str.charCodeAt(--i);
  }
  return optimize(h);
};
var structureKeys = (o, keys) => hashUnordered(12289, keys, (key) => combine(hash(key), hash(o[key])));
var structure = (o) => structureKeys(o, getAllObjectKeys(o));
var hashUnordered = (seed, iter, f) => {
  let h = seed;
  for (const element of iter) {
    h ^= f(element);
  }
  return optimize(h);
};
var array = (arr) => {
  let h = 6151;
  for (const element of arr) {
    h = combine(h, hash(element));
  }
  return optimize(h);
};
var hashIndexed = (arr) => {
  let h = 6151;
  for (let i = 0;i < arr.length; i++) {
    h = combine(h, hash(arr[i]));
  }
  return optimize(h);
};
var mapSeed = /* @__PURE__ */ string("Map");
var setSeed = /* @__PURE__ */ string("Set");
var hashMapEntry = ([k, v]) => combine(hash(k), hash(v));
var hashSetElement = (element) => combine(setSeed, hash(element));
var randomHashCache = /* @__PURE__ */ new WeakMap;
var visitedObjects = /* @__PURE__ */ new WeakSet;

// node_modules/effect/dist/Equal.js
var symbol2 = "~effect/Equal";
function equals() {
  if (arguments.length === 1) {
    return (self) => compareBoth(self, arguments[0]);
  }
  return compareBoth(arguments[0], arguments[1]);
}
function compareBoth(self, that) {
  if (self == null || that == null)
    return self === that;
  const selfType = typeof self;
  if (selfType !== "object" && selfType !== "function") {
    return self === that || self !== self && that !== that;
  }
  if (self === that) {
    if (pathLeft.length > 0 && !hashCache.has(self))
      hash(self);
    return true;
  }
  if (selfType !== typeof that || byReferenceInstances.has(self) || byReferenceInstances.has(that)) {
    return false;
  }
  return compareObjects(self, that);
}
function compareObjects(self, that) {
  const depth = pathLeft.length;
  const prev = seen.get(self);
  if (prev === that)
    return true;
  let known;
  if (!depth || prev !== undefined) {
    known = results.get(self);
    const cached = known?.get(that);
    if (cached !== undefined)
      return cached;
  }
  let revisited = false;
  for (let i = depth;i-- > 0; ) {
    const sameLeft = pathLeft[i] === self;
    if (sameLeft || pathRight[i] === that) {
      addBackEdge();
      if (sameLeft && pathRight[i] === that)
        return true;
      revisited = true;
    }
  }
  if (revisited && hash(self) !== hash(that))
    return false;
  const seenBack = backEdges;
  pathLeft.push(self);
  pathRight.push(that);
  let result;
  try {
    result = compareStructure(self, that);
  } finally {
    pathLeft.pop();
    pathRight.pop();
    if (!depth)
      seen.clear();
  }
  if (seenBack !== backEdges)
    return result && hash(self) === hash(that);
  if (depth && prev === undefined) {
    if (result)
      seen.set(self, that);
  } else {
    if (!known)
      results.set(self, known = new WeakMap);
    known.set(that, result);
  }
  return result;
}
var pathLeft = [];
var pathRight = [];
var seen = /* @__PURE__ */ new Map;
var results = /* @__PURE__ */ new WeakMap;
function compareStructure(self, that) {
  const selfHash = hashCache.get(self);
  if (selfHash !== undefined && selfHash !== (hashCache.get(that) ?? selfHash))
    return false;
  const kind = objectKind(self);
  if (kind === 1 || kind === 2) {
    if (objectKind(that) !== kind)
      return false;
    if (kind === 2)
      return self.toString() === that.toString();
    if (hash(self) !== hash(that))
      return false;
    const a = self.getTime();
    const b = that.getTime();
    return a === b || a !== a && b !== b;
  }
  const bothEquals = isEqual(self);
  if (bothEquals !== isEqual(that) || typeof self === "function" && !bothEquals) {
    return false;
  }
  if ((bothEquals || isHash(self) || isHash(that)) && hash(self) !== hash(that)) {
    return false;
  }
  if (bothEquals) {
    return self[symbol2](that);
  }
  if (kind !== objectKind(that)) {
    return false;
  }
  if (kind >= 7) {
    const selfBytes = toBytes(self, kind);
    const thatBytes = toBytes(that, kind);
    return selfBytes !== undefined && thatBytes !== undefined && compareTypedArrays(selfBytes, thatBytes);
  } else if (kind === 5) {
    return compareArrays(self, that);
  } else if (kind === 6) {
    return self.byteLength === that.byteLength && compareTypedArrays(self, that);
  } else if (kind === 3) {
    return self.size === that.size && compareHashed(self, that, entryHash, equalEntries);
  } else if (kind === 4) {
    return self.size === that.size && compareHashed(self, that, hash, compareBoth);
  }
  return !isDomReference(self) && !isDomReference(that) && compareRecords(self, that);
}
function compareArrays(self, that) {
  if (self.length !== that.length) {
    return false;
  }
  for (let i = 0;i < self.length; i++) {
    if (!compareBoth(self[i], that[i])) {
      return false;
    }
  }
  return true;
}
function compareTypedArrays(self, that) {
  if (self.length !== that.length) {
    return false;
  }
  for (let i = 0;i < self.length; i++) {
    if (self[i] !== that[i]) {
      return false;
    }
  }
  return true;
}
function compareRecords(self, that) {
  const selfKeys = getAllObjectKeys(self);
  const thatKeys = getAllObjectKeys(that);
  const thatIsSet = thatKeys instanceof Set;
  if ((selfKeys instanceof Set ? selfKeys.size : selfKeys.length) !== (thatIsSet ? thatKeys.size : thatKeys.length)) {
    return false;
  }
  for (const key of selfKeys) {
    if (!(thatIsSet ? thatKeys.has(key) : Object.hasOwn(that, key)) || !compareBoth(self[key], that[key])) {
      return false;
    }
  }
  return true;
}
function compareHashed(self, that, hashOf, equivalent) {
  const groups = new Map;
  let remaining = 0;
  for (const item of that) {
    const h = hashOf(item);
    const group = groups.get(h);
    if (group)
      group.push(item);
    else
      groups.set(h, [item]);
    remaining++;
  }
  outer:
    for (const item of self) {
      const group = groups.get(hashOf(item));
      if (group) {
        for (let i = 0;i < group.length; i++) {
          if (equivalent(item, group[i])) {
            group[i] = group[group.length - 1];
            group.pop();
            remaining--;
            continue outer;
          }
        }
      }
      return false;
    }
  return remaining === 0;
}
var entryHash = (entry) => hash(entry[0]);
var equalEntries = (self, that) => compareBoth(self[0], that[0]) && compareBoth(self[1], that[1]);
var isEqual = (u) => hasProperty(u, symbol2) && typeof u[symbol2] === "function";
var asEquivalence = () => equals;

// node_modules/effect/dist/internal/record.js
function ownEnumerableKeys(self) {
  const keys = Object.keys(self);
  for (const key of Object.getOwnPropertySymbols(self)) {
    if (Object.prototype.propertyIsEnumerable.call(self, key)) {
      keys.push(key);
    }
  }
  return keys;
}
function assignProperty(self, key, value) {
  if (key === "__proto__") {
    Object.defineProperty(self, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  } else {
    self[key] = value;
  }
}
function assignProperties(self, source) {
  if (!Object.hasOwn(source, "__proto__")) {
    Object.assign(self, source);
    return;
  }
  for (const key of ownEnumerableKeys(source)) {
    assignProperty(self, key, source[key]);
  }
}

// node_modules/effect/dist/Predicate.js
function isString(input) {
  return typeof input === "string";
}
function isNumber(input) {
  return typeof input === "number";
}
function isBoolean(input) {
  return typeof input === "boolean";
}
function isSymbol(input) {
  return typeof input === "symbol";
}
function isPropertyKey(u) {
  return isString(u) || isNumber(u) || isSymbol(u);
}
function isFunction(input) {
  return typeof input === "function";
}
function isUndefined(input) {
  return input === undefined;
}
function isNotUndefined(input) {
  return input !== undefined;
}
function isNull(input) {
  return input === null;
}
function isNotNull(input) {
  return input !== null;
}
function isNullish(input) {
  return input === null || input === undefined;
}
function isNotNullish(input) {
  return input != null;
}
function isNever(_) {
  return false;
}
function isUnknown(_) {
  return true;
}
function isObject(input) {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}
function isObjectKeyword(input) {
  return typeof input === "object" && input !== null || isFunction(input);
}
var hasProperty2 = /* @__PURE__ */ dual(2, hasProperty);
var isTagged = /* @__PURE__ */ dual(2, (self, tag) => hasProperty2(self, "_tag") && self["_tag"] === tag);
function isError(input) {
  return input instanceof Error;
}
function isIterable(input) {
  return hasProperty2(input, Symbol.iterator) || isString(input);
}

// node_modules/effect/dist/Redactable.js
var symbolRedactable = /* @__PURE__ */ Symbol.for("~effect/Redactable");
var isRedactable = (u) => hasProperty2(u, symbolRedactable);
function redact(u) {
  if (isRedactable(u))
    return getRedacted(u);
  return u;
}
function getRedacted(redactable) {
  return redactable[symbolRedactable](globalThis[currentFiberTypeId]?.context ?? emptyContext);
}
var currentFiberTypeId = "~effect/Fiber/currentFiber";
var emptyMap = /* @__PURE__ */ new Map;
var emptyContext = {
  "~effect/Context": {},
  base: emptyMap,
  depth: 0,
  mapUnsafe: emptyMap,
  pipe() {
    return pipeArguments(this, arguments);
  }
};

// node_modules/effect/dist/Formatter.js
function format(input, options) {
  const space = options?.space ?? 0;
  const ancestors = new WeakSet;
  const gap = !space ? "" : typeof space === "number" ? " ".repeat(space) : space;
  const ind = (d) => gap.repeat(d);
  const wrap = (v, body) => {
    const ctor = v?.constructor;
    return ctor && ctor !== Object.prototype.constructor && ctor.name ? `${ctor.name}(${body})` : body;
  };
  const ownKeys = (o) => {
    try {
      return Reflect.ownKeys(o);
    } catch {
      return ["[ownKeys threw]"];
    }
  };
  function recur(v, d = 0) {
    try {
      return recurUnsafe(v, d);
    } catch {
      if (typeof v === "object" && v !== null || typeof v === "function")
        ancestors.delete(v);
      return "[inspection threw]";
    }
  }
  function recurUnsafe(v, d = 0) {
    if (typeof v === "string")
      return JSON.stringify(v);
    if (typeof v === "number" || v == null || typeof v === "boolean" || typeof v === "symbol")
      return String(v);
    if (typeof v === "bigint")
      return String(v) + "n";
    if (typeof v === "object" || typeof v === "function") {
      if (ancestors.has(v))
        return CIRCULAR;
      ancestors.add(v);
      let output;
      if (symbolRedactable in v) {
        output = recur(getRedacted(v), d);
      } else if (Array.isArray(v)) {
        output = !gap || v.length <= 1 ? `[${v.map((x) => recur(x, d)).join(",")}]` : `[
${ind(d + 1)}${v.map((x) => recur(x, d + 1)).join(`,
` + ind(d + 1))}
${ind(d)}]`;
      } else if (v instanceof Date) {
        output = formatDate(v);
      } else if (!options?.ignoreToString && hasProperty(v, "toString") && typeof v["toString"] === "function" && v["toString"] !== Object.prototype.toString && v["toString"] !== Array.prototype.toString) {
        const s = safeToString(v);
        output = v instanceof Error && v.cause !== undefined ? `${s} (cause: ${recur(v.cause, d)})` : s;
      } else if (Symbol.iterator in v) {
        output = `${v.constructor.name}(${recur(Array.from(v), d)})`;
      } else {
        const keys = ownKeys(v);
        if (!gap || keys.length <= 1) {
          const body = `{${keys.map((k) => `${formatPropertyKey(k)}:${recur(safeGet(v, k), d)}`).join(",")}}`;
          output = wrap(v, body);
        } else {
          const body = `{
${keys.map((k) => `${ind(d + 1)}${formatPropertyKey(k)}: ${recur(safeGet(v, k), d + 1)}`).join(`,
`)}
${ind(d)}}`;
          output = wrap(v, body);
        }
      }
      ancestors.delete(v);
      return output;
    }
    return String(v);
  }
  return recur(input, 0);
}
var CIRCULAR = "[Circular]";
function formatPropertyKey(name) {
  return typeof name === "string" ? JSON.stringify(name) : String(name);
}
function formatPath(path) {
  return path.map((key) => `[${formatPropertyKey(key)}]`).join("");
}
function formatDate(date) {
  try {
    return date.toISOString();
  } catch {
    return "Invalid Date";
  }
}
function safeToString(input) {
  try {
    const s = input.toString();
    return typeof s === "string" ? s : String(s);
  } catch {
    return "[toString threw]";
  }
}
function safeGet(input, key) {
  try {
    return input[key];
  } catch {
    return "[property access threw]";
  }
}
function formatJson(input, options) {
  const ancestors = [];
  let sources;
  return JSON.stringify(input, function(key, value) {
    const original = Object.getOwnPropertyDescriptor(sources?.get(this) ?? this, key)?.value;
    const redacted = hasProperty(original, symbolRedactable) ? redact(original) : redact(value);
    if (typeof redacted === "bigint") {
      return format(redacted);
    }
    if (typeof redacted !== "object" || redacted === null) {
      return redacted;
    }
    const current = redacted instanceof Error && !hasProperty(redacted, "toJSON") ? {
      ...redacted,
      name: redacted.name,
      message: redacted.message
    } : redacted;
    while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) {
      ancestors.pop();
    }
    if (ancestors.includes(redacted)) {
      return;
    }
    ancestors.push(redacted);
    if (current !== redacted) {
      ancestors.push(current);
    }
    if (!hasGetter(current) || isJsonPrimitiveWrapper(current)) {
      return current;
    }
    const view = redactingView(current);
    (sources ??= new WeakMap).set(view, current);
    ancestors.push(view);
    return view;
  }, options?.space) ?? "null";
}
var lookupGetter = Object.prototype.__lookupGetter__;
function hasGetter(object) {
  const keys = Object.getOwnPropertyNames(object);
  for (let i = 0;i < keys.length; i++) {
    const getter = lookupGetter !== undefined ? lookupGetter.call(object, keys[i]) : Object.getOwnPropertyDescriptor(object, keys[i])?.get;
    if (getter !== undefined) {
      return true;
    }
  }
  return false;
}
function redactingView(object) {
  const view = Array.isArray(object) ? [] : {};
  const keys = Array.isArray(object) ? Array.from({
    length: object.length
  }, (_, i) => String(i)) : Object.keys(object);
  for (const key of keys) {
    Object.defineProperty(view, key, {
      enumerable: true,
      get: () => {
        const value = Reflect.get(object, key);
        return Object.getOwnPropertyDescriptor(object, key)?.get !== undefined ? redact(value) : value;
      }
    });
  }
  return view;
}
function isJsonPrimitiveWrapper(object) {
  for (const valueOf of [Number.prototype.valueOf, Boolean.prototype.valueOf, String.prototype.valueOf]) {
    try {
      Reflect.apply(valueOf, object, []);
      return true;
    } catch {}
  }
  return false;
}

// node_modules/effect/dist/Inspectable.js
var NodeInspectSymbol = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom");
var toJson = (input) => {
  try {
    input = redact(input);
    if (hasProperty2(input, "toJSON") && isFunction(input["toJSON"]) && input["toJSON"].length === 0) {
      return input.toJSON();
    } else if (Array.isArray(input)) {
      return input.map(toJson);
    }
    return input;
  } catch {
    return "[toJSON threw]";
  }
};
var toStringUnknown = (u, whitespace = 2) => {
  if (typeof u === "string") {
    return u;
  }
  try {
    return typeof u === "object" ? formatJson(u, {
      space: whitespace
    }) : format(u, {
      space: whitespace
    });
  } catch {
    return String(u);
  }
};
var BaseProto = {
  toJSON() {
    return toJson(this);
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  },
  toString() {
    return format(this.toJSON());
  }
};

class Class2 {
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
  toString() {
    return format(this.toJSON());
  }
}

// node_modules/effect/dist/internal/stackTraceLimit.js
var isStackTraceLimitWritable = () => {
  const desc = Object.getOwnPropertyDescriptor(Error, "stackTraceLimit");
  if (desc === undefined) {
    return Object.isExtensible(Error);
  }
  return Object.hasOwn(desc, "writable") ? desc.writable === true : desc.set !== undefined;
};
var canWriteStackTraceLimit = /* @__PURE__ */ isStackTraceLimitWritable();
var getStackTraceLimit = () => Error.stackTraceLimit;
var setStackTraceLimit = (value) => {
  if (canWriteStackTraceLimit) {
    Error.stackTraceLimit = value;
  }
};

// node_modules/effect/dist/Utils.js
class SingleShotGen {
  constructor(self) {
    this.value = self;
    this.done = false;
  }
  next(a) {
    if (this.done) {
      this.value = a;
      return this;
    }
    this.done = true;
    return {
      value: this.value,
      done: false
    };
  }
}
var pickInternalCall = () => {
  const InternalTypeId = "~effect/Utils/internal";
  const standard = {
    [InternalTypeId]: (body) => {
      return body();
    }
  };
  const forced = {
    [InternalTypeId]: (body) => {
      try {
        return body();
      } finally {}
    }
  };
  const limit = getStackTraceLimit();
  if (limit === 0)
    return forced[InternalTypeId];
  setStackTraceLimit(2);
  const error = standard[InternalTypeId](() => new Error);
  setStackTraceLimit(limit);
  return error.stack?.includes(InternalTypeId) === true ? standard[InternalTypeId] : forced[InternalTypeId];
};
var internalCall = /* @__PURE__ */ pickInternalCall();

// node_modules/effect/dist/internal/core.js
var EffectTypeId = `~effect/Effect`;
var ExitTypeId = `~effect/Exit`;
var effectVariance = {
  _A: identity,
  _E: identity,
  _R: identity
};
var identifier = `${EffectTypeId}/identifier`;
var args = `${EffectTypeId}/args`;
var evaluate = `${EffectTypeId}/evaluate`;
var contA = `${EffectTypeId}/successCont`;
var contE = `${EffectTypeId}/failureCont`;
var contAll = `${EffectTypeId}/ensureCont`;
var Yield = /* @__PURE__ */ Symbol.for("effect/Effect/Yield");
var PipeInspectableProto = {
  pipe() {
    return pipeArguments(this, arguments);
  },
  toJSON() {
    return {
      ...this
    };
  },
  toString() {
    return format(this.toJSON(), {
      ignoreToString: true,
      space: 2
    });
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
};
var StructuralProto = {
  [symbol]() {
    return structureKeys(this, ownEnumerableKeys(this));
  },
  [symbol2](that) {
    const selfKeys = ownEnumerableKeys(this);
    if (selfKeys.length !== ownEnumerableKeys(that).length)
      return false;
    for (const key of selfKeys) {
      if (!Object.prototype.propertyIsEnumerable.call(that, key) || !equals(this[key], that[key])) {
        return false;
      }
    }
    return true;
  }
};
var EffectProto = {
  [EffectTypeId]: effectVariance,
  ...PipeInspectableProto,
  [Symbol.iterator]() {
    return new SingleShotGen(this);
  }
};
var isEffect = (u) => hasProperty(u, EffectTypeId);
var isExit = (u) => hasProperty(u, ExitTypeId);
var CauseTypeId = "~effect/Cause";
var CauseReasonTypeId = "~effect/Cause/Reason";
var isCause = (self) => hasProperty(self, CauseTypeId);
class CauseImpl {
  constructor(failures) {
    this[CauseTypeId] = CauseTypeId;
    this.reasons = failures;
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
  toJSON() {
    return {
      _id: "Cause",
      reasons: this.reasons.map((f) => f.toJSON())
    };
  }
  toString() {
    return `Cause(${format(this.reasons)})`;
  }
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
  [symbol2](that) {
    return isCause(that) && this.reasons.length === that.reasons.length && this.reasons.every((e, i) => equals(e, that.reasons[i]));
  }
  [symbol]() {
    return array(this.reasons);
  }
}
var annotationsMap = /* @__PURE__ */ new WeakMap;
var annotateReasonMap = (reason, annotations, options) => {
  if (annotations.size === 0)
    return reason;
  const overwrite = options?.overwrite === true;
  const newAnnotations = new Map(reason.annotations);
  for (const [key, value] of annotations) {
    if (overwrite || !newAnnotations.has(key)) {
      newAnnotations.set(key, value);
    }
  }
  if (!overwrite && newAnnotations.size === reason.annotations.size)
    return reason;
  const self = Object.assign(Object.create(Object.getPrototypeOf(reason)), reason);
  self.annotations = newAnnotations;
  return self;
};

class ReasonBase {
  constructor(_tag, annotations, originalError) {
    if (annotations !== constEmptyAnnotations && typeof originalError === "object" && originalError !== null && annotations.size > 0) {
      const prevAnnotations = annotationsMap.get(originalError);
      if (prevAnnotations) {
        annotations = new Map([...prevAnnotations, ...annotations]);
      }
      annotationsMap.set(originalError, annotations);
    }
    this[CauseReasonTypeId] = CauseReasonTypeId;
    this.annotations = annotations;
    this._tag = _tag;
  }
  annotate(annotations, options) {
    return annotateReasonMap(this, annotations.mapUnsafe, options);
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
  [NodeInspectSymbol]() {
    return this.toString();
  }
}
var constEmptyAnnotations = /* @__PURE__ */ new Map;

class Fail extends ReasonBase {
  constructor(error, annotations = constEmptyAnnotations) {
    super("Fail", annotations, error);
    this.error = error;
  }
  toString() {
    return `Fail(${format(this.error)})`;
  }
  toJSON() {
    return {
      _tag: "Fail",
      error: this.error
    };
  }
  [symbol2](that) {
    return isFailReason(that) && equals(this.error, that.error) && equals(this.annotations, that.annotations);
  }
  [symbol]() {
    const error = hash(this.error);
    return combine(combine(hash(this.annotations), error), string(this._tag));
  }
}
var causeFromReasons = (reasons) => new CauseImpl(reasons);
var dedupeReasons = (self, that) => {
  const buckets = new Map;
  const out = [];
  for (const reason of self.concat(that)) {
    const hash2 = hash(reason);
    const bucket = buckets.get(hash2);
    if (bucket === undefined) {
      buckets.set(hash2, [reason]);
    } else if (bucket.some((previous) => equals(previous, reason))) {
      continue;
    } else {
      bucket.push(reason);
    }
    out.push(reason);
  }
  return out;
};
var causeCombine = /* @__PURE__ */ dual(2, (self, that) => {
  if (self.reasons.length === 0) {
    return that;
  } else if (that.reasons.length === 0) {
    return self;
  }
  const reasons = dedupeReasons(self.reasons, that.reasons);
  return reasons.length === self.reasons.length && reasons.every((reason, i) => reason === self.reasons[i]) ? self : new CauseImpl(reasons);
});
var causeAddInterrupts = (self, interrupts) => {
  const reasons = self.reasons.slice();
  for (const reason of interrupts.reasons) {
    if (isInterruptReason(reason) && !reasons.some((r) => isInterruptReason(r) && r.fiberId === reason.fiberId && r.annotations === reason.annotations)) {
      reasons.push(reason);
    }
  }
  return reasons.length === self.reasons.length ? self : new CauseImpl(reasons);
};
var causeEmpty = /* @__PURE__ */ new CauseImpl([]);
var causeFail = (error) => new CauseImpl([new Fail(error)]);

class Die extends ReasonBase {
  constructor(defect, annotations = constEmptyAnnotations) {
    super("Die", annotations, defect);
    this.defect = defect;
  }
  toString() {
    return `Die(${format(this.defect)})`;
  }
  toJSON() {
    return {
      _tag: "Die",
      defect: this.defect
    };
  }
  [symbol2](that) {
    return isDieReason(that) && equals(this.defect, that.defect) && equals(this.annotations, that.annotations);
  }
  [symbol]() {
    const defect = hash(this.defect);
    return combine(combine(hash(this.annotations), defect), string(this._tag));
  }
}
var causeDie = (defect) => new CauseImpl([new Die(defect)]);
var causeAnnotateMap = (self, annotations, options) => {
  if (annotations.size === 0)
    return self;
  return new CauseImpl(self.reasons.map((f) => annotateReasonMap(f, annotations, options)));
};
var isFailReason = (self) => self._tag === "Fail";
var isDieReason = (self) => self._tag === "Die";
var isInterruptReason = (self) => self._tag === "Interrupt";
function defaultEvaluate(_fiber) {
  return exitDie(`Effect.evaluate: Not implemented`);
}
var makePrimitiveProto = (options) => ({
  ...EffectProto,
  toJSON() {
    return {
      _id: "Effect",
      op: this[identifier],
      ...args in this ? {
        args: this[args]
      } : undefined
    };
  },
  [identifier]: options.op,
  [evaluate]: options[evaluate] ?? defaultEvaluate,
  [contA]: options[contA],
  [contE]: options[contE],
  [contAll]: options[contAll]
});
var makePrimitive = (options) => {
  const Proto = makePrimitiveProto(options);
  const PrimitiveImpl = function(value) {
    this[args] = value;
  };
  PrimitiveImpl.prototype = Proto;
  return function(value) {
    return new PrimitiveImpl(value);
  };
};
var makeExit = (options) => {
  const opHash = string(options.op);
  const Proto = {
    [ExitTypeId]: ExitTypeId,
    _tag: options.op,
    get [options.prop]() {
      return this[args];
    },
    ...EffectProto,
    [identifier]: options.op,
    [evaluate]: options[evaluate],
    toString() {
      return `${options.op}(${format(this[args])})`;
    },
    toJSON() {
      return {
        _id: "Exit",
        _tag: options.op,
        [options.prop]: this[args]
      };
    },
    [symbol2](that) {
      return isExit(that) && that._tag === this._tag && equals(this[args], that[args]);
    },
    [symbol]() {
      return combine(opHash, hash(this[args]));
    }
  };
  const ExitPrimitive = function(value) {
    this[args] = value;
  };
  ExitPrimitive.prototype = Proto;
  return function(value) {
    return new ExitPrimitive(value);
  };
};
var exitSucceed = /* @__PURE__ */ makeExit({
  op: "Success",
  prop: "value",
  [evaluate](fiber) {
    const cont = fiber.getCont(contA);
    return cont ? cont[contA](this[args], fiber, this) : fiber.yieldWith(this);
  }
});
var StackTraceKey = "effect/Cause/StackTrace";
var InterruptorStackTrace = {
  key: "effect/Cause/InterruptorStackTrace"
};
var needsStackFrame = (cause) => {
  for (let i = 0;i < cause.reasons.length; i++) {
    if (!cause.reasons[i].annotations.has(StackTraceKey))
      return true;
  }
  return false;
};
var exitFailCause = /* @__PURE__ */ makeExit({
  op: "Failure",
  prop: "cause",
  [evaluate](fiber) {
    let cause = this[args];
    let annotated = false;
    if (fiber.cache.stackFrame && needsStackFrame(cause)) {
      cause = causeAnnotateMap(cause, new Map([[StackTraceKey, fiber.cache.stackFrame]]));
      annotated = true;
    }
    let cont = fiber.getCont(contE);
    const interruptedCause = fiber._interruptedCause;
    if (interruptedCause && fiber.interruptible) {
      let skippedHandler = false;
      while (cont && fiber.interruptible) {
        skippedHandler ||= identifier in cont;
        cont = fiber.getCont(contE);
      }
      if (skippedHandler) {
        cause = causeFromReasons(cause.reasons.filter((reason) => reason._tag !== "Fail"));
      }
      cause = causeAddInterrupts(cause, interruptedCause);
      annotated = true;
    }
    return cont ? cont[contE](cause, fiber, annotated ? undefined : this) : fiber.yieldWith(annotated ? exitFailCause(cause) : this);
  }
});
var exitFail = (e) => exitFailCause(causeFail(e));
var exitDie = (defect) => exitFailCause(causeDie(defect));
var withFiber = /* @__PURE__ */ makePrimitive({
  op: "WithFiber",
  [evaluate](fiber) {
    return this[args](fiber);
  }
});
var withFiberSucceed = /* @__PURE__ */ makePrimitive({
  op: "WithFiberSucceed",
  [evaluate](fiber) {
    const value = this[args](fiber);
    const cont = fiber.getCont(contA);
    return cont ? cont[contA](value, fiber) : fiber.yieldWith(exitSucceed(value));
  }
});
var YieldableError = /* @__PURE__ */ function() {

  class YieldableError extends globalThis.Error {
  }
  const proto = /* @__PURE__ */ makePrimitiveProto({
    op: "YieldableError",
    [evaluate]() {
      return exitFail(this);
    }
  });
  delete proto.toString;
  Object.assign(YieldableError.prototype, proto);
  return YieldableError;
}();
var Error2 = /* @__PURE__ */ function() {
  const plainArgsSymbol = /* @__PURE__ */ Symbol.for("effect/Data/Error/plainArgs");
  return class Base extends YieldableError {
    constructor(args) {
      super(args?.message, args?.cause ? {
        cause: args.cause
      } : undefined);
      if (args) {
        assignProperties(this, args);
        Object.defineProperty(this, plainArgsSymbol, {
          value: args,
          enumerable: false
        });
      }
    }
    toJSON() {
      return {
        ...this[plainArgsSymbol],
        ...this
      };
    }
  };
}();
var TaggedError = (tag) => {

  class Base extends Error2 {
    _tag = tag;
  }
  Base.prototype.name = tag;
  return Base;
};
var DoneTypeId = "~effect/Cause/Done";
var isDone = (u) => hasProperty(u, DoneTypeId);
var DoneVoid = {
  [DoneTypeId]: DoneTypeId,
  _tag: "Done",
  value: undefined
};
var Done = (value) => {
  if (value === undefined)
    return DoneVoid;
  return {
    [DoneTypeId]: DoneTypeId,
    _tag: "Done",
    value
  };
};
var doneVoid = /* @__PURE__ */ exitFail(DoneVoid);
var done = (value) => {
  if (value === undefined)
    return doneVoid;
  return exitFail(Done(value));
};

// node_modules/effect/dist/Effectable.js
var Prototype2 = (options) => makePrimitiveProto({
  op: options.label,
  [evaluate]: options.evaluate
});

// node_modules/effect/dist/internal/fiberCachedKeys.js
var SchedulerKey = "effect/Scheduler";
var MaxOpsBeforeYieldKey = "effect/Scheduler/MaxOpsBeforeYield";
var PreventSchedulerYieldKey = "effect/Scheduler/PreventSchedulerYield";
var TracerKey = "effect/Tracer";
var ParentSpanKey = "effect/Tracer/ParentSpan";
var TracerEnabledKey = "effect/References/TracerEnabled";
var CurrentStackFrameKey = "effect/References/CurrentStackFrame";
var CurrentLogLevelKey = "effect/References/CurrentLogLevel";
var MinimumLogLevelKey = "effect/References/MinimumLogLevel";
var FiberRuntimeMetricsKey = "effect/Metric/FiberRuntimeMetrics";
var SupervisorKey = "effect/Supervisor";
var defaultMaxOpsBeforeYield = 2048;
var defaultPreventSchedulerYield = false;
var defaultTracerEnabled = true;
var defaultCurrentLogLevel = "Info";
var defaultMinimumLogLevel = "Info";
var runtimeKeys = [SchedulerKey, TracerKey, TracerEnabledKey, ParentSpanKey, CurrentLogLevelKey, MinimumLogLevelKey, CurrentStackFrameKey, FiberRuntimeMetricsKey, SupervisorKey, MaxOpsBeforeYieldKey, PreventSchedulerYieldKey];
var fiberCachedKeys = /* @__PURE__ */ new Set(runtimeKeys);

// node_modules/effect/dist/Equivalence.js
var make = (isEquivalent) => (self, that) => self === that || isEquivalent(self, that);
var isStrictEquivalent = (x, y) => x === y;
var strictEqual = () => isStrictEquivalent;
function Tuple(elements) {
  return make((self, that) => {
    if (self.length !== that.length) {
      return false;
    }
    for (let i = 0;i < self.length; i++) {
      if (!elements[i](self[i], that[i])) {
        return false;
      }
    }
    return true;
  });
}
function Array_(item) {
  return make((self, that) => {
    if (self.length !== that.length)
      return false;
    for (let i = 0;i < self.length; i++) {
      if (!item(self[i], that[i]))
        return false;
    }
    return true;
  });
}

// node_modules/effect/dist/internal/option.js
var TypeId = "~effect/Option";
var CommonProto = {
  [TypeId]: {
    _A: (_) => _
  },
  ...PipeInspectableProto,
  [Symbol.iterator]() {
    return new SingleShotGen(this);
  }
};
var SomeProto = /* @__PURE__ */ Object.defineProperty(/* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto), {
  _tag: "Some",
  _op: "Some",
  [symbol2](that) {
    return isOption(that) && isSome(that) && equals(this.value, that.value);
  },
  [symbol]() {
    return combine2(hash(this._tag))(hash(this.value));
  },
  toString() {
    return `some(${format(this.value)})`;
  },
  toJSON() {
    return {
      _id: "Option",
      _tag: this._tag,
      value: toJson(this.value)
    };
  }
}), "valueOrUndefined", {
  get() {
    return this.value;
  }
});
var NoneHash = /* @__PURE__ */ hash("None");
var NoneProto = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto), {
  _tag: "None",
  _op: "None",
  valueOrUndefined: undefined,
  [symbol2](that) {
    return isOption(that) && isNone(that);
  },
  [symbol]() {
    return NoneHash;
  },
  toString() {
    return `none()`;
  },
  toJSON() {
    return {
      _id: "Option",
      _tag: this._tag
    };
  }
});
var isOption = (input) => hasProperty2(input, TypeId);
var isNone = (fa) => fa._tag === "None";
var isSome = (fa) => fa._tag === "Some";
var none = /* @__PURE__ */ Object.create(NoneProto);
var SomeImpl = function(value) {
  this.value = value;
};
SomeImpl.prototype = SomeProto;
var some = (value) => new SomeImpl(value);

// node_modules/effect/dist/internal/result.js
var TypeId2 = "~effect/Result";
var CommonProto2 = {
  [TypeId2]: {
    _A: (_) => _,
    _E: (_) => _
  },
  ...PipeInspectableProto,
  [Symbol.iterator]() {
    return new SingleShotGen(this);
  }
};
var SuccessProto = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto2), {
  _tag: "Success",
  _op: "Success",
  [symbol2](that) {
    return isResult(that) && isSuccess(that) && equals(this.success, that.success);
  },
  [symbol]() {
    return combine2(hash(this._tag))(hash(this.success));
  },
  toString() {
    return `success(${format(this.success)})`;
  },
  toJSON() {
    return {
      _id: "Result",
      _tag: this._tag,
      success: toJson(this.success)
    };
  }
});
var FailureProto = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto2), {
  _tag: "Failure",
  _op: "Failure",
  [symbol2](that) {
    return isResult(that) && isFailure(that) && equals(this.failure, that.failure);
  },
  [symbol]() {
    return combine2(hash(this._tag))(hash(this.failure));
  },
  toString() {
    return `failure(${format(this.failure)})`;
  },
  toJSON() {
    return {
      _id: "Result",
      _tag: this._tag,
      failure: toJson(this.failure)
    };
  }
});
var isResult = (input) => hasProperty2(input, TypeId2);
var isFailure = (result) => result._tag === "Failure";
var isSuccess = (result) => result._tag === "Success";
var FailureImpl = function(failure) {
  this.failure = failure;
};
FailureImpl.prototype = FailureProto;
var fail = (failure) => new FailureImpl(failure);
var SuccessImpl = function(success) {
  this.success = success;
};
SuccessImpl.prototype = SuccessProto;
var succeed = (success) => new SuccessImpl(success);

// node_modules/effect/dist/Order.js
function make2(compare) {
  return (self, that) => self === that ? 0 : compare(self, that);
}
var String2 = /* @__PURE__ */ make2((self, that) => self < that ? -1 : 1);
var Number2 = /* @__PURE__ */ make2((self, that) => {
  if (globalThis.Number.isNaN(self) && globalThis.Number.isNaN(that))
    return 0;
  if (globalThis.Number.isNaN(self))
    return -1;
  if (globalThis.Number.isNaN(that))
    return 1;
  return self < that ? -1 : 1;
});
var mapInput = /* @__PURE__ */ dual(2, (self, f) => make2((b1, b2) => self(f(b1), f(b2))));
var isGreaterThan = (O) => dual(2, (self, that) => O(self, that) === 1);
var min = (O) => dual(2, (self, that) => self === that || O(self, that) < 1 ? self : that);

// node_modules/effect/dist/Option.js
var none2 = () => none;
var some2 = some;
var isNone2 = isNone;
var isSome2 = isSome;
var match = /* @__PURE__ */ dual(2, (self, {
  onNone,
  onSome
}) => isNone2(self) ? onNone() : onSome(self.value));
var getOrElse = /* @__PURE__ */ dual(2, (self, onNone) => isNone2(self) ? onNone() : self.value);
var orElse = /* @__PURE__ */ dual(2, (self, that) => isNone2(self) ? that() : self);
var fromNullishOr = (a) => a == null ? none2() : some2(a);
var fromUndefinedOr = (a) => a === undefined ? none2() : some2(a);
var getOrNull = /* @__PURE__ */ getOrElse(constNull);
var getOrUndefined = /* @__PURE__ */ getOrElse(constUndefined);
var map = /* @__PURE__ */ dual(2, (self, f) => isNone2(self) ? none2() : some2(f(self.value)));
var flatMap = /* @__PURE__ */ dual(2, (self, f) => isNone2(self) ? none2() : f(self.value));
var flatMapNullishOr = /* @__PURE__ */ dual(2, (self, f) => isNone2(self) ? none2() : fromNullishOr(f(self.value)));
var containsWith = (isEquivalent) => dual(2, (self, a) => isNone2(self) ? false : isEquivalent(self.value, a));
var contains = /* @__PURE__ */ containsWith(/* @__PURE__ */ asEquivalence());
var exists = /* @__PURE__ */ dual(2, (self, refinement) => isNone2(self) ? false : refinement(self.value));

// node_modules/effect/dist/Context.js
var ServiceTypeId = "~effect/Context/Service";
var Service = function() {
  function KeyClass() {}
  const self = KeyClass;
  Object.setPrototypeOf(self, ServiceProto);
  const init = (key, options) => {
    self.key = key;
    if (options?.defaultValue) {
      self[ReferenceTypeId] = ReferenceTypeId;
      self.defaultValue = options.defaultValue;
    }
    if (options?.make) {
      self.make = options.make;
    }
    if (options?.fiberCached) {
      fiberCachedKeys.add(key);
    }
    return self;
  };
  return arguments.length > 0 ? init(arguments[0], arguments[1]) : init;
};
var ServiceProto = /* @__PURE__ */ Object.assign({
  [ServiceTypeId]: ServiceTypeId
}, /* @__PURE__ */ Prototype2({
  label: "Service",
  evaluate(fiber) {
    return exitSucceed(get(fiber.context, this));
  }
}), {
  toJSON() {
    return {
      _id: "Service",
      key: this.key
    };
  },
  of(self) {
    return self;
  },
  context(self) {
    return make3(this, self);
  },
  use(f) {
    return withFiber((fiber) => f(get(fiber.context, this)));
  },
  useSync(f) {
    return withFiber((fiber) => exitSucceed(f(get(fiber.context, this))));
  }
});
var ReferenceTypeId = "~effect/Context/Reference";
var TypeId3 = "~effect/Context";
var FlattenAfterBaseHits = 8;
var makeFlat = (cacheRoot, base, maxDepth) => {
  const self = Object.create(Proto);
  self.cacheRoot = cacheRoot ?? {};
  self.base = base;
  self.depth = 0;
  self.maxDepth = maxDepth;
  return self;
};
var makeOverlay = (cacheRoot, base, overlay, depth, maxDepth) => {
  const self = Object.create(OverlayProto);
  self.cacheRoot = cacheRoot ?? {};
  self.base = base;
  self.overlay = overlay;
  self.depth = depth;
  self._flat = undefined;
  self.baseHits = 0;
  self.maxDepth = maxDepth;
  return self;
};
var applyOverlays = (map, overlay) => {
  if (!overlay)
    return;
  applyOverlays(map, overlay.parent);
  map.set(overlay.key, overlay.value);
};
var replaceOverlay = (overlay, key, value) => {
  let target = overlay;
  while (target !== undefined && target.key !== key)
    target = target.parent;
  if (target === undefined)
    return;
  const replaced = {
    key,
    value,
    parent: target.parent
  };
  let head;
  let tail;
  for (let node = overlay;node !== target; node = node.parent) {
    const copy = {
      key: node.key,
      value: node.value,
      parent: replaced
    };
    if (tail === undefined)
      head = copy;
    else
      tail.parent = copy;
    tail = copy;
  }
  return head ?? replaced;
};
var flatten = (self) => {
  if (self._flat)
    return self._flat;
  if (!self.overlay)
    return self._flat = self.base;
  const map = new Map(self.base);
  applyOverlays(map, self.overlay);
  return self._flat = map;
};
var copyMap = (self) => {
  const map = new Map(self._flat ?? self.base);
  if (!self._flat)
    applyOverlays(map, self.overlay);
  return map;
};
var notFound = /* @__PURE__ */ Symbol();
var lookup = (self, key) => {
  const impl = self;
  if (impl.overlay !== undefined)
    return overlayLookup(impl, key);
  const value = impl.base.get(key);
  return value === undefined && !impl.base.has(key) ? notFound : value;
};
var overlayLookup = (self, key) => {
  for (let overlay = self.overlay;overlay; overlay = overlay.parent) {
    if (overlay.key === key)
      return overlay.value;
  }
  const value = self.base.get(key);
  if (value === undefined && !self.base.has(key))
    return notFound;
  if (++self.baseHits >= self.base.size && self.baseHits >= FlattenAfterBaseHits) {
    self.base = self.mapUnsafe;
    self.overlay = undefined;
    self.depth = 0;
  }
  return value;
};
var makeUnsafe = (mapUnsafe, options) => {
  const maxDepth = options?.maxDepth;
  return makeFlat(undefined, mapUnsafe, Number.isInteger(maxDepth) && maxDepth >= 0 ? maxDepth : 8);
};
var Proto = {
  get mapUnsafe() {
    return this.base;
  },
  ...PipeInspectableProto,
  [TypeId3]: {
    _Services: identity
  },
  toJSON() {
    return {
      _id: "Context",
      services: Array.from(this.mapUnsafe, ([key, value]) => ({
        key,
        value
      }))
    };
  },
  [symbol2](that) {
    if (!isContext(that))
      return false;
    const self = this.mapUnsafe;
    const other = that.mapUnsafe;
    if (self.size !== other.size)
      return false;
    for (const [key, value] of self) {
      if (!other.has(key) || !equals(value, other.get(key)))
        return false;
    }
    return true;
  },
  [symbol]() {
    return number(this.mapUnsafe.size);
  }
};
var OverlayProto = /* @__PURE__ */ Object.create(Proto, {
  mapUnsafe: {
    get() {
      return flatten(this);
    },
    enumerable: true,
    configurable: true
  }
});
var hasSameCache = (self, that) => self.cacheRoot === that.cacheRoot;
var isContext = (u) => hasProperty(u, TypeId3);
var isReference = (u) => !!u[ReferenceTypeId];
var empty = () => emptyContext2;
var emptyContext2 = /* @__PURE__ */ makeUnsafe(/* @__PURE__ */ new Map);
var make3 = (key, service) => makeUnsafe(new Map([[key.key, service]]));
var add = /* @__PURE__ */ dual(3, (self, key, service) => addUnsafe(self, key.key, service));
var addUnsafe = (self, key, service) => {
  const impl = self;
  const cacheRoot = fiberCachedKeys.has(key) ? undefined : impl.cacheRoot;
  const overlay = replaceOverlay(impl.overlay, key, service);
  if (overlay !== undefined) {
    return makeOverlay(cacheRoot, impl.base, overlay, impl.depth, impl.maxDepth);
  }
  if (impl.depth >= impl.maxDepth) {
    const map = copyMap(impl);
    map.set(key, service);
    return makeFlat(cacheRoot, map, impl.maxDepth);
  }
  return makeOverlay(cacheRoot, impl.base, {
    key,
    value: service,
    parent: impl.overlay
  }, impl.depth + 1, impl.maxDepth);
};
var getOrUndefined2 = /* @__PURE__ */ dual(2, (self, key) => getOrUndefinedUnsafe(self, key.key));
var getOrUndefinedUnsafe = (self, key) => {
  const value = lookup(self, key);
  return value === notFound ? undefined : value;
};
var getUnsafe = /* @__PURE__ */ dual(2, (self, service) => {
  const value = lookup(self, service.key);
  if (value === notFound) {
    if (isReference(service))
      return getDefaultValue(service);
    throw serviceNotFoundError(service);
  }
  return value;
});
var get = getUnsafe;
var defaultValueCacheKey = "~effect/Context/defaultValue";
var getDefaultValue = (ref) => {
  if (defaultValueCacheKey in ref) {
    return ref[defaultValueCacheKey];
  }
  return ref[defaultValueCacheKey] = ref.defaultValue();
};
var getReferenceUnsafe = (self, ref) => {
  const value = lookup(self, ref.key);
  return value === notFound ? getDefaultValue(ref) : value;
};
var ServiceNotFoundErrorTypeId = "~effect/Context/ServiceNotFoundError";
var serviceNotFoundError = (service) => {
  const error = Object.assign(new Error(`Service not found${service.key ? `: ${service.key}` : ""}`), {
    key: service.key
  });
  Object.defineProperty(error, ServiceNotFoundErrorTypeId, {
    value: ServiceNotFoundErrorTypeId
  });
  if (error.stack) {
    const lines = error.stack.split(`
`);
    lines.splice(1, 3);
    error.stack = lines.join(`
`);
  }
  return error;
};
var getOption = /* @__PURE__ */ dual(2, (self, service) => {
  const value = lookup(self, service.key);
  if (value !== notFound)
    return some2(value);
  return isReference(service) ? some2(getDefaultValue(service)) : none2();
});
var merge = /* @__PURE__ */ dual(2, (self, that) => {
  const impl = self;
  if (impl.overlay === undefined && impl.base.size === 0)
    return that;
  const right = that.mapUnsafe;
  if (right.size === 0)
    return self;
  let cacheRoot = isContext(impl.cacheRoot) ? undefined : impl.cacheRoot;
  right.forEach((_, key) => {
    if (fiberCachedKeys.has(key))
      cacheRoot = undefined;
  });
  if (right.size <= impl.maxDepth) {
    const entries = new Map;
    applyOverlays(entries, impl.overlay);
    right.forEach((value, key) => entries.set(key, value));
    let overlay;
    for (const [key, value] of entries) {
      if (entries.size > impl.maxDepth || impl.base.has(key)) {
        overlay = undefined;
        break;
      }
      overlay = {
        key,
        value,
        parent: overlay
      };
    }
    if (overlay)
      return makeOverlay(cacheRoot, impl.base, overlay, entries.size, impl.maxDepth);
  }
  const map = copyMap(impl);
  right.forEach((value, key) => map.set(key, value));
  return makeFlat(cacheRoot, map, impl.maxDepth);
});
var mergeAll = (...ctxs) => {
  const map = new Map;
  for (let i = 0;i < ctxs.length; i++) {
    ctxs[i].mapUnsafe.forEach((value, key) => {
      map.set(key, value);
    });
  }
  return makeUnsafe(map);
};
var Reference = Service;

// node_modules/effect/dist/internal/array.js
var isArrayNonEmpty = (self) => self.length > 0;

// node_modules/effect/dist/internal/count.js
var normalize = (n) => n > 0 ? Math.floor(n) : 0;

// node_modules/effect/dist/Result.js
var succeed2 = succeed;
var fail2 = fail;
var try_ = (evaluate) => {
  if (isFunction(evaluate)) {
    try {
      return succeed2(evaluate());
    } catch (e) {
      return fail2(e);
    }
  } else {
    try {
      return succeed2(evaluate.try());
    } catch (e) {
      return fail2(evaluate.catch(e));
    }
  }
};
var isResult2 = isResult;
var isFailure2 = isFailure;
var isSuccess2 = isSuccess;
var match2 = /* @__PURE__ */ dual(2, (self, {
  onFailure,
  onSuccess
}) => isFailure2(self) ? onFailure(self.failure) : onSuccess(self.success));
var getOrThrowWith = /* @__PURE__ */ dual(2, (self, onFailure) => {
  if (isSuccess2(self)) {
    return self.success;
  }
  throw onFailure(self.failure);
});
var getOrThrow = /* @__PURE__ */ getOrThrowWith(identity);

// node_modules/effect/dist/Tuple.js
var makeEquivalence = Tuple;

// node_modules/effect/dist/Iterable.js
var headUnsafe = (self) => {
  const iterator = self[Symbol.iterator]();
  const result = iterator.next();
  if (result.done)
    throw new Error("headUnsafe: empty iterable");
  return result.value;
};
var constEmpty = {
  [Symbol.iterator]() {
    return constEmptyIterator;
  }
};
var constEmptyIterator = {
  next() {
    return {
      done: true,
      value: undefined
    };
  }
};

// node_modules/effect/dist/Record.js
var has = /* @__PURE__ */ dual(2, (self, key) => Object.hasOwn(self, key));
var keys = (self) => Object.keys(self);
var isSubrecordBy = (equivalence) => dual(2, (self, that) => {
  for (const key of keys(self)) {
    if (!has(that, key) || !equivalence(self[key], that[key])) {
      return false;
    }
  }
  return true;
});
var makeEquivalence2 = (equivalence) => {
  const is = isSubrecordBy(equivalence);
  return (self, that) => is(self, that) && is(that, self);
};

// node_modules/effect/dist/Array.js
var Array2 = globalThis.Array;
var fromIterable = (collection) => Array2.isArray(collection) ? collection : Array2.from(collection);
var isArray = Array2.isArray;
var isArrayNonEmpty2 = isArrayNonEmpty;
var isReadonlyArrayNonEmpty = isArrayNonEmpty;
function isCanonicalArrayIndex(key) {
  const index = Number(key);
  return String(index) === key && Number.isInteger(index) && index >= 0 && index < 2 ** 32 - 1;
}
var sort = /* @__PURE__ */ dual(2, (self, O) => {
  const out = Array2.from(self);
  return out.includes(undefined) ? sortWith(out, identity, O) : out.sort(O);
});
var sortWith = /* @__PURE__ */ dual(3, (self, f, order) => Array2.from(self).map((a) => [a, f(a)]).sort(([, a], [, b]) => order(a, b)).map(([_]) => _));
var empty2 = () => [];
var of = (a) => [a];
var map2 = /* @__PURE__ */ dual(2, (self, f) => self.map(f));
var makeEquivalence3 = Array_;

// node_modules/effect/dist/Duration.js
var TypeId4 = "~effect/Duration";
var bigint0 = /* @__PURE__ */ BigInt(0);
var bigint1 = /* @__PURE__ */ BigInt(1);
var bigint2 = /* @__PURE__ */ BigInt(2);
var bigint10 = /* @__PURE__ */ BigInt(10);
var bigint1e3 = /* @__PURE__ */ BigInt(1000);
var bigint1e6 = /* @__PURE__ */ BigInt(1e6);
var bigint1e9 = /* @__PURE__ */ BigInt(1e9);
var bigintNanosPerMinute = /* @__PURE__ */ BigInt(60000000000);
var bigintNanosPerHour = /* @__PURE__ */ BigInt(3600000000000);
var bigintNanosPerDay = /* @__PURE__ */ BigInt(86400000000000);
var bigintNanosPerWeek = /* @__PURE__ */ BigInt(604800000000000);
var roundTiesAwayFromZero = (input) => BigInt(Math.sign(input) * Math.round(Math.abs(input)));
var roundMillisToNanos = (millis) => Number.isInteger(millis) ? BigInt(millis) * bigint1e6 : roundTiesAwayFromZero(millis * 1e6);
var fromNanosNumber = (nanos) => make4(Number.isFinite(nanos) ? roundTiesAwayFromZero(nanos) : nanos);
var nanosToUnit = (nanos, divisor) => {
  const value = Number(nanos);
  if (Number.isFinite(value))
    return value / divisor;
  const scale = BigInt(divisor);
  return Number(nanos / scale) + Number(nanos % scale) / divisor;
};
var parseNanos = (input, scale) => {
  const decimalIndex = input.indexOf(".");
  if (decimalIndex === -1)
    return BigInt(input) * scale;
  const isNegative = input[0] === "-";
  const fractional = input.slice(decimalIndex + 1);
  const fractionalScale = bigint10 ** BigInt(fractional.length);
  const scaled = (BigInt(input.slice(isNegative ? 1 : 0, decimalIndex)) * fractionalScale + BigInt(fractional)) * scale;
  return divideTiesAwayFromZero(isNegative ? -scaled : scaled, fractionalScale);
};
var divideTiesAwayFromZero = (numerator, denominator) => {
  const absolute = numerator < bigint0 ? -numerator : numerator;
  const rounded = absolute / denominator + (absolute % denominator * bigint2 >= denominator ? bigint1 : bigint0);
  return numerator < bigint0 ? -rounded : rounded;
};
var fromMillisString = (input, scale) => {
  const millis = Number(input) * scale;
  if (!Number.isFinite(millis))
    return make4(millis);
  const nanos = parseNanos(input, BigInt(scale) * bigint1e6);
  return make4(Number.isInteger(millis) && BigInt(millis) * bigint1e6 === nanos ? millis : nanos);
};
var DURATION_REGEXP = /^(-?\d+(?:\.\d+)?)\s+(nanos?|micros?|millis?|seconds?|minutes?|hours?|days?|weeks?)$/;
var fromInputUnsafe = (input) => {
  switch (typeof input) {
    case "number":
      return millis(input);
    case "bigint":
      return nanos(input);
    case "string": {
      if (input === "Infinity") {
        return infinity;
      }
      if (input === "-Infinity") {
        return negativeInfinity;
      }
      const match = DURATION_REGEXP.exec(input);
      if (!match)
        break;
      const [_, valueStr, unit] = match;
      if (unit === "nano" || unit === "nanos") {
        return nanos(parseNanos(valueStr, bigint1));
      }
      if (unit === "micro" || unit === "micros") {
        return nanos(parseNanos(valueStr, bigint1e3));
      }
      switch (unit) {
        case "milli":
        case "millis":
          return fromMillisString(valueStr, 1);
        case "second":
        case "seconds":
          return fromMillisString(valueStr, 1000);
        case "minute":
        case "minutes":
          return fromMillisString(valueStr, 60000);
        case "hour":
        case "hours":
          return fromMillisString(valueStr, 3600000);
        case "day":
        case "days":
          return fromMillisString(valueStr, 86400000);
        case "week":
        case "weeks":
          return fromMillisString(valueStr, 604800000);
      }
      break;
    }
    case "object": {
      if (input === null)
        break;
      if (TypeId4 in input)
        return input;
      if (Array.isArray(input)) {
        if (input.length !== 2 || !input.every(isNumber)) {
          return invalid(input);
        }
        if (Number.isNaN(input[0]) || Number.isNaN(input[1])) {
          return zero;
        }
        if (input[0] === -Infinity || input[1] === -Infinity) {
          return negativeInfinity;
        }
        if (input[0] === Infinity || input[1] === Infinity) {
          return infinity;
        }
        const nanos = input[0] * 1e9 + input[1];
        return Number.isFinite(nanos) && Number.isInteger(input[0]) && Number.isInteger(input[1]) ? make4(BigInt(input[0]) * bigint1e9 + BigInt(input[1])) : fromNanosNumber(nanos);
      }
      const obj = input;
      let millis = 0;
      if (obj.weeks)
        millis += obj.weeks * 604800000;
      if (obj.days)
        millis += obj.days * 86400000;
      if (obj.hours)
        millis += obj.hours * 3600000;
      if (obj.minutes)
        millis += obj.minutes * 60000;
      if (obj.seconds)
        millis += obj.seconds * 1000;
      if (obj.milliseconds)
        millis += obj.milliseconds;
      if (!obj.microseconds && !obj.nanoseconds) {
        if (!Number.isFinite(millis))
          return make4(millis);
        const exact = sumObjectNanos(obj);
        return exact === undefined || BigInt(millis) * bigint1e6 === exact ? make4(millis) : make4(exact);
      }
      const nanos = millis * 1e6 + (obj.microseconds ?? 0) * 1000 + (obj.nanoseconds ?? 0);
      const exact = Number.isFinite(nanos) ? sumObjectNanos(obj) : undefined;
      return exact === undefined ? fromNanosNumber(nanos) : make4(exact);
    }
  }
  return invalid(input);
};
var isIntegerOrUnset = (n) => !n || Number.isInteger(n);
var sumObjectNanos = (obj) => {
  if (!isIntegerOrUnset(obj.weeks) || !isIntegerOrUnset(obj.days) || !isIntegerOrUnset(obj.hours) || !isIntegerOrUnset(obj.minutes) || !isIntegerOrUnset(obj.seconds) || !isIntegerOrUnset(obj.milliseconds) || !isIntegerOrUnset(obj.microseconds) || !isIntegerOrUnset(obj.nanoseconds))
    return;
  let nanos = bigint0;
  if (obj.weeks)
    nanos += BigInt(obj.weeks) * bigintNanosPerWeek;
  if (obj.days)
    nanos += BigInt(obj.days) * bigintNanosPerDay;
  if (obj.hours)
    nanos += BigInt(obj.hours) * bigintNanosPerHour;
  if (obj.minutes)
    nanos += BigInt(obj.minutes) * bigintNanosPerMinute;
  if (obj.seconds)
    nanos += BigInt(obj.seconds) * bigint1e9;
  if (obj.milliseconds)
    nanos += BigInt(obj.milliseconds) * bigint1e6;
  if (obj.microseconds)
    nanos += BigInt(obj.microseconds) * bigint1e3;
  if (obj.nanoseconds)
    nanos += BigInt(obj.nanoseconds);
  return nanos;
};
var invalid = (input) => {
  throw new Error(`Invalid Input: ${input}`);
};
var zeroDurationValue = {
  _tag: "Millis",
  millis: 0
};
var infinityDurationValue = {
  _tag: "Infinity"
};
var negativeInfinityDurationValue = {
  _tag: "NegativeInfinity"
};
var DurationProto = {
  [TypeId4]: TypeId4,
  [symbol]() {
    switch (this.value._tag) {
      case "Millis":
        return hash(roundMillisToNanos(this.value.millis));
      case "Nanos":
        return hash(this.value.nanos);
      default:
        return structure(this.value);
    }
  },
  [symbol2](that) {
    return isDuration(that) && equals2(this, that);
  },
  toString() {
    switch (this.value._tag) {
      case "Infinity":
        return "Infinity";
      case "NegativeInfinity":
        return "-Infinity";
      case "Nanos":
        return `${this.value.nanos} nanos`;
      case "Millis":
        return `${this.value.millis} millis`;
    }
  },
  toJSON() {
    switch (this.value._tag) {
      case "Millis":
        return {
          _id: "Duration",
          _tag: "Millis",
          millis: this.value.millis
        };
      case "Nanos":
        return {
          _id: "Duration",
          _tag: "Nanos",
          nanos: String(this.value.nanos)
        };
      case "Infinity":
        return {
          _id: "Duration",
          _tag: "Infinity"
        };
      case "NegativeInfinity":
        return {
          _id: "Duration",
          _tag: "NegativeInfinity"
        };
    }
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var make4 = (input) => {
  const duration = Object.create(DurationProto);
  if (typeof input === "number") {
    if (isNaN(input) || input === 0 || Object.is(input, -0)) {
      duration.value = zeroDurationValue;
    } else if (!Number.isFinite(input)) {
      duration.value = input > 0 ? infinityDurationValue : negativeInfinityDurationValue;
    } else if (!Number.isInteger(input)) {
      duration.value = {
        _tag: "Nanos",
        nanos: roundMillisToNanos(input)
      };
    } else {
      duration.value = {
        _tag: "Millis",
        millis: input
      };
    }
  } else if (input === bigint0) {
    duration.value = zeroDurationValue;
  } else {
    duration.value = {
      _tag: "Nanos",
      nanos: input
    };
  }
  return duration;
};
var isDuration = (u) => hasProperty2(u, TypeId4);
var isFinite = (self) => self.value._tag !== "Infinity" && self.value._tag !== "NegativeInfinity";
var zero = /* @__PURE__ */ make4(0);
var infinity = /* @__PURE__ */ make4(Infinity);
var negativeInfinity = /* @__PURE__ */ make4(-Infinity);
var nanos = (nanos) => make4(nanos);
var millis = (millis) => make4(millis);
var seconds = (seconds) => make4(seconds * 1000);
var toMillis = (self) => match3(fromInputUnsafe(self), {
  onMillis: identity,
  onNanos: (nanos) => nanosToUnit(nanos, 1e6),
  onInfinity: () => Infinity,
  onNegativeInfinity: () => -Infinity
});
var toNanosUnsafe = (input) => {
  const self = fromInputUnsafe(input);
  switch (self.value._tag) {
    case "Infinity":
    case "NegativeInfinity":
      throw new Error("Cannot convert infinite duration to nanos");
    case "Nanos":
      return self.value.nanos;
    case "Millis":
      return roundMillisToNanos(self.value.millis);
  }
};
var match3 = /* @__PURE__ */ dual(2, (self, options) => {
  switch (self.value._tag) {
    case "Millis":
      return options.onMillis(self.value.millis);
    case "Nanos":
      return options.onNanos(self.value.nanos);
    case "Infinity":
      return options.onInfinity();
    case "NegativeInfinity":
      return (options.onNegativeInfinity ?? options.onInfinity)();
  }
});
var matchPair = /* @__PURE__ */ dual(3, (self, that, options) => {
  if (self.value._tag === "Infinity" || self.value._tag === "NegativeInfinity" || that.value._tag === "Infinity" || that.value._tag === "NegativeInfinity")
    return options.onInfinity(self, that);
  if (self.value._tag === "Millis") {
    return that.value._tag === "Millis" ? options.onMillis(self.value.millis, that.value.millis) : options.onNanos(toNanosUnsafe(self), that.value.nanos);
  } else {
    return options.onNanos(self.value.nanos, toNanosUnsafe(that));
  }
});
var Order = /* @__PURE__ */ make2((self, that) => matchPair(self, that, {
  onMillis: (self, that) => self < that ? -1 : self > that ? 1 : 0,
  onNanos: (self, that) => self < that ? -1 : self > that ? 1 : 0,
  onInfinity: (self, that) => {
    if (self.value._tag === that.value._tag)
      return 0;
    if (self.value._tag === "Infinity")
      return 1;
    if (self.value._tag === "NegativeInfinity")
      return -1;
    if (that.value._tag === "Infinity")
      return -1;
    return 1;
  }
}));
var Equivalence = (self, that) => matchPair(self, that, {
  onMillis: (self, that) => self === that,
  onNanos: (self, that) => self === that,
  onInfinity: (self, that) => self.value._tag === that.value._tag
});
var min2 = /* @__PURE__ */ min(Order);
var equals2 = /* @__PURE__ */ dual(2, (self, that) => Equivalence(self, that));

// node_modules/effect/dist/Filter.js
var toOption = (self) => (input) => {
  const result = self(input);
  return isFailure2(result) ? none2() : some2(result.success);
};

// node_modules/effect/dist/Scheduler.js
var defaultScheduler;
var getDefaultScheduler = () => defaultScheduler ??= new MixedScheduler;
var setMicrotask = (f) => {
  let cancelled = false;
  Promise.resolve().then(() => {
    if (!cancelled)
      f();
  });
  return () => {
    cancelled = true;
  };
};
var postTask = (scheduler, f) => {
  let cancelled = false;
  scheduler.postTask(() => {
    if (cancelled)
      return;
    try {
      f();
    } catch (error) {
      setTimeout(() => {
        throw error;
      }, 0);
    }
  });
  return () => {
    cancelled = true;
  };
};
var channel;
var makeChannel = () => {
  const tasks = [];
  const {
    port1,
    port2
  } = new MessageChannel;
  port1.onmessage = () => tasks.shift()();
  return {
    postTask(task) {
      port2.postMessage(0);
      tasks.push(task);
    }
  };
};
var setTimer = typeof globalThis.setImmediate === "function" ? (f) => {
  const timer = globalThis.setImmediate(f);
  return () => globalThis.clearImmediate(timer);
} : (f) => {
  const scheduler = globalThis.scheduler;
  if (typeof scheduler?.postTask === "function")
    return postTask(scheduler, f);
  if ("onmessage" in globalThis && typeof MessageChannel === "function") {
    return postTask(channel ??= makeChannel(), f);
  }
  const timer = setTimeout(f, 0);
  return () => clearTimeout(timer);
};
var setImmediate2 = (f) => {
  try {
    return setTimer(f);
  } catch {
    return setMicrotask(f);
  }
};

class MixedScheduler {
  executionMode;
  setImmediate;
  constructor(executionMode = "async", setImmediateFn) {
    this.executionMode = executionMode;
    this.setImmediate = setImmediateFn ?? (executionMode === "sync" ? setMicrotask : setImmediate2);
  }
  shouldYield(fiber) {
    return fiber.currentOpCount >= fiber.cache.maxOpsBeforeYield;
  }
  makeDispatcher() {
    return new MixedSchedulerDispatcher(this.setImmediate);
  }
}

class MixedSchedulerDispatcher {
  buckets = [];
  running = undefined;
  setImmediate;
  constructor(setImmediateFn) {
    this.setImmediate = setImmediateFn;
  }
  scheduleTask(task, priority) {
    const buckets = this.buckets;
    let index = 0;
    while (index < buckets.length && buckets[index][0] < priority)
      index++;
    if (index === buckets.length) {
      buckets.push([priority, [task]]);
    } else if (buckets[index][0] === priority) {
      buckets[index][1].push(task);
    } else {
      buckets.splice(index, 0, [priority, [task]]);
    }
    this.running ??= this.setImmediate(this.afterScheduled);
  }
  afterScheduled = () => {
    this.running = undefined;
    this.runTasks();
  };
  runTasks() {
    const buckets = this.buckets;
    this.buckets = [];
    for (let i = 0;i < buckets.length; i++) {
      const toRun = buckets[i][1];
      for (let j = 0;j < toRun.length; j++) {
        toRun[j]();
      }
    }
  }
  flush() {
    while (this.buckets.length > 0) {
      this.running?.();
      this.running = undefined;
      this.runTasks();
    }
  }
}

// node_modules/effect/dist/Data.js
var taggedEnum = () => new Proxy({}, {
  get(_target, tag, _receiver) {
    if (tag === "$is") {
      return isTagged;
    } else if (tag === "$match") {
      return taggedMatch;
    }
    return (props) => ({
      ...props,
      _tag: tag
    });
  }
});
function taggedMatch() {
  if (arguments.length === 1) {
    const cases = arguments[0];
    return function(value) {
      return cases[value._tag](value);
    };
  }
  const value = arguments[0];
  const cases = arguments[1];
  return cases[value._tag](value);
}
var Error3 = Error2;
var TaggedError2 = TaggedError;

// node_modules/effect/dist/encoding/EncodingError.js
var EncodingErrorTypeId = "~effect/encoding/EncodingError";

class EncodingError extends (/* @__PURE__ */ TaggedError2("EncodingError")) {
  [EncodingErrorTypeId] = EncodingErrorTypeId;
}

// node_modules/effect/dist/encoding/Hex.js
var random2 = (length) => {
  switch (length) {
    case 16:
      return random16();
    case 32:
      return random32();
    default: {
      let result = "";
      for (let i = length >>> 3;i > 0; i--) {
        result += random8();
      }
      return result;
    }
  }
};
var hexCharCodes = /* @__PURE__ */ Uint8Array.from("0123456789abcdef", (c) => c.charCodeAt(0));
var randomWord = () => Math.random() * 4294967296 >>> 0;
var random8 = () => {
  const a = randomWord();
  return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15]);
};
var random16 = () => {
  const a = randomWord();
  const b = randomWord();
  return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15], hexCharCodes[b >>> 28], hexCharCodes[b >>> 24 & 15], hexCharCodes[b >>> 20 & 15], hexCharCodes[b >>> 16 & 15], hexCharCodes[b >>> 12 & 15], hexCharCodes[b >>> 8 & 15], hexCharCodes[b >>> 4 & 15], hexCharCodes[b & 15]);
};
var random32 = () => {
  const a = randomWord();
  const b = randomWord();
  const c = randomWord();
  const d = randomWord();
  return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15], hexCharCodes[b >>> 28], hexCharCodes[b >>> 24 & 15], hexCharCodes[b >>> 20 & 15], hexCharCodes[b >>> 16 & 15], hexCharCodes[b >>> 12 & 15], hexCharCodes[b >>> 8 & 15], hexCharCodes[b >>> 4 & 15], hexCharCodes[b & 15], hexCharCodes[c >>> 28], hexCharCodes[c >>> 24 & 15], hexCharCodes[c >>> 20 & 15], hexCharCodes[c >>> 16 & 15], hexCharCodes[c >>> 12 & 15], hexCharCodes[c >>> 8 & 15], hexCharCodes[c >>> 4 & 15], hexCharCodes[c & 15], hexCharCodes[d >>> 28], hexCharCodes[d >>> 24 & 15], hexCharCodes[d >>> 20 & 15], hexCharCodes[d >>> 16 & 15], hexCharCodes[d >>> 12 & 15], hexCharCodes[d >>> 8 & 15], hexCharCodes[d >>> 4 & 15], hexCharCodes[d & 15]);
};

// node_modules/effect/dist/Tracer.js
var ParentSpanKey2 = "effect/Tracer/ParentSpan";

class ParentSpan extends (/* @__PURE__ */ Service()(ParentSpanKey2)) {
}
var make5 = (options) => options;
var DisablePropagation = /* @__PURE__ */ Reference("effect/Tracer/DisablePropagation", {
  defaultValue: constFalse
});
var CurrentTraceLevel = /* @__PURE__ */ Reference("effect/Tracer/CurrentTraceLevel", {
  defaultValue: () => "Info"
});
var MinimumTraceLevel = /* @__PURE__ */ Reference("effect/Tracer/MinimumTraceLevel", {
  defaultValue: () => "All"
});
var nativeTracer = /* @__PURE__ */ make5({
  span: (options) => new NativeSpan(options)
});

class NativeSpan {
  _tag = "Span";
  sampled;
  name;
  parent;
  annotations;
  links;
  startTime;
  kind;
  status;
  _traceId = undefined;
  _spanId = undefined;
  _attributes = undefined;
  _events = undefined;
  constructor(options) {
    this.name = options.name;
    this.parent = options.parent;
    this.annotations = options.annotations;
    this.links = options.links;
    this.startTime = options.startTime;
    this.kind = options.kind;
    this.sampled = options.sampled;
    this.status = {
      _tag: "Started",
      startTime: options.startTime
    };
  }
  get traceId() {
    return this._traceId ??= getOrUndefined(this.parent)?.traceId ?? random2(32);
  }
  get spanId() {
    return this._spanId ??= random2(16);
  }
  get attributes() {
    return this._attributes ??= new Map;
  }
  get events() {
    return this._events ??= [];
  }
  end(endTime, exit) {
    if (this.status._tag === "Ended")
      return;
    this.status = {
      _tag: "Ended",
      endTime,
      exit,
      startTime: this.status.startTime
    };
  }
  attribute(key, value) {
    if (this.status._tag === "Ended")
      return;
    this.attributes.set(key, value);
  }
  event(name, startTime, attributes) {
    if (this.status._tag === "Ended")
      return;
    this.events.push([name, startTime, attributes ?? {}]);
  }
  addLinks(links) {
    if (this.status._tag === "Ended")
      return;
    this.links.push(...links);
  }
}

// node_modules/effect/dist/internal/references.js
var CurrentStackFrame = /* @__PURE__ */ Reference(CurrentStackFrameKey, {
  defaultValue: constUndefined
});
var TracerEnabled = /* @__PURE__ */ Reference(TracerEnabledKey, {
  defaultValue: () => defaultTracerEnabled
});
var TracerTimingEnabled = /* @__PURE__ */ Reference("effect/References/TracerTimingEnabled", {
  defaultValue: constTrue
});
var TracerSpanAnnotations = /* @__PURE__ */ Reference("effect/References/TracerSpanAnnotations", {
  defaultValue: () => ({})
});
var TracerSpanLinks = /* @__PURE__ */ Reference("effect/References/TracerSpanLinks", {
  defaultValue: () => []
});
var CurrentLogAnnotations = /* @__PURE__ */ Reference("effect/References/CurrentLogAnnotations", {
  defaultValue: () => ({})
});
var UnhandledLogLevel = /* @__PURE__ */ Reference("effect/References/UnhandledLogLevel", {
  defaultValue: () => "Error"
});
var CurrentLogSpans = /* @__PURE__ */ Reference("effect/References/CurrentLogSpans", {
  defaultValue: () => []
});

// node_modules/effect/dist/internal/tracer.js
var addSpanStackTrace = (options) => {
  if (options?.captureStackTrace === false) {
    return options;
  } else if (options?.captureStackTrace !== undefined && typeof options.captureStackTrace !== "boolean") {
    return options;
  }
  const limit = getStackTraceLimit();
  if (limit === 0 && options?.captureStackTrace !== true) {
    return {
      ...options,
      captureStackTrace: false
    };
  }
  setStackTraceLimit(3);
  const traceError = new Error;
  setStackTraceLimit(limit);
  return {
    ...options,
    captureStackTrace: spanCleaner(() => traceError.stack)
  };
};
var makeStackCleaner = (line) => (stack) => {
  let cache;
  return () => {
    if (cache !== undefined)
      return cache;
    const trace = stack();
    if (!trace)
      return;
    const lines = trace.split(`
`);
    if (lines[line] !== undefined) {
      cache = lines[line].trim();
      return cache;
    }
  };
};
var spanCleaner = /* @__PURE__ */ makeStackCleaner(3);

// node_modules/effect/dist/internal/effect.js
class Interrupt extends ReasonBase {
  constructor(fiberId, annotations = constEmptyAnnotations) {
    super("Interrupt", annotations, "Interrupted");
    this.fiberId = fiberId;
  }
  toString() {
    return `Interrupt(${this.fiberId})`;
  }
  toJSON() {
    return {
      _tag: "Interrupt",
      fiberId: this.fiberId
    };
  }
  [symbol2](that) {
    return isInterruptReason(that) && this.fiberId === that.fiberId && this.annotations === that.annotations;
  }
  [symbol]() {
    return string(`${this._tag}:${this.fiberId}`);
  }
}
var causeInterrupt = (fiberId) => new CauseImpl([new Interrupt(fiberId)]);
var hasFails = (self) => self.reasons.some(isFailReason);
var findError = (self) => {
  for (let i = 0;i < self.reasons.length; i++) {
    const reason = self.reasons[i];
    if (reason._tag === "Fail") {
      return succeed2(reason.error);
    }
  }
  return fail2(self);
};
var findErrorOption = /* @__PURE__ */ toOption(findError);
var hasDies = (self) => self.reasons.some(isDieReason);
var causeElectDefects = (self) => hasDies(self) && hasFails(self) ? causeFromReasons(self.reasons.map((reason) => reason._tag === "Fail" && !isDone(reason.error) ? new Die(reason.error, reason.annotations) : reason)) : self;
var findRecoverableError = (self) => hasDies(self) ? fail2(causeElectDefects(self)) : findError(self);
var hasInterrupts = (self) => self.reasons.some(isInterruptReason);
var causeFilterInterruptors = (self) => {
  let interruptors;
  for (let i = 0;i < self.reasons.length; i++) {
    const f = self.reasons[i];
    if (f._tag !== "Interrupt")
      continue;
    interruptors ??= new Set;
    if (f.fiberId !== undefined) {
      interruptors.add(f.fiberId);
    }
  }
  return interruptors ? succeed2(interruptors) : fail2(self);
};
var hasInterruptsOnly = (self) => self.reasons.length > 0 && self.reasons.every(isInterruptReason);
var reasonAnnotations = (self) => makeUnsafe(self.annotations);
var causeMap = /* @__PURE__ */ dual(2, (self, f) => {
  let hasFail = false;
  const failures = self.reasons.map((failure) => {
    if (isFailReason(failure)) {
      hasFail = true;
      return new Fail(f(failure.error), failure.annotations);
    }
    return failure;
  });
  return hasFail ? causeFromReasons(failures) : self;
});
var causeSquash = (self) => {
  let die;
  for (const reason of self.reasons) {
    if (reason._tag === "Fail")
      return reason.error;
    if (reason._tag === "Die")
      die ??= reason;
  }
  if (die !== undefined)
    return die.defect;
  if (self.reasons.length > 0)
    return new globalThis.Error("All fibers interrupted without error");
  return new globalThis.Error("Empty cause");
};
var causePrettyErrors = (self, options) => {
  const errors = [];
  const interrupts = [];
  if (self.reasons.length === 0)
    return errors;
  const prevStackLimit = getStackTraceLimit();
  if (prevStackLimit !== 0)
    setStackTraceLimit(1);
  try {
    for (const failure of self.reasons) {
      if (failure._tag === "Interrupt") {
        interrupts.push(failure);
        continue;
      }
      errors.push(causePrettyError(failure._tag === "Die" ? failure.defect : failure.error, failure.annotations, options));
    }
    if (errors.length === 0) {
      const cause = new Error("The fiber was interrupted by:");
      cause.name = "InterruptCause";
      cause.stack = interruptCauseStack(cause, interrupts);
      const error = new globalThis.Error("All fibers interrupted without error", {
        cause
      });
      error.name = "InterruptError";
      error.stack = `${error.name}: ${error.message}`;
      errors.push(causePrettyError(error, interrupts[0].annotations, options));
    }
  } finally {
    if (prevStackLimit !== 0)
      setStackTraceLimit(prevStackLimit);
  }
  return errors;
};
var causePrettyError = (original, annotations, options, seen = new Set) => {
  const kind = typeof original;
  let error;
  if (original && kind === "object") {
    seen.add(original);
    const cause = original.cause;
    error = new globalThis.Error(causePrettyMessage(original), {
      cause: cause !== undefined && !seen.has(cause) ? causePrettyError(cause, undefined, undefined, seen) : undefined
    });
    if (typeof original.name === "string") {
      error.name = original.name;
    }
    if (typeof original.stack === "string") {
      error.stack = cleanErrorStack(original.stack, error, annotations);
    } else {
      const stack = `${error.name}: ${error.message}`;
      error.stack = annotations ? addStackAnnotations(stack, annotations) : stack;
    }
    if (options?.includeCauseInStack) {
      error.stack = renderPrettyError(error);
    }
    for (const key of Object.keys(original)) {
      if (!(key in error)) {
        error[key] = original[key];
      }
    }
  } else {
    error = new globalThis.Error(!original ? `Unknown error: ${original}` : kind === "string" ? original : formatJson(original));
    const stack = `${error.name}: ${error.message}`;
    error.stack = annotations ? addStackAnnotations(stack, annotations) : stack;
  }
  return error;
};
var causePrettyMessage = (u) => {
  if (typeof u.message === "string") {
    return u.message;
  } else if (typeof u.toString === "function" && u.toString !== Object.prototype.toString && u.toString !== Array.prototype.toString) {
    try {
      return u.toString();
    } catch {}
  }
  return formatJson(u);
};
var locationRegExp = /\((.*)\)/g;
var cleanErrorStack = (stack, error, annotations) => {
  const message = `${error.name}: ${error.message}`;
  const lines = (stack.startsWith(message) ? stack.slice(message.length) : stack).split(`
`);
  const out = [message];
  for (let i = 1;i < lines.length; i++) {
    if (/Generator\.next|~effect\/(?:Effect|Utils)/.test(lines[i])) {
      break;
    }
    out.push(lines[i]);
  }
  return annotations ? addStackAnnotations(out.join(`
`), annotations) : out.join(`
`);
};
var addStackAnnotations = (stack, annotations) => {
  const frame = annotations?.get(StackTraceKey);
  if (frame) {
    stack = `${stack}
${currentStackTrace(frame)}`;
  }
  return stack;
};
var interruptCauseStack = (error, interrupts) => {
  const out = [`${error.name}: ${error.message}`];
  for (const current of interrupts) {
    const fiberId = current.fiberId !== undefined ? `#${current.fiberId}` : "unknown";
    const frame = current.annotations.get(InterruptorStackTrace.key);
    out.push(`    at fiber (${fiberId})`);
    if (frame)
      out.push(currentStackTrace(frame));
  }
  return out.join(`
`);
};
var currentStackTrace = (frame) => {
  const out = [];
  let current = frame;
  let i = 0;
  while (current && i < 10) {
    const stack = current.stack();
    if (stack) {
      const locationMatchAll = stack.matchAll(locationRegExp);
      let match = false;
      for (const [, location2] of locationMatchAll) {
        match = true;
        out.push(`    at ${current.name} (${location2})`);
      }
      if (!match) {
        out.push(`    at ${current.name} (${stack.replace(/^at /, "")})`);
      }
    } else {
      out.push(`    at ${current.name}`);
    }
    current = current.parent;
    i++;
  }
  return out.join(`
`);
};
var causePretty = (cause) => causePrettyErrors(cause).map(renderPrettyError).join(`
`);
var renderPrettyError = (e) => e.cause ? `${e.stack} {
${renderErrorCause(e.cause, "  ")}
}` : e.stack;
var renderErrorCause = (cause, prefix) => {
  const lines = cause.stack.split(`
`);
  let stack = `${prefix}[cause]: ${lines[0]}`;
  for (let i = 1, len = lines.length;i < len; i++) {
    stack += `
${prefix}${lines[i]}`;
  }
  if (cause.cause) {
    stack += ` {
${renderErrorCause(cause.cause, `${prefix}  `)}
${prefix}}`;
  }
  return stack;
};
var FiberTypeId = "~effect/Fiber";
var fiberVariance = {
  _A: identity,
  _E: identity
};
var nextFiberId = 0;
var AsyncResource = /* @__PURE__ */ (() => {
  try {
    return globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncResource;
  } catch {
    return;
  }
})();
var captureAsyncContext = () => AsyncResource === undefined ? undefined : new AsyncResource("effect/Fiber");
var getCurrentFiber = () => globalThis[currentFiberTypeId];

class FiberImpl {
  constructor(context, interruptible = true, parent) {
    this.setContext(context);
    this.id = ++nextFiberId;
    this.currentOpCount = 0;
    this.interruptible = interruptible;
    this._stack = [];
    this._observers = undefined;
    this._exit = undefined;
    this._children = undefined;
    this._interruptedCause = undefined;
    this._yielded = undefined;
    this._autoYielded = false;
    this._running = false;
    this._deferredInterrupt = false;
    this._parent = undefined;
    this._asyncContext = undefined;
    this.cache.runtimeMetrics?.recordFiberStart(this.context);
    this.supervisor = this.cache.supervisor;
    this.supervisor?.onStart(this, parent);
  }
  get [FiberTypeId]() {
    return fiberVariance;
  }
  get currentDispatcher() {
    return this._dispatcher ??= this.cache.scheduler.makeDispatcher();
  }
  getRef(ref) {
    return getReferenceUnsafe(this.context, ref);
  }
  addObserver(cb) {
    if (this._exit) {
      cb(this._exit);
      return constVoid;
    }
    (this._observers ??= []).push(cb);
    return () => this.removeObserver(cb);
  }
  removeObserver(cb) {
    if (this._exit || this._observers === undefined)
      return;
    const index = this._observers.indexOf(cb);
    if (index >= 0) {
      this._observers.splice(index, 1);
    }
  }
  interruptUnsafe(fiberId, annotations) {
    if (this._exit) {
      return;
    }
    let cause = causeInterrupt(fiberId);
    if (this.cache.stackFrame) {
      cause = causeAnnotateMap(cause, new Map([[StackTraceKey, this.cache.stackFrame]]));
    }
    if (annotations) {
      cause = causeAnnotateMap(cause, annotations.mapUnsafe);
    }
    this._interruptedCause = this._interruptedCause ? causeAddInterrupts(this._interruptedCause, cause) : cause;
    if (this.interruptible) {
      if (this._running) {
        this._deferredInterrupt = true;
      } else {
        this.evaluate(failCause(this._interruptedCause));
      }
    }
  }
  pollUnsafe() {
    return this._exit;
  }
  evaluate(effect) {
    if (this._exit) {
      return;
    } else if (this._asyncContext !== undefined) {
      const asyncContext = this._asyncContext;
      this._asyncContext = undefined;
      let entered = false;
      try {
        return asyncContext.runInAsyncScope(() => {
          entered = true;
          return this.evaluate(effect);
        });
      } catch (error) {
        if (entered)
          throw error;
      } finally {
        asyncContext.emitDestroy();
      }
      return this.evaluate(effect);
    } else if (this._yielded !== undefined) {
      const yielded = this._yielded;
      this._yielded = undefined;
      yielded();
    }
    const exit = this.runLoop(effect);
    if (exit === Yield) {
      this._asyncContext = captureAsyncContext();
      return;
    }
    const interruptChildren = fiberMiddleware.interruptChildren && fiberMiddleware.interruptChildren(this, exit);
    if (interruptChildren !== undefined) {
      this.interruptible = false;
      return this.evaluate(interruptChildren);
    }
    this._exit = exit;
    this.cache.runtimeMetrics?.recordFiberEnd(this.context, exit);
    if (this._parent) {
      this._parent._children?.delete(this);
      this._parent = undefined;
    }
    this.supervisor?.onEnd(this, exit);
    if (this._observers !== undefined) {
      const observers = this._observers;
      this._observers = undefined;
      for (let i = 0;i < observers.length; i++) {
        observers[i](exit);
      }
    }
    this._children = undefined;
    this.context = empty();
    const cache = this.cache;
    if (cache.span !== undefined || cache.stackFrame !== undefined) {
      this.cache = {
        ...cache,
        span: undefined,
        stackFrame: undefined
      };
    }
  }
  runLoop(effect) {
    const prevFiber = globalThis[currentFiberTypeId];
    globalThis[currentFiberTypeId] = this;
    const prevRunning = this._running;
    this._running = true;
    let yielding = false;
    let resuming = this._autoYielded;
    this._autoYielded = false;
    let current = effect;
    this.currentOpCount = resuming ? 1 : 0;
    try {
      while (true) {
        try {
          if (this._deferredInterrupt) {
            this._deferredInterrupt = false;
            current = failCause(this._interruptedCause);
          }
          this.currentOpCount++;
          const cache = this.cache;
          if (!resuming && !yielding && !cache.preventYield && cache.scheduler.shouldYield(this)) {
            yielding = true;
            current = this.yieldNow(current, 0, true);
          } else {
            resuming = false;
            current = cache.tracerContext ? cache.tracerContext(current, this) : current[evaluate](this);
          }
          if (current === Yield) {
            const yielded = this._yielded;
            if (ExitTypeId in yielded) {
              this._deferredInterrupt = false;
              this._yielded = undefined;
              return yielded;
            } else if (this._deferredInterrupt) {
              this._yielded = undefined;
              yielded();
              continue;
            }
            return Yield;
          }
        } catch (error) {
          if (!hasProperty(current, evaluate)) {
            this._stack.length = 0;
            return exitDie(`Fiber.runLoop: Not a valid effect: ${String(current)}`);
          }
          current = exitDie(error);
        }
      }
    } finally {
      this._running = prevRunning;
      globalThis[currentFiberTypeId] = prevFiber;
    }
  }
  getCont(symbol) {
    if (this._deferredInterrupt) {
      this._deferredInterrupt = false;
      return deferredInterruptCont;
    }
    while (true) {
      const op = this._stack.pop();
      if (!op)
        return;
      const all = op[contAll];
      if (all !== undefined) {
        const cont = all.call(op, this);
        if (cont) {
          cont[symbol] = cont;
          return cont;
        }
      }
      if (op[symbol])
        return op;
    }
  }
  succeedWith(value) {
    if ((++this.currentOpCount & maxInlineSteps - 1) === 0) {
      return exitSucceed(value);
    }
    const cont = this.getCont(contA);
    return cont ? cont[contA](value, this) : this.yieldWith(exitSucceed(value));
  }
  yieldWith(value) {
    this._yielded = value;
    return Yield;
  }
  yieldNow(effect, priority = 0, automatic = false, dispatcher = this.currentDispatcher) {
    let resumed = false;
    dispatcher.scheduleTask(() => {
      if (resumed)
        return;
      this._autoYielded = automatic;
      this.evaluate(effect);
    }, priority);
    return this.yieldWith(() => {
      resumed = true;
    });
  }
  children() {
    return this._children ??= new Set;
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
  setContext(context) {
    const previous = this.context;
    this.context = context;
    if (previous !== undefined && hasSameCache(previous, context))
      return;
    const root = context.cacheRoot;
    const cache = root._fiberCache ??= deriveFiberContextCache(previous, context) ?? makeFiberContextCache(context);
    if (this.cache?.scheduler !== cache.scheduler) {
      this._dispatcher = undefined;
    }
    this.cache = cache;
  }
  get currentSpanLocal() {
    const span = this.cache.span;
    return span?._tag === "Span" ? span : undefined;
  }
}
var deriveFiberContextCache = (previous, context) => {
  const overlay = context.overlay;
  const cache = previous?.cacheRoot._fiberCache;
  if (cache === undefined || overlay === undefined || overlay.parent !== previous.overlay || context.base !== previous.base)
    return;
  if (overlay.key === ParentSpanKey)
    return {
      ...cache,
      span: overlay.value
    };
  if (overlay.key === CurrentStackFrameKey)
    return {
      ...cache,
      stackFrame: overlay.value
    };
};
var makeFiberContextCache = (context) => {
  const get = (key) => getOrUndefinedUnsafe(context, key);
  const currentTracer = get(TracerKey);
  return {
    scheduler: get(SchedulerKey) ?? getDefaultScheduler(),
    tracer: currentTracer,
    tracerContext: currentTracer?.["context"],
    tracerEnabled: get(TracerEnabledKey) ?? defaultTracerEnabled,
    span: get(ParentSpanKey),
    logLevel: get(CurrentLogLevelKey) ?? defaultCurrentLogLevel,
    minimumLogLevel: get(MinimumLogLevelKey) ?? defaultMinimumLogLevel,
    stackFrame: get(CurrentStackFrameKey),
    runtimeMetrics: get(FiberRuntimeMetricsKey),
    supervisor: get(SupervisorKey),
    maxOpsBeforeYield: get(MaxOpsBeforeYieldKey) ?? defaultMaxOpsBeforeYield,
    preventYield: get(PreventSchedulerYieldKey) ?? defaultPreventSchedulerYield
  };
};
var deferredInterruptCont = {
  [contA](_value, fiber) {
    return failCause(fiber._interruptedCause);
  },
  [contE](_cause, fiber) {
    return failCause(fiber._interruptedCause);
  }
};
var maxInlineSteps = 32;
var fiberMiddleware = {
  interruptChildren: undefined
};
var fiberStackAnnotations = (fiber) => {
  if (!fiber.cache.stackFrame)
    return;
  const annotations = new Map;
  annotations.set(InterruptorStackTrace.key, fiber.cache.stackFrame);
  return makeUnsafe(annotations);
};
var fiberInterruptChildren = (fiber, exit) => {
  if (fiber._children === undefined || fiber._children.size === 0) {
    return;
  }
  return flatMap2(fiberInterruptAll(fiber._children), () => exit);
};
var fiberAwait = (self) => {
  const impl = self;
  if (impl._exit)
    return succeed3(impl._exit);
  return callbackNoSignal((resume) => {
    if (impl._exit)
      return resume(succeed3(impl._exit));
    return sync(self.addObserver((exit) => resume(succeed3(exit))));
  }, impl);
};
var fiberAwaitAll = (self) => suspend(() => {
  const fibers = Array.from(self);
  return callbackNoSignal((resume) => {
    const exits = [];
    let cancel = undefined;
    function loop() {
      while (exits.length < fibers.length) {
        const fiber = fibers[exits.length];
        if (fiber._exit) {
          exits.push(fiber._exit);
          continue;
        }
        cancel = fiber.addObserver((exit) => {
          exits.push(exit);
          loop();
        });
        return;
      }
      resume(succeed3(exits));
    }
    loop();
    return sync(() => cancel?.());
  }, fibers);
});
var fiberJoin = (self) => {
  const impl = self;
  if (impl._exit)
    return impl._exit;
  return callbackNoSignal((resume) => {
    if (impl._exit)
      return resume(impl._exit);
    return sync(self.addObserver(resume));
  }, impl);
};
var fiberInterrupt = (self) => withFiber((fiber) => fiberInterruptAs(self, fiber.id));
var fiberInterruptAs = /* @__PURE__ */ dual((args) => hasProperty(args[0], FiberTypeId), (self, fiberId, annotations) => withFiber((parent) => {
  let ann = fiberStackAnnotations(parent);
  ann = ann && annotations ? merge(ann, annotations) : ann ?? annotations;
  self.interruptUnsafe(fiberId, ann);
  return asVoid(fiberAwait(self));
}));
var fiberInterruptAll = (fibers) => withFiber((parent) => {
  const annotations = fiberStackAnnotations(parent);
  let fiberArr = empty2();
  for (const fiber of fibers) {
    fiber.interruptUnsafe(parent.id, annotations);
    fiberArr.push(fiber);
  }
  return asVoid(fiberAwaitAll(fiberArr));
});
var succeed3 = exitSucceed;
var failCause = exitFailCause;
var fail3 = exitFail;
var sync = /* @__PURE__ */ makePrimitive({
  op: "Sync",
  [evaluate](fiber) {
    const thunk = this[args];
    const value = thunk();
    const cont = fiber.getCont(contA);
    return cont ? cont[contA](value, fiber) : fiber.yieldWith(exitSucceed(value));
  }
});
var suspend = /* @__PURE__ */ makePrimitive({
  op: "Suspend",
  [evaluate](_fiber) {
    const thunk = this[args];
    return thunk();
  }
});
var fromResult = /* @__PURE__ */ match2({
  onFailure: fail3,
  onSuccess: succeed3
});
var yieldNowWith = /* @__PURE__ */ makePrimitive({
  op: "Yield",
  [evaluate](fiber) {
    return fiber.yieldNow(exitVoid, this[args] ?? 0);
  }
});
var yieldNow = /* @__PURE__ */ yieldNowWith(0);
var succeedNone = /* @__PURE__ */ succeed3(/* @__PURE__ */ none2());
var failCauseSync = (evaluate) => suspend(() => failCause(evaluate()));
var die = (defect) => exitDie(defect);
var failSync = (error) => suspend(() => fail3(error()));
var void_ = /* @__PURE__ */ succeed3(undefined);
var try_2 = (options) => {
  const evaluate = typeof options === "function" ? options : options.try;
  const catcher = typeof options === "function" ? (cause) => new UnknownError(cause, "An error occurred in Effect.try") : options.catch;
  return suspend(() => {
    try {
      return succeed3(evaluate());
    } catch (err) {
      return fail3(catcher(err));
    }
  });
};
var promise = (evaluate) => callbackOptions(function(resume, signal) {
  evaluate(signal).then((a) => resume(succeed3(a)), (e) => resume(die(e)));
}, evaluate.length !== 0);
var tryPromise = (options) => {
  const f = typeof options === "function" ? options : options.try;
  const catcher = typeof options === "function" ? (cause) => new UnknownError(cause, "An error occurred in Effect.tryPromise") : options.catch;
  return callbackOptions(function(resume, signal) {
    const failWithCatch = (cause) => suspend(() => {
      try {
        return fail3(internalCall(() => catcher(cause)));
      } catch (err) {
        return die(err);
      }
    });
    try {
      f(signal).then((a) => resume(succeed3(a)), (e) => resume(failWithCatch(e)));
    } catch (err) {
      resume(failWithCatch(err));
    }
  }, f.length !== 0);
};
var callbackOptions = /* @__PURE__ */ function() {
  const Proto = /* @__PURE__ */ makePrimitiveProto({
    op: "Async",
    [evaluate](fiber) {
      let resumed = false;
      let yielded = false;
      const controller = this.withSignal ? new AbortController : undefined;
      const onCancel = this.register.call(fiber.cache.scheduler, (effect) => {
        if (resumed)
          return;
        resumed = true;
        if (yielded) {
          fiber.evaluate(effect);
        } else {
          yielded = effect;
        }
      }, controller?.signal);
      if (yielded !== false)
        return yielded;
      yielded = true;
      fiber.supervisor?.onBlock(fiber, this.blockedOn);
      fiber.yieldWith(() => {
        resumed = true;
        fiber.supervisor?.onUnblock(fiber);
      });
      const cancel = controller === undefined ? onCancel : suspend(() => {
        controller.abort();
        return onCancel ?? exitVoid;
      });
      if (cancel !== undefined)
        fiber._stack.push(asyncFinalizer(cancel));
      return Yield;
    }
  });
  const AsyncImpl = function(register, withSignal, blockedOn) {
    this.register = register;
    this.withSignal = withSignal;
    this.blockedOn = blockedOn;
  };
  AsyncImpl.prototype = Proto;
  return function(register, withSignal, blockedOn) {
    return new AsyncImpl(register, withSignal, blockedOn);
  };
}();
var asyncFinalizer = /* @__PURE__ */ makePrimitive({
  op: "AsyncFinalizer",
  [contAll](fiber) {
    if (fiber.interruptible) {
      fiber.interruptible = false;
      fiber._stack.push(setInterruptibleTrue);
    }
  },
  [contE](cause, _fiber) {
    return hasInterrupts(cause) ? new ContImpl(combineFinalizerCause(exitFailCause(cause), this[args]), returnPayload, failCause(cause)) : failCause(cause);
  }
});
var callback = (register, options) => callbackOptions(register, register.length >= 2, options?.blockedOn);
var callbackNoSignal = (register, blockedOn) => callbackOptions(register, false, blockedOn);
var never = /* @__PURE__ */ (() => {
  const self = /* @__PURE__ */ callback(constVoid);
  self.blockedOn = self;
  return self;
})();
var gen = (...args) => {
  if (args.length === 1) {
    const body = args[0];
    return suspend(() => fromIteratorUnsafe(body()));
  }
  const [options, body] = args;
  return suspend(() => fromIteratorUnsafe(body.call(options.self)));
};
var fnBody = (bodyOrOptions, pipeables) => typeof bodyOrOptions === "function" ? bodyOrOptions : pipeables.shift().bind(bodyOrOptions.self);
var fnUntraced = (bodyOrOptions, ...pipeables) => {
  const body = fnBody(bodyOrOptions, pipeables);
  const fn = pipeables.length === 0 ? function() {
    return suspend(() => fromIteratorUnsafe(body.apply(this, arguments)));
  } : function(...args) {
    let effect = suspend(() => fromIteratorUnsafe(body.apply(this, args)));
    for (let i = 0;i < pipeables.length; i++) {
      effect = pipeables[i](effect, ...args);
    }
    return effect;
  };
  return defineFunctionLength(body.length, fn);
};
var defineFunctionLength = (length, fn) => Object.defineProperty(fn, "length", {
  value: length,
  configurable: true
});
var fnStackCleaner = /* @__PURE__ */ makeStackCleaner(2);
var fn = function() {
  const nameFirst = typeof arguments[0] === "string";
  const curried = nameFirst || arguments.length === 1 && typeof arguments[0] === "object";
  const name = nameFirst ? arguments[0] : "Effect.fn";
  const options = nameFirst ? arguments[1] : curried ? arguments[0] : undefined;
  const prevLimit = getStackTraceLimit();
  let defError;
  if (prevLimit !== 0) {
    setStackTraceLimit(2);
    defError = new globalThis.Error;
    setStackTraceLimit(prevLimit);
  }
  if (curried) {
    return (body, ...pipeables) => makeFn(name, body, defError, pipeables, nameFirst, options);
  }
  return makeFn(name, arguments[0], defError, Array.prototype.slice.call(arguments, 1), nameFirst, options);
};
var makeFn = (name, bodyOrOptions, defError, pipeables, addSpan, options) => {
  const body = fnBody(bodyOrOptions, pipeables);
  const definitionName = `${name} (definition)`;
  const definitionStack = defError ? fnStackCleaner(() => defError.stack) : constUndefined;
  const definitionFrame = (prev) => ({
    name: definitionName,
    stack: definitionStack,
    parent: prev
  });
  const makeCallFrame = (callError) => (prev) => ({
    name,
    stack: callError ? fnStackCleaner(() => callError.stack) : constUndefined,
    parent: definitionFrame(prev)
  });
  const captureCallSite = options?.captureStackTrace !== false;
  return defineFunctionLength(body.length, function(...args) {
    let result = suspend(() => {
      const iter = body.apply(this, args);
      return isEffect(iter) ? iter : fromIteratorUnsafe(iter);
    });
    for (let i = 0;i < pipeables.length; i++) {
      result = pipeables[i](result, ...args);
    }
    if (!isEffect(result)) {
      return result;
    }
    let frame = definitionFrame;
    if (captureCallSite) {
      const prevLimit = getStackTraceLimit();
      let callError;
      if (prevLimit !== 0) {
        setStackTraceLimit(2);
        callError = new globalThis.Error;
        setStackTraceLimit(prevLimit);
      }
      frame = makeCallFrame(callError);
    }
    return addSpan ? withSpanAndFrame(result, name, options, frame) : updateService(result, CurrentStackFrame, frame);
  });
};
var fnUntracedEager = (bodyOrOptions, ...pipeables) => {
  const body = fnBody(bodyOrOptions, pipeables);
  return defineFunctionLength(body.length, pipeables.length === 0 ? function() {
    return fromIteratorEagerUnsafe(() => body.apply(this, arguments));
  } : function(...args) {
    let effect = fromIteratorEagerUnsafe(() => body.apply(this, args));
    for (const pipeable of pipeables) {
      effect = pipeable(effect, ...args);
    }
    return effect;
  });
};
var fromIteratorEagerUnsafe = (evaluate) => {
  try {
    const iterator = evaluate();
    let value = undefined;
    while (true) {
      const state = iterator.next(value);
      if (state.done) {
        return succeed3(state.value);
      }
      const primitive = state.value;
      if (primitive && primitive._tag === "Success") {
        value = primitive.value;
        continue;
      } else if (primitive && primitive._tag === "Failure") {
        return state.value;
      } else {
        let isFirstExecution = true;
        return suspend(() => {
          if (isFirstExecution) {
            isFirstExecution = false;
            return flatMap2(state.value, (value) => fromIteratorUnsafe(iterator, value));
          } else {
            return suspend(() => fromIteratorUnsafe(evaluate()));
          }
        });
      }
    }
  } catch (error) {
    return die(error);
  }
};
var fromIteratorUnsafe = /* @__PURE__ */ function() {
  const Proto = /* @__PURE__ */ makePrimitiveProto({
    op: "Iterator",
    [contA](value, fiber) {
      const iter = this.iterator;
      while (true) {
        const state = iter.next(value);
        if (state.done)
          return fiber.succeedWith(state.value);
        if (!effectIsExit(state.value)) {
          fiber._stack.push(this);
          return state.value;
        } else if (state.value._tag === "Failure") {
          return state.value;
        }
        value = state.value.value;
      }
    },
    [evaluate](fiber) {
      return this[contA](this.initial, fiber);
    }
  });
  const IteratorImpl = function(iterator, initial) {
    this.iterator = iterator;
    this.initial = initial;
  };
  IteratorImpl.prototype = Proto;
  return function(iterator, initial) {
    return new IteratorImpl(iterator, initial);
  };
}();
var as = /* @__PURE__ */ dual(2, (self, value) => new ContImpl(self, returnPayload, succeed3(value)));
var evaluateCont = function(fiber) {
  fiber._stack.push(this);
  return this[args];
};
var OnSuccessProto = /* @__PURE__ */ makePrimitiveProto({
  op: "OnSuccess",
  [evaluate]: evaluateCont
});
var ContImpl = function(self, cont, payload) {
  this[args] = self;
  this[contA] = cont;
  this.payload = payload;
};
ContImpl.prototype = OnSuccessProto;
var returnPayload = function() {
  return this.payload;
};
var succeedPayload = function(_value, fiber) {
  return fiber.succeedWith(this.payload);
};
var continuationMarksStack = /* @__PURE__ */ (() => {
  const limit = /* @__PURE__ */ getStackTraceLimit();
  if (limit === 0)
    return false;
  const marker = "~effect/Effect/stackProbe";
  const probe = {
    [marker]: function stackProbe() {
      return new Error;
    }
  };
  setStackTraceLimit(1);
  const error = /* @__PURE__ */ probe[marker]();
  setStackTraceLimit(limit);
  return error.stack?.includes("[as " + marker + "]") === true;
})();
var mapCont = function(value, fiber) {
  const f = this.payload;
  return fiber.succeedWith(continuationMarksStack ? f(value) : internalCall(() => f(value)));
};
var andThenCont = function(value) {
  const f = this.payload;
  return f(value);
};
var tapCont = function(value) {
  const f = this.payload;
  return new ContImpl(f(value), succeedPayload, value);
};
var tapEffectCont = function(value) {
  return new ContImpl(this.payload, succeedPayload, value);
};
var asSome = (self) => map4(self, some2);
var andThen = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, isEffect(f) ? returnPayload : andThenCont, f));
var tap = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, isEffect(f) ? tapEffectCont : tapCont, f));
var asVoid = (self) => new ContImpl(self, returnPayload, exitVoid);
var raceAllFirst = (all, options) => withFiber((parent) => {
  const fibers = new Set;
  onExitUnsafe(parent, () => fibers.size === 0 ? undefined : fiberInterruptAll(fibers));
  return callbackNoSignal((resume) => {
    let done = false;
    let i = 0;
    for (const effect of all) {
      if (done)
        break;
      const index = i++;
      const fiber = new FiberImpl(parent.context);
      fibers.add(fiber);
      fiber.addObserver((exit) => {
        fibers.delete(fiber);
        const isWinner = !done;
        done = true;
        resume(exit);
        if (isWinner) {
          interruptRaceLosers(fibers, parent);
          options?.onWinner?.({
            fiber,
            index,
            parentFiber: parent
          });
        }
      });
      if (done)
        fiber.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
      else
        fiber.evaluate(effect);
      if (done)
        break;
    }
  }, fibers);
});
var interruptRaceLosers = (fibers, parent) => {
  const annotations = fiberStackAnnotations(parent);
  for (const fiber of fibers) {
    fiber.interruptUnsafe(parent.id, annotations);
  }
};
var raceFirst = /* @__PURE__ */ dual((args) => isEffect(args[1]), (self, that, options) => raceAllFirst([self, that], options));
var flatMap2 = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, andThenCont, f));
var effectIsExit = (effect) => effect[ExitTypeId] !== undefined;
var flatMapEager = /* @__PURE__ */ dual(2, (self, f) => {
  if (effectIsExit(self)) {
    return self._tag === "Success" ? f(self.value) : self;
  }
  return flatMap2(self, f);
});
var map4 = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, mapCont, f));
var mapEager = /* @__PURE__ */ dual(2, (self, f) => effectIsExit(self) ? exitMap(self, f) : map4(self, f));
var mapErrorEager = /* @__PURE__ */ dual(2, (self, f) => effectIsExit(self) ? exitMapError(self, f) : mapError2(self, f));
var mapBothEager = /* @__PURE__ */ dual(2, (self, options) => effectIsExit(self) ? exitMapBoth(self, options) : mapBoth(self, options));
var catchEager = /* @__PURE__ */ dual(2, (self, f) => {
  if (effectIsExit(self)) {
    if (self._tag === "Success")
      return self;
    const error = findRecoverableError(self.cause);
    if (isFailure2(error))
      return exitFailCause(error.failure);
    return f(error.success);
  }
  return catch_(self, f);
});
var exitInterrupt = (fiberId) => exitFailCause(causeInterrupt(fiberId));
var exitIsSuccess = (self) => self._tag === "Success";
var exitIsFailure = (self) => self._tag === "Failure";
var exitFilterCause = (self) => self._tag === "Failure" ? succeed2(self.cause) : fail2(self);
var exitHasInterrupts = (self) => self._tag === "Failure" && hasInterrupts(self.cause);
var exitVoid = /* @__PURE__ */ exitSucceed(undefined);
var exitMap = /* @__PURE__ */ dual(2, (self, f) => self._tag === "Success" ? exitSucceed(f(self.value)) : self);
var exitMapError = /* @__PURE__ */ dual(2, (self, f) => {
  if (self._tag === "Success")
    return self;
  return exitFailCause(causeMap(self.cause, f));
});
var exitMapBoth = /* @__PURE__ */ dual(2, (self, options) => {
  if (self._tag === "Success")
    return exitSucceed(options.onSuccess(self.value));
  return exitFailCause(causeMap(self.cause, options.onFailure));
});
var exitZipRight = /* @__PURE__ */ dual(2, (self, that) => exitIsSuccess(self) ? that : self);
var exitAsVoidAll = (exits) => {
  const failures = [];
  for (const exit of exits) {
    if (exit._tag === "Failure") {
      failures.push(...exit.cause.reasons);
    }
  }
  return failures.length === 0 ? exitVoid : exitFailCause(causeFromReasons(failures));
};
var serviceOption = (service) => withFiber((fiber) => succeed3(getOption(fiber.context, service)));
var updateContext = /* @__PURE__ */ dual(2, (self, f) => withFiber((fiber) => {
  const prevContext = fiber.context;
  const nextContext = f(prevContext);
  if (prevContext === nextContext)
    return self;
  fiber.setContext(nextContext);
  onExitUnsafe(fiber, () => {
    fiber.setContext(prevContext);
    return;
  });
  return self;
}));
var updateService = /* @__PURE__ */ dual(3, (self, service, f) => updateContext(self, (s) => {
  const prev = getUnsafe(s, service);
  const next = f(prev);
  if (prev === next)
    return s;
  return add(s, service, next);
}));
var context = () => getContext;
var getContext = /* @__PURE__ */ withFiber((fiber) => succeed3(fiber.context));
var contextWith = (f) => withFiber((fiber) => f(fiber.context));
var provideContext = /* @__PURE__ */ dual(2, (self, context) => {
  if (effectIsExit(self))
    return self;
  return updateContext(self, merge(context));
});
var provideService = function(first, second, third) {
  switch (arguments.length) {
    case 1:
      return dual(2, (self, implementation) => provideServiceImpl(self, first, implementation));
    case 2:
      return (self) => provideServiceImpl(self, first, second);
  }
  return provideServiceImpl(first, second, third);
};
var provideServiceImpl = (self, service, implementation) => updateContext(self, add(service, implementation));
var zipWith = /* @__PURE__ */ dual((args) => isEffect(args[1]), (self, that, f, options) => options?.concurrent ? map4(all([self, that], {
  concurrency: 2
}), ([a, a2]) => f(a, a2)) : flatMap2(self, (a) => map4(that, (a2) => f(a, a2))));
var forever = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, options) => whileLoop({
  while: constTrue,
  body: constant(options?.disableYield ? self : flatMap2(self, (_) => yieldNow)),
  step: constVoid
}));
var catchCause = /* @__PURE__ */ dual(2, (self, f) => catchCauseUnary(self, f.length !== 1 ? (cause) => f(cause) : f));
var catchCauseUnary = (self, f) => new OnFailureImpl(self, f);
var OnFailureProto = /* @__PURE__ */ makePrimitiveProto({
  op: "OnFailure",
  [evaluate]: evaluateCont
});
var OnFailureImpl = function(self, f) {
  this[args] = self;
  this[contE] = f;
};
OnFailureImpl.prototype = OnFailureProto;
var catchCauseFilter = /* @__PURE__ */ dual(3, (self, filter, f) => catchCauseUnary(self, (cause) => {
  const eb = filter(cause);
  return isFailure2(eb) ? failCause(eb.failure) : f(eb.success, cause);
}));
var catch_ = /* @__PURE__ */ dual(2, (self, f) => catchCauseFilter(self, findRecoverableError, (e) => f(e)));
var tapCause = /* @__PURE__ */ dual(2, (self, f) => catchCauseUnary(self, (cause) => andThen(f(cause), failCause(cause))));
var tapCauseFilter = /* @__PURE__ */ dual(3, (self, filter, f) => catchCauseUnary(self, (cause) => {
  const result = filter(cause);
  if (isFailure2(result)) {
    return failCause(cause);
  }
  return andThen(f(result.success, cause), failCause(cause));
}));
var tapError = /* @__PURE__ */ dual(2, (self, f) => tapCauseFilter(self, findError, (e) => f(e)));
var catchIf = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, predicate, f, orElse) => catchCauseUnary(self, (cause) => {
  const error = findRecoverableError(cause);
  if (isFailure2(error))
    return failCause(error.failure);
  if (!predicate(error.success)) {
    return orElse ? orElse(error.success) : failCause(cause);
  }
  return f(error.success);
}));
var catchTag = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, k, f, orElse) => {
  const pred = Array.isArray(k) ? (e) => hasProperty(e, "_tag") && k.includes(e._tag) : isTagged(k);
  return catchIf(self, pred, f, orElse);
});
var catchReason = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, errorTag, reasonTag, f, orElse) => catchIf(self, (e) => isTagged(e, errorTag) && hasProperty(e, "reason") && (orElse !== undefined || isTagged(e.reason, reasonTag)), (e) => {
  const reason = e.reason;
  if (isTagged(reason, reasonTag))
    return f(reason, e);
  return orElse ? orElse(reason, e) : fail3(e);
}));
var mapError2 = /* @__PURE__ */ dual(2, (self, f) => catchCauseUnary(self, (cause) => failCause(causeMap(cause, f))));
var mapBoth = /* @__PURE__ */ dual(2, (self, options) => matchCauseEffect(self, {
  onFailure: (cause) => failCause(causeMap(cause, options.onFailure)),
  onSuccess: (a) => sync(() => options.onSuccess(a))
}));
var orDie = (self) => catch_(self, die);
var orElseSucceed = /* @__PURE__ */ dual(2, (self, f) => catch_(self, (error) => sync(() => f(error))));
var ignoreCauseLogger = (log) => log === "Unhandled" ? (...message) => withFiber((fiber) => {
  const level = fiber.getRef(UnhandledLogLevel);
  return level === undefined ? void_ : logWithLevel(level)(...message);
}) : logWithLevel(log === true ? undefined : log);
var ignore = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, options) => {
  if (!options?.log) {
    return matchEffect(self, {
      onFailure: (_) => void_,
      onSuccess: (_) => void_
    });
  }
  const logEffect = ignoreCauseLogger(options.log);
  return matchCauseEffect(self, {
    onFailure(cause) {
      const error = findRecoverableError(cause);
      return isFailure2(error) ? failCause(error.failure) : options.message === undefined ? logEffect(cause) : logEffect(options.message, cause);
    },
    onSuccess: (_) => void_
  });
});
var ignoreCause = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, options) => {
  if (!options?.log) {
    return matchCauseEffect(self, {
      onFailure: (_) => void_,
      onSuccess: (_) => void_
    });
  }
  const logEffect = ignoreCauseLogger(options.log);
  return matchCauseEffect(self, {
    onFailure: (cause) => options.message === undefined ? logEffect(cause) : logEffect(options.message, cause),
    onSuccess: (_) => void_
  });
});
var result = (self) => matchEager(self, {
  onFailure: fail2,
  onSuccess: succeed2
});
var matchCauseEffect = /* @__PURE__ */ dual(2, (self, options) => new OnSuccessAndFailureImpl(self, options.onSuccess.length !== 1 ? (a) => options.onSuccess(a) : options.onSuccess, options.onFailure.length !== 1 ? (cause) => options.onFailure(cause) : options.onFailure));
var OnSuccessAndFailureProto = /* @__PURE__ */ makePrimitiveProto({
  op: "OnSuccessAndFailure",
  [evaluate]: evaluateCont
});
var OnSuccessAndFailureImpl = function(self, onSuccess, onFailure) {
  this[args] = self;
  this[contA] = onSuccess;
  this[contE] = onFailure;
};
OnSuccessAndFailureImpl.prototype = OnSuccessAndFailureProto;
var matchSuccess = function(value, fiber) {
  const handlers = this.payload;
  return fiber.succeedWith(continuationMarksStack ? handlers.onSuccess(value) : internalCall(() => handlers.onSuccess(value)));
};
var makeMatch = (op, onFailure) => {
  const Proto = makePrimitiveProto({
    op,
    [evaluate]: evaluateCont,
    [contA]: matchSuccess,
    [contE]: onFailure
  });
  const MatchImpl = function(self, handlers) {
    this[args] = self;
    this.payload = handlers;
  };
  MatchImpl.prototype = Proto;
  return MatchImpl;
};
var MatchImpl = /* @__PURE__ */ makeMatch("Match", function(cause, fiber) {
  const error = findRecoverableError(cause);
  if (isFailure2(error))
    return failCause(error.failure);
  const handlers = this.payload;
  return fiber.succeedWith(continuationMarksStack ? handlers.onFailure(error.success) : internalCall(() => handlers.onFailure(error.success)));
});
var matchEffect = /* @__PURE__ */ dual(2, (self, options) => matchCauseEffect(self, {
  onFailure: (cause) => {
    const error = findRecoverableError(cause);
    return isFailure2(error) ? failCause(error.failure) : options.onFailure(error.success);
  },
  onSuccess: options.onSuccess
}));
var match4 = /* @__PURE__ */ dual(2, (self, options) => new MatchImpl(self, options));
var matchEager = /* @__PURE__ */ dual(2, (self, options) => {
  if (effectIsExit(self)) {
    if (self._tag === "Success")
      return exitSucceed(options.onSuccess(self.value));
    const error = findRecoverableError(self.cause);
    if (isFailure2(error))
      return exitFailCause(error.failure);
    return exitSucceed(options.onFailure(error.success));
  }
  return match4(self, options);
});
var exit = (self) => effectIsExit(self) ? exitSucceed(self) : exitPrimitive(self);
var exitPrimitive = /* @__PURE__ */ makePrimitive({
  op: "Exit",
  [evaluate](fiber) {
    fiber._stack.push(this);
    return this[args];
  },
  [contA](value, fiber, exit) {
    return fiber.succeedWith(exit ?? exitSucceed(value));
  },
  [contE](cause, fiber, exit) {
    return fiber.succeedWith(exit ?? exitFailCause(cause));
  }
});
var timeoutOrElse = /* @__PURE__ */ dual(2, (self, options) => flatMap2(timeoutOption(self, options.duration), (option) => isNone2(option) ? options.orElse() : succeed3(option.value)));
var timeoutOption = /* @__PURE__ */ dual(2, (self, duration) => raceFirst(asSome(self), as(sleep(duration), none2())));
var ScopeTypeId = "~effect/Scope";
var ScopeCloseableTypeId = "~effect/Scope/Closeable";
var scopeTag = /* @__PURE__ */ Service("effect/Scope");
var scopeClose = (self, exit_) => withFiber((fiber) => {
  fiberEnterUninterruptibleUnsafe(fiber);
  return scopeCloseUnsafe(self, exit_) ?? void_;
});
var scopeCloseUnsafe = (self, exit_) => {
  const state = self.state;
  if (state._tag === "Closed")
    return;
  self.state = {
    _tag: "Closed",
    exit: exit_
  };
  if (self.parent !== undefined) {
    scopeRemoveFinalizerUnsafe(self.parent, self);
  }
  if (state._tag === "Empty")
    return;
  if (state.finalizer !== undefined) {
    return runFinalizer(state.finalizer, exit_);
  }
  const finalizers = state.finalizers;
  if (finalizers.size === 1) {
    return runFinalizer(finalizers.values().next().value, exit_);
  }
  return scopeCloseFinalizers(self, finalizers, exit_);
};
var runFinalizer = (finalizer, exit_) => {
  try {
    return finalizer(exit_);
  } catch (defect) {
    return exitDie(defect);
  }
};
var combineFinalizerCause = (exit_, finalizer) => exitIsSuccess(exit_) ? finalizer : catchCauseUnary(finalizer, (cause) => failCause(causeElectDefects(causeCombine(exit_.cause, cause))));
var scopeCloseFinalizers = /* @__PURE__ */ fnUntraced(function* (self, finalizers, exit_) {
  let exits = [];
  const fibers = [];
  const arr = Array.from(finalizers);
  const parent = getCurrentFiber();
  for (let i = arr.length - 1;i >= 0; i--) {
    const [key, finalizer] = arr[i];
    if (self.strategy === "sequential") {
      exits.push(yield* exit(runFinalizer(finalizer, exit_)));
    } else if (key !== parent) {
      fibers.push(forkUnsafe(parent, runFinalizer(finalizer, exit_), true, true, "inherit"));
    }
  }
  if (fibers.length > 0) {
    exits = yield* fiberAwaitAll(fibers);
  }
  return yield* exitAsVoidAll(exits);
});
var scopeForkUnsafe = (scope, finalizerStrategy) => {
  const child = makeScope(finalizerStrategy, scope);
  if (scope.state._tag === "Closed") {
    child.state = scope.state;
    return child;
  }
  scopeAddFinalizerUnsafe(scope, child, (exit) => scopeClose(child, exit));
  return child;
};
var scopeAddFinalizerExit = (scope, finalizer) => {
  return suspend(() => {
    if (scope.state._tag === "Closed") {
      return finalizer(scope.state.exit);
    }
    scopeAddFinalizerUnsafe(scope, {}, finalizer);
    return void_;
  });
};
var scopeAddFinalizer = (scope, finalizer) => scopeAddFinalizerExit(scope, constant(finalizer));
var scopeAddFinalizerUnsafe = (scope, key, finalizer) => {
  if (scope.state._tag === "Empty") {
    scope.state = {
      _tag: "Open",
      finalizerKey: key,
      finalizer,
      finalizers: undefined
    };
  } else if (scope.state._tag === "Open") {
    const state = scope.state;
    if (state.finalizer !== undefined) {
      state.finalizers = new Map([[state.finalizerKey, state.finalizer]]);
      state.finalizerKey = undefined;
      state.finalizer = undefined;
      state.finalizers.set(key, finalizer);
    } else {
      state.finalizers.set(key, finalizer);
    }
  }
};
var scopeRemoveFinalizerUnsafe = (scope, key) => {
  if (scope.state._tag !== "Open")
    return;
  const state = scope.state;
  if (state.finalizerKey === key) {
    scope.state = constScopeEmpty;
  } else if (state.finalizers !== undefined) {
    state.finalizers.delete(key);
    if (state.finalizers.size === 0) {
      scope.state = constScopeEmpty;
    }
  }
};
var scopeMakeUnsafe = (finalizerStrategy) => makeScope(finalizerStrategy, undefined);
var makeScope = (finalizerStrategy = "sequential", parent) => ({
  [ScopeCloseableTypeId]: ScopeCloseableTypeId,
  [ScopeTypeId]: ScopeTypeId,
  strategy: finalizerStrategy,
  parent,
  state: constScopeEmpty
});
var constScopeEmpty = {
  _tag: "Empty"
};
var scope = scopeTag;
var provideScope = /* @__PURE__ */ provideService(scopeTag);
var scoped = (self) => withFiber((fiber) => {
  const prev = fiber.context;
  const scope = scopeMakeUnsafe();
  fiber.setContext(add(fiber.context, scopeTag, scope));
  onExitUnsafe(fiber, (exit) => {
    fiber.setContext(prev);
    return scopeCloseUnsafe(scope, exit);
  });
  return self;
});
var scopedWith = (f) => suspend(() => {
  const scope = scopeMakeUnsafe();
  return onExit(f(scope), (exit) => suspend(() => scopeCloseUnsafe(scope, exit) ?? void_));
});
var acquireRelease = (acquire, release, options) => contextWith((context) => uninterruptibleMask((restore) => flatMap2(scope, (scope) => tap(options?.interruptible ? restore(acquire) : acquire, (a) => scopeAddFinalizerExit(scope, (exit) => provideContext(release(a, exit), context))))));
var addFinalizer = (finalizer) => flatMap2(scope, (scope) => contextWith((context) => scopeAddFinalizerExit(scope, (exit) => provideContext(finalizer(exit), context))));
var OnExitImpl = /* @__PURE__ */ function() {
  const Proto = /* @__PURE__ */ makePrimitiveProto({
    op: "OnExit",
    [evaluate](fiber) {
      fiber._stack.push(this);
      return this.effect;
    },
    [contAll](fiber) {
      if (fiber.interruptible && this.interruptible !== true) {
        fiber._stack.push(setInterruptibleTrue);
        fiber.interruptible = false;
      }
    },
    [contA](value, _, exit) {
      exit ??= exitSucceed(value);
      let eff;
      try {
        eff = this.onExit(exit);
      } catch (defect) {
        eff = exitDie(defect);
      }
      return eff ? new ContImpl(eff, returnPayload, exit) : exit;
    },
    [contE](cause, _, exit) {
      exit ??= exitFailCause(cause);
      let eff;
      try {
        eff = this.onExit(exit);
      } catch (defect) {
        eff = exitDie(defect);
      }
      return eff ? new ContImpl(combineFinalizerCause(exit, eff), returnPayload, exit) : exit;
    }
  });
  const OnExitImpl = function(effect, onExit, interruptible) {
    this.effect = effect;
    this.onExit = onExit;
    this.interruptible = interruptible;
  };
  OnExitImpl.prototype = Proto;
  return OnExitImpl;
}();
var onExitPrimitive = (effect, onExit, interruptible) => new OnExitImpl(effect, onExit, interruptible);
var onExitUnsafe = (fiber, f) => {
  fiber._stack.push(new OnExitImpl(undefined, f, undefined));
};
var onExit = /* @__PURE__ */ dual(2, onExitPrimitive);
var ensuring = /* @__PURE__ */ dual(2, (self, finalizer) => onExit(self, (_) => finalizer));
var onExitFilter = /* @__PURE__ */ dual(3, (self, filter, f) => onExit(self, (exit) => {
  const b = filter(exit);
  return isFailure2(b) ? void_ : f(b.success, exit);
}));
var onError = /* @__PURE__ */ dual(2, (self, f) => onExitFilter(self, exitFilterCause, f));
var onErrorFilter = /* @__PURE__ */ dual(3, (self, filter, f) => onExit(self, (exit) => {
  if (exit._tag !== "Failure") {
    return void_;
  }
  const result = filter(exit.cause);
  return isFailure2(result) ? void_ : f(result.success, exit.cause);
}));
var onInterrupt = /* @__PURE__ */ dual(2, (self, finalizer) => onErrorFilter(causeFilterInterruptors, finalizer)(self));
var infiniteTTL = /* @__PURE__ */ constant(Infinity);
var makeCachedUnsafe = (self, ttlMillis) => {
  let expiresAt = 0;
  let exit;
  let current;
  const join = (fiber, run) => {
    run.awaiters++;
    onExitUnsafe(fiber, () => {
      if (--run.awaiters > 0 || run.done)
        return;
      if (current === run)
        current = undefined;
      return fiberInterrupt(run.fiber);
    });
    return fiberJoin(run.fiber);
  };
  return [withFiber((fiber) => {
    if (current !== undefined) {
      return fiber === current.fiber ? fiberJoin(current.fiber) : join(fiber, current);
    }
    if (exit !== undefined && (expiresAt === Infinity || fiber.getRef(ClockRef).currentTimeMillisUnsafe() < expiresAt)) {
      return exit;
    }
    exit = undefined;
    const clock = fiber.getRef(ClockRef);
    const run = {
      fiber: new FiberImpl(fiber.context, true, fiber),
      awaiters: 0,
      done: false
    };
    current = run;
    const joined = join(fiber, run);
    run.fiber.evaluate(onExitPrimitive(self, (exit_) => {
      run.done = true;
      if (current !== run)
        return;
      current = undefined;
      if (exitHasInterrupts(exit_))
        return;
      const duration = ttlMillis(exit_);
      expiresAt = duration === Infinity ? Infinity : clock.currentTimeMillisUnsafe() + duration;
      exit = exit_;
    }));
    return run.fiber._exit ?? joined;
  }), sync(() => {
    current = undefined;
    exit = undefined;
  })];
};
var cached = (self) => sync(() => makeCachedUnsafe(self, infiniteTTL)[0]);
var interrupt = /* @__PURE__ */ withFiber((fiber) => failCause(causeInterrupt(fiber.id)));
var uninterruptible = (self) => withFiber((fiber) => {
  if (!fiber.interruptible)
    return self;
  fiber.interruptible = false;
  fiber._stack.push(setInterruptibleTrue);
  return self;
});
var setInterruptible = /* @__PURE__ */ makePrimitive({
  op: "SetInterruptible",
  [contAll](fiber) {
    fiber.interruptible = this[args];
    if (fiber._interruptedCause && fiber.interruptible) {
      return () => failCause(fiber._interruptedCause);
    }
  }
});
var setInterruptibleTrue = /* @__PURE__ */ setInterruptible(true);
var setInterruptibleFalse = /* @__PURE__ */ setInterruptible(false);
var setFiberInterruptible = (fiber) => {
  fiber.interruptible = true;
  fiber._stack.push(setInterruptibleFalse);
  if (fiber._interruptedCause)
    return failCause(fiber._interruptedCause);
};
var fiberEnterUninterruptibleUnsafe = (fiber) => {
  const impl = fiber;
  if (!impl.interruptible)
    return;
  impl.interruptible = false;
  impl._stack.push(setInterruptibleTrue);
};
var interruptible = (self) => withFiber((fiber) => {
  if (fiber.interruptible)
    return self;
  return setFiberInterruptible(fiber) ?? self;
});
var uninterruptibleMask = (f) => withFiber((fiber) => {
  if (!fiber.interruptible)
    return f(identity);
  fiber.interruptible = false;
  fiber._stack.push(setInterruptibleTrue);
  return f(interruptible);
});
var all = (arg, options) => {
  if (isIterable(arg)) {
    return forEach(arg, options?.mode === "result" ? result : identity, options);
  }
  const fields = arg;
  if (options?.discard) {
    const effects = ownEnumerableKeys(fields).map((key) => fields[key]);
    return forEach(effects, options.mode === "result" ? result : identity, options);
  }
  const f = (effect) => options?.mode === "result" ? result(effect) : effect;
  return suspend(() => {
    const keys = ownEnumerableKeys(fields);
    return map4(forEach(keys.map((key) => fields[key]), f, {
      concurrency: options?.concurrency
    }), (values) => {
      const out = {};
      for (let i = 0;i < keys.length; i++) {
        const key = keys[i];
        if (key in out) {
          Object.defineProperty(out, key, {
            value: values[i],
            writable: true,
            enumerable: true,
            configurable: true
          });
        } else {
          out[key] = values[i];
        }
      }
      return out;
    });
  });
};
var whileLoop = /* @__PURE__ */ makePrimitive({
  op: "While",
  [contA](value, fiber) {
    this[args].step(value);
    if (this[args].while()) {
      fiber._stack.push(this);
      return this[args].body();
    }
    return exitVoid;
  },
  [evaluate](fiber) {
    if (this[args].while()) {
      fiber._stack.push(this);
      return this[args].body();
    }
    return exitVoid;
  }
});
var forEach = /* @__PURE__ */ dual((args) => typeof args[1] === "function", (iterable, f, options) => suspend(() => {
  const concurrency = resolveConcurrency(options?.concurrency);
  if (concurrency === 1) {
    return forEachSequential(iterable, f, options);
  }
  const items = fromIterable(iterable);
  let length = items.length;
  if (length === 0) {
    return options?.discard ? void_ : succeed3([]);
  }
  const out = options?.discard ? undefined : new Array(length);
  const eff = forEachConcurrent({
    f,
    out
  }, items, {
    concurrency
  });
  return eff ? as(eff, out) : succeed3(out);
}));
var arrayValues = Array.prototype[Symbol.iterator];
var noArgs = [];
var forEachSequential = (iterable, f, options) => {
  const out = options?.discard ? undefined : [];
  const iterate = iterable[Symbol.iterator];
  let index = 0;
  let loop;
  if (iterate === arrayValues && Array.isArray(iterable)) {
    const items = iterable;
    let length = Math.trunc(items.length);
    if (!(length > 0))
      return out ? succeed3(out) : void_;
    loop = whileLoop({
      while: () => index < length,
      body: () => f(items[index], index++),
      step: (b) => {
        if (out)
          out.push(b);
        length = Math.trunc(items.length);
      }
    });
  } else {
    const iterator = Reflect.apply(iterate, iterable, noArgs);
    let state = iterator.next();
    loop = whileLoop({
      while: () => !state.done,
      body: () => f(state.value, index++),
      step: (b) => {
        if (out)
          out.push(b);
        state = iterator.next();
      }
    });
  }
  return out ? as(loop, out) : loop;
};
var resolveConcurrency = (concurrency) => concurrency === "unbounded" ? Number.POSITIVE_INFINITY : Math.max(1, concurrency ?? 1);
var iterateEager = () => (options) => {
  const onItem = options.onItem;
  const step = options.step;
  const resumeSequential = (state, items, index, end, effect) => flatMap2(exit(effect), (itemExit) => step(state, items[index], itemExit, index) ?? runSequential(state, items, index + 1, end) ?? void_);
  const runSequential = (state, items, index = 0, end = items.length) => {
    for (;index < end; index++) {
      const item = items[index];
      const effect = onItem(state, item, index);
      if (!effectIsExit(effect)) {
        return resumeSequential(state, items, index, end, effect);
      }
      const terminal = step(state, item, effect, index);
      if (terminal)
        return terminal._tag === "Failure" ? terminal : undefined;
    }
  };
  return runSequential;
};
var iterateConcurrentImpl = (options) => {
  const onItem = options.onItem;
  const step = options.step;
  return (state, items, opts) => {
    let index = 0;
    const end = opts.end ?? items.length;
    const concurrency = opts.concurrency;
    let done = false;
    let parentFiber;
    let fibers;
    let resume;
    let terminal;
    let effect;
    const failDefect = (error) => {
      const defect = exitDie(error);
      terminal = defect;
      done = true;
      return fibers && fibers.size > 0 ? flatMap2(uninterruptible(fiberInterruptAll(Array.from(fibers))), () => terminal ?? defect) : defect;
    };
    const go = () => {
      let paused = false;
      for (;!terminal && index < end; index++) {
        const item = items[index];
        const eff = effect ?? onItem(state, item, index);
        if (effectIsExit(eff)) {
          terminal = step(state, item, eff, index);
          if (terminal)
            break;
        } else if (!parentFiber) {
          fibers = new Set;
          return callbackNoSignal((cb) => {
            parentFiber = getCurrentFiber();
            effect = eff;
            resume = cb;
            let result;
            try {
              result = go();
            } catch (error) {
              return cb(failDefect(error));
            }
            if (result)
              return cb(result);
            return suspend(() => {
              terminal ??= exitVoid;
              return flatMap2(fibers ? fiberInterruptAll(fibers) : void_, () => terminal?._tag === "Failure" ? terminal : void_);
            });
          }, fibers);
        } else {
          effect = undefined;
          const fiber = forkUnsafe(parentFiber, eff, true, true, "inherit");
          if (fiber._exit) {
            terminal = step(state, item, fiber._exit, index);
            if (terminal)
              break;
            continue;
          }
          fibers.add(fiber);
          const currentIndex = index;
          fiber.addObserver((exit) => {
            fibers.delete(fiber);
            try {
              if (terminal) {
                if (exit._tag === "Failure") {
                  const reasons = exit.cause.reasons.filter((reason) => reason._tag !== "Interrupt");
                  if (reasons.length > 0) {
                    const cause = causeFromReasons(reasons);
                    terminal = exitFailCause(terminal._tag === "Failure" ? causeElectDefects(causeCombine(terminal.cause, cause)) : cause);
                  }
                }
              } else {
                const result = step(state, item, exit, currentIndex);
                if (result) {
                  terminal = result;
                  go();
                }
              }
              if (paused) {
                const eff = go();
                if (eff)
                  resume(eff);
              } else if (done && fibers.size === 0) {
                resume(terminal ?? void_);
              }
            } catch (error) {
              resume(failDefect(error));
            }
          });
          if (fibers.size < concurrency)
            continue;
          paused = true;
          index++;
          return;
        }
      }
      done = true;
      if (terminal) {
        if (fibers && fibers.size > 0) {
          const annotations = fiberStackAnnotations(parentFiber);
          fibers.forEach((f) => f.interruptUnsafe(parentFiber.id, annotations));
          return;
        }
        if (resume || terminal._tag === "Failure") {
          return terminal;
        }
      } else if (resume) {
        if (!fibers) {
          return exitVoid;
        } else if (fibers.size === 0) {
          resume(void_);
        }
      }
    };
    return go();
  };
};
var iterateConcurrent = () => (options) => iterateConcurrentImpl(options);
var forEachConcurrent = /* @__PURE__ */ iterateConcurrentImpl({
  onItem(state, item, index) {
    return state.f(item, index);
  },
  step(state, _, exit, index) {
    if (exit._tag === "Failure")
      return exit;
    else if (state.out) {
      state.out[index] = exit.value;
    }
  }
});
var forkChild = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, options) => withFiberSucceed((fiber) => {
  interruptChildrenPatch();
  return forkUnsafe(fiber, self, options?.startImmediately, false, options?.uninterruptible ?? false);
}));
var forkUnsafe = (parent, effect, immediate = false, daemon = false, uninterruptible = false) => {
  const parentRuntime = parent;
  const interruptible = uninterruptible === "inherit" ? parentRuntime.interruptible : !uninterruptible;
  const child = new FiberImpl(parentRuntime.context, interruptible, parentRuntime);
  if (!daemon) {
    parentRuntime.children().add(child);
    child._parent = parentRuntime;
  }
  if (immediate) {
    child.evaluate(effect);
  } else {
    child._asyncContext = captureAsyncContext();
    child.yieldNow(effect, 0, false, parentRuntime.currentDispatcher);
  }
  return child;
};
var fiberScopeFinalizer = (fiber) => () => withFiber((current) => current === fiber ? void_ : fiberInterrupt(fiber));
var forkIn = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, scope, options) => withFiber((parent) => {
  const fiber = scope.state._tag === "Closed" ? new FiberImpl(parent.context, true, parent) : forkUnsafe(parent, self, options?.startImmediately, true, options?.uninterruptible);
  if (!fiber._exit) {
    if (scope.state._tag !== "Closed") {
      scopeAddFinalizerUnsafe(scope, fiber, fiberScopeFinalizer(fiber));
      fiber.addObserver(() => scopeRemoveFinalizerUnsafe(scope, fiber));
    } else {
      fiber.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
    }
  }
  return succeed3(fiber);
}));
var forkScoped = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, options) => flatMap2(scope, (scope) => forkIn(self, scope, options)));
var runFiber = (context, effect, options) => {
  const fiber = new FiberImpl(context, options?.uninterruptible !== true);
  fiber.evaluate(effect);
  if (!fiber._exit) {
    const signal = options?.signal;
    if (signal) {
      if (signal.aborted) {
        fiber.interruptUnsafe();
      } else {
        const abort = () => fiber.interruptUnsafe();
        signal.addEventListener("abort", abort, {
          once: true
        });
        fiber.addObserver(() => signal.removeEventListener("abort", abort));
      }
    }
    options?.onFiberStart?.(fiber);
  }
  return fiber;
};
var runForkWith = (context) => (effect, options) => runFiber(options?.scheduler ? addUnsafe(context, SchedulerKey, options.scheduler) : context, effect, options);
var fiberRunIn = /* @__PURE__ */ dual(2, (self, scope) => {
  if (self._exit) {
    return self;
  } else if (scope.state._tag === "Closed") {
    self.interruptUnsafe(self.id);
    return self;
  }
  scopeRemoveFinalizerUnsafe(scope, self);
  scopeAddFinalizerUnsafe(scope, self, fiberScopeFinalizer(self));
  self.addObserver(() => scopeRemoveFinalizerUnsafe(scope, self));
  return self;
});
var runFork = (effect, options) => runFiber(options?.scheduler ? makeUnsafe(new Map([[SchedulerKey, options.scheduler]])) : empty(), effect, options);
var runPromiseExitWith = (context) => {
  const runFork = runForkWith(context);
  return (effect, options) => {
    const fiber = runFork(effect, options);
    return new Promise((resolve) => {
      fiber.addObserver((exit) => resolve(exit));
    });
  };
};
var runPromiseWith = (context) => {
  const runPromiseExit = runPromiseExitWith(context);
  return (effect, options) => runPromiseExit(effect, options).then((exit) => {
    if (exit._tag === "Failure") {
      throw causeSquash(exit.cause);
    }
    return exit.value;
  });
};
var runPromise = /* @__PURE__ */ runPromiseWith(/* @__PURE__ */ empty());
var runSyncExitWith = (context) => {
  const runFork = runForkWith(context);
  return (effect) => {
    if (effectIsExit(effect))
      return effect;
    const scheduler = new MixedScheduler("sync");
    const fiber = runFork(effect, {
      scheduler
    });
    fiber._dispatcher?.flush();
    return fiber._exit ?? exitDie(new AsyncFiberError(fiber));
  };
};
var runSyncExit = /* @__PURE__ */ runSyncExitWith(/* @__PURE__ */ empty());
var runSyncWith = (context) => {
  const runSyncExit = runSyncExitWith(context);
  return (effect) => {
    const exit = runSyncExit(effect);
    if (exit._tag === "Failure")
      throw causeSquash(exit.cause);
    return exit.value;
  };
};
var runSync = /* @__PURE__ */ runSyncWith(/* @__PURE__ */ empty());
var succeedTrue = /* @__PURE__ */ succeed3(true);
var succeedFalse = /* @__PURE__ */ succeed3(false);
var LatchTypeId = "~effect/Latch";

class Latch {
  [LatchTypeId] = LatchTypeId;
  waiters = [];
  scheduled = undefined;
  _isOpen;
  constructor(isOpen) {
    this._isOpen = isOpen;
  }
  scheduleUnsafe(fiber) {
    if (this.waiters.length === 0) {
      return succeedTrue;
    }
    if (this.scheduled === undefined) {
      this.scheduled = this.waiters;
      fiber.currentDispatcher.scheduleTask(this.flushScheduled, 0);
    } else {
      for (let i = 0;i < this.waiters.length; i++) {
        this.scheduled.push(this.waiters[i]);
      }
    }
    this.waiters = [];
    return succeedTrue;
  }
  flushScheduled = () => {
    if (this.scheduled === undefined)
      return;
    const waiters = this.scheduled;
    this.scheduled = undefined;
    for (let i = 0;i < waiters.length; i++) {
      waiters[i](exitVoid);
    }
  };
  flushWaiters() {
    const waiters = this.waiters;
    this.waiters = [];
    this.flushScheduled();
    for (let i = 0;i < waiters.length; i++) {
      waiters[i](exitVoid);
    }
  }
  open = /* @__PURE__ */ withFiber((fiber) => {
    if (this._isOpen)
      return succeedFalse;
    this._isOpen = true;
    return this.scheduleUnsafe(fiber);
  });
  release = /* @__PURE__ */ withFiber((fiber) => this._isOpen ? succeedFalse : this.scheduleUnsafe(fiber));
  openUnsafe() {
    if (this._isOpen)
      return false;
    this._isOpen = true;
    this.flushWaiters();
    return true;
  }
  await = /* @__PURE__ */ callbackNoSignal((resume) => {
    if (this._isOpen) {
      return resume(void_);
    }
    this.waiters.push(resume);
    return sync(() => {
      let index = this.waiters.indexOf(resume);
      if (index !== -1) {
        this.waiters.splice(index, 1);
      } else if (this.scheduled !== undefined) {
        index = this.scheduled.indexOf(resume);
        if (index !== -1) {
          this.scheduled.splice(index, 1);
        }
      }
    });
  }, this);
  closeUnsafe() {
    if (!this._isOpen)
      return false;
    this._isOpen = false;
    return true;
  }
  close = /* @__PURE__ */ sync(() => this.closeUnsafe());
  whenOpen = (self) => flatMap2(this.await, () => self);
  isOpen() {
    return this._isOpen;
  }
}
var makeLatchUnsafe = (open) => new Latch(open ?? false);
var makeLatch = (open) => sync(() => makeLatchUnsafe(open));
var bigint02 = /* @__PURE__ */ BigInt(0);
var NoopSpanProto = {
  _tag: "Span",
  spanId: "noop",
  traceId: "noop",
  sampled: false,
  status: {
    _tag: "Ended",
    startTime: bigint02,
    endTime: bigint02,
    exit: exitVoid
  },
  attributes: /* @__PURE__ */ new Map,
  links: [],
  kind: "internal",
  attribute() {},
  event() {},
  end() {},
  addLinks() {}
};
var noopSpan = (options) => Object.assign(Object.create(NoopSpanProto), options);
var filterDisablePropagation = (span) => {
  if (!span)
    return none2();
  return get(span.annotations, DisablePropagation) ? span._tag === "Span" ? filterDisablePropagation(getOrUndefined(span.parent)) : none2() : some2(span);
};
var makeSpanUnsafe = (fiber, name, options) => {
  const disablePropagation = !fiber.cache.tracerEnabled || options?.annotations && get(options.annotations, DisablePropagation);
  const parent = options?.parent !== undefined ? some2(options.parent) : options?.root ? none2() : filterDisablePropagation(fiber.cache.span);
  let span;
  if (disablePropagation) {
    span = noopSpan({
      name,
      parent,
      annotations: add(options?.annotations ?? empty(), DisablePropagation, true)
    });
  } else {
    const tracer = fiber.cache.tracer ?? nativeTracer;
    const clock = fiber.getRef(ClockRef);
    const timingEnabled = fiber.getRef(TracerTimingEnabled);
    const annotationsFromEnv = fiber.getRef(TracerSpanAnnotations);
    const linksFromEnv = fiber.getRef(TracerSpanLinks);
    const level = options?.level ?? fiber.getRef(CurrentTraceLevel);
    const links = options?.links !== undefined ? [...linksFromEnv, ...options.links] : linksFromEnv.length === 0 ? [] : linksFromEnv.slice();
    span = tracer.span({
      name,
      parent,
      annotations: options?.annotations ?? empty(),
      links,
      startTime: timingEnabled ? clock.currentTimeNanosUnsafe() : bigint02,
      kind: options?.kind ?? "internal",
      root: options?.root ?? false,
      sampled: options?.sampled ?? (isSome2(parent) && parent.value.sampled === false ? false : !isLogLevelGreaterThan(fiber.getRef(MinimumTraceLevel), level))
    });
    for (const key in annotationsFromEnv) {
      span.attribute(key, annotationsFromEnv[key]);
    }
    if (options?.attributes !== undefined) {
      for (const key in options.attributes) {
        span.attribute(key, options.attributes[key]);
      }
    }
  }
  return span;
};
var provideSpanStackFrame = (name, stack) => {
  stack = typeof stack === "function" ? stack : constUndefined;
  return updateService(CurrentStackFrame, (parent) => ({
    name,
    stack,
    parent
  }));
};
var endSpanUnsafe = (span, exit, clock, timingEnabled) => {
  if (span.status._tag === "Ended")
    return;
  span.end(timingEnabled ? clock.currentTimeNanosUnsafe() : bigint02, exit);
};
var endSpan = (span, exit, clock, timingEnabled) => sync(() => endSpanUnsafe(span, exit, clock, timingEnabled));
var useSpan = (name, ...args) => {
  const options = args.length === 1 ? undefined : args[0];
  const evaluate = args[args.length - 1];
  return withFiber((fiber) => {
    const span = makeSpanUnsafe(fiber, name, options);
    const clock = fiber.getRef(ClockRef);
    const timingEnabled = fiber.getRef(TracerTimingEnabled);
    onExitUnsafe(fiber, (exit) => endSpan(span, exit, clock, timingEnabled));
    return evaluate(span);
  });
};
var provideParentSpan = /* @__PURE__ */ provideService(ParentSpan);
var withParentSpan = function() {
  const dataFirst = isEffect(arguments[0]);
  const span = dataFirst ? arguments[1] : arguments[0];
  let options = dataFirst ? arguments[2] : arguments[1];
  let provideStackFrame = identity;
  if (span._tag === "Span") {
    options = addSpanStackTrace(options);
    provideStackFrame = provideSpanStackFrame(span.name, options?.captureStackTrace);
  }
  if (dataFirst) {
    return provideParentSpan(provideStackFrame(arguments[0]), span);
  }
  return (self) => provideParentSpan(provideStackFrame(self), span);
};
var withSpan = function() {
  const dataFirst = typeof arguments[0] !== "string";
  const name = dataFirst ? arguments[1] : arguments[0];
  const captured = addSpanStackTrace(arguments[2]).captureStackTrace;
  const stack = typeof captured === "function" ? captured : constUndefined;
  const frame = (parent, span) => ({
    name: span.name,
    stack,
    parent
  });
  if (dataFirst) {
    return withSpanAndFrame(arguments[0], name, arguments[2], frame);
  }
  const fnArg = typeof arguments[1] === "function" ? arguments[1] : undefined;
  const options = fnArg ? undefined : arguments[1];
  return (self, ...args) => withSpanAndFrame(self, name, fnArg ? fnArg(...args) : options, frame);
};
var withSpanAndFrame = (self, name, options, frame) => withFiber((fiber) => {
  const span = makeSpanUnsafe(fiber, name, options);
  const clock = fiber.getRef(ClockRef);
  const timingEnabled = fiber.getRef(TracerTimingEnabled);
  const context = fiber.context;
  onExitUnsafe(fiber, (exit) => {
    fiber.setContext(context);
    if (fiber.cache.tracerContext)
      return endSpan(span, exit, clock, timingEnabled);
    endSpanUnsafe(span, exit, clock, timingEnabled);
  });
  fiber.setContext(add(add(context, ParentSpan, span), CurrentStackFrame, frame(fiber.cache.stackFrame, span)));
  return self;
});
var ClockRef = /* @__PURE__ */ Reference("effect/Clock", {
  defaultValue: () => new ClockImpl
});
var MAX_TIMER_MILLIS = 2 ** 31 - 1;

class ClockImpl {
  currentTimeMillisUnsafe() {
    return Date.now();
  }
  currentTimeMillis = /* @__PURE__ */ sync(() => this.currentTimeMillisUnsafe());
  currentTimeNanosUnsafe() {
    return wallTimeNanos();
  }
  currentTimeNanos = /* @__PURE__ */ sync(() => this.currentTimeNanosUnsafe());
  monotonicTimeNanosUnsafe() {
    return monotonicNowNanos();
  }
  monotonicTimeNanos = /* @__PURE__ */ sync(() => this.monotonicTimeNanosUnsafe());
  sleep(duration) {
    return this.sleepMillis(toMillis(duration));
  }
  sleepMillis(millis) {
    if (millis <= 0)
      return yieldNow;
    else if (!Number.isFinite(millis))
      return never;
    return callbackNoSignal((resume) => {
      const continuation = millis > MAX_TIMER_MILLIS ? this.sleepMillis(millis - MAX_TIMER_MILLIS) : void_;
      const handle = setTimeout(() => resume(continuation), Math.min(millis, MAX_TIMER_MILLIS));
      return sync(() => clearTimeout(handle));
    });
  }
}
var nanosPerMilli = /* @__PURE__ */ BigInt(1e6);
var monotonicNowNanos = /* @__PURE__ */ function() {
  const processHrtime = globalThis.process?.hrtime;
  if (typeof processHrtime?.bigint === "function") {
    return () => processHrtime.bigint();
  }
  if (typeof performance !== "undefined" && typeof performance.now === "function") {
    return () => BigInt(Math.round(performance.now() * 1e6));
  }
  let previous = /* @__PURE__ */ BigInt(0);
  return () => {
    const current = BigInt(Date.now()) * nanosPerMilli;
    if (current > previous) {
      previous = current;
    }
    return previous;
  };
}();
var wallTimeNanos = /* @__PURE__ */ function() {
  const reanchorThresholdNanos = /* @__PURE__ */ BigInt(1e9);
  let origin;
  return () => {
    const monotonic = monotonicNowNanos();
    const wall = BigInt(Date.now()) * nanosPerMilli;
    if (origin === undefined) {
      origin = wall - monotonic;
    } else {
      const projected = origin + monotonic;
      const skew = wall > projected ? wall - projected : projected - wall;
      if (skew > reanchorThresholdNanos) {
        origin = wall - monotonic;
      }
    }
    return origin + monotonic;
  };
}();
var clockWith = (f) => withFiber((fiber) => f(fiber.getRef(ClockRef)));
var sleep = (duration) => clockWith((clock) => clock.sleep(fromInputUnsafe(duration)));
var currentTimeMillis = /* @__PURE__ */ clockWith((clock) => clock.currentTimeMillis);
var AsyncFiberErrorTypeId = "~effect/Cause/AsyncFiberError";
class AsyncFiberError extends (/* @__PURE__ */ TaggedError("AsyncFiberError")) {
  [AsyncFiberErrorTypeId] = AsyncFiberErrorTypeId;
  constructor(fiber) {
    super({
      message: "An asynchronous Effect was executed with Effect.runSync",
      fiber
    });
  }
}
var UnknownErrorTypeId = "~effect/Cause/UnknownError";
class UnknownError extends (/* @__PURE__ */ TaggedError("UnknownError")) {
  [UnknownErrorTypeId] = UnknownErrorTypeId;
  constructor(cause, message) {
    super({
      message,
      cause
    });
  }
}
var ConsoleRef = /* @__PURE__ */ Reference("effect/Console", {
  defaultValue: () => globalThis.console
});
var logLevelToOrder = (level) => {
  switch (level) {
    case "All":
      return Number.MIN_SAFE_INTEGER;
    case "Fatal":
      return 50000;
    case "Error":
      return 40000;
    case "Warn":
      return 30000;
    case "Info":
      return 20000;
    case "Debug":
      return 1e4;
    case "Trace":
      return 0;
    case "None":
      return Number.MAX_SAFE_INTEGER;
  }
};
var LogLevelOrder = /* @__PURE__ */ mapInput(Number2, logLevelToOrder);
var isLogLevelGreaterThan = /* @__PURE__ */ isGreaterThan(LogLevelOrder);
var CurrentLoggers = /* @__PURE__ */ Reference("effect/Logger/CurrentLoggers", {
  defaultValue: () => new Set([defaultLogger, tracerLogger])
});
var LogToStderr = /* @__PURE__ */ Reference("effect/Logger/LogToStderr", {
  defaultValue: constFalse
});
var LoggerTypeId = "~effect/Logger";
var LoggerProto = {
  [LoggerTypeId]: {
    _Message: identity,
    _Output: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var loggerMake = (log) => {
  const self = Object.create(LoggerProto);
  self.log = log;
  return self;
};
var formatLabel = (key) => key.replace(/[\s="]/g, "_");
var formatLogSpan = (self, now) => {
  const label = formatLabel(self[0]);
  return `${label}=${now - self[1]}ms`;
};
var logWithLevel = (level) => (...message) => {
  let cause = undefined;
  for (let i = 0, len = message.length;i < len; i++) {
    const msg = message[i];
    if (isCause(msg)) {
      if (cause) {
        message.splice(i, 1);
      } else {
        message = message.slice(0, i).concat(message.slice(i + 1));
      }
      cause = cause ? causeFromReasons(cause.reasons.concat(msg.reasons)) : msg;
      i--;
    }
  }
  if (cause === undefined) {
    cause = causeEmpty;
  }
  return withFiber((fiber) => {
    const logLevel = level ?? fiber.cache.logLevel;
    if (isLogLevelGreaterThan(fiber.cache.minimumLogLevel, logLevel)) {
      return void_;
    }
    const clock = fiber.getRef(ClockRef);
    const loggers = fiber.getRef(CurrentLoggers);
    if (loggers.size > 0) {
      const date = new Date(clock.currentTimeMillisUnsafe());
      for (const logger of loggers) {
        logger.log({
          cause,
          fiber,
          date,
          logLevel,
          message
        });
      }
    }
    return void_;
  });
};
var colors = {
  bold: "1",
  red: "31",
  green: "32",
  yellow: "33",
  blue: "34",
  cyan: "36",
  white: "37",
  gray: "90",
  black: "30",
  bgBrightRed: "101"
};
var logLevelColors = {
  None: [],
  All: [],
  Trace: [colors.gray],
  Debug: [colors.blue],
  Info: [colors.green],
  Warn: [colors.yellow],
  Error: [colors.red],
  Fatal: [colors.bgBrightRed, colors.black]
};
var defaultDateFormat = (date) => `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}:${date.getSeconds().toString().padStart(2, "0")}.${date.getMilliseconds().toString().padStart(3, "0")}`;
var defaultLogger = /* @__PURE__ */ loggerMake(({
  cause,
  date,
  fiber,
  logLevel,
  message
}) => {
  const message_ = Array.isArray(message) ? message.slice() : [message];
  if (cause.reasons.length > 0) {
    message_.push(causePretty(cause));
  }
  const now = date.getTime();
  const spans = fiber.getRef(CurrentLogSpans);
  let spanString = "";
  for (const span of spans) {
    spanString += ` ${formatLogSpan(span, now)}`;
  }
  const annotations = fiber.getRef(CurrentLogAnnotations);
  if (Object.keys(annotations).length > 0) {
    message_.push(annotations);
  }
  const console = fiber.getRef(ConsoleRef);
  const log = fiber.getRef(LogToStderr) ? console.error : console.log;
  log(`[${defaultDateFormat(date)}] ${logLevel.toUpperCase()} (#${fiber.id})${spanString}:`, ...message_);
});
var tracerLogger = /* @__PURE__ */ loggerMake(({
  cause,
  fiber,
  logLevel,
  message
}) => {
  const clock = fiber.getRef(ClockRef);
  const annotations = fiber.getRef(CurrentLogAnnotations);
  const span = fiber.cache.span;
  if (span === undefined || span._tag === "ExternalSpan" || span.status._tag === "Ended")
    return;
  const attributes = {};
  for (const [key, value] of Object.entries(annotations)) {
    assignProperty(attributes, key, value);
  }
  attributes["effect.fiberId"] = fiber.id;
  attributes["effect.logLevel"] = logLevel.toUpperCase();
  if (cause.reasons.length > 0) {
    attributes["effect.cause"] = causePretty(cause);
  }
  span.event(toStringUnknown(Array.isArray(message) && message.length === 1 ? message[0] : message), clock.currentTimeNanosUnsafe(), attributes);
});
function interruptChildrenPatch() {
  fiberMiddleware.interruptChildren ??= fiberInterruptChildren;
}
var undefined_ = /* @__PURE__ */ succeed3(undefined);

// node_modules/effect/dist/Cause.js
var isCause2 = isCause;
var isFailReason2 = isFailReason;
var isDieReason2 = isDieReason;
var fromReasons = causeFromReasons;
var fail4 = causeFail;
var die2 = causeDie;
var makeFailReason = (error) => new Fail(error);
var makeDieReason = (defect) => new Die(defect);
var hasInterruptsOnly2 = hasInterruptsOnly;
var map5 = causeMap;
var squash = causeSquash;
var findErrorOption2 = findErrorOption;
var hasInterrupts2 = hasInterrupts;
var isDone2 = isDone;
var Done2 = Done;
var done2 = done;
var UnknownError2 = UnknownError;
var reasonAnnotations2 = reasonAnnotations;

// node_modules/effect/dist/Exit.js
var succeed4 = exitSucceed;
var failCause2 = exitFailCause;
var fail5 = exitFail;
var interrupt2 = exitInterrupt;
var void_2 = exitVoid;
var isSuccess3 = exitIsSuccess;
var isFailure3 = exitIsFailure;
var asVoidAll = exitAsVoidAll;

// node_modules/effect/dist/Deferred.js
var TypeId5 = "~effect/Deferred";
var DeferredProto = {
  [TypeId5]: {
    _A: identity,
    _E: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var DeferredImpl = function() {
  this.resumes = undefined;
  this.effect = undefined;
};
DeferredImpl.prototype = DeferredProto;
var makeUnsafe2 = () => new DeferredImpl;
var _await = (self) => callbackNoSignal((resume) => {
  if (self.effect)
    return resume(self.effect);
  self.resumes ??= [];
  self.resumes.push(resume);
  return sync(() => {
    const resumes = self.resumes;
    if (resumes === undefined)
      return;
    const index = resumes.indexOf(resume);
    if (index >= 0)
      resumes.splice(index, 1);
  });
}, self);
var completeWith = /* @__PURE__ */ dual(2, (self, effect) => sync(() => doneUnsafe(self, effect)));
var done3 = completeWith;
var fail6 = /* @__PURE__ */ dual(2, (self, error) => done3(self, exitFail(error)));
var failCause3 = /* @__PURE__ */ dual(2, (self, cause) => done3(self, exitFailCause(cause)));
var isDoneUnsafe = (self) => self.effect !== undefined;
var doneUnsafe = (self, effect) => {
  if (self.effect)
    return false;
  self.effect = effect;
  if (self.resumes) {
    const resumes = self.resumes;
    self.resumes = undefined;
    for (let i = 0;i < resumes.length; i++) {
      resumes[i](effect);
    }
  }
  return true;
};

// node_modules/effect/dist/References.js
var TracerEnabled2 = TracerEnabled;
var TracerTimingEnabled2 = TracerTimingEnabled;

// node_modules/effect/dist/Scope.js
var Scope = scopeTag;
var makeUnsafe3 = scopeMakeUnsafe;
var provide = provideScope;
var addFinalizerExit = scopeAddFinalizerExit;
var addFinalizer2 = scopeAddFinalizer;
var forkUnsafe2 = scopeForkUnsafe;
var close = scopeClose;

// node_modules/effect/dist/Layer.js
var TypeId6 = "~effect/Layer";
var MemoMapTypeId = "~effect/Layer/MemoMap";
var makeMemoMapEntry = (memoMap, layer) => {
  const entry = {
    observers: 0,
    deferred: makeUnsafe2(),
    scope: makeUnsafe3(),
    finalizer: (exit) => suspend(() => {
      if (--entry.observers > 0)
        return void_;
      memoMap.map.delete(layer);
      return close(entry.scope, exit);
    })
  };
  return entry;
};
var memoMapObserve = (entry, scope) => {
  if (scope.state._tag === "Closed")
    return false;
  entry.observers++;
  scopeAddFinalizerUnsafe(scope, {}, entry.finalizer);
  return true;
};
var LayerProto = {
  [TypeId6]: {
    _ROut: identity,
    _E: identity,
    _RIn: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var fromBuildUnsafe = (build) => {
  const self = Object.create(LayerProto);
  self.build = build;
  return self;
};
var fromBuild = (build) => fromBuildUnsafe((memoMap, scope) => {
  const layerScope = forkUnsafe2(scope);
  return onExit(build(memoMap, layerScope), (exit) => exit._tag === "Failure" ? close(layerScope, exit) : void_);
});
var fromBuildMemo = (build) => {
  const self = fromBuild((memoMap, scope) => memoMap.getOrElseMemoize(self, scope, build));
  return self;
};

class MemoMapImpl {
  get [MemoMapTypeId]() {
    return MemoMapTypeId;
  }
  parent;
  fresh;
  constructor(parent, fresh) {
    this.parent = parent;
    this.fresh = fresh;
  }
  map = /* @__PURE__ */ new Map;
  get(layer, scope) {
    const local = this.map.get(layer);
    if (local) {
      memoMapObserve(local, scope);
      return local.deferred.effect ?? _await(local.deferred);
    }
    if (this.fresh?.has(layer))
      return;
    return this.parent?.get(layer, scope);
  }
  getOrElseMemoize(layer, scope, build) {
    return suspend(() => {
      let deferred;
      return onExitPrimitive(suspend(() => {
        const existing = this.get(layer, scope);
        if (existing)
          return existing;
        const entry = makeMemoMapEntry(this, layer);
        if (!memoMapObserve(entry, scope))
          return build(this, scope);
        deferred = entry.deferred;
        this.map.set(layer, entry);
        return build(this, entry.scope);
      }), (exit) => {
        if (deferred)
          doneUnsafe(deferred, exit);
      });
    });
  }
}
var makeMemoMapUnsafe = () => new MemoMapImpl;
var forkMemoMapUnsafe = (parent, options) => new MemoMapImpl(parent, options?.fresh ? new Set(options.fresh) : undefined);
class CurrentMemoMap extends (/* @__PURE__ */ Service()("effect/Layer/CurrentMemoMap")) {
  static forkOrCreate(self, options) {
    const current = getOrUndefined2(self, CurrentMemoMap);
    return current ? forkMemoMapUnsafe(current, options) : makeMemoMapUnsafe();
  }
}
var buildWithMemoMap = /* @__PURE__ */ dual(3, (self, memoMap, scope) => provideService(map4(suspend(() => self.build(memoMap, scope)), add(CurrentMemoMap, memoMap)), CurrentMemoMap, memoMap));
var buildWithScope = /* @__PURE__ */ dual(2, (self, scope) => withFiber((fiber) => buildWithMemoMap(self, CurrentMemoMap.forkOrCreate(fiber.context), scope)));
var succeed5 = function() {
  if (arguments.length === 1) {
    return (resource) => succeedContext(make3(arguments[0], resource));
  }
  return succeedContext(make3(arguments[0], arguments[1]));
};
var succeedContext = (context) => fromBuildUnsafe(constant(succeed3(context)));
var sync2 = function() {
  if (arguments.length === 1) {
    return (evaluate) => syncContext(() => make3(arguments[0], evaluate()));
  }
  return syncContext(() => make3(arguments[0], arguments[1]()));
};
var syncContext = (evaluate) => fromBuildMemo(constant(sync(evaluate)));
var effect = function() {
  if (arguments.length === 1) {
    return (effect) => effectImpl(arguments[0], effect);
  }
  return effectImpl(arguments[0], arguments[1]);
};
var effectImpl = (service, effect) => effectContext(map4(effect, (value) => make3(service, value)));
var effectContext = (effect) => fromBuildMemo((_, scope) => provide(effect, scope));
var mergeAllEffect = (layers, memoMap, scope) => {
  const parentScope = forkUnsafe2(scope, "parallel");
  return forEach(layers, (layer) => layer.build(memoMap, forkUnsafe2(parentScope, "sequential")), {
    concurrency: layers.length
  }).pipe(map4((context) => mergeAll(...context)));
};
var mergeAll2 = (...layers) => fromBuildMemo((memoMap, scope) => mergeAllEffect(layers, memoMap, scope));
var provideWith = (self, that, f) => fromBuildMemo((memoMap, scope) => flatMap2(Array.isArray(that) ? mergeAllEffect(that, memoMap, scope) : that.build(memoMap, scope), (context) => self.build(memoMap, scope).pipe(provideContext(context), map4((merged) => f(merged, context)))));
var provide2 = /* @__PURE__ */ dual(2, (self, that) => provideWith(self, that, identity));
var provideMerge = /* @__PURE__ */ dual(2, (self, that) => provideWith(self, that, (self, that) => merge(that, self)));

// node_modules/effect/dist/Clock.js
var Clock = ClockRef;
var currentTimeMillis2 = currentTimeMillis;

// node_modules/effect/dist/String.js
var String3 = globalThis.String;
var loneSurrogate = /[\uD800-\uDFFF]/u;
var isWellFormed = (self) => self.isWellFormed?.() ?? !loneSurrogate.test(self);

// node_modules/effect/dist/internal/random.js
var Random = /* @__PURE__ */ Reference("effect/Random", {
  defaultValue: () => ({
    nextIntUnsafe() {
      return Math.floor(Math.random() * (Number.MAX_SAFE_INTEGER - Number.MIN_SAFE_INTEGER + 1)) + Number.MIN_SAFE_INTEGER;
    },
    nextDoubleUnsafe() {
      return Math.random();
    }
  })
});

// node_modules/effect/dist/Pull.js
var catchDone = /* @__PURE__ */ dual(2, (effect, f) => catchCauseFilter(effect, filterDoneLeftover, (l) => f(l)));
var isDoneCause = (cause) => cause.reasons.some(isDoneFailure);
var isDoneFailure = (failure) => failure._tag === "Fail" && isDone2(failure.error);
var filterDone = (cause) => {
  let done;
  let hasFailure = false;
  for (const reason of cause.reasons) {
    if (isDoneFailure(reason)) {
      done ??= reason.error;
    } else if (reason._tag !== "Interrupt") {
      hasFailure = true;
    }
  }
  if (done === undefined)
    return fail2(cause);
  return hasFailure ? fail2(fromReasons(cause.reasons.filter((reason) => !isDoneFailure(reason)))) : succeed2(done);
};
var filterDoneLeftover = (cause) => {
  const done = filterDone(cause);
  return isFailure2(done) ? done : succeed2(done.success.value);
};
var doneExitFromCause = (cause) => {
  const halt = filterDone(cause);
  return !isFailure2(halt) ? succeed4(halt.success.value) : failCause2(halt.failure);
};
var matchEffect2 = /* @__PURE__ */ dual(2, (self, options) => matchCauseEffect(self, {
  onSuccess: options.onSuccess,
  onFailure: (cause) => {
    const halt = filterDone(cause);
    return !isFailure2(halt) ? options.onDone(halt.success.value) : options.onFailure(halt.failure);
  }
}));

// node_modules/effect/dist/Schedule.js
var TypeId7 = "~effect/Schedule";
var randomNext = /* @__PURE__ */ Random.useSync((random) => random.nextDoubleUnsafe());
var CurrentMetadata = /* @__PURE__ */ Reference("effect/Schedule/CurrentMetadata", {
  defaultValue: /* @__PURE__ */ constant({
    input: undefined,
    output: undefined,
    duration: zero,
    attempt: 0,
    start: 0,
    now: 0,
    elapsed: 0,
    elapsedSincePrevious: 0
  })
});
var ScheduleProto = {
  [TypeId7]: {
    _Out: identity,
    _In: identity,
    _Env: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var isSchedule = (u) => hasProperty2(u, TypeId7);
var fromStep = (step) => {
  const self = Object.create(ScheduleProto);
  self.step = step;
  return self;
};
var metadataFn = () => {
  let n = 0;
  let previous;
  let start;
  return (now, input) => {
    if (start === undefined)
      start = now;
    const elapsed = now - start;
    const elapsedSincePrevious = previous === undefined ? 0 : now - previous;
    previous = now;
    return {
      input,
      attempt: ++n,
      start,
      now,
      elapsed,
      elapsedSincePrevious
    };
  };
};
var fromStepWithMetadata = (step) => fromStep(map4(step, (f) => {
  const meta = metadataFn();
  return (now, input) => f(meta(now, input));
}));
var toStep = (schedule) => catchCause(schedule.step, (cause) => succeed3(() => failCause(cause)));
var toStepWithMetadata = (schedule) => clockWith((clock) => map4(toStep(schedule), (step) => {
  const metaFn = metadataFn();
  return (input) => suspend(() => {
    const now = clock.currentTimeMillisUnsafe();
    return flatMap2(step(now, input), ([output, duration]) => {
      const meta = metaFn(now, input);
      meta.output = output;
      meta.duration = duration;
      return as(sleep(duration), meta);
    });
  });
}));
var min3 = (schedules) => fromStep(map4(all(schedules.map(toStep)), (steps) => {
  const active = steps;
  return (now, input) => flatMap2(forEach(active, (step, index) => step === undefined ? undefined_ : matchEffect2(step(now, input), {
    onSuccess: (result) => succeed3(result[1]),
    onDone: () => {
      active[index] = undefined;
      return undefined_;
    },
    onFailure: failCause
  })), (results) => {
    const duration = minDuration(results);
    if (duration === undefined) {
      return done2(zero);
    }
    return succeed3([duration, duration]);
  });
}));
var minDuration = (results) => {
  let min = undefined;
  for (let i = 0;i < results.length; i++) {
    const duration = results[i];
    if (duration !== undefined) {
      min = min === undefined ? duration : min2(min, duration);
    }
  }
  return min;
};
var exponential = (base, factor = 2) => {
  const baseMillis = toMillis(fromInputUnsafe(base));
  return fromStepWithMetadata(succeed3((meta) => {
    const duration = millis(baseMillis * Math.pow(factor, meta.attempt - 1));
    return succeed3([duration, duration]);
  }));
};
var modifyDelay = /* @__PURE__ */ dual(2, (self, f) => fromStep(map4(toStep(self), (step) => {
  const meta = metadataFn();
  return (now, input) => flatMap2(step(now, input), ([output, duration]) => map4(f({
    ...meta(now, input),
    output,
    duration
  }), (replacement) => [output, fromInputUnsafe(replacement)]));
})));
var jittered = (self) => modifyDelay(self, ({
  duration
}) => map4(randomNext, (random) => {
  const millis2 = toMillis(duration);
  return millis(millis2 * 0.8 * (1 - random) + millis2 * 1.2 * random);
}));
var passthrough = (self) => fromStep(map4(toStep(self), (step) => (now, input) => matchEffect2(step(now, input), {
  onSuccess: (result) => succeed3([input, result[1]]),
  onFailure: failCause,
  onDone: () => done2(input)
})));
var spaced = (duration) => {
  const decoded = fromInputUnsafe(duration);
  return fromStepWithMetadata(succeed3((meta) => succeed3([meta.attempt - 1, decoded])));
};
var while_ = /* @__PURE__ */ dual(2, (self, predicate) => fromStep(map4(toStep(self), (step) => {
  const meta = metadataFn();
  return (now, input) => flatMap2(step(now, input), (result) => {
    const [output, duration] = result;
    const eff = predicate({
      ...meta(now, input),
      output,
      duration
    });
    return flatMap2(isEffect(eff) ? eff : succeed3(eff), (check) => check ? succeed3(result) : done2(output));
  });
})));
var forever2 = /* @__PURE__ */ spaced(zero);

// node_modules/effect/dist/internal/layer.js
var provideLayer = (self, layer, options) => scopedWith((scope) => flatMap2(options?.local ? buildWithMemoMap(layer, makeMemoMapUnsafe(), scope) : buildWithScope(layer, scope), (context) => provideContext(self, context)));
var provide3 = /* @__PURE__ */ dual((args) => isEffect(args[0]), (self, source, options) => isContext(source) ? provideContext(self, source) : provideLayer(self, Array.isArray(source) ? mergeAll2(...source) : source, options));

// node_modules/effect/dist/internal/schedule.js
var retryOrElse = /* @__PURE__ */ dual(3, (self, policy, orElse) => flatMap2(toStepWithMetadata(policy), (step) => {
  let meta = CurrentMetadata.defaultValue();
  let lastError;
  const loop = catchCauseFilter(suspend(() => provideService(self, CurrentMetadata, meta)), findRecoverableError, (error) => {
    lastError = error;
    return flatMap2(step(error), (meta_) => {
      meta = meta_;
      return loop;
    });
  });
  return catchDone(loop, (out) => internalCall(() => orElse(lastError, out)));
}));
var retry = /* @__PURE__ */ dual(2, (self, options) => {
  const schedule = typeof options === "function" ? options(identity) : isSchedule(options) ? options : buildFromOptions(options);
  return retryOrElse(self, schedule, fail3);
});
var passthroughForever = /* @__PURE__ */ passthrough(forever2);
var buildFromOptions = (options) => {
  let schedule = options.schedule ? passthrough(options.schedule) : passthroughForever;
  if (options.while) {
    schedule = while_(schedule, ({
      input
    }) => {
      const applied = options.while(input);
      return isEffect(applied) ? applied : succeed3(applied);
    });
  }
  if (options.until) {
    schedule = while_(schedule, ({
      input
    }) => {
      const applied = options.until(input);
      return isEffect(applied) ? map4(applied, (b) => !b) : succeed3(!applied);
    });
  }
  if (options.times !== undefined) {
    schedule = while_(schedule, ({
      attempt
    }) => succeed3(attempt <= options.times));
  }
  return schedule;
};

// node_modules/effect/dist/Effect.js
var isEffect2 = isEffect;
var all2 = all;
var forEach2 = forEach;
var whileLoop2 = whileLoop;
var promise2 = promise;
var tryPromise2 = tryPromise;
var succeed6 = succeed3;
var suspend2 = suspend;
var sync3 = sync;
var void_3 = void_;
var undefined_2 = undefined_;
var callback2 = callback;
var never2 = never;
var gen2 = gen;
var fail7 = fail3;
var failSync2 = failSync;
var failCause4 = failCause;
var failCauseSync2 = failCauseSync;
var die3 = die;
var try_3 = try_2;
var yieldNow2 = yieldNow;
var withFiber2 = withFiber;
var fromResult2 = fromResult;
var flatMap3 = flatMap2;
var andThen2 = andThen;
var tap2 = tap;
var exit2 = exit;
var map6 = map4;
var as2 = as;
var asVoid2 = asVoid;
var zipWith2 = zipWith;
var catch_2 = catch_;
var catchTag2 = catchTag;
var catchReason2 = catchReason;
var catchCause2 = catchCause;
var catchIf2 = catchIf;
var mapError3 = mapError2;
var orDie2 = orDie;
var tapError2 = tapError;
var tapCause2 = tapCause;
var retry2 = retry;
var ignore2 = ignore;
var ignoreCause2 = ignoreCause;
var orElseSucceed2 = orElseSucceed;
var timeoutOrElse2 = timeoutOrElse;
var sleep2 = sleep;
var raceFirst2 = raceFirst;
var matchCauseEffect2 = matchCauseEffect;
var matchEffect3 = matchEffect;
var context2 = context;
var contextWith2 = contextWith;
var provide4 = provide3;
var provideContext2 = provideContext;
var serviceOption2 = serviceOption;
var updateContext2 = updateContext;
var scope2 = scope;
var scoped2 = scoped;
var scopedWith2 = scopedWith;
var acquireRelease2 = acquireRelease;
var addFinalizer3 = addFinalizer;
var ensuring2 = ensuring;
var onError2 = onError;
var onExitPrimitive2 = onExitPrimitive;
var onExit2 = onExit;
var cached2 = cached;
var interrupt3 = interrupt;
var onInterrupt2 = onInterrupt;
var uninterruptible2 = uninterruptible;
var uninterruptibleMask2 = uninterruptibleMask;
var forever3 = forever;
var useSpan2 = useSpan;
var withSpan2 = withSpan;
var withParentSpan2 = withParentSpan;
var forkChild2 = forkChild;
var forkIn2 = forkIn;
var forkScoped2 = forkScoped;
var runFork2 = runFork;
var runForkWith2 = runForkWith;
var runPromise2 = runPromise;
var runSync2 = runSync;
var runSyncExit2 = runSyncExit;
var fnUntraced2 = fnUntraced;
var fn2 = fn;
var logError = /* @__PURE__ */ logWithLevel("Error");
var effectify = (fn, onError, onSyncError) => (...args) => callback2((resume) => {
  let synchronous = true;
  let pending;
  try {
    fn(...args, (err, result) => {
      const effect = err ? onError ? suspend2(() => fail7(onError(err, args))) : fail7(err) : succeed6(result);
      if (synchronous) {
        pending ??= effect;
      } else {
        resume(effect);
      }
    });
  } catch (err) {
    pending = onSyncError ? fail7(onSyncError(err, args)) : die3(err);
  }
  synchronous = false;
  if (pending) {
    resume(pending);
  }
});
var mapEager2 = mapEager;
var mapErrorEager2 = mapErrorEager;
var mapBothEager2 = mapBothEager;
var flatMapEager2 = flatMapEager;
var catchEager2 = catchEager;
var fnUntracedEager2 = fnUntracedEager;

// node_modules/effect/dist/Fiber.js
var awaitAll = fiberAwaitAll;
var join = fiberJoin;
var interrupt4 = fiberInterrupt;
var getCurrent = getCurrentFiber;
var runIn = fiberRunIn;

// node_modules/effect/dist/MutableList.js
var Empty = /* @__PURE__ */ Symbol.for("effect/MutableList/Empty");
var make6 = () => ({
  head: undefined,
  tail: undefined,
  length: 0
});
var compactHead = (self) => {
  const head = self.head;
  if (head.offset >= 1024 && head === self.tail && head.mutable && (head.array.length - head.offset) * 8 <= head.offset) {
    self.head = self.tail = {
      array: head.array.slice(head.offset),
      mutable: true,
      offset: 0,
      next: undefined
    };
  }
};
var emptyBucket = () => ({
  array: [],
  mutable: true,
  offset: 0,
  next: undefined
});
var append = (self, message) => {
  if (!self.tail) {
    self.head = self.tail = emptyBucket();
  } else if (!self.tail.mutable) {
    self.tail.next = emptyBucket();
    self.tail = self.tail.next;
  }
  self.tail.array.push(message);
  self.length++;
};
var clear = (self) => {
  self.head = self.tail = undefined;
  self.length = 0;
};
var takeN = (self, n) => {
  n = normalize(n);
  if (n <= 0 || !self.head)
    return [];
  n = Math.min(n, self.length);
  if (n === self.length && self.head?.offset === 0 && !self.head.next) {
    const array = self.head.array;
    clear(self);
    return array;
  }
  const array = new Array(n);
  let index = 0;
  let chunk = self.head;
  while (chunk) {
    while (chunk.offset < chunk.array.length) {
      array[index++] = chunk.array[chunk.offset];
      if (chunk.mutable)
        chunk.array[chunk.offset] = undefined;
      chunk.offset++;
      if (index === n) {
        self.head = chunk.offset === chunk.array.length && chunk.next ? chunk.next : chunk;
        self.length -= n;
        if (self.length === 0)
          clear(self);
        else
          compactHead(self);
        return array;
      }
    }
    chunk = chunk.next;
  }
  clear(self);
  return array;
};
var takeNVoid = (self, n) => {
  n = normalize(n);
  if (n <= 0 || !self.head)
    return;
  n = Math.min(n, self.length);
  if (n === self.length && self.head?.offset === 0 && !self.head.next) {
    clear(self);
    return;
  }
  let count = 0;
  let chunk = self.head;
  while (chunk) {
    const size = chunk.array.length - chunk.offset;
    if (count + size > n) {
      chunk.offset += n - count;
      self.head = chunk;
      self.length -= n;
      compactHead(self);
      return;
    }
    count += size;
    chunk = chunk.next;
  }
  clear(self);
  return;
};
var take = (self) => {
  if (!self.head)
    return Empty;
  const message = self.head.array[self.head.offset];
  if (self.head.mutable)
    self.head.array[self.head.offset] = undefined;
  self.head.offset++;
  self.length--;
  if (self.head.offset === self.head.array.length) {
    if (self.head.next) {
      self.head = self.head.next;
    } else {
      clear(self);
    }
  } else {
    compactHead(self);
  }
  return message;
};

// node_modules/effect/dist/Queue.js
var TypeId8 = "~effect/Queue";
var EnqueueTypeId = "~effect/Queue/Enqueue";
var DequeueTypeId = "~effect/Queue/Dequeue";
var variance = {
  _A: identity,
  _E: identity
};
var QueueProto = {
  [TypeId8]: variance,
  [EnqueueTypeId]: variance,
  [DequeueTypeId]: variance,
  ...PipeInspectableProto,
  toJSON() {
    return {
      _id: "effect/Queue",
      state: this.state._tag,
      size: sizeUnsafe(this)
    };
  }
};
var make7 = (options) => withFiber((fiber) => {
  const self = Object.create(QueueProto);
  self.dispatcher = fiber.currentDispatcher;
  self.capacity = options?.capacity ?? Number.POSITIVE_INFINITY;
  self.strategy = options?.strategy ?? "suspend";
  self.messages = make6();
  self.scheduleRunning = false;
  self.state = {
    _tag: "Open",
    takers: new Set,
    offers: new Set,
    awaiters: new Set
  };
  return succeed3(self);
});
var bounded = (capacity) => make7({
  capacity
});
var sliding = (capacity) => make7({
  capacity,
  strategy: "sliding"
});
var offer = /* @__PURE__ */ dual(2, (self, message) => self.strategy === "suspend" ? offerOrWait(self, message) : suspend(() => offerUnsafe(self, message) ? exitTrue : exitFalse));
var offerUnsafe = (self, message) => {
  if (self.state._tag !== "Open") {
    return false;
  } else if (self.messages.length >= self.capacity) {
    if (self.capacity <= 0 && self.state.takers.size > (self.strategy === "sliding" ? 0 : self.messages.length)) {
      append(self.messages, message);
      if (self.strategy === "sliding") {
        takeNVoid(self.messages, self.messages.length - self.state.takers.size);
      }
      releaseTakers(self);
      return true;
    } else if (self.strategy === "sliding") {
      if (self.capacity > 0) {
        take(self.messages);
        append(self.messages, message);
      }
      return true;
    }
    return false;
  }
  append(self.messages, message);
  scheduleReleaseTaker(self);
  return true;
};
var failCause5 = /* @__PURE__ */ dual(2, (self, cause) => sync(() => failCauseUnsafe(self, cause)));
var failCauseUnsafe = (self, cause) => {
  if (self.state._tag !== "Open") {
    return false;
  }
  const exit = exitFailCause(cause);
  const fail = exitZipRight(exit, exitFailDone);
  if (self.state.offers.size === 0 && self.messages.length === 0) {
    finalize(self, fail);
    return true;
  }
  self.state = {
    ...self.state,
    _tag: "Closing",
    exit: fail
  };
  scheduleReleaseTaker(self);
  return true;
};
var endUnsafe = (self) => failCauseUnsafe(self, causeFail(Done()));
var shutdown = (self) => sync(() => shutdownUnsafe(self));
var shutdownUnsafe = (self) => {
  if (self.state._tag === "Done") {
    return false;
  }
  clear(self.messages);
  const offers = self.state.offers;
  finalize(self, self.state._tag === "Open" ? exitInterrupt2 : self.state.exit);
  for (const entry of offers) {
    resumeUnoffered(entry);
  }
  return true;
};
var takeAll2 = (self) => takeBetween(self, 1, Number.POSITIVE_INFINITY);
var takeBetween = /* @__PURE__ */ dual(3, (self, min, max) => {
  min = normalize(min);
  max = normalize(max);
  return suspendTake(() => takeBetweenUnsafe(self, min, max) ?? andThen(awaitTake(self, () => canTake(self, min)), takeBetween(self, min, max)));
});
var take2 = /* @__PURE__ */ makePrimitive({
  op: "QueueTake",
  [evaluate](fiber) {
    const self = this[args];
    const exit = takeUnsafe(self);
    return exit !== undefined ? exit[evaluate](fiber) : andThen(awaitTake(self, () => canTake(self, 1)), take2(self));
  }
});
var poll = (self) => suspendTake(() => {
  const result = takeUnsafe(self);
  if (result === undefined) {
    return succeed3(none2());
  }
  if (result._tag === "Success") {
    return succeed3(some2(result.value));
  }
  return succeed3(none2());
});
var takeUnsafe = (self) => {
  if (self.state._tag === "Done") {
    return self.state.exit;
  }
  if (self.messages.length > 0) {
    const message = take(self.messages);
    releaseCapacity(self);
    return exitSucceed(message);
  } else if (self.capacity <= 0 && self.state.offers.size > 0) {
    const message = takeOfferUnsafe(self.state.offers);
    releaseCapacity(self);
    return exitSucceed(message);
  }
  return;
};
var sizeUnsafe = (self) => self.state._tag === "Done" ? 0 : self.messages.length;
var exitFalse = /* @__PURE__ */ exitSucceed(false);
var exitTrue = /* @__PURE__ */ exitSucceed(true);
var exitFailDone = /* @__PURE__ */ exitFail(/* @__PURE__ */ Done());
var exitInterrupt2 = /* @__PURE__ */ exitInterrupt();
var releaseTakers = (self) => {
  if (self.state._tag === "Done" || self.state.takers.size === 0) {
    return;
  }
  for (const taker of self.state.takers) {
    if (!taker.ready())
      continue;
    self.state.takers.delete(taker);
    taker.resume(exitVoid);
    if (self.messages.length === 0) {
      break;
    }
  }
};
var scheduleReleaseTaker = (self) => {
  if (self.scheduleRunning || self.state._tag === "Done" || self.state.takers.size === 0) {
    return;
  }
  self.scheduleRunning = true;
  self.dispatcher.scheduleTask(() => {
    self.scheduleRunning = false;
    releaseTakers(self);
  }, 0);
};
var takeBetweenUnsafe = (self, min, max) => {
  if (self.state._tag === "Done") {
    return self.state.exit;
  } else if (max <= 0 || min <= 0) {
    return exitSucceed([]);
  } else if (!canTake(self, min)) {
    return;
  }
  const messages = self.messages.length > 0 ? takeN(self.messages, max) : [takeOfferUnsafe(self.state.offers)];
  releaseCapacity(self);
  return exitSucceed(messages);
};
var suspendTake = /* @__PURE__ */ makePrimitive({
  op: "QueueTake",
  [evaluate](fiber) {
    const effect = this[args]();
    return isExit(effect) ? effect[evaluate](fiber) : effect;
  }
});
var canTake = (self, min) => self.messages.length >= (self.state._tag === "Closing" ? 1 : Math.min(min, self.capacity || 1)) || self.capacity <= 0 && self.state._tag !== "Done" && self.state.offers.size > 0;
var awaitTake = (self, ready) => callbackNoSignal((resume) => {
  if (self.state._tag === "Done")
    return resume(self.state.exit);
  if (ready())
    return resume(exitVoid);
  const taker = {
    ready,
    resume
  };
  self.state.takers.add(taker);
  return sync(() => {
    if (self.state._tag !== "Done")
      self.state.takers.delete(taker);
  });
}, self);
var offerOrWait = (self, message) => callbackNoSignal((resume) => offerUnsafe(self, message) ? resume(exitTrue) : waitToOffer(self, {
  _tag: "Single",
  message,
  resume
}), self);
var waitToOffer = (self, entry) => {
  if (self.state._tag !== "Open")
    return resumeUnoffered(entry);
  const offers = self.state.offers;
  offers.add(entry);
  return sync(() => {
    if (self.state._tag === "Done")
      return;
    offers.delete(entry);
    if (self.state._tag === "Closing" && offers.size === 0 && self.messages.length === 0) {
      finalize(self, self.state.exit);
    }
  });
};
var resumeUnoffered = (entry) => entry._tag === "Single" ? entry.resume(exitFalse) : entry.resume(exitSucceed(entry.remaining.slice(entry.offset)));
var takeOfferUnsafe = (offers) => {
  const entry = offers.values().next().value;
  if (entry._tag === "Single") {
    offers.delete(entry);
    entry.resume(exitTrue);
    return entry.message;
  }
  const message = entry.remaining[entry.offset++];
  if (entry.offset === entry.remaining.length) {
    offers.delete(entry);
    entry.resume(exitSucceed([]));
  }
  return message;
};
var releaseCapacity = (self) => {
  if (self.state._tag === "Done") {
    return isDoneCause(self.state.exit.cause);
  } else if (self.state.offers.size === 0) {
    if (self.state._tag === "Closing" && self.messages.length === 0) {
      finalize(self, self.state.exit, true);
      return isDoneCause(self.state.exit.cause);
    }
    return false;
  }
  for (const entry of self.state.offers) {
    let n = self.capacity - self.messages.length;
    if (n <= 0)
      break;
    else if (entry._tag === "Single") {
      append(self.messages, entry.message);
      self.state.offers.delete(entry);
      entry.resume(exitTrue);
    } else {
      for (;entry.offset < entry.remaining.length; entry.offset++) {
        if (n === 0)
          return false;
        append(self.messages, entry.remaining[entry.offset]);
        n--;
      }
      self.state.offers.delete(entry);
      entry.resume(exitSucceed([]));
    }
    const state = self.state;
    if (state._tag === "Done") {
      return isDoneCause(state.exit.cause);
    }
  }
  return false;
};
var finalize = (self, exit, deferNotify = false) => {
  if (self.state._tag === "Done") {
    return;
  }
  const openState = self.state;
  self.state = {
    _tag: "Done",
    exit
  };
  if (openState.takers.size === 0 && openState.awaiters.size === 0)
    return;
  const notify = () => {
    for (const taker of openState.takers) {
      taker.resume(exit);
    }
    openState.takers.clear();
    for (const awaiter of openState.awaiters) {
      awaiter(exit);
    }
    openState.awaiters.clear();
  };
  if (deferNotify)
    self.dispatcher.scheduleTask(notify, 0);
  else
    notify();
};

// node_modules/effect/dist/Semaphore.js
var makeUnsafe4 = (permits) => new SemaphoreImpl(permits);
var firstAvailableWaiter = (self) => {
  if (self.free < self.waiterPermitsLowerBound)
    return;
  for (const waiter of self.waiters) {
    if (waiter.permits <= self.free)
      return waiter;
  }
};
var takePermits = (self, n, onAcquire, restore = identity, spanName, options) => withFiber((fiber) => {
  if (self.free >= n && firstAvailableWaiter(self) === undefined) {
    self.taken += n;
    return onAcquire(fiber);
  }
  const span = spanName === undefined ? undefined : makeSpanUnsafe(fiber, spanName, options);
  const waiter = {
    permits: n,
    resume: undefined
  };
  const remove = (exit) => {
    if (self.waiters.delete(waiter)) {
      if (self.waiters.size === 0)
        self.waiterPermitsLowerBound = Infinity;
      self.releaseUnsafe(fiber, 0);
      if (span) {
        endSpanUnsafe(span, exit, fiber.getRef(ClockRef), fiber.getRef(TracerTimingEnabled));
      }
    }
    return;
  };
  self.waiters.add(waiter);
  if (n < self.waiterPermitsLowerBound)
    self.waiterPermitsLowerBound = n;
  onExitUnsafe(fiber, remove);
  const wait = restore(callbackNoSignal((resume) => {
    if (firstAvailableWaiter(self) === waiter) {
      resume(void_);
    } else {
      waiter.resume = resume;
    }
  }, self));
  const claim = withFiber(() => {
    if (firstAvailableWaiter(self) !== waiter)
      return loop;
    self.taken += n;
    const acquired = onAcquire(fiber);
    remove(exitVoid);
    return acquired;
  });
  const loop = flatMap2(wait, () => claim);
  return loop;
});
var TypeId9 = "~effect/Semaphore";
var withPermitsImpl = (self, n, spanName, options) => (effect) => uninterruptibleMask((restore) => takePermits(self, n, (fiber) => {
  onExitUnsafe(fiber, () => {
    self.releaseUnsafe(fiber, n);
    return;
  });
  return restore(effect);
}, restore, spanName, options));

class SemaphoreImpl {
  [TypeId9] = TypeId9;
  waiters = /* @__PURE__ */ new Set;
  waiterPermitsLowerBound = Infinity;
  taken = 0;
  permits;
  constructor(permits) {
    this.permits = permits;
  }
  get free() {
    return this.permits - this.taken;
  }
  take(n) {
    return takePermits(this, n, () => succeed3(n));
  }
  takeScoped(n) {
    return uninterruptibleMask((restore) => flatMap2(scope, (scope) => takePermits(this, n, () => scopeAddFinalizer(scope, this.release(n)), restore)));
  }
  takeIfAvailable(n) {
    return suspend(() => {
      if (this.free < n)
        return succeed3(false);
      this.taken += n;
      return succeed3(true);
    });
  }
  releaseUnsafe(fiber, n) {
    this.taken -= n;
    if (this.waiters.size > 0) {
      fiber.currentDispatcher.scheduleTask(() => {
        let remaining = this.free;
        const woken = [];
        for (const waiter of this.waiters) {
          if (remaining < this.waiterPermitsLowerBound)
            break;
          if (waiter.permits > remaining)
            continue;
          remaining -= waiter.permits;
          woken.push(waiter);
        }
        for (const waiter of woken) {
          if (!this.waiters.has(waiter))
            continue;
          const resume = waiter.resume;
          waiter.resume = undefined;
          resume?.(void_);
        }
      }, 0);
    }
    return this.free;
  }
  resize(permits) {
    return withFiber((fiber) => {
      this.permits = permits;
      if (this.free < 0)
        return void_;
      this.releaseUnsafe(fiber, 0);
      return void_;
    });
  }
  release(n) {
    return withFiber((fiber) => succeed3(this.releaseUnsafe(fiber, n)));
  }
  get releaseAll() {
    return withFiber((fiber) => succeed3(this.releaseUnsafe(fiber, this.taken)));
  }
  withPermits(n) {
    return withPermitsImpl(this, n);
  }
  withPermit = /* @__PURE__ */ this.withPermits(1);
  withPermitsIfAvailable(n) {
    return (self) => uninterruptibleMask((restore) => {
      if (this.free < n)
        return succeedNone;
      this.taken += n;
      return onExitPrimitive(restore(asSome(self)), () => {
        this.releaseUnsafe(getCurrentFiber(), n);
        return;
      }, true);
    });
  }
}

// node_modules/effect/dist/BigInt.js
var BigInt2 = globalThis.BigInt;
var toNumber = (b) => {
  if (b > BigInt2(Number.MAX_SAFE_INTEGER) || b < BigInt2(Number.MIN_SAFE_INTEGER)) {
    return none2();
  }
  return some2(Number(b));
};

// node_modules/effect/dist/ByteSize.js
var bigint03 = /* @__PURE__ */ BigInt(0);
var bigint12 = /* @__PURE__ */ BigInt(1);
var decimalBase = /* @__PURE__ */ BigInt(1000);
var binaryBase = /* @__PURE__ */ BigInt(1024);
var decimalUnits = [{
  symbol: "B",
  factor: bigint12,
  names: ["B", "byte", "bytes"]
}, {
  symbol: "kB",
  factor: decimalBase,
  names: ["kB", "kilobyte", "kilobytes"]
}, {
  symbol: "MB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(2),
  names: ["MB", "megabyte", "megabytes"]
}, {
  symbol: "GB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(3),
  names: ["GB", "gigabyte", "gigabytes"]
}, {
  symbol: "TB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(4),
  names: ["TB", "terabyte", "terabytes"]
}, {
  symbol: "PB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(5),
  names: ["PB", "petabyte", "petabytes"]
}, {
  symbol: "EB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(6),
  names: ["EB", "exabyte", "exabytes"]
}, {
  symbol: "ZB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(7),
  names: ["ZB", "zettabyte", "zettabytes"]
}, {
  symbol: "YB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(8),
  names: ["YB", "yottabyte", "yottabytes"]
}, {
  symbol: "RB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(9),
  names: ["RB", "ronnabyte", "ronnabytes"]
}, {
  symbol: "QB",
  factor: decimalBase ** /* @__PURE__ */ BigInt(10),
  names: ["QB", "quettabyte", "quettabytes"]
}];
var binaryUnits = [decimalUnits[0], {
  symbol: "KiB",
  factor: binaryBase,
  names: ["KiB", "kibibyte", "kibibytes"]
}, {
  symbol: "MiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(2),
  names: ["MiB", "mebibyte", "mebibytes"]
}, {
  symbol: "GiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(3),
  names: ["GiB", "gibibyte", "gibibytes"]
}, {
  symbol: "TiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(4),
  names: ["TiB", "tebibyte", "tebibytes"]
}, {
  symbol: "PiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(5),
  names: ["PiB", "pebibyte", "pebibytes"]
}, {
  symbol: "EiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(6),
  names: ["EiB", "exbibyte", "exbibytes"]
}, {
  symbol: "ZiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(7),
  names: ["ZiB", "zebibyte", "zebibytes"]
}, {
  symbol: "YiB",
  factor: binaryBase ** /* @__PURE__ */ BigInt(8),
  names: ["YiB", "yobibyte", "yobibytes"]
}];
var allUnits = [...decimalUnits, .../* @__PURE__ */ binaryUnits.slice(1)];
var unitsByName = /* @__PURE__ */ new Map(/* @__PURE__ */ allUnits.flatMap((unit) => unit.names.map((name) => [name, unit])));
var make8 = (value) => value;
var invalid2 = (message) => {
  throw new Error(`Invalid ByteSize: ${message}`);
};
var fromNumber = (input) => {
  if (!Number.isSafeInteger(input) || input < 0) {
    return invalid2(`expected a non-negative safe integer, received ${input}`);
  }
  return make8(BigInt(input));
};
var maxSafeInteger = /* @__PURE__ */ BigInt(Number.MAX_SAFE_INTEGER);
var scaleDecimal = (quantity, factor) => {
  const match = /^(\d+)(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(quantity);
  if (match === null)
    return;
  const fraction = match[2] ?? "";
  const numerator = BigInt(match[1] + fraction) * factor;
  const shift = Number(match[3] ?? 0) - fraction.length;
  if (shift >= 0)
    return numerator * BigInt(10) ** BigInt(shift);
  const scale = BigInt(10) ** BigInt(-shift);
  return numerator % scale === bigint03 ? numerator / scale : undefined;
};
var fromStringUnsafe = (input) => {
  const match = /^\s*(\d+(?:\.\d+)?)\s*([A-Za-z]+)\s*$/.exec(input);
  if (match === null)
    return invalid2(`unsupported syntax ${JSON.stringify(input)}`);
  const unit = unitsByName.get(match[2]);
  if (unit === undefined)
    return invalid2(`unsupported unit ${JSON.stringify(match[2])}`);
  const value = scaleDecimal(match[1], unit.factor);
  if (value === undefined)
    return invalid2(`${JSON.stringify(input)} does not represent an integral number of bytes`);
  return make8(value);
};
var fromInputUnsafe2 = (input) => {
  switch (typeof input) {
    case "bigint":
      if (input < bigint03)
        return invalid2(`expected a non-negative bigint, received ${input}`);
      return make8(input);
    case "number":
      return fromNumber(input);
    case "string":
      return fromStringUnsafe(input);
  }
  return invalid2(`unsupported input ${input}`);
};
var bytes = (value) => typeof value === "bigint" ? fromInputUnsafe2(value) : fromNumber(value);

// node_modules/effect/dist/internal/base64.js
var decodeNative = (str, decodedLength, options) => {
  if (str.length < 128)
    return;
  const NativeUint8Array = Uint8Array;
  if (typeof NativeUint8Array.fromBase64 !== "function") {
    const Buffer2 = getBuffer();
    if (Buffer2 === undefined)
      return;
    const encoding = options?.alphabet ?? "base64";
    const bytes = new Uint8Array(decodedLength);
    const buffer = Buffer2.from(bytes.buffer);
    const canonical = options !== undefined && str.endsWith("=") ? str.slice(0, str.indexOf("=")) : str;
    return buffer.write(str, encoding) === decodedLength && buffer.toString(encoding) === canonical ? bytes : null;
  }
  try {
    const bytes = NativeUint8Array.fromBase64(str, options);
    return bytes.length === decodedLength ? bytes : null;
  } catch {
    return null;
  }
};
var typedArrayPrototype = /* @__PURE__ */ Object.getPrototypeOf(Uint8Array.prototype);
var typedArrayBuffer = Object.getOwnPropertyDescriptor(typedArrayPrototype, "buffer").get;
var typedArrayByteOffset = Object.getOwnPropertyDescriptor(typedArrayPrototype, "byteOffset").get;
var typedArrayByteLength = Object.getOwnPropertyDescriptor(typedArrayPrototype, "byteLength").get;
var getBuffer = () => {
  const global = globalThis;
  return typeof global.process?.versions?.node === "string" && typeof global.Buffer === "function" ? global.Buffer : undefined;
};
var encodeBuffer = (bytes, encoding) => {
  const Buffer2 = getBuffer();
  if (Buffer2 === undefined)
    return;
  const byteLength = typedArrayByteLength.call(bytes);
  if (byteLength < 32)
    return;
  return Buffer2.from(typedArrayBuffer.call(bytes), typedArrayByteOffset.call(bytes), byteLength).toString(encoding);
};
var stripCrlf = (str) => str.indexOf(`
`) === -1 && str.indexOf("\r") === -1 ? str : str.replace(/[\n\r]/g, "");

// node_modules/effect/dist/encoding/Base64.js
var encode = (input) => encodeBytes(typeof input === "string" ? encoder.encode(input) : input);
var decode = (str) => {
  const stripped = stripCrlf(str);
  const length = stripped.length;
  if (length % 4 !== 0) {
    return fail2(new EncodingError({
      kind: "Decode",
      module: "Base64",
      input: stripped,
      message: `Length must be a multiple of 4, but is ${length}`
    }));
  }
  const index = stripped.indexOf("=");
  if (index !== -1 && (index < length - 2 || index === length - 2 && stripped[length - 1] !== "=")) {
    return fail2(new EncodingError({
      kind: "Decode",
      module: "Base64",
      input: stripped,
      message: "Found a '=' character, but it is not at the end"
    }));
  }
  const missingOctets = stripped.endsWith("==") ? 2 : stripped.endsWith("=") ? 1 : 0;
  const decodedLength = 3 * (length / 4) - missingOctets;
  const native = decodeNative(stripped, decodedLength, undefined);
  if (native)
    return succeed2(native);
  if (native === null) {
    const invalid = invalidCharacter.exec(stripped);
    if (invalid !== null) {
      return fail2(new EncodingError({
        kind: "Decode",
        module: "Base64",
        input: stripped,
        message: `Invalid character ${invalid[0]}`
      }));
    }
  }
  try {
    const result = new Uint8Array(decodedLength);
    for (let i = 0, j = 0;i < length; i += 4, j += 3) {
      const buffer = getCode(stripped.charCodeAt(i)) << 18 | getCode(stripped.charCodeAt(i + 1)) << 12 | getCode(stripped.charCodeAt(i + 2)) << 6 | getCode(stripped.charCodeAt(i + 3));
      result[j] = buffer >> 16;
      result[j + 1] = buffer >> 8 & 255;
      result[j + 2] = buffer & 255;
    }
    return succeed2(result);
  } catch (cause) {
    return fail2(new EncodingError({
      kind: "Decode",
      module: "Base64",
      input: stripped,
      message: cause instanceof Error ? cause.message : "Invalid input"
    }));
  }
};
var encodeBytes = (bytes) => {
  const length = bytes.length;
  const toBase64 = Uint8Array.prototype.toBase64;
  if (length >= 32) {
    if (typeof toBase64 === "function")
      return toBase64.call(bytes);
    const encoded = encodeBuffer(bytes, "base64");
    if (encoded !== undefined)
      return encoded;
  }
  return length < 128 ? encodeShort(bytes) : encodeLong(bytes);
};
var encodeShort = (bytes) => {
  const length = bytes.length;
  let result = "";
  let i;
  for (i = 2;i < length; i += 3) {
    result += alphabet[bytes[i - 2] >> 2];
    result += alphabet[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
    result += alphabet[(bytes[i - 1] & 15) << 2 | bytes[i] >> 6];
    result += alphabet[bytes[i] & 63];
  }
  if (i === length + 1) {
    result += alphabet[bytes[i - 2] >> 2];
    result += alphabet[(bytes[i - 2] & 3) << 4];
    result += "==";
  }
  if (i === length) {
    result += alphabet[bytes[i - 2] >> 2];
    result += alphabet[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
    result += alphabet[(bytes[i - 1] & 15) << 2];
    result += "=";
  }
  return result;
};
var encodeLong = (bytes) => {
  const length = bytes.length;
  const result = new Uint8Array(Math.ceil(length / 3) * 4);
  let i;
  let j = 0;
  for (i = 2;i < length; i += 3, j += 4) {
    result[j] = alphabetCodes[bytes[i - 2] >> 2];
    result[j + 1] = alphabetCodes[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
    result[j + 2] = alphabetCodes[(bytes[i - 1] & 15) << 2 | bytes[i] >> 6];
    result[j + 3] = alphabetCodes[bytes[i] & 63];
  }
  if (i === length + 1) {
    result[j] = alphabetCodes[bytes[i - 2] >> 2];
    result[j + 1] = alphabetCodes[(bytes[i - 2] & 3) << 4];
    result[j + 2] = paddingCode;
    result[j + 3] = paddingCode;
  }
  if (i === length) {
    result[j] = alphabetCodes[bytes[i - 2] >> 2];
    result[j + 1] = alphabetCodes[(bytes[i - 2] & 3) << 4 | bytes[i - 1] >> 4];
    result[j + 2] = alphabetCodes[(bytes[i - 1] & 15) << 2];
    result[j + 3] = paddingCode;
  }
  return decoder.decode(result);
};
var encoder = /* @__PURE__ */ new TextEncoder;
var decoder = /* @__PURE__ */ new TextDecoder("utf-8", {
  ignoreBOM: true
});
var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var alphabetCodes = /* @__PURE__ */ encoder.encode(alphabet);
var paddingCode = 61;
var invalidCharacter = /[^A-Za-z0-9+/=]/;
var codes = /* @__PURE__ */ new Uint8Array(123).fill(255);
for (let i = 0;i < alphabet.length; i++)
  codes[/* @__PURE__ */ alphabet.charCodeAt(i)] = i;
codes[61] = 0;
var getCode = (charCode) => {
  if (charCode >= codes.length || codes[charCode] === 255) {
    throw new TypeError(`Invalid character ${String.fromCharCode(charCode)}`);
  }
  return codes[charCode];
};

// node_modules/effect/dist/http/Cookies.js
var TypeId10 = "~effect/http/Cookies";
var CookieTypeId = "~effect/http/Cookies/Cookie";
var Proto2 = {
  [TypeId10]: TypeId10,
  ...BaseProto,
  toJSON() {
    return {
      _id: "effect/Cookies",
      cookies: this.cookies.map((cookie) => cookie.toJSON())
    };
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var make9 = (cookies) => {
  const self = Object.create(Proto2);
  self.cookies = cookies;
  return self;
};
var fromIterable2 = (cookies) => setAllCookie(empty3, cookies);
var fromSetCookie = (headers) => {
  const arrayHeaders = typeof headers === "string" ? [headers] : headers;
  const cookies = [];
  for (const header of arrayHeaders) {
    const cookie = parseSetCookie(header.trim());
    if (cookie) {
      cookies.push(cookie);
    }
  }
  return fromIterable2(cookies);
};
var cookieDomain = (cookie) => cookie.options?.domain?.replace(/^\./, "").toLowerCase() || undefined;
function parseSetCookie(header) {
  const parts = header.split(";").map((_) => _.trim()).filter((_) => _ !== "");
  if (parts.length === 0) {
    return;
  }
  const firstEqual = parts[0].indexOf("=");
  if (firstEqual === -1) {
    return;
  }
  const name = parts[0].slice(0, firstEqual).replace(cookieWhitespaceRegExp, "");
  if (!cookieNameRegExp.test(name)) {
    return;
  }
  const valueEncoded = parts[0].slice(firstEqual + 1).replace(cookieWhitespaceRegExp, "");
  const value = tryDecodeURIComponent(valueEncoded);
  if (parts.length === 1) {
    return Object.assign(Object.create(CookieProto), {
      name,
      value,
      valueEncoded
    });
  }
  const options = {};
  for (let i = 1;i < parts.length; i++) {
    const part = parts[i];
    const equalIndex = part.indexOf("=");
    const key = equalIndex === -1 ? part : part.slice(0, equalIndex).trim();
    const value = equalIndex === -1 ? undefined : part.slice(equalIndex + 1).trim();
    switch (key.toLowerCase()) {
      case "domain": {
        if (value === undefined) {
          break;
        }
        const domain = value.trim().replace(/^\./, "");
        if (domain) {
          options.domain = domain;
        }
        break;
      }
      case "expires": {
        if (value === undefined) {
          break;
        }
        const date = new Date(value);
        if (!isNaN(date.getTime())) {
          options.expires = date;
        }
        break;
      }
      case "max-age": {
        if (value === undefined || !maxAgeRegExp.test(value)) {
          break;
        }
        options.maxAge = seconds(parseInt(value, 10));
        break;
      }
      case "path": {
        if (value === undefined) {
          break;
        }
        if (value[0] === "/") {
          options.path = value;
        }
        break;
      }
      case "priority": {
        if (value === undefined) {
          break;
        }
        switch (value.toLowerCase()) {
          case "low":
            options.priority = "low";
            break;
          case "medium":
            options.priority = "medium";
            break;
          case "high":
            options.priority = "high";
            break;
        }
        break;
      }
      case "httponly": {
        options.httpOnly = true;
        break;
      }
      case "secure": {
        options.secure = true;
        break;
      }
      case "partitioned": {
        options.partitioned = true;
        break;
      }
      case "samesite": {
        if (value === undefined) {
          break;
        }
        switch (value.toLowerCase()) {
          case "lax":
            options.sameSite = "lax";
            break;
          case "strict":
            options.sameSite = "strict";
            break;
          case "none":
            options.sameSite = "none";
            break;
        }
        break;
      }
    }
  }
  return Object.assign(Object.create(CookieProto), {
    name,
    value,
    valueEncoded,
    options: Object.keys(options).length > 0 ? options : undefined
  });
}
var empty3 = /* @__PURE__ */ make9([]);
var cookieNameRegExp = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var cookieWhitespaceRegExp = /^[\t ]+|[\t ]+$/g;
var maxAgeRegExp = /^-?[0-9]+$/;
var CookieProto = {
  [CookieTypeId]: CookieTypeId,
  ...BaseProto,
  toJSON() {
    return {
      _id: "effect/Cookies/Cookie",
      name: this.name,
      value: this.value,
      options: this.options
    };
  }
};
var setAllCookie = /* @__PURE__ */ dual(2, (self, cookies) => {
  const result = self.cookies.slice();
  for (const cookie of cookies) {
    const domain = cookieDomain(cookie);
    const path = cookie.options?.path;
    const index = result.findIndex((existing) => existing.name === cookie.name && existing.options?.path === path && cookieDomain(existing) === domain);
    if (index !== -1)
      result.splice(index, 1);
    result.push(cookie);
  }
  return make9(result);
});
var tryDecodeURIComponent = (str) => {
  try {
    return decodeURIComponent(str);
  } catch (_) {
    return str;
  }
};

// node_modules/effect/dist/internal/redacted.js
var redactedRegistry = /* @__PURE__ */ new WeakMap;
var value = (self) => {
  if (redactedRegistry.has(self)) {
    return redactedRegistry.get(self);
  } else {
    throw new Error("Unable to get redacted value" + (self.label ? ` with label: "${self.label}"` : ""));
  }
};
var stringOrRedacted = (val) => typeof val === "string" ? val : value(val);

// node_modules/effect/dist/Redacted.js
var TypeId11 = "~effect/Redacted";
var isRedacted = (u) => hasProperty2(u, TypeId11);
var make10 = (value, options) => {
  const self = Object.create(Proto3);
  if (options?.label) {
    self.label = options.label;
  }
  redactedRegistry.set(self, value);
  return self;
};
var Proto3 = {
  [TypeId11]: {
    _A: (_) => _
  },
  label: undefined,
  ...PipeInspectableProto,
  toJSON() {
    return this.toString();
  },
  toString() {
    return `<redacted${isString(this.label) ? ":" + this.label : ""}>`;
  },
  [symbol]() {
    return hash(redactedRegistry.get(this));
  },
  [symbol2](that) {
    return isRedacted(that) && equals(redactedRegistry.get(this), redactedRegistry.get(that));
  }
};
var value2 = value;
var makeEquivalence4 = (isEquivalent) => make((x, y) => isEquivalent(value2(x), value2(y)));

// node_modules/effect/dist/http/Headers.js
var TypeId12 = /* @__PURE__ */ Symbol.for("~effect/http/Headers");
var Proto4 = /* @__PURE__ */ Object.defineProperties(/* @__PURE__ */ Object.create(null), {
  [TypeId12]: {
    value: TypeId12
  },
  [symbolRedactable]: {
    value(context) {
      return redact2(this, get(context, CurrentRedactedNames));
    }
  },
  toJSON: {
    value() {
      return redact(this);
    }
  },
  [symbol2]: {
    value(that) {
      return Equivalence2(this, that);
    }
  },
  [symbol]: {
    value() {
      return structure(this);
    }
  },
  toString: {
    value: BaseProto.toString
  },
  [NodeInspectSymbol]: {
    value: BaseProto[NodeInspectSymbol]
  }
});
var make11 = (input) => Object.assign(Object.create(Proto4), input);
var Equivalence2 = /* @__PURE__ */ makeEquivalence2(/* @__PURE__ */ strictEqual());
var empty4 = /* @__PURE__ */ Object.create(Proto4);
var fromInput = (input) => {
  if (input === undefined) {
    return empty4;
  } else if (Symbol.iterator in input) {
    const out = Object.create(Proto4);
    for (const [k, v] of input) {
      const key = k.toLowerCase();
      out[key] = key in out ? `${out[key]}, ${v}` : v;
    }
    return out;
  }
  const out = Object.create(Proto4);
  for (const [k, v] of Object.entries(input)) {
    if (Array.isArray(v)) {
      out[k.toLowerCase()] = v.join(", ");
    } else if (v !== undefined) {
      out[k.toLowerCase()] = v;
    }
  }
  return out;
};
var fromRecordUnsafe = (input) => Object.setPrototypeOf(input, Proto4);
var set = /* @__PURE__ */ dual(3, (self, key, value) => {
  const out = make11(self);
  out[key.toLowerCase()] = value;
  return out;
});
var setAll = /* @__PURE__ */ dual(2, (self, headers) => make11({
  ...self,
  ...fromInput(headers)
}));
var merge2 = /* @__PURE__ */ dual(2, (self, headers) => {
  const out = make11(self);
  Object.assign(out, headers);
  return out;
});
var remove = /* @__PURE__ */ dual(2, (self, key) => {
  const out = make11(self);
  delete out[key.toLowerCase()];
  return out;
});
var redact2 = /* @__PURE__ */ dual(2, (self, key) => {
  const out = {
    ...self
  };
  const modify = (key) => {
    if (typeof key === "string") {
      const k = key.toLowerCase();
      if (k in self) {
        out[k] = make10(self[k]);
      }
    } else {
      for (const name in self) {
        if (name.search(key) !== -1) {
          out[name] = make10(self[name]);
        }
      }
    }
  };
  if (Array.isArray(key)) {
    for (let i = 0;i < key.length; i++) {
      modify(key[i]);
    }
  } else {
    modify(key);
  }
  return out;
});
var isRedactedName = (name, patterns) => {
  for (let i = 0;i < patterns.length; i++) {
    const pattern = patterns[i];
    if (typeof pattern === "string" ? equalsIgnoreCase(pattern, name) : name.search(pattern) !== -1) {
      return true;
    }
  }
  return false;
};
var equalsIgnoreCase = (a, b) => {
  const length = Math.min(a.length, b.length);
  for (let i = 0;i < length; i++) {
    const x = a.charCodeAt(i);
    const y = b.charCodeAt(i);
    if (x !== y) {
      if ((x | y) > 127)
        return a.toLowerCase() === b.toLowerCase();
      const lower = x | 32;
      if (lower !== (y | 32) || lower < 97 || lower > 122)
        return false;
    }
  }
  return a.length === b.length;
};
var CurrentRedactedNames = /* @__PURE__ */ Reference("effect/Headers/CurrentRedactedNames", {
  defaultValue: () => ["authorization", "cookie", "set-cookie", "x-api-key"]
});

// node_modules/effect/dist/http/internal/urlParams.js
var unwrap = (value) => typeof value === "string" ? value : value2(value);
var stripSearchAndHash = (url) => {
  const queryIndex = url.indexOf("?");
  const hashIndex = url.indexOf("#");
  if (queryIndex === -1) {
    return hashIndex === -1 ? url : url.slice(0, hashIndex);
  }
  if (hashIndex === -1) {
    return url.slice(0, queryIndex);
  }
  return url.slice(0, Math.min(queryIndex, hashIndex));
};
var bodyDecoder = /* @__PURE__ */ new TextDecoder("utf-8", {
  ignoreBOM: true
});
var fromBody = (bytes) => new URLSearchParams(bodyDecoder.decode(bytes).replace(/^\?/, "%3F"));

// node_modules/effect/dist/http/UrlParams.js
var TypeId13 = "~effect/http/UrlParams";
var isUrlParams = (u) => hasProperty2(u, TypeId13);
var Proto5 = {
  ...PipeInspectableProto,
  [TypeId13]: TypeId13,
  [Symbol.iterator]() {
    return this.params[Symbol.iterator]();
  },
  [symbolRedactable](context) {
    return {
      _id: "UrlParams",
      params: Object.fromEntries(redact3(this, get(context, CurrentRedactedNames2)))
    };
  },
  toJSON() {
    return redact(this);
  },
  [symbol2](that) {
    return Equivalence3(this, that);
  },
  [symbol]() {
    return array(this.params.flat());
  }
};
var make12 = (params) => {
  const self = Object.create(Proto5);
  self.params = params;
  return self;
};
var fromInput2 = (input) => {
  if (isUrlParams(input)) {
    return input;
  }
  const parsed = fromInputNested(input);
  const out = [];
  for (let i = 0;i < parsed.length; i++) {
    if (Array.isArray(parsed[i][0])) {
      const [keys, value] = parsed[i];
      out.push([`${keys[0]}[${keys.slice(1).join("][")}]`, value]);
    } else {
      out.push(parsed[i]);
    }
  }
  return make12(out);
};
var fromInputNested = (input) => {
  const entries = typeof input[Symbol.iterator] === "function" ? fromIterable(input) : Object.entries(input);
  const out = [];
  for (const [key, value] of entries) {
    if (Array.isArray(value)) {
      for (let i = 0;i < value.length; i++) {
        if (value[i] !== undefined) {
          out.push([key, coerce(value[i])]);
        }
      }
    } else if (value !== null && typeof value === "object" && !isRedacted(value)) {
      const nested = fromInputNested(value);
      for (const [k, v] of nested) {
        out.push([[key, ...typeof k === "string" ? [k] : k], v]);
      }
    } else if (value !== undefined) {
      out.push([key, coerce(value)]);
    }
  }
  return out;
};
var coerce = (value) => isRedacted(value) ? value : String(value);
var Equivalence3 = /* @__PURE__ */ make((a, b) => arrayEquivalence(a.params, b.params));
var arrayEquivalence = /* @__PURE__ */ makeEquivalence3(/* @__PURE__ */ makeEquivalence([/* @__PURE__ */ strictEqual(), /* @__PURE__ */ asEquivalence()]));
var empty5 = /* @__PURE__ */ make12([]);
var setAll2 = /* @__PURE__ */ dual(2, (self, input) => {
  const params = fromInput2(input).params.slice();
  const keys = new Set;
  for (let i = 0;i < params.length; i++) {
    keys.add(params[i][0]);
  }
  for (let i = 0;i < self.params.length; i++) {
    if (keys.has(self.params[i][0]))
      continue;
    params.push(self.params[i]);
  }
  return make12(params);
});
var redact3 = /* @__PURE__ */ dual(2, (self, key) => {
  const patterns = Array.isArray(key) ? key : [key];
  return self.params.map(([name, value]) => [name, typeof value === "string" && isRedactedName2(name, patterns) ? make10(value) : value]);
});
var isRedactedName2 = isRedactedName;
var redactUrl = (url, redactedNames = currentRedactedNames()) => {
  if (url.includes("@"))
    url = redactUserinfo(url);
  const queryStart = url.indexOf("?");
  if (queryStart === -1 || redactedNames.length === 0)
    return url;
  const hashStart = url.indexOf("#");
  if (hashStart !== -1 && hashStart < queryStart)
    return url;
  const queryEnd = hashStart === -1 ? url.length : hashStart;
  return url.slice(0, queryStart + 1) + redactQuery(url.slice(queryStart + 1, queryEnd), redactedNames) + url.slice(queryEnd);
};
var authorityStart = /^(?:(https?|ftp|wss?):[/\\]*|[a-z][a-z\d+.-]*:\/\/|[/\\]{2,})/i;
var specialAuthorityEnd = /[/\\?#]/;
var authorityEnd = /[/?#]/;
var redactUserinfo = (url) => {
  let normalized = "";
  const offsets = [];
  for (let i = 0;i < url.length; i++) {
    const code = url.charCodeAt(i);
    if (code === 9 || code === 10 || code === 13 || normalized === "" && code <= 32)
      continue;
    normalized += url[i];
    offsets.push(i);
  }
  const authority = authorityStart.exec(normalized);
  if (authority === null)
    return url;
  const start = authority[0].length;
  const special = authority[1] !== undefined || !authority[0].includes(":");
  const rest = normalized.slice(start);
  const end = rest.search(special ? specialAuthorityEnd : authorityEnd);
  const userinfoEnd = (end === -1 ? rest : rest.slice(0, end)).lastIndexOf("@");
  return userinfoEnd === -1 ? url : url.slice(0, offsets[start]) + "REDACTED:REDACTED" + url.slice(offsets[start + userinfoEnd]);
};
var redactQuery = (query, redactedNames) => query.split("&").map((part) => {
  const index = part.indexOf("=");
  return index !== -1 && isRedactedName2(decodeQueryKey(part.slice(0, index)), redactedNames) ? part.slice(0, index + 1) + "REDACTED" : part;
}).join("&");
var decodeQueryKey = (key) => {
  if (!key.includes("%") && !key.includes("+"))
    return key;
  try {
    return decodeURIComponent(key.replace(/\+/g, " "));
  } catch {
    return key;
  }
};
var currentRedactedNames = () => get(globalThis[currentFiberTypeId]?.context ?? empty(), CurrentRedactedNames2);
var CurrentRedactedNames2 = /* @__PURE__ */ Reference("effect/http/UrlParams/CurrentRedactedNames", {
  defaultValue: () => ["X-Amz-Signature", "X-Amz-Credential", "X-Amz-Security-Token", "AWSAccessKeyId", "Signature", "sig", "X-Goog-Signature"]
});

// node_modules/effect/dist/internal/schema/annotations.js
function resolve(ast) {
  return ast.checks ? ast.checks[ast.checks.length - 1].annotations : ast.annotations;
}
var STRUCTURAL_ANNOTATION_KEY = "~structural";
var SENTINELS_ANNOTATION_KEY = "~sentinels";
var CONSTRUCTOR_ANNOTATION_KEY = "~constructor";
var getExpected = /* @__PURE__ */ memoize((ast) => {
  const identifier = resolve(ast)?.identifier;
  if (typeof identifier === "string")
    return identifier;
  return ast.getExpected(getExpected);
});

// node_modules/effect/dist/internal/schema/parser.js
var missing = /* @__PURE__ */ Symbol.for("effect/schema/parser/missing");
var succeed7 = succeed4;
var missingExit = /* @__PURE__ */ succeed7(missing);
var sameExit = /* @__PURE__ */ Object.assign(/* @__PURE__ */ succeed7(missing), {
  [missing]: true
});
var isSameExit = (result) => result[missing] === true;
var toOption2 = (value) => value === missing ? none2() : some2(value);
var fromOptionExit = (option) => option._tag === "None" ? missingExit : succeed7(option.value);

// node_modules/effect/dist/SchemaIssue.js
var TypeId14 = "~effect/SchemaIssue/Issue";
function isIssue(u) {
  return hasProperty2(u, TypeId14) && u[TypeId14] === TypeId14;
}
function hasInput(issue) {
  return Object.hasOwn(issue, "input");
}

class IssueNodeImpl {
  [TypeId14] = TypeId14;
  constructor(input, options) {
    if (options?.reportInput === true && input !== missing) {
      this.input = input;
    }
  }
}
var Filter = class extends IssueNodeImpl {
  _tag = "Filter";
  filter;
  issue;
  constructor(filter, issue, input, options) {
    super(input, options);
    this.filter = filter;
    this.issue = issue;
  }
};
var Encoding = class extends IssueNodeImpl {
  _tag = "Encoding";
  ast;
  issue;
  constructor(ast, issue, input, options) {
    super(input, options);
    this.ast = ast;
    this.issue = issue;
  }
};
var Pointer = class extends IssueNodeImpl {
  _tag = "Pointer";
  path;
  issue;
  constructor(path, issue) {
    super();
    this.path = path;
    this.issue = issue;
  }
};
var MissingKey = class extends IssueNodeImpl {
  _tag = "MissingKey";
  annotations;
  constructor(annotations) {
    super();
    this.annotations = annotations;
  }
};
var UnexpectedKey = class extends IssueNodeImpl {
  _tag = "UnexpectedKey";
  ast;
  constructor(ast, input, options) {
    super(input, options);
    this.ast = ast;
  }
};
var Composite = class extends IssueNodeImpl {
  _tag = "Composite";
  ast;
  issues;
  constructor(ast, issues, input, options) {
    super(input, options);
    this.ast = ast;
    this.issues = issues;
  }
};
var InvalidType = class extends IssueNodeImpl {
  _tag = "InvalidType";
  ast;
  constructor(ast, input, options) {
    super(input, options);
    this.ast = ast;
  }
};
var InvalidValue = class extends IssueNodeImpl {
  _tag = "InvalidValue";
  annotations;
  constructor(annotations, input, options) {
    super(input, options);
    this.annotations = annotations;
  }
};
var Forbidden = class extends IssueNodeImpl {
  _tag = "Forbidden";
  annotations;
  constructor(annotations, input, options) {
    super(input, options);
    this.annotations = annotations;
  }
};
var AnyOf = class extends IssueNodeImpl {
  _tag = "AnyOf";
  ast;
  issues;
  constructor(ast, issues, input, options) {
    super(input, options);
    this.ast = ast;
    this.issues = issues;
  }
};
var OneOf = class extends IssueNodeImpl {
  _tag = "OneOf";
  ast;
  successes;
  constructor(ast, successes, input, options) {
    super(input, options);
    this.ast = ast;
    this.successes = successes;
  }
};
function makeFilterIssue(entry, input, options) {
  if (isIssue(entry)) {
    return entry;
  }
  if (typeof entry === "string") {
    return new InvalidValue({
      message: entry
    }, input, options);
  }
  const inner = typeof entry.issue === "string" ? new InvalidValue({
    message: entry.issue
  }, input, options) : entry.issue;
  return new Pointer(entry.path, inner);
}
function makeSingle(out, input, options) {
  if (out === undefined) {
    return;
  }
  if (typeof out === "boolean") {
    return out ? undefined : new InvalidValue(undefined, input, options);
  }
  return makeFilterIssue(out, input, options);
}
function normalizeFilterOutput(ast, out, input, options) {
  if (Array.isArray(out)) {
    if (!isReadonlyArrayNonEmpty(out)) {
      return;
    }
    return out.length === 1 ? makeFilterIssue(out[0], input, options) : new Composite(ast, map2(out, (entry) => makeFilterIssue(entry, input, options)), input, options);
  }
  return makeSingle(out, input, options);
}
var defaultLeafHook = (issue) => {
  const message = findMessage(issue);
  if (message !== undefined)
    return message;
  switch (issue._tag) {
    case "InvalidType":
      return getExpectedMessage(getExpected(issue.ast), issue);
    case "InvalidValue": {
      const expected = findExpected(issue);
      if (expected !== undefined)
        return getExpectedMessage(expected, issue);
      const input = formatInput(issue);
      return input === undefined ? "Expected a valid value" : `Invalid data ${input}`;
    }
    case "MissingKey":
      return "Missing key";
    case "UnexpectedKey": {
      const input = formatInput(issue);
      return input === undefined ? "Expected no excess property" : `Unexpected key with value ${input}`;
    }
    case "Forbidden":
      return "Forbidden operation";
    case "OneOf": {
      const input = formatInput(issue);
      return input === undefined ? "Expected exactly one member to match" : `Expected exactly one member to match the input ${input}`;
    }
  }
};
var defaultCheckHook = (issue) => findMessage(issue) ?? findMessage(issue.issue);
function formatInput(issue) {
  return hasInput(issue) ? format(issue.input) : undefined;
}
function findExpected(issue) {
  const expected = issue.annotations?.expected;
  return typeof expected === "string" ? expected : undefined;
}
function getExpectedMessage(expected, issue) {
  const input = formatInput(issue);
  return input === undefined ? `Expected ${expected}` : `Expected ${expected}, got ${input}`;
}
function getFilterMessage(issue, checkHook) {
  const message = checkHook(issue);
  if (message !== undefined || issue.issue._tag !== "InvalidValue")
    return message;
  const expected = findExpected(issue.issue);
  return expected === undefined ? getExpectedMessage(formatCheck(issue.filter), issue) : getExpectedMessage(expected, issue.issue);
}
function formatCheck(check) {
  const expected = check.annotations?.expected;
  if (typeof expected === "string")
    return expected;
  switch (check._tag) {
    case "Filter":
      return "<filter>";
    case "FilterGroup":
      return check.checks.map((check) => formatCheck(check)).join(" & ");
  }
}
function makeFormatterDefault() {
  return (issue) => formatIssue(issue, "");
}
var defaultFormatter = /* @__PURE__ */ makeFormatterDefault();
function formatIssue(issue, path, messageOverride) {
  let message;
  switch (issue._tag) {
    case "Filter":
      return formatIssue(issue.issue, path, messageOverride ?? getFilterMessage(issue, defaultCheckHook));
    case "Encoding":
      return formatIssue(issue.issue, path, messageOverride);
    case "Pointer":
      return formatIssue(issue.issue, path + formatPath(issue.path), messageOverride);
    case "Composite":
    case "AnyOf": {
      if (issue._tag === "Composite" || issue.issues.length > 0) {
        return issue.issues.map((issue) => formatIssue(issue, path, messageOverride)).join(`
`);
      }
      message = messageOverride ?? findMessage(issue) ?? getExpectedMessage(getExpected(issue.ast), issue);
      break;
    }
    default:
      message = messageOverride ?? defaultLeafHook(issue);
      break;
  }
  return path ? `${message}
  at ${path}` : message;
}
function findMessage(issue) {
  if (issue._tag === "Pointer" || issue._tag === "Composite")
    return;
  if (issue._tag === "Encoding")
    return findMessage(issue.issue);
  const annotations = issue._tag === "Filter" ? issue.filter.annotations : ("annotations" in issue) ? issue.annotations : issue.ast.annotations;
  const message = annotations?.[issue._tag === "MissingKey" ? "messageMissingKey" : issue._tag === "UnexpectedKey" ? "messageUnexpectedKey" : "message"];
  if (typeof message === "string")
    return message;
}

// node_modules/effect/dist/internal/schema/cause.js
function getSchemaIssue(cause) {
  let issue;
  for (const reason of cause.reasons) {
    if (!isFailReason2(reason) || !isIssue(reason.error)) {
      return;
    }
    issue ??= reason.error;
  }
  return issue;
}
function getSchemaIssueOrThrow(cause, message) {
  const issue = getSchemaIssue(cause);
  if (issue === undefined) {
    throw new Error(message, {
      cause
    });
  }
  return issue;
}

// node_modules/effect/dist/SchemaGetter.js
var makeGetter = (fields) => Object.assign(Object.create(Prototype), fields);
function fail8(f) {
  return transformOptionalEffect((oe, options) => fail7(f(oe, options)));
}
function forbidden(message) {
  return fail8((oe, options) => {
    const annotations = {
      message: message(oe)
    };
    return isSome2(oe) ? new Forbidden(annotations, oe.value, options) : new Forbidden(annotations);
  });
}
var passthrough_ = /* @__PURE__ */ makeGetter({
  _tag: "Passthrough"
});
function passthrough2() {
  return passthrough_;
}
function transform(f) {
  return makeGetter({
    _tag: "Transform",
    transform: f
  });
}
function transformEffect(f) {
  return makeGetter({
    _tag: "TransformEffect",
    transform: f
  });
}
function transformOptionalEffect(f) {
  return makeGetter({
    _tag: "TransformOptionalEffect",
    transform: f
  });
}
function String4() {
  return transform(globalThis.String);
}
function Number3() {
  return transform(globalThis.Number);
}
function parseJson(options) {
  return transformEffect((input, parseOptions) => try_3({
    try: () => JSON.parse(input, options?.reviver),
    catch: () => new InvalidValue({
      expected: "a valid JSON string"
    }, input, parseOptions)
  }));
}
function stringifyJson(options) {
  return transformEffect((input, parseOptions) => try_3({
    try: () => {
      const output = JSON.stringify(input, options?.replacer, options?.space);
      if (output === undefined) {
        throw new TypeError("Value cannot be represented as JSON");
      }
      return output;
    },
    catch: () => new InvalidValue({
      expected: "a JSON-serializable value"
    }, input, parseOptions)
  }));
}
function encodeWithWellFormedString(encode) {
  return transformEffect((input, options) => typeof input === "string" && !isWellFormed(input) ? fail7(new InvalidValue({
    expected: "a well-formed Unicode string"
  }, input, options)) : succeed6(encode(input)));
}
function encodeBase64() {
  return encodeWithWellFormedString(encode);
}
function decodeBase64() {
  return transformEffect((input, options) => mapErrorEager2(fromResult2(decode(input)), () => new InvalidValue({
    expected: "a valid Base64 string"
  }, input, options)));
}

// node_modules/effect/dist/internal/schema/content.js
var ContentTypeId = /* @__PURE__ */ Symbol.for("~effect/Schema/content");
function setContent(operation, content) {
  Object.defineProperty(operation, ContentTypeId, {
    value: content
  });
  return operation;
}

// node_modules/effect/dist/SchemaTransformation.js
var TypeId15 = "~effect/SchemaTransformation/Transformation";
var Transformation = class extends Class {
  [TypeId15] = TypeId15;
  _tag = "Transformation";
  decode;
  encode;
  constructor(decode, encode) {
    super();
    this.decode = decode;
    this.encode = encode;
  }
  flip() {
    return new Transformation(this.encode, this.decode);
  }
};
function isTransformation(u) {
  return hasProperty2(u, TypeId15) && u[TypeId15] === TypeId15;
}
var makeTransformation = (options) => {
  if (isTransformation(options)) {
    return options;
  }
  return new Transformation(options.decode, options.encode);
};
function transformEffect2(options) {
  return new Transformation(transformEffect(options.decode), transformEffect(options.encode));
}
function transform2(options) {
  return new Transformation(transform(options.decode), transform(options.encode));
}
var passthrough_2 = /* @__PURE__ */ new Transformation(/* @__PURE__ */ passthrough2(), /* @__PURE__ */ passthrough2());
function passthrough3() {
  return passthrough_2;
}
var numberFromString = /* @__PURE__ */ new Transformation(/* @__PURE__ */ Number3(), /* @__PURE__ */ transform((n) => Object.is(n, -0) ? "-0" : globalThis.String(n)));
var isJsonError = (input) => isObject(input) && typeof input["message"] === "string";
var decodeJsonError = (input) => {
  const hasCause = Object.hasOwn(input, "cause");
  const err = hasCause ? new Error(input.message, {
    cause: decodeDefect(input.cause)
  }) : new Error(input.message);
  if (typeof input.name === "string" && input.name !== "Error")
    err.name = input.name;
  if (typeof input.stack === "string")
    err.stack = input.stack;
  return err;
};
var encodeUnknownAsJson = (input) => {
  try {
    const json = formatJson(input);
    return json === undefined ? format(input) : JSON.parse(json);
  } catch {
    return format(input);
  }
};
var encodeJsonError = (input, options, encodeDefect) => {
  const encoded = {
    name: input.name,
    message: typeof input.message === "string" ? input.message : ""
  };
  if (options?.includeStack && typeof input.stack === "string") {
    encoded.stack = input.stack;
  }
  if (!options?.excludeCause && input.cause !== undefined) {
    encoded.cause = encodeDefect(input.cause);
  }
  return encoded;
};
var makeEncodeDefect = (options) => {
  const seen = new WeakSet;
  const encode = (input) => {
    if (isError(input)) {
      if (seen.has(input)) {
        return "[Circular]";
      }
      seen.add(input);
      const encoded = encodeJsonError(input, options, encode);
      seen.delete(input);
      return encoded;
    }
    return encodeUnknownAsJson(input);
  };
  return encode;
};
var decodeDefect = (input) => isJsonError(input) ? decodeJsonError(input) : input;
var defectFromJson = (options) => transform2({
  decode: decodeDefect,
  encode: makeEncodeDefect(options)
});
var urlFromString = /* @__PURE__ */ transformEffect2({
  decode: (s, options) => URL.canParse(s) ? succeed6(new URL(s)) : fail7(new InvalidValue({
    expected: "a valid URL string"
  }, s, options)),
  encode: (url) => succeed6(url.href)
});
var uint8ArrayFromBase64String = /* @__PURE__ */ new Transformation(/* @__PURE__ */ decodeBase64(), /* @__PURE__ */ encodeBase64());
function fromJsonString(options) {
  return new Transformation(parseJson(options ?? {}), setContent(stringifyJson(options), {
    mediaType: "application/json",
    preserveSchema: options?.reviver === undefined && options?.replacer === undefined
  }));
}

// node_modules/effect/dist/SchemaAST.js
function makeGuard(tag) {
  return (ast) => ast._tag === tag;
}
var isDeclaration = /* @__PURE__ */ makeGuard("Declaration");
var isNever2 = /* @__PURE__ */ makeGuard("Never");
var isLiteral = /* @__PURE__ */ makeGuard("Literal");
var isUniqueSymbol = /* @__PURE__ */ makeGuard("UniqueSymbol");
var isArrays = /* @__PURE__ */ makeGuard("Arrays");
var isObjects = /* @__PURE__ */ makeGuard("Objects");
var isUnion = /* @__PURE__ */ makeGuard("Union");
var isSuspend = /* @__PURE__ */ makeGuard("Suspend");
var Link = class {
  to;
  transformation;
  constructor(to, transformation) {
    this.to = to;
    this.transformation = transformation;
  }
};
var defaultParseOptions = {};
var Context = class {
  isOptional;
  isMutable;
  constructorDefault;
  annotations;
  constructor(isOptional, isMutable, constructorDefault = undefined, annotations = undefined) {
    this.isOptional = isOptional;
    this.isMutable = isMutable;
    this.constructorDefault = constructorDefault;
    this.annotations = annotations;
  }
};
var TypeId16 = "~effect/Schema";

class ASTNodeImpl {
  [TypeId16] = TypeId16;
  annotations;
  checks;
  encoding;
  context;
  constructor(annotations = undefined, checks = undefined, encoding = undefined, context = undefined) {
    this.annotations = annotations;
    this.checks = checks;
    this.encoding = encoding;
    this.context = context;
  }
  toString() {
    return `<${this._tag}>`;
  }
}
function flipChecks(ast) {
  return ast.checks === ast.encodingChecks ? ast : copy(ast, {
    checks: ast.encodingChecks,
    encodingChecks: ast.checks,
    encoding: undefined
  });
}
var Declaration = class extends ASTNodeImpl {
  _tag = "Declaration";
  typeParameters;
  run;
  encodingChecks;
  encodingRun;
  constructor(typeParameters, run, annotations, checks, encoding, context, encodingChecks, encodingRun) {
    super(annotations, checks, encoding, context);
    this.typeParameters = typeParameters;
    this.run = run;
    this.encodingChecks = encodingChecks;
    this.encodingRun = encodingRun;
  }
  getParser() {
    let run;
    return (input, options) => {
      if (input === missing)
        return missingExit;
      run ??= this.run(this.typeParameters);
      try {
        return run(input, this, options);
      } catch (error) {
        return die3(error);
      }
    };
  }
  recur(recur) {
    const typeParameters = mapOrSame(this.typeParameters, recur);
    return typeParameters === this.typeParameters ? this : copy(this, {
      typeParameters,
      encoding: undefined
    });
  }
  flip(recur) {
    const out = flipChecks(this.recur(recur));
    return this.run === this.encodingRun ? out : copy(out, {
      run: this.encodingRun ?? this.run,
      encodingRun: this.run,
      encoding: undefined
    });
  }
  getExpected() {
    const expected = this.annotations?.expected;
    if (typeof expected === "string")
      return expected;
    return "<Declaration>";
  }
};
var Null = class extends ASTNodeImpl {
  _tag = "Null";
  getParser() {
    return fromConst(this, null);
  }
  getExpected() {
    return "null";
  }
};
var null_ = /* @__PURE__ */ new Null;
var Never = class extends ASTNodeImpl {
  _tag = "Never";
  getParser() {
    return fromRefinement(this, isNever);
  }
  getExpected() {
    return "never";
  }
};
var never3 = /* @__PURE__ */ new Never;
var Unknown = class extends ASTNodeImpl {
  _tag = "Unknown";
  getParser() {
    return fromRefinement(this, isUnknown);
  }
  getExpected() {
    return "unknown";
  }
};
var unknown = /* @__PURE__ */ new Unknown;
var Literal = class extends ASTNodeImpl {
  _tag = "Literal";
  constructor(literal, annotations, checks, encoding, context) {
    super(annotations, checks, encoding, context);
    if (typeof literal === "number" && !globalThis.Number.isFinite(literal)) {
      throw new Error(`A numeric literal must be finite, got ${format(literal)}`);
    }
    this.literal = literal;
  }
  getParser() {
    const literal = this.literal;
    return fromRefinement(this, (input) => input === literal);
  }
  matchPart(s, _options) {
    return s === globalThis.String(this.literal) ? this.literal : undefined;
  }
  toCodecJson() {
    return typeof this.literal === "bigint" ? literalToString(this) : this;
  }
  toCodecStringTree() {
    return typeof this.literal === "string" ? this : literalToString(this);
  }
  getExpected() {
    return typeof this.literal === "string" ? JSON.stringify(this.literal) : globalThis.String(this.literal);
  }
};
function literalToString(ast) {
  const literalAsString = globalThis.String(ast.literal);
  return replaceEncoding(ast, [new Link(new Literal(literalAsString), new Transformation(transform(() => ast.literal), transform(() => literalAsString)))]);
}
var String5 = class extends ASTNodeImpl {
  _tag = "String";
  getParser() {
    return fromRefinement(this, isString);
  }
  matchPart(s, options) {
    const checks = this.checks;
    return checks && !options.disableChecks && collectIssues(checks, s, undefined, this, options) ? undefined : s;
  }
  getExpected() {
    return "string";
  }
};
var string2 = /* @__PURE__ */ new String5;
var Number4 = class extends ASTNodeImpl {
  _tag = "Number";
  getParser() {
    return fromRefinement(this, isNumber);
  }
  matchKey(s, options) {
    return this._match(isStringNumberRegExp, s, options);
  }
  matchPart(s, options) {
    return this._match(isStringFiniteRegExp, s, options);
  }
  getPrefixEnd(input, pos) {
    templateNumberPrefix.lastIndex = pos;
    return templateNumberPrefix.test(input) ? templateNumberPrefix.lastIndex : pos - 1;
  }
  _match(regexp, s, options) {
    if (!regexp.test(s))
      return;
    const value = globalThis.Number(s);
    if (options.disableChecks || !this.checks)
      return value;
    return collectIssues(this.checks, value, undefined, this, options) ? undefined : value;
  }
  toCodecJson() {
    if (this.checks && (hasCheck(this.checks, "effect/schema/isFinite") || hasCheck(this.checks, "effect/schema/isInt"))) {
      return this;
    }
    return replaceEncoding(this, [numberToJson]);
  }
  toCodecStringTree() {
    if (this.toCodecJson() === this) {
      return replaceEncoding(this, [finiteToString]);
    }
    return replaceEncoding(this, [numberToString]);
  }
  getExpected() {
    return "number";
  }
};
function hasCheck(checks, id) {
  return checks.some((check) => check.annotations?.representation?.id === id || check._tag === "FilterGroup" && hasCheck(check.checks, id));
}
var number2 = /* @__PURE__ */ new Number4;
var Boolean2 = class extends ASTNodeImpl {
  _tag = "Boolean";
  getParser() {
    return fromRefinement(this, isBoolean);
  }
  getExpected() {
    return "boolean";
  }
};
var boolean = /* @__PURE__ */ new Boolean2;
var Arrays = class extends ASTNodeImpl {
  _tag = "Arrays";
  isMutable;
  elements;
  rest;
  encodingChecks;
  constructor(isMutable, elements, rest, annotations, checks, encoding, context, encodingChecks) {
    super(annotations, checks, encoding, context);
    this.isMutable = isMutable;
    this.elements = elements;
    this.rest = rest;
    this.encodingChecks = encodingChecks;
    let hasOptional = false;
    for (let i = 0;i < elements.length; i++) {
      if (isOptional(elements[i])) {
        hasOptional = true;
      } else if (hasOptional) {
        throw new Error("A required element cannot follow an optional element. ts(1257)");
      }
    }
    if (hasOptional && rest.length > 1) {
      throw new Error("A required element cannot follow an optional element. ts(1257)");
    }
    for (let i = 1;i < rest.length; i++) {
      if (isOptional(rest[i])) {
        throw new Error("An optional element cannot follow a rest element. ts(1266)");
      }
    }
  }
  getParser(compile, compileField = compile) {
    const ast = this;
    let elements;
    let rest;
    let itemRefinement;
    const elementLen = ast.elements.length;
    const tailLen = Math.max(0, ast.rest.length - 1);
    function getParser(tailThreshold, index) {
      if (index < elementLen) {
        return elements[index];
      } else if (index >= tailThreshold) {
        return rest[index - tailThreshold + 1];
      }
      return rest[0];
    }
    const finish = (state) => {
      const {
        input,
        len,
        options
      } = state;
      if (ast.rest.length === 0 && len > elementLen) {
        for (let i = elementLen;i < len; i++) {
          const unexpected = new UnexpectedKey(ast, input[i], options);
          const failure = addIssue(state, ast, new Pointer([i], unexpected));
          if (failure)
            return failure;
        }
      }
      if (state.issues) {
        return fail7(new Composite(ast, state.issues, input, options));
      }
      return succeed7(state.output);
    };
    const parse = (input, options) => {
      const len = input.length;
      const concurrency = options.concurrency === undefined ? 1 : resolveConcurrency(options.concurrency);
      const output = [];
      const refinement = concurrency === 1 ? itemRefinement : undefined;
      let start = 0;
      let item;
      if (refinement !== undefined) {
        while (start < len && refinement(item = input[start]))
          output[start++] = item;
        if (start === len)
          return succeed7(output);
      }
      const state = {
        ast,
        getParser,
        input,
        len,
        tailThreshold: Math.max(elementLen, len - tailLen),
        output,
        issues: undefined,
        options
      };
      if (refinement !== undefined) {
        const exit = rest[0].parser(item, options);
        const terminal = stepArray(state, item, exit, start++);
        if (terminal)
          return terminal;
      }
      const end = ast.rest.length === 0 ? elementLen : Math.max(len, elementLen + tailLen);
      const eff = concurrency === 1 ? parseArray(state, input, start, end) : parseArrayConcurrent(state, input, {
        concurrency,
        end
      });
      if (!eff)
        return finish(state);
      if (effectIsExit(eff))
        return flatMapEager2(eff, () => finish(state));
      let first = true;
      return suspend2(() => {
        if (!first)
          return parse(input, options);
        first = false;
        return flatMap3(eff, () => finish(state));
      });
    };
    return (input, options) => {
      if (input === missing)
        return missingExit;
      try {
        if (!Array.isArray(input)) {
          return fail7(new InvalidType(ast, input, options));
        }
        if (!elements) {
          elements = ast.elements.map((ast) => ({
            ast,
            parser: compileField(ast)
          }));
          rest = ast.rest.map((ast) => ({
            ast,
            parser: compileField(ast)
          }));
          if (elementLen === 0 && rest.length === 1)
            itemRefinement = refinements.get(rest[0].parser);
        }
        return parse(input, options);
      } catch (error) {
        return die3(error);
      }
    };
  }
  recur(recur) {
    const elements = mapOrSame(this.elements, recur);
    const rest = mapOrSame(this.rest, recur);
    return elements === this.elements && rest === this.rest ? this : new Arrays(this.isMutable, elements, rest, this.annotations, this.checks, undefined, this.context, this.encodingChecks);
  }
  flip(recur) {
    return flipChecks(this.recur(recur));
  }
  getExpected() {
    return "array";
  }
};
function stepArray(s, item, exit, i) {
  if (exit._tag === "Failure") {
    return wrapPropertyKeyIssue(s, s.ast, i, exit);
  }
  const value = isSameExit(exit) ? item : exit[args];
  if (value !== missing) {
    s.output[i] = value;
  } else {
    const p = s.getParser(s.tailThreshold, i);
    if (isOptional(p.ast))
      return;
    return addIssue(s, s.ast, new Pointer([i], new MissingKey(p.ast.context?.annotations)));
  }
}
var parseArrayOptions = {
  onItem(s, item, i) {
    const value = i < s.len ? item : missing;
    return s.getParser(s.tailThreshold, i).parser(value, s.options);
  },
  step: stepArray
};
var parseArray = /* @__PURE__ */ iterateEager()(parseArrayOptions);
var parseArrayConcurrent = /* @__PURE__ */ iterateConcurrent()(parseArrayOptions);
var wrapPropertyKeyIssue = (s, ast, key, exit) => {
  if (exit.cause.reasons.length === 0) {
    return exit;
  }
  const issue = getSchemaIssue(exit.cause);
  if (issue === undefined) {
    return failCause2(map5(exit.cause, (issue) => new Composite(ast, [new Pointer([key], issue)], s.input, s.options)));
  }
  return addIssue(s, ast, new Pointer([key], issue));
};
var addIssue = (s, ast, issue) => {
  if (s.options.errors !== "all") {
    return fail5(new Composite(ast, [issue], s.input, s.options));
  }
  if (s.issues)
    s.issues.push(issue);
  else
    s.issues = [issue];
};
var FINITE_PATTERN = "[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:[Ee][+-]?\\d+)?";
function getIndexSignatureKeys(input, parameter, options = defaultParseOptions) {
  let stringKeys;
  let symbolKeys;
  function go(parameter) {
    switch (parameter._tag) {
      case "String":
      case "TemplateLiteral":
        return (stringKeys ??= Object.keys(input)).filter((k) => parameter.matchPart(k, options) !== undefined);
      case "Number":
        return (stringKeys ??= Object.keys(input)).filter((k) => parameter.matchKey(k, options) !== undefined);
      case "Symbol":
        return (symbolKeys ??= Object.getOwnPropertySymbols(input)).filter((k) => Object.prototype.propertyIsEnumerable.call(input, k) && parameter.matchKey(k, options) !== undefined);
      case "Union":
        return [...new Set(parameter.types.flatMap(go))];
      default:
        return [];
    }
  }
  return go(parameterFromPropertyKey(toEncoded(parameter)));
}
var PropertySignature = class {
  name;
  type;
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }
};
function isIndexSignatureParameterSide(ast) {
  switch (ast._tag) {
    case "String":
    case "Number":
    case "Symbol":
    case "TemplateLiteral":
      return true;
    case "Union":
      return ast.types.every(isIndexSignatureParameterSide);
    default:
      return false;
  }
}
function isIndexSignatureParameterEncodedSide(ast) {
  const encoded = getLastEncoding(ast);
  switch (encoded._tag) {
    case "String":
    case "Number":
    case "Symbol":
    case "TemplateLiteral":
      return true;
    case "Union":
      return encoded.types.every(isIndexSignatureParameterEncodedSide);
    default:
      return false;
  }
}
function isIndexSignatureParameter(ast) {
  return isIndexSignatureParameterSide(ast) && isIndexSignatureParameterEncodedSide(ast);
}
var IndexSignature = class {
  parameter;
  type;
  constructor(parameter, type) {
    if (!isIndexSignatureParameter(parameter)) {
      throw new Error(`Invalid index signature parameter ${parameter._tag}`);
    }
    this.parameter = parameter;
    this.type = type;
    if (isOptional(type) || type.encoding !== undefined && isOptional(toEncoded(type))) {
      throw new Error("Cannot use `Schema.optionalKey` or `Schema.optional` with index signatures. Index signatures already allow keys to be absent; use `Schema.UndefinedOr` to allow `undefined` values.");
    }
  }
};
var Objects = class extends ASTNodeImpl {
  _tag = "Objects";
  propertySignatures;
  indexSignatures;
  encodingChecks;
  constructor(propertySignatures, indexSignatures, annotations, checks, encoding, context, encodingChecks) {
    super(annotations, checks, encoding, context);
    this.propertySignatures = propertySignatures;
    this.indexSignatures = indexSignatures;
    this.encodingChecks = encodingChecks;
  }
  getParser(compile, compileField = compile) {
    const ast = this;
    const hasProperties = ast.propertySignatures.length;
    const indexCount = ast.indexSignatures.length;
    if (!hasProperties && !indexCount) {
      return fromRefinement(ast, isNotNullish);
    }
    let properties;
    let indexes;
    const compileMembers = () => {
      if (!properties) {
        properties = ast.propertySignatures.map((ps) => ({
          parser: compileField(ps.type),
          name: ps.name,
          type: ps.type,
          ownOnly: requiresOwnProperty(ps.name)
        }));
        indexes = indexCount ? ast.indexSignatures.map((is) => ({
          is,
          parserKey: compile(parameterFromPropertyKey(is.parameter)),
          parserValue: compileField(is.type)
        })) : undefined;
      }
      return properties;
    };
    const makeFallback = () => {
      const expectedKeys = new Set(ast.propertySignatures.map((ps) => typeof ps.name === "number" ? globalThis.String(ps.name) : ps.name));
      const finishIndex = (s, key, k2, inputValue, exitValue) => {
        if (exitValue._tag === "Failure") {
          return wrapPropertyKeyIssue(s, ast, key, exitValue) ?? void_2;
        }
        const value = isSameExit(exitValue) ? inputValue : exitValue[args];
        if (k2 !== missing && value !== missing) {
          if (hasProperties && (expectedKeys.has(key) || expectedKeys.has(typeof k2 === "number" ? globalThis.String(k2) : k2)))
            return void_2;
          assignProperty(s.out, k2, value);
        }
        return void_2;
      };
      const parseIndex = (s, key, index, exitKey) => {
        if (!exitKey) {
          const eff = index.parserKey(key, s.options);
          if (!effectIsExit(eff)) {
            return flatMap3(exit2(eff), (exit) => parseIndex(s, key, index, exit));
          }
          exitKey = eff;
        }
        if (exitKey._tag === "Failure") {
          return wrapPropertyKeyIssue(s, ast, key, exitKey) ?? void_2;
        }
        const k2 = isSameExit(exitKey) ? key : exitKey[args];
        const inputValue = s.input[key];
        const result = index.parserValue(inputValue, s.options);
        return effectIsExit(result) ? finishIndex(s, key, k2, inputValue, result) : flatMap3(exit2(result), (exit) => finishIndex(s, key, k2, inputValue, exit));
      };
      const parseStringIndex = (s, key, index) => {
        const inputValue = s.input[key];
        const result = index.parserValue(inputValue, s.options);
        return effectIsExit(result) ? finishIndex(s, key, key, inputValue, result) : flatMap3(exit2(result), (exit) => finishIndex(s, key, key, inputValue, exit));
      };
      const parseIndexes = indexCount ? iterateConcurrent()({
        onItem: (s, [key, index]) => index.is.parameter === string2 ? parseStringIndex(s, key, index) : parseIndex(s, key, index),
        step: (_s, _item, exit) => exit._tag === "Failure" ? exit : undefined
      }) : undefined;
      return fnUntracedEager2(function* (input, options) {
        if (input === missing) {
          return missing;
        }
        if (!(typeof input === "object" && input !== null && !Array.isArray(input))) {
          return yield* fail7(new InvalidType(ast, input, options));
        }
        compileMembers();
        const record = input;
        const out = {};
        const state = {
          ast,
          input: record,
          out,
          issues: undefined,
          options
        };
        const onExcessPropertyError = options.onExcessProperty === "error";
        const concurrency = options.concurrency === undefined ? 1 : resolveConcurrency(options.concurrency);
        const indexKeys = indexCount && onExcessPropertyError ? ast.indexSignatures.map((index) => getIndexSignatureKeys(record, index.parameter, options)) : undefined;
        if (onExcessPropertyError) {
          const coveredKeys = indexKeys ? new Set(expectedKeys) : expectedKeys;
          if (indexKeys) {
            for (const keys of indexKeys) {
              for (const key of keys)
                coveredKeys.add(key);
            }
          }
          const inputKeys = ownEnumerableKeys(record);
          for (let i = 0;i < inputKeys.length; i++) {
            const key = inputKeys[i];
            if (!coveredKeys.has(key)) {
              const unexpected = new UnexpectedKey(ast, record[key], options);
              const failure = addIssue(state, ast, new Pointer([key], unexpected));
              if (failure)
                return yield* failure;
            }
          }
        }
        if (hasProperties) {
          const eff = concurrency === 1 ? parseProperties(state, properties) : parsePropertiesConcurrent(state, properties, {
            concurrency
          });
          if (eff)
            yield* eff;
        }
        if (indexCount && concurrency === 1) {
          for (let i = 0;i < indexCount; i++) {
            const index = indexes[i];
            const parse = index.is.parameter === string2 ? parseStringIndex : parseIndex;
            const keys = indexKeys?.[i] ?? (index.is.parameter === string2 ? Object.keys(record) : getIndexSignatureKeys(record, index.is.parameter, options));
            for (let j = 0;j < keys.length; j++) {
              const eff = parse(state, keys[j], index);
              if (!effectIsExit(eff))
                yield* eff;
              else if (eff._tag === "Failure")
                return yield* eff;
            }
          }
        } else if (parseIndexes) {
          const keyPairs = empty2();
          for (let i = 0;i < indexCount; i++) {
            const index = indexes[i];
            const keys = indexKeys?.[i] ?? (index.is.parameter === string2 ? Object.keys(record) : getIndexSignatureKeys(record, index.is.parameter, options));
            for (let j = 0;j < keys.length; j++) {
              keyPairs.push([keys[j], index]);
            }
          }
          const eff = parseIndexes(state, keyPairs, {
            concurrency
          });
          if (eff)
            yield* eff;
        }
        if (state.issues) {
          return yield* fail7(new Composite(ast, state.issues, input, options));
        }
        return out;
      });
    };
    if (indexCount)
      return makeFallback();
    let fallback;
    const resume = (snapshot, index, pending) => {
      const property = properties[index];
      return flatMap3(exit2(pending), (exit) => {
        const state = {
          ...snapshot,
          out: {
            ...snapshot.out
          }
        };
        const terminal = stepProperty(state, property, exit);
        if (terminal)
          return terminal;
        const done = () => succeed7(state.out);
        const eff = parseProperties(state, properties.slice(index + 1));
        return eff ? flatMapEager2(eff, done) : done();
      });
    };
    return (input, options) => {
      if (input === missing)
        return missingExit;
      if (options.errors === "all" || options.onExcessProperty !== undefined || options.concurrency !== undefined && resolveConcurrency(options.concurrency) !== 1) {
        return (fallback ??= makeFallback())(input, options);
      }
      if (!(typeof input === "object" && input !== null && !Array.isArray(input))) {
        return fail7(new InvalidType(ast, input, options));
      }
      const props = compileMembers();
      const record = input;
      const out = {};
      const state = {
        ast,
        input: record,
        out,
        issues: undefined,
        options
      };
      try {
        for (let index = 0;index < props.length; index++) {
          const property = props[index];
          const name = property.name;
          const hasKey = property.ownOnly ? Object.hasOwn(record, name) : (name in record);
          const value = hasKey ? record[name] : missing;
          const exit = property.parser(value, options);
          if (!effectIsExit(exit)) {
            return resume(state, index, exit);
          }
          if (isSameExit(exit)) {
            if (hasKey)
              assignProperty(out, name, value);
            continue;
          }
          const terminal = stepProperty(state, property, exit);
          if (terminal)
            return terminal;
        }
      } catch (error) {
        return die3(error);
      }
      return succeed7(out);
    };
  }
  recur(recur, recurParameter = recur) {
    const props = mapOrSame(this.propertySignatures, (ps) => {
      const t = recur(ps.type);
      return t === ps.type ? ps : new PropertySignature(ps.name, t);
    });
    const indexes = mapOrSame(this.indexSignatures, (is) => {
      const p = recurParameter(is.parameter);
      const t = recur(is.type);
      return p === is.parameter && t === is.type ? is : new IndexSignature(p, t);
    });
    return props === this.propertySignatures && indexes === this.indexSignatures ? this : copy(this, {
      propertySignatures: props,
      indexSignatures: indexes,
      encoding: undefined
    });
  }
  flip(recur) {
    return flipChecks(this.recur(recur));
  }
  getExpected() {
    if (this.propertySignatures.length === 0 && this.indexSignatures.length === 0)
      return "object | array";
    return "object";
  }
};
function stepProperty(s, p, exit) {
  if (exit._tag === "Failure") {
    return wrapPropertyKeyIssue(s, s.ast, p.name, exit);
  }
  if (isSameExit(exit))
    return;
  const value = exit[args];
  if (value !== missing) {
    assignProperty(s.out, p.name, value);
    return;
  }
  delete s.out[p.name];
  if (!isOptional(p.type)) {
    return addIssue(s, s.ast, new Pointer([p.name], new MissingKey(p.type.context?.annotations)));
  }
}
var parsePropertiesOptions = {
  onItem(s, p) {
    if (!(p.ownOnly ? Object.hasOwn(s.input, p.name) : (p.name in s.input))) {
      return p.parser(missing, s.options);
    }
    const value = s.input[p.name];
    assignProperty(s.out, p.name, value);
    return p.parser(value, s.options);
  },
  step: stepProperty
};
var parseProperties = /* @__PURE__ */ iterateEager()(parsePropertiesOptions);
var parsePropertiesConcurrent = /* @__PURE__ */ iterateConcurrent()(parsePropertiesOptions);
function combineChecks(a, b) {
  if (!a)
    return b;
  if (!b)
    return a;
  return [...a, ...b];
}
function struct(fields, checks, annotations) {
  return new Objects(ownEnumerableKeys(fields).map((key) => {
    return new PropertySignature(key, fields[key].ast);
  }), [], annotations, checks);
}
function getAST(self) {
  return self.ast;
}
function union(members, options, checks) {
  return new Union(members.map(getAST), options, undefined, checks);
}
var toCandidate = /* @__PURE__ */ memoizeIdempotent((ast) => {
  while (true) {
    if (isSuspend(ast))
      return unknown;
    const encoding = ast.encoding;
    if (!encoding) {
      return ast.recur?.(toCandidate, identity) ?? ast;
    }
    if (encoding.some((link) => link.transformation._tag === "Middleware" && link.transformation.decode !== identity))
      return unknown;
    ast = encoding[encoding.length - 1].to;
  }
});
function getCandidateTypes(ast) {
  switch (ast._tag) {
    case "Null":
      return ["null"];
    case "Undefined":
      return ["undefined"];
    case "String":
    case "TemplateLiteral":
      return ["string"];
    case "Number":
      return ["number"];
    case "Boolean":
      return ["boolean"];
    case "Symbol":
    case "UniqueSymbol":
      return ["symbol"];
    case "BigInt":
      return ["bigint"];
    case "Arrays":
      return ["array"];
    case "ObjectKeyword":
      return ["object", "array", "function"];
    case "Objects":
      return ast.propertySignatures.length || ast.indexSignatures.length ? ["object"] : ["string", "number", "boolean", "symbol", "bigint", "object", "array", "function"];
    case "Enum":
      return Array.from(new Set(ast.enums.map(([, v]) => typeof v)));
    case "Literal":
      return [typeof ast.literal];
    case "Union":
      return Array.from(new Set(ast.types.flatMap(getCandidateTypes)));
    default:
      return ["null", "undefined", "string", "number", "boolean", "symbol", "bigint", "object", "array", "function"];
  }
}
function collectSentinels(ast) {
  switch (ast._tag) {
    default:
      return [];
    case "Declaration": {
      const s = ast.annotations?.[SENTINELS_ANNOTATION_KEY];
      return Array.isArray(s) ? s : [];
    }
    case "Objects":
      return ast.propertySignatures.flatMap((ps) => {
        const type = ps.type;
        if (!isOptional(type)) {
          if (isLiteral(type)) {
            return [{
              key: ps.name,
              literal: type.literal
            }];
          }
          if (isUniqueSymbol(type)) {
            return [{
              key: ps.name,
              literal: type.symbol
            }];
          }
        }
        return [];
      });
    case "Arrays":
      return ast.elements.flatMap((e, i) => {
        if (!isOptional(e)) {
          if (isLiteral(e)) {
            return [{
              key: i,
              literal: e.literal
            }];
          }
          if (isUniqueSymbol(e)) {
            return [{
              key: i,
              literal: e.symbol
            }];
          }
        }
        return [];
      });
    case "Union": {
      if (ast.types.length === 0)
        return [];
      const members = ast.types.map((type) => collectSentinels(toCandidate(type)));
      return members[0].filter((s) => members.every((sentinels) => sentinels.some((o) => o.key === s.key && o.literal === s.literal)));
    }
    case "Suspend":
      return collectSentinels(ast.thunk());
  }
}
var candidateIndexCache = /* @__PURE__ */ new WeakMap;
var emptyCandidates = /* @__PURE__ */ Object.freeze([]);
var getRuntimeType = (input) => input === null ? "null" : Array.isArray(input) ? "array" : typeof input;
var objectPrototypeKeys = /* @__PURE__ */ new Set(Reflect.ownKeys(Object.prototype)).add("__proto__");
var requiresOwnProperty = (key) => objectPrototypeKeys.has(typeof key === "number" ? globalThis.String(key) : key);
var hasPropertySignature = (input, key) => Object.hasOwn(input, key) || (key in input) && !requiresOwnProperty(key);
function getCandidateIndex(types) {
  let index = candidateIndexCache.get(types);
  if (index)
    return index;
  let bySentinel;
  let sentinelCandidateCount = 0;
  let otherwise;
  let literalCandidates;
  let onlyLiterals = true;
  const literalOf = [];
  for (let i = 0;i < types.length; i++) {
    const a = types[i];
    const encoded = toCandidate(a);
    if (isNever2(encoded))
      continue;
    if (isLiteral(encoded) || isUniqueSymbol(encoded)) {
      literalCandidates ??= new Map;
      const literal = isLiteral(encoded) ? encoded.literal : encoded.symbol;
      literalOf[i] = literal;
      let arr = literalCandidates.get(literal);
      if (!arr)
        literalCandidates.set(literal, arr = []);
      arr.push(i);
    } else {
      onlyLiterals = false;
    }
    const sentinels = collectSentinels(encoded);
    if (sentinels.length) {
      bySentinel ??= new Map;
      sentinelCandidateCount++;
      for (const {
        key,
        literal
      } of sentinels) {
        let entry = bySentinel.get(key);
        if (!entry)
          bySentinel.set(key, entry = [new Map, new Set]);
        entry[1].add(i);
        let indexes = entry[0].get(literal);
        if (!indexes)
          entry[0].set(literal, indexes = new Set);
        indexes.add(i);
      }
    } else {
      otherwise ??= {};
      const candidateTypes = getCandidateTypes(encoded);
      for (const t of candidateTypes)
        (otherwise[t] ??= []).push(i);
    }
  }
  const fallbacks = {};
  const getFallback = (type) => fallbacks[type] ??= Object.freeze(otherwise?.[type] ?? emptyCandidates);
  if (onlyLiterals && literalCandidates) {
    literalCandidates.forEach(Object.freeze);
    index = (input) => literalCandidates.get(input) ?? emptyCandidates;
  } else if (bySentinel?.size === 1 && !otherwise) {
    const [key, [byValue]] = bySentinel.entries().next().value;
    const candidates = new Map;
    for (const [literal, indexes] of byValue) {
      candidates.set(literal, Object.freeze(Array.from(indexes)));
    }
    const all = Object.freeze(types.map((_, i) => i));
    index = (input, isConstructor) => {
      if (isObjectKeyword(input)) {
        const value = hasPropertySignature(input, key) ? input[key] : undefined;
        if (value !== undefined)
          return candidates.get(value) ?? emptyCandidates;
        if (isConstructor)
          return all;
      }
      return emptyCandidates;
    };
  } else if (bySentinel) {
    let commonSentinel;
    for (const entry of bySentinel) {
      if ((!commonSentinel || entry[1][0].size > commonSentinel[1][0].size) && entry[1][1].size === sentinelCandidateCount) {
        commonSentinel = entry;
      }
    }
    index = (input, isConstructor) => {
      const runtimeType = getRuntimeType(input);
      if (!isObjectKeyword(input))
        return getFallback(runtimeType);
      const selected = new Set(otherwise?.[runtimeType]);
      let directKey;
      if (commonSentinel) {
        const [key, [byValue]] = commonSentinel;
        const hasKey = hasPropertySignature(input, key);
        const value = hasKey ? input[key] : undefined;
        if (hasKey && (!isConstructor || value !== undefined)) {
          const match = byValue.get(value);
          if (!match)
            return getFallback(runtimeType);
          for (const i of match)
            selected.add(i);
          directKey = key;
        }
      }
      if (directKey === undefined) {
        for (const [key, [byValue, all]] of bySentinel) {
          const hasKey = hasPropertySignature(input, key);
          const value = hasKey ? input[key] : undefined;
          if (hasKey && (!isConstructor || value !== undefined)) {
            const match = byValue.get(value);
            if (match) {
              for (const i of match)
                selected.add(i);
            }
          } else if (isConstructor) {
            for (const i of all)
              selected.add(i);
          }
        }
      }
      for (const [key, [byValue, all]] of bySentinel) {
        if (key === directKey)
          continue;
        const hasKey = hasPropertySignature(input, key);
        const value = hasKey ? input[key] : undefined;
        if (hasKey && (!isConstructor || value !== undefined)) {
          const match = byValue.get(value);
          for (const i of selected) {
            if (all.has(i) && !match?.has(i))
              selected.delete(i);
          }
        }
      }
      return Array.from(selected).sort((a, b) => a - b);
    };
  } else {
    index = (input) => {
      const fallback = getFallback(getRuntimeType(input));
      return literalCandidates ? fallback.filter((i) => literalOf[i] === undefined || literalOf[i] === input) : fallback;
    };
  }
  candidateIndexCache.set(types, index);
  return index;
}
var Union = class extends ASTNodeImpl {
  _tag = "Union";
  types;
  options;
  encodingChecks;
  constructor(types, options, annotations, checks, encoding, context, encodingChecks) {
    super(annotations, checks, encoding, context);
    this.types = types;
    this.options = options;
    this.encodingChecks = encodingChecks;
  }
  getParser(compile, compileField) {
    const ast = this;
    const isConstructor = compileField !== undefined;
    const parsers = [];
    const parser = (i) => parsers[i] ??= compile(ast.types[i]);
    let index;
    return (input, options) => {
      if (input === missing) {
        return missingExit;
      }
      const candidates = (index ??= getCandidateIndex(ast.types))(input, isConstructor);
      if (candidates.length === 0) {
        return fail7(new AnyOf(ast, [], input, options));
      }
      if (candidates.length === 1) {
        const result = parser(candidates[0])(input, options);
        if (result._tag === "Success")
          return result;
        return effectIsExit(result) ? failSingleUnionCandidate(ast, result.cause, input, options) : catchSingleUnionCandidate(ast, result, input, options);
      }
      return parseUnionCandidates(ast, parser, candidates, input, options);
    };
  }
  recur(recur) {
    const types = mapOrSame(this.types, recur);
    return types === this.types ? this : copy(this, {
      types,
      encoding: undefined
    });
  }
  flip(recur) {
    return flipChecks(this.recur(recur));
  }
  matchPart(s, options) {
    for (const type of this.types) {
      const out = type.matchPart(s, options);
      if (out !== undefined)
        return out;
    }
    return;
  }
  getExpected(getExpected) {
    const expected = this.annotations?.expected;
    if (typeof expected === "string")
      return expected;
    if (this.types.length === 0)
      return "never";
    const types = this.types.map((type) => {
      const encoded = toEncoded(type);
      switch (encoded._tag) {
        case "Arrays": {
          const literals = encoded.elements.filter(isLiteral);
          if (literals.length > 0) {
            return `${formatIsMutable(encoded.isMutable)}[ ${literals.map((e) => getExpected(e) + formatIsOptional(e.context?.isOptional)).join(", ")}, ... ]`;
          }
          break;
        }
        case "Objects": {
          const literals = encoded.propertySignatures.filter((ps) => isLiteral(ps.type));
          if (literals.length > 0) {
            return `{ ${literals.map((ps) => `${formatIsMutable(ps.type.context?.isMutable)}${formatPropertyKey(ps.name)}${formatIsOptional(ps.type.context?.isOptional)}: ${getExpected(ps.type)}`).join(", ")}, ... }`;
          }
          break;
        }
      }
      return getExpected(encoded);
    });
    return Array.from(new Set(types)).join(" | ");
  }
};
function failSingleUnionCandidate(ast, cause, input, options) {
  const issue = getSchemaIssue(cause);
  if (!issue)
    return failCause2(cause);
  return fail5(new AnyOf(ast, [issue], input, options));
}
function catchSingleUnionCandidate(ast, result, input, options) {
  return catchCause2(result, (cause) => failSingleUnionCandidate(ast, cause, input, options));
}
function parseUnionCandidates(ast, parser, candidates, input, options) {
  const state = {
    ast,
    parser,
    input,
    out: undefined,
    successes: ast.options?.mode === "oneOf" ? [] : undefined,
    issues: undefined,
    options
  };
  const eff = parseUnion(state, candidates);
  if (!eff) {
    if (state.out)
      return state.out;
    return fail7(new AnyOf(ast, state.issues ?? [], input, options));
  }
  if (effectIsExit(eff))
    return resumeUnion(eff, state);
  let first = true;
  return suspend2(() => {
    if (!first)
      return parseUnionCandidates(ast, parser, candidates, input, options);
    first = false;
    return resumeUnion(eff, state);
  });
}
function resumeUnion(eff, state) {
  return flatMapEager2(eff, (_) => {
    if (state.out)
      return isSameExit(state.out) ? succeed6(state.input) : state.out;
    return fail7(new AnyOf(state.ast, state.issues ?? [], state.input, state.options));
  });
}
var parseUnion = /* @__PURE__ */ iterateEager()({
  onItem(s, i) {
    return s.parser(i)(s.input, s.options);
  },
  step(s, i, exit) {
    if (exit._tag === "Failure") {
      const issue = getSchemaIssue(exit.cause);
      if (issue === undefined) {
        return exit;
      }
      if (s.issues)
        s.issues.push(issue);
      else
        s.issues = [issue];
    } else {
      if (s.out && s.successes) {
        s.successes.push(s.ast.types[i]);
        return fail5(new OneOf(s.ast, s.successes, s.input, s.options));
      }
      s.out = exit;
      if (s.successes) {
        s.successes.push(s.ast.types[i]);
      } else {
        return void_2;
      }
    }
  }
});
var nonFiniteLiterals = /* @__PURE__ */ new Union([/* @__PURE__ */ new Literal("Infinity"), /* @__PURE__ */ new Literal("-Infinity"), /* @__PURE__ */ new Literal("NaN")]);
function formatIsMutable(isMutable) {
  return isMutable ? "" : "readonly ";
}
function formatIsOptional(isOptional) {
  return isOptional ? "?" : "";
}
function memoizeThunk(thunk) {
  let ast;
  return () => ast ??= thunk();
}
var Filter2 = class extends Class {
  _tag = "Filter";
  run;
  annotations;
  aborted;
  constructor(run, annotations = undefined, aborted = false) {
    super();
    this.run = run;
    this.annotations = annotations;
    this.aborted = aborted;
  }
  annotate(annotations) {
    return new Filter2(this.run, {
      ...this.annotations,
      ...annotations
    }, this.aborted);
  }
  abort() {
    return new Filter2(this.run, this.annotations, true);
  }
  and(other, annotations) {
    return new FilterGroup([this, other], annotations);
  }
};
var FilterGroup = class extends Class {
  _tag = "FilterGroup";
  checks;
  annotations;
  constructor(checks, annotations = undefined) {
    super();
    this.checks = checks;
    this.annotations = annotations;
  }
  annotate(annotations) {
    return new FilterGroup(this.checks, {
      ...this.annotations,
      ...annotations
    });
  }
  and(other, annotations) {
    return new FilterGroup([this, other], annotations);
  }
};
function makeFilter(filter, annotations, aborted = false) {
  return new Filter2((input, ast, options) => normalizeFilterOutput(ast, filter(input, ast, options), input, options), annotations, aborted);
}
function isFinite2(annotations) {
  return makeFilter((n) => globalThis.Number.isFinite(n), {
    expected: "a finite number",
    representation: {
      id: "effect/schema/isFinite",
      payload: null
    },
    toJsonSchema: () => ({
      type: "number"
    }),
    arbitraryConstraint: {
      number: "finite"
    },
    ...annotations
  });
}
var finite = /* @__PURE__ */ appendChecks(number2, [/* @__PURE__ */ isFinite2()]);
var numberToJson = /* @__PURE__ */ new Link(/* @__PURE__ */ new Union([finite, nonFiniteLiterals]), /* @__PURE__ */ new Transformation(/* @__PURE__ */ Number3(), /* @__PURE__ */ transform((n) => globalThis.Number.isFinite(n) ? n : globalThis.String(n))));
function isPattern(regExp, annotations) {
  const copy = new globalThis.RegExp(regExp);
  const payload = {
    source: copy.source,
    flags: copy.flags
  };
  return makeFilter((s) => {
    copy.lastIndex = 0;
    return copy.test(s);
  }, {
    expected: `a string matching the RegExp ${payload.source}`,
    representation: {
      id: "effect/schema/isPattern",
      payload
    },
    toJsonSchema: () => [{}, true],
    arbitraryConstraint: {
      patterns: [payload]
    },
    ...annotations
  });
}
var bodyOwners = /* @__PURE__ */ new WeakMap;
function copy(ast, changes) {
  return Object.assign(Object.create(Object.getPrototypeOf(ast)), ast, changes);
}
function copyBody(ast, changes) {
  const out = copy(ast, changes);
  bodyOwners.set(out, getContextOwner(ast));
  return out;
}
function getContextOwner(ast) {
  const existing = bodyOwners.get(ast);
  if (existing !== undefined)
    return existing;
  if (ast.encoding === undefined)
    return ast;
  const owner = copy(ast, {
    encoding: undefined
  });
  bodyOwners.set(ast, owner);
  return owner;
}
function replaceEncoding(ast, encoding) {
  return ast.encoding === encoding ? ast : copyBody(ast, {
    encoding
  });
}
function replaceContext(ast, context) {
  if (ast.context === context) {
    return ast;
  }
  const owner = getContextOwner(ast);
  if (owner.context === context && owner.encoding === ast.encoding) {
    return owner;
  }
  return copyBody(ast, {
    context
  });
}
function getLastEncoding(ast) {
  return ast.encoding ? getLastEncoding(ast.encoding[ast.encoding.length - 1].to) : ast;
}
function annotate(ast, annotations) {
  if (ast.checks) {
    return replaceChecks(ast, mapLast(ast.checks, (check) => check.annotate(annotations)));
  }
  return copy(ast, {
    annotations: {
      ...ast.annotations,
      ...annotations
    }
  });
}
function replaceChecks(ast, checks) {
  if (ast._tag === "Suspend" && checks) {
    throw new Error("Cannot add checks to Suspend");
  }
  if (ast.checks === checks) {
    return ast;
  }
  return copy(ast, {
    checks
  });
}
function appendChecks(ast, checks) {
  return replaceChecks(ast, combineChecks(ast.checks, checks));
}
function mapLink(link, f) {
  const to = f(link.to);
  return to === link.to ? link : new Link(to, link.transformation);
}
function mapLast(items, f) {
  const last = items[items.length - 1];
  const out = f(last);
  if (last === out)
    return items;
  const copy = [...items];
  copy[copy.length - 1] = out;
  return copy;
}
function updateLastLink(encoding, f) {
  return mapLast(encoding, (link) => mapLink(link, f));
}
function applyToLastLink(f) {
  return (ast) => ast.encoding ? replaceEncoding(ast, updateLastLink(ast.encoding, f)) : ast;
}
function replaceContextLastLink(ast, context) {
  return applyToLastLink((ast) => replaceContext(ast, context))(ast);
}
function applyToSelfOrLastLinkEncoding(f) {
  function out(ast) {
    return ast.encoding ? replaceEncoding(ast, updateLastLink(ast.encoding, out)) : f(ast);
  }
  return memoize(out);
}
function applyToSelfOrLastLinkEncodingIdempotent(f, options) {
  function out(ast) {
    if (ast.encoding) {
      const last = ast.encoding[ast.encoding.length - 1];
      return options?.stopAt?.(last) ? ast : replaceEncoding(ast, updateLastLink(ast.encoding, out));
    }
    return f(ast);
  }
  return memoizeIdempotent(out);
}
function appendTransformation(from, transformation, to) {
  const link = new Link(from, transformation);
  return replaceEncoding(to, to.encoding ? [...to.encoding, link] : [link]);
}
function mapOrSame(as, f) {
  let out;
  for (let i = 0;i < as.length; i++) {
    const a = as[i];
    const fa = f(a);
    if (out) {
      out[i] = fa;
    } else if (fa !== a) {
      out = new Array(as.length);
      for (let j = 0;j < i; j++) {
        out[j] = as[j];
      }
      out[i] = fa;
    }
  }
  return out ?? as;
}
function updateContext3(ast, optional = isOptional(ast), mutable = isMutable(ast), constructorDefault = ast.context?.constructorDefault, annotations = ast.context?.annotations) {
  return replaceContext(ast, new Context(optional, mutable, constructorDefault, annotations));
}
function setContextFlag(key) {
  const optional = key === "isOptional" ? true : undefined;
  const mutable = key === "isMutable" ? true : undefined;
  const set = memoizeIdempotent((ast) => last(ast.context?.[key] ? ast : updateContext3(ast, optional, mutable)));
  const last = applyToLastLink(set);
  return set;
}
function annotateKey(ast, annotations) {
  return updateContext3(ast, undefined, undefined, undefined, ast.context ? {
    ...ast.context.annotations,
    ...annotations
  } : annotations);
}
var optionalKey = /* @__PURE__ */ setContextFlag("isOptional");
function withConstructorDefault(ast, defaultValue) {
  return updateContext3(ast, undefined, undefined, defaultValue);
}
function decodeTo(from, to, transformation) {
  return appendTransformation(from, transformation, to);
}
function parseParameter(ast) {
  const literals = [];
  const parameters = [];
  function addLiteral(literal) {
    if (!literals.includes(literal)) {
      literals.push(literal);
    }
  }
  function go(ast) {
    switch (ast._tag) {
      case "Literal":
        if (isPropertyKey(ast.literal)) {
          addLiteral(ast.literal);
        }
        return;
      case "UniqueSymbol":
        addLiteral(ast.symbol);
        return;
      case "Enum":
        for (const [, value] of ast.enums) {
          addLiteral(value);
        }
        return;
      case "Never":
        return;
      case "Union":
        for (let i = 0;i < ast.types.length; i++) {
          go(ast.types[i]);
        }
        return;
      default:
        parameters.push(ast);
    }
  }
  go(ast);
  return {
    literals,
    parameters
  };
}
function record(key, value) {
  const {
    literals,
    parameters: indexSignatures
  } = parseParameter(key);
  return new Objects(literals.map((literal) => new PropertySignature(literal, value)), indexSignatures.map((parameter) => new IndexSignature(parameter, value)));
}
function isOptional(ast) {
  return ast.context?.isOptional ?? false;
}
function isMutable(ast) {
  return ast.context?.isMutable ?? false;
}
function isStructuralCheck(check) {
  return check.annotations?.[STRUCTURAL_ANNOTATION_KEY] === true || check._tag === "FilterGroup" && check.checks.every(isStructuralCheck);
}
function extractStructuralChecks(checks) {
  function extract(check) {
    if (isStructuralCheck(check))
      return [check];
    return check._tag === "FilterGroup" ? check.checks.flatMap(extract) : [];
  }
  const out = checks.flatMap(extract);
  return isArrayNonEmpty2(out) ? out : undefined;
}
function everyNode(root, predicate, proven) {
  const nodes = new Set([root]);
  for (const ast of nodes) {
    if (proven?.has(ast))
      continue;
    if (!predicate(ast))
      return false;
    if (!isSuspend(ast) && "recur" in ast)
      ast.recur(visit);
  }
  if (proven) {
    for (const ast of nodes) {
      proven.add(ast);
    }
  }
  return true;
  function visit(child) {
    nodes.add(child);
    return child;
  }
}
var preservesShape = /* @__PURE__ */ new WeakSet;
function projectChecks(ast, checks) {
  const structural = isArrays(ast) || isObjects(ast) || isDeclaration(ast) && ast.typeParameters.length > 0;
  if (structural && checks.every(isStructuralCheck) || everyNode(ast, (node) => !node.encoding && !isSuspend(node), preservesShape)) {
    return checks;
  }
  if (structural)
    return extractStructuralChecks(checks);
}
function hasDirectionalParser(ast) {
  return isDeclaration(ast) && ast.encodingRun !== undefined && ast.encodingRun !== ast.run;
}
function canReuse(root, edge) {
  function same(ast) {
    if (isSuspend(ast))
      return ast.thunk === edge;
    return !hasDirectionalParser(ast) && !(("encodingChecks" in ast) && ast.checks && projectChecks(ast, ast.checks) !== ast.checks);
  }
  return everyNode(root, same);
}
var types = /* @__PURE__ */ new WeakMap;
var reversed = /* @__PURE__ */ new WeakMap;
var encoded = /* @__PURE__ */ new WeakSet;
var reprojected = /* @__PURE__ */ new WeakSet;
var flippedFrom = /* @__PURE__ */ new WeakMap;
var flippedThunks = /* @__PURE__ */ new WeakMap;
var toType = (ast) => flippedFrom.has(ast) ? toFlippedType(ast) : stripEncoding(ast);
var toFlippedType = /* @__PURE__ */ memoize((ast) => {
  const source = flippedFrom.get(ast);
  if (source && encoded.has(source))
    return source;
  const out = stripEncoding(ast);
  if (source)
    encoded.add(out);
  return out;
});
function stripEncoding(ast) {
  const cached = types.get(ast);
  if (cached)
    return cached;
  const source = flippedFrom.get(ast);
  const wasProjected = source && types.get(source) === source;
  const out = source && reversed.get(source) || projectType(ast);
  if (wasProjected)
    reversed.set(source, out);
  types.set(ast, out);
  if (out !== ast)
    types.set(out, out);
  return out;
}
function projectOwner(ast, project) {
  const owner = getContextOwner(ast);
  if (owner !== ast) {
    const out = project(owner);
    return out === owner && !ast.encoding ? ast : replaceContext(out, ast.context);
  }
}
function projectType(ast) {
  const owned = projectOwner(ast, stripEncoding);
  if (owned)
    return owned;
  if (isSuspend(ast))
    return flippedThunks.get(ast.thunk)?.project(ast) ?? ast.recur(stripEncoding);
  const type = "recur" in ast ? ast.recur(stripEncoding) : ast;
  if ("encodingChecks" in type && type.encodingChecks) {
    return copy(type, {
      encodingChecks: undefined,
      checks: combineChecks(projectChecks(ast, type.encodingChecks), type.checks)
    });
  }
  return type === ast && hasDirectionalParser(type) && flippedFrom.has(ast) ? copy(type, {}) : type;
}
var toEncoded = (ast) => toType(flip2(ast));
function flipEncoding(ast, encoding) {
  let from = replaceEncoding(ast, undefined);
  const reversed = encoding.map((link) => {
    const out = new Link(flip2(from), link.transformation.flip());
    from = link.to;
    return out;
  }).reverse();
  const to = flip2(from);
  return replaceEncoding(to, to.encoding ? [...to.encoding, ...reversed] : reversed);
}
var flip2 = /* @__PURE__ */ memoize((ast) => {
  const out = flipAST(ast);
  if (out !== ast)
    flippedFrom.set(out, ast);
  return out;
});
function flipAST(ast) {
  if (ast.encoding) {
    return flipEncoding(ast, ast.encoding);
  }
  const owned = projectOwner(ast, flip2);
  if (owned)
    return owned;
  if (isSuspend(ast)) {
    const previous = flippedThunks.get(ast.thunk);
    if (previous)
      return copy(ast, {
        thunk: previous.source.thunk
      });
    const flipped = ast.recur(flip2);
    flippedThunks.set(flipped.thunk, {
      source: ast,
      project(node) {
        const thunk = memoizeThunk(() => reverseBody(ast.thunk(), thunk));
        return copy(node, {
          thunk
        });
      }
    });
    return flipped;
  }
  return "flip" in ast ? ast.flip(flip2) : ast;
}
function reverseBody(body, edge) {
  if (types.get(body) !== body)
    return stripEncoding(flip2(body));
  const existing = reversed.get(body);
  if (existing)
    return existing;
  if (canReuse(body, edge)) {
    reversed.set(body, body);
    return body;
  }
  const out = stripEncoding(flip2(body));
  if (reprojected.has(body) && !reversed.has(out))
    reversed.set(out, body);
  reprojected.add(out);
  return out;
}
function fromConst(ast, value) {
  const succeed = value === 0 ? sameExit : succeed7(value);
  return (input, options) => {
    if (input === missing)
      return missingExit;
    if (input === value)
      return succeed;
    return fail7(new InvalidType(ast, input, options));
  };
}
var refinements = /* @__PURE__ */ new WeakMap;
function fromRefinement(ast, refinement) {
  const parser = (input, options) => {
    if (input === missing)
      return missingExit;
    if (refinement(input))
      return sameExit;
    return fail7(new InvalidType(ast, input, options));
  };
  refinements.set(parser, refinement);
  return parser;
}
var templateNumberPrefix = /* @__PURE__ */ new globalThis.RegExp(FINITE_PATTERN, "y");
var parameterFromPropertyKey = /* @__PURE__ */ applyToSelfOrLastLinkEncodingIdempotent((ast) => {
  switch (ast._tag) {
    default:
      return ast;
    case "Number":
      return ast.toCodecStringTree();
    case "Union":
      return ast.recur(parameterFromPropertyKey);
  }
});
var parameterFromString = /* @__PURE__ */ applyToSelfOrLastLinkEncodingIdempotent((ast) => {
  switch (ast._tag) {
    default:
      return ast;
    case "Symbol":
    case "UniqueSymbol":
      return ast.toCodecStringTree();
    case "Union":
      return ast.recur(parameterFromString);
  }
});
var isStringFiniteRegExp = /* @__PURE__ */ new globalThis.RegExp(`^${FINITE_PATTERN}$`);
var isStringNumberRegExp = /* @__PURE__ */ new globalThis.RegExp(`^(?:${FINITE_PATTERN}|Infinity|-Infinity|NaN)$`);
function isStringFinite(annotations) {
  return isPattern(isStringFiniteRegExp, {
    expected: "a string representing a finite number",
    representation: {
      id: "effect/schema/isStringFinite",
      payload: null
    },
    toJsonSchema: () => ({
      pattern: isStringFiniteRegExp.source
    }),
    ...annotations
  });
}
var finiteString = /* @__PURE__ */ appendChecks(string2, [/* @__PURE__ */ isStringFinite()]);
var finiteToString = /* @__PURE__ */ new Link(finiteString, numberFromString);
var numberToString = /* @__PURE__ */ new Link(/* @__PURE__ */ new Union([finiteString, nonFiniteLiterals]), numberFromString);
var BIGINT_PATTERN = "-?\\d+";
var isStringBigIntRegExp = /* @__PURE__ */ new globalThis.RegExp(`^${BIGINT_PATTERN}$`);
var REGEXP_PATTERN = "Symbol\\(([\\s\\S]*)\\)";
var isStringSymbolRegExp = /* @__PURE__ */ new globalThis.RegExp(`^${REGEXP_PATTERN}$`);
function collectIssues(checks, value, issues, ast, options) {
  for (let i = 0;i < checks.length; i++) {
    const check = checks[i];
    if (check._tag === "FilterGroup") {
      issues = collectIssues(check.checks, value, issues, ast, options);
      if (issues && (options.errors !== "all" || issues[issues.length - 1].filter.aborted)) {
        return issues;
      }
    } else {
      const issue = check.run(value, ast, options);
      if (issue) {
        const filter = new Filter(check, issue, value, options);
        if (issues)
          issues.push(filter);
        else
          issues = [filter];
        if (options.errors !== "all" || check.aborted) {
          return issues;
        }
      }
    }
  }
  return issues;
}
function getConstructorDescriptor(ast) {
  if (!isDeclaration(ast))
    return;
  const getDescriptor = ast.annotations?.[CONSTRUCTOR_ANNOTATION_KEY];
  return isFunction(getDescriptor) ? getDescriptor(ast.typeParameters) : undefined;
}
function isJsonLeaf(u) {
  return u === null || typeof u === "string" || typeof u === "boolean" || typeof u === "number" && globalThis.Number.isFinite(u);
}
function isStringTreeLeaf(u) {
  return u === undefined || typeof u === "string";
}
function isTree(u, isLeaf) {
  const cache = new WeakMap;
  const stack = [];
  outer:
    while (true) {
      if (typeof u !== "object" || u === null) {
        if (!isLeaf(u)) {
          return false;
        }
      } else {
        const value = u;
        const cached = cache.get(value);
        if (cached === false) {
          return false;
        }
        if (cached === undefined) {
          const isArray = Array.isArray(value);
          if (!isArray) {
            const prototype = Object.getPrototypeOf(value);
            if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
              return false;
            }
          }
          cache.set(value, false);
          stack.push({
            value,
            keys: isArray ? value.length : Object.keys(value),
            index: 0
          });
        }
      }
      while (stack.length > 0) {
        const frame = stack[stack.length - 1];
        const keys = frame.keys;
        if (typeof keys === "number") {
          if (frame.index < keys) {
            u = frame.value[frame.index++];
            continue outer;
          }
        } else if (frame.index < keys.length) {
          u = frame.value[keys[frame.index++]];
          continue outer;
        }
        cache.set(frame.value, true);
        stack.pop();
      }
      return true;
    }
}
function isJson(u) {
  return isTree(u, isJsonLeaf);
}
var Json = /* @__PURE__ */ new Declaration([], () => (input, ast, options) => isJson(input) ? sameExit : fail7(new InvalidType(ast, input, options)), {
  representation: {
    id: "effect/schema/Json",
    payload: null
  },
  expected: "JSON value",
  toCodecJson: () => {
    return;
  },
  toCodecStringTree: () => unknownToStringTree
});
function isStringTree(u) {
  return isTree(u, isStringTreeLeaf);
}
var StringTree = /* @__PURE__ */ new Declaration([], () => (input, ast, options) => isStringTree(input) ? sameExit : fail7(new InvalidType(ast, input, options)), {
  expected: "StringTree",
  toCodecStringTree: () => {
    return;
  }
});
var unknownToStringTree = /* @__PURE__ */ new Link(StringTree, /* @__PURE__ */ passthrough3());

// node_modules/effect/dist/internal/schema/interpreter.js
var flatMapTransformation = (result, current, f) => isSameExit(result) ? f(current) : flatMapEager2(result, f);
function compileTransformation(transformation) {
  const apply = compileTransformationUnsafe(transformation);
  return (result, current, options) => {
    try {
      return apply(result, current, options);
    } catch (error) {
      return die3(error);
    }
  };
}
function compileTransformationUnsafe(transformation) {
  if (transformation._tag === "Middleware") {
    return (result, current, options) => {
      const transformed = isSameExit(result) ? transformation.decode(succeed7(toOption2(current)), options) : transformation.decode(mapEager2(result, toOption2), options);
      return fromOptionalEffect(transformed);
    };
  }
  const getter = transformation.decode;
  switch (getter._tag) {
    case "Passthrough":
      return (result, current) => isSameExit(result) ? succeed7(current) : result;
    case "Transform": {
      const transform = (value) => value === missing ? missingExit : succeed7(getter.transform(value));
      return (result, current) => flatMapTransformation(result, current, transform);
    }
    case "TransformOptional": {
      const transform = (value) => fromOptionExit(getter.transform(toOption2(value)));
      return (result, current) => flatMapTransformation(result, current, transform);
    }
    case "TransformEffect":
      return (result, current, options) => flatMapTransformation(result, current, (value) => value === missing ? missingExit : getter.transform(value, options));
    case "TransformOptionalEffect":
      return (result, current, options) => flatMapTransformation(result, current, (value) => fromOptionalEffect(getter.transform(toOption2(value), options)));
  }
}
var fromOptionalEffect = (effect) => flatMapEager2(effect, fromOptionExit);
var wrapEncoding = (ast, input, options, effect) => catchCause2(effect, (cause) => failCauseSync2(() => map5(cause, (issue) => new Encoding(ast, issue, input, options))));
function makeConstructorParser(descriptor, compile) {
  const transform = compileTransformation(descriptor.link.transformation);
  let sourceParser;
  return (input, options) => {
    if (input === missing)
      return missingExit;
    if (descriptor.isConstructed(input))
      return sameExit;
    const result = (sourceParser ??= compile(descriptor.link.to))(input, options);
    return transform(result, input, options);
  };
}
function withDefault(ast, parser) {
  const defaultValue = ast.context.constructorDefault;
  return (input, options) => {
    if (input !== missing && input !== undefined)
      return parser(input, options);
    const result = defaultValue;
    if (effectIsExit(result) && result._tag === "Success") {
      const local = parser(result[args], options);
      return isSameExit(local) ? result : local;
    }
    return flatMapEager2(wrapEncoding(ast, input, options, result), (value) => {
      const local = parser(value, options);
      return isSameExit(local) ? succeed7(value) : local;
    });
  };
}
function compileField(ast, compile) {
  const parser = compile(ast);
  return ast.context?.constructorDefault === undefined ? parser : withDefault(ast, parser);
}
function compile(ast, compile, compileField, base, specialize) {
  if (ast._tag === "Declaration") {
    for (const parameter of ast.typeParameters)
      compile(parameter);
  }
  const descriptor = compileField ? getConstructorDescriptor(ast) : undefined;
  const parser = descriptor ? makeConstructorParser(descriptor, compile) : base ?? ast.getParser(compile, compileField);
  const checks = ast.checks;
  const links = ast.encoding;
  const transformations = links?.map((link) => compileTransformation(link.transformation));
  const encodingChecks = ast.encodingChecks;
  if (!links && !checks && !encodingChecks) {
    return parser;
  }
  let encodingParsers;
  const parseChecks = (input, options) => {
    let result = parser(input, options);
    try {
      if (encodingChecks && !options.disableChecks) {
        if (effectIsExit(result)) {
          if (result._tag === "Success") {
            const output = isSameExit(result) ? input : result[args];
            if (input !== missing && output !== missing) {
              const issues = collectIssues(encodingChecks, input, undefined, ast, options);
              if (issues) {
                result = fail7(new Composite(ast, issues, input, options));
              }
            }
          }
        } else {
          result = flatMap3(result, (value) => {
            if (input !== missing && value !== missing) {
              const issues = collectIssues(encodingChecks, input, undefined, ast, options);
              if (issues) {
                return fail7(new Composite(ast, issues, input, options));
              }
            }
            return succeed6(value);
          });
        }
      }
      if (checks && !options.disableChecks) {
        if (effectIsExit(result)) {
          if (result._tag === "Success") {
            const value = isSameExit(result) ? input : result[args];
            if (value === missing)
              return result;
            const issues = collectIssues(checks, value, undefined, ast, options);
            if (issues) {
              result = fail7(new Composite(ast, issues, value, options));
            }
          }
        } else {
          result = flatMap3(result, (value) => {
            if (value !== missing) {
              const issues = collectIssues(checks, value, undefined, ast, options);
              if (issues) {
                return fail7(new Composite(ast, issues, value, options));
              }
            }
            return succeed6(value);
          });
        }
      }
      return result;
    } catch (error) {
      return die3(error);
    }
  };
  const parseLocal = specialize === undefined ? parseChecks : specialize(parseChecks);
  if (!links) {
    return parseLocal;
  }
  return (input, options) => {
    const parsers = encodingParsers ??= links.map((link) => compile(link.to));
    let current = input;
    let result = parsers[parsers.length - 1](input, options);
    for (let i = links.length - 1;i >= 0; i--) {
      result = transformations[i](result, current, options);
      if (i !== 0) {
        const next = parsers[i - 1];
        if (result._tag === "Success") {
          current = result[args];
          result = next(current, options);
        } else {
          result = flatMapEager2(result, (value) => {
            const nextResult = next(value, options);
            return isSameExit(nextResult) ? succeed7(value) : nextResult;
          });
        }
      }
    }
    if (result._tag === "Success") {
      const value = result[args];
      const local = parseLocal(value, options);
      return isSameExit(local) ? result : local;
    }
    result = wrapEncoding(ast, input, options, result);
    return flatMapEager2(result, (value) => {
      const local = parseLocal(value, options);
      return isSameExit(local) ? succeed7(value) : local;
    });
  };
}

// node_modules/effect/dist/internal/schema/compilerRegistry.js
var invalid3 = /* @__PURE__ */ Symbol();
var cache = /* @__PURE__ */ new WeakMap;
var compiler;
var compilerAdaptersEnabled = false;
var decodeChild = (ast) => compilerAdaptersEnabled ? lazyParser(resolve2, ast, "parser") : resolve2(ast).parser;
var makeChild = (ast) => compilerAdaptersEnabled ? lazyParser(resolve2, ast, "makeEffect") : resolve2(ast).makeEffect;
var makeField = (ast) => compileField(ast, makeChild);

class InterpretedEntry {
  ast;
  constructor(ast) {
    this.ast = ast;
  }
  get decodeEffect() {
    return this.cachedDecodeEffect ??= compile(this.ast, decodeChild);
  }
  get parser() {
    return this.decodeEffect;
  }
  get makeEffect() {
    return this.cachedMakeEffect ??= compile(this.ast, makeChild, makeField);
  }
}

class CompilerEntry extends InterpretedEntry {
  compiled;
  resolve;
  constructor(ast, compiled, resolve) {
    super(ast);
    this.compiled = compiled;
    this.resolve = resolve;
  }
  save(key, value) {
    Object.defineProperty(this, key, {
      value
    });
    return value;
  }
  operation(key) {
    const compiled = this.compiled;
    return typeof compiled === "function" ? compiled(this.ast, this.resolve, key) : compiled?.[key];
  }
  get is() {
    return this.save("is", this.operation("is"));
  }
  get decode() {
    return this.save("decode", this.operation("decode"));
  }
  get make() {
    return this.save("make", this.operation("make"));
  }
  get compiledMakeEffect() {
    return this.save("compiledMakeEffect", this.operation("makeEffect"));
  }
  get decodeEffect() {
    return this.save("decodeEffect", this.operation("decodeEffect") ?? compile(this.ast, (ast) => lazyParser(this.resolve, ast, "parser")));
  }
  get parser() {
    const decode = this.decode;
    return decode === undefined ? this.decodeEffect : this.save("parser", withDecode(decode, () => this.decodeEffect));
  }
  get makeEffect() {
    const makeEffect = this.compiledMakeEffect;
    if (makeEffect !== undefined)
      return this.save("makeEffect", makeEffect);
    const child = (ast) => lazyParser(this.resolve, ast, "makeEffect");
    return this.save("makeEffect", compile(this.ast, child, (ast) => compileField(ast, child)));
  }
}
function withDecode(fastDecode, decodeEffect) {
  let detailed;
  return (input, options) => {
    if (input !== missing) {
      try {
        const value = fastDecode(input, options);
        if (value !== invalid3)
          return value === input ? sameExit : succeed7(value);
      } catch (error) {
        return die3(error);
      }
    }
    return (detailed ??= decodeEffect())(input, options);
  };
}
function lazyParser(resolve, ast, operation) {
  const entry = resolve(ast);
  if (entry.compiled === undefined || Object.hasOwn(entry, operation)) {
    return entry[operation];
  }
  let parser;
  return (input, options) => (parser ??= entry[operation])(input, options);
}
function resolve2(ast) {
  const cached = cache.get(ast);
  if (cached !== undefined)
    return cached;
  const entry = compiler === undefined ? new InterpretedEntry(ast) : new CompilerEntry(ast, compiler(ast, resolve2), resolve2);
  cache.set(ast, entry);
  return entry;
}

// node_modules/effect/dist/SchemaParser.js
function makeEffect(schema) {
  const ast = schema.ast;
  let entry;
  return (input, options) => constructEffect(entry ??= resolve2(toType(ast)), input, constructorParseOptions(options));
}
function makeOption(schema) {
  const parser = makeEffect(schema);
  return (input, options) => exitToOption(runSyncExit2(parser(input, options)));
}
function make13(schema) {
  return makeConstructorSync(toType(schema.ast));
}
function is(schema) {
  return _is(schema.ast);
}
function makeIs(ast) {
  if (!compilerAdaptersEnabled) {
    const parser = asExit(run(ast));
    return (input) => {
      const exit = parser(input, defaultParseOptions);
      if (isSuccess3(exit))
        return true;
      getSchemaIssueOrThrow(exit.cause, "Type guard adapter can only return false for schema issues");
      return false;
    };
  }
  const entry = resolve2(ast);
  const guard = entry.is;
  if (guard !== undefined) {
    return (input) => {
      try {
        return guard(input, defaultParseOptions);
      } catch (error) {
        getSchemaIssueOrThrow(die2(error), "Type guard adapter can only return false for schema issues");
        return false;
      }
    };
  }
  const parser = entry.parser;
  return (input) => {
    const exit = runSyncExit2(parserResult(parser(input, defaultParseOptions), input));
    if (isSuccess3(exit))
      return true;
    getSchemaIssueOrThrow(exit.cause, "Type guard adapter can only return false for schema issues");
    return false;
  };
}
function _is(ast) {
  const typeAST = toType(ast);
  let guard = (input) => {
    guard = makeIs(typeAST);
    return guard(input);
  };
  return (input) => {
    return guard(input);
  };
}
function decodeUnknownEffect(schema, options) {
  const parser = run(schema.ast);
  return withParseOptions(parser, options);
}
function decodeUnknownOption(schema, options) {
  return asOption(decodeUnknownEffect(schema, options));
}
function withParseOptions(parse, options) {
  return options === undefined ? parse : (input, overrides) => parse(input, overrides ? {
    ...options,
    ...overrides
  } : options);
}
var getValue = (value) => {
  if (value === missing) {
    return fail7(new InvalidValue);
  }
  return succeed6(value);
};
function run(ast) {
  return runWithCompiler(normalCompiler, ast);
}
function parserResult(result, input) {
  if (isSameExit(result)) {
    return succeed6(input);
  }
  if (!effectIsExit(result)) {
    return flatMapEager2(result, getValue);
  }
  return result[args] === missing ? getValue(missing) : result;
}
function runWithCompiler(compiler, ast) {
  let parser;
  return (input, options) => {
    return parserResult((parser ??= compiler(ast))(input, options ?? defaultParseOptions), input);
  };
}
function asExit(parser) {
  return (input, options) => runSyncExit2(parser(input, options));
}
function asOption(parser) {
  const parserExit = asExit(parser);
  return (input, options) => {
    const exit = parserExit(input, options);
    if (isSuccess3(exit)) {
      return some2(exit.value);
    }
    getSchemaIssueOrThrow(exit.cause, "Option adapter can only return none for schema issues");
    return none2();
  };
}
function exitToOption(exit) {
  if (isSuccess3(exit))
    return some2(exit.value);
  getSchemaIssueOrThrow(exit.cause, "Option adapter can only return none for schema issues");
  return none2();
}
function runSync3(effect, message) {
  const exit = runSyncExit2(effect);
  if (isSuccess3(exit)) {
    return exit.value;
  }
  const issue = getSchemaIssueOrThrow(exit.cause, message);
  throw new Error("Schema validation failed", {
    cause: issue
  });
}
var constructorDefectMessage = "Constructor adapter can only throw schema issues";
function throwConstructorDefect(error) {
  throw new Error(constructorDefectMessage, {
    cause: die2(error)
  });
}
function makeConstructorSync(ast) {
  let entry;
  return (input, options) => constructSync(entry ??= resolve2(ast), input, options);
}
function constructorParseOptions(options) {
  return options?.disableChecks ? {
    ...options.parseOptions,
    disableChecks: true
  } : options?.parseOptions ?? defaultParseOptions;
}
function constructEffect(entry, input, options) {
  return parserResult(entry.makeEffect(input, options), input);
}
function constructSync(entry, input, options) {
  const parseOptions = constructorParseOptions(options);
  const make = compilerAdaptersEnabled ? entry.make : undefined;
  if (make !== undefined && input !== missing) {
    let output;
    try {
      output = make(input, parseOptions);
    } catch (error) {
      throwConstructorDefect(error);
    }
    if (output !== invalid3 && output !== missing)
      return output;
  }
  return runSync3(constructEffect(entry, input, parseOptions), constructorDefectMessage);
}
function makeClassSync(ast, input, options, construct) {
  const entry = resolve2(ast);
  const descriptor = getConstructorDescriptor(ast);
  if (descriptor === undefined || entry.make !== undefined || entry.compiledMakeEffect !== undefined) {
    return constructSync(entry, input, options);
  }
  if (descriptor.isConstructed(input))
    return input;
  const fields = constructSync((entry.resolve ?? resolve2)(descriptor.link.to), input, options);
  try {
    return construct(fields);
  } catch (error) {
    throwConstructorDefect(error);
  }
}
var normalCompiler = (ast) => resolve2(ast).parser;

// node_modules/effect/dist/internal/schema/make.js
var TypeId17 = "~effect/Schema/Schema";
var RebuildOptions = /* @__PURE__ */ Symbol();
var SchemaProto = {
  [TypeId17]: TypeId17,
  get make() {
    const value = make13(this);
    Object.defineProperty(this, "make", {
      value,
      enumerable: true
    });
    return value;
  },
  get makeEffect() {
    const value = makeEffect(this);
    Object.defineProperty(this, "makeEffect", {
      value,
      enumerable: true
    });
    return value;
  },
  get makeOption() {
    const value = makeOption(this);
    Object.defineProperty(this, "makeOption", {
      value,
      enumerable: true
    });
    return value;
  },
  pipe() {
    return pipeArguments(this, arguments);
  },
  annotate(annotations) {
    return this.rebuild(annotate(this.ast, annotations));
  },
  annotateKey(annotations) {
    return this.rebuild(annotateKey(this.ast, annotations));
  },
  check(...checks) {
    return this.rebuild(appendChecks(this.ast, checks));
  },
  rebuild(ast) {
    return make14(ast, this[RebuildOptions]);
  }
};
function make14(ast, options) {
  function Schema() {}
  const self = Object.setPrototypeOf(Schema, SchemaProto);
  if (options && (Object.hasOwn(options, "name") || Object.hasOwn(options, "length") || Object.hasOwn(options, "__proto__"))) {
    Object.defineProperties(self, Object.getOwnPropertyDescriptors({
      ...options
    }));
  } else {
    Object.assign(self, options);
  }
  self[RebuildOptions] = options;
  self.ast = ast;
  return self;
}

// node_modules/effect/dist/internal/schema/toCodec.js
function makeCodecDerivation(step, options) {
  const deriveBody = memoize((owner) => {
    const body = replaceContext(owner, undefined);
    const out = step(body, recur);
    return out === body ? null : out;
  });
  const recur = applyToSelfOrLastLinkEncodingIdempotent((ast) => {
    const derived = deriveBody(getContextOwner(ast));
    if (derived === null)
      return ast;
    const out = replaceContext(derived, ast.context);
    return ast.context === undefined ? out : replaceContextLastLink(out, withoutConstructorDefault(ast.context));
  }, options);
  return recur;
}
function withoutConstructorDefault(context) {
  return context.constructorDefault === undefined ? context : new Context(context.isOptional, context.isMutable, undefined, context.annotations);
}
function validateCanonicalObjectPropertyNames(ast) {
  if (ast.propertySignatures.some((ps) => typeof ps.name !== "string")) {
    throw new globalThis.Error("Objects property names must be strings", {
      cause: ast
    });
  }
}
function makeReorder(getPriority) {
  return (types) => {
    const sortedTypes = [...types].sort((a, b) => getPriority(toEncoded(a)) - getPriority(toEncoded(b)));
    const orderChanged = sortedTypes.some((ast, index) => ast !== types[index]);
    if (!orderChanged)
      return types;
    return sortedTypes;
  };
}
function toCodecStringTree(schema) {
  return make14(toCodecStringTreeAST(schema.ast), {
    schema
  });
}
var toStringTreeReorder = /* @__PURE__ */ makeReorder((ast) => {
  switch (ast._tag) {
    case "Null":
    case "Boolean":
    case "Number":
    case "BigInt":
    case "Symbol":
    case "UniqueSymbol":
      return 0;
    default:
      return 1;
  }
});
function toCodecStringTreeASTStep(ast, recur, onMissingAnnotation) {
  switch (ast._tag) {
    case "Declaration": {
      const typeParameters = ast.typeParameters.map((tp) => make14(recur(toEncoded(tp))));
      const getStringTreeLink = ast.annotations?.toCodecStringTree;
      if (isFunction(getStringTreeLink)) {
        const link = getStringTreeLink(typeParameters);
        if (link === undefined)
          return ast;
        return replaceEncoding(ast, [mapLink(link, recur)]);
      }
      const getJsonLink = ast.annotations?.toCodecJson;
      const jsonLink = isFunction(getJsonLink) ? getJsonLink(typeParameters) : undefined;
      const getLink = jsonLink === undefined ? ast.annotations?.toCodec : undefined;
      const link = jsonLink ?? (isFunction(getLink) ? getLink(typeParameters) : undefined);
      return link === undefined ? onMissingAnnotation(ast) : replaceEncoding(ast, [mapLink(link, recur)]);
    }
    case "Null":
      return replaceEncoding(ast, [nullToString]);
    case "Boolean":
      return replaceEncoding(ast, [booleanToString]);
    case "Unknown":
    case "ObjectKeyword":
      return replaceEncoding(ast, [unknownToStringTree]);
    case "Enum":
    case "Number":
    case "Literal":
    case "UniqueSymbol":
    case "Symbol":
    case "BigInt":
      return ast.toCodecStringTree();
    case "Objects": {
      validateCanonicalObjectPropertyNames(ast);
      return ast.recur(recur, parameterFromString);
    }
    case "Union": {
      const sortedTypes = toStringTreeReorder(ast.types);
      if (sortedTypes !== ast.types) {
        return new Union(sortedTypes, ast.options, ast.annotations, ast.checks, ast.encoding, ast.context, ast.encodingChecks).recur(recur);
      }
      return ast.recur(recur);
    }
    case "Arrays":
    case "Suspend":
      return ast.recur(recur);
  }
  return ast;
}
var nullToString = /* @__PURE__ */ new Link(/* @__PURE__ */ new Literal("null"), /* @__PURE__ */ new Transformation(/* @__PURE__ */ transform(() => null), /* @__PURE__ */ transform(() => "null")));
var booleanToString = /* @__PURE__ */ new Link(/* @__PURE__ */ new Union([/* @__PURE__ */ new Literal("true"), /* @__PURE__ */ new Literal("false")]), /* @__PURE__ */ new Transformation(/* @__PURE__ */ transform((s) => s === "true"), /* @__PURE__ */ String4()));
var arrayFromSingleTransformation = /* @__PURE__ */ new Transformation(/* @__PURE__ */ transform((input) => typeof input === "string" ? [input] : input), /* @__PURE__ */ passthrough2());
var isCodecArrayFromSingleLink = (link) => link.transformation === arrayFromSingleTransformation;
var toCodecStringTreeAST = /* @__PURE__ */ makeCodecDerivation((ast, recur) => toCodecStringTreeASTStep(ast, recur, (ast) => {
  throw new globalThis.Error("Missing structural codec for StringTree", {
    cause: ast
  });
}), {
  stopAt: isCodecArrayFromSingleLink
});

// node_modules/effect/dist/Struct.js
var pick = /* @__PURE__ */ dual(2, (self, keys) => {
  return buildStruct(self, (k, v) => hasPropertyKey(keys, k) ? [k, v] : undefined);
});
var lambda = (f) => f;
function hasPropertyKey(keys, key) {
  return keys.some((candidate) => candidate === key || typeof candidate === "number" && String(candidate) === key);
}
function buildStruct(source, f) {
  const out = {};
  for (const k of ownEnumerableKeys(source)) {
    const res = f(k, source[k]);
    if (res) {
      const [nk, nv] = res;
      assignProperty(out, nk, nv);
    }
  }
  return out;
}

// node_modules/effect/dist/internal/schemaError.js
var SchemaErrorTypeId = "~effect/Schema/SchemaError";
function isSchemaError(u) {
  return hasProperty2(u, SchemaErrorTypeId) && u[SchemaErrorTypeId] === SchemaErrorTypeId;
}

// node_modules/effect/dist/Schema.js
var TypeId18 = TypeId17;
function declareConstructor() {
  return (typeParameters, run, annotations) => {
    return make15(new Declaration(typeParameters.map(getAST), (typeParameters) => run(typeParameters.map((ast) => make15(ast))), annotations));
  };
}
function declare(is, annotations) {
  return declareConstructor()([], () => (input, ast, options) => is(input) ? succeed6(input) : fail7(new InvalidType(ast, input, options)), annotations);
}
class SchemaError extends (/* @__PURE__ */ TaggedError2("SchemaError")) {
  [SchemaErrorTypeId] = SchemaErrorTypeId;
  constructor(issue) {
    const stackTraceLimit = getStackTraceLimit();
    setStackTraceLimit(0);
    try {
      super({
        issue
      });
    } finally {
      setStackTraceLimit(stackTraceLimit);
    }
  }
  get message() {
    return defaultFormatter(this.issue);
  }
  toJSON() {
    return {
      _tag: this._tag,
      message: this.message
    };
  }
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
  toString() {
    return `SchemaError(${this.message})`;
  }
}
function isSchemaError2(u) {
  return isSchemaError(u);
}
function fromIssueEffect(self) {
  if (effectIsExit(self)) {
    return fromIssueExit(self);
  }
  return catchCause2(self, (cause) => failCauseSync2(() => map5(cause, (issue) => new SchemaError(issue))));
}
function fromIssueExit(exit) {
  return isSuccess3(exit) ? exit : failCause2(map5(exit.cause, (issue) => new SchemaError(issue)));
}
function decodeUnknownEffect2(schema, options) {
  const parser = decodeUnknownEffect(schema, options);
  return (input, options) => {
    return fromIssueEffect(parser(input, options));
  };
}
var decodeEffect2 = decodeUnknownEffect2;
var decodeUnknownOption2 = decodeUnknownOption;
var make15 = make14;
function isSchema(u) {
  return hasProperty2(u, TypeId18) && u[TypeId18] === TypeId18;
}
var optionalKey2 = /* @__PURE__ */ lambda((schema) => make15(optionalKey(schema.ast), {
  schema
}));
var toType2 = /* @__PURE__ */ lambda((schema) => make15(toType(schema.ast), {
  schema
}));
function Literal2(literal) {
  const out = make15(new Literal(literal), {
    literal,
    transform(to) {
      return out.pipe(decodeTo2(Literal2(to), {
        decode: transform(() => to),
        encode: transform(() => literal)
      }));
    }
  });
  return out;
}
var Never2 = /* @__PURE__ */ make15(never3);
var Unknown2 = /* @__PURE__ */ make15(unknown);
var Null2 = /* @__PURE__ */ make15(null_);
var String6 = /* @__PURE__ */ make15(string2);
var Number5 = /* @__PURE__ */ make15(number2);
var Boolean3 = /* @__PURE__ */ make15(boolean);
function makeStruct(ast, fields) {
  return make15(ast, {
    fields,
    mapFields(f, options) {
      const fields = f(this.fields);
      return makeStruct(struct(fields, options?.unsafePreserveChecks ? this.ast.checks : undefined), fields);
    }
  });
}
function Struct(fields) {
  return makeStruct(struct(fields, undefined), fields);
}
function Record(key, value) {
  return make15(record(key.ast, value.ast), {
    key,
    value
  });
}
var ArraySchema = /* @__PURE__ */ lambda((schema) => make15(new Arrays(false, [], [schema.ast]), {
  value: schema
}));
function makeUnion(ast, members) {
  return make15(ast, {
    members,
    mapMembers(f, options) {
      const members = f(this.members);
      return makeUnion(union(members, this.ast.options, options?.unsafePreserveChecks ? this.ast.checks : undefined), members);
    }
  });
}
function Union2(members, options) {
  return makeUnion(union(members, options, undefined), members);
}
function Literals(literals) {
  const members = literals.map(Literal2);
  return make15(union(members, undefined, undefined), {
    literals,
    members,
    mapMembers(f) {
      return Union2(f(this.members));
    },
    pick(literals) {
      return Literals(literals);
    },
    transform(to) {
      return Union2(members.map((member, index) => member.transform(to[index])));
    }
  });
}
var NullOr = /* @__PURE__ */ lambda((self) => Union2([self, Null2]));
function decodeTo2(to, transformation) {
  return (from) => {
    return make15(decodeTo(from.ast, to.ast, transformation ? makeTransformation(transformation) : passthrough3()), {
      from,
      to
    });
  };
}
function withConstructorDefault2(defaultValue) {
  return (schema) => make15(withConstructorDefault(schema.ast, defaultValue), {
    schema
  });
}
function tag(literal) {
  return Literal2(literal).pipe(withConstructorDefault2(succeed6(literal)));
}
function TaggedStruct(value, fields) {
  return Struct({
    _tag: tag(value),
    ...fields
  });
}
function toTaggedUnion(tag) {
  return (self) => {
    const cases = {};
    const discriminants = [];
    const discriminantKeys = new Set;
    const guards = {};
    const isAnyOf = (keys) => (value) => keys.includes(value[tag]);
    walk(self);
    return Object.assign(self, {
      tag,
      cases,
      discriminants,
      isAnyOf,
      guards,
      match,
      matchOrElse
    });
    function walk(schema) {
      const ast = schema.ast;
      if (isUnion(ast) && "members" in schema && globalThis.Array.isArray(schema.members) && schema.members.every(isSchema)) {
        return schema.members.forEach(walk);
      }
      const sentinels = collectSentinels(ast);
      if (sentinels.length > 0) {
        const literal = sentinels.find((s) => s.key === tag)?.literal;
        if (isPropertyKey(literal)) {
          const key = typeof literal === "number" ? globalThis.String(literal) : literal;
          if (discriminantKeys.has(key)) {
            throw new globalThis.Error(`Duplicate discriminant: ${globalThis.String(literal)}`);
          }
          discriminantKeys.add(key);
          discriminants.push(literal);
          assignProperty(cases, literal, schema);
          assignProperty(guards, literal, is(toType2(schema)));
          return;
        }
      }
      throw new globalThis.Error("No literal or unique symbol found");
    }
    function match() {
      if (arguments.length === 1) {
        const cases = arguments[0];
        return function(value) {
          const key = value[tag];
          const handler = Object.hasOwn(cases, key) ? cases[key] : undefined;
          return handler(value);
        };
      }
      const value = arguments[0];
      const cases = arguments[1];
      const key = value[tag];
      const handler = Object.hasOwn(cases, key) ? cases[key] : undefined;
      return handler(value);
    }
    function matchOrElse() {
      if (arguments.length === 2) {
        const cases = arguments[0];
        const orElse = arguments[1];
        return function(value) {
          const key = value[tag];
          const handler = Object.hasOwn(cases, key) ? cases[key] ?? orElse : orElse;
          return handler(value);
        };
      }
      const value = arguments[0];
      const cases = arguments[1];
      const orElse = arguments[2];
      const key = value[tag];
      const handler = Object.hasOwn(cases, key) ? cases[key] ?? orElse : orElse;
      return handler(value);
    }
  };
}
function TaggedUnion(casesByTag) {
  const cases = {};
  const members = [];
  for (const key of Object.keys(casesByTag)) {
    const member = TaggedStruct(key, casesByTag[key]);
    assignProperty(cases, key, member);
    members.push(member);
  }
  const union = Union2(members);
  const {
    tag,
    guards,
    isAnyOf,
    match,
    matchOrElse
  } = toTaggedUnion("_tag")(union);
  return make15(union.ast, {
    tag,
    cases,
    isAnyOf,
    guards,
    match,
    matchOrElse
  });
}
function instanceOf(constructor, annotations) {
  return declare((u) => u instanceof constructor, annotations);
}
function link() {
  return (encodeTo, transformation) => {
    return new Link(encodeTo.ast, makeTransformation(transformation));
  };
}
var makeFilter2 = makeFilter;
function isPattern2(regExp, annotations) {
  const source = regExp.source;
  const flags = regExp.flags;
  const canExport = /^[dg]*uy?$/.test(flags);
  return isPattern(regExp, {
    toJsonSchema: () => canExport ? {
      pattern: flags.endsWith("y") ? `^(?:${source})` : source
    } : [{}, true],
    ...annotations
  });
}
function isBase64(annotations) {
  const pattern = "^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$";
  const regExp = /^[0-9a-zA-Z+/]*={0,2}$/;
  return makeFilter2((s) => s.length % 4 === 0 && regExp.test(s), {
    expected: "a base64 encoded string",
    representation: {
      id: "effect/schema/isBase64",
      payload: null
    },
    toJsonSchema: () => ({
      pattern
    }),
    arbitraryConstraint: {
      patterns: [{
        source: pattern,
        flags: ""
      }]
    },
    ...annotations
  });
}
var Finite = /* @__PURE__ */ make15(finite);
function makeIsGreaterThan(options) {
  const gt = isGreaterThan(options.order);
  const formatter = options.formatter ?? format;
  return (exclusiveMinimum, annotations) => {
    return makeFilter2((input) => gt(input, exclusiveMinimum), {
      expected: `a value greater than ${formatter(exclusiveMinimum)}`,
      arbitraryConstraint: {
        order: options.order,
        minimum: exclusiveMinimum,
        exclusiveMinimum: true
      },
      ...options.annotate?.(exclusiveMinimum),
      ...annotations
    });
  };
}
function encodeNumberPayload(number) {
  if (!globalThis.Number.isFinite(number)) {
    throw new globalThis.RangeError(`Expected a finite number, got ${format(number)}`);
  }
  return number;
}
var isGreaterThan2 = /* @__PURE__ */ makeIsGreaterThan({
  order: Number2,
  annotate: (exclusiveMinimum) => ({
    representation: {
      id: "effect/schema/isGreaterThan",
      payload: {
        exclusiveMinimum: encodeNumberPayload(exclusiveMinimum)
      }
    },
    toJsonSchema: () => ({
      exclusiveMinimum
    })
  })
});
function isInt(annotations) {
  return makeFilter2((n) => globalThis.Number.isSafeInteger(n), {
    expected: "an integer",
    representation: {
      id: "effect/schema/isInt",
      payload: null
    },
    toJsonSchema: () => ({
      type: "integer",
      minimum: globalThis.Number.MIN_SAFE_INTEGER,
      maximum: globalThis.Number.MAX_SAFE_INTEGER
    }),
    arbitraryConstraint: {
      number: "integer"
    },
    ...annotations
  });
}
var Int = /* @__PURE__ */ Number5.check(/* @__PURE__ */ isInt());
function makeIsMinLength(minLength, minCodePoints, annotations) {
  return makeFilter2((input) => input.length >= minLength, {
    expected: `a value with a length of at least ${minLength}`,
    representation: {
      id: "effect/schema/isMinLength",
      payload: {
        minLength
      }
    },
    toJsonSchema: ({
      type
    }) => type === "string" ? minLength <= 1 ? {
      minLength: minCodePoints
    } : [{
      minLength: minCodePoints
    }, true] : type === "array" ? {
      minItems: minLength
    } : type === undefined ? [{
      minLength: minCodePoints,
      minItems: minLength
    }, true] : [{}, true],
    [STRUCTURAL_ANNOTATION_KEY]: true,
    arbitraryConstraint: {
      minLength
    },
    ...annotations
  });
}
function isNonEmpty(annotations) {
  return makeIsMinLength(1, 1, annotations);
}
var NonEmptyString = /* @__PURE__ */ String6.check(/* @__PURE__ */ isNonEmpty());
var getErrorOptionsKey = (options) => (options?.includeStack === true ? 1 : 0) | (options?.excludeCause === true ? 2 : 0);
var getErrorOptions = (key) => {
  switch (key) {
    case 0:
      return;
    case 1:
      return {
        includeStack: true
      };
    case 2:
      return {
        excludeCause: true
      };
    case 3:
      return {
        includeStack: true,
        excludeCause: true
      };
  }
};
var defectSchemaCache = [];
function Defect(options) {
  const key = getErrorOptionsKey(options);
  const cached = defectSchemaCache[key];
  if (cached !== undefined) {
    return cached;
  }
  const schema = Json2.pipe(decodeTo2(Unknown2, defectFromJson(getErrorOptions(key))));
  defectSchemaCache[key] = schema;
  return schema;
}
var RegExp2 = /* @__PURE__ */ instanceOf(globalThis.RegExp, {
  representation: {
    id: "effect/schema/RegExp",
    payload: null
  },
  expected: "RegExp",
  toCodecJson: () => link()(Struct({
    source: String6,
    flags: String6
  }), transformEffect2({
    decode: (e, options) => try_3({
      try: () => new globalThis.RegExp(e.source, e.flags),
      catch: () => new InvalidValue({
        expected: "valid RegExp source and flags"
      }, e, options)
    }),
    encode: (regExp) => succeed6({
      source: regExp.source,
      flags: regExp.flags
    })
  }))
});
var URLString = /* @__PURE__ */ String6.annotate({
  expected: "a string that will be decoded as a URL"
});
var URL2 = /* @__PURE__ */ instanceOf(globalThis.URL, {
  representation: {
    id: "effect/schema/URL",
    payload: null
  },
  expected: "URL",
  toCodecJson: () => link()(URLString, urlFromString)
});
var JsonString = /* @__PURE__ */ String6.annotate({
  expected: "a string that will be decoded as JSON"
});
function fromJsonString2(schema, options) {
  return JsonString.pipe(decodeTo2(schema, fromJsonString(options)));
}
var File = /* @__PURE__ */ instanceOf(globalThis.File, {
  representation: {
    id: "effect/schema/File",
    payload: null
  },
  expected: "File",
  toCodecJson: () => link()(Struct({
    data: String6.check(isBase64()),
    type: String6,
    name: String6,
    lastModified: Int
  }), transformEffect2({
    decode: (e, options) => match2(decode(e.data), {
      onFailure: () => fail7(new InvalidValue({
        expected: "a valid Base64 string"
      }, e.data, options)),
      onSuccess: (bytes) => {
        const buffer = new globalThis.Uint8Array(bytes);
        return succeed6(new globalThis.File([buffer], e.name, {
          type: e.type,
          lastModified: e.lastModified
        }));
      }
    }),
    encode: (file, options) => tryPromise2({
      try: async () => {
        const bytes = new globalThis.Uint8Array(await file.arrayBuffer());
        return {
          data: encode(bytes),
          type: file.type,
          name: file.name,
          lastModified: file.lastModified
        };
      },
      catch: () => new InvalidValue({
        expected: "a readable File"
      }, file, options)
    })
  }))
});
var URLSearchParams2 = /* @__PURE__ */ instanceOf(globalThis.URLSearchParams, {
  representation: {
    id: "effect/schema/URLSearchParams",
    payload: null
  },
  expected: "URLSearchParams",
  toCodecJson: () => link()(String6.annotate({
    expected: "a query string that will be decoded as URLSearchParams"
  }), transform2({
    decode: (e) => new globalThis.URLSearchParams(e),
    encode: (params) => params.toString()
  }))
});
var Base64String = /* @__PURE__ */ String6.annotate({
  expected: "a base64 encoded string that will be decoded as Uint8Array",
  format: "byte",
  contentEncoding: "base64"
});
var Uint8Array2 = /* @__PURE__ */ instanceOf(globalThis.Uint8Array, {
  representation: {
    id: "effect/schema/Uint8Array",
    payload: null
  },
  expected: "Uint8Array",
  toCodecJson: () => link()(Base64String, uint8ArrayFromBase64String)
});
var arbitraryMinimumDateTimestamp = -8640000000000000;
var arbitraryMaximumDateTimestamp = 8640000000000000;
var arbitraryMinimumZonedDateTimeTimestamp = arbitraryMinimumDateTimestamp + 14 * 60 * 60 * 1000;
var arbitraryMaximumZonedDateTimeTimestamp = arbitraryMaximumDateTimestamp - 14 * 60 * 60 * 1000;
var arbitraryMinimumTimeZoneOffset = -12 * 60 * 60 * 1000;
var arbitraryMaximumTimeZoneOffset = 14 * 60 * 60 * 1000;
function Redacted(value, options) {
  const label = typeof options?.label === "string" ? options.label : undefined;
  const disallowJsonEncode = options?.disallowJsonEncode === true;
  const normalizedOptions = label !== undefined ? disallowJsonEncode ? {
    label,
    disallowJsonEncode: true
  } : {
    label
  } : disallowJsonEncode ? {
    disallowJsonEncode: true
  } : undefined;
  const decodeLabel = label !== undefined ? decodeUnknownEffect(Literal2(label)) : undefined;
  const schema = declareConstructor()([value], ([value]) => (input, ast, poptions) => {
    if (isRedacted(input)) {
      const label = decodeLabel !== undefined ? mapErrorEager2(decodeLabel(input.label, poptions), (issue) => new Pointer(["label"], issue)) : void_3;
      return flatMapEager2(label, () => mapBothEager2(decodeUnknownEffect(value)(value2(input), poptions), {
        onSuccess: (value) => make10(value, {
          label: input.label
        }),
        onFailure: () => {
          return new Composite(ast, [new Pointer(["value"], new InvalidValue(undefined, input, poptions))], input, poptions);
        }
      }));
    }
    return fail7(new InvalidType(ast, input, poptions));
  }, {
    representation: {
      id: "effect/schema/Redacted",
      payload: normalizedOptions ?? null
    },
    expected: "Redacted",
    toCodecJson: ([value]) => link()(value, {
      decode: transform((e) => make10(e, {
        label
      })),
      encode: disallowJsonEncode ? forbidden((oe) => "Cannot serialize Redacted" + (isSome2(oe) && typeof oe.value.label === "string" ? ` with label: "${oe.value.label}"` : "")) : transform(value2)
    }),
    toEquivalence: ([value]) => makeEquivalence4(value)
  });
  return make15(schema.ast, {
    value
  });
}
var immerable = /* @__PURE__ */ globalThis.Symbol.for("immer-draftable");
var payloadToken = {};
function makeClass(Inherited, identifier, struct2, annotations, proto) {
  const getClassSchema = getClassSchemaFactory(struct2, identifier, annotations);
  const ClassTypeId = getClassTypeId(identifier);
  const out = class extends Inherited {
    constructor(...[input, options]) {
      const internalOptions = options;
      const payload = internalOptions?.["~payload"];
      const value = payload?.token === payloadToken ? payload.value : struct2.make(input ?? {}, options);
      super(value, {
        ...options,
        disableChecks: true,
        "~payload": {
          token: payloadToken,
          value
        }
      });
    }
    static [TypeId18] = TypeId18;
    get [ClassTypeId]() {
      return ClassTypeId;
    }
    static [immerable] = true;
    static identifier = identifier;
    static fields = struct2.fields;
    static get ast() {
      return getClassSchema(this).ast;
    }
    static pipe() {
      return pipeArguments(this, arguments);
    }
    static rebuild(ast) {
      return getClassSchema(this).rebuild(ast);
    }
    static make(input, options) {
      return makeClassSync(toType(getClassSchema(this).ast), input ?? {}, options, (fields) => makeClassTrusted(this, fields));
    }
    static makeOption(input, options) {
      return makeOption(getClassSchema(this))(input ?? {}, options);
    }
    static makeEffect(input, options) {
      return getClassSchema(this).makeEffect(input ?? {}, options);
    }
    static annotate(annotations) {
      return this.rebuild(annotate(this.ast, annotations));
    }
    static annotateKey(annotations) {
      return this.rebuild(annotateKey(this.ast, annotations));
    }
    static check(...checks) {
      return this.rebuild(appendChecks(this.ast, checks));
    }
    static extend(identifier2) {
      return (schema, annotations) => {
        const extension = isStruct(schema) ? schema : Struct(schema);
        const fields = {
          ...struct2.fields,
          ...extension.fields
        };
        const ast = struct(fields, struct2.ast.checks, {
          identifier: identifier2
        });
        return makeClass(this, identifier2, makeStruct(appendChecks(ast, extension.ast.checks), fields), annotations, proto);
      };
    }
    static mapFields(f, options) {
      return struct2.mapFields(f, options);
    }
  };
  if (proto !== undefined) {
    Object.assign(out.prototype, proto(identifier));
  }
  return out;
}
function makeClassTrusted(self, fields) {
  return new self(fields, {
    "~payload": {
      token: payloadToken,
      value: fields
    }
  });
}
function getClassTransformation(self) {
  return new Transformation(transform((input) => makeClassTrusted(self, input)), passthrough2());
}
function getClassTypeId(identifier) {
  return `~effect/Schema/Class/${identifier}`;
}
function getClassSchemaFactory(from, identifier, annotations) {
  let memo;
  return (self) => {
    if (memo !== undefined) {
      return memo;
    }
    const ClassTypeId = getClassTypeId(identifier);
    const isClassValue = (input) => input instanceof self || hasProperty2(input, ClassTypeId);
    const transformation = getClassTransformation(self);
    const to = make15(new Declaration([from.ast], () => (input, ast, options) => {
      return isClassValue(input) ? succeed6(input) : fail7(new InvalidType(ast, input, options));
    }, {
      identifier,
      [CONSTRUCTOR_ANNOTATION_KEY]: ([from]) => ({
        isConstructed: isClassValue,
        link: new Link(from, transformation)
      }),
      toCodec: ([from]) => new Link(from.ast, transformation),
      toEquivalence: ([from]) => from,
      toFormatter: ([from]) => (t) => `${self.identifier}(${from(t)})`,
      [SENTINELS_ANNOTATION_KEY]: collectSentinels(from.ast),
      ...annotations
    }));
    return memo = decodeTo2(to, transformation)(from);
  };
}
function isStruct(schema) {
  return isSchema(schema);
}
var Error4 = (identifier) => (schema, annotations) => {
  const struct = isStruct(schema) ? schema : Struct(schema);
  const self = makeClass(Error2, identifier, struct, annotations, (identifier) => ({
    name: identifier
  }));
  return self;
};
var TaggedError3 = (identifier) => {
  return (tagValue, schema, annotations) => {
    const struct = isStruct(schema) ? schema.mapFields((fields) => ({
      _tag: tag(tagValue),
      ...fields
    }), {
      unsafePreserveChecks: true
    }) : TaggedStruct(tagValue, schema);
    return Error4(identifier ?? tagValue)(struct, annotations);
  };
};
var toCodecStringTree2 = toCodecStringTree;
var Json2 = /* @__PURE__ */ make15(Json);
// node_modules/effect/dist/Brand.js
function nominal() {
  return Object.assign((input) => input, {
    option: (input) => some2(input),
    result: (input) => succeed2(input),
    is: (_) => true
  });
}
// node_modules/effect/dist/Latch.js
var makeUnsafe5 = makeLatchUnsafe;
var make16 = makeLatch;

// node_modules/effect/dist/MutableRef.js
var TypeId19 = "~effect/MutableRef";
var MutableRefProto = {
  [TypeId19]: TypeId19,
  ...PipeInspectableProto,
  toJSON() {
    return {
      _id: "MutableRef",
      current: toJson(this.current)
    };
  }
};
var make17 = (value) => {
  const ref = Object.create(MutableRefProto);
  ref.current = value;
  return ref;
};

// node_modules/effect/dist/Channel.js
var TypeId20 = "~effect/Channel";
var isChannel = (u) => hasProperty2(u, TypeId20);
var ChannelProto = {
  [TypeId20]: {
    _Env: identity,
    _InErr: identity,
    _InElem: identity,
    _OutErr: identity,
    _OutElem: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var fromTransform = (transform) => {
  const self = Object.create(ChannelProto);
  self.transform = (upstream, scope) => catchCause2(transform(upstream, scope), (cause) => succeed6(failCause4(cause)));
  return self;
};
var transformPull = (self, f) => fromTransform((upstream, scope) => flatMap3(toTransform(self)(upstream, scope), (pull) => f(pull, scope)));
var fromPull = (effect) => fromTransform((_, __) => effect);
var fromTransformBracket = (f) => fromTransform(fnUntraced2(function* (upstream, scope) {
  const closableScope = forkUnsafe2(scope);
  const onCause = (cause) => close(closableScope, doneExitFromCause(cause));
  const pull = yield* onError2(f(upstream, scope, closableScope), onCause);
  return onError2(pull, onCause);
}));
var toTransform = (channel) => channel.transform;
var DefaultChunkSize = 4096;
var asyncQueue = (scope, f, options) => make7({
  capacity: options?.bufferSize,
  strategy: options?.strategy
}).pipe(tap2((queue) => addFinalizer2(scope, shutdown(queue))), tap2((queue) => provide(f(queue), scope).pipe(catchCause2((cause) => failCause5(queue, cause)), forkIn2(scope, {
  startImmediately: true
}))));
var callbackArray = (f, options) => fromTransform((_, scope) => map6(asyncQueue(scope, f, options), takeAll2));
var suspend3 = (evaluate) => fromTransform((upstream, scope) => suspend2(() => toTransform(evaluate())(upstream, scope)));
var fromIterator = (iterator) => fromPull(sync3(() => {
  const iter = iterator();
  return suspend2(() => {
    const state = iter.next();
    return state.done ? done2(state.value) : succeed6(state.value);
  });
}));
var succeed8 = (value) => fromEffect(succeed6(value));
var empty6 = /* @__PURE__ */ fromPull(/* @__PURE__ */ succeed6(/* @__PURE__ */ done2()));
var fail9 = (error) => fromPull(succeed6(fail7(error)));
var failCause6 = (cause) => fromPull(failCause4(cause));
var die4 = (defect) => failCause6(die2(defect));
var fromEffect = (effect) => fromPull(sync3(() => {
  let done = false;
  return suspend2(() => {
    if (done)
      return done2();
    done = true;
    return effect;
  });
}));
var fromEffectDrain = (effect) => fromPull(flatMap3(effect, () => done2()));
var fromReadableStream = (options) => fromTransform((_, scope) => readableStreamToPullUnsafe({
  scope,
  readable: options.evaluate(),
  onError: options.onError,
  releaseLockOnEnd: options.releaseLockOnEnd
}));
var readableStreamToPullUnsafe = (options) => {
  const reader = options.readable.getReader();
  const exit = options.exit ?? make17(undefined);
  const pull = suspend2(() => {
    if (exit.current)
      return exit.current;
    return matchCauseEffect2(tryPromise2({
      try: () => reader.read(),
      catch: options.onError
    }), {
      onFailure: (cause) => exit.current ?? failCause4(cause),
      onSuccess: ({
        done,
        value
      }) => {
        if (exit.current)
          return exit.current;
        return done ? done2() : succeed6(of(value));
      }
    });
  });
  return as2(addFinalizer2(options.scope, options.releaseLockOnEnd ? sync3(() => reader.releaseLock()) : promise2(() => reader.cancel().catch((error) => reader.closed.then(() => Promise.reject(error), constVoid))).pipe(ensuring2(sync3(() => reader.releaseLock())))), pull);
};
var map8 = /* @__PURE__ */ dual(2, (self, f) => transformPull(self, (pull) => sync3(() => {
  let i = 0;
  return map6(pull, (o) => f(o, i++));
})));
var mapDone = /* @__PURE__ */ dual(2, (self, f) => mapDoneEffect(self, (o) => succeed6(f(o))));
var mapDoneEffect = /* @__PURE__ */ dual(2, (self, f) => transformPull(self, (pull) => succeed6(catchDone(pull, (done) => flatMap3(f(done), done2)))));
var concurrencyIsSequential = (concurrency) => concurrency === undefined || concurrency !== "unbounded" && concurrency <= 1;
var flatMap4 = /* @__PURE__ */ dual((args) => isChannel(args[0]), (self, f, options) => concurrencyIsSequential(options?.concurrency) ? flatMapSequential(self, f) : flatMapConcurrent(self, f, options));
var flatMapSequential = (self, f) => fromTransform((upstream, scope) => map6(toTransform(self)(upstream, scope), (pull) => {
  let childPull;
  let childScope;
  const makePull = flatMap3(pull, (value) => {
    childScope ??= forkUnsafe2(scope);
    return flatMapEager2(toTransform(f(value))(upstream, childScope), (pull) => {
      childPull = catchHalt(pull);
      return childPull;
    });
  });
  const catchHalt = catchDone((_) => {
    childPull = undefined;
    if (childScope.state._tag === "Empty") {
      return makePull;
    }
    const close2 = close(childScope, void_2);
    childScope = undefined;
    return flatMap3(close2, () => makePull);
  });
  return suspend2(() => childPull ?? makePull);
}));
var flatMapConcurrent = (self, f, options) => self.pipe(map8(f), mergeAll3(options));
var flatten5 = (channels) => flatMap4(channels, identity);
var flattenArray = (self) => transformPull(self, (pull) => {
  let array;
  let index = 0;
  const pump = suspend2(function loop() {
    if (array === undefined) {
      return flatMap3(pull, (array_) => {
        switch (array_.length) {
          case 0:
            return loop();
          case 1:
            return succeed6(array_[0]);
          default: {
            array = array_;
            return succeed6(array_[index++]);
          }
        }
      });
    }
    const next = array[index++];
    if (index >= array.length) {
      array = undefined;
      index = 0;
    }
    return succeed6(next);
  });
  return succeed6(pump);
});
var drain = (self) => transformPull(self, (pull) => succeed6(forever3(pull, {
  disableYield: true
})));
var filterArray = /* @__PURE__ */ dual(2, (self, predicate) => transformPull(self, (pull) => succeed6(flatMap3(pull, function loop(arr) {
  const passes = [];
  for (let i = 0;i < arr.length; i++) {
    if (predicate(arr[i])) {
      passes.push(arr[i]);
    }
  }
  return isReadonlyArrayNonEmpty(passes) ? succeed6(passes) : flatMap3(pull, loop);
}))));
var mapAccum = /* @__PURE__ */ dual((args) => isChannel(args[0]), (self, initial, f, options) => fromTransform((upstream, scope) => map6(toTransform(self)(upstream, scope), (pull) => {
  let state = initial();
  let current;
  let index = 0;
  let cause;
  const pullNext = matchCauseEffect2(pull, {
    onFailure(cause_) {
      cause = cause_;
      const b = options?.onHalt && options.onHalt(state);
      return b && b.length > 0 ? succeed6([state, b]) : failCause4(cause_);
    },
    onSuccess(a) {
      const b = f(state, a);
      return isArray(b) ? succeed6(b) : b;
    }
  });
  const pump = suspend2(function loop() {
    if (current === undefined) {
      if (cause)
        return failCause4(cause);
      return flatMap3(pullNext, ([newState, values]) => {
        state = newState;
        if (values.length === 0) {
          return loop();
        } else if (values.length === 1) {
          return succeed6(values[0]);
        }
        current = values;
        return loop();
      });
    }
    const next = current[index++];
    if (index >= current.length) {
      current = undefined;
      index = 0;
    }
    return succeed6(next);
  });
  return pump;
})));
var tapError3 = /* @__PURE__ */ dual(2, (self, f) => transformPull(self, (pull) => succeed6(tapError2(pull, (err) => isDone2(err) ? void_3 : asVoid2(f(err))))));
var mapError4 = /* @__PURE__ */ dual(2, (self, f) => transformPull(self, (pull) => succeed6(mapError3(pull, (err) => isDone2(err) ? err : f(err)))));
var mergeAll3 = /* @__PURE__ */ dual(2, (channels, {
  bufferSize = 16,
  concurrency,
  switch: switch_ = false
}) => fromTransformBracket(fnUntraced2(function* (upstream, scope, forkedScope) {
  const concurrencyN = concurrency === "unbounded" ? Number.MAX_SAFE_INTEGER : Math.max(1, concurrency);
  const semaphore = switch_ ? undefined : makeUnsafe4(concurrencyN);
  const doneLatch = yield* make16(true);
  const fibers = new Map;
  const queue = yield* bounded(bufferSize);
  yield* addFinalizer2(forkedScope, shutdown(queue));
  const pull = yield* toTransform(channels)(upstream, scope);
  yield* gen2(function* () {
    while (true) {
      let pullFiber;
      if (semaphore) {
        if (fibers.size < concurrencyN) {
          yield* semaphore.take(1);
        } else {
          pullFiber = yield* forkChild2(pull);
          yield* raceFirst2(semaphore.take(1), andThen2(join(pullFiber), never2));
        }
      }
      const channel = pullFiber === undefined ? yield* pull : yield* join(pullFiber);
      const childScope = forkUnsafe2(forkedScope);
      const childPull = yield* toTransform(channel)(upstream, childScope);
      while (fibers.size >= concurrencyN) {
        const [fiber, fiberScope] = headUnsafe(fibers);
        fibers.delete(fiber);
        if (fibers.size === 0)
          yield* doneLatch.open;
        yield* interrupt4(fiber);
        yield* ignoreCause2(close(fiberScope, interrupt2()));
      }
      const fiber = yield* childPull.pipe(tap2(() => yieldNow2), flatMap3((value) => offer(queue, value)), forever3({
        disableYield: true
      }), onError2(fnUntraced2(function* (cause) {
        const exit = doneExitFromCause(cause);
        const closeExit = yield* exit2(close(childScope, exit));
        if (!fibers.has(fiber))
          return;
        const failure = asVoidAll([exit, closeExit]);
        if (isFailure3(failure))
          yield* failCause5(queue, failure.cause);
        fibers.delete(fiber);
        if (semaphore)
          yield* semaphore.release(1);
        if (fibers.size === 0)
          yield* doneLatch.open;
      })), forkChild2);
      doneLatch.closeUnsafe();
      fibers.set(fiber, childScope);
    }
  }).pipe(catchCause2((cause) => {
    const halt = filterDone(cause);
    if (isSuccess2(halt)) {
      return doneLatch.whenOpen(failCause5(queue, cause));
    }
    return failCause5(queue, cause);
  }), forkIn2(forkedScope));
  return take2(queue);
})));
var merge3 = /* @__PURE__ */ dual((args) => isChannel(args[0]) && isChannel(args[1]), (left, right, options) => fromTransformBracket(fnUntraced2(function* (upstream, _scope, forkedScope) {
  const strategy = options?.haltStrategy ?? "both";
  const queue = yield* bounded(0);
  yield* addFinalizer2(forkedScope, shutdown(queue));
  let done = 0;
  function onExit(side, cause) {
    done++;
    if (!isDoneCause(cause)) {
      return failCause5(queue, cause);
    }
    switch (strategy) {
      case "both": {
        return done === 2 ? failCause5(queue, cause) : void_3;
      }
      case "left":
      case "right": {
        return side === strategy ? failCause5(queue, cause) : void_3;
      }
      case "either": {
        return failCause5(queue, cause);
      }
    }
  }
  const runSide = (side, channel, scope) => toTransform(channel)(upstream, scope).pipe(flatMap3((pull) => pull.pipe(flatMap3((value) => offer(queue, value)), forever3)), onError2((cause) => onExitPrimitive2(doneExitFromCause(cause), (exit) => close(scope, exit)).pipe(matchCauseEffect2({
    onFailure: (cause) => onExit(side, cause),
    onSuccess: () => onExit(side, cause)
  }))), forkIn2(forkedScope, {
    startImmediately: true
  }));
  yield* runSide("left", left, forkUnsafe2(forkedScope));
  yield* runSide("right", right, forkUnsafe2(forkedScope));
  return take2(queue);
})));
var mergeEffect = /* @__PURE__ */ dual(2, (self, effect) => merge3(self, fromEffectDrain(effect), {
  haltStrategy: "left"
}));
var splitLines = () => fromTransform((upstream, _scope) => sync3(() => {
  let stringBuilder = "";
  let midCRLF = false;
  let done = none2();
  function splitLinesArray(chunk) {
    const chunkBuilder = [];
    function pushLine(segment) {
      if (stringBuilder.length === 0) {
        chunkBuilder.push(segment);
      } else {
        chunkBuilder.push(stringBuilder + segment);
        stringBuilder = "";
      }
    }
    for (let i = 0;i < chunk.length; i++) {
      const str = chunk[i];
      if (str.length !== 0) {
        let from = 0;
        let indexOfCR = str.indexOf("\r");
        let indexOfLF = str.indexOf(`
`);
        if (midCRLF) {
          if (indexOfLF === 0) {
            from = 1;
            indexOfLF = str.indexOf(`
`, from);
          }
          midCRLF = false;
        }
        while (indexOfCR !== -1 || indexOfLF !== -1) {
          if (indexOfCR === -1 || indexOfLF !== -1 && indexOfLF < indexOfCR) {
            pushLine(str.substring(from, indexOfLF));
            from = indexOfLF + 1;
            indexOfLF = str.indexOf(`
`, from);
          } else {
            pushLine(str.substring(from, indexOfCR));
            if (str.length === indexOfCR + 1) {
              midCRLF = true;
              from = str.length;
              indexOfCR = -1;
            } else {
              from = indexOfCR + (indexOfLF === indexOfCR + 1 ? 2 : 1);
              indexOfCR = str.indexOf("\r", from);
              indexOfLF = str.indexOf(`
`, from);
            }
          }
        }
        stringBuilder = stringBuilder + str.substring(from);
      }
    }
    return isReadonlyArrayNonEmpty(chunkBuilder) ? chunkBuilder : null;
  }
  const pullOrFlush = suspend2(() => {
    if (done._tag === "Some") {
      return done2(done.value);
    }
    return matchEffect2(upstream, {
      onSuccess: loop,
      onFailure: failCause4,
      onDone: (leftover) => {
        done = some2(leftover);
        if (stringBuilder.length > 0) {
          const last = stringBuilder;
          stringBuilder = "";
          midCRLF = false;
          return succeed6([last]);
        }
        return done2(leftover);
      }
    });
  });
  function loop(chunk) {
    const lines = splitLinesArray(chunk);
    return lines !== null ? succeed6(lines) : pullOrFlush;
  }
  return pullOrFlush;
}));
var decodeText = (encoding, options) => fromTransform((upstream, _scope) => sync3(() => {
  const decoder = new TextDecoder(encoding, options);
  const streamOptions = {
    stream: true
  };
  let pull = upstream.pipe(map6(map2((bytes) => decoder.decode(bytes, streamOptions))), catchDone((leftover) => {
    pull = done2(leftover);
    const last = decoder.decode();
    return last.length > 0 ? succeed6(of(last)) : pull;
  }));
  return suspend2(() => pull);
}));
var pipeTo = /* @__PURE__ */ dual(2, (self, that) => fromTransform((upstream, scope) => flatMap3(toTransform(self)(upstream, scope), (upstream) => toTransform(that)(upstream, scope))));
var isUpstreamFailure = (reason) => reason._tag === "Die" && isDone2(reason.defect) && isCause2(reason.defect.value);
var hasUpstreamFailure = (cause) => cause.reasons.some(isUpstreamFailure);
var upstreamFailureToDefect = (pull) => catchCause2(pull, (cause) => isDoneCause(cause) ? failCause4(cause) : die3(Done2(cause)));
var unwrapUpstreamFailure = (cause) => hasUpstreamFailure(cause) ? fromReasons(cause.reasons.flatMap((reason) => isUpstreamFailure(reason) ? reason.defect.value.reasons : [reason])) : cause;
var restoreUpstreamFailure = (effect) => catchCause2(effect, (cause) => failCause4(unwrapUpstreamFailure(cause)));
var unwrap2 = (channel) => fromTransform((upstream, scope) => {
  let pull;
  return succeed6(suspend2(() => {
    if (pull)
      return pull;
    return channel.pipe(provide(scope), flatMap3((channel) => toTransform(channel)(upstream, scope)), flatMap3((pull_) => pull = pull_));
  }));
});
var interruptWhen = /* @__PURE__ */ dual(2, (self, effect) => merge3(self, fromPull(succeed6(flatMap3(effect, done2))), {
  haltStrategy: "either"
}));
var onExit3 = /* @__PURE__ */ dual(2, (self, finalizer) => fromTransformBracket((upstream, scope, forkedScope) => addFinalizerExit(forkedScope, finalizer).pipe(andThen2(toTransform(self)(upstream, scope)))));
var ensuring3 = /* @__PURE__ */ dual(2, (self, finalizer) => onExit3(self, (_) => finalizer));
var runWith = (self, f, onHalt) => suspend2(() => {
  const scope = makeUnsafe3();
  const makePull = toTransform(self)(done2(), scope);
  return catchDone(flatMap3(makePull, f), onHalt ? onHalt : succeed6).pipe(onExit2((exit) => close(scope, exit)));
});
var runDrain = (self) => runWith(self, (pull) => forever3(pull, {
  disableYield: true
}));
var runForEach = /* @__PURE__ */ dual(2, (self, f) => runWith(self, (pull) => forever3(flatMap3(pull, f), {
  disableYield: true
})));
var mkUint8Array = (self) => map6(runFold(self, () => ({
  bytes: 0,
  arrays: []
}), (acc, chunk) => {
  for (let i = 0;i < chunk.length; i++) {
    acc.bytes += chunk[i].length;
    acc.arrays.push(chunk[i]);
  }
  return acc;
}), ({
  arrays,
  bytes
}) => {
  const result = new Uint8Array(bytes);
  let offset = 0;
  for (let i = 0;i < arrays.length; i++) {
    const array = arrays[i];
    result.set(array, offset);
    offset += array.length;
  }
  return result;
});
var runFold = /* @__PURE__ */ dual(3, (self, initial, f) => suspend2(() => {
  let state = initial();
  return runWith(self, (pull) => whileLoop2({
    while: constTrue,
    body: () => pull,
    step: (value) => {
      state = f(state, value);
    }
  }), () => succeed6(state));
}));
var toPullScoped = (self, scope) => toTransform(self)(done2(), scope);
// node_modules/effect/dist/internal/pathFilter.js
var TypeId21 = "~effect/PathFilter";
var isFilter = (u) => hasProperty2(u, TypeId21);
var splitScope = (scope) => {
  if (scope === "") {
    return [];
  }
  const segments = scope.split("/");
  for (const segment of segments) {
    if (segment === "" || segment === "." || segment === "..") {
      throw new Error(`PathFilter scope must not contain empty, "." or ".." segments: ${scope}`);
    }
  }
  return segments;
};
var incrementals = /* @__PURE__ */ new WeakMap;
var register = (matcher, incremental) => {
  incrementals.set(matcher, incremental);
  return matcher;
};
var fromMatcher = (matcher, directory = true) => ({
  initial: "",
  step: (path, name) => path === "" ? name : `${path}/${name}`,
  accepts: (path, isDirectory) => matcher.match(path, isDirectory),
  matchesBelow: (path) => matcher.matchesBelow === undefined || matcher.matchesBelow(path),
  directory
});

class Pending {
  depth;
  constructor(depth) {
    this.depth = depth;
  }
}
var outside = /* @__PURE__ */ new Pending(-1);
var linkBaseline = -2;
var compileRule = (rule) => {
  const pending = [];
  for (let depth = 0;depth <= rule.scope.length; depth++) {
    pending.push(new Pending(depth));
  }
  return {
    include: rule._tag === "Include",
    inherit: rule.subtree === "inherit",
    barrier: rule.subtree === "barrier",
    directoryOnly: rule.directoryOnly,
    scope: rule.scope,
    incremental: incrementals.get(rule.matcher) ?? fromMatcher(rule.matcher),
    pending
  };
};
var advance = (rule, state, name, explicit) => {
  const step = explicit ? rule.incremental.stepExplicit : rule.incremental.step;
  if (!(state instanceof Pending)) {
    return step === undefined ? outside : step(state, name);
  }
  if (state === outside) {
    return outside;
  }
  if (state.depth < rule.scope.length) {
    return rule.scope[state.depth] === name ? rule.pending[state.depth + 1] : outside;
  }
  return step === undefined ? outside : step(rule.incremental.initial, name);
};
var accepted = (rule, state, directory) => !(state instanceof Pending) && (directory || !rule.directoryOnly) && rule.incremental.accepts(state, directory);
var reachable = (rule, state) => {
  if (!(state instanceof Pending)) {
    return rule.incremental.matchesBelow(state);
  }
  if (state === outside) {
    return false;
  }
  return state.depth < rule.scope.length || rule.incremental.matchesBelow(rule.incremental.initial);
};
var literals = (rule, state) => {
  if (state instanceof Pending && state.depth < rule.scope.length) {
    return [rule.scope[state.depth]];
  }
  return rule.incremental.literals?.(state instanceof Pending ? rule.incremental.initial : state);
};
var isUnlisted = (name) => name === "." || name === "..";
var prunedBelow = {
  prune: true,
  reached: false,
  candidates: []
};
var make18 = (rules, defaultExcluded) => {
  const compiled = rules.map(compileRule);
  const excluded = (decision) => decision >= 0 ? !compiled[decision].include : decision === linkBaseline || defaultExcluded;
  const below = (states, inherited) => {
    if (!excluded(inherited)) {
      return {
        prune: false,
        reached: inherited >= 0,
        candidates: undefined
      };
    }
    let reached = false;
    let candidates = [];
    for (let i = Math.max(inherited + 1, 0);i < compiled.length; i++) {
      const rule = compiled[i];
      if (!rule.include || !reachable(rule, states[i])) {
        continue;
      }
      reached = true;
      const names = candidates && literals(rule, states[i]);
      candidates = names && candidates.concat(names.filter((name) => !isUnlisted(name)));
    }
    return {
      prune: !reached,
      reached,
      candidates: reached ? candidates : []
    };
  };
  const step = (state, name, directory, link) => {
    if (state.barrier !== -1) {
      return {
        state,
        decision: state.barrier,
        excluded: true,
        ...prunedBelow
      };
    }
    const next = new Array(compiled.length);
    let decision = state.inherited;
    let inherited = state.inherited;
    for (let i = 0;i < compiled.length; i++) {
      const rule = compiled[i];
      const value = advance(rule, state.rules[i], name, false);
      next[i] = value;
      if (accepted(rule, value, directory)) {
        if (rule.inherit && i > inherited && rule.include === excluded(decision)) {
          inherited = i;
        }
        if (i > decision) {
          decision = i;
        }
      }
    }
    const rule = compiled[decision];
    const isExcluded = excluded(decision);
    if (isExcluded && rule?.barrier) {
      return {
        state: {
          rules: next,
          inherited,
          barrier: decision
        },
        decision,
        excluded: true,
        ...prunedBelow
      };
    }
    let children = next;
    if (link) {
      children = compiled.map((rule, i) => rule.include ? advance(rule, state.rules[i], name, true) : next[i]);
      if (inherited >= 0 && compiled[inherited].include && !(inherited !== state.inherited && accepted(compiled[inherited], children[inherited], directory))) {
        inherited = linkBaseline;
      }
    }
    return {
      state: {
        rules: children,
        inherited,
        barrier: -1
      },
      decision,
      excluded: isExcluded,
      ...below(children, inherited)
    };
  };
  const initial = {
    rules: compiled.map((rule) => rule.pending[0]),
    inherited: -1,
    barrier: -1
  };
  return {
    initial,
    root: below(initial.rules, -1),
    needsDirectory: compiled.some((rule) => rule.directoryOnly || rule.incremental.directory),
    step,
    excluded
  };
};
var evaluators = /* @__PURE__ */ new WeakMap;
var evaluator = (filter) => {
  let evaluator = evaluators.get(filter);
  if (evaluator === undefined) {
    evaluator = make18(filter.rules, filter.default === "exclude");
    evaluators.set(filter, evaluator);
  }
  return evaluator;
};
var leaves = (filter) => [filter, ...filter.restrictions];
var evaluate2 = (evaluator, segments, directory) => {
  let state = evaluator.initial;
  let decision = -1;
  for (let i = 0;i < segments.length; i++) {
    const visit = evaluator.step(state, segments[i], i < segments.length - 1 || directory, false);
    decision = visit.decision;
    if (visit.state.barrier !== -1) {
      return decision;
    }
    state = visit.state;
  }
  return decision;
};

// node_modules/effect/dist/internal/glob.js
var maxExpansions = 1e4;
var maxExpandedLength = 2 ** 22;
var maxBraceDepth = 64;
var compile2 = (patterns, dot) => {
  const nodes = [];
  const starts = new Set;
  for (const pattern of patterns) {
    for (const expanded of expandBraces(pattern)) {
      const start = nodes.length;
      if (compilePattern(expanded, nodes)) {
        starts.add(start);
      }
    }
  }
  return fromNodes(nodes, starts, dot);
};
var fromNodes = (nodes, starts, dot) => {
  const initial = closure(nodes, starts);
  return {
    nodes,
    initial,
    dot,
    masks: nodes.length <= 32 ? compileMasks(nodes, initial) : undefined
  };
};
var compileMasks = (nodes, initial) => {
  let start = 0;
  for (const state of initial) {
    start |= 1 << state;
  }
  let globstar = 0;
  let end = 0;
  let endFile = 0;
  for (let i = 0;i < nodes.length; i++) {
    const node = nodes[i];
    const bit = 1 << i;
    if (node._tag === "Globstar") {
      globstar |= bit;
    } else if (node._tag === "End") {
      end |= bit;
      if (!node.directoryOnly) {
        endFile |= bit;
      }
    }
  }
  return {
    initial: start,
    globstar,
    end,
    endFile
  };
};
var isUnc = (path) => path.startsWith("//") && path[2] !== undefined && path[2] !== "/";
var compilePattern = (pattern, nodes) => {
  if (pattern === "" || isUnc(pattern)) {
    return false;
  }
  const raw = splitSegments(pattern);
  const globstar = raw.indexOf("**");
  if (globstar !== -1 && raw.some((segment, i) => i > globstar && (segment === "." || segment === ".."))) {
    return false;
  }
  const {
    directory,
    segments
  } = normalize2(raw);
  if (segments.length === 0) {
    return false;
  }
  for (const segment of segments) {
    if (segment !== "**") {
      nodes.push(compileSegment(Array.from(segment)));
    } else if (nodes[nodes.length - 1] !== globstarNode) {
      nodes.push(globstarNode);
    }
  }
  nodes.push({
    _tag: "End",
    directoryOnly: directory
  });
  return true;
};
var globstarNode = {
  _tag: "Globstar"
};
var splitSegments = (pattern) => {
  const segments = [];
  let start = 0;
  for (let i = 0;i < pattern.length; i++) {
    if (pattern[i] === "\\") {
      i++;
    } else if (pattern[i] === "/") {
      segments.push(pattern.slice(start, i));
      start = i + 1;
    }
  }
  segments.push(pattern.slice(start));
  return segments;
};
var drive = /^[A-Za-z]:/;
var isDrive = (segment) => segment.length === 2 && drive.test(segment);
var isRoot = (name) => name === "" || name.length === 3 && name[2] === "/" && drive.test(name);
var isAbsolute = (path) => path.startsWith("/") || path[2] === "/" && drive.test(path);
var normalize2 = (raw) => {
  const segments = [];
  let i = 0;
  if (raw.length > 1 && (raw[0] === "" || isDrive(raw[0]))) {
    segments.push(raw[0] === "" ? "" : `${raw[0]}/`);
    i = 1;
  }
  let directory = false;
  for (;i < raw.length; i++) {
    const segment = raw[i];
    if (segment === "" || segment === ".") {
      directory = i === raw.length - 1 && segments.length > 0;
    } else {
      segments.push(segment);
      directory = false;
    }
  }
  if (segments.length === 0 && raw.includes(".")) {
    segments.push(".");
  }
  return {
    segments,
    directory
  };
};
var compileSegment = (chars) => {
  const tokens = [];
  let literal = "";
  let magic = false;
  let classes = true;
  for (let i = 0;i < chars.length; i++) {
    const char = chars[i];
    if (char === "\\" && i + 1 < chars.length) {
      literal += chars[++i];
      tokens.push({
        _tag: "Char",
        code: chars[i].codePointAt(0)
      });
    } else if (char === "*") {
      magic = true;
      if (tokens[tokens.length - 1]?._tag !== "Star") {
        tokens.push({
          _tag: "Star"
        });
      }
    } else if (char === "?") {
      magic = true;
      tokens.push({
        _tag: "Any"
      });
    } else if (char === "[" && classes) {
      const parsed = parseClass(chars, i);
      if (parsed === undefined) {
        classes = false;
        literal += char;
        tokens.push({
          _tag: "Char",
          code: char.codePointAt(0)
        });
      } else {
        magic = true;
        tokens.push(parsed.token);
        i = parsed.end;
      }
    } else {
      literal += char;
      tokens.push({
        _tag: "Char",
        code: char.codePointAt(0)
      });
    }
  }
  return magic ? makeWildcard(tokens) : {
    _tag: "Literal",
    value: literal
  };
};
var makeWildcard = (tokens) => {
  const first = tokens[0];
  return {
    _tag: "Wildcard",
    tokens,
    leadingDot: first?._tag === "Char" && first.code === 46,
    affixes: compileAffixes(tokens)
  };
};
var compileAffixes = (tokens) => {
  let prefix = "";
  let suffix;
  for (const token of tokens) {
    if (token._tag === "Star" && suffix === undefined) {
      suffix = "";
    } else if (token._tag === "Char" && (token.code < 55296 || token.code > 57343)) {
      const char = String.fromCodePoint(token.code);
      if (suffix === undefined) {
        prefix += char;
      } else {
        suffix += char;
      }
    } else {
      return;
    }
  }
  return suffix === undefined ? undefined : {
    prefix,
    suffix
  };
};
var range = (from, to) => [from.codePointAt(0), to.codePointAt(0)];
var posixClasses = {
  alnum: [.../* @__PURE__ */ range("0", "9"), .../* @__PURE__ */ range("A", "Z"), .../* @__PURE__ */ range("a", "z")],
  alpha: [.../* @__PURE__ */ range("A", "Z"), .../* @__PURE__ */ range("a", "z")],
  blank: [9, 9, 32, 32],
  cntrl: [0, 31, 127, 127],
  digit: /* @__PURE__ */ range("0", "9"),
  graph: [33, 126],
  lower: /* @__PURE__ */ range("a", "z"),
  print: [32, 126],
  punct: [33, 47, 58, 64, 91, 96, 123, 126],
  space: [9, 13, 32, 32],
  upper: /* @__PURE__ */ range("A", "Z"),
  word: [.../* @__PURE__ */ range("0", "9"), .../* @__PURE__ */ range("A", "Z"), 95, 95, .../* @__PURE__ */ range("a", "z")],
  xdigit: [.../* @__PURE__ */ range("0", "9"), .../* @__PURE__ */ range("A", "F"), .../* @__PURE__ */ range("a", "f")]
};
var parsePosixClass = (chars, open) => {
  for (let i = open + 2;i < chars.length && i <= open + 8; i++) {
    if (chars[i] === ":" && chars[i + 1] === "]") {
      const ranges = posixClasses[chars.slice(open + 2, i).join("")];
      return ranges === undefined ? undefined : {
        ranges,
        end: i + 1
      };
    }
  }
  return;
};
var parseClass = (chars, open) => {
  let i = open + 1;
  const negated = chars[i] === "!" || chars[i] === "^";
  if (negated) {
    i++;
  }
  const ranges = [];
  for (let first = true;i < chars.length; i++, first = false) {
    let char = chars[i];
    if (char === "/") {
      return;
    }
    if (char === "]" && !first) {
      return {
        token: {
          _tag: "Class",
          ranges,
          negated
        },
        end: i
      };
    }
    if (char === "[" && chars[i + 1] === ":") {
      const posix = parsePosixClass(chars, i);
      if (posix !== undefined) {
        ranges.push(...posix.ranges);
        i = posix.end;
        continue;
      }
    }
    if (char === "\\" && i + 1 < chars.length) {
      char = chars[++i];
    }
    if (chars[i + 1] === "-" && i + 2 < chars.length && chars[i + 2] !== "]") {
      let next = i + 2;
      if (chars[next] === "/") {
        return;
      }
      if (chars[next] === "\\" && next + 1 < chars.length) {
        next++;
      }
      ranges.push(...range(char, chars[next]));
      i = next;
      continue;
    }
    ranges.push(...range(char, char));
  }
  return;
};
var expandBraces = (pattern) => {
  const chars = Array.from(pattern);
  const groups = matchBraceGroups(chars);
  if (groups.size === 0) {
    return [pattern];
  }
  const sequence = parseBraceSequence(chars, 0, chars.length, groups, 0);
  if (sequence === undefined) {
    return [pattern];
  }
  const count = countExpansions(sequence);
  return count > maxExpansions || count * pattern.length > maxExpandedLength ? [pattern] : expandSequence(sequence);
};
var matchBraceGroups = (chars) => {
  const groups = new Map;
  const stack = [];
  let classes = true;
  for (let i = 0;i < chars.length; i++) {
    const char = chars[i];
    if (char === "\\") {
      i++;
    } else if (char === "/") {
      classes = true;
    } else if (char === "[" && classes) {
      const parsed = parseClass(chars, i);
      if (parsed === undefined) {
        classes = false;
      } else {
        i = parsed.end;
      }
    } else if (char === "{") {
      stack.push({
        open: i,
        commas: []
      });
    } else if (char === ",") {
      stack[stack.length - 1]?.commas.push(i);
    } else if (char === "}") {
      const group = stack.pop();
      if (group !== undefined && group.commas.length > 0) {
        groups.set(group.open, {
          commas: group.commas,
          close: i
        });
      }
    }
  }
  return groups;
};
var parseBraceSequence = (chars, start, end, groups, depth) => {
  if (depth > maxBraceDepth) {
    return;
  }
  const parts = [];
  let text = "";
  for (let i = start;i < end; i++) {
    const group = groups.get(i);
    if (group === undefined) {
      if (chars[i] === "\\" && i + 1 < end) {
        text += chars[i++];
      }
      text += chars[i];
      continue;
    }
    const alternatives = [];
    let from = i + 1;
    for (const to of [...group.commas, group.close]) {
      const alternative = parseBraceSequence(chars, from, to, groups, depth + 1);
      if (alternative === undefined) {
        return;
      }
      alternatives.push(alternative);
      from = to + 1;
    }
    if (text !== "") {
      parts.push(text);
      text = "";
    }
    parts.push(alternatives);
    i = group.close;
  }
  if (text !== "") {
    parts.push(text);
  }
  return parts;
};
var countExpansions = (sequence) => {
  let count = 1;
  for (const part of sequence) {
    if (typeof part !== "string") {
      let sum = 0;
      for (const alternative of part) {
        sum += countExpansions(alternative);
      }
      count *= sum;
      if (count > maxExpansions) {
        return Infinity;
      }
    }
  }
  return count;
};
var expandSequence = (sequence) => {
  let out = [""];
  for (const part of sequence) {
    if (typeof part === "string") {
      out = out.map((prefix) => prefix + part);
    } else {
      const alternatives = part.flatMap(expandSequence);
      out = out.flatMap((prefix) => alternatives.map((alternative) => prefix + alternative));
    }
  }
  return out;
};
var matchToken = (token, code) => {
  switch (token._tag) {
    case "Char":
      return token.code === code;
    case "Any":
      return true;
    case "Star":
      return false;
    case "Class": {
      let found = false;
      for (let i = 0;i < token.ranges.length && !found; i += 2) {
        found = code >= token.ranges[i] && code <= token.ranges[i + 1];
      }
      return found !== token.negated;
    }
  }
};
var width = (code) => code > 65535 ? 2 : 1;
var matchWildcard = (node, name, dot) => {
  if (name === "." || name === ".." || name.startsWith(".") && !dot && !node.leadingDot) {
    return false;
  }
  if (node.affixes !== undefined) {
    const {
      prefix,
      suffix
    } = node.affixes;
    return name.length >= prefix.length + suffix.length && name.startsWith(prefix) && name.endsWith(suffix);
  }
  const {
    tokens
  } = node;
  let t = 0;
  let c = 0;
  let star = -1;
  let resume = 0;
  while (c < name.length) {
    if (tokens[t]?._tag === "Star") {
      star = t++;
      resume = c;
      continue;
    }
    const code = name.codePointAt(c);
    if (t < tokens.length && matchToken(tokens[t], code)) {
      t++;
      c += width(code);
    } else if (star !== -1) {
      t = star + 1;
      resume += width(name.codePointAt(resume));
      c = resume;
    } else {
      return false;
    }
  }
  while (tokens[t]?._tag === "Star") {
    t++;
  }
  return t === tokens.length;
};
var closure = (nodes, states) => {
  for (const state of states) {
    if (nodes[state]._tag === "Globstar") {
      states.add(state + 1);
    }
  }
  return states;
};
var step = (compiled, states, name) => {
  const explicit = new Set;
  const viaGlobstar = new Set;
  const root = isRoot(name);
  for (const state of states) {
    const node = compiled.nodes[state];
    switch (node._tag) {
      case "Globstar": {
        if (!root && name !== "." && name !== ".." && (compiled.dot || !name.startsWith("."))) {
          viaGlobstar.add(state);
        }
        break;
      }
      case "Literal": {
        if (node.value === name) {
          explicit.add(state + 1);
        }
        break;
      }
      case "Wildcard": {
        if (!root && matchWildcard(node, name, compiled.dot)) {
          explicit.add(state + 1);
        }
        break;
      }
    }
  }
  return {
    explicit: closure(compiled.nodes, explicit),
    globstar: closure(compiled.nodes, viaGlobstar)
  };
};
var union2 = (step) => {
  if (step.globstar.size === 0) {
    return step.explicit;
  }
  const states = new Set(step.explicit);
  for (const state of step.globstar) {
    states.add(state);
  }
  return states;
};
var accepts = (compiled, states, isDirectory) => {
  for (const state of states) {
    const node = compiled.nodes[state];
    if (node._tag === "End" && (isDirectory || !node.directoryOnly)) {
      return true;
    }
  }
  return false;
};
var canDescend = (compiled, states) => {
  for (const state of states) {
    if (compiled.nodes[state]._tag !== "End") {
      return true;
    }
  }
  return false;
};
var stepMasks = (compiled, masks, states, name, root, explicit = false) => {
  let next = !explicit && !root && name !== "." && name !== ".." && (compiled.dot || !name.startsWith(".")) ? states & masks.globstar : 0;
  let segments = states & ~(masks.globstar | masks.end);
  while (segments !== 0) {
    const bit = segments & -segments;
    segments ^= bit;
    const node = compiled.nodes[31 - Math.clz32(bit)];
    if (node._tag === "Literal" ? node.value === name : node._tag === "Wildcard" && !root && matchWildcard(node, name, compiled.dot)) {
      next |= bit << 1;
    }
  }
  return next | (next & masks.globstar) << 1;
};
var literalNames = (compiled, states) => {
  const names = [];
  for (const state of states) {
    const node = compiled.nodes[state];
    if (node._tag === "Literal") {
      names.push(node.value);
    } else if (node._tag !== "End") {
      return;
    }
  }
  return names;
};
var bits = function* (mask) {
  while (mask !== 0) {
    const bit = mask & -mask;
    mask ^= bit;
    yield 31 - Math.clz32(bit);
  }
};
var incremental = (compiled) => {
  const {
    masks
  } = compiled;
  if (masks !== undefined) {
    return {
      initial: masks.initial,
      step: (states, name) => stepMasks(compiled, masks, states, name, false),
      stepExplicit: (states, name) => stepMasks(compiled, masks, states, name, false, true),
      accepts: (states, directory) => (states & (directory ? masks.end : masks.endFile)) !== 0,
      matchesBelow: (states) => (states & ~masks.end) !== 0,
      literals: (states) => literalNames(compiled, bits(states)),
      directory: masks.end !== masks.endFile
    };
  }
  return {
    initial: compiled.initial,
    step: (states, name) => union2(step(compiled, states, name)),
    stepExplicit: (states, name) => step(compiled, states, name).explicit,
    accepts: (states, directory) => accepts(compiled, states, directory),
    matchesBelow: (states) => canDescend(compiled, states),
    literals: (states) => literalNames(compiled, states),
    directory: compiled.nodes.some((node) => node._tag === "End" && node.directoryOnly)
  };
};
var pathMatcher = (compiled) => {
  const machine = incremental(compiled);
  const run = (path) => {
    let state = machine.initial;
    let empty = true;
    for (const name of path.split("/")) {
      if (name !== "" && name !== ".") {
        state = machine.step(state, name);
        empty = false;
      }
    }
    return {
      state,
      empty
    };
  };
  return register({
    match: (path, directory) => {
      const {
        empty,
        state
      } = run(path);
      return !empty && machine.accepts(state, directory);
    },
    matchesBelow: (directory) => machine.matchesBelow(run(directory).state)
  }, machine);
};
var isRelativePattern = (pattern) => namesSegments(pattern, false);
var namesSegments = (pattern, absolute) => expandBraces(pattern).every((expanded) => (absolute || !isAbsolute(expanded)) && splitSegments(expanded).every((segment) => {
  const decoded = segment.replace(/\\(.)/gsu, "$1");
  return decoded !== ".." && !decoded.includes("/");
}));
var join2 = (parent, name) => {
  if (parent === "") {
    return name === "" ? "/" : name;
  }
  return parent.endsWith("/") ? parent + name : `${parent}/${name}`;
};
var isMissing = (error) => error.reason._tag === "NotFound" || error.reason._tag === "BadResource";
var isIgnorable = (error) => isMissing(error) || error.reason._tag === "PermissionDenied";
var isNotLink = (error) => isIgnorable(error) || error.reason._tag === "Unknown";
var DIRECTORY_CONCURRENCY = 16;
var byName = /* @__PURE__ */ mapInput(String2, (entry) => entry.name);
var make19 = (fs, filters) => (input, options) => {
  let filter;
  let absolute;
  try {
    absolute = compileAbsolute(input);
    filter = absolute === undefined ? filters.fromInput(input) : filters.select([filters.include(absolute.matcher)]);
  } catch (error) {
    return die3(error);
  }
  if (absolute === undefined) {
    return walk(fs, filter, options?.root ?? "");
  }
  const {
    includesRoot,
    root
  } = absolute;
  const paths = map6(walk(fs, filter, root), map2((path) => join2(root, path)));
  if (!includesRoot) {
    return paths;
  }
  return zipWith2(fs.stat(root).pipe(as2(true), catchIf2(isMissing, () => succeed6(false))), paths, (exists, paths) => exists ? [root, ...paths] : paths);
};
var compileAbsolute = (input) => {
  if (typeof input !== "string" || !isAbsolute(input) || isUnc(input)) {
    return;
  }
  if (!namesSegments(input, true)) {
    throw new Error(`FileSystem.glob patterns must not contain ".." segments or escaped "/": ${input}`);
  }
  const root = input.startsWith("/") ? "/" : input.slice(0, 3);
  const compiled = compile2([input], false);
  const states = union2(step(compiled, compiled.initial, root === "/" ? "" : root));
  return {
    root,
    matcher: pathMatcher(fromNodes(compiled.nodes, new Set(states), false)),
    includesRoot: accepts(compiled, states, true)
  };
};
var candidatesOf = (belows) => {
  for (const below of belows) {
    if (below.candidates !== undefined) {
      return below.candidates;
    }
  }
  return;
};
var walk = /* @__PURE__ */ fnUntraced2(function* (fs, filter, root) {
  const evaluators = leaves(filter).map(evaluator);
  const roots = evaluators.map((evaluator) => evaluator.root);
  if (roots.some((below) => below.prune)) {
    return [];
  }
  const needsDirectory = evaluators.some((evaluator) => evaluator.needsDirectory);
  const toFsPath = (relative) => relative === "" ? root === "" ? "." : root : join2(root, relative);
  const probe = (parent, name) => {
    const path = toFsPath(join2(parent, name));
    return fs.stat(path).pipe(map6((info) => info.type), catchReason2("PlatformError", "NotFound", () => fs.readLink(path).pipe(as2("SymbolicLink"), catchIf2(isNotLink, () => succeed6(undefined)))), catchIf2(isMissing, () => succeed6(undefined)), flatMap3((type) => type === "Directory" ? fs.readLink(path).pipe(as2("SymbolicLink"), catchIf2(isNotLink, () => succeed6(type))) : succeed6(type)), map6((type) => type === undefined ? undefined : {
      name,
      type
    }));
  };
  const entries = (relative, candidates, named) => named && candidates !== undefined ? map6(forEach2(new Set(candidates), (name) => probe(relative, name), {
    concurrency: 16
  }), (found) => ({
    entries: sort(found.filter(isNotUndefined), byName),
    named: true
  })) : map6(catchIf2(fs.readDirectoryEntries(toFsPath(relative)), named ? isMissing : isIgnorable, () => succeed6([])), (listing) => ({
    entries: sort(listing, byName),
    named: false
  }));
  const visit = ({
    name,
    type
  }, parent, states) => {
    const relative = join2(parent, name);
    const step = (own, link) => evaluators.map((evaluator, i) => evaluator.step(states[i], name, own, link));
    const child = (visits, isDirectory, link) => {
      const accepted = visits.every((visit) => !visit.excluded);
      const descend = isDirectory && visits.every((visit) => !visit.prune) && (!link || visits.some((visit) => visit.reached));
      if (!accepted && !descend) {
        return;
      }
      return {
        relative,
        accepted,
        states: visits.map((visit) => visit.state),
        descend,
        candidates: descend ? candidatesOf(visits) : undefined
      };
    };
    if (type === "Directory" || type === "File") {
      return child(step(type === "Directory", false), type === "Directory", false);
    }
    if (!needsDirectory) {
      const visits = step(false, false);
      if (visits.some((visit) => visit.prune)) {
        return child(visits, false, false);
      }
    }
    const path = toFsPath(relative);
    return fs.stat(path).pipe(map6((info) => info.type === "Directory"), catchIf2(isIgnorable, () => succeed6(false)), flatMap3((isDirectory) => {
      if (!isDirectory) {
        return succeed6(child(step(false, false), false, false));
      }
      if (type === "SymbolicLink") {
        return succeed6(child(step(false, true), true, true));
      }
      return fs.readLink(path).pipe(as2(child(step(false, true), true, true)), catchIf2(isNotLink, () => succeed6(child(step(true, false), true, false))));
    }));
  };
  let slots = DIRECTORY_CONCURRENCY;
  let finishing = false;
  const failed = makeUnsafe2();
  const fork = (walk) => walk.pipe(onError2((cause) => sync3(() => {
    if (!finishing) {
      doneUnsafe(failed, failCause4(cause));
    }
  })), ensuring2(sync3(() => {
    slots++;
  })), forkChild2);
  const directory = fnUntraced2(function* (relative, states, candidates, named) {
    const listing = yield* entries(relative, candidates, named);
    const children = [];
    const pending = [];
    for (const entry of listing.entries) {
      const child = visit(entry, relative, states);
      if (isEffect2(child)) {
        const index = children.push(undefined) - 1;
        pending.push(map6(child, (child) => {
          children[index] = child;
        }));
      } else {
        children.push(child);
      }
    }
    if (pending.length > 0) {
      yield* all2(pending, {
        concurrency: 16,
        discard: true
      });
    }
    const subtrees = [];
    for (const child of children) {
      if (child?.descend) {
        const walk = directory(child.relative, child.states, child.candidates, listing.named);
        if (slots > 0) {
          slots--;
          subtrees.push(join(yield* fork(walk)));
        } else {
          subtrees.push(succeed6(yield* walk));
        }
      }
    }
    const out = [];
    let index = 0;
    for (const child of children) {
      if (child === undefined) {
        continue;
      }
      if (child.accepted) {
        out.push(child.relative);
      }
      if (child.descend) {
        for (const path of yield* subtrees[index++]) {
          out.push(path);
        }
      }
    }
    return out;
  });
  return yield* raceFirst2(ensuring2(directory("", evaluators.map((evaluator) => evaluator.initial), candidatesOf(roots), true), sync3(() => {
    finishing = true;
  })), _await(failed));
});

// node_modules/effect/dist/PathFilter.js
var TypeId22 = TypeId21;
var PathFilterProto = {
  [TypeId22]: TypeId22,
  toJSON() {
    return {
      _id: "PathFilter",
      rules: this.rules.map(({
        _tag,
        directoryOnly,
        scope,
        subtree
      }) => ({
        _tag,
        directoryOnly,
        scope,
        subtree
      })),
      default: this.default,
      restrictions: this.restrictions.map((restriction) => restriction.toJSON())
    };
  },
  toString() {
    return `PathFilter(${format(this.toJSON())})`;
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var isPathFilter = (u) => isFilter(u);
var make20 = (rules) => makeFilter3(Array.from(rules), "include", []);
var makeFilter3 = (rules, defaultResult, restrictions) => {
  const self = Object.create(PathFilterProto);
  self.rules = rules;
  self.default = defaultResult;
  self.restrictions = restrictions;
  return self;
};
var empty7 = /* @__PURE__ */ make20([]);
var fromInput3 = (input) => {
  if (isPathFilter(input)) {
    return input;
  }
  const items = typeof input === "string" ? [input] : Array.from(input);
  const selects = items.some((item) => typeof item === "string" && !item.startsWith("!"));
  return makeFilter3(toRules(items, false), selects ? "exclude" : "include", []);
};
var select = (rules, options) => makeFilter3(toRules(typeof rules === "string" ? [rules] : Array.from(rules), options?.dot ?? false), "exclude", []);
var toRules = (items, dot) => items.map((item) => typeof item !== "string" ? item : item.startsWith("!") ? exclude(item.slice(1)) : include(item, {
  dot
}));
var toMatcher = (pattern, dot) => {
  if (typeof pattern !== "string") {
    return pattern;
  }
  if (!isRelativePattern(pattern)) {
    throw new Error(`PathFilter patterns must be relative, without ".." segments or escaped "/": ${pattern}`);
  }
  return pathMatcher(compile2([pattern], dot ?? true));
};
var exclude = (pattern, options) => ({
  _tag: "Exclude",
  matcher: toMatcher(pattern, options?.dot),
  directoryOnly: options?.directoryOnly ?? false,
  scope: splitScope(options?.scope ?? ""),
  subtree: options?.subtree ?? "barrier"
});
var include = (pattern, options) => ({
  _tag: "Include",
  matcher: toMatcher(pattern, options?.dot),
  directoryOnly: options?.directoryOnly ?? false,
  scope: splitScope(options?.scope ?? ""),
  subtree: options?.subtree ?? "self"
});
var concat = /* @__PURE__ */ dual(2, (self, that) => {
  const left = fromInput3(self);
  const right = fromInput3(that);
  if (left.restrictions.length > 0 || right.restrictions.length > 0) {
    throw new Error("PathFilter.concat cannot combine restricted filters; restrict the combined rules instead");
  }
  if (left.default !== right.default) {
    throw new Error(`PathFilter.concat requires filters with the same default, not ${left.default} and ${right.default}`);
  }
  return makeFilter3([...left.rules, ...right.rules], left.default, []);
});
var restrict = /* @__PURE__ */ dual(2, (self, by) => {
  const left = fromInput3(self);
  const right = fromInput3(by);
  const head = right.restrictions.length === 0 ? right : makeFilter3(right.rules, right.default, []);
  return makeFilter3(left.rules, left.default, [...left.restrictions, head, ...right.restrictions]);
});
var none3 = {
  _tag: "None"
};
var segmentsOf = (path) => {
  const segments = [];
  for (const segment of path.split("/")) {
    if (segment === "..") {
      throw new Error(`PathFilter paths must not contain ".." segments: ${path}`);
    }
    if (segment !== "" && segment !== ".") {
      segments.push(segment);
    }
  }
  return segments;
};
var match6 = /* @__PURE__ */ dual((args) => isPathFilter(args[0]), (self, path, options) => {
  const segments = segmentsOf(path);
  const directory = options?.directory ?? false;
  for (let i = self.restrictions.length - 1;i >= 0; i--) {
    const restriction = self.restrictions[i];
    const evaluator2 = evaluator(restriction);
    const decision = evaluate2(evaluator2, segments, directory);
    if (evaluator2.excluded(decision)) {
      return toMatch(restriction, decision);
    }
  }
  return toMatch(self, evaluate2(evaluator(self), segments, directory));
});
var toMatch = (filter, decision) => {
  if (decision < 0) {
    return none3;
  }
  const rule = filter.rules[decision];
  return rule._tag === "Exclude" ? {
    _tag: "Exclude",
    rule
  } : {
    _tag: "Include",
    rule
  };
};
var excludes = /* @__PURE__ */ dual((args) => isPathFilter(args[0]), (self, path, options) => {
  const segments = segmentsOf(path);
  const directory = options?.directory ?? false;
  return leaves(self).some((leaf) => {
    const evaluator2 = evaluator(leaf);
    return evaluator2.excluded(evaluate2(evaluator2, segments, directory));
  });
});

// node_modules/effect/dist/PlatformError.js
var TypeId23 = "~effect/PlatformError";

class BadArgument extends (/* @__PURE__ */ TaggedError2("BadArgument")) {
  get message() {
    return `${this.module}.${this.method}${this.description ? `: ${this.description}` : ""}`;
  }
}

class SystemError extends Error3 {
  get message() {
    return `${this._tag}: ${this.module}.${this.method}${this.pathOrDescriptor !== undefined ? ` (${this.pathOrDescriptor})` : ""}${this.description ? `: ${this.description}` : ""}`;
  }
}

class PlatformError extends (/* @__PURE__ */ TaggedError2("PlatformError")) {
  constructor(reason) {
    if ("cause" in reason) {
      super({
        reason,
        cause: reason.cause
      });
    } else {
      super({
        reason
      });
    }
  }
  [TypeId23] = TypeId23;
  get message() {
    return this.reason.message;
  }
}
var systemError = (options) => new PlatformError(new SystemError(options));
var badArgument = (options) => new PlatformError(new BadArgument(options));

// node_modules/effect/dist/internal/stream.js
var TypeId24 = "~effect/Stream";
var streamVariance = {
  _R: identity,
  _E: identity,
  _A: identity
};
var Stream = function(channel) {
  this.channel = channel;
};
Stream.prototype = {
  [TypeId24]: streamVariance,
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var fromChannel = (channel) => new Stream(channel);

// node_modules/effect/dist/Sink.js
var TypeId25 = "~effect/Sink";
var endVoid = /* @__PURE__ */ succeed6([undefined]);
var sinkVariance = {
  _A: identity,
  _In: identity,
  _L: identity,
  _E: identity,
  _R: identity
};
var SinkProto = {
  [TypeId25]: sinkVariance,
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var isSink = (u) => hasProperty2(u, TypeId25);
var fromChannel2 = (channel) => fromTransform2((upstream, scope) => toTransform(channel)(upstream, scope).pipe(flatMap3(forever3({
  disableYield: true
})), catchDone(succeed6)));
var fromTransform2 = (transform) => {
  const self = Object.create(SinkProto);
  self.transform = transform;
  return self;
};
var toChannel = (self) => fromTransform((upstream, scope) => succeed6(flatMap3(self.transform(upstream, scope), done2)));
var drain2 = /* @__PURE__ */ fromTransform2((upstream) => catchDone(forever3(upstream, {
  disableYield: true
}), () => endVoid));
var forEach3 = (f) => forEachArray(forEach2((_) => f(_), {
  discard: true
}));
var forEachArray = (f) => fromTransform2((upstream) => upstream.pipe(flatMap3(f), forever3({
  disableYield: true
}), catchDone(() => endVoid)));
var unwrap3 = (effect) => fromChannel2(unwrap2(map6(effect, toChannel)));

// node_modules/effect/dist/internal/rcRef.js
var TypeId26 = "~effect/RcRef";
var stateEmpty = {
  _tag: "Empty"
};
var stateClosed = {
  _tag: "Closed"
};
var variance2 = {
  _A: identity,
  _E: identity
};

class RcRefImpl {
  [TypeId26] = variance2;
  pipe() {
    return pipeArguments(this, arguments);
  }
  state = stateEmpty;
  acquire;
  context;
  scope;
  idleTimeToLive;
  constructor(acquire, context, scope, idleTimeToLive) {
    this.acquire = acquire;
    this.context = context;
    this.scope = scope;
    this.idleTimeToLive = idleTimeToLive;
  }
}
var make21 = (options) => withFiber2((fiber) => {
  const context = fiber.context;
  const scope = get(context, Scope);
  const ref = new RcRefImpl(options.acquire, context, scope, options.idleTimeToLive !== undefined ? fromInputUnsafe(options.idleTimeToLive) : undefined);
  return as2(addFinalizerExit(scope, () => {
    const state = ref.state;
    ref.state = stateClosed;
    if (state._tag === "Acquired")
      return close(state.scope, void_2);
    if (state._tag === "Acquiring")
      return interrupt4(state.fiber);
    return void_3;
  }), ref);
});
var getState = (self, restore) => {
  switch (self.state._tag) {
    case "Closed": {
      return interrupt3;
    }
    case "Acquired": {
      const state = self.state;
      state.refCount++;
      return state.fiber ? as2(interrupt4(state.fiber), state) : succeed6(state);
    }
    case "Acquiring": {
      const state = self.state;
      state.awaiters++;
      return awaitAcquiring(self, state, restore);
    }
    case "Empty": {
      const acquiring = {
        _tag: "Acquiring",
        fiber: undefined,
        awaiters: 1,
        acquired: undefined
      };
      self.state = acquiring;
      const scope = makeUnsafe3();
      const acquire = provideContext2(self.acquire, add(self.context, Scope, scope)).pipe(flatMap3((value) => {
        if (self.state !== acquiring) {
          return interrupt3;
        }
        const state = {
          _tag: "Acquired",
          value,
          scope,
          fiber: undefined,
          refCount: acquiring.awaiters,
          invalidated: false
        };
        self.state = state;
        acquiring.acquired = state;
        return succeed6(state);
      }), onExit2((exit) => {
        if (isSuccess3(exit))
          return void_3;
        if (self.state === acquiring)
          self.state = stateEmpty;
        return close(scope, exit);
      }));
      acquiring.fiber = runForkWith2(getCurrent().context)(acquire);
      return awaitAcquiring(self, acquiring, restore);
    }
  }
};
var awaitAcquiring = (self, acquiring, restore) => onExit2(restore(join(acquiring.fiber)), (exit) => {
  const acquired = acquiring.acquired;
  if (acquired !== undefined) {
    return isFailure3(exit) ? release(self, acquired) : void_3;
  }
  if (--acquiring.awaiters > 0 || self.state !== acquiring)
    return void_3;
  self.state = stateEmpty;
  return interrupt4(acquiring.fiber);
});
var get2 = (self_) => {
  const self = self_;
  return uninterruptibleMask2((restore) => flatMap3(scope2, (scope) => flatMap3(getState(self, restore), (state) => as2(addFinalizerExit(scope, () => release(self, state)), state.value))));
};
var release = (self, state) => {
  state.refCount--;
  if (state.refCount > 0) {
    return void_3;
  }
  const idleTimeToLive = self.idleTimeToLive;
  if (idleTimeToLive === undefined || state.invalidated) {
    if (self.state === state) {
      self.state = stateEmpty;
    }
    return close(state.scope, void_2);
  } else if (!isFinite(idleTimeToLive)) {
    return void_3;
  }
  state.fiber = uninterruptibleMask2((restore) => flatMap3(restore(sleep2(idleTimeToLive)), () => {
    if (self.state === state && state.refCount === 0) {
      self.state = stateEmpty;
      return ignoreCause2(close(state.scope, void_2), {
        log: "Unhandled",
        message: "Unhandled error in RcRef finalizer"
      });
    }
    return void_3;
  })).pipe(ensuring2(sync3(() => {
    state.fiber = undefined;
  })), runForkWith2(self.context), runIn(self.scope));
  return void_3;
};

// node_modules/effect/dist/RcRef.js
var make22 = make21;
var get3 = get2;

// node_modules/effect/dist/Stream.js
var TypeId27 = "~effect/Stream";
var isStream = (u) => hasProperty2(u, TypeId27);
var DefaultChunkSize2 = DefaultChunkSize;
var fromChannel3 = fromChannel;
var fromEffect2 = (effect) => fromChannel3(fromEffect(map6(effect, of)));
var fromPull2 = (pull) => fromChannel3(fromPull(pull));
var transformPull2 = (self, f) => fromChannel3(fromTransform((_, scope) => flatMap3(toPullScoped(self.channel, scope), (pull) => f(pull, scope))));
var toChannel2 = (stream) => stream.channel;
var callback3 = (f, options) => fromChannel3(callbackArray(f, options));
var empty8 = /* @__PURE__ */ fromChannel3(empty6);
var succeed9 = (value) => fromChannel3(succeed8(of(value)));
var suspend4 = (stream) => {
  const suspended = fromChannel3(suspend3(() => stream().channel));
  suspendedStreams.set(suspended, stream);
  return suspended;
};
var suspendedStreams = /* @__PURE__ */ new WeakMap;
var fail10 = (error) => fromChannel3(fail9(error));
var die6 = (defect) => fromChannel3(die4(defect));
var fromReadableStream2 = (options) => fromChannel3(fromReadableStream(options));
var paginate = (s, f) => fromPull2(sync3(() => {
  let state = s;
  let done = false;
  return suspend2(function loop() {
    if (done)
      return done2();
    return flatMap3(f(state), ([a, s]) => {
      if (isNone2(s)) {
        done = true;
      } else {
        state = s.value;
      }
      if (!isReadonlyArrayNonEmpty(a))
        return loop();
      return succeed6(a);
    });
  });
}));
var unwrap4 = (effect) => fromChannel3(unwrap2(map6(effect, toChannel2)));
var map9 = /* @__PURE__ */ dual(2, (self, f) => suspend4(() => {
  let i = 0;
  return fromChannel3(map8(self.channel, map2((o) => f(o, i++))));
}));
var drain3 = (self) => fromChannel3(drain(self.channel));
var drainFork = /* @__PURE__ */ dual(2, (self, that) => mergeEffect2(self, runDrain2(that)));
var flattenIterable = (self) => transformPull2(self, (pull, scope) => {
  let chunk;
  let index = 0;
  let iterator;
  const refill = flatMap3(pull, (chunk_) => {
    chunk = chunk_;
    index = 0;
    return loop();
  });
  function loop() {
    while (true) {
      if (iterator !== undefined) {
        const buffer = [];
        while (buffer.length < DefaultChunkSize2) {
          const result = iterator.next();
          if (result.done) {
            iterator = undefined;
            break;
          }
          buffer.push(result.value);
        }
        if (isArrayNonEmpty2(buffer))
          return succeed6(buffer);
      }
      if (chunk === undefined)
        return refill;
      const iterable = chunk[index++];
      if (index === chunk.length)
        chunk = undefined;
      if (Array.isArray(iterable)) {
        if (isArrayNonEmpty2(iterable))
          return succeed6(iterable);
      } else {
        iterator = iterable[Symbol.iterator]();
      }
    }
  }
  return as2(addFinalizer2(scope, sync3(() => iterator?.return?.())), suspend2(loop));
});
var concat2 = /* @__PURE__ */ dual(2, (self, that) => {
  const stream = fromChannel3(flatten5(fromIterator(() => concatChannels(self, that))));
  concatParts.set(stream, [self, that]);
  return stream;
});
var concatParts = /* @__PURE__ */ new WeakMap;
function* concatChannels(self, that) {
  const stack = [that, self];
  while (stack.length > 0) {
    const stream = stack.pop();
    const parts = concatParts.get(stream);
    if (parts !== undefined) {
      stack.push(parts[1], parts[0]);
      continue;
    }
    const evaluate = suspendedStreams.get(stream);
    if (evaluate === undefined) {
      yield stream.channel;
      continue;
    }
    try {
      stack.push(evaluate());
    } catch (defect) {
      stack.push(die6(defect));
    }
    yield empty6;
  }
}
var merge4 = /* @__PURE__ */ dual((args) => isStream(args[0]) && isStream(args[1]), (self, that, options) => fromChannel3(merge3(toChannel2(self), toChannel2(that), options)));
var mergeEffect2 = /* @__PURE__ */ dual(2, (self, effect) => self.channel.pipe(mergeEffect(effect), fromChannel3));
var filter6 = /* @__PURE__ */ dual(2, (self, predicate) => fromChannel3(filterArray(toChannel2(self), predicate)));
var tapError4 = /* @__PURE__ */ dual(2, (self, f) => self.channel.pipe(tapError3(f), fromChannel3));
var mapError5 = /* @__PURE__ */ dual(2, (self, f) => fromChannel3(mapError4(self.channel, f)));
var take3 = /* @__PURE__ */ dual(2, (self, n) => {
  const count = normalize(n);
  return count === 0 ? empty8 : takeUntil(self, (_, i) => i === count - 1);
});
var takeUntil = /* @__PURE__ */ dual((args) => isStream(args[0]), (self, predicate, options) => transformPull2(self, (pull, _scope) => sync3(() => {
  let i = 0;
  let done = false;
  const pump = flatMap3(suspend2(() => done ? done2() : pull), (chunk) => {
    const index = chunk.findIndex((a) => predicate(a, i++));
    if (index >= 0) {
      done = true;
      const arr = chunk.slice(0, options?.excludeLast ? index : index + 1);
      return isReadonlyArrayNonEmpty(arr) ? succeed6(arr) : done2();
    }
    return succeed6(chunk);
  });
  return pump;
})));
var emptyArr = /* @__PURE__ */ empty2();
var mapAccumEffect = /* @__PURE__ */ dual((args) => isStream(args[0]), (self, initial, f, options) => self.channel.pipe(flattenArray, mapAccum(initial, (state, a) => map6(f(state, a), ([state, values]) => [state, isReadonlyArrayNonEmpty(values) ? of(values) : empty2()]), options?.onHalt ? {
  onHalt(state) {
    const arr = options.onHalt(state);
    return isReadonlyArrayNonEmpty(arr) ? of(arr) : emptyArr;
  }
} : undefined), fromChannel3));
var transduce = /* @__PURE__ */ dual(2, (self, sink) => transformPull2(self, (upstream, scope) => sync3(() => {
  let done;
  let leftover;
  const upstreamWithLeftover = suspend2(() => {
    if (leftover !== undefined) {
      const chunk = leftover;
      leftover = undefined;
      return succeed6(chunk);
    }
    return upstream;
  }).pipe(catch_2((error) => {
    done = fail5(error);
    return done2();
  }));
  const pull = map6(suspend2(() => sink.transform(upstreamWithLeftover, scope)), ([value, leftover_]) => {
    leftover = leftover_;
    return of(value);
  });
  return suspend2(() => done ? done : pull);
})));
var decodeText2 = /* @__PURE__ */ dual((args) => isStream(args[0]), (self, options) => self.channel.pipe(pipeTo(decodeText(options?.encoding)), fromChannel3));
var splitLines2 = (self) => self.channel.pipe(pipeTo(splitLines()), fromChannel3);
var interruptWhen2 = /* @__PURE__ */ dual(2, (self, effect) => fromChannel3(interruptWhen(self.channel, effect)));
var ensuring4 = /* @__PURE__ */ dual(2, (self, finalizer) => fromChannel3(ensuring3(self.channel, finalizer)));
var run2 = /* @__PURE__ */ dual(2, (self, sink) => scopedWith2((scope) => toPullScoped(self.channel, scope).pipe(flatMap3((upstream) => runSink(sink, upstream, scope)), map6(([a]) => a))));
var runSink = (sink, upstream, scope) => restoreUpstreamFailure(sink.transform(upstreamFailureToDefect(upstream), scope));
var runCollect = (self) => runFold(self.channel, () => [], (acc, chunk) => {
  for (let i = 0;i < chunk.length; i++) {
    acc.push(chunk[i]);
  }
  return acc;
});
var runFold2 = /* @__PURE__ */ dual(3, (self, initial, f) => runFold(self.channel, initial, (acc, arr) => {
  for (let i = 0;i < arr.length; i++) {
    acc = f(acc, arr[i]);
  }
  return acc;
}));
var runForEach2 = /* @__PURE__ */ dual(2, (self, f) => runForEach(self.channel, (arr) => {
  let i = 0;
  return whileLoop2({
    while: () => i < arr.length,
    body: () => f(arr[i++]),
    step: constVoid
  });
}));
var runDrain2 = (self) => runDrain(self.channel);
var mkString = (self) => runFold(self.channel, () => "", (acc, chunk) => acc + chunk.join(""));
var mkArrayBuffer = (self) => map6(mkUint8Array(self.channel), (bytes) => bytes.buffer);
var toReadableStreamWith = /* @__PURE__ */ dual((args) => isStream(args[0]), (self, context, options) => {
  let currentResolve = undefined;
  let fiber = undefined;
  let cancelled = false;
  const latch = makeUnsafe5(false);
  const signal = options?.signal;
  const onAbort = () => fiber.interruptUnsafe();
  return new ReadableStream({
    start(controller) {
      fiber = runFork2(provideContext2(runForEach(transformPull(self.channel, (pull) => succeed6(latch.whenOpen(pull))), (chunk) => sync3(() => {
        latch.closeUnsafe();
        for (let i = 0;i < chunk.length; i++) {
          controller.enqueue(chunk[i]);
        }
        currentResolve();
        currentResolve = undefined;
      })), context));
      fiber.addObserver((exit) => {
        signal?.removeEventListener("abort", onAbort);
        if (cancelled)
          return;
        if (exit._tag === "Failure" && signal?.aborted !== true) {
          controller.error(squash(exit.cause));
        } else {
          controller.close();
        }
      });
      if (signal !== undefined && fiber.pollUnsafe() === undefined) {
        if (signal.aborted)
          onAbort();
        else
          signal.addEventListener("abort", onAbort, {
            once: true
          });
      }
    },
    pull() {
      return new Promise((resolve) => {
        currentResolve = resolve;
        latch.openUnsafe();
      });
    },
    cancel() {
      if (!fiber)
        return;
      cancelled = true;
      return runPromise2(asVoid2(interrupt4(fiber)));
    }
  }, options?.strategy);
});
var toReadableStreamEffect = /* @__PURE__ */ dual((args) => isStream(args[0]), (self, options) => map6(context2(), (context) => toReadableStreamWith(self, context, options)));

// node_modules/effect/dist/FileSystem.js
var TypeId28 = "~effect/FileSystem";
var FileSystem = /* @__PURE__ */ Service("effect/FileSystem");
var make23 = (impl) => FileSystem.of({
  ...impl,
  [TypeId28]: TypeId28,
  glob: make19(impl, exports_PathFilter),
  exists: (path) => pipe(impl.access(path), as2(true), catchTag2("PlatformError", (e) => e.reason._tag === "NotFound" ? succeed6(false) : fail7(e))),
  readFileString: (path, encoding) => flatMap3(impl.readFile(path), (_) => try_3({
    try: () => new TextDecoder(encoding).decode(_),
    catch: (cause) => badArgument({
      module: "FileSystem",
      method: "readFileString",
      description: "invalid encoding",
      cause
    })
  })),
  stream: fnUntraced2(function* (path, options) {
    const file = yield* impl.open(path, {
      flag: "r"
    });
    const offset = options?.offset === undefined ? undefined : fromInputUnsafe2(options.offset);
    if (offset) {
      yield* file.seek(offset, "start");
    }
    const bytesToRead = options?.bytesToRead === undefined ? undefined : fromInputUnsafe2(options.bytesToRead);
    let totalBytesRead = BigInt(0);
    const chunkSize = Number(BigInt(options?.chunkSize ?? 64 * 1024));
    const readChunk = file.readAlloc(chunkSize);
    return fromPull2(succeed6(flatMap3(suspend2(() => {
      if (bytesToRead !== undefined && bytesToRead <= totalBytesRead) {
        return done2();
      }
      return bytesToRead !== undefined && bytesToRead - totalBytesRead < chunkSize ? file.readAlloc(Number(bytesToRead - totalBytesRead)) : readChunk;
    }), match({
      onNone: () => done2(),
      onSome: (buf) => {
        totalBytesRead += BigInt(buf.length);
        return succeed6(of(buf));
      }
    }))));
  }, unwrap4),
  sink: (path, options) => pipe(impl.open(path, {
    ...options,
    flag: options?.flag ?? "w"
  }), map6((file) => forEach3((_) => file.writeAll(_))), unwrap3),
  writeFileString: (path, data, options) => flatMap3(try_3({
    try: () => new TextEncoder().encode(data),
    catch: (cause) => badArgument({
      module: "FileSystem",
      method: "writeFileString",
      description: "could not encode string",
      cause
    })
  }), (_) => impl.writeFile(path, _, options))
});
var FileTypeId = "~effect/FileSystem/File";
class WatchBackend extends (/* @__PURE__ */ Service()("effect/FileSystem/WatchBackend")) {
}

// node_modules/effect/dist/Path.js
var TypeId29 = "~effect/Path";
var Path = /* @__PURE__ */ Service("effect/Path");
var make24 = (impl) => Path.of({
  ...impl,
  [TypeId29]: TypeId29,
  resolveWithin(root, input) {
    if (impl.parse(input).root !== "")
      return none2();
    const base = impl.resolve(root);
    const candidate = impl.resolve(base, input);
    const relative = impl.relative(base, candidate);
    return relative === ".." || relative.startsWith(`..${impl.sep}`) || impl.isAbsolute(relative) ? none2() : some2(candidate);
  }
});

// node_modules/effect/dist/ConfigProvider.js
function makeValue(value) {
  return {
    _tag: "Value",
    value
  };
}
function makeRecord(keys, value) {
  return {
    _tag: "Record",
    keys,
    value
  };
}
function makeArray(length, value) {
  return {
    _tag: "Array",
    length,
    value
  };
}
var ConfigProvider = /* @__PURE__ */ Reference("effect/ConfigProvider", {
  defaultValue: () => fromEnv()
});
var Proto6 = {
  ...PipeInspectableProto,
  toJSON() {
    return {
      _id: "ConfigProvider"
    };
  }
};
var identityPath = (path) => path;
function makeProvider(load, mapInput) {
  const self = Object.create(Proto6);
  self.load = load;
  self.mapInput = mapInput;
  return self;
}
function makeSource(get, transform) {
  return makeProvider((path) => get(transform(path)), (f) => makeSource(get, (path) => f(transform(path))));
}
function make25(get) {
  return makeSource(get, identityPath);
}
function emptyStringAsMissing(value, preserveEmptyStrings) {
  return value === "" && !preserveEmptyStrings ? undefined : value;
}
function fromEnvRecord(env, options) {
  const preserveEmptyStrings = options?.preserveEmptyStrings === true;
  const trie = buildEnvTrie(env);
  return make25((path) => succeed6(nodeAtEnv(trie, env, path, preserveEmptyStrings)));
}
function fromEnv(options) {
  if (options?.env !== undefined) {
    return fromEnvRecord(options.env, options);
  }
  let provider;
  return make25((path) => suspend2(() => (provider ??= fromEnvRecord({
    ...globalThis.process?.env,
    ...import.meta?.env
  }, options)).load(path)));
}
function buildEnvTrie(env) {
  const trie = {};
  for (const [name, value] of Object.entries(env)) {
    if (value === undefined)
      continue;
    const segments = name.split("_");
    let node = trie;
    for (const seg of segments) {
      const children = node.children ??= Object.create(null);
      node = children[seg] ??= {};
    }
  }
  return trie;
}
function nodeAtEnv(trie, env, path, preserveEmptyStrings) {
  const key = path.map(String).join("_");
  const leafValue = emptyStringAsMissing(Object.hasOwn(env, key) ? env[key] : undefined, preserveEmptyStrings);
  const trieNode = trieNodeAt(trie, path);
  const children = trieNode?.children ? Object.keys(trieNode.children) : [];
  if (children.length === 0) {
    return leafValue === undefined ? undefined : makeValue(leafValue);
  }
  const allNumeric = children.every(isCanonicalArrayIndex);
  if (allNumeric) {
    const length = Math.max(...children.map((k) => parseInt(k, 10))) + 1;
    return makeArray(length, leafValue);
  }
  return makeRecord(new Set(children), leafValue);
}
function trieNodeAt(root, path) {
  if (path.length === 0)
    return root;
  let node = root;
  for (const seg of path) {
    node = node?.children?.[String(seg)];
    if (!node)
      return;
  }
  return node;
}

// node_modules/effect/dist/Config.js
var TypeId30 = "~effect/Config";
class ConfigError {
  _tag = "ConfigError";
  name = "ConfigError";
  cause;
  constructor(cause) {
    this.cause = cause;
    Object.defineProperty(this, "message", {
      value: cause.toString(),
      enumerable: false,
      configurable: true
    });
  }
  toString() {
    return `ConfigError(${this.message})`;
  }
}
var Proto7 = {
  .../* @__PURE__ */ Prototype2({
    label: "Config",
    evaluate(fiber) {
      return this.parse(fiber.getRef(ConfigProvider));
    }
  }),
  [TypeId30]: TypeId30,
  toJSON() {
    return {
      _id: "Config"
    };
  }
};
function make26(evaluator) {
  const self = Object.create(Proto7);
  self.evaluator = evaluator;
  self.parse = (provider) => flatMapEager2(evaluator(provider, []), fromResult2);
  return self;
}
var evaluateAt = (self, provider, pathPrefix) => self.evaluator(provider, pathPrefix);
var orElse2 = /* @__PURE__ */ dual(2, (self, that) => {
  return make26((provider, pathPrefix) => matchCauseEffect2(evaluateAt(self, provider, pathPrefix), {
    onFailure: (cause) => {
      const error = findErrorOption2(cause);
      return isSome2(error) && cause.reasons.every(isFailReason2) ? evaluateAt(that(error.value), provider, pathPrefix) : failCause4(cause);
    },
    onSuccess: (resolution) => isFailure2(resolution) ? evaluateAt(that(resolution.failure), provider, pathPrefix) : succeed6(resolution)
  }));
});
var withDefault3 = /* @__PURE__ */ dual(2, (self, defaultValue) => {
  return make26((provider, pathPrefix) => mapEager2(evaluateAt(self, provider, pathPrefix), (resolution) => isFailure2(resolution) ? succeed2(defaultValue) : resolution));
});
var isSourceError = (u) => isTagged(u, "SourceError");
var cursorToString = () => "<configuration>";
var mapReasons = (f) => (self) => catchCause2(self, (cause) => failCause4(fromReasons(cause.reasons.map(f))));
var loadCursor = (provider, path) => provider.load(path).pipe(mapReasons((reason) => isFailReason2(reason) ? makeDieReason(reason.error).annotate(reasonAnnotations2(reason)) : reason), mapEager2((node) => ({
  provider,
  path,
  node,
  toString: cursorToString
})));
var loadChildCursor = (cursor, segment) => loadCursor(cursor.provider, [...cursor.path, segment]);
var decodeFromCursor = (ast, decode) => decodeTo(unknown, ast, new Transformation(transformEffect((input) => decode(input)), passthrough2()));
var isScalarInput = (ast) => {
  switch (ast._tag) {
    case "Union":
      return ast.types.every(isScalarInput);
    case "Objects":
    case "Arrays":
    case "Suspend":
      return false;
    default:
      return true;
  }
};
var hasProviderInput = (ast, node) => {
  switch (ast._tag) {
    case "Objects":
      return node?._tag === "Record";
    case "Arrays":
      return node?._tag === "Array";
    case "Union":
      return ast.types.some((ast) => hasProviderInput(ast, node));
    case "Suspend":
      return hasProviderInput(ast.thunk(), node);
    default:
      return node?.value !== undefined;
  }
};
var toConfigCursorAST = /* @__PURE__ */ memoize((root) => {
  const seen = new WeakSet;
  const recur = applyToSelfOrLastLinkEncoding((ast) => {
    seen.add(ast);
    switch (ast._tag) {
      case "Objects": {
        const materialize = fnUntraced2(function* (cursor) {
          if (cursor.node?._tag !== "Record") {
            return;
          }
          const node = cursor.node;
          const keys = new Set;
          for (const property of ast.propertySignatures) {
            if (typeof property.name === "string")
              keys.add(property.name);
          }
          if (ast.indexSignatures.length > 0) {
            const input = {};
            for (const key of node.keys) {
              assignProperty(input, key, undefined);
            }
            for (const is of ast.indexSignatures) {
              for (const key of getIndexSignatureKeys(input, is.parameter)) {
                if (typeof key === "string")
                  keys.add(key);
              }
            }
          }
          const out = {};
          for (const key of keys) {
            const child = yield* loadChildCursor(cursor, key);
            if (child.node !== undefined)
              assignProperty(out, key, child);
          }
          return out;
        });
        return decodeFromCursor(ast.recur(recur, (ast) => ast), materialize);
      }
      case "Arrays": {
        const materialize = fnUntraced2(function* (cursor) {
          if (cursor.node?._tag !== "Array") {
            return;
          }
          const out = [];
          for (let i = 0;i < cursor.node.length; i++) {
            out.push(yield* loadChildCursor(cursor, i));
          }
          return out;
        });
        return decodeFromCursor(ast.recur(recur), materialize);
      }
      case "Union":
        for (const member of ast.types) {
          recur(member);
        }
        if (!isScalarInput(ast))
          return ast.recur(recur);
        break;
      case "Suspend": {
        const target = ast.thunk();
        if (!seen.has(target))
          recur(target);
        return ast.recur(recur);
      }
      case "Declaration":
      case "Any":
        throw new globalThis.Error("Config.schema does not support opaque StringTree encodings", {
          cause: ast
        });
    }
    return decodeFromCursor(ast, (cursor) => succeed6(cursor.node?.value));
  });
  return recur(root);
});
function schema(codec, path) {
  const codecStringTree = toCodecStringTree2(codec);
  const encodedAst = toEncoded(codecStringTree.ast);
  const decodeCursor = decodeUnknownEffect(make15(toConfigCursorAST(codecStringTree.ast)));
  const localPath = typeof path === "string" ? [path] : path ?? [];
  return make26((provider, pathPrefix) => {
    const fullPath = [...pathPrefix, ...localPath];
    return loadCursor(provider, fullPath).pipe(flatMapEager2((cursor) => decodeCursor(cursor).pipe(mapEager2(succeed2), catchEager2((issue) => {
      const error = new ConfigError(new SchemaError(fullPath.length > 0 ? new Pointer(fullPath, issue) : issue));
      return hasProviderInput(encodedAst, cursor.node) ? fail7(error) : succeed6(fail2(error));
    }))), mapReasons((reason) => isDieReason2(reason) && isSourceError(reason.defect) ? makeFailReason(new ConfigError(reason.defect)).annotate(reasonAnnotations2(reason)) : reason));
  });
}
function String7(name) {
  return schema(String6, name);
}
function Redacted2(name) {
  return schema(Redacted(String6), name);
}
// node_modules/effect/dist/internal/matcher.js
var TypeId31 = "~effect/Match/Matcher";
var TypeMatcherProto = {
  [TypeId31]: {
    _input: identity,
    _filters: identity,
    _remaining: identity,
    _result: identity,
    _return: identity,
    _args: identity
  },
  _tag: "TypeMatcher",
  add(_case) {
    return makeTypeMatcher(this.select, [...this.cases, _case], this.forwardArgs);
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
function makeTypeMatcher(select, cases, forwardArgs) {
  const matcher = Object.create(TypeMatcherProto);
  matcher.select = select;
  matcher.cases = cases;
  matcher.forwardArgs = forwardArgs;
  return matcher;
}
var ValueMatcherProto = {
  [TypeId31]: {
    _input: identity,
    _filters: identity,
    _result: identity,
    _return: identity,
    _flavor: identity
  },
  _tag: "ValueMatcher",
  add(_case) {
    if (isSuccess2(this.value)) {
      return this;
    }
    if (_case._tag === "When" && _case.guard(this.provided) === true) {
      return makeValueMatcher(this.provided, succeed2(_case.evaluate(this.provided)));
    } else if (_case._tag === "Not" && _case.guard(this.provided) === false) {
      return makeValueMatcher(this.provided, succeed2(_case.evaluate(this.provided)));
    }
    return this;
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
function makeValueMatcher(provided, value) {
  const matcher = Object.create(ValueMatcherProto);
  matcher.provided = provided;
  matcher.value = value;
  return matcher;
}
var makeWhen = (guard, evaluate) => ({
  _tag: "When",
  guard,
  evaluate
});
var matches = (_case, input) => _case.guard(input) === (_case._tag === "When");
var value3 = (i) => makeValueMatcher(i, fail2(i));
var discriminator = (field) => (...pattern) => {
  const f = pattern[pattern.length - 1];
  const values = pattern.slice(0, -1);
  const pred = values.length === 1 ? (_) => _ != null && _[field] === values[0] : (_) => _ != null && values.includes(_[field]);
  return (self) => self.add(makeWhen(pred, f));
};
var discriminators = (field) => (fields) => {
  const predicate = makeWhen((arg) => arg != null && Object.hasOwn(fields, arg[field]) && fields[arg[field]] !== undefined, (data, ...args) => fields[data[field]](data, ...args));
  return (self) => self.add(predicate);
};
var tag2 = /* @__PURE__ */ discriminator("_tag");
var tags = /* @__PURE__ */ discriminators("_tag");
var orElse3 = (f) => (self) => {
  const toResult = result2(self);
  if (isResult2(toResult)) {
    return toResult._tag === "Success" ? toResult.success : f(toResult.failure);
  }
  const forwardArgs = self.forwardArgs;
  return (...args) => {
    const a = toResult(...args);
    return isSuccess2(a) ? a.success : forwardArgs ? f(a.failure, ...args) : f(a.failure);
  };
};
var result2 = (self) => {
  if (self._tag === "ValueMatcher") {
    return self.value;
  }
  const forwardArgs = self.forwardArgs;
  const len = self.cases.length;
  if (len === 1) {
    const _case = self.cases[0];
    return (...args) => {
      const input = self.select(...args);
      if (matches(_case, input)) {
        return succeed2(forwardArgs ? _case.evaluate(input, ...args) : _case.evaluate(input));
      }
      return fail2(input);
    };
  }
  return (...args) => {
    const input = self.select(...args);
    for (let i = 0;i < len; i++) {
      const _case = self.cases[i];
      if (matches(_case, input)) {
        return succeed2(forwardArgs ? _case.evaluate(input, ...args) : _case.evaluate(input));
      }
    }
    return fail2(input);
  };
};
var getExhaustiveAbsurdErrorMessage = "effect/match/Match/exhaustive: absurd";
var exhaustive = (self) => {
  const toResult = result2(self);
  if (isResult2(toResult)) {
    if (isSuccess2(toResult)) {
      return toResult.success;
    }
    throw new Error(getExhaustiveAbsurdErrorMessage);
  }
  return (...args) => {
    const result = toResult(...args);
    if (isSuccess2(result)) {
      return result.success;
    }
    throw new Error(getExhaustiveAbsurdErrorMessage);
  };
};

// node_modules/effect/dist/Match.js
var value4 = value3;
var tag3 = tag2;
var tags2 = tags;
var orElse4 = orElse3;
var exhaustive2 = exhaustive;
// node_modules/effect/dist/Ref.js
var TypeId32 = "~effect/Ref";
var RefProto = {
  [TypeId32]: {
    _A: identity
  },
  ...PipeInspectableProto,
  toJSON() {
    return {
      _id: "Ref",
      ref: this.ref
    };
  }
};
var makeUnsafe6 = (value) => {
  const self = Object.create(RefProto);
  self.ref = make17(value);
  return self;
};
var make27 = (value) => sync3(() => makeUnsafe6(value));
var get4 = (self) => sync3(() => self.ref.current);
var update = /* @__PURE__ */ dual(2, (self, f) => sync3(() => {
  self.ref.current = f(self.ref.current);
}));
// node_modules/effect/dist/Runtime.js
class InterruptExitCode extends (/* @__PURE__ */ Service()("effect/Runtime/InterruptExitCode")) {
}
var defaultTeardown = (exit, onExit) => {
  if (isSuccess3(exit))
    return onExit(0);
  if (hasInterruptsOnly2(exit.cause)) {
    let code = -Infinity;
    for (const reason of exit.cause.reasons) {
      const annotated = getOrUndefined2(reasonAnnotations2(reason), InterruptExitCode);
      if (annotated === undefined)
        return onExit(130);
      code = Math.max(code, annotated);
    }
    return onExit(code);
  }
  return onExit(getErrorExitCode(squash(exit.cause)));
};
var makeRunMain = (f) => dual((args) => isEffect2(args[0]), (effect, options) => {
  const main = options?.disableErrorReporting === true ? effect : tapCause2(effect, (cause) => {
    if (hasInterruptsOnly2(cause))
      return void_3;
    const isReported = getErrorReported(squash(cause));
    return isReported ? logError(cause) : void_3;
  });
  const teardown = options?.teardown ?? defaultTeardown;
  runFork2(withFiber2((fiber) => {
    try {
      const keepAlive = globalThis.setInterval(constVoid, 2147483647);
      fiber.addObserver(() => {
        clearInterval(keepAlive);
      });
    } catch {}
    f({
      fiber,
      teardown
    });
    return main;
  }));
});
var errorExitCode = "~effect/Runtime/errorExitCode";
var getErrorExitCode = (u) => {
  if (typeof u === "object" && u !== null && errorExitCode in u) {
    const code = u[errorExitCode];
    if (typeof code === "number") {
      return code;
    }
  }
  return 1;
};
var errorReported = "~effect/Runtime/errorReported";
var getErrorReported = (u) => {
  if (typeof u === "object" && u !== null && errorReported in u) {
    const isReported = u[errorReported];
    if (typeof isReported === "boolean") {
      return isReported;
    }
  }
  return true;
};
// node_modules/effect/dist/Stdio.js
var TypeId33 = "~effect/Stdio";
var Stdio = /* @__PURE__ */ Service(TypeId33);
var make28 = (options) => ({
  [TypeId33]: TypeId33,
  stdinIsTerminal: succeed6(false),
  stdoutIsTerminal: succeed6(false),
  stderrIsTerminal: succeed6(false),
  ...options
});
// node_modules/effect/dist/Terminal.js
var TypeId34 = "~effect/Terminal";
var QuitErrorTypeId = "~effect/Terminal/QuitError";

class QuitError extends (/* @__PURE__ */ Error4("QuitError")({
  _tag: /* @__PURE__ */ tag("QuitError")
})) {
  [QuitErrorTypeId] = QuitErrorTypeId;
}
var Terminal = /* @__PURE__ */ Service("effect/Terminal");
var make29 = (impl) => Terminal.of({
  ...impl,
  [TypeId34]: TypeId34
});
// src/action/ActionInputs.ts
var inputEnvName = (name) => `INPUT_${name.replace(/ /g, "_").toUpperCase()}`;
var readRawInput = (name) => {
  const value = process.env[inputEnvName(name)];
  return value === undefined || value === "" ? undefined : value;
};
var readInputs = (names) => {
  const inputs = {};
  for (const name of names) {
    const value = readRawInput(name);
    if (value !== undefined)
      inputs[name] = value;
  }
  return inputs;
};
var decodeInputs = (schema, names) => decodeUnknownEffect2(schema)(readInputs(names));
// node_modules/@effect/platform-node-shared/dist/NodeRuntime.js
var runMain = /* @__PURE__ */ makeRunMain(({
  fiber,
  teardown
}) => {
  let receivedSignal = false;
  fiber.addObserver((exit) => {
    process.removeListener("SIGINT", onSigint);
    process.removeListener("SIGTERM", onSigint);
    teardown(exit, (code) => {
      if (receivedSignal || code !== 0) {
        process.exit(code);
      }
    });
  });
  function onSigint() {
    receivedSignal = true;
    fiber.interruptUnsafe(fiber.id);
  }
  process.on("SIGINT", onSigint);
  process.on("SIGTERM", onSigint);
});

// node_modules/@effect/platform-node/dist/NodeRuntime.js
var runMain2 = runMain;
// node_modules/effect/dist/process/ChildProcessSpawner.js
var ExitCode = /* @__PURE__ */ nominal();
var ProcessId = /* @__PURE__ */ nominal();
var HandleTypeId = "~effect/process/ChildProcessSpawner/ChildProcessHandle";
var HandleProto = {
  [HandleTypeId]: HandleTypeId,
  ...BaseProto,
  toJSON() {
    return {
      _id: "ChildProcessHandle",
      pid: this.pid
    };
  }
};
var makeHandle = (params) => Object.setPrototypeOf({
  ...params
}, HandleProto);
var make30 = (spawn) => {
  const streamString = (command, options) => spawn(command).pipe(map6((handle) => decodeText2(options?.includeStderr === true ? handle.all : drainFork(handle.stdout, handle.stderr))), unwrap4);
  const streamLines = (command, options) => splitLines2(streamString(command, options));
  return ChildProcessSpawner.of({
    spawn,
    exitCode: (command) => scoped2(flatMap3(spawn(command), (handle) => raceFirst2(handle.exitCode, andThen2(runDrain2(handle.all), never2)))),
    streamString,
    streamLines,
    lines: (command, options) => runCollect(streamLines(command, options)),
    string: (command, options) => mkString(streamString(command, options))
  });
};

class ChildProcessSpawner extends (/* @__PURE__ */ Service()("effect/process/ChildProcessSpawner")) {
}

// node_modules/effect/dist/process/CommandLine.js
class CommandLineError extends (/* @__PURE__ */ TaggedError2("CommandLineError")) {
}
var display = (words, options) => {
  if (words.length === 0)
    return "";
  const format = options?.format ?? "posix";
  return joinWords(format, words.map((word, i) => isRedacted(word) ? "<redacted>" : escapeControlCharacters(quoteWord(format, word, i === 0))));
};
var template = (strings, ...expressions) => {
  const index = strings.findIndex((text) => text === undefined);
  if (index !== -1) {
    return fail2(new CommandLineError({
      reason: "InvalidEscape",
      message: `Template part ${index} contains an invalid escape sequence`
    }));
  }
  return parseTemplate(strings, expressions);
};
var unwrap5 = (item) => isRedacted(item) ? value2(item) : String(item);
var toWord = (item) => isRedacted(item) ? item : String(item);
var reservedWords = /* @__PURE__ */ new Set(["!", "{", "}", "and", "begin", "case", "coproc", "do", "done", "elif", "else", "end", "esac", "fi", "for", "foreach", "function", "if", "in", "nocorrect", "not", "or", "repeat", "select", "switch", "then", "time", "until", "while"]);
var quoteWord = (format, value, program) => {
  switch (format) {
    case "posix":
      return program && reservedWords.has(value) ? `'${value}'` : quotePosix(value);
    case "powershell":
      return quotePowerShell(value);
    case "windows":
      return program && !value.includes('"') ? quoteWindowsProgram(value) : quoteWindowsArgument(value);
  }
};
var joinWords = (format, quoted) => format === "powershell" ? `& ${quoted.join(" ")}` : quoted.join(" ");
var posixSafe = /^[A-Za-z0-9_@+:,./-]+$/;
var quotePosix = (value) => posixSafe.test(value) ? value : `'${value.replace(/['\\]/g, (char) => `'\\${char}'`)}'`;
var quotePowerShell = (value) => `'${value.replace(/['\u2018\u2019\u201A\u201B]/g, "$&$&")}'`;
var windowsNeedsQuotes = /[ \t\n\v"]/;
var quoteWindowsArgument = (value) => {
  if (value.length > 0 && !windowsNeedsQuotes.test(value))
    return value;
  let out = '"';
  let backslashes = 0;
  for (const char of value) {
    if (char === "\\") {
      backslashes++;
    } else if (char === '"') {
      out += "\\".repeat(backslashes * 2 + 1) + '"';
      backslashes = 0;
    } else {
      out += "\\".repeat(backslashes) + char;
      backslashes = 0;
    }
  }
  return out + "\\".repeat(backslashes * 2) + '"';
};
var quoteWindowsProgram = (value) => value.length > 0 && !/[ \t]/.test(value) ? value : `"${value}"`;
var controlCharacters = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g;
var controlEscapes = {
  "\n": "\\n",
  "\r": "\\r",
  "\t": "\\t"
};
var escapeControlCharacters = (value) => value.replace(controlCharacters, (char) => controlEscapes[char] ?? `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`);
var operators = "|&;<>()";
var globs = "*?[";
var expansionStart = /[A-Za-z_0-9{(@*#?$!'"-]/;
var quotedExpansionStart = /[A-Za-z_0-9{(@*#?$!-]/;
var assignmentName = /^[A-Za-z_][A-Za-z0-9_]*\+?$/;
var isBlank = (char) => char === " " || char === "\t" || char === `
`;
var unsupportedSyntax = (char, next, wordStart) => {
  if (operators.includes(char))
    return `The operator "${char}" needs a shell`;
  if (char === "`")
    return "Command substitution needs a shell";
  if (char === "$" && next !== undefined && expansionStart.test(next))
    return `The expansion "$${next}" needs a shell`;
  if (globs.includes(char))
    return `The glob character "${char}" needs a shell`;
  if (!wordStart)
    return;
  if (char === "#")
    return "A comment needs a shell";
  if (char === "~")
    return "Tilde expansion needs a shell";
  if (char === "=" && next !== undefined && !isBlank(next))
    return 'A leading "=" is expanded by zsh';
  return;
};
var parseTemplate = (texts, values) => {
  const words = [];
  let word = [];
  let plain = true;
  let braceDepth = 0;
  let quote = undefined;
  let quotePart = 0;
  let part = 0;
  const error = (reason, message, at = part) => fail2(new CommandLineError({
    reason,
    message: `${message} in template part ${at}`
  }));
  const endWord = () => {
    if (word.length === 0)
      return;
    const value = word.map(unwrap5).join("");
    words.push(word.length === 1 && isRedacted(word[0]) ? word[0] : word.some(isRedacted) ? make10(value) : value);
    word = [];
    plain = true;
    braceDepth = 0;
  };
  const scan = (text) => {
    for (let i = 0;i < text.length; i++) {
      const char = text[i];
      const next = text[i + 1];
      if (quote === "'") {
        if (char === "'")
          quote = undefined;
        else
          word.push(char);
      } else if (quote === '"') {
        if (char === '"') {
          quote = undefined;
        } else if (char === "\\" && next !== undefined && '$`"\\\n'.includes(next)) {
          if (next !== `
`)
            word.push(next);
          i++;
        } else if (char === "`") {
          return error("UnsupportedSyntax", "Command substitution needs a shell");
        } else if (char === "$" && next !== undefined && quotedExpansionStart.test(next)) {
          return error("UnsupportedSyntax", `The expansion "$${next}" needs a shell`);
        } else {
          word.push(char);
        }
      } else if (isBlank(char)) {
        endWord();
      } else if (char === "\\") {
        if (next === undefined)
          return error("InvalidEscape", "A trailing backslash escapes nothing");
        if (next !== `
`) {
          word.push(next);
          plain = false;
        }
        i++;
      } else if (char === "'" || char === '"') {
        quote = char;
        quotePart = part;
        word.push("");
        plain = false;
      } else {
        const unsupported = unsupportedSyntax(char, next, word.length === 0);
        if (unsupported !== undefined)
          return error("UnsupportedSyntax", unsupported);
        if (char === "{") {
          braceDepth++;
        } else if (char === "}") {
          if (braceDepth > 0)
            braceDepth--;
        } else if (braceDepth > 0 && (char === "," || char === "." && next === ".")) {
          return error("UnsupportedSyntax", "Brace expansion needs a shell");
        } else if (char === "=" && words.length === 0 && plain && assignmentName.test(word.join(""))) {
          return error("UnsupportedSyntax", "A variable assignment needs a shell");
        }
        word.push(char);
      }
    }
    return;
  };
  for (;part < texts.length; part++) {
    const failure = scan(texts[part]);
    if (failure !== undefined)
      return failure;
    if (part === values.length)
      break;
    const expression = values[part];
    if (Array.isArray(expression)) {
      const after = texts[part + 1][0];
      if (word.length > 0 || (after === undefined ? part + 1 < values.length : !isBlank(after))) {
        return error("UnsupportedSyntax", "An interpolated array must be a separate argument");
      }
      for (const item of expression)
        words.push(toWord(item));
    } else {
      word.push(toWord(expression));
      plain = false;
    }
  }
  if (quote !== undefined)
    return error("UnterminatedQuote", "The quote is not closed", quotePart);
  endWord();
  return succeed2(words);
};

// node_modules/effect/dist/process/ChildProcess.js
var TypeId35 = "~effect/process/ChildProcess";
var Proto8 = {
  .../* @__PURE__ */ Prototype2({
    label: "Command",
    evaluate(fiber) {
      return getUnsafe(fiber.context, ChildProcessSpawner).spawn(this);
    }
  }),
  [TypeId35]: TypeId35
};
var makeStandardCommand = (command, args, options) => Object.assign(Object.create(Proto8), {
  _tag: "StandardCommand",
  command,
  args,
  options
});
var make31 = function make(...args) {
  if (isTemplateString(args[0])) {
    const [templates, ...expressions] = args;
    const [command, cmdArgs] = parseTemplate2(templates, expressions);
    return makeStandardCommand(command, cmdArgs, {});
  }
  if (typeof args[0] === "object" && !Array.isArray(args[0]) && !isTemplateString(args[0])) {
    const options = args[0];
    return function(templates, ...expressions) {
      if (options.shell !== undefined && options.shell !== false) {
        return makeStandardCommand(shellScript(templates, expressions), [], options);
      }
      const [command, cmdArgs] = parseTemplate2(templates, expressions);
      return makeStandardCommand(command, cmdArgs, options);
    };
  }
  if (typeof args[0] === "string" && !Array.isArray(args[1])) {
    const [command, options = {}] = args;
    return makeStandardCommand(command, [], options);
  }
  const [command, cmdArgs = [], options = {}] = args;
  return makeStandardCommand(command, cmdArgs, options);
};
var isTemplateString = (u) => Array.isArray(u) && ("raw" in u) && Array.isArray(u.raw);
var parseFdName = (name) => {
  const match = /^fd(\d+)$/.exec(name);
  if (match === null)
    return;
  const fd = parseInt(match[1], 10);
  return fd >= 3 ? fd : undefined;
};
var fdName = (fd) => `fd${fd}`;
var parseTemplate2 = (templates, expressions) => {
  const [program = "", ...args] = getOrThrow(template(templates, ...expressions));
  if (typeof program !== "string") {
    throw new CommandLineError({
      reason: "InvalidArgument",
      message: "The program name of a command cannot be Redacted"
    });
  }
  return [program, args];
};
var shellScript = (templates, expressions) => {
  if (expressions.length > 0) {
    throw new CommandLineError({
      reason: "UnsupportedSyntax",
      message: "A shell template cannot interpolate values; build the script with CommandLine.quote"
    });
  }
  const script = templates[0];
  if (script === undefined) {
    throw new CommandLineError({
      reason: "InvalidEscape",
      message: "Template part 0 contains an invalid escape sequence"
    });
  }
  return script;
};

// node_modules/@effect/platform-node-shared/dist/NodeChildProcessSpawner.js
import * as NodeChildProcess from "node:child_process";
import { PassThrough } from "node:stream";

// node_modules/@effect/platform-node-shared/dist/internal/nodeChildProcessSpawner.js
var buildSpawnOptions = (options, base, platform) => {
  const detached = options.detached ?? platform !== "win32";
  return {
    ...base,
    detached,
    shell: options.shell,
    windowsHide: options.windowsHide ?? !detached
  };
};

// node_modules/@effect/platform-node-shared/dist/internal/utils.js
var handleErrnoException = (module, method) => (err, [path]) => {
  let reason = "Unknown";
  switch (err.code) {
    case "ENOENT":
      reason = "NotFound";
      break;
    case "EACCES":
    case "EPERM":
      reason = "PermissionDenied";
      break;
    case "EEXIST":
      reason = "AlreadyExists";
      break;
    case "EISDIR":
      reason = "BadResource";
      break;
    case "ENOTDIR":
      reason = "BadResource";
      break;
    case "EBUSY":
      reason = "Busy";
      break;
    case "ENOTEMPTY":
      reason = "DirectoryNotEmpty";
      break;
    case "ELOOP":
      reason = "BadResource";
      break;
  }
  return systemError({
    _tag: reason,
    module,
    method,
    pathOrDescriptor: path,
    syscall: err.syscall,
    cause: err
  });
};

// node_modules/@effect/platform-node-shared/dist/NodeSink.js
import { finished } from "node:stream";

// node_modules/@effect/platform-node-shared/dist/internal/stream.js
var destroyStream = (stream, cleanup, onDestroyed) => {
  if (!("closed" in stream)) {
    cleanup();
    onDestroyed?.();
    return;
  }
  const onDone = () => {
    clearImmediate(immediate);
    stream.off("error", onDone);
    stream.off("close", onDone);
    onDestroyed?.();
  };
  const onClosed = () => {
    if (stream.closed) {
      onDone();
    } else {
      immediate = setImmediate(onClosed);
      if (!onDestroyed)
        immediate.unref();
    }
  };
  let immediate = setImmediate(onClosed);
  if (!onDestroyed)
    immediate.unref();
  stream.once("error", onDone);
  stream.once("close", onDone);
  cleanup();
  if (!stream.closed) {
    stream.destroy();
  }
};

// node_modules/@effect/platform-node-shared/dist/NodeSink.js
var fromWritable = (options) => fromChannel2(mapDone(fromWritableChannel(options), (_) => [_]));
var fromWritableChannel = (options) => fromTransform((pull) => {
  const writable = options.evaluate();
  const write = pullIntoWritable({
    ...options,
    writable,
    pull
  });
  return succeed6(options.endOnDone === false ? write : onError2(write, (cause) => isDoneCause(cause) ? void_3 : releaseWritable(writable)));
});
var releaseWritable = (writable) => callback2((resume) => {
  const onDestroyed = () => resume(void_3);
  if (writable.closed) {
    const cleanup = finished(writable, {
      readable: false
    }, () => {
      cleanup();
      onDestroyed();
    });
  } else {
    destroyStream(writable, constVoid, onDestroyed);
  }
});
var pullIntoWritable = (options) => withFiber2((fiber) => {
  const dispatcher = fiber.currentDispatcher;
  const completion = makeUnsafe2();
  const failure = makeUnsafe2();
  const onError = (error) => doneUnsafe(failure, failSync2(() => options.onError(error)));
  let errorEmitted = false;
  const onStreamError = (error) => {
    errorEmitted = true;
    onError(error);
  };
  options.writable.on("error", onStreamError);
  const cleanup = finished(options.writable, {
    readable: false
  }, (error) => {
    if (error) {
      onError(error);
    } else {
      doneUnsafe(completion, void_3);
    }
  });
  return options.pull.pipe(flatMap3((chunk) => {
    let i = 0;
    return callback2((resume) => {
      let cancelled = false;
      const onFinish = () => dispatcher.scheduleTask(loop, 0);
      const loop = () => {
        options.writable.off("drain", loop);
        options.writable.off("finish", onFinish);
        for (;i < chunk.length; ) {
          if (cancelled) {
            return;
          }
          const success = options.writable.write(chunk[i++], options.encoding, (error) => {
            if (!error)
              return;
            if (options.writable.closed) {
              onError(error);
            } else {
              dispatcher.scheduleTask(() => onError(error), 0);
            }
          });
          if (!success) {
            if (!cancelled) {
              options.writable.once("drain", loop);
              options.writable.once("finish", onFinish);
            }
            return;
          }
        }
        if (!cancelled) {
          resume(void_3);
        }
      };
      loop();
      return sync3(() => {
        cancelled = true;
        options.writable.off("drain", loop);
        options.writable.off("finish", onFinish);
      });
    });
  }), forever3({
    disableYield: true
  }), options.endOnDone !== false ? catchDone((_) => {
    options.writable.end();
    return andThen2(_await(completion), done2(_));
  }) : identity, raceFirst2(_await(failure)), ensuring2(sync3(() => {
    cleanup();
    const removeErrorListener = () => {
      options.writable.off("error", onStreamError);
      options.writable.off("error", removeErrorListener);
      options.writable.off("close", removeErrorListener);
    };
    if (options.writable.errored && !options.writable.closed && !errorEmitted) {
      options.writable.once("error", removeErrorListener);
      options.writable.once("close", removeErrorListener);
    } else {
      removeErrorListener();
    }
  })));
});

// node_modules/@effect/platform-node-shared/dist/NodeStream.js
import { finished as finished2, Readable } from "node:stream";
var fromReadable = (options) => fromChannel3(fromReadableChannel(options));
var fromReadableChannel = (options) => fromTransform((_, scope) => readableToPullUnsafe({
  scope,
  readable: options.evaluate(),
  onError: options.onError ?? defaultOnError,
  chunkSize: options.chunkSize,
  readSize: options.readSize,
  closeOnDone: options.closeOnDone
}));
var readableToPullUnsafe = (options) => {
  const readable = options.readable;
  const chunkSize = options.chunkSize ?? 4096;
  const closeOnDone = options.closeOnDone ?? true;
  const exit = options.exit ?? make17(undefined);
  const latch = options.latch ?? makeUnsafe5(false);
  function onReadable() {
    latch.openUnsafe();
  }
  readable.on("readable", onReadable);
  const cleanup = finished2(readable, {
    readable: true,
    writable: false
  }, (error) => {
    exit.current ??= fail5(error ? options.onError(error) : Done2());
    latch.openUnsafe();
  });
  const pull = suspend2(function loop() {
    let item = options.readable.read(options.readSize);
    if (item === null) {
      if (exit.current) {
        return exit.current;
      }
      if (readable.readableEnded) {
        return fail7(Done2());
      }
      latch.closeUnsafe();
      return flatMap3(latch.await, loop);
    }
    const chunk = of(item);
    while (chunk.length < chunkSize) {
      item = options.readable.read(options.readSize);
      if (item === null)
        break;
      chunk.push(item);
    }
    return succeed6(chunk);
  });
  return as2(addFinalizer2(options.scope, sync3(() => {
    readable.off("readable", onReadable);
    if (closeOnDone) {
      destroyStream(readable, cleanup);
    } else {
      cleanup();
    }
  })), pull);
};
var defaultOnError = (error) => new UnknownError2(error);

// node_modules/@effect/platform-node-shared/dist/NodeChildProcessSpawner.js
var toError = (error) => error instanceof globalThis.Error ? error : new globalThis.Error(String(error));
var toPlatformError = (method, error, command) => {
  const {
    commands
  } = flattenCommand(command);
  const format = globalThis.process.platform === "win32" ? "windows" : "posix";
  const commandStr = commands.map((cmd) => display([cmd.command, ...cmd.args], {
    format
  })).join(" | ");
  return handleErrnoException("ChildProcess", method)(error, [commandStr]);
};
var unwrap6 = (value) => isRedacted(value) ? value2(value) : value;
var findNulCharacter = (command) => {
  if (command.command.includes("\x00"))
    return "The command contains a NUL character";
  const index = command.args.findIndex((arg) => unwrap6(arg).includes("\x00"));
  if (index !== -1)
    return `Argument ${index + 1} contains a NUL character`;
  for (const [name, value] of Object.entries(command.options.env ?? {})) {
    if (value !== undefined && unwrap6(value).includes("\x00")) {
      return `The environment variable ${name} contains a NUL character`;
    }
  }
  return;
};
var makePipeline = () => ({
  failure: makeUnsafe2(),
  feeders: []
});
var settlePipeline = (pipeline, exitStatus) => cached2(raceFirst2(_await(pipeline.failure), tap2(exitStatus, () => awaitAll(pipeline.feeders))).pipe(flatMap3((status) => isDoneUnsafe(pipeline.failure) ? _await(pipeline.failure) : succeed6(status))));
var toExitCode = (status, command) => {
  if (status._tag === "Exited") {
    return succeed6(status.code);
  }
  const error = new globalThis.Error(`Process interrupted due to receipt of signal: '${status.signal}'`);
  return fail7(toPlatformError("exitCode", error, command));
};
var processGroupGraceMillis = 1000;
var processGroupPollIntervalMillis = 10;
var handleInputErrors = (writable) => {
  const onError = () => {};
  writable.on("error", onError);
  writable.once("close", () => writable.off("error", onError));
};
var hasExited = (childProcess) => childProcess.exitCode !== null || childProcess.signalCode !== null;
var ownsProcessGroup = (command) => globalThis.process.platform !== "win32" && command.options.detached !== false;
var isUnsignallableProcessGroup = (error) => error?.code === "EPERM";
var isProcessAlive = (command, childProcess) => {
  if (childProcess.lost === true) {
    return false;
  }
  if (!hasExited(childProcess)) {
    return true;
  }
  if (!ownsProcessGroup(command)) {
    return false;
  }
  try {
    globalThis.process.kill(-childProcess.pid, 0);
    return true;
  } catch (error) {
    return isUnsignallableProcessGroup(error);
  }
};
var taskkill = (childProcess, onExit = () => {}) => {
  if (hasExited(childProcess)) {
    onExit(null);
    return;
  }
  NodeChildProcess.execFile("taskkill", ["/pid", String(childProcess.pid), "/T", "/F"], {
    windowsHide: true
  }, onExit);
};
var spawnDirect = (command, args, options, halfOpen) => {
  const childProcess = NodeChildProcess.spawn(command, args, options);
  for (const fd of halfOpen) {
    const stream = childProcess.stdio[fd];
    if (stream && "allowHalfOpen" in stream)
      stream.allowHalfOpen = true;
  }
  return childProcess;
};
var makeWith = /* @__PURE__ */ fnUntraced2(function* (prepareSpawn, supportsInheritedFds) {
  const fs = yield* FileSystem;
  const path = yield* Path;
  const resolveWorkingDirectory = fnUntraced2(function* (options) {
    if (isUndefined(options.cwd))
      return;
    yield* fs.access(options.cwd);
    return path.resolve(options.cwd);
  });
  const resolveEnvironment = (options) => {
    if (options.env === undefined)
      return;
    const env = options.extendEnv === true ? {
      ...globalThis.process.env
    } : {};
    for (const [key, value] of Object.entries(options.env)) {
      if (value === undefined)
        delete env[key];
      else
        env[key] = unwrap6(value);
    }
    return env;
  };
  const inputToStdioOption = (input) => isStream(input) ? "pipe" : input;
  const outputToStdioOption = (input) => isSink(input) ? "pipe" : input;
  const resolveStdinOption = (options) => {
    const defaultConfig = {
      stream: "pipe",
      encoding: "utf-8",
      endOnDone: true
    };
    if (isUndefined(options.stdin)) {
      return defaultConfig;
    }
    if (typeof options.stdin !== "object" || isStream(options.stdin)) {
      return {
        ...defaultConfig,
        stream: options.stdin
      };
    }
    return {
      stream: options.stdin.stream,
      encoding: options.stdin.encoding ?? defaultConfig.encoding,
      endOnDone: options.stdin.endOnDone ?? defaultConfig.endOnDone
    };
  };
  const resolveOutputOption = (options, streamName) => {
    const option = options[streamName];
    if (isUndefined(option)) {
      return {
        stream: "pipe"
      };
    }
    if (typeof option !== "object" || isSink(option)) {
      return {
        stream: option
      };
    }
    return {
      stream: option.stream ?? "pipe"
    };
  };
  const resolveAdditionalFds = (options) => {
    if (isUndefined(options.additionalFds)) {
      return [];
    }
    const result = [];
    for (const [name, config] of Object.entries(options.additionalFds)) {
      const fd = parseFdName(name);
      if (isNotUndefined(fd)) {
        result.push({
          fd,
          config
        });
      }
    }
    return result.sort((a, b) => a.fd - b.fd);
  };
  const buildStdioArray = (stdinConfig, stdoutConfig, stderrConfig, additionalFds) => {
    const stdio = [inputToStdioOption(stdinConfig.stream), outputToStdioOption(stdoutConfig.stream), outputToStdioOption(stderrConfig.stream)];
    if (additionalFds.length === 0) {
      return stdio;
    }
    const maxFd = additionalFds.reduce((max, {
      fd
    }) => Math.max(max, fd), 2);
    for (let i = 3;i <= maxFd; i++) {
      stdio[i] = "ignore";
    }
    for (const {
      config,
      fd
    } of additionalFds) {
      stdio[fd] = typeof config === "number" ? config : "pipe";
    }
    return stdio;
  };
  const findInvalidFd = (stdio) => {
    const fd = stdio.findIndex((io) => typeof io === "number" && (!supportsInheritedFds || !(Number.isInteger(io) && io >= 0)));
    if (fd === -1)
      return;
    if (!supportsInheritedFds) {
      return "Numeric file descriptors are unsupported by NodeChildProcessSpawner.layerProxyProcess";
    }
    return `Invalid ${["stdin", "stdout", "stderr"][fd] ?? fdName(fd)} file descriptor: ${stdio[fd]}`;
  };
  const runInputStream = (stream, sink, inputFailure) => forkScoped2(run2(tapError4(stream, (error) => fail6(inputFailure, error)), sink));
  const sourceFd = (from) => from === "all" ? "all" : from === "stderr" ? 2 : parseFdName(from ?? "stdout") ?? 1;
  const isDiscarded = (forwarded, fd) => forwarded !== undefined && (forwarded === "all" ? fd > 2 : fd !== forwarded);
  const feedUnforwardedSink = (readable, stream, sink, pipeline) => run2(stream, sink).pipe(catchCause2((cause) => failCause3(pipeline.failure, cause)), ensuring2(sync3(() => readable.unpipe().resume())), forkScoped2, map6((fiber) => {
    pipeline.feeders.push(fiber);
  }));
  const setupAdditionalFds = fnUntraced2(function* (command, childProcess, additionalFds, pipeline, forwarded) {
    const inputFailure = pipeline.failure;
    if (additionalFds.length === 0) {
      return {
        getInputFd: () => drain2,
        getOutputFd: () => empty8
      };
    }
    const inputSinks = new Map;
    const outputStreams = new Map;
    const setupInput = (fd, nodeStream, stream) => suspend2(() => {
      let sink = drain2;
      if (nodeStream && "write" in nodeStream) {
        handleInputErrors(nodeStream);
        sink = fromWritable({
          evaluate: () => nodeStream,
          onError: (error) => toPlatformError(`fromWritable(fd${fd})`, toError(error), command)
        });
      }
      if (stream) {
        return map6(runInputStream(stream, sink, inputFailure), () => {
          inputSinks.set(fd, sink);
        });
      }
      inputSinks.set(fd, sink);
      return void_3;
    });
    const setupOutput = (fd, nodeStream, sink) => {
      const discarded = isDiscarded(forwarded, fd);
      if (discarded && !sink) {
        if (nodeStream && "read" in nodeStream)
          nodeStream.on("error", () => {}).resume();
        return void_3;
      }
      let stream = empty8;
      if (nodeStream && "read" in nodeStream) {
        const passThrough = new PassThrough;
        let error = undefined;
        passThrough.on("error", (cause) => {
          error ??= cause;
        });
        nodeStream.on("error", (cause) => passThrough.destroy(cause));
        nodeStream.pipe(passThrough);
        const onError = (cause) => toPlatformError(`fromReadable(fd${fd})`, toError(cause), command);
        stream = suspend4(() => error === undefined ? fromReadable({
          evaluate: () => passThrough,
          onError
        }) : fail10(onError(error)));
      }
      if (discarded) {
        return nodeStream && "read" in nodeStream && sink ? feedUnforwardedSink(nodeStream, stream, sink, pipeline) : void_3;
      }
      if (sink) {
        stream = transduce(stream, sink);
      }
      outputStreams.set(fd, stream);
      return void_3;
    };
    for (const {
      config,
      fd
    } of additionalFds) {
      if (typeof config === "number") {
        continue;
      }
      const nodeStream = childProcess.stdio[fd];
      switch (config.type) {
        case "input": {
          yield* setupInput(fd, nodeStream, config.stream);
          break;
        }
        case "output": {
          yield* setupOutput(fd, nodeStream, config.sink);
          break;
        }
        case "duplex": {
          yield* setupOutput(fd, nodeStream, config.sink);
          yield* setupInput(fd, nodeStream, config.stream);
          break;
        }
      }
    }
    return {
      getInputFd: (fd) => inputSinks.get(fd) ?? drain2,
      getOutputFd: (fd) => outputStreams.get(fd) ?? empty8
    };
  });
  const setupChildStdin = (command, childProcess, config, inputFailure) => suspend2(() => {
    let sink = drain2;
    if (isNotNull(childProcess.stdin)) {
      handleInputErrors(childProcess.stdin);
      sink = fromWritable({
        evaluate: () => childProcess.stdin,
        onError: (error) => toPlatformError("fromWritable(stdin)", toError(error), command),
        endOnDone: config.endOnDone,
        encoding: config.encoding
      });
    }
    if (isStream(config.stream)) {
      return as2(runInputStream(config.stream, sink, inputFailure), sink);
    }
    return succeed6(sink);
  });
  const setupChildOutputStreams = (command, childProcess, stdoutConfig, stderrConfig) => {
    let stdout = childProcess.stdout ? (() => {
      const passThrough = new PassThrough;
      childProcess.stdout.on("error", (error) => passThrough.destroy(error));
      childProcess.stdout.pipe(passThrough);
      return fromReadable({
        evaluate: () => passThrough,
        onError: (error) => toPlatformError("fromReadable(stdout)", toError(error), command)
      });
    })() : empty8;
    let stderr = childProcess.stderr ? (() => {
      const passThrough = new PassThrough;
      childProcess.stderr.on("error", (error) => passThrough.destroy(error));
      childProcess.stderr.pipe(passThrough);
      return fromReadable({
        evaluate: () => passThrough,
        onError: (error) => toPlatformError("fromReadable(stderr)", toError(error), command)
      });
    })() : empty8;
    if (isSink(stdoutConfig.stream)) {
      stdout = transduce(stdout, stdoutConfig.stream);
    }
    if (isSink(stderrConfig.stream)) {
      stderr = transduce(stderr, stderrConfig.stream);
    }
    const all = merge4(stdout, stderr);
    return {
      stdout,
      stderr,
      all
    };
  };
  const spawn = (spawnProcess, command, spawnOptions, halfOpen) => callback2((resume) => {
    const deferred = makeUnsafe2();
    const onError = (error) => {
      const err = toError(error);
      if (command.args.some(isRedacted)) {
        Object.assign(err, {
          spawnargs: [command.command, ...command.args.map((arg) => isRedacted(arg) ? "<redacted>" : arg)]
        });
      }
      resume(fail7(toPlatformError("spawn", err, command)));
    };
    let handle;
    try {
      handle = spawnProcess(command.command, command.args.map(unwrap6), spawnOptions, halfOpen);
    } catch (error) {
      onError(error);
      return;
    }
    handle.on("error", onError);
    handle.on("exit", (...args) => {
      doneUnsafe(deferred, succeed4(args));
    });
    handle.on("lost", (error) => {
      doneUnsafe(deferred, fail5(toPlatformError("exitCode", error, command)));
    });
    handle.on("spawn", () => {
      resume(succeed6([handle, deferred]));
    });
    return sync3(() => {
      handle.kill("SIGTERM");
    });
  });
  const killProcessGroup = (command, childProcess, signal) => {
    if (globalThis.process.platform === "win32") {
      return callback2((resume) => {
        taskkill(childProcess, (error) => {
          if (error) {
            resume(fail7(toPlatformError("kill", toError(error), command)));
          } else {
            resume(void_3);
          }
        });
      });
    }
    return try_3({
      try: () => {
        globalThis.process.kill(-childProcess.pid, signal);
      },
      catch: (error) => toPlatformError("kill", toError(error), command)
    });
  };
  const killProcessGroupOnExit = (childProcess, signal) => {
    try {
      globalThis.process.kill(-childProcess.pid, signal);
    } catch {}
  };
  const killProcess = (command, childProcess, signal) => try_3({
    try: () => {
      if (!childProcess.kill(signal)) {
        throw new globalThis.Error("Failed to kill child process");
      }
    },
    catch: (error) => toPlatformError("kill", toError(error), command)
  });
  const awaitProcessExit = (command, childProcess, timeoutMillis) => callback2((resume) => {
    const deadline = Date.now() + timeoutMillis;
    let timer;
    const stop = () => {
      clearTimeout(timer);
      childProcess.removeListener("exit", poll);
      childProcess.removeListener("lost", poll);
    };
    const poll = () => {
      clearTimeout(timer);
      if (Date.now() >= deadline || !isProcessAlive(command, childProcess)) {
        stop();
        resume(void_3);
        return;
      }
      timer = setTimeout(poll, processGroupPollIntervalMillis);
    };
    childProcess.on("exit", poll);
    childProcess.on("lost", poll);
    poll();
    return sync3(stop);
  });
  const terminateProcessGroup = fnUntraced2(function* (command, childProcess, exitSignal, options) {
    const signalGroup = (signal) => globalThis.process.platform === "win32" || ownsProcessGroup(command) ? killProcessGroup(command, childProcess, signal).pipe(catch_2((error) => hasExited(childProcess) && isUnsignallableProcessGroup(error.cause) ? void_3 : killProcess(command, childProcess, signal))) : killProcess(command, childProcess, signal);
    yield* signalGroup(options?.killSignal ?? "SIGTERM");
    if (isUndefined(options?.forceKillAfter)) {
      yield* _await(exitSignal);
      yield* awaitProcessExit(command, childProcess, processGroupGraceMillis);
    } else {
      yield* awaitProcessExit(command, childProcess, toMillis(options.forceKillAfter));
      if (isProcessAlive(command, childProcess)) {
        yield* signalGroup("SIGKILL");
        yield* awaitProcessExit(command, childProcess, processGroupGraceMillis);
      }
    }
    yield* _await(exitSignal);
  });
  const getSourceStream = (handle, fd) => fd === "all" ? handle.all : fd === 1 ? handle.stdout : fd === 2 ? handle.stderr : handle.getOutputFd(fd);
  const spawnCommand = fnUntraced2(function* (cmd, forwarded, parent) {
    switch (cmd._tag) {
      case "StandardCommand": {
        if (cmd.options.shell !== undefined && cmd.options.shell !== false && cmd.args.length > 0) {
          return yield* fail7(badArgument({
            module: "ChildProcess",
            method: "spawn",
            description: "The shell option cannot be combined with arguments; pass the whole script as the command"
          }));
        }
        const stdinConfig = resolveStdinOption(cmd.options);
        const stdoutConfig = resolveOutputOption(cmd.options, "stdout");
        const stderrConfig = resolveOutputOption(cmd.options, "stderr");
        const resolvedAdditionalFds = resolveAdditionalFds(cmd.options);
        const stdio = buildStdioArray(stdinConfig, stdoutConfig, stderrConfig, resolvedAdditionalFds);
        for (const [fd, config] of [[1, stdoutConfig], [2, stderrConfig]]) {
          if (isDiscarded(forwarded, fd) && !isSink(config.stream) && (stdio[fd] === "pipe" || stdio[fd] === "overlapped")) {
            stdio[fd] = "ignore";
          }
        }
        const invalidArgument = findNulCharacter(cmd) ?? findInvalidFd(stdio);
        if (invalidArgument !== undefined) {
          return yield* fail7(badArgument({
            module: "ChildProcess",
            method: "spawn",
            description: invalidArgument
          }));
        }
        let isReferenced = true;
        const cwd = yield* resolveWorkingDirectory(cmd.options);
        const env = resolveEnvironment(cmd.options);
        const halfOpen = resolvedAdditionalFds.flatMap(({
          config,
          fd
        }) => typeof config === "object" && config.type === "duplex" ? [fd] : []);
        const releaseProcess = fnUntraced2(function* (childProcess, exitSignal) {
          if (childProcess.lost === true || !isReferenced) {
            return;
          }
          if (isDoneUnsafe(exitSignal)) {
            const [code] = yield* orDie2(_await(exitSignal));
            if ((code === 0 || isNull(code)) && !ownsProcessGroup(cmd)) {
              return;
            }
          }
          yield* ignore2(terminateProcessGroup(cmd, childProcess, exitSignal, cmd.options));
        });
        const spawnProcess = yield* prepareSpawn;
        const inputScope = makeUnsafe3();
        const [childProcess, exitSignal] = yield* acquireRelease2(spawn(spawnProcess, cmd, buildSpawnOptions(cmd.options, {
          cwd,
          env,
          stdio
        }, process.platform), halfOpen), ([childProcess, exitSignal], exit) => all2([close(inputScope, exit), releaseProcess(childProcess, exitSignal)], {
          concurrency: "unbounded",
          discard: true
        }));
        const pid = ProcessId(childProcess.pid);
        if (ownsProcessGroup(cmd)) {
          childProcess.on("exit", (code) => {
            if (isReferenced && code !== 0 && isNotNull(code)) {
              killProcessGroupOnExit(childProcess, cmd.options.killSignal ?? "SIGTERM");
            }
          });
        }
        const reref = sync3(() => {
          if (!isReferenced) {
            childProcess.ref();
            isReferenced = true;
          }
        });
        const unref = sync3(() => {
          if (isReferenced) {
            childProcess.unref();
            isReferenced = false;
          }
          return reref;
        });
        const pipeline = parent ?? makePipeline();
        const inputFailure = pipeline.failure;
        const stdin = yield* provide(inputScope)(setupChildStdin(cmd, childProcess, stdinConfig, inputFailure));
        const {
          all,
          stderr,
          stdout
        } = setupChildOutputStreams(cmd, childProcess, isDiscarded(forwarded, 1) ? {} : stdoutConfig, isDiscarded(forwarded, 2) ? {} : stderrConfig);
        for (const [fd, readable, stream, config] of [[1, childProcess.stdout, stdout, stdoutConfig], [2, childProcess.stderr, stderr, stderrConfig]]) {
          if (readable && isDiscarded(forwarded, fd) && isSink(config.stream)) {
            yield* provide(inputScope)(feedUnforwardedSink(readable, stream, config.stream, pipeline));
          }
        }
        const {
          getInputFd,
          getOutputFd
        } = yield* provide(inputScope)(setupAdditionalFds(cmd, childProcess, resolvedAdditionalFds, pipeline, forwarded));
        const isRunning = suspend2(() => isDoneUnsafe(exitSignal) ? as2(_await(exitSignal), false) : succeed6(true));
        const exitStatus = flatMap3(raceFirst2(_await(exitSignal), _await(inputFailure)), ([code, signal]) => {
          if (isDoneUnsafe(inputFailure)) {
            return _await(inputFailure);
          }
          if (isNotNull(code)) {
            return succeed6({
              _tag: "Exited",
              code: ExitCode(code)
            });
          }
          return succeed6({
            _tag: "Signaled",
            signal
          });
        });
        const exitCode = flatMap3(exitStatus, (status) => toExitCode(status, cmd));
        const kill = (options) => terminateProcessGroup(cmd, childProcess, exitSignal, options);
        return makeHandle({
          pid,
          exitCode,
          exitStatus,
          isRunning,
          kill,
          stdin,
          stdout,
          stderr,
          all,
          getInputFd,
          getOutputFd,
          unref
        });
      }
      case "PipedCommand": {
        const {
          commands,
          pipeOptions
        } = flattenCommand(cmd);
        const [root, ...pipeline] = commands;
        const forwarded = pipeOptions.map((options) => sourceFd(options.from));
        const state = makePipeline();
        const handles = [yield* spawnCommand(root, forwarded[0], state)];
        for (let i = 0;i < pipeline.length; i++) {
          const command = pipeline[i];
          const options = pipeOptions[i] ?? {};
          const stdinConfig = resolveStdinOption(command.options);
          const sourceStream = getSourceStream(handles[handles.length - 1], forwarded[i]);
          const fd = parseFdName(options.to ?? "stdin");
          let stageOptions;
          if (isNotUndefined(fd)) {
            const fdName2 = fdName(fd);
            const existingFds = command.options.additionalFds ?? {};
            const existingFd = existingFds[fdName2];
            const fdConfig = typeof existingFd === "object" && existingFd.type === "duplex" ? {
              ...existingFd,
              stream: sourceStream
            } : {
              type: "input",
              stream: sourceStream
            };
            stageOptions = {
              ...command.options,
              additionalFds: {
                ...existingFds,
                [fdName2]: fdConfig
              }
            };
          } else {
            stageOptions = {
              ...command.options,
              stdin: {
                ...stdinConfig,
                stream: sourceStream
              }
            };
          }
          handles.push(yield* spawnCommand(make31(command.command, command.args, stageOptions), forwarded[i + 1], state));
        }
        const handle = handles[handles.length - 1];
        const exitStatus = yield* settlePipeline(state, handle.exitStatus);
        const kill = (options) => forEach2([...handles].reverse(), (handle) => ignore2(handle.kill(options)), {
          discard: true
        });
        const unref = gen2(function* () {
          const rerefs = [];
          for (const handle of handles) {
            rerefs.push(yield* handle.unref);
          }
          return forEach2([...rerefs].reverse(), (reref) => reref, {
            discard: true
          });
        });
        return makeHandle({
          pid: handle.pid,
          exitCode: flatMap3(exitStatus, (status) => toExitCode(status, commands[commands.length - 1])),
          exitStatus,
          isRunning: handle.isRunning,
          kill,
          stdin: handles[0].stdin,
          stdout: handle.stdout,
          stderr: handle.stderr,
          all: handle.all,
          getInputFd: handle.getInputFd,
          getOutputFd: handle.getOutputFd,
          unref
        });
      }
    }
  });
  return make30((command) => spawnCommand(command));
});
var layer = /* @__PURE__ */ effect(ChildProcessSpawner, /* @__PURE__ */ makeWith(/* @__PURE__ */ succeed6(spawnDirect), true));
var flattenCommand = (command) => {
  const commands = [];
  const pipeOptions = [];
  const flatten = (cmd) => {
    switch (cmd._tag) {
      case "StandardCommand": {
        commands.push(cmd);
        break;
      }
      case "PipedCommand": {
        flatten(cmd.left);
        pipeOptions.push(cmd.options);
        flatten(cmd.right);
        break;
      }
    }
  };
  flatten(command);
  if (commands.length === 0) {
    throw new Error("flattenCommand produced empty commands array");
  }
  const [first, ...rest] = commands;
  const nonEmptyCommands = [first, ...rest];
  return {
    commands: nonEmptyCommands,
    pipeOptions
  };
};

// node_modules/@effect/platform-node-shared/dist/NodeFileSystem.js
import * as Crypto from "node:crypto";
import * as NFS from "node:fs";
import * as OS from "node:os";
import * as Path2 from "node:path";
var handleBadArgument = (method) => (err) => badArgument({
  module: "FileSystem",
  method,
  description: err.message ?? String(err)
});
var bigintToNumber = (value, field) => {
  const number = Number(value);
  if (!Number.isSafeInteger(number)) {
    throw new RangeError(`${field} exceeds the safe integer range: ${value}`);
  }
  return number;
};
var bigintToNumberOption = (value) => flatMap(fromNullishOr(value), toNumber);
var toUint64 = (value) => BigInt.asUintN(64, value);
var toUint64Option = (value) => map(fromNullishOr(value), toUint64);
var positionToNumber = (position, method) => try_3({
  try: () => bigintToNumber(position, "position"),
  catch: handleBadArgument(method)
});
var access2 = /* @__PURE__ */ (() => {
  const nodeAccess = /* @__PURE__ */ effectify(NFS.access, /* @__PURE__ */ handleErrnoException("FileSystem", "access"), /* @__PURE__ */ handleBadArgument("access"));
  return (path, options) => {
    let mode = NFS.constants.F_OK;
    if (options?.readable) {
      mode |= NFS.constants.R_OK;
    }
    if (options?.writable) {
      mode |= NFS.constants.W_OK;
    }
    return nodeAccess(path, mode);
  };
})();
var copy2 = /* @__PURE__ */ (() => {
  const nodeCp = /* @__PURE__ */ effectify(NFS.cp, /* @__PURE__ */ handleErrnoException("FileSystem", "copy"), /* @__PURE__ */ handleBadArgument("copy"));
  return (fromPath, toPath, options) => nodeCp(fromPath, toPath, {
    force: options?.overwrite ?? false,
    preserveTimestamps: options?.preserveTimestamps ?? false,
    verbatimSymlinks: true,
    recursive: true
  });
})();
var copyFile2 = /* @__PURE__ */ (() => {
  const nodeCopyFile = /* @__PURE__ */ effectify(NFS.copyFile, /* @__PURE__ */ handleErrnoException("FileSystem", "copyFile"), /* @__PURE__ */ handleBadArgument("copyFile"));
  return (fromPath, toPath) => nodeCopyFile(fromPath, toPath);
})();
var chmod2 = /* @__PURE__ */ (() => {
  const nodeChmod = /* @__PURE__ */ effectify(NFS.chmod, /* @__PURE__ */ handleErrnoException("FileSystem", "chmod"), /* @__PURE__ */ handleBadArgument("chmod"));
  return (path, mode) => nodeChmod(path, mode);
})();
var chown2 = /* @__PURE__ */ (() => {
  const nodeChown = /* @__PURE__ */ effectify(NFS.chown, /* @__PURE__ */ handleErrnoException("FileSystem", "chown"), /* @__PURE__ */ handleBadArgument("chown"));
  return (path, uid, gid) => nodeChown(path, uid, gid);
})();
var link3 = /* @__PURE__ */ (() => {
  const nodeLink = /* @__PURE__ */ effectify(NFS.link, /* @__PURE__ */ handleErrnoException("FileSystem", "link"), /* @__PURE__ */ handleBadArgument("link"));
  return (existingPath, newPath) => nodeLink(existingPath, newPath);
})();
var makeDirectory = /* @__PURE__ */ (() => {
  const nodeMkdir = /* @__PURE__ */ effectify(NFS.mkdir, /* @__PURE__ */ handleErrnoException("FileSystem", "makeDirectory"), /* @__PURE__ */ handleBadArgument("makeDirectory"));
  return (path, options) => nodeMkdir(path, {
    recursive: options?.recursive ?? false,
    mode: options?.mode
  });
})();
var makeTempDirectoryFactory = (method) => {
  const nodeMkdtemp = effectify(NFS.mkdtemp, handleErrnoException("FileSystem", method), handleBadArgument(method));
  return (options) => suspend2(() => {
    const prefix = options?.prefix ?? "";
    const directory = typeof options?.directory === "string" ? Path2.join(options.directory, ".") : OS.tmpdir();
    return nodeMkdtemp(prefix ? Path2.join(directory, prefix) : directory + "/");
  });
};
var makeTempDirectory = /* @__PURE__ */ makeTempDirectoryFactory("makeTempDirectory");
var isEisdir = (error) => error.reason.cause?.code === "ERR_FS_EISDIR";
var removeFactory = (method) => {
  const nodeRm = effectify(NFS.rm, handleErrnoException("FileSystem", method), handleBadArgument(method));
  const nodeRmdir = effectify(NFS.rmdir, handleErrnoException("FileSystem", method), handleBadArgument(method));
  return (path, options) => {
    const force = options?.force ?? false;
    const effect = nodeRm(path, {
      recursive: options?.recursive ?? false,
      force
    });
    if (options?.recursive)
      return effect;
    return catchIf2(effect, isEisdir, () => {
      const rmdir = nodeRmdir(path);
      return force ? catchIf2(rmdir, (error) => error.reason._tag === "NotFound", () => void_3) : rmdir;
    });
  };
};
var remove2 = /* @__PURE__ */ removeFactory("remove");
var makeTempDirectoryScoped = /* @__PURE__ */ (() => {
  const makeDirectory = /* @__PURE__ */ makeTempDirectoryFactory("makeTempDirectoryScoped");
  const removeDirectory = /* @__PURE__ */ removeFactory("makeTempDirectoryScoped");
  return (options) => acquireRelease2(makeDirectory(options), (directory) => orDie2(removeDirectory(directory, {
    recursive: true,
    force: true
  })));
})();
var openFlagBits = (flag) => {
  const {
    O_APPEND,
    O_CREAT,
    O_EXCL,
    O_RDONLY,
    O_RDWR,
    O_TRUNC,
    O_WRONLY
  } = NFS.constants;
  switch (flag) {
    case "r":
      return O_RDONLY;
    case "r+":
      return O_RDWR;
    case "w":
      return O_TRUNC | O_CREAT | O_WRONLY;
    case "wx":
      return O_TRUNC | O_CREAT | O_WRONLY | O_EXCL;
    case "w+":
      return O_TRUNC | O_CREAT | O_RDWR;
    case "wx+":
      return O_TRUNC | O_CREAT | O_RDWR | O_EXCL;
    case "a":
      return O_APPEND | O_CREAT | O_WRONLY;
    case "ax":
      return O_APPEND | O_CREAT | O_WRONLY | O_EXCL;
    case "a+":
      return O_APPEND | O_CREAT | O_RDWR;
    case "ax+":
      return O_APPEND | O_CREAT | O_RDWR | O_EXCL;
  }
};
var noFollowFlags = (method, flag) => suspend2(() => {
  const {
    O_NOFOLLOW
  } = NFS.constants;
  if (process.platform === "win32" || typeof O_NOFOLLOW !== "number" || O_NOFOLLOW === 0) {
    return fail7(badArgument({
      module: "FileSystem",
      method,
      description: "noFollow is not supported on this platform"
    }));
  }
  return succeed6(openFlagBits(flag) | O_NOFOLLOW);
});
var openFactory = (method) => {
  const nodeOpen = effectify(NFS.open, handleErrnoException("FileSystem", method), handleBadArgument(method));
  const nodeClose = effectify(NFS.close, handleErrnoException("FileSystem", method), handleBadArgument(method));
  return (path, options) => pipe(acquireRelease2(options?.noFollow === true ? flatMap3(noFollowFlags(method, options.flag ?? "r"), (flags) => nodeOpen(path, flags, options.mode)) : nodeOpen(path, options?.flag ?? "r", options?.mode), (fd) => orDie2(nodeClose(fd))), map6((fd) => makeFile(fd, options?.flag?.startsWith("a") ?? false)));
};
var open2 = /* @__PURE__ */ openFactory("open");
var isEspipe = (error) => error.reason.cause?.code === "ESPIPE";
var negativePosition = (method) => badArgument({
  module: "FileSystem",
  method,
  description: "Cannot read before the start of the file"
});
var makeFile = /* @__PURE__ */ (() => {
  const nodeReadFactory = (method) => effectify(NFS.read, handleErrnoException("FileSystem", method), handleBadArgument(method));
  const nodeRead = /* @__PURE__ */ nodeReadFactory("read");
  const nodeReadAlloc = /* @__PURE__ */ nodeReadFactory("readAlloc");
  const nodeStat = /* @__PURE__ */ effectify(NFS.fstat, /* @__PURE__ */ handleErrnoException("FileSystem", "stat"), /* @__PURE__ */ handleBadArgument("stat"));
  const nodeTruncate = /* @__PURE__ */ effectify(NFS.ftruncate, /* @__PURE__ */ handleErrnoException("FileSystem", "truncate"), /* @__PURE__ */ handleBadArgument("truncate"));
  const nodeSync = /* @__PURE__ */ effectify(NFS.fsync, /* @__PURE__ */ handleErrnoException("FileSystem", "sync"), /* @__PURE__ */ handleBadArgument("sync"));
  const nodeWriteFactory = (method) => {
    const write2 = effectify(NFS.write, handleErrnoException("FileSystem", method), handleBadArgument(method));
    return (fd, buffer, position) => write2(fd, buffer, 0, buffer.length, position);
  };
  const nodeWrite = /* @__PURE__ */ nodeWriteFactory("write");
  const nodeWriteAll = /* @__PURE__ */ nodeWriteFactory("writeAll");

  class FileImpl {
    [FileTypeId];
    fd;
    append;
    position = /* @__PURE__ */ BigInt(0);
    sequential = false;
    constructor(fd, append) {
      this[FileTypeId] = FileTypeId;
      this.fd = fd;
      this.append = append;
    }
    get stat() {
      return flatMap3(nodeStat(this.fd, {
        bigint: true
      }), makeFileInfo);
    }
    get sync() {
      return nodeSync(this.fd);
    }
    atCursor(f) {
      return suspend2(() => {
        if (this.sequential) {
          return f(null);
        }
        const position = this.position;
        return catchIf2(map6(f(position), (bytes) => {
          this.position = position + BigInt(bytes);
          return bytes;
        }), isEspipe, () => {
          this.sequential = true;
          return f(null);
        });
      });
    }
    writeOnce(method, write, buffer) {
      return this.append ? suspend2(() => write(this.fd, buffer, undefined)) : this.atCursor((position) => position === null ? write(this.fd, buffer, undefined) : flatMap3(positionToNumber(position, method), (position) => write(this.fd, buffer, position)));
    }
    seek(offset, from) {
      return suspend2(() => {
        const position = from === "start" ? offset : this.position + offset;
        if (position < BigInt(0)) {
          return fail7(badArgument({
            module: "FileSystem",
            method: "seek",
            description: "Cannot seek before the start of the file"
          }));
        }
        this.position = position;
        return succeed6(position);
      });
    }
    read(buffer, options) {
      return suspend2(() => {
        const explicit = options?.position;
        if (explicit === undefined) {
          return this.atCursor((position) => nodeRead(this.fd, {
            buffer,
            position
          }));
        }
        return explicit < BigInt(0) ? fail7(negativePosition("read")) : nodeRead(this.fd, {
          buffer,
          position: explicit
        });
      });
    }
    readAlloc(size, options) {
      return suspend2(() => {
        try {
          if (!Number.isInteger(size) || size < 0) {
            throw new RangeError("size must be a non-negative integer");
          }
          const explicit = options?.position;
          if (explicit !== undefined && explicit < BigInt(0)) {
            return fail7(negativePosition("readAlloc"));
          }
          const buffer = Buffer.allocUnsafeSlow(size);
          const read = (position) => nodeReadAlloc(this.fd, {
            buffer,
            position
          });
          return map6(explicit === undefined ? this.atCursor(read) : read(explicit), (bytesRead) => {
            if (bytesRead === 0) {
              return none2();
            }
            if (bytesRead === size) {
              return some2(buffer);
            }
            const dst = Buffer.allocUnsafeSlow(bytesRead);
            buffer.copy(dst, 0, 0, bytesRead);
            return some2(dst);
          });
        } catch (cause) {
          return fail7(handleBadArgument("readAlloc")(cause));
        }
      });
    }
    truncate(length) {
      return map6(nodeTruncate(this.fd, length || undefined), () => {
        if (!this.append) {
          const len = BigInt(length ?? 0);
          if (this.position > len) {
            this.position = len;
          }
        }
      });
    }
    write(buffer) {
      return this.writeOnce("write", nodeWrite, buffer);
    }
    writeAllChunk(buffer) {
      return flatMap3(this.writeOnce("writeAll", nodeWriteAll, buffer), (bytesWritten) => {
        if (bytesWritten === 0) {
          return fail7(systemError({
            module: "FileSystem",
            method: "writeAll",
            _tag: "WriteZero",
            pathOrDescriptor: this.fd,
            description: "write returned 0 bytes written"
          }));
        }
        return bytesWritten < buffer.length ? this.writeAllChunk(buffer.subarray(bytesWritten)) : void_3;
      });
    }
    writeAll(buffer) {
      return buffer.length === 0 ? void_3 : this.writeAllChunk(buffer);
    }
  }
  return (fd, append) => new FileImpl(fd, append);
})();
var makeTempFileFactory = (method) => {
  const makeDirectory = makeTempDirectoryFactory(method);
  return fnUntraced2(function* (options) {
    const directory = yield* makeDirectory(options);
    const random = Crypto.randomBytes(6).toString("hex");
    const name = Path2.join(directory, options?.suffix ? `${random}${options.suffix}` : random);
    yield* writeFile2(name, new Uint8Array(0));
    return name;
  });
};
var makeTempFile = /* @__PURE__ */ makeTempFileFactory("makeTempFile");
var makeTempFileScoped = /* @__PURE__ */ (() => {
  const makeFile = /* @__PURE__ */ makeTempFileFactory("makeTempFileScoped");
  const removeDirectory = /* @__PURE__ */ removeFactory("makeTempFileScoped");
  return (options) => acquireRelease2(makeFile(options), (file) => orDie2(removeDirectory(Path2.dirname(file), {
    recursive: true,
    force: true
  })));
})();
var readDirectory = (path, options) => tryPromise2({
  try: () => NFS.promises.readdir(path, options),
  catch: (err) => handleErrnoException("FileSystem", "readDirectory")(err, [path])
});
var readDirectoryEntries = (path) => tryPromise2({
  try: () => NFS.promises.readdir(path, {
    withFileTypes: true
  }),
  catch: (err) => handleErrnoException("FileSystem", "readDirectoryEntries")(err, [path])
}).pipe(map6((entries) => entries.map((entry) => ({
  name: entry.name,
  type: fileType(entry)
}))));
var readFile2 = (path) => callback2((resume, signal) => {
  try {
    NFS.readFile(path, {
      signal
    }, (err, data) => {
      if (err) {
        resume(fail7(handleErrnoException("FileSystem", "readFile")(err, [path])));
      } else {
        resume(succeed6(data));
      }
    });
  } catch (err) {
    resume(fail7(handleBadArgument("readFile")(err)));
  }
});
var readLink = /* @__PURE__ */ (() => {
  const nodeReadLink = /* @__PURE__ */ effectify(NFS.readlink, /* @__PURE__ */ handleErrnoException("FileSystem", "readLink"), /* @__PURE__ */ handleBadArgument("readLink"));
  return (path) => nodeReadLink(path);
})();
var realPath = /* @__PURE__ */ (() => {
  const nodeRealPath = /* @__PURE__ */ effectify(process.platform === "win32" ? NFS.realpath.native : NFS.realpath, /* @__PURE__ */ handleErrnoException("FileSystem", "realPath"), /* @__PURE__ */ handleBadArgument("realPath"));
  return (path) => nodeRealPath(path);
})();
var rename2 = /* @__PURE__ */ (() => {
  const nodeRename = /* @__PURE__ */ effectify(NFS.rename, /* @__PURE__ */ handleErrnoException("FileSystem", "rename"), /* @__PURE__ */ handleBadArgument("rename"));
  return (oldPath, newPath) => nodeRename(oldPath, newPath);
})();
var fileType = (stat) => stat.isFile() ? "File" : stat.isDirectory() ? "Directory" : stat.isSymbolicLink() ? "SymbolicLink" : stat.isBlockDevice() ? "BlockDevice" : stat.isCharacterDevice() ? "CharacterDevice" : stat.isFIFO() ? "FIFO" : stat.isSocket() ? "Socket" : "Unknown";
var makeFileInfo = (stat, method = "stat") => try_3({
  try: () => ({
    type: fileType(stat),
    mtime: fromNullishOr(stat.mtime),
    atime: fromNullishOr(stat.atime),
    birthtime: fromNullishOr(stat.birthtime),
    dev: toUint64(stat.dev),
    rdev: toUint64Option(stat.rdev),
    ino: toUint64Option(stat.ino),
    mode: bigintToNumber(stat.mode, "mode"),
    nlink: toUint64Option(stat.nlink),
    uid: bigintToNumberOption(stat.uid),
    gid: bigintToNumberOption(stat.gid),
    size: bytes(stat.size),
    blksize: stat.blksize !== undefined ? some2(bytes(stat.blksize)) : none2(),
    blocks: fromNullishOr(stat.blocks)
  }),
  catch: handleBadArgument(method)
});
var statFactory = (method, nodeStatFn) => {
  const nodeStat = effectify(nodeStatFn, handleErrnoException("FileSystem", method), handleBadArgument(method));
  return (path) => flatMap3(nodeStat(path, {
    bigint: true
  }), (stat) => makeFileInfo(stat, method));
};
var stat2 = /* @__PURE__ */ statFactory("stat", NFS.stat);
var lstat2 = /* @__PURE__ */ statFactory("lstat", NFS.lstat);
var symlink2 = /* @__PURE__ */ (() => {
  const nodeSymlink = /* @__PURE__ */ effectify(NFS.symlink, /* @__PURE__ */ handleErrnoException("FileSystem", "symlink"), /* @__PURE__ */ handleBadArgument("symlink"));
  return (target, path) => nodeSymlink(target, path);
})();
var truncate2 = /* @__PURE__ */ (() => {
  const nodeTruncate = /* @__PURE__ */ effectify(NFS.truncate, /* @__PURE__ */ handleErrnoException("FileSystem", "truncate"), /* @__PURE__ */ handleBadArgument("truncate"));
  return (path, length) => nodeTruncate(path, length);
})();
var utimes2 = /* @__PURE__ */ (() => {
  const nodeUtimes = /* @__PURE__ */ effectify(NFS.utimes, /* @__PURE__ */ handleErrnoException("FileSystem", "utime"), /* @__PURE__ */ handleBadArgument("utime"));
  return (path, atime, mtime) => nodeUtimes(path, atime, mtime);
})();
var watchNode = (path, info, options) => callback3((queue) => acquireRelease2(sync3(() => {
  const directory = info.type === "Directory" ? path : Path2.dirname(path);
  const watcher = NFS.watch(path, {
    recursive: options?.recursive ?? false
  }, (event, path) => {
    if (!path)
      return;
    switch (event) {
      case "rename": {
        runFork2(matchEffect3(stat2(Path2.resolve(directory, path)), {
          onSuccess: (_) => offer(queue, {
            _tag: "Create",
            path
          }),
          onFailure: (_) => offer(queue, {
            _tag: "Remove",
            path
          })
        }));
        return;
      }
      case "change": {
        offerUnsafe(queue, {
          _tag: "Update",
          path
        });
        return;
      }
    }
  });
  watcher.on("error", (error) => {
    failCauseUnsafe(queue, fail4(systemError({
      module: "FileSystem",
      _tag: "Unknown",
      method: "watch",
      pathOrDescriptor: path,
      cause: error
    })));
  });
  watcher.on("close", () => {
    endUnsafe(queue);
  });
  return watcher;
}), (watcher) => sync3(() => watcher.close())).pipe(tap2(() => sync3(() => options?.onReady?.()))));
var watch2 = (backend, path, options) => all2([stat2(path), serviceOption2(WatchBackend)]).pipe(map6(([stat, callerBackend]) => orElse(callerBackend, () => backend).pipe(flatMap((_) => _.register(path, stat, options)), getOrElse(() => watchNode(path, stat, options)))), unwrap4);
var writeFile2 = (path, data, options) => callback2((resume, signal) => {
  try {
    NFS.writeFile(path, data, {
      signal,
      flag: options?.flag,
      mode: options?.mode
    }, (err) => {
      if (err) {
        resume(fail7(handleErrnoException("FileSystem", "writeFile")(err, [path])));
      } else {
        resume(void_3);
      }
    });
  } catch (err) {
    resume(fail7(handleBadArgument("writeFile")(err)));
  }
});
var makeFileSystem = /* @__PURE__ */ map6(/* @__PURE__ */ serviceOption2(WatchBackend), (backend) => make23({
  access: access2,
  chmod: chmod2,
  chown: chown2,
  copy: copy2,
  copyFile: copyFile2,
  link: link3,
  lstat: lstat2,
  makeDirectory,
  makeTempDirectory,
  makeTempDirectoryScoped,
  makeTempFile,
  makeTempFileScoped,
  open: open2,
  readDirectory,
  readDirectoryEntries,
  readFile: readFile2,
  readLink,
  realPath,
  remove: remove2,
  rename: rename2,
  stat: stat2,
  symlink: symlink2,
  truncate: truncate2,
  utimes: utimes2,
  watch(path, options) {
    return watch2(backend, path, options);
  },
  writeFile: writeFile2
}));
var layer2 = /* @__PURE__ */ effect(FileSystem)(makeFileSystem);

// node_modules/@effect/platform-node/dist/NodeFileSystem.js
var layer3 = layer2;

// node_modules/@effect/platform-node-shared/dist/NodePath.js
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";
var fileUrlOps = (windows) => ({
  fromFileUrl: (url) => try_3({
    try: () => NodeUrl.fileURLToPath(url, {
      windows
    }),
    catch: (cause) => new BadArgument({
      module: "Path",
      method: "fromFileUrl",
      cause
    })
  }),
  toFileUrl: (path) => try_3({
    try: () => NodeUrl.pathToFileURL(path, {
      windows
    }),
    catch: (cause) => new BadArgument({
      module: "Path",
      method: "toFileUrl",
      cause
    })
  })
});
var layerPosix = /* @__PURE__ */ succeed5(Path)(/* @__PURE__ */ make24({
  ...NodePath.posix,
  .../* @__PURE__ */ fileUrlOps(false)
}));
var layerWin32 = /* @__PURE__ */ succeed5(Path)(/* @__PURE__ */ make24({
  ...NodePath.win32,
  .../* @__PURE__ */ fileUrlOps(true)
}));
var layer4 = /* @__PURE__ */ succeed5(Path)(/* @__PURE__ */ make24({
  ...NodePath,
  .../* @__PURE__ */ fileUrlOps(undefined)
}));

// node_modules/@effect/platform-node/dist/NodePath.js
var layer5 = layer4;

// node_modules/@effect/platform-node-shared/dist/NodeStdio.js
var pauseStdin = /* @__PURE__ */ sync3(() => {
  process.nextTick(() => {
    if (process.stdin.readableFlowing === null) {
      process.stdin.pause();
    }
  });
});
var layer6 = /* @__PURE__ */ succeed5(Stdio, /* @__PURE__ */ make28({
  args: /* @__PURE__ */ sync3(() => process.argv.slice(2)),
  stdinIsTerminal: /* @__PURE__ */ sync3(() => process.stdin.isTTY === true),
  stdoutIsTerminal: /* @__PURE__ */ sync3(() => process.stdout.isTTY === true),
  stderrIsTerminal: /* @__PURE__ */ sync3(() => process.stderr.isTTY === true),
  stdout: (options) => fromWritable({
    evaluate: () => process.stdout,
    onError: (cause) => systemError({
      module: "Stdio",
      method: "stdout",
      _tag: "Unknown",
      cause
    }),
    endOnDone: options?.endOnDone ?? false
  }),
  stderr: (options) => fromWritable({
    evaluate: () => process.stderr,
    onError: (cause) => systemError({
      module: "Stdio",
      method: "stderr",
      _tag: "Unknown",
      cause
    }),
    endOnDone: options?.endOnDone ?? false
  }),
  stdin: /* @__PURE__ */ unwrap4(/* @__PURE__ */ as2(/* @__PURE__ */ addFinalizer3(() => pauseStdin), /* @__PURE__ */ fromReadable({
    evaluate: () => process.stdin,
    onError: (cause) => systemError({
      module: "Stdio",
      method: "stdin",
      _tag: "Unknown",
      cause
    }),
    closeOnDone: false
  })))
}));

// node_modules/@effect/platform-node/dist/NodeStdio.js
var layer7 = layer6;

// node_modules/@effect/platform-node-shared/dist/NodeTerminal.js
import * as readline from "node:readline";
var make32 = /* @__PURE__ */ fnUntraced2(function* (shouldQuit = defaultShouldQuit) {
  const lines = yield* make7();
  let inputEnded = false;
  let readlineActive = false;
  const onStdinEnd = () => {
    inputEnded = true;
    if (!readlineActive) {
      endUnsafe(lines);
    }
  };
  let stdin;
  const getStdin = () => {
    if (stdin === undefined) {
      stdin = process.stdin;
      if (stdin.readableEnded) {
        onStdinEnd();
      } else {
        stdin.once("end", onStdinEnd);
      }
    }
    return stdin;
  };
  yield* addFinalizer3(() => sync3(() => stdin?.off("end", onStdinEnd)));
  const rlRef = yield* make22({
    acquire: acquireRelease2(sync3(() => {
      const stdin = getStdin();
      const rl = readline.createInterface({
        input: stdin,
        escapeCodeTimeout: 50
      });
      const onLine = (line) => offerUnsafe(lines, line);
      const onClose = () => {
        readlineActive = false;
        endUnsafe(lines);
      };
      readlineActive = true;
      readline.emitKeypressEvents(stdin, rl);
      rl.on("line", onLine);
      rl.once("close", onClose);
      return {
        rl,
        onClose,
        onLine
      };
    }), ({
      rl,
      onClose,
      onLine
    }) => sync3(() => {
      readlineActive = false;
      rl.off("line", onLine);
      rl.off("close", onClose);
      rl.close();
      if (inputEnded) {
        endUnsafe(lines);
      }
    })),
    idleTimeToLive: "10 millis"
  });
  const setRawMode = (enabled) => sync3(() => {
    const stdin = getStdin();
    if (stdin.isTTY)
      stdin.setRawMode(enabled);
  });
  const rawModeRef = yield* make22({
    acquire: acquireRelease2(setRawMode(true), () => setRawMode(false)),
    idleTimeToLive: "10 millis"
  });
  const columns = sync3(() => process.stdout.columns ?? 0);
  const rows = sync3(() => process.stdout.rows ?? 0);
  const size = gen2(function* () {
    const stdout = process.stdout;
    const queue = yield* sliding(1);
    const onResize = () => offerUnsafe(queue, {
      columns: stdout.columns ?? 0,
      rows: stdout.rows ?? 0
    });
    yield* addFinalizer3(() => sync3(() => {
      stdout.off("resize", onResize);
      endUnsafe(queue);
    }));
    stdout.on("resize", onResize);
    onResize();
    return queue;
  });
  const readInput = gen2(function* () {
    const stdin = getStdin();
    const queue = yield* make7();
    const handleKeypress = (s, k) => {
      const userInput = {
        input: fromUndefinedOr(s),
        key: {
          name: k.name ?? "",
          ctrl: !!k.ctrl,
          meta: !!k.meta,
          shift: !!k.shift
        }
      };
      offerUnsafe(queue, userInput);
      if (shouldQuit(userInput)) {
        endUnsafe(queue);
      }
    };
    const keepAlive = setInterval(() => {}, 2147483647);
    const handleEnd = () => {
      clearInterval(keepAlive);
      endUnsafe(queue);
    };
    yield* addFinalizer3(() => sync3(() => {
      clearInterval(keepAlive);
      stdin.off("keypress", handleKeypress);
      stdin.off("end", handleEnd);
    }));
    stdin.on("keypress", handleKeypress);
    if (inputEnded) {
      handleEnd();
    } else {
      yield* get3(rlRef);
      yield* get3(rawModeRef);
      stdin.once("end", handleEnd);
    }
    return queue;
  });
  const readLine = suspend2(() => poll(lines).pipe(flatMap3(match({
    onNone: () => scoped2(andThen2(get3(rlRef), take2(lines))),
    onSome: succeed6
  })), mapError3(() => new QuitError({}))));
  const display = (prompt) => uninterruptible2(callback2((resume) => {
    process.stdout.write(prompt, (err) => isNullish(err) ? resume(void_3) : resume(fail7(badArgument({
      module: "Terminal",
      method: "display",
      description: "Failed to write prompt to stdout",
      cause: err
    }))));
  }));
  return make29({
    columns,
    rows,
    size,
    readInput,
    readLine,
    display
  });
});
var layer8 = /* @__PURE__ */ effect(Terminal, /* @__PURE__ */ make32(defaultShouldQuit));
function defaultShouldQuit(input) {
  const key = input.key;
  return key.name === "escape" || key.ctrl && (key.name === "c" || key.name === "d");
}

// node_modules/@effect/platform-node/dist/NodeTerminal.js
var layer9 = layer8;

// node_modules/@effect/platform-node/dist/NodeServices.js
var layer10 = /* @__PURE__ */ provideMerge(layer, /* @__PURE__ */ mergeAll2(layer3, layer5, layer7, layer9));
// src/action/Annotations.ts
class Service2 extends Service()("@timmo001/workflows/Annotations") {
}
var escapeData = (value) => value.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
var escapeProperty = (value) => escapeData(value).replace(/:/g, "%3A").replace(/,/g, "%2C");
var formatCommand = (command, message, properties) => {
  const parts = [];
  if (properties?.title !== undefined)
    parts.push(`title=${escapeProperty(properties.title)}`);
  if (properties?.file !== undefined)
    parts.push(`file=${escapeProperty(properties.file)}`);
  if (properties?.line !== undefined)
    parts.push(`line=${properties.line}`);
  if (properties?.column !== undefined)
    parts.push(`col=${properties.column}`);
  const suffix = parts.length > 0 ? ` ${parts.join(",")}` : "";
  return `::${command}${suffix}::${escapeData(message)}`;
};
var layer11 = sync2(Service2, () => {
  const write = (line) => sync3(() => {
    process.stdout.write(`${line}
`);
  });
  return Service2.of({
    error: fn2("Annotations.error")(function* (message, properties) {
      yield* write(formatCommand("error", message, properties));
    }),
    warning: fn2("Annotations.warning")(function* (message, properties) {
      yield* write(formatCommand("warning", message, properties));
    }),
    notice: fn2("Annotations.notice")(function* (message, properties) {
      yield* write(formatCommand("notice", message, properties));
    }),
    group: fn2("Annotations.group")(function* (title) {
      yield* write(`::group::${escapeData(title)}`);
    }),
    endGroup: fn2("Annotations.endGroup")(function* () {
      yield* write("::endgroup::");
    })
  });
});

class TestService extends Service()("@timmo001/workflows/Annotations/Test") {
}
var testLayer = effectContext(gen2(function* () {
  const recorded = yield* make27([]);
  const write = (line) => update(recorded, (lines) => [...lines, line]);
  const service = TestService.of({
    error: fn2("Annotations.Test.error")(function* (message, properties) {
      yield* write(formatCommand("error", message, properties));
    }),
    warning: fn2("Annotations.Test.warning")(function* (message, properties) {
      yield* write(formatCommand("warning", message, properties));
    }),
    notice: fn2("Annotations.Test.notice")(function* (message, properties) {
      yield* write(formatCommand("notice", message, properties));
    }),
    group: fn2("Annotations.Test.group")(function* (title) {
      yield* write(`::group::${escapeData(title)}`);
    }),
    endGroup: fn2("Annotations.Test.endGroup")(function* () {
      yield* write("::endgroup::");
    }),
    lines: fn2("Annotations.Test.lines")(function* () {
      return yield* get4(recorded);
    })
  });
  return empty().pipe(add(Service2, service), add(TestService, service));
}));

class ActionFailure extends TaggedError3()("ActionFailure", {
  message: String6,
  title: optionalKey2(String6)
}) {
}
// src/services/CommandExecutor.ts
class CommandError extends TaggedError3()("CommandError", {
  command: String6,
  exitCode: Int,
  stderr: String6
}) {
}
var error = (command, cause) => new CommandError({ command, exitCode: -1, stderr: String(cause) });
var collectText = (stream) => stream.pipe(decodeText2(), runFold2(() => "", (all, chunk) => all + chunk));
var retainedStderrLength = 16 * 1024;

class Service3 extends Service()("@timmo001/workflows/CommandExecutor") {
}
var layer12 = effect(Service3, gen2(function* () {
  const spawner = yield* ChildProcessSpawner;
  const make = (command, args, options) => make31(command, args, {
    cwd: options?.cwd,
    env: options?.env,
    extendEnv: true
  });
  const capture = fn2("CommandExecutor.capture")(function* (command, args, options) {
    const label = `${command} ${args.join(" ")}`.trim();
    return yield* scoped2(gen2(function* () {
      const handle = yield* spawner.spawn(make(command, args, options));
      const [stdout, stderr, exitCode] = yield* all2([
        collectText(handle.stdout),
        collectText(handle.stderr),
        handle.exitCode
      ], { concurrency: "unbounded" });
      return {
        stdout,
        stderr: stderr.trim(),
        exitCode: Number(exitCode)
      };
    }).pipe(mapError3((cause) => cause instanceof CommandError ? cause : error(label, cause))));
  });
  const run = fn2("CommandExecutor.run")(function* (command, args, options) {
    const result = yield* capture(command, args, options);
    if (result.exitCode !== 0) {
      return yield* new CommandError({
        command: `${command} ${args.join(" ")}`.trim(),
        exitCode: result.exitCode,
        stderr: result.stderr
      });
    }
    return result.stdout;
  });
  const exitCode = fn2("CommandExecutor.exitCode")(function* (command, args, options) {
    const code = yield* spawner.exitCode(make(command, args, options)).pipe(mapError3((cause) => error(`${command} ${args.join(" ")}`.trim(), cause)));
    return Number(code);
  });
  const stream = fn2("CommandExecutor.stream")(function* (command, args, options) {
    const label = options?.label ?? `${command} ${args.join(" ")}`.trim();
    return yield* scoped2(gen2(function* () {
      const handle = yield* spawner.spawn(make31(command, args, {
        cwd: options?.cwd,
        env: options?.env,
        extendEnv: true,
        stdin: "inherit"
      }));
      let stderrTail = "";
      const stdout = handle.stdout.pipe(decodeText2(), runForEach2((chunk) => sync3(() => process.stdout.write(chunk))));
      const stderr = handle.stderr.pipe(decodeText2(), runForEach2((chunk) => sync3(() => {
        process.stderr.write(chunk);
        stderrTail = `${stderrTail}${chunk}`.slice(-retainedStderrLength);
      })));
      const [, , code] = yield* all2([stdout, stderr, handle.exitCode], { concurrency: "unbounded" });
      if (Number(code) !== 0) {
        return yield* new CommandError({
          command: label,
          exitCode: Number(code),
          stderr: stderrTail.trim()
        });
      }
    }).pipe(mapError3((cause) => cause instanceof CommandError ? cause : error(label, cause))));
  });
  return Service3.of({ capture, run, exitCode, stream });
}));

// src/action/ActionRuntime.ts
var platformLayer = mergeAll2(layer10, layer11, layer12.pipe(provide2(layer10)));
var toActionFailure = (error) => {
  if (error instanceof ActionFailure) {
    return error;
  }
  if (isSchemaError2(error)) {
    return new ActionFailure({
      message: String(error),
      title: "Invalid action inputs"
    });
  }
  return new ActionFailure({
    message: error.stderr.length > 0 ? error.stderr : `Command failed with exit code ${error.exitCode}: ${error.command}`,
    title: "Command failed"
  });
};
var runAction = (program, layer) => {
  const completed = scoped2(program).pipe(provide4(layer), catch_2((error) => gen2(function* () {
    const annotations = yield* Service2;
    yield* annotations.error(error.message, error.title === undefined ? undefined : { title: error.title });
    return yield* fail7(error);
  }).pipe(provide4(layer11))), catch_2(() => sync3(() => {
    process.exitCode = 1;
  })));
  runMain2(completed, { disableErrorReporting: true });
};
// node_modules/effect/dist/http/HttpBody.js
var TypeId36 = "~effect/http/HttpBody";
class Proto9 {
  [TypeId36];
  constructor() {
    this[TypeId36] = TypeId36;
  }
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
  toString() {
    return format(this, {
      ignoreToString: true
    });
  }
}

class Empty2 extends Proto9 {
  _tag = "Empty";
  toJSON() {
    return {
      _id: "effect/HttpBody",
      _tag: "Empty"
    };
  }
}
var empty9 = /* @__PURE__ */ new Empty2;
class Uint8Array3 extends Proto9 {
  _tag = "Uint8Array";
  contentType;
  contentLength;
  text;
  _body;
  constructor(body, contentType, contentLength, text) {
    super();
    this._body = body;
    this.text = text;
    this.contentType = contentType;
    this.contentLength = contentLength;
  }
  get body() {
    return this._body ??= encodeText(this.text);
  }
  toJSON() {
    const toString = this.contentType.startsWith("text/") || this.contentType.endsWith("json");
    return {
      _id: "effect/HttpBody",
      _tag: "Uint8Array",
      body: toString ? new TextDecoder().decode(this.body) : `Uint8Array(${this.body.length})`,
      contentType: this.contentType,
      contentLength: this.contentLength
    };
  }
}
var uint8Array = (body, contentType) => new Uint8Array3(body, contentType ?? "application/octet-stream", body.length);
var encoder2 = /* @__PURE__ */ new TextEncoder;
var buffer2 = globalThis.Buffer;
var encodeText = buffer2 !== undefined ? (body) => buffer2.from(body, "utf8") : (body) => encoder2.encode(body);
var text = (body, contentType) => {
  if (typeof body !== "string") {
    body = body === undefined ? "" : String(body);
  }
  if (buffer2 !== undefined) {
    return new Uint8Array3(undefined, contentType ?? "text/plain", buffer2.byteLength(body, "utf8"), body);
  }
  const bytes = encoder2.encode(body);
  return new Uint8Array3(bytes, contentType ?? "text/plain", bytes.length, body);
};
var jsonUnsafe = (body, contentType) => text(JSON.stringify(body), contentType ?? "application/json");

// node_modules/effect/dist/http/internal/clientPath.js
var CurrentClientPath = /* @__PURE__ */ Reference("effect/http/internal/clientPath/CurrentClientPath", {
  defaultValue: () => {
    return;
  }
});
var currentClientPath = () => get(globalThis[currentFiberTypeId]?.context ?? empty(), CurrentClientPath);
var redactClientPath = (url, path) => {
  if (path.redacted === undefined)
    return url;
  const head = stripSearchAndHash(url);
  const origin = /^[a-z][a-z\d+.-]*:\/\/[^/]*/i.exec(head)?.[0] ?? "";
  const pathname = head.slice(origin.length);
  if (pathname === path.redacted)
    return url;
  const tail = url.slice(head.length);
  return origin + (pathname === path.sent ? path.redacted : "/REDACTED") + tail;
};
var urlTemplate = (url, path) => path?.template !== undefined && stripSearchAndHash(url).endsWith(path.path) ? path.template : undefined;

// node_modules/effect/dist/http/HttpClientError.js
var TypeId37 = "~effect/http/HttpClientError";
var isHttpClientError = (u) => hasProperty2(u, TypeId37);

class HttpClientError extends (/* @__PURE__ */ TaggedError2("HttpClientError")) {
  constructor(props) {
    if ("cause" in props.reason) {
      super({
        ...props,
        cause: props.reason.cause
      });
    } else {
      super(props);
    }
  }
  [TypeId37] = TypeId37;
  get request() {
    return this.reason.request;
  }
  get response() {
    return "response" in this.reason ? this.reason.response : undefined;
  }
  get message() {
    return this.reason.message;
  }
  toJSON() {
    const json = super.toJSON();
    if (this.reason._tag === "InvalidUrlError")
      delete json.cause;
    return json;
  }
}
var formatReason = (tag) => tag.endsWith("Error") ? tag.slice(0, -5) : tag;
var formatMessage = (reason, description, info) => description ? `${reason}: ${description} (${info})` : `${reason} error (${info})`;
var responseRedactedNames = /* @__PURE__ */ new WeakMap;
var responseRedactedPaths = /* @__PURE__ */ new WeakMap;
var redactedUrls = /* @__PURE__ */ new WeakMap;
var addRedactedNames = (reason, names, paths) => {
  let url = redactedUrls.get(reason);
  if (url === undefined)
    return;
  if (names !== undefined)
    url = redactUrl(url, names);
  for (const path of paths ?? [])
    url = redactClientPath(url, path);
  redactedUrls.set(reason, url);
};
var addResponseRedactedNames = (response, names, path) => {
  const existing = responseRedactedNames.get(response);
  responseRedactedNames.set(response, existing === undefined ? names : [...existing, ...names]);
  if (path?.redacted !== undefined) {
    responseRedactedPaths.set(response, [...responseRedactedPaths.get(response) ?? [], path]);
  }
};
var addFailureRedactedNames = (cause, names, path) => {
  for (const reason of cause.reasons) {
    if (isFailReason2(reason) && isHttpClientError(reason.error)) {
      addRedactedNames(reason.error.reason, names, path && [path]);
    }
  }
};
var ReasonError = (tag) => {

  class Base extends TaggedError2(tag) {
    constructor(props) {
      super(props);
      const url = redactUrl(props.request.url);
      const path = currentClientPath();
      redactedUrls.set(this, path === undefined ? url : redactClientPath(url, path));
      if (props.response !== undefined) {
        addRedactedNames(this, responseRedactedNames.get(props.response), responseRedactedPaths.get(props.response));
      }
    }
  }
  return Base;
};
var redactedUrl = (reason) => redactUrl(redactedUrls.get(reason) ?? reason.request.url);
var formatMethodAndUrl = (reason) => `${reason.request.method} ${redactedUrl(reason)}`;
var reasonToJSON = (reason, json) => ({
  ...json,
  request: {
    _id: "HttpClientRequest",
    method: reason.request.method,
    url: redactedUrl(reason)
  },
  ..."response" in reason ? {
    response: {
      _id: "HttpClientResponse",
      status: reason.response.status
    }
  } : undefined
});

class TransportError extends (/* @__PURE__ */ ReasonError("TransportError")) {
  get methodAndUrl() {
    return formatMethodAndUrl(this);
  }
  get message() {
    return formatMessage(formatReason(this._tag), this.description, this.methodAndUrl);
  }
  toJSON() {
    return reasonToJSON(this, super.toJSON());
  }
}

class EncodeError extends (/* @__PURE__ */ ReasonError("EncodeError")) {
  get methodAndUrl() {
    return formatMethodAndUrl(this);
  }
  get message() {
    return formatMessage(formatReason(this._tag), this.description, this.methodAndUrl);
  }
  toJSON() {
    return reasonToJSON(this, super.toJSON());
  }
}

class InvalidUrlError extends (/* @__PURE__ */ ReasonError("InvalidUrlError")) {
  get methodAndUrl() {
    return formatMethodAndUrl(this);
  }
  get message() {
    return formatMessage(formatReason(this._tag), this.description, this.methodAndUrl);
  }
  toJSON() {
    const {
      cause: _,
      ...rest
    } = reasonToJSON(this, super.toJSON());
    return rest;
  }
}

class StatusCodeError extends (/* @__PURE__ */ ReasonError("StatusCodeError")) {
  get methodAndUrl() {
    return formatMethodAndUrl(this);
  }
  get message() {
    const info = `${this.response.status} ${this.methodAndUrl}`;
    return formatMessage(formatReason(this._tag), this.description, info);
  }
  toJSON() {
    return reasonToJSON(this, super.toJSON());
  }
}

class DecodeError extends (/* @__PURE__ */ ReasonError("DecodeError")) {
  get methodAndUrl() {
    return formatMethodAndUrl(this);
  }
  get message() {
    const info = `${this.response.status} ${this.methodAndUrl}`;
    return formatMessage(formatReason(this._tag), this.description, info);
  }
  toJSON() {
    return reasonToJSON(this, super.toJSON());
  }
}

class EmptyBodyError extends (/* @__PURE__ */ ReasonError("EmptyBodyError")) {
  get methodAndUrl() {
    return formatMethodAndUrl(this);
  }
  get message() {
    const info = `${this.response.status} ${this.methodAndUrl}`;
    return formatMessage(formatReason(this._tag), this.description, info);
  }
  toJSON() {
    return reasonToJSON(this, super.toJSON());
  }
}

// node_modules/effect/dist/http/HttpMethod.js
var allShort = [["GET", "get"], ["POST", "post"], ["PUT", "put"], ["DELETE", "del"], ["PATCH", "patch"], ["HEAD", "head"], ["OPTIONS", "options"], ["TRACE", "trace"], ["QUERY", "query"]];

// node_modules/effect/dist/http/internal/httpBody.js
var updateHeaders = (headers, body) => {
  if (body._tag === "Empty" || body._tag === "FormData") {
    return remove(remove(headers, "content-type"), "content-length");
  }
  headers = body.contentType === undefined ? remove(headers, "content-type") : set(headers, "content-type", body.contentType);
  return updateContentLength(headers, body);
};
var updateContentLength = (headers, body) => {
  const contentLength = body._tag === "Empty" || body._tag === "FormData" ? undefined : body.contentLength;
  return contentLength === undefined ? remove(headers, "content-length") : set(headers, "content-length", contentLength.toString());
};

// node_modules/effect/dist/http/Url.js
class UrlError extends (/* @__PURE__ */ TaggedError2("UrlError")) {
}
var make33 = (url, params, hash) => try_({
  try: () => {
    const urlInstance = new URL(url, baseUrl());
    for (let i = 0;i < params.params.length; i++) {
      const [key, value] = params.params[i];
      if (value !== undefined) {
        urlInstance.searchParams.append(key, unwrap(value));
      }
    }
    if (hash !== undefined) {
      urlInstance.hash = hash;
    }
    return urlInstance;
  },
  catch: (cause) => new UrlError({
    cause
  })
});
var baseUrl = () => {
  if ("location" in globalThis && globalThis.location !== undefined && globalThis.location.origin !== undefined && globalThis.location.pathname !== undefined) {
    const base = location.origin + location.pathname;
    try {
      return new URL(base).href;
    } catch {
      return;
    }
  }
  return;
};

// node_modules/effect/dist/http/HttpClientRequest.js
var TypeId38 = "~effect/http/HttpClientRequest";
var isHttpClientRequest = (u) => hasProperty2(u, TypeId38);
var Proto10 = {
  [TypeId38]: TypeId38,
  ...BaseProto,
  toJSON() {
    return {
      _id: "HttpClientRequest",
      method: this.method,
      url: redactUrl(this.url),
      urlParams: this.urlParams,
      hash: this.hash,
      headers: redact(this.headers),
      body: this.body.toJSON()
    };
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
function makeWith2(method, url, urlParams, hash, headers, body) {
  const self = Object.create(Proto10);
  self.method = method;
  self.url = url;
  self.urlParams = urlParams;
  self.hash = hash;
  self.headers = headers;
  self.body = body;
  return self;
}
var empty10 = /* @__PURE__ */ makeWith2("GET", "", empty5, /* @__PURE__ */ none2(), empty4, empty9);
var make34 = (method) => (url, options) => modify(empty10, {
  method,
  url,
  ...options ?? undefined
});
var get5 = /* @__PURE__ */ make34("GET");
var post = /* @__PURE__ */ make34("POST");
var modify = /* @__PURE__ */ dual(2, (self, options) => {
  let result = self;
  if (options.method) {
    result = setMethod(result, options.method);
  }
  if (options.url) {
    result = setUrl(result, options.url);
  }
  if (options.headers) {
    result = setHeaders(result, options.headers);
  }
  if (options.urlParams) {
    result = setUrlParams(result, options.urlParams);
  }
  if (options.hash) {
    result = setHash(result, options.hash);
  }
  if (options.body) {
    result = setBody(result, options.body);
  }
  if (options.accept) {
    result = accept(result, options.accept);
  }
  if (options.acceptJson) {
    result = acceptJson(result);
  }
  return result;
});
var setMethod = /* @__PURE__ */ dual(2, (self, method) => makeWith2(method, self.url, self.urlParams, self.hash, self.headers, self.body));
var setHeader = /* @__PURE__ */ dual(3, (self, key, value) => makeWith2(self.method, self.url, self.urlParams, self.hash, set(self.headers, key, value), self.body));
var setHeaders = /* @__PURE__ */ dual(2, (self, input) => makeWith2(self.method, self.url, self.urlParams, self.hash, setAll(self.headers, input), self.body));
var bearerToken = /* @__PURE__ */ dual(2, (self, token) => setHeader(self, "Authorization", `Bearer ${stringOrRedacted(token)}`));
var accept = /* @__PURE__ */ dual(2, (self, mediaType) => setHeader(self, "Accept", mediaType));
var acceptJson = /* @__PURE__ */ accept("application/json");
var setUrl = /* @__PURE__ */ dual(2, (self, url) => {
  if (typeof url === "string") {
    return makeWith2(self.method, url, self.urlParams, self.hash, self.headers, self.body);
  }
  const clone = new URL(url.toString());
  const urlParams = fromInput2(clone.searchParams);
  const hash = fromNullishOr(clone.hash === "" ? undefined : clone.hash.slice(1));
  clone.search = "";
  clone.hash = "";
  return makeWith2(self.method, clone.toString(), urlParams, hash, self.headers, self.body);
});
var setUrlParams = /* @__PURE__ */ dual(2, (self, input) => makeWith2(self.method, self.url, setAll2(self.urlParams, input), self.hash, self.headers, self.body));
var setHash = /* @__PURE__ */ dual(2, (self, hash) => makeWith2(self.method, self.url, self.urlParams, some2(hash), self.headers, self.body));
var setBody = /* @__PURE__ */ dual(2, (self, body) => {
  return makeWith2(self.method, self.url, self.urlParams, self.hash, updateHeaders(self.headers, body), body);
});
var bodyUint8Array = /* @__PURE__ */ dual((args) => isHttpClientRequest(args[0]), (self, body, contentType) => setBody(self, uint8Array(body, contentType)));
var bodyJsonUnsafe = /* @__PURE__ */ dual(2, (self, body) => setBody(self, jsonUnsafe(body)));
function toUrl(self) {
  const r = make33(self.url, self.urlParams, getOrUndefined(self.hash));
  if (isSuccess2(r)) {
    return some2(r.success);
  }
  return none2();
}

// node_modules/effect/dist/http/HttpIncomingMessage.js
var TypeId39 = "~effect/http/HttpIncomingMessage";
var inspect = (self, that) => {
  return {
    ...that,
    headers: redact(self.headers),
    remoteAddress: self.remoteAddress
  };
};

// node_modules/effect/dist/http/internal/webResponse.js
var WebSourceSymbol = "~effect/http/HttpClientResponse/WebSource";
var getWebSource = (self) => self[WebSourceSymbol]?.();

// node_modules/effect/dist/http/HttpClientResponse.js
var TypeId40 = "~effect/http/HttpClientResponse";
var fromWeb = (request, source) => new WebHttpClientResponse(request, source);
class WebHttpClientResponse extends Class2 {
  [TypeId39];
  [TypeId40];
  request;
  source;
  constructor(request, source) {
    super();
    this.request = request;
    this.source = source;
    this[TypeId39] = TypeId39;
    this[TypeId40] = TypeId40;
  }
  toJSON() {
    return inspect(this, {
      _id: "HttpClientResponse",
      request: this.request.toJSON(),
      status: this.status
    });
  }
  get status() {
    return this.source.status;
  }
  get url() {
    if (this.source.url)
      return this.source.url.split("#")[0];
    const url = toUrl(this.request);
    if (isNone2(url))
      return "";
    url.value.hash = "";
    return url.value.href;
  }
  cachedHeaders;
  get headers() {
    return this.cachedHeaders ??= fromInput(this.source.headers);
  }
  cachedCookies;
  get cookies() {
    if (this.cachedCookies) {
      return this.cachedCookies;
    }
    return this.cachedCookies = fromSetCookie(this.source.headers.getSetCookie?.() ?? []);
  }
  get remoteAddress() {
    return none2();
  }
  [WebSourceSymbol]() {
    return this.source;
  }
  get stream() {
    return this.source.body ? fromReadableStream2({
      evaluate: () => this.source.body,
      onError: (cause) => new HttpClientError({
        reason: new DecodeError({
          request: this.request,
          response: this,
          cause
        })
      })
    }) : fail10(new HttpClientError({
      reason: new EmptyBodyError({
        request: this.request,
        response: this,
        description: "can not create stream from empty body"
      })
    }));
  }
  get json() {
    return flatMap3(this.text, (text) => try_3({
      try: () => text === "" ? null : JSON.parse(text),
      catch: (cause) => new HttpClientError({
        reason: new DecodeError({
          request: this.request,
          response: this,
          cause
        })
      })
    }));
  }
  textBody;
  get text() {
    return this.textBody ??= map6(this.arrayBuffer, (_) => new TextDecoder().decode(_));
  }
  get urlParamsBody() {
    return flatMap3(this.arrayBuffer, (bytes) => try_3({
      try: () => fromInput2(fromBody(bytes)),
      catch: (cause) => new HttpClientError({
        reason: new DecodeError({
          request: this.request,
          response: this,
          cause
        })
      })
    }));
  }
  formDataBody;
  get formData() {
    return this.formDataBody ??= tryPromise2({
      try: () => this.source.formData(),
      catch: (cause) => new HttpClientError({
        reason: new DecodeError({
          request: this.request,
          response: this,
          cause
        })
      })
    }).pipe(cached2, runSync2);
  }
  arrayBufferBody;
  get arrayBuffer() {
    if (this.arrayBufferBody) {
      return this.arrayBufferBody;
    }
    this.arrayBufferBody = tryPromise2({
      try: () => this.source.arrayBuffer(),
      catch: (cause) => new HttpClientError({
        reason: new DecodeError({
          request: this.request,
          response: this,
          cause
        })
      })
    }).pipe(cached2, runSync2);
    return this.arrayBufferBody;
  }
  get upgrade() {
    return fail7(new HttpClientError({
      reason: new StatusCodeError({
        request: this.request,
        response: this,
        description: "fetch cannot hand over the connection of an HTTP upgrade"
      })
    }));
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
}

// node_modules/effect/dist/http/HttpTraceContext.js
var toHeaders = (span) => fromRecordUnsafe({
  b3: `${span.traceId}-${span.spanId}-${span.sampled ? "1" : "0"}${match(span.parent, {
    onNone: () => "",
    onSome: (parent) => `-${parent.spanId}`
  })}`,
  traceparent: `00-${span.traceId.padStart(32, "0")}-${span.spanId}-${span.sampled ? "01" : "00"}`
});

// node_modules/effect/dist/http/internal/tracing.js
var defaultPorts = {
  "http:": 80,
  "https:": 443,
  "ws:": 80,
  "wss:": 443
};
var addUrlAttributes = (span, url, redactedNames, path) => {
  const redactPath = (url) => path === undefined ? url : redactClientPath(url, path);
  const query = redactUrl(url.search, redactedNames).slice(1);
  span.attribute("url.full", redactPath(redactUrl(url.href, redactedNames)));
  span.attribute("url.path", redactPath(url.pathname));
  if (query !== "") {
    span.attribute("url.query", query);
  }
  span.attribute("url.scheme", url.protocol.slice(0, -1));
  if (url.hostname !== "") {
    span.attribute("server.address", url.hostname.startsWith("[") ? url.hostname.slice(1, -1) : url.hostname);
    const port = url.port === "" ? defaultPorts[url.protocol] : Number(url.port);
    if (port !== undefined) {
      span.attribute("server.port", port);
    }
  }
};
var redactedNames = (urlParams, redactedNames) => {
  const keys = urlParams.params.filter(([, value]) => typeof value !== "string").map(([key]) => key);
  return keys.length === 0 ? redactedNames : [...redactedNames, ...new URLSearchParams(keys.map((key) => [key, ""])).keys()];
};
var addHeaderAttributes = (span, phase, headers, filter, redactedNames) => {
  for (const name in headers) {
    if (!filter(name, phase))
      continue;
    span.attribute(`http.${phase}.header.${name}`, isRedactedName(name, redactedNames) ? "<redacted>" : headers[name]);
  }
};

// node_modules/effect/dist/http/HttpClient.js
var TypeId41 = "~effect/http/HttpClient";
var HttpClient = /* @__PURE__ */ Service("effect/HttpClient");
var transformResponse = /* @__PURE__ */ dual(2, (self, f) => makeWith3((request) => f(self.postprocess(request)), self.preprocess));
var makeWith3 = (postprocess, preprocess) => {
  const self = Object.create(Proto11);
  self.preprocess = preprocess;
  self.postprocess = postprocess;
  self.execute = function(request) {
    return postprocess(preprocess(request));
  };
  return self;
};
var Proto11 = {
  [TypeId41]: TypeId41,
  pipe() {
    return pipeArguments(this, arguments);
  },
  ...BaseProto,
  toJSON() {
    return {
      _id: "effect/HttpClient"
    };
  },
  .../* @__PURE__ */ Object.fromEntries(/* @__PURE__ */ allShort.map(([fullMethod, method]) => [method, function(url, options) {
    return this.execute(make34(fullMethod)(url, options));
  }]))
};
var make35 = (f) => makeWith3((effect) => flatMap3(effect, (request) => withFiber2((fiber) => {
  const scope = fiber.getRef(RequestScope);
  const controller = new AbortController;
  const urlParamsRedactedNames = fiber.getRef(CurrentRedactedNames2);
  const redactedPath = fiber.getRef(CurrentClientPath);
  const urlResult = make33(request.url, request.urlParams, getOrUndefined(request.hash));
  if (isFailure2(urlResult)) {
    const cause = fail4(new HttpClientError({
      reason: new InvalidUrlError({
        request,
        cause: urlResult.failure
      })
    }));
    addFailureRedactedNames(cause, urlParamsRedactedNames, redactedPath);
    return failCause4(cause);
  }
  const url = urlResult.success;
  const send = (request) => scope === undefined ? f(request, url, controller.signal, fiber) : flatMap3(addFinalizer2(scope, sync3(() => controller.abort())), () => f(request, url, controller.signal, fiber));
  const exchange = (request, onResponse) => uninterruptibleMask2((restore) => matchCauseEffect2(restore(send(request)), {
    onSuccess: (response) => {
      response = trackResponse(response, controller, scope !== undefined, urlParamsRedactedNames, redactedPath);
      onResponse?.(response);
      return succeed6(response);
    },
    onFailure: (cause) => {
      if (hasInterrupts2(cause)) {
        controller.abort();
      }
      addFailureRedactedNames(cause, urlParamsRedactedNames, redactedPath);
      return failCause4(cause);
    }
  }));
  const tracerDisabled = !fiber.getRef(TracerEnabled2) || fiber.getRef(DisablePropagation) || fiber.getRef(TracerDisabledWhen)(request);
  if (tracerDisabled) {
    return exchange(request);
  }
  const template = urlTemplate(request.url, redactedPath);
  return useSpan2(fiber.getRef(SpanNameGenerator)(request, {
    template
  }), {
    kind: "client"
  }, (span) => {
    span.attribute("http.request.method", request.method);
    if (template !== undefined) {
      span.attribute("url.template", template);
    }
    const redactedHeaderNames = fiber.getRef(CurrentRedactedNames);
    addUrlAttributes(span, url, redactedNames(request.urlParams, urlParamsRedactedNames), redactedPath);
    const headerFilter = fiber.getRef(TracerHeaderFilter);
    addHeaderAttributes(span, "request", request.headers, headerFilter, redactedHeaderNames);
    request = fiber.getRef(TracerPropagationEnabled) ? setHeaders(request, toHeaders(span)) : request;
    return withParentSpan2(exchange(request, (response) => {
      span.attribute("http.response.status_code", response.status);
      addHeaderAttributes(span, "response", response.headers, headerFilter, redactedHeaderNames);
      if (response.status >= 400 && response.status < 600) {
        span.attribute("error.type", String(response.status));
        endSpanWithStatusError(fiber, span, request, response);
      }
    }), span, {
      captureStackTrace: false
    });
  });
})), succeed6);
var endSpanWithStatusError = (fiber, span, request, response) => {
  const stackTraceLimit = getStackTraceLimit();
  setStackTraceLimit(0);
  let exit;
  try {
    exit = fail5(new HttpClientError({
      reason: new StatusCodeError({
        request,
        response
      })
    }));
  } finally {
    setStackTraceLimit(stackTraceLimit);
  }
  span.end(fiber.getRef(TracerTimingEnabled2) ? fiber.getRef(Clock).currentTimeNanosUnsafe() : BigInt(0), exit);
};
var TracerDisabledWhen = /* @__PURE__ */ Reference("effect/http/HttpClient/TracerDisabledWhen", {
  defaultValue: () => constFalse
});
var TracerHeaderFilter = /* @__PURE__ */ Reference("effect/http/HttpClient/TracerHeaderFilter", {
  defaultValue: () => constFalse
});
var TracerPropagationEnabled = /* @__PURE__ */ Reference("effect/http/HttpClient/TracerPropagationEnabled", {
  defaultValue: constTrue
});
var SpanNameGenerator = /* @__PURE__ */ Reference("effect/http/HttpClient/SpanNameGenerator", {
  defaultValue: () => (request, {
    template
  }) => template === undefined ? request.method : `${request.method} ${template}`
});
var layerMergedContext = (effect2) => effect(HttpClient)(contextWith2((context) => map6(effect2, (client) => transformResponse(client, updateContext2((input) => merge(context, input))))));
var responseRegistry = /* @__PURE__ */ (() => {
  if ("FinalizationRegistry" in globalThis && globalThis.FinalizationRegistry) {
    const registry = /* @__PURE__ */ new FinalizationRegistry((controller) => {
      try {
        controller.abort();
      } catch {}
    });
    return {
      register(response, controller) {
        registry.register(response, controller, response);
      },
      unregister(response) {
        registry.unregister(response);
      }
    };
  }
  const timers = /* @__PURE__ */ new WeakMap;
  return {
    register(response, controller) {
      timers.set(response, setTimeout(() => controller.abort(), 5000));
    },
    unregister(response) {
      const timer = timers.get(response);
      if (timer === undefined)
        return;
      clearTimeout(timer);
      timers.delete(response);
    }
  };
})();
var RequestScope = /* @__PURE__ */ Reference("effect/http/HttpClient/RequestScope", {
  defaultValue: () => {
    return;
  }
});
var responseControllers = /* @__PURE__ */ new WeakMap;
var trackResponse = (response, controller, scoped, urlParamsRedactedNames, redactedPath) => {
  addResponseRedactedNames(response, urlParamsRedactedNames, redactedPath);
  if (!scoped) {
    responseRegistry.register(response, controller);
    response = new InterruptibleResponse(response, controller);
    addResponseRedactedNames(response, urlParamsRedactedNames, redactedPath);
  }
  responseControllers.set(response, controller);
  return response;
};

class InterruptibleResponse {
  original;
  controller;
  constructor(original, controller) {
    this.original = original;
    this.controller = controller;
  }
  [TypeId40] = TypeId40;
  [TypeId39] = TypeId39;
  applyInterrupt(effect) {
    return suspend2(() => {
      responseRegistry.unregister(this.original);
      return onInterrupt2(effect, () => sync3(() => {
        this.controller.abort();
      }));
    });
  }
  get request() {
    return this.original.request;
  }
  get url() {
    return this.original.url;
  }
  get status() {
    return this.original.status;
  }
  get headers() {
    return this.original.headers;
  }
  get cookies() {
    return this.original.cookies;
  }
  get remoteAddress() {
    return this.original.remoteAddress;
  }
  get formData() {
    return this.applyInterrupt(this.original.formData);
  }
  get text() {
    return this.applyInterrupt(this.original.text);
  }
  get json() {
    return this.applyInterrupt(this.original.json);
  }
  get urlParamsBody() {
    return this.applyInterrupt(this.original.urlParamsBody);
  }
  get arrayBuffer() {
    return this.applyInterrupt(this.original.arrayBuffer);
  }
  get upgrade() {
    return this.applyInterrupt(this.original.upgrade);
  }
  [WebSourceSymbol]() {
    const source = getWebSource(this.original);
    if (source !== undefined)
      responseRegistry.unregister(this.original);
    return source;
  }
  get stream() {
    return suspend4(() => {
      responseRegistry.unregister(this.original);
      return ensuring4(this.original.stream, sync3(() => {
        this.controller.abort();
      }));
    });
  }
  toJSON() {
    return this.original.toJSON();
  }
  [NodeInspectSymbol]() {
    return this.original[NodeInspectSymbol]();
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
}

// node_modules/effect/dist/http/FetchHttpClient.js
var Fetch = /* @__PURE__ */ Reference("effect/http/FetchHttpClient/Fetch", {
  defaultValue: () => globalThis.fetch
});
var StreamBodyFallback = /* @__PURE__ */ Reference("effect/http/FetchHttpClient/StreamBodyFallback", {
  defaultValue: () => "error"
});

class RequestInit extends (/* @__PURE__ */ Service()("effect/http/FetchHttpClient/RequestInit")) {
}
var supportsStreamBody;
var detectStreamBodySupport = () => {
  try {
    let duplexAccessed = false;
    const body = new ReadableStream;
    const request = new Request("https://example.com", {
      method: "POST",
      body,
      get duplex() {
        duplexAccessed = true;
        return "half";
      }
    });
    return (duplexAccessed || request.body === body) && !request.headers.has("Content-Type");
  } catch {
    return false;
  }
};
var fetch = /* @__PURE__ */ make35((request, url, signal, fiber) => {
  if (request.headers.upgrade !== undefined) {
    return fail7(new HttpClientError({
      reason: new TransportError({
        request,
        description: "fetch cannot send an HTTP upgrade request"
      })
    }));
  }
  const fetch = getOrUndefined2(fiber.context, Fetch);
  const options = getOrUndefined2(fiber.context, RequestInit) ?? {};
  let headers = options.headers ? merge2(fromInput(options.headers), request.headers) : request.headers;
  if (headers["content-length"]) {
    headers = remove(headers, "content-length");
  }
  let uploadController;
  const stopUpload = sync3(() => uploadController?.abort());
  const send = (body) => map6(tryPromise2({
    try: () => {
      const init = {
        ...options,
        method: request.method,
        headers,
        body,
        duplex: typeof ReadableStream !== "undefined" && body instanceof ReadableStream ? "half" : undefined,
        signal: uploadController ? AbortSignal.any([signal, uploadController.signal]) : signal
      };
      return fetch ? fetch(url, init) : globalThis.fetch(url, init);
    },
    catch: (cause) => new HttpClientError({
      reason: new TransportError({
        request,
        cause
      })
    })
  }), (response) => {
    const original = fromWeb(request, response);
    if (!uploadController)
      return original;
    if (response.body === null)
      uploadController.abort();
    return Object.create(original, {
      ...Object.fromEntries(["arrayBuffer", "text", "json", "formData", "urlParamsBody"].map((key) => [key, {
        get: () => ensuring2(original[key], stopUpload)
      }])),
      stream: {
        get: () => ensuring4(original.stream, stopUpload)
      }
    });
  }).pipe(onError2(() => stopUpload));
  switch (request.body._tag) {
    case "Raw":
    case "Uint8Array":
      return send(request.body.body);
    case "FormData":
      return send(request.body.formData);
    case "Stream": {
      supportsStreamBody ??= detectStreamBodySupport();
      if (supportsStreamBody) {
        uploadController = new AbortController;
        const uploadSignal = AbortSignal.any([signal, uploadController.signal]);
        const stopped = callback2((resume) => {
          const onAbort = () => resume(interrupt3);
          if (uploadSignal.aborted) {
            onAbort();
            return;
          }
          uploadSignal.addEventListener("abort", onAbort, {
            once: true
          });
          return sync3(() => uploadSignal.removeEventListener("abort", onAbort));
        });
        return flatMap3(toReadableStreamEffect(interruptWhen2(request.body.stream, stopped)), send);
      }
      if (fiber.getRef(StreamBodyFallback) === "error") {
        return fail7(new HttpClientError({
          reason: new EncodeError({
            request,
            description: "Streaming request bodies are not supported in this runtime"
          })
        }));
      }
      return mkArrayBuffer(request.body.stream).pipe(mapError3((cause) => new HttpClientError({
        reason: new EncodeError({
          request,
          cause
        })
      })), flatMap3(send));
    }
  }
  return send(undefined);
});
var layer13 = /* @__PURE__ */ layerMergedContext(/* @__PURE__ */ succeed6(fetch));
// node_modules/@timmo001/effect-gh/src/errors.ts
var RateLimitHeaders = Struct({
  remaining: Int,
  reset: Int
});

class GitHubHttpError extends TaggedError3()("GitHubHttpError", {
  status: Int,
  method: String6,
  url: String6,
  message: String6,
  documentationUrl: NullOr(String6),
  retryAfter: NullOr(Finite),
  rateLimit: NullOr(RateLimitHeaders)
}) {
}
var GraphQLErrorEntry = Struct({
  message: String6,
  type: optionalKey2(String6),
  path: optionalKey2(ArraySchema(Union2([String6, Int])))
});

class GitHubGraphQLError extends TaggedError3()("GitHubGraphQLError", { errors: ArraySchema(GraphQLErrorEntry) }) {
}

class GitHubNetworkError extends TaggedError3()("GitHubNetworkError", { cause: Defect() }) {
}

class GitHubTimeoutError extends TaggedError3()("GitHubTimeoutError", { timeoutMs: Finite }) {
}

class GitHubDecodeError extends TaggedError3()("GitHubDecodeError", { cause: Defect() }) {
}

class GitHubInvalidOptionsError extends TaggedError3()("GitHubInvalidOptionsError", { cause: Defect() }) {
}

class GitHubFileError extends TaggedError3()("GitHubFileError", { path: String6, cause: Defect() }) {
}

// node_modules/@timmo001/effect-gh/src/transient.ts
var transientStatuses = new Set([
  408,
  429,
  500,
  502,
  503,
  504
]);
var isRateLimited = (error) => isTagged(error, "GitHubHttpError") && (error.status === 429 || error.status === 403 && (error.retryAfter !== null || error.rateLimit?.remaining === 0 || /rate limit/i.test(error.message)));
var rateLimitWait = (error, now) => {
  if (!isTagged(error, "GitHubHttpError") || !isRateLimited(error))
    return none2();
  if (error.retryAfter !== null)
    return some2(error.retryAfter * 1000);
  if (error.rateLimit !== null && error.rateLimit.remaining === 0)
    return some2(Math.max(0, error.rateLimit.reset * 1000 - now));
  return none2();
};
var isTransient = (error) => value4(error).pipe(tag3("GitHubTimeoutError", "GitHubNetworkError", () => true), tag3("GitHubHttpError", (http) => isRateLimited(http) || transientStatuses.has(http.status)), orElse4(() => false));
var defaultRetrySchedule = min3([
  exponential("250 millis"),
  spaced("10 seconds")
]).pipe(jittered);
var retryTransient = (options = {}) => (self) => {
  const maxWait = toMillis(options.maxWait ?? "60 seconds");
  const base = options.schedule ?? defaultRetrySchedule;
  const schedule = base.pipe(modifyDelay(({ duration, input }) => currentTimeMillis2.pipe(map6((now) => match(rateLimitWait(input, now), {
    onNone: () => duration,
    onSome: (wait) => millis(wait + 1000)
  })))));
  return retry2(self, {
    while: (error) => !isTransient(error) ? false : currentTimeMillis2.pipe(map6((now) => match(rateLimitWait(error, now), {
      onNone: () => true,
      onSome: (wait) => wait <= maxWait
    }))),
    schedule,
    times: options.times ?? 3
  });
};

// node_modules/@timmo001/effect-gh/src/http.ts
var Method = Literals([
  "GET",
  "HEAD",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "OPTIONS",
  "TRACE"
]);
var RateLimitSnapshot = Struct({
  limit: Int,
  used: Int,
  remaining: Int,
  reset: Int
});

class GitHub extends Service()("@timmo001/effect-gh/GitHub") {
  static retryTransient = retryTransient;
}
var defaultBaseUrl = "https://api.github.com";
var uploadsUrl = "https://uploads.github.com/user-attachments/assets";
var githubHosts = new Set([
  "github.com",
  "api.github.com",
  "uploads.github.com"
]);
var tokenHost = (url) => githubHosts.has(url.host) ? "github.com" : url.host;
var parseUrl = (value, name) => {
  if (!URL.canParse(value))
    throw new Error(`The ${name} is not a valid URL.`);
  return new URL(value);
};
var requireWebUrl = (url, name) => {
  if (url.protocol !== "http:" && url.protocol !== "https:")
    throw new Error(`The ${name} must use http or https.`);
  if (url.username !== "" || url.password !== "")
    throw new Error(`The ${name} must not have a username or password.`);
};
var tokenUrl = (target, baseUrl) => try_3({
  try: () => {
    const root = parseUrl(baseUrl, "baseUrl");
    requireWebUrl(root, "baseUrl");
    const url = parseUrl(target, "request URL");
    const owner = tokenHost(root);
    if (tokenHost(url) !== owner)
      throw new Error(`Refused to send a request to ${url.host}: this layer's token is for ${owner}. Build another layer for another host.`);
    if (root.protocol === "https:" && url.protocol !== "https:")
      throw new Error(`Refused to send a request to ${url.host} without https: this layer's token is for ${owner}.`);
    requireWebUrl(url, "request URL");
    return url.href;
  },
  catch: (cause) => new GitHubInvalidOptionsError({ cause })
});
var apiRoot = (hostname, baseUrl) => hostname === undefined || hostname === "github.com" ? baseUrl : `https://${hostname}/api/v3`;
var graphqlUrl = (root) => root.replace(/\/+$/, "").endsWith("/api/v3") ? `${root.replace(/\/+$/, "").slice(0, -"/v3".length)}/graphql` : `${root.replace(/\/+$/, "")}/graphql`;
var buildUrl = (request, baseUrl) => {
  parseUrl(baseUrl, "baseUrl");
  const url = parseUrl(/^https?:\/\//.test(request.endpoint) ? request.endpoint : `${apiRoot(request.hostname, baseUrl).replace(/\/+$/, "")}/${request.endpoint.replace(/^\/+/, "")}`, "request URL");
  for (const [key, value] of Object.entries(request.query ?? {}))
    for (const item of Array.isArray(value) ? value : [value])
      url.searchParams.append(key, String(item));
  return url.toString();
};
var numberHeader = (headers, name) => {
  const raw = headers[name];
  if (raw === undefined)
    return;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
};
var nextLink = (headers) => {
  for (const entry of (headers["link"] ?? "").split(",")) {
    const match = /<([^>]+)>\s*;\s*rel="?([^";]+)"?/.exec(entry);
    if (match?.[1] !== undefined && match[2]?.trim().split(/\s+/).includes("next") === true)
      return some2(match[1]);
  }
  return none2();
};
var rateLimitHeaders = (headers) => {
  const remaining = numberHeader(headers, "x-ratelimit-remaining");
  const reset = numberHeader(headers, "x-ratelimit-reset");
  return remaining === undefined || reset === undefined ? null : { remaining, reset };
};
var snapshotOf = (headers) => {
  const limit = numberHeader(headers, "x-ratelimit-limit");
  const remaining = numberHeader(headers, "x-ratelimit-remaining");
  const reset = numberHeader(headers, "x-ratelimit-reset");
  if (limit === undefined || remaining === undefined || reset === undefined)
    return;
  return {
    limit,
    remaining,
    reset,
    used: numberHeader(headers, "x-ratelimit-used") ?? limit - remaining
  };
};
var errorBody = fromJsonString2(Struct({
  message: optionalKey2(String6),
  documentation_url: optionalKey2(String6)
}));
var failure = (method, url, response, message) => {
  const body = decodeUnknownOption2(errorBody)(response.text);
  return new GitHubHttpError({
    status: response.status,
    method,
    url,
    message: message ?? flatMapNullishOr(body, (parsed) => parsed.message).pipe(getOrElse(() => response.text.slice(0, 500))),
    documentationUrl: flatMapNullishOr(body, (parsed) => parsed.documentation_url).pipe(getOrNull),
    retryAfter: numberHeader(response.headers, "retry-after") ?? null,
    rateLimit: rateLimitHeaders(response.headers)
  });
};
var decodeJson = (schema, text) => decodeEffect2(fromJsonString2(schema))(text).pipe(mapError3((cause) => new GitHubDecodeError({ cause })));
var envelope = fromJsonString2(Struct({
  data: optionalKey2(Unknown2),
  errors: optionalKey2(ArraySchema(GraphQLErrorEntry))
}));
var layerHttpClient = (options) => effect(GitHub, gen2(function* () {
  const client = yield* HttpClient;
  const fileSystem = yield* FileSystem;
  const baseUrl = options.baseUrl ?? defaultBaseUrl;
  const limits = yield* make27({});
  const baseHeaders = {
    accept: "application/vnd.github+json",
    "x-github-api-version": "2022-11-28",
    "user-agent": options.userAgent ?? "@timmo001/effect-gh"
  };
  const transport = fnUntraced2(function* (request) {
    const url = yield* tokenUrl(request.url, baseUrl);
    if (request.headers["host"] !== undefined)
      return yield* new GitHubInvalidOptionsError({
        cause: new Error("Refused to send a request with its own Host header: the URL alone names the host.")
      });
    const response = yield* client.execute(request.pipe(setUrl(url), bearerToken(value2(options.token)))).pipe(mapError3((cause) => new GitHubNetworkError({ cause })));
    const text = yield* response.text.pipe(mapError3((cause) => new GitHubNetworkError({ cause })));
    const headers = {};
    for (const [name, value] of Object.entries(response.headers))
      if (isString(value))
        headers[name.toLowerCase()] = value;
    const snapshot = snapshotOf(headers);
    if (snapshot !== undefined)
      yield* update(limits, (current) => ({
        ...current,
        [headers["x-ratelimit-resource"] ?? "core"]: snapshot
      }));
    return { response, result: { status: response.status, headers, text } };
  });
  const timeout = options.timeout;
  const limited = (effect2) => timeout === undefined ? effect2 : effect2.pipe(timeoutOrElse2({
    duration: timeout,
    orElse: () => fail7(new GitHubTimeoutError({
      timeoutMs: toMillis(timeout)
    }))
  }));
  const send = (request) => gen2(function* () {
    const url = yield* try_3({
      try: () => buildUrl(request, baseUrl),
      catch: (cause) => new GitHubInvalidOptionsError({ cause })
    });
    const headers = {
      ...baseHeaders,
      ...Object.fromEntries(Object.entries(request.headers ?? {}).map(([name, value]) => [
        name.toLowerCase(),
        value
      ]))
    };
    const base = make34(request.method)(url, { headers });
    const http = request.body === undefined ? base : bodyJsonUnsafe(base, request.body);
    const { result } = yield* transport(http);
    if (result.status >= 200 && result.status < 300 || result.status === 304)
      return result;
    return yield* failure(request.method, url, result);
  }).pipe(limited, withSpan2("GitHub.send"));
  const rest = fn2("GitHub.rest")(function* (request, schema) {
    const response = yield* send(request);
    return yield* decodeJson(schema, response.text);
  });
  const restPages = (request, page) => paginate(request, (current) => gen2(function* () {
    const url = yield* try_3({
      try: () => buildUrl(current, baseUrl),
      catch: (cause) => new GitHubInvalidOptionsError({ cause })
    });
    const { result } = yield* transport(get5(url, {
      headers: {
        ...baseHeaders,
        ...current.headers
      }
    }));
    if (result.status < 200 || result.status >= 300)
      return yield* failure("GET", url, result);
    const value = yield* decodeJson(page, result.text);
    const next = nextLink(result.headers).pipe(map((target) => ({
      method: "GET",
      endpoint: target,
      ...current.hostname !== undefined && {
        hostname: current.hostname
      },
      ...current.headers !== undefined && {
        headers: current.headers
      }
    })));
    return [[value], next];
  }).pipe(limited));
  const graphql = (query, variables, schema, graphqlOptions) => gen2(function* () {
    const root = apiRoot(graphqlOptions?.hostname, baseUrl);
    const url = graphqlUrl(root);
    const body = yield* decodeUnknownEffect2(Json2)({
      query,
      variables
    }).pipe(mapError3((cause) => new GitHubInvalidOptionsError({ cause })));
    const { result } = yield* transport(post(url, { headers: baseHeaders }).pipe(bodyJsonUnsafe(body)));
    const parsed = yield* decodeEffect2(envelope)(result.text).pipe(mapError3((cause) => result.status >= 200 && result.status < 300 ? new GitHubDecodeError({ cause }) : failure("POST", url, result)));
    if (parsed.errors !== undefined && parsed.errors.length > 0)
      return yield* new GitHubGraphQLError({ errors: parsed.errors });
    if (result.status < 200 || result.status >= 300)
      return yield* failure("POST", url, result);
    return yield* decodeUnknownEffect2(schema)(parsed.data).pipe(mapError3((cause) => new GitHubDecodeError({ cause })));
  }).pipe(limited, withSpan2("GitHub.graphql"));
  const upload = (input) => gen2(function* () {
    const bytes = yield* fileSystem.readFile(input.path).pipe(mapError3((cause) => new GitHubFileError({ path: input.path, cause })));
    const name = input.path.split(/[\\/]/).at(-1) ?? input.path;
    const url = `${uploadsUrl}?${new URLSearchParams({
      name,
      content_type: input.contentType,
      repository_id: String(input.repositoryId)
    }).toString()}`;
    const { result } = yield* transport(post(url, {
      headers: {
        ...baseHeaders,
        "content-type": "application/octet-stream"
      }
    }).pipe(bodyUint8Array(bytes)));
    if (result.status === 404)
      return yield* failure("POST", url, result, `This token can't write to repository ${input.repositoryId}, so it can't upload attachments there.`);
    if (result.status < 200 || result.status >= 300)
      return yield* failure("POST", url, result);
    return (yield* decodeJson(Struct({ url: String6 }), result.text)).url;
  }).pipe(limited, withSpan2("GitHub.upload"));
  const rateLimit = (resource) => get4(limits).pipe(map6((current) => fromNullishOr(current[resource])));
  return GitHub.of({ send, rest, restPages, graphql, upload, rateLimit });
}));
// node_modules/@timmo001/effect-gh/src/cli/errors.ts
class GhCommandError extends TaggedError3()("GhCommandError", {
  executable: String6,
  exitCode: Int,
  stdout: String6,
  stdoutTruncated: Boolean3,
  stderr: String6,
  stderrTruncated: Boolean3
}) {
}

class GhPlatformError extends TaggedError3()("GhPlatformError", { executable: String6, cause: Defect() }) {
}

class GhTimeoutError extends TaggedError3()("GhTimeoutError", { executable: String6, timeoutMs: Finite }) {
}

class GhDecodeError extends TaggedError3()("GhDecodeError", { cause: Defect() }) {
}

class GhOutputLimitError extends TaggedError3()("GhOutputLimitError", { executable: String6, limitBytes: Int }) {
}

class GhInvalidOptionsError extends TaggedError3()("GhInvalidOptionsError", { cause: Defect() }) {
}

// node_modules/@timmo001/effect-gh/src/cli/transient.ts
var statusPattern = /\b(?:HTTP|status(?: code)?)\s*(\d{3})\b/i;
var transientStatuses2 = new Set([
  408,
  429,
  500,
  502,
  503,
  504
]);
var networkPattern = /connection reset|could not resolve host|error connecting to|no such host|temporary failure in name resolution|network is unreachable|no route to host|temporarily unavailable|tls handshake|i\/o timeout|timed out|context deadline exceeded/i;
var httpStatus = (error) => {
  if (!(error instanceof GhCommandError))
    return none2();
  const match = statusPattern.exec(error.stderr);
  return match?.[1] === undefined ? none2() : some2(Number(match[1]));
};
var isRateLimited2 = (error) => error instanceof GhCommandError && (contains(httpStatus(error), 429) || /rate limit/i.test(`${error.stderr}
${error.stdout}`));
var isTransient2 = (error) => value4(error).pipe(tags2({
  GhTimeoutError: () => true,
  GhCommandError: (error) => isRateLimited2(error) || exists(httpStatus(error), (status) => transientStatuses2.has(status)) || networkPattern.test(error.stderr)
}), orElse4(() => false));
var defaultRetrySchedule2 = min3([
  exponential("250 millis"),
  spaced("10 seconds")
]).pipe(jittered);
var retryTransient2 = (options = {}) => (self) => retry2(self, {
  while: isTransient2,
  schedule: options.schedule ?? defaultRetrySchedule2,
  times: options.times ?? 3
});

// node_modules/@timmo001/effect-gh/src/cli/gh.ts
var GhOutput = Struct({
  stdout: String6,
  stderr: String6,
  exitCode: Int
});
var GhChunk = TaggedUnion({
  Stdout: { text: String6 },
  Stderr: { text: String6 }
});

class Gh extends Service()("@timmo001/effect-gh/Gh") {
  static retryTransient = retryTransient2;
}
var outputLimit = 65536;
var layer14 = (defaults = {}) => effect(Gh, gen2(function* () {
  const spawner = yield* ChildProcessSpawner;
  const open = fn2("Gh.stream")(function* (args, options) {
    const executable = options.executable ?? "gh";
    const handle = yield* spawner.spawn(make31(executable, args, {
      cwd: options.cwd,
      env: {
        ...defaults.env,
        ...options.env,
        GH_PROMPT_DISABLED: "1",
        GH_PAGER: "cat",
        PAGER: "cat",
        NO_COLOR: "1",
        CLICOLOR: "0",
        CLICOLOR_FORCE: "0",
        GH_FORCE_TTY: undefined,
        GH_SPINNER_DISABLED: "1"
      },
      extendEnv: true,
      shell: false,
      stdin: options.stdin === undefined ? "ignore" : "pipe",
      stdout: "pipe",
      stderr: "pipe",
      forceKillAfter: "1 second"
    })).pipe(mapError3((cause) => new GhPlatformError({ executable, cause })));
    let stdout = "";
    let stdoutTruncated = false;
    let stderr = "";
    let stderrTruncated = false;
    const output = merge4(handle.stdout.pipe(decodeText2(), map9((text) => {
      stdoutTruncated ||= stdout.length + text.length > outputLimit;
      stdout = (stdout + text).slice(-outputLimit);
      return GhChunk.cases.Stdout.make({ text });
    })), handle.stderr.pipe(decodeText2(), map9((text) => {
      stderrTruncated ||= stderr.length + text.length > outputLimit;
      stderr = (stderr + text).slice(-outputLimit);
      return GhChunk.cases.Stderr.make({ text });
    }))).pipe(mapError5((cause) => new GhPlatformError({ executable, cause })));
    const limitBytes = options.maxOutputBytes;
    const limited = limitBytes === undefined ? output : output.pipe(mapAccumEffect(() => 0, (bytes, chunk) => {
      const total = isTagged(chunk, "Stdout") ? bytes + new TextEncoder().encode(chunk.text).byteLength : bytes;
      return total > limitBytes ? fail7(new GhOutputLimitError({ executable, limitBytes })) : succeed6([total, [chunk]]);
    }));
    const completion = gen2(function* () {
      const exitCode = yield* handle.exitCode.pipe(mapError3((cause) => new GhPlatformError({ executable, cause })));
      if (exitCode !== 0) {
        return yield* new GhCommandError({
          executable,
          exitCode,
          stdout,
          stdoutTruncated,
          stderr,
          stderrTruncated
        });
      }
    });
    const completed = limited.pipe(concat2(fromEffect2(completion).pipe(drain3)));
    if (options.stdin === undefined)
      return completed;
    const input = isString(options.stdin) ? new TextEncoder().encode(options.stdin) : options.stdin;
    return completed.pipe(mergeEffect2(run2(succeed9(input), handle.stdin).pipe(mapError3((cause) => new GhPlatformError({ executable, cause })))));
  });
  const stream = (args, overrides) => suspend4(() => {
    const options = { ...defaults, ...overrides };
    const output = unwrap4(open(args, options));
    if (options.timeout == null)
      return output;
    if (!isFinite(fromInputUnsafe(options.timeout)))
      return output;
    const timeoutMs = toMillis(options.timeout);
    return output.pipe(mergeEffect2(sleep2(options.timeout).pipe(andThen2(fail7(new GhTimeoutError({
      executable: options.executable ?? "gh",
      timeoutMs
    }))))));
  });
  const execute = fn2("Gh.execute")(function* (args, options) {
    return yield* stream(args, options).pipe(runFold2(() => ({ stdout: "", stderr: "", exitCode: 0 }), (output, chunk) => value4(chunk).pipe(tag3("Stdout", ({ text }) => ({
      ...output,
      stdout: output.stdout + text
    })), tag3("Stderr", ({ text }) => ({
      ...output,
      stderr: output.stderr + text
    })), exhaustive2)));
  });
  const json = fn2("Gh.json")(function* (args, schema, options) {
    const output = yield* execute(args, options);
    return yield* decodeEffect2(fromJsonString2(schema))(output.stdout).pipe(mapError3((cause) => new GhDecodeError({ cause })));
  });
  const interactive = fn2("Gh.interactive")(function* (args, overrides) {
    const options = { ...defaults, ...overrides };
    const executable = options.executable ?? "gh";
    const run = scoped2(gen2(function* () {
      const handle = yield* spawner.spawn(make31(executable, args, {
        cwd: options.cwd,
        env: { ...defaults.env, ...options.env },
        extendEnv: true,
        shell: false,
        stdin: "inherit",
        stdout: "inherit",
        stderr: "inherit",
        forceKillAfter: "1 second"
      }));
      return yield* handle.exitCode;
    })).pipe(mapError3((cause) => new GhPlatformError({ executable, cause })), flatMap3((exitCode) => exitCode === 0 ? void_3 : fail7(new GhCommandError({
      executable,
      exitCode,
      stdout: "",
      stdoutTruncated: false,
      stderr: "",
      stderrTruncated: false
    }))));
    if (options.timeout == null || !isFinite(fromInputUnsafe(options.timeout)))
      return yield* run;
    const timeoutMs = toMillis(options.timeout);
    return yield* run.pipe(timeoutOrElse2({
      duration: options.timeout,
      orElse: () => fail7(new GhTimeoutError({ executable, timeoutMs }))
    }));
  });
  return Gh.of({ execute, json, stream, interactive });
}));

// node_modules/@timmo001/effect-gh/src/auth.ts
var Token = {
  fromEnv: Redacted2("GH_TOKEN").pipe(orElse2(() => Redacted2("GITHUB_TOKEN"))),
  fromGhCli: fn2("Token.fromGhCli")(function* (input = {}, options) {
    const gh = yield* Gh;
    const output = yield* gh.execute([
      "auth",
      "token",
      ...input.hostname === undefined ? [] : ["--hostname", input.hostname]
    ], options);
    return make10(output.stdout.trim());
  })
};
var scopes = fn2("Auth.scopes")(function* () {
  const github = yield* GitHub;
  const response = yield* github.send({ method: "HEAD", endpoint: "user" });
  return fromNullishOr(response.headers["x-oauth-scopes"]).pipe(map((value) => value.split(",").map((scope) => scope.trim()).filter((scope) => scope !== "")));
});
// node_modules/@timmo001/effect-gh/src/api.ts
var queryValue = Union2([String6, Finite, Boolean3]);
var requestSchema = Struct({
  endpoint: NonEmptyString,
  method: Method,
  hostname: optionalKey2(NonEmptyString),
  query: optionalKey2(Record(String6, Union2([queryValue, ArraySchema(queryValue)]))),
  headers: optionalKey2(Record(String6, String6)),
  body: optionalKey2(Json2)
});
var pageRequestSchema = Struct({
  ...requestSchema.fields,
  endpoint: NonEmptyString.check(isPattern2(/^(?!\/?graphql(?:[?#]|$))/)),
  method: Literal2("GET"),
  body: optionalKey2(Never2)
});
var prepare = fn2("Api.prepare")(function* (request) {
  yield* decodeEffect2(requestSchema)(request).pipe(mapError3((cause) => new GitHubInvalidOptionsError({ cause })));
  return request;
});
var raw2 = fn2("Api.raw")(function* (request) {
  const github = yield* GitHub;
  return yield* github.send(yield* prepare(request));
});
var empty11 = fn2("Api.empty")(function* (request) {
  yield* raw2(request);
});
var text2 = fn2("Api.text")(function* (request) {
  return (yield* raw2(request)).text;
});
var headers = fn2("Api.headers")(function* (request) {
  return (yield* raw2(request)).headers;
});
var Conditional = taggedEnum();
var conditional = fn2("Api.conditional")(function* (request, schema, validators = {}) {
  const response = yield* raw2({
    ...request,
    method: "GET",
    headers: {
      ...request.headers,
      ...validators.etag !== undefined && {
        "If-None-Match": validators.etag
      },
      ...validators.lastModified !== undefined && {
        "If-Modified-Since": validators.lastModified
      }
    }
  });
  if (response.status === 304)
    return Conditional.NotModified({ headers: response.headers });
  const value = yield* decodeEffect2(fromJsonString2(schema))(response.text).pipe(mapError3((cause) => new GitHubDecodeError({ cause })));
  return Conditional.Modified({
    value,
    validators: {
      ...response.headers.etag !== undefined && {
        etag: response.headers.etag
      },
      ...response.headers["last-modified"] !== undefined && {
        lastModified: response.headers["last-modified"]
      }
    },
    headers: response.headers
  });
});
var json2 = fn2("Api.json")(function* (request, schema) {
  const github = yield* GitHub;
  return yield* github.rest(yield* prepare(request), schema);
});
var pages = fn2("Api.pages")(function* (request, schema) {
  yield* decodeEffect2(pageRequestSchema)(request).pipe(mapError3((cause) => new GitHubInvalidOptionsError({ cause })));
  const github = yield* GitHub;
  return yield* runCollect(github.restPages(request, schema));
});
var pageStream = (request, schema) => unwrap4(gen2(function* () {
  yield* decodeEffect2(pageRequestSchema)(request).pipe(mapError3((cause) => new GitHubInvalidOptionsError({ cause })));
  const github = yield* GitHub;
  return github.restPages(request, schema);
}));

// node_modules/@timmo001/effect-gh/src/internal.ts
var positiveInteger = Int.check(isGreaterThan2(0));
var repository = String6.check(isPattern2(/^(?:[a-zA-Z0-9.-]+(?::[0-9]+)?\/)?[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/));
var decodeOptions = fn2("decodeOptions")(function* (schema, input) {
  return yield* decodeUnknownEffect2(schema)(input).pipe(mapError3((cause) => new GitHubInvalidOptionsError({ cause })));
});
var splitRepository = (repo) => {
  const parts = repo.split("/");
  const [owner = "", name = ""] = parts.slice(-2);
  const hostname = parts.length === 3 ? parts[0] : undefined;
  return hostname === undefined ? { owner, name } : { owner, name, hostname };
};
var restRequest = (request, hostname) => hostname === undefined ? request : { ...request, hostname };
var repoPath = (repo) => {
  const { owner, name, hostname } = splitRepository(repo);
  return { path: `repos/${owner}/${name}`, owner, name, hostname };
};
var repoRequest = (repo, rest, request) => {
  const { path, hostname } = repoPath(repo);
  return restRequest({
    ...request,
    endpoint: rest === "" ? path : `${path}/${rest}`
  }, hostname);
};
var urlReference = /^https?:\/\/([^/]+)\/([^/]+)\/([^/]+)\/(?:issues|pull|discussions)\/(\d+)(?:[/?#].*)?$/;
var resolveReference = fn2("resolveReference")(function* (reference, repo) {
  const fail = (message) => new GitHubInvalidOptionsError({ cause: new Error(message) });
  if (isString(reference)) {
    const match = urlReference.exec(reference);
    if (match !== null) {
      const [, host = "", owner = "", name = "", number = ""] = match;
      const hostname = host === "github.com" ? undefined : host;
      return {
        owner,
        name,
        number: Number(number),
        repo: hostname === undefined ? `${owner}/${name}` : `${host}/${owner}/${name}`,
        ...hostname !== undefined && { hostname }
      };
    }
    if (!/^\d+$/.test(reference))
      return yield* fail(`Not an issue number or URL: ${reference}`);
  }
  const number = Number(reference);
  if (!Number.isInteger(number) || number <= 0)
    return yield* fail(`Not a positive issue number: ${String(reference)}`);
  if (repo === undefined)
    return yield* fail(`A number needs a repository: ${String(reference)}`);
  return { ...splitRepository(repo), number, repo };
});
var repoPages = (repo, rest, query = {}) => {
  const { path, hostname } = repoPath(repo);
  return {
    endpoint: rest === "" ? path : `${path}/${rest}`,
    method: "GET",
    query: { per_page: 100, ...query },
    ...hostname !== undefined && { hostname }
  };
};
var Author = NullOr(Struct({ login: String6 }));
var GraphqlActor = Struct({
  login: String6,
  actorType: optionalKey2(String6)
}).pipe(decodeTo2(Struct({ login: String6 }), transform2({
  decode: ({ login, actorType }) => ({
    login: actorType === "Bot" ? `app/${login}` : login
  }),
  encode: ({ login }) => ({ login })
})));
var Milestone = Struct({
  number: Int,
  title: String6,
  description: NullOr(String6),
  dueOn: NullOr(String6)
});
var PageInfo = Struct({
  hasNextPage: Boolean3,
  endCursor: NullOr(String6)
});
var collectPages = fnUntraced2(function* (page, limit = Number.POSITIVE_INFINITY) {
  const items = [];
  let after = null;
  while (true) {
    const result = yield* page(after);
    items.push(...result.nodes);
    if (!result.pageInfo.hasNextPage || result.pageInfo.endCursor === null || items.length >= limit)
      return items.slice(0, limit);
    after = result.pageInfo.endCursor;
  }
});

// node_modules/@timmo001/effect-gh/src/release.ts
var Fields = Struct({
  id: String6,
  databaseId: Int,
  tagName: String6,
  name: String6,
  url: String6,
  apiUrl: String6,
  uploadUrl: String6,
  tarballUrl: String6,
  zipballUrl: String6,
  body: String6,
  author: Struct({ id: String6, login: String6 }),
  isDraft: Boolean3,
  isPrerelease: Boolean3,
  isImmutable: Boolean3,
  targetCommitish: String6,
  createdAt: String6,
  publishedAt: NullOr(String6),
  assets: ArraySchema(Struct({ name: String6, url: String6 }))
});
var RestRelease = Struct({
  id: Int,
  node_id: String6,
  tag_name: String6,
  name: NullOr(String6),
  html_url: String6,
  url: String6,
  upload_url: String6,
  tarball_url: NullOr(String6),
  zipball_url: NullOr(String6),
  body: optionalKey2(NullOr(String6)),
  author: Struct({ node_id: String6, login: String6 }),
  draft: Boolean3,
  prerelease: Boolean3,
  immutable: optionalKey2(Boolean3),
  target_commitish: String6,
  created_at: String6,
  published_at: NullOr(String6),
  assets: ArraySchema(Struct({
    id: Int,
    name: String6,
    browser_download_url: String6
  }))
});
var toFields = (release) => ({
  id: release.node_id,
  databaseId: release.id,
  tagName: release.tag_name,
  name: release.name ?? "",
  url: release.html_url,
  apiUrl: release.url,
  uploadUrl: release.upload_url,
  tarballUrl: release.tarball_url ?? "",
  zipballUrl: release.zipball_url ?? "",
  body: release.body ?? "",
  author: { id: release.author.node_id, login: release.author.login },
  isDraft: release.draft,
  isPrerelease: release.prerelease,
  isImmutable: release.immutable ?? false,
  targetCommitish: release.target_commitish,
  createdAt: release.created_at,
  publishedAt: release.published_at,
  assets: release.assets.map((asset) => ({
    name: asset.name,
    url: asset.browser_download_url
  }))
});
var isNotFound = (error) => isTagged(error, "GitHubHttpError") && error.status === 404;
var encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");
var find = (repo, tag) => tag === undefined ? json2(repoRequest(repo, "releases/latest", { method: "GET" }), RestRelease) : json2(repoRequest(repo, `releases/tags/${encodeURIComponent(tag)}`, {
  method: "GET"
}), RestRelease).pipe(catchIf2(isNotFound, (error) => pages(repoPages(repo, "releases"), ArraySchema(RestRelease)).pipe(map6((pages) => pages.flat().find((release) => release.tag_name === tag)), flatMap3((release) => release === undefined ? fail7(error) : succeed6(release)))));
var view = fn2("Release.view")(function* (input) {
  const release = yield* find(input.repo, input.tag);
  return pick(toFields(release), input.fields);
});
var exists2 = fn2("Release.exists")(function* (input) {
  return yield* find(input.repo, input.tag).pipe(as2(true), catchIf2(isNotFound, () => succeed6(false)));
});
var ListItem = Struct({
  tagName: String6,
  name: String6,
  isDraft: Boolean3,
  isPrerelease: Boolean3,
  isLatest: Boolean3,
  isImmutable: Boolean3,
  createdAt: String6,
  publishedAt: String6
});
var list = fn2("Release.list")(function* (input) {
  const limit = input.limit ?? 30;
  const wanted = (release) => !(input.excludeDrafts && release.draft) && !(input.excludePrereleases && release.prerelease);
  const latest = yield* json2(repoRequest(input.repo, "releases/latest", { method: "GET" }), RestRelease).pipe(map6((release) => release.id), catchIf2(isNotFound, () => undefined_2));
  const request = repoPages(input.repo, "releases", {
    per_page: Math.min(Math.max(limit, 1), 100)
  });
  const releases = input.order === "asc" ? (yield* pages(request, ArraySchema(RestRelease))).flat().reverse().filter(wanted).slice(0, limit) : yield* pageStream(request, ArraySchema(RestRelease)).pipe(flattenIterable, filter6(wanted), take3(limit), runCollect);
  return releases.map((release) => ({
    tagName: release.tag_name,
    name: release.name ?? "",
    isDraft: release.draft,
    isPrerelease: release.prerelease,
    isLatest: release.id === latest,
    isImmutable: release.immutable ?? false,
    createdAt: release.created_at,
    publishedAt: release.published_at ?? "0001-01-01T00:00:00Z"
  }));
});
var remove3 = fn2("Release.remove")(function* (input) {
  const release = yield* find(input.repo, input.tag);
  yield* empty11(repoRequest(input.repo, `releases/${release.id}`, { method: "DELETE" }));
  if (input.cleanupTag)
    yield* empty11(repoRequest(input.repo, `git/refs/tags/${encodePath(input.tag)}`, {
      method: "DELETE"
    }));
});
var removeAsset = fn2("Release.removeAsset")(function* (input) {
  const release = yield* find(input.repo, input.tag);
  const asset = release.assets.find((entry) => entry.name === input.asset);
  if (asset === undefined)
    return yield* new GitHubInvalidOptionsError({
      cause: new Error(`Release ${input.tag} has no asset ${input.asset}`)
    });
  yield* empty11(repoRequest(input.repo, `releases/assets/${asset.id}`, {
    method: "DELETE"
  }));
});
var settingBody = (settings, notes) => ({
  ...settings.title !== undefined && { name: settings.title },
  ...notes !== undefined && { body: notes },
  ...settings.target !== undefined && { target_commitish: settings.target },
  ...settings.prerelease !== undefined && { prerelease: settings.prerelease },
  ...settings.draft !== undefined && { draft: settings.draft }
});
var GeneratedNotes = Struct({
  name: String6,
  body: String6
});
var create = fn2("Release.create")(function* (input) {
  if (input.verifyTag)
    yield* empty11(repoRequest(input.repo, `git/ref/tags/${encodePath(input.tag)}`, {
      method: "GET"
    }));
  const notes = input.notes;
  const generated = input.generateNotes && input.notesStartTag !== undefined ? yield* json2(repoRequest(input.repo, "releases/generate-notes", {
    method: "POST",
    body: {
      tag_name: input.tag,
      previous_tag_name: input.notesStartTag,
      ...input.target !== undefined && {
        target_commitish: input.target
      }
    }
  }), GeneratedNotes) : undefined;
  const body = settingBody({
    ...input,
    ...generated !== undefined && input.title === undefined && { title: generated.name }
  }, generated === undefined ? notes : [notes, generated.body].filter((part) => part !== undefined).join(`

`));
  const created = yield* json2(repoRequest(input.repo, "releases", {
    method: "POST",
    body: {
      tag_name: input.tag,
      ...body,
      ...input.generateNotes && generated === undefined && { generate_release_notes: true }
    }
  }), Struct({ html_url: String6 }));
  return { url: created.html_url };
});
var edit = fn2("Release.edit")(function* (input) {
  const release = yield* find(input.repo, input.tag);
  const notes = input.notes;
  yield* empty11(repoRequest(input.repo, `releases/${release.id}`, {
    method: "PATCH",
    body: settingBody(input, notes)
  }));
});
// node_modules/@timmo001/effect-gh/src/cli/release.ts
var repoArgs = (repo) => repo === undefined ? [] : ["--repo", repo];
var upload = fn2("Release.upload")(function* (input, options) {
  const gh = yield* Gh;
  yield* gh.execute([
    "release",
    "upload",
    input.tag,
    ...input.assets,
    ...repoArgs(input.repo),
    ...input.clobber ? ["--clobber"] : []
  ], options);
});
var download = fn2("Release.download")(function* (input, options) {
  const gh = yield* Gh;
  yield* gh.execute([
    "release",
    "download",
    input.tag,
    ...repoArgs(input.repo),
    ...input.patterns.flatMap((pattern) => ["--pattern", pattern]),
    "--dir",
    input.directory
  ], options);
});
var verify = fn2("Release.verify")(function* (input = {}, options) {
  const gh = yield* Gh;
  yield* gh.execute([
    "release",
    "verify",
    ...repoArgs(input.repo),
    ...input.tag === undefined ? [] : ["--", input.tag]
  ], options);
});
var verifyAsset = fn2("Release.verifyAsset")(function* (input, options) {
  const gh = yield* Gh;
  yield* gh.execute([
    "release",
    "verify-asset",
    ...repoArgs(input.repo),
    "--",
    ...input.tag === undefined ? [] : [input.tag],
    input.file
  ], options);
});
// src/action/GitHubCommand.ts
var apiLayer = effect(GitHub, gen2(function* () {
  const scope = yield* Scope;
  const services = yield* context2();
  const connect = yield* cached2(gen2(function* () {
    const token = yield* Token.fromEnv.pipe(mapError3(() => new GitHubInvalidOptionsError({
      cause: new Error("Set GH_TOKEN or GITHUB_TOKEN to reach the GitHub API")
    })));
    const baseUrl = yield* String7("GITHUB_API_URL").pipe(withDefault3("https://api.github.com"), mapError3((cause) => new GitHubInvalidOptionsError({ cause })));
    const built = yield* buildWithScope(layerHttpClient({ token, baseUrl, userAgent: "timmo001-workflows" }), scope).pipe(provideContext2(services));
    return get(built, GitHub);
  }));
  return GitHub.of({
    send: (request) => connect.pipe(flatMap3((github) => github.send(request))),
    rest: (request, schema) => connect.pipe(flatMap3((github) => github.rest(request, schema))),
    restPages: (request, page) => unwrap4(connect.pipe(map6((github) => github.restPages(request, page)))),
    graphql: (query, variables, schema, options) => connect.pipe(flatMap3((github) => github.graphql(query, variables, schema, options))),
    upload: (input) => connect.pipe(flatMap3((github) => github.upload(input))),
    rateLimit: (resource) => connect.pipe(flatMap3((github) => github.rateLimit(resource)), orElseSucceed2(() => none2()))
  });
}));
var layer16 = () => mergeAll2(layer14(), apiLayer.pipe(provide2(layer13)));
var mapError6 = (label) => mapError3((error) => new ActionFailure({
  title: "Command failed",
  message: value4(error).pipe(tag3("GhCommandError", (error) => error.stderr.trim() || `Command failed with exit code ${error.exitCode}: ${label}`), tag3("GhTimeoutError", "GitHubTimeoutError", (error) => `Command timed out after ${error.timeoutMs}ms: ${label}`), tag3("GhOutputLimitError", (error) => `Command output passed ${error.limitBytes} bytes: ${label}`), tag3("GitHubHttpError", (error) => `${error.message || "GitHub request failed"} (HTTP ${error.status}): ${label}`), tag3("GitHubGraphQLError", (error) => `${error.errors.map((entry) => entry.message).join("; ")}: ${label}`), tag3("GhPlatformError", "GhDecodeError", "GhInvalidOptionsError", "GitHubNetworkError", "GitHubDecodeError", "GitHubInvalidOptionsError", "GitHubFileError", (error) => String(error.cause)), exhaustive2)
}));
var run3 = (label, operation) => operation.pipe(tapError2((error) => error instanceof GhCommandError && error.stderr !== "" ? writeStderr(error.stderr.endsWith(`
`) ? error.stderr : `${error.stderr}
`) : void_3), mapError6(label));
var writeStderr = (text) => sync3(() => {
  process.stderr.write(text);
});

// src/actions/prepare-arch-bin/workflow.ts
import { createHash } from "node:crypto";
import { basename, join as join4 } from "node:path";

// src/action/ActionOutputs.ts
import { randomBytes as randomBytes2 } from "node:crypto";
var githubOutputPath = () => process.env.GITHUB_OUTPUT;
var setOutput = (name, value) => gen2(function* () {
  const path = githubOutputPath();
  if (path === undefined) {
    yield* sync3(() => {
      process.stdout.write(`::set-output name=${name}::${value}
`);
    });
    return;
  }
  const fs = yield* FileSystem;
  const delimiter = `ghadelim_${randomBytes2(16).toString("hex")}`;
  yield* fs.writeFileString(path, `${name}<<${delimiter}
${value}
${delimiter}
`, {
    flag: "a"
  }).pipe(orDie2);
});

// src/actions/release-bun-cli/workflow.ts
var Stage = Literals([
  "allocate-version",
  "validate-inputs",
  "compile",
  "smoke-test",
  "prepare-package",
  "install-nfpm",
  "build-assets",
  "verify-assets",
  "publish-release"
]);
var Architecture = Literals(["x86_64", "aarch64"]);
var GitHubBoolean = Literals(["true", "false"]);
var Inputs = Struct({
  stage: Stage,
  binaryName: optionalKey2(String6),
  packageName: optionalKey2(String6),
  entrypoint: optionalKey2(String6),
  packageConfig: optionalKey2(String6),
  architecture: optionalKey2(Architecture),
  smokeTestArguments: optionalKey2(String6),
  packagePrepareCommand: optionalKey2(String6),
  archiveExtraPaths: optionalKey2(String6),
  prerelease: optionalKey2(GitHubBoolean),
  releaseVersion: optionalKey2(String6),
  sourceSha: optionalKey2(String6),
  existingRelease: optionalKey2(GitHubBoolean),
  assetRoot: optionalKey2(String6),
  nfpmVersion: optionalKey2(String6),
  versionDefine: optionalKey2(String6)
});
var architectureProfiles = {
  x86_64: {
    bunTarget: "bun-linux-x64-baseline",
    debArchitecture: "amd64",
    nfpmArchitecture: "amd64",
    nfpmDownloadArchitecture: "x86_64",
    rpmArchitecture: "x86_64"
  },
  aarch64: {
    bunTarget: "bun-linux-arm64",
    debArchitecture: "arm64",
    nfpmArchitecture: "arm64",
    nfpmDownloadArchitecture: "arm64",
    rpmArchitecture: "aarch64"
  }
};
var VERSION_PATTERN = /^[0-9]{8}\.[0-9]+$/;
var SEMVER_PATTERN = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/;
var isReleaseVersion = (version) => VERSION_PATTERN.test(version) || SEMVER_PATTERN.test(version);
var DEFINE_KEY_PATTERN = /^[A-Za-z_$][A-Za-z0-9_$]*(\.[A-Za-z_$][A-Za-z0-9_$]*)*$/;
var IDENTITY_PATTERN = /^[a-z0-9][a-z0-9._+-]*$/;
var linuxAssetNames = (packageName, version, architecture) => {
  const profile = architectureProfiles[architecture];
  return [
    `${packageName}-${version}-linux-${architecture}.tar.gz`,
    `${packageName}_${version}_${profile.debArchitecture}.deb`,
    `${packageName}-${version}-1.${profile.rpmArchitecture}.rpm`
  ];
};
var isSafeRelativePath = (path) => path.length > 0 && !path.startsWith("/") && !/(^|\/)\.\.?(\/|$)/.test(path);
var newlineValues = (value) => {
  if (value === undefined || value === "")
    return [];
  return value.split(`
`).filter((line) => line.length > 0);
};
var archiveMemberPaths = (binaryName, extraPaths) => [binaryName, ...newlineValues(extraPaths)];
var failure2 = (message, title) => {
  if (title === undefined)
    return new ActionFailure({ message });
  return new ActionFailure({ message, title });
};
var requireInput = (value, name) => value === undefined ? fail7(failure2(`Input is required: ${name}`)) : succeed6(value);
var mapCommand = mapError3((error) => failure2(error.stderr.length > 0 ? error.stderr : `Command failed with exit code ${error.exitCode}: ${error.command}`, "Command failed"));
var commandLines = (stdout) => {
  const trimmed = stdout.trim();
  return trimmed === "" ? [] : trimmed.split(`
`);
};
var resolveReleaseVersion = (input) => {
  if (input.requestedVersion !== undefined) {
    if (!isReleaseVersion(input.requestedVersion)) {
      return failure2(`Invalid release version: ${input.requestedVersion}`);
    }
    return input.requestedVersion;
  }
  const existing = input.tagsPointingAtSource.find((tag) => VERSION_PATTERN.test(tag));
  if (existing !== undefined)
    return existing;
  const latest = input.tagsForReleaseDate[0];
  if (latest === undefined)
    return `${input.releaseDate}.0`;
  const prefix = `${input.releaseDate}.`;
  const sequence = latest.startsWith(prefix) ? latest.slice(prefix.length) : "";
  if (!/^[0-9]+$/.test(sequence)) {
    return failure2(`Invalid release tag in the ${input.releaseDate} series: ${latest}`);
  }
  return `${input.releaseDate}.${Number.parseInt(sequence, 10) + 1}`;
};
var validateIdentity = (input) => {
  if (!IDENTITY_PATTERN.test(input.binaryName)) {
    return failure2(`Invalid binary name: ${input.binaryName}`);
  }
  if (!IDENTITY_PATTERN.test(input.packageName)) {
    return failure2(`Invalid package name: ${input.packageName}`);
  }
  for (const path of [input.entrypoint, input.packageConfig]) {
    if (!isSafeRelativePath(path)) {
      return failure2(`Paths must be relative and must not contain dot segments: ${path}`);
    }
  }
};
var compileScript = String.raw`set -euo pipefail
mkdir -p dist/release/root
define=()
if [[ -n "$VERSION_DEFINE" ]]; then
  define=(--define "$VERSION_DEFINE=\"$RELEASE_VERSION\"")
fi
bun build "$ENTRYPOINT" --compile --target="$BUN_TARGET" "\${define[@]}" --outfile "dist/release/root/$BINARY_NAME"`.replaceAll("\\${", "${");
var smokeTestScript = String.raw`set -euo pipefail
while IFS= read -r invocation || [[ -n "$invocation" ]]; do
  [[ -n "$invocation" ]] || continue
  read -r -a arguments <<< "$invocation"
  "dist/release/root/$BINARY_NAME" "\${arguments[@]}"
done <<< "$SMOKE_TEST_ARGUMENTS"`.replaceAll("\\${", "${");
var installNfpmScript = String.raw`set -euo pipefail
archive="nfpm_\${NFPM_VERSION}_Linux_\${NFPM_DOWNLOAD_ARCHITECTURE}.tar.gz"
base_url="https://github.com/goreleaser/nfpm/releases/download/v\${NFPM_VERSION}"
curl --fail --location --silent --show-error --output "$archive" "$base_url/$archive"
curl --fail --location --silent --show-error --output checksums.txt "$base_url/checksums.txt"
grep "  \${archive}$" checksums.txt | sha256sum --check --strict
tar --extract --gzip --file "$archive" nfpm
chmod 0755 nfpm`.replaceAll("\\${", "${");
var writeArchiveScript = String.raw`set -euo pipefail
assets="dist/release/assets"
mkdir -p "$assets"
mapfile -t archive_paths <<< "$ARCHIVE_PATHS"
tar --create --sort=name --mtime='@0' --owner=0 --group=0 --numeric-owner \
  --directory=dist/release/root "\${archive_paths[@]}" \
  | gzip --no-name > "$assets/\${PACKAGE_NAME}-\${VERSION}-linux-\${RELEASE_ARCHITECTURE}.tar.gz"`.replaceAll("\\${", "${");
var packageAssetsScript = String.raw`set -euo pipefail
assets="dist/release/assets"
./nfpm package --config "$PACKAGE_CONFIG" --packager deb \
  --target "$assets/\${PACKAGE_NAME}_\${VERSION}_\${DEB_ARCHITECTURE}.deb"
./nfpm package --config "$PACKAGE_CONFIG" --packager rpm \
  --target "$assets/\${PACKAGE_NAME}-\${VERSION}-1.\${RPM_ARCHITECTURE}.rpm"`.replaceAll("\\${", "${");
var verifyAssetsScript = String.raw`set -euo pipefail
expected_assets=6
actual_assets="$(find "$ASSET_ROOT" -maxdepth 1 -type f | wc -l)"
[[ "$actual_assets" -eq "$expected_assets" ]] || {
  printf 'Expected %s release assets, found %s.\n' "$expected_assets" "$actual_assets" >&2
  exit 1
}
find "$ASSET_ROOT" -maxdepth 1 -type f ! -name SHA256SUMS -printf '%f\n' | sort \
  | while IFS= read -r asset; do
      (cd "$ASSET_ROOT" && sha256sum "$asset")
    done > "$ASSET_ROOT/SHA256SUMS"
(cd "$ASSET_ROOT" && sha256sum --check --strict SHA256SUMS)`;
var releaseTagScript = String.raw`set -euo pipefail
if git rev-parse --verify --quiet "refs/tags/$RELEASE_VERSION" >/dev/null; then
  [[ "$(git rev-list -n 1 "$RELEASE_VERSION")" == "$SOURCE_SHA" ]] || {
    printf 'Release tag %s already points to another commit.\n' "$RELEASE_VERSION" >&2
    exit 1
  }
  printf true
fi`;
var resolvedPackageName = (inputs, binaryName) => inputs.packageName ?? binaryName;
var requireIdentity = (inputs) => gen2(function* () {
  const binaryName = yield* requireInput(inputs.binaryName, "binary-name");
  const entrypoint = yield* requireInput(inputs.entrypoint, "entrypoint");
  const packageConfig = yield* requireInput(inputs.packageConfig, "package-config");
  const packageName = resolvedPackageName(inputs, binaryName);
  const invalid = validateIdentity({
    binaryName,
    packageName,
    entrypoint,
    packageConfig
  });
  if (invalid !== undefined)
    return yield* invalid;
  return { binaryName, packageName, entrypoint, packageConfig };
});
var allocateVersion = fn2("ReleaseBunCli.allocateVersion")(function* (inputs) {
  const commands = yield* Service3;
  const sourceSha = (yield* commands.run("git", ["rev-parse", "HEAD"]).pipe(mapCommand)).trim();
  const releaseDate = (yield* commands.run("date", ["--utc", "+%Y%m%d"]).pipe(mapCommand)).trim();
  const tagsPointingAtSource = commandLines(yield* commands.run("git", [
    "tag",
    "--points-at",
    sourceSha,
    "--list",
    "--sort=-version:refname"
  ]).pipe(mapCommand));
  const tagsForReleaseDate = commandLines(yield* commands.run("git", [
    "tag",
    "--list",
    `${releaseDate}.*`,
    "--sort=-version:refname"
  ]).pipe(mapCommand));
  const version = resolveReleaseVersion({
    requestedVersion: inputs.releaseVersion,
    releaseDate,
    tagsPointingAtSource,
    tagsForReleaseDate
  });
  if (version instanceof ActionFailure)
    return yield* version;
  yield* setOutput("release-version", version);
  yield* setOutput("source-sha", sourceSha);
});
var validateInputs = fn2("ReleaseBunCli.validateInputs")(function* (inputs) {
  yield* requireIdentity(inputs);
});
var versionDefineEnv = fn2("ReleaseBunCli.versionDefineEnv")(function* (inputs) {
  const key = inputs.versionDefine ?? "";
  if (key === "")
    return { VERSION_DEFINE: "", RELEASE_VERSION: "" };
  if (!DEFINE_KEY_PATTERN.test(key)) {
    return yield* failure2(`Invalid version define: ${key}`);
  }
  const version = yield* requireInput(inputs.releaseVersion, "release-version");
  if (!isReleaseVersion(version)) {
    return yield* failure2(`Invalid release version: ${version}`);
  }
  return { VERSION_DEFINE: key, RELEASE_VERSION: version };
});
var compile3 = fn2("ReleaseBunCli.compile")(function* (inputs) {
  const commands = yield* Service3;
  const identity = yield* requireIdentity(inputs);
  const architecture = yield* requireInput(inputs.architecture, "architecture");
  const bunTarget = architectureProfiles[architecture].bunTarget;
  yield* commands.stream("bash", ["-c", compileScript], {
    label: "compile executable",
    env: {
      BINARY_NAME: identity.binaryName,
      BUN_TARGET: bunTarget,
      ENTRYPOINT: identity.entrypoint,
      ...yield* versionDefineEnv(inputs)
    }
  }).pipe(mapCommand);
});
var smokeTest = fn2("ReleaseBunCli.smokeTest")(function* (inputs) {
  const commands = yield* Service3;
  const binaryName = yield* requireInput(inputs.binaryName, "binary-name");
  yield* commands.stream("bash", ["-c", smokeTestScript], {
    label: "smoke-test executable",
    env: {
      BINARY_NAME: binaryName,
      SMOKE_TEST_ARGUMENTS: inputs.smokeTestArguments ?? ""
    }
  }).pipe(mapCommand);
});
var preparePackage = fn2("ReleaseBunCli.preparePackage")(function* (inputs) {
  const commands = yield* Service3;
  const command = yield* requireInput(inputs.packagePrepareCommand, "package-prepare-command");
  yield* commands.stream("bash", ["-euo", "pipefail", "-c", command], {
    label: "prepare package files"
  }).pipe(mapCommand);
});
var installNfpm = fn2("ReleaseBunCli.installNfpm")(function* (inputs) {
  const commands = yield* Service3;
  const architecture = yield* requireInput(inputs.architecture, "architecture");
  const nfpmVersion = yield* requireInput(inputs.nfpmVersion, "nfpm-version");
  yield* commands.stream("bash", ["-c", installNfpmScript], {
    label: "install nFPM",
    env: {
      NFPM_VERSION: nfpmVersion,
      NFPM_DOWNLOAD_ARCHITECTURE: architectureProfiles[architecture].nfpmDownloadArchitecture
    }
  }).pipe(mapCommand);
});
var buildAssets = fn2("ReleaseBunCli.buildAssets")(function* (inputs) {
  const commands = yield* Service3;
  const fs = yield* FileSystem;
  const identity = yield* requireIdentity(inputs);
  const architecture = yield* requireInput(inputs.architecture, "architecture");
  const version = yield* requireInput(inputs.releaseVersion, "release-version");
  const extraPaths = newlineValues(inputs.archiveExtraPaths);
  for (const path of extraPaths) {
    if (!isSafeRelativePath(path)) {
      return yield* failure2(`Invalid archive path: ${path}`);
    }
    const exists = yield* fs.exists(`dist/release/root/${path}`).pipe(mapError3((error) => failure2(String(error), "File operation failed")));
    if (!exists)
      return yield* failure2(`Archive path not found: ${path}`);
  }
  const profile = architectureProfiles[architecture];
  const archiveEnv = {
    ARCHIVE_PATHS: archiveMemberPaths(identity.binaryName, inputs.archiveExtraPaths).join(`
`),
    PACKAGE_NAME: identity.packageName,
    VERSION: version,
    RELEASE_ARCHITECTURE: architecture,
    PACKAGE_CONFIG: identity.packageConfig,
    DEB_ARCHITECTURE: profile.debArchitecture,
    RPM_ARCHITECTURE: profile.rpmArchitecture,
    ARCH: profile.nfpmArchitecture
  };
  yield* commands.stream("bash", ["-c", writeArchiveScript], {
    label: "create release archive",
    env: archiveEnv
  }).pipe(mapCommand);
  yield* commands.stream("bash", ["-c", packageAssetsScript], {
    label: "build linux packages",
    env: archiveEnv
  }).pipe(mapCommand);
});
var verifyAssets = fn2("ReleaseBunCli.verifyAssets")(function* (inputs) {
  const commands = yield* Service3;
  const assetRoot = yield* requireInput(inputs.assetRoot, "asset-root");
  yield* commands.stream("bash", ["-c", verifyAssetsScript], {
    label: "verify release assets",
    env: { ASSET_ROOT: assetRoot }
  }).pipe(mapCommand);
});
var publishRelease = fn2("ReleaseBunCli.publishRelease")(function* (inputs) {
  const commands = yield* Service3;
  const assetRoot = yield* requireInput(inputs.assetRoot, "asset-root");
  const releaseVersion = yield* requireInput(inputs.releaseVersion, "release-version");
  const sourceSha = yield* requireInput(inputs.sourceSha, "source-sha");
  const label = "publish GitHub release";
  const repo = yield* String7("GH_REPO").pipe(orElse2(() => String7("GITHUB_REPOSITORY")), mapError3((error) => failure2(String(error), "Missing GitHub run context")));
  const env = {
    ASSET_ROOT: assetRoot,
    EXISTING_RELEASE: inputs.existingRelease ?? "false",
    PRERELEASE: inputs.prerelease ?? "true",
    RELEASE_VERSION: releaseVersion,
    SOURCE_SHA: sourceSha
  };
  const assets = commands.run("bash", ["-c", `set -euo pipefail
printf "%s\\0" "$ASSET_ROOT"/*`], {
    env
  }).pipe(mapCommand, map6((stdout) => stdout.split("\x00").slice(0, -1)));
  const upload2 = gen2(function* () {
    yield* run3(label, upload({ repo, tag: releaseVersion, assets: yield* assets, clobber: true }, { env }));
  });
  if (env.EXISTING_RELEASE === "true") {
    yield* run3(label, view({ repo, tag: releaseVersion, fields: ["tagName"] }));
    yield* upload2;
    return;
  }
  const tag = yield* commands.capture("bash", ["-c", releaseTagScript], { env }).pipe(mapCommand);
  if (tag.stderr !== "")
    yield* writeStderr(`${tag.stderr}
`);
  if (tag.exitCode !== 0) {
    return yield* failure2(tag.stderr.slice(-16 * 1024).trim() || `Command failed with exit code ${tag.exitCode}: ${label}`, "Command failed");
  }
  const releaseExists = tag.stdout === "true" && (yield* run3(label, exists2({ repo, tag: releaseVersion }).pipe(orElseSucceed2(() => false))));
  const settings = {
    repo,
    tag: releaseVersion,
    target: sourceSha,
    title: releaseVersion,
    notes: `Rolling release ${releaseVersion} from commit ${sourceSha}.`,
    prerelease: env.PRERELEASE === "true"
  };
  if (releaseExists) {
    yield* run3(label, edit(settings));
  } else {
    yield* run3(label, create(settings));
  }
  yield* upload2;
});
var run4 = fn2("ReleaseBunCli.run")(function* (inputs) {
  switch (inputs.stage) {
    case "allocate-version":
      return yield* allocateVersion(inputs);
    case "validate-inputs":
      return yield* validateInputs(inputs);
    case "compile":
      return yield* compile3(inputs);
    case "smoke-test":
      return yield* smokeTest(inputs);
    case "prepare-package":
      return yield* preparePackage(inputs);
    case "install-nfpm":
      return yield* installNfpm(inputs);
    case "build-assets":
      return yield* buildAssets(inputs);
    case "verify-assets":
      return yield* verifyAssets(inputs);
    case "publish-release":
      return yield* publishRelease(inputs);
  }
});

// src/actions/prepare-arch-bin/workflow.ts
var Inputs2 = Struct({
  repository: String6,
  releaseVersion: String6,
  packageName: String6,
  binaryName: optionalKey2(String6),
  pkgbuildTemplate: String6,
  outputDirectory: String6,
  completionsArguments: optionalKey2(String6),
  extraFiles: optionalKey2(String6),
  token: optionalKey2(String6)
});
var REPOSITORY_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
var SHA256_PATTERN = /^[0-9a-f]{64}$/;
var failure3 = (message, title) => {
  if (title === undefined)
    return new ActionFailure({ message });
  return new ActionFailure({ message, title });
};
var mapCommand2 = mapError3((error) => failure3(error.stderr.length > 0 ? error.stderr : `Command failed with exit code ${error.exitCode}: ${error.command}`, "Command failed"));
var mapFileSystem = mapError3((error) => failure3(error.message, "File operation failed"));
var completionFiles = (binaryName) => [
  { shell: "bash", fileName: `${binaryName}.bash` },
  { shell: "fish", fileName: `${binaryName}.fish` },
  { shell: "zsh", fileName: `_${binaryName}` }
];
var completionCommandArguments = (template, shell) => template.trim().split(/\s+/).map((argument) => argument === "{shell}" ? shell : argument);
var checksumFor = (checksums, assetName) => {
  for (const line of checksums.split(`
`)) {
    const [digest, name] = line.trim().split(/\s+/);
    if (name?.replace(/^\*/, "") !== assetName)
      continue;
    if (digest === undefined || !SHA256_PATTERN.test(digest)) {
      return failure3(`Invalid SHA256SUMS entry for ${assetName}`);
    }
    return digest;
  }
  return failure3(`SHA256SUMS has no entry for ${assetName}`);
};
var renderPkgbuild = (template, values) => {
  const replacements = [
    ["pkgver", values.version],
    ["sha256sums_x86_64", `('${values.x86_64}')`],
    ["sha256sums_aarch64", `('${values.aarch64}')`]
  ];
  return replacements.reduce((rendered, [key, value]) => {
    if (rendered instanceof ActionFailure)
      return rendered;
    const pattern = new RegExp(`^${key}=.*$`, "m");
    if (!pattern.test(rendered)) {
      return failure3(`PKGBUILD template has no ${key}= line`);
    }
    return rendered.replace(pattern, () => `${key}=${value}`);
  }, template);
};
var validateInputs2 = (inputs) => {
  if (!REPOSITORY_PATTERN.test(inputs.repository)) {
    return failure3(`Invalid repository: ${inputs.repository}`);
  }
  if (!isReleaseVersion(inputs.releaseVersion)) {
    return failure3(`Invalid release version: ${inputs.releaseVersion}`);
  }
  for (const name of [inputs.packageName, inputs.binaryName ?? ""]) {
    if (name !== "" && !IDENTITY_PATTERN.test(name)) {
      return failure3(`Invalid name: ${name}`);
    }
  }
  for (const path of [
    inputs.pkgbuildTemplate,
    ...newlineValues(inputs.extraFiles)
  ]) {
    if (!isSafeRelativePath(path)) {
      return failure3(`Paths must be relative and must not contain dot segments: ${path}`);
    }
  }
  if (inputs.completionsArguments !== undefined && !inputs.completionsArguments.split(/\s+/).includes("{shell}")) {
    return failure3("completionsArguments must contain a {shell} placeholder");
  }
};
var run5 = fn2("PrepareArchBin.run")(function* (inputs) {
  const invalid = validateInputs2(inputs);
  if (invalid !== undefined)
    return yield* invalid;
  const commands = yield* Service3;
  const annotations = yield* Service2;
  const fs = yield* FileSystem;
  const binaryName = inputs.binaryName ?? inputs.packageName;
  const version = inputs.releaseVersion;
  const output = inputs.outputDirectory;
  const download2 = yield* fs.makeTempDirectoryScoped().pipe(mapFileSystem);
  const [x86_64Archive] = linuxAssetNames(inputs.packageName, version, "x86_64");
  const [aarch64Archive] = linuxAssetNames(inputs.packageName, version, "aarch64");
  const completionsRequested = inputs.completionsArguments !== undefined;
  const ghEnv = {};
  if (inputs.token !== undefined)
    ghEnv.GH_TOKEN = inputs.token;
  yield* run3("download release assets", download({
    repo: inputs.repository,
    tag: version,
    patterns: [
      "SHA256SUMS",
      ...completionsRequested ? [x86_64Archive] : []
    ],
    directory: download2
  }, { env: ghEnv }));
  const checksums = yield* fs.readFileString(join4(download2, "SHA256SUMS")).pipe(mapFileSystem);
  const x86_64 = checksumFor(checksums, x86_64Archive);
  if (x86_64 instanceof ActionFailure)
    return yield* x86_64;
  const aarch64 = checksumFor(checksums, aarch64Archive);
  if (aarch64 instanceof ActionFailure)
    return yield* aarch64;
  const template = yield* fs.readFileString(inputs.pkgbuildTemplate).pipe(mapFileSystem);
  const pkgbuild = renderPkgbuild(template, { version, x86_64, aarch64 });
  if (pkgbuild instanceof ActionFailure)
    return yield* pkgbuild;
  yield* fs.makeDirectory(output, { recursive: true }).pipe(mapFileSystem);
  yield* fs.writeFileString(join4(output, "PKGBUILD"), pkgbuild).pipe(mapFileSystem);
  if (completionsRequested) {
    const archive = join4(download2, x86_64Archive);
    const actual = createHash("sha256").update(yield* fs.readFile(archive).pipe(mapFileSystem)).digest("hex");
    if (actual !== x86_64) {
      return yield* failure3(`Checksum mismatch for ${x86_64Archive}: expected ${x86_64}, got ${actual}`);
    }
    yield* commands.run("tar", [
      "--extract",
      "--gzip",
      "--file",
      archive,
      "--directory",
      download2
    ]).pipe(mapCommand2);
    for (const { shell, fileName } of completionFiles(binaryName)) {
      const completion = yield* commands.run(join4(download2, binaryName), completionCommandArguments(inputs.completionsArguments, shell)).pipe(mapCommand2);
      yield* fs.writeFileString(join4(output, fileName), completion).pipe(mapFileSystem);
    }
  }
  for (const path of newlineValues(inputs.extraFiles)) {
    yield* fs.copyFile(path, join4(output, basename(path))).pipe(mapFileSystem);
  }
  yield* annotations.notice(`Prepared ${inputs.packageName}-bin ${version} in ${output}`);
});

// src/actions/prepare-arch-bin/main.ts
var program = gen2(function* () {
  const inputs = yield* decodeInputs(Inputs2, [
    "repository",
    "releaseVersion",
    "packageName",
    "binaryName",
    "pkgbuildTemplate",
    "outputDirectory",
    "completionsArguments",
    "extraFiles",
    "token"
  ]).pipe(mapError3(toActionFailure));
  yield* run5(inputs);
});
runAction(program.pipe(provide4(layer16())), platformLayer);
