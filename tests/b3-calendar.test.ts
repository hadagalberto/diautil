/**
 * B3 exchange calendar and the ANBIMA 252 business-day count (plan item P2-10).
 *
 * Oracle: B3, "Calendário de negociação — Feriados", read on 2026-12-03:
 * https://www.b3.com.br/pt_br/solucoes/plataformas/puma-trading-system/para-participantes-e-traders/calendario-de-negociacao/feriados/
 * The 2026 dates below are copied by hand from that page (entries where the page
 * says there is no trading in the equity market, "Não haverá negociação nos
 * mercados de renda variável", or no B3 trading session at all). 18/02/2026, Ash
 * Wednesday, is listed with trading from 13h, so it stays a business day.
 *
 * Earlier years on the same page:
 * - 2022: 30/12/2022 (Friday; 31/12 is a Saturday) has no B3 trading session.
 * - 2023: 29/12/2023 "Expediente interno nas instituições bancárias" (31/12 is a
 *   Sunday); 25/01/2023 and 20/11/2023 have equity trading.
 * - 2024: 25/01/2024 and 09/07/2024 have equity trading; 24/12/2024 and
 *   31/12/2024 have no B3 trading session.
 * - 2027: the weekday closures in B3_2027_CLOSED below; 10/02/2027 (Ash Wednesday)
 *   has trading from 13h.
 * - 2021: 25/01/2021 and 09/07/2021 (São Paulo holidays) had no equity trading.
 *   That practice is not modelled, so the B3 calendar starts in 2022.
 *
 * The 252 count is checked against weekdays minus the ANBIMA 2026 national
 * holiday list (https://www.anbima.com.br/feriados/fer_nacionais/2026.asp, the
 * same list as tests/banking-anbima.test.ts), iterated with the platform's UTC
 * calendar, not with the library.
 */
import { describe, expect, it } from 'vitest';
import {
  B3_CALENDAR_MIN_YEAR,
  businessDays252,
  businessDaysBetween,
  createCalendar,
  isBusinessDay,
  toISO,
} from '../src/index.js';

const B3_2026_CLOSED = [
  '2026-01-01', // Confraternização Universal
  '2026-02-16', // Carnaval
  '2026-02-17', // Carnaval
  '2026-04-03', // Sexta-feira Santa
  '2026-04-21', // Tiradentes
  '2026-05-01', // Dia do Trabalho
  '2026-06-04', // Corpus Christi
  '2026-09-07', // Independência do Brasil
  '2026-10-12', // Nossa Senhora Aparecida
  '2026-11-02', // Finados
  '2026-11-20', // Dia Nacional de Zumbi e Consciência Negra
  '2026-12-24', // Véspera de Natal
  '2026-12-25', // Natal
  '2026-12-31', // Expediente interno nas instituições bancárias (sem sessão na B3)
] as const;

/** Weekday closures of 2027 (25/12/2027 is a Saturday), copied from the same page. */
const B3_2027_CLOSED = [
  '2027-01-01', // Confraternização Universal
  '2027-02-08', // Carnaval
  '2027-02-09', // Carnaval
  '2027-03-26', // Sexta-feira Santa
  '2027-04-21', // Tiradentes
  '2027-05-27', // Corpus Christi
  '2027-09-07', // Independência do Brasil
  '2027-10-12', // Nossa Srª Aparecida
  '2027-11-02', // Finados
  '2027-11-15', // Proclamação da República
  '2027-12-24', // Véspera de Natal
  '2027-12-31', // Expediente interno nas instituições bancárias (sem sessão na B3)
] as const;

const ANBIMA_2026 = new Set([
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
]);

/** Weekdays in [from, to) that are not on the ANBIMA list, by plain iteration. */
function anbimaCount(from: string, to: string): number {
  let count = 0;
  for (let time = Date.parse(`${from}T00:00:00Z`); time < Date.parse(`${to}T00:00:00Z`);) {
    const date = new Date(time);
    const weekday = date.getUTCDay();
    if (weekday !== 0 && weekday !== 6 && !ANBIMA_2026.has(date.toISOString().slice(0, 10))) {
      count += 1;
    }
    time += 86_400_000;
  }
  return count;
}

describe("calendar: 'b3'", () => {
  it.each(B3_2026_CLOSED)('closes on %s (B3 2026 list)', (date) => {
    expect(isBusinessDay(date, { calendar: 'b3' })).toBe(false);
  });

  it('leaves the banking calendar unchanged on the B3-only dates', () => {
    // Only 24/12 and 31/12 are B3-only; every other date is also a bank holiday.
    const b3Only = new Set<string>(['2026-12-24', '2026-12-31']);
    for (const date of B3_2026_CLOSED) {
      expect(isBusinessDay(date, { calendar: 'bancario' }), date).toBe(b3Only.has(date));
    }
  });

  it('has exactly the 14 listed weekday closures in 2026', () => {
    const closed = createCalendar({ calendar: 'b3' })
      .holidays(2026)
      .map((holiday) => toISO(holiday.date))
      .filter((iso) => {
        const weekday = new Date(`${iso}T00:00:00Z`).getUTCDay();
        return weekday !== 0 && weekday !== 6;
      });
    expect(closed).toEqual([...B3_2026_CLOSED]);
  });

  it('matches the weekday closures of the B3 2027 list', () => {
    const closed = createCalendar({ calendar: 'b3' })
      .holidays(2027)
      .map((holiday) => toISO(holiday.date))
      .filter((iso) => {
        const weekday = new Date(`${iso}T00:00:00Z`).getUTCDay();
        return weekday !== 0 && weekday !== 6;
      });
    expect(closed).toEqual([...B3_2027_CLOSED]);
    expect(isBusinessDay('2027-02-10', { calendar: 'b3' })).toBe(true);
  });

  it('keeps Ash Wednesday open (trading from 13h)', () => {
    expect(isBusinessDay('2026-02-18', { calendar: 'b3' })).toBe(true);
  });

  it('moves the year-end closure to the last business day', () => {
    // 2022: 31/12 is a Saturday, so Friday 30/12 closes.
    expect(isBusinessDay('2022-12-30', { calendar: 'b3' })).toBe(false);
    expect(isBusinessDay('2022-12-30', { calendar: 'bancario' })).toBe(true);
    expect(isBusinessDay('2022-12-29', { calendar: 'b3' })).toBe(true);
    // 2023: 31/12 is a Sunday and 30/12 a Saturday, so Friday 29/12 closes.
    expect(isBusinessDay('2023-12-29', { calendar: 'b3' })).toBe(false);
    expect(isBusinessDay('2023-12-28', { calendar: 'b3' })).toBe(true);
    // 2024: Tuesday 24/12 and Tuesday 31/12.
    expect(isBusinessDay('2024-12-24', { calendar: 'b3' })).toBe(false);
    expect(isBusinessDay('2024-12-31', { calendar: 'b3' })).toBe(false);
    expect(isBusinessDay('2024-12-30', { calendar: 'b3' })).toBe(true);
  });

  it('trades on São Paulo city and state holidays from 2022', () => {
    expect(isBusinessDay('2023-01-25', { calendar: 'b3' })).toBe(true);
    expect(isBusinessDay('2024-01-25', { calendar: 'b3' })).toBe(true);
    expect(isBusinessDay('2024-07-09', { calendar: 'b3' })).toBe(true);
    // 20/11/2023 is a Monday, before Lei 14.759/2023 made it national.
    expect(isBusinessDay('2023-11-20', { calendar: 'b3' })).toBe(true);
  });

  it('rejects years before 2022 and a uf or city scope', () => {
    expect(B3_CALENDAR_MIN_YEAR).toBe(2022);
    expect(() => isBusinessDay('2021-07-09', { calendar: 'b3' })).toThrow(RangeError);
    expect(() => createCalendar({ calendar: 'b3', uf: 'SP' })).toThrow(RangeError);
    expect(() => createCalendar({ calendar: 'b3', city: 'São Paulo' })).toThrow(RangeError);
  });

  it('cites the B3 page on the B3-only closures', () => {
    const byDate = new Map(
      createCalendar({ calendar: 'b3' })
        .holidays(2026)
        .map((holiday) => [toISO(holiday.date), holiday]),
    );
    for (const iso of ['2026-12-24', '2026-12-31']) {
      const holiday = byDate.get(iso);
      expect(holiday?.source).toContain('b3.com.br');
      expect(holiday?.law).toContain('B3');
    }
    expect(byDate.get('2026-12-24')?.id).toBe('b3-christmas-eve');
    expect(byDate.get('2026-12-31')?.id).toBe('b3-last-business-day');
  });
});

describe('businessDays252', () => {
  it('matches weekdays minus the ANBIMA 2026 list on [2026-01-02, 2026-12-31)', () => {
    expect(businessDays252('2026-01-02', '2026-12-31')).toBe(
      anbimaCount('2026-01-02', '2026-12-31'),
    );
  });

  it('counts the start date and excludes the end date', () => {
    // Monday 2026-06-01 .. Monday 2026-06-08: Mon, Tue, Wed, Fri (Thursday 04/06 is Corpus Christi).
    expect(businessDays252('2026-06-01', '2026-06-08')).toBe(4);
    expect(businessDays252('2026-06-01', '2026-06-01')).toBe(0);
    // A non-business start is not counted.
    expect(businessDays252('2026-06-04', '2026-06-05')).toBe(0);
    expect(businessDays252('2026-06-05', '2026-06-08')).toBe(1);
  });

  it('is negative when the dates are reversed', () => {
    expect(businessDays252('2026-06-08', '2026-06-01')).toBe(-4);
  });

  it('agrees with a few hand-computed spans across years', () => {
    for (const [from, to] of [
      ['2026-01-01', '2027-01-01'],
      ['2026-03-15', '2026-09-30'],
      ['2026-12-20', '2026-12-31'],
    ] as const) {
      expect(businessDays252(from, to), `${from}..${to}`).toBe(anbimaCount(from, to));
    }
    // Same answer as the inclusive banking count minus the end date when it is a business day.
    expect(businessDays252('2026-01-02', '2026-12-31')).toBe(
      businessDaysBetween('2026-01-02', '2026-12-31', { calendar: 'bancario', inclusive: true }) -
        1,
    );
  });
});
