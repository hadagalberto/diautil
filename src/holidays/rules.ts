/**
 * Declarative holiday rule engine. Every rule carries its legal source and
 * optional year validity (`since`/`until`). Nothing here depends on national
 * data, so custom calendars can reuse the engine.
 */
import {
  addDays,
  compareDates,
  dayOfWeek,
  isValidPlainDate,
  isValidYear,
  nthWeekdayOfMonth,
  plainDate,
  type PlainDate,
} from '../plain-date.js';
import { easterSunday } from '../easter.js';
import type { Holiday, HolidayRule, TransferToNextSundayRule } from './types.js';

/** True when the rule is legally in force in `year`. */
export function ruleAppliesToYear(rule: HolidayRule, year: number): boolean {
  if (!isValidYear(year)) {
    return false;
  }
  if (rule.since !== undefined && year < rule.since) {
    return false;
  }
  if (rule.until !== undefined && year > rule.until) {
    return false;
  }
  if (rule.parity !== undefined && (year % 2 === 0) !== (rule.parity === 'even')) {
    return false;
  }
  return true;
}

/** Move a date to the nearest Monday in the requested direction (same date if already Monday). */
export function moveToMonday(date: PlainDate, direction: 'previous' | 'next'): PlainDate {
  const weekday = dayOfWeek(date);
  if (weekday === 1) {
    return date;
  }
  const delta = direction === 'next' ? (1 - weekday + 7) % 7 : -((weekday - 1 + 7) % 7);
  return addDays(date, delta);
}

/** True when a `transferToNextSunday` rule moves its date in `year`. */
export function transferApplies(rule: TransferToNextSundayRule, year: number): boolean {
  return rule.transferPeriods.some(
    (period) => year >= period.since && (period.until === undefined || year <= period.until),
  );
}

/** Resolve a rule to a concrete date, ignoring `since`/`until`. */
export function resolveRuleDate(rule: HolidayRule, year: number): PlainDate {
  if (!isValidYear(year)) {
    throw new RangeError(`year must be an integer between 1900 and 2199, got ${String(year)}`);
  }
  switch (rule.kind) {
    case 'fixed':
      return plainDate(year, rule.month, rule.day);
    case 'easter':
      return addDays(easterSunday(year), rule.offset);
    case 'nthWeekday':
      return nthWeekdayOfMonth(year, rule.month, rule.weekday, rule.nth);
    case 'movedToMonday':
      return moveToMonday(resolveRuleDate(rule.base, year), rule.direction);
    case 'transferToNextSunday': {
      const canonical = plainDate(year, rule.month, rule.day);
      if (!transferApplies(rule, year)) {
        return canonical;
      }
      // Monday..Saturday move forward to the next Sunday; Sunday stays.
      return addDays(canonical, (7 - dayOfWeek(canonical)) % 7);
    }
  }
}

/** Legal date of a rule in `year` before any observance transfer. */
function canonicalRuleDate(rule: HolidayRule, year: number): PlainDate {
  return rule.kind === 'transferToNextSunday'
    ? plainDate(year, rule.month, rule.day)
    : resolveRuleDate(rule, year);
}

/** Evaluate a single rule for a year, or `undefined` when it is not in force. */
export function evaluateRule(rule: HolidayRule, year: number): Holiday | undefined {
  if (!ruleAppliesToYear(rule, year)) {
    return undefined;
  }
  // 29/02 simply does not occur in a common year.
  if (rule.kind === 'fixed' && !isValidPlainDate(year, rule.month, rule.day)) {
    return undefined;
  }
  const date = resolveRuleDate(rule, year);
  const canonical = canonicalRuleDate(rule, year);
  return {
    id: rule.id,
    date,
    ...(compareDates(canonical, date) === 0 ? {} : { canonicalDate: canonical }),
    namePt: rule.namePt,
    nameEn: rule.nameEn,
    type: rule.type,
    law: rule.law,
    ...(rule.source === undefined ? {} : { source: rule.source }),
    ...(rule.uf === undefined ? {} : { uf: rule.uf }),
    ...(rule.city === undefined ? {} : { city: rule.city }),
    ...(rule.note === undefined ? {} : { note: rule.note }),
  };
}

/** Evaluate a set of rules, returning holidays sorted by calendar date. */
export function evaluateRules(rules: readonly HolidayRule[], year: number): Holiday[] {
  const result: Holiday[] = [];
  for (const rule of rules) {
    const holiday = evaluateRule(rule, year);
    if (holiday !== undefined) {
      result.push(holiday);
    }
  }
  return result.sort((a, b) => compareDates(a.date, b.date));
}
