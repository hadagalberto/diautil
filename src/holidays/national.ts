/**
 * Brazilian national holidays and federal "ponto facultativo" dates.
 *
 * Every rule below is sourced from an official norm. Law numbers were checked
 * against Planalto/Câmara texts; nothing is included that cannot be cited.
 * Lei 662/1949 originally listed 01/01, 01/05, 07/09, 15/11 and 25/12.
 * Lei 10.607/2002 gave art. 1º its current wording, adding 21/04 and 02/11.
 * Lei 6.802/1980 added 12/10. Lei 14.759/2023 added 20/11 from 2024.
 * Carnaval, Ash Wednesday and Corpus Christi are NOT national holidays: they
 * are "ponto facultativo" dates set by annual federal decree.
 *
 * Official texts checked:
 * - Lei 662/1949: http://www.planalto.gov.br/ccivil_03/leis/l0662.htm
 * - Lei 1.266/1950 and Lei 10.607/2002: https://www.planalto.gov.br/ccivil_03/leis/2002/l10607.htm
 * - Lei 6.802/1980: http://www.planalto.gov.br/ccivil_03/leis/l6802.htm
 * - Lei 14.759/2023: https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm
 */
import { MIN_YEAR } from '../plain-date.js';
import type { HolidayRule } from './types.js';

const SOURCE_LEI_662 = 'http://www.planalto.gov.br/ccivil_03/leis/l0662.htm';
const SOURCE_LEI_10607 = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10607.htm';

const LEI_662 =
  'Lei nº 662, de 6 de abril de 1949, art. 1º (redação dada pela Lei nº 10.607, de 19 de dezembro de 2002)';
const PONTO_FACULTATIVO =
  'Ponto facultativo no serviço público federal, fixado anualmente por decreto da Presidência da República; não é feriado nacional (Lei nº 662/1949, art. 1º)';

/** Law that allows municipalities to declare Good Friday as a religious holiday. */
export const CUSTOMARY_GOOD_FRIDAY_LAW =
  'Lei nº 9.093, de 12 de setembro de 1995, art. 2º (Sexta-feira da Paixão de Cristo: feriado religioso municipal)';

/** Official Planalto text of Lei 9.093/1995. */
export const CUSTOMARY_GOOD_FRIDAY_SOURCE = 'https://www.planalto.gov.br/ccivil_03/leis/l9093.htm';

/**
 * Optional, opt-in "common sense" national list. Good Friday is NOT a legal
 * national holiday, so it is kept out of `nationalRules`; callers who want it
 * in the national calendar pass `includeCustomaryNational: true`.
 */
export const customaryNationalRules: readonly HolidayRule[] = [
  {
    kind: 'easter',
    id: 'good-friday-customary',
    namePt: 'Sexta-feira da Paixão (costumeiro nacional)',
    nameEn: 'Good Friday (customary national)',
    type: 'national',
    law: CUSTOMARY_GOOD_FRIDAY_LAW,
    source: CUSTOMARY_GOOD_FRIDAY_SOURCE,
    since: MIN_YEAR,
    offset: -2,
    note: 'Incluído apenas com includeCustomaryNational: true. Não é feriado nacional legal: Lei nº 9.093/1995, art. 2º permite aos municípios declará-lo como feriado religioso. É, porém, dia não útil no calendário bancário (B3/ANBIMA/BCB/FEBRABAN).',
  },
];

/*
 * National holidays before Lei 662/1949 (plan item P1-5, option A).
 *
 * Federal chain, every text read on Câmara/Planalto (2026-12-03):
 * - Decreto nº 19.488, de 15/12/1930 (DOU 18/12/1930), art. 1º: 1º/01, 1º/05, 7/09, 2/11, 15/11
 *   and 25/12. The library starts in 1931: 1930 still ran under the Republic's Decreto 155-B/1890,
 *   which is not modelled (see HOLIDAY_DATA_MIN_YEAR).
 * - Decreto nº 22.647, de 17/04/1933 (DOU 18/04/1933): restores 21/04 (first occurrence 1933).
 * - Lei nº 108, de 29/10/1935 (DOU 05/11/1935), art. 1º: 1º/01, 21/04, 1º/05, 3/05, 16/07, 7/09,
 *   12/10, 2/11, 15/11, 25/12. New dates 3/05, 16/07 and 12/10 first occur in 1936.
 * - Decreto-Lei nº 486, de 10/06/1938 (DOU 11/06/1938), art. 1º: 1º/01, 21/04, 1º/05, 7/09,
 *   2/11, 15/11, 25/12. 3/05/1938 had already passed; 16/07 and 12/10 last occur in 1937.
 *   https://www2.camara.leg.br/legin/fed/declei/1930-1939/decreto-lei-486-10-junho-1938-349693-publicacaooriginal-1-pe.html
 * - Decreto-Lei nº 9.908, de 17/09/1946: one-off holiday on 18/09/1946 (promulgation of the
 *   1946 Constitution).
 * - Lei nº 662, de 06/04/1949 (DOU 13/04/1949, in force on publication, "revogadas as
 *   disposições em contrário"), original art. 1º: 1º/01, 1º/05, 7/09, 15/11, 25/12. It drops
 *   21/04 and 2/11 from 1949 on; 1º/01/1949 was still a holiday under DL 486/1938.
 */
const SOURCE_DEC_19488 =
  'https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-19488-15-dezembro-1930-508040-publicacaooriginal-1-pe.html';
const SOURCE_DEC_22647 =
  'https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-22647-17-abril-1933-558774-publicacaooriginal-80337-pe.html';
const SOURCE_LEI_108 = 'https://www.planalto.gov.br/ccivil_03/leis/1930-1949/l0108.htm';
const PRE_1949_CHAIN =
  'Decreto nº 19.488, de 15 de dezembro de 1930, art. 1º; Lei nº 108, de 29 de outubro de 1935, art. 1º; Decreto-Lei nº 486, de 10 de junho de 1938, art. 1º';
const PRE_1949_NOTE =
  'Feriado nacional antes da Lei nº 662/1949 (Decreto 19.488/1930, Lei 108/1935, Decreto-Lei 486/1938).';

/** Rules for 1931–1949, before Lei 662/1949 took effect. */
const pre1949Rules: readonly HolidayRule[] = [
  {
    kind: 'fixed',
    id: 'new-year-1930',
    namePt: 'Confraternização Universal',
    nameEn: 'Universal Fraternity Day (New Year)',
    type: 'national',
    law: PRE_1949_CHAIN,
    source: SOURCE_DEC_19488,
    // 1º/01/1949 came before Lei 662 (DOU 13/04/1949), so DL 486/1938 still applied.
    since: 1931,
    until: 1949,
    month: 1,
    day: 1,
    note: PRE_1949_NOTE,
  },
  {
    kind: 'fixed',
    id: 'tiradentes-1933',
    namePt: 'Dia de Tiradentes',
    nameEn: 'Tiradentes Day',
    type: 'national',
    law: 'Decreto nº 22.647, de 17 de abril de 1933; Lei nº 108, de 29 de outubro de 1935, art. 1º; Decreto-Lei nº 486, de 10 de junho de 1938, art. 1º',
    source: SOURCE_DEC_22647,
    // DOU 18/04/1933, three days before 21/04/1933. Lei 662 (DOU 13/04/1949) left
    // 21/04 out, so the last occurrence is 1948; Lei 1.266/1950 restored it in 1951.
    since: 1933,
    until: 1948,
    month: 4,
    day: 21,
    note: PRE_1949_NOTE,
  },
  {
    kind: 'fixed',
    id: 'labour-day-1930',
    namePt: 'Dia do Trabalho',
    nameEn: 'Labour Day',
    type: 'national',
    law: PRE_1949_CHAIN,
    source: SOURCE_DEC_19488,
    since: 1931,
    until: 1948,
    month: 5,
    day: 1,
    note: PRE_1949_NOTE,
  },
  {
    kind: 'fixed',
    id: 'discovery-of-brazil-1935',
    namePt: 'Descobrimento do Brasil',
    nameEn: 'Discovery of Brazil',
    type: 'national',
    law: 'Lei nº 108, de 29 de outubro de 1935, art. 1º',
    source: SOURCE_LEI_108,
    // Lei 108 published 05/11/1935 → first 1936. DL 486 (DOU 11/06/1938) dropped it
    // after 3/05/1938 had passed → last 1938.
    since: 1936,
    until: 1938,
    month: 5,
    day: 3,
  },
  {
    kind: 'fixed',
    id: 'constitution-1934-1935',
    namePt: 'Promulgação da Constituição Federal',
    nameEn: 'Promulgation of the Federal Constitution',
    type: 'national',
    law: 'Lei nº 108, de 29 de outubro de 1935, art. 1º',
    source: SOURCE_LEI_108,
    // First 1936 (Lei 108 of 1935); DL 486 (DOU 11/06/1938) dropped it before 16/07/1938.
    since: 1936,
    until: 1937,
    month: 7,
    day: 16,
  },
  {
    kind: 'fixed',
    id: 'independence-day-1930',
    namePt: 'Dia da Independência',
    nameEn: 'Independence Day',
    type: 'national',
    law: PRE_1949_CHAIN,
    source: SOURCE_DEC_19488,
    since: 1931,
    until: 1948,
    month: 9,
    day: 7,
    note: PRE_1949_NOTE,
  },
  {
    kind: 'fixed',
    id: 'constitution-1946',
    namePt: 'Promulgação da Constituição de 1946',
    nameEn: 'Promulgation of the 1946 Constitution',
    type: 'national',
    law: 'Decreto-Lei nº 9.908, de 17 de setembro de 1946, art. 1º',
    source: 'https://www.planalto.gov.br/ccivil_03/Decreto-Lei/1937-1946/Del9908.htm',
    // One-off: "é declarado feriado em todo o território nacional o dia 18 de setembro de 1946".
    since: 1946,
    until: 1946,
    month: 9,
    day: 18,
  },
  {
    kind: 'fixed',
    id: 'discovery-of-america-1935',
    namePt: 'Descobrimento da América',
    nameEn: 'Discovery of America',
    type: 'national',
    law: 'Lei nº 108, de 29 de outubro de 1935, art. 1º',
    source: SOURCE_LEI_108,
    // First 1936 (Lei 108 published 05/11/1935); dropped by DL 486/1938 → last 1937.
    since: 1936,
    until: 1937,
    month: 10,
    day: 12,
  },
  {
    kind: 'fixed',
    id: 'all-souls-day-1930',
    namePt: 'Dia de Finados',
    nameEn: 'All Souls Day',
    type: 'national',
    law: PRE_1949_CHAIN,
    source: SOURCE_DEC_19488,
    // Lei 662/1949 left 2/11 out → last 1948. National again from 2003 (Lei 10.607/2002).
    since: 1931,
    until: 1948,
    month: 11,
    day: 2,
    note: PRE_1949_NOTE,
  },
  {
    kind: 'fixed',
    id: 'republic-proclamation-day-1930',
    namePt: 'Proclamação da República',
    nameEn: 'Proclamation of the Republic',
    type: 'national',
    law: PRE_1949_CHAIN,
    source: SOURCE_DEC_19488,
    since: 1931,
    until: 1948,
    month: 11,
    day: 15,
    note: PRE_1949_NOTE,
  },
  {
    kind: 'fixed',
    id: 'christmas-1930',
    namePt: 'Natal',
    nameEn: 'Christmas Day',
    type: 'national',
    law: PRE_1949_CHAIN,
    source: SOURCE_DEC_19488,
    since: 1931,
    until: 1948,
    month: 12,
    day: 25,
    note: PRE_1949_NOTE,
  },
];

// `concat` (marked pure) instead of an array spread keeps the table tree-shakable.
export const nationalRules: readonly HolidayRule[] = /* @__PURE__ */ pre1949Rules.concat([
  {
    kind: 'fixed',
    id: 'new-year',
    namePt: 'Confraternização Universal',
    nameEn: 'Universal Fraternity Day (New Year)',
    type: 'national',
    law: LEI_662,
    source: SOURCE_LEI_662,
    since: 1950,
    month: 1,
    day: 1,
  },
  {
    kind: 'fixed',
    id: 'tiradentes',
    namePt: 'Dia de Tiradentes',
    nameEn: 'Tiradentes Day',
    type: 'national',
    // Lei 1.266/1950, art. 3º declared 21/04 a national holiday; Lei 10.607/2002
    // revoked that law and reinserted the date into Lei 662/1949, art. 1º.
    law: 'Lei nº 1.266, de 8 de dezembro de 1950, art. 3º; Lei nº 10.607/2002, art. 1º',
    source: SOURCE_LEI_10607,
    since: 1951,
    month: 4,
    day: 21,
  },
  {
    kind: 'fixed',
    id: 'labour-day',
    namePt: 'Dia do Trabalho',
    nameEn: 'Labour Day',
    type: 'national',
    law: LEI_662,
    source: SOURCE_LEI_662,
    since: 1949,
    month: 5,
    day: 1,
  },
  {
    kind: 'fixed',
    id: 'independence-day',
    namePt: 'Dia da Independência',
    nameEn: 'Independence Day',
    type: 'national',
    law: LEI_662,
    source: SOURCE_LEI_662,
    since: 1949,
    month: 9,
    day: 7,
  },
  {
    kind: 'fixed',
    id: 'our-lady-of-apparecida',
    namePt: 'Dia de Nossa Senhora Aparecida',
    nameEn: 'Our Lady of Aparecida Day',
    type: 'national',
    law: 'Lei nº 6.802, de 30 de junho de 1980',
    source: 'http://www.planalto.gov.br/ccivil_03/leis/l6802.htm',
    since: 1980,
    month: 10,
    day: 12,
  },
  {
    kind: 'fixed',
    id: 'all-souls-day',
    namePt: 'Dia de Finados',
    nameEn: 'All Souls Day',
    type: 'national',
    law: 'Lei nº 10.607, de 19 de dezembro de 2002, art. 1º',
    source: SOURCE_LEI_10607,
    since: 2003,
    month: 11,
    day: 2,
  },
  {
    kind: 'fixed',
    id: 'black-consciousness-day',
    namePt: 'Dia Nacional de Zumbi e da Consciência Negra',
    nameEn: 'Zumbi and Black Consciousness Day',
    type: 'national',
    // Before 2024 this was a commemorative date only, never a national holiday.
    law: 'Lei nº 14.759, de 21 de dezembro de 2023',
    source: 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm',
    since: 2024,
    month: 11,
    day: 20,
    note: 'Feriado nacional a partir de 2024; em 2023 a data não era feriado nacional.',
  },
  {
    kind: 'fixed',
    id: 'republic-proclamation-day',
    namePt: 'Proclamação da República',
    nameEn: 'Proclamation of the Republic',
    type: 'national',
    law: LEI_662,
    source: SOURCE_LEI_662,
    since: 1949,
    month: 11,
    day: 15,
  },
  {
    kind: 'fixed',
    id: 'christmas',
    namePt: 'Natal',
    nameEn: 'Christmas Day',
    type: 'national',
    law: LEI_662,
    source: SOURCE_LEI_662,
    since: 1949,
    month: 12,
    day: 25,
  },
  {
    kind: 'easter',
    id: 'carnaval-monday',
    namePt: 'Segunda-feira de Carnaval',
    nameEn: 'Carnaval Monday',
    type: 'optional',
    law: PONTO_FACULTATIVO,
    source: SOURCE_LEI_662,
    since: MIN_YEAR,
    offset: -48,
  },
  {
    kind: 'easter',
    id: 'carnaval-tuesday',
    namePt: 'Terça-feira de Carnaval',
    nameEn: 'Carnaval Tuesday',
    type: 'optional',
    law: PONTO_FACULTATIVO,
    source: SOURCE_LEI_662,
    since: MIN_YEAR,
    offset: -47,
  },
  {
    kind: 'easter',
    id: 'ash-wednesday',
    namePt: 'Quarta-Feira de Cinzas',
    nameEn: 'Ash Wednesday',
    type: 'optional',
    law: PONTO_FACULTATIVO,
    source: SOURCE_LEI_662,
    since: MIN_YEAR,
    offset: -46,
    note: 'Ponto facultativo até as 14h no serviço público federal.',
  },
  {
    kind: 'easter',
    id: 'corpus-christi',
    namePt: 'Corpus Christi',
    nameEn: 'Corpus Christi',
    type: 'optional',
    law: PONTO_FACULTATIVO,
    source: SOURCE_LEI_662,
    since: MIN_YEAR,
    offset: 60,
  },
]);

const ELECTION_LAW =
  'Lei nº 4.737/1965, art. 380; Constituição Federal, arts. 28, 29, II, e 77 (redação da Emenda Constitucional nº 16/1997)';
const ELECTION_SOURCE = 'https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm';

/**
 * Election days (plan item P2-8), opt-in with `include: ['election']`.
 *
 * Código Eleitoral, Lei 4.737/1965, art. 380: "Será feriado nacional o dia em
 * que se realizarem eleições de data fixada pela Constituição Federal". Since
 * EC 16/1997 the Constitution fixes the first round on the first Sunday of
 * October and the second round on the last Sunday of October (arts. 28, 29, II
 * and 77), for general elections (1998, 2002, ...) and municipal elections
 * (2000, 2004, ...): every even year from 1998. Earlier elections (Lei
 * 1.266/1950, art. 1º, revoked in 2002; pre-1997 constitutional dates) are not
 * modelled. 2020 was moved to 15/11 and 29/11 by EC 107/2020 (see overrides.ts).
 */
export const electionRules: readonly HolidayRule[] = [
  {
    kind: 'nthWeekday',
    id: 'election-first-round',
    namePt: 'Eleições (primeiro turno)',
    nameEn: 'Election day (first round)',
    type: 'election',
    law: ELECTION_LAW,
    source: ELECTION_SOURCE,
    since: 1998,
    parity: 'even',
    month: 10,
    weekday: 0,
    nth: 1,
  },
  {
    kind: 'nthWeekday',
    id: 'election-second-round',
    namePt: 'Eleições (segundo turno)',
    nameEn: 'Election day (second round)',
    type: 'election',
    law: ELECTION_LAW,
    source: ELECTION_SOURCE,
    since: 1998,
    parity: 'even',
    month: 10,
    weekday: 0,
    nth: -1,
    note: 'Só há segundo turno onde nenhum candidato obteve maioria absoluta (CF, art. 77, § 3º; art. 29, II); o feriado vale onde houver votação.',
  },
];
