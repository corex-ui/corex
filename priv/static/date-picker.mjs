import {
  trackPopup
} from "./chunks/chunk-WG35H76K.mjs";
import "./chunks/chunk-AWAO67BS.mjs";
import "./chunks/chunk-OQYR57F5.mjs";
import {
  disableTextSelection,
  restoreTextSelection
} from "./chunks/chunk-5NMYTOUX.mjs";
import "./chunks/chunk-3VWX5LGG.mjs";
import "./chunks/chunk-MEY7FCK6.mjs";
import {
  getPlacement,
  getPlacementDetails,
  getPlacementStyles
} from "./chunks/chunk-PL3R4V7E.mjs";
import {
  getDismissableLayerAttrs,
  getDismissableLayerStyle,
  isDismissedFromOutside
} from "./chunks/chunk-XZWD6BGR.mjs";
import "./chunks/chunk-W7YX3QUV.mjs";
import {
  setArrayValues
} from "./chunks/chunk-57I6UAAW.mjs";
import {
  readPositioningOptions
} from "./chunks/chunk-6XBXV72O.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-N7RO4C6C.mjs";
import "./chunks/chunk-CP6JUCUQ.mjs";
import "./chunks/chunk-Q3U7LV3R.mjs";
import {
  setScalarValue
} from "./chunks/chunk-C4HPXJE2.mjs";
import {
  dispatchInputValueEvent,
  isInternalChangeEvent,
  setElementValue,
  trackFormControl
} from "./chunks/chunk-HB7DKNR2.mjs";
import "./chunks/chunk-PXDJQMJH.mjs";
import {
  AnimationFrame,
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  ariaAttr,
  bindProps,
  canPushEvent,
  chunk,
  clampValue,
  corexPart,
  createAnatomy,
  createGuards,
  createMachine,
  dataAttr,
  getBoolean,
  getEventKey,
  getNativeEvent,
  getNumber,
  getString,
  isComposingEvent,
  isFocusOutside,
  isValueWithinRange,
  match,
  memo,
  mergeWithDefault,
  notifyChange,
  parseDatasetValueList,
  partSelector,
  query,
  queryAll,
  readUpdatedProps,
  requireBindings,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+date-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/date-picker/dist/date-picker.anatomy.mjs
var anatomy = createAnatomy("date-picker").parts("clearTrigger", "content", "control", "input", "label", "monthSelect", "nextTrigger", "positioner", "presetTrigger", "previousTrigger", "rangeText", "root", "table", "tableBody", "tableCell", "tableCellTrigger", "tableHead", "tableHeader", "tableRow", "trigger", "view", "viewControl", "viewTrigger", "yearSelect");
var parts = anatomy.build();

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/utils.mjs
function $09ec6a572d60460f$export$842a2cf37af977e1(amount, numerator) {
  return amount - numerator * Math.floor(amount / numerator);
}

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/calendars/GregorianCalendar.mjs
var $93635573935797de$var$EPOCH = 1721426;
function $93635573935797de$export$f297eb839006d339(era, year, month, day) {
  year = $93635573935797de$export$c36e0ecb2d4fa69d(era, year);
  let y1 = year - 1;
  let monthOffset = -2;
  if (month <= 2) monthOffset = 0;
  else if ($93635573935797de$export$553d7fa8e3805fc0(year)) monthOffset = -1;
  return $93635573935797de$var$EPOCH - 1 + 365 * y1 + Math.floor(y1 / 4) - Math.floor(y1 / 100) + Math.floor(y1 / 400) + Math.floor((367 * month - 362) / 12 + monthOffset + day);
}
function $93635573935797de$export$553d7fa8e3805fc0(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function $93635573935797de$export$c36e0ecb2d4fa69d(era, year) {
  return era === "BC" ? 1 - year : year;
}
function $93635573935797de$export$4475b7e617eb123c(year) {
  let era = "AD";
  if (year <= 0) {
    era = "BC";
    year = 1 - year;
  }
  return [
    era,
    year
  ];
}
var $93635573935797de$var$daysInMonth = {
  standard: [
    31,
    28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31
  ],
  leapyear: [
    31,
    29,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31
  ]
};
var $93635573935797de$export$80ee6245ec4f29ec = class {
  fromJulianDay(jd) {
    let jd0 = jd;
    let depoch = jd0 - $93635573935797de$var$EPOCH;
    let quadricent = Math.floor(depoch / 146097);
    let dqc = (0, $09ec6a572d60460f$export$842a2cf37af977e1)(depoch, 146097);
    let cent = Math.floor(dqc / 36524);
    let dcent = (0, $09ec6a572d60460f$export$842a2cf37af977e1)(dqc, 36524);
    let quad = Math.floor(dcent / 1461);
    let dquad = (0, $09ec6a572d60460f$export$842a2cf37af977e1)(dcent, 1461);
    let yindex = Math.floor(dquad / 365);
    let extendedYear = quadricent * 400 + cent * 100 + quad * 4 + yindex + (cent !== 4 && yindex !== 4 ? 1 : 0);
    let [era, year] = $93635573935797de$export$4475b7e617eb123c(extendedYear);
    let yearDay = jd0 - $93635573935797de$export$f297eb839006d339(era, year, 1, 1);
    let leapAdj = 2;
    if (jd0 < $93635573935797de$export$f297eb839006d339(era, year, 3, 1)) leapAdj = 0;
    else if ($93635573935797de$export$553d7fa8e3805fc0(year)) leapAdj = 1;
    let month = Math.floor(((yearDay + leapAdj) * 12 + 373) / 367);
    let day = jd0 - $93635573935797de$export$f297eb839006d339(era, year, month, 1) + 1;
    return new (0, $2aaf608024c21ca1$export$99faa760c7908e4f)(era, year, month, day);
  }
  toJulianDay(date) {
    return $93635573935797de$export$f297eb839006d339(date.era, date.year, date.month, date.day);
  }
  getDaysInMonth(date) {
    return $93635573935797de$var$daysInMonth[$93635573935797de$export$553d7fa8e3805fc0(date.year) ? "leapyear" : "standard"][date.month - 1];
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getMonthsInYear(date) {
    return 12;
  }
  getDaysInYear(date) {
    return $93635573935797de$export$553d7fa8e3805fc0(date.year) ? 366 : 365;
  }
  getMaximumMonthsInYear() {
    return 12;
  }
  getMaximumDaysInMonth() {
    return 31;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getYearsInEra(date) {
    return 9999;
  }
  getEras() {
    return [
      "BC",
      "AD"
    ];
  }
  isInverseEra(date) {
    return date.era === "BC";
  }
  balanceDate(date) {
    if (date.year <= 0) {
      date.era = date.era === "BC" ? "AD" : "BC";
      date.year = 1 - date.year;
    }
  }
  constructor() {
    this.identifier = "gregory";
  }
};

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/weekStartData.mjs
var $d2ca8165c9aa885a$export$7a5acbd77d414bd9 = {
  "001": 1,
  AD: 1,
  AE: 6,
  AF: 6,
  AI: 1,
  AL: 1,
  AM: 1,
  AN: 1,
  AR: 1,
  AT: 1,
  AU: 1,
  AX: 1,
  AZ: 1,
  BA: 1,
  BE: 1,
  BG: 1,
  BH: 6,
  BM: 1,
  BN: 1,
  BY: 1,
  CH: 1,
  CL: 1,
  CM: 1,
  CN: 1,
  CR: 1,
  CY: 1,
  CZ: 1,
  DE: 1,
  DJ: 6,
  DK: 1,
  DZ: 6,
  EC: 1,
  EE: 1,
  EG: 6,
  ES: 1,
  FI: 1,
  FJ: 1,
  FO: 1,
  FR: 1,
  GB: 1,
  GE: 1,
  GF: 1,
  GP: 1,
  GR: 1,
  HR: 1,
  HU: 1,
  IE: 1,
  IQ: 6,
  IR: 6,
  IS: 1,
  IT: 1,
  JO: 6,
  KG: 1,
  KW: 6,
  KZ: 1,
  LB: 1,
  LI: 1,
  LK: 1,
  LT: 1,
  LU: 1,
  LV: 1,
  LY: 6,
  MC: 1,
  MD: 1,
  ME: 1,
  MK: 1,
  MN: 1,
  MQ: 1,
  MV: 5,
  MY: 1,
  NL: 1,
  NO: 1,
  NZ: 1,
  OM: 6,
  PL: 1,
  QA: 6,
  RE: 1,
  RO: 1,
  RS: 1,
  RU: 1,
  SD: 6,
  SE: 1,
  SI: 1,
  SK: 1,
  SM: 1,
  SY: 6,
  TJ: 1,
  TM: 1,
  TR: 1,
  UA: 1,
  UY: 1,
  UZ: 1,
  VA: 1,
  VN: 1,
  XK: 1
};

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/queries.mjs
function $ad063034c8620db8$export$ea39ec197993aef0(a, b) {
  b = (0, $d07e34cce18680fd$export$b4a036af3fc0b032)(b, a.calendar);
  return a.era === b.era && a.year === b.year && a.month === b.month && a.day === b.day;
}
function $ad063034c8620db8$export$a18c89cbd24170ff(a, b) {
  b = (0, $d07e34cce18680fd$export$b4a036af3fc0b032)(b, a.calendar);
  a = $ad063034c8620db8$export$a5a3b454ada2268e(a);
  b = $ad063034c8620db8$export$a5a3b454ada2268e(b);
  return a.era === b.era && a.year === b.year && a.month === b.month;
}
function $ad063034c8620db8$export$5841f9eb9773f25f(a, b) {
  b = (0, $d07e34cce18680fd$export$b4a036af3fc0b032)(b, a.calendar);
  a = $ad063034c8620db8$export$f91e89d3d0406102(a);
  b = $ad063034c8620db8$export$f91e89d3d0406102(b);
  return a.era === b.era && a.year === b.year;
}
function $ad063034c8620db8$export$91b62ebf2ba703ee(a, b) {
  return $ad063034c8620db8$export$dbc69fd56b53d5e(a.calendar, b.calendar) && $ad063034c8620db8$export$ea39ec197993aef0(a, b);
}
function $ad063034c8620db8$export$5a8da0c44a3afdf2(a, b) {
  return $ad063034c8620db8$export$dbc69fd56b53d5e(a.calendar, b.calendar) && $ad063034c8620db8$export$a18c89cbd24170ff(a, b);
}
function $ad063034c8620db8$export$ea840f5a6dda8147(a, b) {
  return $ad063034c8620db8$export$dbc69fd56b53d5e(a.calendar, b.calendar) && $ad063034c8620db8$export$5841f9eb9773f25f(a, b);
}
function $ad063034c8620db8$export$dbc69fd56b53d5e(a, b) {
  return a.isEqual?.(b) ?? b.isEqual?.(a) ?? a.identifier === b.identifier;
}
var $ad063034c8620db8$var$DAY_MAP = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
};
function $ad063034c8620db8$export$2061056d06d7cdf7(date, locale, firstDayOfWeek) {
  let julian = date.calendar.toJulianDay(date);
  let weekStart = firstDayOfWeek ? $ad063034c8620db8$var$DAY_MAP[firstDayOfWeek] : $ad063034c8620db8$var$getWeekStart(locale);
  let dayOfWeek = Math.ceil(julian + 1 - weekStart) % 7;
  if (dayOfWeek < 0) dayOfWeek += 7;
  return dayOfWeek;
}
function $ad063034c8620db8$export$461939dd4422153(timeZone) {
  return (0, $d07e34cce18680fd$export$1b96692a1ba042ac)(Date.now(), timeZone);
}
function $ad063034c8620db8$export$d0bdf45af03a6ea3(timeZone) {
  return (0, $d07e34cce18680fd$export$93522d1a439f3617)($ad063034c8620db8$export$461939dd4422153(timeZone));
}
function $ad063034c8620db8$export$68781ddf31c0090f(a, b) {
  return a.calendar.toJulianDay(a) - b.calendar.toJulianDay(b);
}
function $ad063034c8620db8$export$c19a80a9721b80f6(a, b) {
  return $ad063034c8620db8$var$timeToMs(a) - $ad063034c8620db8$var$timeToMs(b);
}
function $ad063034c8620db8$var$timeToMs(a) {
  return a.hour * 36e5 + a.minute * 6e4 + a.second * 1e3 + a.millisecond;
}
var $ad063034c8620db8$var$localTimeZone = null;
var $ad063034c8620db8$var$localTimeZoneOverride = false;
function $ad063034c8620db8$export$aa8b41735afcabd2() {
  if ($ad063034c8620db8$var$localTimeZone == null) $ad063034c8620db8$var$localTimeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone;
  return $ad063034c8620db8$var$localTimeZone;
}
function $ad063034c8620db8$export$6ab69b273755230b() {
  return $ad063034c8620db8$var$localTimeZoneOverride;
}
function $ad063034c8620db8$export$a5a3b454ada2268e(date) {
  return date.subtract({
    days: date.day - 1
  });
}
function $ad063034c8620db8$export$a2258d9c4118825c(date) {
  return date.add({
    days: date.calendar.getDaysInMonth(date) - date.day
  });
}
function $ad063034c8620db8$export$f91e89d3d0406102(date) {
  return $ad063034c8620db8$export$a5a3b454ada2268e(date.subtract({
    months: date.month - 1
  }));
}
function $ad063034c8620db8$export$8b7aa55c66d5569e(date) {
  return $ad063034c8620db8$export$a2258d9c4118825c(date.add({
    months: date.calendar.getMonthsInYear(date) - date.month
  }));
}
function $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, firstDayOfWeek) {
  let dayOfWeek = $ad063034c8620db8$export$2061056d06d7cdf7(date, locale, firstDayOfWeek);
  return date.subtract({
    days: dayOfWeek
  });
}
var $ad063034c8620db8$var$cachedRegions = /* @__PURE__ */ new Map();
var $ad063034c8620db8$var$cachedWeekInfo = /* @__PURE__ */ new Map();
function $ad063034c8620db8$var$getRegion(locale) {
  if (Intl.Locale) {
    let region = $ad063034c8620db8$var$cachedRegions.get(locale);
    if (!region) {
      region = new Intl.Locale(locale).maximize().region;
      if (region) $ad063034c8620db8$var$cachedRegions.set(locale, region);
    }
    return region;
  }
  let part = locale.split("-")[1];
  return part === "u" ? void 0 : part;
}
function $ad063034c8620db8$var$getWeekStart(locale) {
  let weekInfo = $ad063034c8620db8$var$cachedWeekInfo.get(locale);
  if (!weekInfo) {
    if (Intl.Locale) {
      let localeInst = new Intl.Locale(locale);
      if ("getWeekInfo" in localeInst) {
        weekInfo = localeInst.getWeekInfo();
        if (weekInfo) {
          $ad063034c8620db8$var$cachedWeekInfo.set(locale, weekInfo);
          return weekInfo.firstDay;
        }
      }
    }
    let region = $ad063034c8620db8$var$getRegion(locale);
    if (locale.includes("-fw-")) {
      let day = locale.split("-fw-")[1].split("-")[0];
      if (day === "mon") weekInfo = {
        firstDay: 1
      };
      else if (day === "tue") weekInfo = {
        firstDay: 2
      };
      else if (day === "wed") weekInfo = {
        firstDay: 3
      };
      else if (day === "thu") weekInfo = {
        firstDay: 4
      };
      else if (day === "fri") weekInfo = {
        firstDay: 5
      };
      else if (day === "sat") weekInfo = {
        firstDay: 6
      };
      else weekInfo = {
        firstDay: 0
      };
    } else if (locale.includes("-ca-iso8601")) weekInfo = {
      firstDay: 1
    };
    else weekInfo = {
      firstDay: region ? (0, $d2ca8165c9aa885a$export$7a5acbd77d414bd9)[region] || 0 : 0
    };
    $ad063034c8620db8$var$cachedWeekInfo.set(locale, weekInfo);
  }
  return weekInfo.firstDay;
}
function $ad063034c8620db8$export$ccc1b2479e7dd654(date, locale, firstDayOfWeek) {
  let days = date.calendar.getDaysInMonth(date);
  return Math.ceil(($ad063034c8620db8$export$2061056d06d7cdf7($ad063034c8620db8$export$a5a3b454ada2268e(date), locale, firstDayOfWeek) + days) / 7);
}
function $ad063034c8620db8$export$5c333a116e949cdd(a, b) {
  if (a && b) return a.compare(b) <= 0 ? a : b;
  return a || b;
}
function $ad063034c8620db8$export$a75f2bff57811055(a, b) {
  if (a && b) return a.compare(b) >= 0 ? a : b;
  return a || b;
}
var $ad063034c8620db8$var$WEEKEND_DATA = {
  AF: [
    4,
    5
  ],
  AE: [
    5,
    6
  ],
  BH: [
    5,
    6
  ],
  DZ: [
    5,
    6
  ],
  EG: [
    5,
    6
  ],
  IL: [
    5,
    6
  ],
  IQ: [
    5,
    6
  ],
  IR: [
    5,
    5
  ],
  JO: [
    5,
    6
  ],
  KW: [
    5,
    6
  ],
  LY: [
    5,
    6
  ],
  OM: [
    5,
    6
  ],
  QA: [
    5,
    6
  ],
  SA: [
    5,
    6
  ],
  SD: [
    5,
    6
  ],
  SY: [
    5,
    6
  ],
  YE: [
    5,
    6
  ]
};
function $ad063034c8620db8$export$618d60ea299da42(date, locale) {
  let julian = date.calendar.toJulianDay(date);
  let dayOfWeek = Math.ceil(julian + 1) % 7;
  if (dayOfWeek < 0) dayOfWeek += 7;
  let region = $ad063034c8620db8$var$getRegion(locale);
  let [start, end] = $ad063034c8620db8$var$WEEKEND_DATA[region] || [
    6,
    0
  ];
  return dayOfWeek === start || dayOfWeek === end;
}

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/conversion.mjs
function $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) {
  date = $d07e34cce18680fd$export$b4a036af3fc0b032(date, new (0, $93635573935797de$export$80ee6245ec4f29ec)());
  let year = (0, $93635573935797de$export$c36e0ecb2d4fa69d)(date.era, date.year);
  return $d07e34cce18680fd$var$epochFromParts(year, date.month, date.day, date.hour, date.minute, date.second, date.millisecond);
}
function $d07e34cce18680fd$var$epochFromParts(year, month, day, hour, minute, second, millisecond) {
  let date = /* @__PURE__ */ new Date();
  date.setUTCHours(hour, minute, second, millisecond);
  date.setUTCFullYear(year, month - 1, day);
  return date.getTime();
}
function $d07e34cce18680fd$export$59c99f3515d3493f(ms, timeZone) {
  if (timeZone === "UTC") return 0;
  if (ms > 0 && timeZone === (0, $ad063034c8620db8$export$aa8b41735afcabd2)() && !(0, $ad063034c8620db8$export$6ab69b273755230b)()) return new Date(ms).getTimezoneOffset() * -6e4;
  let { year, month, day, hour, minute, second } = $d07e34cce18680fd$var$getTimeZoneParts(ms, timeZone);
  let utc = $d07e34cce18680fd$var$epochFromParts(year, month, day, hour, minute, second, 0);
  return utc - Math.floor(ms / 1e3) * 1e3;
}
var $d07e34cce18680fd$var$formattersByTimeZone = /* @__PURE__ */ new Map();
function $d07e34cce18680fd$var$getTimeZoneParts(ms, timeZone) {
  let formatter = $d07e34cce18680fd$var$formattersByTimeZone.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour12: false,
      era: "short",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    });
    $d07e34cce18680fd$var$formattersByTimeZone.set(timeZone, formatter);
  }
  let parts3 = formatter.formatToParts(new Date(ms));
  let namedParts = {};
  for (let part of parts3) if (part.type !== "literal") namedParts[part.type] = part.value;
  return {
    // Firefox returns B instead of BC... https://bugzilla.mozilla.org/show_bug.cgi?id=1752253
    year: namedParts.era === "BC" || namedParts.era === "B" ? -namedParts.year + 1 : +namedParts.year,
    month: +namedParts.month,
    day: +namedParts.day,
    hour: namedParts.hour === "24" ? 0 : +namedParts.hour,
    minute: +namedParts.minute,
    second: +namedParts.second
  };
}
var $d07e34cce18680fd$var$DAYMILLIS = 864e5;
function $d07e34cce18680fd$var$getValidWallTimes(date, timeZone, earlier, later) {
  let found = earlier === later ? [
    earlier
  ] : [
    earlier,
    later
  ];
  return found.filter((absolute) => $d07e34cce18680fd$var$isValidWallTime(date, timeZone, absolute));
}
function $d07e34cce18680fd$var$isValidWallTime(date, timeZone, absolute) {
  let parts3 = $d07e34cce18680fd$var$getTimeZoneParts(absolute, timeZone);
  return date.year === parts3.year && date.month === parts3.month && date.day === parts3.day && date.hour === parts3.hour && date.minute === parts3.minute && date.second === parts3.second;
}
function $d07e34cce18680fd$export$5107c82f94518f5c(date, timeZone, disambiguation = "compatible") {
  let dateTime = $d07e34cce18680fd$export$b21e0b124e224484(date);
  if (timeZone === "UTC") return $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime);
  if (timeZone === (0, $ad063034c8620db8$export$aa8b41735afcabd2)() && disambiguation === "compatible" && !(0, $ad063034c8620db8$export$6ab69b273755230b)()) {
    dateTime = $d07e34cce18680fd$export$b4a036af3fc0b032(dateTime, new (0, $93635573935797de$export$80ee6245ec4f29ec)());
    let date2 = /* @__PURE__ */ new Date();
    let year = (0, $93635573935797de$export$c36e0ecb2d4fa69d)(dateTime.era, dateTime.year);
    date2.setFullYear(year, dateTime.month - 1, dateTime.day);
    date2.setHours(dateTime.hour, dateTime.minute, dateTime.second, dateTime.millisecond);
    return date2.getTime();
  }
  let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime);
  let offsetBefore = $d07e34cce18680fd$export$59c99f3515d3493f(ms - $d07e34cce18680fd$var$DAYMILLIS, timeZone);
  let offsetAfter = $d07e34cce18680fd$export$59c99f3515d3493f(ms + $d07e34cce18680fd$var$DAYMILLIS, timeZone);
  let valid = $d07e34cce18680fd$var$getValidWallTimes(dateTime, timeZone, ms - offsetBefore, ms - offsetAfter);
  if (valid.length === 1) return valid[0];
  if (valid.length > 1) switch (disambiguation) {
    // 'compatible' means 'earlier' for "fall back" transitions
    case "compatible":
    case "earlier":
      return valid[0];
    case "later":
      return valid[valid.length - 1];
    case "reject":
      throw new RangeError("Multiple possible absolute times found");
  }
  switch (disambiguation) {
    case "earlier":
      return Math.min(ms - offsetBefore, ms - offsetAfter);
    // 'compatible' means 'later' for "spring forward" transitions
    case "compatible":
    case "later":
      return Math.max(ms - offsetBefore, ms - offsetAfter);
    case "reject":
      throw new RangeError("No such absolute time found");
  }
}
function $d07e34cce18680fd$export$e67a095c620b86fe(dateTime, timeZone, disambiguation = "compatible") {
  return new Date($d07e34cce18680fd$export$5107c82f94518f5c(dateTime, timeZone, disambiguation));
}
function $d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone) {
  let offset = $d07e34cce18680fd$export$59c99f3515d3493f(ms, timeZone);
  let date = new Date(ms + offset);
  let year = date.getUTCFullYear();
  let month = date.getUTCMonth() + 1;
  let day = date.getUTCDate();
  let hour = date.getUTCHours();
  let minute = date.getUTCMinutes();
  let second = date.getUTCSeconds();
  let millisecond = date.getUTCMilliseconds();
  return new (0, $2aaf608024c21ca1$export$d3b7288e7994edea)(year < 1 ? "BC" : "AD", year < 1 ? -year + 1 : year, month, day, timeZone, offset, hour, minute, second, millisecond);
}
function $d07e34cce18680fd$export$93522d1a439f3617(dateTime) {
  return new (0, $2aaf608024c21ca1$export$99faa760c7908e4f)(dateTime.calendar, dateTime.era, dateTime.year, dateTime.month, dateTime.day);
}
function $d07e34cce18680fd$export$b21e0b124e224484(date, time) {
  let hour = 0, minute = 0, second = 0, millisecond = 0;
  if ("timeZone" in date) ({ hour, minute, second, millisecond } = date);
  else if ("hour" in date && !time) return date;
  if (time) ({ hour, minute, second, millisecond } = time);
  return new (0, $2aaf608024c21ca1$export$ca871e8dbb80966f)(date.calendar, date.era, date.year, date.month, date.day, hour, minute, second, millisecond);
}
function $d07e34cce18680fd$export$b4a036af3fc0b032(date, calendar) {
  if ((0, $ad063034c8620db8$export$dbc69fd56b53d5e)(date.calendar, calendar)) return date;
  let calendarDate = calendar.fromJulianDay(date.calendar.toJulianDay(date));
  let copy = date.copy();
  copy.calendar = calendar;
  copy.era = calendarDate.era;
  copy.year = calendarDate.year;
  copy.month = calendarDate.month;
  copy.day = calendarDate.day;
  (0, $435a2ceaa8778ed8$export$c4e2ecac49351ef2)(copy);
  return copy;
}
function $d07e34cce18680fd$export$84c95a83c799e074(date, timeZone, disambiguation) {
  if (date instanceof (0, $2aaf608024c21ca1$export$d3b7288e7994edea)) {
    if (date.timeZone === timeZone) return date;
    return $d07e34cce18680fd$export$538b00033cc11c75(date, timeZone);
  }
  let ms = $d07e34cce18680fd$export$5107c82f94518f5c(date, timeZone, disambiguation);
  return $d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone);
}
function $d07e34cce18680fd$export$83aac07b4c37b25(date) {
  let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) - date.offset;
  return new Date(ms);
}
function $d07e34cce18680fd$export$538b00033cc11c75(date, timeZone) {
  let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) - date.offset;
  return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone), date.calendar);
}

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/manipulation.mjs
var $435a2ceaa8778ed8$var$ONE_HOUR = 36e5;
function $435a2ceaa8778ed8$export$e16d8520af44a096(date, duration) {
  let mutableDate = date.copy();
  let days = "hour" in mutableDate ? $435a2ceaa8778ed8$var$addTimeFields(mutableDate, duration) : 0;
  $435a2ceaa8778ed8$var$addYears(mutableDate, duration.years || 0);
  if (mutableDate.calendar.balanceYearMonth) mutableDate.calendar.balanceYearMonth(mutableDate, date);
  mutableDate.month += duration.months || 0;
  $435a2ceaa8778ed8$var$balanceYearMonth(mutableDate);
  $435a2ceaa8778ed8$var$constrainMonthDay(mutableDate);
  mutableDate.day += (duration.weeks || 0) * 7;
  mutableDate.day += duration.days || 0;
  mutableDate.day += days;
  $435a2ceaa8778ed8$var$balanceDay(mutableDate);
  if (mutableDate.calendar.balanceDate) mutableDate.calendar.balanceDate(mutableDate);
  if (mutableDate.year < 1) {
    mutableDate.year = 1;
    mutableDate.month = 1;
    mutableDate.day = 1;
  }
  let maxYear = mutableDate.calendar.getYearsInEra(mutableDate);
  if (mutableDate.year > maxYear) {
    let isInverseEra = mutableDate.calendar.isInverseEra?.(mutableDate);
    mutableDate.year = maxYear;
    mutableDate.month = isInverseEra ? 1 : mutableDate.calendar.getMonthsInYear(mutableDate);
    mutableDate.day = isInverseEra ? 1 : mutableDate.calendar.getDaysInMonth(mutableDate);
  }
  if (mutableDate.month < 1) {
    mutableDate.month = 1;
    mutableDate.day = 1;
  }
  let maxMonth = mutableDate.calendar.getMonthsInYear(mutableDate);
  if (mutableDate.month > maxMonth) {
    mutableDate.month = maxMonth;
    mutableDate.day = mutableDate.calendar.getDaysInMonth(mutableDate);
  }
  mutableDate.day = Math.max(1, Math.min(mutableDate.calendar.getDaysInMonth(mutableDate), mutableDate.day));
  return mutableDate;
}
function $435a2ceaa8778ed8$var$addYears(date, years) {
  if (date.calendar.isInverseEra?.(date)) years = -years;
  date.year += years;
}
function $435a2ceaa8778ed8$var$balanceYearMonth(date) {
  while (date.month < 1) {
    $435a2ceaa8778ed8$var$addYears(date, -1);
    date.month += date.calendar.getMonthsInYear(date);
  }
  let monthsInYear = 0;
  while (date.month > (monthsInYear = date.calendar.getMonthsInYear(date))) {
    date.month -= monthsInYear;
    $435a2ceaa8778ed8$var$addYears(date, 1);
  }
}
function $435a2ceaa8778ed8$var$balanceDay(date) {
  while (date.day < 1) {
    date.month--;
    $435a2ceaa8778ed8$var$balanceYearMonth(date);
    date.day += date.calendar.getDaysInMonth(date);
  }
  while (date.day > date.calendar.getDaysInMonth(date)) {
    date.day -= date.calendar.getDaysInMonth(date);
    date.month++;
    $435a2ceaa8778ed8$var$balanceYearMonth(date);
  }
}
function $435a2ceaa8778ed8$var$constrainMonthDay(date) {
  date.month = Math.max(1, Math.min(date.calendar.getMonthsInYear(date), date.month));
  date.day = Math.max(1, Math.min(date.calendar.getDaysInMonth(date), date.day));
}
function $435a2ceaa8778ed8$export$c4e2ecac49351ef2(date) {
  if (date.calendar.constrainDate) date.calendar.constrainDate(date);
  date.year = Math.max(1, Math.min(date.calendar.getYearsInEra(date), date.year));
  $435a2ceaa8778ed8$var$constrainMonthDay(date);
}
function $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration) {
  let inverseDuration = {};
  for (let key in duration) if (typeof duration[key] === "number") inverseDuration[key] = -duration[key];
  return inverseDuration;
}
function $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(date, duration) {
  return $435a2ceaa8778ed8$export$e16d8520af44a096(date, $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration));
}
function $435a2ceaa8778ed8$export$adaa4cf7ef1b65be(date, fields) {
  let mutableDate = date.copy();
  if (fields.era != null) mutableDate.era = fields.era;
  if (fields.year != null) mutableDate.year = fields.year;
  if (fields.month != null) mutableDate.month = fields.month;
  if (fields.day != null) mutableDate.day = fields.day;
  $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutableDate);
  return mutableDate;
}
function $435a2ceaa8778ed8$export$e5d5e1c1822b6e56(value, fields) {
  let mutableValue = value.copy();
  if (fields.hour != null) mutableValue.hour = fields.hour;
  if (fields.minute != null) mutableValue.minute = fields.minute;
  if (fields.second != null) mutableValue.second = fields.second;
  if (fields.millisecond != null) mutableValue.millisecond = fields.millisecond;
  $435a2ceaa8778ed8$export$7555de1e070510cb(mutableValue);
  return mutableValue;
}
function $435a2ceaa8778ed8$var$balanceTime(time) {
  time.second += Math.floor(time.millisecond / 1e3);
  time.millisecond = $435a2ceaa8778ed8$var$nonNegativeMod(time.millisecond, 1e3);
  time.minute += Math.floor(time.second / 60);
  time.second = $435a2ceaa8778ed8$var$nonNegativeMod(time.second, 60);
  time.hour += Math.floor(time.minute / 60);
  time.minute = $435a2ceaa8778ed8$var$nonNegativeMod(time.minute, 60);
  let days = Math.floor(time.hour / 24);
  time.hour = $435a2ceaa8778ed8$var$nonNegativeMod(time.hour, 24);
  return days;
}
function $435a2ceaa8778ed8$export$7555de1e070510cb(time) {
  time.millisecond = Math.max(0, Math.min(time.millisecond, 1e3));
  time.second = Math.max(0, Math.min(time.second, 59));
  time.minute = Math.max(0, Math.min(time.minute, 59));
  time.hour = Math.max(0, Math.min(time.hour, 23));
}
function $435a2ceaa8778ed8$var$nonNegativeMod(a, b) {
  let result = a % b;
  if (result < 0) result += b;
  return result;
}
function $435a2ceaa8778ed8$var$addTimeFields(time, duration) {
  time.hour += duration.hours || 0;
  time.minute += duration.minutes || 0;
  time.second += duration.seconds || 0;
  time.millisecond += duration.milliseconds || 0;
  return $435a2ceaa8778ed8$var$balanceTime(time);
}
function $435a2ceaa8778ed8$export$d52ced6badfb9a4c(value, field, amount, options) {
  let mutable = value.copy();
  switch (field) {
    case "era": {
      let eras = value.calendar.getEras();
      let eraIndex = eras.indexOf(value.era);
      if (eraIndex < 0) throw new Error("Invalid era: " + value.era);
      eraIndex = $435a2ceaa8778ed8$var$cycleValue(eraIndex, amount, 0, eras.length - 1, options?.round);
      mutable.era = eras[eraIndex];
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutable);
      break;
    }
    case "year":
      if (mutable.calendar.isInverseEra?.(mutable)) amount = -amount;
      mutable.year = $435a2ceaa8778ed8$var$cycleValue(value.year, amount, -Infinity, 9999, options?.round);
      if (mutable.year === -Infinity) mutable.year = 1;
      if (mutable.calendar.balanceYearMonth) mutable.calendar.balanceYearMonth(mutable, value);
      break;
    case "month":
      mutable.month = $435a2ceaa8778ed8$var$cycleValue(value.month, amount, 1, value.calendar.getMonthsInYear(value), options?.round);
      break;
    case "day":
      mutable.day = $435a2ceaa8778ed8$var$cycleValue(value.day, amount, 1, value.calendar.getDaysInMonth(value), options?.round);
      break;
    default:
      throw new Error("Unsupported field " + field);
  }
  if (value.calendar.balanceDate) value.calendar.balanceDate(mutable);
  $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutable);
  return mutable;
}
function $435a2ceaa8778ed8$export$dd02b3e0007dfe28(value, field, amount, options) {
  let mutable = value.copy();
  switch (field) {
    case "hour": {
      let hours = value.hour;
      let min = 0;
      let max = 23;
      if (options?.hourCycle === 12) {
        let isPM = hours >= 12;
        min = isPM ? 12 : 0;
        max = isPM ? 23 : 11;
      }
      mutable.hour = $435a2ceaa8778ed8$var$cycleValue(hours, amount, min, max, options?.round);
      break;
    }
    case "minute":
      mutable.minute = $435a2ceaa8778ed8$var$cycleValue(value.minute, amount, 0, 59, options?.round);
      break;
    case "second":
      mutable.second = $435a2ceaa8778ed8$var$cycleValue(value.second, amount, 0, 59, options?.round);
      break;
    case "millisecond":
      mutable.millisecond = $435a2ceaa8778ed8$var$cycleValue(value.millisecond, amount, 0, 999, options?.round);
      break;
    default:
      throw new Error("Unsupported field " + field);
  }
  return mutable;
}
function $435a2ceaa8778ed8$var$cycleValue(value, amount, min, max, round = false) {
  if (round) {
    value += Math.sign(amount);
    if (value < min) value = max;
    let div = Math.abs(amount);
    if (amount > 0) value = Math.ceil(value / div) * div;
    else value = Math.floor(value / div) * div;
    if (value > max) value = min;
  } else {
    value += amount;
    if (value < min) value = max - (min - value - 1);
    else if (value > max) value = min + (value - max - 1);
  }
  return value;
}
function $435a2ceaa8778ed8$export$96b1d28349274637(dateTime, duration) {
  let ms;
  if (duration.years != null && duration.years !== 0 || duration.months != null && duration.months !== 0 || duration.weeks != null && duration.weeks !== 0 || duration.days != null && duration.days !== 0) {
    let res2 = $435a2ceaa8778ed8$export$e16d8520af44a096((0, $d07e34cce18680fd$export$b21e0b124e224484)(dateTime), {
      years: duration.years,
      months: duration.months,
      weeks: duration.weeks,
      days: duration.days
    });
    ms = (0, $d07e34cce18680fd$export$5107c82f94518f5c)(res2, dateTime.timeZone);
  } else
    ms = (0, $d07e34cce18680fd$export$bd4fb2bc8bb06fb)(dateTime) - dateTime.offset;
  ms += duration.milliseconds || 0;
  ms += (duration.seconds || 0) * 1e3;
  ms += (duration.minutes || 0) * 6e4;
  ms += (duration.hours || 0) * 36e5;
  let res = (0, $d07e34cce18680fd$export$1b96692a1ba042ac)(ms, dateTime.timeZone);
  return (0, $d07e34cce18680fd$export$b4a036af3fc0b032)(res, dateTime.calendar);
}
function $435a2ceaa8778ed8$export$6814caac34ca03c7(dateTime, duration) {
  return $435a2ceaa8778ed8$export$96b1d28349274637(dateTime, $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration));
}
function $435a2ceaa8778ed8$export$9a297d111fc86b79(dateTime, field, amount, options) {
  switch (field) {
    case "hour": {
      let min = 0;
      let max = 23;
      if (options?.hourCycle === 12) {
        let isPM = dateTime.hour >= 12;
        min = isPM ? 12 : 0;
        max = isPM ? 23 : 11;
      }
      let plainDateTime = (0, $d07e34cce18680fd$export$b21e0b124e224484)(dateTime);
      let minDate = (0, $d07e34cce18680fd$export$b4a036af3fc0b032)($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(plainDateTime, {
        hour: min
      }), new (0, $93635573935797de$export$80ee6245ec4f29ec)());
      let minAbsolute = [
        (0, $d07e34cce18680fd$export$5107c82f94518f5c)(minDate, dateTime.timeZone, "earlier"),
        (0, $d07e34cce18680fd$export$5107c82f94518f5c)(minDate, dateTime.timeZone, "later")
      ].filter((ms2) => (0, $d07e34cce18680fd$export$1b96692a1ba042ac)(ms2, dateTime.timeZone).day === minDate.day)[0];
      let maxDate = (0, $d07e34cce18680fd$export$b4a036af3fc0b032)($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(plainDateTime, {
        hour: max
      }), new (0, $93635573935797de$export$80ee6245ec4f29ec)());
      let maxAbsolute = [
        (0, $d07e34cce18680fd$export$5107c82f94518f5c)(maxDate, dateTime.timeZone, "earlier"),
        (0, $d07e34cce18680fd$export$5107c82f94518f5c)(maxDate, dateTime.timeZone, "later")
      ].filter((ms2) => (0, $d07e34cce18680fd$export$1b96692a1ba042ac)(ms2, dateTime.timeZone).day === maxDate.day).pop();
      let ms = (0, $d07e34cce18680fd$export$bd4fb2bc8bb06fb)(dateTime) - dateTime.offset;
      let hours = Math.floor(ms / $435a2ceaa8778ed8$var$ONE_HOUR);
      let remainder = ms % $435a2ceaa8778ed8$var$ONE_HOUR;
      ms = $435a2ceaa8778ed8$var$cycleValue(hours, amount, Math.floor(minAbsolute / $435a2ceaa8778ed8$var$ONE_HOUR), Math.floor(maxAbsolute / $435a2ceaa8778ed8$var$ONE_HOUR), options?.round) * $435a2ceaa8778ed8$var$ONE_HOUR + remainder;
      return (0, $d07e34cce18680fd$export$b4a036af3fc0b032)((0, $d07e34cce18680fd$export$1b96692a1ba042ac)(ms, dateTime.timeZone), dateTime.calendar);
    }
    case "minute":
    case "second":
    case "millisecond":
      return $435a2ceaa8778ed8$export$dd02b3e0007dfe28(dateTime, field, amount, options);
    case "era":
    case "year":
    case "month":
    case "day": {
      let res = $435a2ceaa8778ed8$export$d52ced6badfb9a4c((0, $d07e34cce18680fd$export$b21e0b124e224484)(dateTime), field, amount, options);
      let ms = (0, $d07e34cce18680fd$export$5107c82f94518f5c)(res, dateTime.timeZone);
      return (0, $d07e34cce18680fd$export$b4a036af3fc0b032)((0, $d07e34cce18680fd$export$1b96692a1ba042ac)(ms, dateTime.timeZone), dateTime.calendar);
    }
    default:
      throw new Error("Unsupported field " + field);
  }
}
function $435a2ceaa8778ed8$export$31b5430eb18be4f8(dateTime, fields, disambiguation) {
  let plainDateTime = (0, $d07e34cce18680fd$export$b21e0b124e224484)(dateTime);
  let res = $435a2ceaa8778ed8$export$e5d5e1c1822b6e56($435a2ceaa8778ed8$export$adaa4cf7ef1b65be(plainDateTime, fields), fields);
  if (res.compare(plainDateTime) === 0) return dateTime;
  let ms = (0, $d07e34cce18680fd$export$5107c82f94518f5c)(res, dateTime.timeZone, disambiguation);
  return (0, $d07e34cce18680fd$export$b4a036af3fc0b032)((0, $d07e34cce18680fd$export$1b96692a1ba042ac)(ms, dateTime.timeZone), dateTime.calendar);
}

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/string.mjs
var $58246871e4652552$var$DATE_RE = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/;
var $58246871e4652552$var$ABSOLUTE_RE = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;
var $58246871e4652552$var$requiredDurationTimeGroups = [
  "hours",
  "minutes",
  "seconds"
];
var $58246871e4652552$var$requiredDurationGroups = [
  "years",
  "months",
  "weeks",
  "days",
  ...$58246871e4652552$var$requiredDurationTimeGroups
];
function $58246871e4652552$export$6b862160d295c8e(value) {
  let m = value.match($58246871e4652552$var$DATE_RE);
  if (!m) {
    if ($58246871e4652552$var$ABSOLUTE_RE.test(value)) throw new Error(`Invalid ISO 8601 date string: ${value}. Use parseAbsolute() instead.`);
    throw new Error("Invalid ISO 8601 date string: " + value);
  }
  let date = new (0, $2aaf608024c21ca1$export$99faa760c7908e4f)($58246871e4652552$var$parseNumber(m[1], 0, 9999), $58246871e4652552$var$parseNumber(m[2], 1, 12), 1);
  date.day = $58246871e4652552$var$parseNumber(m[3], 1, date.calendar.getDaysInMonth(date));
  return date;
}
function $58246871e4652552$var$parseNumber(value, min, max) {
  let val = Number(value);
  if (val < min || val > max) throw new RangeError(`Value out of range: ${min} <= ${val} <= ${max}`);
  return val;
}
function $58246871e4652552$export$f59dee82248f5ad4(time) {
  return `${String(time.hour).padStart(2, "0")}:${String(time.minute).padStart(2, "0")}:${String(time.second).padStart(2, "0")}${time.millisecond ? String(time.millisecond / 1e3).slice(1) : ""}`;
}
function $58246871e4652552$export$60dfd74aa96791bd(date) {
  let gregorianDate = (0, $d07e34cce18680fd$export$b4a036af3fc0b032)(date, new (0, $93635573935797de$export$80ee6245ec4f29ec)());
  let year;
  if (gregorianDate.era === "BC") year = gregorianDate.year === 1 ? "0000" : "-" + String(Math.abs(1 - gregorianDate.year)).padStart(6, "00");
  else year = String(gregorianDate.year).padStart(4, "0");
  return `${year}-${String(gregorianDate.month).padStart(2, "0")}-${String(gregorianDate.day).padStart(2, "0")}`;
}
function $58246871e4652552$export$4223de14708adc63(date) {
  return `${$58246871e4652552$export$60dfd74aa96791bd(date)}T${$58246871e4652552$export$f59dee82248f5ad4(date)}`;
}
function $58246871e4652552$var$offsetToString(offset) {
  let sign = Math.sign(offset) < 0 ? "-" : "+";
  offset = Math.abs(offset);
  let offsetHours = Math.floor(offset / 36e5);
  let offsetMinutes = Math.floor(offset % 36e5 / 6e4);
  let offsetSeconds = Math.floor(offset % 36e5 % 6e4 / 1e3);
  let stringOffset = `${sign}${String(offsetHours).padStart(2, "0")}:${String(offsetMinutes).padStart(2, "0")}`;
  if (offsetSeconds !== 0) stringOffset += `:${String(offsetSeconds).padStart(2, "0")}`;
  return stringOffset;
}
function $58246871e4652552$export$bf79f1ebf4b18792(date) {
  return `${$58246871e4652552$export$4223de14708adc63(date)}${$58246871e4652552$var$offsetToString(date.offset)}[${date.timeZone}]`;
}

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/CalendarDate.mjs
function $2aaf608024c21ca1$var$shiftArgs(args) {
  let calendar = typeof args[0] === "object" ? args.shift() : new (0, $93635573935797de$export$80ee6245ec4f29ec)();
  let era;
  if (typeof args[0] === "string") era = args.shift();
  else {
    let eras = calendar.getEras();
    era = eras[eras.length - 1];
  }
  let year = args.shift();
  let month = args.shift();
  let day = args.shift();
  return [
    calendar,
    era,
    year,
    month,
    day
  ];
}
var $2aaf608024c21ca1$export$99faa760c7908e4f = class _$2aaf608024c21ca1$export$99faa760c7908e4f {
  // This prevents TypeScript from allowing other types with the same fields to match.
  // i.e. a ZonedDateTime should not be be passable to a parameter that expects CalendarDate.
  // If that behavior is desired, use the AnyCalendarDate interface instead.
  // @ts-ignore
  #type;
  constructor(...args) {
    let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
    this.calendar = calendar;
    this.era = era;
    this.year = year;
    this.month = month;
    this.day = day;
    (0, $435a2ceaa8778ed8$export$c4e2ecac49351ef2)(this);
  }
  /** Returns a copy of this date. */
  copy() {
    if (this.era) return new _$2aaf608024c21ca1$export$99faa760c7908e4f(this.calendar, this.era, this.year, this.month, this.day);
    else return new _$2aaf608024c21ca1$export$99faa760c7908e4f(this.calendar, this.year, this.month, this.day);
  }
  /** Returns a new `CalendarDate` with the given duration added to it. */
  add(duration) {
    return (0, $435a2ceaa8778ed8$export$e16d8520af44a096)(this, duration);
  }
  /** Returns a new `CalendarDate` with the given duration subtracted from it. */
  subtract(duration) {
    return (0, $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3)(this, duration);
  }
  /** Returns a new `CalendarDate` with the given fields set to the provided values. Other fields will be constrained accordingly. */
  set(fields) {
    return (0, $435a2ceaa8778ed8$export$adaa4cf7ef1b65be)(this, fields);
  }
  /**
  * Returns a new `CalendarDate` with the given field adjusted by a specified amount.
  * When the resulting value reaches the limits of the field, it wraps around.
  */
  cycle(field, amount, options) {
    return (0, $435a2ceaa8778ed8$export$d52ced6badfb9a4c)(this, field, amount, options);
  }
  /** Converts the date to a native JavaScript Date object, with the time set to midnight in the given time zone. */
  toDate(timeZone) {
    return (0, $d07e34cce18680fd$export$e67a095c620b86fe)(this, timeZone);
  }
  /** Converts the date to an ISO 8601 formatted string. */
  toString() {
    return (0, $58246871e4652552$export$60dfd74aa96791bd)(this);
  }
  /** Compares this date with another. A negative result indicates that this date is before the given one, and a positive date indicates that it is after. */
  compare(b) {
    return (0, $ad063034c8620db8$export$68781ddf31c0090f)(this, b);
  }
};
var $2aaf608024c21ca1$export$ca871e8dbb80966f = class _$2aaf608024c21ca1$export$ca871e8dbb80966f {
  // This prevents TypeScript from allowing other types with the same fields to match.
  // @ts-ignore
  #type;
  constructor(...args) {
    let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
    this.calendar = calendar;
    this.era = era;
    this.year = year;
    this.month = month;
    this.day = day;
    this.hour = args.shift() || 0;
    this.minute = args.shift() || 0;
    this.second = args.shift() || 0;
    this.millisecond = args.shift() || 0;
    (0, $435a2ceaa8778ed8$export$c4e2ecac49351ef2)(this);
  }
  /** Returns a copy of this date. */
  copy() {
    if (this.era) return new _$2aaf608024c21ca1$export$ca871e8dbb80966f(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
    else return new _$2aaf608024c21ca1$export$ca871e8dbb80966f(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
  }
  /** Returns a new `CalendarDateTime` with the given duration added to it. */
  add(duration) {
    return (0, $435a2ceaa8778ed8$export$e16d8520af44a096)(this, duration);
  }
  /** Returns a new `CalendarDateTime` with the given duration subtracted from it. */
  subtract(duration) {
    return (0, $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3)(this, duration);
  }
  /** Returns a new `CalendarDateTime` with the given fields set to the provided values. Other fields will be constrained accordingly. */
  set(fields) {
    return (0, $435a2ceaa8778ed8$export$adaa4cf7ef1b65be)((0, $435a2ceaa8778ed8$export$e5d5e1c1822b6e56)(this, fields), fields);
  }
  /**
  * Returns a new `CalendarDateTime` with the given field adjusted by a specified amount.
  * When the resulting value reaches the limits of the field, it wraps around.
  */
  cycle(field, amount, options) {
    switch (field) {
      case "era":
      case "year":
      case "month":
      case "day":
        return (0, $435a2ceaa8778ed8$export$d52ced6badfb9a4c)(this, field, amount, options);
      default:
        return (0, $435a2ceaa8778ed8$export$dd02b3e0007dfe28)(this, field, amount, options);
    }
  }
  /** Converts the date to a native JavaScript Date object in the given time zone. */
  toDate(timeZone, disambiguation) {
    return (0, $d07e34cce18680fd$export$e67a095c620b86fe)(this, timeZone, disambiguation);
  }
  /** Converts the date to an ISO 8601 formatted string. */
  toString() {
    return (0, $58246871e4652552$export$4223de14708adc63)(this);
  }
  /** Compares this date with another. A negative result indicates that this date is before the given one, and a positive date indicates that it is after. */
  compare(b) {
    let res = (0, $ad063034c8620db8$export$68781ddf31c0090f)(this, b);
    if (res === 0) return (0, $ad063034c8620db8$export$c19a80a9721b80f6)(this, (0, $d07e34cce18680fd$export$b21e0b124e224484)(b));
    return res;
  }
};
var $2aaf608024c21ca1$export$d3b7288e7994edea = class _$2aaf608024c21ca1$export$d3b7288e7994edea {
  // This prevents TypeScript from allowing other types with the same fields to match.
  // @ts-ignore
  #type;
  constructor(...args) {
    let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
    let timeZone = args.shift();
    let offset = args.shift();
    this.calendar = calendar;
    this.era = era;
    this.year = year;
    this.month = month;
    this.day = day;
    this.timeZone = timeZone;
    this.offset = offset;
    this.hour = args.shift() || 0;
    this.minute = args.shift() || 0;
    this.second = args.shift() || 0;
    this.millisecond = args.shift() || 0;
    (0, $435a2ceaa8778ed8$export$c4e2ecac49351ef2)(this);
  }
  /** Returns a copy of this date. */
  copy() {
    if (this.era) return new _$2aaf608024c21ca1$export$d3b7288e7994edea(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
    else return new _$2aaf608024c21ca1$export$d3b7288e7994edea(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
  }
  /** Returns a new `ZonedDateTime` with the given duration added to it. */
  add(duration) {
    return (0, $435a2ceaa8778ed8$export$96b1d28349274637)(this, duration);
  }
  /** Returns a new `ZonedDateTime` with the given duration subtracted from it. */
  subtract(duration) {
    return (0, $435a2ceaa8778ed8$export$6814caac34ca03c7)(this, duration);
  }
  /** Returns a new `ZonedDateTime` with the given fields set to the provided values. Other fields will be constrained accordingly. */
  set(fields, disambiguation) {
    return (0, $435a2ceaa8778ed8$export$31b5430eb18be4f8)(this, fields, disambiguation);
  }
  /**
  * Returns a new `ZonedDateTime` with the given field adjusted by a specified amount.
  * When the resulting value reaches the limits of the field, it wraps around.
  */
  cycle(field, amount, options) {
    return (0, $435a2ceaa8778ed8$export$9a297d111fc86b79)(this, field, amount, options);
  }
  /** Converts the date to a native JavaScript Date object. */
  toDate() {
    return (0, $d07e34cce18680fd$export$83aac07b4c37b25)(this);
  }
  /** Converts the date to an ISO 8601 formatted string, including the UTC offset and time zone identifier. */
  toString() {
    return (0, $58246871e4652552$export$bf79f1ebf4b18792)(this);
  }
  /** Converts the date to an ISO 8601 formatted string in UTC. */
  toAbsoluteString() {
    return this.toDate().toISOString();
  }
  /** Compares this date with another. A negative result indicates that this date is before the given one, and a positive date indicates that it is after. */
  compare(b) {
    return this.toDate().getTime() - (0, $d07e34cce18680fd$export$84c95a83c799e074)(b, this.timeZone).toDate().getTime();
  }
};

// ../node_modules/.pnpm/@internationalized+date@3.12.1/node_modules/@internationalized/date/dist/private/DateFormatter.mjs
var $12a3c853105e5a70$var$formatterCache = /* @__PURE__ */ new Map();
var $12a3c853105e5a70$export$ad991b66133851cf = class {
  constructor(locale, options = {}) {
    this.formatter = $12a3c853105e5a70$var$getCachedDateFormatter(locale, options);
    this.options = options;
  }
  /** Formats a date as a string according to the locale and format options passed to the constructor. */
  format(value) {
    return this.formatter.format(value);
  }
  /** Formats a date to an array of parts such as separators, numbers, punctuation, and more. */
  formatToParts(value) {
    return this.formatter.formatToParts(value);
  }
  /** Formats a date range as a string. */
  formatRange(start, end) {
    if (typeof this.formatter.formatRange === "function")
      return this.formatter.formatRange(start, end);
    if (end < start) throw new RangeError("End date must be >= start date");
    return `${this.formatter.format(start)} \u2013 ${this.formatter.format(end)}`;
  }
  /** Formats a date range as an array of parts. */
  formatRangeToParts(start, end) {
    if (typeof this.formatter.formatRangeToParts === "function")
      return this.formatter.formatRangeToParts(start, end);
    if (end < start) throw new RangeError("End date must be >= start date");
    let startParts = this.formatter.formatToParts(start);
    let endParts = this.formatter.formatToParts(end);
    return [
      ...startParts.map((p) => ({
        ...p,
        source: "startRange"
      })),
      {
        type: "literal",
        value: " \u2013 ",
        source: "shared"
      },
      ...endParts.map((p) => ({
        ...p,
        source: "endRange"
      }))
    ];
  }
  /** Returns the resolved formatting options based on the values passed to the constructor. */
  resolvedOptions() {
    let resolvedOptions = this.formatter.resolvedOptions();
    if ($12a3c853105e5a70$var$hasBuggyResolvedHourCycle()) {
      if (!this.resolvedHourCycle) this.resolvedHourCycle = $12a3c853105e5a70$var$getResolvedHourCycle(resolvedOptions.locale, this.options);
      resolvedOptions.hourCycle = this.resolvedHourCycle;
      resolvedOptions.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12";
    }
    if (resolvedOptions.calendar === "ethiopic-amete-alem") resolvedOptions.calendar = "ethioaa";
    return resolvedOptions;
  }
};
var $12a3c853105e5a70$var$hour12Preferences = {
  true: {
    // Only Japanese uses the h11 style for 12 hour time. All others use h12.
    ja: "h11"
  },
  false: {}
};
function $12a3c853105e5a70$var$getCachedDateFormatter(locale, options = {}) {
  if (typeof options.hour12 === "boolean" && $12a3c853105e5a70$var$hasBuggyHour12Behavior()) {
    options = {
      ...options
    };
    let pref = $12a3c853105e5a70$var$hour12Preferences[String(options.hour12)][locale.split("-")[0]];
    let defaultHourCycle = options.hour12 ? "h12" : "h23";
    options.hourCycle = pref ?? defaultHourCycle;
    delete options.hour12;
  }
  let cacheKey = locale + (options ? Object.entries(options).sort((a, b) => a[0] < b[0] ? -1 : 1).join() : "");
  if ($12a3c853105e5a70$var$formatterCache.has(cacheKey)) return $12a3c853105e5a70$var$formatterCache.get(cacheKey);
  let numberFormatter = new Intl.DateTimeFormat(locale, options);
  $12a3c853105e5a70$var$formatterCache.set(cacheKey, numberFormatter);
  return numberFormatter;
}
var $12a3c853105e5a70$var$_hasBuggyHour12Behavior = null;
function $12a3c853105e5a70$var$hasBuggyHour12Behavior() {
  if ($12a3c853105e5a70$var$_hasBuggyHour12Behavior == null) $12a3c853105e5a70$var$_hasBuggyHour12Behavior = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: false
  }).format(new Date(2020, 2, 3, 0)) === "24";
  return $12a3c853105e5a70$var$_hasBuggyHour12Behavior;
}
var $12a3c853105e5a70$var$_hasBuggyResolvedHourCycle = null;
function $12a3c853105e5a70$var$hasBuggyResolvedHourCycle() {
  if ($12a3c853105e5a70$var$_hasBuggyResolvedHourCycle == null) $12a3c853105e5a70$var$_hasBuggyResolvedHourCycle = new Intl.DateTimeFormat("fr", {
    hour: "numeric",
    hour12: false
  }).resolvedOptions().hourCycle === "h12";
  return $12a3c853105e5a70$var$_hasBuggyResolvedHourCycle;
}
function $12a3c853105e5a70$var$getResolvedHourCycle(locale, options) {
  if (!options.timeStyle && !options.hour) return void 0;
  locale = locale.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, "");
  locale += (locale.includes("-u-") ? "" : "-u") + "-nu-latn";
  let formatter = $12a3c853105e5a70$var$getCachedDateFormatter(locale, {
    ...options,
    timeZone: void 0
    // use local timezone
  });
  let min = parseInt(formatter.formatToParts(new Date(2020, 2, 3, 0)).find((p) => p.type === "hour").value, 10);
  let max = parseInt(formatter.formatToParts(new Date(2020, 2, 3, 23)).find((p) => p.type === "hour").value, 10);
  if (min === 0 && max === 23) return "h23";
  if (min === 24 && max === 23) return "h24";
  if (min === 0 && max === 11) return "h11";
  if (min === 12 && max === 11) return "h12";
  throw new Error("Unexpected hour cycle result");
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/constrain.mjs
function withCalendarDate(date, next) {
  return date.set({
    year: next.year,
    month: next.month,
    day: next.day
  });
}
function alignCenter(date, duration, locale, min, max) {
  const halfDuration = {};
  for (let prop in duration) {
    const key = prop;
    const value = duration[key];
    if (value == null) continue;
    halfDuration[key] = Math.floor(value / 2);
    if (halfDuration[key] > 0 && value % 2 === 0) halfDuration[key]--;
  }
  return constrainStart(date, alignStart(date, duration, locale).subtract(halfDuration), duration, locale, min, max);
}
function alignStart(date, duration, locale, min, max) {
  let aligned = date;
  if (duration.years) aligned = $ad063034c8620db8$export$f91e89d3d0406102(date);
  else if (duration.months) aligned = $ad063034c8620db8$export$a5a3b454ada2268e(date);
  else if (duration.weeks) aligned = $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale);
  return constrainStart(date, aligned, duration, locale, min, max);
}
function alignEnd(date, duration, locale, min, max) {
  let d = { ...duration };
  if (d.days) d.days--;
  else if (d.weeks) d.weeks--;
  else if (d.months) d.months--;
  else if (d.years) d.years--;
  return constrainStart(date, alignStart(date, duration, locale).subtract(d), duration, locale, min, max);
}
function constrainStart(date, aligned, duration, locale, min, max) {
  let result = aligned;
  if (min && date.compare(min) >= 0) {
    const lower = alignStart($d07e34cce18680fd$export$93522d1a439f3617(min), duration, locale);
    if ($d07e34cce18680fd$export$93522d1a439f3617(result).compare(lower) < 0) result = withCalendarDate(result, lower);
  }
  if (max && date.compare(max) <= 0) {
    const upper = alignEnd($d07e34cce18680fd$export$93522d1a439f3617(max), duration, locale);
    if ($d07e34cce18680fd$export$93522d1a439f3617(result).compare(upper) > 0) result = withCalendarDate(result, upper);
  }
  return result;
}
function constrainValue(date, minValue, maxValue) {
  const dateOnly = $d07e34cce18680fd$export$93522d1a439f3617(date);
  const minOnly = minValue ? $d07e34cce18680fd$export$93522d1a439f3617(minValue) : void 0;
  const maxOnly = maxValue ? $d07e34cce18680fd$export$93522d1a439f3617(maxValue) : void 0;
  let constrainedDateOnly = dateOnly;
  if (minOnly) constrainedDateOnly = $ad063034c8620db8$export$a75f2bff57811055(constrainedDateOnly, minOnly);
  if (maxOnly) constrainedDateOnly = $ad063034c8620db8$export$5c333a116e949cdd(constrainedDateOnly, maxOnly);
  if (constrainedDateOnly.compare(dateOnly) === 0) return date;
  return withCalendarDate(date, constrainedDateOnly);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/align.mjs
function alignDate(date, alignment, duration, locale, min, max) {
  switch (alignment) {
    case "start":
      return alignStart(date, duration, locale, min, max);
    case "end":
      return alignEnd(date, duration, locale, min, max);
    default:
      return alignCenter(date, duration, locale, min, max);
  }
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/assertion.mjs
function isDateEqual(dateA, dateB) {
  if (dateA == null || dateB == null) return dateA === dateB;
  if (!("hour" in dateA) && !("hour" in dateB)) return $ad063034c8620db8$export$ea39ec197993aef0(dateA, dateB);
  return $d07e34cce18680fd$export$b21e0b124e224484(dateA).compare($d07e34cce18680fd$export$b21e0b124e224484(dateB)) === 0;
}
function matchesDate(date, matchers, locale) {
  if (!matchers) return false;
  return (Array.isArray(matchers) ? matchers : [matchers]).some((matcher) => matchesOne(date, matcher, locale));
}
function matchesOne(date, matcher, locale) {
  if (typeof matcher === "function") return matcher(date, locale);
  const day = $d07e34cce18680fd$export$93522d1a439f3617(date);
  if ("weekday" in matcher) return matcher.weekday.includes($ad063034c8620db8$export$2061056d06d7cdf7(day, "en-US"));
  if ("start" in matcher) return day.compare($d07e34cce18680fd$export$93522d1a439f3617(matcher.start)) >= 0 && day.compare($d07e34cce18680fd$export$93522d1a439f3617(matcher.end)) <= 0;
  return $ad063034c8620db8$export$ea39ec197993aef0(day, matcher);
}
function isDateUnavailable(date, unavailable, locale, minValue, maxValue) {
  if (!date) return false;
  if (matchesDate(date, unavailable, locale)) return true;
  return isDateOutsideRange(date, minValue, maxValue);
}
function isDateOutsideRange(date, startDate, endDate) {
  return startDate != null && date.compare(startDate) < 0 || endDate != null && date.compare(endDate) > 0;
}
function isPreviousRangeInvalid(startDate, minValue, maxValue) {
  const prevDate = startDate.subtract({ days: 1 });
  return $ad063034c8620db8$export$ea39ec197993aef0(prevDate, startDate) || isDateOutsideRange(prevDate, minValue, maxValue);
}
function isNextRangeInvalid(endDate, minValue, maxValue) {
  const nextDate = endDate.add({ days: 1 });
  return $ad063034c8620db8$export$ea39ec197993aef0(nextDate, endDate) || isDateOutsideRange(nextDate, minValue, maxValue);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/duration.mjs
function getUnitDuration(duration) {
  let clone = { ...duration };
  for (let key in clone) clone[key] = 1;
  return clone;
}
function getEndDate(startDate, duration) {
  let clone = { ...duration };
  if (clone.days) clone.days--;
  else clone.days = -1;
  return startDate.add(clone);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/get-era-format.mjs
function getEraFormat(date) {
  if (!date) return void 0;
  const id = date.calendar.identifier;
  if (id === "gregory" || id === "iso8601") return date.era === "BC" ? "short" : void 0;
  return "short";
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/formatter.mjs
function getDayFormatter(locale, timeZone, referenceDate) {
  const date = referenceDate ?? $d07e34cce18680fd$export$b21e0b124e224484($ad063034c8620db8$export$d0bdf45af03a6ea3(timeZone));
  return new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    weekday: "long",
    month: "long",
    year: "numeric",
    day: "numeric",
    era: getEraFormat(date),
    calendar: date.calendar.identifier,
    timeZone
  });
}
function getMonthFormatter(locale, timeZone, referenceDate) {
  const date = referenceDate ?? $ad063034c8620db8$export$d0bdf45af03a6ea3(timeZone);
  return new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    month: "long",
    year: "numeric",
    era: getEraFormat(date),
    calendar: date.calendar.identifier,
    timeZone
  });
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/format.mjs
function formatRange(startDate, endDate, formatter, toString, timeZone) {
  let parts3 = formatter.formatRangeToParts(startDate.toDate(timeZone), endDate.toDate(timeZone));
  let separatorIndex = -1;
  for (let i = 0; i < parts3.length; i++) {
    let part = parts3[i];
    if (part.source === "shared" && part.type === "literal") separatorIndex = i;
    else if (part.source === "endRange") break;
  }
  let start = "";
  let end = "";
  for (let i = 0; i < parts3.length; i++) if (i < separatorIndex) start += parts3[i].value;
  else if (i > separatorIndex) end += parts3[i].value;
  return toString(start, end);
}
function formatSelectedDate(startDate, endDate, locale, timeZone) {
  if (!startDate) return "";
  let start = startDate;
  let end = endDate ?? startDate;
  let formatter = getDayFormatter(locale, timeZone);
  if ($ad063034c8620db8$export$ea39ec197993aef0(start, end)) return formatter.format(start.toDate(timeZone));
  return formatRange(start, end, formatter, (start2, end2) => `${start2} \u2013 ${end2}`, timeZone);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/date-month.mjs
var daysOfTheWeek = [
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat"
];
function normalizeFirstDayOfWeek(firstDayOfWeek) {
  return firstDayOfWeek != null ? daysOfTheWeek[firstDayOfWeek] : void 0;
}
function getStartOfWeek(date, locale, firstDayOfWeek) {
  const firstDay = normalizeFirstDayOfWeek(firstDayOfWeek);
  return $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, firstDay);
}
function getDaysInWeek(weekIndex, from, locale, firstDayOfWeek) {
  const weekDate = from.add({ weeks: weekIndex });
  const dates = [];
  let date = getStartOfWeek(weekDate, locale, firstDayOfWeek);
  while (dates.length < 7) {
    dates.push(date);
    let nextDate = date.add({ days: 1 });
    if ($ad063034c8620db8$export$ea39ec197993aef0(date, nextDate)) break;
    date = nextDate;
  }
  return dates;
}
function getMonthDays(from, locale, numOfWeeks, firstDayOfWeek) {
  const firstDay = normalizeFirstDayOfWeek(firstDayOfWeek);
  const monthWeeks = numOfWeeks ?? $ad063034c8620db8$export$ccc1b2479e7dd654(from, locale, firstDay);
  return [...new Array(monthWeeks).keys()].map((week) => getDaysInWeek(week, from, locale, firstDayOfWeek));
}
function getWeekdayFormats(locale, timeZone) {
  const longFormat = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    weekday: "long",
    timeZone
  });
  const shortFormat = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    weekday: "short",
    timeZone
  });
  const narrowFormat = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    weekday: "narrow",
    timeZone
  });
  return (value) => {
    const date = value instanceof Date ? value : value.toDate(timeZone);
    return {
      value,
      short: shortFormat.format(date),
      long: longFormat.format(date),
      narrow: narrowFormat.format(date)
    };
  };
}
function getWeekDays(date, startOfWeekProp, timeZone, locale) {
  const firstDayOfWeek = getStartOfWeek(date, locale, startOfWeekProp);
  const weeks = [...new Array(7).keys()];
  const format = getWeekdayFormats(locale, timeZone);
  return weeks.map((index) => format(firstDayOfWeek.add({ days: index })));
}
function getMonthNames(locale, format = "long", referenceDate) {
  if (!referenceDate || referenceDate.calendar.identifier === "gregory" || referenceDate.calendar.identifier === "iso8601") {
    const date2 = new Date(2021, 0, 1);
    const monthNames2 = [];
    for (let i = 0; i < 12; i++) {
      monthNames2.push(date2.toLocaleString(locale, { month: format }));
      date2.setMonth(date2.getMonth() + 1);
    }
    return monthNames2;
  }
  const date = $d07e34cce18680fd$export$93522d1a439f3617(referenceDate);
  const monthCount = date.calendar.getMonthsInYear(date);
  const formatter = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    month: format,
    calendar: date.calendar.identifier,
    timeZone: "UTC"
  });
  const monthNames = [];
  for (let month = 1; month <= monthCount; month++) {
    const d = date.set({ month });
    monthNames.push(formatter.format(d.toDate("UTC")));
  }
  return monthNames;
}
function getWeekOfYear(date, locale) {
  const mondayOfWeek = $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, "mon");
  const jan4 = mondayOfWeek.add({ days: 3 }).set({
    month: 1,
    day: 4
  });
  const week1Monday = $ad063034c8620db8$export$42c81a444fbfb5d4(jan4, locale, "mon");
  const julianMonday = mondayOfWeek.calendar.toJulianDay(mondayOfWeek);
  const julianWeek1 = week1Monday.calendar.toJulianDay(week1Monday);
  return 1 + Math.floor((julianMonday - julianWeek1) / 7);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/date-year.mjs
function getYearsRange(range) {
  const years = [];
  for (let year = range.from; year <= range.to; year += 1) years.push(year);
  return years;
}
var DEFAULT_MIN_YEAR = 1900;
var DEFAULT_MAX_YEAR = 2099;
function getDefaultYearRange(referenceDate, min, max) {
  const calendar = referenceDate.calendar;
  return {
    from: min?.year ?? $d07e34cce18680fd$export$b4a036af3fc0b032(new $2aaf608024c21ca1$export$99faa760c7908e4f(DEFAULT_MIN_YEAR, 1, 1), calendar).year,
    to: max?.year ?? $d07e34cce18680fd$export$b4a036af3fc0b032(new $2aaf608024c21ca1$export$99faa760c7908e4f(DEFAULT_MAX_YEAR, 12, 31), calendar).year
  };
}
var FUTURE_YEAR_COERCION = 10;
function normalizeYear(year) {
  if (!year) return;
  if (year.length === 3) return year.padEnd(4, "0");
  if (year.length === 2) {
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    const fullYear = Math.floor(currentYear / 100) * 100 + parseInt(year.slice(-2), 10);
    return fullYear > currentYear + FUTURE_YEAR_COERCION ? (fullYear - 100).toString() : fullYear.toString();
  }
  return year;
}
function getDecadeRange(year) {
  const computedYear = year - year % 10;
  const years = [];
  for (let i = 0; i < 10; i += 1) {
    const value = computedYear + i;
    years.push(value);
  }
  return years;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/mutation.mjs
function getTodayDate(timeZone, calendar) {
  const tod = $ad063034c8620db8$export$d0bdf45af03a6ea3(timeZone ?? $ad063034c8620db8$export$aa8b41735afcabd2());
  if (calendar) return $d07e34cce18680fd$export$b4a036af3fc0b032(tod, calendar);
  return tod;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/pagination.mjs
function getAdjustedDateFn(visibleDuration, locale, minValue, maxValue) {
  return function getDate(options) {
    const { startDate, focusedDate } = options;
    const endDate = getEndDate(startDate, visibleDuration);
    if (isDateOutsideRange(focusedDate, minValue, maxValue)) return {
      startDate,
      focusedDate: constrainValue(focusedDate, minValue, maxValue),
      endDate
    };
    if (focusedDate.compare(startDate) < 0) return {
      startDate: alignEnd(focusedDate, visibleDuration, locale, minValue, maxValue),
      focusedDate: constrainValue(focusedDate, minValue, maxValue),
      endDate
    };
    if (focusedDate.compare(endDate) > 0) return {
      startDate: alignStart(focusedDate, visibleDuration, locale, minValue, maxValue),
      endDate,
      focusedDate: constrainValue(focusedDate, minValue, maxValue)
    };
    return {
      startDate,
      endDate,
      focusedDate: constrainValue(focusedDate, minValue, maxValue)
    };
  };
}
function getNextPage(focusedDate, startDate, visibleDuration, locale, minValue, maxValue) {
  const adjust = getAdjustedDateFn(visibleDuration, locale, minValue, maxValue);
  const start = startDate.add(visibleDuration);
  return adjust({
    focusedDate: focusedDate.add(visibleDuration),
    startDate: alignStart(constrainStart(focusedDate, start, visibleDuration, locale, minValue, maxValue), visibleDuration, locale)
  });
}
function getPreviousPage(focusedDate, startDate, visibleDuration, locale, minValue, maxValue) {
  const adjust = getAdjustedDateFn(visibleDuration, locale, minValue, maxValue);
  let start = startDate.subtract(visibleDuration);
  return adjust({
    focusedDate: focusedDate.subtract(visibleDuration),
    startDate: alignStart(constrainStart(focusedDate, start, visibleDuration, locale, minValue, maxValue), visibleDuration, locale)
  });
}
function getNextSection(focusedDate, startDate, larger, visibleDuration, locale, minValue, maxValue) {
  const adjust = getAdjustedDateFn(visibleDuration, locale, minValue, maxValue);
  if (!larger && !visibleDuration.days) return adjust({
    focusedDate: focusedDate.add(getUnitDuration(visibleDuration)),
    startDate
  });
  if (visibleDuration.days) return getNextPage(focusedDate, startDate, visibleDuration, locale, minValue, maxValue);
  if (visibleDuration.weeks) return adjust({
    focusedDate: focusedDate.add({ months: 1 }),
    startDate
  });
  if (visibleDuration.months || visibleDuration.years) return adjust({
    focusedDate: focusedDate.add({ years: 1 }),
    startDate
  });
}
function getPreviousSection(focusedDate, startDate, larger, visibleDuration, locale, minValue, maxValue) {
  const adjust = getAdjustedDateFn(visibleDuration, locale, minValue, maxValue);
  if (!larger && !visibleDuration.days) return adjust({
    focusedDate: focusedDate.subtract(getUnitDuration(visibleDuration)),
    startDate
  });
  if (visibleDuration.days) return getPreviousPage(focusedDate, startDate, visibleDuration, locale, minValue, maxValue);
  if (visibleDuration.weeks) return adjust({
    focusedDate: focusedDate.subtract({ months: 1 }),
    startDate
  });
  if (visibleDuration.months || visibleDuration.years) return adjust({
    focusedDate: focusedDate.subtract({ years: 1 }),
    startDate
  });
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/locale.mjs
var digitsCache = /* @__PURE__ */ new Map();
function getLocaleDigits(locale) {
  let digits = digitsCache.get(locale);
  if (digits != null) return digits;
  digits = "0123456789" + new Intl.NumberFormat(locale, { useGrouping: false }).format(1234567890);
  digitsCache.set(locale, digits);
  return digits;
}
var isDigit = (char, locale) => {
  return locale ? getLocaleDigits(locale).includes(char) : /\d/.test(char);
};
var isValidCharacter = (char, separator, locale) => {
  if (!char) return true;
  if (char.length !== 1) return true;
  return isDigit(char, locale) || separator.includes(char);
};
var ensureValidCharacters = (value, separator, locale) => {
  return value.split("").filter((char) => isValidCharacter(char, separator, locale)).join("");
};
var separatorCache = /* @__PURE__ */ new Map();
function getLocaleSeparator(locale) {
  let separator = separatorCache.get(locale);
  if (separator != null) return separator;
  const literal = new Intl.DateTimeFormat(locale).formatToParts(/* @__PURE__ */ new Date()).find((part) => part.type === "literal");
  separator = literal ? literal.value : "/";
  separatorCache.set(locale, separator);
  return separator;
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/parse-date.mjs
var isValidYear = (year) => year != null && year.length === 4;
var isValidMonth = (month) => month != null && parseFloat(month) >= 1 && parseFloat(month) <= 12;
var isValidDay = (day) => day != null && parseFloat(day) >= 1 && parseFloat(day) <= 31;
function parseDateString(date, locale, timeZone) {
  let { year, month, day } = extract(createRegex(locale, timeZone), date) ?? {};
  const hasMatch = year != null || month != null || day != null;
  const typedDay = !!day;
  if (hasMatch) {
    const curr = /* @__PURE__ */ new Date();
    year || (year = curr.getFullYear().toString());
    month || (month = (curr.getMonth() + 1).toString());
    day || (day = curr.getDate().toString());
  }
  if (!isValidYear(year)) year = normalizeYear(year);
  if (isValidYear(year) && isValidMonth(month) && isValidDay(day)) {
    const start = new $2aaf608024c21ca1$export$99faa760c7908e4f(+year, +month, 1);
    const daysInMonth = start.calendar.getDaysInMonth(start);
    if (typedDay && +day > daysInMonth) return void 0;
    return start.set({ day: Math.min(+day, daysInMonth) });
  }
  const time = Date.parse(date);
  if (!isNaN(time)) {
    const date2 = new Date(time);
    return new $2aaf608024c21ca1$export$99faa760c7908e4f(date2.getFullYear(), date2.getMonth() + 1, date2.getDate());
  }
}
function createRegex(locale, timeZone) {
  return new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone
  }).formatToParts(new Date(2e3, 11, 25)).map(({ type, value }) => type === "literal" ? `${value}?` : `((?!=<${type}>)\\d+)?`).join("");
}
function extract(pattern, str) {
  const matches = str.match(pattern);
  return pattern.toString().match(/<(.+?)>/g)?.map((group) => {
    const groupMatches = group.match(/<(.+)>/);
    if (!groupMatches || groupMatches.length <= 0) return null;
    return group.match(/<(.+)>/)?.[1];
  }).reduce((acc, curr, index) => {
    if (!curr) return acc;
    if (matches && matches.length > index) acc[curr] = matches[index + 1];
    else acc[curr] = null;
    return acc;
  }, {});
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/date/preset.mjs
function getDateRangePreset(preset, locale, timeZone, startOfWeek) {
  const today = $d07e34cce18680fd$export$93522d1a439f3617($ad063034c8620db8$export$461939dd4422153(timeZone));
  const weekStart = getStartOfWeek(today, locale, startOfWeek);
  const lastWeekStart = weekStart.add({ weeks: -1 });
  const lastMonth = today.add({ months: -1 });
  const lastYear = today.add({ years: -1 });
  const quarterStart = $ad063034c8620db8$export$a5a3b454ada2268e(today.add({ months: -((today.month - 1) % 3) }));
  const lastQuarterStart = quarterStart.add({ months: -3 });
  switch (preset) {
    case "thisWeek":
      return [weekStart, weekStart.add({ days: 6 })];
    case "lastWeek":
      return [lastWeekStart, lastWeekStart.add({ days: 6 })];
    case "thisMonth":
      return [$ad063034c8620db8$export$a5a3b454ada2268e(today), today];
    case "lastMonth":
      return [$ad063034c8620db8$export$a5a3b454ada2268e(lastMonth), $ad063034c8620db8$export$a2258d9c4118825c(lastMonth)];
    case "thisQuarter":
      return [quarterStart, today];
    case "lastQuarter":
      return [lastQuarterStart, quarterStart.add({ days: -1 })];
    case "thisYear":
      return [$ad063034c8620db8$export$f91e89d3d0406102(today), today];
    case "lastYear":
      return [$ad063034c8620db8$export$f91e89d3d0406102(lastYear), $ad063034c8620db8$export$8b7aa55c66d5569e(lastYear)];
    case "last3Days":
      return [today.add({ days: -2 }), today];
    case "last7Days":
      return [today.add({ days: -6 }), today];
    case "last14Days":
      return [today.add({ days: -13 }), today];
    case "last30Days":
      return [today.add({ days: -29 }), today];
    case "last90Days":
      return [today.add({ days: -89 }), today];
    default:
      throw new Error(`Invalid date range preset: ${preset}`);
  }
}

// ../node_modules/.pnpm/@zag-js+date-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/date-picker/dist/date-picker.dom.mjs
var getLabelId = (ctx, index) => ctx.ids?.label?.(index) ?? `${ctx.id}:label:${index}`;
var getTableId = (ctx, id) => ctx.ids?.table?.(id) ?? `${ctx.id}:table:${id}`;
var getContentId = (ctx) => ctx.ids?.content ?? `${ctx.id}:content`;
var getCellTriggerId = (ctx, id) => ctx.ids?.cellTrigger?.(id) ?? `${ctx.id}:cell-trigger:${id}`;
var getPreviousTriggerId = (ctx, view) => ctx.ids?.previousTrigger?.(view) ?? `${ctx.id}:previous:${view}`;
var getNextTriggerId = (ctx, view) => ctx.ids?.nextTrigger?.(view) ?? `${ctx.id}:next:${view}`;
var getViewTriggerId = (ctx, view) => ctx.ids?.viewTrigger?.(view) ?? `${ctx.id}:view:${view}`;
var getInputId = (ctx, index) => ctx.ids?.input?.(index) ?? `${ctx.id}:input:${index}`;
var getTriggerId = (ctx) => ctx.ids?.trigger ?? `${ctx.id}:trigger`;
var getMonthSelectId = (ctx) => ctx.ids?.monthSelect ?? `${ctx.id}:month-select`;
var getYearSelectId = (ctx) => ctx.ids?.yearSelect ?? `${ctx.id}:year-select`;
var getFocusedCell = (ctx, view) => query(getContentEl(ctx), `[${parts.tableCellTrigger.attr}][data-view=${view}][data-focus]:not([data-outside-range])`);
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getContentEl = (ctx) => ctx.query(ctx.selector(parts.content));
var getInputEls = (ctx) => queryAll(getControlEl(ctx), `[${parts.input.attr}]`);
var getYearSelectEl = (ctx) => ctx.query(ctx.selector(parts.yearSelect));
var getMonthSelectEl = (ctx) => ctx.query(ctx.selector(parts.monthSelect));
var getClearTriggerEl = (ctx) => ctx.query(ctx.selector(parts.clearTrigger));
var getPositionerEl = (ctx) => ctx.query(ctx.selector(parts.positioner));
var getControlEl = (ctx) => ctx.query(ctx.selector(parts.control));
var focusInputEl = (ctx) => {
  const inputEls = getInputEls(ctx);
  if (inputEls.length === 0) {
    getTriggerEl(ctx)?.focus({ preventScroll: true });
    return;
  }
  const lastIndexWithValue = inputEls.findLastIndex((inputEl2) => inputEl2.value !== "");
  const inputEl = inputEls[Math.max(lastIndexWithValue, 0)];
  inputEl?.focus({ preventScroll: true });
  inputEl?.setSelectionRange(inputEl.value.length, inputEl.value.length);
};

// ../node_modules/.pnpm/@zag-js+date-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/date-picker/dist/date-picker.utils.mjs
function adjustStartAndEndDate(value) {
  const [startDate, endDate] = value;
  let result;
  if (!startDate || !endDate) result = value;
  else result = startDate.compare(endDate) <= 0 ? value : [endDate, startDate];
  return result;
}
function isDateWithinRange(date, value) {
  const [startDate, endDate] = value;
  if (!startDate || !endDate) return false;
  return startDate.compare(date) <= 0 && endDate.compare(date) >= 0;
}
function isSelectionAvailable(values, options) {
  const { unavailable, locale, range, allowUnavailableInRange } = options;
  if (!unavailable) return true;
  const dates = sortDates(values);
  if (dates.some((date) => matchesDate(date, unavailable, locale))) return false;
  if (!range || allowUnavailableInRange || dates.length < 2) return true;
  const [start, end] = dates;
  for (let day = start.add({ days: 1 }); day.compare(end) < 0; day = day.add({ days: 1 })) if (matchesDate(day, unavailable, locale)) return false;
  return true;
}
function sortDates(values) {
  return values.slice().filter((date) => date != null).sort((a, b) => a.compare(b));
}
function getInputPlaceholder(locale, placeholder) {
  return new $12a3c853105e5a70$export$ad991b66133851cf(locale).formatToParts(/* @__PURE__ */ new Date()).map((item) => placeholder[item.type] ?? item.value).join("");
}
var isValidDate = (value) => {
  return !Number.isNaN(value.day) && !Number.isNaN(value.month) && !Number.isNaN(value.year);
};
var defaultTranslations = {
  dayCell(state) {
    if (state.unavailable) return `Not available. ${state.valueText}`;
    if (state.firstInRange) return `Starting range from ${state.valueText}`;
    if (state.lastInRange) return `Range ending at ${state.valueText}`;
    if (state.inRange) return `In range. ${state.valueText}`;
    if (state.selected) return `Selected date. ${state.valueText}`;
    return `Choose ${state.valueText}`;
  },
  trigger(open) {
    return open ? "Close calendar" : "Open calendar";
  },
  viewTrigger(view, nextView) {
    if (!nextView) return `${view} view`;
    return `Switch to ${nextView} view`;
  },
  presetTrigger(value) {
    const [start = "", end = ""] = value;
    return `select ${start} to ${end}`;
  },
  previousTrigger(view) {
    return match(view, {
      year: "Switch to previous decade",
      month: "Switch to previous year",
      day: "Switch to previous month"
    });
  },
  nextTrigger(view) {
    return match(view, {
      year: "Switch to next decade",
      month: "Switch to next year",
      day: "Switch to next month"
    });
  },
  placeholder() {
    return {
      day: "dd",
      month: "mm",
      year: "yyyy"
    };
  },
  content: "calendar",
  monthSelect: "Select month",
  yearSelect: "Select year",
  clearTrigger: "Clear selected dates",
  weekColumnHeader: "Wk",
  weekNumberCell(weekNumber) {
    return `Week ${weekNumber}`;
  }
};
function viewToNumber(view, fallback) {
  if (!view) return fallback || 0;
  return view === "day" ? 0 : view === "month" ? 1 : 2;
}
function viewNumberToView(viewNumber) {
  return viewNumber === 0 ? "day" : viewNumber === 1 ? "month" : "year";
}
function clampView(view, minView, maxView) {
  return viewNumberToView(clampValue(viewToNumber(view, 0), viewToNumber(minView, 0), viewToNumber(maxView, 2)));
}
function isAboveMinView(view, minView) {
  return viewToNumber(view, 0) > viewToNumber(minView, 0);
}
function isBelowMinView(view, minView) {
  return viewToNumber(view, 0) < viewToNumber(minView, 0);
}
function getNextView(view, minView, maxView) {
  return clampView(viewNumberToView(viewToNumber(view, 0) + 1), minView, maxView);
}
function getPreviousView(view, minView, maxView) {
  return clampView(viewNumberToView(viewToNumber(view, 0) - 1), minView, maxView);
}
var views = [
  "day",
  "month",
  "year"
];
function eachView(cb) {
  views.forEach((view) => cb(view));
}
var getVisibleRangeText = memo((opts) => [
  opts.view,
  opts.startValue.toString(),
  opts.endValue.toString(),
  opts.locale,
  opts.timeZone,
  opts.selectionMode
], ([view], opts) => {
  const { startValue, endValue, locale, timeZone, selectionMode } = opts;
  if (view === "year") {
    const years = getDecadeRange(startValue.year);
    const start2 = years.at(0).toString();
    const end2 = years.at(-1).toString();
    return {
      start: start2,
      end: end2,
      formatted: `${start2} - ${end2}`
    };
  }
  if (view === "month") {
    const formatter2 = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
      year: "numeric",
      timeZone,
      calendar: startValue.calendar.identifier
    });
    const start2 = formatter2.format(startValue.toDate(timeZone));
    const end2 = formatter2.format(endValue.toDate(timeZone));
    return {
      start: start2,
      end: end2,
      formatted: selectionMode === "range" ? `${start2} - ${end2}` : start2
    };
  }
  const formatter = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
    month: "long",
    year: "numeric",
    timeZone,
    calendar: startValue.calendar.identifier
  });
  const start = formatter.format(startValue.toDate(timeZone));
  const end = formatter.format(endValue.toDate(timeZone));
  return {
    start,
    end,
    formatted: selectionMode === "range" ? `${start} - ${end}` : start
  };
});
function getTimeZone(prop) {
  return prop("timeZone") ?? $ad063034c8620db8$export$aa8b41735afcabd2();
}

// ../node_modules/.pnpm/@zag-js+date-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/date-picker/dist/date-picker.connect.mjs
function connect(service, normalize) {
  const { state, context, prop, send, computed, scope } = service;
  const layer = context.get("layer");
  const startValue = context.get("startValue");
  const endValue = computed("endValue");
  const selectedValue = context.get("value");
  const focusedValue = context.get("focusedValue");
  const hoveredValue = context.get("hoveredValue");
  const hoveredRangeValue = hoveredValue ? adjustStartAndEndDate([selectedValue[0], hoveredValue]) : [];
  const disabled = Boolean(prop("disabled")) || context.get("fieldsetDisabled");
  const readOnly = Boolean(prop("readOnly"));
  const interactive = computed("isInteractive");
  const empty = selectedValue.length === 0;
  const min = prop("min");
  const max = prop("max");
  const locale = prop("locale");
  const timeZone = getTimeZone(prop);
  const startOfWeek = prop("startOfWeek");
  const focused = state.matches("focused");
  const open = state.matches("open");
  const isRangePicker = prop("selectionMode") === "range";
  const isMultiPicker = prop("selectionMode") === "multiple";
  const unavailable = prop("unavailable");
  const maxSelectedDates = prop("maxSelectedDates");
  function isAvailable2(values) {
    if (prop("minView") !== "day") return true;
    return isSelectionAvailable(values, {
      unavailable,
      locale,
      range: isRangePicker,
      allowUnavailableInRange: prop("allowUnavailableInRange")
    });
  }
  const invalid = prop("invalid") ?? !isAvailable2(selectedValue);
  const rangeStart = isRangePicker && context.get("activeIndex") === 1 ? selectedValue[0] : void 0;
  const isMaxSelected = isMultiPicker && maxSelectedDates != null && selectedValue.length >= maxSelectedDates;
  const currentPlacement = context.get("currentPlacement");
  const { side: currentPlacementSide, align: currentPlacementAlign } = getPlacementDetails(currentPlacement);
  const popperStyles = getPlacementStyles({
    ...prop("positioning"),
    placement: currentPlacement
  });
  const separator = getLocaleSeparator(locale);
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  function getMonthWeeks(from = startValue) {
    const numOfWeeks = prop("fixedWeeks") ? 6 : void 0;
    return getMonthDays(from, locale, numOfWeeks, startOfWeek);
  }
  function getMonths(props = {}) {
    const { format } = props;
    return getMonthNames(locale, format, focusedValue).map((label, index) => {
      const value = index + 1;
      const dateValue = focusedValue.set({ month: value });
      return {
        label,
        value,
        disabled: isDateOutsideRange(dateValue, min, max)
      };
    });
  }
  function getYears() {
    const defaultRange = getDefaultYearRange(focusedValue, min, max);
    return getYearsRange(defaultRange).map((year) => ({
      label: year.toString(),
      value: year,
      disabled: !isValueWithinRange(year, min?.year, max?.year)
    }));
  }
  function isUnavailable(date) {
    return isDateUnavailable(date, unavailable, locale, min, max);
  }
  function getToday() {
    return getTodayDate(timeZone, focusedValue.calendar);
  }
  function focusMonth(month) {
    const date = startValue ?? getToday();
    send({
      type: "FOCUS.SET",
      value: date.set({ month })
    });
  }
  function focusYear(year) {
    const date = startValue ?? getToday();
    send({
      type: "FOCUS.SET",
      value: date.set({ year })
    });
  }
  function getYearTableCellState(props) {
    const { value, disabled: disabled2 } = props;
    const dateValue = focusedValue.set({ year: value });
    const isOutsideVisibleRange = !getDecadeRange(startValue.year).includes(value);
    const isWithinMinMax = isValueWithinRange(value, min?.year, max?.year);
    const isInSelectedRange = isRangePicker && isDateWithinRange(dateValue, selectedValue);
    const isFirstInSelectedRange = isRangePicker && selectedValue[0] && $ad063034c8620db8$export$ea840f5a6dda8147(dateValue, selectedValue[0]);
    const isLastInSelectedRange = isRangePicker && selectedValue[1] && $ad063034c8620db8$export$ea840f5a6dda8147(dateValue, selectedValue[1]);
    const hasHoveredRange = isRangePicker && hoveredRangeValue.length > 0;
    const isInHoveredRange = hasHoveredRange && isDateWithinRange(dateValue, hoveredRangeValue);
    const isFirstInHoveredRange = hasHoveredRange && hoveredRangeValue[0] && $ad063034c8620db8$export$ea840f5a6dda8147(dateValue, hoveredRangeValue[0]);
    const isLastInHoveredRange = hasHoveredRange && hoveredRangeValue[1] && $ad063034c8620db8$export$ea840f5a6dda8147(dateValue, hoveredRangeValue[1]);
    const cellState = {
      focused: focusedValue.year === props.value,
      selectable: isWithinMinMax,
      outsideRange: isOutsideVisibleRange,
      selected: !!selectedValue.find((date) => date && date.year === value),
      valueText: value.toString(),
      inRange: isInSelectedRange || isInHoveredRange,
      firstInRange: !!isFirstInSelectedRange,
      lastInRange: !!isLastInSelectedRange,
      inHoveredRange: !!isInHoveredRange,
      firstInHoveredRange: !!isFirstInHoveredRange,
      lastInHoveredRange: !!isLastInHoveredRange,
      value: dateValue,
      get disabled() {
        return disabled2 || !cellState.selectable;
      }
    };
    return cellState;
  }
  function getMonthTableCellState(props) {
    const { value, disabled: disabled2 } = props;
    const dateValue = focusedValue.set({ month: value });
    const formatter = getMonthFormatter(locale, timeZone, focusedValue);
    const isInSelectedRange = isRangePicker && isDateWithinRange(dateValue, selectedValue);
    const isFirstInSelectedRange = isRangePicker && selectedValue[0] && $ad063034c8620db8$export$5a8da0c44a3afdf2(dateValue, selectedValue[0]);
    const isLastInSelectedRange = isRangePicker && selectedValue[1] && $ad063034c8620db8$export$5a8da0c44a3afdf2(dateValue, selectedValue[1]);
    const hasHoveredRange = isRangePicker && hoveredRangeValue.length > 0;
    const isInHoveredRange = hasHoveredRange && isDateWithinRange(dateValue, hoveredRangeValue);
    const isFirstInHoveredRange = hasHoveredRange && hoveredRangeValue[0] && $ad063034c8620db8$export$5a8da0c44a3afdf2(dateValue, hoveredRangeValue[0]);
    const isLastInHoveredRange = hasHoveredRange && hoveredRangeValue[1] && $ad063034c8620db8$export$5a8da0c44a3afdf2(dateValue, hoveredRangeValue[1]);
    const cellState = {
      focused: focusedValue.month === props.value,
      selectable: !isDateOutsideRange(dateValue, min, max),
      selected: !!selectedValue.find((date) => date && date.month === value && date.year === focusedValue.year),
      valueText: formatter.format(dateValue.toDate(timeZone)),
      inRange: isInSelectedRange || isInHoveredRange,
      firstInRange: !!isFirstInSelectedRange,
      lastInRange: !!isLastInSelectedRange,
      inHoveredRange: !!isInHoveredRange,
      firstInHoveredRange: !!isFirstInHoveredRange,
      lastInHoveredRange: !!isLastInHoveredRange,
      outsideRange: false,
      value: dateValue,
      get disabled() {
        return disabled2 || !cellState.selectable;
      }
    };
    return cellState;
  }
  const dayCellStates = /* @__PURE__ */ new Map();
  const dayFormatter = getDayFormatter(locale, timeZone, focusedValue);
  const todayValue = context.get("today");
  function getDayTableCellState(props) {
    const { value, disabled: disabled2, visibleRange = computed("visibleRange") } = props;
    const key = `${value.calendar.identifier}|${value}|${visibleRange.start}|${!!disabled2}`;
    const cached = dayCellStates.get(key);
    if (cached) return cached;
    const unitDuration = getUnitDuration(computed("visibleDuration"));
    const allowOutsideDaySelection = prop("allowOutsideDaySelection");
    const end = visibleRange.start.add(unitDuration).subtract({ days: 1 });
    const isOutsideRange = isDateOutsideRange(value, visibleRange.start, end);
    const isInSelectedRange = isRangePicker && isDateWithinRange(value, selectedValue);
    const isFirstInSelectedRange = isRangePicker && selectedValue[0] && $ad063034c8620db8$export$ea39ec197993aef0(value, selectedValue[0]);
    const isLastInSelectedRange = isRangePicker && selectedValue[1] && $ad063034c8620db8$export$ea39ec197993aef0(value, selectedValue[1]);
    const hasHoveredRange = isRangePicker && hoveredRangeValue.length > 0;
    const isInHoveredRange = hasHoveredRange && isDateWithinRange(value, hoveredRangeValue);
    const isFirstInHoveredRange = hasHoveredRange && hoveredRangeValue[0] && $ad063034c8620db8$export$ea39ec197993aef0(value, hoveredRangeValue[0]);
    const isLastInHoveredRange = hasHoveredRange && hoveredRangeValue[1] && $ad063034c8620db8$export$ea39ec197993aef0(value, hoveredRangeValue[1]);
    const isSelected = selectedValue.some((date) => date != null && $ad063034c8620db8$export$ea39ec197993aef0(value, date));
    const cellState = {
      invalid: isDateOutsideRange(value, min, max),
      disabled: disabled2 || !allowOutsideDaySelection && isOutsideRange || isDateOutsideRange(value, min, max) || isMaxSelected && !isSelected,
      selected: isSelected,
      unavailable: matchesDate(value, unavailable, locale) && !disabled2,
      outsideRange: isOutsideRange,
      today: todayValue != null && $ad063034c8620db8$export$ea39ec197993aef0(value, todayValue),
      weekend: $ad063034c8620db8$export$618d60ea299da42(value, locale),
      value,
      valueText: dayFormatter.format(value.toDate(timeZone)),
      get focused() {
        return focusedValue != null && $ad063034c8620db8$export$ea39ec197993aef0(value, focusedValue) && (!cellState.outsideRange || allowOutsideDaySelection);
      },
      get selectable() {
        if (cellState.disabled || cellState.unavailable) return false;
        return !rangeStart || isAvailable2([rangeStart, value]);
      },
      inRange: isInSelectedRange || isInHoveredRange,
      firstInRange: isFirstInSelectedRange,
      lastInRange: isLastInSelectedRange,
      inHoveredRange: isInHoveredRange,
      firstInHoveredRange: isFirstInHoveredRange,
      lastInHoveredRange: isLastInHoveredRange
    };
    dayCellStates.set(key, cellState);
    return cellState;
  }
  function getTableId$1(props) {
    const { view = "day", id } = props;
    return [view, id].filter(Boolean).join(" ");
  }
  function getRootState() {
    return {
      open,
      disabled,
      readOnly,
      invalid,
      empty
    };
  }
  function getTriggerState() {
    return {
      ...getRootState(),
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign
    };
  }
  function getContentState() {
    return {
      open,
      nested: !!layer?.nested,
      hasNested: !!layer?.hasNested,
      inline: !!prop("inline"),
      placement: currentPlacement,
      side: currentPlacementSide,
      align: currentPlacementAlign
    };
  }
  function getRangeAttrs(cellState) {
    const previewing = hoveredRangeValue.length > 0;
    return {
      "data-in-range": dataAttr(previewing ? cellState.inHoveredRange : cellState.inRange),
      "data-range-start": dataAttr(previewing ? cellState.firstInHoveredRange : cellState.firstInRange),
      "data-range-end": dataAttr(previewing ? cellState.lastInHoveredRange : cellState.lastInRange),
      "data-in-hover-range": dataAttr(cellState.inHoveredRange)
    };
  }
  function getInputState(props = {}) {
    const { index = 0 } = props;
    return {
      ...getRootState(),
      placeholderShown: selectedValue[index] == null
    };
  }
  return {
    focused,
    open,
    disabled,
    invalid,
    readOnly,
    inline: !!prop("inline"),
    numOfMonths: prop("numOfMonths"),
    showWeekNumbers: !!prop("showWeekNumbers"),
    selectionMode: prop("selectionMode"),
    maxSelectedDates,
    isMaxSelected,
    view: context.get("view"),
    getRangePresetValue(preset) {
      return getDateRangePreset(preset, locale, timeZone, startOfWeek);
    },
    getWeekNumber(week) {
      const firstDay = week[0];
      return firstDay ? getWeekOfYear(firstDay, locale) : 0;
    },
    getDaysInWeek(week, from = startValue) {
      return getDaysInWeek(week, from, locale, startOfWeek);
    },
    getOffset(duration) {
      const from = startValue.add(duration);
      const end = endValue.add(duration);
      const formatter = getMonthFormatter(locale, timeZone, focusedValue);
      return {
        visibleRange: {
          start: from,
          end
        },
        weeks: getMonthWeeks(from),
        visibleRangeText: {
          start: formatter.format(from.toDate(timeZone)),
          end: formatter.format(end.toDate(timeZone))
        }
      };
    },
    getMonthWeeks,
    isUnavailable,
    weeks: getMonthWeeks(),
    weekDays: getWeekDays(startValue, startOfWeek, timeZone, locale),
    visibleRangeText: computed("visibleRangeText"),
    value: selectedValue,
    valueAsDate: selectedValue.filter((date) => date != null).map((date) => date.toDate(timeZone)),
    valueAsString: computed("valueAsString"),
    focusedValue,
    focusedValueAsDate: focusedValue?.toDate(timeZone),
    focusedValueAsString: prop("format")(focusedValue, {
      locale,
      timeZone
    }),
    visibleRange: computed("visibleRange"),
    selectToday() {
      const value = constrainValue(getToday(), min, max);
      send({
        type: "VALUE.SET",
        value: [value],
        src: "script"
      });
    },
    setValue(values) {
      const computedValue = values.map((date) => constrainValue(date, min, max));
      send({
        type: "VALUE.SET",
        value: computedValue,
        src: "script"
      });
    },
    setTime(time, index = 0) {
      const values = Array.from(selectedValue);
      let dateValue = values[index];
      if (!dateValue) return;
      if (!("hour" in dateValue)) dateValue = $d07e34cce18680fd$export$b21e0b124e224484(dateValue);
      dateValue = dateValue.set({
        hour: time.hour ?? ("hour" in dateValue ? dateValue.hour : 0),
        minute: time.minute ?? ("minute" in dateValue ? dateValue.minute : 0),
        second: time.second ?? ("second" in dateValue ? dateValue.second : 0),
        millisecond: time.millisecond ?? ("millisecond" in dateValue ? dateValue.millisecond : 0)
      });
      values[index] = constrainValue(dateValue, min, max);
      send({
        type: "VALUE.SET",
        value: values,
        src: "script"
      });
    },
    clearValue(options = {}) {
      const { focus = true } = options;
      send({
        type: "VALUE.CLEAR",
        focus,
        src: "script"
      });
    },
    setFocusedValue(value) {
      send({
        type: "FOCUS.SET",
        value
      });
    },
    setOpen(nextOpen, reason = "script") {
      if (prop("inline")) return;
      send({
        type: nextOpen ? "OPEN" : "CLOSE",
        src: reason,
        replaces: "open"
      });
    },
    focusMonth,
    focusYear,
    getYears,
    getMonths,
    getYearsGrid(props = {}) {
      const { columns = 1 } = props;
      const years = getDecadeRange(startValue.year).map((year) => ({
        label: year.toString(),
        value: year,
        disabled: !isValueWithinRange(year, min?.year, max?.year)
      }));
      return chunk(years, columns);
    },
    getDecade() {
      const years = getDecadeRange(startValue.year);
      return {
        start: years.at(0),
        end: years.at(-1)
      };
    },
    getMonthsGrid(props = {}) {
      const { columns = 1, format } = props;
      return chunk(getMonths({ format }), columns);
    },
    format(value, opts = {
      month: "long",
      year: "numeric"
    }) {
      return new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
        timeZone,
        ...opts,
        calendar: value.calendar.identifier
      }).format(value.toDate(timeZone));
    },
    setView(view) {
      send({
        type: "VIEW.SET",
        view
      });
    },
    goToNext() {
      send({
        type: "GOTO.NEXT",
        view: context.get("view")
      });
    },
    goToPrevious() {
      send({
        type: "GOTO.PREV",
        view: context.get("view")
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-state": rootState.open ? "open" : "closed",
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-invalid": dataAttr(rootState.invalid),
        "data-empty": dataAttr(rootState.empty)
      });
    },
    getLabelProps(props = {}) {
      const { index = 0 } = props;
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        id: getLabelId(scope, index),
        dir: prop("dir"),
        htmlFor: getInputId(scope, index),
        "data-state": rootState.open ? "open" : "closed",
        "data-index": index,
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-invalid": dataAttr(rootState.invalid)
      });
    },
    getControlProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-placeholder-shown": dataAttr(rootState.empty),
        "data-invalid": dataAttr(rootState.invalid)
      });
    },
    getRangeTextProps() {
      return normalize.element({
        ...parts.rangeText.attrs(scope.id),
        dir: prop("dir")
      });
    },
    getContentState,
    getContentProps() {
      const contentState = getContentState();
      return normalize.element({
        ...parts.content.attrs(scope.id),
        hidden: !contentState.open,
        dir: prop("dir"),
        "data-state": contentState.open ? "open" : "closed",
        "data-placement": contentState.placement,
        "data-side": contentState.side,
        "data-align": contentState.align,
        "data-inline": dataAttr(contentState.inline),
        id: getContentId(scope),
        tabIndex: -1,
        role: "application",
        "aria-label": translations.content,
        ...getDismissableLayerAttrs(layer),
        style: getDismissableLayerStyle(layer, { pointerEvents: true })
      });
    },
    getTableProps(props = {}) {
      const { view = "day", columns = view === "day" ? 7 : 4 } = props;
      const uid = getTableId$1(props);
      return normalize.element({
        ...parts.table.attrs(scope.id),
        role: "grid",
        "data-columns": columns,
        "aria-label": computed("visibleRangeText").formatted,
        id: getTableId(scope, uid),
        "aria-readonly": ariaAttr(readOnly),
        "aria-disabled": ariaAttr(disabled),
        "aria-multiselectable": ariaAttr(prop("selectionMode") !== "single"),
        "data-view": view,
        dir: prop("dir"),
        tabIndex: -1,
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (disabled) return;
          const keyMap = {
            Enter() {
              if (!interactive) return;
              if (view === "day" && !getDayTableCellState({ value: focusedValue }).selectable) return;
              if (view === "month") {
                if (!getMonthTableCellState({ value: focusedValue.month }).selectable) return;
              }
              if (view === "year") {
                if (!getYearTableCellState({ value: focusedValue.year }).selectable) return;
              }
              send({
                type: "TABLE.ENTER",
                view,
                columns,
                focus: true,
                src: "item-select"
              });
            },
            Space(event2) {
              keyMap.Enter?.(event2);
            },
            ArrowLeft() {
              send({
                type: "TABLE.ARROW_LEFT",
                view,
                columns,
                focus: true
              });
            },
            ArrowRight() {
              send({
                type: "TABLE.ARROW_RIGHT",
                view,
                columns,
                focus: true
              });
            },
            ArrowUp() {
              send({
                type: "TABLE.ARROW_UP",
                view,
                columns,
                focus: true
              });
            },
            ArrowDown() {
              send({
                type: "TABLE.ARROW_DOWN",
                view,
                columns,
                focus: true
              });
            },
            PageUp(event2) {
              send({
                type: "TABLE.PAGE_UP",
                larger: event2.shiftKey,
                view,
                columns,
                focus: true
              });
            },
            PageDown(event2) {
              send({
                type: "TABLE.PAGE_DOWN",
                larger: event2.shiftKey,
                view,
                columns,
                focus: true
              });
            },
            Home() {
              send({
                type: "TABLE.HOME",
                view,
                columns,
                focus: true
              });
            },
            End() {
              send({
                type: "TABLE.END",
                view,
                columns,
                focus: true
              });
            }
          };
          const exec = keyMap[getEventKey(event, { dir: prop("dir") })];
          if (exec) {
            exec(event);
            event.preventDefault();
            event.stopPropagation();
          }
        },
        onPointerLeave() {
          send({ type: "TABLE.POINTER_LEAVE" });
        },
        onPointerDown() {
          send({
            type: "TABLE.POINTER_DOWN",
            view
          });
        },
        onPointerUp() {
          send({
            type: "TABLE.POINTER_UP",
            view
          });
        }
      });
    },
    getTableHeadProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.tableHead.attrs(scope.id),
        "aria-hidden": true,
        dir: prop("dir"),
        "data-view": view,
        "data-disabled": dataAttr(disabled)
      });
    },
    getTableHeaderProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.tableHeader.attrs(scope.id),
        dir: prop("dir"),
        "data-view": view,
        "data-disabled": dataAttr(disabled)
      });
    },
    getTableBodyProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.tableBody.attrs(scope.id),
        "data-view": view,
        "data-disabled": dataAttr(disabled)
      });
    },
    getTableRowProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.tableRow.attrs(scope.id),
        "aria-disabled": ariaAttr(disabled),
        "data-disabled": dataAttr(disabled),
        "data-view": view
      });
    },
    getWeekNumberHeaderCellProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.tableCell.attrs(scope.id),
        scope: "col",
        "aria-label": translations.weekColumnHeader,
        "data-view": view,
        "data-type": "week-number",
        "data-disabled": dataAttr(disabled)
      });
    },
    getWeekNumberCellProps(props) {
      const { weekIndex, week } = props;
      const weekNumber = week[0] ? getWeekOfYear(week[0], locale) : 0;
      return normalize.element({
        ...parts.tableCell.attrs(scope.id),
        role: "rowheader",
        "aria-label": translations.weekNumberCell?.(weekNumber),
        "data-view": "day",
        "data-week-index": weekIndex,
        "data-type": "week-number",
        "data-disabled": dataAttr(disabled)
      });
    },
    getDayTableCellState,
    getDayTableCellProps(props) {
      const { value } = props;
      const cellState = getDayTableCellState(props);
      return normalize.element({
        ...parts.tableCell.attrs(scope.id),
        role: "gridcell",
        "aria-disabled": ariaAttr(!cellState.selectable),
        "aria-selected": cellState.selected || cellState.inRange,
        "aria-invalid": ariaAttr(cellState.invalid),
        "aria-current": cellState.today ? "date" : void 0,
        "data-value": value.toString()
      });
    },
    getDayTableCellTriggerProps(props) {
      const { value } = props;
      const cellState = getDayTableCellState(props);
      return normalize.element({
        ...parts.tableCellTrigger.attrs(scope.id),
        id: getCellTriggerId(scope, value.toString()),
        role: "button",
        dir: prop("dir"),
        tabIndex: disabled ? -1 : cellState.focused ? 0 : -1,
        "aria-label": translations.dayCell(cellState),
        "aria-disabled": ariaAttr(!cellState.selectable),
        "aria-invalid": ariaAttr(cellState.invalid),
        "data-disabled": dataAttr(cellState.disabled),
        "data-selectable": dataAttr(cellState.selectable),
        "data-selected": dataAttr(cellState.selected),
        "data-value": value.toString(),
        "data-view": "day",
        "data-today": dataAttr(cellState.today),
        "data-focus": dataAttr(cellState.focused),
        "data-unavailable": dataAttr(cellState.unavailable),
        ...getRangeAttrs(cellState),
        "data-outside-range": dataAttr(cellState.outsideRange),
        "data-weekend": dataAttr(cellState.weekend),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (!cellState.selectable) return;
          send({
            type: "CELL.CLICK",
            cell: "day",
            value,
            src: "item-select"
          });
        },
        onPointerMove: isRangePicker ? (event) => {
          if (event.pointerType === "touch") return;
          if (!cellState.selectable) return;
          const focus = !scope.isActiveElement(event.currentTarget);
          if (hoveredValue && $ad063034c8620db8$export$91b62ebf2ba703ee(value, hoveredValue)) return;
          send({
            type: "CELL.POINTER_MOVE",
            cell: "day",
            value,
            focus,
            outsideRange: cellState.outsideRange
          });
        } : void 0
      });
    },
    getMonthTableCellState,
    getMonthTableCellProps(props) {
      const { value, columns } = props;
      const cellState = getMonthTableCellState(props);
      return normalize.element({
        ...parts.tableCell.attrs(scope.id),
        dir: prop("dir"),
        colSpan: columns,
        role: "gridcell",
        "aria-selected": ariaAttr(cellState.selected || cellState.inRange),
        "data-selected": dataAttr(cellState.selected),
        "aria-disabled": ariaAttr(!cellState.selectable),
        "data-value": value
      });
    },
    getMonthTableCellTriggerProps(props) {
      const { value } = props;
      const cellState = getMonthTableCellState(props);
      return normalize.element({
        ...parts.tableCellTrigger.attrs(scope.id),
        id: getCellTriggerId(scope, value.toString()),
        role: "button",
        dir: prop("dir"),
        tabIndex: disabled ? -1 : cellState.focused ? 0 : -1,
        "aria-label": cellState.valueText,
        "aria-disabled": ariaAttr(!cellState.selectable),
        "data-disabled": dataAttr(!cellState.selectable),
        "data-selectable": dataAttr(cellState.selectable),
        "data-selected": dataAttr(cellState.selected),
        "data-value": value,
        "data-view": "month",
        "data-focus": dataAttr(cellState.focused),
        "data-outside-range": dataAttr(cellState.outsideRange),
        ...getRangeAttrs(cellState),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (!cellState.selectable) return;
          send({
            type: "CELL.CLICK",
            cell: "month",
            value,
            src: "item-select"
          });
        },
        onPointerMove: isRangePicker ? (event) => {
          if (event.pointerType === "touch") return;
          if (!cellState.selectable) return;
          const focus = !scope.isActiveElement(event.currentTarget);
          if (hoveredValue && cellState.value && $ad063034c8620db8$export$5a8da0c44a3afdf2(cellState.value, hoveredValue)) return;
          send({
            type: "CELL.POINTER_MOVE",
            cell: "month",
            value: cellState.value,
            focus
          });
        } : void 0
      });
    },
    getYearTableCellState,
    getYearTableCellProps(props) {
      const { value, columns } = props;
      const cellState = getYearTableCellState(props);
      return normalize.element({
        ...parts.tableCell.attrs(scope.id),
        dir: prop("dir"),
        colSpan: columns,
        role: "gridcell",
        "aria-selected": ariaAttr(cellState.selected || cellState.inRange),
        "data-selected": dataAttr(cellState.selected),
        "aria-disabled": ariaAttr(!cellState.selectable),
        "data-value": value
      });
    },
    getYearTableCellTriggerProps(props) {
      const { value } = props;
      const cellState = getYearTableCellState(props);
      return normalize.element({
        ...parts.tableCellTrigger.attrs(scope.id),
        id: getCellTriggerId(scope, value.toString()),
        role: "button",
        dir: prop("dir"),
        tabIndex: disabled ? -1 : cellState.focused ? 0 : -1,
        "aria-label": cellState.valueText,
        "aria-disabled": ariaAttr(!cellState.selectable),
        "data-disabled": dataAttr(!cellState.selectable),
        "data-selectable": dataAttr(cellState.selectable),
        "data-selected": dataAttr(cellState.selected),
        "data-value": value,
        "data-view": "year",
        "data-focus": dataAttr(cellState.focused),
        "data-outside-range": dataAttr(cellState.outsideRange),
        ...getRangeAttrs(cellState),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (!cellState.selectable) return;
          send({
            type: "CELL.CLICK",
            cell: "year",
            value,
            src: "item-select"
          });
        },
        onPointerMove: isRangePicker ? (event) => {
          if (event.pointerType === "touch") return;
          if (!cellState.selectable || cellState.outsideRange) return;
          const focus = !scope.isActiveElement(event.currentTarget);
          if (hoveredValue && cellState.value && $ad063034c8620db8$export$ea840f5a6dda8147(cellState.value, hoveredValue)) return;
          send({
            type: "CELL.POINTER_MOVE",
            cell: "year",
            value: cellState.value,
            focus
          });
        } : void 0
      });
    },
    getNextTriggerProps(props = {}) {
      const { view = "day" } = props;
      const isDisabled = disabled || !computed("isNextVisibleRangeValid");
      return normalize.button({
        ...parts.nextTrigger.attrs(scope.id),
        dir: prop("dir"),
        id: getNextTriggerId(scope, view),
        type: "button",
        "aria-label": translations.nextTrigger(view),
        disabled: isDisabled,
        "data-disabled": dataAttr(isDisabled),
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "GOTO.NEXT",
            view
          });
        }
      });
    },
    getPreviousTriggerProps(props = {}) {
      const { view = "day" } = props;
      const isDisabled = disabled || !computed("isPreviousVisibleRangeValid");
      return normalize.button({
        ...parts.previousTrigger.attrs(scope.id),
        dir: prop("dir"),
        id: getPreviousTriggerId(scope, view),
        type: "button",
        "aria-label": translations.previousTrigger(view),
        disabled: isDisabled,
        "data-disabled": dataAttr(isDisabled),
        onClick(event) {
          if (event.defaultPrevented) return;
          send({
            type: "GOTO.PREV",
            view
          });
        }
      });
    },
    getClearTriggerProps() {
      return normalize.button({
        ...parts.clearTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        "aria-label": translations.clearTrigger,
        hidden: !selectedValue.length,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "VALUE.CLEAR",
            src: "clear-trigger"
          });
        }
      });
    },
    getTriggerState,
    getTriggerProps() {
      const triggerState = getTriggerState();
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        id: getTriggerId(scope),
        dir: prop("dir"),
        type: "button",
        "data-placement": triggerState.placement,
        "data-side": triggerState.side,
        "data-align": triggerState.align,
        "aria-label": translations.trigger(triggerState.open),
        "aria-controls": getContentId(scope),
        "aria-expanded": triggerState.open,
        "data-state": triggerState.open ? "open" : "closed",
        "data-placeholder-shown": dataAttr(triggerState.empty),
        "aria-haspopup": "grid",
        disabled: triggerState.disabled,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "TRIGGER.CLICK",
            src: "trigger-click"
          });
        }
      });
    },
    getViewProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.view.attrs(scope.id),
        "data-view": view,
        hidden: context.get("view") !== view
      });
    },
    getViewTriggerProps(props = {}) {
      const { view = "day" } = props;
      const nextView = getNextView(view, prop("minView"), prop("maxView"));
      const hasNextView = nextView !== view;
      const isDisabled = disabled || !hasNextView;
      return normalize.button({
        ...parts.viewTrigger.attrs(scope.id),
        "data-view": view,
        dir: prop("dir"),
        id: getViewTriggerId(scope, view),
        type: "button",
        disabled: isDisabled,
        "data-disabled": dataAttr(isDisabled),
        "aria-description": hasNextView ? translations.viewTrigger(view, nextView) : void 0,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "VIEW.TOGGLE",
            src: "viewTrigger"
          });
        }
      });
    },
    getViewControlProps(props = {}) {
      const { view = "day" } = props;
      return normalize.element({
        ...parts.viewControl.attrs(scope.id),
        "data-view": view,
        dir: prop("dir")
      });
    },
    getInputState,
    getInputProps(props = {}) {
      const { index = 0, fixOnBlur = true } = props;
      const inputState = getInputState({ index });
      return normalize.input({
        ...parts.input.attrs(scope.id),
        id: getInputId(scope, index),
        "aria-labelledby": prop("field")?.labelId,
        "aria-describedby": prop("field")?.ariaDescribedby,
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: "false",
        dir: prop("dir"),
        name: prop("name"),
        "data-index": index,
        "data-state": inputState.open ? "open" : "closed",
        "data-placeholder-shown": dataAttr(inputState.placeholderShown),
        readOnly: inputState.readOnly,
        disabled: inputState.disabled,
        required: prop("required"),
        "aria-invalid": ariaAttr(inputState.invalid),
        "data-invalid": dataAttr(inputState.invalid),
        placeholder: prop("placeholder") || getInputPlaceholder(locale, translations.placeholder(locale)),
        defaultValue: computed("valueAsString")[index] ?? "",
        onBeforeInput(event) {
          const { data } = getNativeEvent(event);
          if (!isValidCharacter(data, separator, locale)) event.preventDefault();
        },
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!prop("openOnClick")) return;
          if (!interactive) return;
          send({
            type: "OPEN",
            src: "input-click"
          });
        },
        onFocus() {
          send({
            type: "INPUT.FOCUS",
            index
          });
        },
        onBlur(event) {
          const value = event.currentTarget.value.trim();
          send({
            type: "INPUT.BLUR",
            value,
            index,
            fixOnBlur,
            src: "input-blur"
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          const exec = { Enter(event2) {
            if (isComposingEvent(event2)) return;
            if (event2.currentTarget.value.trim() === "") return;
            send({
              type: "INPUT.ENTER",
              value: event2.currentTarget.value,
              index,
              src: "enter-key"
            });
          } }[event.key];
          if (exec) {
            exec(event);
            event.preventDefault();
          }
        },
        onInput(event) {
          if (isInternalChangeEvent(getNativeEvent(event))) return;
          const value = event.currentTarget.value;
          send({
            type: "INPUT.CHANGE",
            value: ensureValidCharacters(value, separator, locale),
            index,
            src: "input-change"
          });
        }
      });
    },
    getMonthSelectProps() {
      return normalize.select({
        ...parts.monthSelect.attrs(scope.id),
        id: getMonthSelectId(scope),
        "aria-label": translations.monthSelect,
        disabled,
        dir: prop("dir"),
        defaultValue: startValue.month,
        onChange(event) {
          focusMonth(Number(event.currentTarget.value));
        }
      });
    },
    getYearSelectProps() {
      return normalize.select({
        ...parts.yearSelect.attrs(scope.id),
        id: getYearSelectId(scope),
        disabled,
        "aria-label": translations.yearSelect,
        dir: prop("dir"),
        defaultValue: startValue.year,
        onChange(event) {
          focusYear(Number(event.currentTarget.value));
        }
      });
    },
    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs(scope.id),
        dir: prop("dir"),
        ...getDismissableLayerAttrs(layer),
        style: {
          ...popperStyles.floating,
          ...getDismissableLayerStyle(layer)
        }
      });
    },
    getPresetTriggerProps(props) {
      const value = Array.isArray(props.value) ? props.value : getDateRangePreset(props.value, locale, timeZone, startOfWeek);
      const formatter = new $12a3c853105e5a70$export$ad991b66133851cf(locale, {
        timeZone,
        dateStyle: "long",
        calendar: focusedValue.calendar.identifier
      });
      const valueAsString = value.filter((item) => item != null).map((item) => formatter.format(item.toDate(timeZone)));
      const available = isAvailable2(value);
      return normalize.button({
        ...parts.presetTrigger.attrs(scope.id),
        "aria-label": translations.presetTrigger(valueAsString),
        type: "button",
        disabled: !available || void 0,
        "data-disabled": dataAttr(!available),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive || !available) return;
          send({
            type: "PRESET.CLICK",
            value,
            src: "item-select"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+date-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/date-picker/dist/date-picker.machine.mjs
var { and } = createGuards();
function isDateArrayEqual(a, b) {
  if (a?.length !== b?.length) return false;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) if (!isDateEqual(a[i], b[i])) return false;
  return true;
}
function getValueAsString(value, prop) {
  return value.map((date) => {
    if (date == null) return "";
    return prop("format")(date, {
      locale: prop("locale"),
      timeZone: getTimeZone(prop)
    });
  });
}
var machine = createMachine({
  props({ props }) {
    const locale = props.locale || "en-US";
    const timeZone = props.timeZone || $ad063034c8620db8$export$aa8b41735afcabd2();
    const selectionMode = props.selectionMode || "single";
    const numOfMonths = props.numOfMonths || 1;
    let calendar;
    if (props.createCalendar) {
      const calendarId = new Intl.DateTimeFormat(locale).resolvedOptions().calendar;
      if (calendarId !== "gregory" && calendarId !== "iso8601") calendar = props.createCalendar(calendarId);
    }
    const toTargetCalendar = (date) => {
      if (!calendar) return date;
      if (date.calendar.identifier === calendar.identifier) return date;
      return $d07e34cce18680fd$export$b4a036af3fc0b032(date, calendar);
    };
    const defaultValue = props.defaultValue ? sortDates(props.defaultValue).map((date) => constrainValue(toTargetCalendar(date), props.min, props.max)) : void 0;
    const value = props.value ? sortDates(props.value).map((date) => constrainValue(toTargetCalendar(date), props.min, props.max)) : void 0;
    let focusedValue = props.focusedValue || props.defaultFocusedValue || value?.[0] || defaultValue?.[0] || getTodayDate(timeZone, calendar);
    focusedValue = constrainValue(toTargetCalendar(focusedValue), props.min, props.max);
    const minView = props.minView || "day";
    const maxView = props.maxView || "year";
    const defaultView = clampView(props.defaultView || props.view || minView, minView, maxView);
    return {
      locale,
      numOfMonths,
      selectionMode,
      minView,
      maxView,
      allowOutsideDaySelection: false,
      closeOnSelect: true,
      format(date, { locale: locale2, timeZone: timeZone2 }) {
        return new $12a3c853105e5a70$export$ad991b66133851cf(locale2, {
          timeZone: timeZone2,
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          calendar: calendar?.identifier
        }).format(date.toDate(timeZone2));
      },
      parse(value2, { locale: locale2, timeZone: timeZone2 }) {
        return parseDateString(value2, locale2, timeZone2);
      },
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly,
      focusedValue: typeof props.focusedValue === "undefined" ? void 0 : focusedValue,
      defaultFocusedValue: focusedValue,
      value,
      defaultValue: defaultValue ?? [],
      defaultView,
      positioning: {
        placement: "bottom",
        ...props.positioning
      }
    };
  },
  initialState({ prop }) {
    return prop("inline") || (prop("open") ?? prop("defaultOpen")) ? "open" : "idle";
  },
  refs() {
    return {
      announcer: void 0,
      syncFrame: AnimationFrame.create(),
      focusFrame: AnimationFrame.create(),
      cellFocusFrame: AnimationFrame.create()
    };
  },
  context({ prop, bindable, getContext, getEvent }) {
    return {
      layer: bindable(() => ({ defaultValue: null })),
      focusedValue: bindable(() => ({
        defaultValue: prop("defaultFocusedValue"),
        value: prop("focusedValue"),
        isEqual: isDateEqual,
        hash: (v) => v.toString(),
        sync: true,
        onChange(focusedValue) {
          const context = getContext();
          const view = context.get("view");
          const value = context.get("value");
          const valueAsString = getValueAsString(value, prop);
          prop("onFocusChange")?.({
            value,
            valueAsString,
            view,
            focusedValue
          });
        }
      })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false })),
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        isEqual: isDateArrayEqual,
        hash: (v) => v.map((date) => date?.toString() ?? "").join(","),
        onChange(value) {
          const context = getContext();
          const valueAsString = getValueAsString(value, prop);
          const reason = getEvent().src;
          prop("onValueChange")?.({
            value,
            valueAsString,
            view: context.get("view"),
            reason
          });
        }
      })),
      inputValue: bindable(() => ({
        defaultValue: {
          index: 0,
          value: ""
        },
        isEqual: (a, b) => a.index === b?.index && a.value === b?.value,
        hash: (a) => `${a.index}:${a.value}`
      })),
      activeIndex: bindable(() => ({
        defaultValue: 0,
        sync: true
      })),
      hoveredValue: bindable(() => ({
        defaultValue: null,
        isEqual: isDateEqual
      })),
      today: bindable(() => ({
        defaultValue: prop("timeZone") ? getTodayDate(prop("timeZone")) : null,
        isEqual: isDateEqual
      })),
      view: bindable(() => ({
        defaultValue: prop("defaultView"),
        value: prop("view"),
        onChange(value) {
          prop("onViewChange")?.({ view: value });
        }
      })),
      startValue: bindable(() => {
        const focusedValue = prop("focusedValue") || prop("defaultFocusedValue");
        return {
          defaultValue: alignDate(focusedValue, "start", { months: prop("numOfMonths") }, prop("locale")),
          isEqual: isDateEqual,
          hash: (v) => v.toString()
        };
      }),
      currentPlacement: bindable(() => ({ defaultValue: void 0 })),
      restoreFocus: bindable(() => ({ defaultValue: false }))
    };
  },
  computed: {
    isInteractive: ({ prop, context }) => !prop("disabled") && !context.get("fieldsetDisabled") && !prop("readOnly"),
    visibleDuration: ({ prop }) => ({ months: prop("numOfMonths") }),
    endValue: ({ context, computed }) => getEndDate(context.get("startValue"), computed("visibleDuration")),
    visibleRange: ({ context, computed }) => ({
      start: context.get("startValue"),
      end: computed("endValue")
    }),
    visibleRangeText: ({ context, prop, computed }) => getVisibleRangeText({
      view: context.get("view"),
      startValue: context.get("startValue"),
      endValue: computed("endValue"),
      locale: prop("locale"),
      timeZone: getTimeZone(prop),
      selectionMode: prop("selectionMode")
    }),
    isPreviousVisibleRangeValid: ({ context, prop }) => !isPreviousRangeInvalid(context.get("startValue"), prop("min"), prop("max")),
    isNextVisibleRangeValid: ({ prop, computed }) => !isNextRangeInvalid(computed("endValue"), prop("min"), prop("max")),
    valueAsString: ({ context, prop }) => getValueAsString(context.get("value"), prop)
  },
  effects: ["setupLiveRegion", "trackFormControl"],
  entry: ["setToday"],
  exit: ["cancelFrames"],
  watch({ track, prop, context, action, computed }) {
    track([() => prop("locale")], () => {
      action(["setStartValue", "syncInputElement"]);
    });
    track([() => context.hash("focusedValue")], () => {
      action(["setStartValue", "focusActiveCellIfNeeded"]);
    });
    track([() => context.hash("startValue")], () => {
      action([
        "syncMonthSelectElement",
        "syncYearSelectElement",
        "invokeOnVisibleRangeChange"
      ]);
    });
    track([() => context.hash("inputValue")], () => {
      action(["syncInputValue"]);
    });
    track([() => context.hash("value")], () => {
      action(["syncInputElement"]);
    });
    track([() => computed("valueAsString").toString()], () => {
      action(["announceValueText"]);
    });
    track([() => context.get("view")], () => {
      action(["focusActiveCell"]);
    });
    track([() => prop("open")], () => {
      action(["toggleVisibility"]);
    });
  },
  on: {
    "VALUE.SET": { actions: ["setDateValue", "setFocusedDate"] },
    "VIEW.SET": { actions: ["setView"] },
    "FOCUS.SET": { actions: ["setFocusedDate"] },
    "VALUE.RESET": { actions: ["setInitialValue", "syncInputElement"] },
    "VALUE.CLEAR": { actions: [
      "clearDateValue",
      "clearFocusedDate",
      "setActiveIndexToStart",
      "clearHoveredDate",
      "focusFirstInputElement"
    ] },
    "INPUT.CHANGE": [{
      guard: "isInputValueEmpty",
      actions: [
        "setInputValue",
        "clearDateValue",
        "clearFocusedDate"
      ]
    }, { actions: ["setInputValue", "focusParsedDate"] }],
    "INPUT.ENTER": { actions: ["focusParsedDate", "selectFocusedDate"] },
    "INPUT.FOCUS": { actions: ["setActiveIndex"] },
    "INPUT.BLUR": [{
      guard: "shouldFixOnBlur",
      actions: ["setActiveIndexToStart", "selectParsedDate"]
    }, { actions: ["setActiveIndexToStart"] }],
    "PRESET.CLICK": [{
      guard: "isOpenControlled",
      actions: ["setDateValue", "setFocusedDate"]
    }, {
      target: "focused",
      actions: [
        "setDateValue",
        "setFocusedDate",
        "focusInputElement"
      ]
    }],
    "GOTO.NEXT": [
      {
        guard: "isYearView",
        actions: ["focusNextDecade", "announceVisibleRange"]
      },
      {
        guard: "isMonthView",
        actions: ["focusNextYear", "announceVisibleRange"]
      },
      { actions: ["focusNextPage"] }
    ],
    "GOTO.PREV": [
      {
        guard: "isYearView",
        actions: ["focusPreviousDecade", "announceVisibleRange"]
      },
      {
        guard: "isMonthView",
        actions: ["focusPreviousYear", "announceVisibleRange"]
      },
      { actions: ["focusPreviousPage"] }
    ]
  },
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: [
            "resetView",
            "focusFirstSelectedDate",
            "setInitialFocus"
          ]
        },
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "resetView",
            "focusFirstSelectedDate",
            "setInitialFocus",
            "invokeOnOpen"
          ]
        }],
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "resetView",
            "focusFirstSelectedDate",
            "setInitialFocus",
            "invokeOnOpen"
          ]
        }]
      }
    },
    focused: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: [
            "resetView",
            "focusFirstSelectedDate",
            "setInitialFocus"
          ]
        },
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "resetView",
            "focusFirstSelectedDate",
            "setInitialFocus",
            "invokeOnOpen"
          ]
        }],
        OPEN: [{
          guard: "isOpenControlled",
          actions: ["invokeOnOpen"]
        }, {
          target: "open",
          actions: [
            "resetView",
            "focusFirstSelectedDate",
            "setInitialFocus",
            "invokeOnOpen"
          ]
        }]
      }
    },
    open: {
      tags: ["open"],
      entry: ["resumeRangeSelection"],
      effects: ["trackPopup", "trackPositioning"],
      exit: ["clearHoveredDate"],
      on: {
        "CONTROLLED.CLOSE": [
          {
            guard: and("shouldRestoreFocus", "isInteractOutsideEvent"),
            target: "focused",
            actions: ["restoreFocusToTrigger"]
          },
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: ["restoreFocusToInput"]
          },
          { target: "idle" }
        ],
        "PRESET.CLICK": [
          {
            guard: "isInline",
            actions: ["setDateValue", "setFocusedDate"]
          },
          {
            guard: "isOpenControlled",
            actions: [
              "setDateValue",
              "setFocusedDate",
              "invokeOnClose"
            ]
          },
          {
            target: "focused",
            actions: [
              "setDateValue",
              "setFocusedDate",
              "invokeOnClose",
              "focusInputElement"
            ]
          }
        ],
        "CELL.CLICK": [
          {
            guard: "isAboveMinView",
            actions: ["setFocusedValueForView", "setPreviousView"]
          },
          {
            guard: and("isRangePicker", "hasSelectedRange"),
            actions: [
              "setActiveIndexToStart",
              "resetSelection",
              "setActiveIndexToEnd"
            ]
          },
          {
            guard: and("isRangePicker", "isSelectingEndDate", "closeOnSelect", "isOpenControlled"),
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose",
              "setRestoreFocus"
            ]
          },
          {
            guard: and("isRangePicker", "isSelectingEndDate", "closeOnSelect"),
            target: "focused",
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose",
              "restoreFocusToInput"
            ]
          },
          {
            guard: and("isRangePicker", "isSelectingEndDate"),
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate"
            ]
          },
          {
            guard: "isRangePicker",
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "setActiveIndexToEnd"
            ]
          },
          {
            guard: and("isMultiPicker", "canSelectDate"),
            actions: ["setFocusedDate", "toggleSelectedDate"]
          },
          {
            guard: "isMultiPicker",
            actions: ["setFocusedDate"]
          },
          {
            guard: and("closeOnSelect", "isOpenControlled"),
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "invokeOnClose"
            ]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "invokeOnClose",
              "restoreFocusToInput"
            ]
          },
          { actions: ["setFocusedDate", "setSelectedDate"] }
        ],
        "CELL.POINTER_MOVE": [{
          guard: and("isRangePicker", "isSelectingEndDate", "isDayPointerMoveOutsideVisibleMonth"),
          actions: ["setHoveredDate"]
        }, {
          guard: and("isRangePicker", "isSelectingEndDate"),
          actions: ["setHoveredDate", "setFocusedDate"]
        }],
        "TABLE.POINTER_LEAVE": {
          guard: "isRangePicker",
          actions: ["clearHoveredDate"]
        },
        "TABLE.POINTER_DOWN": { actions: ["disableTextSelection"] },
        "TABLE.POINTER_UP": { actions: ["enableTextSelection"] },
        "TABLE.ESCAPE": [{
          guard: "isOpenControlled",
          actions: ["focusFirstSelectedDate", "invokeOnClose"]
        }, {
          target: "focused",
          actions: [
            "focusFirstSelectedDate",
            "invokeOnClose",
            "restoreFocusToTrigger"
          ]
        }],
        "TABLE.ENTER": [
          {
            guard: "isAboveMinView",
            actions: ["setPreviousView"]
          },
          {
            guard: and("isRangePicker", "hasSelectedRange"),
            actions: [
              "setActiveIndexToStart",
              "resetSelection",
              "setActiveIndexToEnd",
              "focusNextDay",
              "previewFocusedDate"
            ]
          },
          {
            guard: and("isRangePicker", "isSelectingEndDate", "closeOnSelect", "isOpenControlled"),
            actions: [
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose"
            ]
          },
          {
            guard: and("isRangePicker", "isSelectingEndDate", "closeOnSelect"),
            target: "focused",
            actions: [
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose",
              "restoreFocusToInput"
            ]
          },
          {
            guard: and("isRangePicker", "isSelectingEndDate"),
            actions: [
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate"
            ]
          },
          {
            guard: "isRangePicker",
            actions: [
              "setSelectedDate",
              "setActiveIndexToEnd",
              "focusNextDay",
              "previewFocusedDate"
            ]
          },
          {
            guard: and("isMultiPicker", "canSelectDate"),
            actions: ["toggleSelectedDate"]
          },
          { guard: "isMultiPicker" },
          {
            guard: and("closeOnSelect", "isOpenControlled"),
            actions: ["selectFocusedDate", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: [
              "selectFocusedDate",
              "invokeOnClose",
              "restoreFocusToInput"
            ]
          },
          { actions: ["selectFocusedDate"] }
        ],
        "TABLE.ARROW_RIGHT": [
          {
            guard: "isMonthView",
            actions: ["focusNextMonth", "previewFocusedDate"]
          },
          {
            guard: "isYearView",
            actions: ["focusNextYear", "previewFocusedDate"]
          },
          { actions: ["focusNextDay", "previewFocusedDate"] }
        ],
        "TABLE.ARROW_LEFT": [
          {
            guard: "isMonthView",
            actions: ["focusPreviousMonth", "previewFocusedDate"]
          },
          {
            guard: "isYearView",
            actions: ["focusPreviousYear", "previewFocusedDate"]
          },
          { actions: ["focusPreviousDay", "previewFocusedDate"] }
        ],
        "TABLE.ARROW_UP": [
          {
            guard: "isMonthView",
            actions: ["focusPreviousMonthColumn", "previewFocusedDate"]
          },
          {
            guard: "isYearView",
            actions: ["focusPreviousYearColumn", "previewFocusedDate"]
          },
          { actions: ["focusPreviousWeek", "previewFocusedDate"] }
        ],
        "TABLE.ARROW_DOWN": [
          {
            guard: "isMonthView",
            actions: ["focusNextMonthColumn", "previewFocusedDate"]
          },
          {
            guard: "isYearView",
            actions: ["focusNextYearColumn", "previewFocusedDate"]
          },
          { actions: ["focusNextWeek", "previewFocusedDate"] }
        ],
        "TABLE.PAGE_UP": { actions: ["focusPreviousSection", "previewFocusedDate"] },
        "TABLE.PAGE_DOWN": { actions: ["focusNextSection", "previewFocusedDate"] },
        "TABLE.HOME": [
          {
            guard: "isMonthView",
            actions: ["focusFirstMonth", "previewFocusedDate"]
          },
          {
            guard: "isYearView",
            actions: ["focusFirstYear", "previewFocusedDate"]
          },
          { actions: ["focusSectionStart", "previewFocusedDate"] }
        ],
        "TABLE.END": [
          {
            guard: "isMonthView",
            actions: ["focusLastMonth", "previewFocusedDate"]
          },
          {
            guard: "isYearView",
            actions: ["focusLastYear", "previewFocusedDate"]
          },
          { actions: ["focusSectionEnd", "previewFocusedDate"] }
        ],
        "TRIGGER.CLICK": [{
          guard: "isOpenControlled",
          actions: ["invokeOnClose"]
        }, {
          target: "focused",
          actions: ["invokeOnClose"]
        }],
        "VIEW.TOGGLE": { actions: ["setNextView"] },
        INTERACT_OUTSIDE: [
          {
            guard: "isOpenControlled",
            actions: ["setActiveIndexToStart", "invokeOnClose"]
          },
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: [
              "setActiveIndexToStart",
              "invokeOnClose",
              "restoreFocusToTrigger"
            ]
          },
          {
            target: "idle",
            actions: ["setActiveIndexToStart", "invokeOnClose"]
          }
        ],
        CLOSE: [{
          guard: "isOpenControlled",
          actions: ["setActiveIndexToStart", "invokeOnClose"]
        }, {
          target: "idle",
          actions: ["setActiveIndexToStart", "invokeOnClose"]
        }]
      }
    }
  },
  implementations: {
    guards: {
      isAboveMinView: ({ context, prop }) => isAboveMinView(context.get("view"), prop("minView")),
      isMonthView: ({ context, event }) => (event.view || context.get("view")) === "month",
      isYearView: ({ context, event }) => (event.view || context.get("view")) === "year",
      isRangePicker: ({ prop }) => prop("selectionMode") === "range",
      hasSelectedRange: ({ context }) => context.get("value").length === 2,
      isMultiPicker: ({ prop }) => prop("selectionMode") === "multiple",
      canSelectDate: (params) => {
        const { context, prop, event } = params;
        const maxSelectedDates = prop("maxSelectedDates");
        if (maxSelectedDates == null) return true;
        const existingValues = context.get("value");
        const currentValue = normalizeValue(params, event.value ?? context.get("focusedValue"));
        if (existingValues.some((date) => isDateEqual(date, currentValue))) return true;
        return existingValues.length < maxSelectedDates;
      },
      shouldRestoreFocus: ({ context }) => !!context.get("restoreFocus"),
      isSelectingEndDate: ({ context }) => context.get("activeIndex") === 1,
      closeOnSelect: ({ prop }) => !!prop("closeOnSelect"),
      isOpenControlled: ({ prop }) => prop("open") != void 0 || !!prop("inline"),
      isInline: ({ prop }) => !!prop("inline"),
      isInteractOutsideEvent: ({ event }) => event.previousEvent?.type === "INTERACT_OUTSIDE",
      isInputValueEmpty: ({ event }) => event.value.trim() === "",
      shouldFixOnBlur: ({ event }) => !!event.fixOnBlur,
      isDayPointerMoveOutsideVisibleMonth: ({ event }) => event.cell === "day" && event.outsideRange === true
    },
    effects: {
      trackPositioning({ context, prop, scope }) {
        if (prop("inline")) return;
        if (!context.get("currentPlacement")) context.set("currentPlacement", prop("positioning").placement);
        const anchorEl = getControlEl(scope);
        const getPositionerEl$1 = () => getPositionerEl(scope);
        return getPlacement(anchorEl, getPositionerEl$1, {
          ...prop("positioning"),
          defer: true,
          onComplete(data) {
            context.set("currentPlacement", data.placement);
          }
        });
      },
      setupLiveRegion({ scope, refs }) {
        const doc = scope.getDoc();
        refs.set("announcer", createLiveRegion({
          level: "assertive",
          document: doc
        }));
        return () => refs.get("announcer")?.destroy?.();
      },
      trackFormControl({ context, scope, send }) {
        return trackFormControl(getInputEls(scope)[0], {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            send({
              type: "VALUE.RESET",
              src: "form-reset"
            });
          }
        });
      },
      trackPopup({ scope, send, context, prop }) {
        if (prop("inline")) return;
        return trackPopup(() => getContentEl(scope), () => ({
          type: "popover",
          modal: false,
          manageFocus: false,
          id: scope.id,
          parentId: prop("parentId"),
          getRootNode: scope.getRootNode,
          getTriggerEls: () => [
            ...getInputEls(scope),
            getTriggerEl(scope),
            getClearTriggerEl(scope)
          ],
          persistentElements: prop("persistentElements"),
          onLayerChange: (layer) => context.set("layer", layer),
          onDismiss(details) {
            const { reason } = details;
            if (reason === "escape-key") {
              send({
                type: "TABLE.ESCAPE",
                src: "escape-key",
                focusVisible: true
              });
              return;
            }
            if (isDismissedFromOutside(details)) context.set("restoreFocus", !(details.focusable || details.contextmenu));
            send({
              type: "INTERACT_OUTSIDE",
              src: reason,
              focusVisible: false
            });
          }
        }));
      }
    },
    actions: {
      setNextView({ context, prop }) {
        const nextView = getNextView(context.get("view"), prop("minView"), prop("maxView"));
        context.set("view", nextView);
      },
      setPreviousView({ context, prop }) {
        const prevView = getPreviousView(context.get("view"), prop("minView"), prop("maxView"));
        context.set("view", prevView);
      },
      setView({ context, event }) {
        context.set("view", event.view);
      },
      setRestoreFocus({ context }) {
        context.set("restoreFocus", true);
      },
      announceValueText({ context, prop, refs }) {
        const value = context.get("value");
        const locale = prop("locale");
        const timeZone = getTimeZone(prop);
        let announceText;
        if (prop("selectionMode") === "range") {
          const [startDate, endDate] = value;
          if (startDate && endDate) announceText = formatSelectedDate(startDate, endDate, locale, timeZone);
          else if (startDate) announceText = formatSelectedDate(startDate, null, locale, timeZone);
          else if (endDate) announceText = formatSelectedDate(endDate, null, locale, timeZone);
          else announceText = "";
        } else announceText = value.map((date) => formatSelectedDate(date, null, locale, timeZone)).filter(Boolean).join(",");
        refs.get("announcer")?.announce(announceText, 3e3);
      },
      announceVisibleRange({ computed, refs }) {
        const { formatted } = computed("visibleRangeText");
        refs.get("announcer")?.announce(formatted);
      },
      disableTextSelection({ scope }) {
        disableTextSelection({
          target: getContentEl(scope),
          doc: scope.getDoc()
        });
      },
      enableTextSelection({ scope }) {
        restoreTextSelection({
          doc: scope.getDoc(),
          target: getContentEl(scope)
        });
      },
      focusFirstSelectedDate(params) {
        const { context } = params;
        if (!context.get("value").length) return;
        setFocusedValue(params, context.get("value")[0]);
      },
      syncInputElement({ scope, computed, refs }) {
        refs.get("syncFrame").request(() => {
          getInputEls(scope).forEach((inputEl, index) => {
            dispatchInputValueEvent(inputEl, { value: computed("valueAsString")[index] || "" });
          });
        });
      },
      setFocusedDate(params) {
        const { event } = params;
        setFocusedValue(params, Array.isArray(event.value) ? event.value[0] : event.value);
      },
      setFocusedValueForView(params) {
        const { context, event } = params;
        setFocusedValue(params, context.get("focusedValue").set({ [context.get("view")]: event.value }));
      },
      focusNextMonth(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").add({ months: 1 }));
      },
      focusPreviousMonth(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ months: 1 }));
      },
      setDateValue({ context, event, prop }) {
        if (!Array.isArray(event.value)) return;
        const value = event.value.map((date) => constrainValue(date, prop("min"), prop("max")));
        if (!isAvailable(value, prop)) return;
        context.set("value", value);
      },
      clearDateValue({ context, event, prop }) {
        if (prop("selectionMode") === "range" && event.index != null) {
          const values = Array.from(context.get("value"));
          values[event.index] = void 0;
          context.set("value", values.some(Boolean) ? values : []);
          return;
        }
        context.set("value", []);
      },
      setInitialValue({ context }) {
        context.set("value", context.initial("value") ?? []);
      },
      setSelectedDate(params) {
        const { context, event } = params;
        const values = Array.from(context.get("value"));
        const activeIndex = context.get("activeIndex");
        const existingValue = values[activeIndex];
        const newValue = normalizeValue(params, event.value ?? context.get("focusedValue"));
        values[activeIndex] = preserveTime(existingValue, newValue);
        context.set("value", adjustStartAndEndDate(values));
      },
      resetSelection(params) {
        const { context, event } = params;
        const existingValue = context.get("value")[0];
        const newValue = normalizeValue(params, event.value ?? context.get("focusedValue"));
        context.set("value", [preserveTime(existingValue, newValue)]);
      },
      toggleSelectedDate(params) {
        const { context, event } = params;
        const currentValue = normalizeValue(params, event.value ?? context.get("focusedValue"));
        const existingValues = context.get("value");
        const index = existingValues.findIndex((date) => isDateEqual(date, currentValue));
        if (index === -1) {
          const values = [...existingValues, currentValue];
          context.set("value", sortDates(values));
        } else {
          const values = Array.from(existingValues);
          values.splice(index, 1);
          context.set("value", sortDates(values));
        }
      },
      setToday({ context, prop }) {
        context.set("today", getTodayDate(getTimeZone(prop), context.get("focusedValue").calendar));
      },
      setHoveredDate({ context, event }) {
        context.set("hoveredValue", event.value);
      },
      clearHoveredDate({ context }) {
        context.set("hoveredValue", null);
      },
      selectFocusedDate({ context, computed, prop }) {
        const values = Array.from(context.get("value"));
        const activeIndex = context.get("activeIndex");
        const existingValue = values[activeIndex];
        const newValue = context.get("focusedValue").copy();
        values[activeIndex] = preserveTime(existingValue, newValue);
        const nextValues = adjustStartAndEndDate(values);
        if (isAvailable(nextValues, prop)) context.set("value", nextValues);
        const valueAsString = computed("valueAsString");
        context.set("inputValue", {
          index: activeIndex,
          value: valueAsString[activeIndex]
        });
      },
      focusPreviousDay(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ days: 1 }));
      },
      focusNextDay(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").add({ days: 1 }));
      },
      focusPreviousWeek(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ weeks: 1 }));
      },
      focusNextWeek(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").add({ weeks: 1 }));
      },
      focusNextPage(params) {
        const { context, computed, prop } = params;
        setAdjustedValue(params, getNextPage(context.get("focusedValue"), context.get("startValue"), computed("visibleDuration"), prop("locale"), prop("min"), prop("max")));
      },
      focusPreviousPage(params) {
        const { context, computed, prop } = params;
        setAdjustedValue(params, getPreviousPage(context.get("focusedValue"), context.get("startValue"), computed("visibleDuration"), prop("locale"), prop("min"), prop("max")));
      },
      focusSectionStart(params) {
        const { context } = params;
        setFocusedValue(params, context.get("startValue").copy());
      },
      focusSectionEnd(params) {
        const { computed } = params;
        setFocusedValue(params, computed("endValue").copy());
      },
      focusNextSection(params) {
        const { context, event, computed, prop } = params;
        const nextSection = getNextSection(context.get("focusedValue"), context.get("startValue"), event.larger, computed("visibleDuration"), prop("locale"), prop("min"), prop("max"));
        if (!nextSection) return;
        setAdjustedValue(params, nextSection);
      },
      focusPreviousSection(params) {
        const { context, event, computed, prop } = params;
        const previousSection = getPreviousSection(context.get("focusedValue"), context.get("startValue"), event.larger, computed("visibleDuration"), prop("locale"), prop("min"), prop("max"));
        if (!previousSection) return;
        setAdjustedValue(params, previousSection);
      },
      focusNextYear(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").add({ years: 1 }));
      },
      focusPreviousYear(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ years: 1 }));
      },
      focusNextDecade(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").add({ years: 10 }));
      },
      focusPreviousDecade(params) {
        const { context } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ years: 10 }));
      },
      clearFocusedDate(params) {
        const { context, prop } = params;
        const calendar = context.get("focusedValue").calendar;
        setFocusedValue(params, getTodayDate(getTimeZone(prop), calendar));
      },
      focusPreviousMonthColumn(params) {
        const { context, event } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ months: event.columns }));
      },
      focusNextMonthColumn(params) {
        const { context, event } = params;
        setFocusedValue(params, context.get("focusedValue").add({ months: event.columns }));
      },
      focusPreviousYearColumn(params) {
        const { context, event } = params;
        setFocusedValue(params, context.get("focusedValue").subtract({ years: event.columns }));
      },
      focusNextYearColumn(params) {
        const { context, event } = params;
        setFocusedValue(params, context.get("focusedValue").add({ years: event.columns }));
      },
      focusFirstMonth(params) {
        const { context } = params;
        const focused = context.get("focusedValue");
        const minMonth = focused.calendar.getMinimumMonthInYear?.(focused) ?? 1;
        setFocusedValue(params, focused.set({ month: minMonth }));
      },
      focusLastMonth(params) {
        const { context } = params;
        const focused = context.get("focusedValue");
        const maxMonth = focused.calendar.getMonthsInYear(focused);
        setFocusedValue(params, focused.set({ month: maxMonth }));
      },
      focusFirstYear(params) {
        const { context } = params;
        const range = getDecadeRange(context.get("focusedValue").year);
        setFocusedValue(params, context.get("focusedValue").set({ year: range[0] }));
      },
      focusLastYear(params) {
        const { context } = params;
        const range = getDecadeRange(context.get("focusedValue").year);
        setFocusedValue(params, context.get("focusedValue").set({ year: range[range.length - 1] }));
      },
      setActiveIndex({ context, event }) {
        context.set("activeIndex", event.index);
      },
      setActiveIndexToEnd({ context }) {
        context.set("activeIndex", 1);
      },
      setActiveIndexToStart({ context }) {
        context.set("activeIndex", 0);
      },
      resumeRangeSelection({ context, prop }) {
        if (prop("selectionMode") === "range" && context.get("value").length === 1) context.set("activeIndex", 1);
      },
      setInitialFocus({ scope, context, event, refs, prop }) {
        if (event.src === "input-click") return;
        const initialFocusEl = prop("initialFocusEl");
        refs.get("cellFocusFrame").request(() => {
          const initialEl = typeof initialFocusEl === "function" ? initialFocusEl() : initialFocusEl;
          if (initialEl === false) return;
          (initialEl ?? getFocusedCell(scope, context.get("view")))?.focus({ preventScroll: true });
        });
      },
      focusActiveCell({ scope, context, event, refs }) {
        if (event.src === "input-click") return;
        refs.get("cellFocusFrame").request(() => {
          const view = context.get("view");
          getFocusedCell(scope, view)?.focus({ preventScroll: true });
        });
      },
      focusActiveCellIfNeeded({ scope, context, event, refs }) {
        if (!event.focus) return;
        refs.get("cellFocusFrame").request(() => {
          const view = context.get("view");
          getFocusedCell(scope, view)?.focus({ preventScroll: true });
        });
      },
      previewFocusedDate({ context, prop }) {
        if (prop("selectionMode") !== "range" || context.get("activeIndex") !== 1) return;
        const focusedValue = context.get("focusedValue");
        const canEnd = isAvailable([context.get("value")[0], focusedValue], prop);
        context.set("hoveredValue", canEnd ? focusedValue.copy() : null);
      },
      restoreFocusToTrigger({ scope, event, refs, prop }) {
        const finalFocusEl = prop("finalFocusEl");
        if (finalFocusEl === false) return;
        const contentEl = getContentEl(scope);
        const focusOptions = getReturnFocusOptions(event);
        refs.get("focusFrame").request(() => {
          if (isFocusOutside(scope.getActiveElement(), [contentEl])) return;
          (finalFocusEl?.() ?? getTriggerEl(scope))?.focus(focusOptions);
        });
      },
      focusFirstInputElement({ scope, event, refs }) {
        if (event.focus === false) return;
        refs.get("focusFrame").request(() => {
          const [inputEl] = getInputEls(scope);
          (inputEl ?? getTriggerEl(scope))?.focus({ preventScroll: true });
        });
      },
      focusInputElement({ scope, refs }) {
        refs.get("focusFrame").request(() => focusInputEl(scope));
      },
      cancelFrames({ refs }) {
        refs.get("syncFrame").cancel();
        refs.get("focusFrame").cancel();
        refs.get("cellFocusFrame").cancel();
      },
      restoreFocusToInput({ scope, refs, prop }) {
        const finalFocusEl = prop("finalFocusEl");
        if (finalFocusEl === false) return;
        const contentEl = getContentEl(scope);
        refs.get("focusFrame").request(() => {
          if (isFocusOutside(scope.getActiveElement(), [contentEl])) return;
          const element = finalFocusEl?.();
          if (element) element.focus({ preventScroll: true });
          else focusInputEl(scope);
        });
      },
      syncMonthSelectElement({ scope, context }) {
        const monthSelectEl = getMonthSelectEl(scope);
        setElementValue(monthSelectEl, context.get("startValue").month.toString());
      },
      syncYearSelectElement({ scope, context }) {
        const yearSelectEl = getYearSelectEl(scope);
        setElementValue(yearSelectEl, context.get("startValue").year.toString());
      },
      setInputValue({ context, event }) {
        if (context.get("activeIndex") !== event.index) return;
        context.set("inputValue", {
          index: event.index,
          value: event.value
        });
      },
      syncInputValue({ scope, context }) {
        const { index, value } = context.get("inputValue");
        queueMicrotask(() => {
          setElementValue(getInputEls(scope)[index], value);
        });
      },
      focusParsedDate(params) {
        const { event, prop } = params;
        if (event.index == null) return;
        const date = prop("parse")(event.value, {
          locale: prop("locale"),
          timeZone: getTimeZone(prop)
        });
        if (!date || !isValidDate(date)) return;
        setFocusedValue(params, date);
      },
      selectParsedDate({ context, event, prop }) {
        if (event.index == null) return;
        let date = prop("parse")(event.value, {
          locale: prop("locale"),
          timeZone: getTimeZone(prop)
        });
        if (!date || !isValidDate(date)) {
          if (event.value) date = context.get("focusedValue").copy();
        }
        if (!date) return;
        date = constrainValue(date, prop("min"), prop("max"));
        const values = Array.from(context.get("value"));
        values[event.index] = preserveTime(values[event.index], date);
        const adjustedValues = adjustStartAndEndDate(values);
        const nextValues = isAvailable(adjustedValues, prop) ? adjustedValues : context.get("value");
        context.set("value", nextValues);
        const valueAsString = getValueAsString(nextValues, prop);
        context.set("inputValue", {
          index: event.index,
          value: valueAsString[event.index] ?? ""
        });
      },
      resetView({ context }) {
        context.set("view", context.initial("view"));
      },
      setStartValue({ context, computed, prop }) {
        const focusedValue = context.get("focusedValue");
        if (!isDateOutsideRange(focusedValue, context.get("startValue"), computed("endValue"))) return;
        const startValue = alignDate(focusedValue, "start", { months: prop("numOfMonths") }, prop("locale"));
        context.set("startValue", startValue);
      },
      invokeOnOpen({ prop, context, event }) {
        if (prop("inline")) return;
        prop("onOpenChange")?.({
          open: true,
          value: context.get("value"),
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnClose({ prop, context, event }) {
        if (prop("inline")) return;
        prop("onOpenChange")?.({
          open: false,
          value: context.get("value"),
          reason: getOpenChangeReason(event)
        });
      },
      invokeOnVisibleRangeChange({ prop, context, computed }) {
        prop("onVisibleRangeChange")?.({
          view: context.get("view"),
          visibleRange: computed("visibleRange")
        });
      },
      toggleVisibility({ event, send, prop }) {
        send({
          type: prop("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: event
        });
      }
    }
  }
});
function getOpenChangeReason(event) {
  return event.src;
}
var normalizeValue = (ctx, value) => {
  const { context, prop } = ctx;
  const view = context.get("view");
  let dateValue = typeof value === "number" ? context.get("focusedValue").set({ [view]: value }) : value;
  eachView((view2) => {
    if (isBelowMinView(view2, prop("minView"))) dateValue = dateValue.set({ [view2]: view2 === "day" ? 1 : 0 });
  });
  return dateValue;
};
var preserveTime = (existingDate, newDate) => {
  if (!existingDate || !("hour" in existingDate)) return newDate;
  const isZoned = "timeZone" in existingDate;
  let dateWithTime = newDate;
  if (!("hour" in newDate)) {
    if (isZoned) dateWithTime = $d07e34cce18680fd$export$84c95a83c799e074($d07e34cce18680fd$export$b21e0b124e224484(newDate), existingDate.timeZone);
    else dateWithTime = $d07e34cce18680fd$export$b21e0b124e224484(newDate);
  }
  return dateWithTime.set({
    hour: existingDate.hour,
    minute: existingDate.minute,
    second: existingDate.second,
    millisecond: existingDate.millisecond
  });
};
function setFocusedValue(ctx, mixedValue) {
  const { context, prop, computed } = ctx;
  if (!mixedValue) return;
  const value = normalizeValue(ctx, mixedValue);
  if (isDateEqual(context.get("focusedValue"), value)) return;
  const adjustedValue = getAdjustedDateFn(computed("visibleDuration"), prop("locale"), prop("min"), prop("max"))({
    focusedDate: value,
    startDate: context.get("startValue")
  });
  context.set("startValue", adjustedValue.startDate);
  context.set("focusedValue", adjustedValue.focusedDate);
}
function setAdjustedValue(ctx, value) {
  const { context } = ctx;
  context.set("startValue", value.startDate);
  const focusedValue = context.get("focusedValue");
  if (isDateEqual(focusedValue, value.focusedDate)) return;
  context.set("focusedValue", value.focusedDate);
}
function getReturnFocusOptions(event) {
  const focusVisible = event.focusVisible ?? event.previousEvent?.focusVisible;
  return focusVisible == null ? { preventScroll: true } : {
    preventScroll: true,
    focusVisible
  };
}
function isAvailable(values, prop) {
  if (prop("minView") !== "day") return true;
  return isSelectionAvailable(values, {
    unavailable: prop("unavailable"),
    locale: prop("locale"),
    range: prop("selectionMode") === "range",
    allowUnavailableInRange: prop("allowUnavailableInRange")
  });
}

// ../node_modules/.pnpm/@zag-js+date-picker@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/date-picker/dist/date-picker.parse.mjs
function parse(value) {
  if (Array.isArray(value)) return value.map((v) => parse(v));
  if (value instanceof Date) return new $2aaf608024c21ca1$export$99faa760c7908e4f(value.getFullYear(), value.getMonth() + 1, value.getDate());
  return $58246871e4652552$export$6b862160d295c8e(value);
}

// components/date-picker.ts
var pickViewLabel = (view, day, month, year) => view === "year" ? year ?? "" : view === "month" ? month ?? "" : day ?? "";
var formatWeek = (template, n) => template.split("__N__").join(String(n));
function buildZagDatePickerTranslations(m) {
  const t = {};
  if (m.content) t.content = m.content;
  if (m.monthSelect) t.monthSelect = m.monthSelect;
  if (m.yearSelect) t.yearSelect = m.yearSelect;
  if (m.clearTrigger) t.clearTrigger = m.clearTrigger;
  if (m.weekColumnHeader) t.weekColumnHeader = m.weekColumnHeader;
  if (m.weekNumber) t.weekNumberCell = (n) => formatWeek(m.weekNumber, n);
  if (m.openCalendar && m.closeCalendar) {
    t.trigger = (open) => open ? m.closeCalendar : m.openCalendar;
  }
  if (m.viewTriggerDay || m.viewTriggerMonth || m.viewTriggerYear) {
    t.viewTrigger = (view) => pickViewLabel(
      view,
      m.viewTriggerDay,
      m.viewTriggerMonth,
      m.viewTriggerYear
    );
  }
  if (m.previousTriggerDay || m.previousTriggerMonth || m.previousTriggerYear) {
    t.previousTrigger = (view) => pickViewLabel(
      view,
      m.previousTriggerDay,
      m.previousTriggerMonth,
      m.previousTriggerYear
    );
  }
  if (m.nextTriggerDay || m.nextTriggerMonth || m.nextTriggerYear) {
    t.nextTrigger = (view) => pickViewLabel(
      view,
      m.nextTriggerDay,
      m.nextTriggerMonth,
      m.nextTriggerYear
    );
  }
  if (m.placeholderDay && m.placeholderMonth && m.placeholderYear) {
    t.placeholder = () => ({
      day: m.placeholderDay,
      month: m.placeholderMonth,
      year: m.placeholderYear
    });
  }
  return t;
}
function applyInputAriaIfNeeded(el, inputs, selectionMode) {
  if (selectionMode === "range" || el.querySelector("[data-date-picker-label]")) {
    return;
  }
  let tr = null;
  const raw = el.dataset.translation;
  if (raw) {
    try {
      tr = JSON.parse(raw);
    } catch {
      tr = null;
    }
  }
  const value = tr?.input;
  if (!value) return;
  for (const input of inputs) {
    if (!input.getAttribute("aria-labelledby")) {
      input.setAttribute("aria-label", value);
    }
  }
}
var parts2 = anatomy.build();
var DatePicker = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("date-picker", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  getDayView = () => this.el.querySelector("[data-date-picker-day-view]");
  getMonthView = () => this.el.querySelector("[data-date-picker-month-view]");
  getYearView = () => this.el.querySelector("[data-date-picker-year-view]");
  ensureTableRow(tbody, rowIndex) {
    let tr = tbody.children[rowIndex];
    if (!tr || tr.tagName !== "TR") {
      tr = this.doc.createElement("tr");
      const ref = tbody.children[rowIndex] ?? null;
      tbody.insertBefore(tr, ref);
    }
    return tr;
  }
  ensureTableCell(tr, cellIndex, cellKey) {
    let td = tr.children[cellIndex];
    if (td && (td.tagName !== "TD" || td.dataset.dateCell !== cellKey)) {
      td.remove();
      td = void 0;
    }
    if (!td) {
      td = this.doc.createElement("td");
      td.dataset.dateCell = cellKey;
      const trigger2 = this.doc.createElement("div");
      td.appendChild(trigger2);
      const ref = tr.children[cellIndex] ?? null;
      tr.insertBefore(td, ref);
    }
    const trigger = td.querySelector("div");
    return { td, trigger };
  }
  trimTableRows(tbody, rowCount) {
    while (tbody.children.length > rowCount) {
      tbody.lastElementChild?.remove();
    }
  }
  trimTableCells(tr, cellCount) {
    while (tr.children.length > cellCount) {
      tr.lastElementChild?.remove();
    }
  }
  renderDayTableHeader = () => {
    const dayView = this.getDayView();
    const thead = dayView?.querySelector("thead");
    if (!thead || !this.api.weekDays) return;
    let tr = thead.querySelector("tr");
    if (!tr || tr.children.length !== this.api.weekDays.length) {
      tr = this.doc.createElement("tr");
      thead.replaceChildren(tr);
      this.api.weekDays.forEach(() => {
        const th = this.doc.createElement("th");
        th.scope = "col";
        tr.appendChild(th);
      });
    }
    this.spreadProps(tr, this.api.getTableRowProps({ view: "day" }));
    this.api.weekDays.forEach((day, index) => {
      const th = tr.children[index];
      th.setAttribute("aria-label", day.long);
      if (th.textContent !== day.narrow) {
        th.textContent = day.narrow;
      }
    });
  };
  renderDayTableBody = () => {
    const dayView = this.getDayView();
    const tbody = dayView?.querySelector("tbody");
    if (!tbody) return;
    this.spreadProps(tbody, this.api.getTableBodyProps({ view: "day" }));
    if (!this.api.weeks) {
      tbody.replaceChildren();
      return;
    }
    const weeks = this.api.weeks;
    this.trimTableRows(tbody, weeks.length);
    weeks.forEach((week, weekIndex) => {
      const tr = this.ensureTableRow(tbody, weekIndex);
      this.spreadProps(tr, this.api.getTableRowProps({ view: "day" }));
      this.trimTableCells(tr, week.length);
      week.forEach((value, cellIndex) => {
        const cellKey = `${value.year}-${value.month}-${value.day}`;
        const { td, trigger } = this.ensureTableCell(tr, cellIndex, cellKey);
        this.spreadProps(td, this.api.getDayTableCellProps({ value }));
        this.spreadProps(trigger, this.api.getDayTableCellTriggerProps({ value }));
        const label = String(value.day);
        if (trigger.textContent !== label) {
          trigger.textContent = label;
        }
      });
    });
  };
  renderMonthTableBody = () => {
    const monthView = this.getMonthView();
    const tbody = monthView?.querySelector("tbody");
    if (!tbody) return;
    this.spreadProps(tbody, this.api.getTableBodyProps({ view: "month" }));
    const monthsGrid = this.api.getMonthsGrid({ columns: 4, format: "short" });
    this.trimTableRows(tbody, monthsGrid.length);
    monthsGrid.forEach((months, rowIndex) => {
      const tr = this.ensureTableRow(tbody, rowIndex);
      this.spreadProps(tr, this.api.getTableRowProps());
      this.trimTableCells(tr, months.length);
      months.forEach((month, cellIndex) => {
        const cellKey = `${this.api.visibleRange.start.year}-${month.value}`;
        const { td, trigger } = this.ensureTableCell(tr, cellIndex, cellKey);
        this.spreadProps(td, this.api.getMonthTableCellProps({ ...month, columns: 4 }));
        this.spreadProps(trigger, this.api.getMonthTableCellTriggerProps({ ...month, columns: 4 }));
        if (trigger.textContent !== month.label) {
          trigger.textContent = month.label;
        }
      });
    });
  };
  renderYearTableBody = () => {
    const yearView = this.getYearView();
    const tbody = yearView?.querySelector("tbody");
    if (!tbody) return;
    this.spreadProps(tbody, this.api.getTableBodyProps());
    const yearsGrid = this.api.getYearsGrid({ columns: 4 });
    this.trimTableRows(tbody, yearsGrid.length);
    yearsGrid.forEach((years, rowIndex) => {
      const tr = this.ensureTableRow(tbody, rowIndex);
      this.spreadProps(tr, this.api.getTableRowProps({ view: "year" }));
      this.trimTableCells(tr, years.length);
      years.forEach((year, cellIndex) => {
        const cellKey = String(year.value);
        const { td, trigger } = this.ensureTableCell(tr, cellIndex, cellKey);
        this.spreadProps(td, this.api.getYearTableCellProps({ ...year, columns: 4 }));
        this.spreadProps(trigger, this.api.getYearTableCellTriggerProps({ ...year, columns: 4 }));
        if (trigger.textContent !== year.label) {
          trigger.textContent = year.label;
        }
      });
    });
  };
  render() {
    const root = this.queryPart(parts2.root);
    if (root) this.spreadProps(root, this.api.getRootProps());
    const label = this.queryPart(parts2.label);
    if (label) this.spreadProps(label, this.api.getLabelProps());
    const control = this.queryPart(parts2.control);
    if (control) this.spreadProps(control, this.api.getControlProps());
    const inputs = Array.from(
      this.el.querySelectorAll(partSelector(parts2.input))
    );
    const selectionMode = this.api.selectionMode;
    for (let i = 0; i < inputs.length; i += 1) {
      const inputEl = inputs[i];
      this.spreadProps(inputEl, this.api.getInputProps({ index: i }));
      inputEl.removeAttribute("name");
      if (inputEl.getAttribute("value") !== inputEl.value) {
        inputEl.setAttribute("value", inputEl.value);
      }
    }
    if (selectionMode === "multiple" && inputs.length > 0) {
      const input = inputs[0];
      const applyMultipleDisplay = () => {
        const vs = this.api.valueAsString;
        const parts3 = Array.isArray(vs) ? vs : vs == null || vs === "" ? [] : [String(vs)];
        const joined = parts3.filter(Boolean).join(", ");
        if (input.value !== joined) {
          input.value = joined;
        }
      };
      applyMultipleDisplay();
      queueMicrotask(() => {
        requestAnimationFrame(applyMultipleDisplay);
      });
    }
    applyInputAriaIfNeeded(this.el, inputs, this.api.selectionMode);
    const trigger = this.queryPart(parts2.trigger);
    if (trigger) {
      this.spreadProps(trigger, this.api.getTriggerProps());
    }
    const positioner = this.queryPart(parts2.positioner);
    if (positioner) this.spreadProps(positioner, this.api.getPositionerProps());
    const content = this.queryPart(parts2.content);
    if (content) this.spreadProps(content, this.api.getContentProps());
    const dayView = this.getDayView();
    const monthView = this.getMonthView();
    const yearView = this.getYearView();
    if (!this.api.open) {
      if (dayView) dayView.hidden = true;
      if (monthView) monthView.hidden = true;
      if (yearView) yearView.hidden = true;
      return;
    }
    if (dayView) dayView.hidden = this.api.view !== "day";
    if (monthView) monthView.hidden = this.api.view !== "month";
    if (yearView) yearView.hidden = this.api.view !== "year";
    if (this.api.view === "day" && dayView) {
      const viewControl = dayView.querySelector(partSelector(parts2.viewControl));
      if (viewControl)
        this.spreadProps(viewControl, this.api.getViewControlProps({ view: "year" }));
      const previousTrigger = dayView.querySelector(
        partSelector(parts2.previousTrigger)
      );
      if (previousTrigger) this.spreadProps(previousTrigger, this.api.getPreviousTriggerProps());
      const viewTrigger = dayView.querySelector(partSelector(parts2.viewTrigger));
      if (viewTrigger) {
        this.spreadProps(viewTrigger, this.api.getViewTriggerProps());
        viewTrigger.textContent = this.api.visibleRangeText.start;
      }
      const nextTrigger = dayView.querySelector(partSelector(parts2.nextTrigger));
      if (nextTrigger) this.spreadProps(nextTrigger, this.api.getNextTriggerProps());
      const table = dayView.querySelector("table");
      if (table) this.spreadProps(table, this.api.getTableProps({ view: "day" }));
      const thead = dayView.querySelector("thead");
      if (thead) this.spreadProps(thead, this.api.getTableHeaderProps({ view: "day" }));
      this.renderDayTableHeader();
      this.renderDayTableBody();
    } else if (this.api.view === "month" && monthView) {
      const viewControl = monthView.querySelector(partSelector(parts2.viewControl));
      if (viewControl)
        this.spreadProps(viewControl, this.api.getViewControlProps({ view: "month" }));
      const previousTrigger = monthView.querySelector(
        partSelector(parts2.previousTrigger)
      );
      if (previousTrigger)
        this.spreadProps(previousTrigger, this.api.getPreviousTriggerProps({ view: "month" }));
      const viewTrigger = monthView.querySelector(partSelector(parts2.viewTrigger));
      if (viewTrigger) {
        this.spreadProps(viewTrigger, this.api.getViewTriggerProps({ view: "month" }));
        viewTrigger.textContent = String(this.api.visibleRange.start.year);
      }
      const nextTrigger = monthView.querySelector(partSelector(parts2.nextTrigger));
      if (nextTrigger)
        this.spreadProps(nextTrigger, this.api.getNextTriggerProps({ view: "month" }));
      const table = monthView.querySelector("table");
      if (table) this.spreadProps(table, this.api.getTableProps({ view: "month", columns: 4 }));
      this.renderMonthTableBody();
    } else if (this.api.view === "year" && yearView) {
      const viewControl = yearView.querySelector(partSelector(parts2.viewControl));
      if (viewControl)
        this.spreadProps(viewControl, this.api.getViewControlProps({ view: "year" }));
      const previousTrigger = yearView.querySelector(
        partSelector(parts2.previousTrigger)
      );
      if (previousTrigger)
        this.spreadProps(previousTrigger, this.api.getPreviousTriggerProps({ view: "year" }));
      const decadeText = yearView.querySelector("[data-date-picker-decade]");
      if (decadeText) {
        const decade = this.api.getDecade();
        decadeText.textContent = `${decade.start} - ${decade.end}`;
      }
      const nextTrigger = yearView.querySelector(partSelector(parts2.nextTrigger));
      if (nextTrigger)
        this.spreadProps(nextTrigger, this.api.getNextTriggerProps({ view: "year" }));
      const table = yearView.querySelector("table");
      if (table) this.spreadProps(table, this.api.getTableProps({ view: "year", columns: 4 }));
      this.renderYearTableBody();
    }
  }
};

// hooks/date-picker.ts
var BINDINGS = requireBindings(SPEC_BINDINGS["date-picker"], "date-picker");
var DATE_PICKER_UPDATE_ATTR_KEYS = [
  "dir",
  "locale",
  "timeZone",
  "disabled",
  "readonly",
  "required",
  "invalid",
  "outsideDaySelectable",
  "closeOnSelect",
  "min",
  "max",
  "startOfWeek",
  "fixedWeeks",
  "selectionMode",
  "maxSelectedDates",
  "placeholder",
  "minView",
  "maxView",
  "inline",
  "translation",
  "submitName",
  "value",
  "positionStrategy",
  "positionPlacement",
  "positionGutter",
  "positionShift",
  "positionOverflowPadding",
  "positionArrowPadding",
  "positionOffsetMainAxis",
  "positionOffsetCrossAxis",
  "positionFlip",
  "positionSlide",
  "positionOverlap",
  "positionSameWidth",
  "positionFitViewport",
  "positionHideWhenDetached"
];
var DATE_PICKER_PRESENCE_ATTR_KEYS = /* @__PURE__ */ new Set([
  "disabled",
  "readonly",
  "required",
  "invalid",
  "outsideDaySelectable",
  "closeOnSelect",
  "fixedWeeks",
  "inline",
  "positionFlip",
  "positionSlide",
  "positionOverlap",
  "positionSameWidth",
  "positionFitViewport",
  "positionHideWhenDetached"
]);
function dataAttrName(camelKey) {
  return `data-${camelKey.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
}
function datePickerUpdateAttrsKey(el) {
  const d = el.dataset;
  let out = "";
  for (const key of DATE_PICKER_UPDATE_ATTR_KEYS) {
    out += key;
    out += "=";
    if (DATE_PICKER_PRESENCE_ATTR_KEYS.has(key)) {
      out += el.hasAttribute(dataAttrName(key)) ? "1" : "0";
    } else {
      out += d[key] ?? "";
    }
    out += ";";
  }
  return out;
}
function sameStringList(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
function isDateLike(d) {
  return typeof d === "object" && d !== null && "year" in d && "month" in d && "day" in d && typeof d.year === "number" && typeof d.month === "number" && typeof d.day === "number";
}
function tryParseDate(raw, label = "date") {
  try {
    return parse(raw);
  } catch (error) {
    console.warn(`[corex] date-picker: failed to parse ${label}`, raw, error);
    return void 0;
  }
}
function tryParseDateList(values) {
  if (!values) return void 0;
  const parsed = [];
  for (const x of values) {
    const next = tryParseDate(x, "value");
    if (next) parsed.push(next);
  }
  return parsed;
}
function valueToIsoString(d) {
  if (d == null) return "";
  if (typeof d === "string") {
    const trimmed = d.trim();
    if (trimmed === "") return "";
    try {
      return parse(trimmed).toString();
    } catch {
      return trimmed;
    }
  }
  if (isDateLike(d)) {
    const { year, month, day } = d;
    const mm = String(month).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  }
  return String(d);
}
function isoListFromValues(values) {
  return values?.length ? values.map((d) => valueToIsoString(d)).filter(Boolean) : [];
}
function hiddenValueInputIsoList(el) {
  const hiddenInput = el.querySelector(
    partSelector(corexPart("date-picker", "value-input"))
  );
  if (!hiddenInput?.value) return [];
  return hiddenInput.value.split(",").map((v) => v.trim()).filter(Boolean);
}
function resolveIsoListForFormSync(el, apiValues, serverValues) {
  if (serverValues != null) {
    return serverValues;
  }
  const fromApi = isoListFromValues(apiValues);
  if (fromApi.length > 0) return fromApi;
  const fromHidden = hiddenValueInputIsoList(el);
  if (fromHidden.length > 0) return fromHidden;
  return parseDatasetValueList(el.dataset.value);
}
function applyServerIsoToZagIfNeeded(datePickerInstance, isoList) {
  const current = isoListFromValues(datePickerInstance.api.value);
  if (current.length > 0) return current;
  if (isoList.length === 0) return [];
  const parsed = tryParseDateList(isoList);
  if (!parsed || parsed.length === 0) return current;
  try {
    datePickerInstance.api.setValue(parsed);
  } catch (error) {
    console.warn("[corex] date-picker: failed to set value from server iso", isoList, error);
    return current;
  }
  return isoListFromValues(datePickerInstance.api.value);
}
function syncDatePickerValueInput(el, isoStr, notifyForm = false) {
  const hiddenInput = el.querySelector(
    partSelector(corexPart("date-picker", "value-input"))
  );
  if (!hiddenInput) return;
  if (notifyForm) {
    setScalarValue(hiddenInput, isoStr);
  } else {
    setScalarValue(hiddenInput, isoStr, { markUsed: false });
  }
}
function resolveZagDatePickerTranslations(el) {
  const raw = el.dataset.translation;
  if (!raw) {
    return {};
  }
  try {
    const tr = JSON.parse(raw);
    return { translations: buildZagDatePickerTranslations(tr) };
  } catch {
    return {};
  }
}
function resolveCloseOnSelect(el) {
  return getBoolean(el, "closeOnSelect");
}
var DatePickerHook = zagHook({
  key: "datePicker",
  scope: "date-picker",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    hook.fieldTouched = false;
    const pushEvent = hook.pushEvent.bind(hook);
    const liveSocket = hook.liveSocket;
    const canPush = () => canPushEvent(hook.liveSocket);
    const min = getString(el, "min");
    const max = getString(el, "max");
    const parseList = (v) => tryParseDateList(v);
    const parseOne = (v) => v ? tryParseDate(v, "focusedValue") : void 0;
    const valueBinding = bindProps(el, BINDINGS);
    const initialIsoList = "value" in valueBinding ? valueBinding.value : valueBinding.defaultValue;
    const datePickerInstance = new DatePicker(el, {
      id: el.id,
      ...(() => {
        if ("value" in valueBinding) {
          return { value: parseList(valueBinding.value) };
        }
        return { defaultValue: parseList(valueBinding.defaultValue) };
      })(),
      defaultFocusedValue: parseOne(getString(el, "focusedValue")),
      defaultView: getString(el, "defaultView"),
      dir: getString(el, "dir"),
      locale: getString(el, "locale"),
      timeZone: getString(el, "timeZone"),
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      invalid: getBoolean(el, "invalid"),
      allowOutsideDaySelection: getBoolean(el, "outsideDaySelectable"),
      closeOnSelect: resolveCloseOnSelect(el),
      min: min ? tryParseDate(min, "min") : void 0,
      max: max ? tryParseDate(max, "max") : void 0,
      startOfWeek: getNumber(el, "startOfWeek"),
      fixedWeeks: getBoolean(el, "fixedWeeks"),
      selectionMode: getString(el, "selectionMode"),
      maxSelectedDates: getNumber(el, "maxSelectedDates"),
      placeholder: getString(el, "placeholder"),
      minView: getString(el, "minView"),
      maxView: getString(el, "maxView"),
      defaultOpen: false,
      inline: getBoolean(el, "inline"),
      positioning: readPositioningOptions(el),
      ...resolveZagDatePickerTranslations(el),
      onValueChange: (details) => {
        const isoList2 = isoListFromValues(details.value);
        const isMountEcho = hook.fieldTouched !== true && sameStringList(isoList2, initialIsoList ?? []);
        if (!isMountEcho) {
          hook.fieldTouched = true;
        }
        const submitName2 = getString(el, "submitName");
        if (submitName2) {
          setArrayValues(el, isoList2, {
            scope: "date-picker",
            submitName: submitName2,
            notifyLiveView: !isMountEcho
          });
        } else {
          const isoStr = isoList2.length > 0 ? isoList2.join(",") : "";
          syncDatePickerValueInput(el, isoStr, !isMountEcho);
        }
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: {
            id: el.id,
            value: isoList2.length > 0 ? isoList2.join(",") : null
          },
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient")
        });
      },
      onFocusChange: (details) => {
        const eventName = getString(el, "onFocusChange");
        if (eventName && canPushEvent(liveSocket)) {
          pushEvent(eventName, {
            id: el.id,
            focused: details.focused ?? false
          });
        }
      },
      onViewChange: (details) => {
        const eventName = getString(el, "onViewChange");
        if (eventName && canPushEvent(liveSocket)) {
          pushEvent(eventName, {
            id: el.id,
            view: details.view
          });
        }
      },
      onVisibleRangeChange: (details) => {
        const eventName = getString(el, "onVisibleRangeChange");
        if (eventName && canPushEvent(liveSocket)) {
          pushEvent(eventName, {
            id: el.id,
            start: details.start,
            end: details.end
          });
        }
      },
      onOpenChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, open: details.open },
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient")
        });
      }
    });
    const submitName = getString(el, "submitName");
    const isoList = applyServerIsoToZagIfNeeded(
      datePickerInstance,
      resolveIsoListForFormSync(el, datePickerInstance.api.value)
    );
    if (submitName) {
      setArrayValues(el, isoList, {
        scope: "date-picker",
        submitName,
        notifyLiveView: false
      });
    } else {
      syncDatePickerValueInput(el, isoList.length > 0 ? isoList.join(",") : "", false);
    }
    server.add(
      "corex:date-picker:set-value",
      (payload) => {
        const targetId = payload.date_picker_id;
        if (!targetId || targetId !== el.id) return;
        const parsed = tryParseDate(payload.value, "set_value");
        if (parsed) datePickerInstance.api.setValue([parsed]);
      }
    );
    dom.add("corex:date-picker:set-value", (event) => {
      const value = event.detail?.value;
      if (typeof value === "string") {
        const parsed = tryParseDate(value, "set-value");
        if (parsed) datePickerInstance.api.setValue([parsed]);
      }
    });
    hook.lastUpdateAttrsKey = datePickerUpdateAttrsKey(el);
    hook.locale = getString(el, "locale");
    return datePickerInstance;
  },
  update(hook, zag) {
    const el = hook.el;
    const attrsKey = datePickerUpdateAttrsKey(el);
    if (attrsKey === hook.lastUpdateAttrsKey) return;
    hook.lastUpdateAttrsKey = attrsKey;
    const min = getString(el, "min");
    const max = getString(el, "max");
    const valuePatch = readUpdatedProps(el, BINDINGS, hook.beforeAttrs);
    const locale = getString(el, "locale");
    const localeChanged = hook.locale !== void 0 && hook.locale !== locale;
    hook.locale = locale;
    zag.updateProps({
      dir: getString(el, "dir"),
      locale: getString(el, "locale"),
      timeZone: getString(el, "timeZone"),
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      invalid: getBoolean(el, "invalid"),
      allowOutsideDaySelection: getBoolean(el, "outsideDaySelectable"),
      closeOnSelect: resolveCloseOnSelect(el),
      min: min ? tryParseDate(min, "min") : void 0,
      max: max ? tryParseDate(max, "max") : void 0,
      startOfWeek: getNumber(el, "startOfWeek"),
      fixedWeeks: getBoolean(el, "fixedWeeks"),
      selectionMode: getString(el, "selectionMode"),
      maxSelectedDates: getNumber(el, "maxSelectedDates"),
      placeholder: getString(el, "placeholder"),
      minView: getString(el, "minView"),
      maxView: getString(el, "maxView"),
      inline: getBoolean(el, "inline"),
      positioning: readPositioningOptions(el),
      ...resolveZagDatePickerTranslations(el),
      ...Array.isArray(valuePatch.value) && valuePatch.value.every((v) => typeof v === "string") ? { value: tryParseDateList(valuePatch.value) } : {}
    });
    const currentValue = zag.api.value;
    if (localeChanged && currentValue?.length) {
      zag.api.setValue(currentValue);
    }
    zag.render();
    const submitName = getString(el, "submitName");
    const isoList = isoListFromValues(zag.api.value);
    if (submitName) {
      setArrayValues(el, isoList, {
        scope: "date-picker",
        submitName,
        notifyLiveView: false
      });
    } else {
      syncDatePickerValueInput(el, isoList.length > 0 ? isoList.join(",") : "", false);
    }
  }
});
export {
  DatePickerHook as DatePicker,
  applyServerIsoToZagIfNeeded,
  resolveCloseOnSelect,
  resolveIsoListForFormSync,
  syncDatePickerValueInput,
  valueToIsoString
};
