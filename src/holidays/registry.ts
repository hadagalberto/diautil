/**
 * User definitions that extend the built-in calendars:
 * - municipalities beyond the 27 capitals (`defineMunicipality`, plan item P2-9);
 * - one-year transfers of a holiday (`defineHolidayOverride`, plan item P2-11).
 *
 * Every change bumps a version number. The holiday and calendar caches compare
 * it with the version they were built for, so definitions made after a calendar
 * was created still take effect.
 */
import { fromISO, isPlainDate, isValidYear, plainDate, type PlainDate } from '../plain-date.js';
import { canonicalCapital, cityKey, isUF, type UF } from './geo.js';
import type { HolidayRule } from './types.js';

let version = 0;

/** Monotonic counter of definition changes, used as a cache key. */
export function definitionsVersion(): number {
  return version;
}

/**
 * IBGE state codes: the first two digits of every 7-digit municipality code.
 * Source: IBGE, "Códigos dos municípios" (Divisão Territorial Brasileira).
 */
const IBGE_UF_CODE: Readonly<Record<UF, string>> = {
  RO: '11',
  AC: '12',
  AM: '13',
  RR: '14',
  PA: '15',
  AP: '16',
  TO: '17',
  MA: '21',
  PI: '22',
  CE: '23',
  RN: '24',
  PB: '25',
  PE: '26',
  AL: '27',
  SE: '28',
  BA: '29',
  MG: '31',
  ES: '32',
  RJ: '33',
  SP: '35',
  PR: '41',
  SC: '42',
  RS: '43',
  MS: '50',
  MT: '51',
  GO: '52',
  DF: '53',
};

/** A rule supplied by the caller; scope fields are filled in by `defineMunicipality`. */
export type MunicipalRuleInput = HolidayRule extends infer Rule
  ? Rule extends HolidayRule
    ? Omit<Rule, 'type' | 'uf' | 'city'> & { readonly source: string }
    : never
  : never;

export interface MunicipalityDefinition {
  /** 7-digit IBGE municipality code; its first two digits must match `uf`. */
  readonly ibge: string;
  /** Municipality name, used in the `city` option (accents and case are ignored). */
  readonly name: string;
  readonly uf: UF;
  /** Municipal holiday rules. Each needs a `law` and an official `source` URL. */
  readonly rules: readonly MunicipalRuleInput[];
}

/** A registered municipality, with rules stamped as municipal holidays. */
export interface Municipality {
  readonly ibge: string;
  readonly name: string;
  readonly uf: UF;
  readonly rules: readonly HolidayRule[];
}

const municipalitiesByKey = new Map<string, Municipality>();

function slug(name: string): string {
  return cityKey(name).replace(/\s+/g, '-');
}

/**
 * Register a municipality so that `city` accepts its name or IBGE code.
 * Rule ids are stamped as `<name-slug>-<id>`, like the built-in capitals.
 * Returns the stored definition.
 */
export function defineMunicipality(definition: MunicipalityDefinition): Municipality {
  const { ibge, name, uf, rules } = definition;
  if (!isUF(uf)) {
    throw new RangeError(`unknown UF: ${String(uf)}`);
  }
  if (typeof ibge !== 'string' || !/^\d{7}$/.test(ibge)) {
    throw new RangeError(`IBGE municipality code must have 7 digits, got ${ibge}`);
  }
  if (ibge.slice(0, 2) !== IBGE_UF_CODE[uf]) {
    throw new RangeError(
      `IBGE code ${ibge} belongs to state code ${ibge.slice(0, 2)}, not ${uf} (${IBGE_UF_CODE[uf]})`,
    );
  }
  if (typeof name !== 'string' || cityKey(name) === '') {
    throw new RangeError('municipality name must be a non-empty string');
  }
  if (canonicalCapital(name) !== undefined) {
    throw new RangeError(`${name} is a built-in capital; use defineHolidayOverride to adjust it`);
  }
  const key = cityKey(name);
  if (municipalitiesByKey.has(key) || municipalitiesByKey.has(ibge)) {
    throw new RangeError(`municipality already defined: ${name} (${ibge})`);
  }
  const prefix = slug(name);
  const stamped = rules.map((rule): HolidayRule => {
    if (typeof rule.law !== 'string' || rule.law.trim() === '') {
      throw new RangeError(`rule ${rule.id} needs a law citation`);
    }
    if (typeof rule.source !== 'string' || !/^https?:\/\//.test(rule.source)) {
      throw new RangeError(`rule ${rule.id} needs an http(s) source URL`);
    }
    if (rule.kind === 'fixed') {
      // Any leap year: 29/02 is a valid rule, 30/02 or month 13 is a mistake.
      plainDate(2024, rule.month, rule.day);
    }
    return {
      ...rule,
      id: `${prefix}-${rule.id}`,
      type: 'municipal',
      uf,
      city: name,
    };
  });
  const municipality: Municipality = { ibge, name, uf, rules: stamped };
  municipalitiesByKey.set(key, municipality);
  municipalitiesByKey.set(ibge, municipality);
  version += 1;
  return municipality;
}

/** Look up a registered municipality by name or IBGE code. */
export function findMunicipality(city: string): Municipality | undefined {
  return municipalitiesByKey.get(/^\d{7}$/.test(city) ? city : cityKey(city));
}

/** A one-year legal transfer of a holiday to another date. */
export interface HolidayOverride {
  /** Id of the rule being moved, e.g. `sp-revolucao-constitucionalista`. */
  readonly ruleId: string;
  /** Year whose occurrence is moved. */
  readonly year: number;
  /** Date on which that occurrence is observed instead (may fall in another year). */
  readonly date: PlainDate | string;
  /** Norm that moved the holiday. */
  readonly law: string;
  /** Official URL of that norm. */
  readonly source: string;
  readonly note?: string;
}

/** An override with its date parsed. */
export interface ResolvedOverride extends Omit<HolidayOverride, 'date'> {
  readonly date: PlainDate;
}

/** Validate an override and parse its date. */
export function resolveOverride(override: HolidayOverride): ResolvedOverride {
  if (typeof override.ruleId !== 'string' || override.ruleId === '') {
    throw new RangeError('override needs a ruleId');
  }
  if (!isValidYear(override.year)) {
    throw new RangeError(`override year must be 1900–2199, got ${String(override.year)}`);
  }
  if (typeof override.law !== 'string' || override.law.trim() === '') {
    throw new RangeError(`override of ${override.ruleId} needs a law citation`);
  }
  if (typeof override.source !== 'string' || !/^https?:\/\//.test(override.source)) {
    throw new RangeError(`override of ${override.ruleId} needs an http(s) source URL`);
  }
  const date = isPlainDate(override.date) ? override.date : fromISO(override.date);
  return { ...override, date };
}

const userOverrides: ResolvedOverride[] = [];

/**
 * Record a law or decree that moves one occurrence of a holiday. In that year
 * the rule's own date stops being a holiday and `date` becomes one.
 */
export function defineHolidayOverride(override: HolidayOverride): ResolvedOverride {
  const resolved = resolveOverride(override);
  if (
    userOverrides.some((entry) => entry.ruleId === resolved.ruleId && entry.year === resolved.year)
  ) {
    throw new RangeError(
      `override already defined for ${resolved.ruleId} in ${String(resolved.year)}`,
    );
  }
  userOverrides.push(resolved);
  version += 1;
  return resolved;
}

/** Overrides added with `defineHolidayOverride`. */
export function userHolidayOverrides(): readonly ResolvedOverride[] {
  return userOverrides;
}

/** Remove every municipality and override defined at run time. */
export function resetDefinitions(): void {
  municipalitiesByKey.clear();
  userOverrides.length = 0;
  version += 1;
}
