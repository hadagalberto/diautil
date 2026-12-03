/**
 * Banking calendar (FEBRABAN / B3 / ANBIMA / BCB practice for interbank settlement).
 *
 * A date is a non-business day when it is a national holiday, Carnaval Monday
 * or Tuesday, Good Friday or Corpus Christi, and — before Finados became a
 * national holiday in 2003 — 2 November. Good Friday is legally a municipal
 * religious holiday (Lei 9.093/1995 art. 2º) and Corpus Christi a federal
 * "ponto facultativo", but ANBIMA and FEBRABAN list both as national bank
 * holidays: no banking business or interbank settlement takes place on them
 * anywhere in Brazil.
 *
 * Sources checked (no law number is invented here):
 * - Resolução CMN nº 4.880, de 23 de dezembro de 2020: federal holidays are not
 *   business days for financial-market operations and for reporting to BCB,
 *   including Saturdays and Sundays. Quoted by FEBRABAN on its calendar page.
 * - FEBRABAN, "Feriados Bancários": https://feriadosbancarios.febraban.org.br
 * - FEBRABAN, "Febraban informa sobre o expediente bancário durante o Carnaval":
 *   https://portal.febraban.org.br/noticia/4421/pt-br
 * - B3 / ANBIMA / BCB settlement calendar: Good Friday has no banking business.
 * - ANBIMA national holiday tables (read 2026-12-03):
 *   2026 lists "4/6/26 Corpus Christi" — https://www.anbima.com.br/feriados/fer_nacionais/2026.asp
 *   2023 lists "8/6/23 Corpus Christi" — https://www.anbima.com.br/feriados/fer_nacionais/2023.asp
 *   2001 lists "14/6/01 Corpus Christi" and "2/11/01 Finados" — https://www.anbima.com.br/feriados/fer_nacionais/2001.asp
 *   2002 lists "2/11/02 Finados" — https://www.anbima.com.br/feriados/fer_nacionais/2002.asp
 *   ANBIMA publishes tables from 2001 only; earlier years extrapolate the same rule.
 * - FEBRABAN 2026 (13 bank holidays, including 04/06 Corpus Christi; Ash
 *   Wednesday opens at 12h and stays a business day):
 *   https://portal.febraban.org.br/noticia/4413/pt-br/
 */
import { addDays, dayOfWeek, plainDate, toISO, type PlainDate } from '../plain-date.js';
import { easterSunday } from '../easter.js';
import { deduplicateHolidays, withAlsoDeclaredBy } from '../holidays/dedupe.js';
import { holidays, type HolidayOptions } from '../holidays/index.js';
import type { Holiday, HolidayType } from '../holidays/types.js';

/** Norm that makes federal holidays non-business days for the financial market. */
export const BANKING_LAW = 'Resolução CMN nº 4.880, de 23 de dezembro de 2020';

/** Official FEBRABAN page listing bank holidays and the CMN resolution note. */
export const BANKING_SOURCE = 'https://feriadosbancarios.febraban.org.br';

/** Official B3 rule page: no contracting, clearing or settlement on Good Friday. */
export const BANKING_GOOD_FRIDAY_SOURCE =
  'https://www.b3.com.br/pt_br/solucoes/plataformas/puma-trading-system/para-participantes-e-traders/calendario-de-negociacao/feriados/';

/** Official ANBIMA compilation of bank holidays, listing Paixão de Cristo. */
export const ANBIMA_BANK_HOLIDAYS_SOURCE = 'https://www.anbima.com.br/feriados/feriados.asp';

/** FEBRABAN 2026 bank-holiday notice citing CMN 4.880/2020, 03/04 and 04/06. */
export const FEBRABAN_2026_SOURCE = 'https://portal.febraban.org.br/noticia/4413/pt-br/';

/** ANBIMA 2026 national holiday table, listing Corpus Christi (4/6/26). */
export const ANBIMA_2026_SOURCE = 'https://www.anbima.com.br/feriados/fer_nacionais/2026.asp';

/** ANBIMA 2001 national holiday table, listing Finados (2/11/01) as a bank holiday. */
export const ANBIMA_2001_SOURCE = 'https://www.anbima.com.br/feriados/fer_nacionais/2001.asp';

/** First year in which Finados (02/11) is a national holiday (Lei 10.607/2002). */
const NATIONAL_FINADOS_SINCE = 2003;

/** Human-readable explanation shipped with banking calendar metadata. */
export const BANKING_NOTE =
  'Dias sem expediente bancário para liquidação interbancária: feriados nacionais, Segunda/Terça de Carnaval, Sexta-feira da Paixão e Corpus Christi (FEBRABAN/BCB/B3/ANBIMA).';

function bankingHoliday(
  date: PlainDate,
  id: string,
  namePt: string,
  nameEn: string,
  citation: string,
  source: string,
): Holiday {
  return {
    id,
    date,
    namePt,
    nameEn,
    type: 'optional',
    law: `${BANKING_LAW}; ${citation}`,
    source,
    note: BANKING_NOTE,
  };
}

/**
 * Holidays of the banking calendar for `year`: national (and optionally the
 * requested scope) holidays plus Carnaval Monday/Tuesday, Good Friday, Corpus
 * Christi and, before 2003, Finados.
 *
 * When a civil rule already occupies one of those dates its citation is kept
 * in `alsoDeclaredBy` instead of being dropped.
 */
export function bankingHolidays(year: number, options: HolidayOptions = {}): Holiday[] {
  const forcedInclude: readonly HolidayType[] | undefined =
    options.include === undefined
      ? undefined
      : Array.from(new Set<HolidayType>([...options.include, 'national']));
  const baseOptions: HolidayOptions = {
    ...(options.uf === undefined ? {} : { uf: options.uf }),
    ...(options.city === undefined ? {} : { city: options.city }),
    ...(forcedInclude === undefined ? {} : { include: forcedInclude }),
    ...(options.includeCustomaryNational === undefined
      ? {}
      : { includeCustomaryNational: options.includeCustomaryNational }),
  };
  const easter = easterSunday(year);
  const special = [
    bankingHoliday(
      addDays(easter, -48),
      'bancario-carnaval-monday',
      'Segunda-feira de Carnaval (sem expediente bancário)',
      'Carnaval Monday (no banking business)',
      'FEBRABAN — Feriados Bancários (Carnaval)',
      BANKING_SOURCE,
    ),
    bankingHoliday(
      addDays(easter, -47),
      'bancario-carnaval-tuesday',
      'Terça-feira de Carnaval (sem expediente bancário)',
      'Carnaval Tuesday (no banking business)',
      'FEBRABAN — Feriados Bancários (Carnaval)',
      BANKING_SOURCE,
    ),
    bankingHoliday(
      addDays(easter, -2),
      'bancario-good-friday',
      'Sexta-feira da Paixão (sem expediente bancário)',
      'Good Friday (no banking business)',
      'B3/ANBIMA/BCB/FEBRABAN — calendário de liquidação interbancária (Sexta-feira da Paixão)',
      BANKING_GOOD_FRIDAY_SOURCE,
    ),
    // ANBIMA 2001/2023/2026 and FEBRABAN 2026 list Corpus Christi as a
    // national bank holiday, although it is only a federal ponto facultativo.
    bankingHoliday(
      addDays(easter, 60),
      'bancario-corpus-christi',
      'Corpus Christi (sem expediente bancário)',
      'Corpus Christi (no banking business)',
      'ANBIMA — Feriados Nacionais (Corpus Christi); FEBRABAN — feriados bancários 2026',
      ANBIMA_2026_SOURCE,
    ),
  ];
  // ANBIMA 2001 and 2002 list "Finados" as a bank holiday before Lei
  // 10.607/2002 made 02/11 a national holiday (from 2003). Banking-only rule
  // with no start year.
  if (year < NATIONAL_FINADOS_SINCE) {
    special.push(
      bankingHoliday(
        plainDate(year, 11, 2),
        'bancario-finados',
        'Finados (sem expediente bancário)',
        "All Souls' Day (no banking business)",
        'ANBIMA — Feriados Nacionais 2001 ("2/11/01 Finados")',
        ANBIMA_2001_SOURCE,
      ),
    );
  }
  // Replace any civil rule already present on a special date, preserving its
  // legal citation in `alsoDeclaredBy` instead of losing it.
  const specialDates = new Set<string>(special.map((holiday) => toISO(holiday.date)));
  const replaced = new Map<string, Holiday[]>();
  const base = holidays(year, baseOptions).filter((holiday) => {
    const iso = toISO(holiday.date);
    if (!specialDates.has(iso)) {
      return true;
    }
    const group = replaced.get(iso) ?? [];
    group.push(holiday);
    replaced.set(iso, group);
    return false;
  });
  const banking = special.map((holiday) =>
    withAlsoDeclaredBy(holiday, replaced.get(toISO(holiday.date)) ?? []),
  );
  return deduplicateHolidays([...base, ...banking]);
}

/**
 * First year of the B3 calendar. Until 2021 B3 also closed on São Paulo city
 * and state holidays (the B3 page lists no equity trading on 25/01/2021 and
 * 09/07/2021); from 2022 it trades on them (25/01/2023, 25/01/2024, 09/07/2024
 * and 20/11/2023 are listed with trading). Only the 2022+ practice is modelled.
 */
export const B3_CALENDAR_MIN_YEAR = 2022;

/** Reject `uf`/`city` for the B3 calendar: B3 trades on state and city holidays. */
export function assertNoB3Scope(options: HolidayOptions): void {
  if (options.uf !== undefined || options.city !== undefined) {
    throw new RangeError('the b3 calendar is national: B3 trades on state and city holidays');
  }
}

function b3Closure(
  date: PlainDate,
  id: string,
  namePt: string,
  nameEn: string,
  quote: string,
): Holiday {
  return {
    id,
    date,
    namePt,
    nameEn,
    type: 'optional',
    law: `B3 — Calendário de negociação: "${quote}"`,
    source: BANKING_GOOD_FRIDAY_SOURCE,
  };
}

/**
 * Holidays of the B3 exchange calendar for `year`: the banking calendar plus the
 * two B3-only closures listed on the B3 holiday page (read 2026-12-03, years
 * 2022–2027): 24/12 (Véspera de Natal) and the last business day of the year
 * (31/12, or the Friday before when 31/12 falls on a weekend: 30/12/2022,
 * 29/12/2023). Ash Wednesday opens at 13h and stays a business day.
 *
 * Throws for years before {@link B3_CALENDAR_MIN_YEAR} and for a `uf`/`city`
 * scope.
 */
export function b3Holidays(year: number, options: HolidayOptions = {}): Holiday[] {
  assertNoB3Scope(options);
  if (year < B3_CALENDAR_MIN_YEAR) {
    throw new RangeError(
      `the b3 calendar starts in ${String(B3_CALENDAR_MIN_YEAR)}; B3 closed on São Paulo holidays before that`,
    );
  }
  const base = bankingHolidays(year, options);
  const christmasEve = plainDate(year, 12, 24);
  const closed = new Set<string>([
    ...base.map((holiday) => toISO(holiday.date)),
    toISO(christmasEve),
  ]);
  let last = plainDate(year, 12, 31);
  while (dayOfWeek(last) % 6 === 0 || closed.has(toISO(last))) {
    last = addDays(last, -1);
  }
  return deduplicateHolidays([
    ...base,
    b3Closure(
      christmasEve,
      'b3-christmas-eve',
      'Véspera de Natal (sem pregão na B3)',
      'Christmas Eve (no B3 trading)',
      'Não haverá negociação nos mercados de renda variável',
    ),
    b3Closure(
      last,
      'b3-last-business-day',
      'Último dia útil do ano (sem pregão na B3)',
      'Last business day of the year (no B3 trading)',
      'Expediente interno nas instituições bancárias (sem sessão de negociação na B3)',
    ),
  ]);
}
