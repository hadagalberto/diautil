/**
 * Santa Catarina Sunday transfer (plan item P1-3).
 *
 * Oracle: ALESC official texts (read 2026-12-03).
 * - Lei nº 12.906, de 22/01/2004: 11/08 and 25/11 are "data magna"; its art. 3º
 *   revoked the earlier transfer rule (Lei 11.213/1999).
 * - Lei nº 13.408, de 15/07/2005: "Sempre que o dia 11 de agosto e o dia 25 de
 *   novembro coincidirem com dias úteis da semana, os feriados [...] serão
 *   transferidos para o domingo subseqüente."
 * - Lei nº 11.213, de 11/11/1999: the same transfer for 25/11 only, 1999–2003.
 * https://leis.alesc.sc.gov.br/ato-normativo/14581
 * https://leis.alesc.sc.gov.br/ato-normativo/11819
 *
 * Weekdays below were checked against a perpetual calendar: 2026-08-11 is a
 * Tuesday, 2026-11-25 a Wednesday, 2024-08-11 a Sunday, 2004-08-11 a
 * Wednesday, 2004-11-25 a Thursday, 2000-11-25 a Saturday.
 */
import { describe, expect, it } from 'vitest';
import {
  businessDaysBetween,
  createCalendar,
  holidayName,
  holidays,
  isBusinessDay,
  isHoliday,
  resolveRuleDate,
  toISO,
  type HolidayRule,
} from '../src/index.js';

const scDates = (year: number): string[] =>
  holidays(year, { uf: 'SC', include: ['state'] }).map((holiday) => toISO(holiday.date));

describe('Santa Catarina: weekday holidays move to the following Sunday', () => {
  it('keeps the weekday a business day in 2026', () => {
    expect(isBusinessDay('2026-08-11', { uf: 'SC' })).toBe(true);
    expect(isBusinessDay('2026-11-25', { uf: 'SC' })).toBe(true);
  });

  it('names the transferred Sundays', () => {
    expect(holidayName('2026-08-16', { uf: 'SC' })).toBe('Dia do Estado de Santa Catarina');
    expect(holidayName('2026-11-29', { uf: 'SC' })).toBe('Dia de Santa Catarina de Alexandria');
    const [first] = holidays(2026, { uf: 'SC', include: ['state'] });
    expect(first?.canonicalDate).toEqual({ year: 2026, month: 8, day: 11 });
  });

  it('keeps a date that already falls on a Sunday (11/08/2024)', () => {
    expect(scDates(2024)[0]).toBe('2024-08-11');
    const [first] = holidays(2024, { uf: 'SC', include: ['state'] });
    expect(first?.canonicalDate).toBeUndefined();
  });

  it('uses the canonical dates in 2004, when no transfer rule was in force', () => {
    expect(scDates(2004)).toEqual(['2004-08-11', '2004-11-25']);
    expect(isHoliday('2004-08-11', { uf: 'SC' })).toBe(true);
  });

  it('moves 25/11 in 1999–2003 under Lei 11.213/1999 (Sat 2000-11-25 → Sun 26)', () => {
    expect(scDates(2000)).toEqual(['2000-11-26']);
    expect(scDates(1998)).toEqual(['1998-11-25']);
  });

  it('applies 11/08 only from Lei 12.906/2004', () => {
    expect(scDates(2003)).toEqual(['2003-11-30']);
  });

  it('agrees across createCalendar, businessDaysBetween and isBusinessDay', () => {
    const calendar = createCalendar({ uf: 'SC' });
    expect(calendar.isBusinessDay('2026-08-11')).toBe(true);
    expect(calendar.isBusinessDay('2026-11-25')).toBe(true);
    // Mon 10 .. Fri 14 Aug 2026: 3 business days strictly between, none lost.
    expect(businessDaysBetween('2026-08-10', '2026-08-14', { uf: 'SC' })).toBe(3);
    expect(calendar.businessDaysBetween('2026-11-23', '2026-11-27')).toBe(3);
  });
});

describe('transferToNextSunday rule kind', () => {
  const rule: HolidayRule = {
    kind: 'transferToNextSunday',
    id: 'test-transfer',
    namePt: 'Teste',
    nameEn: 'Test',
    type: 'state',
    law: 'Lei de teste (mecânica apenas)',
    month: 8,
    day: 11,
    transferPeriods: [{ since: 2010, until: 2012 }],
  };

  it('moves only inside the transfer periods', () => {
    // 2011-08-11 Thursday → Sunday 2011-08-14; 2009-08-11 (Tuesday) and
    // 2014-08-11 (Monday) stay, being outside the period.
    expect(toISO(resolveRuleDate(rule, 2011))).toBe('2011-08-14');
    expect(toISO(resolveRuleDate(rule, 2009))).toBe('2009-08-11');
    expect(toISO(resolveRuleDate(rule, 2014))).toBe('2014-08-11');
  });
});
