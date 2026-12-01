import { createRequire as __createRequire } from 'node:module'; var require = __createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __knownSymbol = (name2, symbol) => (symbol = Symbol[name2]) ? symbol : Symbol.for("Symbol." + name2);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __using = (stack, value, async) => {
  if (value != null) {
    if (typeof value !== "object" && typeof value !== "function") __typeError("Object expected");
    var dispose, inner;
    if (async) dispose = value[__knownSymbol("asyncDispose")];
    if (dispose === void 0) {
      dispose = value[__knownSymbol("dispose")];
      if (async) inner = dispose;
    }
    if (typeof dispose !== "function") __typeError("Object not disposable");
    if (inner) dispose = function() {
      try {
        inner.call(this);
      } catch (e) {
        return Promise.reject(e);
      }
    };
    stack.push([async, dispose, value]);
  } else if (async) {
    stack.push([async]);
  }
  return value;
};
var __callDispose = (stack, error, hasError) => {
  var E = typeof SuppressedError === "function" ? SuppressedError : function(e, s, m, _) {
    return _ = Error(m), _.name = "SuppressedError", _.error = e, _.suppressed = s, _;
  };
  var fail = (e) => error = hasError ? new E(e, error, "An error was suppressed during disposal") : (hasError = true, e);
  var next = (it) => {
    while (it = stack.pop()) {
      try {
        var result = it[1] && it[1].call(it[2]);
        if (it[0]) return Promise.resolve(result).then(next, (e) => (fail(e), next()));
      } catch (e) {
        fail(e);
      }
    }
    if (hasError) throw error;
  };
  return next();
};

// node_modules/partial-json/dist/options.js
var require_options = __commonJS({
  "node_modules/partial-json/dist/options.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Allow = exports.ALL = exports.COLLECTION = exports.ATOM = exports.SPECIAL = exports.INF = exports._INFINITY = exports.INFINITY = exports.NAN = exports.BOOL = exports.NULL = exports.OBJ = exports.ARR = exports.NUM = exports.STR = void 0;
    exports.STR = 1;
    exports.NUM = 2;
    exports.ARR = 4;
    exports.OBJ = 8;
    exports.NULL = 16;
    exports.BOOL = 32;
    exports.NAN = 64;
    exports.INFINITY = 128;
    exports._INFINITY = 256;
    exports.INF = exports.INFINITY | exports._INFINITY;
    exports.SPECIAL = exports.NULL | exports.BOOL | exports.INF | exports.NAN;
    exports.ATOM = exports.STR | exports.NUM | exports.SPECIAL;
    exports.COLLECTION = exports.ARR | exports.OBJ;
    exports.ALL = exports.ATOM | exports.COLLECTION;
    exports.Allow = { STR: exports.STR, NUM: exports.NUM, ARR: exports.ARR, OBJ: exports.OBJ, NULL: exports.NULL, BOOL: exports.BOOL, NAN: exports.NAN, INFINITY: exports.INFINITY, _INFINITY: exports._INFINITY, INF: exports.INF, SPECIAL: exports.SPECIAL, ATOM: exports.ATOM, COLLECTION: exports.COLLECTION, ALL: exports.ALL };
    exports.default = exports.Allow;
  }
});

// node_modules/partial-json/dist/index.js
var require_dist = __commonJS({
  "node_modules/partial-json/dist/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p2 in m) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p2)) __createBinding(exports2, m, p2);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Allow = exports.MalformedJSON = exports.PartialJSON = exports.parseJSON = exports.parse = void 0;
    var options_1 = require_options();
    Object.defineProperty(exports, "Allow", { enumerable: true, get: function() {
      return options_1.Allow;
    } });
    __exportStar(require_options(), exports);
    var PartialJSON = class extends Error {
    };
    exports.PartialJSON = PartialJSON;
    var MalformedJSON = class extends Error {
    };
    exports.MalformedJSON = MalformedJSON;
    function parseJSON(jsonString, allowPartial = options_1.Allow.ALL) {
      if (typeof jsonString !== "string") {
        throw new TypeError(`expecting str, got ${typeof jsonString}`);
      }
      if (!jsonString.trim()) {
        throw new Error(`${jsonString} is empty`);
      }
      return _parseJSON(jsonString.trim(), allowPartial);
    }
    exports.parseJSON = parseJSON;
    var _parseJSON = (jsonString, allow) => {
      const length = jsonString.length;
      let index = 0;
      const markPartialJSON = (msg) => {
        throw new PartialJSON(`${msg} at position ${index}`);
      };
      const throwMalformedError = (msg) => {
        throw new MalformedJSON(`${msg} at position ${index}`);
      };
      const parseAny = () => {
        skipBlank();
        if (index >= length)
          markPartialJSON("Unexpected end of input");
        if (jsonString[index] === '"')
          return parseStr();
        if (jsonString[index] === "{")
          return parseObj();
        if (jsonString[index] === "[")
          return parseArr();
        if (jsonString.substring(index, index + 4) === "null" || options_1.Allow.NULL & allow && length - index < 4 && "null".startsWith(jsonString.substring(index))) {
          index += 4;
          return null;
        }
        if (jsonString.substring(index, index + 4) === "true" || options_1.Allow.BOOL & allow && length - index < 4 && "true".startsWith(jsonString.substring(index))) {
          index += 4;
          return true;
        }
        if (jsonString.substring(index, index + 5) === "false" || options_1.Allow.BOOL & allow && length - index < 5 && "false".startsWith(jsonString.substring(index))) {
          index += 5;
          return false;
        }
        if (jsonString.substring(index, index + 8) === "Infinity" || options_1.Allow.INFINITY & allow && length - index < 8 && "Infinity".startsWith(jsonString.substring(index))) {
          index += 8;
          return Infinity;
        }
        if (jsonString.substring(index, index + 9) === "-Infinity" || options_1.Allow._INFINITY & allow && 1 < length - index && length - index < 9 && "-Infinity".startsWith(jsonString.substring(index))) {
          index += 9;
          return -Infinity;
        }
        if (jsonString.substring(index, index + 3) === "NaN" || options_1.Allow.NAN & allow && length - index < 3 && "NaN".startsWith(jsonString.substring(index))) {
          index += 3;
          return NaN;
        }
        return parseNum();
      };
      const parseStr = () => {
        const start = index;
        let escape = false;
        index++;
        while (index < length && (jsonString[index] !== '"' || escape && jsonString[index - 1] === "\\")) {
          escape = jsonString[index] === "\\" ? !escape : false;
          index++;
        }
        if (jsonString.charAt(index) == '"') {
          try {
            return JSON.parse(jsonString.substring(start, ++index - Number(escape)));
          } catch (e) {
            throwMalformedError(String(e));
          }
        } else if (options_1.Allow.STR & allow) {
          try {
            return JSON.parse(jsonString.substring(start, index - Number(escape)) + '"');
          } catch (e) {
            return JSON.parse(jsonString.substring(start, jsonString.lastIndexOf("\\")) + '"');
          }
        }
        markPartialJSON("Unterminated string literal");
      };
      const parseObj = () => {
        index++;
        skipBlank();
        const obj = {};
        try {
          while (jsonString[index] !== "}") {
            skipBlank();
            if (index >= length && options_1.Allow.OBJ & allow)
              return obj;
            const key = parseStr();
            skipBlank();
            index++;
            try {
              const value = parseAny();
              obj[key] = value;
            } catch (e) {
              if (options_1.Allow.OBJ & allow)
                return obj;
              else
                throw e;
            }
            skipBlank();
            if (jsonString[index] === ",")
              index++;
          }
        } catch (e) {
          if (options_1.Allow.OBJ & allow)
            return obj;
          else
            markPartialJSON("Expected '}' at end of object");
        }
        index++;
        return obj;
      };
      const parseArr = () => {
        index++;
        const arr = [];
        try {
          while (jsonString[index] !== "]") {
            arr.push(parseAny());
            skipBlank();
            if (jsonString[index] === ",") {
              index++;
            }
          }
        } catch (e) {
          if (options_1.Allow.ARR & allow) {
            return arr;
          }
          markPartialJSON("Expected ']' at end of array");
        }
        index++;
        return arr;
      };
      const parseNum = () => {
        if (index === 0) {
          if (jsonString === "-")
            throwMalformedError("Not sure what '-' is");
          try {
            return JSON.parse(jsonString);
          } catch (e) {
            if (options_1.Allow.NUM & allow)
              try {
                return JSON.parse(jsonString.substring(0, jsonString.lastIndexOf("e")));
              } catch (e2) {
              }
            throwMalformedError(String(e));
          }
        }
        const start = index;
        if (jsonString[index] === "-")
          index++;
        while (jsonString[index] && ",]}".indexOf(jsonString[index]) === -1)
          index++;
        if (index == length && !(options_1.Allow.NUM & allow))
          markPartialJSON("Unterminated number literal");
        try {
          return JSON.parse(jsonString.substring(start, index));
        } catch (e) {
          if (jsonString.substring(start, index) === "-")
            markPartialJSON("Not sure what '-' is");
          try {
            return JSON.parse(jsonString.substring(start, jsonString.lastIndexOf("e")));
          } catch (e2) {
            throwMalformedError(String(e2));
          }
        }
      };
      const skipBlank = () => {
        while (index < length && " \n\r	".includes(jsonString[index])) {
          index++;
        }
      };
      return parseAny();
    };
    var parse = parseJSON;
    exports.parse = parse;
  }
});

// src/index.ts
import { launchEnvironmentOf } from "@deepseek-ai/dsh-launch-environment";
import { credentialRef as credentialRef2 } from "@deepseek-ai/dsh-credentials";
import {
  LlmError as LlmError5,
  resolveImageAttachmentAccess
} from "@deepseek-ai/dsh-llm";

// src/pricing.ts
function validReleaseDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}
function object(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("invalid pricing object");
  return value;
}
function rate(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new Error("invalid price");
  return value;
}
var TTL_SECONDS = { s: 1, m: 60, h: 3600, d: 86400 };
function ttlSeconds(key) {
  const match = /^(\d+)([smhd])$/.exec(key);
  if (!match) throw new Error("invalid cache write TTL");
  const count = Number(match[1]);
  if (!Number.isSafeInteger(count) || count <= 0) throw new Error("invalid cache write TTL");
  return count * TTL_SECONDS[match[2]];
}
function cacheWriteRate(value) {
  if (typeof value === "number") {
    const flat = rate(value);
    return { rate: flat, allZero: flat === 0 };
  }
  const map = object(value);
  const entries = Object.entries(map);
  if (entries.length === 0) throw new Error("empty cache write map");
  let shortestSeconds = Number.POSITIVE_INFINITY;
  let shortestRate = 0;
  let allZero = true;
  for (const [ttl, raw] of entries) {
    const seconds = ttlSeconds(ttl);
    const price = rate(raw);
    if (price !== 0) allZero = false;
    if (seconds < shortestSeconds) {
      shortestSeconds = seconds;
      shortestRate = price;
    }
  }
  return { rate: shortestRate, allZero };
}
var DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
var OPERATORS = ["in", "eq", "gt", "gte", "lt", "lte"];
function condition(value, depth = 0) {
  if (depth > 16) throw new Error("pricing condition is too deep");
  const row = object(value);
  if (Object.keys(row).length === 0) throw new Error("empty pricing condition");
  for (const [key, raw] of Object.entries(row)) {
    if (key === "all" || key === "any") {
      if (!Array.isArray(raw) || raw.length === 0 || raw.length > 64) throw new Error("invalid pricing condition list");
      raw.forEach((item) => condition(item, depth + 1));
      continue;
    }
    if (!["utc_days", "utc_hours", "date"].includes(key)) throw new Error("unknown pricing condition");
    const values = object(raw);
    if (Object.keys(values).length === 0) throw new Error("empty pricing comparison");
    const valid = (v) => typeof v === "string" && (key === "utc_days" ? DAYS.includes(v) : key === "utc_hours" ? /^(?:[01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(v) : validReleaseDate(v));
    for (const [op, arg] of Object.entries(values)) {
      if (!OPERATORS.includes(op) || key === "utc_days" && !["in", "eq"].includes(op) || (op === "in" ? !Array.isArray(arg) || arg.length === 0 || !arg.every(valid) : !valid(arg))) {
        throw new Error("invalid pricing comparison");
      }
    }
  }
  return row;
}
function parsePricingMultipliers(value) {
  if (!Array.isArray(value)) throw new Error("invalid multipliers");
  return value.map((item) => {
    const row = object(item);
    return { when: condition(row.when), factor: rate(row.factor) };
  });
}
function compareValue(actual, comparison) {
  if (comparison.in !== void 0 && !comparison.in.includes(actual)) return false;
  if (comparison.eq !== void 0 && actual !== comparison.eq) return false;
  if (comparison.gt !== void 0 && !(actual > comparison.gt)) return false;
  if (comparison.gte !== void 0 && !(actual >= comparison.gte)) return false;
  if (comparison.lt !== void 0 && !(actual < comparison.lt)) return false;
  if (comparison.lte !== void 0 && !(actual <= comparison.lte)) return false;
  return true;
}
function matchesCondition(node, utcDay2, utcHour, utcDate) {
  if (node.all !== void 0 && !node.all.every((child) => matchesCondition(child, utcDay2, utcHour, utcDate))) return false;
  if (node.any !== void 0 && !node.any.some((child) => matchesCondition(child, utcDay2, utcHour, utcDate))) return false;
  if (node.utc_days !== void 0 && !compareValue(utcDay2, node.utc_days)) return false;
  if (node.utc_hours !== void 0 && !compareValue(utcHour, node.utc_hours)) return false;
  if (node.date !== void 0 && !compareValue(utcDate, node.date)) return false;
  return true;
}
function isRecurringMultiplierCondition(node) {
  if (node.utc_days !== void 0 || node.utc_hours !== void 0) return true;
  if (node.all?.some(isRecurringMultiplierCondition)) return true;
  if (node.any?.some(isRecurringMultiplierCondition)) return true;
  return false;
}
function collectConditionDates(node, out) {
  if (node.date !== void 0) {
    if (node.date.eq !== void 0) out.push(node.date.eq);
    if (node.date.gte !== void 0) out.push(node.date.gte);
    if (node.date.gt !== void 0) out.push(addUtcDays(node.date.gt, 1));
    if (node.date.in !== void 0) out.push(...node.date.in);
  }
  node.all?.forEach((child) => collectConditionDates(child, out));
  node.any?.forEach((child) => collectConditionDates(child, out));
}
function addUtcDays(isoDate, days) {
  const ms = Date.parse(`${isoDate}T00:00:00Z`);
  if (!Number.isFinite(ms)) return isoDate;
  return new Date(ms + days * 864e5).toISOString().slice(0, 10);
}
function utcClockParts(nowMs) {
  const now = new Date(nowMs);
  return {
    utcDay: DAYS[now.getUTCDay()],
    utcHour: `${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}`,
    utcDate: now.toISOString().slice(0, 10)
  };
}
function matchesDateConstraint(node, utcDate) {
  if (node.all !== void 0 && !node.all.every((child) => matchesDateConstraint(child, utcDate))) return false;
  if (node.any !== void 0 && !node.any.some((child) => matchesDateConstraint(child, utcDate))) return false;
  if (node.date !== void 0 && !compareValue(utcDate, node.date)) return false;
  return true;
}
function evaluateMultiplierBreakdown(multipliers, nowMs = Date.now()) {
  if (!multipliers || multipliers.length === 0 || !Number.isFinite(nowMs)) {
    return { total: 1, recurring: 1, dated: 1 };
  }
  const { utcDay: utcDay2, utcHour, utcDate } = utcClockParts(nowMs);
  let recurring = 1;
  let dated = 1;
  let maxRecurringPeak;
  let upcomingDateChange;
  const recordUpcomingDate = (node, factor) => {
    const candidates = [];
    collectConditionDates(node, candidates);
    for (const date of candidates) {
      if (date > utcDate && (upcomingDateChange === void 0 || date < upcomingDateChange.date)) {
        upcomingDateChange = { date, factor };
      }
    }
  };
  for (const rule of multipliers) {
    const isRecurring = isRecurringMultiplierCondition(rule.when);
    const matched = matchesCondition(rule.when, utcDay2, utcHour, utcDate);
    if (isRecurring) {
      const dateActive = matchesDateConstraint(rule.when, utcDate);
      if (dateActive && rule.factor > 1 && (maxRecurringPeak === void 0 || rule.factor > maxRecurringPeak)) {
        maxRecurringPeak = rule.factor;
      }
      if (matched) {
        recurring *= rule.factor;
      } else if (!dateActive && rule.factor !== 1) {
        recordUpcomingDate(rule.when, rule.factor);
      }
    } else if (matched) {
      dated *= rule.factor;
    } else if (rule.factor !== 1) {
      recordUpcomingDate(rule.when, rule.factor);
    }
  }
  return {
    total: recurring * dated,
    recurring,
    dated,
    ...maxRecurringPeak === void 0 ? {} : { maxRecurringPeak },
    ...upcomingDateChange === void 0 ? {} : { upcomingDateChange }
  };
}
function evaluatePriceMultiplier(multipliers, nowMs = Date.now()) {
  return evaluateMultiplierBreakdown(multipliers, nowMs).total;
}
function collectBoundaryMinutes(comparison, minutes) {
  const pushClock = (clock, plusOne) => {
    const [hRaw, mRaw] = clock.split(":");
    const total = Number(hRaw) * 60 + Number(mRaw) + (plusOne ? 1 : 0);
    if (Number.isFinite(total)) minutes.add(total);
  };
  if (comparison.gte !== void 0) pushClock(comparison.gte, false);
  if (comparison.lt !== void 0) pushClock(comparison.lt, false);
  if (comparison.gt !== void 0) pushClock(comparison.gt, true);
  if (comparison.lte !== void 0) pushClock(comparison.lte, true);
  if (comparison.eq !== void 0) {
    pushClock(comparison.eq, false);
    pushClock(comparison.eq, true);
  }
  for (const clock of comparison.in ?? []) {
    pushClock(clock, false);
    pushClock(clock, true);
  }
}
function collectRuleBoundaries(node, minutes, dates, hasDays) {
  if (node.utc_days !== void 0) hasDays.value = true;
  if (node.utc_hours !== void 0) collectBoundaryMinutes(node.utc_hours, minutes);
  if (node.date !== void 0) {
    for (const key of ["eq", "gte", "lt"]) {
      const value = node.date[key];
      if (value !== void 0) dates.add(value);
    }
    for (const key of ["gt", "lte"]) {
      const value = node.date[key];
      if (value !== void 0) dates.add(addUtcDays(value, 1));
    }
    for (const value of node.date.in ?? []) {
      dates.add(value);
      dates.add(addUtcDays(value, 1));
    }
  }
  node.all?.forEach((child) => collectRuleBoundaries(child, minutes, dates, hasDays));
  node.any?.forEach((child) => collectRuleBoundaries(child, minutes, dates, hasDays));
}
function nextCatalogMultiplierTransitionMs(schedules, nowMs = Date.now()) {
  if (!Number.isFinite(nowMs)) return void 0;
  const minutes = /* @__PURE__ */ new Set();
  const dates = /* @__PURE__ */ new Set();
  const hasDays = { value: false };
  for (const schedule of schedules) {
    if (!schedule) continue;
    for (const rule of schedule) collectRuleBoundaries(rule.when, minutes, dates, hasDays);
  }
  if (minutes.size === 0 && dates.size === 0 && !hasDays.value) return void 0;
  const now = new Date(nowMs);
  const dayStartMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  let earliest;
  const consider = (ts) => {
    if (ts > nowMs && (earliest === void 0 || ts < earliest)) earliest = ts;
  };
  if (hasDays.value) consider(dayStartMs + 864e5);
  for (const offsetDay of [0, 1]) {
    const base = dayStartMs + offsetDay * 864e5;
    for (const minute of minutes) consider(base + minute * 6e4);
  }
  for (const date of dates) {
    const ts = Date.parse(`${date}T00:00:00Z`);
    if (Number.isFinite(ts)) consider(ts);
  }
  return earliest;
}
function readModelCost(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const raw = value;
  if (typeof raw.input === "number" && typeof raw.output === "number") {
    try {
      const input = rate(raw.input);
      const output = rate(raw.output);
      const cacheRead = raw.cache_read !== void 0 ? rate(raw.cache_read) : raw.cacheRead !== void 0 ? rate(raw.cacheRead) : 0;
      const cacheWrite = raw.cache_write !== void 0 ? rate(raw.cache_write) : raw.cacheWrite !== void 0 ? rate(raw.cacheWrite) : 0;
      const cost = { input, output, cacheRead, cacheWrite };
      const multipliers = raw.multipliers === void 0 ? void 0 : parsePricingMultipliers(raw.multipliers);
      const free = input === 0 && output === 0 && cacheRead === 0 && cacheWrite === 0;
      return { cost, ...multipliers === void 0 ? {} : { multipliers }, free };
    } catch {
      return void 0;
    }
  }
  try {
    const text2 = object(raw.text);
    const input = object(text2.input), output = object(text2.output);
    let hasNonZeroWrite = false;
    const cache = (rawCache) => {
      if (rawCache === void 0) return {};
      const row = object(rawCache);
      const write = row.write === void 0 ? void 0 : cacheWriteRate(row.write);
      if (write && !write.allZero) hasNonZeroWrite = true;
      return {
        ...row.read === void 0 ? {} : { cacheRead: rate(row.read) },
        ...write === void 0 ? {} : { cacheWrite: write.rate }
      };
    };
    const cost = { input: rate(input.price), output: rate(output.price), cacheRead: 0, cacheWrite: 0, ...cache(input.cache) };
    if (output.cache !== void 0) throw new Error("invalid output cache");
    const overrides = (rawOverrides, side) => {
      if (rawOverrides === void 0) return [];
      if (!Array.isArray(rawOverrides)) throw new Error("invalid context overrides");
      return rawOverrides.map((entry) => {
        const row = object(entry), when = object(row.when), context = object(when.context);
        const keys = Object.keys(context);
        if (Object.keys(when).length !== 1 || keys.length !== 1 || !["gt", "gte"].includes(keys[0])) throw new Error("invalid context threshold");
        const threshold = context[keys[0]];
        if (typeof threshold !== "number" || !Number.isSafeInteger(threshold) || threshold <= 0) throw new Error("invalid context threshold");
        if (side === "output" && row.cache !== void 0) throw new Error("invalid output cache");
        if (row.price === void 0 && row.cache === void 0) throw new Error("empty context tariff");
        return {
          threshold: threshold - (keys[0] === "gte" ? 1 : 0),
          rates: { ...row.price === void 0 ? {} : { [side]: rate(row.price) }, ...cache(row.cache) }
        };
      });
    };
    const patches = [...overrides(input.overrides, "input"), ...overrides(output.overrides, "output")].sort((a, b) => a.threshold - b.threshold);
    let current = { ...cost };
    for (const patch of patches) {
      current = { ...current, ...patch.rates };
      const tier = { ...current, inputTokensAbove: patch.threshold };
      cost.tiers ??= [];
      if (cost.tiers.at(-1)?.inputTokensAbove === patch.threshold) cost.tiers[cost.tiers.length - 1] = tier;
      else cost.tiers.push(tier);
    }
    const multipliers = raw.multipliers === void 0 ? void 0 : parsePricingMultipliers(raw.multipliers);
    const zero = (rates) => rates.input === 0 && rates.output === 0 && rates.cacheRead === 0 && rates.cacheWrite === 0;
    return { cost, ...multipliers === void 0 ? {} : { multipliers }, free: !hasNonZeroWrite && zero(cost) && (cost.tiers ?? []).every(zero) };
  } catch {
    return void 0;
  }
}

// src/contracts.ts
var PROVIDER_ID = "dsh-commandcode";
var DISPLAY_NAME = "DSH Command Code";
var FREE_PROVIDER_ID = "dsh-commandcode-free";
var FREE_DISPLAY_NAME = "DSH Command Code Free";
function modelSettingsKey(model) {
  return model.source === "free" ? `${FREE_PROVIDER_ID}/${model.id}` : model.id;
}
var SDK_PROVIDER_ID = "commandcode";
var DEFAULT_BASE_URL = "https://api.commandcode.ai/provider/v1";
var DEFAULT_FREE_BASE_URL = "https://api.commandcode.ai/provider/v1";
var FREE_DAILY_REQUEST_LIMIT = 1e3;
function assertProxyURL(raw) {
  const value = raw?.trim() ?? "";
  if (!value) return "";
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Command Code: proxy address must be a valid URL");
  }
  if (!["http:", "https:", "socks5:"].includes(url.protocol)) {
    throw new Error("Command Code: proxy address must use http://, https:// or socks5://");
  }
  if (!url.hostname || url.port === "0" || url.pathname !== "" && url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Command Code: proxy address must contain a host and optional port, without a path, query or fragment");
  }
  try {
    decodeURIComponent(url.username);
    decodeURIComponent(url.password);
  } catch {
    throw new Error("Command Code: proxy credentials contain invalid URL encoding");
  }
  return url.href;
}
var USAGE_DISPLAY_MODES = ["auto", "always", "off"];
var DEFAULT_USAGE_DISPLAY = "auto";
var USAGE_PILL_STYLES = ["badge", "concentric", "fill", "bars", "rings"];
var DEFAULT_USAGE_PILL_STYLE = "badge";
var DEFAULT_USAGE_PILL_BORDER = true;
var DEFAULT_SHOW_MODEL_MULTIPLIER = true;
var LEGACY_USAGE_PILL_STYLE = "plain";
function resolveUsagePillAppearance(style, border, hasExplicitBorder = border !== void 0) {
  if (style === LEGACY_USAGE_PILL_STYLE) {
    return {
      style: DEFAULT_USAGE_PILL_STYLE,
      border: hasExplicitBorder && typeof border === "boolean" ? border : false
    };
  }
  const resolvedStyle = USAGE_PILL_STYLES.includes(String(style)) ? style : DEFAULT_USAGE_PILL_STYLE;
  return {
    style: resolvedStyle,
    border: typeof border === "boolean" ? border : DEFAULT_USAGE_PILL_BORDER
  };
}
var CC_THEMES = ["native", "classic"];
var DEFAULT_CC_THEME = "native";
var CC_PLANS = ["goat", "pro", "max-10x", "max-20x", "team-pro", "moat", "payg", "go"];
var DEFAULT_CC_PLAN = "goat";
function accountPlanOf(account, fallback = DEFAULT_CC_PLAN) {
  return account?.plan && CC_PLANS.includes(account.plan) ? account.plan : fallback;
}
var MAX_ACCOUNTS = 20;
var MAX_THINKING_BUDGET_TOKENS = 1e6;
var ACCOUNT_REF_PREFIX = "DSH_COMMANDCODE_ACCOUNT_";
var DEFAULT_ACCOUNT_REF = "COMMAND_CODE_API_KEY";
var ACCOUNT_REF_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
function accountRefOf(settings) {
  return settings.apiKeyEnv || DEFAULT_ACCOUNT_REF;
}
function moveAccountFirst(accounts, ref) {
  const index = accounts.findIndex((account) => account.apiKeyEnv === ref);
  return index <= 0 ? accounts : [accounts[index], ...accounts.slice(0, index), ...accounts.slice(index + 1)];
}
function accountsOf(settings) {
  const ref = accountRefOf(settings);
  if (settings.accounts?.length === 0) return [];
  const accounts = settings.accounts ?? [];
  return accounts.some((account) => account.apiKeyEnv === ref) ? moveAccountFirst(accounts, ref) : [
    { id: `legacy:${ref}`, name: "", apiKeyEnv: ref },
    ...accounts
  ];
}
function assertAccounts(accounts, selectedRef) {
  if (accounts == null) return;
  if (!Array.isArray(accounts) || accounts.length > MAX_ACCOUNTS || accounts.length === MAX_ACCOUNTS && selectedRef && !accounts.some((account) => account.apiKeyEnv === selectedRef)) {
    throw new Error(`Command Code supports at most ${MAX_ACCOUNTS} accounts, including the selected reference`);
  }
  const ids = /* @__PURE__ */ new Set();
  const refs = /* @__PURE__ */ new Set();
  for (const account of accounts) {
    if (!account || typeof account.id !== "string" || !account.id || account.id.length > 128 || account.id.startsWith("legacy:") && account.id !== `legacy:${account.apiKeyEnv}` || typeof account.name !== "string" || !account.name.trim() && account.id !== `legacy:${account.apiKeyEnv}` || account.name.length > 80 || typeof account.apiKeyEnv !== "string" || !ACCOUNT_REF_PATTERN.test(account.apiKeyEnv) || account.plan !== void 0 && !CC_PLANS.includes(account.plan) || ids.has(account.id) || refs.has(account.apiKeyEnv)) throw new Error("Invalid or duplicate Command Code account");
    ids.add(account.id);
    refs.add(account.apiKeyEnv);
  }
}
var SETTINGS_NAMESPACE = "llm-commandcode";
var PROFILE_ENTRY_ID = "commandcode";
var DEFAULT_RETRY_MODE = "normal";
var DEFAULT_RETRY_MAX_RETRIES = 5;
var DEFAULT_RETRY_INITIAL_DELAY_MS = 500;
var DEFAULT_RETRY_MAX_DELAY_MS = 3e4;
var DEFAULT_RETRY_JITTER_RATIO = 0.1;
var DEFAULT_RETRYABLE_CODES = ["EMPTY_RESPONSE", "RATE_LIMIT", "SERVER", "TIMEOUT", "TRANSPORT"];
function defaultCcRetryPolicy() {
  return {
    mode: DEFAULT_RETRY_MODE,
    maxRetries: DEFAULT_RETRY_MAX_RETRIES,
    retryableCodes: [...DEFAULT_RETRYABLE_CODES],
    backoff: {
      initialDelayMs: DEFAULT_RETRY_INITIAL_DELAY_MS,
      maxDelayMs: DEFAULT_RETRY_MAX_DELAY_MS,
      jitterRatio: DEFAULT_RETRY_JITTER_RATIO
    }
  };
}
var PRICE_RATES = ["input", "output", "cacheRead", "cacheWrite"];
function priceRate(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : void 0;
}
function parseCcModelPrice(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const row = value;
  const rates = PRICE_RATES.map((key) => priceRate(row[key]));
  if (rates.some((rate2) => rate2 === void 0)) return void 0;
  const price = { input: rates[0], output: rates[1], cacheRead: rates[2], cacheWrite: rates[3] };
  if (row.multipliers === true) price.multipliers = true;
  if (Array.isArray(row.tiers) && row.tiers.length > 0) {
    const tiers = [];
    for (const entry of row.tiers) {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return price;
      const tier = entry;
      const tierRates = PRICE_RATES.map((key) => priceRate(tier[key]));
      const threshold = tier.inputTokensAbove;
      if (tierRates.some((rate2) => rate2 === void 0) || typeof threshold !== "number" || !Number.isSafeInteger(threshold) || threshold <= 0) return price;
      tiers.push({
        inputTokensAbove: threshold,
        input: tierRates[0],
        output: tierRates[1],
        cacheRead: tierRates[2],
        cacheWrite: tierRates[3]
      });
    }
    price.tiers = tiers;
  }
  return price;
}
function parseCcPlanMonthlyUsage(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const row = value;
  const parsed = {};
  let count = 0;
  for (const plan of CC_PLANS) {
    const limit = row[plan];
    if (limit === void 0) continue;
    if (typeof limit !== "number" || !Number.isFinite(limit) || limit <= 0) return void 0;
    parsed[plan] = limit;
    count += 1;
  }
  return count > 0 ? parsed : void 0;
}
var INPUT_MODALITIES = ["text", "image", "audio", "video", "pdf"];
function normalizeInputModalities(value) {
  if (!Array.isArray(value)) return void 0;
  const declared = new Set(value.filter((item) => typeof item === "string").map((item) => item.trim().toLowerCase().split(";")[0]).map((item) => item.startsWith("image/") ? "image" : item.startsWith("audio/") ? "audio" : item.startsWith("video/") ? "video" : item === "application/pdf" ? "pdf" : item.startsWith("text/") ? "text" : item));
  const ordered = INPUT_MODALITIES.filter((modality) => declared.has(modality));
  return ordered.length === 0 ? void 0 : ordered;
}
function isModelEnabled(model, modelVisibility) {
  if (model.configurationMissing) return false;
  const key = modelSettingsKey(model);
  const enabled = modelVisibility && Object.hasOwn(modelVisibility, key) ? modelVisibility[key] : void 0;
  return typeof enabled === "boolean" ? enabled : !model.deprecated;
}
function isNewModel(model, now = Date.now()) {
  if (model.deprecated || !validReleaseDate(model.releaseDate)) return false;
  const days = Math.floor(now / 864e5) - Date.parse(model.releaseDate) / 864e5;
  return days >= 0 && days < 7;
}
function sortModels(models, now = Date.now()) {
  const rank = (model) => model.deprecated ? 2 : isNewModel(model, now) ? 0 : 1;
  return [...models].sort((a, b) => rank(a) - rank(b) || (isNewModel(a, now) && isNewModel(b, now) ? b.releaseDate.localeCompare(a.releaseDate) : 0));
}
function parseCcModels(value) {
  if (!Array.isArray(value)) throw new Error("Invalid Command Code model list");
  return value.map((entry) => {
    if (!entry || typeof entry !== "object") throw new Error("Invalid Command Code model");
    const row = entry;
    if (typeof row.id !== "string" || !row.id) throw new Error("Missing Command Code model id");
    const model = { id: row.id };
    if (row.source !== void 0) {
      if (row.source !== "main" && row.source !== "free") throw new Error("Invalid Command Code model source");
      model.source = row.source;
    }
    if (typeof row.name === "string") model.name = row.name;
    for (const key of ["contextWindow", "maxTokens", "freeDailyLimit"]) {
      if (typeof row[key] === "number" && Number.isSafeInteger(row[key]) && row[key] > 0) model[key] = row[key];
    }
    if (row.reasoningBudget !== null && typeof row.reasoningBudget === "object") {
      const { min, max } = row.reasoningBudget;
      if (typeof min === "number" && Number.isSafeInteger(min) && min > 0 && typeof max === "number" && Number.isSafeInteger(max) && max >= min) model.reasoningBudget = { min, max };
    }
    if (typeof row.deprecated === "boolean") model.deprecated = row.deprecated;
    if (typeof row.configurationMissing === "boolean") model.configurationMissing = row.configurationMissing;
    if (validReleaseDate(row.releaseDate)) model.releaseDate = row.releaseDate;
    const modalities = normalizeInputModalities(row.inputModalities);
    if (modalities !== void 0) model.inputModalities = modalities;
    const price = parseCcModelPrice(row.price);
    if (price !== void 0) model.price = price;
    const moatPrice = parseCcModelPrice(row.moatPrice);
    if (moatPrice !== void 0) model.moatPrice = moatPrice;
    const planMonthlyUsage = parseCcPlanMonthlyUsage(row.planMonthlyUsage);
    if (planMonthlyUsage !== void 0) model.planMonthlyUsage = planMonthlyUsage;
    if (typeof row.minPlan === "string" && CC_PLANS.includes(row.minPlan)) model.minPlan = row.minPlan;
    if (Array.isArray(row.supportedEndpoints) && row.supportedEndpoints.every((item) => typeof item === "string")) {
      model.supportedEndpoints = [...row.supportedEndpoints];
    }
    if (row.pricingMultipliers !== void 0) {
      try {
        const parsed = parsePricingMultipliers(row.pricingMultipliers);
        if (parsed.length > 0) model.pricingMultipliers = parsed;
      } catch {
      }
    }
    return model;
  });
}
function parseCcModelCatalog(value) {
  if (!value || typeof value !== "object") throw new Error("Invalid Command Code model catalog");
  const catalog = value;
  if (typeof catalog.stale !== "boolean" || catalog.error !== void 0 && typeof catalog.error !== "string") {
    throw new Error("Invalid Command Code model catalog status");
  }
  return {
    models: parseCcModels(catalog.models),
    stale: catalog.stale,
    ...catalog.error === void 0 ? {} : { error: catalog.error },
    ...catalog.sources === void 0 ? {} : { sources: parseSources(catalog.sources) }
  };
}
function parseSources(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid Command Code catalog sources");
  const sources = value;
  const parse = (item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error("Invalid Command Code catalog source status");
    const source = item;
    if (source.updatedAt !== void 0 && (typeof source.updatedAt !== "number" || !Number.isSafeInteger(source.updatedAt) || source.updatedAt < 0 || source.updatedAt > 864e13)) {
      throw new Error("Invalid Command Code catalog source timestamp");
    }
    if (source.error !== void 0 && typeof source.error !== "string") throw new Error("Invalid Command Code catalog source error");
    if (source.warning !== void 0 && typeof source.warning !== "string") throw new Error("Invalid Command Code catalog source warning");
    return {
      ...source.updatedAt === void 0 ? {} : { updatedAt: source.updatedAt },
      ...source.error === void 0 ? {} : { error: source.error },
      ...source.warning === void 0 ? {} : { warning: source.warning }
    };
  };
  return { main: parse(sources.main), free: parse(sources.free) };
}
function parseConnectionProbeInput(value) {
  if (value === void 0 || value === null) return {};
  if (typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid connection probe input");
  const row = value;
  const allowed = ["baseURL", "freeBaseURL", "proxyURL", "includeFree"];
  if (Object.keys(row).some((key) => !allowed.includes(key))) throw new Error("Invalid connection probe input");
  const result = {};
  for (const key of ["baseURL", "freeBaseURL", "proxyURL"]) {
    if (row[key] !== void 0) {
      if (typeof row[key] !== "string" || row[key].length > 2048) throw new Error(`Invalid probe ${key}`);
      result[key] = row[key];
    }
  }
  if (row.includeFree !== void 0) {
    if (typeof row.includeFree !== "boolean") throw new Error("Invalid probe includeFree");
    result.includeFree = row.includeFree;
  }
  return result;
}
function parseProbeEndpointResult(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid probe endpoint result");
  const row = value;
  if (typeof row.ok !== "boolean" || typeof row.latencyMs !== "number" || !Number.isSafeInteger(row.latencyMs) || row.latencyMs < 0) {
    throw new Error("Invalid probe endpoint result");
  }
  if (row.url !== void 0 && (typeof row.url !== "string" || row.url.length > 2048)) throw new Error("Invalid probe url");
  if (row.status !== void 0 && (typeof row.status !== "number" || !Number.isSafeInteger(row.status) || row.status <= 0)) {
    throw new Error("Invalid probe status");
  }
  if (row.modelCount !== void 0 && (typeof row.modelCount !== "number" || !Number.isSafeInteger(row.modelCount) || row.modelCount < 0)) {
    throw new Error("Invalid probe modelCount");
  }
  if (row.error !== void 0 && (typeof row.error !== "string" || row.error.length > 1024)) throw new Error("Invalid probe error");
  return {
    ok: row.ok,
    latencyMs: row.latencyMs,
    ...row.url === void 0 ? {} : { url: row.url },
    ...row.status === void 0 ? {} : { status: row.status },
    ...row.modelCount === void 0 ? {} : { modelCount: row.modelCount },
    ...row.error === void 0 ? {} : { error: row.error }
  };
}
function parseConnectionProbeResult(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid connection probe result");
  const row = value;
  return {
    main: parseProbeEndpointResult(row.main),
    ...row.free === void 0 ? {} : { free: parseProbeEndpointResult(row.free) }
  };
}
var codec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#CcModelCatalog",
  schema: { parse: parseCcModelCatalog },
  create: () => ({ parse: parseCcModelCatalog })
};
var probeInputCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#ConnectionProbeInput",
  schema: { parse: parseConnectionProbeInput },
  create: () => ({ parse: parseConnectionProbeInput })
};
var probeResultCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#ConnectionProbeResult",
  schema: { parse: parseConnectionProbeResult },
  create: () => ({ parse: parseConnectionProbeResult })
};
var modelsRemote = {
  package: "dsh-commandcode",
  descriptors: [
    {
      id: "dsh-commandcode#commandCodeModels/read",
      service: "commandCodeModels",
      namespace: "commandCodeModels",
      method: "read",
      invocation: { kind: "direct" },
      parameters: [],
      result: codec
    },
    {
      id: "dsh-commandcode#commandCodeModels/probe",
      service: "commandCodeModels",
      namespace: "commandCodeModels",
      method: "probe",
      invocation: { kind: "direct" },
      parameters: [{ name: "input", wire: "input", source: "json", codec: probeInputCodec }],
      result: probeResultCodec
    }
  ]
};
function parseAccountSwitch(value) {
  const notice = value;
  if (!notice || typeof notice.fromRef !== "string" || typeof notice.toRef !== "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(notice.fromRef) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(notice.toRef) || notice.reason !== "quota" && notice.reason !== "rate-limit" && notice.reason !== "credential" || typeof notice.at !== "number" || !Number.isSafeInteger(notice.at) || notice.at < 0 || notice.at > 864e13) throw new Error("Invalid account switch notice");
  return { fromRef: notice.fromRef, toRef: notice.toRef, reason: notice.reason, at: notice.at };
}
function parseCcUsage(value) {
  if (!value || typeof value !== "object") throw new Error("Invalid Command Code usage response");
  const source = value;
  const result = {};
  if (source.source !== void 0) {
    if (typeof source.source !== "string" || source.source.length === 0 || source.source.length > 128) {
      throw new Error("Invalid Command Code usage source");
    }
    result.source = source.source;
  }
  if (source.dataSource !== void 0) {
    if (source.dataSource !== "ledger" && source.dataSource !== "custom") {
      throw new Error("Invalid Command Code usage dataSource");
    }
    result.dataSource = source.dataSource;
  }
  if (source.calibratedAt !== void 0) {
    if (typeof source.calibratedAt !== "number" || !Number.isSafeInteger(source.calibratedAt) || source.calibratedAt < 0) {
      throw new Error("Invalid Command Code usage calibratedAt");
    }
    result.calibratedAt = source.calibratedAt;
  }
  if (source.lastSwitch !== void 0) {
    result.lastSwitch = parseAccountSwitch(source.lastSwitch);
  }
  for (const key of ["rolling", "weekly", "monthly"]) {
    const row = source[key];
    if (!row || row.status !== "ok" && row.status !== "rate-limited" || typeof row.percent !== "number" || !Number.isFinite(row.percent) || row.percent < 0 || row.percent > 100 || typeof row.resetsAt !== "string" || !Number.isFinite(Date.parse(row.resetsAt))) {
      throw new Error("Invalid Command Code usage response");
    }
    result[key] = { status: row.status, percent: row.percent, resetsAt: row.resetsAt };
  }
  if (source.freeDaily !== void 0) {
    const row = source.freeDaily;
    if (!row || typeof row !== "object" || row.status !== "ok" && row.status !== "rate-limited" || typeof row.used !== "number" || !Number.isSafeInteger(row.used) || row.used < 0 || typeof row.limit !== "number" || !Number.isSafeInteger(row.limit) || row.limit <= 0 || typeof row.resetsAt !== "string" || !Number.isFinite(Date.parse(row.resetsAt))) {
      throw new Error("Invalid Command Code freeDaily usage");
    }
    result.freeDaily = { status: row.status, used: row.used, limit: row.limit, resetsAt: row.resetsAt };
  }
  return result;
}
var parseRef = (value) => {
  if (typeof value !== "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(value)) throw new Error("Invalid account reference");
  return value;
};
function parseUsageCalibrationInput(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid usage calibration input");
  const row = value;
  const allowed = ["ref", "rollingPercent", "weeklyPercent", "monthlyPercent", "freeDailyUsed", "resetWindows"];
  if (Object.keys(row).some((key) => !allowed.includes(key))) throw new Error("Invalid usage calibration input");
  const result = { ref: parseRef(row.ref) };
  for (const key of ["rollingPercent", "weeklyPercent", "monthlyPercent"]) {
    if (row[key] !== void 0) {
      if (typeof row[key] !== "number" || !Number.isFinite(row[key]) || row[key] < 0 || row[key] > 100) {
        throw new Error(`Invalid calibration ${key}`);
      }
      result[key] = row[key];
    }
  }
  if (row.freeDailyUsed !== void 0) {
    if (typeof row.freeDailyUsed !== "number" || !Number.isSafeInteger(row.freeDailyUsed) || row.freeDailyUsed < 0 || row.freeDailyUsed > 1e6) {
      throw new Error("Invalid calibration freeDailyUsed");
    }
    result.freeDailyUsed = row.freeDailyUsed;
  }
  if (row.resetWindows !== void 0) {
    if (typeof row.resetWindows !== "boolean") throw new Error("Invalid calibration resetWindows");
    result.resetWindows = row.resetWindows;
  }
  return result;
}
var usageCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#CcUsage",
  schema: { parse: parseCcUsage },
  create: () => ({ parse: parseCcUsage })
};
var refCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#AccountRef",
  schema: { parse: parseRef },
  create: () => ({ parse: parseRef })
};
var calibrationCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#UsageCalibrationInput",
  schema: { parse: parseUsageCalibrationInput },
  create: () => ({ parse: parseUsageCalibrationInput })
};
var usageRemote = {
  package: "dsh-commandcode",
  descriptors: [{
    id: "dsh-commandcode#commandCodeUsage/read",
    service: "commandCodeUsage",
    namespace: "commandCodeUsage",
    method: "read",
    invocation: { kind: "direct" },
    parameters: [],
    result: usageCodec
  }, {
    id: "dsh-commandcode#commandCodeUsage/readAccount",
    service: "commandCodeUsage",
    namespace: "commandCodeUsage",
    method: "readAccount",
    invocation: { kind: "direct" },
    parameters: [{ name: "ref", wire: "ref", source: "json", codec: refCodec }],
    result: usageCodec
  }, {
    id: "dsh-commandcode#commandCodeUsage/calibrate",
    service: "commandCodeUsage",
    namespace: "commandCodeUsage",
    method: "calibrate",
    invocation: { kind: "direct" },
    parameters: [{ name: "input", wire: "input", source: "json", codec: calibrationCodec }],
    result: usageCodec
  }]
};
function parseAccountCommand(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid account command");
  const row = value;
  const fields2 = {
    add: ["kind", "id", "name", "key"],
    remove: ["kind", "ref"],
    select: ["kind", "ref"],
    rename: ["kind", "ref", "name"],
    "replace-key": ["kind", "ref", "key"],
    move: ["kind", "ref", "toIndex"],
    "auto-switch": ["kind", "value"],
    "set-plan": ["kind", "ref", "plan"]
  };
  const optionalFields = {
    add: ["plan"]
  };
  if (typeof row.kind !== "string" || !Object.hasOwn(fields2, row.kind) || Object.keys(row).some((key) => !fields2[row.kind].includes(key) && !(optionalFields[row.kind]?.includes(key) ?? false)) || fields2[row.kind].some((key) => !Object.hasOwn(row, key))) throw new Error("Invalid account command");
  if ("ref" in row && (typeof row.ref !== "string" || !ACCOUNT_REF_PATTERN.test(row.ref))) throw new Error("Invalid account reference");
  if ("name" in row && (typeof row.name !== "string" || !row.name.trim() || row.name.trim().length > 80)) throw new Error("Invalid account name");
  if ("key" in row && (typeof row.key !== "string" || !row.key.trim())) throw new Error("Missing account credential");
  if (row.kind === "add" && (typeof row.id !== "string" || !/^[a-f0-9]{32}$/.test(row.id))) throw new Error("Invalid account operation ID");
  if (row.kind === "add" && row.plan !== void 0 && (typeof row.plan !== "string" || !CC_PLANS.includes(row.plan))) throw new Error("Invalid account plan");
  if (row.kind === "move" && (!Number.isInteger(row.toIndex) || row.toIndex < 0)) throw new Error("Invalid account position");
  if (row.kind === "auto-switch" && typeof row.value !== "boolean") throw new Error("Invalid account switch");
  if (row.kind === "set-plan" && (typeof row.plan !== "string" || !CC_PLANS.includes(row.plan))) throw new Error("Invalid account plan");
  return { ...row };
}
function parseResult(value) {
  if (value !== "applied" && value !== "rejected" && value !== "unknown") throw new Error("Invalid account command result");
  return value;
}
function parseSessionId(value) {
  if (typeof value !== "string" || value.length === 0 || value.length > 512) throw new Error("Invalid session ID");
  return value;
}
function parseSessionAccount(value) {
  if (value === null || typeof value !== "object") throw new Error("Invalid session account");
  const { ref, notice } = value;
  return { ref: parseRef(ref), ...notice === void 0 ? {} : { notice: parseAccountSwitch(notice) } };
}
var sessionIdCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#SessionId",
  schema: { parse: parseSessionId },
  create: () => ({ parse: parseSessionId })
};
var sessionAccountCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#SessionAccount",
  schema: { parse: parseSessionAccount },
  create: () => ({ parse: parseSessionAccount })
};
var sessionParameter = { name: "sessionId", wire: "sessionId", source: "json", codec: sessionIdCodec };
var commandCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#AccountCommand",
  schema: { parse: parseAccountCommand },
  create: () => ({ parse: parseAccountCommand })
};
var resultCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#AccountCommandResult",
  schema: { parse: parseResult },
  create: () => ({ parse: parseResult })
};
var accountsRemote = {
  package: "dsh-commandcode",
  descriptors: [{
    id: "dsh-commandcode#commandCodeAccounts/execute",
    service: "commandCodeAccounts",
    namespace: "commandCodeAccounts",
    method: "execute",
    invocation: { kind: "direct" },
    parameters: [{ name: "command", wire: "command", source: "json", codec: commandCodec }],
    result: resultCodec
  }, {
    id: "dsh-commandcode#commandCodeAccounts/readSession",
    service: "commandCodeAccounts",
    namespace: "commandCodeAccounts",
    method: "readSession",
    invocation: { kind: "direct" },
    parameters: [sessionParameter],
    result: sessionAccountCodec
  }, {
    id: "dsh-commandcode#commandCodeAccounts/selectSession",
    service: "commandCodeAccounts",
    namespace: "commandCodeAccounts",
    method: "selectSession",
    invocation: { kind: "direct" },
    parameters: [sessionParameter, { name: "ref", wire: "ref", source: "json", codec: refCodec }],
    result: sessionAccountCodec
  }]
};
var ANALYTICS_RANGES = ["today", "7d", "30d", "90d"];
var ANALYTICS_TOTAL_FIELDS = [
  "requests",
  "inputTokens",
  "outputTokens",
  "cacheReadTokens",
  "cacheWrite5mTokens",
  "cacheWrite1hTokens",
  "cacheWriteTokens",
  "tokens",
  "costMicroCents"
];
function object2(value, field) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid analytics " + field);
  return value;
}
function integer(value, field) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0 || value > 864e13) {
    throw new Error("Invalid analytics " + field);
  }
  return value;
}
function text(value, field, max = 128) {
  if (typeof value !== "string" || value.length === 0 || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) {
    throw new Error("Invalid analytics " + field);
  }
  return value;
}
function parseAnalyticsQuery(value) {
  const row = object2(value, "query");
  const accountRef = parseRef(row.accountRef);
  if (!ANALYTICS_RANGES.includes(row.range)) throw new Error("Invalid analytics range");
  if (row.refresh !== void 0 && typeof row.refresh !== "boolean") throw new Error("Invalid analytics refresh");
  return { accountRef, range: row.range, ...row.refresh === void 0 ? {} : { refresh: row.refresh } };
}
function analyticsTotals(value) {
  const row = object2(value, "totals");
  const totals = {};
  for (const field of ANALYTICS_TOTAL_FIELDS) {
    if (typeof row[field] !== "string" || !/^(?:0|[1-9]\d*)$/.test(row[field])) {
      throw new Error("Invalid analytics " + field);
    }
    totals[field] = row[field];
  }
  return totals;
}
function parseAnalyticsReport(value) {
  const row = object2(value, "report");
  const range = object2(row.range, "range");
  const from = integer(range.from, "range.from"), to = integer(range.to, "range.to");
  if (from > to || row.timeZone !== "UTC" || !ANALYTICS_RANGES.includes(row.period) || !Array.isArray(row.byModel) || !Array.isArray(row.byDay)) {
    throw new Error("Invalid analytics report");
  }
  return {
    accountRef: parseRef(row.accountRef),
    source: text(row.source, "source"),
    generatedAt: integer(row.generatedAt, "generatedAt"),
    period: row.period,
    range: { from, to },
    timeZone: "UTC",
    totals: analyticsTotals(row.totals),
    byModel: row.byModel.map((entry) => {
      const model = object2(entry, "model");
      return { provider: text(model.provider, "provider", 1024), model: text(model.model, "model", 1024), ...analyticsTotals(model) };
    }),
    byDay: row.byDay.map((entry) => {
      const day = object2(entry, "day");
      if (!validReleaseDate(day.day)) throw new Error("Invalid analytics day");
      return { day: day.day, ...analyticsTotals(day) };
    })
  };
}
function parseAnalyticsExport(value) {
  const row = object2(value, "export");
  const filename = text(row.filename, "filename", 256);
  if (!/^[A-Za-z0-9_.-]+\.csv$/.test(filename) || typeof row.csv !== "string") throw new Error("Invalid analytics export");
  return { filename, csv: row.csv };
}
var queryCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#AnalyticsQuery",
  schema: { parse: parseAnalyticsQuery },
  create: () => ({ parse: parseAnalyticsQuery })
};
var reportCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#AnalyticsReport",
  schema: { parse: parseAnalyticsReport },
  create: () => ({ parse: parseAnalyticsReport })
};
var exportCodec = {
  mode: "strict",
  typeSymbol: "dsh-commandcode#AnalyticsExport",
  schema: { parse: parseAnalyticsExport },
  create: () => ({ parse: parseAnalyticsExport })
};
var analyticsRemote = {
  package: "dsh-commandcode",
  descriptors: [{
    id: "dsh-commandcode#commandCodeAnalytics/read",
    service: "commandCodeAnalytics",
    namespace: "commandCodeAnalytics",
    method: "read",
    invocation: { kind: "direct" },
    parameters: [{ name: "query", wire: "query", source: "json", codec: queryCodec }],
    cancellation: { parameter: "signal" },
    result: reportCodec
  }, {
    id: "dsh-commandcode#commandCodeAnalytics/exportCsv",
    service: "commandCodeAnalytics",
    namespace: "commandCodeAnalytics",
    method: "exportCsv",
    invocation: { kind: "direct" },
    parameters: [{ name: "query", wire: "query", source: "json", codec: queryCodec }],
    cancellation: { parameter: "signal" },
    result: exportCodec
  }]
};
var ccRemote = {
  package: "dsh-commandcode",
  descriptors: [...usageRemote.descriptors, ...modelsRemote.descriptors, ...accountsRemote.descriptors, ...analyticsRemote.descriptors]
};
var DEFAULT_MAX_REQUEST_IMAGE_BYTES = 20 * 1024 * 1024;
var DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET = 2048 * 2048;
var DEFAULT_REQUEST_IMAGE_MAX_BYTES = 1024 * 1024;

// src/quota-estimate.ts
var CC_PLAN_SPECS = {
  go: { monthlyDefaultUsd: 10, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  goat: { monthlyDefaultUsd: 100, rollingShare: 0.2, weeklyShare: 0.5, monthlyShare: 1, hasRollingCaps: true },
  pro: { monthlyDefaultUsd: 110, rollingShare: 0.2, weeklyShare: 0.5, monthlyShare: 1, hasRollingCaps: true },
  "max-10x": { monthlyDefaultUsd: 150, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  "max-20x": { monthlyDefaultUsd: 300, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  "team-pro": { monthlyDefaultUsd: 40, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  moat: { monthlyDefaultUsd: 100, rollingShare: 1, weeklyShare: 1, monthlyShare: 1, hasRollingCaps: false },
  payg: { monthlyDefaultUsd: 100, rollingShare: 1, weeklyShare: 1, monthlyShare: 1, hasRollingCaps: false }
};
var STANDARD_QUOTA_SHARE = 1 / 5e4;
var QUOTA_WORKLOAD_TOKENS = {
  chat: { input: 800, cacheRead: 4e3, output: 350 },
  coding: { input: 800, cacheRead: 5e4, output: 180 },
  agent: { input: 2e3, cacheRead: 12e4, output: 900 }
};
var TYPICAL_REQUEST_TOKENS = QUOTA_WORKLOAD_TOKENS.coding;
function formatQuotaMultiplier(value) {
  if (!Number.isFinite(value) || value <= 0) return "";
  if (value < 0.01) return "<0.01\xD7";
  if (value < 9.995) return `${value.toFixed(2)}\xD7`;
  if (value < 99.95) return `${value.toFixed(1)}\xD7`;
  return `${Math.round(value)}\xD7`;
}
function isFreePrice(price) {
  if (price === void 0) return false;
  return [price, ...price.tiers ?? []].every((rates) => rates.input === 0 && rates.output === 0 && rates.cacheRead === 0 && rates.cacheWrite === 0);
}
function effectiveModelPrice(model, plan) {
  return plan === "moat" && model.moatPrice ? model.moatPrice : model.price;
}
function effectiveUsageRemainingRatio(usage, plan = "goat") {
  const spec = CC_PLAN_SPECS[plan];
  const windows = spec.hasRollingCaps ? [["rolling", spec.rollingShare], ["weekly", spec.weeklyShare], ["monthly", spec.monthlyShare]] : [["monthly", spec.monthlyShare]];
  const candidates = windows.map(([key, share]) => {
    const win = usage[key];
    const limited = win.status === "rate-limited" || win.percent >= 100;
    const remaining = limited ? 0 : Math.max(0, 100 - win.percent) / 100;
    return { key, ratio: share * remaining, limited };
  });
  let chosen = candidates[0];
  for (const candidate of candidates.slice(1)) {
    if (candidate.ratio < chosen.ratio || candidate.ratio === chosen.ratio && candidate.limited && !chosen.limited) {
      chosen = candidate;
    }
  }
  return {
    ratio: chosen.ratio,
    bottleneck: chosen.key,
    limited: chosen.limited || chosen.ratio <= 0
  };
}
function estimateRequestCostUsd(price, profile = "coding") {
  if (!price) return void 0;
  const tokens = QUOTA_WORKLOAD_TOKENS[profile];
  const totalInput = tokens.input + tokens.cacheRead;
  let rates = price;
  if (price.tiers && price.tiers.length > 0) {
    for (const tier of price.tiers) {
      if (totalInput > tier.inputTokensAbove) rates = tier;
    }
  }
  const cacheReadRate = rates.cacheRead > 0 ? rates.cacheRead : rates.input;
  const usd = (tokens.input * rates.input + tokens.cacheRead * cacheReadRate + tokens.output * rates.output) / 1e6;
  if (!Number.isFinite(usd) || usd <= 0) return void 0;
  return usd;
}
function usdToRequests(budgetUsd, requestUsd, multiplier) {
  if (!Number.isFinite(budgetUsd) || budgetUsd <= 0 || !Number.isFinite(multiplier) || multiplier <= 0) return 0;
  return Math.floor(budgetUsd / (requestUsd * multiplier));
}
function resolvePlanMonthlyUsd(model, plan) {
  const explicit = model.planMonthlyUsage?.[plan];
  if (explicit !== void 0 && Number.isFinite(explicit) && explicit > 0) return explicit;
  if (plan === "moat" || plan === "payg") return CC_PLAN_SPECS[plan].monthlyDefaultUsd;
  return CC_PLAN_SPECS[plan].monthlyDefaultUsd;
}
function estimateModelQuota(input) {
  const { model, plan, usage, nowMs = Date.now(), profile = "coding" } = input;
  const price = effectiveModelPrice(model, plan);
  if (isFreePrice(price) || model.source === "free" || /:free$/i.test(model.id)) {
    const dailyLimit = model.freeDailyLimit ?? usage?.freeDaily?.limit ?? FREE_DAILY_REQUEST_LIMIT;
    const remainingToday = usage?.freeDaily ? Math.max(0, dailyLimit - usage.freeDaily.used) : void 0;
    const limited2 = usage?.freeDaily ? usage.freeDaily.status === "rate-limited" || usage.freeDaily.used >= dailyLimit : false;
    return {
      kind: "free",
      dailyLimit,
      ...remainingToday === void 0 ? {} : { remainingToday },
      limited: limited2
    };
  }
  const monthlyUsd = resolvePlanMonthlyUsd(model, plan);
  if (monthlyUsd === void 0 || !Number.isFinite(monthlyUsd) || monthlyUsd <= 0) return void 0;
  const requestUsd = estimateRequestCostUsd(price, profile);
  if (requestUsd === void 0) return void 0;
  const spec = CC_PLAN_SPECS[plan];
  const breakdown = evaluateMultiplierBreakdown(model.pricingMultipliers, nowMs);
  const multiplier = breakdown.total;
  const peakFactor = breakdown.maxRecurringPeak;
  const baseQuotaMultiplier = requestUsd * breakdown.dated / (monthlyUsd * STANDARD_QUOTA_SHARE);
  const quotaMultiplier = baseQuotaMultiplier * breakdown.recurring;
  const peakQuotaMultiplier = peakFactor === void 0 ? void 0 : baseQuotaMultiplier * peakFactor;
  const tiers = price?.tiers;
  const minTierThreshold = tiers && tiers.length > 0 ? Math.min(...tiers.map((tier) => tier.inputTokensAbove)) : void 0;
  const remaining = usage ? effectiveUsageRemainingRatio(usage, plan) : void 0;
  const limited = remaining?.limited ?? false;
  const remainingRequests = remaining ? limited ? 0 : usdToRequests(monthlyUsd * remaining.ratio, requestUsd, multiplier) : void 0;
  return {
    kind: "paid",
    plan,
    monthlyUsd,
    requestUsd,
    fullRequests: {
      rolling: usdToRequests(monthlyUsd * spec.rollingShare, requestUsd, breakdown.dated),
      weekly: usdToRequests(monthlyUsd * spec.weeklyShare, requestUsd, breakdown.dated),
      monthly: usdToRequests(monthlyUsd * spec.monthlyShare, requestUsd, breakdown.dated)
    },
    ...peakFactor === void 0 ? {} : { peakFactor },
    isPeak: breakdown.recurring > 1,
    multiplier,
    quotaMultiplier,
    baseQuotaMultiplier,
    ...peakQuotaMultiplier === void 0 ? {} : { peakQuotaMultiplier },
    hasContextTiers: minTierThreshold !== void 0,
    ...minTierThreshold === void 0 ? {} : { minTierThreshold },
    ...breakdown.upcomingDateChange === void 0 ? {} : {
      upcomingDateChange: {
        date: breakdown.upcomingDateChange.date,
        factor: breakdown.upcomingDateChange.factor,
        quotaMultiplier: baseQuotaMultiplier * breakdown.upcomingDateChange.factor
      }
    },
    ...remaining === void 0 ? {} : { bottleneck: remaining.bottleneck },
    limited,
    ...remainingRequests === void 0 ? {} : { remainingRequests }
  };
}

// src/model-badge.ts
var FREE_BADGE_TEXT = { en: "Free", zh: "\u514D\u8D39" };
function resolveActiveCcPlan(settings) {
  const fallback = settings?.plan && CC_PLANS.includes(settings.plan) ? settings.plan : DEFAULT_CC_PLAN;
  const active = accountsOf(settings ?? {})[0];
  return accountPlanOf(active, fallback);
}
function resolveModelCatalogBadge(input) {
  const { model, plan, nowMs = Date.now() } = input;
  const estimate = estimateModelQuota({ model, plan, nowMs });
  if (!estimate) return void 0;
  if (estimate.kind === "free") return { text: FREE_BADGE_TEXT, tone: "success" };
  if ((model.source ?? "main") !== "main") return void 0;
  const value = formatQuotaMultiplier(estimate.quotaMultiplier);
  return value ? { text: value, tone: estimate.isPeak ? "warning" : "neutral" } : void 0;
}

// node_modules/commandcode-pi-ai/dist/utils/event-stream.js
var FifoQueue = class {
  incoming = [];
  outgoing = [];
  get length() {
    return this.incoming.length + this.outgoing.length;
  }
  enqueue(value) {
    this.incoming.push(value);
  }
  dequeue() {
    if (this.outgoing.length === 0) {
      while (this.incoming.length > 0) {
        this.outgoing.push(this.incoming.pop());
      }
    }
    return this.outgoing.pop();
  }
};
var EventStream = class {
  queue = new FifoQueue();
  waiting = new FifoQueue();
  done = false;
  finalResultPromise;
  resolveFinalResult;
  isComplete;
  extractResult;
  constructor(isComplete, extractResult) {
    this.isComplete = isComplete;
    this.extractResult = extractResult;
    this.finalResultPromise = new Promise((resolve3) => {
      this.resolveFinalResult = resolve3;
    });
  }
  push(event) {
    if (this.done)
      return;
    if (this.isComplete(event)) {
      this.done = true;
      this.resolveFinalResult(this.extractResult(event));
    }
    const waiter = this.waiting.dequeue();
    if (waiter) {
      waiter({ value: event, done: false });
    } else {
      this.queue.enqueue(event);
    }
  }
  end(result) {
    this.done = true;
    if (result !== void 0) {
      this.resolveFinalResult(result);
    }
    while (this.waiting.length > 0) {
      const waiter = this.waiting.dequeue();
      waiter({ value: void 0, done: true });
    }
  }
  async *[Symbol.asyncIterator]() {
    while (true) {
      if (this.queue.length > 0) {
        yield this.queue.dequeue();
      } else if (this.done) {
        return;
      } else {
        const result = await new Promise((resolve3) => this.waiting.enqueue(resolve3));
        if (result.done)
          return;
        yield result.value;
      }
    }
  }
  result() {
    return this.finalResultPromise;
  }
};
var AssistantMessageEventStream = class extends EventStream {
  #startedAt = Date.now();
  #startedAtMonotonic = performance.now();
  constructor() {
    super((event) => event.type === "done" || event.type === "error", (event) => {
      if (event.type === "done") {
        return event.message;
      } else if (event.type === "error") {
        return event.error;
      }
      throw new Error("Unexpected event type for final result");
    });
  }
  push(event) {
    if (event.type === "done")
      this.#time(event.message);
    else if (event.type === "error")
      this.#time(event.error);
    super.push(event);
  }
  end(result) {
    if (result !== void 0)
      this.#time(result);
    super.end(result);
  }
  #time(message) {
    if (this.done || message.durationMs !== void 0 || message.timestamp < this.#startedAt)
      return;
    message.durationMs = Math.max(0, Math.round(performance.now() - this.#startedAtMonotonic));
  }
};

// node_modules/commandcode-pi-ai/dist/api/lazy.js
function createSetupErrorMessage(model, error, timestamp) {
  return {
    role: "assistant",
    content: [],
    api: model.api,
    provider: model.provider,
    model: model.id,
    usage: {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheWrite: 0,
      totalTokens: 0,
      cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
    },
    stopReason: "error",
    errorMessage: error instanceof Error ? error.message : String(error),
    timestamp
  };
}
function hasResult(source) {
  return typeof source.result === "function";
}
async function forwardStream(target, source, observer, observeResult) {
  let result;
  for await (const event of source) {
    target.push(event);
    observer?.onEvent?.(event);
    if (event.type === "done")
      result = event.message;
    else if (event.type === "error")
      result = event.error;
  }
  if (hasResult(source))
    result = await source.result();
  target.end(result);
  observeResult(result);
}
function lazyStream(model, setup, observer) {
  const startedAt = Date.now();
  const outer = new AssistantMessageEventStream();
  let observedResult = false;
  const observeResult = (result) => {
    if (observedResult)
      return;
    observedResult = true;
    observer?.onResult?.(result);
  };
  setup().then((inner) => forwardStream(outer, inner, observer, observeResult)).catch((error) => {
    const message = createSetupErrorMessage(model, error, startedAt);
    const event = { type: "error", reason: "error", error: message };
    outer.push(event);
    observer?.onEvent?.(event);
    outer.end(message);
    observeResult(message);
  });
  return outer;
}

// node_modules/commandcode-pi-ai/dist/utils/diagnostics.js
function formatThrownValue(value) {
  if (value instanceof Error)
    return value.message || value.name;
  if (typeof value === "string")
    return value;
  return String(value);
}
function appendAssistantMessageDiagnostic(message, diagnostic) {
  message.diagnostics = [...message.diagnostics ?? [], diagnostic];
}

// node_modules/commandcode-pi-ai/dist/utils/models-error.js
var ModelsError = class extends Error {
  code;
  constructor(code, message, options) {
    super(withCauseDetail(message, options?.cause), options);
    this.name = "ModelsError";
    this.code = code;
  }
};
function withCauseDetail(message, cause) {
  if (cause === void 0 || cause === null)
    return message;
  const detail = formatThrownValue(cause).trim();
  if (!detail || message.includes(detail))
    return message;
  return `${message}: ${detail}`;
}

// node_modules/commandcode-pi-ai/dist/auth/resolve.js
var DEFAULT_OAUTH_MINIMUM_VALIDITY_MS = 5 * 60 * 1e3;

// node_modules/commandcode-pi-ai/dist/utils/text.js
function contentText(content, separator = "\n") {
  if (typeof content === "string")
    return content;
  return content.filter((block) => block.type === "text").map((block) => block.text).join(separator);
}
function getSystemMessageText(message) {
  const parts = [contentText(message.content)];
  for (const text2 of Object.values(message.sections ?? {})) {
    if (text2 !== null)
      parts.push(text2);
  }
  return parts.filter((part) => part.length > 0).join("\n\n");
}
function renderSystemMessageUpdate(message) {
  const parts = [];
  const text2 = contentText(message.content);
  if (text2.length > 0)
    parts.push(text2);
  for (const [name2, value] of Object.entries(message.sections ?? {})) {
    parts.push(value === null ? `Removed system prompt section "${name2}".` : `Updated system prompt section "${name2}":

${value}`);
  }
  return parts.join("\n\n");
}
function ownedSlice(text2, start, end = text2.length) {
  return `${text2.slice(start, end)} `.slice(0, -1);
}

// node_modules/commandcode-pi-ai/dist/utils/version.js
var PI_AI_VERSION = "1.5.0";

// node_modules/commandcode-pi-ai/dist/utils/identity.js
var NVIDIA_NIM_HOST = "integrate.api.nvidia.com";
var OPENCODE_HOST = "opencode.ai";
function getClientVersion(identity) {
  return identity?.version ?? PI_AI_VERSION;
}
function runtimeDescription() {
  if (typeof process === "undefined")
    return void 0;
  const versions = process.versions;
  if (versions?.bun)
    return `bun/${versions.bun}`;
  if (versions?.node)
    return `node/${process.version}`;
  return void 0;
}
function formatUserAgent(identity) {
  const mode = identity?.userAgent ?? "detailed";
  if (typeof mode === "object")
    return mode.custom;
  if (mode === "short")
    return "pi";
  const product = `pi/${getClientVersion(identity)}`;
  const runtime = runtimeDescription();
  return runtime ? `${product} (${process.platform}; ${runtime}; ${process.arch})` : `${product} (browser)`;
}
function matchesHost(baseUrl, expectedHost) {
  try {
    return new URL(baseUrl).hostname === expectedHost;
  } catch {
    return false;
  }
}
function isOpenRouter(target) {
  return target.provider === "openrouter" || target.baseUrl.includes("openrouter.ai");
}
function isNvidiaNim(target) {
  return target.provider === "nvidia" || matchesHost(target.baseUrl, NVIDIA_NIM_HOST);
}
function isOpenCode(target) {
  return target.provider === "opencode" || target.provider === "opencode-go" || matchesHost(target.baseUrl, OPENCODE_HOST);
}
function getAttributionHeaders(target, identity) {
  const attribution = identity?.attribution;
  if (!attribution)
    return {};
  const { name: name2, url, categories } = attribution;
  if (isOpenRouter(target)) {
    return {
      "HTTP-Referer": url,
      "X-OpenRouter-Title": name2,
      ...categories === void 0 || categories.length === 0 ? {} : { "X-OpenRouter-Categories": categories.join(",") }
    };
  }
  if (isNvidiaNim(target))
    return { "X-BILLING-INVOKE-ORIGIN": name2.charAt(0).toUpperCase() + name2.slice(1) };
  if (isOpenCode(target))
    return { "x-opencode-client": name2 };
  return {};
}
function getIdentityHeaders(target, identity) {
  return { "User-Agent": formatUserAgent(identity), ...getAttributionHeaders(target, identity) };
}

// node_modules/commandcode-pi-ai/dist/utils/model-operations.js
function getModelType(model) {
  return model.type ?? "chat";
}
function isModelType(model, type) {
  return getModelType(model) === type;
}
function imageErrorResult(model, error, aborted = false) {
  return {
    api: model.api,
    provider: model.provider,
    model: model.id,
    output: [],
    stopReason: aborted ? "aborted" : "error",
    errorMessage: error instanceof Error ? error.message : String(error),
    timestamp: Date.now()
  };
}
function classifierErrorResult(model, error, aborted = false) {
  return {
    api: model.api,
    provider: model.provider,
    model: model.id,
    answers: {},
    stopReason: aborted ? "aborted" : "error",
    errorMessage: error instanceof Error ? error.message : String(error),
    timestamp: Date.now()
  };
}

// node_modules/commandcode-pi-ai/dist/utils/transcript.js
function createInitialSystemMessage(systemPrompt, tools) {
  const hasSystemPrompt = systemPrompt !== void 0 && systemPrompt.length > 0;
  const hasTools = tools !== void 0 && tools.length > 0;
  if (!hasSystemPrompt && !hasTools)
    return void 0;
  return {
    role: "system",
    content: systemPrompt ?? "",
    ...hasTools ? { toolsAdded: tools } : {},
    timestamp: 0
  };
}
function normalizeContext(context) {
  const initialMessage = createInitialSystemMessage(context.systemPrompt, context.tools);
  const messages = initialMessage ? [initialMessage, ...context.messages] : context.messages;
  return { messages };
}
function isSystemMessage(message) {
  return message.role === "system";
}
function getInitialSystemMessage(messages) {
  const first = messages[0];
  return first && isSystemMessage(first) ? first : void 0;
}
function getCurrentTools(messages) {
  const tools = /* @__PURE__ */ new Map();
  for (const message of messages) {
    if (!isSystemMessage(message))
      continue;
    for (const tool of message.toolsRemoved ?? [])
      tools.delete(tool.name);
    for (const tool of message.toolsAdded ?? [])
      tools.set(tool.name, tool);
  }
  return [...tools.values()];
}
function getCurrentSystemMessage(messages) {
  const content = [];
  const sections = /* @__PURE__ */ new Map();
  let timestamp;
  for (const message of messages) {
    if (!isSystemMessage(message))
      continue;
    timestamp ??= message.timestamp;
    const text2 = contentText(message.content);
    if (text2.length > 0)
      content.push(text2);
    for (const [name2, value] of Object.entries(message.sections ?? {})) {
      if (value === null)
        sections.delete(name2);
      else
        sections.set(name2, value);
    }
  }
  const tools = getCurrentTools(messages);
  if (timestamp === void 0 && tools.length === 0)
    return void 0;
  return {
    role: "system",
    content: content.join("\n\n"),
    ...sections.size > 0 ? { sections: Object.fromEntries(sections) } : {},
    ...tools.length > 0 ? { toolsAdded: tools } : {},
    timestamp: timestamp ?? 0
  };
}
function collapseSystemMessages(context) {
  const head = getCurrentSystemMessage(context.messages);
  const messages = context.messages.filter((message) => message.role !== "system");
  return { messages: head ? [head, ...messages] : messages };
}
function resolveTranscript(context, supportsMidConvoSystemMessages) {
  return supportsMidConvoSystemMessages ? context : collapseSystemMessages(context);
}
function getDeclaredTools(messages) {
  const definitions = /* @__PURE__ */ new Map();
  for (const message of messages) {
    if (!isSystemMessage(message))
      continue;
    for (const tool of message.toolsAdded ?? [])
      definitions.set(tool.name, tool);
  }
  return [...definitions.values()];
}
function findLastNonAdditiveToolChange(systemMessages) {
  const declared = /* @__PURE__ */ new Set();
  let last = -1;
  for (let index = 0; index < systemMessages.length; index++) {
    const message = systemMessages[index];
    if ((message.toolsRemoved?.length ?? 0) > 0)
      last = index;
    for (const tool of message.toolsAdded ?? []) {
      if (declared.has(tool.name))
        last = index;
      declared.add(tool.name);
    }
  }
  return last;
}
function resolveTranscriptTools(messages, support) {
  const systemMessages = messages.filter(isSystemMessage);
  if (support === "none") {
    return { requestTools: getCurrentTools(systemMessages), foldedSystemMessages: systemMessages.length };
  }
  if (support === "changes")
    return { requestTools: [], foldedSystemMessages: 0 };
  const folded = Math.max(getInitialSystemMessage(messages) ? 1 : 0, findLastNonAdditiveToolChange(systemMessages) + 1);
  return { requestTools: getCurrentTools(systemMessages.slice(0, folded)), foldedSystemMessages: folded };
}

// node_modules/commandcode-pi-ai/dist/models.js
var KNOWN_MODEL_TYPES = { chat: true, image: true, classifier: true };
function hasKnownModelType(model) {
  return Object.hasOwn(KNOWN_MODEL_TYPES, getModelType(model));
}
function createProvider(input) {
  const single = input.api && typeof input.api.stream === "function" ? input.api : void 0;
  const byApi = single || !input.api ? void 0 : input.api;
  const images = input.images;
  const classifiers = input.classifiers;
  const streams = single ? [single] : Object.values(byApi ?? {}).filter((entry) => entry !== void 0);
  const imageImplementations = Object.values(images ?? {}).filter((entry) => entry !== void 0);
  const classifierImplementations = Object.values(classifiers ?? {}).filter((entry) => entry !== void 0);
  if (streams.length === 0 && imageImplementations.length === 0 && classifierImplementations.length === 0) {
    throw new Error(`Provider ${input.id}: at least one of "api", "images", or "classifiers" is required.`);
  }
  const baselineModels = input.models;
  let dynamicModels = [];
  const fetchModels = input.fetchModels;
  const currentModels = () => {
    const merged = [...baselineModels];
    for (const model of dynamicModels) {
      const index = merged.findIndex((entry) => getModelType(entry) === getModelType(model) && entry.id === model.id);
      if (index >= 0)
        merged[index] = model;
      else
        merged.push(model);
    }
    return merged;
  };
  const apiFor = (model) => single ?? byApi?.[model.api];
  const dispatch = (model, run) => {
    const streams2 = apiFor(model);
    if (!streams2) {
      return lazyStream(model, async () => {
        throw new ModelsError("stream", `Provider ${input.id} has no API implementation for "${model.api}"`);
      });
    }
    return run(streams2);
  };
  const provider = {
    id: input.id,
    name: input.name ?? input.id,
    baseUrl: input.baseUrl,
    headers: input.headers,
    auth: input.auth,
    getModels: () => currentModels().filter((model) => isModelType(model, "chat")),
    getAllModels: currentModels,
    refreshModels: fetchModels ? async (context) => {
      if (context.stored) {
        const restored = context.stored.models.filter((model) => model.provider === input.id).map((model) => model);
        if (!await context.publish({
          update: () => {
            dynamicModels = restored;
          }
        })) {
          return;
        }
      }
      if (!context.allowNetwork || context.signal.aborted)
        return;
      const fetched = await fetchModels(context);
      if (context.signal.aborted)
        return;
      const refreshed = fetched.filter(hasKnownModelType);
      await context.publish({
        persist: { models: refreshed, checkedAt: Date.now() },
        update: () => {
          dynamicModels = refreshed;
        }
      });
    } : void 0,
    filterModels: input.filterModels,
    filterAllModels: input.filterAllModels,
    stream: (model, context, options) => dispatch(model, (streams2) => streams2.stream(model, context, options)),
    streamSimple: (model, context, options) => dispatch(model, (streams2) => streams2.streamSimple(model, context, options))
  };
  if (streams.some((entry) => entry.fetchDeferred !== void 0)) {
    provider.fetchDeferred = (model, handle, options) => lazyStream(model, async () => {
      const implementation = apiFor(model);
      if (!implementation?.fetchDeferred) {
        throw new ModelsError("provider", `Provider ${input.id} does not support deferred responses for "${model.api}"`);
      }
      return implementation.fetchDeferred(model, handle, options);
    });
  }
  if (streams.some((entry) => entry.cancelDeferred !== void 0)) {
    provider.cancelDeferred = async (model, handle, options) => {
      const implementation = apiFor(model);
      if (!implementation?.cancelDeferred) {
        throw new ModelsError("provider", `Provider ${input.id} cannot cancel deferred responses for "${model.api}"`);
      }
      await implementation.cancelDeferred(model, handle, options);
    };
  }
  if (images && imageImplementations.length > 0) {
    provider.generateImages = async (model, context, options) => {
      const implementation = images[model.api];
      if (!implementation) {
        return imageErrorResult(model, new ModelsError("provider", `Provider ${input.id} has no image generation implementation for "${model.api}"`));
      }
      return implementation.generateImages(model, context, options);
    };
  }
  if (classifiers && classifierImplementations.length > 0) {
    provider.classify = async (model, context, options) => {
      const implementation = classifiers[model.api];
      if (!implementation) {
        return classifierErrorResult(model, new ModelsError("provider", `Provider ${input.id} has no classifier implementation for "${model.api}"`));
      }
      return implementation.classify(model, context, options);
    };
  }
  return provider;
}
function calculateCost(model, usage) {
  const inputTokens = usage.input + usage.cacheRead + usage.cacheWrite;
  let rates = model.cost;
  let matchedThreshold = -1;
  for (const tier of model.cost.tiers ?? []) {
    if (inputTokens > tier.inputTokensAbove && tier.inputTokensAbove > matchedThreshold) {
      rates = tier;
      matchedThreshold = tier.inputTokensAbove;
    }
  }
  const longWrite = usage.cacheWrite1h ?? 0;
  const shortWrite = usage.cacheWrite - longWrite;
  usage.cost.input = rates.input / 1e6 * usage.input;
  usage.cost.output = rates.output / 1e6 * usage.output;
  usage.cost.cacheRead = rates.cacheRead / 1e6 * usage.cacheRead;
  usage.cost.cacheWrite = (rates.cacheWrite * shortWrite + rates.input * 2 * longWrite) / 1e6;
  usage.cost.total = usage.cost.input + usage.cost.output + usage.cost.cacheRead + usage.cost.cacheWrite;
  usage.cost.totalFromProvider = false;
  return usage.cost;
}
var EXTENDED_THINKING_LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
function getSupportedThinkingLevels(model) {
  if (!model.reasoning)
    return ["off"];
  return EXTENDED_THINKING_LEVELS.filter((level) => {
    const mapped = model.thinkingLevelMap?.[level];
    if (mapped === null)
      return false;
    if (level === "xhigh" || level === "max")
      return mapped !== void 0;
    return true;
  });
}
function clampThinkingLevel(model, level) {
  const availableLevels = getSupportedThinkingLevels(model);
  if (availableLevels.includes(level))
    return level;
  const requestedIndex = EXTENDED_THINKING_LEVELS.indexOf(level);
  if (requestedIndex === -1)
    return availableLevels[0] ?? "off";
  for (let i = requestedIndex; i < EXTENDED_THINKING_LEVELS.length; i++) {
    const candidate = EXTENDED_THINKING_LEVELS[i];
    if (availableLevels.includes(candidate))
      return candidate;
  }
  for (let i = requestedIndex - 1; i >= 0; i--) {
    const candidate = EXTENDED_THINKING_LEVELS[i];
    if (availableLevels.includes(candidate))
      return candidate;
  }
  return availableLevels[0] ?? "off";
}

// node_modules/commandcode-pi-ai/dist/utils/json-parse.js
var import_partial_json = __toESM(require_dist(), 1);
var VALID_JSON_ESCAPES = /* @__PURE__ */ new Set(['"', "\\", "/", "b", "f", "n", "r", "t"]);
function isControlCharacter(char) {
  const codePoint = char.codePointAt(0);
  return codePoint !== void 0 && codePoint >= 0 && codePoint <= 31;
}
function escapeControlCharacter(char) {
  switch (char) {
    case "\b":
      return "\\b";
    case "\f":
      return "\\f";
    case "\n":
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    default:
      return `\\u${char.codePointAt(0)?.toString(16).padStart(4, "0") ?? "0000"}`;
  }
}
function repairJson(json) {
  let repaired = "";
  let inString = false;
  for (let index = 0; index < json.length; index++) {
    const char = json[index];
    if (!inString) {
      repaired += char;
      if (char === '"') {
        inString = true;
      }
      continue;
    }
    if (char === '"') {
      repaired += char;
      inString = false;
      continue;
    }
    if (char === "\\") {
      const nextChar = json[index + 1];
      if (nextChar === void 0) {
        repaired += "\\\\";
        continue;
      }
      if (nextChar === "u") {
        const unicodeDigits = json.slice(index + 2, index + 6);
        if (/^[0-9a-fA-F]{4}$/.test(unicodeDigits)) {
          repaired += `\\u${unicodeDigits}`;
          index += 5;
          continue;
        }
      }
      if (VALID_JSON_ESCAPES.has(nextChar)) {
        repaired += `\\${nextChar}`;
        index += 1;
        continue;
      }
      repaired += "\\\\";
      continue;
    }
    repaired += isControlCharacter(char) ? escapeControlCharacter(char) : char;
  }
  return repaired;
}
function parseJsonWithRepair(json) {
  try {
    return JSON.parse(json);
  } catch (error) {
    const repairedJson = repairJson(json);
    if (repairedJson !== json) {
      return JSON.parse(repairedJson);
    }
    throw error;
  }
}
function parseToolCallArguments(json) {
  if (!json?.trim())
    return { arguments: {} };
  try {
    const parsed = parseJsonWithRepair(json);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("Tool arguments must be a JSON object");
    }
    return { arguments: parsed };
  } catch (error) {
    return {
      arguments: {},
      argumentsError: `${error instanceof Error ? error.message : String(error)}

Received arguments:
${json}`
    };
  }
}

// node_modules/commandcode-pi-ai/dist/utils/streaming-json.js
var MAX_REPORTED_DEPTH = 32;
var ROOT_SLOT = { kind: "root" };
var CREDIT_PER_APPEND = 256;
var CREDIT_PER_CHARACTER = 8;
var MAX_PENDING_SCALAR_LENGTH = 64;
var NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
var NUMBER_WITHOUT_EXPONENT_DIGITS = /^(-?(?:0|[1-9]\d*)(?:\.\d+)?)[eE][+-]?$/;
var LITERALS = [
  ["true", true],
  ["false", false],
  ["null", null]
];
var QUOTE = 34;
var BACKSLASH = 92;
var StreamingJsonParser = class {
  #root = void 0;
  #done = false;
  #stack = [];
  #string = void 0;
  #scalar = "";
  #scalarSlot = void 0;
  /** Sum of `size + 1` over the open path: what a fresh snapshot copies. */
  #pathCost = 0;
  #credit = 0;
  #dirty = false;
  #snapshot = void 0;
  /** Changes of the piece being read. */
  #changes = [];
  /**
   * Read the next piece of text; returns the changes it made, in order. Costs time linear in `text.length`.
   */
  append(text2) {
    this.#credit += CREDIT_PER_APPEND + CREDIT_PER_CHARACTER * text2.length;
    this.#changes = [];
    if (this.#string !== void 0)
      this.#string.change = void 0;
    let index = 0;
    while (index < text2.length && !this.#done) {
      const open = this.#string;
      if (open !== void 0)
        index = this.#readString(open, text2, index);
      else if (this.#scalar !== "")
        index = this.#readScalar(text2, index);
      else
        this.#structural(text2[index++]);
    }
    return this.#changes;
  }
  /**
   * The value of the text read so far: `undefined` before a value starts, otherwise a plain JSON value that never
   * changes afterwards. Returns the previous snapshot while the text read since did not change the value, or while a
   * fresh copy of the open path is not yet paid for (see the module comment).
   */
  snapshot() {
    if (!this.#dirty)
      return this.#snapshot;
    const pending = this.#pendingScalar();
    const cost = this.#pathCost + (pending === void 0 ? 0 : 1);
    if (cost > this.#credit)
      return this.#snapshot;
    this.#credit -= cost;
    this.#dirty = false;
    this.#snapshot = this.#copyOpenPath(pending);
    return this.#snapshot;
  }
  /** Read string characters from `start` until the string ends or the text does; returns the next index. */
  #readString(open, text2, start) {
    let runStart = start;
    for (let index = start; index < text2.length; index++) {
      const code = text2.charCodeAt(index);
      if (open.escape !== "") {
        if (this.#continueEscape(open, text2[index])) {
          runStart = index + 1;
          continue;
        }
        runStart = index;
      }
      if (code === QUOTE) {
        if (index > runStart)
          this.#appendString(open, text2.slice(runStart, index));
        this.#endString(open);
        return index + 1;
      }
      if (code === BACKSLASH) {
        if (index > runStart)
          this.#appendString(open, text2.slice(runStart, index));
        open.escape = "\\";
        runStart = index + 1;
      }
    }
    if (text2.length > runStart)
      this.#appendString(open, text2.slice(runStart));
    return text2.length;
  }
  /** Read number or literal characters from `start` up to the next delimiter; returns the delimiter's index. */
  #readScalar(text2, start) {
    let end = start;
    while (end < text2.length && !isDelimiter(text2[end]))
      end++;
    if (end > start) {
      this.#scalar += text2.slice(start, end);
      if (this.#scalarSlot !== void 0)
        this.#dirty = true;
    }
    if (end < text2.length)
      this.#endScalar();
    return end;
  }
  /** Handle one character outside strings. */
  #structural(char) {
    switch (char) {
      case " ":
      case "	":
      case "\n":
      case "\r":
        return;
      case '"':
        this.#startString();
        return;
      case "{":
      case "[":
        this.#openContainer(char === "{" ? {} : []);
        return;
      case "}":
      case "]":
        this.#closeContainer();
        return;
      case ":": {
        const frame = this.#stack.at(-1);
        if (frame !== void 0 && !Array.isArray(frame.container) && frame.phase === "colon")
          frame.phase = "value";
        return;
      }
      case ",": {
        const frame = this.#stack.at(-1);
        if (frame !== void 0)
          frame.phase = Array.isArray(frame.container) ? "value" : "key";
        return;
      }
      default:
        this.#scalar = char;
        this.#scalarSlot = this.#valueSlot();
        if (this.#scalarSlot !== void 0)
          this.#dirty = true;
    }
  }
  /** Where a value starting now goes, or `undefined` when this position takes no value. */
  #valueSlot() {
    const frame = this.#stack.at(-1);
    if (frame === void 0)
      return this.#root === void 0 ? ROOT_SLOT : void 0;
    if (Array.isArray(frame.container))
      return { kind: "element", index: frame.container.length };
    if ((frame.phase === "value" || frame.phase === "colon") && frame.key !== void 0) {
      return { kind: "member", key: frame.key };
    }
    return void 0;
  }
  #startString() {
    const frame = this.#stack.at(-1);
    if (frame !== void 0 && !Array.isArray(frame.container) && (frame.phase === "key" || frame.phase === "comma")) {
      this.#string = { target: "key", slot: void 0, text: "", escape: "", path: void 0, change: void 0 };
      return;
    }
    const slot = this.#valueSlot();
    const path = this.#reportedPath(slot);
    this.#string = { target: "value", slot, text: "", escape: "", path, change: void 0 };
    this.#place(slot, "");
    if (path !== void 0)
      this.#string.change = this.#report({ kind: "set", path, value: "" });
  }
  /** The path of a value at `slot` in the innermost open container, when its changes are reported. */
  #reportedPath(slot) {
    if (slot === void 0)
      return void 0;
    if (slot.kind === "root")
      return [];
    const frame = this.#stack.at(-1);
    if (!frame.reportsInside)
      return void 0;
    return [...frame.path, slot.kind === "member" ? slot.key : slot.index];
  }
  #report(change) {
    this.#changes.push(change);
    return change;
  }
  /** Continue an escape with `char`; returns false when `char` is not part of it and must be read normally. */
  #continueEscape(open, char) {
    if (open.escape === "\\") {
      const decoded = SIMPLE_ESCAPES[char];
      if (decoded !== void 0) {
        open.escape = "";
        this.#appendString(open, decoded);
        return true;
      }
      if (char === "u") {
        open.escape = "\\u";
        return true;
      }
      open.escape = "";
      this.#appendString(open, "\\");
      return false;
    }
    if (isHexDigit(char)) {
      open.escape += char;
      if (open.escape.length < 6)
        return true;
      const decoded = String.fromCharCode(Number.parseInt(open.escape.slice(2), 16));
      open.escape = "";
      this.#appendString(open, decoded);
      return true;
    }
    const literal = open.escape;
    open.escape = "";
    this.#appendString(open, literal);
    return false;
  }
  #appendString(open, text2) {
    open.text += text2;
    if (open.target !== "value")
      return;
    this.#place(open.slot, open.text);
    if (open.path === void 0)
      return;
    const change = open.change;
    if (change !== void 0 && this.#changes.at(-1) === change) {
      if (change.kind === "set")
        change.value = change.value + text2;
      else
        change.text += text2;
      return;
    }
    open.change = this.#report({ kind: "append", path: open.path, text: text2 });
  }
  #endString(open) {
    this.#string = void 0;
    const frame = this.#stack.at(-1);
    if (open.target === "key") {
      if (frame === void 0)
        return;
      frame.key = open.text;
      frame.phase = "colon";
      return;
    }
    this.#valueEnded(frame);
  }
  #endScalar() {
    const token = this.#scalar;
    const slot = this.#scalarSlot;
    this.#scalar = "";
    this.#scalarSlot = void 0;
    const value = scalarValue(token);
    if (value !== void 0) {
      this.#place(slot, value);
      const path = this.#reportedPath(slot);
      if (path !== void 0)
        this.#report({ kind: "set", path, value });
    }
    this.#valueEnded(this.#stack.at(-1));
  }
  /** The value of the unterminated scalar at the end of the text, if it shows. */
  #pendingScalar() {
    const slot = this.#scalarSlot;
    const token = this.#scalar;
    if (slot === void 0 || token === "" || token.length > MAX_PENDING_SCALAR_LENGTH)
      return void 0;
    const value = pendingScalarValue(token);
    return value === void 0 ? void 0 : { slot, value };
  }
  #openContainer(container) {
    const slot = this.#valueSlot();
    const path = this.#reportedPath(slot);
    this.#place(slot, container);
    this.#stack.push({
      container,
      slot,
      path,
      reportsInside: path !== void 0 && path.length < MAX_REPORTED_DEPTH,
      size: 0,
      key: void 0,
      phase: Array.isArray(container) ? "value" : "key"
    });
    this.#pathCost += 1;
    this.#dirty = true;
    if (path !== void 0)
      this.#report({ kind: "set", path, value: Array.isArray(container) ? [] : {} });
  }
  #closeContainer() {
    const frame = this.#stack.pop();
    if (frame === void 0)
      return;
    this.#pathCost -= frame.size + 1;
    this.#dirty = true;
    if (frame.path !== void 0 && !frame.reportsInside) {
      this.#report({ kind: "set", path: frame.path, value: frame.container });
    }
    this.#valueEnded(this.#stack.at(-1));
  }
  /** A value in `frame`, or the root value when there is no frame, has ended. */
  #valueEnded(frame) {
    if (frame === void 0) {
      if (this.#root !== void 0)
        this.#done = true;
      return;
    }
    frame.phase = "comma";
  }
  /** Set the value at `slot` in the open path; nothing for a value in an invalid position. */
  #place(slot, value) {
    if (slot === void 0)
      return;
    this.#dirty = true;
    if (slot.kind === "root") {
      this.#root = value;
      return;
    }
    const frame = this.#stack.at(-1);
    if (slot.kind === "element") {
      const elements = frame.container;
      if (slot.index === elements.length) {
        frame.size++;
        this.#pathCost++;
      }
      elements[slot.index] = value;
      return;
    }
    const members = frame.container;
    if (!Object.hasOwn(members, slot.key)) {
      frame.size++;
      this.#pathCost++;
    }
    setMember(members, slot.key, value);
  }
  /** A fresh snapshot: copies of the open containers, innermost first, each holding the copy of its open child. */
  #copyOpenPath(pending) {
    if (this.#stack.length === 0)
      return pending?.slot.kind === "root" ? pending.value : this.#root;
    let child;
    let childSlot;
    for (let depth = this.#stack.length - 1; depth >= 0; depth--) {
      const frame = this.#stack[depth];
      const copy = Array.isArray(frame.container) ? frame.container.slice() : { ...frame.container };
      if (depth === this.#stack.length - 1 && pending !== void 0)
        setSlot(copy, pending.slot, pending.value);
      if (child !== void 0 && childSlot !== void 0)
        setSlot(copy, childSlot, child);
      child = copy;
      childSlot = frame.slot;
    }
    return childSlot?.kind === "root" ? child : this.#root;
  }
};
var ToolCallArgumentsStream = class {
  #text = "";
  #parser = new StreamingJsonParser();
  #snapshot = void 0;
  #arguments = {};
  /** The raw argument text received so far. */
  get text() {
    return this.#text;
  }
  /** Append a piece of argument text; returns the partial arguments, a new object whenever they changed. */
  append(delta) {
    this.#text += delta;
    this.#parser.append(delta);
    return this.#partial();
  }
  /**
   * Take the provider's complete argument text. When it continues the text so far, returns the missing piece as
   * `delta`; otherwise starts over with `text`. Either way returns the partial arguments of `text`.
   */
  replace(text2) {
    if (text2.startsWith(this.#text)) {
      const delta = text2.slice(this.#text.length);
      return { delta, arguments: delta === "" ? this.#partial() : this.append(delta) };
    }
    this.#text = "";
    this.#parser = new StreamingJsonParser();
    return { delta: void 0, arguments: this.append(text2) };
  }
  /** The final arguments: one full parse of the complete text, which reports malformed arguments. */
  finish() {
    return parseToolCallArguments(this.#text);
  }
  #partial() {
    const snapshot = this.#parser.snapshot();
    if (snapshot === this.#snapshot)
      return this.#arguments;
    this.#snapshot = snapshot;
    this.#arguments = typeof snapshot === "object" && snapshot !== null && !Array.isArray(snapshot) ? snapshot : {};
    return this.#arguments;
  }
};
var SIMPLE_ESCAPES = {
  '"': '"',
  "\\": "\\",
  "/": "/",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "	"
};
function isDelimiter(char) {
  return char === " " || char === "	" || char === "\n" || char === "\r" || char === "," || char === ":" || char === "{" || char === "}" || char === "[" || char === "]" || char === '"';
}
function isHexDigit(char) {
  return char >= "0" && char <= "9" || char >= "a" && char <= "f" || char >= "A" && char <= "F";
}
function scalarValue(token) {
  for (const [literal, value] of LITERALS)
    if (token === literal)
      return value;
  return NUMBER.test(token) ? Number(token) : void 0;
}
function pendingScalarValue(token) {
  for (const [literal, value] of LITERALS)
    if (literal.startsWith(token))
      return value;
  if (NUMBER.test(token))
    return Number(token);
  const mantissa = NUMBER_WITHOUT_EXPONENT_DIGITS.exec(token);
  return mantissa === null ? void 0 : Number(mantissa[1]);
}
function setSlot(container, slot, value) {
  if (slot.kind === "element")
    container[slot.index] = value;
  else if (slot.kind === "member")
    setMember(container, slot.key, value);
}
function setMember(members, key, value) {
  if (key === "__proto__") {
    Object.defineProperty(members, key, { value, writable: true, enumerable: true, configurable: true });
  } else {
    members[key] = value;
  }
}

// node_modules/commandcode-pi-ai/dist/utils/overflow.js
var OVERFLOW_PATTERNS = [
  /prompt (?:is )?too long/i,
  // Anthropic and z.ai token overflow
  /prompt exceeds max length/i,
  // z.ai CN endpoint token overflow
  /request_too_large/i,
  // Anthropic request byte-size overflow (HTTP 413)
  /input is too long for requested model/i,
  // Amazon Bedrock
  /exceeds the context window/i,
  // OpenAI (Completions & Responses API)
  /exceeds (?:the )?(?:model'?s )?maximum context length(?: of [\d,]+ tokens?|\s*\([\d,]+\))/i,
  // OpenAI-compatible proxies (LiteLLM)
  /context window exceeded/i,
  // LiteLLM pre-call check (ContextWindowExceededError)
  /input token count.*exceeds the maximum/i,
  // Google (Gemini)
  /maximum prompt length is \d+/i,
  // xAI (Grok)
  /reduce the length of the messages/i,
  // Groq
  /maximum context length is \d+ tokens/i,
  // OpenRouter (most backends)
  /exceeds (?:the )?maximum allowed input length of [\d,]+ tokens?/i,
  // OpenRouter/Poolside
  /input \(\d+ tokens\) is longer than the model'?s context length \(\d+ tokens\)/i,
  // Together AI
  /exceeds the limit of \d+/i,
  // GitHub Copilot
  /exceeds the available context size/i,
  // llama.cpp server
  /greater than the context length/i,
  // LM Studio
  /context window exceeds limit/i,
  // MiniMax
  /exceeded model token limit/i,
  // Kimi For Coding
  /too large for model with \d+ maximum context length/i,
  // Mistral
  /prompt has [\d,]+ tokens?, but the configured context size is [\d,]+ tokens?/i,
  // DS4 server
  /model_context_window_exceeded/i,
  // z.ai non-standard finish_reason surfaced as error text
  /prompt too long; exceeded (?:max )?context length/i,
  // Ollama explicit overflow error
  /range of input length should be/i,
  // DashScope / Qwen Token Plan
  /context[_ ]length[_ ]exceeded/i,
  // Generic fallback
  /too many tokens/i,
  // Generic fallback
  /token limit exceeded/i,
  // Generic fallback
  // HTTP 413 means request-size overflow regardless of provider or body text.
  // Match raw SDK errors and formatProviderError's prefix, not a status mentioned in the body.
  /^(?:[\w -]+ API error \(413\):|413(?:\s|:|$))/i
];
var CEREBRAS_BODYLESS_OVERFLOW_PATTERN = /^4(?:00|13)\s*(?:status code)?\s*\(no body\)/i;
var NON_OVERFLOW_PATTERNS = [
  /^(Throttling error|Service unavailable):/i,
  // AWS Bedrock non-overflow errors (human-readable prefixes from formatBedrockError)
  /rate limit/i,
  // Generic rate limiting
  /too many requests/i
  // Generic HTTP 429 style
];
function isContextOverflow(message, contextWindow) {
  if (message.stopReason === "error" && message.errorMessage) {
    const isNonOverflow = NON_OVERFLOW_PATTERNS.some((p2) => p2.test(message.errorMessage));
    if (!isNonOverflow) {
      if (OVERFLOW_PATTERNS.some((p2) => p2.test(message.errorMessage))) {
        return true;
      }
      if (message.provider === "cerebras" && CEREBRAS_BODYLESS_OVERFLOW_PATTERN.test(message.errorMessage)) {
        return true;
      }
    }
  }
  if (contextWindow && message.stopReason === "stop") {
    const inputTokens = message.usage.input + message.usage.cacheRead;
    if (inputTokens > contextWindow) {
      return true;
    }
  }
  if (contextWindow && message.stopReason === "length" && message.usage.output === 0) {
    const inputTokens = message.usage.input + message.usage.cacheRead;
    if (inputTokens >= contextWindow * 0.99) {
      return true;
    }
  }
  return false;
}

// node_modules/commandcode-pi-ai/dist/utils/estimate.js
var CHARS_PER_TOKEN = 3.5;
var ESTIMATED_IMAGE_CHARS = 4800;
function calculateContextTokens(usage) {
  return usage.totalTokens || usage.input + usage.output + usage.cacheRead + usage.cacheWrite;
}
function safeJsonStringify(value) {
  try {
    return JSON.stringify(value) ?? "undefined";
  } catch {
    return "[unserializable]";
  }
}
function estimateTextAndImageContentChars(content) {
  if (typeof content === "string")
    return content.length;
  let chars = 0;
  for (const block of content)
    chars += block.type === "text" ? block.text.length : ESTIMATED_IMAGE_CHARS;
  return chars;
}
function estimateTextTokens(text2) {
  return Math.ceil(text2.length / CHARS_PER_TOKEN);
}
function estimateTextAndImageContentTokens(content) {
  return Math.ceil(estimateTextAndImageContentChars(content) / CHARS_PER_TOKEN);
}
function estimateMessageTokens(message) {
  let chars = 0;
  if (message.role === "system") {
    return estimateTextTokens(getSystemMessageText(message)) + estimateToolsTokens(message.toolsAdded) + estimateToolsTokens(message.toolsRemoved);
  }
  if (message.role === "user")
    return estimateTextAndImageContentTokens(message.content);
  if (message.role === "toolResult")
    return estimateTextAndImageContentTokens(message.content);
  for (const block of message.content) {
    if (block.type === "text") {
      chars += block.text.length;
    } else if (block.type === "thinking") {
      chars += block.thinking.length;
    } else {
      chars += block.name.length + safeJsonStringify(block.arguments).length;
    }
  }
  return Math.ceil(chars / CHARS_PER_TOKEN);
}
function getLastAssistantUsageInfo(messages) {
  let latestPrefixTimestamp = Number.NEGATIVE_INFINITY;
  let usageInfo;
  for (let i = 0; i < messages.length; i++) {
    const message = messages[i];
    if (message.role === "assistant") {
      const assistant = message;
      const usageAppliesToPrefix = assistant.timestamp >= latestPrefixTimestamp;
      if (usageAppliesToPrefix && assistant.stopReason !== "aborted" && assistant.stopReason !== "error" && calculateContextTokens(assistant.usage) > 0) {
        usageInfo = { usage: assistant.usage, index: i };
      }
    }
    latestPrefixTimestamp = Math.max(latestPrefixTimestamp, message.timestamp);
  }
  return usageInfo;
}
function estimateContextTokens(context) {
  const messages = "messages" in context ? context.messages : context;
  const usageInfo = getLastAssistantUsageInfo(messages);
  if (usageInfo) {
    const usageTokens = calculateContextTokens(usageInfo.usage);
    let trailingTokens = 0;
    for (let i = usageInfo.index + 1; i < messages.length; i++) {
      trailingTokens += estimateMessageTokens(messages[i]);
    }
    return { tokens: usageTokens + trailingTokens, usageTokens, trailingTokens, lastUsageIndex: usageInfo.index };
  }
  let tokens = 0;
  for (const message of messages)
    tokens += estimateMessageTokens(message);
  return { tokens, usageTokens: 0, trailingTokens: tokens, lastUsageIndex: null };
}
function estimateToolsTokens(tools) {
  if (!tools || tools.length === 0)
    return 0;
  return estimateTextTokens(safeJsonStringify(tools));
}

// src/adapter.ts
import {
  LlmError as LlmError4,
  attributionHeaders as attributionHeaders3,
  contentHasImage as contentHasImage2,
  resolveRetryPolicy as resolveRetryPolicy2,
  LlmAdapter,
  ReasoningEffortId
} from "@deepseek-ai/dsh-llm";
import { deadline, idleWatchdog, timeoutOf } from "@deepseek-ai/dsh-timeout";

// src/config.ts
import z from "@deepseek-ai/schemastery";
import { RetryPolicySchema, resolveRetryPolicy } from "@deepseek-ai/dsh-llm";
import { MAX_TIMER_DELAY_MS } from "@deepseek-ai/dsh-timeout";
var DEFAULT_API_KEY_ENV = DEFAULT_ACCOUNT_REF;
var DEFAULT_REFRESH_MINUTES = 60;
var DEFAULT_STREAM_IDLE_TIMEOUT_MS = 3e5;
var DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS = 6e4;
var DEFAULT_REQUEST_TIMEOUT_MS = 30 * 6e4;
var fields = {
  enabled: z.boolean().default(true),
  // Dedicated Free route is explicit opt-in (off by default, matching dsh-opencode-go).
  freeEnabled: z.boolean().default(false),
  // The console page is opt-in: a plugin install must not grow the sidebar.
  sidebarEntry: z.boolean().default(false),
  // Enforce Zero Data Retention (`x-cmd-zdr: 1` header) on Provider API requests.
  zdrEnabled: z.boolean().default(false),
  usageDisplay: z.union(USAGE_DISPLAY_MODES.map((mode) => z.const(mode))).default(DEFAULT_USAGE_DISPLAY),
  showSidebarQuota: z.boolean().default(false),
  showModelMultiplier: z.boolean().default(DEFAULT_SHOW_MODEL_MULTIPLIER),
  usagePillStyle: z.union([...USAGE_PILL_STYLES, LEGACY_USAGE_PILL_STYLE].map((style) => z.const(style))).default(DEFAULT_USAGE_PILL_STYLE),
  usagePillBorder: z.boolean().default(DEFAULT_USAGE_PILL_BORDER),
  appearanceTheme: z.union(CC_THEMES.map((theme) => z.const(theme))).default(DEFAULT_CC_THEME),
  plan: z.union(CC_PLANS.map((plan) => z.const(plan))).default(DEFAULT_CC_PLAN),
  modelVisibility: z.dict(z.boolean().required()).default({}),
  apiKeyEnv: z.string().role("credential-ref").pattern(ACCOUNT_REF_PATTERN).default(DEFAULT_API_KEY_ENV),
  accounts: z.union([z.const(null), z.array(z.object({
    id: z.string().required(),
    name: z.string().required(),
    apiKeyEnv: z.string().role("credential-ref").pattern(ACCOUNT_REF_PATTERN).required(),
    plan: z.union(CC_PLANS.map((plan) => z.const(plan)))
  })).max(MAX_ACCOUNTS)]).default(null),
  autoSwitch: z.boolean().default(false),
  baseURL: z.string().default(DEFAULT_BASE_URL),
  freeBaseURL: z.string().default(DEFAULT_FREE_BASE_URL),
  usageEndpointURL: z.string().default(""),
  proxyURL: z.string().default(""),
  refreshMinutes: z.number().step(1).min(1).max(7 * 24 * 60).default(DEFAULT_REFRESH_MINUTES),
  streamIdleTimeoutMs: z.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS).default(DEFAULT_STREAM_IDLE_TIMEOUT_MS),
  requestPreparationTimeoutMs: z.number().step(1).min(1).max(MAX_TIMER_DELAY_MS).default(DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS),
  requestTimeoutMs: z.number().step(1).min(1).max(MAX_TIMER_DELAY_MS).default(DEFAULT_REQUEST_TIMEOUT_MS),
  retryPolicy: RetryPolicySchema.default(defaultCcRetryPolicy()),
  maxImages: z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER),
  maxRequestImageBytes: z.number().step(1).min(1).default(DEFAULT_MAX_REQUEST_IMAGE_BYTES),
  requestImagePixelBudget: z.number().step(1).min(1).default(DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET),
  requestImageMaxBytes: z.number().step(1).min(1).default(DEFAULT_REQUEST_IMAGE_MAX_BYTES),
  modelLimits: z.dict(z.union([z.const(null), z.object({
    contextWindow: z.union([z.const(null), z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER)]),
    maxTokens: z.union([z.const(null), z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER)]),
    thinkingBudgets: z.union([z.const(null), z.array(z.number().step(1).min(1).max(MAX_THINKING_BUDGET_TOKENS).required()).max(16)])
  })])).default({})
};
var PlainConfig = z.object(fields);
var DEFAULT_CONFIG = PlainConfig();
var Config = z.object(Object.fromEntries(
  Object.entries(fields).map(([key, schema]) => [key, schema.volatile()])
));
function readConfig(config) {
  const value = Object.fromEntries(Object.keys(fields).map((key) => [key, config[key].get()]));
  const pill = value.usagePillStyle === LEGACY_USAGE_PILL_STYLE ? resolveUsagePillAppearance(value.usagePillStyle, value.usagePillBorder, false) : { style: value.usagePillStyle, border: value.usagePillBorder };
  return {
    ...value,
    usagePillStyle: pill.style,
    usagePillBorder: pill.border
  };
}
function diagnosticBaseURL(raw) {
  try {
    const url = new URL(raw);
    url.username = "";
    url.password = "";
    url.search = "";
    url.hash = "";
    return url.href;
  } catch {
    return raw.includes("@") ? "[redacted URL]" : raw;
  }
}
function assertBaseURL(raw, field = "baseURL") {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`llm-commandcode: ${field} "${diagnosticBaseURL(raw)}" is not a valid URL`);
  }
  if (url.username || url.password) {
    throw new Error(`llm-commandcode: ${field} must not embed credentials; remove the user:password@ part`);
  }
  const display = diagnosticBaseURL(raw);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`llm-commandcode: ${field} "${display}" must be http or https`);
  }
  if (url.search.length > 0 || url.hash.length > 0) {
    throw new Error(`llm-commandcode: ${field} "${display}" must not carry a query or fragment`);
  }
  return url.toString().replace(/\/+$/, "");
}
function assertOptionalUsageEndpointURL(raw) {
  const trimmed = raw?.trim() ?? "";
  if (!trimmed) return "";
  return assertBaseURL(trimmed, "usageEndpointURL");
}
function assertApiKeyEnv(raw) {
  if (!ACCOUNT_REF_PATTERN.test(raw)) {
    throw new Error(`llm-commandcode: apiKeyEnv "${raw}" must be an environment variable name ([A-Za-z_][A-Za-z0-9_]*)`);
  }
}
function validateCcConfig(value) {
  assertBaseURL(value.baseURL);
  assertBaseURL(value.freeBaseURL, "freeBaseURL");
  assertOptionalUsageEndpointURL(value.usageEndpointURL);
  assertProxyURL(value.proxyURL);
  assertApiKeyEnv(value.apiKeyEnv);
  assertAccounts(value.accounts, value.apiKeyEnv);
  if (value.retryPolicy !== void 0) {
    resolveRetryPolicy(value.retryPolicy, "llm-commandcode.retryPolicy");
  }
}
function installHostSettings(ctx) {
  ctx.inject(["settings"], (settingsCtx) => {
    settingsCtx.effect(() => settingsCtx.settings.configure({ auto: false }, ctx.fiber));
    let migrating = false;
    const migrateSavedProfile = () => {
      if (migrating || !settingsCtx.settings.writable) return;
      const row = settingsCtx.settings.describe().find((entry) => entry.ns === PROFILE_ENTRY_ID);
      const user = row?.user;
      if (!user) return;
      const ops = [];
      if (user.usagePillStyle === LEGACY_USAGE_PILL_STYLE) {
        const pill = resolveUsagePillAppearance(user.usagePillStyle, user.usagePillBorder, Object.hasOwn(user, "usagePillBorder"));
        ops.push({ op: "set", path: ["usagePillStyle"], value: pill.style });
        if (!Object.hasOwn(user, "usagePillBorder")) {
          ops.push({ op: "set", path: ["usagePillBorder"], value: pill.border });
        }
      }
      if (!ops.length) return;
      migrating = true;
      void settingsCtx.settings.mutate(PROFILE_ENTRY_ID, ops, row.revision).catch(() => {
        ctx.logger.warn("llm-commandcode: could not save migrated profile settings");
      }).finally(() => {
        migrating = false;
      });
    };
    settingsCtx.on("settings/document-updated", (ns) => {
      if (ns === PROFILE_ENTRY_ID) migrateSavedProfile();
    });
    migrateSavedProfile();
  });
  ctx.on("internal/config", function(_raw, next) {
    const value = next();
    if (this !== ctx.fiber) return value;
    const raw = value;
    if (typeof raw.apiKeyEnv === "string") assertApiKeyEnv(raw.apiKeyEnv);
    validateCcConfig(PlainConfig(value));
    let migrated = value;
    if (raw.usagePillStyle === LEGACY_USAGE_PILL_STYLE) {
      const pill = resolveUsagePillAppearance(raw.usagePillStyle, raw.usagePillBorder, Object.hasOwn(raw, "usagePillBorder"));
      migrated = { ...migrated, usagePillStyle: pill.style, usagePillBorder: pill.border };
    }
    return migrated;
  });
}

// src/conversion.ts
import {
  LlmError,
  requiredImageOffload,
  projectOffloadedImages,
  IMAGE_OFFLOAD_REQUIRED_CODE,
  contentHasImage,
  offloadedImageText,
  requestImageHandleText,
  CONTEXT_WINDOW_EXCEEDED_CODE,
  EMPTY_RESPONSE_CODE,
  isContextWindowExceededError as isContextWindowExceededError2,
  isQuotaExceededError as isQuotaExceededError2,
  QUOTA_EXCEEDED_CODE
} from "@deepseek-ai/dsh-llm";
import {
  requestImageDimensions
} from "@deepseek-ai/dsh-attachment";
import { brandString } from "@deepseek-ai/dsh-brand";

// src/transport.ts
import { ProxyAgent, Socks5ProxyAgent, buildConnector } from "undici";
import { setTimeout as delay } from "node:timers/promises";
import { Readable, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGunzip } from "node:zlib";
import { isContextWindowExceededError, isQuotaExceededError } from "@deepseek-ai/dsh-llm";

// src/free-policy.ts
function classifyFreeGatewayError(status, body) {
  let error = {};
  try {
    const parsed = JSON.parse(body);
    error = parsed?.error && typeof parsed.error === "object" ? parsed.error : parsed ?? {};
  } catch {
  }
  const types = [error.type, error.code].filter((value) => typeof value === "string").map((value) => value.replace(/[^a-z0-9]/gi, "").toLowerCase());
  if (types.includes("freeusagelimiterror")) return "FREE_QUOTA";
  if (types.some((type) => [
    "creditserror",
    "monthlylimiterror",
    "userlimiterror",
    "upgraderequired",
    "insufficientquota",
    "quotaexceeded",
    "autherror",
    "authenticationerror",
    "unauthorized",
    "invalidapikey",
    "invalidkey",
    "modelregionunavailable",
    "contentpolicyrefused",
    "upstreamrefused",
    "cmdzdrnoproviders",
    "unsupportedmodel",
    "modelnotfound",
    "unknownmodel"
  ].includes(type))) {
    return void 0;
  }
  const message = typeof error.message === "string" ? error.message : body;
  if (status === 429) {
    return /(?:free|daily|1000|1,000)\s*(?:request|usage|tier)?\s*(?:limit|cap|quota)/i.test(message) ? "FREE_QUOTA" : "FREE_RATE_LIMIT";
  }
  if (status === 403) {
    if (/(?:invalid|incorrect|expired)[ _-]?(?:api[ _-]?)?key|invalid credential/i.test(message)) return void 0;
    if (/upgrade|credits/i.test(message)) return void 0;
    return "FREE_ACCESS_DENIED";
  }
  return void 0;
}
function retryAfterDeadline(value, now = Date.now(), serverDate) {
  if (value === null) return void 0;
  const raw = value.trim();
  let delay2;
  if (/^\d+$/.test(raw)) delay2 = Number(raw) * 1e3;
  else {
    if (!/^(?:[A-Za-z]{3},|[A-Za-z]+,|[A-Za-z]{3} [A-Za-z]{3} )/.test(raw)) return void 0;
    const date = Date.parse(raw);
    const server = serverDate ? Date.parse(serverDate) : NaN;
    delay2 = Math.max(0, date - (Number.isFinite(server) ? server : now));
  }
  const until = now + delay2;
  return Number.isSafeInteger(until) && until >= now && until <= 864e13 ? until : void 0;
}

// src/transport.ts
function waitWithSignal(work, signal) {
  if (signal?.aborted) return Promise.reject(signal.reason);
  return new Promise((resolve3, reject) => {
    const cleanup = () => {
      signal?.removeEventListener("abort", abort);
    };
    const abort = () => {
      cleanup();
      reject(signal.reason);
    };
    signal?.addEventListener("abort", abort, { once: true });
    Promise.resolve().then(() => {
      signal?.throwIfAborted();
      return work();
    }).then((value) => {
      cleanup();
      resolve3(value);
    }, (error) => {
      cleanup();
      reject(error);
    });
  });
}
function bareHostConnector(connector) {
  const bare = (host) => host.replace(/^\[|\]$/g, "");
  return (options, callback) => connector({ ...options, hostname: bare(options.hostname), host: options.host && bare(options.host) }, callback);
}
var socksProxyConnector = bareHostConnector(buildConnector({ timeout: 1e4 }));
var ProxyTransport = class {
  current;
  retired = /* @__PURE__ */ new Set();
  disposed = false;
  forProxy(raw) {
    const address = assertProxyURL(raw);
    if (!address) {
      this.retire();
      return void 0;
    }
    return (input, init) => {
      if (this.disposed) return Promise.reject(new Error("Command Code proxy transport is disposed"));
      if (this.current?.address !== address) {
        const url = new URL(address);
        const dispatcher = url.protocol === "socks5:" ? new Socks5ProxyAgent(url, { connect: socksProxyConnector }) : new ProxyAgent(address);
        this.retire();
        this.current = { address, dispatcher };
      }
      const options = { ...init, dispatcher: this.current.dispatcher };
      return globalThis.fetch(input, options);
    };
  }
  retire() {
    if (!this.current) return;
    const { dispatcher } = this.current;
    this.current = void 0;
    this.retired.add(dispatcher);
    void dispatcher.close().catch(() => dispatcher.destroy()).catch(() => {
    }).finally(() => {
      this.retired.delete(dispatcher);
    });
  }
  async dispose() {
    this.disposed = true;
    const dispatchers = [...this.retired, ...this.current ? [this.current.dispatcher] : []];
    this.current = void 0;
    this.retired.clear();
    await Promise.all(dispatchers.map((dispatcher) => dispatcher.destroy().catch(() => {
    })));
  }
};
var RETRYABLE_CODES = /* @__PURE__ */ new Set(["ECONNRESET", "EPIPE", "UND_ERR_SOCKET", "EAI_AGAIN"]);
function errorCauses(error) {
  const causes = [];
  for (let depth = 0; depth < 5 && error !== null && typeof error === "object"; depth += 1) {
    causes.push(error);
    error = "cause" in error ? error.cause : void 0;
  }
  return causes;
}
function retryableTransportFailure(error) {
  if (error instanceof SyntaxError || error instanceof RangeError) return false;
  for (const cause of errorCauses(error)) {
    if (cause instanceof Error && (cause.name === "TimeoutError" || cause.name === "AbortError")) return false;
    if ("code" in cause && typeof cause.code === "string") return RETRYABLE_CODES.has(cause.code);
  }
  return false;
}
function transportFailure(error) {
  const causes = errorCauses(error);
  if (causes.some((cause) => cause instanceof Error && (cause.name === "TimeoutError" || cause.name === "AbortError"))) {
    return "request timed out or was aborted";
  }
  for (const cause of causes) {
    if ("code" in cause && typeof cause.code === "string" && /^[A-Z][A-Z0-9_]+$/.test(cause.code)) {
      return `network error (${cause.code})`;
    }
  }
  return "network request failed";
}
function diagnosticURL(raw) {
  const url = new URL(raw);
  url.username = "";
  url.password = "";
  url.search = "";
  url.hash = "";
  return url.href;
}
async function fetchJsonResponse(url, init, maxBytes, encoding = "identity", fetcher = globalThis.fetch, readError) {
  if ((init.method ?? "GET").toUpperCase() !== "GET") throw new TypeError("JSON requests must use GET");
  const headers = new Headers(init.headers);
  headers.set("accept-encoding", encoding);
  const options = { ...init, method: "GET", headers };
  const signal = init.signal ?? void 0;
  for (let attempt = 0; ; attempt += 1) {
    signal?.throwIfAborted();
    try {
      const response = await waitWithSignal(async () => {
        const res = await fetcher(url, options);
        if (signal?.aborted) {
          cancelResponse(res, signal.reason);
          signal.throwIfAborted();
        }
        return res;
      }, signal);
      if (!response.ok) {
        if (readError) {
          let body2;
          try {
            body2 = await waitWithSignal(() => readError(response), signal);
          } catch {
            signal?.throwIfAborted();
          } finally {
            cancelResponse(response);
          }
          signal?.throwIfAborted();
          return { response, body: body2 };
        }
        cancelResponse(response);
        signal?.throwIfAborted();
        return { response, body: void 0 };
      }
      const body = await readJsonResponse(response, maxBytes, { gzip: encoding === "gzip", signal });
      signal?.throwIfAborted();
      return { response, body };
    } catch (error) {
      signal?.throwIfAborted();
      if (attempt > 0 || !retryableTransportFailure(error)) throw error;
      await delay(150, void 0, { signal });
    }
  }
}
function cancelResponse(response, reason) {
  void response.body?.cancel(reason).catch(() => {
  });
}
async function readBoundedBody(response, maxBytes, signal) {
  if (signal?.aborted) {
    cancelResponse(response, signal.reason);
    signal.throwIfAborted();
  }
  if (response.body === null) return Buffer.alloc(0);
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await waitWithSignal(() => reader.read(), signal);
      signal?.throwIfAborted();
      if (done) return Buffer.concat(chunks, size);
      if (value.byteLength > maxBytes - size) {
        throw new RangeError(`Response body exceeds ${maxBytes} byte limit`);
      }
      size += value.byteLength;
      chunks.push(value);
    }
  } catch (error) {
    void reader.cancel(error).catch(() => {
    });
    throw error;
  } finally {
    reader.releaseLock();
  }
}
async function readGzipBody(bytes, maxBytes, signal) {
  const chunks = [];
  let size = 0;
  await pipeline(Readable.from([bytes]), createGunzip(), new Writable({
    write(chunk, _encoding, done) {
      if (chunk.length > maxBytes - size) {
        done(new RangeError(`Response body exceeds ${maxBytes} byte limit`));
        return;
      }
      size += chunk.length;
      chunks.push(chunk);
      done();
    }
  }), { signal: signal ?? void 0 });
  return Buffer.concat(chunks, size);
}
async function readJsonResponse(response, maxBytes, options = {}) {
  const signal = options.signal ?? void 0;
  let bytes = await readBoundedBody(response, maxBytes, signal);
  if (options.gzip && bytes[0] === 31 && bytes[1] === 139) {
    try {
      bytes = await readGzipBody(bytes, maxBytes, signal);
    } catch (error) {
      options.signal?.throwIfAborted();
      if (error instanceof RangeError) throw error;
      throw new SyntaxError("Response is not valid gzip", { cause: error });
    }
  }
  const body = await (() => {
    signal?.throwIfAborted();
    try {
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (error) {
      throw new SyntaxError("Response is not valid JSON", { cause: error });
    }
  })();
  signal?.throwIfAborted();
  return body;
}
function classifyGatewayError(status, body, fallback, budget = {}) {
  let error;
  let modelOnly = false;
  try {
    const parsed = JSON.parse(body);
    error = parsed?.error && typeof parsed.error === "object" ? parsed.error : parsed;
    modelOnly = parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) && typeof parsed.model === "string" && Object.keys(parsed).length === 1;
  } catch {
  }
  const types = [error?.type, error?.code].filter((value) => typeof value === "string").map((value) => value.replace(/[^a-z0-9]/gi, "").toLowerCase());
  if (types.some((type) => ["unsupportedmodel", "modelerror", "modelnotfound", "unknownmodel"].includes(type))) return "UNKNOWN_MODEL";
  if (types.some((type) => [
    "creditserror",
    "monthlylimiterror",
    "userlimiterror",
    "upgraderequired",
    "freeusagelimiterror",
    "insufficientquota",
    "insufficientcredits",
    "quotaexceeded"
  ].includes(type))) return "QUOTA";
  if (types.some((type) => ["autherror", "authenticationerror", "unauthorized", "invalidapikey", "invalidkey"].includes(type))) {
    return "INVALID_CREDENTIAL";
  }
  if (types.some((type) => [
    "modelregionunavailable",
    "contentpolicyrefused",
    "upstreamrefused",
    "regionerror",
    "datapolicyerror",
    "permissionerror",
    "permissiondenied"
  ].includes(type))) return "PERMISSION_DENIED";
  if (types.some((type) => ["ratelimiterror", "ratelimitexceeded"].includes(type))) return "RATE_LIMIT";
  if (types.some((type) => ["cmdzdrnoproviders", "requesttoolarge"].includes(type))) return "INVALID_REQUEST";
  if (types.some((type) => ["overloadederror", "modeltemporarilyunavailable", "upstreamunavailable", "apierror", "servererror"].includes(type))) {
    return "SERVER";
  }
  const message = typeof error?.message === "string" ? error.message : body;
  if ([401, 402, 403, 429].includes(status) && isQuotaExceededError(message)) return "QUOTA";
  if ([401, 402, 403].includes(status) && /(?:invalid|incorrect|expired)[ _-]?(?:api[ _-]?)?key|invalid credential|invalid 'authorization'/i.test(message)) {
    return "INVALID_CREDENTIAL";
  }
  if (status === 401) return "AUTH";
  if (status === 402 || status === 403) return "PERMISSION_DENIED";
  if (status === 404) return "UNKNOWN_MODEL";
  if (status === 429) return "RATE_LIMIT";
  if (status === 408 || status === 504) return "TIMEOUT";
  if (status >= 500) return "SERVER";
  if (status === 400 || status === 413 || status === 422) {
    if (isContextWindowExceededError([error?.type, error?.code, message].join(" "))) return "CONTEXT_WINDOW_EXCEEDED";
    const { contextWindow, estimatedContextTokens, maxTokens = 0 } = budget;
    if (status === 400 && modelOnly && contextWindow !== void 0 && Number.isFinite(contextWindow) && contextWindow > 0 && estimatedContextTokens !== void 0 && Number.isFinite(estimatedContextTokens) && estimatedContextTokens >= 0 && Number.isFinite(maxTokens) && maxTokens >= 0 && estimatedContextTokens + maxTokens >= contextWindow * 0.8) return "CONTEXT_WINDOW_EXCEEDED";
    return fallback === "CONTEXT_WINDOW_EXCEEDED" ? fallback : "INVALID_REQUEST";
  }
  return fallback;
}
var MAX_BODY_BYTES = 16 * 1024;
var BODY_READ_TIMEOUT_MS = 1e3;
async function previewBody(response, callerSignal) {
  const chunks = [];
  let bytes = 0;
  let truncated = false;
  let readFailed = false;
  let reader;
  const signal = callerSignal ? AbortSignal.any([callerSignal, AbortSignal.timeout(BODY_READ_TIMEOUT_MS)]) : AbortSignal.timeout(BODY_READ_TIMEOUT_MS);
  const abort = Promise.withResolvers();
  const onAbort = () => {
    abort.reject(signal.reason);
  };
  try {
    signal.throwIfAborted();
    reader = response.clone().body?.getReader();
    if (reader) {
      signal.addEventListener("abort", onAbort, { once: true });
      while (true) {
        const part = await Promise.race([reader.read(), abort.promise]);
        if (part.done) break;
        const remaining = MAX_BODY_BYTES - bytes;
        chunks.push(part.value.slice(0, remaining));
        bytes += Math.min(part.value.byteLength, remaining);
        if (part.value.byteLength > remaining) {
          truncated = true;
          break;
        }
      }
    }
  } catch {
    readFailed = true;
  } finally {
    signal.removeEventListener("abort", onAbort);
    if (reader) void reader.cancel().catch(() => {
    });
  }
  return {
    text: Buffer.concat(chunks, bytes).toString("utf8"),
    bytes,
    truncated,
    ...readFailed ? { readFailed: true } : {}
  };
}
var GatewayDiagnostics = class {
  constructor(options) {
    this.options = options;
    this.secrets = [options.apiKey];
    if (options.proxyURL) {
      const url = new URL(options.proxyURL);
      for (const value of [url.username, url.password]) {
        if (value) this.secrets.push(value, decodeURIComponent(value));
      }
      if (url.username || url.password) {
        this.secrets.push(Buffer.from(`${decodeURIComponent(url.username)}:${decodeURIComponent(url.password)}`).toString("base64"));
      }
    }
    this.secrets = [...new Set(this.secrets.flatMap((secret) => [secret, JSON.stringify(secret).slice(1, -1)]))].sort((a, b) => b.length - a.length);
  }
  retryAt;
  transportFailed = false;
  evidence;
  code;
  secrets;
  redact(text2, truncated = false) {
    for (const secret of this.secrets) {
      if (!secret) continue;
      text2 = text2.replaceAll(secret, "[REDACTED]");
      if (truncated) for (let length = Math.min(secret.length - 1, text2.length); length > 0; length--) {
        if (text2.endsWith(secret.slice(0, length))) {
          text2 = text2.slice(0, -length) + "[REDACTED]";
          break;
        }
      }
    }
    return text2;
  }
  fetch = async (input, init) => {
    let response;
    try {
      response = await (this.options.fetch ?? globalThis.fetch)(input, init);
    } catch (error) {
      this.transportFailed = true;
      throw error;
    }
    if (!response.ok) {
      this.retryAt = retryAfterDeadline(response.headers.get("retry-after"), Date.now(), response.headers.get("date"));
      const signal = init?.signal ?? (input instanceof Request ? input.signal : void 0);
      const preview = previewBody(response, signal);
      this.code = preview.then((body) => (this.options.free ? classifyFreeGatewayError(response.status, body.text) : void 0) ?? classifyGatewayError(response.status, body.text, "PI_AI_ERROR", this.options));
      this.evidence = preview.then((body) => ({
        status: response.status,
        body: { ...body, text: this.redact(body.text, body.truncated || body.readFailed) }
      }));
    }
    return response;
  };
  async failureCode(fallback) {
    if (this.options.free && this.transportFailed) return "NETWORK";
    const code = await this.code;
    return code === void 0 || code === "PI_AI_ERROR" || code === "INVALID_REQUEST" && fallback === "CONTEXT_WINDOW_EXCEEDED" ? fallback : code;
  }
  retryDeadline() {
    return this.retryAt;
  }
  async failureMessage(original) {
    let message = this.redact(original);
    const evidence = await this.evidence;
    if (!evidence) return `${this.options.provider}/${this.options.model}: ${message}`;
    const { status, body } = evidence;
    if (body.bytes > 0 && message.includes("status code (no body)")) message = `${status} ${body.text.slice(0, 1024)}`;
    const presence = body.bytes > 0 ? "nonempty" : body.readFailed ? "unavailable" : "empty";
    message += ` [HTTP ${status}; response body: ${presence}${body.truncated ? ", truncated" : ""}${body.readFailed ? ", incomplete read" : ""}]`;
    if (status === 413) {
      message += " [Command Code Provider API caps request bodies at 32 MiB. Reduce attached image bytes, drop earlier images, or run /compact.]";
    } else if (status === 422 && /cmd_zdr_no_providers/i.test(body.text)) {
      message += " [Zero Data Retention (x-cmd-zdr: 1) is enabled, but this model has no ZDR-capable upstream. Disable ZDR in Command Code settings or pick a ZDR-supported model.]";
    } else if ([400, 422].includes(status)) {
      const { maxTokens, contextWindow } = this.options;
      const allowance = typeof maxTokens === "number" ? `max_tokens=${maxTokens}` : "output allowance unavailable";
      const window = typeof contextWindow === "number" ? `; context window=${contextWindow}` : "";
      message += ` [${allowance}${window}. For context capacity failures, compact the conversation (/compact) or lower this model's Max output in Command Code settings, then retry.]`;
    }
    return `${this.options.provider}/${this.options.model}: ${message}`;
  }
};
var MAX_ERROR_BYTES = 16 * 1024;
var ERROR_READ_TIMEOUT_MS = 1e3;
var MAX_REASON_CHARS = 256;
function errorMessage(value) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const error = value;
  for (const field of ["message", "detail", "reason", "error_description"]) {
    if (typeof error[field] === "string" && error[field].trim()) return error[field];
  }
  return errorMessage(error.data) ?? (typeof error.type === "string" ? error.type : typeof error.code === "string" ? error.code : void 0);
}
function redact(text2, options, incomplete) {
  const secrets = [options.apiKey];
  for (const endpoint of [options.baseURL, options.proxyURL]) {
    if (!endpoint) continue;
    try {
      const url = new URL(endpoint);
      for (const credential of [url.username, url.password]) {
        if (credential) secrets.push(credential, decodeURIComponent(credential));
      }
      if (url.username || url.password) {
        secrets.push(Buffer.from(`${decodeURIComponent(url.username)}:${decodeURIComponent(url.password)}`).toString("base64"));
      }
    } catch {
    }
  }
  const variants = [...new Set(secrets.filter(Boolean).flatMap((secret) => [secret, JSON.stringify(secret).slice(1, -1), encodeURIComponent(secret)]))].sort((left, right) => right.length - left.length);
  for (const secret of variants) {
    text2 = text2.replaceAll(secret, "[REDACTED]");
    if (incomplete) for (let length = Math.min(secret.length - 1, text2.length); length > 0; length--) {
      if (text2.endsWith(secret.slice(0, length))) {
        text2 = text2.slice(0, -length) + "[REDACTED]";
        break;
      }
    }
  }
  return text2.replace(/\b(Bearer|Basic)\s+[\w.~+/=-]+/gi, "$1 [REDACTED]").replace(
    /\b(authorization|proxy-authorization|cookie|set-cookie)\b(["']?\s*:\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\r\n]+)/gi,
    "$1$2[REDACTED]"
  ).replace(
    /\b(api[_ -]?key|access[_ -]?token|refresh[_ -]?token|client[_ -]?secret|token|password|secret|authorization|cookie)\b(["']?\s*[:=]\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s,;<>]+)/gi,
    "$1$2[REDACTED]"
  ).replace(/https?:\/\/[^\s<>"']+/gi, (raw) => {
    try {
      const url = new URL(raw);
      url.username = "";
      url.password = "";
      url.search = "";
      url.hash = "";
      return url.href;
    } catch {
      return "[REDACTED URL]";
    }
  });
}
async function readUsageError(response, options) {
  const reader = response.body?.getReader();
  if (!reader) return void 0;
  const signal = AbortSignal.any([options.signal, AbortSignal.timeout(ERROR_READ_TIMEOUT_MS)]);
  const abort = Promise.withResolvers();
  const onAbort = () => {
    abort.reject(signal.reason);
  };
  const chunks = [];
  let bytes = 0;
  let incomplete = false;
  try {
    signal.throwIfAborted();
    signal.addEventListener("abort", onAbort, { once: true });
    while (true) {
      const part = await Promise.race([reader.read(), abort.promise]);
      if (part.done) break;
      const remaining = MAX_ERROR_BYTES - bytes;
      chunks.push(part.value.slice(0, remaining));
      bytes += Math.min(part.value.byteLength, remaining);
      if (bytes === MAX_ERROR_BYTES) {
        incomplete = true;
        break;
      }
    }
  } catch {
    incomplete = true;
  } finally {
    signal.removeEventListener("abort", onAbort);
    void reader.cancel().catch(() => {
    });
    reader.releaseLock();
  }
  let text2 = Buffer.concat(chunks, bytes).toString("utf8").replace(/\uFFFD$/, "");
  try {
    const body = JSON.parse(text2);
    text2 = errorMessage(body && typeof body === "object" && "error" in body ? body.error : void 0) ?? errorMessage(body) ?? "";
  } catch {
    if (/^\s*[\[{]/.test(text2)) return void 0;
  }
  text2 = redact(text2, options, incomplete).replace(/<!--[\s\S]*?(?:-->|$)|<(script|style)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi, " ").replace(/<[^>]*>/g, " ").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim();
  return text2 ? text2.slice(0, MAX_REASON_CHARS) + (text2.length > MAX_REASON_CHARS || incomplete ? "\u2026" : "") : void 0;
}

// src/conversion.ts
import { createHash } from "node:crypto";
function parseArguments(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
  }
  return {};
}
function emptyPiUsage() {
  return {
    input: 0,
    output: 0,
    cacheRead: 0,
    cacheWrite: 0,
    totalTokens: 0,
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
  };
}
function contextFingerprint(value) {
  const serialized = JSON.stringify(value, (_key, item) => item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]])) : item);
  return createHash("sha256").update(serialized).digest("hex");
}
function usageContextSeed(context, provider, model) {
  return contextFingerprint([provider, model, context.systemPrompt ?? "", context.tools ?? []]);
}
function appendUsageContext(prefix, message) {
  if (message.role === "assistant") return contextFingerprint([prefix, {
    role: message.role,
    api: message.api,
    provider: message.provider,
    model: message.model,
    content: message.content,
    responseId: message.responseId,
    providerThinkingLevel: message.providerThinkingLevel
  }]);
  const { timestamp: _timestamp, ...content } = message;
  return contextFingerprint([prefix, content]);
}
var usageKeys = /* @__PURE__ */ new WeakMap();
function piContextUsageKey(context, provider, model) {
  const cached = usageKeys.get(context);
  if (cached && cached.provider === provider && cached.model === model) return cached.key;
  const key = context.messages.reduce(appendUsageContext, usageContextSeed(context, provider, model));
  usageKeys.set(context, { provider, model, key });
  return key;
}
function toPiReplayState(message, requestedModel = message.model, requestedProvider = message.provider, usageContext) {
  const responseModel = message.api === "anthropic-messages" && message.model !== requestedModel ? message.model : message.responseModel;
  const { input, output, cacheRead, cacheWrite, totalTokens } = message.usage;
  const response = {
    kind: "pi-ai",
    version: 2,
    api: message.api,
    provider: requestedProvider,
    ...requestedProvider === message.provider ? {} : { sdkProvider: message.provider },
    model: requestedModel,
    ...responseModel === void 0 ? {} : { responseModel },
    ...message.responseId === void 0 ? {} : { responseId: message.responseId },
    ...message.providerThinkingLevel === void 0 ? {} : { providerThinkingLevel: message.providerThinkingLevel },
    stopReason: message.stopReason
  };
  if (hasUsage(message.usage)) {
    response.usage = { input, output, cacheRead, cacheWrite, totalTokens };
    if (usageContext !== void 0) response.usageContext = appendUsageContext(usageContext, { ...message, model: requestedModel });
  }
  return {
    response,
    blocks: message.content.map((block) => {
      switch (block.type) {
        case "text":
          return {
            type: "text",
            ...block.textSignature === void 0 ? {} : { textSignature: block.textSignature }
          };
        case "thinking":
          return {
            type: "reasoning",
            ...block.thinkingSignature === void 0 ? {} : { thinkingSignature: block.thinkingSignature },
            ...block.redacted === void 0 ? {} : { redacted: block.redacted }
          };
        case "toolCall":
          return {
            type: "tool-call",
            ...block.thoughtSignature === void 0 ? {} : { thoughtSignature: block.thoughtSignature }
          };
      }
    })
  };
}
function invalidReplay(message) {
  throw new LlmError(`invalid pi-ai replay state: ${message}`, "INVALID_REPLAY_STATE");
}
function readReplayState(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return invalidReplay("expected a replay envelope");
  const envelope = value;
  const rawResponse = envelope["response"];
  if (typeof rawResponse !== "object" || rawResponse === null || Array.isArray(rawResponse)) return invalidReplay("expected a response object");
  const response = rawResponse;
  if (response["kind"] !== "pi-ai") return invalidReplay("unknown state kind");
  if (response["version"] !== 2) return invalidReplay(`unsupported version ${String(response["version"])}`);
  for (const key of ["api", "provider", "model"]) {
    if (typeof response[key] !== "string" || response[key].length === 0) return invalidReplay(`${key} must be a non-empty string`);
  }
  if (response["sdkProvider"] !== void 0 && (typeof response["sdkProvider"] !== "string" || response["sdkProvider"].length === 0)) {
    return invalidReplay("sdkProvider must be a non-empty string");
  }
  if (!["stop", "length", "toolUse", "error", "aborted"].includes(String(response["stopReason"]))) {
    return invalidReplay("unknown stopReason");
  }
  if (response["responseModel"] !== void 0 && typeof response["responseModel"] !== "string") return invalidReplay("responseModel must be a string");
  if (response["responseId"] !== void 0 && typeof response["responseId"] !== "string") return invalidReplay("responseId must be a string");
  if (response["providerThinkingLevel"] !== void 0 && typeof response["providerThinkingLevel"] !== "string") return invalidReplay("providerThinkingLevel must be a string");
  if (response["usageContext"] !== void 0 && (typeof response["usageContext"] !== "string" || !/^[a-f0-9]{64}$/.test(response["usageContext"]))) {
    return invalidReplay("usageContext must be a SHA-256 fingerprint");
  }
  if (response["usage"] !== void 0) {
    const usage = response["usage"];
    if (typeof usage !== "object" || usage === null || Array.isArray(usage)) return invalidReplay("usage must be an object");
    for (const field of ["input", "output", "cacheRead", "cacheWrite", "totalTokens"]) {
      const tokens = usage[field];
      if (typeof tokens !== "number" || !Number.isFinite(tokens) || tokens < 0) return invalidReplay(`usage ${field} must be a non-negative finite number`);
    }
  }
  const blocks = envelope["blocks"];
  if (!Array.isArray(blocks)) return invalidReplay("blocks must be an array");
  for (const [index, entry] of blocks.entries()) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) return invalidReplay(`block ${index} must be an object`);
    const block = entry;
    if (!["text", "reasoning", "tool-call"].includes(String(block["type"]))) return invalidReplay(`block ${index} has an unknown type`);
    for (const signature of ["textSignature", "thinkingSignature", "thoughtSignature"]) {
      if (block[signature] !== void 0 && typeof block[signature] !== "string") return invalidReplay(`block ${index} ${signature} must be a string`);
    }
    if (block["redacted"] !== void 0 && typeof block["redacted"] !== "boolean") return invalidReplay(`block ${index} redacted must be boolean`);
  }
  return {
    response,
    blocks
  };
}
function foreignAssistant(message) {
  const source = message.source.kind === "model" ? message.source : void 0;
  const content = [];
  for (const block of message.content) {
    switch (block.type) {
      case "text":
        content.push({ type: "text", text: block.text });
        break;
      case "reasoning":
        content.push({ type: "thinking", thinking: block.text });
        break;
      case "tool-call":
        content.push({
          type: "toolCall",
          id: block.id,
          name: block.name,
          arguments: parseArguments(block.arguments)
        });
        break;
      case "image":
        throw new LlmError("pi-ai chat history cannot represent structured assistant image output", "UNSUPPORTED_CONTENT");
      default:
        break;
    }
  }
  return {
    role: "assistant",
    content,
    api: "dsh-foreign",
    provider: source?.provider ?? "dsh-foreign",
    model: source?.model ?? "dsh-foreign",
    usage: emptyPiUsage(),
    stopReason: content.some((piece) => piece.type === "toolCall") ? "toolUse" : "stop",
    timestamp: 0
  };
}
function replayedAssistant(message, source, rawState) {
  const state = readReplayState(rawState);
  if (state.response.provider !== source.provider) return invalidReplay("provider does not match assistant source");
  if (state.response.model !== source.model) return invalidReplay("model does not match assistant source");
  if (state.blocks.length !== message.content.length) return invalidReplay("block count does not match assistant content");
  const content = message.content.map((block, index) => {
    const replay = state.blocks[index];
    if (replay === void 0 || replay.type !== block.type) return invalidReplay(`block ${index} does not match assistant content`);
    switch (block.type) {
      case "text":
        return {
          type: "text",
          text: block.text,
          ...replay.type === "text" && replay.textSignature !== void 0 ? { textSignature: replay.textSignature } : {}
        };
      case "reasoning":
        return {
          type: "thinking",
          thinking: block.text,
          ...replay.type === "reasoning" && replay.thinkingSignature !== void 0 ? { thinkingSignature: replay.thinkingSignature } : {},
          ...replay.type === "reasoning" && replay.redacted !== void 0 ? { redacted: replay.redacted } : {}
        };
      case "tool-call":
        return {
          type: "toolCall",
          id: block.id,
          name: block.name,
          arguments: parseArguments(block.arguments),
          ...replay.type === "tool-call" && replay.thoughtSignature !== void 0 ? { thoughtSignature: replay.thoughtSignature } : {}
        };
      default:
        return invalidReplay(`block ${index} has an unsupported Harness type`);
    }
  });
  return {
    role: "assistant",
    content,
    api: state.response.api,
    provider: state.response.sdkProvider ?? state.response.provider,
    model: state.response.model,
    ...state.response.responseModel === void 0 ? {} : { responseModel: state.response.responseModel },
    ...state.response.responseId === void 0 ? {} : { responseId: state.response.responseId },
    ...state.response.providerThinkingLevel === void 0 ? {} : { providerThinkingLevel: state.response.providerThinkingLevel },
    usage: { ...emptyPiUsage(), ...state.response.usage },
    stopReason: state.response.stopReason,
    timestamp: 0
  };
}
function toPiAssistant(message, onDegrade) {
  const source = message.source;
  if (source.kind !== "model" || source.replayState === void 0) return foreignAssistant(message);
  try {
    return replayedAssistant(message, source, source.replayState);
  } catch (error) {
    if (!(error instanceof LlmError) || error.code !== "INVALID_REPLAY_STATE") throw error;
    onDegrade?.(error.message);
    return foreignAssistant(message);
  }
}
function projectRequestImages(messages, policy) {
  if (policy.exact && policy.maxBytes !== void 0 || policy.maxImages !== void 0) {
    const offloadImages = requiredImageOffload(
      messages,
      { representation: "base64", maxBytes: policy.exact ? policy.maxBytes : void 0, maxImages: policy.maxImages, countQuantum: 1 },
      (block) => policy.exact ? policy.byteLength(block.attachment) : 0
    );
    if (offloadImages > 0) throw new LlmError(
      `pi-ai request images exceed the configured image count or base64 payload bound; ${offloadImages} more oldest occurrence(s) must be offloaded.`,
      IMAGE_OFFLOAD_REQUIRED_CODE,
      { offloadImages }
    );
  }
  return policy.exact ? projectOffloadedImages(messages, policy.placeholder) : messages;
}
function flattenText(message) {
  return message.content.filter((block) => block.type === "text").map((block) => block.text).join("");
}
function assertSupportedHistory(messages) {
  for (const message of messages) {
    if (message.role === "developer") throw new LlmError("Developer messages are not supported yet", "UNSUPPORTED_CONTENT");
    if (!["system", "user", "assistant", "tool"].includes(message.role)) {
      throw new LlmError(`Unsupported message role: ${message.role}`, "UNSUPPORTED_CONTENT");
    }
    if (message.content.some((block) => block.type === "tool-addition" || block.type === "tool-removal")) {
      throw new LlmError("Tool-change blocks require developer role", "UNSUPPORTED_CONTENT");
    }
    if (message.role !== "user" && message.role !== "tool" && contentHasImage(message.content)) {
      throw new LlmError(
        `pi-ai cannot represent an image in an in-history ${message.role} message`,
        "UNSUPPORTED_CONTENT"
      );
    }
  }
}
async function userContent(blocks, requestImages, resolveImageAccess) {
  const content = [];
  for (const block of blocks) {
    switch (block.type) {
      case "text":
        if (block.text.length > 0) content.push({ type: "text", text: block.text });
        break;
      case "image": {
        const version = requestImages.get(block.attachment.attachmentId);
        content.push({
          type: "text",
          text: requestImageHandleText(block.attachment, version, resolveImageAccess(block.attachment))
        });
        content.push({
          type: "image",
          data: Buffer.from(version.data).toString("base64"),
          mimeType: version.mediaType
        });
        break;
      }
      default:
        break;
    }
  }
  if (content.every((block) => block.type === "text")) return content.map((block) => block.text).join("");
  return content;
}
function collectImageRefs(blocks, refs, occurrences) {
  for (const block of blocks) {
    if (block.type === "image" && block.offloaded !== true) {
      refs.set(block.attachment.attachmentId, block.attachment);
      occurrences.set(block.attachment.attachmentId, (occurrences.get(block.attachment.attachmentId) ?? 0) + 1);
    }
  }
}
async function prepareRequestImages(messages, attachments, budget, signal, maxEncodedBytes, checkBudget) {
  const refs = /* @__PURE__ */ new Map();
  const occurrences = /* @__PURE__ */ new Map();
  for (const message of messages) collectImageRefs(message.content, refs, occurrences);
  const orderedRefs = [...refs.values()];
  const versions = /* @__PURE__ */ new Map();
  const cancelled = new AbortController();
  const preparationSignal = signal ? AbortSignal.any([signal, cancelled.signal]) : cancelled.signal;
  let next = 0;
  let failed = false;
  let failure;
  let encodedBytes = 0;
  const worker = async () => {
    try {
      while (next < orderedRefs.length) {
        preparationSignal.throwIfAborted();
        const ref = orderedRefs[next++];
        const image = await waitWithSignal(() => attachments.readImageRequest(ref, requestImageTargetFor(ref, budget), preparationSignal), preparationSignal);
        preparationSignal.throwIfAborted();
        versions.set(ref.attachmentId, image);
        encodedBytes += Math.ceil(image.bytes / 3) * 4 * occurrences.get(ref.attachmentId);
        if (maxEncodedBytes !== void 0 && encodedBytes > maxEncodedBytes) checkBudget?.(versions);
      }
    } catch (error) {
      if (!failed) {
        failed = true;
        failure = error;
        cancelled.abort(error);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(4, orderedRefs.length) }, worker));
  if (failed) throw failure;
  return versions;
}
function toolsOf(options) {
  if (options.tools?.some((tool) => tool.deferLoading === true)) {
    throw new LlmError("Deferred tool loading is not supported yet", "UNSUPPORTED_CONTENT");
  }
  return options.tools?.map((tool) => ({
    name: tool.name,
    description: tool.description,
    parameters: tool.parameters
  }));
}
function splitSystemPrompt(options) {
  if (options.system !== void 0) return { systemPrompt: options.system, messages: options.messages };
  const [first, ...rest] = options.messages;
  if (first?.role !== "system") return { systemPrompt: void 0, messages: options.messages };
  const text2 = flattenText(first);
  return { systemPrompt: text2.length > 0 ? text2 : void 0, messages: rest };
}
function piContext(systemPrompt, options, messages, usageContexts) {
  const tools = toolsOf(options);
  const context = {
    ...systemPrompt !== void 0 ? { systemPrompt } : {},
    messages,
    ...tools !== void 0 && tools.length > 0 ? { tools } : {}
  };
  if (usageContexts.size === 0) {
    for (const message of messages) {
      if (message.role === "assistant") message.usage = emptyPiUsage();
    }
    return context;
  }
  let prefix = usageContextSeed(context, options.provider, options.model);
  for (const message of messages) {
    prefix = appendUsageContext(prefix, message);
    if (message.role === "assistant" && usageContexts.get(message) !== prefix) message.usage = emptyPiUsage();
  }
  usageKeys.set(context, { provider: options.provider, model: options.model, key: prefix });
  return context;
}
function appendAssistant(message, messages, toolNames, usageContexts, onReplayDegrade) {
  const assistant = toPiAssistant(message, onReplayDegrade);
  const replay = message.source.replayState;
  const usageContext = replay?.response?.usageContext;
  if (typeof usageContext === "string") usageContexts.set(assistant, usageContext);
  for (const block of assistant.content) {
    if (block.type === "toolCall") toolNames.set(brandString(block.id), block.name);
  }
  messages.push(assistant);
}
function textOnlyContext(options, onReplayDegrade) {
  assertSupportedHistory(options.messages);
  const split = splitSystemPrompt(options);
  const toolNames = /* @__PURE__ */ new Map();
  const usageContexts = /* @__PURE__ */ new Map();
  const messages = [];
  for (const message of split.messages) {
    if (contentHasImage(message.content)) {
      throw new LlmError("pi-ai image conversion requires the durable attachment service", "UNSUPPORTED_CONTENT");
    }
    if (message.role === "tool") {
      const tool = message;
      messages.push({
        role: "toolResult",
        toolCallId: tool.toolCallId,
        toolName: toolNames.get(tool.toolCallId) ?? "unknown",
        content: [{ type: "text", text: flattenText(tool) || "(no output)" }],
        isError: tool.isError ?? false,
        timestamp: 0
      });
      continue;
    }
    if (message.role === "system") {
      messages.push({ role: "user", content: flattenText(message), timestamp: 0 });
      continue;
    }
    if (message.role === "assistant") {
      appendAssistant(message, messages, toolNames, usageContexts, onReplayDegrade);
      continue;
    }
    messages.push({ role: "user", content: flattenText(message), timestamp: 0 });
  }
  return piContext(split.systemPrompt, options, messages, usageContexts);
}
function requestImageTargetFor(ref, budget) {
  return {
    ...requestImageDimensions(ref.width, ref.height, budget.maxPixels),
    maxPixels: budget.maxPixels,
    maxBytes: budget.maxBytes,
    maxImageBytes: budget.maxBytes,
    imageTargetBytes: budget.maxBytes
  };
}
function toPiContext(options, images, onReplayDegrade) {
  return images === void 0 ? textOnlyContext(options, onReplayDegrade) : toPiContextWithImages(options, images, onReplayDegrade);
}
async function toPiContextWithImages(options, images, onReplayDegrade) {
  const { attachments, resolveImageAccess, maxImages, maxRequestImageBytes } = images;
  const requestImagePolicy = images.requestImagePolicy ?? {
    maxPixels: DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET,
    maxBytes: DEFAULT_REQUEST_IMAGE_MAX_BYTES
  };
  assertSupportedHistory(options.messages);
  const split = splitSystemPrompt(options);
  const projection = {
    maxImages,
    maxBytes: maxRequestImageBytes,
    placeholder: (ref) => offloadedImageText(ref, resolveImageAccess(ref))
  };
  const requestMessages = projectRequestImages(split.messages, {
    ...projection,
    exact: false,
    byteLength: (ref) => Math.min(ref.bytes, requestImagePolicy.maxBytes)
  });
  const requestImages = await prepareRequestImages(requestMessages, attachments, requestImagePolicy, options.signal, maxRequestImageBytes, (versions) => {
    projectRequestImages(requestMessages, {
      ...projection,
      exact: true,
      byteLength: (ref) => versions.get(ref.attachmentId)?.bytes ?? 0
    });
  });
  const exactMessages = projectRequestImages(requestMessages, {
    ...projection,
    exact: true,
    byteLength: (ref) => requestImages.get(ref.attachmentId).bytes
  });
  const toolNames = /* @__PURE__ */ new Map();
  const usageContexts = /* @__PURE__ */ new Map();
  const messages = [];
  for (const message of exactMessages) {
    if (message.role === "tool") {
      const tool = message;
      const content2 = await userContent(tool.content, requestImages, resolveImageAccess);
      messages.push({
        role: "toolResult",
        toolCallId: tool.toolCallId,
        toolName: toolNames.get(tool.toolCallId) ?? "unknown",
        content: typeof content2 === "string" ? [{ type: "text", text: content2 || "(no output)" }] : content2,
        isError: tool.isError ?? false,
        timestamp: 0
      });
      continue;
    }
    if (message.role === "system") {
      messages.push({ role: "user", content: flattenText(message), timestamp: 0 });
      continue;
    }
    if (message.role === "assistant") {
      appendAssistant(message, messages, toolNames, usageContexts, onReplayDegrade);
      continue;
    }
    const content = await userContent(message.content, requestImages, resolveImageAccess);
    messages.push({ role: "user", content, timestamp: 0 });
  }
  return piContext(split.systemPrompt, options, messages, usageContexts);
}
function mapUsage(usage) {
  return {
    inputTokens: usage.input,
    outputTokens: usage.output,
    totalTokens: usage.totalTokens,
    ...usage.cacheRead > 0 ? { cacheReadTokens: usage.cacheRead } : {},
    ...usage.cacheWrite > 0 ? { cacheWriteTokens: usage.cacheWrite } : {}
  };
}
function hasUsage(usage) {
  return usage.input > 0 || usage.output > 0 || usage.cacheRead > 0 || usage.cacheWrite > 0 || usage.totalTokens > 0;
}
function classifyPiAiError(message) {
  if (isQuotaExceededError2(message)) return QUOTA_EXCEEDED_CODE;
  if (/\b(?:401|403)\b/.test(message)) return "AUTH";
  if (/\b429\b|rate.?limit/i.test(message)) return "RATE_LIMIT";
  if (/\b413\b|failed to buffer the request body:\s*length limit exceeded|payload too large|request body too large/i.test(message)) return "INVALID_REQUEST";
  if (/\b400\b|invalid.?request/i.test(message)) return "INVALID_REQUEST";
  if (/\b5\d\d\b/.test(message)) return "SERVER";
  if (/\btime(?:d)?\s*out\b|timeout/i.test(message)) return "TIMEOUT";
  if (/stream ended (?:before|without)\b/i.test(message)) return "TRANSPORT";
  if (/\b(?:network|connection|socket|fetch)\b|\bECONN[A-Z]+\b/i.test(message) || /\b(?:other side closed|HTTP2 request did not get a response|WebSocket closed unexpectedly)\b/i.test(message) || /\bterminated\b|premature close/i.test(message)) {
    return "TRANSPORT";
  }
  return "PI_AI_ERROR";
}
var MIN_ANSWER_ALLOWANCE = 1024;
function mapStopReason(message, contextWindow, reservedMaxTokens) {
  const piAiOverflow = isContextOverflow(message, contextWindow);
  const harnessOverflow = message.stopReason === "error" && message.errorMessage !== void 0 && isContextWindowExceededError2(message.errorMessage);
  if (piAiOverflow || harnessOverflow) {
    return {
      kind: "error",
      failure: {
        message: message.errorMessage ?? `pi-ai detected context overflow for model "${message.model}"`,
        code: CONTEXT_WINDOW_EXCEEDED_CODE
      }
    };
  }
  switch (message.stopReason) {
    case "stop":
      if (message.content.length === 0) {
        return {
          kind: "error",
          failure: {
            message: `model "${message.model}" returned a completed response with no content`,
            code: EMPTY_RESPONSE_CODE
          }
        };
      }
      return { kind: "stop" };
    case "length":
      if (message.content.length === 0) {
        const raiseOutputLimit = reservedMaxTokens !== void 0 && (reservedMaxTokens <= MIN_ANSWER_ALLOWANCE || message.usage.output >= reservedMaxTokens);
        return {
          kind: "error",
          failure: {
            message: raiseOutputLimit ? `model "${message.model}" produced no content at its ${reservedMaxTokens}-token output allowance. Increase this model's "max output" in the plugin settings, then retry` : `model "${message.model}" produced no content at the output cap${contextWindow === void 0 ? "" : ` in a ${contextWindow}-token window`}. The prompt may leave too little room for an answer. Compact the context (/compact) or lower this model's "max output" in the plugin settings, then retry`,
            code: "INVALID_REQUEST"
          }
        };
      }
      return { kind: "max-tokens" };
    case "toolUse":
      return { kind: "tool-calls" };
    case "pending":
      return {
        kind: "error",
        failure: { message: `pi-ai stream for model "${message.model}" ended pending`, code: "PI_AI_ERROR" }
      };
    case "deferred":
      return {
        kind: "error",
        failure: { message: `pi-ai deferred response for model "${message.model}" is not supported`, code: "PI_AI_ERROR" }
      };
    case "aborted":
      return {
        kind: "aborted",
        failure: { message: message.errorMessage ?? "pi-ai stream aborted", code: "ABORTED" }
      };
    case "error": {
      const text2 = message.errorMessage ?? "pi-ai stream error";
      return { kind: "error", failure: { message: text2, code: classifyPiAiError(text2) } };
    }
  }
}
async function* toStreamChunks(events, contextWindow, callerSignal, requestedModel, requestedProvider, reservedMaxTokens, usageContext) {
  const toolIds = /* @__PURE__ */ new Map();
  for await (const event of events) {
    switch (event.type) {
      case "start":
        break;
      case "text_start":
        yield { type: "block-start", index: event.contentIndex, blockType: "text" };
        break;
      case "text_delta":
        yield { type: "text-delta", index: event.contentIndex, text: event.delta };
        break;
      case "text_end":
        yield { type: "block-end", index: event.contentIndex, block: { type: "text", text: event.content } };
        break;
      case "thinking_start":
        yield { type: "block-start", index: event.contentIndex, blockType: "reasoning" };
        break;
      case "thinking_delta":
        yield { type: "reasoning-delta", index: event.contentIndex, text: event.delta };
        break;
      case "thinking_end":
        yield { type: "block-end", index: event.contentIndex, block: { type: "reasoning", text: event.content } };
        break;
      case "toolcall_start": {
        const partial = event.partial.content[event.contentIndex];
        const id = partial?.type === "toolCall" ? partial.id : "";
        const name2 = partial?.type === "toolCall" ? partial.name : "";
        toolIds.set(event.contentIndex, { id, name: name2 });
        yield { type: "block-start", index: event.contentIndex, blockType: "tool-call" };
        break;
      }
      case "toolcall_delta": {
        const known = toolIds.get(event.contentIndex);
        yield {
          type: "tool-call-delta",
          index: event.contentIndex,
          id: brandString(known?.id ?? ""),
          ...known?.name !== void 0 && known.name.length > 0 ? { name: known.name } : {},
          argumentsDelta: event.delta
        };
        break;
      }
      case "toolcall_end":
        yield {
          type: "block-end",
          index: event.contentIndex,
          block: {
            type: "tool-call",
            id: brandString(event.toolCall.id),
            name: event.toolCall.name,
            arguments: JSON.stringify(event.toolCall.arguments)
          }
        };
        break;
      case "done": {
        const reason = mapStopReason(event.message, contextWindow, reservedMaxTokens);
        if (reason.kind !== "error" || hasUsage(event.message.usage)) {
          yield { type: "usage", usage: mapUsage(event.message.usage) };
        }
        yield {
          type: "finish",
          reason,
          replayState: toPiReplayState(event.message, requestedModel, requestedProvider, usageContext)
        };
        return;
      }
      case "error":
        if (hasUsage(event.error.usage)) yield { type: "usage", usage: mapUsage(event.error.usage) };
        yield {
          type: "finish",
          reason: mapStopReason(
            callerSignal?.aborted ? { ...event.error, stopReason: "aborted" } : event.error,
            contextWindow,
            reservedMaxTokens
          )
        };
        return;
      default: {
        const unsupported = event;
        throw new LlmError(`Unsupported pi-ai stream event: ${unsupported.type}`, "UNSUPPORTED_CONTENT");
      }
    }
  }
  throw new LlmError("pi-ai event stream ended without done/error", "STREAM_CLOSED");
}

// node_modules/commandcode-pi-ai/dist/api/anthropic-messages.js
var anthropic_messages_exports = {};
__export(anthropic_messages_exports, {
  stream: () => stream,
  streamSimple: () => streamSimple
});
import Anthropic, {} from "@anthropic-ai/sdk";

// node_modules/commandcode-pi-ai/dist/utils/provider-env.js
var procEnvCache = null;
function getBunSandboxEnvValue(name2) {
  if (typeof process === "undefined" || !process.versions?.bun || Object.keys(process.env).length > 0) {
    return void 0;
  }
  if (procEnvCache === null) {
    procEnvCache = /* @__PURE__ */ new Map();
    try {
      const { readFileSync } = __require("node:fs");
      const data = readFileSync("/proc/self/environ", "utf-8");
      for (const entry of data.split("\0")) {
        const idx = entry.indexOf("=");
        if (idx > 0) {
          procEnvCache.set(entry.slice(0, idx), entry.slice(idx + 1));
        }
      }
    } catch {
    }
  }
  return procEnvCache.get(name2);
}
function getProviderEnvValue(name2, env) {
  return env?.[name2] || (typeof process !== "undefined" ? process.env[name2] : void 0) || getBunSandboxEnvValue(name2) || void 0;
}

// node_modules/commandcode-pi-ai/dist/env-api-keys.js
var __rewriteRelativeImportExtension = function(path, preserveJsx) {
  if (typeof path === "string" && /^\.\.?\//.test(path)) {
    return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
      return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
    });
  }
  return path;
};
var _existsSync = null;
var _homedir = null;
var _join = null;
var dynamicImport = (specifier) => import(__rewriteRelativeImportExtension(specifier));
var NODE_FS_SPECIFIER = "node:fs";
var NODE_OS_SPECIFIER = "node:os";
var NODE_PATH_SPECIFIER = "node:path";
if (typeof process !== "undefined" && (process.versions?.node || process.versions?.bun)) {
  dynamicImport(NODE_FS_SPECIFIER).then((m) => {
    _existsSync = m.existsSync;
  });
  dynamicImport(NODE_OS_SPECIFIER).then((m) => {
    _homedir = m.homedir;
  });
  dynamicImport(NODE_PATH_SPECIFIER).then((m) => {
    _join = m.join;
  });
}
var ANTHROPIC_FEDERATION_RULE_ID_ENV = "ANTHROPIC_FEDERATION_RULE_ID";
var ANTHROPIC_ORGANIZATION_ID_ENV = "ANTHROPIC_ORGANIZATION_ID";
var ANTHROPIC_SERVICE_ACCOUNT_ID_ENV = "ANTHROPIC_SERVICE_ACCOUNT_ID";
var ANTHROPIC_IDENTITY_TOKEN_FILE_ENV = "ANTHROPIC_IDENTITY_TOKEN_FILE";
var ANTHROPIC_WORKSPACE_ID_ENV = "ANTHROPIC_WORKSPACE_ID";

// node_modules/commandcode-pi-ai/dist/utils/headers.js
function headersToRecord(headers) {
  const result = {};
  for (const [key, value] of headers.entries()) {
    result[key] = value;
  }
  return result;
}

// node_modules/commandcode-pi-ai/dist/utils/openrouter-cost.js
function isValidCost(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOpenRouterModel(model) {
  return model.provider === "openrouter" || model.baseUrl.includes("openrouter.ai");
}
function applyOpenRouterReportedCost(usage, reported) {
  if (!isValidCost(reported.cost))
    return;
  if (reported.is_byok === false) {
    usage.cost.total = reported.cost;
    usage.cost.totalFromProvider = true;
    return;
  }
  if (reported.is_byok === true) {
    const details = reported.cost_details;
    if (!details)
      return;
    let upstreamCost = details.upstream_inference_cost;
    if (upstreamCost === null) {
      if (!isValidCost(details.upstream_inference_prompt_cost) || !isValidCost(details.upstream_inference_completions_cost)) {
        return;
      }
      upstreamCost = details.upstream_inference_prompt_cost + details.upstream_inference_completions_cost;
    }
    if (!isValidCost(upstreamCost))
      return;
    usage.cost.total = reported.cost + upstreamCost;
    usage.cost.totalFromProvider = true;
  }
}

// node_modules/commandcode-pi-ai/dist/utils/provider-retry.js
var DEFAULT_MAX_RETRY_DELAY_MS = 6e4;
function isProviderError(error) {
  if (!(error instanceof Error) || !("status" in error) || !("headers" in error))
    return false;
  return (error.status === void 0 || typeof error.status === "number") && (error.headers === void 0 || error.headers instanceof Headers);
}
function isRetryableProviderError(error) {
  const shouldRetry = error.headers?.get("x-should-retry");
  if (shouldRetry === "true")
    return true;
  if (shouldRetry === "false")
    return false;
  if (error.status === void 0)
    return true;
  return error.status === 408 || error.status === 409 || error.status === 429 || typeof error.status === "number" && error.status >= 500;
}
function validateServerRetryDelayMs(delayMs, maxRetryDelayMs, providerErrorMessage) {
  const maxDelayMs = maxRetryDelayMs ?? DEFAULT_MAX_RETRY_DELAY_MS;
  if (maxDelayMs > 0 && delayMs > maxDelayMs) {
    throw new Error(`Server requested ${Math.ceil(delayMs / 1e3)}s retry delay (max: ${Math.ceil(maxDelayMs / 1e3)}s). ${providerErrorMessage}`);
  }
  return delayMs;
}
function getRetryDelayMs(error, retryIndex, maxRetryDelayMs) {
  const retryAfterMs = error.headers?.get("retry-after-ms");
  if (retryAfterMs) {
    const value = Number.parseFloat(retryAfterMs);
    if (Number.isFinite(value))
      return validateServerRetryDelayMs(value, maxRetryDelayMs, error.message);
  }
  const retryAfter = error.headers?.get("retry-after");
  if (retryAfter) {
    const seconds = Number.parseFloat(retryAfter);
    const delayMs = Number.isNaN(seconds) ? Date.parse(retryAfter) - Date.now() : seconds * 1e3;
    if (Number.isFinite(delayMs))
      return validateServerRetryDelayMs(delayMs, maxRetryDelayMs, error.message);
  }
  const exponentialDelay = Math.min(0.5 * 2 ** retryIndex, 8) * 1e3;
  return exponentialDelay * (1 - Math.random() * 0.25);
}
function createAbortError() {
  const error = new Error("Request aborted");
  error.name = "AbortError";
  return error;
}
function abortableSleep(ms, signal) {
  return new Promise((resolve3, reject) => {
    if (signal?.aborted) {
      reject(createAbortError());
      return;
    }
    const onAbort = () => {
      clearTimeout(timeout);
      reject(createAbortError());
    };
    const timeout = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve3();
    }, Math.max(0, ms));
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
async function retryProviderRequest(request, options = {}) {
  const maxRetries = options.maxRetries ?? 0;
  let retriesRemaining = maxRetries;
  for (; ; ) {
    try {
      return await request();
    } catch (error) {
      if (options.signal?.aborted)
        throw createAbortError();
      if (retriesRemaining <= 0 || !isProviderError(error) || !isRetryableProviderError(error))
        throw error;
      if (error.status !== void 0 && options.noRetryStatuses?.includes(error.status))
        throw error;
      const retryIndex = maxRetries - retriesRemaining;
      retriesRemaining--;
      await abortableSleep(getRetryDelayMs(error, retryIndex, options.maxRetryDelayMs), options.signal);
    }
  }
}

// node_modules/commandcode-pi-ai/dist/utils/sanitize-unicode.js
function sanitizeSurrogates(text2) {
  return text2.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "");
}

// node_modules/commandcode-pi-ai/dist/api/constrained-sampling.js
var UnsupportedStrictJsonSchemaError = class extends Error {
};
var UNSUPPORTED_STRICT_SCHEMA_KEYS = [
  "$ref",
  "$defs",
  "definitions",
  "allOf",
  "oneOf",
  "patternProperties",
  "dependentSchemas",
  "dependencies",
  "unevaluatedProperties",
  "propertyNames",
  "contains",
  "prefixItems",
  "not",
  "if",
  "then",
  "else"
];
function isJsonSchemaObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isStructuredSchema(schema) {
  if (!isJsonSchemaObject(schema))
    return false;
  const types = typeof schema.type === "string" ? [schema.type] : Array.isArray(schema.type) ? schema.type : [];
  return types.includes("object") || types.includes("array") || schema.properties !== void 0 || schema.items !== void 0;
}
function schemaAllowsNull(schema) {
  if (!isJsonSchemaObject(schema))
    return false;
  if (schema.type === "null" || Array.isArray(schema.type) && schema.type.includes("null"))
    return true;
  if (schema.const === null || Array.isArray(schema.enum) && schema.enum.includes(null))
    return true;
  return Array.isArray(schema.anyOf) && schema.anyOf.some((variant) => schemaAllowsNull(variant));
}
function makeJsonSchemaNodeStrict(schema, isUnsupportedKeyword) {
  if (!isJsonSchemaObject(schema)) {
    throw new UnsupportedStrictJsonSchemaError("boolean schemas are unsupported");
  }
  for (const key of UNSUPPORTED_STRICT_SCHEMA_KEYS) {
    if (schema[key] !== void 0) {
      throw new UnsupportedStrictJsonSchemaError(`${key} schemas are unsupported`);
    }
  }
  if (isUnsupportedKeyword) {
    for (const [key, value] of Object.entries(schema)) {
      if (isUnsupportedKeyword(key, value)) {
        throw new UnsupportedStrictJsonSchemaError(`${key}: ${JSON.stringify(value)} is unsupported`);
      }
    }
  }
  if (schema.anyOf !== void 0) {
    if (!Array.isArray(schema.anyOf) || schema.anyOf.length === 0) {
      throw new UnsupportedStrictJsonSchemaError("anyOf must contain at least one schema");
    }
    for (const variant of schema.anyOf) {
      if (isStructuredSchema(variant)) {
        throw new UnsupportedStrictJsonSchemaError("object and array unions are unsupported");
      }
      makeJsonSchemaNodeStrict(variant, isUnsupportedKeyword);
    }
  }
  if (schema.items !== void 0) {
    if (Array.isArray(schema.items)) {
      throw new UnsupportedStrictJsonSchemaError("tuple schemas are unsupported");
    }
    makeJsonSchemaNodeStrict(schema.items, isUnsupportedKeyword);
  }
  const isObjectSchema = schema.type === "object";
  if (schema.properties !== void 0 && !isObjectSchema) {
    throw new UnsupportedStrictJsonSchemaError("properties require type object");
  }
  if (!isObjectSchema)
    return;
  if (schema.additionalProperties !== void 0 && schema.additionalProperties !== false) {
    throw new UnsupportedStrictJsonSchemaError("schema-valued or true additionalProperties is unsupported");
  }
  if (schema.properties !== void 0 && !isJsonSchemaObject(schema.properties)) {
    throw new UnsupportedStrictJsonSchemaError("object properties must be a schema map");
  }
  if (schema.required !== void 0 && (!Array.isArray(schema.required) || schema.required.some((key) => typeof key !== "string"))) {
    throw new UnsupportedStrictJsonSchemaError("object required must be a string array");
  }
  const properties = schema.properties ?? {};
  const propertyNames = Object.keys(properties);
  const required = new Set(Array.isArray(schema.required) ? schema.required : []);
  if ([...required].some((key) => !propertyNames.includes(key))) {
    throw new UnsupportedStrictJsonSchemaError("required contains an unknown property");
  }
  for (const [key, property] of Object.entries(properties)) {
    makeJsonSchemaNodeStrict(property, isUnsupportedKeyword);
    if (!required.has(key) && !schemaAllowsNull(property)) {
      properties[key] = { anyOf: [property, { type: "null" }] };
    }
  }
  schema.required = propertyNames;
  schema.additionalProperties = false;
}
function makeStrictJsonSchema(schema, isUnsupportedKeyword) {
  const cloned = structuredClone(schema);
  if (!isJsonSchemaObject(cloned)) {
    throw new UnsupportedStrictJsonSchemaError("root schema must have type object");
  }
  makeJsonSchemaNodeStrict(cloned, isUnsupportedKeyword);
  if (cloned.type !== "object") {
    throw new UnsupportedStrictJsonSchemaError("root schema must have type object");
  }
  return cloned;
}
function prefersJsonSchemaStrictSampling(tool) {
  const config = tool.constrainedSampling;
  return !!config && config.type === "json_schema" && config.strict === "prefer";
}
var STRICT_TOOL_LIMIT_ERROR_MESSAGES = [
  "The compiled grammar is too large",
  "Too many strict tools (",
  "Schemas contains too many parameters with union types ("
];
function isStrictToolLimitErrorMessage(message) {
  return STRICT_TOOL_LIMIT_ERROR_MESSAGES.some((limitMessage) => message.includes(limitMessage));
}
function getJsonSchemaToolParameters(tool, strict) {
  return strict === true ? makeStrictJsonSchema(tool.parameters) : tool.parameters;
}
function getGrammarToolInput(toolName, arguments_, inputProperty) {
  const input = arguments_[inputProperty];
  if (typeof input !== "string") {
    throw new Error(`Grammar tool call "${toolName}" requires argument "${inputProperty}" to be a string.`);
  }
  return input;
}
function appendGrammarToolInputJsonDelta(buffer, inputProperty, inputDelta) {
  if (buffer.closed) {
    throw new Error(`grammar tool input for property "${inputProperty}" changed after it was closed`);
  }
  if (inputDelta.length === 0)
    return void 0;
  buffer.input += inputDelta;
  return grammarToolInputJsonStart(buffer, inputProperty) + JSON.stringify(inputDelta).slice(1, -1);
}
function closeGrammarToolInputJson(buffer, inputProperty, finalInput) {
  if (buffer.closed) {
    if (finalInput === void 0 || finalInput === buffer.input)
      return void 0;
    throw new Error(`grammar tool input for property "${inputProperty}" changed after it was closed`);
  }
  if (finalInput !== void 0 && !finalInput.startsWith(buffer.input)) {
    throw new Error(`grammar tool input for property "${inputProperty}" changed non-monotonically`);
  }
  const rest = finalInput === void 0 ? "" : finalInput.slice(buffer.input.length);
  if (finalInput !== void 0)
    buffer.input = finalInput;
  buffer.closed = true;
  return `${grammarToolInputJsonStart(buffer, inputProperty)}${JSON.stringify(rest).slice(1, -1)}"}`;
}
function grammarToolInputJsonStart(buffer, inputProperty) {
  if (buffer.started)
    return "";
  buffer.started = true;
  return `{${JSON.stringify(inputProperty)}:"`;
}
function inferGrammarInputProperty(tool) {
  const schema = tool.parameters;
  if (schema.type !== "object") {
    throw new Error("grammar constrained sampling requires an object parameter schema");
  }
  if (!Array.isArray(schema.required) || schema.required.length !== 1 || typeof schema.required[0] !== "string") {
    throw new Error("grammar constrained sampling requires exactly one required string property");
  }
  const inputProperty = schema.required[0];
  if (!schema.properties?.[inputProperty]) {
    throw new Error(`grammar constrained sampling requires a properties entry for ${inputProperty}`);
  }
  if (schema.properties[inputProperty]?.type !== "string") {
    throw new Error(`grammar constrained sampling property ${inputProperty} must have type string`);
  }
  return inputProperty;
}
function resolveJsonSchemaStrictSampling(tool, supportsStrictMode, isUnsupportedKeyword) {
  const config = tool.constrainedSampling;
  if (!config || config.type !== "json_schema")
    return void 0;
  if (supportsStrictMode) {
    try {
      makeStrictJsonSchema(tool.parameters, isUnsupportedKeyword);
      return true;
    } catch (error) {
      if (!(error instanceof UnsupportedStrictJsonSchemaError))
        throw error;
      if (config.strict !== "require")
        return void 0;
      throw new Error(`Tool "${tool.name}" requires JSON-schema constrained sampling, but ${error.message}.`);
    }
  }
  if (config.strict === "require") {
    throw new Error(`Tool "${tool.name}" requires JSON-schema constrained sampling, but strict tools are unsupported.`);
  }
  return void 0;
}
function resolveGrammarConstrainedSampling(tool, supportsOpenAIGrammarTools) {
  const config = tool.constrainedSampling;
  if (!config || config.type !== "grammar") {
    return void 0;
  }
  if (!supportsOpenAIGrammarTools) {
    return void 0;
  }
  const larkDefinition = config.variants.openai_lark;
  const regexDefinition = config.variants.openai_regex;
  const hasLarkDefinition = typeof larkDefinition === "string" && larkDefinition.trim().length > 0;
  const hasRegexDefinition = typeof regexDefinition === "string" && regexDefinition.trim().length > 0;
  if (!hasLarkDefinition && !hasRegexDefinition) {
    throw new Error(`Tool "${tool.name}" cannot use grammar constrained sampling: no supported grammar variant was provided.`);
  }
  try {
    return {
      format: hasLarkDefinition ? "lark" : "regex",
      definition: hasLarkDefinition ? larkDefinition : regexDefinition,
      inputProperty: inferGrammarInputProperty(tool)
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Tool "${tool.name}" cannot use grammar constrained sampling: ${message}.`);
  }
}
function createGrammarToolInputProperties(tools, supportsOpenAIGrammarTools) {
  const properties = /* @__PURE__ */ new Map();
  for (const tool of tools ?? []) {
    const grammar = resolveGrammarConstrainedSampling(tool, supportsOpenAIGrammarTools);
    if (grammar) {
      properties.set(tool.name, grammar.inputProperty);
    }
  }
  return properties;
}

// node_modules/commandcode-pi-ai/dist/api/github-copilot-headers.js
function inferCopilotInitiator(messages) {
  const last = messages[messages.length - 1];
  return last && last.role !== "user" ? "agent" : "user";
}
function hasCopilotVisionInput(messages) {
  return messages.some((msg) => {
    if (msg.role === "user" && Array.isArray(msg.content)) {
      return msg.content.some((c) => c.type === "image");
    }
    if (msg.role === "toolResult" && Array.isArray(msg.content)) {
      return msg.content.some((c) => c.type === "image");
    }
    return false;
  });
}
function buildCopilotDynamicHeaders(params) {
  const headers = {
    "X-Initiator": inferCopilotInitiator(params.messages),
    "Openai-Intent": "conversation-edits"
  };
  if (params.hasImages) {
    headers["Copilot-Vision-Request"] = "true";
  }
  return headers;
}

// node_modules/commandcode-pi-ai/dist/api/simple-options.js
var CONTEXT_SAFETY_TOKENS = 4096;
var MIN_MAX_TOKENS = 1;
function clampMaxTokensToContext(model, context, maxTokens) {
  if (model.contextWindow <= 0)
    return Math.max(MIN_MAX_TOKENS, maxTokens);
  const available = model.contextWindow - estimateContextTokens(context).tokens - CONTEXT_SAFETY_TOKENS;
  return Math.min(maxTokens, Math.max(MIN_MAX_TOKENS, available));
}
function resolveSamplingParams(model, thinkingLevel, requestParams) {
  const effectiveThinkingLevel = clampThinkingLevel(model, thinkingLevel);
  const thinkingLevelParams = model.samplingParamsByThinkingLevel?.[effectiveThinkingLevel];
  return model.samplingParams || thinkingLevelParams || requestParams ? { ...model.samplingParams, ...thinkingLevelParams, ...requestParams } : void 0;
}
function buildBaseOptions(model, context, options, apiKey) {
  const samplingParams = resolveSamplingParams(model, options?.reasoning ?? "off", options?.samplingParams);
  return {
    temperature: options?.temperature,
    samplingParams,
    maxTokens: clampMaxTokensToContext(model, context, options?.maxTokens ?? model.maxTokens),
    signal: options?.signal,
    telemetry: options?.telemetry,
    apiKey: apiKey || options?.apiKey,
    fetch: options?.fetch,
    transport: options?.transport,
    cacheRetention: options?.cacheRetention,
    sessionId: options?.sessionId,
    headers: options?.headers,
    identity: options?.identity,
    onPayload: options?.onPayload,
    onResponse: options?.onResponse,
    onProviderStreamEvent: options?.onProviderStreamEvent,
    timeoutMs: options?.timeoutMs,
    websocketConnectTimeoutMs: options?.websocketConnectTimeoutMs,
    maxRetries: options?.maxRetries,
    maxRetryDelayMs: options?.maxRetryDelayMs,
    metadata: options?.metadata,
    env: options?.env
  };
}
var MIN_ANSWER_TOKENS = 1024;
var DEFAULT_THINKING_BUDGETS = {
  minimal: 1024,
  low: 2048,
  medium: 8192,
  high: 16384
};
function clampReasoning(effort) {
  return effort === "xhigh" || effort === "max" ? "high" : effort;
}
function thinkingBudgetForLevel(reasoningLevel, customBudgets) {
  const budgets = { ...DEFAULT_THINKING_BUDGETS, ...customBudgets };
  const level = clampReasoning(reasoningLevel);
  return budgets[level];
}
function clampThinkingBudgetToAnswerRoom(thinkingBudget, ceiling) {
  return Math.min(thinkingBudget, Math.max(0, ceiling - MIN_ANSWER_TOKENS));
}
function adjustMaxTokensForThinking(baseMaxTokens, modelMaxTokens, reasoningLevel, customBudgets) {
  let thinkingBudget = thinkingBudgetForLevel(reasoningLevel, customBudgets);
  const maxTokens = baseMaxTokens === void 0 ? modelMaxTokens : Math.min(baseMaxTokens + thinkingBudget, modelMaxTokens);
  if (maxTokens <= thinkingBudget) {
    thinkingBudget = clampThinkingBudgetToAnswerRoom(thinkingBudget, maxTokens);
  }
  return { maxTokens, thinkingBudget };
}

// node_modules/commandcode-pi-ai/dist/api/transform-messages.js
var NON_VISION_USER_IMAGE_PLACEHOLDER = "(image omitted: model does not support images)";
var NON_VISION_TOOL_IMAGE_PLACEHOLDER = "(tool image omitted: model does not support images)";
var ERROR_TOOL_IMAGE_PLACEHOLDER = "(image attached after the tool results)";
function splitErrorToolResultImages(msg) {
  if (!msg.isError)
    return void 0;
  const images = msg.content.filter((block) => block.type === "image");
  if (images.length === 0)
    return void 0;
  return {
    content: replaceImagesWithPlaceholder(msg.content, ERROR_TOOL_IMAGE_PLACEHOLDER),
    caption: `Images from the error result of tool call ${msg.toolCallId} (${msg.toolName}):`,
    images
  };
}
function replaceImagesWithPlaceholder(content, placeholder) {
  const result = [];
  let previousWasPlaceholder = false;
  for (const block of content) {
    if (block.type === "image") {
      if (!previousWasPlaceholder) {
        result.push({ type: "text", text: placeholder });
      }
      previousWasPlaceholder = true;
      continue;
    }
    result.push(block);
    previousWasPlaceholder = block.text === placeholder;
  }
  return result;
}
function downgradeUnsupportedImages(messages, model) {
  if (model.input.includes("image")) {
    return messages;
  }
  return messages.map((msg) => {
    if (msg.role === "user" && Array.isArray(msg.content)) {
      return {
        ...msg,
        content: replaceImagesWithPlaceholder(msg.content, NON_VISION_USER_IMAGE_PLACEHOLDER)
      };
    }
    if (msg.role === "toolResult") {
      return {
        ...msg,
        content: replaceImagesWithPlaceholder(msg.content, NON_VISION_TOOL_IMAGE_PLACEHOLDER)
      };
    }
    return msg;
  });
}
function transformMessages(messages, model, normalizeToolCallId2) {
  const toolCallIdMap = /* @__PURE__ */ new Map();
  const normalizedMessages = messages.map((msg) => msg.content == null ? { ...msg, content: [] } : msg);
  const imageAwareMessages = downgradeUnsupportedImages(normalizedMessages, model);
  const transformed = imageAwareMessages.map((msg) => {
    if (msg.role === "system" || msg.role === "user") {
      return msg;
    }
    if (msg.role === "toolResult") {
      const normalizedId = toolCallIdMap.get(msg.toolCallId);
      if (normalizedId && normalizedId !== msg.toolCallId) {
        return { ...msg, toolCallId: normalizedId };
      }
      return msg;
    }
    if (msg.role === "assistant") {
      const assistantMsg = msg;
      const isSameModel = assistantMsg.provider === model.provider && assistantMsg.api === model.api && assistantMsg.model === model.id;
      const transformedContent = assistantMsg.content.flatMap((block) => {
        if (block.type === "thinking") {
          if (!isSameModel)
            return [];
          if (block.redacted || block.thinkingSignature)
            return block;
          if (!block.thinking || block.thinking.trim() === "")
            return [];
          return block;
        }
        if (block.type === "text") {
          if (isSameModel)
            return block;
          return {
            type: "text",
            text: block.text
          };
        }
        if (block.type === "toolCall") {
          const toolCall = block;
          let normalizedToolCall = toolCall;
          if (!isSameModel && toolCall.thoughtSignature) {
            normalizedToolCall = { ...toolCall };
            delete normalizedToolCall.thoughtSignature;
          }
          if (!isSameModel && normalizeToolCallId2) {
            const normalizedId = normalizeToolCallId2(toolCall.id, model, assistantMsg);
            if (normalizedId !== toolCall.id) {
              toolCallIdMap.set(toolCall.id, normalizedId);
              normalizedToolCall = { ...normalizedToolCall, id: normalizedId };
            }
          }
          return normalizedToolCall;
        }
        return block;
      });
      return {
        ...assistantMsg,
        content: transformedContent
      };
    }
    return msg;
  });
  const result = [];
  let pendingToolCalls = [];
  let existingToolResultIds = /* @__PURE__ */ new Set();
  const heldSystemMessages = [];
  const closePendingToolCalls = () => {
    if (pendingToolCalls.length > 0) {
      for (const tc of pendingToolCalls) {
        if (!existingToolResultIds.has(tc.id)) {
          result.push({
            role: "toolResult",
            toolCallId: tc.id,
            toolName: tc.name,
            content: [{ type: "text", text: "No result provided" }],
            isError: true,
            timestamp: Date.now()
          });
        }
      }
      pendingToolCalls = [];
      existingToolResultIds = /* @__PURE__ */ new Set();
    }
    result.push(...heldSystemMessages);
    heldSystemMessages.length = 0;
  };
  for (let i = 0; i < transformed.length; i++) {
    const msg = transformed[i];
    if (msg.role === "assistant") {
      closePendingToolCalls();
      const assistantMsg = msg;
      if (assistantMsg.stopReason === "error" || assistantMsg.stopReason === "aborted") {
        continue;
      }
      const toolCalls = assistantMsg.content.filter((b) => b.type === "toolCall");
      if (toolCalls.length > 0) {
        pendingToolCalls = toolCalls;
        existingToolResultIds = /* @__PURE__ */ new Set();
      }
      result.push(msg);
    } else if (msg.role === "toolResult") {
      existingToolResultIds.add(msg.toolCallId);
      result.push(msg);
    } else if (msg.role === "system") {
      if (pendingToolCalls.length > 0) {
        heldSystemMessages.push(msg);
      } else {
        result.push(msg);
      }
    } else if (msg.role === "user") {
      closePendingToolCalls();
      result.push(msg);
    } else {
      result.push(msg);
    }
  }
  closePendingToolCalls();
  return result;
}

// node_modules/commandcode-pi-ai/dist/api/anthropic-messages.js
function resolveCacheRetention(cacheRetention, env) {
  if (cacheRetention) {
    return cacheRetention;
  }
  if (getProviderEnvValue("PI_CACHE_RETENTION", env) === "long") {
    return "long";
  }
  return "short";
}
function getCacheControl(model, cacheRetention, env) {
  const retention = resolveCacheRetention(cacheRetention, env);
  if (retention === "none") {
    return { retention };
  }
  const ttl = retention === "long" && getAnthropicCompat(model).supportsLongCacheRetention ? "1h" : void 0;
  return {
    retention,
    cacheControl: { type: "ephemeral", ...ttl && { ttl } }
  };
}
var claudeCodeVersion = "2.1.280";
var claudeCodeTools = [
  "Read",
  "Write",
  "Edit",
  "Bash",
  "Grep",
  "Glob",
  "AskUserQuestion",
  "EnterPlanMode",
  "ExitPlanMode",
  "KillShell",
  "NotebookEdit",
  "Skill",
  "Task",
  "TaskOutput",
  "TodoWrite",
  "WebFetch",
  "WebSearch"
];
var ccToolLookup = new Map(claudeCodeTools.map((t) => [t.toLowerCase(), t]));
var toClaudeCodeName = (name2) => ccToolLookup.get(name2.toLowerCase()) ?? name2;
var fromClaudeCodeName = (name2, tools) => {
  if (tools && tools.length > 0) {
    const lowerName = name2.toLowerCase();
    const matchedTool = tools.find((tool) => tool.name.toLowerCase() === lowerName);
    if (matchedTool)
      return matchedTool.name;
  }
  return name2;
};
function convertImageBlock(image) {
  return {
    type: "image",
    source: {
      type: "base64",
      media_type: image.mimeType,
      data: image.data
    }
  };
}
function convertContentBlocks(content) {
  const hasImages = content.some((c) => c.type === "image");
  if (!hasImages) {
    return sanitizeSurrogates(content.map((c) => c.text).join("\n"));
  }
  const blocks = content.map((block) => {
    if (block.type === "text") {
      return {
        type: "text",
        text: sanitizeSurrogates(block.text)
      };
    }
    return convertImageBlock(block);
  });
  const hasText = blocks.some((b) => b.type === "text");
  if (!hasText) {
    blocks.unshift({
      type: "text",
      text: "(see attached image)"
    });
  }
  return blocks;
}
var FINE_GRAINED_TOOL_STREAMING_BETA = "fine-grained-tool-streaming-2025-05-14";
var INTERLEAVED_THINKING_BETA = "interleaved-thinking-2025-05-14";
var SERVER_SIDE_FALLBACK_BETA = "server-side-fallback-2026-07-01";
var MID_CONVERSATION_OUTPUT_CONFIG_BETA = "mid-conversation-output-config-2026-07-01";
var THINKING_BINDING_CONTROLS_BETA = "thinking-binding-controls-2026-08-01";
var INLINE_TOOLS_BETA = "inline-tools-2026-09-15";
var DEFERRED_TOOL_PLACEHOLDER = {
  name: "__pi_deferred_placeholder__",
  description: "Reserved placeholder. Never available. Never call this.",
  input_schema: { type: "object", properties: {}, required: [] },
  defer_loading: true
};
function shouldUseServerSideFallbackBeta(model) {
  return (model.compat?.allowedFallbackModels?.length ?? 0) > 0;
}
function getAnthropicCompat(model) {
  const isOpenRouter2 = model.provider === "openrouter" || model.baseUrl.includes("openrouter.ai");
  return {
    supportsEagerToolInputStreaming: model.compat?.supportsEagerToolInputStreaming ?? true,
    supportsLongCacheRetention: model.compat?.supportsLongCacheRetention ?? true,
    sendSessionAffinityHeaders: model.compat?.sendSessionAffinityHeaders ?? isOpenRouter2,
    sessionAffinityFormat: model.compat?.sessionAffinityFormat ?? (isOpenRouter2 ? "openrouter" : void 0),
    supportsCacheControlOnTools: model.compat?.supportsCacheControlOnTools ?? true,
    supportsTemperature: model.compat?.supportsTemperature ?? true,
    allowEmptySignature: model.compat?.allowEmptySignature ?? false,
    supportsStrictTools: model.compat?.supportsStrictTools ?? false,
    supportsMidConvoSystemMessages: model.compat?.supportsMidConvoSystemMessages ?? false,
    supportsMidConvoToolChanges: model.compat?.supportsMidConvoToolChanges ?? false
  };
}
function mergeHeaders(...headerSources) {
  const merged = {};
  for (const headers of headerSources) {
    if (headers) {
      Object.assign(merged, headers);
    }
  }
  return merged;
}
function hasHeader(headers, name2) {
  if (!headers)
    return false;
  const expected = name2.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === expected && value !== null && value.trim().length > 0)
      return true;
  }
  return false;
}
function hasRequestAuth(apiKey, headers) {
  return !!apiKey || hasHeader(headers, "authorization") || hasHeader(headers, "x-api-key") || hasHeader(headers, "cf-aig-authorization");
}
function assertRequestAuth(provider, apiKey, headers) {
  if (!hasRequestAuth(apiKey, headers))
    throw new Error(`No API key for provider: ${provider}`);
}
var PiAnthropic = class extends Anthropic {
  _shouldResolveDefaultCredentials() {
    return false;
  }
};
function getAnthropicFederation(model, apiKey, headers, env) {
  if (model.provider !== "anthropic" || hasRequestAuth(apiKey, headers))
    return void 0;
  const federationRuleId = getProviderEnvValue(ANTHROPIC_FEDERATION_RULE_ID_ENV, env);
  const organizationId = getProviderEnvValue(ANTHROPIC_ORGANIZATION_ID_ENV, env);
  const identityTokenFile = getProviderEnvValue(ANTHROPIC_IDENTITY_TOKEN_FILE_ENV, env);
  if (!federationRuleId || !organizationId || !identityTokenFile)
    return void 0;
  return {
    organization_id: organizationId,
    workspace_id: getProviderEnvValue(ANTHROPIC_WORKSPACE_ID_ENV, env),
    authentication: {
      type: "oidc_federation",
      federation_rule_id: federationRuleId,
      service_account_id: getProviderEnvValue(ANTHROPIC_SERVICE_ACCOUNT_ID_ENV, env),
      identity_token: { source: "file", path: identityTokenFile }
    }
  };
}
var federationClient;
var ANTHROPIC_MESSAGE_EVENTS = /* @__PURE__ */ new Set([
  "message_start",
  "message_delta",
  "message_stop",
  "content_block_start",
  "content_block_delta",
  "content_block_stop"
]);
function flushSseEvent(state) {
  if (!state.event && state.data.length === 0) {
    return null;
  }
  const event = {
    event: state.event,
    data: state.data.join("\n"),
    raw: [...state.raw]
  };
  state.event = null;
  state.data = [];
  state.raw = [];
  return event;
}
function decodeSseLine(line, state) {
  if (line === "") {
    return flushSseEvent(state);
  }
  state.raw.push(line);
  if (line.startsWith(":")) {
    return null;
  }
  const delimiterIndex = line.indexOf(":");
  const fieldName = delimiterIndex === -1 ? line : line.slice(0, delimiterIndex);
  let value = delimiterIndex === -1 ? "" : line.slice(delimiterIndex + 1);
  if (value.startsWith(" ")) {
    value = value.slice(1);
  }
  if (fieldName === "event") {
    state.event = value;
  } else if (fieldName === "data") {
    state.data.push(value);
  }
  return null;
}
function nextLineBreakIndex(text2) {
  const carriageReturnIndex = text2.indexOf("\r");
  const newlineIndex = text2.indexOf("\n");
  if (carriageReturnIndex === -1) {
    return newlineIndex;
  }
  if (newlineIndex === -1) {
    return carriageReturnIndex;
  }
  return Math.min(carriageReturnIndex, newlineIndex);
}
function consumeLine(text2) {
  const lineBreakIndex = nextLineBreakIndex(text2);
  if (lineBreakIndex === -1) {
    return null;
  }
  let nextIndex = lineBreakIndex + 1;
  if (text2[lineBreakIndex] === "\r" && text2[nextIndex] === "\n") {
    nextIndex += 1;
  }
  return {
    line: text2.slice(0, lineBreakIndex),
    rest: text2.slice(nextIndex)
  };
}
async function* iterateSseMessages(body, signal) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const state = { event: null, data: [], raw: [] };
  let buffer = "";
  try {
    while (true) {
      if (signal?.aborted) {
        throw new Error("Request was aborted");
      }
      const { value, done } = await reader.read();
      if (done) {
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      let consumed2 = consumeLine(buffer);
      while (consumed2) {
        buffer = consumed2.rest;
        const event = decodeSseLine(consumed2.line, state);
        if (event) {
          yield event;
        }
        consumed2 = consumeLine(buffer);
      }
    }
    buffer += decoder.decode();
    let consumed = consumeLine(buffer);
    while (consumed) {
      buffer = consumed.rest;
      const event = decodeSseLine(consumed.line, state);
      if (event) {
        yield event;
      }
      consumed = consumeLine(buffer);
    }
    if (buffer.length > 0) {
      const event = decodeSseLine(buffer, state);
      if (event) {
        yield event;
      }
    }
    const trailingEvent = flushSseEvent(state);
    if (trailingEvent) {
      yield trailingEvent;
    }
  } finally {
    reader.releaseLock();
  }
}
async function* iterateAnthropicEvents(response, signal) {
  if (!response.body) {
    throw new Error("Attempted to iterate over an Anthropic response with no body");
  }
  let sawMessageStart = false;
  let sawMessageEnd = false;
  for await (const sse of iterateSseMessages(response.body, signal)) {
    if (sse.event === "error") {
      throw new Error(sse.data);
    }
    if (!ANTHROPIC_MESSAGE_EVENTS.has(sse.event ?? "")) {
      continue;
    }
    try {
      const event = parseJsonWithRepair(sse.data);
      if (event.type === "message_start") {
        sawMessageStart = true;
      } else if (event.type === "message_stop") {
        sawMessageEnd = true;
      }
      yield event;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Could not parse Anthropic SSE event ${sse.event}: ${message}; data=${sse.data}; raw=${sse.raw.join("\\n")}`);
    }
  }
  if (sawMessageStart && !sawMessageEnd) {
    throw new Error("Anthropic stream ended before message_stop");
  }
}
var stream = (model, context, options) => {
  const stream4 = new AssistantMessageEventStream();
  const normalizedContext = resolveTranscript(context, getAnthropicCompat(model).supportsMidConvoSystemMessages);
  const currentTools = getCurrentTools(normalizedContext.messages);
  (async () => {
    const output = {
      role: "assistant",
      content: [],
      api: model.api,
      provider: model.provider,
      model: model.id,
      usage: {
        input: 0,
        output: 0,
        cacheRead: 0,
        cacheWrite: 0,
        totalTokens: 0,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
      },
      stopReason: "pending",
      timestamp: Date.now()
    };
    try {
      let client;
      let isOAuth;
      let usageModel = model;
      let inputTransformations;
      if (options?.client) {
        client = options.client;
        isOAuth = false;
      } else {
        const apiKey = options?.apiKey;
        const federation = getAnthropicFederation(model, apiKey, options?.headers, options?.env);
        if (!federation)
          assertRequestAuth(model.provider, apiKey, options?.headers);
        let copilotDynamicHeaders;
        if (model.provider === "github-copilot") {
          const hasImages = hasCopilotVisionInput(normalizedContext.messages);
          copilotDynamicHeaders = buildCopilotDynamicHeaders({
            messages: normalizedContext.messages,
            hasImages
          });
        }
        const cacheRetention = resolveCacheRetention(options?.cacheRetention, options?.env);
        const cacheSessionId = cacheRetention === "none" ? void 0 : options?.sessionId;
        const created = createClient(model, apiKey, options?.headers, options?.fetch, copilotDynamicHeaders, cacheSessionId, federation, options?.identity);
        client = created.client;
        isOAuth = created.isOAuthToken;
      }
      const requestOptions = {
        ...options?.signal ? { signal: options.signal } : {},
        ...options?.timeoutMs !== void 0 ? { timeout: options.timeoutMs } : {},
        maxRetries: 0
      };
      let disablePreferredStrictTools = false;
      let response;
      for (; ; ) {
        options?.signal?.throwIfAborted();
        const built = buildParams(model, normalizedContext, isOAuth, options, disablePreferredStrictTools);
        if (built.providerThinkingLevel)
          output.providerThinkingLevel = built.providerThinkingLevel;
        let params = built.params;
        const nextParams = await options?.onPayload?.(params, model);
        if (nextParams !== void 0) {
          params = { ...nextParams, stream: true };
        }
        try {
          response = await retryProviderRequest(() => client.beta.messages.create(params, requestOptions).asResponse(), {
            maxRetries: options?.maxRetries,
            maxRetryDelayMs: options?.maxRetryDelayMs,
            signal: options?.signal
          });
          break;
        } catch (error) {
          if (options?.signal?.aborted || disablePreferredStrictTools || !built.hasPreferredStrictTools || !(error instanceof Anthropic.APIError) || error.status !== 400 || error.type !== "invalid_request_error" || !isStrictToolLimitErrorMessage(error.message)) {
            throw error;
          }
          disablePreferredStrictTools = true;
          appendAssistantMessageDiagnostic(output, {
            type: "anthropic_strict_tools_fallback",
            timestamp: Date.now(),
            error: { message: error.message },
            details: { reason: "strict_tool_limits_exceeded" }
          });
        }
      }
      await options?.onResponse?.({ status: response.status, headers: headersToRecord(response.headers) }, model);
      stream4.push({ type: "start", partial: output });
      const openBlocks = /* @__PURE__ */ new Map();
      const openBlock = (anthropicIndex) => {
        const open = openBlocks.get(anthropicIndex);
        return open === void 0 ? void 0 : { ...open, block: output.content[open.contentIndex] };
      };
      for await (const event of iterateAnthropicEvents(response, options?.signal)) {
        await options?.onProviderStreamEvent?.(event, model);
        if (event.type === "message_start") {
          output.responseId = event.message.id;
          const transformations = event.message.input_transformations;
          if (Array.isArray(transformations))
            inputTransformations = transformations;
          const responseModel = event.message.model;
          if (responseModel !== model.id)
            output.responseModel = responseModel;
          const fallbackCost = responseModel === model.id ? void 0 : model.compat?.allowedFallbackModels?.find((fallback) => fallback.provider === model.provider && fallback.model === responseModel)?.cost;
          usageModel = fallbackCost ? { ...model, id: responseModel, cost: fallbackCost } : model;
          output.usage.input = event.message.usage.input_tokens || 0;
          output.usage.output = event.message.usage.output_tokens || 0;
          output.usage.cacheRead = event.message.usage.cache_read_input_tokens || 0;
          output.usage.cacheWrite = event.message.usage.cache_creation_input_tokens || 0;
          output.usage.cacheWrite1h = event.message.usage.cache_creation?.ephemeral_1h_input_tokens || 0;
          output.usage.totalTokens = output.usage.input + output.usage.output + output.usage.cacheRead + output.usage.cacheWrite;
          calculateCost(usageModel, output.usage);
        } else if (event.type === "content_block_start") {
          if (event.content_block.type === "fallback") {
            if (output.content.length > 0) {
              throw new Error("Anthropic performed an unsupported mid-output model fallback");
            }
            continue;
          }
          if (event.content_block.type === "text") {
            output.content.push({ type: "text", text: event.content_block.text ?? "" });
            openBlocks.set(event.index, { contentIndex: output.content.length - 1 });
            stream4.push({ type: "text_start", contentIndex: output.content.length - 1, partial: output });
          } else if (event.content_block.type === "thinking") {
            output.content.push({
              type: "thinking",
              thinking: event.content_block.thinking ?? "",
              thinkingSignature: event.content_block.signature ?? ""
            });
            openBlocks.set(event.index, { contentIndex: output.content.length - 1 });
            stream4.push({ type: "thinking_start", contentIndex: output.content.length - 1, partial: output });
          } else if (event.content_block.type === "redacted_thinking") {
            output.content.push({
              type: "thinking",
              thinking: "[Reasoning redacted]",
              thinkingSignature: event.content_block.data,
              redacted: true
            });
            openBlocks.set(event.index, { contentIndex: output.content.length - 1 });
            stream4.push({ type: "thinking_start", contentIndex: output.content.length - 1, partial: output });
          } else if (event.content_block.type === "tool_use") {
            output.content.push({
              type: "toolCall",
              id: event.content_block.id,
              name: isOAuth ? fromClaudeCodeName(event.content_block.name, currentTools) : event.content_block.name,
              arguments: event.content_block.input ?? {}
            });
            openBlocks.set(event.index, {
              contentIndex: output.content.length - 1,
              arguments: new ToolCallArgumentsStream()
            });
            stream4.push({ type: "toolcall_start", contentIndex: output.content.length - 1, partial: output });
          }
        } else if (event.type === "content_block_delta") {
          const open = openBlock(event.index);
          if (event.delta.type === "text_delta") {
            if (open?.block.type === "text") {
              open.block.text += event.delta.text;
              stream4.push({
                type: "text_delta",
                contentIndex: open.contentIndex,
                delta: event.delta.text,
                partial: output
              });
            }
          } else if (event.delta.type === "thinking_delta") {
            if (open?.block.type === "thinking") {
              open.block.thinking += event.delta.thinking;
              stream4.push({
                type: "thinking_delta",
                contentIndex: open.contentIndex,
                delta: event.delta.thinking,
                partial: output
              });
            }
          } else if (event.delta.type === "input_json_delta") {
            if (open?.block.type === "toolCall" && open.arguments !== void 0) {
              open.block.arguments = open.arguments.append(event.delta.partial_json);
              stream4.push({
                type: "toolcall_delta",
                contentIndex: open.contentIndex,
                delta: event.delta.partial_json,
                partial: output
              });
            }
          } else if (event.delta.type === "signature_delta") {
            if (open?.block.type === "thinking") {
              open.block.thinkingSignature = open.block.thinkingSignature || "";
              open.block.thinkingSignature += event.delta.signature;
            }
          }
        } else if (event.type === "content_block_stop") {
          const open = openBlock(event.index);
          openBlocks.delete(event.index);
          if (open) {
            const { block, contentIndex: index } = open;
            if (block.type === "text") {
              stream4.push({
                type: "text_end",
                contentIndex: index,
                content: block.text,
                partial: output
              });
            } else if (block.type === "thinking") {
              stream4.push({
                type: "thinking_end",
                contentIndex: index,
                content: block.thinking,
                partial: output
              });
            } else if (block.type === "toolCall" && open.arguments !== void 0) {
              Object.assign(block, open.arguments.finish());
              stream4.push({
                type: "toolcall_end",
                contentIndex: index,
                toolCall: block,
                partial: output
              });
            }
          }
        } else if (event.type === "message_delta") {
          const transformations = event.input_transformations;
          if (Array.isArray(transformations))
            inputTransformations = transformations;
          if (event.delta.stop_reason) {
            output.rawStopReason = event.delta.stop_reason;
            const stopReasonResult = mapStopReason2(event.delta.stop_reason, event.delta.stop_details);
            output.stopReason = stopReasonResult.stopReason;
            if (stopReasonResult.errorMessage) {
              output.errorMessage = stopReasonResult.errorMessage;
            }
          }
          if (event.usage) {
            if (event.usage.input_tokens != null) {
              output.usage.input = event.usage.input_tokens;
            }
            if (event.usage.output_tokens != null) {
              output.usage.output = event.usage.output_tokens;
            }
            if (event.usage.cache_read_input_tokens != null) {
              output.usage.cacheRead = event.usage.cache_read_input_tokens;
            }
            if (event.usage.cache_creation_input_tokens != null) {
              output.usage.cacheWrite = event.usage.cache_creation_input_tokens;
            }
            const cacheCreation = event.usage.cache_creation;
            if (cacheCreation?.ephemeral_1h_input_tokens != null) {
              output.usage.cacheWrite1h = cacheCreation.ephemeral_1h_input_tokens;
            }
            const thinkingTokens = event.usage.output_tokens_details?.thinking_tokens;
            if (thinkingTokens != null) {
              output.usage.reasoning = thinkingTokens;
            }
          }
          output.usage.totalTokens = output.usage.input + output.usage.output + output.usage.cacheRead + output.usage.cacheWrite;
          calculateCost(usageModel, output.usage);
          if (isOpenRouterModel(model) && event.usage) {
            applyOpenRouterReportedCost(output.usage, event.usage);
          }
        }
      }
      if (options?.signal?.aborted) {
        throw new Error("Request was aborted");
      }
      if (output.stopReason === "pending") {
        throw new Error("Anthropic stream ended without a stop reason");
      }
      if (output.stopReason === "aborted" || output.stopReason === "error") {
        throw new Error(output.errorMessage || "An unknown error occurred");
      }
      if (inputTransformations && inputTransformations.length > 0) {
        appendAssistantMessageDiagnostic(output, {
          type: "anthropic_input_transformations",
          timestamp: Date.now(),
          details: {
            transformations: inputTransformations.map((transformation) => ({
              type: transformation.type ?? void 0,
              path: transformation.path ?? void 0,
              reason: transformation.reason ?? void 0
            }))
          }
        });
      }
      stream4.push({ type: "done", reason: output.stopReason, message: output });
      stream4.end();
    } catch (error) {
      output.stopReason = options?.signal?.aborted ? "aborted" : "error";
      output.errorMessage = error instanceof Error ? error.message : JSON.stringify(error);
      stream4.push({ type: "error", reason: output.stopReason, error: output });
      stream4.end();
    }
  })();
  return stream4;
};
function mapThinkingLevelToEffort(model, level) {
  const mapped = level ? model.thinkingLevelMap?.[level] : void 0;
  if (typeof mapped === "string")
    return mapped;
  switch (level) {
    case "minimal":
    case "low":
      return "low";
    case "medium":
      return "medium";
    case "high":
      return "high";
    default:
      return "high";
  }
}
var streamSimple = (model, context, options) => {
  if (!getAnthropicFederation(model, options?.apiKey, options?.headers, options?.env)) {
    assertRequestAuth(model.provider, options?.apiKey, options?.headers);
  }
  const base = {
    ...buildBaseOptions(model, context, options, options?.apiKey),
    toolChoice: options?.toolChoice
  };
  if (!options?.reasoning) {
    return stream(model, context, {
      ...base,
      thinkingEnabled: false
    });
  }
  if (model.compat?.forceAdaptiveThinking === true) {
    const effort = mapThinkingLevelToEffort(model, options.reasoning);
    return stream(model, context, {
      ...base,
      thinkingEnabled: true,
      effort
    });
  }
  const adjusted = adjustMaxTokensForThinking(base.maxTokens, model.maxTokens, options.reasoning, options.thinkingBudgets);
  const maxTokens = clampMaxTokensToContext(model, context, adjusted.maxTokens);
  return stream(model, context, {
    ...base,
    maxTokens,
    thinkingEnabled: true,
    thinkingBudgetTokens: Math.min(adjusted.thinkingBudget, Math.max(0, maxTokens - 1024))
  });
};
function isOAuthToken(apiKey) {
  return apiKey.includes("sk-ant-oat");
}
function createClient(model, apiKey, optionsHeaders, fetch, dynamicHeaders, sessionId, federation, identity) {
  if (model.provider === "github-copilot") {
    const client2 = new PiAnthropic({
      apiKey: null,
      authToken: apiKey ?? null,
      baseURL: model.baseUrl,
      dangerouslyAllowBrowser: true,
      fetch,
      defaultHeaders: mergeHeaders(getIdentityHeaders(model, identity), {
        accept: "application/json",
        "anthropic-dangerous-direct-browser-access": "true"
      }, model.headers, dynamicHeaders, optionsHeaders)
    });
    return { client: client2, isOAuthToken: false };
  }
  if (apiKey && isOAuthToken(apiKey)) {
    const client2 = new PiAnthropic({
      apiKey: null,
      authToken: apiKey,
      baseURL: model.baseUrl,
      dangerouslyAllowBrowser: true,
      fetch,
      defaultHeaders: mergeHeaders({
        accept: "application/json",
        "anthropic-dangerous-direct-browser-access": "true",
        "user-agent": `claude-cli/${claudeCodeVersion}`,
        "x-app": "cli"
      }, model.headers, optionsHeaders)
    });
    return { client: client2, isOAuthToken: true };
  }
  const compat = getAnthropicCompat(model);
  const sessionAffinityHeaders = {};
  if (sessionId && compat.sendSessionAffinityHeaders) {
    const header = compat.sessionAffinityFormat === "openrouter" ? "x-session-id" : "x-session-affinity";
    sessionAffinityHeaders[header] = sessionId;
  }
  const defaultHeaders = mergeHeaders(getIdentityHeaders(model, identity), {
    accept: "application/json",
    "anthropic-dangerous-direct-browser-access": "true"
  }, sessionAffinityHeaders, model.headers, optionsHeaders);
  if (federation) {
    const key = JSON.stringify([model.baseUrl, federation]);
    if (federationClient?.key !== key || federationClient.fetch !== fetch) {
      const client2 = new PiAnthropic({
        apiKey: null,
        authToken: null,
        config: federation,
        baseURL: model.baseUrl,
        dangerouslyAllowBrowser: true,
        fetch
      });
      federationClient = { key, fetch, client: client2 };
    }
    return { client: federationClient.client.withOptions({ defaultHeaders }), isOAuthToken: false };
  }
  const client = new PiAnthropic({
    apiKey: apiKey ?? null,
    authToken: null,
    baseURL: model.baseUrl,
    dangerouslyAllowBrowser: true,
    fetch,
    defaultHeaders
  });
  return { client, isOAuthToken: false };
}
function getBetaFeatures(model, context, isOAuthToken2, nativeToolChanges, options) {
  let configuredFeatures;
  for (const headers of [model.headers, options?.headers]) {
    for (const [name2, value] of Object.entries(headers ?? {})) {
      if (name2.toLowerCase() === "anthropic-beta")
        configuredFeatures = value;
    }
  }
  if (configuredFeatures === null)
    return [];
  if (configuredFeatures !== void 0) {
    return [
      ...new Set(configuredFeatures.split(",").map((feature) => feature.trim()).filter((feature) => feature.length > 0))
    ];
  }
  const features = [];
  if (isOAuthToken2)
    features.push("claude-code-20250219", "oauth-2025-04-20");
  if (shouldUseFineGrainedToolStreamingBeta(model, context))
    features.push(FINE_GRAINED_TOOL_STREAMING_BETA);
  if (model.reasoning && options?.thinkingEnabled === true && (options.interleavedThinking ?? true) && model.compat?.forceAdaptiveThinking !== true) {
    features.push(INTERLEAVED_THINKING_BETA);
  }
  if (shouldUseServerSideFallbackBeta(model))
    features.push(SERVER_SIDE_FALLBACK_BETA);
  if (model.compat?.supportsMidConvoEffort === true) {
    features.push(MID_CONVERSATION_OUTPUT_CONFIG_BETA, THINKING_BINDING_CONTROLS_BETA);
  }
  if (nativeToolChanges)
    features.push(INLINE_TOOLS_BETA);
  return [...new Set(features)];
}
function buildParams(model, context, isOAuthToken2, options, disablePreferredStrictTools = false) {
  const { cacheControl } = getCacheControl(model, options?.cacheRetention, options?.env);
  const compat = getAnthropicCompat(model);
  const initialSystemMessage = getInitialSystemMessage(context.messages);
  const initialSystemText = initialSystemMessage ? getSystemMessageText(initialSystemMessage) : "";
  const transformedMessages = transformMessages(context.messages, model, normalizeToolCallId);
  const conversationMessages = initialSystemMessage ? transformedMessages.slice(1) : transformedMessages;
  let hasPreferredStrictTools = false;
  const convertToolDefinitions = (tools, toolCacheControl2) => {
    const definitions = convertTools(tools, isOAuthToken2, compat.supportsEagerToolInputStreaming, compat.supportsStrictTools, toolCacheControl2, disablePreferredStrictTools);
    if (definitions.some((definition, index) => definition.strict === true && prefersJsonSchemaStrictSampling(tools[index]))) {
      hasPreferredStrictTools = true;
    }
    return definitions;
  };
  const initialTools = initialSystemMessage?.toolsAdded ?? [];
  const nativeToolChanges = compat.supportsMidConvoSystemMessages && compat.supportsMidConvoToolChanges && initialTools.length > 0;
  const thinkingDisabled = model.reasoning && options?.thinkingEnabled === false && model.thinkingLevelMap?.off !== null;
  const effortMessages = model.compat?.supportsMidConvoEffort === true && !thinkingDisabled;
  const converted = convertMessages(conversationMessages, isOAuthToken2, cacheControl, compat.allowEmptySignature, effortMessages ? model.provider : void 0, nativeToolChanges ? convertToolDefinitions : void 0);
  const activeEffort = options?.effort ?? "high";
  const betaFeatures = getBetaFeatures(model, context, isOAuthToken2, nativeToolChanges, options);
  const params = {
    model: model.id,
    messages: effortMessages ? insertThinkingLevelMessages(converted, activeEffort) : converted.messages,
    max_tokens: options?.maxTokens ?? model.maxTokens,
    stream: true,
    ...betaFeatures.length > 0 ? { betas: betaFeatures } : {}
  };
  if (isOAuthToken2) {
    params.system = [
      {
        type: "text",
        text: "You are Claude Code, Anthropic's official CLI for Claude.",
        ...cacheControl ? { cache_control: cacheControl } : {}
      }
    ];
    if (initialSystemText) {
      params.system.push({
        type: "text",
        text: sanitizeSurrogates(initialSystemText),
        ...cacheControl ? { cache_control: cacheControl } : {}
      });
    }
  } else if (initialSystemText) {
    params.system = [
      {
        type: "text",
        text: sanitizeSurrogates(initialSystemText),
        ...cacheControl ? { cache_control: cacheControl } : {}
      }
    ];
  }
  if (options?.temperature !== void 0 && !options?.thinkingEnabled && model.compat?.supportsMidConvoEffort !== true && compat.supportsTemperature) {
    params.temperature = options.temperature;
  }
  const toolCacheControl = compat.supportsCacheControlOnTools ? cacheControl : void 0;
  if (nativeToolChanges) {
    params.tools = [...convertToolDefinitions(initialTools, toolCacheControl), DEFERRED_TOOL_PLACEHOLDER];
  } else {
    const tools = getCurrentTools(context.messages);
    if (tools.length > 0) {
      params.tools = convertToolDefinitions(tools, toolCacheControl);
    }
  }
  if (thinkingDisabled) {
    params.thinking = { type: "disabled" };
  } else if (effortMessages) {
    params.thinking = {
      type: "adaptive",
      display: options?.thinkingDisplay ?? "summarized",
      block_binding: { prefix_mismatch_behavior: "drop_block" }
    };
    params.output_config = { effort: "low" };
  } else if (model.reasoning && options?.thinkingEnabled) {
    const display = options.thinkingDisplay ?? "summarized";
    if (model.compat?.forceAdaptiveThinking === true) {
      params.thinking = { type: "adaptive", display };
      if (options.effort) {
        params.output_config = { effort: options.effort };
      }
    } else {
      params.thinking = {
        type: "enabled",
        budget_tokens: options.thinkingBudgetTokens || 1024,
        display
      };
    }
  }
  if (options?.metadata) {
    const userId = options.metadata.user_id;
    if (typeof userId === "string") {
      params.metadata = { user_id: userId };
    }
  }
  if (options?.toolChoice) {
    if (typeof options.toolChoice === "string") {
      params.tool_choice = { type: options.toolChoice };
    } else {
      params.tool_choice = options.toolChoice;
    }
  }
  const allowedFallbackModels = model.compat?.allowedFallbackModels;
  if (allowedFallbackModels && allowedFallbackModels.length > 0) {
    params.fallbacks = allowedFallbackModels.map((fallback) => ({ model: fallback.model }));
  }
  return { params, hasPreferredStrictTools, providerThinkingLevel: effortMessages ? activeEffort : void 0 };
}
function normalizeToolCallId(id) {
  return id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64);
}
function convertToolResult(msg, content = msg.content) {
  return {
    type: "tool_result",
    tool_use_id: msg.toolCallId,
    content: convertContentBlocks(content),
    is_error: msg.isError
  };
}
function convertMessages(transformedMessages, isOAuthToken2, cacheControl, allowEmptySignature = false, managedProvider, convertToolDefinitions) {
  const params = [];
  const assistantLevels = /* @__PURE__ */ new Map();
  const pendingSystemMessages = [];
  const flushPendingSystemMessages = () => {
    params.push(...pendingSystemMessages);
    pendingSystemMessages.length = 0;
  };
  for (let i = 0; i < transformedMessages.length; i++) {
    const msg = transformedMessages[i];
    if (msg.role === "system") {
      const text2 = renderSystemMessageUpdate(msg);
      const blocks = [];
      if (text2.length > 0)
        blocks.push({ type: "text", text: sanitizeSurrogates(text2) });
      if (convertToolDefinitions) {
        const added = msg.toolsAdded ?? [];
        const redefined = new Set(added.map((tool) => tool.name));
        for (const tool of msg.toolsRemoved ?? []) {
          if (redefined.has(tool.name))
            continue;
          blocks.push({
            type: "tool_removal",
            tool: { type: "tool_reference", name: isOAuthToken2 ? toClaudeCodeName(tool.name) : tool.name }
          });
        }
        for (const definition of convertToolDefinitions(added)) {
          blocks.push({ type: "tool_addition", tool: { type: "tool_definition", definition } });
        }
      }
      if (blocks.length > 0)
        pendingSystemMessages.push({ role: "system", content: blocks });
    } else if (msg.role === "user") {
      if (typeof msg.content === "string") {
        if (msg.content.trim().length > 0) {
          params.push({
            role: "user",
            content: sanitizeSurrogates(msg.content)
          });
        }
      } else {
        const blocks = msg.content.map((item) => {
          if (item.type === "text") {
            return {
              type: "text",
              text: sanitizeSurrogates(item.text)
            };
          } else {
            return convertImageBlock(item);
          }
        });
        const filteredBlocks = blocks.filter((b) => {
          if (b.type === "text") {
            return b.text.trim().length > 0;
          }
          return true;
        });
        if (filteredBlocks.length === 0)
          continue;
        params.push({
          role: "user",
          content: filteredBlocks
        });
      }
    } else if (msg.role === "assistant") {
      const blocks = [];
      for (const block of msg.content) {
        if (block.type === "text") {
          if (block.text.trim().length === 0)
            continue;
          blocks.push({
            type: "text",
            text: sanitizeSurrogates(block.text)
          });
        } else if (block.type === "thinking") {
          if (block.redacted) {
            blocks.push({
              type: "redacted_thinking",
              data: block.thinkingSignature
            });
            continue;
          }
          const thinkingSignature = block.thinkingSignature;
          const hasThinkingSignature = !!thinkingSignature && thinkingSignature.trim().length > 0;
          if (block.thinking.trim().length === 0 && !hasThinkingSignature)
            continue;
          if (!hasThinkingSignature) {
            blocks.push(allowEmptySignature ? {
              type: "thinking",
              thinking: sanitizeSurrogates(block.thinking),
              signature: ""
            } : {
              type: "text",
              text: sanitizeSurrogates(block.thinking)
            });
          } else {
            blocks.push({
              type: "thinking",
              thinking: sanitizeSurrogates(block.thinking),
              signature: thinkingSignature
            });
          }
        } else if (block.type === "toolCall") {
          blocks.push({
            type: "tool_use",
            id: block.id,
            name: isOAuthToken2 ? toClaudeCodeName(block.name) : block.name,
            input: block.arguments ?? {}
          });
        }
      }
      if (blocks.length === 0)
        continue;
      flushPendingSystemMessages();
      const messageIndex = params.length;
      params.push({
        role: "assistant",
        content: blocks
      });
      if (managedProvider !== void 0 && msg.api === "anthropic-messages" && msg.provider === managedProvider && isAnthropicEffort(msg.providerThinkingLevel)) {
        assistantLevels.set(messageIndex, msg.providerThinkingLevel);
      }
    } else if (msg.role === "toolResult") {
      const toolResults = [];
      const errorImages = [];
      let j = i;
      while (j < transformedMessages.length && transformedMessages[j].role === "toolResult") {
        const toolMsg = transformedMessages[j];
        const split = splitErrorToolResultImages(toolMsg);
        toolResults.push(convertToolResult(toolMsg, split?.content));
        if (split) {
          errorImages.push({ type: "text", text: split.caption }, ...split.images.map(convertImageBlock));
        }
        j++;
      }
      i = j - 1;
      params.push({
        role: "user",
        content: [...toolResults, ...errorImages]
      });
    }
  }
  flushPendingSystemMessages();
  if (cacheControl && params.length > 0) {
    const lastMessage = params[params.length - 1];
    if (lastMessage.role === "user" || lastMessage.role === "system") {
      if (Array.isArray(lastMessage.content)) {
        const lastBlock = lastMessage.content[lastMessage.content.length - 1];
        if (lastBlock && (lastBlock.type === "text" || lastBlock.type === "image" || lastBlock.type === "tool_result" || lastBlock.type === "tool_addition" || lastBlock.type === "tool_removal")) {
          lastBlock.cache_control = cacheControl;
        }
      } else if (typeof lastMessage.content === "string") {
        lastMessage.content = [
          {
            type: "text",
            text: lastMessage.content,
            cache_control: cacheControl
          }
        ];
      }
    }
  }
  return { messages: params, assistantLevels };
}
function isAnthropicEffort(value) {
  return value === "low" || value === "medium" || value === "high" || value === "xhigh" || value === "max";
}
function insertThinkingLevelMessages(converted, activeEffort) {
  const messages = [];
  for (let index = 0; index < converted.messages.length; index++) {
    const historicalEffort = converted.assistantLevels.get(index);
    if (historicalEffort !== void 0) {
      messages.push({ role: "system", content: [], output_config: { effort: historicalEffort } });
    }
    messages.push(converted.messages[index]);
  }
  messages.push({ role: "system", content: [], output_config: { effort: activeEffort } });
  return messages;
}
function shouldUseFineGrainedToolStreamingBeta(model, context) {
  return getCurrentTools(context.messages).length > 0 && !getAnthropicCompat(model).supportsEagerToolInputStreaming;
}
var ANTHROPIC_STRICT_UNSUPPORTED_KEYWORDS = /* @__PURE__ */ new Set([
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  "maxItems",
  "uniqueItems",
  "minContains",
  "maxContains",
  "minProperties",
  "maxProperties"
]);
var ANTHROPIC_STRICT_STRING_FORMATS = /* @__PURE__ */ new Set([
  "date-time",
  "time",
  "date",
  "duration",
  "email",
  "hostname",
  "uri",
  "ipv4",
  "ipv6",
  "uuid"
]);
var isAnthropicStrictUnsupportedKeyword = (key, value) => {
  if (ANTHROPIC_STRICT_UNSUPPORTED_KEYWORDS.has(key))
    return true;
  if (key === "minItems")
    return value !== 0 && value !== 1;
  if (key === "format")
    return typeof value !== "string" || !ANTHROPIC_STRICT_STRING_FORMATS.has(value);
  return false;
};
function convertTools(tools, isOAuthToken2, supportsEagerToolInputStreaming, supportsStrictTools, cacheControl, disablePreferredStrictTools = false) {
  if (!tools)
    return [];
  return tools.map((tool, index) => {
    const strict = disablePreferredStrictTools && prefersJsonSchemaStrictSampling(tool) ? void 0 : resolveJsonSchemaStrictSampling(tool, supportsStrictTools, isAnthropicStrictUnsupportedKeyword);
    const parameters = getJsonSchemaToolParameters(tool, strict);
    const schema = parameters;
    const legacyInputSchema = {
      type: "object",
      properties: schema.properties ?? {},
      required: schema.required ?? []
    };
    const inputSchema = strict === true ? {
      ...parameters,
      ...legacyInputSchema
    } : legacyInputSchema;
    return {
      name: isOAuthToken2 ? toClaudeCodeName(tool.name) : tool.name,
      description: tool.description,
      ...supportsEagerToolInputStreaming ? { eager_input_streaming: true } : {},
      ...strict === true ? { strict: true } : {},
      input_schema: inputSchema,
      ...cacheControl && index === tools.length - 1 ? { cache_control: cacheControl } : {}
    };
  });
}
function mapStopReason2(reason, stopDetails) {
  switch (reason) {
    case "end_turn":
      return { stopReason: "stop" };
    case "max_tokens":
      return { stopReason: "length" };
    case "tool_use":
      return { stopReason: "toolUse" };
    case "refusal":
      return {
        stopReason: "error",
        errorMessage: stopDetails?.explanation || `The model refused to complete the request`
      };
    case "pause_turn":
      return { stopReason: "stop" };
    case "stop_sequence":
      return { stopReason: "stop" };
    // We don't supply stop sequences, so this should never happen
    case "sensitive":
      return { stopReason: "error", errorMessage: "Provider stopped with: sensitive" };
    default:
      throw new Error(`Unhandled stop reason: ${reason}`);
  }
}

// node_modules/commandcode-pi-ai/dist/api/openai-completions.js
var openai_completions_exports = {};
__export(openai_completions_exports, {
  convertMessages: () => convertMessages2,
  stream: () => stream2,
  streamSimple: () => streamSimple2
});
import OpenAI from "openai";

// node_modules/commandcode-pi-ai/dist/utils/error-body.js
var MAX_PROVIDER_ERROR_BODY_CHARS = 4e3;
function normalizeProviderError(error) {
  if (!(error instanceof Error)) {
    return { message: safeJsonStringify2(error), messageCarriesBody: false };
  }
  const sdkError = error;
  const status = extractStatus(sdkError);
  const body = extractBody(sdkError);
  const messageCarriesBody = body === void 0 || error.message.includes(body);
  return {
    status,
    body,
    message: error.message,
    messageCarriesBody
  };
}
function extractStatus(error) {
  if (typeof error.statusCode === "number")
    return error.statusCode;
  if (typeof error.status === "number")
    return error.status;
  if (typeof error.$metadata?.httpStatusCode === "number")
    return error.$metadata.httpStatusCode;
  if (typeof error.$response?.statusCode === "number")
    return error.$response.statusCode;
  return void 0;
}
function extractBody(error) {
  const bodyText = pickBodyText(error);
  if (bodyText === void 0)
    return void 0;
  const trimmed = bodyText.trim();
  if (trimmed.length === 0)
    return void 0;
  return truncateErrorText(trimmed, MAX_PROVIDER_ERROR_BODY_CHARS);
}
function pickBodyText(error) {
  if (typeof error.body === "string")
    return error.body;
  if (isPlainNonEmptyObject(error.error))
    return safeJsonStringify2(error.error);
  const responseBody = error.$response?.body;
  if (typeof responseBody === "string")
    return responseBody;
  if (isReadableStreamLike(responseBody))
    return void 0;
  if (isPlainNonEmptyObject(responseBody))
    return safeJsonStringify2(responseBody);
  return void 0;
}
function isReadableStreamLike(value) {
  return typeof value === "object" && value !== null && "pipe" in value && typeof value.pipe === "function";
}
function isPlainNonEmptyObject(value) {
  if (typeof value !== "object" || value === null)
    return false;
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    return false;
  return Object.keys(value).length > 0;
}
function formatProviderError(norm, prefix) {
  if (norm.messageCarriesBody || norm.status === void 0 || norm.body === void 0) {
    return prefix !== void 0 && norm.status !== void 0 ? `${prefix} (${norm.status}): ${norm.message}` : norm.message;
  }
  return prefix !== void 0 ? `${prefix} (${norm.status}): ${norm.body}` : `${norm.status}: ${norm.body}`;
}
function truncateErrorText(text2, maxChars) {
  if (text2.length <= maxChars)
    return text2;
  return `${ownedSlice(text2, 0, maxChars)}... [truncated ${text2.length - maxChars} chars]`;
}
function safeJsonStringify2(value) {
  try {
    const serialized = JSON.stringify(value);
    return serialized === void 0 ? String(value) : serialized;
  } catch {
    return String(value);
  }
}

// node_modules/commandcode-pi-ai/dist/utils/hash.js
function shortHash(str) {
  let h1 = 3735928559;
  let h2 = 1103547991;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
}

// node_modules/commandcode-pi-ai/dist/api/openai-prompt-cache.js
var OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH = 64;
function clampOpenAIPromptCacheKey(key) {
  if (key === void 0)
    return void 0;
  const chars = Array.from(key);
  if (chars.length <= OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH)
    return key;
  return chars.slice(0, OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH).join("");
}

// node_modules/commandcode-pi-ai/dist/api/openai-completions.js
function hasHeader2(headers, name2) {
  if (!headers)
    return false;
  const expected = name2.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === expected && value !== null && value.trim().length > 0)
      return true;
  }
  return false;
}
function getClientApiKey(provider, apiKey, headers) {
  if (apiKey)
    return apiKey;
  if (hasHeader2(headers, "authorization") || hasHeader2(headers, "cf-aig-authorization"))
    return "unused";
  throw new Error(`No API key for provider: ${provider}`);
}
function hasToolHistory(messages) {
  for (const msg of messages) {
    if (msg.role === "toolResult") {
      return true;
    }
    if (msg.role === "assistant") {
      if (msg.content.some((block) => block.type === "toolCall")) {
        return true;
      }
    }
  }
  return false;
}
function isTextContentBlock(block) {
  return block.type === "text";
}
function isThinkingContentBlock(block) {
  return block.type === "thinking";
}
function isToolCallBlock(block) {
  return block.type === "toolCall";
}
function isImageContentBlock(block) {
  return block.type === "image";
}
function isReasoningDetailObject(detail) {
  return typeof detail === "object" && detail !== null && !Array.isArray(detail);
}
function hasValidCommonReasoningDetailFields(candidate) {
  return (candidate.id === void 0 || candidate.id === null || typeof candidate.id === "string") && (candidate.format === void 0 || typeof candidate.format === "string") && (candidate.index === void 0 || typeof candidate.index === "number");
}
function isOpenAIReasoningDetail(detail) {
  if (!isReasoningDetailObject(detail) || !hasValidCommonReasoningDetailFields(detail)) {
    return false;
  }
  switch (detail.type) {
    case "reasoning.summary":
      return typeof detail.summary === "string";
    case "reasoning.encrypted":
      return typeof detail.data === "string";
    case "reasoning.text":
      return typeof detail.text === "string" && (detail.signature === void 0 || detail.signature === null || typeof detail.signature === "string");
    default:
      return false;
  }
}
function parseOpenAIReasoningDetails(signature) {
  if (!signature)
    return void 0;
  try {
    const parsed = JSON.parse(signature);
    return Array.isArray(parsed) && parsed.length > 0 && parsed.every(isOpenAIReasoningDetail) ? parsed : void 0;
  } catch {
    return void 0;
  }
}
function parseLegacyEncryptedReasoningDetail(signature) {
  if (!signature)
    return void 0;
  try {
    const parsed = JSON.parse(signature);
    return isOpenAIReasoningDetail(parsed) && parsed.type === "reasoning.encrypted" && typeof parsed.id === "string" && parsed.id.length > 0 && parsed.data.length > 0 ? parsed : void 0;
  } catch {
    return void 0;
  }
}
function fillMissingCommonReasoningDetailFields(target, source) {
  target.id ??= source.id;
  target.format ||= source.format;
  target.index ??= source.index;
}
function appendOpenAIReasoningDetail(details, detail) {
  const lastDetail = details[details.length - 1];
  if (detail.type === "reasoning.text" && lastDetail?.type === "reasoning.text") {
    lastDetail.text += detail.text;
    lastDetail.signature ||= detail.signature;
    fillMissingCommonReasoningDetailFields(lastDetail, detail);
    return;
  }
  if (detail.type === "reasoning.summary" && lastDetail?.type === "reasoning.summary") {
    lastDetail.summary += detail.summary;
    fillMissingCommonReasoningDetailFields(lastDetail, detail);
    return;
  }
  details.push({ ...detail });
}
var OPENAI_COMPLETIONS_REASONING_FIELDS = ["reasoning", "reasoning_content", "reasoning_text"];
function isOpenAICompletionsReasoningField(field) {
  return OPENAI_COMPLETIONS_REASONING_FIELDS.includes(field);
}
function resolveCacheRetention2(cacheRetention, env) {
  if (cacheRetention) {
    return cacheRetention;
  }
  if (getProviderEnvValue("PI_CACHE_RETENTION", env) === "long") {
    return "long";
  }
  return "short";
}
var stream2 = (model, context, options) => {
  const stream4 = new AssistantMessageEventStream();
  const normalizedContext = resolveTranscript(context, getCompat(model).supportsMidConvoSystemMessages);
  (async () => {
    const output = {
      role: "assistant",
      content: [],
      api: model.api,
      provider: model.provider,
      model: model.id,
      usage: {
        input: 0,
        output: 0,
        cacheRead: 0,
        cacheWrite: 0,
        totalTokens: 0,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
      },
      stopReason: "pending",
      timestamp: Date.now()
    };
    let streamedReasoningDetails;
    const applyStreamedReasoningDetails = (block) => {
      if (streamedReasoningDetails !== void 0) {
        block.thinkingSignature = JSON.stringify(streamedReasoningDetails);
      }
    };
    try {
      const apiKey = getClientApiKey(model.provider, options?.apiKey, options?.headers);
      const compat = getCompat(model);
      const grammarToolInputProperties = createGrammarToolInputProperties(getDeclaredTools(normalizedContext.messages), compat.supportsOpenAIGrammarTools);
      const cacheRetention = resolveCacheRetention2(options?.cacheRetention, options?.env);
      const cacheSessionId = cacheRetention === "none" ? void 0 : options?.sessionId;
      const client = createClient2(model, normalizedContext, apiKey, options?.headers, options?.identity, options?.fetch, cacheSessionId, compat);
      let params = buildParams2(model, normalizedContext, options, compat, cacheRetention, grammarToolInputProperties);
      const nextParams = await options?.onPayload?.(params, model);
      if (nextParams !== void 0) {
        params = nextParams;
      }
      const requestOptions = {
        ...options?.signal ? { signal: options.signal } : {},
        ...options?.timeoutMs !== void 0 ? { timeout: options.timeoutMs } : {},
        maxRetries: 0
      };
      const { data: openaiStream, response } = await retryProviderRequest(() => client.chat.completions.create(params, requestOptions).withResponse(), {
        maxRetries: options?.maxRetries,
        maxRetryDelayMs: options?.maxRetryDelayMs,
        signal: options?.signal
      });
      await options?.onResponse?.({ status: response.status, headers: headersToRecord(response.headers) }, model);
      stream4.push({ type: "start", partial: output });
      let textBlock = null;
      let thinkingBlock = null;
      let hasFinishReason = false;
      const toolCallBlocksByIndex = /* @__PURE__ */ new Map();
      const toolCallBlocksById = /* @__PURE__ */ new Map();
      const toolCallStates = /* @__PURE__ */ new Map();
      const blocks = output.content;
      const getContentIndex = (block) => blocks.indexOf(block);
      const customInput2 = (property) => ({
        kind: "custom",
        property,
        buffer: { input: "", started: false, closed: false }
      });
      const finishBlock = (block) => {
        const contentIndex = getContentIndex(block);
        if (contentIndex === -1) {
          return;
        }
        if (block.type === "text") {
          stream4.push({
            type: "text_end",
            contentIndex,
            content: block.text,
            partial: output
          });
        } else if (block.type === "thinking") {
          applyStreamedReasoningDetails(block);
          stream4.push({
            type: "thinking_end",
            contentIndex,
            content: block.thinking,
            partial: output
          });
        } else if (block.type === "toolCall") {
          const input = toolCallStates.get(block).input;
          toolCallStates.delete(block);
          if (input.kind === "custom") {
            const delta = closeGrammarToolInputJson(input.buffer, input.property, void 0);
            if (delta !== void 0) {
              stream4.push({
                type: "toolcall_delta",
                contentIndex,
                delta,
                partial: output
              });
            }
          } else {
            Object.assign(block, input.arguments.finish());
          }
          stream4.push({
            type: "toolcall_end",
            contentIndex,
            toolCall: block,
            partial: output
          });
        }
      };
      const ensureTextBlock = () => {
        if (!textBlock) {
          textBlock = { type: "text", text: "" };
          blocks.push(textBlock);
          stream4.push({ type: "text_start", contentIndex: getContentIndex(textBlock), partial: output });
        }
        return textBlock;
      };
      const ensureThinkingBlock = (thinkingSignature) => {
        if (!thinkingBlock) {
          thinkingBlock = {
            type: "thinking",
            thinking: "",
            thinkingSignature
          };
          blocks.push(thinkingBlock);
          stream4.push({ type: "thinking_start", contentIndex: getContentIndex(thinkingBlock), partial: output });
        }
        return thinkingBlock;
      };
      const ensureToolCallBlock = (toolCall) => {
        const streamIndex = typeof toolCall.index === "number" ? toolCall.index : void 0;
        const name2 = toolCall.function?.name ?? toolCall.custom?.name ?? "";
        let block = streamIndex !== void 0 ? toolCallBlocksByIndex.get(streamIndex) : void 0;
        if (!block && toolCall.id) {
          block = toolCallBlocksById.get(toolCall.id);
        }
        if (!block) {
          const customInputProperty = toolCall.custom && !toolCall.function ? grammarToolInputProperties.get(name2) ?? "input" : void 0;
          block = {
            type: "toolCall",
            id: toolCall.id || "",
            name: name2,
            arguments: customInputProperty !== void 0 ? { [customInputProperty]: "" } : {}
          };
          toolCallStates.set(block, {
            streamIndex,
            input: customInputProperty !== void 0 ? customInput2(customInputProperty) : { kind: "json", arguments: new ToolCallArgumentsStream() }
          });
          if (streamIndex !== void 0) {
            toolCallBlocksByIndex.set(streamIndex, block);
          }
          if (toolCall.id) {
            toolCallBlocksById.set(toolCall.id, block);
          }
          blocks.push(block);
          stream4.push({
            type: "toolcall_start",
            contentIndex: getContentIndex(block),
            partial: output
          });
        }
        const state = toolCallStates.get(block);
        if (streamIndex !== void 0 && state.streamIndex === void 0) {
          state.streamIndex = streamIndex;
          toolCallBlocksByIndex.set(streamIndex, block);
        }
        if (toolCall.id) {
          toolCallBlocksById.set(toolCall.id, block);
        }
        if (!block.name && name2) {
          block.name = name2;
        }
        if (toolCall.custom && !toolCall.function && state.input.kind !== "custom") {
          const customInputProperty = grammarToolInputProperties.get(block.name) ?? "input";
          block.arguments = { [customInputProperty]: "" };
          state.input = customInput2(customInputProperty);
        }
        return { block, state };
      };
      for await (const chunk of openaiStream) {
        await options?.onProviderStreamEvent?.(chunk, model);
        if (!chunk || typeof chunk !== "object")
          continue;
        output.responseId ||= chunk.id;
        if (typeof chunk.model === "string" && chunk.model.length > 0 && chunk.model !== model.id) {
          output.responseModel ||= chunk.model;
        }
        if (chunk.usage) {
          output.usage = parseChunkUsage(chunk.usage, model);
        }
        const choice = Array.isArray(chunk.choices) ? chunk.choices[0] : void 0;
        if (!choice)
          continue;
        if (!chunk.usage && choice.usage) {
          output.usage = parseChunkUsage(choice.usage, model);
        }
        if (choice.finish_reason) {
          output.rawStopReason = choice.finish_reason;
          const finishReasonResult = mapStopReason3(choice.finish_reason);
          output.stopReason = finishReasonResult.stopReason;
          if (finishReasonResult.errorMessage) {
            output.errorMessage = finishReasonResult.errorMessage;
          }
          hasFinishReason = true;
        }
        if (choice.delta) {
          const reasoningFields = ["reasoning_content", "reasoning", "reasoning_text"];
          const deltaFields = choice.delta;
          let foundReasoningField = null;
          for (const field of reasoningFields) {
            const value = deltaFields[field];
            if (typeof value === "string" && value.length > 0) {
              foundReasoningField = field;
              break;
            }
          }
          if (foundReasoningField) {
            const delta = deltaFields[foundReasoningField];
            if (typeof delta === "string" && delta.length > 0) {
              const thinkingSignature = model.provider === "opencode-go" && foundReasoningField === "reasoning" ? "reasoning_content" : foundReasoningField;
              const block = ensureThinkingBlock(thinkingSignature);
              block.thinking += delta;
              stream4.push({
                type: "thinking_delta",
                contentIndex: getContentIndex(block),
                delta,
                partial: output
              });
            }
          }
          const reasoningDetails = choice.delta.reasoning_details;
          if (Array.isArray(reasoningDetails)) {
            for (const detail of reasoningDetails) {
              if (!isOpenAIReasoningDetail(detail))
                continue;
              ensureThinkingBlock("");
              streamedReasoningDetails ??= [];
              appendOpenAIReasoningDetail(streamedReasoningDetails, detail);
            }
          }
          if (choice.delta.content !== null && choice.delta.content !== void 0 && choice.delta.content.length > 0) {
            const block = ensureTextBlock();
            block.text += choice.delta.content;
            stream4.push({
              type: "text_delta",
              contentIndex: getContentIndex(block),
              delta: choice.delta.content,
              partial: output
            });
          }
          if (choice?.delta?.tool_calls) {
            for (const toolCall of choice.delta.tool_calls) {
              const { block, state } = ensureToolCallBlock(toolCall);
              if (!block.id && toolCall.id) {
                block.id = toolCall.id;
                toolCallBlocksById.set(toolCall.id, block);
              }
              const name2 = toolCall.function?.name ?? toolCall.custom?.name;
              if (!block.name && name2) {
                block.name = name2;
              }
              let delta = "";
              const input = state.input;
              if (toolCall.function?.arguments && input.kind === "json") {
                delta = toolCall.function.arguments;
                block.arguments = input.arguments.append(delta);
              } else if (toolCall.custom?.input && input.kind === "custom") {
                delta = appendGrammarToolInputJsonDelta(input.buffer, input.property, toolCall.custom.input) ?? "";
                block.arguments = { [input.property]: input.buffer.input };
              }
              stream4.push({
                type: "toolcall_delta",
                contentIndex: getContentIndex(block),
                delta,
                partial: output
              });
            }
          }
        }
      }
      for (const block of blocks) {
        finishBlock(block);
      }
      if (options?.signal?.aborted) {
        throw new Error("Request was aborted");
      }
      if (output.stopReason === "aborted") {
        throw new Error("Request was aborted");
      }
      if (!hasFinishReason && !compat.supportsFinishReason) {
        output.stopReason = output.content.some((block) => block.type === "toolCall") ? "toolUse" : "stop";
      }
      if (output.stopReason === "error") {
        throw new Error(output.errorMessage || "Provider returned an error stop reason");
      }
      if (compat.supportsFinishReason && !hasFinishReason || output.stopReason === "pending") {
        throw new Error("Stream ended without finish_reason");
      }
      stream4.push({ type: "done", reason: output.stopReason, message: output });
      stream4.end();
    } catch (error) {
      for (const block of output.content) {
        if (block.type === "thinking") {
          applyStreamedReasoningDetails(block);
        }
      }
      output.stopReason = options?.signal?.aborted ? "aborted" : "error";
      output.errorMessage = formatProviderError(normalizeProviderError(error));
      const rawMetadata = error?.error?.metadata?.raw;
      if (rawMetadata && !output.errorMessage.includes(String(rawMetadata))) {
        output.errorMessage += `
${rawMetadata}`;
      }
      stream4.push({ type: "error", reason: output.stopReason, error: output });
      stream4.end();
    }
  })();
  return stream4;
};
var streamSimple2 = (model, context, options) => {
  getClientApiKey(model.provider, options?.apiKey, options?.headers);
  const base = {
    ...buildBaseOptions(model, context, options, options?.apiKey),
    toolChoice: options?.toolChoice
  };
  const clampedReasoning = options?.reasoning ? clampThinkingLevel(model, options.reasoning) : void 0;
  const reasoningEffort = clampedReasoning === "off" ? void 0 : clampedReasoning;
  return stream2(model, context, {
    ...base,
    reasoningEffort,
    thinkingBudgets: options?.thinkingBudgets
  });
};
function createClient2(model, context, apiKey, optionsHeaders, identity, fetch, sessionId, compat = getCompat(model)) {
  const headers = { ...getIdentityHeaders(model, identity), ...model.headers };
  if (model.provider === "github-copilot") {
    const hasImages = hasCopilotVisionInput(context.messages);
    const copilotHeaders = buildCopilotDynamicHeaders({
      messages: context.messages,
      hasImages
    });
    Object.assign(headers, copilotHeaders);
  }
  if (sessionId && compat.sendSessionAffinityHeaders) {
    if (compat.sessionAffinityFormat === "openrouter") {
      headers["x-session-id"] = sessionId;
    } else {
      if (compat.sessionAffinityFormat === "openai") {
        headers.session_id = sessionId;
      }
      headers["x-client-request-id"] = sessionId;
      headers["x-session-affinity"] = sessionId;
    }
  }
  if (optionsHeaders) {
    Object.assign(headers, optionsHeaders);
  }
  return new OpenAI({
    apiKey,
    baseURL: model.baseUrl,
    dangerouslyAllowBrowser: true,
    fetch,
    defaultHeaders: headers
  });
}
function buildParams2(model, context, options, compat = getCompat(model), cacheRetention = resolveCacheRetention2(options?.cacheRetention, options?.env), grammarToolInputProperties = createGrammarToolInputProperties(getDeclaredTools(context.messages), compat.supportsOpenAIGrammarTools)) {
  const transcriptTools = resolveTranscriptTools(context.messages, compat.supportsMidConvoSystemMessages === true && compat.supportsMidConvoToolAdditions === true ? "additions" : "none");
  const messages = convertMessages2(model, context, compat, {
    grammarToolInputProperties
  });
  const cacheControl = getCompatCacheControl(compat, cacheRetention);
  const params = {
    model: model.id,
    messages,
    stream: true,
    prompt_cache_key: model.baseUrl.includes("api.openai.com") && cacheRetention !== "none" || cacheRetention === "long" && compat.supportsLongCacheRetention ? clampOpenAIPromptCacheKey(options?.sessionId) : void 0,
    prompt_cache_retention: cacheRetention === "long" && compat.supportsLongCacheRetention ? "24h" : void 0
  };
  if (compat.supportsUsageInStreaming !== false) {
    params.stream_options = { include_usage: true };
  }
  if (compat.supportsStore) {
    params.store = false;
  }
  if (options?.maxTokens) {
    if (compat.maxTokensField === "max_tokens") {
      params.max_tokens = options.maxTokens;
    } else {
      params.max_completion_tokens = options.maxTokens;
    }
  }
  if (options?.temperature !== void 0) {
    params.temperature = options.temperature;
  }
  if (transcriptTools.requestTools.length > 0) {
    params.tools = convertTools2(transcriptTools.requestTools, compat);
    if (compat.zaiToolStream) {
      params.tool_stream = true;
    }
  } else if (hasToolHistory(context.messages)) {
    params.tools = [];
  }
  if (cacheControl) {
    applyAnthropicCacheControl(messages, params.tools, cacheControl);
  }
  if (options?.toolChoice) {
    params.tool_choice = options.toolChoice;
  }
  if (compat.vllmPriority !== void 0) {
    params.priority = compat.vllmPriority;
  }
  const thinkingTokenBudgetField = resolveThinkingTokenBudgetField(compat);
  const thinkingBudget = resolveClampedThinkingBudget(model, options, params);
  if (compat.thinkingFormat === "zai" && model.reasoning) {
    const zaiParams = params;
    zaiParams.thinking = options?.reasoningEffort ? { type: "enabled", clear_thinking: false } : { type: "disabled" };
    if (options?.reasoningEffort && compat.supportsReasoningEffort) {
      const mappedEffort = model.thinkingLevelMap?.[options.reasoningEffort];
      const effort = mappedEffort === void 0 ? options.reasoningEffort : mappedEffort;
      if (typeof effort === "string") {
        zaiParams.reasoning_effort = effort;
      }
    }
  } else if (compat.thinkingFormat === "qwen" && model.reasoning) {
    params.enable_thinking = !!options?.reasoningEffort;
    if (options?.reasoningEffort && compat.supportsReasoningEffort) {
      const effort = model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort;
      if (typeof effort === "string") {
        params.reasoning_effort = effort;
      }
    }
  } else if (compat.thinkingFormat === "qwen-chat-template" && model.reasoning) {
    params.chat_template_kwargs = {
      enable_thinking: !!options?.reasoningEffort,
      preserve_thinking: true
    };
  } else if (compat.thinkingFormat === "chat-template" && model.reasoning) {
    const chatTemplateKwargs = buildChatTemplateValues(model, options, compat.chatTemplateKwargs, thinkingBudget);
    if (chatTemplateKwargs) {
      params.chat_template_kwargs = chatTemplateKwargs;
    }
  } else if (compat.thinkingFormat === "baseten" && model.reasoning) {
    const basetenParams = params;
    const chatTemplateArgs = buildChatTemplateValues(model, options, compat.chatTemplateArgs, thinkingBudget);
    if (chatTemplateArgs) {
      basetenParams.chat_template_args = chatTemplateArgs;
    }
    if (compat.supportsReasoningEffort) {
      const requestedEffort = options?.reasoningEffort;
      const mappedEffort = requestedEffort ? model.thinkingLevelMap?.[requestedEffort] : model.thinkingLevelMap?.off;
      const effort = mappedEffort === void 0 ? requestedEffort : mappedEffort;
      if (typeof effort === "string") {
        basetenParams.reasoning_effort = effort;
      }
    }
  } else if (compat.thinkingFormat === "deepseek" && model.reasoning) {
    if (options?.reasoningEffort) {
      params.thinking = { type: "enabled" };
    } else if (model.thinkingLevelMap?.off !== null) {
      params.thinking = { type: "disabled" };
    }
    if (options?.reasoningEffort && compat.supportsReasoningEffort) {
      params.reasoning_effort = model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort;
    }
  } else if (compat.thinkingFormat === "openrouter" && model.reasoning) {
    const openRouterParams = params;
    if (options?.reasoningEffort) {
      openRouterParams.reasoning = {
        effort: model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort
      };
    } else if (model.thinkingLevelMap?.off !== null) {
      openRouterParams.reasoning = { effort: model.thinkingLevelMap?.off ?? "none" };
    }
  } else if (compat.thinkingFormat === "ant-ling" && model.reasoning && options?.reasoningEffort) {
    const effort = model.thinkingLevelMap?.[options.reasoningEffort];
    if (typeof effort === "string") {
      params.reasoning = { effort };
    }
  } else if (compat.thinkingFormat === "together" && model.reasoning) {
    const togetherParams = params;
    togetherParams.reasoning = { enabled: !!options?.reasoningEffort };
    if (options?.reasoningEffort && compat.supportsReasoningEffort) {
      togetherParams.reasoning_effort = model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort;
    }
  } else if (compat.thinkingFormat === "string-thinking" && model.reasoning) {
    const stringThinkingParams = params;
    if (options?.reasoningEffort) {
      stringThinkingParams.thinking = model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort;
    } else if (model.thinkingLevelMap?.off !== null) {
      stringThinkingParams.thinking = model.thinkingLevelMap?.off ?? "none";
    }
  } else if (options?.reasoningEffort && model.reasoning && compat.supportsReasoningEffort) {
    params.reasoning_effort = model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort;
  } else if (!options?.reasoningEffort && model.reasoning && compat.supportsReasoningEffort) {
    const offValue = model.thinkingLevelMap?.off;
    if (typeof offValue === "string") {
      params.reasoning_effort = offValue;
    }
  }
  if (thinkingTokenBudgetField && thinkingBudget !== void 0) {
    Object.assign(params, { [thinkingTokenBudgetField]: thinkingBudget });
  }
  if (model.compat?.openRouterRouting) {
    params.provider = model.compat.openRouterRouting;
  }
  if (model.compat?.vercelGatewayRouting) {
    const routing = model.compat.vercelGatewayRouting;
    if (routing.only || routing.order) {
      const gatewayOptions = {};
      if (routing.only)
        gatewayOptions.only = routing.only;
      if (routing.order)
        gatewayOptions.order = routing.order;
      params.providerOptions = { gateway: gatewayOptions };
    }
  }
  const samplingParams = resolveSamplingParams(model, options?.reasoningEffort ?? "off", options?.samplingParams);
  if (samplingParams) {
    Object.assign(params, samplingParams);
  }
  return params;
}
function resolveThinkingTokenBudgetField(compat) {
  if (compat.thinkingTokenBudgetField)
    return compat.thinkingTokenBudgetField;
  if (compat.supportsThinkingTokenBudget)
    return "thinking_token_budget";
  return void 0;
}
function resolveClampedThinkingBudget(model, options, params) {
  if (!options?.reasoningEffort || !model.reasoning)
    return void 0;
  const ceiling = params.max_tokens ?? params.max_completion_tokens ?? model.maxTokens;
  const budget = clampThinkingBudgetToAnswerRoom(thinkingBudgetForLevel(options.reasoningEffort, options.thinkingBudgets), ceiling);
  return budget > 0 ? budget : void 0;
}
function buildChatTemplateValues(model, options, values, thinkingBudget) {
  const resolvedValues = {};
  for (const [key, value] of Object.entries(values)) {
    const resolved = resolveChatTemplateKwargValue(model, options, value, thinkingBudget);
    if (resolved !== void 0) {
      resolvedValues[key] = resolved;
    }
  }
  return Object.keys(resolvedValues).length > 0 ? resolvedValues : void 0;
}
function resolveChatTemplateKwargValue(model, options, value, thinkingBudget) {
  if (typeof value !== "object" || value === null) {
    return value;
  }
  const reasoningEffort = options?.reasoningEffort;
  if (!reasoningEffort && value.omitWhenOff) {
    return void 0;
  }
  if (value.$var === "thinking.enabled") {
    return !!reasoningEffort;
  }
  if (value.$var === "thinking.budget") {
    return thinkingBudget;
  }
  const mappedValue = reasoningEffort ? model.thinkingLevelMap?.[reasoningEffort] : model.thinkingLevelMap?.off;
  return mappedValue === void 0 ? reasoningEffort : typeof mappedValue === "string" ? mappedValue : void 0;
}
function getCompatCacheControl(compat, cacheRetention) {
  if (compat.cacheControlFormat !== "anthropic" || cacheRetention === "none") {
    return void 0;
  }
  const ttl = cacheRetention === "long" && compat.supportsLongCacheRetention ? "1h" : void 0;
  return { type: "ephemeral", ...ttl ? { ttl } : {} };
}
function applyAnthropicCacheControl(messages, tools, cacheControl) {
  addCacheControlToSystemPrompt(messages, cacheControl);
  addCacheControlToLastTool(tools, cacheControl);
  addCacheControlToLastConversationMessage(messages, cacheControl);
}
function addCacheControlToSystemPrompt(messages, cacheControl) {
  for (const message of messages) {
    if (message.role === "system" || message.role === "developer") {
      addCacheControlToInstructionMessage(message, cacheControl);
      return;
    }
  }
}
function addCacheControlToLastConversationMessage(messages, cacheControl) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];
    if (message.role === "user" || message.role === "assistant" || message.role === "tool") {
      if (addCacheControlToMessage(message, cacheControl)) {
        return;
      }
    }
  }
}
function addCacheControlToLastTool(tools, cacheControl) {
  if (!tools || tools.length === 0) {
    return;
  }
  const lastTool = tools[tools.length - 1];
  lastTool.cache_control = cacheControl;
}
function addCacheControlToInstructionMessage(message, cacheControl) {
  return addCacheControlToTextContent(message, cacheControl);
}
function addCacheControlToMessage(message, cacheControl) {
  if (message.role === "user" || message.role === "assistant" || message.role === "tool") {
    return addCacheControlToTextContent(message, cacheControl);
  }
  return false;
}
function addCacheControlToTextContent(message, cacheControl) {
  const content = message.content;
  if (typeof content === "string") {
    if (content.length === 0) {
      return false;
    }
    message.content = [
      {
        type: "text",
        text: content,
        cache_control: cacheControl
      }
    ];
    return true;
  }
  if (!Array.isArray(content)) {
    return false;
  }
  for (let i = content.length - 1; i >= 0; i--) {
    const part = content[i];
    if (part?.type === "text") {
      const textPart = part;
      textPart.cache_control = cacheControl;
      return true;
    }
  }
  return false;
}
function convertMessages2(model, context, compat, options) {
  const normalizedContext = resolveTranscript(context, compat.supportsMidConvoSystemMessages);
  const params = [];
  const normalizeToolCallId2 = (id) => {
    if (id.includes("|")) {
      const separatorIndex = id.indexOf("|");
      const callId = id.slice(0, separatorIndex).replace(/[^a-zA-Z0-9_-]/g, "_");
      const itemId = id.slice(separatorIndex + 1).replace(/[^a-zA-Z0-9_-]/g, "_");
      const combinedId = itemId.length > 0 ? `${callId}_${itemId}` : callId;
      if (combinedId.length <= 40) {
        return combinedId;
      }
      const hash = shortHash(id).slice(0, 8);
      const prefix = callId.slice(0, Math.max(1, 40 - hash.length - 1));
      return `${prefix}_${hash}`;
    }
    if (model.provider === "openai")
      return id.length > 40 ? id.slice(0, 40) : id;
    return id;
  };
  const transformedMessages = transformMessages(normalizedContext.messages, model, (id) => normalizeToolCallId2(id));
  const transcriptTools = resolveTranscriptTools(normalizedContext.messages, compat.supportsMidConvoSystemMessages === true && compat.supportsMidConvoToolAdditions === true ? "additions" : "none");
  const instructionRole = model.reasoning && compat.supportsDeveloperRole ? "developer" : "system";
  let lastRole = null;
  let systemIndex = 0;
  for (let i = 0; i < transformedMessages.length; i++) {
    const msg = transformedMessages[i];
    if (compat.requiresAssistantAfterToolResult && lastRole === "toolResult" && msg.role === "user") {
      params.push({
        role: "assistant",
        content: "I have processed the tool results."
      });
    }
    if (msg.role === "system") {
      const addedTools = systemIndex++ >= transcriptTools.foldedSystemMessages ? msg.toolsAdded ?? [] : [];
      if (addedTools.length > 0) {
        const kimiToolMessage = {
          role: "system",
          tools: convertTools2(addedTools, compat)
        };
        params.push(kimiToolMessage);
      }
      const text2 = i === 0 ? getSystemMessageText(msg) : renderSystemMessageUpdate(msg);
      if (text2.length > 0) {
        params.push({ role: instructionRole, content: sanitizeSurrogates(text2) });
      }
    } else if (msg.role === "user") {
      if (typeof msg.content === "string") {
        params.push({
          role: "user",
          content: sanitizeSurrogates(msg.content)
        });
      } else {
        const content = msg.content.filter((item) => item.type !== "text" || item.text.length > 0).map((item) => {
          if (item.type === "text") {
            return {
              type: "text",
              text: sanitizeSurrogates(item.text)
            };
          } else {
            return {
              type: "image_url",
              image_url: {
                url: `data:${item.mimeType};base64,${item.data}`
              }
            };
          }
        });
        if (content.length === 0)
          continue;
        params.push({
          role: "user",
          content
        });
      }
    } else if (msg.role === "assistant") {
      const assistantMsg = {
        role: "assistant",
        content: compat.requiresAssistantAfterToolResult ? "" : null
      };
      const assistantTextParts = msg.content.filter(isTextContentBlock).filter((block) => block.text.trim().length > 0).map((block) => ({
        type: "text",
        text: sanitizeSurrogates(block.text)
      }));
      const assistantText = assistantTextParts.map((part) => part.text).join("");
      const thinkingBlocks = msg.content.filter(isThinkingContentBlock);
      const toolCalls = msg.content.filter(isToolCallBlock);
      const signedReasoningDetails = thinkingBlocks.map((block) => parseOpenAIReasoningDetails(block.thinkingSignature)).find((details) => details !== void 0);
      const legacyReasoningDetails = toolCalls.map((toolCall) => parseLegacyEncryptedReasoningDetail(toolCall.thoughtSignature)).filter((detail) => detail !== void 0);
      const preservedReasoningDetails = signedReasoningDetails ?? (legacyReasoningDetails.length > 0 ? legacyReasoningDetails : void 0);
      const nonEmptyThinkingBlocks = thinkingBlocks.filter((block) => block.thinking.trim().length > 0);
      if (nonEmptyThinkingBlocks.length > 0) {
        if (compat.requiresThinkingAsText) {
          const thinkingText = nonEmptyThinkingBlocks.map((block) => sanitizeSurrogates(block.thinking)).join("\n\n");
          assistantMsg.content = [{ type: "text", text: thinkingText }, ...assistantTextParts];
        } else {
          if (assistantText.length > 0) {
            assistantMsg.content = assistantText;
          }
          if (!preservedReasoningDetails) {
            let signature = nonEmptyThinkingBlocks[0].thinkingSignature;
            if (model.provider === "opencode-go" && signature === "reasoning") {
              signature = "reasoning_content";
            }
            if (signature && isOpenAICompletionsReasoningField(signature)) {
              assistantMsg[signature] = nonEmptyThinkingBlocks.map((block) => block.thinking).join("\n");
            }
          }
        }
      } else if (assistantText.length > 0) {
        assistantMsg.content = assistantText;
      }
      if (toolCalls.length > 0) {
        assistantMsg.tool_calls = toolCalls.map((tc) => {
          const customInputProperty = options?.grammarToolInputProperties?.get(tc.name);
          if (customInputProperty !== void 0) {
            return {
              id: tc.id,
              type: "custom",
              custom: {
                name: tc.name,
                input: sanitizeSurrogates(getGrammarToolInput(tc.name, tc.arguments, customInputProperty))
              }
            };
          }
          return {
            id: tc.id,
            type: "function",
            function: {
              name: tc.name,
              arguments: JSON.stringify(tc.arguments)
            }
          };
        });
      }
      if (preservedReasoningDetails) {
        assistantMsg.reasoning_details = preservedReasoningDetails;
      }
      if (compat.requiresReasoningContentOnAssistantMessages && model.reasoning && assistantMsg.reasoning_content === void 0) {
        assistantMsg.reasoning_content = "";
      }
      const content = assistantMsg.content;
      const hasContent = content !== null && content !== void 0 && (typeof content === "string" ? content.length > 0 : content.length > 0);
      if (!hasContent && !assistantMsg.tool_calls) {
        continue;
      }
      params.push(assistantMsg);
    } else if (msg.role === "toolResult") {
      const imageBlocks = [];
      let j = i;
      for (; j < transformedMessages.length && transformedMessages[j].role === "toolResult"; j++) {
        const toolMsg = transformedMessages[j];
        const textResult = toolMsg.content.filter(isTextContentBlock).map((block) => block.text).join("\n");
        const hasImages = toolMsg.content.some((c) => c.type === "image");
        const hasText = textResult.trim().length > 0;
        const toolResultText = hasText ? textResult : hasImages ? "(see attached image)" : "(no tool output)";
        const toolResultMsg = {
          role: "tool",
          content: sanitizeSurrogates(toolResultText),
          tool_call_id: toolMsg.toolCallId
        };
        if (compat.requiresToolResultName && toolMsg.toolName) {
          toolResultMsg.name = toolMsg.toolName;
        }
        params.push(toolResultMsg);
        if (hasImages && model.input.includes("image")) {
          for (const block of toolMsg.content) {
            if (isImageContentBlock(block)) {
              imageBlocks.push({
                type: "image_url",
                image_url: {
                  url: `data:${block.mimeType};base64,${block.data}`
                }
              });
            }
          }
        }
      }
      i = j - 1;
      if (imageBlocks.length > 0) {
        if (compat.requiresAssistantAfterToolResult) {
          params.push({
            role: "assistant",
            content: "I have processed the tool results."
          });
        }
        params.push({
          role: "user",
          content: [
            {
              type: "text",
              text: "Attached image(s) from tool result:"
            },
            ...imageBlocks
          ]
        });
        lastRole = "user";
      } else {
        lastRole = "toolResult";
      }
      continue;
    }
    lastRole = msg.role;
  }
  return params;
}
function convertTools2(tools, compat) {
  return tools.map((tool) => {
    const grammar = resolveGrammarConstrainedSampling(tool, compat.supportsOpenAIGrammarTools);
    if (grammar) {
      return {
        type: "custom",
        custom: {
          name: tool.name,
          description: tool.description,
          format: {
            type: "grammar",
            grammar: {
              syntax: grammar.format,
              definition: grammar.definition
            }
          }
        }
      };
    }
    const strict = resolveJsonSchemaStrictSampling(tool, compat.supportsStrictMode !== false);
    return {
      type: "function",
      function: {
        name: tool.name,
        description: tool.description,
        parameters: getJsonSchemaToolParameters(tool, strict),
        // Only include strict if provider supports it. Some reject unknown fields.
        ...compat.supportsStrictMode !== false && { strict: strict ?? false }
      }
    };
  });
}
function parseChunkUsage(rawUsage, model) {
  const promptTokens = rawUsage.prompt_tokens || 0;
  const cacheReadTokens = rawUsage.prompt_tokens_details?.cached_tokens ?? rawUsage.prompt_cache_hit_tokens ?? rawUsage.cached_tokens ?? 0;
  const cacheWriteTokens = rawUsage.prompt_tokens_details?.cache_write_tokens || 0;
  const input = Math.max(0, promptTokens - cacheReadTokens - cacheWriteTokens);
  const outputTokens = rawUsage.completion_tokens || 0;
  const usage = {
    input,
    output: outputTokens,
    cacheRead: cacheReadTokens,
    cacheWrite: cacheWriteTokens,
    reasoning: rawUsage.completion_tokens_details?.reasoning_tokens || 0,
    totalTokens: input + outputTokens + cacheReadTokens + cacheWriteTokens,
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
  };
  calculateCost(model, usage);
  if (isOpenRouterModel(model)) {
    applyOpenRouterReportedCost(usage, rawUsage);
  }
  return usage;
}
function mapStopReason3(reason) {
  if (reason === null)
    return { stopReason: "stop" };
  switch (reason) {
    case "stop":
    case "end":
      return { stopReason: "stop" };
    case "length":
      return { stopReason: "length" };
    case "function_call":
    case "tool_calls":
      return { stopReason: "toolUse" };
    case "content_filter":
      return { stopReason: "error", errorMessage: "Provider finish_reason: content_filter" };
    case "network_error":
      return { stopReason: "error", errorMessage: "Provider finish_reason: network_error" };
    default:
      return {
        stopReason: "error",
        errorMessage: `Provider finish_reason: ${reason}`
      };
  }
}
function detectCompat(model) {
  const provider = model.provider;
  const baseUrl = model.baseUrl;
  const isZai = provider === "zai" || provider === "zai-coding-cn" || baseUrl.includes("api.z.ai") || baseUrl.includes("open.bigmodel.cn");
  const isTogether = provider === "together" || baseUrl.includes("api.together.ai") || baseUrl.includes("api.together.xyz");
  const isMoonshot = provider === "moonshotai" || provider === "moonshotai-cn" || baseUrl.includes("api.moonshot.");
  const isOpenRouter2 = provider === "openrouter" || baseUrl.includes("openrouter.ai");
  const isCloudflareWorkersAI = provider === "cloudflare-workers-ai" || baseUrl.includes("api.cloudflare.com");
  const isCloudflareAiGateway = provider === "cloudflare-ai-gateway" || baseUrl.includes("gateway.ai.cloudflare.com");
  const isNvidia = provider === "nvidia" || baseUrl.includes("integrate.api.nvidia.com");
  const isAntLing = provider === "ant-ling" || baseUrl.includes("api.ant-ling.com");
  const isCerebras = provider === "cerebras" || baseUrl.includes("cerebras.ai");
  const isDeepSeek = provider === "deepseek" || baseUrl.toLowerCase().includes("deepseek.com");
  const isNonStandard = isNvidia || isCerebras || provider === "xai" || baseUrl.includes("api.x.ai") || isTogether || baseUrl.includes("chutes.ai") || isDeepSeek || isZai || isMoonshot || provider === "opencode" || baseUrl.includes("opencode.ai") || isCloudflareWorkersAI || isCloudflareAiGateway || isAntLing;
  const useMaxTokens = baseUrl.includes("chutes.ai") || isDeepSeek || isMoonshot || isCloudflareAiGateway || isTogether || isNvidia || isAntLing || isZai;
  const isGrok = provider === "xai" || baseUrl.includes("api.x.ai");
  const isOpenRouterDeveloperRoleModel = isOpenRouter2 && (model.id.startsWith("anthropic/") || model.id.startsWith("openai/"));
  const cacheControlFormat = provider === "openrouter" && model.id.startsWith("anthropic/") ? "anthropic" : void 0;
  return {
    supportsStore: !isNonStandard,
    supportsDeveloperRole: isOpenRouterDeveloperRoleModel || !isNonStandard && !isOpenRouter2,
    supportsReasoningEffort: !isGrok && !isZai && !isMoonshot && !isTogether && !isCloudflareAiGateway && !isNvidia && !isAntLing,
    supportsUsageInStreaming: true,
    supportsFinishReason: true,
    maxTokensField: useMaxTokens ? "max_tokens" : "max_completion_tokens",
    requiresToolResultName: false,
    requiresAssistantAfterToolResult: false,
    requiresThinkingAsText: false,
    requiresReasoningContentOnAssistantMessages: isDeepSeek,
    thinkingFormat: isDeepSeek ? "deepseek" : isZai ? "zai" : isTogether ? "together" : isAntLing ? "ant-ling" : isOpenRouter2 ? "openrouter" : "openai",
    openRouterRouting: {},
    vercelGatewayRouting: {},
    chatTemplateKwargs: {},
    chatTemplateArgs: {},
    zaiToolStream: false,
    supportsThinkingTokenBudget: false,
    thinkingTokenBudgetField: void 0,
    // OpenAI compatibility alone does not imply strict JSON-schema tool support.
    supportsStrictMode: false,
    supportsOpenAIGrammarTools: false,
    supportsMidConvoSystemMessages: false,
    supportsMidConvoToolAdditions: false,
    cacheControlFormat,
    sendSessionAffinityHeaders: isOpenRouter2,
    sessionAffinityFormat: isOpenRouter2 ? "openrouter" : "openai",
    supportsLongCacheRetention: !(isTogether || isCloudflareWorkersAI || isCloudflareAiGateway || isNvidia || isAntLing)
  };
}
function getCompat(model) {
  const detected = detectCompat(model);
  if (!model.compat)
    return detected;
  return {
    supportsStore: model.compat.supportsStore ?? detected.supportsStore,
    supportsDeveloperRole: model.compat.supportsDeveloperRole ?? detected.supportsDeveloperRole,
    supportsReasoningEffort: model.compat.supportsReasoningEffort ?? detected.supportsReasoningEffort,
    supportsUsageInStreaming: model.compat.supportsUsageInStreaming ?? detected.supportsUsageInStreaming,
    supportsFinishReason: model.compat.supportsFinishReason ?? detected.supportsFinishReason,
    maxTokensField: model.compat.maxTokensField ?? detected.maxTokensField,
    requiresToolResultName: model.compat.requiresToolResultName ?? detected.requiresToolResultName,
    requiresAssistantAfterToolResult: model.compat.requiresAssistantAfterToolResult ?? detected.requiresAssistantAfterToolResult,
    requiresThinkingAsText: model.compat.requiresThinkingAsText ?? detected.requiresThinkingAsText,
    requiresReasoningContentOnAssistantMessages: model.compat.requiresReasoningContentOnAssistantMessages ?? detected.requiresReasoningContentOnAssistantMessages,
    thinkingFormat: model.compat.thinkingFormat ?? detected.thinkingFormat,
    openRouterRouting: model.compat.openRouterRouting ?? {},
    vercelGatewayRouting: model.compat.vercelGatewayRouting ?? detected.vercelGatewayRouting,
    chatTemplateKwargs: model.compat.chatTemplateKwargs ?? detected.chatTemplateKwargs,
    chatTemplateArgs: model.compat.chatTemplateArgs ?? detected.chatTemplateArgs,
    zaiToolStream: model.compat.zaiToolStream ?? detected.zaiToolStream,
    supportsThinkingTokenBudget: model.compat.supportsThinkingTokenBudget ?? detected.supportsThinkingTokenBudget,
    thinkingTokenBudgetField: model.compat.thinkingTokenBudgetField ?? detected.thinkingTokenBudgetField,
    supportsStrictMode: model.compat.supportsStrictMode ?? detected.supportsStrictMode,
    supportsOpenAIGrammarTools: model.compat.supportsOpenAIGrammarTools ?? detected.supportsOpenAIGrammarTools,
    supportsMidConvoSystemMessages: model.compat.supportsMidConvoSystemMessages ?? detected.supportsMidConvoSystemMessages,
    supportsMidConvoToolAdditions: model.compat.supportsMidConvoToolAdditions ?? detected.supportsMidConvoToolAdditions,
    cacheControlFormat: model.compat.cacheControlFormat ?? detected.cacheControlFormat,
    sendSessionAffinityHeaders: model.compat.sendSessionAffinityHeaders ?? detected.sendSessionAffinityHeaders,
    sessionAffinityFormat: model.compat.sessionAffinityFormat ?? detected.sessionAffinityFormat,
    supportsLongCacheRetention: model.compat.supportsLongCacheRetention ?? detected.supportsLongCacheRetention,
    vllmPriority: model.compat.vllmPriority
  };
}

// node_modules/commandcode-pi-ai/dist/api/openai-responses.js
var openai_responses_exports = {};
__export(openai_responses_exports, {
  stream: () => stream3,
  streamSimple: () => streamSimple3
});
import OpenAI2 from "openai";

// node_modules/commandcode-pi-ai/dist/api/openai-responses-shared.js
function encodeTextSignatureV1(id, phase) {
  const payload = { v: 1, id };
  if (phase)
    payload.phase = phase;
  return JSON.stringify(payload);
}
function parseTextSignature(signature) {
  if (!signature)
    return void 0;
  if (signature.startsWith("{")) {
    try {
      const parsed = JSON.parse(signature);
      if (parsed.v === 1 && typeof parsed.id === "string") {
        if (parsed.phase === "commentary" || parsed.phase === "final_answer") {
          return { id: parsed.id, phase: parsed.phase };
        }
        return { id: parsed.id };
      }
    } catch {
    }
  }
  return { id: signature };
}
function convertToolResultOutput(model, content) {
  const textResult = content.filter((c) => c.type === "text").map((c) => c.text).join("\n");
  const images = content.filter((c) => c.type === "image");
  const hasText = textResult.trim().length > 0;
  if (images.length === 0 || !model.input.includes("image")) {
    return sanitizeSurrogates(hasText ? textResult : images.length > 0 ? "(see attached image)" : "(no tool output)");
  }
  const output = [];
  if (hasText) {
    output.push({ type: "input_text", text: sanitizeSurrogates(textResult) });
  }
  for (const image of images) {
    output.push({
      type: "input_image",
      detail: "auto",
      image_url: `data:${image.mimeType};base64,${image.data}`
    });
  }
  return output;
}
function getResponsesToolSupport(options) {
  if (options.supportsMidConvoSystemMessages && options.supportsAdditionalTools)
    return "changes";
  return options.supportsToolSearch ? "additions" : "none";
}
function renderIncrementalToolsNotice(unavailable) {
  const notice = "This is an incremental tools update. Previously declared tools remain available unless explicitly marked unavailable. A tool declared again here is available again, and its latest definition replaces the earlier one.";
  return unavailable.size > 0 ? `${notice}
Still unavailable: ${[...unavailable].join(", ")}.` : notice;
}
function renderToolRemovalNotice(names) {
  return `The following tools are no longer available. Do not call them:
${names.map((name2) => `- ${name2}`).join("\n")}`;
}
function convertResponsesMessages(model, context, allowedToolCallProviders, options) {
  const normalizedContext = resolveTranscript(context, options?.supportsMidConvoSystemMessages);
  const messages = [];
  const normalizeIdPart = (part) => {
    const sanitized = part.replace(/[^a-zA-Z0-9_-]/g, "_");
    const normalized = sanitized.length > 64 ? sanitized.slice(0, 64) : sanitized;
    return normalized.replace(/_+$/, "");
  };
  const buildForeignResponsesItemId = (itemId) => {
    const normalized = `fc_${shortHash(itemId)}`;
    return normalized.length > 64 ? normalized.slice(0, 64) : normalized;
  };
  const normalizeToolCallId2 = (id, _targetModel, source) => {
    if (!allowedToolCallProviders.has(model.provider))
      return normalizeIdPart(id);
    if (!id.includes("|"))
      return normalizeIdPart(id);
    const [callId, itemId] = id.split("|");
    const normalizedCallId = normalizeIdPart(callId);
    const isForeignToolCall = source.provider !== model.provider || source.api !== model.api;
    let normalizedItemId = isForeignToolCall ? buildForeignResponsesItemId(itemId) : normalizeIdPart(itemId);
    if (!normalizedItemId.startsWith("fc_")) {
      normalizedItemId = normalizeIdPart(`fc_${normalizedItemId}`);
    }
    return `${normalizedCallId}|${normalizedItemId}`;
  };
  const transformedMessages = transformMessages(normalizedContext.messages, model, normalizeToolCallId2);
  const toolSupport = getResponsesToolSupport(options ?? {});
  const transcriptTools = resolveTranscriptTools(normalizedContext.messages, toolSupport);
  let declaredAdditionalTools = false;
  const unavailableTools = /* @__PURE__ */ new Set();
  const appendSystemToolAdditions = (message, seed) => {
    const tools = message.toolsAdded ?? [];
    for (const tool of tools)
      unavailableTools.delete(tool.name);
    if (tools.length === 0)
      return;
    if (toolSupport === "changes") {
      if (declaredAdditionalTools) {
        messages.push({ role: instructionRole, content: renderIncrementalToolsNotice(unavailableTools) });
      }
      declaredAdditionalTools = true;
      messages.push({
        type: "additional_tools",
        role: "developer",
        tools: convertResponsesTools(tools, options?.toolOptions)
      });
      return;
    }
    if (toolSupport !== "additions")
      return;
    const names = tools.map((tool) => tool.name);
    const callId = `pi_tool_load_${shortHash(`${seed}:${names.join(",")}`)}`;
    messages.push({
      type: "tool_search_call",
      call_id: callId,
      execution: "client",
      status: "completed",
      arguments: { query: names.join(" "), limit: names.length }
    });
    messages.push({
      type: "tool_search_output",
      call_id: callId,
      execution: "client",
      status: "completed",
      tools: convertResponsesTools(tools, { ...options?.toolOptions, toolSearchResult: true })
    });
  };
  const includeInitialSystemMessage = options?.includeSystemPrompt ?? true;
  const pushConfigurationUpdate = (effort) => {
    messages.push({
      type: "configuration_update",
      reasoning: { effort }
    });
  };
  const compat = model.compat;
  const instructionRole = model.reasoning && compat?.supportsDeveloperRole !== false ? "developer" : "system";
  let msgIndex = 0;
  let sourceIndex = 0;
  let systemIndex = 0;
  for (const msg of transformedMessages) {
    const isLeadingSystemMessage = sourceIndex++ === 0 && msg.role === "system";
    if (msg.role === "system") {
      const anchorsToolChanges = systemIndex++ >= transcriptTools.foldedSystemMessages;
      if (anchorsToolChanges)
        appendSystemToolAdditions(msg, `system:${msgIndex}`);
      if (!isLeadingSystemMessage || includeInitialSystemMessage) {
        const parts = [isLeadingSystemMessage ? getSystemMessageText(msg) : renderSystemMessageUpdate(msg)];
        if (anchorsToolChanges) {
          const added = new Set((msg.toolsAdded ?? []).map((tool) => tool.name));
          const removed = (msg.toolsRemoved ?? []).map((tool) => tool.name).filter((name2) => !added.has(name2));
          if (removed.length > 0)
            parts.push(renderToolRemovalNotice(removed));
          for (const name2 of removed)
            unavailableTools.add(name2);
        }
        const text2 = parts.filter((part) => part.length > 0).join("\n\n");
        if (text2.length > 0) {
          messages.push({ role: instructionRole, content: sanitizeSurrogates(text2) });
        }
      }
    } else if (msg.role === "user") {
      if (typeof msg.content === "string") {
        messages.push({
          role: "user",
          content: [{ type: "input_text", text: sanitizeSurrogates(msg.content) }]
        });
      } else {
        const content = msg.content.map((item) => {
          if (item.type === "text") {
            return {
              type: "input_text",
              text: sanitizeSurrogates(item.text)
            };
          }
          return {
            type: "input_image",
            detail: "auto",
            image_url: `data:${item.mimeType};base64,${item.data}`
          };
        });
        if (content.length === 0)
          continue;
        messages.push({
          role: "user",
          content
        });
      }
    } else if (msg.role === "assistant") {
      const output = [];
      const assistantMsg = msg;
      const isSameProviderAndApi = assistantMsg.provider === model.provider && assistantMsg.api === model.api;
      const isSameModel = isSameProviderAndApi && assistantMsg.model === model.id;
      const isDifferentModel = isSameProviderAndApi && assistantMsg.model !== model.id;
      let textBlockIndex = 0;
      for (const block of msg.content) {
        if (block.type === "thinking") {
          if (block.thinkingSignature) {
            const reasoningItem = JSON.parse(block.thinkingSignature);
            output.push(reasoningItem);
          }
        } else if (block.type === "text") {
          const textBlock = block;
          const parsedSignature = parseTextSignature(textBlock.textSignature);
          const fallbackMessageId = textBlockIndex === 0 ? `msg_pi_${msgIndex}` : `msg_pi_${msgIndex}_${textBlockIndex}`;
          textBlockIndex++;
          let msgId = parsedSignature?.id;
          if (!msgId) {
            msgId = fallbackMessageId;
          } else if (msgId.length > 64) {
            msgId = `msg_${shortHash(msgId)}`;
          }
          output.push({
            type: "message",
            role: "assistant",
            content: [{ type: "output_text", text: sanitizeSurrogates(textBlock.text), annotations: [] }],
            status: "completed",
            id: msgId,
            phase: parsedSignature?.phase
          });
        } else if (block.type === "toolCall") {
          const toolCall = block;
          const [callId, itemIdRaw] = toolCall.id.split("|");
          const customInputProperty = options?.grammarToolInputProperties?.get(toolCall.name);
          let itemId = itemIdRaw;
          const itemIdPrefix = customInputProperty === void 0 ? "fc_" : "ctc_";
          if (isDifferentModel || !itemId?.startsWith(itemIdPrefix)) {
            itemId = void 0;
          }
          if (customInputProperty !== void 0) {
            output.push({
              type: "custom_tool_call",
              id: itemId,
              call_id: callId,
              name: toolCall.name,
              input: sanitizeSurrogates(getGrammarToolInput(toolCall.name, toolCall.arguments, customInputProperty)),
              ...isSameModel && toolCall.namespace !== void 0 ? { namespace: toolCall.namespace } : {}
            });
          } else {
            output.push({
              type: "function_call",
              id: itemId,
              call_id: callId,
              name: toolCall.name,
              arguments: JSON.stringify(toolCall.arguments),
              ...isSameModel && toolCall.namespace !== void 0 ? { namespace: toolCall.namespace } : {}
            });
          }
        }
      }
      if (output.length === 0)
        continue;
      if (options?.configurationUpdateEffort !== void 0 && isSameModel && msg.providerThinkingLevel !== void 0) {
        pushConfigurationUpdate(msg.providerThinkingLevel);
      }
      messages.push(...output);
    } else if (msg.role === "toolResult") {
      const [callId] = msg.toolCallId.split("|");
      const output = convertToolResultOutput(model, msg.content);
      if (options?.grammarToolInputProperties?.has(msg.toolName)) {
        messages.push({
          type: "custom_tool_call_output",
          call_id: callId,
          output
        });
      } else {
        messages.push({
          type: "function_call_output",
          call_id: callId,
          output
        });
      }
    }
    if (!isLeadingSystemMessage)
      msgIndex++;
  }
  if (options?.configurationUpdateEffort !== void 0)
    pushConfigurationUpdate(options.configurationUpdateEffort);
  return messages;
}
function convertResponsesTools(tools, options) {
  const defaultStrict = options?.strict === void 0 ? false : options.strict;
  const supportsStrictMode = options?.supportsStrictMode ?? true;
  const supportsOpenAIGrammarTools = options?.supportsOpenAIGrammarTools ?? false;
  return tools.map((tool) => {
    const grammar = resolveGrammarConstrainedSampling(tool, supportsOpenAIGrammarTools);
    if (grammar) {
      return {
        type: "custom",
        name: tool.name,
        description: tool.description,
        format: {
          type: "grammar",
          syntax: grammar.format,
          definition: grammar.definition
        },
        ...options?.toolSearchResult ? { defer_loading: true } : {}
      };
    }
    const constrainedStrict = resolveJsonSchemaStrictSampling(tool, supportsStrictMode);
    const strict = constrainedStrict ?? defaultStrict;
    const functionTool = {
      type: "function",
      name: tool.name,
      description: tool.description,
      parameters: getJsonSchemaToolParameters(tool, strict === true),
      ...options?.toolSearchResult ? { defer_loading: true } : {}
    };
    if (supportsStrictMode) {
      functionTool.strict = strict;
    }
    return functionTool;
  });
}
async function processResponsesStream(openaiStream, output, stream4, model, options) {
  let sawTerminalResponseEvent = false;
  const outputSlots = /* @__PURE__ */ new Map();
  const unfinishedToolCalls = /* @__PURE__ */ new Set();
  const reasoningBlocksById = /* @__PURE__ */ new Map();
  const applyMessagePhaseStopReason = (item) => {
    if (item.type === "message" && item.phase === "final_answer") {
      output.stopReason = "stop";
    }
  };
  const getSlot = (outputIndex, type) => {
    const slot = outputSlots.get(outputIndex);
    return slot?.type === type ? slot : void 0;
  };
  const pushToolCallDelta = (slot, delta) => {
    if (delta === void 0)
      return;
    stream4.push({
      type: "toolcall_delta",
      contentIndex: slot.contentIndex,
      delta,
      partial: output
    });
  };
  const createSlot = (outputIndex, item) => {
    if (item.type === "reasoning") {
      const block = { type: "thinking", thinking: "" };
      output.content.push(block);
      const slot = {
        type: "thinking",
        block,
        contentIndex: output.content.length - 1
      };
      outputSlots.set(outputIndex, slot);
      stream4.push({ type: "thinking_start", contentIndex: slot.contentIndex, partial: output });
      return slot;
    }
    if (item.type === "message") {
      applyMessagePhaseStopReason(item);
      const block = { type: "text", text: "" };
      output.content.push(block);
      const slot = { type: "text", block, contentIndex: output.content.length - 1 };
      outputSlots.set(outputIndex, slot);
      stream4.push({ type: "text_start", contentIndex: slot.contentIndex, partial: output });
      return slot;
    }
    if (item.type === "function_call") {
      const args = new ToolCallArgumentsStream();
      const block = {
        type: "toolCall",
        id: `${item.call_id}|${item.id}`,
        name: item.name,
        arguments: item.arguments ? args.append(item.arguments) : {},
        ...item.namespace !== void 0 ? { namespace: item.namespace } : {}
      };
      output.content.push(block);
      unfinishedToolCalls.add(block);
      const slot = {
        type: "toolCall",
        block,
        contentIndex: output.content.length - 1,
        input: { kind: "json", arguments: args }
      };
      outputSlots.set(outputIndex, slot);
      stream4.push({ type: "toolcall_start", contentIndex: slot.contentIndex, partial: output });
      return slot;
    }
    if (item.type === "custom_tool_call") {
      const inputProperty = options?.grammarToolInputProperties?.get(item.name) ?? "input";
      const input = item.input || "";
      const block = {
        type: "toolCall",
        id: `${item.call_id}|${item.id}`,
        name: item.name,
        arguments: { [inputProperty]: input },
        ...item.namespace !== void 0 ? { namespace: item.namespace } : {}
      };
      output.content.push(block);
      unfinishedToolCalls.add(block);
      const slot = {
        type: "toolCall",
        block,
        contentIndex: output.content.length - 1,
        input: customInput(inputProperty, input)
      };
      outputSlots.set(outputIndex, slot);
      stream4.push({ type: "toolcall_start", contentIndex: slot.contentIndex, partial: output });
      return slot;
    }
    return void 0;
  };
  const getOrCreateSlot = (outputIndex, item) => {
    return outputSlots.get(outputIndex) ?? createSlot(outputIndex, item);
  };
  const backfillReasoningSignatures = (responseOutput) => {
    for (const item of responseOutput) {
      if (item.type !== "reasoning" || !item.encrypted_content)
        continue;
      const block = reasoningBlocksById.get(item.id);
      if (!block?.thinkingSignature)
        continue;
      const storedItem = JSON.parse(block.thinkingSignature);
      if (storedItem.encrypted_content)
        continue;
      block.thinkingSignature = JSON.stringify({
        ...storedItem,
        encrypted_content: item.encrypted_content
      });
    }
  };
  const finalizeResponse = (response) => {
    sawTerminalResponseEvent = true;
    backfillReasoningSignatures(response.output ?? []);
    if (response?.id) {
      output.responseId = response.id;
    }
    if (response?.usage) {
      const inputDetails = response.usage.input_tokens_details;
      const cachedTokens = inputDetails?.cached_tokens || 0;
      const cacheWriteTokens = inputDetails?.cache_write_tokens || 0;
      output.usage = {
        // OpenAI includes cached and cache-write tokens in input_tokens, so subtract both.
        input: Math.max(0, (response.usage.input_tokens || 0) - cachedTokens - cacheWriteTokens),
        output: response.usage.output_tokens || 0,
        cacheRead: cachedTokens,
        cacheWrite: cacheWriteTokens,
        reasoning: response.usage.output_tokens_details?.reasoning_tokens || 0,
        totalTokens: response.usage.total_tokens || 0,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
      };
    }
    calculateCost(model, output.usage);
    if (options?.applyServiceTierPricing) {
      const serviceTier = options.resolveServiceTier ? options.resolveServiceTier(response?.service_tier, options.serviceTier) : response?.service_tier ?? options.serviceTier;
      options.applyServiceTierPricing(output.usage, serviceTier);
    }
    const status = response?.status;
    const incompleteDetails = response?.incomplete_details;
    const incompleteReason = typeof incompleteDetails?.reason === "string" ? incompleteDetails.reason : void 0;
    output.rawStopReason = incompleteReason ? `${status}.${incompleteReason}` : status;
    const mappedStop = mapStopReason4(status, incompleteReason);
    output.stopReason = mappedStop.stopReason;
    if (mappedStop.errorMessage === void 0)
      delete output.errorMessage;
    else
      output.errorMessage = mappedStop.errorMessage;
    if (output.content.some((b) => b.type === "toolCall") && output.stopReason === "stop") {
      output.stopReason = "toolUse";
    }
  };
  for await (const event of openaiStream) {
    await options?.onProviderStreamEvent?.(event, model);
    if (event.type === "response.created") {
      output.responseId = event.response.id;
    } else if (event.type === "response.output_item.added") {
      createSlot(event.output_index, event.item);
    } else if (event.type === "response.reasoning_summary_text.delta") {
      const slot = getSlot(event.output_index, "thinking");
      if (!slot)
        continue;
      slot.block.thinking += event.delta;
      stream4.push({
        type: "thinking_delta",
        contentIndex: slot.contentIndex,
        delta: event.delta,
        partial: output
      });
    } else if (event.type === "response.reasoning_summary_part.done") {
      const slot = getSlot(event.output_index, "thinking");
      if (!slot)
        continue;
      slot.block.thinking += "\n\n";
      stream4.push({
        type: "thinking_delta",
        contentIndex: slot.contentIndex,
        delta: "\n\n",
        partial: output
      });
    } else if (event.type === "response.reasoning_text.delta") {
      const slot = getSlot(event.output_index, "thinking");
      if (!slot)
        continue;
      slot.block.thinking += event.delta;
      stream4.push({
        type: "thinking_delta",
        contentIndex: slot.contentIndex,
        delta: event.delta,
        partial: output
      });
    } else if (event.type === "response.output_text.delta") {
      const slot = getSlot(event.output_index, "text");
      if (!slot)
        continue;
      slot.block.text += event.delta;
      stream4.push({
        type: "text_delta",
        contentIndex: slot.contentIndex,
        delta: event.delta,
        partial: output
      });
    } else if (event.type === "response.refusal.delta") {
      const slot = getSlot(event.output_index, "text");
      if (!slot)
        continue;
      slot.block.text += event.delta;
      stream4.push({
        type: "text_delta",
        contentIndex: slot.contentIndex,
        delta: event.delta,
        partial: output
      });
    } else if (event.type === "response.function_call_arguments.delta") {
      const slot = getSlot(event.output_index, "toolCall");
      if (slot?.input.kind !== "json")
        continue;
      slot.block.arguments = slot.input.arguments.append(event.delta);
      pushToolCallDelta(slot, event.delta);
    } else if (event.type === "response.function_call_arguments.done") {
      const slot = getSlot(event.output_index, "toolCall");
      if (slot?.input.kind !== "json")
        continue;
      const replaced = slot.input.arguments.replace(event.arguments);
      slot.block.arguments = replaced.arguments;
      if (replaced.delta)
        pushToolCallDelta(slot, replaced.delta);
    } else if (event.type === "response.custom_tool_call_input.delta") {
      const slot = getSlot(event.output_index, "toolCall");
      if (slot?.input.kind !== "custom")
        continue;
      pushToolCallDelta(slot, appendCustomInput(slot.block, slot.input, event.delta));
    } else if (event.type === "response.custom_tool_call_input.done") {
      const slot = getSlot(event.output_index, "toolCall");
      if (slot?.input.kind !== "custom")
        continue;
      pushToolCallDelta(slot, closeCustomInput(slot.block, slot.input, event.input));
    } else if (event.type === "response.output_item.done") {
      const item = event.item;
      applyMessagePhaseStopReason(item);
      const slot = getOrCreateSlot(event.output_index, item);
      if (item.type === "reasoning" && slot?.type === "thinking") {
        const summaryText = item.summary?.map((s) => s.text).join("\n\n") || "";
        const contentText2 = item.content?.map((c) => c.text).join("\n\n") || "";
        slot.block.thinking = summaryText || contentText2 || slot.block.thinking;
        slot.block.thinkingSignature = JSON.stringify(item);
        reasoningBlocksById.set(item.id, slot.block);
        stream4.push({
          type: "thinking_end",
          contentIndex: slot.contentIndex,
          content: slot.block.thinking,
          partial: output
        });
        outputSlots.delete(event.output_index);
      } else if (item.type === "message" && slot?.type === "text") {
        slot.block.text = item.content?.map((c) => c.type === "output_text" ? c.text : c.refusal).join("") || "";
        slot.block.textSignature = encodeTextSignatureV1(item.id, item.phase ?? void 0);
        stream4.push({
          type: "text_end",
          contentIndex: slot.contentIndex,
          content: slot.block.text,
          partial: output
        });
        outputSlots.delete(event.output_index);
      } else if (item.type === "function_call" && slot?.type === "toolCall" && slot.input.kind === "json") {
        if (item.arguments)
          slot.input.arguments.replace(item.arguments);
        Object.assign(slot.block, slot.input.arguments.finish());
        if (item.namespace !== void 0)
          slot.block.namespace = item.namespace;
        unfinishedToolCalls.delete(slot.block);
        stream4.push({
          type: "toolcall_end",
          contentIndex: slot.contentIndex,
          toolCall: slot.block,
          partial: output
        });
        outputSlots.delete(event.output_index);
      } else if (item.type === "custom_tool_call" && slot?.type === "toolCall" && slot.input.kind === "custom") {
        pushToolCallDelta(slot, closeCustomInput(slot.block, slot.input, item.input));
        if (item.namespace !== void 0)
          slot.block.namespace = item.namespace;
        unfinishedToolCalls.delete(slot.block);
        stream4.push({
          type: "toolcall_end",
          contentIndex: slot.contentIndex,
          toolCall: slot.block,
          partial: output
        });
        outputSlots.delete(event.output_index);
      }
    } else if (event.type === "response.completed" || event.type === "response.incomplete") {
      finalizeResponse(event.response);
    } else if (event.type === "error") {
      throw new Error(`Error Code ${event.code}: ${event.message}` || "Unknown error");
    } else if (event.type === "response.failed") {
      sawTerminalResponseEvent = true;
      output.rawStopReason = event.response?.status;
      const error = event.response?.error;
      const details = event.response?.incomplete_details;
      const msg = error ? `${error.code || "unknown"}: ${error.message || "no message"}` : details?.reason ? `incomplete: ${details.reason}` : "Unknown error (no error details in response)";
      throw new Error(msg);
    }
  }
  if (!sawTerminalResponseEvent) {
    throw new Error("OpenAI Responses stream ended before a terminal response event");
  }
  if (output.stopReason === "toolUse") {
    for (const toolCall of unfinishedToolCalls) {
      throw new Error(`OpenAI Responses stream completed with an unfinished tool call: ${toolCall.name} (${toolCall.id})`);
    }
  }
}
function customInput(property, initialInput) {
  const buffer = { input: "", started: false, closed: false };
  return {
    kind: "custom",
    property,
    buffer,
    unsent: appendGrammarToolInputJsonDelta(buffer, property, initialInput) ?? ""
  };
}
function appendCustomInput(block, input, delta) {
  return sendCustomInput(block, input, appendGrammarToolInputJsonDelta(input.buffer, input.property, delta));
}
function closeCustomInput(block, input, finalInput) {
  return sendCustomInput(block, input, closeGrammarToolInputJson(input.buffer, input.property, finalInput));
}
function sendCustomInput(block, input, jsonDelta) {
  block.arguments = { [input.property]: input.buffer.input };
  if (input.unsent === "")
    return jsonDelta;
  const sent = input.unsent + (jsonDelta ?? "");
  input.unsent = "";
  return sent;
}
function mapStopReason4(status, incompleteReason) {
  if (!status)
    return { stopReason: "stop" };
  switch (status) {
    case "completed":
      return { stopReason: "stop" };
    case "incomplete":
      if (incompleteReason === "max_output_tokens") {
        return { stopReason: "length" };
      }
      return {
        stopReason: "error",
        errorMessage: incompleteReason ? `Response incomplete: ${incompleteReason}` : "Response incomplete without a provider reason"
      };
    case "failed":
    case "cancelled":
      return { stopReason: "error" };
    // These two are wonky ...
    case "in_progress":
    case "queued":
      return { stopReason: "stop" };
    default: {
      const _exhaustive = status;
      throw new Error(`Unhandled stop reason: ${_exhaustive}`);
    }
  }
}

// node_modules/commandcode-pi-ai/dist/api/openai-responses.js
var OPENAI_TOOL_CALL_PROVIDERS = /* @__PURE__ */ new Set(["openai", "openai-codex", "opencode"]);
var OPENAI_RESPONSES_MIN_OUTPUT_TOKENS = 16;
var CHATGPT_USAGE_URL = "https://chatgpt.com/settings/usage";
var CHATGPT_WORKSPACE_LIMIT_HINT = "You've reached your ChatGPT workspace's usage limit. Ask your workspace admin to increase it at admin.openai.com \u2192 Workspace \u2192 Usage limits.";
var CONFIGURATION_UPDATE_REQUEST_EFFORT = "medium";
function isChatGPTSignIn(model, apiKey) {
  return model.provider === "openai" && model.baseUrl === "https://api.openai.com/v1" && apiKey !== void 0 && !apiKey.startsWith("sk-");
}
function hasHeader3(headers, name2) {
  if (!headers)
    return false;
  const expected = name2.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === expected && value !== null && value.trim().length > 0)
      return true;
  }
  return false;
}
function getClientApiKey2(provider, apiKey, headers) {
  if (apiKey)
    return apiKey;
  if (hasHeader3(headers, "authorization") || hasHeader3(headers, "cf-aig-authorization"))
    return "unused";
  throw new Error(`No API key for provider: ${provider}`);
}
function detectSessionAffinityFormat(model) {
  return model.provider === "openrouter" || model.baseUrl.includes("openrouter.ai") ? "openrouter" : "openai";
}
function resolveCacheRetention3(cacheRetention, env) {
  if (cacheRetention) {
    return cacheRetention;
  }
  if (getProviderEnvValue("PI_CACHE_RETENTION", env) === "long") {
    return "long";
  }
  return "short";
}
function getCompat2(model) {
  return {
    supportsDeveloperRole: model.compat?.supportsDeveloperRole ?? true,
    supportsMidConvoSystemMessages: model.compat?.supportsMidConvoSystemMessages ?? false,
    sessionAffinityFormat: model.compat?.sessionAffinityFormat ?? detectSessionAffinityFormat(model),
    supportsLongCacheRetention: model.compat?.supportsLongCacheRetention ?? true,
    supportsStrictMode: model.compat?.supportsStrictMode ?? false,
    supportsOpenAIGrammarTools: model.compat?.supportsOpenAIGrammarTools ?? false,
    supportsAdditionalTools: model.compat?.supportsAdditionalTools ?? false,
    supportsToolSearch: model.compat?.supportsToolSearch ?? false,
    supportsExplicitPromptCacheMode: model.compat?.supportsExplicitPromptCacheMode ?? false,
    supportsMaxOutputTokens: model.compat?.supportsMaxOutputTokens ?? true,
    supportsMidConvoEffort: model.compat?.supportsMidConvoEffort ?? false
  };
}
function getConfigurationUpdateEffort(model, options, compat) {
  if (!compat.supportsMidConvoEffort || !options?.reasoningEffort || // Sign in with ChatGPT rejects configuration_update items.
  isChatGPTSignIn(model, options.apiKey)) {
    return void 0;
  }
  return model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort;
}
function getPromptCacheRetention(compat, cacheRetention) {
  return cacheRetention === "long" && compat.supportsLongCacheRetention && !compat.supportsExplicitPromptCacheMode ? "24h" : void 0;
}
function getPromptCacheOptions(compat, cacheRetention) {
  if (!compat.supportsExplicitPromptCacheMode)
    return void 0;
  if (cacheRetention === "none")
    return { mode: "explicit" };
  if (cacheRetention === "long" && compat.supportsLongCacheRetention)
    return { ttl: "30m" };
  return void 0;
}
var stream3 = (model, context, options) => {
  const stream4 = new AssistantMessageEventStream();
  const normalizedContext = resolveTranscript(context, getCompat2(model).supportsMidConvoSystemMessages);
  (async () => {
    const compat = getCompat2(model);
    const configurationUpdateEffort = getConfigurationUpdateEffort(model, options, compat);
    const output = {
      role: "assistant",
      content: [],
      api: model.api,
      provider: model.provider,
      model: model.id,
      ...configurationUpdateEffort === void 0 ? {} : { providerThinkingLevel: configurationUpdateEffort },
      usage: {
        input: 0,
        output: 0,
        cacheRead: 0,
        cacheWrite: 0,
        totalTokens: 0,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
      },
      stopReason: "pending",
      timestamp: Date.now()
    };
    try {
      const apiKey = getClientApiKey2(model.provider, options?.apiKey, options?.headers);
      const cacheRetention = resolveCacheRetention3(options?.cacheRetention, options?.env);
      const cacheSessionId = cacheRetention === "none" ? void 0 : options?.sessionId;
      const grammarToolInputProperties = createGrammarToolInputProperties(getDeclaredTools(normalizedContext.messages), compat.supportsOpenAIGrammarTools);
      const client = createClient3(model, normalizedContext, apiKey, options?.headers, options?.identity, options?.fetch, cacheSessionId);
      let params = buildParams3(model, normalizedContext, options, compat, grammarToolInputProperties, configurationUpdateEffort);
      const nextParams = await options?.onPayload?.(params, model);
      if (nextParams !== void 0) {
        params = nextParams;
      }
      const requestOptions = {
        ...options?.signal ? { signal: options.signal } : {},
        ...options?.timeoutMs !== void 0 ? { timeout: options.timeoutMs } : {},
        maxRetries: 0
      };
      const { data: openaiStream, response } = await retryProviderRequest(() => client.responses.create(params, requestOptions).withResponse(), {
        maxRetries: options?.maxRetries,
        maxRetryDelayMs: options?.maxRetryDelayMs,
        signal: options?.signal
      });
      await options?.onResponse?.({ status: response.status, headers: headersToRecord(response.headers) }, model);
      stream4.push({ type: "start", partial: output });
      await processResponsesStream(openaiStream, output, stream4, model, {
        onProviderStreamEvent: options?.onProviderStreamEvent,
        serviceTier: options?.serviceTier,
        grammarToolInputProperties,
        applyServiceTierPricing: (usage, serviceTier) => applyServiceTierPricing(usage, serviceTier, model)
      });
      if (options?.signal?.aborted) {
        throw new Error("Request was aborted");
      }
      if (output.stopReason === "pending") {
        throw new Error("OpenAI Responses stream ended without a stop reason");
      }
      if (output.stopReason === "aborted" || output.stopReason === "error") {
        throw new Error(output.errorMessage || "An unknown error occurred");
      }
      stream4.push({ type: "done", reason: output.stopReason, message: output });
      stream4.end();
    } catch (error) {
      output.stopReason = options?.signal?.aborted ? "aborted" : "error";
      const errorMessage2 = formatProviderError(normalizeProviderError(error), `${model.provider === "openai" ? "OpenAI" : model.provider} API error`);
      if (errorMessage2.includes("subscription_sharing_usage_limit_exceeded")) {
        output.errorMessage = `${errorMessage2}
Check your ChatGPT usage: ${CHATGPT_USAGE_URL}`;
      } else if (errorMessage2.includes("subscription_sharing_workplace_individual_usage_limit_exceeded")) {
        output.errorMessage = `${errorMessage2}
${CHATGPT_WORKSPACE_LIMIT_HINT}`;
      } else {
        output.errorMessage = errorMessage2;
      }
      stream4.push({ type: "error", reason: output.stopReason, error: output });
      stream4.end();
    }
  })();
  return stream4;
};
var streamSimple3 = (model, context, options) => {
  getClientApiKey2(model.provider, options?.apiKey, options?.headers);
  const base = {
    ...buildBaseOptions(model, context, options, options?.apiKey),
    toolChoice: options?.toolChoice
  };
  const clampedReasoning = options?.reasoning ? clampThinkingLevel(model, options.reasoning) : void 0;
  const reasoningEffort = clampedReasoning === "off" ? void 0 : clampedReasoning;
  return stream3(model, context, {
    ...base,
    reasoningEffort
  });
};
function createClient3(model, context, apiKey, optionsHeaders, identity, fetch, sessionId) {
  const compat = getCompat2(model);
  const headers = { ...getIdentityHeaders(model, identity), ...model.headers };
  if (model.provider === "github-copilot") {
    const hasImages = hasCopilotVisionInput(context.messages);
    const copilotHeaders = buildCopilotDynamicHeaders({
      messages: context.messages,
      hasImages
    });
    Object.assign(headers, copilotHeaders);
  }
  if (sessionId) {
    if (compat.sessionAffinityFormat === "openrouter") {
      headers["x-session-id"] = sessionId;
    } else {
      if (compat.sessionAffinityFormat === "openai") {
        headers.session_id = sessionId;
      }
      headers["x-client-request-id"] = sessionId;
    }
  }
  if (optionsHeaders) {
    Object.assign(headers, optionsHeaders);
  }
  return new OpenAI2({
    apiKey,
    baseURL: model.baseUrl,
    dangerouslyAllowBrowser: true,
    fetch,
    defaultHeaders: headers
  });
}
function buildParams3(model, context, options, compat, grammarToolInputProperties, configurationUpdateEffort) {
  const transcriptTools = resolveTranscriptTools(context.messages, getResponsesToolSupport(compat));
  const messages = convertResponsesMessages(model, context, OPENAI_TOOL_CALL_PROVIDERS, {
    grammarToolInputProperties,
    supportsMidConvoSystemMessages: compat.supportsMidConvoSystemMessages,
    supportsAdditionalTools: compat.supportsAdditionalTools,
    supportsToolSearch: compat.supportsToolSearch,
    toolOptions: {
      supportsStrictMode: compat.supportsStrictMode,
      supportsOpenAIGrammarTools: compat.supportsOpenAIGrammarTools
    },
    configurationUpdateEffort
  });
  const cacheRetention = resolveCacheRetention3(options?.cacheRetention, options?.env);
  const omitUnsupportedFields = isChatGPTSignIn(model, options?.apiKey);
  const params = {
    model: model.id,
    input: messages,
    stream: true,
    prompt_cache_key: cacheRetention === "none" ? void 0 : clampOpenAIPromptCacheKey(options?.sessionId),
    prompt_cache_retention: omitUnsupportedFields ? void 0 : getPromptCacheRetention(compat, cacheRetention),
    prompt_cache_options: omitUnsupportedFields ? void 0 : getPromptCacheOptions(compat, cacheRetention),
    store: false
  };
  if (options?.maxTokens && compat.supportsMaxOutputTokens && !omitUnsupportedFields) {
    params.max_output_tokens = Math.max(options.maxTokens, OPENAI_RESPONSES_MIN_OUTPUT_TOKENS);
  }
  if (options?.temperature !== void 0 && !omitUnsupportedFields) {
    params.temperature = options?.temperature;
  }
  if (options?.serviceTier !== void 0) {
    params.service_tier = options.serviceTier;
  }
  if (transcriptTools.requestTools.length > 0) {
    params.tools = convertResponsesTools(transcriptTools.requestTools, {
      supportsStrictMode: compat.supportsStrictMode,
      supportsOpenAIGrammarTools: compat.supportsOpenAIGrammarTools
    });
  }
  if (options?.toolChoice !== void 0) {
    params.tool_choice = options.toolChoice;
  }
  const reasoningEffort = options?.reasoningEffort ?? (options?.reasoningSummary ? "medium" : void 0);
  if (model.reasoning) {
    if (reasoningEffort) {
      const requestedEffort = options?.reasoningEffort ? model.thinkingLevelMap?.[options.reasoningEffort] ?? options.reasoningEffort : reasoningEffort;
      const effort = configurationUpdateEffort === void 0 ? requestedEffort : CONFIGURATION_UPDATE_REQUEST_EFFORT;
      params.reasoning = {
        effort,
        summary: options?.reasoningSummary || "auto"
      };
      params.include = ["reasoning.encrypted_content"];
    } else if (model.provider !== "github-copilot" && model.thinkingLevelMap?.off !== null) {
      params.reasoning = {
        effort: model.thinkingLevelMap?.off ?? "none"
      };
    }
    if (model.provider === "xai")
      params.include = ["reasoning.encrypted_content"];
  }
  const samplingParams = resolveSamplingParams(model, reasoningEffort ?? "off", options?.samplingParams);
  if (samplingParams) {
    Object.assign(params, samplingParams);
  }
  return params;
}
function getServiceTierCostMultiplier(model, serviceTier) {
  switch (serviceTier) {
    case "flex":
      return 0.5;
    case "priority":
    case "fast":
      return model.id === "gpt-5.5" ? 2.5 : 2;
    default:
      return 1;
  }
}
function applyServiceTierPricing(usage, serviceTier, model) {
  const multiplier = getServiceTierCostMultiplier(model, serviceTier);
  if (multiplier === 1)
    return;
  usage.cost.input *= multiplier;
  usage.cost.output *= multiplier;
  usage.cost.cacheRead *= multiplier;
  usage.cost.cacheWrite *= multiplier;
  usage.cost.total = usage.cost.input + usage.cost.output + usage.cost.cacheRead + usage.cost.cacheWrite;
}

// src/catalog.ts
import { LlmError as LlmError2, attributionHeaders } from "@deepseek-ai/dsh-llm";

// src/commandcode-metadata.ts
var DEEPSEEK_PEAK_MULTIPLIERS = [
  {
    when: {
      all: [
        { utc_days: { in: ["mon", "tue", "wed", "thu", "fri"] } },
        {
          any: [
            { utc_hours: { gte: "01:00", lt: "04:00" } },
            { utc_hours: { gte: "06:00", lt: "10:00" } }
          ]
        }
      ]
    },
    factor: 2
  }
];
function p(input, output, cacheRead = 0, cacheWrite = 0, hasMultipliers = false) {
  return { input, output, cacheRead, cacheWrite, ...hasMultipliers ? { multipliers: true } : {} };
}
function scaled(price, factor) {
  const round = (n) => Math.round(n * 1e6) / 1e6;
  return {
    input: round(price.input * factor),
    output: round(price.output * factor),
    cacheRead: round(price.cacheRead * factor),
    cacheWrite: round(price.cacheWrite * factor),
    ...price.multipliers ? { multipliers: true } : {}
  };
}
function allowances(entries) {
  const out = {};
  if (entries.go !== void 0) out.go = entries.go;
  if (entries.goat !== void 0) out.goat = entries.goat;
  if (entries.pro !== void 0) out.pro = entries.pro;
  if (entries.max10 !== void 0) out["max-10x"] = entries.max10;
  if (entries.max20 !== void 0) out["max-20x"] = entries.max20;
  if (entries.teamPro !== void 0) out["team-pro"] = entries.teamPro;
  return out;
}
var ALL_EFFORTS = ["low", "medium", "high", "xhigh", "max"];
var QUAD_EFFORTS = ["low", "medium", "high", "xhigh"];
var TRI_EFFORTS = ["low", "medium", "high"];
var TEXT_IMAGE = ["text", "image"];
var TEXT_ONLY = ["text"];
var STD_OPEN = allowances({ go: 6, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 });
var PRO_STANDARD = allowances({ pro: 30, max10: 150, max20: 300, teamPro: 40 });
var MAX_PREMIUM = allowances({ max10: 100, max20: 200 });
var METADATA_ROWS = {
  // ---- Free models ($0, 1,000 requests/day per account) ----
  "recursive/flint-v1.0:free": {
    contextWindow: 262144,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: false,
    price: p(0, 0, 0, 0),
    minPlan: "go",
    freeDailyLimit: 1e3,
    releaseDate: "2026-11-16"
  },
  "stealth/glyph-cluster:free": {
    contextWindow: 256e3,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(0, 0, 0, 0),
    minPlan: "go",
    freeDailyLimit: 1e3,
    releaseDate: "2026-10-07"
  },
  "thinkingmachines/inkling-2-small:free": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "high", "max"],
    price: p(0, 0, 0, 0),
    minPlan: "go",
    freeDailyLimit: 1e3
  },
  // ---- DeepSeek ----
  "deepseek/deepseek-v4-pro": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["off", "high", "max"],
    price: p(0.66, 1.98, 0.022, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 6, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "deepseek/deepseek-v4-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["off", "high", "max"],
    price: p(0.15, 0.6, 3e-3, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 6, goat: 60, pro: 70, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "deepseek/deepseek-v4-flash-vision-exp": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["off", "high", "max"],
    price: p(0.15, 0.6, 3e-3, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "deepseek/deepseek-v4-flash-fast": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["low", "high", "max"],
    price: p(0.28, 0.56, 0.07),
    planMonthlyUsage: allowances({ go: 8, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "deepseek/deepseek-v4.1-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["off", "low", "high", "max"],
    price: p(0.15, 0.6, 3e-3, 0, true),
    moatPrice: scaled(p(0.15, 0.6, 3e-3, 0, true), 0.4),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 10, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "deepseek/deepseek-v4.1-flash-fast": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["off", "low", "high", "max"],
    price: p(0.16, 0.58, 0.016, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 6, goat: 60, pro: 70, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "deepseek/deepseek-v4.1-flash-ultrafast": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["off", "low", "high", "max"],
    price: p(2.4, 9.6, 0.048),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  // ---- Moonshot / Kimi ----
  "moonshotai/kimi-k3.1-pro": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "high", "max"],
    price: p(2, 10, 0.2),
    moatPrice: p(1.4, 7, 0.14),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "moonshotai/kimi-k3": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "high", "max"],
    price: p(3, 15, 0.3),
    moatPrice: p(1.8, 9, 0.18),
    planMonthlyUsage: allowances({ go: 8, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "moonshotai/kimi-k2.7-code": {
    contextWindow: 256e3,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.95, 4, 0.19),
    planMonthlyUsage: allowances({ go: 9, goat: 60, pro: 70, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "moonshotai/kimi-k2.7-code-highspeed": {
    contextWindow: 262e3,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(1.9, 8, 0.38),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "moonshotai/kimi-k2.6": {
    contextWindow: 256e3,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.95, 4, 0.16),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "moonshotai/kimi-k2.5": {
    contextWindow: 256e3,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.6, 3, 0.1),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  // ---- Zhipu / GLM ----
  "z-ai/glm-5.3-flash": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["low", "high", "max"],
    price: p(0.15, 0.5, 0.03),
    moatPrice: p(0.045, 0.15, 9e-3),
    planMonthlyUsage: allowances({ go: 10, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "z-ai/glm-5.3-flashx": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["low", "high", "max"],
    price: p(0.37, 1.25, 0.075),
    moatPrice: p(0.222, 0.75, 0.045),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "zai-org/glm-5.3": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["low", "high", "max"],
    price: p(1.4, 4.4, 0.26),
    moatPrice: p(0.49, 1.54, 0.091),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "zai-org/glm-5.2": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: ["high", "max"],
    price: p(1.4, 4.4, 0.26),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "zai-org/glm-5.2-fast": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(3, 10.25, 0.5),
    planMonthlyUsage: allowances({ go: 9, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "zai-org/glm-5.1": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(1.4, 4.4, 0.26),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "zai-org/glm-5": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(1, 3.2, 0.2),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  // ---- MiniMax ----
  "minimax/minimax-m3.1-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(0.15, 0.6, 0.015),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "minimaxai/minimax-m3": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.3, 1.2, 0.06),
    moatPrice: p(0.3, 1.2, 0.06),
    planMonthlyUsage: allowances({ go: 8, goat: 47, pro: 57, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "minimaxai/minimax-m2.7": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.3, 1.2, 0.06),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "minimaxai/minimax-m2.5": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.3, 1.2, 0.03),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  // ---- Qwen ----
  "qwen/qwen4-max": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["off", "low", "high", "xhigh"],
    price: p(1.5, 4.5, 0.075, 1.875),
    planMonthlyUsage: allowances({ go: 6, goat: 15, pro: 25, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "qwen/qwen3.8-omni-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "xhigh"],
    price: p(0.15, 0.47, 0.016),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "qwen/qwen3.8-max-prime": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "xhigh"],
    price: p(4, 12, 0.5, 5),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "qwen/qwen3.8-max-0902": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "xhigh"],
    price: p(2, 6, 0.25),
    planMonthlyUsage: allowances({ go: 7, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "qwen/qwen3.8-max": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "xhigh"],
    price: p(2, 6, 0.25, 2.5),
    planMonthlyUsage: allowances({ go: 7, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "qwen/qwen3.8-27b": {
    contextWindow: 262144,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "xhigh"],
    price: p(0.4, 3, 0.04),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "qwen/qwen3.8-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["low", "medium", "xhigh"],
    price: p(0.16, 0.47, 0.016),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "qwen/qwen3.7-max": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(2.5, 7.5, 0.5, 3.13),
    planMonthlyUsage: allowances({ go: 10, goat: 33, pro: 43, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "qwen/qwen3.7-plus": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.4, 1.6, 0.08, 0.5),
    planMonthlyUsage: allowances({ go: 10, goat: 33, pro: 43, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "qwen/qwen3.7-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.03, 0.13, 6e-3, 0.038),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "qwen/qwen3.6-max-preview": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(1.3, 7.8, 0.26, 1.63),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "qwen/qwen3.6-plus": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.5, 3, 0.1),
    planMonthlyUsage: allowances({ go: 10, goat: 33, pro: 43, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  // ---- Other Open Models ----
  "ornith/ornith-1.5-122b": {
    contextWindow: 262144,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.16, 0.64, 0.02),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "xiaomi/mimo-v2.6-pro": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.435, 0.87, 36e-4),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "xiaomi/mimo-v2.6-pro-ultraspeed": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(4.35, 8.7, 0.036),
    planMonthlyUsage: allowances({ goat: 10, pro: 20, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "xiaomi/mimo-v2.6-flash": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.14, 0.28, 28e-4),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "meituan/longcat-2.0": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.3, 1.2, 6e-3),
    planMonthlyUsage: allowances({ go: 10, goat: 50, pro: 60, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "stepfun/step-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1, 2.7, 0.1),
    moatPrice: p(0.9, 2.43, 0.09),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "stepfun/step-5-preview": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1, 2.7, 0.05),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "stepfun/step-3.7-flash": {
    contextWindow: 256e3,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.2, 1.15, 0.04),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "stepfun/step-3.5-flash": {
    contextWindow: 262144,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.09, 0.3, 0.02),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "tencent/hy3-paid": {
    contextWindow: 262144,
    maxTokens: 32768,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.14, 0.58, 0.035),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "tencent/hy4": {
    contextWindow: 1024e3,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.834, 2.501, 0.042),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "tencent/hy4-flash": {
    contextWindow: 1024e3,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["off", "high"],
    price: p(0.07, 0.281, 3e-3),
    planMonthlyUsage: allowances({ go: 6, goat: 15, pro: 25, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go",
    releaseDate: "2026-11-16"
  },
  "tencent/hy4-preview": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.834, 2.501, 0.042),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "nvidia/nemotron-3-ultra-550b-a55b": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    price: p(0.6, 2.4, 0.12),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "nvidia/nemotron-3.5-super-vl": {
    contextWindow: 262144,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.2, 0.5, 0.04),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "thinkingmachines/inkling": {
    contextWindow: 256e3,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(1, 4.05, 0.17),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "thinkingmachines/inkling-small": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    price: p(0.5, 1.2, 0.1),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "thinkingmachines/inkling-2-mini": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.075, 0.3, 0.015),
    planMonthlyUsage: allowances({ go: 6, goat: 15, pro: 25, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "inclusionai/ling-3.1-flash": {
    contextWindow: 262144,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.3, 0.9, 0.06),
    moatPrice: p(0.15, 0.45, 0.03),
    planMonthlyUsage: allowances({ go: 6, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "inclusionai/ling-3.1-flash-1019": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_ONLY,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.3, 0.9, 0.06),
    moatPrice: p(0.12, 0.36, 0.024),
    planMonthlyUsage: allowances({ go: 6, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "go"
  },
  "mistral/mistral-large-4": {
    contextWindow: 524288,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1.36, 4.18, 0.14),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  // ---- Anthropic ----
  "claude-sonnet-5-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(2, 10, 0.1, 2.5),
    planMonthlyUsage: allowances({ goat: 10, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "claude-sonnet-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(2, 10, 0.2, 2.5),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "claude-sonnet-4-6": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(3, 15, 0.3, 3.75),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "claude-fable-5-2": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(8, 40, 0.2, 10),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-fable-5-1": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(10, 50, 0.25, 12.5),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-fable-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(10, 50, 1, 12.5),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-opus-5-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(4, 20, 0.2, 5),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-opus-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(5, 25, 0.5, 6.25),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-opus-4-8": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(5, 25, 0.5, 6.25),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-opus-4-7": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(5, 25, 0.5, 6.25),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "claude-haiku-5-5": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(0.1, 0.5, 0.01, 0.125),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "claude-haiku-4-5-20251001": {
    contextWindow: 2e5,
    maxTokens: 32768,
    inputModalities: TEXT_IMAGE,
    reasoning: false,
    price: p(1, 5, 0.1, 1.25),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  // ---- OpenAI ----
  "gpt-6-astra": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(10, 50, 1, 12.5),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "gpt-6.2-astra": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(8, 40, 0.4, 10),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "gpt-6.2-sol": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(2, 10, 0.1, 2.5),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-6.1-sol": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(2, 10, 0.1, 2.5),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "gpt-6.1-terra": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(1, 5, 0.05, 1.25),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-6-sol": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(2, 10, 0.2, 2.5),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-6-luna": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(0.1, 0.5, 0.01, 0.125),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "gpt-5.6-sol": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(5, 30, 0.5, 6.25),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "gpt-5.6-terra": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(2, 12, 0.2, 2.5),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-5.6-luna": {
    contextWindow: 105e4,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(0.2, 1.2, 0.02, 0.25),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "gpt-5.5": {
    contextWindow: 4e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(5, 30, 0.5),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-5.4": {
    contextWindow: 4e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(2.5, 15, 0.25),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-5.3-codex": {
    contextWindow: 4e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(2, 8, 0.5),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "gpt-5.4-mini": {
    contextWindow: 4e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.75, 4.5, 0.075),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  // ---- Google ----
  "google/gemini-4-carbon": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(2, 10, 0.1),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "google/gemini-4-neon": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(3, 15, 0.15),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "google/gemini-4-argon": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(2, 10, 0.1),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "google/gemini-3.8-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1.5, 7.5, 0.15),
    planMonthlyUsage: allowances({ goat: 40, pro: 50, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "google/gemini-3.7-flash": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1.5, 7.5, 0.15, 0.08334),
    planMonthlyUsage: allowances({ goat: 40, pro: 50, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "google/gemini-3.6-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1.5, 7.5, 0.15),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "google/gemini-3.5-flash": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1.5, 9, 0.15),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "google/gemini-3.5-flash-lite": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.3, 2.5, 0.03),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "google/gemini-3.1-flash-lite": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(0.25, 1.5, 0.03),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  // ---- Sakana ----
  "sakana/fugu-ultra": {
    contextWindow: 1e6,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ["high", "xhigh"],
    price: p(5, 30, 0.5),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  // ---- Meta ----
  "meta/muse-spark-1.1": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(1.25, 4.25, 0.15),
    planMonthlyUsage: PRO_STANDARD,
    minPlan: "pro"
  },
  "meta/muse-spark-1.2": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(1.25, 4.25, 0.15),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "meta/muse-spark-1.2-contributor": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(0.1, 0.2, 2e-3),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "meta/muse-spark-1.3": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(1.25, 4.25, 0.15),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "meta/muse-spark-1.3-contributor": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(0.1, 0.2, 2e-3),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "meta/muse-spark-open": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(1.25, 4.25, 0.15),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "meta/muse-wonder-1.0": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(4, 20, 0.2),
    planMonthlyUsage: MAX_PREMIUM,
    minPlan: "max-10x"
  },
  "meta/muse-ember": {
    contextWindow: 1048576,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: ALL_EFFORTS,
    price: p(0.1, 0.5, 4e-3),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  // ---- xAI ----
  "xai/grok-4.5": {
    contextWindow: 5e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: TRI_EFFORTS,
    price: p(2, 6, 0.5),
    planMonthlyUsage: STD_OPEN,
    minPlan: "go"
  },
  "xai/grok-4.6": {
    contextWindow: 5e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(2, 6, 0.5),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  },
  "xai/grok-4.7": {
    contextWindow: 5e5,
    maxTokens: 65536,
    inputModalities: TEXT_IMAGE,
    reasoning: true,
    efforts: QUAD_EFFORTS,
    price: p(2, 6, 0.5),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }),
    minPlan: "goat"
  }
};
function isFreeModelId(id) {
  return /:free$/i.test(id.trim());
}
function lookupCommandCodeMetadata(id) {
  const key = id.trim().toLowerCase();
  const direct = METADATA_ROWS[key];
  if (direct) return direct;
  if (isFreeModelId(key)) {
    return {
      maxTokens: 32768,
      inputModalities: TEXT_ONLY,
      reasoning: true,
      price: p(0, 0, 0, 0),
      minPlan: "go",
      freeDailyLimit: 1e3
    };
  }
  return void 0;
}

// src/catalog.ts
import { randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
var THINKING_LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
var NATIVE_THINKING_FLAGS = /* @__PURE__ */ new Set(["deepseek", "zai", "qwen", "qwen-chat-template"]);
var BUDGET_PRESETS = { minimal: 1024, low: 2048, medium: 8192, high: 16384 };
var FALLBACK_CONTEXT_WINDOW = 131072;
var FALLBACK_MAX_TOKENS = 32768;
var ADAPTIVE_THINKING = /(opus[-.](4[-.]6|4[-.]7|4[-.]8|5)|sonnet[-.](4[-.]6|5)|fable[-.]5|haiku[-.]5|mythos[-.]5)/i;
function supportsThinkingBudget(api, compat) {
  const options = compat;
  return api === "anthropic-messages" ? options?.forceAdaptiveThinking !== true : api === "openai-completions" && Boolean(options?.thinkingTokenBudgetField || options?.supportsThinkingTokenBudget);
}
function reasoningBudgetRange(model) {
  if (!model.reasoning || !model.reasoningBudget) return void 0;
  const max = Math.min(model.reasoningBudget.max, model.maxTokens - 1024);
  return max >= model.reasoningBudget.min ? { min: model.reasoningBudget.min, max } : void 0;
}
function unsupportedThinkingLevels() {
  return Object.fromEntries(THINKING_LEVELS.map((level) => [level, null]));
}
function ignoredBudgetReason(model, tokens, range) {
  const value = Number.isFinite(tokens) ? String(tokens) : "non-numeric";
  if (tokens > MAX_THINKING_BUDGET_TOKENS) {
    return `configured thinking budget ${value} is ignored: it exceeds the ${MAX_THINKING_BUDGET_TOKENS}-token cap`;
  }
  if (range === void 0) {
    return `configured thinking budget ${value} is ignored: model "${model.id}" exposes no usable numeric thinking budget`;
  }
  return `configured thinking budget ${value} is ignored: model "${model.id}" accepts ${range.min}-${range.max} tokens`;
}
function reasoningChoices(model, onWarning) {
  if (!model.reasoning) {
    for (const tokens of new Set(model.reasoningBudgetPresets ?? [])) {
      onWarning?.(`configured thinking budget ${Number.isFinite(tokens) ? String(tokens) : "non-numeric"} is ignored: model "${model.id}" exposes no reasoning controls`);
    }
    return [];
  }
  const range = reasoningBudgetRange(model);
  const valid = (tokens) => range !== void 0 && Number.isSafeInteger(tokens) && tokens >= range.min && tokens <= range.max && tokens <= MAX_THINKING_BUDGET_TOKENS;
  const presets = [];
  for (const tokens of new Set(model.reasoningBudgetPresets ?? [])) {
    if (valid(tokens)) presets.push(tokens);
    else onWarning?.(ignoredBudgetReason(model, tokens, range));
  }
  presets.sort((a, b) => a - b);
  if (range && model.reasoningControl === "budget") {
    const choices = Object.entries(BUDGET_PRESETS).filter(([, tokens]) => valid(tokens)).map(([id, tokens]) => ({ id, tokens }));
    const existing = new Set(choices.map((choice) => choice.tokens));
    for (const tokens of new Set(presets.length > 0 || choices.length > 0 ? presets : [range.min])) {
      if (valid(tokens) && !existing.has(tokens)) {
        choices.push({ id: `budget:${tokens}`, tokens });
        existing.add(tokens);
      }
    }
    const enabled = choices.sort((a, b) => a.tokens - b.tokens).map(({ id, tokens }) => ({ id, name: `${tokens.toLocaleString("en-US")} tokens` }));
    return model.thinkingLevelMap?.off === null ? enabled : [{ id: "off", name: "Off" }, ...enabled];
  }
  return [...getSupportedThinkingLevels(model).map((id) => ({
    id,
    name: model.reasoningControl === "toggle" && id === "high" ? "On" : `${id.charAt(0).toUpperCase()}${id.slice(1)}`
  })), ...range === void 0 ? [] : presets.map((tokens) => ({ id: `budget:${tokens}`, name: `${tokens.toLocaleString("en-US")} tokens` }))];
}
function clampThinkingBudget(range, requested) {
  if (requested === void 0 || !Number.isFinite(requested)) return range.min;
  return Math.min(Math.max(Math.round(requested), range.min), range.max);
}
function reasoningIntent(model, level, onWarning) {
  if (level === void 0) return { kind: "default" };
  if (level === "off") return { kind: "off" };
  const range = reasoningBudgetRange(model);
  if (range && (model.reasoningControl === "budget" || level.startsWith("budget:"))) {
    const requested = level.startsWith("budget:") ? Number(level.slice(7)) : BUDGET_PRESETS[level];
    const usable = requested !== void 0 && Number.isSafeInteger(requested) && requested >= range.min && requested <= range.max;
    const tokens = usable ? requested : clampThinkingBudget(range, requested);
    if (!usable) {
      onWarning?.(`selected thinking budget ${requested === void 0 ? "unavailable" : String(requested)} was clamped to ${tokens} tokens for model "${model.id}"`);
    }
    return { kind: "budget", min: range.min, tokens };
  }
  return model.reasoningControl === "toggle" ? { kind: "on" } : { kind: "effort", level };
}
function object3(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function withoutKeys(value, keys) {
  const source = object3(value);
  if (!source) return value;
  const result = { ...source };
  for (const key of keys) delete result[key];
  return Object.keys(result).length > 0 ? result : void 0;
}
function reasoningRequest(intent) {
  return {
    ...intent.kind === "effort" ? { reasoning: intent.level } : intent.kind === "budget" ? { reasoning: "high", thinkingBudgets: { high: intent.tokens } } : intent.kind === "on" ? { reasoning: "high" } : {},
    onPayload(payload) {
      if (intent.kind === "off" || intent.kind === "effort") return payload;
      const source = object3(payload);
      if (!source) return payload;
      const body = { ...source };
      if (intent.kind === "budget") {
        const thinking = object3(body.thinking);
        const actual = thinking?.budget_tokens ?? body.thinking_token_budget ?? body.thinking_budget ?? body.thinking_budget_tokens;
        const ceiling = body.max_tokens ?? body.max_completion_tokens;
        if (typeof actual !== "number" || actual < intent.min || typeof ceiling === "number" && actual > ceiling - 1024) {
          throw new LlmError2(`commandcode thinking budget requires at least ${intent.min} tokens of available thinking space`, "INVALID_REQUEST");
        }
      }
      delete body.reasoning_effort;
      body.reasoning = withoutKeys(body.reasoning, ["effort"]);
      body.output_config = withoutKeys(body.output_config, ["effort"]);
      if (intent.kind === "default") {
        delete body.thinking;
        delete body.enable_thinking;
        body.chat_template_kwargs = withoutKeys(body.chat_template_kwargs, ["enable_thinking"]);
      }
      for (const key of ["reasoning", "output_config", "chat_template_kwargs"]) {
        if (body[key] === void 0) delete body[key];
      }
      return body;
    }
  };
}
function record(value) {
  return object3(value) ?? {};
}
function positiveInteger(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : void 0;
}
function modelBaseURL(api, baseURL, source = "main") {
  const base = assertBaseURL(baseURL, source === "free" ? "freeBaseURL" : "baseURL");
  return api === "anthropic-messages" ? base.replace(/\/v1$/, "") : base;
}
function selectApi(id, endpoints) {
  const lower = id.toLowerCase();
  const hasMessages = endpoints.includes("/messages");
  const hasResponses = endpoints.includes("/responses");
  const hasChat = endpoints.includes("/chat/completions");
  if (lower.startsWith("claude-") && hasMessages) return "anthropic-messages";
  if (hasMessages && !hasChat && !hasResponses) return "anthropic-messages";
  if (lower.startsWith("gpt-") && hasResponses) return "openai-responses";
  if (hasChat) return "openai-completions";
  if (hasResponses) return "openai-responses";
  if (hasMessages) return "anthropic-messages";
  return void 0;
}
function compatibility(api, id, efforts) {
  const family = id.toLowerCase();
  if (api === "openai-completions") {
    const format = /deepseek|moonshot|kimi|longcat|meituan/.test(family) ? "deepseek" : /z-ai|zai-org|zhipu|\bglm/.test(family) ? "zai" : /qwen|alibaba/.test(family) ? "qwen" : "openai";
    return {
      supportsStore: false,
      supportsDeveloperRole: false,
      maxTokensField: "max_tokens",
      supportsReasoningEffort: efforts.length > 0,
      thinkingFormat: format
    };
  }
  if (api === "openai-responses") {
    return { sessionAffinityFormat: "openai-nosession" };
  }
  if (api === "anthropic-messages") {
    const adaptive = ADAPTIVE_THINKING.test(family);
    return {
      forceAdaptiveThinking: adaptive,
      supportsTemperature: true,
      ...family.includes("qwen") ? { allowEmptySignature: true } : {}
    };
  }
  return void 0;
}
function buildReasoningControls(api, reasoningSupported, efforts, compat) {
  const map = unsupportedThinkingLevels();
  if (!reasoningSupported) return { reasoning: false, thinkingLevelMap: map };
  for (const level of efforts) {
    if (THINKING_LEVELS.includes(level)) map[level] = level === "off" ? "none" : level;
  }
  const format = compat?.thinkingFormat;
  const native = api === "anthropic-messages" || NATIVE_THINKING_FLAGS.has(format ?? "");
  if (efforts.length === 0) {
    if (api === "anthropic-messages" && supportsThinkingBudget(api, compat)) {
      map.high = "high";
      return {
        reasoning: true,
        thinkingLevelMap: map,
        reasoningControl: "budget",
        reasoningBudget: { min: 1024, max: 64e3 }
      };
    }
    if (native) {
      map.high = "high";
      delete map.off;
      return { reasoning: true, thinkingLevelMap: map, reasoningControl: "toggle" };
    }
    return { reasoning: false, thinkingLevelMap: map };
  }
  return {
    reasoning: true,
    thinkingLevelMap: map,
    reasoningControl: "effort",
    ...api === "anthropic-messages" && supportsThinkingBudget(api, compat) ? { reasoningBudget: { min: 1024, max: 64e3 } } : {}
  };
}
function listingRows(body, onInvalidRows) {
  const data = record(body).data;
  if (!Array.isArray(data)) throw new Error('the model listing has no "data" array');
  const rows = [], invalid = [];
  for (const [index, entry] of data.entries()) {
    const row = record(entry);
    if (typeof row.id === "string" && row.id.trim().length > 0) rows.push(row);
    else invalid.push(index + 1);
  }
  if (data.length > 0 && rows.length === 0) throw new Error("the nonempty model listing has no valid model ids");
  if (invalid.length > 0) {
    onInvalidRows?.(`Model listing ignored ${invalid.length} of ${data.length} rows with invalid model ids (rows ${invalid.slice(0, 8).join(", ")}${invalid.length > 8 ? ", \u2026" : ""}); the listing may be incomplete`);
  }
  return rows;
}
function endpointsOf(data) {
  if (Array.isArray(data.supported_endpoints)) {
    return data.supported_endpoints.filter((item) => typeof item === "string");
  }
  const apiDecl = object3(data.api);
  if (!apiDecl) return [];
  const out = [];
  if (object3(apiDecl["chat-completions"])) out.push("/chat/completions");
  if (object3(apiDecl.responses)) out.push("/responses");
  if (object3(apiDecl.messages)) out.push("/messages");
  return out;
}
function readLiveModelIds(body, onInvalidRows) {
  return [...new Set(listingRows(body, onInvalidRows).filter((row) => {
    const eps = endpointsOf(row);
    return eps.length === 0 ? row.type === "chat" : selectApi(row.id, eps) !== void 0;
  }).map((row) => row.id))];
}
function readModelDirectory(body, baseURL, source = "main") {
  const models = /* @__PURE__ */ new Map(), details = /* @__PURE__ */ new Map(), errors = /* @__PURE__ */ new Map();
  let warning;
  for (const data of listingRows(body, (value) => {
    warning = value;
  })) {
    const id = data.id.trim();
    if (details.has(id)) continue;
    const endpoints = endpointsOf(data);
    if (endpoints.length > 0 && endpoints.every((ep) => ep === "/systemone")) continue;
    if (data.type !== void 0 && data.type !== "chat") continue;
    const known = lookupCommandCodeMetadata(id);
    const livePricing = readModelCost(data.pricing ?? data.cost);
    const isFree = livePricing?.free === true || livePricing === void 0 && (isFreeModelId(id) || known?.price !== void 0 && known.price.input === 0 && known.price.output === 0 && known.price.cacheRead === 0 && known.price.cacheWrite === 0);
    if (source === "free" && !isFree) continue;
    const price = livePricing?.cost ?? known?.price;
    const multipliers = livePricing?.multipliers ?? known?.pricingMultipliers;
    const liveModalities = normalizeInputModalities(record(data.modalities).input);
    const defaultFamilyVision = /^(?:claude-|gpt-|google\/)/.test(id.toLowerCase());
    const inputModalities = liveModalities ?? known?.inputModalities ?? (defaultFamilyVision ? ["text", "image"] : ["text"]);
    const planMonthlyUsage = parseCcPlanMonthlyUsage(data.plan_monthly_usage) ?? known?.planMonthlyUsage;
    const releaseDate = validReleaseDate(data.release_date) ? data.release_date : known?.releaseDate;
    const freeDailyLimit = positiveInteger(data.free_daily_limit) ?? known?.freeDailyLimit ?? (isFree ? FREE_DAILY_REQUEST_LIMIT : void 0);
    details.set(id, {
      deprecated: data.status === "deprecated" || data.deprecated === true,
      ...releaseDate ? { releaseDate } : {},
      inputModalities,
      ...price === void 0 ? { costKnown: false } : {},
      ...known?.moatPrice ? { moatPrice: known.moatPrice } : {},
      ...planMonthlyUsage ? { planMonthlyUsage } : {},
      ...known?.minPlan ? { minPlan: known.minPlan } : {},
      ...freeDailyLimit === void 0 ? {} : { freeDailyLimit },
      ...multipliers?.length ? { pricingMultipliers: multipliers } : {},
      ...endpoints.length > 0 ? { supportedEndpoints: endpoints } : {}
    });
    try {
      const api = endpoints.length > 0 ? selectApi(id, endpoints) : "openai-completions";
      if (!api) throw new Error("missing or unsupported model endpoint");
      if (!inputModalities.includes("text")) throw new Error("missing text input modality");
      const contextWindow = positiveInteger(data.context_length) ?? positiveInteger(record(data.limit).context) ?? known?.contextWindow ?? FALLBACK_CONTEXT_WINDOW;
      const maxTokens = positiveInteger(data.max_output_tokens) ?? positiveInteger(record(data.limit).output) ?? known?.maxTokens ?? FALLBACK_MAX_TOKENS;
      const liveReasoning = typeof data.reasoning === "boolean" ? data.reasoning : void 0;
      const reasoningSupported = liveReasoning ?? known?.reasoning ?? /^(?:claude-|gpt-|google\/)/.test(id.toLowerCase());
      const efforts = known?.efforts ?? [];
      const compat = compatibility(api, id, efforts);
      const controls = buildReasoningControls(api, reasoningSupported, efforts, compat);
      models.set(id, {
        id,
        source,
        name: typeof data.name === "string" && data.name.length > 0 ? data.name : id,
        provider: source === "main" ? SDK_PROVIDER_ID : "commandcode-free",
        api,
        baseUrl: modelBaseURL(api, baseURL, source),
        compat,
        ...controls,
        input: inputModalities.filter((modality) => modality === "text" || modality === "image"),
        contextWindow,
        maxTokens,
        cost: price ? {
          input: price.input,
          output: price.output,
          cacheRead: price.cacheRead,
          cacheWrite: price.cacheWrite,
          ...price.tiers ? { tiers: price.tiers.map((tier) => ({ ...tier })) } : {}
        } : { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        ...multipliers === void 0 ? {} : { multipliers }
      });
    } catch (error) {
      errors.set(id, error instanceof Error ? error.message : String(error));
    }
  }
  return { models, details, errors, ...warning === void 0 ? {} : { warning } };
}
var MODEL_LISTING_MAX_BYTES = 16 * 1024 * 1024;
var CACHE_MAX_BYTES = MODEL_LISTING_MAX_BYTES + 4096;
var FETCH_TIMEOUT_MS = 3e4;
var STALE_WHILE_REVALIDATE_MS = 5 * 6e4;
function catalogCachePath(source = "main") {
  return resolve(process.env.DSH_HOME?.trim() || join(homedir(), ".dsh"), "cache", "dsh-commandcode", `${source}.models.json`);
}
function catalogETag(value) {
  return typeof value === "string" && value.length <= 1024 && /^(W\/)?"[\x21\x23-\x7e\x80-\xff]*"$/.test(value) ? value : void 0;
}
async function readCatalogCache(path, sourceURL) {
  try {
    const info = await stat(path);
    if (!info.isFile() || info.size > CACHE_MAX_BYTES) return void 0;
    const chunks = [];
    let size = 0;
    for await (const chunk of createReadStream(path)) {
      size += chunk.length;
      if (size > CACHE_MAX_BYTES) return void 0;
      chunks.push(chunk);
    }
    const value = record(JSON.parse(Buffer.concat(chunks, size).toString("utf8")));
    if (value.version !== 1 || value.sourceURL !== sourceURL || typeof value.savedAtMs !== "number" || !Number.isSafeInteger(value.savedAtMs) || value.savedAtMs < 0 || value.savedAtMs > Date.now() || value.etag !== void 0 && catalogETag(value.etag) === void 0) return void 0;
    return { body: value.body, savedAtMs: value.savedAtMs, etag: catalogETag(value.etag) };
  } catch {
    return void 0;
  }
}
async function writeCatalogCache(path, sourceURL, value) {
  const temporary = `${path}.tmp-${process.pid}-${randomUUID()}`;
  try {
    const content = JSON.stringify({ version: 1, sourceURL, ...value });
    if (Buffer.byteLength(content) > CACHE_MAX_BYTES) return false;
    await mkdir(dirname(path), { recursive: true });
    await writeFile(temporary, content, { flag: "wx", mode: 384 });
    await rename(temporary, path);
    return true;
  } catch {
    return false;
  } finally {
    await rm(temporary, { force: true }).catch(() => {
    });
  }
}
function waitForSnapshot(pending, signal) {
  if (!signal) return pending;
  return new Promise((resolvePromise, reject) => {
    const abort = () => {
      signal.removeEventListener("abort", abort);
      reject(new LlmError2("commandcode catalog request aborted by caller", "ABORTED", { cause: signal.reason }));
    };
    pending.then(
      (value) => {
        signal.removeEventListener("abort", abort);
        resolvePromise(value);
      },
      (error) => {
        signal.removeEventListener("abort", abort);
        reject(error);
      }
    );
    if (signal.aborted) abort();
    else signal.addEventListener("abort", abort, { once: true });
  });
}
function buildProvider(baseURL, models, source) {
  return createProvider({
    id: source === "main" ? SDK_PROVIDER_ID : "commandcode-free",
    name: source === "main" ? DISPLAY_NAME : FREE_DISPLAY_NAME,
    baseUrl: baseURL,
    auth: { apiKey: { name: "Command Code API key", resolve: () => Promise.resolve({ auth: {}, source: "Command Code API key" }) } },
    models: [...models],
    api: {
      "anthropic-messages": anthropic_messages_exports,
      "openai-completions": openai_completions_exports,
      "openai-responses": openai_responses_exports
    }
  });
}
var CommandCodeCatalog = class {
  constructor(baseURL, refreshMs, onFallback = () => {
  }, onOmitted = () => {
  }, onRefresh = () => {
  }, fetcher, onWarning, source = "main") {
    this.baseURL = baseURL;
    this.refreshMs = refreshMs;
    this.onFallback = onFallback;
    this.onOmitted = onOmitted;
    this.onRefresh = onRefresh;
    this.fetcher = fetcher;
    this.onWarning = onWarning;
    this.source = source;
    this.baseURL = assertBaseURL(baseURL, source === "main" ? "baseURL" : "freeBaseURL");
    this.url = `${this.baseURL}/models`;
    this.cachePath = catalogCachePath(source);
  }
  served;
  pending;
  initialized;
  cached;
  startupCache;
  refreshAtMs = 0;
  failures = 0;
  url;
  cachePath;
  async snapshot(force = false, signal) {
    if (signal?.aborted) throw new LlmError2("commandcode catalog request aborted by caller", "ABORTED", { cause: signal.reason });
    await waitForSnapshot((this.initialized ??= this.restore()).then(() => this.served ?? this.empty()), signal);
    if (!force && this.served && Date.now() < this.refreshAtMs) return this.served;
    const background = !force && this.startupCache !== void 0 && this.served === this.startupCache;
    const pending = this.pending ??= this.refresh(!force && this.served !== void 0).finally(() => {
      this.pending = void 0;
      this.startupCache = void 0;
    });
    void pending.catch(() => {
    });
    return background ? this.served : waitForSnapshot(pending, signal);
  }
  empty() {
    return {
      source: this.source,
      details: /* @__PURE__ */ new Map(),
      models: /* @__PURE__ */ new Map(),
      unavailable: /* @__PURE__ */ new Map(),
      provider: buildProvider(this.baseURL, [], this.source),
      live: false,
      fetchedAtMs: Date.now()
    };
  }
  build(directory, live, updatedAtMs) {
    return {
      source: this.source,
      details: directory.details,
      models: directory.models,
      unavailable: directory.errors,
      provider: buildProvider(this.baseURL, [...directory.models.values()], this.source),
      live,
      updatedAtMs,
      fetchedAtMs: Date.now(),
      ...directory.warning === void 0 ? {} : { warning: directory.warning }
    };
  }
  async restore() {
    const cached = await readCatalogCache(this.cachePath, this.url);
    if (!cached) return;
    try {
      this.served = this.build(readModelDirectory(cached.body, this.baseURL, this.source), false, cached.savedAtMs);
      this.startupCache = this.served;
      this.cached = cached;
    } catch {
    }
  }
  async refresh(notify) {
    let snapshot;
    try {
      const { response, body } = await fetchJsonResponse(this.url, {
        method: "GET",
        cache: "no-cache",
        headers: {
          ...attributionHeaders(),
          accept: "application/json",
          ...this.cached?.etag === void 0 ? {} : { "if-none-match": this.cached.etag }
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        redirect: "error"
      }, MODEL_LISTING_MAX_BYTES, "gzip", this.fetcher);
      const notModified = response.status === 304 && this.cached !== void 0;
      if (!notModified && !response.ok) throw new LlmError2(`HTTP ${response.status}`, "DISCOVERY_FAILED");
      const document = notModified ? this.cached.body : body;
      let directory;
      try {
        directory = readModelDirectory(document, this.baseURL, this.source);
      } catch (error) {
        throw new LlmError2(`invalid model listing: ${error instanceof Error ? error.message : "invalid data"}`, "DISCOVERY_FAILED", { cause: error });
      }
      this.cached = {
        body: document,
        savedAtMs: Date.now(),
        etag: catalogETag(response.headers.get("etag")) ?? (notModified ? this.cached?.etag : void 0)
      };
      snapshot = this.build(directory, true, this.cached.savedAtMs);
      await writeCatalogCache(this.cachePath, this.url, this.cached);
      this.failures = 0;
    } catch (error) {
      const detail = error instanceof LlmError2 ? error.message : error instanceof SyntaxError ? "invalid JSON response" : error instanceof RangeError ? `response exceeds the ${MODEL_LISTING_MAX_BYTES} byte limit` : transportFailure(error);
      const failure = new LlmError2(`could not refresh ${diagnosticURL(this.url)}: ${detail}`, "DISCOVERY_FAILED", { cause: error });
      snapshot = { ...this.served ?? this.empty(), live: false, failure, fetchedAtMs: Date.now() };
      this.failures = Math.min(this.failures + 1, 5);
      try {
        this.onFallback({ url: diagnosticURL(this.url), error: failure, kept: snapshot.models.size });
      } catch {
      }
    }
    this.served = snapshot;
    this.refreshAtMs = snapshot.fetchedAtMs + (this.failures === 0 ? this.refreshMs : Math.min(this.refreshMs, 5e3 * 2 ** (this.failures - 1), 6e4));
    try {
      if (snapshot.warning && snapshot.live) this.onWarning?.(snapshot.warning);
      if (snapshot.unavailable.size) this.onOmitted([...snapshot.unavailable.keys()]);
      if (notify) this.onRefresh();
    } catch {
    }
    return snapshot;
  }
  async forModel(id, signal) {
    if (signal?.aborted) throw new LlmError2("commandcode catalog request aborted by caller", "ABORTED", { cause: signal.reason });
    const cached = this.served;
    if (cached?.models.has(id) && cached.updatedAtMs !== void 0 && Date.now() < cached.updatedAtMs + this.refreshMs + STALE_WHILE_REVALIDATE_MS) {
      void this.snapshot().catch(() => {
      });
      return cached;
    }
    let snapshot = await this.snapshot(false, signal);
    if (!snapshot.models.has(id) && (snapshot === cached || this.pending !== void 0) || this.pending !== void 0 && snapshot.updatedAtMs !== void 0 && Date.now() >= snapshot.updatedAtMs + this.refreshMs + STALE_WHILE_REVALIDATE_MS) {
      snapshot = await this.snapshot(true, signal);
    }
    if (snapshot.unavailable.has(id)) throw new LlmError2(`commandcode model "${id}" is advertised but cannot be configured: ${snapshot.unavailable.get(id)}; refresh the model list to retry`, "MODEL_METADATA_UNAVAILABLE");
    if (!snapshot.models.has(id) && !snapshot.live) throw listingError(snapshot);
    return snapshot;
  }
};
function listingError(snapshot) {
  return new LlmError2(`llm-commandcode: ${snapshot.failure instanceof Error ? snapshot.failure.message : "the live model listing is unreachable"}; refresh the model list to retry`, "DISCOVERY_FAILED", { cause: snapshot.failure });
}
function catalogCcModel(snapshot, model) {
  const details = snapshot.details.get(model.id);
  const price = publishedPrice(model, details);
  return {
    id: model.id,
    name: model.name,
    ...price === void 0 ? {} : { price },
    source: snapshot.source,
    ...details
  };
}
function describeCatalog(snapshot) {
  return sortModels([
    ...[...snapshot.models.values()].map((model) => {
      const budget = reasoningBudgetRange(model);
      return {
        ...catalogCcModel(snapshot, model),
        contextWindow: model.contextWindow,
        maxTokens: model.maxTokens,
        ...budget === void 0 ? {} : { reasoningBudget: budget }
      };
    }),
    ...[...snapshot.unavailable.keys()].map((id) => ({ id, name: id, configurationMissing: true }))
  ].map((model) => ({ ...model, source: snapshot.source, ...snapshot.details.get(model.id) })));
}
function publishedPrice(model, details) {
  if (details?.costKnown === false) return void 0;
  const { input, output, cacheRead, cacheWrite, tiers } = model.cost;
  return {
    input,
    output,
    cacheRead,
    cacheWrite,
    ...tiers === void 0 || tiers.length === 0 ? {} : {
      tiers: tiers.map((tier) => ({
        inputTokensAbove: tier.inputTokensAbove,
        input: tier.input,
        output: tier.output,
        cacheRead: tier.cacheRead,
        cacheWrite: tier.cacheWrite
      }))
    },
    ...model.multipliers === void 0 ? {} : { multipliers: true }
  };
}
async function discoverCatalogModels(catalog, signal) {
  const snapshot = await catalog.snapshot(true, signal);
  if (!snapshot.live) throw listingError(snapshot);
  return describeCatalog(snapshot).map(({ id, name: name2, contextWindow, maxTokens }) => ({
    id,
    name: snapshot.unavailable.has(id) ? `${id} (configuration unavailable: ${snapshot.unavailable.get(id)})` : name2,
    contextWindow,
    maxTokens
  }));
}
async function discoverSettingsModels(catalog, freeCatalog) {
  const snapshots = await Promise.all([catalog.snapshot(true), ...freeCatalog ? [freeCatalog.snapshot(true)] : []]);
  const sources = { main: {}, free: {} };
  for (const snapshot of snapshots) sources[snapshot.source] = {
    ...snapshot.updatedAtMs === void 0 ? {} : { updatedAt: snapshot.updatedAtMs },
    ...snapshot.live ? {} : { error: listingError(snapshot).message },
    ...snapshot.warning === void 0 ? {} : { warning: snapshot.warning }
  };
  const errors = snapshots.filter((snapshot) => !snapshot.live).map((snapshot) => listingError(snapshot).message);
  return {
    models: snapshots.flatMap(describeCatalog),
    stale: errors.length > 0,
    sources,
    ...errors.length > 0 ? { error: errors.join("; ") } : {}
  };
}
var CcCatalogManager = class {
  constructor(options) {
    this.options = options;
  }
  current = /* @__PURE__ */ new Map();
  forConfig(config, source = "main") {
    const baseURL = assertBaseURL(source === "main" ? config.baseURL : config.freeBaseURL, source === "main" ? "baseURL" : "freeBaseURL");
    const key = JSON.stringify([baseURL, config.refreshMinutes, assertProxyURL(config.proxyURL)]);
    if (this.current.get(source)?.key !== key) {
      const catalog = new CommandCodeCatalog(
        baseURL,
        config.refreshMinutes * 6e4,
        this.options.onFallback,
        this.options.onOmitted,
        () => {
          if (this.current.get(source)?.catalog === catalog) this.options.onRefresh?.();
        },
        this.options.transport.forProxy(config.proxyURL),
        this.options.onWarning,
        source
      );
      this.current.set(source, { key, catalog });
    }
    return this.current.get(source).catalog;
  }
};
var PROBE_TIMEOUT_MS = 1e4;
async function probeGatewayEndpoint(rawBaseURL, source, fetcher) {
  const started = Date.now();
  let baseURL;
  try {
    baseURL = assertBaseURL(rawBaseURL, source === "main" ? "baseURL" : "freeBaseURL");
  } catch (error) {
    return { ok: false, latencyMs: 0, error: error instanceof Error ? error.message : String(error) };
  }
  const url = `${baseURL}/models`;
  const safeUrl = diagnosticURL(url);
  try {
    const { response, body } = await fetchJsonResponse(url, {
      method: "GET",
      cache: "no-cache",
      headers: { ...attributionHeaders(), accept: "application/json" },
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      redirect: "error"
    }, MODEL_LISTING_MAX_BYTES, "gzip", fetcher);
    const latencyMs = Math.max(0, Date.now() - started);
    if (!response.ok) {
      return { ok: false, url: safeUrl, status: response.status, latencyMs, error: `HTTP ${response.status}` };
    }
    try {
      const directory = readModelDirectory(body, baseURL, source);
      return { ok: true, url: safeUrl, status: response.status, latencyMs, modelCount: directory.models.size };
    } catch (error) {
      return {
        ok: false,
        url: safeUrl,
        status: response.status,
        latencyMs,
        error: `invalid model listing: ${error instanceof Error ? error.message : "invalid data"}`
      };
    }
  } catch (error) {
    const latencyMs = Math.max(0, Date.now() - started);
    const detail = error instanceof LlmError2 ? error.message : error instanceof SyntaxError ? "invalid JSON response" : error instanceof RangeError ? `response exceeds the ${MODEL_LISTING_MAX_BYTES} byte limit` : transportFailure(error);
    return { ok: false, url: safeUrl, latencyMs, error: detail };
  }
}
var CcModelsService = class extends TypertRemoteService {
  constructor(ctx, options) {
    super(ctx, "commandCodeModels");
    this.options = options;
  }
  async read() {
    try {
      return await discoverSettingsModels(this.options.catalog(), this.options.freeCatalog?.());
    } finally {
      this.options.onRefresh?.();
    }
  }
  async probe(input = {}) {
    const live = this.options.config?.();
    const rawProxy = input.proxyURL !== void 0 ? input.proxyURL.trim() : live?.proxyURL ?? "";
    let fetcher;
    try {
      const proxy = assertProxyURL(rawProxy);
      fetcher = this.options.transport?.forProxy(proxy);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { main: { ok: false, latencyMs: 0, error: message } };
    }
    const mainBase = input.baseURL?.trim() || live?.baseURL || DEFAULT_BASE_URL;
    const freeBase = input.freeBaseURL?.trim() || live?.freeBaseURL || DEFAULT_FREE_BASE_URL;
    const includeFree = input.includeFree ?? live?.freeEnabled === true;
    const [main, free] = await Promise.all([
      probeGatewayEndpoint(mainBase, "main", fetcher),
      includeFree ? probeGatewayEndpoint(freeBase, "free", fetcher) : Promise.resolve(void 0)
    ]);
    return free === void 0 ? { main } : { main, free };
  }
};

// src/adapter.ts
import { createHash as createHash3, randomUUID as randomUUID3 } from "node:crypto";

// src/accounts.ts
import { credentialRef } from "@deepseek-ai/dsh-credentials";
import { TypertRemoteService as TypertRemoteService2, RemoteError } from "@deepseek-ai/dsh-typert-protocol";
import { randomUUID as randomUUID2 } from "node:crypto";
import { attributionHeaders as attributionHeaders2 } from "@deepseek-ai/dsh-llm";
function accountSettingsRow(settings) {
  const rows = settings.describe();
  return rows.find((row) => row.ns === PROFILE_ENTRY_ID);
}
function accountFallback(outcome) {
  if (outcome.emitted || outcome.totalTokens > 0 || outcome.aborted || !outcome.hasNext) return void 0;
  switch (outcome.failure?.code) {
    case "RATE_LIMIT":
    case "FREE_RATE_LIMIT":
      return "rate-limit";
    case "QUOTA":
    case "FREE_QUOTA":
      return "quota";
    case "AUTH":
    case "MISSING_CREDENTIAL":
    case "INVALID_CREDENTIAL":
      return "credential";
    default:
      return void 0;
  }
}
var REJECTED_KEY_TTL_MS = 5 * 6e4;
var DEFAULT_RATE_LIMIT_KEY_TTL_MS = 15e3;
var MIN_RATE_LIMIT_KEY_TTL_MS = 1e3;
function isGatewayKeyRejection(failure) {
  return ["INVALID_CREDENTIAL", "AUTH", "RATE_LIMIT", "QUOTA", "FREE_QUOTA", "FREE_RATE_LIMIT"].includes(failure.code);
}
function gatewayKeyRejectionTtlMs(failure) {
  if (!isGatewayKeyRejection(failure)) return void 0;
  if (failure.code === "RATE_LIMIT" || failure.code === "FREE_RATE_LIMIT") {
    const raw = failure.providerRetryAfterMs;
    const delay2 = typeof raw === "number" && Number.isFinite(raw) && raw > 0 ? Math.ceil(raw) : DEFAULT_RATE_LIMIT_KEY_TTL_MS;
    return Math.min(Math.max(delay2, MIN_RATE_LIMIT_KEY_TTL_MS), REJECTED_KEY_TTL_MS);
  }
  return REJECTED_KEY_TTL_MS;
}
function accountIdentity(config) {
  return JSON.stringify([config.enabled, accountRefOf(config), config.accounts, config.autoSwitch, config.baseURL, config.proxyURL, config.freeBaseURL]);
}
function syncedPlanPatch(accounts, previousPlan) {
  const nextPlan = accounts[0]?.plan ?? (previousPlan && previousPlan !== DEFAULT_CC_PLAN ? DEFAULT_CC_PLAN : void 0);
  return nextPlan ? { plan: nextPlan } : {};
}
function ownsAccountCredential(account) {
  return /^[a-f0-9]{32}$/.test(account.id) && account.apiKeyEnv === ACCOUNT_REF_PREFIX + account.id.toUpperCase();
}
var CcAccountManager = class {
  constructor(config, logger) {
    this.config = config;
    this.logger = logger;
  }
  connection;
  queue = Promise.resolve();
  generation = 0;
  signature = "";
  credentialGeneration = 0;
  settingsGeneration = 0;
  latestSeq = -1;
  notice;
  sessionRevision = 0;
  sessions = /* @__PURE__ */ new Map();
  connect(settings, credentials) {
    const connection = this.connection = { settings, credentials };
    this.signature = "";
    this.capture();
    return () => {
      if (this.connection !== connection) return;
      this.connection = void 0;
      this.sessions.clear();
      this.signature = "";
      this.capture();
    };
  }
  enqueue(work) {
    const pending = this.queue.then(work);
    this.queue = pending.catch(() => {
    });
    return pending;
  }
  read(connection) {
    if (this.connection !== connection) throw new Error("Account connection changed");
    const row = accountSettingsRow(connection.settings);
    if (!row) throw new Error("Account settings are unavailable");
    return { ...row, value: row.value };
  }
  async write(connection, patch) {
    const row = this.read(connection);
    await connection.settings.mutate(row.ns, Object.entries(patch).map(([field, value]) => ({ op: "set", path: [field], value })), row.revision);
    this.settingsGeneration++;
    return "applied";
  }
  execute(raw) {
    const command = parseAccountCommand(raw);
    const connection = this.connection;
    return this.enqueue(async () => {
      if (!connection || this.connection !== connection) return "rejected";
      try {
        return await this.executeCommand(connection, command);
      } catch {
        this.logger.warn("llm-commandcode: account command failed; reload settings and retry");
        return "unknown";
      }
    });
  }
  async executeCommand(connection, command) {
    const { credentials } = connection;
    let value = this.read(connection).value;
    if (command.kind === "auto-switch") return this.write(connection, { autoSwitch: command.value });
    if (command.kind === "add") {
      const ref = ACCOUNT_REF_PREFIX + command.id.toUpperCase();
      if (value.accounts?.some((account2) => account2.id === command.id && account2.apiKeyEnv === ref)) return "applied";
      const previousRef = accountRefOf(value);
      let accounts2 = [...accountsOf(value)];
      const configured = await Promise.all(accounts2.map((account2) => credentials.describe(credentialRef(account2.apiKeyEnv))));
      if (value.accounts == null) accounts2 = accounts2.filter((account2, index) => account2.name || configured[index]?.configured);
      if (accounts2.length >= MAX_ACCOUNTS || accounts2.some((account2) => account2.id === command.id || account2.apiKeyEnv === ref)) return "rejected";
      await credentials.set(credentialRef(ref), command.key.trim());
      try {
        value = this.read(connection).value;
        const retained = accountsOf(value).filter((account2) => value.accounts != null || account2.name || accounts2.some((saved) => saved.apiKeyEnv === account2.apiKeyEnv));
        if (retained.length >= MAX_ACCOUNTS || retained.some((account2) => account2.id === command.id || account2.apiKeyEnv === ref)) {
          throw new Error("Account list changed while storing the credential");
        }
        const added = {
          id: command.id,
          name: command.name.trim(),
          apiKeyEnv: ref,
          ...command.plan ? { plan: command.plan } : {}
        };
        const selected = accountRefOf(value) === previousRef && configured.every((info) => !info.configured) ? ref : accountRefOf(value);
        const next = [...moveAccountFirst([...retained, added], selected)];
        return await this.write(connection, {
          accounts: next,
          apiKeyEnv: next[0].apiKeyEnv,
          ...command.plan ? syncedPlanPatch(next, value.plan) : {}
        });
      } catch (error) {
        await credentials.unset(credentialRef(ref)).catch(() => {
          this.logger.warn("llm-commandcode: could not clean up an unused account credential");
        });
        throw error;
      }
    }
    const account = accountsOf(value).find((entry) => entry.apiKeyEnv === command.ref);
    if (!account) return "rejected";
    if (command.kind === "replace-key") {
      const info = await credentials.describe(credentialRef(command.ref));
      if (!info.writable) return "rejected";
      if (!accountsOf(this.read(connection).value).some((entry) => entry.id === account.id && entry.apiKeyEnv === command.ref)) return "rejected";
      await credentials.set(credentialRef(command.ref), command.key.trim());
      return "applied";
    }
    if (command.kind === "remove") {
      let previous;
      if (ownsAccountCredential(account)) {
        const info = await credentials.describe(credentialRef(command.ref));
        if (info.configured && !info.writable) return "rejected";
        previous = await credentials.resolve(credentialRef(command.ref));
        if (!accountsOf(this.read(connection).value).some((entry) => entry.id === account.id && entry.apiKeyEnv === command.ref)) return "rejected";
        if (info.configured) await credentials.unset(credentialRef(command.ref));
      }
      try {
        value = this.read(connection).value;
        const accounts2 = accountsOf(value).filter((entry) => entry.apiKeyEnv !== command.ref);
        return await this.write(connection, {
          accounts: [...accounts2],
          apiKeyEnv: accounts2[0]?.apiKeyEnv ?? accountRefOf(value),
          ...accounts2.length > 0 ? syncedPlanPatch(accounts2, value.plan) : {}
        });
      } catch (error) {
        if (previous && this.connection === connection && accountsOf(this.read(connection).value).some((entry) => entry.id === account.id && entry.apiKeyEnv === command.ref)) {
          await credentials.set(credentialRef(command.ref), previous.value).catch(() => {
            this.logger.warn("llm-commandcode: could not restore an account credential after a refused removal");
          });
        }
        throw error;
      }
    }
    const accounts = [...accountsOf(this.read(connection).value)];
    if (command.kind === "rename") return this.write(connection, {
      accounts: accounts.map((entry) => entry.apiKeyEnv === command.ref ? { ...entry, name: command.name.trim() } : entry)
    });
    if (command.kind === "set-plan") {
      if (value.accounts?.some((entry) => entry.apiKeyEnv === command.ref)) {
        return this.write(connection, {
          accounts: accounts.map((entry) => entry.apiKeyEnv === command.ref ? { ...entry, plan: command.plan } : entry),
          ...command.ref === accountRefOf(value) ? { plan: command.plan } : {}
        });
      }
      if (value.accounts == null && command.ref === accountRefOf(value)) {
        return this.write(connection, { plan: command.plan });
      }
      return "rejected";
    }
    if (command.kind === "select") {
      const next = [...moveAccountFirst(accounts, command.ref)];
      return this.write(connection, {
        accounts: next,
        apiKeyEnv: command.ref,
        ...syncedPlanPatch(next, value.plan)
      });
    }
    const from = accounts.findIndex((entry) => entry.apiKeyEnv === command.ref);
    if (from < 0 || command.toIndex >= accounts.length) return "rejected";
    if (from === command.toIndex) return "applied";
    const [moved] = accounts.splice(from, 1);
    accounts.splice(command.toIndex, 0, moved);
    return this.write(connection, {
      accounts,
      apiKeyEnv: accounts[0].apiKeyEnv,
      ...syncedPlanPatch(accounts, value.plan)
    });
  }
  settingsChanged() {
    this.settingsGeneration++;
  }
  capture() {
    const config = this.config();
    const signature = JSON.stringify([accountIdentity(config), this.credentialGeneration, this.settingsGeneration]);
    if (signature !== this.signature) {
      this.signature = signature;
      this.generation++;
      this.notice = void 0;
      const refs = new Set(accountsOf(config).map((account) => account.apiKeyEnv));
      for (const [id, selection] of this.sessions) {
        if (!refs.has(selection.ref)) this.sessions.delete(id);
        else if (selection.notice) delete selection.notice;
      }
    }
    return this.generation;
  }
  credentialChanged() {
    this.credentialGeneration++;
    this.capture();
  }
  lastSwitch() {
    this.capture();
    return this.notice;
  }
  sessionAccount(sessionId, config = this.config()) {
    this.capture();
    const selected = this.sessions.get(sessionId);
    const ref = selected && accountsOf(config).some((account) => account.apiKeyEnv === selected.ref) ? selected.ref : accountRefOf(config);
    return {
      ref,
      revision: selected?.revision ?? 0,
      ...selected?.ref === ref && selected.notice ? { notice: selected.notice } : {}
    };
  }
  selectSession(sessionId, ref) {
    const config = this.config();
    if (!accountsOf(config).some((account) => account.apiKeyEnv === ref)) {
      throw new RemoteError("gateway/bad-request", "Unknown Command Code account", {});
    }
    this.capture();
    this.sessions.set(sessionId, { ref, revision: ++this.sessionRevision, seq: -1 });
    return { ref };
  }
  removeSession(sessionId) {
    this.sessions.delete(sessionId);
    this.settingsGeneration++;
  }
  settle(event) {
    if (event.generation !== this.capture()) return;
    if (accountIdentity(this.config()) !== accountIdentity(event.config) || !accountsOf(this.config()).some((account) => account.apiKeyEnv === event.ref)) return;
    if (event.sessionId === void 0) {
      if (event.seq < this.latestSeq) return;
      this.latestSeq = event.seq;
      this.notice = event.notice;
      return;
    }
    const session = this.sessions.get(event.sessionId);
    const revision = session?.revision ?? 0;
    if (event.sessionRevision !== revision || event.seq < (session?.seq ?? -1)) return;
    const promote = event.notice && event.notice.reason !== "rate-limit" && event.config.autoSwitch;
    const ref = promote ? event.ref : session?.ref ?? accountRefOf(event.config);
    this.sessions.set(event.sessionId, {
      ref,
      revision: promote && ref !== session?.ref ? ++this.sessionRevision : revision,
      seq: event.seq,
      ...event.notice ? { notice: event.notice } : {}
    });
  }
};
var CcAccountsService = class extends TypertRemoteService2 {
  constructor(ctx, options) {
    super(ctx, "commandCodeAccounts");
    this.options = options;
  }
  execute(command) {
    return this.options.manager.execute(command);
  }
  readSession(sessionId) {
    this.requireOwner();
    const { ref, notice } = this.options.manager.sessionAccount(sessionId);
    return { ref, ...notice ? { notice } : {} };
  }
  selectSession(sessionId, ref) {
    this.requireOwner();
    return this.options.manager.selectSession(sessionId, ref);
  }
  requireOwner() {
    if (this.ctx.invocation?.peer.principal.kind !== "owner") {
      throw new RemoteError("gateway/bad-request", "Command Code session account requires the host owner", {});
    }
  }
};
var USAGE_MAX_BYTES = 1024 * 1024;
var CcUsageService = class extends TypertRemoteService2 {
  constructor(ctx, options) {
    super(ctx, "commandCodeUsage");
    this.options = options;
    this.transport = options.transport ?? new ProxyTransport();
    if (!options.transport) ctx.effect(() => () => this.transport.dispose());
  }
  identities = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Map();
  transport;
  async read() {
    try {
      const usage = await this.readRef(this.options.activeRef?.());
      const lastSwitch = this.options.lastSwitch?.();
      return lastSwitch ? { ...usage, lastSwitch } : usage;
    } catch (error) {
      const lastSwitch = this.options.lastSwitch?.();
      if (lastSwitch && error instanceof RemoteError && error.code === "commandcode/usage-unavailable") {
        throw new RemoteError(
          "commandcode/usage-unavailable",
          error.message,
          { ...error.details, lastSwitch },
          { cause: error }
        );
      }
      throw error;
    }
  }
  async readAccount(ref) {
    if (!this.options.accountRefs?.().includes(ref)) {
      throw new RemoteError("gateway/bad-request", "Unknown Command Code account", {});
    }
    return this.readRef(ref);
  }
  async calibrate(raw) {
    const input = parseUsageCalibrationInput(raw);
    if (!this.options.accountRefs?.().includes(input.ref)) {
      throw new RemoteError("gateway/bad-request", "Unknown Command Code account", {});
    }
    return this.options.ledger.calibrate(input);
  }
  async readRef(ref) {
    const accountRef = ref ?? this.options.activeRef?.() ?? "";
    const refs = this.options.accountRefs?.();
    if (refs) for (const saved of this.identities.keys()) {
      if (saved && !refs.includes(saved)) this.identities.delete(saved);
    }
    const customEndpoint = assertOptionalUsageEndpointURL(this.options.usageEndpointURL());
    const ledgerUsage = await this.options.ledger.readUsage(accountRef);
    if (!customEndpoint) {
      try {
        const key2 = await this.options.resolveApiKey(ref);
        if (!key2) throw new Error("missing");
      } catch (error) {
        const missing = error instanceof Error && "code" in error && error.code === "MISSING_CREDENTIAL";
        throw new RemoteError("commandcode/usage-unavailable", missing ? "Command Code API key is not configured" : "Could not resolve the Command Code API key", {
          retryable: !missing,
          retainPrevious: false
        }, { cause: error });
      }
      return ledgerUsage;
    }
    const proxyURL = assertProxyURL(this.options.proxyURL?.());
    let key;
    try {
      key = await this.options.resolveApiKey(ref);
    } catch (error) {
      this.identities.delete(accountRef);
      const missing = error instanceof Error && "code" in error && error.code === "MISSING_CREDENTIAL";
      throw new RemoteError("commandcode/usage-unavailable", missing ? "Command Code API key is not configured" : "Could not resolve the Command Code API key", {
        retryable: !missing,
        retainPrevious: false
      }, { cause: error });
    }
    if (!key) {
      this.identities.delete(accountRef);
      throw new RemoteError("commandcode/usage-unavailable", "Command Code API key is not configured", {
        retryable: false,
        retainPrevious: false
      });
    }
    let identity = this.identities.get(accountRef);
    if (identity?.endpoint !== customEndpoint || identity.proxyURL !== proxyURL || identity.key !== key) {
      identity = { endpoint: customEndpoint, proxyURL, key, source: randomUUID2() };
      this.identities.set(accountRef, identity);
    }
    const { source } = identity;
    const shared = this.pending.get(source);
    if (shared) return shared;
    const pending = this.fetchCustomUsage(customEndpoint, key, source, proxyURL, ledgerUsage, this.transport.forProxy(proxyURL));
    this.pending.set(source, pending);
    try {
      return await pending;
    } finally {
      this.pending.delete(source);
    }
  }
  async fetchCustomUsage(url, key, source, proxyURL, ledgerFallback, fetcher) {
    const endpoint = diagnosticURL(url);
    const signal = AbortSignal.timeout(1e4);
    let result;
    try {
      result = await fetchJsonResponse(
        url,
        {
          headers: { ...attributionHeaders2(), Authorization: `Bearer ${key}`, Accept: "application/json" },
          signal,
          redirect: "error"
        },
        USAGE_MAX_BYTES,
        "identity",
        fetcher,
        (response2) => readUsageError(response2, { apiKey: key, baseURL: url, proxyURL, signal })
      );
    } catch (error) {
      const invalid = error instanceof SyntaxError || error instanceof RangeError;
      const detail = error instanceof SyntaxError ? "invalid JSON response" : error instanceof RangeError ? `response exceeds the ${USAGE_MAX_BYTES} byte limit` : transportFailure(error);
      throw new RemoteError("commandcode/usage-unavailable", `Could not read ${endpoint}: ${detail}`, {
        retryable: true,
        retainPrevious: !invalid,
        source
      }, { cause: error });
    }
    const { response, body } = result;
    if (!response.ok) {
      const temporary = response.status === 408 || response.status === 429 || response.status >= 500;
      const reason = typeof body === "string" && body ? ` Upstream: ${body}` : "";
      throw new RemoteError("commandcode/usage-unavailable", `Custom usage endpoint unavailable (HTTP ${response.status})${reason}`, {
        retryable: temporary,
        retainPrevious: temporary,
        source
      });
    }
    try {
      const payload = body && typeof body === "object" && "usage" in body ? body.usage : body;
      const parsed = parseCcUsage(payload);
      return {
        ...parsed,
        source,
        dataSource: "custom",
        ...parsed.freeDaily ? {} : ledgerFallback.freeDaily ? { freeDaily: ledgerFallback.freeDaily } : {}
      };
    } catch (error) {
      throw new RemoteError("commandcode/usage-unavailable", "Invalid custom usage response", {
        retryable: true,
        retainPrevious: false,
        source
      }, { cause: error });
    }
  }
};

// src/free-channel.ts
import { createHash as createHash2 } from "node:crypto";
import { LlmError as LlmError3 } from "@deepseek-ai/dsh-llm";
var FreeChannelState = class {
  entries = /* @__PURE__ */ new Map();
  sequence = 0;
  key(config) {
    const endpoint = new URL(config.freeBaseURL).href.replace(/\/+$/, "");
    const proxy = config.proxyURL?.trim() ? new URL(config.proxyURL.trim()).href : "";
    const account = config.apiKeyEnv?.trim() ?? "";
    return createHash2("sha256").update(JSON.stringify([endpoint, proxy, account])).digest("hex");
  }
  cooldownUntil(config) {
    const entry = this.entries.get(this.key(config));
    return entry?.cooldownUntil && entry.cooldownUntil > Date.now() ? entry.cooldownUntil : void 0;
  }
  assertReady(config) {
    const until = this.cooldownUntil(config);
    if (until !== void 0) throw new LlmError3(
      `Command Code Free is cooling down until ${new Date(until).toISOString()} (${Math.ceil((until - Date.now()) / 1e3)}s remaining). Retry after the cooldown ends.`,
      "FREE_COOLDOWN"
    );
  }
  begin(config) {
    const key = this.key(config);
    if (!this.entries.has(key)) {
      if (this.entries.size >= 64) this.entries.delete(this.entries.keys().next().value);
      this.entries.set(key, { failures: 0, cooldownSequence: 0 });
    }
    return { key, sequence: ++this.sequence };
  }
  finish(ticket, result) {
    const entry = this.entries.get(ticket.key);
    if (!entry) return;
    const now = Date.now();
    if (result.outcome === "error") {
      const transient = ["FREE_QUOTA", "FREE_RATE_LIMIT", "FREE_ACCESS_DENIED", "NETWORK", "TIMEOUT", "SERVER"].includes(result.code ?? "");
      if (transient) {
        entry.failures = Math.min(entry.failures + 1, 5);
        const retryAt = result.retryAt ?? now + Math.min(6e4 * 2 ** (entry.failures - 1), 15 * 6e4);
        entry.cooldownUntil = Math.max(entry.cooldownUntil ?? 0, retryAt);
        entry.cooldownSequence = Math.max(entry.cooldownSequence, ticket.sequence);
      }
    } else if (result.outcome === "success") {
      if (ticket.sequence >= entry.cooldownSequence) {
        entry.cooldownUntil = void 0;
        entry.failures = 0;
      }
    }
  }
};

// src/adapter.ts
var DEFAULT_MAX_TOKENS = 65536;
var BADGE_CLOCK_MAX_DELAY_MS = 2147483647;
var MAX_REJECTED_KEY_REFS = 64;
var MAX_CREDENTIAL_VERSIONS = 64;
function observe(observer) {
  if (observer === void 0) return;
  try {
    observer();
  } catch {
  }
}
function endpointOrigin(raw) {
  try {
    return new URL(raw).origin;
  } catch {
    return "[invalid URL]";
  }
}
function freeReusesSavedKeys(config) {
  let free;
  try {
    free = new URL(config.freeBaseURL);
  } catch {
    return false;
  }
  if (free.hostname.toLowerCase() === "api.commandcode.ai") return free.protocol === "https:" && free.port === "";
  try {
    return free.origin === new URL(config.baseURL).origin;
  } catch {
    return false;
  }
}
function requestMaxTokens(model, limits, requested) {
  const configured = limits[modelSettingsKey(model)]?.maxTokens ?? void 0;
  const allowance = configured === void 0 ? requested : Math.min(requested ?? configured, configured);
  return allowance ?? (model.maxTokens > DEFAULT_MAX_TOKENS ? DEFAULT_MAX_TOKENS : void 0);
}
function resolveReasoningLevel(model, effort, onWarning) {
  if (effort === void 0) return void 0;
  const supported = reasoningChoices(model, onWarning).map((choice) => choice.id);
  if (supported.some((level) => level === effort)) return effort;
  throw new LlmError4(
    `commandcode model "${model.id}" does not support reasoning effort "${effort}"`,
    "UNSUPPORTED_REASONING_EFFORT"
  );
}
var CommandCodeRequestExecutor = class {
  constructor(options, transport) {
    this.options = options;
    this.transport = transport;
  }
  async *stream(options, snapshot) {
    const state = snapshot.model.source === "free" ? this.options.freeChannel : void 0;
    if (!state) {
      yield* this.attempt(options, snapshot);
      return;
    }
    options.signal?.throwIfAborted();
    state.assertReady(snapshot.config);
    const ticket = state.begin(snapshot.config);
    let diagnostics;
    let finished = false;
    const record2 = async (outcome, code) => {
      if (finished) return;
      finished = true;
      const failureCode = code === "TIMEOUT" ? code : diagnostics ? await diagnostics.failureCode(code ?? "PI_AI_ERROR") : code ?? "UNKNOWN";
      state.finish(ticket, {
        outcome,
        code: outcome === "error" ? failureCode : void 0,
        retryAt: diagnostics?.retryDeadline()
      });
    };
    try {
      for await (const chunk of this.attempt(options, snapshot, (value) => {
        diagnostics = value;
      })) {
        if (chunk.type === "finish") {
          await record2(
            chunk.reason.kind === "error" ? "error" : chunk.reason.kind === "aborted" ? "aborted" : "success",
            chunk.reason.kind === "error" ? chunk.reason.failure.code : void 0
          );
        }
        yield chunk;
      }
      if (!finished) await record2("error", "PI_AI_ERROR");
    } catch (error) {
      await record2(
        options.signal?.aborted && !(error instanceof LlmError4 && error.code === "TIMEOUT") ? "aborted" : "error",
        error instanceof LlmError4 ? error.code : "UNKNOWN"
      );
      throw error;
    } finally {
      if (!finished) await record2("aborted");
    }
  }
  async *attempt(options, snapshot, onDiagnostics) {
    var _stack = [];
    try {
      if (options.stop !== void 0) {
        throw new LlmError4("llm-commandcode does not support GenerateOptions.stop", "UNSUPPORTED_OPTION");
      }
      const { config, provider, model, sessionId } = snapshot;
      const maxTokens = requestMaxTokens(model, config.modelLimits, options.maxTokens);
      const reasoning = resolveReasoningLevel(model, options.reasoningEffort, (reason) => observe(() => this.options.onModelWarning?.({ model: model.id, reason })));
      const consumer = new AbortController();
      const upstream = options.signal === void 0 ? consumer.signal : AbortSignal.any([options.signal, consumer.signal]);
      const watchdog = __using(_stack, idleWatchdog(upstream, config.streamIdleTimeoutMs, "LLM_STREAM_IDLE_TIMEOUT"));
      const preparation = __using(_stack, deadline(watchdog.signal, config.requestPreparationTimeoutMs ?? DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS, "LLM_PREPARATION_TIMEOUT"));
      try {
        const apiKey = snapshot.apiKey ?? await waitWithSignal(
          () => this.options.resolveApiKey(config, preparation.signal),
          preparation.signal
        );
        if (!apiKey) throw new LlmError4("llm-commandcode: no credential resolved for the route", "MISSING_CREDENTIAL");
        const containsImage = options.messages.some((message) => contentHasImage2(message.content));
        if (containsImage && !model.input.includes("image")) {
          throw new LlmError4(`commandcode model "${model.id}" does not support image input`, "UNSUPPORTED_CONTENT");
        }
        let imageRequest;
        if (containsImage) {
          const access = this.options.imageAccess;
          const store = access?.resolveAttachments();
          if (access === void 0 || store === void 0) {
            throw new LlmError4("llm-commandcode image input requires the durable attachment service", "UNSUPPORTED_CONTENT");
          }
          imageRequest = {
            attachments: store,
            resolveImageAccess: (ref) => access.resolveImageAccess(store, ref),
            maxImages: config.maxImages ?? void 0,
            maxRequestImageBytes: config.maxRequestImageBytes,
            requestImagePolicy: {
              maxPixels: config.requestImagePixelBudget,
              maxBytes: config.requestImageMaxBytes
            }
          };
        }
        const onReplayDegrade = this.options.onReplayDegrade === void 0 ? void 0 : (reason) => {
          observe(() => this.options.onReplayDegrade?.(reason));
        };
        const context = await waitWithSignal(() => imageRequest === void 0 ? Promise.resolve(toPiContext(options, void 0, onReplayDegrade)) : toPiContext({ ...options, signal: preparation.signal }, imageRequest, onReplayDegrade), preparation.signal);
        preparation[Symbol.dispose]();
        watchdog.signal.throwIfAborted();
        const transcript = normalizeContext(context);
        const usageContext = piContextUsageKey(context, options.provider, model.id);
        const diagnostics = new GatewayDiagnostics({
          provider: String(options.provider),
          model: model.id,
          apiKey,
          proxyURL: config.proxyURL,
          free: model.source === "free",
          fetch: this.transport.forProxy(config.proxyURL),
          contextWindow: model.contextWindow,
          maxTokens: maxTokens ?? model.maxTokens,
          get estimatedContextTokens() {
            return estimateContextTokens(transcript).tokens;
          }
        });
        onDiagnostics?.(diagnostics);
        const diagnosticsFetch = diagnostics.fetch;
        let httpStatus;
        const observedFetch = async (input, init) => {
          const response = await diagnosticsFetch(input, init);
          if (!response.ok) httpStatus = response.status;
          return response;
        };
        const failureFacts = () => {
          const retryAt = diagnostics.retryDeadline();
          const retryAfterMs = retryAt === void 0 ? void 0 : retryAt - Date.now();
          return {
            ...httpStatus === void 0 ? {} : { status: httpStatus },
            ...retryAfterMs === void 0 || !Number.isFinite(retryAfterMs) || retryAfterMs <= 0 ? {} : { providerRetryAfterMs: retryAfterMs }
          };
        };
        const headers = {
          ...attributionHeaders3(),
          ...config.zdrEnabled ? { "x-cmd-zdr": "1" } : {}
        };
        const reasoningOptions = reasoningRequest(reasoningIntent(model, reasoning, (reason) => observe(() => this.options.onModelWarning?.({ model: model.id, reason }))));
        const events = provider.streamSimple(model, transcript, {
          apiKey,
          fetch: observedFetch,
          ...reasoningOptions,
          ...options.temperature === void 0 ? {} : { temperature: options.temperature },
          ...maxTokens === void 0 ? {} : { maxTokens },
          sessionId,
          signal: watchdog.signal,
          headers,
          maxRetries: 0
        });
        const iterator = toStreamChunks(events, model.contextWindow, options.signal, model.id, options.provider, maxTokens, usageContext)[Symbol.asyncIterator]();
        let exhausted = false;
        try {
          while (true) {
            const result = await waitWithSignal(() => watchdog.next(iterator), watchdog.signal);
            if (timeoutOf(watchdog.signal, "LLM_REQUEST_TIMEOUT")) throw new LlmError4("commandcode whole request timeout", "TIMEOUT");
            if (timeoutOf(watchdog.signal, "LLM_STREAM_IDLE_TIMEOUT") !== void 0) {
              throw new LlmError4("commandcode stream idle timeout", "TIMEOUT");
            }
            if (result.done) {
              exhausted = true;
              return;
            }
            const chunk = result.value;
            if (chunk.type === "finish" && chunk.reason.kind === "error") {
              const failure = chunk.reason.failure;
              const message = await waitWithSignal(() => diagnostics.failureMessage(failure.message), watchdog.signal);
              const code = await waitWithSignal(() => diagnostics.failureCode(failure.code), watchdog.signal);
              const finished = {
                ...chunk,
                reason: options.signal?.aborted ? { kind: "aborted", failure: { code: "ABORTED", message: "commandcode request aborted by caller" } } : { ...chunk.reason, failure: { ...chunk.reason.failure, message, code, ...failureFacts() } }
              };
              yield finished;
            } else {
              yield chunk;
            }
          }
        } finally {
          if (!exhausted) {
            consumer.abort("commandcode stream consumer stopped");
            try {
              void iterator.return(void 0).catch(() => {
              });
            } catch {
            }
          }
        }
      } catch (error) {
        if (timeoutOf(preparation.signal, "LLM_PREPARATION_TIMEOUT")) {
          throw new LlmError4("commandcode credential/image preparation timeout", "TIMEOUT", { cause: error });
        }
        if (timeoutOf(watchdog.signal, "LLM_REQUEST_TIMEOUT")) {
          throw new LlmError4("commandcode whole request timeout", "TIMEOUT", { cause: error });
        }
        if (timeoutOf(watchdog.signal, "LLM_STREAM_IDLE_TIMEOUT") !== void 0) {
          throw new LlmError4("commandcode stream idle timeout", "TIMEOUT", { cause: error });
        }
        if (options.signal?.aborted) {
          throw new LlmError4("commandcode request aborted by caller", "ABORTED", { cause: error });
        }
        throw error;
      }
    } catch (_) {
      var _error = _, _hasError = true;
    } finally {
      __callDispose(_stack, _error, _hasError);
    }
  }
};
function withModelLimit(model, limits) {
  const limit = limits[modelSettingsKey(model)];
  if (limit == null) return model;
  return {
    ...model,
    contextWindow: limit.contextWindow ?? model.contextWindow,
    maxTokens: limit.maxTokens ?? model.maxTokens,
    reasoningBudgetPresets: limit.thinkingBudgets ?? void 0
  };
}
var SESSION_PREFIX = "dsh-cc-session-v1-";
function ccSessionValue(sessionId) {
  if (sessionId === void 0 || sessionId.length === 0) return randomUUID3();
  if (!/[^\x21-\x7e]/.test(sessionId) && !sessionId.startsWith(SESSION_PREFIX)) return sessionId;
  return SESSION_PREFIX + createHash3("sha256").update(sessionId, "utf16le").digest("base64url");
}
var CommandCodeAdapter = class extends LlmAdapter {
  constructor(options) {
    super();
    this.options = options;
    this.source = options.source ?? "main";
    this.freeChannel = options.freeChannel ?? new FreeChannelState();
    this.ownsTransport = options.transport === void 0;
    this.transport = options.transport ?? new ProxyTransport();
    this.requestExecutor = new CommandCodeRequestExecutor({ ...options, freeChannel: this.freeChannel }, this.transport);
    const catalogs = options.catalog ? void 0 : new CcCatalogManager({
      transport: this.transport,
      onFallback: options.onFallback,
      onOmitted: options.onOmitted,
      onRefresh: options.onCatalogRefresh,
      onWarning: options.onCatalogWarning
    });
    this.resolveCatalog = options.catalog ?? ((config) => catalogs.forConfig(config, this.source));
  }
  source;
  resolveCatalog;
  transport;
  ownsTransport;
  requestExecutor;
  freeChannel;
  rejectedKeys = /* @__PURE__ */ new Map();
  credentialVersions = /* @__PURE__ */ new Map();
  credentialEpoch = 0;
  callSeq = 0;
  badgeClock;
  badgeSchedules = [];
  nextCallSequence() {
    return this.options.nextCallSequence?.() ?? ++this.callSeq;
  }
  async dispose() {
    if (this.badgeClock !== void 0) clearTimeout(this.badgeClock);
    this.badgeClock = void 0;
    if (this.ownsTransport) await this.transport.dispose();
  }
  catalogOf(config) {
    return this.resolveCatalog(config);
  }
  providerInfo(provider) {
    return { id: provider, name: this.source === "main" ? DISPLAY_NAME : FREE_DISPLAY_NAME };
  }
  providerRetryPolicy(_provider) {
    if (this.source !== "main") return void 0;
    const config = this.options.config();
    return resolveRetryPolicy2(config.retryPolicy ?? defaultCcRetryPolicy(), "llm-commandcode.retryPolicy");
  }
  imageRequestTarget(_provider, _model, image) {
    const config = this.options.config();
    const target = requestImageTargetFor(image, {
      maxPixels: config.requestImagePixelBudget,
      maxBytes: config.requestImageMaxBytes
    });
    return {
      width: target.width,
      height: target.height,
      maxBytes: target.maxBytes,
      maxImageBytes: target.maxImageBytes,
      imageTargetBytes: target.imageTargetBytes
    };
  }
  async listModels(_provider) {
    const config = this.options.config();
    const snapshot = await this.catalogOf(config).snapshot();
    const listed = [...snapshot.models.values()].filter((model) => isModelEnabled({ id: model.id, source: this.source, ...snapshot.details.get(model.id) }, config.modelVisibility));
    const badgeOf = this.badgePublisherOf(config, snapshot);
    this.armBadgeClock(badgeOf === void 0 ? [] : listed.map((model) => snapshot.details.get(model.id)?.pricingMultipliers));
    return listed.map((model) => ({
      provider: this.source === "main" ? PROVIDER_ID : FREE_PROVIDER_ID,
      id: model.id,
      name: model.name,
      inputModalities: [...model.input],
      ...badgeOf?.(model)
    }));
  }
  badgePublisherOf(config, snapshot) {
    if (config.showModelMultiplier === false) return void 0;
    const plan = resolveActiveCcPlan(config);
    const nowMs = Date.now();
    return (model) => {
      const badge = resolveModelCatalogBadge({ model: catalogCcModel(snapshot, model), plan, nowMs });
      return badge === void 0 ? void 0 : { badge };
    };
  }
  armBadgeClock(schedules) {
    if (this.badgeClock !== void 0) clearTimeout(this.badgeClock);
    this.badgeClock = void 0;
    if (schedules !== void 0) this.badgeSchedules = schedules;
    if (this.options.onBadgeStale === void 0) return;
    const next = nextCatalogMultiplierTransitionMs(this.badgeSchedules, Date.now());
    if (next === void 0) return;
    const clock = this.badgeClock = setTimeout(() => {
      if (this.badgeClock === clock) this.badgeClock = void 0;
      this.armBadgeClock();
      try {
        this.options.onBadgeStale?.();
      } catch {
      }
    }, Math.min(Math.max(1e3, next - Date.now() + 50), BADGE_CLOCK_MAX_DELAY_MS));
    clock.unref();
  }
  async resolveModel(_provider, model, signal) {
    const snapshot = await this.modelSnapshot(model, signal);
    return this.modelInfo(snapshot.model, snapshot.config.modelLimits);
  }
  async modelSnapshot(model, signal, config = structuredClone(this.options.config())) {
    var _stack = [];
    try {
      const preparation = __using(_stack, deadline(signal, config.requestPreparationTimeoutMs ?? DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS, "LLM_PREPARATION_TIMEOUT"));
      let catalog;
      try {
        catalog = await this.catalogOf(config).forModel(model, preparation.signal);
      } catch (error) {
        if (timeoutOf(preparation.signal, "LLM_PREPARATION_TIMEOUT")) throw new LlmError4("commandcode discovery preparation timeout", "TIMEOUT", { cause: error });
        throw error;
      }
      const resolved = catalog.models.get(model);
      if (resolved === void 0) {
        throw new LlmError4(`commandcode has no model "${model}"`, "UNKNOWN_MODEL");
      }
      return { config, catalog, model: withModelLimit(resolved, config.modelLimits) };
    } catch (_) {
      var _error = _, _hasError = true;
    } finally {
      __callDispose(_stack, _error, _hasError);
    }
  }
  async prepareCall(_provider, model, signal) {
    const seq = this.nextCallSequence();
    const generation = this.options.accountGeneration?.() ?? 0;
    const snapshot = { generation, ...await this.modelSnapshot(model, signal) };
    return {
      model: this.modelInfo(snapshot.model, snapshot.config.modelLimits),
      stream: (options) => this.streamWithSnapshot(options, snapshot, seq)
    };
  }
  modelInfo(model, limits) {
    const defaultMaxTokens = requestMaxTokens(model, limits);
    const reasoning = {};
    const choices = reasoningChoices(model, (reason) => observe(() => this.options.onModelWarning?.({ model: model.id, reason })));
    if (choices.length > 0) {
      reasoning.reasoning = {
        efforts: choices.map((choice) => ({ ...choice, id: ReasoningEffortId(choice.id) }))
      };
    }
    return {
      provider: this.source === "main" ? PROVIDER_ID : FREE_PROVIDER_ID,
      id: model.id,
      name: model.name,
      inputModalities: [...model.input],
      context: { contextWindow: model.contextWindow },
      ...defaultMaxTokens === void 0 ? {} : { defaultMaxTokens },
      ...reasoning
    };
  }
  async *stream(options) {
    if (options.stop !== void 0) {
      throw new LlmError4("llm-commandcode does not support GenerateOptions.stop", "UNSUPPORTED_OPTION");
    }
    yield* this.dispatch(options, this.nextCallSequence());
  }
  async *streamWithSnapshot(options, snapshot, seq) {
    yield* this.dispatch(options, seq, snapshot);
  }
  async *dispatch(options, seq, prepared) {
    var _stack = [];
    try {
      const captured = prepared ?? { generation: this.options.accountGeneration?.() ?? 0, config: structuredClone(this.options.config()) };
      const routeSessionId = options.sessionId === void 0 ? void 0 : String(options.sessionId) || void 0;
      const sessionId = ccSessionValue(routeSessionId);
      const sessionAccount = routeSessionId ? this.options.sessionAccount?.(routeSessionId, captured.config) : void 0;
      const whole = __using(_stack, deadline(options.signal, captured.config.requestTimeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS, "LLM_REQUEST_TIMEOUT"));
      try {
        if (this.source === "free") {
          whole.signal.throwIfAborted();
          this.freeChannel.assertReady(captured.config);
        }
        const snapshot = prepared ?? {
          generation: captured.generation,
          ...await this.modelSnapshot(options.model, whole.signal, captured.config)
        };
        for await (const chunk of this.streamAccounts({ ...options, signal: whole.signal }, { ...snapshot, sessionId, routeSessionId, sessionAccount }, seq)) {
          yield chunk;
        }
      } catch (error) {
        if (timeoutOf(whole.signal, "LLM_REQUEST_TIMEOUT")) {
          throw new LlmError4("commandcode whole request timeout", "TIMEOUT", { cause: error });
        }
        if (options.signal?.aborted) {
          yield { type: "finish", reason: { kind: "aborted", failure: { code: "ABORTED", message: "commandcode request aborted by caller" } } };
          return;
        }
        throw error;
      }
    } catch (_) {
      var _error = _, _hasError = true;
    } finally {
      __callDispose(_stack, _error, _hasError);
    }
  }
  recordTurnUsage(snapshot, accountRef, usage) {
    if (!this.options.onUsageRecorded) return;
    const ccModel = catalogCcModel(snapshot.catalog, snapshot.model);
    const account = accountsOf(snapshot.config).find((entry) => entry.apiKeyEnv === accountRef);
    const plan = accountPlanOf(account, snapshot.config.plan ?? DEFAULT_CC_PLAN);
    const price = effectiveModelPrice(ccModel, plan);
    const isFree = this.source === "free" || isFreePrice(price) || /:free$/i.test(snapshot.model.id);
    const inputTokens = usage?.inputTokens ?? 0;
    const outputTokens = usage?.outputTokens ?? 0;
    const cacheReadTokens = usage?.cacheReadTokens ?? 0;
    const cacheWriteTokens = usage?.cacheWriteTokens ?? 0;
    let costUsd = 0;
    if (!isFree && price) {
      const multiplier = evaluatePriceMultiplier(ccModel.pricingMultipliers);
      const cacheReadRate = price.cacheRead > 0 ? price.cacheRead : price.input;
      costUsd = (inputTokens * price.input + outputTokens * price.output + cacheReadTokens * cacheReadRate + cacheWriteTokens * price.cacheWrite) / 1e6 * multiplier;
    }
    const modelMonthlyUsd = resolvePlanMonthlyUsd(ccModel, plan);
    observe(() => this.options.onUsageRecorded?.({
      accountRef,
      provider: this.source === "main" ? PROVIDER_ID : FREE_PROVIDER_ID,
      model: snapshot.model.id,
      isFree,
      plan,
      inputTokens,
      outputTokens,
      cacheReadTokens,
      cacheWriteTokens,
      costUsd,
      ...modelMonthlyUsd === void 0 ? {} : { modelMonthlyUsd }
    }));
  }
  async *streamAccounts(options, snapshot, seq) {
    if (this.source === "free" && !freeReusesSavedKeys(snapshot.config)) {
      observe(() => this.options.onFreeCredentialWithheld?.({
        reason: "unbound-free-endpoint",
        freeBaseURL: endpointOrigin(snapshot.config.freeBaseURL)
      }));
      yield* this.requestExecutor.stream(options, {
        config: snapshot.config,
        model: snapshot.model,
        provider: snapshot.catalog.provider,
        sessionId: snapshot.sessionId,
        apiKey: "public"
      });
      return;
    }
    const accounts = accountsOf(snapshot.config);
    if (accounts.length === 0) {
      throw new LlmError4("Command Code has no accounts; add a Command Code Studio API key in settings", "MISSING_CREDENTIAL");
    }
    const preferred = snapshot.sessionAccount?.ref ?? accountRefOf(snapshot.config);
    const ordered = snapshot.config.autoSwitch ? [.../* @__PURE__ */ new Set([preferred, ...accounts.map((account) => account.apiKeyEnv)])] : [preferred];
    const now = Date.now();
    const gateway = assertBaseURL(
      this.source === "main" ? snapshot.config.baseURL : snapshot.config.freeBaseURL,
      this.source === "main" ? "baseURL" : "freeBaseURL"
    );
    this.pruneRejectedKeys(now);
    const usable = ordered.filter((ref) => now >= (this.rejectedKeys.get(ref)?.get(gateway)?.until ?? 0));
    const candidates = this.accountCandidates(snapshot.config, ordered, usable, options.signal);
    let candidate = await candidates.next();
    if (candidate.done) {
      throw new LlmError4("Command Code has no configured API key; add one in Command Code settings", "MISSING_CREDENTIAL");
    }
    let switchReason;
    let failedRef;
    while (!candidate.done) {
      const { ref, apiKey, credentialVersion, skippedRef } = candidate.value;
      let emitted = false;
      let usage;
      let retry = false;
      const retryFailure = async (failure) => {
        const reason = accountFallback({
          failure,
          emitted,
          totalTokens: usage?.usage.totalTokens ?? 0,
          aborted: options.signal?.aborted === true,
          hasNext: snapshot.config.autoSwitch === true
        });
        const rejectionTtlMs = failure ? gatewayKeyRejectionTtlMs(failure) : void 0;
        if (!emitted && !options.signal?.aborted && !usage?.usage.totalTokens && rejectionTtlMs !== void 0 && credentialVersion === (this.credentialVersions.get(ref) ?? 0)) {
          const rejectionReason = failure?.code === "RATE_LIMIT" || failure?.code === "FREE_RATE_LIMIT" ? "rate-limit" : failure?.code === "QUOTA" || failure?.code === "FREE_QUOTA" ? "quota" : "credential";
          this.rememberRejectedKey(ref, gateway, rejectionTtlMs, rejectionReason);
        }
        if (!reason || !failure) return false;
        if (snapshot.config.autoSwitch) {
          const next = await candidates.next();
          if (!next.done) {
            switchReason ??= reason;
            failedRef ??= ref;
            candidate = next;
            return true;
          }
        }
        return false;
      };
      const announce = () => {
        if (emitted) return;
        const serving = ref;
        const skippedMain = skippedRef === preferred ? this.rejectedKeys.get(preferred)?.get(gateway) : void 0;
        const replaced = skippedMain ? preferred : failedRef ?? skippedRef ?? preferred;
        const notice = serving === preferred ? void 0 : {
          fromRef: replaced,
          toRef: serving,
          reason: skippedMain?.reason ?? switchReason ?? this.rejectedKeys.get(replaced)?.get(gateway)?.reason ?? "credential",
          at: Date.now()
        };
        observe(() => this.options.onAccountSettled?.({
          seq,
          generation: snapshot.generation,
          config: snapshot.config,
          ref: serving,
          notice,
          ...snapshot.sessionAccount ? { sessionId: snapshot.routeSessionId, sessionRevision: snapshot.sessionAccount.revision } : {}
        }));
        observe(() => this.options.onAccountSwitch?.(notice, snapshot.config, seq));
      };
      try {
        for await (const chunk of this.requestExecutor.stream(options, {
          config: { ...snapshot.config, apiKeyEnv: ref },
          model: snapshot.model,
          provider: snapshot.catalog.provider,
          sessionId: snapshot.sessionId,
          ...apiKey === void 0 ? {} : { apiKey }
        })) {
          if (chunk.type === "usage") {
            usage = chunk;
            continue;
          }
          if (chunk.type === "finish") {
            const failure = chunk.reason.kind === "error" ? chunk.reason.failure : void 0;
            if (await retryFailure(failure)) {
              retry = true;
              break;
            }
            if (chunk.reason.kind === "stop" || chunk.reason.kind === "tool-calls" || chunk.reason.kind === "max-tokens") {
              announce();
              this.recordTurnUsage(snapshot, ref, usage?.usage);
            } else if (usage && (usage.usage.totalTokens ?? 0) > 0) {
              this.recordTurnUsage(snapshot, ref, usage.usage);
            }
            if (usage) yield usage;
            yield chunk;
            return;
          }
          announce();
          emitted = true;
          yield chunk;
        }
        if (!retry) return;
      } catch (error) {
        if (!await retryFailure(error instanceof LlmError4 ? error : void 0)) throw error;
      }
    }
  }
  async *accountCandidates(config, ordered, usable, signal) {
    if (this.source === "main") {
      const refs = usable.length > 0 ? usable : ordered;
      const skippedRef = ordered.find((ref) => !refs.includes(ref));
      for (const ref of refs) yield { ref, skippedRef, credentialVersion: this.credentialVersions.get(ref) ?? 0 };
      return;
    }
    const groups = config.autoSwitch ? [usable, ordered.filter((ref) => !usable.includes(ref))] : [ordered];
    for (const refs of groups) {
      let found = false;
      const skippedRef = refs === usable ? ordered.find((ref) => !usable.includes(ref)) : void 0;
      for (const ref of refs) {
        const credentialVersion = this.credentialVersions.get(ref) ?? 0;
        let apiKey;
        {
          var _stack = [];
          try {
            const preparation = __using(_stack, deadline(signal, config.requestPreparationTimeoutMs ?? DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS, "LLM_PREPARATION_TIMEOUT"));
            try {
              apiKey = await waitWithSignal(() => this.options.resolveApiKey({ ...config, apiKeyEnv: ref }, preparation.signal), preparation.signal);
            } catch (error) {
              if (timeoutOf(preparation.signal, "LLM_PREPARATION_TIMEOUT")) throw new LlmError4("commandcode-free credential preparation timeout", "TIMEOUT", { cause: error });
              if (!(error instanceof LlmError4) || !["MISSING_CREDENTIAL", "INVALID_CREDENTIAL"].includes(error.code)) throw error;
            }
          } catch (_) {
            var _error = _, _hasError = true;
          } finally {
            __callDispose(_stack, _error, _hasError);
          }
        }
        if (!apiKey?.trim()) continue;
        found = true;
        yield { ref, apiKey, credentialVersion, skippedRef };
        if (!config.autoSwitch) return;
      }
      if (found) return;
    }
  }
  pruneRejectedKeys(now) {
    for (const [ref, gateways] of this.rejectedKeys) {
      for (const [gateway, { until }] of gateways) if (now >= until) gateways.delete(gateway);
      if (gateways.size === 0) this.rejectedKeys.delete(ref);
    }
  }
  rememberRejectedKey(ref, gateway, ttlMs, reason) {
    const now = Date.now();
    this.pruneRejectedKeys(now);
    const rejected = this.rejectedKeys.get(ref) ?? /* @__PURE__ */ new Map();
    rejected.set(gateway, { until: now + ttlMs, reason });
    this.rejectedKeys.set(ref, rejected);
    while (this.rejectedKeys.size > MAX_REJECTED_KEY_REFS) {
      const oldest = this.rejectedKeys.keys().next().value;
      if (oldest === void 0 || oldest === ref) break;
      this.rejectedKeys.delete(oldest);
    }
  }
  forgetRejectedKey(ref) {
    this.credentialEpoch += 1;
    this.credentialVersions.set(ref, this.credentialEpoch);
    this.rejectedKeys.delete(ref);
    this.pruneCredentialVersions();
  }
  pruneCredentialVersions() {
    if (this.credentialVersions.size <= MAX_CREDENTIAL_VERSIONS) return;
    const roster = new Set(accountsOf(this.options.config()).map((account) => account.apiKeyEnv));
    for (const ref of this.credentialVersions.keys()) {
      if (this.credentialVersions.size <= MAX_CREDENTIAL_VERSIONS) return;
      if (!roster.has(ref)) this.credentialVersions.delete(ref);
    }
    while (this.credentialVersions.size > MAX_CREDENTIAL_VERSIONS) {
      const oldest = this.credentialVersions.keys().next().value;
      if (oldest === void 0) break;
      this.credentialVersions.delete(oldest);
    }
  }
};

// src/analytics.ts
import { RemoteError as RemoteError2, TypertRemoteService as TypertRemoteService3 } from "@deepseek-ai/dsh-typert-protocol";
var CcAnalyticsService = class extends TypertRemoteService3 {
  constructor(ctx, options) {
    super(ctx, "commandCodeAnalytics");
    this.options = options;
  }
  async read(raw, signal) {
    signal?.throwIfAborted();
    const query = this.validate(raw);
    return this.options.ledger.readAnalytics(query);
  }
  async exportCsv(raw, signal) {
    signal?.throwIfAborted();
    const query = this.validate(raw);
    return this.options.ledger.exportCsv(query);
  }
  validate(raw) {
    let query;
    try {
      query = parseAnalyticsQuery(raw);
    } catch {
      throw this.failure("invalid-query", "Invalid Command Code usage history query", false);
    }
    if (!this.options.accountRefs().includes(query.accountRef)) {
      throw this.failure("unknown-account", "The selected Command Code account no longer exists", false);
    }
    return query;
  }
  failure(reason, message, retryable) {
    return new RemoteError2("commandcode/analytics-unavailable", message, {
      reason,
      retryable,
      retainPrevious: retryable
    });
  }
};

// src/usage-ledger.ts
import { randomUUID as randomUUID4 } from "node:crypto";
import { mkdir as mkdir2, readFile, rename as rename2, rm as rm2, writeFile as writeFile2 } from "node:fs/promises";
import { homedir as homedir2 } from "node:os";
import { dirname as dirname2, join as join2, resolve as resolve2 } from "node:path";
var DAY_MS = 864e5;
var FIVE_HOURS_MS = 5 * 36e5;
var SEVEN_DAYS_MS = 7 * DAY_MS;
var THIRTY_DAYS_MS = 30 * DAY_MS;
var MAX_RETENTION_DAYS = 120;
var MICRO_CENTS_PER_USD = 1e8;
var TOTAL_FIELDS = [
  "requests",
  "inputTokens",
  "outputTokens",
  "cacheReadTokens",
  "cacheWrite5mTokens",
  "cacheWrite1hTokens",
  "cacheWriteTokens",
  "tokens",
  "costMicroCents"
];
function ledgerFilePath() {
  return resolve2(process.env.DSH_HOME?.trim() || join2(homedir2(), ".dsh"), "cache", "dsh-commandcode", "usage-ledger.json");
}
function utcDay(nowMs) {
  return new Date(nowMs).toISOString().slice(0, 10);
}
function nextUtcMidnightIso(nowMs) {
  const d = new Date(nowMs);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1)).toISOString();
}
function roundPercent(value) {
  return Math.min(100, Math.max(0, Math.round(value * 10) / 10));
}
function nonNegInt(value) {
  return BigInt(Math.max(0, Math.floor(Number.isFinite(value) ? value : 0)));
}
function usdToMicroCents(usd) {
  if (!Number.isFinite(usd) || usd <= 0) return 0n;
  return BigInt(Math.round(usd * MICRO_CENTS_PER_USD));
}
function zeroBigTotals() {
  return {
    requests: 0n,
    inputTokens: 0n,
    outputTokens: 0n,
    cacheReadTokens: 0n,
    cacheWrite5mTokens: 0n,
    cacheWrite1hTokens: 0n,
    cacheWriteTokens: 0n,
    tokens: 0n,
    costMicroCents: 0n
  };
}
function addBigTotals(target, value) {
  for (const field of TOTAL_FIELDS) target[field] += value[field];
}
function toStringTotals(value) {
  return Object.fromEntries(TOTAL_FIELDS.map((field) => [field, value[field].toString()]));
}
function rowTotals(row) {
  const inputTokens = BigInt(row.inputTokens);
  const outputTokens = BigInt(row.outputTokens);
  const cacheReadTokens = BigInt(row.cacheReadTokens);
  const cacheWrite5mTokens = BigInt(row.cacheWrite5mTokens);
  const cacheWrite1hTokens = BigInt(row.cacheWrite1hTokens);
  const cacheWriteTokens = cacheWrite5mTokens + cacheWrite1hTokens;
  return {
    requests: BigInt(row.requests),
    inputTokens,
    outputTokens,
    cacheReadTokens,
    cacheWrite5mTokens,
    cacheWrite1hTokens,
    cacheWriteTokens,
    tokens: inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens,
    costMicroCents: BigInt(row.costMicroCents)
  };
}
function rangeOf(period, nowMs) {
  const days = period === "today" ? 1 : Number(period.slice(0, -1));
  return { from: Math.floor(nowMs / DAY_MS) * DAY_MS - (days - 1) * DAY_MS, to: nowMs };
}
function encodeCsv(rows) {
  return rows.map((row) => row.map((value) => /[",\r\n]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value).join(",")).join("\r\n") + "\r\n";
}
var CSV_HEADER = [
  "day",
  "account_ref",
  "provider",
  "model",
  "requests",
  "input_tokens",
  "output_tokens",
  "cache_read_tokens",
  "cache_write_5m_tokens",
  "cache_write_1h_tokens",
  "cost_micro_cents",
  "cost_usd"
];
var UsageLedger = class {
  constructor(path = ledgerFilePath, now = () => Date.now()) {
    this.path = path;
    this.now = now;
  }
  doc = { version: 1, accounts: {} };
  loaded;
  writeQueue = Promise.resolve();
  async ensureLoaded() {
    this.loaded ??= this.loadFromDisk();
    await this.loaded;
  }
  async loadFromDisk() {
    try {
      const raw = await readFile(this.path(), "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && parsed.accounts && typeof parsed.accounts === "object" && !Array.isArray(parsed.accounts)) {
        this.doc = { version: 1, accounts: parsed.accounts };
      }
    } catch {
    }
  }
  persist() {
    const file = this.path();
    const payload = JSON.stringify(this.doc);
    const run = this.writeQueue.then(async () => {
      const tmp = `${file}.tmp-${process.pid}-${randomUUID4()}`;
      try {
        await mkdir2(dirname2(file), { recursive: true });
        await writeFile2(tmp, payload, { flag: "wx", mode: 384 });
        await rename2(tmp, file);
      } catch {
      } finally {
        await rm2(tmp, { force: true }).catch(() => {
        });
      }
    });
    this.writeQueue = run.catch(() => {
    });
    return run;
  }
  ensureAccount(ref) {
    let entry = this.doc.accounts[ref];
    if (!entry) {
      entry = { source: `ledger:${randomUUID4()}`, rows: [] };
      this.doc.accounts[ref] = entry;
    }
    return entry;
  }
  advanceWindow(window, durationMs, nowMs) {
    if (!window) return void 0;
    if (nowMs >= window.resetsAtMs) return void 0;
    return window;
  }
  pruneOldRows(entry, nowMs) {
    const cutoff = utcDay(nowMs - MAX_RETENTION_DAYS * DAY_MS);
    if (entry.rows.length > 0 && entry.rows.some((row) => row.day < cutoff)) {
      entry.rows = entry.rows.filter((row) => row.day >= cutoff);
    }
  }
  /** Record one completed inference turn (paid or `:free`) and persist asynchronously. */
  async record(input) {
    await this.ensureLoaded();
    const nowMs = input.atMs ?? this.now();
    const entry = this.ensureAccount(input.accountRef);
    const day = utcDay(nowMs);
    const inputTokens = nonNegInt(input.inputTokens);
    const outputTokens = nonNegInt(input.outputTokens);
    const cacheReadTokens = nonNegInt(input.cacheReadTokens);
    const cacheWriteTokens = nonNegInt(input.cacheWriteTokens);
    const costMicroCents = input.isFree ? 0n : usdToMicroCents(input.costUsd);
    let row = entry.rows.find((item) => item.day === day && item.provider === input.provider && item.model === input.model);
    if (!row) {
      row = {
        day,
        provider: input.provider,
        model: input.model,
        requests: "0",
        inputTokens: "0",
        outputTokens: "0",
        cacheReadTokens: "0",
        cacheWrite5mTokens: "0",
        cacheWrite1hTokens: "0",
        costMicroCents: "0"
      };
      entry.rows.push(row);
    }
    row.requests = (BigInt(row.requests) + 1n).toString();
    row.inputTokens = (BigInt(row.inputTokens) + inputTokens).toString();
    row.outputTokens = (BigInt(row.outputTokens) + outputTokens).toString();
    row.cacheReadTokens = (BigInt(row.cacheReadTokens) + cacheReadTokens).toString();
    row.cacheWrite5mTokens = (BigInt(row.cacheWrite5mTokens) + cacheWriteTokens).toString();
    row.costMicroCents = (BigInt(row.costMicroCents) + costMicroCents).toString();
    if (input.isFree) {
      if (!entry.freeDaily || entry.freeDaily.day !== day) {
        entry.freeDaily = { day, used: 1 };
      } else {
        entry.freeDaily.used += 1;
      }
    } else if (input.costUsd > 0) {
      const spec = CC_PLAN_SPECS[input.plan];
      const monthlyUsd = input.modelMonthlyUsd && input.modelMonthlyUsd > 0 ? input.modelMonthlyUsd : spec.monthlyDefaultUsd;
      const monthlyDeltaPct = input.costUsd / monthlyUsd * 100;
      const rollingDeltaPct = spec.hasRollingCaps ? input.costUsd / (monthlyUsd * spec.rollingShare) * 100 : monthlyDeltaPct;
      const weeklyDeltaPct = spec.hasRollingCaps ? input.costUsd / (monthlyUsd * spec.weeklyShare) * 100 : monthlyDeltaPct;
      entry.rolling = this.advanceWindow(entry.rolling, FIVE_HOURS_MS, nowMs) ?? {
        startedAtMs: nowMs,
        resetsAtMs: nowMs + FIVE_HOURS_MS,
        percent: 0
      };
      entry.rolling.percent = Math.min(100, entry.rolling.percent + rollingDeltaPct);
      entry.weekly = this.advanceWindow(entry.weekly, SEVEN_DAYS_MS, nowMs) ?? {
        startedAtMs: nowMs,
        resetsAtMs: nowMs + SEVEN_DAYS_MS,
        percent: 0
      };
      entry.weekly.percent = Math.min(100, entry.weekly.percent + weeklyDeltaPct);
      entry.monthly = this.advanceWindow(entry.monthly, THIRTY_DAYS_MS, nowMs) ?? {
        startedAtMs: nowMs,
        resetsAtMs: nowMs + THIRTY_DAYS_MS,
        percent: 0
      };
      entry.monthly.percent = Math.min(100, entry.monthly.percent + monthlyDeltaPct);
    }
    this.pruneOldRows(entry, nowMs);
    await this.persist();
  }
  /** Manually calibrate or reset one account's windows to align with Command Code Studio. */
  async calibrate(input) {
    await this.ensureLoaded();
    const nowMs = this.now();
    const entry = this.ensureAccount(input.ref);
    const day = utcDay(nowMs);
    if (input.resetWindows) {
      entry.rolling = { startedAtMs: nowMs, resetsAtMs: nowMs + FIVE_HOURS_MS, percent: 0 };
      entry.weekly = { startedAtMs: nowMs, resetsAtMs: nowMs + SEVEN_DAYS_MS, percent: 0 };
      entry.monthly = { startedAtMs: nowMs, resetsAtMs: nowMs + THIRTY_DAYS_MS, percent: 0 };
      entry.freeDaily = { day, used: 0 };
    }
    if (input.rollingPercent !== void 0) {
      const existing = this.advanceWindow(entry.rolling, FIVE_HOURS_MS, nowMs);
      entry.rolling = {
        startedAtMs: existing?.startedAtMs ?? nowMs,
        resetsAtMs: existing?.resetsAtMs ?? nowMs + FIVE_HOURS_MS,
        percent: input.rollingPercent
      };
    }
    if (input.weeklyPercent !== void 0) {
      const existing = this.advanceWindow(entry.weekly, SEVEN_DAYS_MS, nowMs);
      entry.weekly = {
        startedAtMs: existing?.startedAtMs ?? nowMs,
        resetsAtMs: existing?.resetsAtMs ?? nowMs + SEVEN_DAYS_MS,
        percent: input.weeklyPercent
      };
    }
    if (input.monthlyPercent !== void 0) {
      const existing = this.advanceWindow(entry.monthly, THIRTY_DAYS_MS, nowMs);
      entry.monthly = {
        startedAtMs: existing?.startedAtMs ?? nowMs,
        resetsAtMs: existing?.resetsAtMs ?? nowMs + THIRTY_DAYS_MS,
        percent: input.monthlyPercent
      };
    }
    if (input.freeDailyUsed !== void 0) {
      entry.freeDaily = { day, used: input.freeDailyUsed };
    }
    entry.calibratedAt = nowMs;
    await this.persist();
    return this.buildUsage(entry, nowMs);
  }
  /** Read live ledger usage snapshot for one account. */
  async readUsage(accountRef) {
    await this.ensureLoaded();
    const nowMs = this.now();
    const entry = this.ensureAccount(accountRef);
    return this.buildUsage(entry, nowMs);
  }
  /** Return today's `:free` request count for one account (used for free-pool rotation). */
  async readFreeDailyCount(accountRef) {
    await this.ensureLoaded();
    const entry = this.doc.accounts[accountRef];
    if (!entry?.freeDaily) return 0;
    return entry.freeDaily.day === utcDay(this.now()) ? entry.freeDaily.used : 0;
  }
  buildUsage(entry, nowMs) {
    const rolling = this.advanceWindow(entry.rolling, FIVE_HOURS_MS, nowMs);
    const weekly = this.advanceWindow(entry.weekly, SEVEN_DAYS_MS, nowMs);
    const monthly = this.advanceWindow(entry.monthly, THIRTY_DAYS_MS, nowMs);
    const today = utcDay(nowMs);
    const freeUsed = entry.freeDaily && entry.freeDaily.day === today ? entry.freeDaily.used : 0;
    const windowView = (state, fallbackDurationMs) => {
      const percent = roundPercent(state?.percent ?? 0);
      return {
        status: percent >= 100 ? "rate-limited" : "ok",
        percent,
        resetsAt: new Date(state?.resetsAtMs ?? nowMs + fallbackDurationMs).toISOString()
      };
    };
    return {
      source: entry.source,
      dataSource: "ledger",
      ...entry.calibratedAt === void 0 ? {} : { calibratedAt: entry.calibratedAt },
      rolling: windowView(rolling, FIVE_HOURS_MS),
      weekly: windowView(weekly, SEVEN_DAYS_MS),
      monthly: windowView(monthly, THIRTY_DAYS_MS),
      freeDaily: {
        status: freeUsed >= FREE_DAILY_REQUEST_LIMIT ? "rate-limited" : "ok",
        used: freeUsed,
        limit: FREE_DAILY_REQUEST_LIMIT,
        resetsAt: nextUtcMidnightIso(nowMs)
      }
    };
  }
  /** Build exact UTC analytics report (`today`, `7d`, `30d`, `90d`) for one account. */
  async readAnalytics(query) {
    await this.ensureLoaded();
    const nowMs = this.now();
    const entry = this.ensureAccount(query.accountRef);
    const range = rangeOf(query.range, nowMs);
    const fromDay = utcDay(range.from);
    const toDay = utcDay(range.to);
    const totals = zeroBigTotals();
    const models = /* @__PURE__ */ new Map();
    const days = /* @__PURE__ */ new Map();
    for (let t = range.from; t <= Math.floor(range.to / DAY_MS) * DAY_MS; t += DAY_MS) {
      days.set(utcDay(t), zeroBigTotals());
    }
    for (const row of entry.rows) {
      if (row.day < fromDay || row.day > toDay) continue;
      const rt = rowTotals(row);
      addBigTotals(totals, rt);
      const dayBucket = days.get(row.day);
      if (dayBucket) addBigTotals(dayBucket, rt);
      const key = JSON.stringify([row.provider, row.model]);
      let modelBucket = models.get(key);
      if (!modelBucket) {
        modelBucket = { provider: row.provider, model: row.model, totals: zeroBigTotals() };
        models.set(key, modelBucket);
      }
      addBigTotals(modelBucket.totals, rt);
    }
    return {
      accountRef: query.accountRef,
      source: entry.source,
      generatedAt: nowMs,
      period: query.range,
      range,
      timeZone: "UTC",
      totals: toStringTotals(totals),
      byModel: [...models.values()].sort((a, b) => a.totals.costMicroCents > b.totals.costMicroCents ? -1 : a.totals.costMicroCents < b.totals.costMicroCents ? 1 : a.totals.tokens > b.totals.tokens ? -1 : a.totals.tokens < b.totals.tokens ? 1 : a.provider.localeCompare(b.provider) || a.model.localeCompare(b.model)).map((item) => ({ provider: item.provider, model: item.model, ...toStringTotals(item.totals) })),
      byDay: [...days].map(([day, value]) => ({ day, ...toStringTotals(value) }))
    };
  }
  /** Export account usage in RFC 4180 CSV format for the requested UTC range. */
  async exportCsv(query) {
    await this.ensureLoaded();
    const nowMs = this.now();
    const entry = this.ensureAccount(query.accountRef);
    const range = rangeOf(query.range, nowMs);
    const fromDay = utcDay(range.from);
    const toDay = utcDay(range.to);
    const filtered = entry.rows.filter((row) => row.day >= fromDay && row.day <= toDay).sort((a, b) => a.day.localeCompare(b.day) || a.provider.localeCompare(b.provider) || a.model.localeCompare(b.model)).map((row) => {
      const usd = (Number(BigInt(row.costMicroCents)) / MICRO_CENTS_PER_USD).toFixed(6);
      return [
        row.day,
        query.accountRef,
        row.provider,
        row.model,
        row.requests,
        row.inputTokens,
        row.outputTokens,
        row.cacheReadTokens,
        row.cacheWrite5mTokens,
        row.cacheWrite1hTokens,
        row.costMicroCents,
        usd
      ];
    });
    return {
      filename: `commandcode-usage-${query.range}-${utcDay(nowMs)}.csv`,
      csv: encodeCsv([[...CSV_HEADER], ...filtered])
    };
  }
  /** Remove stored rows for deleted accounts. */
  async forgetAccount(ref) {
    await this.ensureLoaded();
    if (!Object.hasOwn(this.doc.accounts, ref)) return;
    delete this.doc.accounts[ref];
    await this.persist();
  }
};

// src/index.ts
var name = "llm-commandcode";
var inject = ["llm"];
var NS = SETTINGS_NAMESPACE;
var MODELS_DISPLAY_NAME = "Command Code";
var FREE_MODELS_DISPLAY_NAME = "Command Code Free";
var NATIVE_AUTH = Object.freeze({ env: Object.freeze([DEFAULT_ACCOUNT_REF, "CMD_API_KEY"]), oauth: false });
function resolveSettingsNamespace(ctx) {
  const id = ctx.fiber?.entry?.options?.id;
  return typeof id === "string" && id.length > 0 ? id : PROFILE_ENTRY_ID;
}
var LEGAL_API_KEY = /^[\x21-\x7E]+$/;
function assertUsableApiKey(raw, pkg, ref) {
  const value = raw.trim();
  if (value.length === 0) {
    throw new LlmError5(
      `${pkg}: the API key resolved from ${ref} is blank; set ${ref} to the raw Command Code API key or export it in the launching environment`,
      "INVALID_CREDENTIAL"
    );
  }
  if (!LEGAL_API_KEY.test(value)) {
    throw new LlmError5(
      `${pkg}: the API key resolved from ${ref} contains characters no HTTP header can carry; set ${ref} to the raw key alone`,
      "INVALID_CREDENTIAL"
    );
  }
  return value;
}
function apply(ctx, raw) {
  const config = raw && typeof raw.enabled === "object" ? raw : Config(raw);
  const entry = readConfig(config);
  validateCcConfig(entry);
  const current = () => readConfig(config);
  const resolveApiKey = async (cfg = current()) => {
    const ref = accountRefOf(cfg);
    if (!accountsOf(cfg).some((account) => account.apiKeyEnv === ref)) {
      throw new LlmError5("Command Code has no selected account", "MISSING_CREDENTIAL");
    }
    const credentials = ctx.get("credentials");
    const hit = credentials !== void 0 ? (await credentials.resolve(credentialRef2(ref)))?.value : launchEnvironmentOf(ctx).get(ref)?.value ?? (ref === "COMMAND_CODE_API_KEY" ? launchEnvironmentOf(ctx).get("CMD_API_KEY")?.value : void 0);
    if (hit !== void 0 && hit.length > 0) return assertUsableApiKey(hit, name, ref);
    throw new LlmError5(
      `llm-commandcode: no credential; the profile resolves ${ref}, which is not set \u2014 store ${ref} through Command Code settings or export it`,
      "MISSING_CREDENTIAL"
    );
  };
  registerCcRemotes(ctx);
  const ledger = new UsageLedger();
  const accountManager = new CcAccountManager(current, ctx.logger);
  ctx.on("api-session/removed", (sessionId) => accountManager.removeSession(String(sessionId)));
  ctx.plugin(CcAccountsService, { manager: accountManager });
  ctx.inject(["settings", "credentials"], (ready) => {
    ready.effect(() => accountManager.connect(ready.settings, ready.credentials));
    ready.on("settings/document-updated", (ns) => {
      if (ns === PROFILE_ENTRY_ID) accountManager.settingsChanged();
    });
  });
  const transport = new ProxyTransport();
  ctx.effect(() => () => transport.dispose());
  ctx.plugin(CcUsageService, {
    usageEndpointURL: () => current().usageEndpointURL,
    proxyURL: () => current().proxyURL,
    transport,
    ledger,
    resolveApiKey: (ref) => resolveApiKey({ ...current(), apiKeyEnv: ref ?? current().apiKeyEnv }),
    activeRef: () => accountRefOf(current()),
    accountRefs: () => accountsOf(current()).map((account) => account.apiKeyEnv),
    lastSwitch: () => accountManager.lastSwitch()
  });
  const logger = {
    fallback: ({ url, error }) => {
      ctx.logger.warn(`llm-commandcode: could not refresh ${url}; using last-known model data (${String(error)})`);
    },
    omitted: (ids) => {
      ctx.logger.warn(`llm-commandcode: gateway models with unusable declarations: ${ids.join(", ")}`);
    }
  };
  const settingsNs = resolveSettingsNamespace(ctx);
  const directoryEntriesOf = (cfg) => {
    const entries = [{
      provider: PROVIDER_ID,
      displayName: MODELS_DISPLAY_NAME,
      settingsNs,
      settingsPath: [],
      declared: false,
      defaultBaseURL: DEFAULT_BASE_URL,
      nativeAuth: NATIVE_AUTH
    }];
    if (cfg.enabled && cfg.freeEnabled) {
      entries.push({
        provider: FREE_PROVIDER_ID,
        displayName: FREE_MODELS_DISPLAY_NAME,
        settingsNs,
        settingsPath: [],
        declared: false,
        defaultBaseURL: DEFAULT_FREE_BASE_URL,
        nativeAuth: NATIVE_AUTH
      });
    }
    return entries;
  };
  const directoryKeyOf = (cfg) => JSON.stringify([cfg.enabled, cfg.freeEnabled]);
  let directoryKey = directoryKeyOf(current());
  let directoryRegistration;
  if (typeof ctx.llm.registerConfigurableProviders === "function") {
    try {
      directoryRegistration = ctx.llm.registerConfigurableProviders(directoryEntriesOf(current()));
    } catch (error) {
      ctx.logger.error(`llm-commandcode: not registering configurable providers (${String(error)})`);
    }
  }
  let registration;
  let freeRegistration;
  const warnedModelSettings = /* @__PURE__ */ new Set();
  const refreshPickers = () => {
    registration?.replace([PROVIDER_ID]);
    freeRegistration?.replace([FREE_PROVIDER_ID]);
  };
  let callSequence = 0;
  const withheldFreeEndpoints = /* @__PURE__ */ new Set();
  const catalogs = new CcCatalogManager({
    transport,
    onFallback: logger.fallback,
    onOmitted: logger.omitted,
    onWarning: (warning) => {
      ctx.logger.warn(`llm-commandcode: ${warning}`);
    },
    onRefresh: refreshPickers
  });
  const adapterOptions = {
    transport,
    config: () => current(),
    resolveApiKey,
    accountGeneration: () => accountManager.capture(),
    sessionAccount: (sessionId, cfg) => accountManager.sessionAccount(sessionId, cfg),
    nextCallSequence: () => ++callSequence,
    onAccountSettled: (event) => {
      accountManager.settle(event);
    },
    onUsageRecorded: (record2) => {
      void ledger.record(record2).catch(() => {
        ctx.logger.warn("llm-commandcode: could not persist usage ledger record");
      });
    },
    imageAccess: {
      resolveAttachments: () => ctx.get("attachments"),
      resolveImageAccess: (attachments, ref) => resolveImageAttachmentAccess(
        attachments,
        (hostPath) => ctx.get("fs")?.processPathFromHostPath(hostPath),
        ref
      )
    },
    onFreeCredentialWithheld: (detail) => {
      if (withheldFreeEndpoints.has(detail.freeBaseURL)) return;
      if (withheldFreeEndpoints.size >= 8) withheldFreeEndpoints.clear();
      withheldFreeEndpoints.add(detail.freeBaseURL);
      ctx.logger.info(`llm-commandcode: not reusing saved credentials for the Free endpoint ${detail.freeBaseURL}; using public access`);
    },
    onReplayDegrade: (reason) => {
      ctx.logger.warn(`llm-commandcode: unusable replay state on assistant history; sending provider-neutral content (${reason})`);
    },
    onBadgeStale: () => {
      ctx.emit("llm/models-updated", PROVIDER_ID);
      ctx.emit("llm/models-updated", FREE_PROVIDER_ID);
    },
    onModelWarning: (detail) => {
      const key = detail.model + "\0" + detail.reason;
      if (warnedModelSettings.has(key)) return;
      if (warnedModelSettings.size >= 64) warnedModelSettings.clear();
      warnedModelSettings.add(key);
      ctx.logger.warn(`llm-commandcode: model "${detail.model}": ${detail.reason}`);
    }
  };
  const adapter = new CommandCodeAdapter({ ...adapterOptions, source: "main", catalog: (cfg) => catalogs.forConfig(cfg, "main") });
  const freeAdapter = new CommandCodeAdapter({ ...adapterOptions, source: "free", catalog: (cfg) => catalogs.forConfig(cfg, "free") });
  ctx.plugin(CcModelsService, {
    catalog: () => catalogs.forConfig(current(), "main"),
    freeCatalog: () => {
      const cfg = current();
      return cfg.freeEnabled ? catalogs.forConfig(cfg, "free") : void 0;
    },
    config: current,
    transport,
    onRefresh: refreshPickers
  });
  ctx.plugin(CcAnalyticsService, {
    ledger,
    accountRefs: () => accountsOf(current()).map((account) => account.apiKeyEnv)
  });
  const pickerVisibilityOf = () => JSON.stringify([
    current().modelVisibility ?? {},
    current().modelLimits ?? {},
    current().baseURL,
    current().freeBaseURL,
    current().proxyURL,
    current().showModelMultiplier !== false,
    resolveActiveCcPlan(current())
  ]);
  let pickerVisibility = pickerVisibilityOf();
  const retryPolicyOf = () => JSON.stringify(current().retryPolicy ?? null);
  let retryPolicyKey = retryPolicyOf();
  const applyRoute = (configured) => {
    for (const source of ["main", "free"]) {
      const id = source === "main" ? PROVIDER_ID : FREE_PROVIDER_ID;
      const handle = source === "main" ? registration : freeRegistration;
      const active = current().enabled && (source === "free" ? current().freeEnabled : configured);
      if (active && !handle) {
        try {
          const next = ctx.llm.registerAdapter([id], source === "main" ? adapter : freeAdapter);
          if (source === "main") registration = next;
          else freeRegistration = next;
          ctx.logger.info(`llm-commandcode: route "${id}" registered as ${source === "main" ? DISPLAY_NAME : FREE_DISPLAY_NAME}`);
        } catch (error) {
          ctx.logger.error(`llm-commandcode: not registering the "${id}" route (${String(error)})`);
        }
      } else if (!active && handle) {
        handle();
        if (source === "main") registration = void 0;
        else freeRegistration = void 0;
      }
    }
  };
  const syncFreeRoute = () => {
    const active = current().enabled && current().freeEnabled;
    if (active && !freeRegistration) {
      try {
        freeRegistration = ctx.llm.registerAdapter([FREE_PROVIDER_ID], freeAdapter);
        ctx.logger.info(`llm-commandcode: route "${FREE_PROVIDER_ID}" registered as ${FREE_DISPLAY_NAME}`);
      } catch (error) {
        ctx.logger.error(`llm-commandcode: not registering the "${FREE_PROVIDER_ID}" route (${String(error)})`);
      }
    } else if (!active && freeRegistration) {
      freeRegistration();
      freeRegistration = void 0;
      ctx.logger.info(`llm-commandcode: route "${FREE_PROVIDER_ID}" withdrawn (Free channel disabled)`);
    }
  };
  let routeCheck = 0;
  let selectedRef = accountRefOf(current());
  const syncRoute = () => {
    const check = ++routeCheck;
    const cfg = current();
    accountManager.capture();
    const visibility = pickerVisibilityOf();
    const nextRetryPolicy = retryPolicyOf();
    const nextDirectoryKey = directoryKeyOf(cfg);
    const visibilityChanged = pickerVisibility !== visibility;
    const retryPolicyChanged = retryPolicyKey !== nextRetryPolicy;
    if (nextDirectoryKey !== directoryKey) {
      directoryKey = nextDirectoryKey;
      try {
        directoryRegistration?.replace(directoryEntriesOf(cfg));
      } catch (error) {
        ctx.logger.error(`llm-commandcode: could not update configurable providers (${String(error)})`);
      }
    }
    if (visibilityChanged) {
      pickerVisibility = visibility;
      refreshPickers();
    } else if (retryPolicyChanged) {
      registration?.replace([PROVIDER_ID]);
    }
    retryPolicyKey = nextRetryPolicy;
    const credentials = ctx.get("credentials");
    const selected = accountRefOf(cfg);
    if (selected !== selectedRef) {
      selectedRef = selected;
      adapter.forgetRejectedKey(selected);
      freeAdapter.forgetRejectedKey(selected);
    }
    const refs = accountsOf(cfg).map((account) => account.apiKeyEnv);
    if (!cfg.enabled) {
      applyRoute(false);
      return;
    }
    syncFreeRoute();
    if (credentials === void 0) {
      applyRoute(refs.some((ref) => {
        const env = launchEnvironmentOf(ctx);
        const value = env.get(ref)?.value ?? (ref === "COMMAND_CODE_API_KEY" ? env.get("CMD_API_KEY")?.value : void 0);
        if (!value) return false;
        try {
          return Boolean(assertUsableApiKey(value, name, ref));
        } catch {
          return false;
        }
      }));
      return;
    }
    const checkCredential = async (ref) => {
      const info = await credentials.describe(credentialRef2(ref));
      if (!info.configured) return false;
      try {
        return Boolean(await resolveApiKey({ ...cfg, apiKeyEnv: ref }));
      } catch (error) {
        if (error instanceof LlmError5 && ["MISSING_CREDENTIAL", "INVALID_CREDENTIAL"].includes(error.code)) return false;
        throw error;
      }
    };
    let remaining = refs.length, usable = false, failed = false;
    if (remaining === 0) applyRoute(false);
    for (const ref of refs) void checkCredential(ref).then((configured) => {
      if (check !== routeCheck) return;
      usable ||= configured;
      if (usable) applyRoute(true);
    }).catch((error) => {
      failed = true;
      if (check === routeCheck) ctx.logger.error(`llm-commandcode: credential check failed; keeping the previous route state (${String(error)})`);
    }).finally(() => {
      remaining--;
      if (remaining === 0 && check === routeCheck && !usable && !failed) applyRoute(false);
    });
  };
  syncRoute();
  let undiscover = () => {
  };
  try {
    undiscover = ctx.llm.registerModelDiscovery(settingsNs, async (request, signal) => {
      if (request.provider !== PROVIDER_ID && request.provider !== FREE_PROVIDER_ID && !isOfficialEndpoint(request.baseURL)) {
        throw new LlmError5(
          "llm-commandcode discovers only Command Code endpoints; enter this provider's models by hand",
          "DISCOVERY_UNSUPPORTED"
        );
      }
      const source = request.provider === FREE_PROVIDER_ID ? "free" : "main";
      const cfg = current();
      if (source === "free" && !cfg.freeEnabled) {
        throw new LlmError5(
          "llm-commandcode: the Free channel is disabled; enable it in Command Code \u2192 Overview",
          "DISCOVERY_UNSUPPORTED"
        );
      }
      return discoverCatalogModels(catalogs.forConfig(cfg, source), signal);
    });
  } catch (error) {
    ctx.logger.error(`llm-commandcode: not registering model discovery for "${settingsNs}" (${String(error)})`);
  }
  ctx.effect(() => () => {
    registration?.();
    registration = void 0;
    freeRegistration?.();
    freeRegistration = void 0;
    directoryRegistration?.();
    directoryRegistration = void 0;
    undiscover();
    return Promise.all([adapter.dispose(), freeAdapter.dispose()]).then(() => {
    });
  });
  installHostSettings(ctx);
  ctx.on("loader/volatile-update", syncRoute);
  ctx.inject(["credentials"], (credentialsCtx) => {
    credentialsCtx.on("credentials/reference-updated", (ref) => {
      adapter.forgetRejectedKey(ref);
      freeAdapter.forgetRejectedKey(ref);
      if (accountsOf(current()).some((account) => account.apiKeyEnv === ref)) {
        accountManager.credentialChanged();
        syncRoute();
      }
    });
    syncRoute();
  });
}
function registerCcRemotes(ctx) {
  ctx.inject(["typert"], (scope) => {
    scope.effect(() => scope.typert.register({
      package: ccRemote.package,
      face: "host",
      schemas: [],
      model: { services: [], events: [], objects: [] },
      invocations: ccRemote.descriptors
    }));
  });
}
function isOfficialEndpoint(raw) {
  try {
    return raw !== void 0 && new URL(raw).hostname === "api.commandcode.ai";
  } catch {
    return false;
  }
}
export {
  CommandCodeAdapter,
  CommandCodeCatalog,
  Config,
  DEFAULT_BASE_URL,
  DEFAULT_FREE_BASE_URL,
  DISPLAY_NAME,
  FREE_DISPLAY_NAME,
  FREE_PROVIDER_ID,
  NS,
  PROVIDER_ID,
  PlainConfig,
  UsageLedger,
  apply,
  assertBaseURL,
  assertProxyURL,
  discoverCatalogModels,
  inject,
  name,
  readLiveModelIds,
  registerCcRemotes
};
