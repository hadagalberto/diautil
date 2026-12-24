/**
 * Public holiday API. Supports national, state (UF) and capital-city
 * (municipal) calendars with independent `uf`, `city` and `include` filters.
 *
 * Scope semantics: the calendar is the union of the scopes selected by the
 * options. With no `uf`/`city` the calendar is national-only (the milestone-1
 * behaviour). `uf` adds that unit's state holidays; `city` adds that capital's
 * municipal holidays. `include` then filters by holiday type; when omitted it
 * defaults to the three real-holiday types, leaving `optional` (ponto
 * facultativo) opt-in.
 */
import {
  assertTimeZone,
  compareDates,
  toISO,
  DEFAULT_TIME_ZONE,
  fromDate,
  fromISO,
  isPlainDate,
  isValidYear,
  MAX_YEAR,
  type PlainDate,
} from '../plain-date.js';
import { deduplicateHolidays } from './dedupe.js';
import { canonicalCapital, isUF, ufOfCapital, type UF } from './geo.js';
import { municipalRulesByCapital } from './municipal.js';
import { customaryNationalRules, electionRules, nationalRules } from './national.js';
import { builtInOverrides } from './overrides.js';
import { definitionsVersion, findMunicipality, userHolidayOverrides } from './registry.js';
import { evaluateRule, evaluateRules } from './rules.js';
import { stateRulesByUF } from './state.js';
import type { Holiday, HolidayRule, HolidayType, Locale } from './types.js';

/** Any value accepted by the API boundary. */
export type DateInput = PlainDate | string | Date;

export interface HolidayOptions {
  /** Federative unit whose state holidays are added to the calendar. */
  readonly uf?: UF;
  /**
   * Municipality whose holidays are added to the calendar: one of the 27
   * capitals (by name), or a municipality registered with `defineMunicipality`
   * (by name or 7-digit IBGE code).
   */
  readonly city?: string;
  /** Holiday types to consider. Defaults to `['national', 'state', 'municipal']`. */
  readonly include?: readonly HolidayType[];
  /**
   * Add Good Friday to the national calendar as a customary (not legal) national
   * holiday. Off by default: Lei 9.093/1995 art. 2º makes it a municipal
   * religious holiday, so `isHoliday('2026-04-03')` is false without a city.
   */
  readonly includeCustomaryNational?: boolean;
  /**
   * IANA time zone used when a `Date` or an offset-bearing ISO datetime crosses
   * the API boundary. Defaults to `America/Sao_Paulo`. Date-only strings and
   * `PlainDate` values are unaffected.
   */
  readonly timeZone?: string;
}

/**
 * First year with verified holiday data: 1931, the first full year under
 * Decreto nº 19.488/1930. Earlier years (Decreto 155-B/1890 and later acts)
 * are not modelled, so holiday and business-day APIs throw `RangeError` for
 * them. Pure date arithmetic (`addDays`, `easterSunday`, ...) still covers
 * `MIN_YEAR`–`MAX_YEAR`.
 */
export const HOLIDAY_DATA_MIN_YEAR = 1931;

const DEFAULT_INCLUDE: readonly HolidayType[] = ['national', 'state', 'municipal'];
const ALL_TYPES: readonly HolidayType[] = [...DEFAULT_INCLUDE, 'optional', 'election'];
const yearCache = new Map<string, Holiday[]>();
let yearCacheVersion = 0;

/** Time zone configured for an options object, or the library default. */
function timeZoneOf(options: HolidayOptions): string {
  return options.timeZone ?? DEFAULT_TIME_ZONE;
}

/** Normalize any accepted input into a validated `PlainDate`. */
export function toPlainDate(input: DateInput, timeZone: string = DEFAULT_TIME_ZONE): PlainDate {
  if (isPlainDate(input)) {
    return input;
  }
  if (typeof input === 'string') {
    return fromISO(input, timeZone);
  }
  if (input instanceof Date) {
    return fromDate(input, timeZone);
  }
  throw new TypeError('expected a PlainDate, an ISO date/datetime string or a Date');
}

function includedTypes(options: HolidayOptions): ReadonlySet<HolidayType> {
  const types = new Set<HolidayType>(options.include ?? DEFAULT_INCLUDE);
  for (const type of types) {
    if (!ALL_TYPES.includes(type)) {
      throw new RangeError(`unknown holiday type: ${type}`);
    }
  }
  return types;
}

/** A resolved `city` option: a built-in capital or a registered municipality. */
interface ResolvedCity {
  readonly name: string;
  readonly uf: UF;
  readonly rules: readonly HolidayRule[];
}

function resolveCity(city: string): ResolvedCity {
  const capital = canonicalCapital(city);
  const capitalUf = capital === undefined ? undefined : ufOfCapital(capital);
  if (capital !== undefined && capitalUf !== undefined) {
    return { name: capital, uf: capitalUf, rules: municipalRulesByCapital[capital] ?? [] };
  }
  const registered = findMunicipality(city);
  if (registered !== undefined) {
    return registered;
  }
  throw new RangeError(
    `unknown capital city: ${city}. Only the 27 state capitals are built in; register other municipalities with defineMunicipality({ ibge, name, uf, rules }).`,
  );
}

/** Validate scope options and return the resolved city, if any. */
function canonicalCity(options: HolidayOptions): ResolvedCity | undefined {
  if (options.uf !== undefined && !isUF(options.uf)) {
    throw new RangeError(`unknown UF: ${String(options.uf)}`);
  }
  if (options.timeZone !== undefined) {
    assertTimeZone(options.timeZone);
  }
  if (options.city === undefined) {
    return undefined;
  }
  const city = resolveCity(options.city);
  // A municipality belongs to exactly one UF. Mixing scopes would silently
  // combine, e.g., RJ state rules with São Paulo municipal rules.
  if (options.uf !== undefined && city.uf !== options.uf) {
    throw new RangeError(`city ${city.name} belongs to UF ${city.uf}, not ${options.uf}`);
  }
  return city;
}

/** Rule set selected by the scope options, before the type filter is applied. */
export function rulesForOptions(options: HolidayOptions = {}): HolidayRule[] {
  const city = canonicalCity(options);
  const rules: HolidayRule[] = [...nationalRules, ...electionRules];
  if (options.includeCustomaryNational === true) {
    rules.push(...customaryNationalRules);
  }
  if (options.uf !== undefined) {
    rules.push(...stateRulesByUF[options.uf]);
  }
  if (city !== undefined) {
    rules.push(...city.rules);
  }
  return rules;
}

function cacheKey(year: number, options: HolidayOptions, city: ResolvedCity | undefined): string {
  const include = options.include === undefined ? '' : [...options.include].sort().join(',');
  const customary = options.includeCustomaryNational === true ? 'customary' : '';
  return `${year}|${options.uf ?? ''}|${city?.name ?? ''}|${include}|${customary}|${timeZoneOf(options)}`;
}

/** Apply one-year transfers: drop the moved occurrences and add them on their new dates. */
function applyOverrides(
  evaluated: readonly Holiday[],
  rules: readonly HolidayRule[],
  year: number,
): Holiday[] {
  const byId = new Map(rules.map((rule) => [rule.id, rule]));
  const user = userHolidayOverrides();
  // A caller's override replaces the built-in one for the same rule and year.
  const overrides = builtInOverrides
    .filter((item) => !user.some((own) => own.ruleId === item.ruleId && own.year === item.year))
    .concat(user);
  const movedAway = new Set(
    overrides.filter((override) => override.year === year).map((override) => override.ruleId),
  );
  const result = evaluated.filter((holiday) => !movedAway.has(holiday.id));
  for (const override of overrides) {
    const rule = byId.get(override.ruleId);
    if (rule === undefined || override.date.year !== year) {
      continue;
    }
    const original = evaluateRule(rule, override.year);
    if (original === undefined) {
      continue;
    }
    const day = toISO(original.canonicalDate ?? original.date);
    result.push({
      ...original,
      date: override.date,
      canonicalDate: original.canonicalDate ?? original.date,
      law: override.law,
      source: override.source,
      note:
        override.note ??
        `Transferido excepcionalmente de ${day.slice(8, 10)}/${day.slice(5, 7)}/${day.slice(0, 4)}; regra permanente: ${rule.law}.`,
    });
  }
  return result.sort((a, b) => compareDates(a.date, b.date));
}

function allHolidaysInYear(
  year: number,
  options: HolidayOptions,
  city: ResolvedCity | undefined,
): Holiday[] {
  if (yearCacheVersion !== definitionsVersion()) {
    yearCache.clear();
    yearCacheVersion = definitionsVersion();
  }
  const key = cacheKey(year, options, city);
  const cached = yearCache.get(key);
  if (cached !== undefined) {
    return cached;
  }
  const rules = rulesForOptions(options);
  const evaluated = applyOverrides(evaluateRules(rules, year), rules, year);
  yearCache.set(key, evaluated);
  return evaluated;
}

/** All holidays of `year`, sorted by date. */
export function holidays(year: number, options: HolidayOptions = {}): Holiday[] {
  if (!isValidYear(year)) {
    throw new RangeError(`year must be an integer between 1900 and 2199, got ${String(year)}`);
  }
  if (year < HOLIDAY_DATA_MIN_YEAR) {
    throw new RangeError(
      `no verified holiday data before ${String(HOLIDAY_DATA_MIN_YEAR)} (first full year under Decreto nº 19.488/1930), got ${String(year)}`,
    );
  }
  const city = canonicalCity(options);
  const types = includedTypes(options);
  if (types.size === 0) {
    return [];
  }
  const matched = allHolidaysInYear(year, options, city).filter((holiday) =>
    types.has(holiday.type),
  );
  // Deduplicate AFTER the type filter so a narrower `include` never loses its
  // own entry to a higher-precedence type the caller did not request.
  return deduplicateHolidays(matched);
}

/** All holidays falling exactly on `date`. */
export function findHolidays(date: DateInput, options: HolidayOptions = {}): Holiday[] {
  const plain = toPlainDate(date, timeZoneOf(options));
  return holidays(plain.year, options).filter((holiday) => compareDates(holiday.date, plain) === 0);
}

/** True when `date` is a holiday of the selected types. */
export function isHoliday(date: DateInput, options: HolidayOptions = {}): boolean {
  return findHolidays(date, options).length > 0;
}

/** Holiday name on `date`, or `undefined`. Portuguese by default. */
export function holidayName(
  date: DateInput,
  options: HolidayOptions = {},
  lang: Locale = 'pt-BR',
): string | undefined {
  const found = findHolidays(date, options)[0];
  if (found === undefined) {
    return undefined;
  }
  return lang === 'en' ? found.nameEn : found.namePt;
}

/** First holiday strictly after `date`, or `undefined` at the end of the range. */
export function nextHoliday(date: DateInput, options: HolidayOptions = {}): Holiday | undefined {
  const plain = toPlainDate(date, timeZoneOf(options));
  for (let year = plain.year; year <= MAX_YEAR; year += 1) {
    const found = holidays(year, options).find((holiday) => compareDates(holiday.date, plain) > 0);
    if (found !== undefined) {
      return found;
    }
  }
  return undefined;
}
