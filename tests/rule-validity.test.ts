/**
 * Start years of the state and municipal rules (plan item P1-2).
 *
 * Oracle: the creating laws. Each boundary below was worked out by hand from
 * the norm's publication date and the holiday date of that year; it is not
 * read back from the library. The law, its publication and the reasoning are
 * quoted in the comment above each `since` in src/holidays/state.ts and
 * src/holidays/municipal.ts. Easter-based dates were computed with an
 * independent Gauss/Meeus implementation (outside this library):
 *   Easter 1971-04-11, 1972-04-02, 1979-04-15, 2006-04-16, 2007-04-08.
 *
 * Policy: `since` is the first year whose holiday date falls on or after the
 * norm's publication. When a norm could not be read, `since` stays undefined
 * and the rule is listed in docs/unverified.md ("Start year unverified").
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { holidays, isHoliday, toISO, type HolidayRule } from '../src/index.js';
import { municipalRulesByCapital } from '../src/holidays/municipal.js';
import { stateRulesByUF } from '../src/holidays/state.js';

const ALL_RULES: readonly HolidayRule[] = [
  ...Object.values(stateRulesByUF).flat(),
  ...Object.values(municipalRulesByCapital).flat(),
];

/**
 * Rules whose creating norm could not be confirmed. Must equal the table in
 * docs/unverified.md, section "Start year unverified".
 */
const START_YEAR_UNVERIFIED = [
  'al-emancipacao',
  'al-evangelico',
  'go-fundacao-goias',
  'go-pedra-fundamental-goiania',
  'maceio-marechal-floriano',
  'manaus-elevacao-provincia',
  'manaus-elevacao-cidade',
  'vitoria-penha',
  'sao-luis-sao-pedro',
  'sao-luis-aniversario',
  'sao-luis-conceicao',
  'recife-sexta-feira-santa',
  'recife-sao-joao',
  'recife-carmo',
  'recife-conceicao',
  'teresina-sexta-feira-santa',
  'teresina-corpus-christi',
  'teresina-finados',
  'teresina-conceicao',
  'teresina-aniversario',
  'florianopolis-emancipacao',
  'florianopolis-sexta-feira-santa',
  'florianopolis-corpus-christi',
  'florianopolis-finados',
  'aracaju-aniversario',
  'aracaju-padroeira',
];

/**
 * Rules allowed to start before the oldest year named in their `law` string.
 * Empty today: every citation names the creating norm. Add an entry only with a
 * comment explaining why.
 */
const LAW_YEAR_EXCEPTIONS: readonly string[] = [];

function docsUnverifiedIds(): string[] {
  const text = readFileSync(new URL('../docs/unverified.md', import.meta.url), 'utf8');
  const start = text.indexOf('### Start year unverified');
  const end = text.indexOf('\n### ', start + 1);
  expect(start).toBeGreaterThan(-1);
  return [...text.slice(start, end).matchAll(/^\| `([a-z0-9-]+)`/gm)].map(
    (match) => match[1] ?? '',
  );
}

const hasHoliday = (iso: string, place: { uf: 'PE' } | { city: string }): boolean =>
  isHoliday(iso, place);

describe('rule start years (since)', () => {
  it('gives every rule a numeric since, except the documented unverified ones', () => {
    const missing = ALL_RULES.filter((rule) => rule.since === undefined).map((rule) => rule.id);
    expect(missing.sort()).toEqual([...START_YEAR_UNVERIFIED].sort());
    for (const rule of ALL_RULES) {
      if (rule.since !== undefined) {
        expect(Number.isInteger(rule.since), rule.id).toBe(true);
        expect(rule.since, rule.id).toBeGreaterThanOrEqual(1900);
        expect(rule.since, rule.id).toBeLessThanOrEqual(2026);
      }
      if (rule.until !== undefined) {
        expect(rule.until, rule.id).toBeGreaterThanOrEqual(rule.since ?? 1900);
      }
    }
  });

  it('lists the same unverified rules in docs/unverified.md', () => {
    expect(docsUnverifiedIds().sort()).toEqual([...START_YEAR_UNVERIFIED].sort());
  });

  it('never starts a rule before the oldest law year it cites', () => {
    for (const rule of ALL_RULES) {
      const years = [...rule.law.matchAll(/\b(1[89]\d\d|20\d\d)\b/g)].map((match) =>
        Number(match[1]),
      );
      if (rule.since === undefined || LAW_YEAR_EXCEPTIONS.includes(rule.id)) {
        continue;
      }
      // Every rule with a since must name a dated norm, so the check is never vacuous.
      expect(years.length, `${rule.id}: ${rule.law}`).toBeGreaterThan(0);
      expect(rule.since, `${rule.id}: ${rule.law}`).toBeGreaterThanOrEqual(Math.min(...years));
    }
  });
});

describe('law-derived boundaries (hand-checked)', () => {
  it('starts the PE data magna in 2018 (Lei 16.059 published 09/06/2017)', () => {
    expect(hasHoliday('2017-03-06', { uf: 'PE' })).toBe(false);
    expect(hasHoliday('2018-03-06', { uf: 'PE' })).toBe(true);
  });

  it('has no Tocantins creation holiday before the state law (Lei 098/1989)', () => {
    expect(holidays(1987, { uf: 'TO' }).some((h) => h.id === 'to-criacao-estado')).toBe(false);
    // Lei 098 is of 17/11/1989, after 05/10/1989, so the first holiday is 1990.
    expect(holidays(1989, { uf: 'TO' }).some((h) => h.id === 'to-criacao-estado')).toBe(false);
    expect(holidays(1990, { uf: 'TO' }).some((h) => h.id === 'to-criacao-estado')).toBe(true);
  });

  it('returns only national holidays for Palmas in 1988 (city founded 1989/1990)', () => {
    const list = holidays(1988, { city: 'Palmas' });
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((holiday) => holiday.type === 'national')).toBe(true);
    // Lei 108, de 15/05/1991, created the 20/05 anniversary holiday.
    expect(hasHoliday('1990-05-20', { city: 'Palmas' })).toBe(false);
    expect(hasHoliday('1991-05-20', { city: 'Palmas' })).toBe(true);
  });

  it.each([
    // [rule id, last year without it, first year with it] — from the creating law.
    ['ac-aniversario', 1964, 1965], // Lei 14, DOE 12/09/1964; 15/06/1964 had passed.
    ['ap-sao-jose', 2002, 2003], // DOE 11/06/2002; 19/03/2002 had passed.
    ['ce-data-magna', 2011, 2012], // EC 73, DO 06/12/2011.
    ['es-penha', 2019, 2020], // Lei 11.010, DO 04/07/2019; Penha 2019 was 29/04.
    ['rj-zumbi', 2001, 2002], // Lei 4.007, published 14/11/2002; 20/11 follows.
    ['rj-corpus-christi', 2025, 2026], // Lei 11.002, DO 23/10/2025; CC 2025 was 19/06.
    ['ma-corpus-christi', 2021, 2022], // Lei 11.539 of 21/09/2021; CC 2021 was 03/06.
    ['rs-data-magna', 1994, 1995], // Lei 9.093 of 12/09/1995; Decreto 36.180 of 18/09/1995.
    ['sp-revolucao-constitucionalista', 1996, 1997], // Lei 9.497 of 05/03/1997.
    ['to-senhor-do-bonfim', 2024, 2025], // Lei 4.509, DO 26/09/2024; 15/08/2024 had passed.
    ['manaus-paixao-cristo', 2006, 2007], // Lei 1.001 of 10/07/2006; GF 2006 was 14/04.
    ['manaus-corpus-christi', 2005, 2006], // Lei 970, DOM 12/05/2006; CC 2006 was 15/06.
    ['sao-paulo-consciencia-negra', 2003, 2004], // Lei 13.707 of 07/01/2004.
    ['palmas-aniversario', 1990, 1991], // Lei 108 of 15/05/1991.
  ] as const)('%s starts after %i, in %i', (id, before, first) => {
    const rule = ALL_RULES.find((entry) => entry.id === id);
    if (rule === undefined) {
      throw new Error(`missing rule ${id}`);
    }
    expect(rule.since).toBe(first);
    const { uf, city } = rule;
    const ids = (year: number): string[] =>
      (city !== undefined ? holidays(year, { city }) : holidays(year, uf ? { uf } : {})).map(
        (holiday) => holiday.id,
      );
    expect(ids(before)).not.toContain(id);
    expect(ids(first)).toContain(id);
  });

  it('ends the RO evangélico holiday after 2019 (STF, ADI 3940, judged March 2020)', () => {
    const ids = (year: number): string[] =>
      holidays(year, { uf: 'RO', include: ['state'] }).map((holiday) => holiday.id);
    expect(ids(2001)).not.toContain('ro-evangelico');
    expect(ids(2002)).toContain('ro-evangelico');
    expect(ids(2019)).toContain('ro-evangelico');
    expect(ids(2020)).not.toContain('ro-evangelico');
  });
});

describe('holidays dropped and later restored by law', () => {
  const dates = (year: number, city: string): string[] =>
    holidays(year, { city }).map((holiday) => toISO(holiday.date));

  it('Fortaleza 15/08: Lei 163/1949, dropped by Lei 3.347/1967, restored by Lei 8.796/2003', () => {
    expect(dates(1949, 'Fortaleza')).not.toContain('1949-08-15');
    expect(dates(1950, 'Fortaleza')).toContain('1950-08-15');
    expect(dates(1966, 'Fortaleza')).toContain('1966-08-15');
    expect(dates(1967, 'Fortaleza')).not.toContain('1967-08-15');
    expect(dates(2003, 'Fortaleza')).not.toContain('2003-08-15');
    expect(dates(2004, 'Fortaleza')).toContain('2004-08-15');
  });

  it('Cuiabá 08/12: Lei 1.077/1968, ponto facultativo by Lei 4.672/2004, restored in 2012', () => {
    expect(dates(1968, 'Cuiabá')).toContain('1968-12-08');
    expect(dates(2003, 'Cuiabá')).toContain('2003-12-08');
    expect(dates(2005, 'Cuiabá')).not.toContain('2005-12-08');
    expect(dates(2011, 'Cuiabá')).not.toContain('2011-12-08');
    expect(dates(2012, 'Cuiabá')).toContain('2012-12-08');
  });

  it('Porto Alegre Corpus Christi: Lei 3.033/1967, dropped 1971, restored from 1979', () => {
    expect(dates(1971, 'Porto Alegre')).toContain('1971-06-10');
    expect(dates(1972, 'Porto Alegre')).not.toContain('1972-06-01');
    expect(dates(1978, 'Porto Alegre')).not.toContain('1978-05-25');
    expect(dates(1979, 'Porto Alegre')).toContain('1979-06-14');
  });
});
