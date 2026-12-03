/**
 * Custom municipalities (plan item P2-9).
 *
 * The municipality, its IBGE code and its laws are made up: this file checks the
 * registration mechanics, not legal data. The IBGE code only has to start with
 * the state code of its UF (35 = SP, per IBGE's code table).
 *
 * Oracle for Easter-based dates: Gauss's Easter algorithm, re-implemented below
 * (the same method as tests/national.test.ts), not the library's easterSunday.
 */
import { afterEach, describe, expect, it } from 'vitest';
import {
  createCalendar,
  defineMunicipality,
  holidays,
  isBusinessDay,
  isHoliday,
  resetDefinitions,
  type MunicipalityDefinition,
} from '../src/index.js';

/** Gauss's Easter algorithm with its two classic exceptions; returns YYYY-MM-DD. */
function gaussEaster(year: number): string {
  const a = year % 19;
  const b = year % 4;
  const c = year % 7;
  const k = Math.floor(year / 100);
  const p = Math.floor((8 * k + 13) / 25);
  const q = Math.floor(k / 4);
  const m = (((15 - p + q - k) % 30) + 30) % 30;
  const n = (((4 + k - q) % 7) + 7) % 7;
  const d = (19 * a + m) % 30;
  const e = (2 * b + 4 * c + 6 * d + n) % 7;
  let month = 3;
  let day = 22 + d + e;
  if (d === 29 && e === 6) {
    [month, day] = [4, 19];
  } else if (d === 28 && e === 6 && a > 10) {
    [month, day] = [4, 18];
  } else if (day > 31) {
    [month, day] = [4, day - 31];
  }
  return `${String(year)}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** Add days to an ISO date with the platform's UTC calendar. */
function plusDays(iso: string, days: number): string {
  const time = Date.parse(`${iso}T00:00:00Z`) + days * 86_400_000;
  return new Date(time).toISOString().slice(0, 10);
}

const VILA_TESTE: MunicipalityDefinition = {
  ibge: '3599998',
  name: 'Vila de Teste',
  uf: 'SP',
  rules: [
    {
      kind: 'fixed',
      id: 'aniversario',
      namePt: 'Aniversário de Vila de Teste',
      nameEn: 'Vila de Teste anniversary',
      law: 'Lei Municipal de teste nº 1/2000',
      source: 'https://example.invalid/lei-1-2000',
      since: 2001,
      month: 3,
      day: 17,
    },
    {
      kind: 'easter',
      id: 'corpus-christi',
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal de teste nº 2/2000',
      source: 'https://example.invalid/lei-2-2000',
      offset: 60,
    },
  ],
};

afterEach(() => {
  resetDefinitions();
});

describe('defineMunicipality', () => {
  it('adds fixed and Easter-based municipal holidays for that city', () => {
    defineMunicipality(VILA_TESTE);
    for (const year of [2026, 2027, 2038]) {
      const corpus = plusDays(gaussEaster(year), 60);
      expect(isHoliday(corpus, { city: 'Vila de Teste' }), corpus).toBe(true);
      expect(isBusinessDay(corpus, { city: 'Vila de Teste' }), corpus).toBe(false);
    }
    // 2026-03-17 is a Tuesday (perpetual calendar).
    expect(isHoliday('2026-03-17', { city: 'Vila de Teste' })).toBe(true);
    expect(isBusinessDay('2026-03-17', { city: 'vila de teste' })).toBe(false);
    // `since: 2001` is honoured.
    expect(isHoliday('2000-03-17', { city: 'Vila de Teste' })).toBe(false);
  });

  it('accepts the IBGE code in `city` and stamps ids, type and scope', () => {
    defineMunicipality(VILA_TESTE);
    const list = holidays(2026, { city: '3599998', include: ['municipal'] });
    expect(list.map((holiday) => holiday.id)).toEqual([
      'vila-de-teste-aniversario',
      'vila-de-teste-corpus-christi',
    ]);
    expect(list.every((h) => h.type === 'municipal' && h.uf === 'SP')).toBe(true);
    expect(list[0]?.city).toBe('Vila de Teste');
    // Combined with the matching UF, state holidays are added as usual.
    expect(isHoliday('2026-07-09', { city: 'Vila de Teste', uf: 'SP' })).toBe(true);
  });

  it('rejects a UF that does not match the IBGE code or the city', () => {
    expect(() => defineMunicipality({ ...VILA_TESTE, uf: 'RJ' })).toThrow(RangeError);
    defineMunicipality(VILA_TESTE);
    expect(() => holidays(2026, { city: 'Vila de Teste', uf: 'RJ' })).toThrow(RangeError);
  });

  it('validates the definition', () => {
    expect(() => defineMunicipality({ ...VILA_TESTE, ibge: '35999' })).toThrow(RangeError);
    expect(() => defineMunicipality({ ...VILA_TESTE, name: 'Campinas', uf: 'XX' as 'SP' })).toThrow(
      RangeError,
    );
    expect(() => defineMunicipality({ ...VILA_TESTE, name: 'São Paulo' })).toThrow(RangeError);
    expect(() => defineMunicipality({ ...VILA_TESTE, name: ' ' })).toThrow(RangeError);
    const [first] = VILA_TESTE.rules;
    if (first === undefined) {
      throw new Error('fixture has rules');
    }
    expect(() =>
      defineMunicipality({ ...VILA_TESTE, rules: [{ ...first, source: 'not-a-url' }] }),
    ).toThrow(RangeError);
    expect(() => defineMunicipality({ ...VILA_TESTE, rules: [{ ...first, law: '' }] })).toThrow(
      RangeError,
    );
    defineMunicipality(VILA_TESTE);
    expect(() => defineMunicipality(VILA_TESTE)).toThrow(/already defined/);
  });

  it('does not leak into calendars without that city', () => {
    defineMunicipality(VILA_TESTE);
    expect(isHoliday('2026-03-17')).toBe(false);
    expect(isHoliday('2026-03-17', { uf: 'SP' })).toBe(false);
    expect(isHoliday('2026-03-17', { city: 'São Paulo' })).toBe(false);
    expect(createCalendar({ uf: 'SP' }).isBusinessDay('2026-03-17')).toBe(true);
  });

  it('names defineMunicipality in the unknown-city error', () => {
    expect(() => holidays(2026, { city: 'Campinas' })).toThrow(/defineMunicipality/);
    expect(() => isHoliday('2026-01-25', { city: 'Campinas' })).toThrow(RangeError);
  });

  it('takes effect for calendars created before the definition', () => {
    const calendar = createCalendar({ uf: 'SP' });
    expect(calendar.isBusinessDay('2026-03-17')).toBe(true);
    defineMunicipality(VILA_TESTE);
    const scoped = createCalendar({ city: 'Vila de Teste' });
    expect(scoped.isBusinessDay('2026-03-17')).toBe(false);
    resetDefinitions();
    expect(() => scoped.isBusinessDay('2026-03-17')).toThrow(RangeError);
  });
});
