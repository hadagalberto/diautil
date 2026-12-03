/**
 * Banking calendar vs. the ANBIMA national holiday tables (plan item P1-1).
 *
 * Oracle: the dates below were copied by hand from the official ANBIMA pages
 * on 2026-12-03 — they are not produced by this library.
 * - https://www.anbima.com.br/feriados/fer_nacionais/2026.asp (13 dates)
 * - https://www.anbima.com.br/feriados/fer_nacionais/2023.asp (12 dates, no 20/11)
 * - https://www.anbima.com.br/feriados/fer_nacionais/2001.asp (12 dates, incl. 2/11 Finados)
 * - https://www.anbima.com.br/feriados/fer_nacionais/2002.asp (12 dates, incl. 2/11 Finados)
 * FEBRABAN lists the same 13 dates for 2026:
 * https://portal.febraban.org.br/noticia/4413/pt-br/
 */
import { describe, expect, it } from 'vitest';
import {
  businessDaysBetween,
  createCalendar,
  isBusinessDay,
  settlementD1,
  toISO,
} from '../src/index.js';

const ANBIMA: Readonly<Record<number, readonly string[]>> = {
  2026: [
    '2026-01-01',
    '2026-02-16',
    '2026-02-17',
    '2026-04-03',
    '2026-04-21',
    '2026-05-01',
    '2026-06-04',
    '2026-09-07',
    '2026-10-12',
    '2026-11-02',
    '2026-11-15',
    '2026-11-20',
    '2026-12-25',
  ],
  2023: [
    '2023-01-01',
    '2023-02-20',
    '2023-02-21',
    '2023-04-07',
    '2023-04-21',
    '2023-05-01',
    '2023-06-08',
    '2023-09-07',
    '2023-10-12',
    '2023-11-02',
    '2023-11-15',
    '2023-12-25',
  ],
  2002: [
    '2002-01-01',
    '2002-02-11',
    '2002-02-12',
    '2002-03-29',
    '2002-04-21',
    '2002-05-01',
    '2002-05-30',
    '2002-09-07',
    '2002-10-12',
    '2002-11-02',
    '2002-11-15',
    '2002-12-25',
  ],
  2001: [
    '2001-01-01',
    '2001-02-26',
    '2001-02-27',
    '2001-04-13',
    '2001-04-21',
    '2001-05-01',
    '2001-06-14',
    '2001-09-07',
    '2001-10-12',
    '2001-11-02',
    '2001-11-15',
    '2001-12-25',
  ],
};

/** Every date of `year` as YYYY-MM-DD with its weekday (0 = Sunday), via UTC. */
function daysOf(year: number): { iso: string; weekday: number }[] {
  const result: { iso: string; weekday: number }[] = [];
  for (let time = Date.UTC(year, 0, 1); ; time += 86_400_000) {
    const date = new Date(time);
    if (date.getUTCFullYear() !== year) {
      return result;
    }
    result.push({ iso: date.toISOString().slice(0, 10), weekday: date.getUTCDay() });
  }
}

describe('banking calendar matches ANBIMA national holidays', () => {
  it.each(Object.keys(ANBIMA).map(Number))('agrees with ANBIMA %i in both directions', (year) => {
    const listed = new Set(ANBIMA[year]);
    for (const iso of listed) {
      expect(isBusinessDay(iso, { calendar: 'bancario' }), `${iso} listed by ANBIMA`).toBe(false);
    }
    for (const { iso, weekday } of daysOf(year)) {
      if (weekday === 0 || weekday === 6 || listed.has(iso)) {
        continue;
      }
      expect(isBusinessDay(iso, { calendar: 'bancario' }), `${iso} not listed`).toBe(true);
    }
  });

  it('settles D+1 from the eve of Corpus Christi on the following day', () => {
    // 2026-06-04 (Thursday) is Corpus Christi on the ANBIMA/FEBRABAN 2026 lists.
    expect(toISO(settlementD1('2026-06-03'))).toBe('2026-06-05');
  });

  it('keeps 20/11/2023 a banking business day (absent from ANBIMA 2023)', () => {
    expect(isBusinessDay('2023-11-20', { calendar: 'bancario' })).toBe(true);
  });

  it('keeps Ash Wednesday a banking business day (FEBRABAN: branches open at 12h)', () => {
    expect(isBusinessDay('2026-02-18', { calendar: 'bancario' })).toBe(true);
  });

  it('closes on Finados before 2003 only in the banking calendar', () => {
    expect(isBusinessDay('2000-11-02', { calendar: 'bancario' })).toBe(false);
    expect(isBusinessDay('2000-11-02')).toBe(true);
    // From 2003, Finados is a national holiday (Lei 10.607/2002) in both.
    expect(isBusinessDay('2004-11-02')).toBe(false);
    expect(
      createCalendar({ calendar: 'bancario' })
        .holidays(2004)
        .filter((holiday) => toISO(holiday.date) === '2004-11-02'),
    ).toHaveLength(1);
  });

  it('leaves the civil calendar unchanged on Corpus Christi', () => {
    expect(isBusinessDay('2026-06-04')).toBe(true);
    expect(businessDaysBetween('2026-06-03', '2026-06-05')).toBe(1);
    expect(businessDaysBetween('2026-06-03', '2026-06-05', { calendar: 'bancario' })).toBe(0);
  });
});
