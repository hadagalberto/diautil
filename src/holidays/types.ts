import type { PlainDate, Weekday } from '../plain-date.js';
import type { UF } from './geo.js';

/**
 * Scope of a holiday rule. `election` (election days, Lei 4.737/1965 art. 380)
 * is opt-in: it is not part of the default `include`.
 */
export type HolidayType = 'national' | 'state' | 'municipal' | 'optional' | 'election';

/** Output language for holiday names. */
export type Locale = 'pt-BR' | 'en';

/** A lower-precedence rule that declared the same date as the kept holiday. */
export interface AlsoDeclaredBy {
  readonly id: string;
  readonly namePt: string;
  readonly nameEn: string;
  readonly type: HolidayType;
  /** Legal source of the merged rule, preserved verbatim. */
  readonly law: string;
  readonly source?: string;
  readonly uf?: UF;
  readonly city?: string;
}

export interface Holiday {
  readonly id: string;
  readonly date: PlainDate;
  readonly namePt: string;
  readonly nameEn: string;
  readonly type: HolidayType;
  /** Legal source: law/decree number and article, never invented. */
  readonly law: string;
  /** Official URL where the norm can be checked. */
  readonly source?: string;
  /** Federative unit, present on state and municipal holidays. */
  readonly uf?: UF;
  /** Canonical capital name, present on municipal holidays. */
  readonly city?: string;
  /**
   * Citations of same-date rules that were merged into this entry. Populated
   * by date deduplication; precedence is national > state > municipal > optional.
   */
  readonly alsoDeclaredBy?: readonly AlsoDeclaredBy[];
  /**
   * Legal (canonical) date when the observed `date` differs from it, e.g. a
   * Santa Catarina holiday moved to the following Sunday.
   */
  readonly canonicalDate?: PlainDate;
  readonly note?: string;
}

/** An inclusive range of years; `until` omitted means "still in force". */
export interface YearRange {
  readonly since: number;
  readonly until?: number;
}

interface RuleMeta {
  readonly id: string;
  readonly namePt: string;
  readonly nameEn: string;
  readonly type: HolidayType;
  readonly law: string;
  /** Official URL where the norm can be checked. */
  readonly source?: string;
  readonly uf?: UF;
  readonly city?: string;
  /** First year in which the rule applies (inclusive). */
  readonly since?: number;
  /** Last year in which the rule applies (inclusive). */
  readonly until?: number;
  /** Restrict the rule to even or odd years (e.g. elections, held in even years). */
  readonly parity?: 'even' | 'odd';
  readonly note?: string;
}

/** A fixed month/day holiday. */
export interface FixedRule extends RuleMeta {
  readonly kind: 'fixed';
  readonly month: number;
  readonly day: number;
}

/** A holiday defined as an offset in days from Easter Sunday. */
export interface EasterOffsetRule extends RuleMeta {
  readonly kind: 'easter';
  readonly offset: number;
}

/** Nth weekday of a month; use a negative `nth` to count from the end. */
export interface NthWeekdayRule extends RuleMeta {
  readonly kind: 'nthWeekday';
  readonly month: number;
  readonly weekday: Weekday;
  readonly nth: number;
}

type DirectRule = FixedRule | EasterOffsetRule | NthWeekdayRule;

/** A rule whose observed date is moved to the nearest Monday, per law. */
export interface MovedToMondayRule extends RuleMeta {
  readonly kind: 'movedToMonday';
  readonly base: DirectRule;
  readonly direction: 'previous' | 'next';
}

/**
 * A fixed-date holiday that, in the years covered by `transferPeriods`, is
 * observed on the following Sunday whenever the legal date falls on Monday to
 * Saturday (a date that is already a Sunday stays put). Outside those periods
 * the canonical date is observed. Example: Santa Catarina, Lei nº 13.408/2005.
 */
export interface TransferToNextSundayRule extends RuleMeta {
  readonly kind: 'transferToNextSunday';
  readonly month: number;
  readonly day: number;
  readonly transferPeriods: readonly YearRange[];
}

export type HolidayRule = DirectRule | MovedToMondayRule | TransferToNextSundayRule;
