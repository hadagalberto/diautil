/**
 * Election days (plan item P2-8).
 *
 * Oracle:
 * - Lei 4.737/1965 (Código Eleitoral), art. 380: "Será feriado nacional o dia em
 *   que se realizarem eleições de data fixada pela Constituição Federal".
 *   https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm
 * - CF arts. 28, 29, II and 77 (EC 16/1997): first round on the first Sunday of
 *   October, second round on the last Sunday of October.
 * - 2026: Resolução TSE nº 23.760/2026 sets 04/10/2026 and 25/10/2026.
 * - 2020: EC 107/2020, art. 1º moved the municipal elections to 15/11 and 29/11.
 * The Sundays below were computed by hand (Python `datetime`), not by the
 * library; they match the dates of the real elections.
 */
import { describe, expect, it } from 'vitest';
import { holidays, isBusinessDay, isHoliday, toISO } from '../src/index.js';

const electionDates = (year: number): string[] =>
  holidays(year, { include: ['election'] }).map((holiday) => toISO(holiday.date));

const EXPECTED: Readonly<Record<number, readonly [string, string]>> = {
  1998: ['1998-10-04', '1998-10-25'],
  2000: ['2000-10-01', '2000-10-29'],
  2002: ['2002-10-06', '2002-10-27'],
  2014: ['2014-10-05', '2014-10-26'],
  2018: ['2018-10-07', '2018-10-28'],
  2020: ['2020-11-15', '2020-11-29'],
  2022: ['2022-10-02', '2022-10-30'],
  2024: ['2024-10-06', '2024-10-27'],
  2026: ['2026-10-04', '2026-10-25'],
};

describe('election days', () => {
  it('contains the 2026 first and second rounds (Resolução TSE 23.760/2026)', () => {
    expect(electionDates(2026)).toEqual(['2026-10-04', '2026-10-25']);
  });

  it('is empty in odd years', () => {
    expect(electionDates(2025)).toEqual([]);
    expect(electionDates(2027)).toEqual([]);
  });

  it.each(Object.entries(EXPECTED))('matches the constitutional Sundays in %s', (year, dates) => {
    expect(electionDates(Number(year))).toEqual(dates);
  });

  it('uses the EC 107/2020 dates in 2020, not October', () => {
    expect(electionDates(2020)).not.toContain('2020-10-04');
    const [first] = holidays(2020, { include: ['election'] });
    expect(first?.law).toContain('Emenda Constitucional nº 107');
    expect(first?.canonicalDate).toEqual({ year: 2020, month: 10, day: 4 });
  });

  it('is not modelled before EC 16/1997', () => {
    expect(electionDates(1996)).toEqual([]);
  });

  it('cites Lei nº 4.737/1965, art. 380 on every entry', () => {
    for (const year of [1998, 2020, 2026]) {
      for (const holiday of holidays(year, { include: ['election'] })) {
        expect(holiday.law).toContain('Lei nº 4.737/1965, art. 380');
        expect(holiday.type).toBe('election');
      }
    }
  });

  it('marks the second round with its own id and a note', () => {
    const second = holidays(2026, { include: ['election'] })[1];
    expect(second?.id).toBe('election-second-round');
    expect(second?.note).toContain('segundo turno');
  });

  it('is opt-in: absent from the default calendar', () => {
    expect(isHoliday('2026-10-04')).toBe(false);
    expect(isHoliday('2026-10-04', { include: ['national', 'election'] })).toBe(true);
    expect(holidays(2026)).toHaveLength(9);
  });

  it('keeps 15/11/2020 a national holiday, with the election as a merged citation', () => {
    const [entry] = holidays(2020, { include: ['national', 'election'] }).filter(
      (holiday) => toISO(holiday.date) === '2020-11-15',
    );
    expect(entry?.type).toBe('national');
    expect(entry?.alsoDeclaredBy?.map((other) => other.id)).toContain('election-first-round');
  });

  it('never changes business days (elections fall on Sundays)', () => {
    // 2020-11-29 is a Sunday; Monday 2020-11-30 stays a business day.
    expect(isBusinessDay('2020-11-30', { include: ['national', 'election'] })).toBe(true);
  });
});
