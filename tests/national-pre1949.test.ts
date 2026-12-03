/**
 * National holidays before Lei 662/1949 (plan item P1-5, option A).
 *
 * Oracle: the federal texts, read on Câmara/Planalto on 2026-12-03. Each
 * expected list below is written by hand from them:
 * - Decreto nº 19.488, de 15/12/1930, art. 1º: 1º/01, 1º/05, 7/09, 2/11, 15/11, 25/12.
 *   https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-19488-15-dezembro-1930-508040-publicacaooriginal-1-pe.html
 * - Decreto nº 22.647, de 17/04/1933 (DOU 18/04/1933): restores 21/04.
 * - Lei nº 108, de 29/10/1935 (DOU 05/11/1935), art. 1º: 1º/01, 21/04, 1º/05, 3/05, 16/07,
 *   7/09, 12/10, 2/11, 15/11, 25/12. https://www.planalto.gov.br/ccivil_03/leis/1930-1949/l0108.htm
 * - Decreto-Lei nº 486, de 10/06/1938 (DOU 11/06/1938), art. 1º: 1º/01, 21/04, 1º/05, 7/09,
 *   2/11, 15/11, 25/12.
 * - Decreto-Lei nº 9.908, de 17/09/1946: 18/09/1946 only.
 * - Lei nº 662, de 06/04/1949 (DOU 13/04/1949), original art. 1º: 1º/01, 1º/05, 7/09, 15/11,
 *   25/12, "revogadas as disposições em contrário".
 *
 * Deviation from the plan: the plan expected six dates for 1940, from Decreto
 * 19.488/1930 alone. In 1940 the list in force was DL 486/1938, which also has
 * 21/04 (restored in 1933 by Decreto 22.647), so 1940 has seven dates.
 */
import { describe, expect, it } from 'vitest';
import { HOLIDAY_DATA_MIN_YEAR, holidays, isBusinessDay, toISO } from '../src/index.js';

const isoList = (year: number): string[] => holidays(year).map((holiday) => toISO(holiday.date));

describe('national holidays 1931–1949', () => {
  it('uses Decreto 19.488/1930 in 1931 and 1932 (no 21/04)', () => {
    expect(isoList(1931)).toEqual([
      '1931-01-01',
      '1931-05-01',
      '1931-09-07',
      '1931-11-02',
      '1931-11-15',
      '1931-12-25',
    ]);
    expect(isoList(1932)).not.toContain('1932-04-21');
  });

  it('adds 21/04 from 1933 (Decreto 22.647, DOU 18/04/1933)', () => {
    expect(isoList(1933)).toContain('1933-04-21');
  });

  it('uses the ten dates of Lei 108/1935 in 1936 and 1937', () => {
    expect(isoList(1936)).toEqual([
      '1936-01-01',
      '1936-04-21',
      '1936-05-01',
      '1936-05-03',
      '1936-07-16',
      '1936-09-07',
      '1936-10-12',
      '1936-11-02',
      '1936-11-15',
      '1936-12-25',
    ]);
    // 1935: Lei 108 published 05/11/1935, after 3/05, 16/07 and 12/10.
    expect(isoList(1935)).not.toContain('1935-05-03');
    expect(isoList(1935)).not.toContain('1935-10-12');
  });

  it('switches to DL 486/1938 (DOU 11/06/1938) mid-1938', () => {
    // 3/05/1938 came before DL 486, so Lei 108 still applied; 16/07 and 12/10 did not.
    expect(isoList(1938)).toContain('1938-05-03');
    expect(isoList(1938)).not.toContain('1938-07-16');
    expect(isoList(1938)).not.toContain('1938-10-12');
  });

  it('returns the DL 486/1938 list in 1940', () => {
    expect(isoList(1940)).toEqual([
      '1940-01-01',
      '1940-04-21',
      '1940-05-01',
      '1940-09-07',
      '1940-11-02',
      '1940-11-15',
      '1940-12-25',
    ]);
    expect(isBusinessDay('1940-12-25')).toBe(false);
    expect(isBusinessDay('1945-12-25')).toBe(false);
  });

  it('adds the one-off 18/09/1946 (DL 9.908/1946)', () => {
    expect(isoList(1946)).toContain('1946-09-18');
    expect(isoList(1947)).not.toContain('1947-09-18');
  });

  it('applies Lei 662 from its publication on 13/04/1949', () => {
    // 1º/01/1949 is before Lei 662, so DL 486/1938 still made it a holiday.
    // 21/04 and 02/11 fall after 13/04/1949 and are not in Lei 662's list.
    expect(isoList(1949)).toEqual([
      '1949-01-01',
      '1949-05-01',
      '1949-09-07',
      '1949-11-15',
      '1949-12-25',
    ]);
    expect(isoList(1948)).toContain('1948-04-21');
    expect(isoList(1948)).toContain('1948-11-02');
    // Tiradentes returns in 1951 (Lei 1.266/1950), Finados in 2003 (Lei 10.607/2002).
    expect(isoList(1950)).not.toContain('1950-04-21');
    expect(isoList(1951)).toContain('1951-04-21');
  });

  it('cites the creating norm for each pre-1949 date', () => {
    const [newYear] = holidays(1940);
    expect(newYear?.law).toContain('Decreto nº 19.488');
    expect(newYear?.law).toContain('Decreto-Lei nº 486');
    const tiradentes = holidays(1940).find((holiday) => toISO(holiday.date) === '1940-04-21');
    expect(tiradentes?.law).toContain('Decreto nº 22.647');
  });
});

describe('years before the verified data', () => {
  it('starts holiday data in 1931', () => {
    expect(HOLIDAY_DATA_MIN_YEAR).toBe(1931);
  });

  it('throws RangeError for holiday and business-day lookups before 1931', () => {
    expect(() => holidays(1930)).toThrow(RangeError);
    expect(() => holidays(1900)).toThrow(/1931/);
    expect(() => isBusinessDay('1925-03-02')).toThrow(RangeError);
  });
});
