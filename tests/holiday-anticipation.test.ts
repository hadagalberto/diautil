/**
 * National holidays observed on Mondays (1985–1990) and one-off national holidays.
 *
 * Oracle (texts read on official sites, 2026-12-24):
 * - Lei nº 7.320, de 11/06/1985 (DOU 12/06/1985), art. 1º: holidays falling from
 *   Tuesday to Friday are observed on the Monday of that week, except 1º/01, 7/09,
 *   25/12 and Good Friday. https://legis.senado.leg.br/norma/549196/publicacao/15715636
 * - Decreto nº 91.604, de 02/09/1985, art. 2º: a holiday that coincides with an
 *   election day is not brought forward.
 * - Lei nº 7.466, de 23/04/1986, art. 1º: 1º/05 is observed on its own date.
 * - Lei nº 8.087, de 29/10/1990 (DOU 30/10/1990) revokes Lei nº 7.320.
 * - Lei nº 7.658, de 29/04/1988: 13/05/1988 is a national holiday, not brought forward.
 * - Decreto nº 59.347/1966 and Decreto nº 2.012/1996: election days 03/10/1966 and
 *   03/10/1996 are national holidays.
 */
import { describe, expect, it } from 'vitest';
import { findHolidays, holidays, isBusinessDay, isHoliday, toISO } from '../src/index.js';

const isoList = (year: number): string[] => holidays(year).map((holiday) => toISO(holiday.date));

describe('Monday observance under Lei 7.320/1985', () => {
  it.each([
    ['1987-04-21', '1987-04-20'],
    ['1988-04-21', '1988-04-18'],
    ['1988-10-12', '1988-10-10'],
    ['1989-04-21', '1989-04-17'],
    ['1989-10-12', '1989-10-09'],
    ['1990-10-12', '1990-10-08'],
  ])('observes %s on %s', (legal, observed) => {
    expect(isHoliday(legal)).toBe(false);
    expect(isBusinessDay(legal)).toBe(true);
    expect(isBusinessDay(observed)).toBe(false);
    expect(isBusinessDay(observed, { calendar: 'bancario' })).toBe(false);
    const [entry] = findHolidays(observed);
    expect(entry?.law).toContain('Lei nº 7.320');
    expect(entry?.canonicalDate === undefined ? '' : toISO(entry.canonicalDate)).toBe(legal);
  });

  it('keeps the excepted dates, weekends and Mondays on their own date', () => {
    expect(isoList(1986)).toEqual([
      '1986-01-01',
      '1986-04-21', // Monday
      '1986-05-01', // Thursday, Lei 7.466/1986
      '1986-09-07',
      '1986-10-12',
      '1986-11-15',
      '1986-12-25',
    ]);
    // 7/09/1988 was a Wednesday and 25/12/1990 a Tuesday: both are excepted.
    expect(isHoliday('1988-09-07')).toBe(true);
    expect(isHoliday('1990-12-25')).toBe(true);
  });

  it('keeps 15/11 on the election days of 1988 and 1989 (Decreto 91.604, art. 2º)', () => {
    expect(isHoliday('1988-11-15')).toBe(true);
    expect(isHoliday('1989-11-15')).toBe(true);
  });

  it('applies only while the law was in force (12/06/1985 to 30/10/1990)', () => {
    expect(isHoliday('1983-04-21')).toBe(true); // Thursday
    expect(isHoliday('1990-11-15')).toBe(true); // Thursday, after Lei 8.087/1990
    expect(isHoliday('1992-04-21')).toBe(true); // Tuesday
  });
});

describe('one-off national holidays after 1949', () => {
  it.each([
    ['1966-10-03', 'Decreto nº 59.347'],
    ['1988-05-13', 'Lei nº 7.658'],
    ['1996-10-03', 'Decreto nº 2.012'],
  ])('declares %s (%s)', (date, law) => {
    expect(findHolidays(date)[0]?.law).toContain(law);
    expect(isBusinessDay(date)).toBe(false);
    const year = Number(date.slice(0, 4));
    expect(isHoliday(`${String(year - 1)}${date.slice(4)}`)).toBe(false);
    expect(isHoliday(`${String(year + 1)}${date.slice(4)}`)).toBe(false);
  });
});
