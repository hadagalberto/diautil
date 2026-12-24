/**
 * One-year legal transfers of a holiday (plan item P2-11).
 *
 * Oracle (texts read on official sites, 2026-12-03):
 * - Lei SP nº 9.497/1997: 9 de julho is a state civil holiday.
 * - Lei SP nº 17.264, de 22/05/2020, art. 1º: in 2020 only, 9 de julho "será
 *   comemorado, excepcionalmente no exercício de 2020, em 25 de maio desse ano".
 *   https://www.al.sp.gov.br/repositorio/legislacao/lei/2020/lei-17264-22.05.2020.html
 * - Decreto (São Paulo city) nº 59.450, de 18/05/2020, art. 1º: Corpus Christi and
 *   Consciência Negra 2020 brought forward to 20 and 21 May 2020.
 * - Decreto (Porto Velho) nº 16.943, de 30/09/2020: 02/10/2020 postponed to
 *   05/01/2021.
 */
import { afterEach, describe, expect, it } from 'vitest';
import {
  businessDaysBetween,
  createCalendar,
  defineHolidayOverride,
  defineMunicipality,
  findHolidays,
  holidays,
  isBusinessDay,
  isHoliday,
  resetDefinitions,
  toISO,
} from '../src/index.js';

afterEach(() => {
  resetDefinitions();
});

describe('built-in 2020 transfers', () => {
  it('moves the SP 9 de julho to 25/05 in 2020 only (Lei 17.264/2020)', () => {
    expect(isHoliday('2020-07-09', { uf: 'SP' })).toBe(false);
    expect(isHoliday('2020-05-25', { uf: 'SP' })).toBe(true);
    expect(isHoliday('2021-07-09', { uf: 'SP' })).toBe(true);
    expect(isHoliday('2019-07-09', { uf: 'SP' })).toBe(true);
  });

  it('cites Lei nº 17.264/2020 on the 2020 entry and keeps the legal date', () => {
    const [entry] = findHolidays('2020-05-25', { uf: 'SP' });
    expect(entry?.id).toBe('sp-revolucao-constitucionalista');
    expect(entry?.law).toContain('Lei nº 17.264');
    expect(entry?.canonicalDate).toEqual({ year: 2020, month: 7, day: 9 });
  });

  it('counts business days across mid-2020 with the swap', () => {
    // Mon 2020-05-25 is a holiday in SP; Thu 2020-07-09 is a business day.
    expect(isBusinessDay('2020-05-25', { uf: 'SP' })).toBe(false);
    expect(isBusinessDay('2020-07-09', { uf: 'SP' })).toBe(true);
    // Fri 22 May .. Tue 26 May 2020: strictly between are Sat, Sun, Mon (holiday).
    expect(businessDaysBetween('2020-05-22', '2020-05-26', { uf: 'SP' })).toBe(0);
  });

  it('moves São Paulo city Corpus Christi and Consciência Negra to 20 and 21 May 2020', () => {
    const dates = holidays(2020, { city: 'São Paulo', include: ['municipal'] }).map((holiday) =>
      toISO(holiday.date),
    );
    expect(dates).toContain('2020-05-20');
    expect(dates).toContain('2020-05-21');
    expect(dates).not.toContain('2020-06-11');
    expect(dates).not.toContain('2020-11-20');
    // 2021 is back to the legal dates (Corpus Christi 2021-06-03).
    expect(isHoliday('2021-06-03', { city: 'São Paulo' })).toBe(true);
  });

  it('moves Porto Velho 02/10/2020 into the next year (05/01/2021)', () => {
    expect(isHoliday('2020-10-02', { city: 'Porto Velho' })).toBe(false);
    expect(isHoliday('2021-01-05', { city: 'Porto Velho' })).toBe(true);
    expect(isHoliday('2021-10-02', { city: 'Porto Velho' })).toBe(true);
  });
});

describe('public override API (mechanics only)', () => {
  // A made-up municipality and rule: no legal source is claimed.
  const define = (): void => {
    defineMunicipality({
      ibge: '3599999',
      name: 'Cidade Teste',
      uf: 'SP',
      rules: [
        {
          kind: 'fixed',
          id: 'festa',
          namePt: 'Festa de teste',
          nameEn: 'Test feast',
          law: 'Lei de teste',
          source: 'https://example.invalid/lei',
          month: 8,
          day: 10,
        },
      ],
    });
  };

  it('drops the rule date and adds the new one in the given year', () => {
    define();
    const calendar = createCalendar({ city: 'Cidade Teste' });
    // The calendar was created before the override: it must still see it.
    expect(calendar.isBusinessDay('2027-08-10')).toBe(false);
    defineHolidayOverride({
      ruleId: 'cidade-teste-festa',
      year: 2027,
      date: '2027-08-13',
      law: 'Decreto de teste',
      source: 'https://example.invalid/decreto',
    });
    expect(calendar.isBusinessDay('2027-08-10')).toBe(true);
    expect(calendar.isBusinessDay('2027-08-13')).toBe(false);
    expect(isHoliday('2028-08-10', { city: 'Cidade Teste' })).toBe(true);
    const [moved] = findHolidays('2027-08-13', { city: 'Cidade Teste' });
    expect(moved?.law).toBe('Decreto de teste');
    expect(moved?.note).toContain('10/08/2027');
  });

  it('replaces a built-in transfer of the same rule and year', () => {
    defineHolidayOverride({
      ruleId: 'sp-revolucao-constitucionalista',
      year: 2020,
      date: '2020-08-14',
      law: 'Decreto de teste',
      source: 'https://example.invalid/decreto',
    });
    const dates = holidays(2020, { uf: 'SP', include: ['state'] }).map((h) => toISO(h.date));
    expect(dates).toEqual(['2020-08-14']);
  });

  it('rejects a duplicate or invalid override', () => {
    const base = {
      ruleId: 'x-rule',
      year: 2027,
      date: '2027-01-02',
      law: 'Decreto',
      source: 'https://example.invalid/',
    };
    defineHolidayOverride(base);
    expect(() => defineHolidayOverride(base)).toThrow(RangeError);
    expect(() => defineHolidayOverride({ ...base, year: 2028, source: 'not a url' })).toThrow(
      RangeError,
    );
    expect(() => defineHolidayOverride({ ...base, year: 2028, law: ' ' })).toThrow(RangeError);
    expect(() => defineHolidayOverride({ ...base, year: 1800 })).toThrow(RangeError);
    expect(() => defineHolidayOverride({ ...base, year: 2029, ruleId: '' })).toThrow(RangeError);
    expect(() => defineHolidayOverride({ ...base, year: 2029, date: '2029-02-30' })).toThrow(
      RangeError,
    );
  });

  it('ignores an override whose rule is not in force that year', () => {
    defineHolidayOverride({
      ruleId: 'black-consciousness-day',
      year: 2010,
      date: '2010-11-22',
      law: 'Decreto de teste',
      source: 'https://example.invalid/',
    });
    // Zumbi is a national holiday only from 2024 (Lei 14.759/2023).
    expect(isHoliday('2010-11-22')).toBe(false);
  });
});
