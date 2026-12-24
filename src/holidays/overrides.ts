/**
 * One-year legal transfers of a holiday (plan item P2-11).
 *
 * Each entry moves a single occurrence of a rule to another date, by a norm
 * whose text was read on an official site (2026-12-03, or the date given below). In that year the rule's
 * own date is not a holiday; the new date is. Candidates found only in
 * secondary sources are listed in docs/unverified.md instead.
 */
import { plainDate } from '../plain-date.js';
import type { ResolvedOverride } from './registry.js';

// Plain string literals (no template interpolation) keep this table tree-shakable.
const EC_107_ELECTION_LAW =
  'Emenda Constitucional nº 107, de 2 de julho de 2020, art. 1º; Lei nº 4.737/1965, art. 380';

/*
 * Monday observance of national holidays, 1985–1990 (texts read on 2026-12-24).
 *
 * - Lei nº 7.320, de 11/06/1985 (DOU 12/06/1985), art. 1º: "Serão comemorados por antecipação,
 *   nas segundas-feiras, os feriados que caírem nos demais dias da semana", except Saturdays,
 *   Sundays, 1º/01, 7/09, 25/12 and Good Friday (and Corpus Christi since Lei nº 7.765/1989).
 * - Decreto nº 91.604/1985, art. 2º: not when the holiday is an election day. So 15/11/1988
 *   (Lei nº 7.664/1988) and 15/11/1989 (Lei nº 7.773/1989) stay on their own date.
 * - Lei nº 7.466, de 23/04/1986, art. 1º: 1º/05 is observed on its own date.
 * - Lei nº 8.087, de 29/10/1990 (DOU 30/10/1990) revoked Lei nº 7.320.
 *
 * That leaves the six occurrences below; every other one fell on a Saturday, Sunday or Monday.
 * 15/11/1985 is discussed in docs/unverified.md.
 */
function anticipated(ruleId: string, year: number, month: number, day: number): ResolvedOverride {
  return {
    ruleId,
    year,
    date: plainDate(year, month, day),
    law: 'Lei nº 7.320, de 11 de junho de 1985, art. 1º (revogada pela Lei nº 8.087/1990)',
    source: 'https://legis.senado.leg.br/norma/549196/publicacao/15715636',
    note: 'Comemoração antecipada para a segunda-feira.',
  };
}

const EC_107_SOURCE = 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc107.htm';

export const builtInOverrides: readonly ResolvedOverride[] = [
  /* @__PURE__ */ anticipated('tiradentes', 1987, 4, 20),
  /* @__PURE__ */ anticipated('tiradentes', 1988, 4, 18),
  /* @__PURE__ */ anticipated('tiradentes', 1989, 4, 17),
  /* @__PURE__ */ anticipated('our-lady-of-apparecida', 1988, 10, 10),
  /* @__PURE__ */ anticipated('our-lady-of-apparecida', 1989, 10, 9),
  /* @__PURE__ */ anticipated('our-lady-of-apparecida', 1990, 10, 8),
  {
    // Lei nº 17.264, de 22/05/2020, art. 1º: o feriado civil de 9 de julho "será
    // comemorado, excepcionalmente no exercício de 2020, em 25 de maio desse ano".
    ruleId: 'sp-revolucao-constitucionalista',
    year: 2020,
    date: /* @__PURE__ */ plainDate(2020, 5, 25),
    law: 'Lei nº 17.264, de 22 de maio de 2020, art. 1º',
    source: 'https://www.al.sp.gov.br/repositorio/legislacao/lei/2020/lei-17264-22.05.2020.html',
    note: 'Antecipação excepcional de 2020 (pandemia de Covid-19); regra permanente: Lei nº 9.497/1997.',
  },
  {
    // Decreto nº 59.450, de 18/05/2020, art. 1º (autorizado pela Lei nº 17.341/2020, art. 3º):
    // "Ficam antecipados para os dias 20 e 21 de maio de 2020 os feriados de Corpus Christi e
    // do Dia da Consciência Negra previstos no artigo 10 da Lei nº 14.485".
    ruleId: 'sao-paulo-corpus-christi',
    year: 2020,
    date: /* @__PURE__ */ plainDate(2020, 5, 20),
    law: 'Decreto Municipal nº 59.450, de 18 de maio de 2020, art. 1º (Lei Municipal nº 17.341/2020, art. 3º)',
    source: 'https://legislacao.prefeitura.sp.gov.br/leis/decreto-59450-de-18-de-maio-de-2020',
    note: 'Antecipação excepcional de 2020 (pandemia de Covid-19); data original 11/06/2020.',
  },
  {
    ruleId: 'sao-paulo-consciencia-negra',
    year: 2020,
    date: /* @__PURE__ */ plainDate(2020, 5, 21),
    law: 'Decreto Municipal nº 59.450, de 18 de maio de 2020, art. 1º (Lei Municipal nº 17.341/2020, art. 3º)',
    source: 'https://legislacao.prefeitura.sp.gov.br/leis/decreto-59450-de-18-de-maio-de-2020',
    note: 'Antecipação excepcional de 2020 (pandemia de Covid-19); data original 20/11/2020.',
  },
  {
    // Decreto nº 16.943, de 30/09/2020 (DOM nº 2.809 de 01/10/2020): "Fica adiado,
    // excepcionalmente, para o dia 05 de janeiro de 2021 (terça-feira), o feriado
    // municipal de 02 de outubro".
    ruleId: 'porto-velho-criacao-municipio',
    year: 2020,
    date: /* @__PURE__ */ plainDate(2021, 1, 5),
    law: 'Decreto Municipal nº 16.943, de 30 de setembro de 2020',
    source:
      'https://sapl.portovelho.ro.leg.br/media/sapl/public/normajuridica/2020/8666/decreto_no_16.943-2020.pdf',
    note: 'Adiamento excepcional do feriado de 02/10/2020 para 05/01/2021.',
  },
  {
    // EC nº 107, de 02/07/2020, art. 1º: as eleições municipais de outubro de 2020
    // "realizar-se-ão no dia 15 de novembro, em primeiro turno, e no dia 29 de
    // novembro de 2020, em segundo turno".
    ruleId: 'election-first-round',
    year: 2020,
    date: /* @__PURE__ */ plainDate(2020, 11, 15),
    law: EC_107_ELECTION_LAW,
    source: EC_107_SOURCE,
    note: 'Eleições municipais de 2020 adiadas pela pandemia de Covid-19.',
  },
  {
    ruleId: 'election-second-round',
    year: 2020,
    date: /* @__PURE__ */ plainDate(2020, 11, 29),
    law: EC_107_ELECTION_LAW,
    source: EC_107_SOURCE,
    note: 'Segundo turno de 2020 adiado pela pandemia; só houve votação nos municípios em que foi necessário.',
  },
];
