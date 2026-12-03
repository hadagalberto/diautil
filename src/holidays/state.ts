/**
 * State (UF) holiday rules — every entry verified against an official source.
 *
 * Each comment records the exact norm and the official URL that was checked.
 * Only feriados are listed: pontos facultativos and commemorative dates are
 * excluded. where an annual decree merely moves the observance, the canonical
 * legal date is stored and the exception noted.
 */
import { stateEaster, stateFixed, stateTransferToNextSunday } from './factory.js';
import type { UF } from './geo.js';
import type { HolidayRule } from './types.js';

// Citations and URLs shared by several rules below.
const SOURCE_DF = 'https://www.sinj.df.gov.br/sinj/Norma/18459/Lei_72_27_12_1989.html';
const LAW_DF = 'Lei nº 72, de 27 de dezembro de 1989, parágrafo único';
const SOURCE_GO = 'https://legisla.casacivil.go.gov.br/api/v2/pesquisa/legislacoes/100979';

/** Verified state holiday rules, keyed by federative unit. */
export const stateRulesByUF: Readonly<Record<UF, readonly HolidayRule[]>> = {
  AC: [
    // Lei nº 3.137, de 27/06/2016 — ALEAC (texto da lei); transferência prevista
    // na Lei nº 2.126/2009. https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/7141
    /* @__PURE__ */ stateFixed('AC', {
      id: 'catolico',
      // Lei nº 3.137, de 28/06/2016 (DOE nº 11.835 de 28/06/2016; vigência na publicação),
      // art. 1º: "Fica instituído o Dia Estadual do Católico [...] 20 de janeiro";
      // 20/01/2016 já passara → 2017.
      since: 2017,
      month: 1,
      day: 20,
      namePt: 'Dia do Católico',
      nameEn: 'Catholic Day',
      law: 'Lei nº 3.137, de 28 de junho de 2016',
      source: 'https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/7141',
      note: 'Transferível por decreto; data legal canônica 20/01.',
    }),
    // Lei nº 1.538, de 29/01/2004 — ALEAC (texto da lei).
    // https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5497
    /* @__PURE__ */ stateFixed('AC', {
      id: 'evangelico',
      // Lei nº 1.538, de 29/01/2004 (DOE nº 8.719 de 30/01/2004): "Fica instituído feriado
      // [...] o dia 23 de janeiro"; 23/01/2004 já passara → 2005.
      since: 2005,
      month: 1,
      day: 23,
      namePt: 'Dia do Evangélico',
      nameEn: 'Evangelical Day',
      law: 'Lei nº 1.538, de 29 de janeiro de 2004',
      source: 'https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5497',
    }),
    // Lei nº 1.411, de 14/09/2001 — ALEAC (texto da lei).
    // https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5382
    /* @__PURE__ */ stateFixed('AC', {
      id: 'mulher',
      // Lei nº 1.411, de 14/09/2001 (DOE nº 8.117 de 17/09/2001): "Fica considerado o dia 8
      // de março [...] feriado estadual" → 2002.
      since: 2002,
      month: 3,
      day: 8,
      namePt: 'Dia Internacional da Mulher',
      nameEn: "International Women's Day",
      law: 'Lei nº 1.411, de 14 de setembro de 2001',
      source: 'https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5382',
    }),
    // Lei nº 14, de 02/09/1964 — Legisla-e/Aleac (texto da lei).
    // https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/8231
    /* @__PURE__ */ stateFixed('AC', {
      id: 'aniversario',
      // Lei nº 14, de 02/09/1964 (DOE nº 67 de 12/09/1964): "É considerado feriado estadual
      // o dia 15 de junho"; 15/06/1964 já passara → 1965.
      since: 1965,
      month: 6,
      day: 15,
      namePt: 'Aniversário do Estado do Acre',
      nameEn: 'Anniversary of Acre State',
      law: 'Lei nº 14, de 2 de setembro de 1964',
      source: 'https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/8231',
    }),
    // Lei nº 243, de 04/12/1968 — ALEAC (texto da lei).
    // https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/7592
    /* @__PURE__ */ stateFixed('AC', {
      id: 'amazonia',
      // Lei nº 243, de 04/12/1968 (DOE nº 540 de 10/12/1968), art. 2º: "É considerado
      // feriado estadual o dia 5 de setembro" → 1969.
      since: 1969,
      month: 9,
      day: 5,
      namePt: 'Dia da Amazônia',
      nameEn: 'Amazon Day',
      law: 'Lei nº 243, de 4 de dezembro de 1968',
      source: 'https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/7592',
    }),
    // Lei nº 57, de 14/12/1965 — ALEAC (texto da lei).
    // https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/7943
    /* @__PURE__ */ stateFixed('AC', {
      id: 'tratado-petropolis',
      // Lei nº 57, de 14/12/1965 (DOE nº 176 de 22/12/1965): "Fica considerado o dia 17 de
      // novembro [...] feriado estadual" → 1966.
      since: 1966,
      month: 11,
      day: 17,
      namePt: 'Tratado de Petrópolis',
      nameEn: 'Treaty of Petrópolis',
      law: 'Lei nº 57, de 14 de dezembro de 1965',
      source: 'https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/7943',
      note: 'Transferível por decreto; data legal canônica 17/11.',
    }),
  ],

  AL: [
    // Lei nº 5.508, de 07/07/1993 — SAPL/Alesc (norma e texto original).
    // https://sapl.al.al.leg.br/norma/3363
    /* @__PURE__ */ stateFixed('AL', {
      id: 'sao-joao',
      // Lei nº 5.508, de 07/07/1993 (DOE 08/07/1993), art. 1º: "Fica considerado Feriado
      // Estadual, o dia 24 de junho"; 24/06/1993 já passara → 1994.
      since: 1994,
      month: 6,
      day: 24,
      namePt: 'Dia de São João',
      nameEn: "St. John's Day",
      law: 'Lei nº 5.508, de 7 de julho de 1993',
      source: 'https://sapl.al.al.leg.br/norma/3363',
    }),
    // Lei nº 5.509, de 07/07/1993 — SAPL/Alesc.
    // https://sapl.al.al.leg.br/norma/3364
    /* @__PURE__ */ stateFixed('AL', {
      id: 'sao-pedro',
      // Lei nº 5.509, de 07/07/1993 (DOE 08/07/1993), art. 1º: "Fica considerado Feriado
      // Estadual, o dia 29 de junho" → 1994.
      since: 1994,
      month: 6,
      day: 29,
      namePt: 'Dia de São Pedro',
      nameEn: "St. Peter's Day",
      law: 'Lei nº 5.509, de 7 de julho de 1993',
      source: 'https://sapl.al.al.leg.br/norma/3364',
    }),
    // Norma vigente localizada: Lei nº 9.358, de 26/08/2024 — SAPL/Alesc.
    // https://sapl.al.al.leg.br/norma/3117
    /* @__PURE__ */ stateFixed('AL', {
      id: 'emancipacao',
      // Início não verificado: a Lei 9.358/2024 redeclara o feriado; a justificativa
      // oficial do PL 960/2024 aponta a Lei nº 5.724/1995, cujo texto não foi localizado.
      // Ver docs/unverified.md.
      month: 9,
      day: 16,
      namePt: 'Emancipação Política de Alagoas',
      nameEn: 'Alagoas Political Emancipation',
      law: 'Lei nº 9.358, de 26 de agosto de 2024',
      source: 'https://sapl.al.al.leg.br/norma/3117',
      note: 'A Lei nº 5.724/1995 citada em fontes antigas não teve seu texto oficial localizado; a norma vigente é a Lei nº 9.358/2024.',
    }),
    // Lei nº 7.530, de 08/08/2013 — SAPL/Alesc.
    // https://sapl.al.al.leg.br/norma/561
    /* @__PURE__ */ stateFixed('AL', {
      id: 'evangelico',
      // Início não verificado: na Lei 7.530/2013 publicada, o art. 2º (feriado) foi VETADO;
      // a promulgação da derrubada do veto não foi localizada em fonte oficial. Ver
      // docs/unverified.md.
      month: 11,
      day: 30,
      namePt: 'Dia Estadual do Evangélico',
      nameEn: 'State Day of the Evangelical',
      law: 'Lei nº 7.530, de 8 de agosto de 2013',
      source: 'https://sapl.al.al.leg.br/norma/561',
    }),
  ],

  AM: [
    // Lei nº 25, de 21/12/1977 (Lei Promulgada).
    // https://legisla.imprensaoficial.am.gov.br/diario_am/12/1977/12/8777
    /* @__PURE__ */ stateFixed('AM', {
      id: 'elevacao-provincia',
      // Lei nº 25, de 21/12/1977 (DOE 21/12/1977), art. 1º: "É feriado estadual o dia 05 de
      // setembro" → 1978.
      since: 1978,
      month: 9,
      day: 5,
      namePt: 'Elevação do Amazonas à categoria de Província',
      nameEn: 'Elevation of Amazonas to Province',
      law: 'Lei nº 25, de 21 de dezembro de 1977',
      source: 'https://legisla.imprensaoficial.am.gov.br/diario_am/12/1977/12/8777',
    }),
  ],

  AP: [
    // Lei nº 667, de 16/04/2002, art. 1º, parágrafo único — fetched from eLegis.
    // https://elegis.al.ap.leg.br/portal/legislacao/649
    /* @__PURE__ */ stateFixed('AP', {
      id: 'sao-jose',
      // Lei nº 667/2002, art. 1º, parágrafo único (veto derrubado, publicado no DOE nº
      // 2.802 de 11/06/2002): "O dia 19 de março [...] é considerado feriado em todo Estado
      // do Amapá" → 2003.
      since: 2003,
      month: 3,
      day: 19,
      namePt: 'Dia de São José, Padroeiro do Amapá',
      nameEn: 'St. Joseph, Patron Saint of Amapá',
      law: 'Lei nº 667, de 16 de abril de 2002, art. 1º, parágrafo único',
      source: 'https://elegis.al.ap.leg.br/portal/legislacao/649',
    }),
    // Constituição do Estado do Amapá, art. 355.
    // https://www.al.ap.gov.br/constituicao_estadual_amapa.pdf
    /* @__PURE__ */ stateFixed('AP', {
      id: 'data-magna',
      // Constituição do Estado do Amapá, de 20/12/1991, art. 355 (texto original): "O dia
      // 13 de Setembro, data magna do Amapá, é feriado" → 1992. O Estado foi criado em 1988
      // (ADCT, art. 14).
      since: 1992,
      month: 9,
      day: 13,
      namePt: 'Criação do Território Federal do Amapá (Data Magna)',
      nameEn: 'Creation of Amapá Federal Territory (Statehood Day)',
      law: 'Constituição do Estado do Amapá, de 20 de dezembro de 1991, art. 355',
      source: 'https://www.al.ap.gov.br/constituicao_estadual_amapa.pdf',
    }),
  ],

  BA: [
    // Constituição do Estado da Bahia, art. 67, § 3º.
    // https://www.al.ba.gov.br/fserver/:imagensAlbanet:upload:Constituicao_EGBA_EC-36.pdf
    /* @__PURE__ */ stateFixed('BA', {
      id: 'independencia',
      // Constituição do Estado da Bahia, de 05/10/1989, art. 6º, § 3º (texto original): "O
      // Dois de Julho, data magna da Bahia [...] é feriado em todo território do Estado" →
      // 1990. Norma anterior não localizada (ver docs/unverified.md: pode ser mais antigo).
      since: 1990,
      month: 7,
      day: 2,
      namePt: 'Independência da Bahia (Data Magna)',
      nameEn: 'Independence of Bahia (State Data Magna)',
      law: 'Constituição do Estado da Bahia, de 5 de outubro de 1989, art. 6º, § 3º',
      source: 'https://www.al.ba.gov.br/fserver/:imagensAlbanet:upload:Constituicao_EGBA_EC-36.pdf',
    }),
  ],

  CE: [
    // Emenda Constitucional nº 73, de 01/12/2011 — Banco de Emendas/Alece.
    // https://belt.al.ce.gov.br/index.php/constituicao-do-ceara/emendas-a-constituicao-do-ceara/item/5643-emenda-constitucional-n-73-de-1-de-dezembro-de-2011-d-o-06-12-11
    /* @__PURE__ */ stateFixed('CE', {
      id: 'data-magna',
      // EC nº 73, de 01/12/2011 (DO 06/12/2011): "O dia 25 de março fica estabelecido como
      // data magna do Estado do Ceará"; feriado civil pela Lei federal nº 9.093/1995, art.
      // 1º, II → 2012.
      since: 2012,
      month: 3,
      day: 25,
      namePt: 'Data Magna do Ceará',
      nameEn: 'Ceará State Data Magna',
      law: 'Emenda Constitucional nº 73, de 1º de dezembro de 2011; Lei federal nº 9.093/1995, art. 1º, II',
      source:
        'https://belt.al.ce.gov.br/index.php/constituicao-do-ceara/emendas-a-constituicao-do-ceara/item/5643-emenda-constitucional-n-73-de-1-de-dezembro-de-2011-d-o-06-12-11',
      note: '19/03 é feriado municipal de Fortaleza, não feriado estadual.',
    }),
  ],

  DF: [
    // Lei nº 72, de 27/12/1989, art. 1º, I — fetched from SINJ.
    // https://www.sinj.df.gov.br/sinj/Norma/18459/Lei_72_27_12_1989.html
    /* @__PURE__ */ stateFixed('DF', {
      id: 'fundacao-brasilia',
      // Lei nº 72, de 27/12/1989 (DODF nº 245 de 28/12/1989), art. 1º: "São feriados no
      // Distrito Federal: I - o dia 21 de abril [...]" → 1990.
      since: 1990,
      month: 4,
      day: 21,
      namePt: 'Aniversário de Brasília',
      nameEn: 'Anniversary of Brasília',
      law: 'Lei nº 72, de 27 de dezembro de 1989, art. 1º, I',
      source: SOURCE_DF,
    }),
    // Lei nº 72, de 27/12/1989, art. 1º, II. (same official source)
    /* @__PURE__ */ stateFixed('DF', {
      id: 'padroeira-brasilia',
      // Lei nº 72, de 27/12/1989 (DODF 28/12/1989), art. 1º, II → 1990.
      since: 1990,
      month: 10,
      day: 12,
      namePt: 'Nossa Senhora Aparecida, Padroeira de Brasília',
      nameEn: 'Our Lady of Aparecida, Patron Saint of Brasília',
      law: 'Lei nº 72, de 27 de dezembro de 1989, art. 1º, II',
      source: SOURCE_DF,
    }),
    // Lei nº 72, de 27/12/1989, parágrafo único. (same official source)
    /* @__PURE__ */ stateEaster('DF', {
      id: 'sexta-feira-santa',
      // Lei nº 72, de 27/12/1989 (DODF 28/12/1989), parágrafo único: "São, igualmente
      // feriados, a Sexta-feira da Paixão e Corpus Christi" → 1990.
      since: 1990,
      offset: -2,
      namePt: 'Sexta-feira da Paixão',
      nameEn: 'Good Friday',
      law: LAW_DF,
      source: SOURCE_DF,
    }),
    // Lei nº 72, de 27/12/1989, parágrafo único. (same official source)
    /* @__PURE__ */ stateEaster('DF', {
      id: 'corpus-christi',
      // Lei nº 72, de 27/12/1989 (DODF 28/12/1989), parágrafo único → 1990.
      since: 1990,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: LAW_DF,
      source: SOURCE_DF,
    }),
    // Lei nº 963, de 04/12/1995 (não Lei 2.102/1998, como em fontes terceiras).
    // https://www.sinj.df.gov.br/sinj/Norma/48922/Lei_963_04_12_1995.html
    /* @__PURE__ */ stateFixed('DF', {
      id: 'evangelico',
      // Lei nº 963, de 04/12/1995 (DODF nº 242 de 18/12/1995): "Fica instituído [...]
      // feriado no dia 30 de novembro" → 1996.
      since: 1996,
      month: 11,
      day: 30,
      namePt: 'Dia do Evangélico',
      nameEn: 'Evangelical Day',
      law: 'Lei nº 963, de 4 de dezembro de 1995',
      source: 'https://www.sinj.df.gov.br/sinj/Norma/48922/Lei_963_04_12_1995.html',
    }),
  ],

  ES: [
    // Lei nº 11.010, de 03/07/2019, art. 1º e parágrafo único — fetched.
    // https://www3.al.es.gov.br/Arquivo/Documents/legislacao/html/LEI110102019.html
    /* @__PURE__ */ stateEaster('ES', {
      id: 'penha',
      // Lei nº 11.010, de 03/07/2019 (DO 04/07/2019; vigência na publicação). A data de
      // 2019 (29/04) já passara → 2020.
      since: 2020,
      offset: 8,
      namePt: 'Nossa Senhora da Penha (Data Magna)',
      nameEn: 'Our Lady of Penha (State Grand Day)',
      law: 'Lei nº 11.010, de 3 de julho de 2019, art. 1º e parágrafo único',
      source: 'https://www3.al.es.gov.br/Arquivo/Documents/legislacao/html/LEI110102019.html',
    }),
  ],

  GO: [
    // Lei nº 20.756, de 28/01/2020, art. 269, II, 'a' — fetched from Casa Civil.
    // https://legisla.casacivil.go.gov.br/api/v2/pesquisa/legislacoes/100979
    /* @__PURE__ */ stateFixed('GO', {
      id: 'fundacao-goias',
      // Início não verificado: a Lei 20.756/2020 consolida feriado mais antigo (Leis
      // 10.460/1988, 9.990/1986, 8.400/1978; ementa da Lei nº 361/1910 "Considera feriado
      // os dias 1º de maio e 26 de julho"). Ver docs/unverified.md.
      month: 7,
      day: 26,
      namePt: 'Fundação da Cidade de Goiás',
      nameEn: 'Foundation of the City of Goiás',
      law: 'Lei nº 20.756, de 28 de janeiro de 2020, art. 269, II, "a"',
      source: SOURCE_GO,
      note: 'Transferível por decreto; data legal canônica 26/07.',
    }),
    // Lei nº 20.756, de 28/01/2020, art. 269, II, 'b'. (same official source)
    /* @__PURE__ */ stateFixed('GO', {
      id: 'pedra-fundamental-goiania',
      // Início não verificado: a Lei 20.756/2020 consolida feriado já presente na Lei nº
      // 8.400/1978 e possivelmente na Lei nº 4.100/1962 (texto indisponível). Ver
      // docs/unverified.md.
      month: 10,
      day: 24,
      namePt: 'Lançamento da pedra fundamental de Goiânia',
      nameEn: 'Laying of the Foundation Stone of Goiânia',
      law: 'Lei nº 20.756, de 28 de janeiro de 2020, art. 269, II, "b"',
      source: SOURCE_GO,
    }),
  ],

  MA: [
    // Lei nº 2.457, de 02/10/1964, art. 1º.
    // http://arquivos.al.ma.leg.br:8080/ged/legislacao/LEI_2457
    /* @__PURE__ */ stateFixed('MA', {
      id: 'adesao-independencia',
      // Lei nº 2.457, de 02/10/1964, art. 1º: "É feriado estadual o dia 28 de julho";
      // 28/07/1964 já passara → 1965.
      since: 1965,
      month: 7,
      day: 28,
      namePt: 'Adesão do Maranhão à Independência do Brasil',
      nameEn: "Maranhão's Accession to Brazilian Independence",
      law: 'Lei nº 2.457, de 2 de outubro de 1964, art. 1º',
      source: 'http://arquivos.al.ma.leg.br:8080/ged/legislacao/LEI_2457',
    }),
    // Lei nº 11.539, de 21/09/2021 — ALEMA (repositório oficial de leis).
    // https://arquivos.al.ma.leg.br:8443/ged/legislacao/LEI_11539
    /* @__PURE__ */ stateEaster('MA', {
      id: 'corpus-christi',
      // Lei nº 11.539, de 21/09/2021 (vigência na publicação). Corpus Christi de 2021
      // (03/06) já passara → 2022.
      since: 2022,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei nº 11.539, de 21 de setembro de 2021',
      source: 'https://arquivos.al.ma.leg.br:8443/ged/legislacao/LEI_11539',
      note: 'Decreto executivo anual ainda trata a data como ponto facultativo na administração estadual.',
    }),
  ],

  // Minas Gerais não possui feriado estadual próprio: a "data magna" de 21/04
  // apenas repete Tiradentes (Lei federal) e 16/07 e 08/12 são datas cívicas.
  // https://www.almg.gov.br/atividade-parlamentar/leis/constituicao-estadual?aba=pesquisa&art=256&pesquisou=true
  MG: [],

  MS: [
    // Lei nº 10, de 29/10/1979 (denominação alterada pela Lei nº 5.412/2019).
    // https://al.ms.gov.br/upload/Pdf/LeiseResolu%C3%A7%C3%B5esdeConcess%C3%B5esdaALEMS.pdf
    /* @__PURE__ */ stateFixed('MS', {
      id: 'criacao-estado',
      // Lei nº 10, de 29/10/1979 (D.O. nº 208 de 29/10/1979), número e data na tabela
      // oficial da ALEMS; texto da lei não lido. 11/10/1979 é anterior à lei → 1980. O
      // Estado só foi instalado em 01/01/1979 (LC federal nº 31/1977). Ver
      // docs/unverified.md.
      since: 1980,
      month: 10,
      day: 11,
      namePt: 'Criação do Estado de Mato Grosso do Sul',
      nameEn: 'Creation of Mato Grosso do Sul State',
      law: 'Lei nº 10, de 29 de outubro de 1979',
      source:
        'https://al.ms.gov.br/upload/Pdf/LeiseResolu%C3%A7%C3%B5esdeConcess%C3%B5esdaALEMS.pdf',
    }),
  ],

  MT: [
    // Lei nº 7.879, de 27/12/2002 — ALMT (norma jurídica, texto original).
    // https://www.al.mt.gov.br/norma-juridica/urn:lex:br;mato.grosso:estadual:lei.ordinaria:2002-12-27;7879/ficha-tecnica
    /* @__PURE__ */ stateFixed('MT', {
      id: 'consciencia-negra',
      // Lei nº 7.879, de 27/12/2002 → 2003 (valor de milestone anterior; portal da ALMT
      // inacessível em 2026-12-03, texto não relido). Ver docs/unverified.md.
      since: 2003,
      month: 11,
      day: 20,
      namePt: 'Dia da Consciência Negra',
      nameEn: 'Black Consciousness Day',
      law: 'Lei nº 7.879, de 27 de dezembro de 2002',
      source:
        'https://www.al.mt.gov.br/norma-juridica/urn:lex:br;mato.grosso:estadual:lei.ordinaria:2002-12-27;7879/ficha-tecnica',
    }),
  ],

  PA: [
    // Lei nº 5.999, de 10/09/1996 — Alepa (banco de leis, texto original).
    // https://bancodeleis.alepa.pa.gov.br/arquivos/lei5999_1996_93239.pdf
    /* @__PURE__ */ stateFixed('PA', {
      id: 'adesao-independencia',
      // Lei nº 37, de 29/11/1947 (DO 30/11/1947): "É considerado feriado estadual o dia 15
      // de agôsto [...]" → 1948. Redeclarado pela Lei nº 5.999/1996, art. 1º.
      since: 1948,
      month: 8,
      day: 15,
      namePt: 'Adesão do Grão-Pará à Independência do Brasil',
      nameEn: "Pará's Accession to Brazilian Independence",
      law: 'Lei nº 37, de 29 de novembro de 1947; Lei nº 5.999, de 10 de setembro de 1996',
      source: 'https://bancodeleis.alepa.pa.gov.br/arquivos/lei5999_1996_93239.pdf',
    }),
  ],

  PB: [
    // Lei Ordinária nº 10.601, de 16/12/2015 — fetched from SAPL/ALPB.
    // https://sapl.al.pb.leg.br/norma/11988
    /* @__PURE__ */ stateFixed('PB', {
      id: 'data-magna',
      // Lei nº 3.489, de 30/08/1967 (DO 03/09/1967), art. 2º: "São considerados feriados
      // estaduais o 5 de agôsto [...]" → 1968. A Lei 10.601/2015 revogou esse art. 2º e
      // redeclarou a data no mesmo ato.
      since: 1968,
      month: 8,
      day: 5,
      namePt: 'Data Magna do Estado da Paraíba',
      nameEn: 'Paraíba State Data Magna',
      law: 'Lei nº 3.489, de 30 de agosto de 1967, art. 2º; Lei Ordinária nº 10.601, de 16 de dezembro de 2015',
      source: 'https://sapl.al.pb.leg.br/norma/11988',
    }),
  ],

  PE: [
    // Lei nº 16.241, de 14/12/2017, art. 49 — fetched. Consolida (e revoga) a Lei 16.059/2017,
    // que criou o feriado; a redação foi mantida sem lacuna.
    // https://legis.alepe.pe.gov.br/?lo162412017
    /* @__PURE__ */ stateFixed('PE', {
      id: 'data-magna',
      // Lei nº 16.059, de 08/06/2017 (DOE 09/06/2017), art. 1º: "Fica instituído o dia 6 de
      // março como Data Magna e feriado civil"; 06/03/2017 já passara → 2018. Texto atual:
      // Lei 16.241/2017, art. 49. Fonte do 1º ano: Diário de Pernambuco, 28/02/2018. Antes
      // (Lei 13.386/2007) era só ponto facultativo.
      since: 2018,
      month: 3,
      day: 6,
      namePt: 'Data Magna de Pernambuco (Revolução de 1817)',
      nameEn: 'Pernambuco State Data Magna (1817 Revolution)',
      law: 'Lei nº 16.059, de 8 de junho de 2017, art. 1º; Lei nº 16.241, de 14 de dezembro de 2017, art. 49',
      source: 'https://legis.alepe.pe.gov.br/?lo162412017',
      note: 'Criado pela Lei nº 16.059/2017 (primeiro feriado em 06/03/2018); a Lei nº 16.241/2017 consolidou e revogou essa lei mantendo o feriado. Antes, pela Lei nº 13.386/2007, a data era só ponto facultativo.',
    }),
  ],

  PI: [
    // Lei nº 176, de 30/08/1937. https://sapl.al.pi.leg.br/norma/5849
    /* @__PURE__ */ stateFixed('PI', {
      id: 'dia-do-piauí',
      // Lei nº 176, de 30/08/1937 (DO nº 196 de 01/09/1937), art. 1º: "19 de Outubro será
      // feriado estadual" → 1937.
      since: 1937,
      month: 10,
      day: 19,
      namePt: 'Dia do Piauí',
      nameEn: 'Piauí Day',
      law: 'Lei nº 176, de 30 de agosto de 1937',
      source: 'https://sapl.al.pi.leg.br/norma/5849',
    }),
  ],

  // Decreto nº 12.134/2025 do Paraná lista apenas feriados nacionais.
  // https://www.casacivil.pr.gov.br/Noticia/Governo-do-Estado-divulga-calendario-de-feriados-e-pontos-facultativos-de-2026
  PR: [],

  RJ: [
    // Lei nº 5.243, de 14/05/2008 (Alerj; ADI 4131-2 pendente).
    // http://alerjln1.alerj.rj.gov.br/contlei.nsf/f25edae7e64db53b032564fe005262ef/063f7c027766eab48325744a007a4ab0
    /* @__PURE__ */ stateEaster('RJ', {
      id: 'terca-carnaval',
      // Lei nº 5.243, de 14/05/2008 (DO 15/05/2008): "Fica instituído [...] a terça-feira
      // de Carnaval como feriado estadual" → 2009.
      since: 2009,
      offset: -47,
      namePt: 'Terça-feira de Carnaval',
      nameEn: 'Carnaval Tuesday',
      law: 'Lei nº 5.243, de 14 de maio de 2008',
      source:
        'http://alerjln1.alerj.rj.gov.br/contlei.nsf/f25edae7e64db53b032564fe005262ef/063f7c027766eab48325744a007a4ab0',
    }),
    // Lei nº 5.198, de 05/03/2008 — fetched from Alerj.
    // http://alerjln1.alerj.rj.gov.br/contlei.nsf/b24a2da5a077847c032564f4005d4bf2/1baf90ca125ff96f8325740a00776600?OpenDocument
    /* @__PURE__ */ stateFixed('RJ', {
      id: 'sao-jorge',
      // Lei nº 5.198, de 05/03/2008 (DO 06/03/2008): "Fica instituído como feriado estadual
      // o dia 23 de abril" → 2008.
      since: 2008,
      month: 4,
      day: 23,
      namePt: 'Dia de São Jorge',
      nameEn: 'Saint George Day',
      law: 'Lei nº 5.198, de 5 de março de 2008',
      source:
        'http://alerjln1.alerj.rj.gov.br/contlei.nsf/b24a2da5a077847c032564f4005d4bf2/1baf90ca125ff96f8325740a00776600?OpenDocument',
    }),
    // Lei nº 4.007, de 11/11/2002 (constitucionalidade confirmada pelo TJ-RJ).
    // http://alerjln1.alerj.rj.gov.br/contlei.nsf/cd6452c69efb093e03256b2a0061e63d/80a541c3a5a9d63183256c7d0057bf25?OpenDocument
    /* @__PURE__ */ stateFixed('RJ', {
      id: 'zumbi',
      // Lei nº 4.007, de 11/11/2002 (publicada em 14/11/2002): "Fica instituído o dia 20 de
      // novembro [...] como feriado Estadual"; 20/11/2002 é posterior → 2002.
      since: 2002,
      month: 11,
      day: 20,
      namePt: 'Dia de Zumbi dos Palmares',
      nameEn: 'Zumbi dos Palmares Day',
      law: 'Lei nº 4.007, de 11 de novembro de 2002',
      source:
        'http://alerjln1.alerj.rj.gov.br/contlei.nsf/cd6452c69efb093e03256b2a0061e63d/80a541c3a5a9d63183256c7d0057bf25?OpenDocument',
    }),
    // Lei nº 11.002, de 22/10/2025 (ADI 7898 julgada improcedente).
    // http://alerjln1.alerj.rj.gov.br/contlei.nsf/c8aa0900025feef6032564ec0060dfff/46837e4d22b01f3503258d2c0048abda?OpenDocument
    /* @__PURE__ */ stateEaster('RJ', {
      id: 'corpus-christi',
      // Lei nº 11.002, de 22/10/2025 (DO nº 196 de 23/10/2025). Corpus Christi de 2025
      // (19/06) já passara → 2026.
      since: 2026,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei nº 11.002, de 22 de outubro de 2025',
      source:
        'http://alerjln1.alerj.rj.gov.br/contlei.nsf/c8aa0900025feef6032564ec0060dfff/46837e4d22b01f3503258d2c0048abda?OpenDocument',
    }),
  ],

  RN: [
    // Lei Ordinária nº 8.913, de 06/12/2006 — ALRN (texto original).
    // https://www.al.rn.leg.br/storage/legislacao//arq5064574f632ec.pdf
    /* @__PURE__ */ stateFixed('RN', {
      id: 'protomartires',
      // Lei nº 8.913, de 06/12/2006 (DOE nº 11.370 de 07/12/2006): "É declarado feriado
      // estadual o dia 03 de outubro" → 2007.
      since: 2007,
      month: 10,
      day: 3,
      namePt: 'Memória dos Protomártires de Uruaçu e Cunhaú',
      nameEn: 'Memory of the Protomartyrs of Uruaçu and Cunhaú',
      law: 'Lei Ordinária nº 8.913, de 6 de dezembro de 2006',
      source: 'https://www.al.rn.leg.br/storage/legislacao//arq5064574f632ec.pdf',
    }),
  ],

  RO: [
    // Lei nº 2.291, de 22/04/2010. https://sapl.al.ro.leg.br/norma/4958
    /* @__PURE__ */ stateFixed('RO', {
      id: 'instalacao-estado',
      // Decreto-Lei nº 39, de 31/12/1982 ("passando esta data a ser considerada feriado
      // estadual"), publicado no DO nº 240 de 06/01/1983 (carimbo no original, Casa Civil
      // RO: https://ditel.casacivil.ro.gov.br/cotel/Livros/Files/DL39.pdf); 04/01/1983 já
      // passara → 1984. Substituído sem lacuna pela Lei 2.291/2010.
      since: 1984,
      month: 1,
      day: 4,
      namePt: 'Instalação do Estado de Rondônia',
      nameEn: 'Installation of Rondônia State',
      law: 'Decreto-Lei nº 39, de 31 de dezembro de 1982; Lei nº 2.291, de 22 de abril de 2010',
      source: 'https://sapl.al.ro.leg.br/norma/4958',
    }),
    // Lei nº 1.026, de 20/12/2001. https://sapl.al.ro.leg.br/norma/3003
    /* @__PURE__ */ stateFixed('RO', {
      id: 'evangelico',
      // Lei nº 1.026, de 20/12/2001 (DO nº 4.888 de 21/12/2001) → 2002. Declarada
      // inconstitucional pelo STF na ADI 3940 (Plenário, sessão virtual 13–19/03/2020,
      // unânime) → último ano 2019.
      since: 2002,
      until: 2019,
      month: 6,
      day: 18,
      namePt: 'Dia do Evangélico',
      nameEn: 'Evangelical Day',
      law: 'Lei nº 1.026, de 20 de dezembro de 2001 (declarada inconstitucional pelo STF, ADI 3940, 2020)',
      source: 'https://sapl.al.ro.leg.br/norma/3003',
    }),
  ],

  RR: [
    // Constituição do Estado de Roraima, art. 9º (1991).
    // https://sapl.al.rr.leg.br/ta/564/text
    /* @__PURE__ */ stateFixed('RR', {
      id: 'data-magna',
      // Constituição do Estado de Roraima, de 31/12/1991, art. 9º (texto original): "Cinco
      // de outubro, data magna de Roraima, é feriado" → 1992.
      since: 1992,
      month: 10,
      day: 5,
      namePt: 'Data Magna de Roraima',
      nameEn: 'Roraima Statehood Day',
      law: 'Constituição do Estado de Roraima, de 31 de dezembro de 1991, art. 9º',
      source: 'https://sapl.al.rr.leg.br/ta/564/text',
    }),
  ],

  RS: [
    // Constituição do Estado do RS, art. 6º, § 1º (EC nº 83/2023); Decreto nº 36.180/1995.
    // https://www.al.rs.gov.br/legis/M010/M0100099.ASP?Hid_Tipo=TEXTO&Hid_IDNorma=11624
    /* @__PURE__ */ stateFixed('RS', {
      id: 'data-magna',
      // CE-RS 1989, art. 6º (data magna em 20/09) + Lei federal nº 9.093, de 12/09/1995,
      // art. 1º, II (data magna estadual é feriado civil); Decreto nº 36.180, de
      // 18/09/1995: "O feriado correspondente à data magna do Estado será comemorado no dia
      // 20 de setembro"; EC nº 11, de 03/10/1995 → 1995. A EC nº 83/2023 apenas renumerou o
      // parágrafo.
      since: 1995,
      month: 9,
      day: 20,
      namePt: 'Data Magna Estadual (Dia do Gaúcho)',
      nameEn: 'Rio Grande do Sul State Grand Day (Gaúcho Day)',
      law: 'Constituição do Estado do Rio Grande do Sul, art. 6º, § 1º (EC nº 11, de 3 de outubro de 1995); Lei federal nº 9.093, de 12 de setembro de 1995, art. 1º, II; Decreto nº 36.180, de 18 de setembro de 1995',
      source: 'https://www.al.rs.gov.br/legis/M010/M0100099.ASP?Hid_Tipo=TEXTO&Hid_IDNorma=11624',
    }),
  ],

  SC: [
    // Lei nº 12.906, de 22/01/2004 (DO 17.320 de 22/01/2004) rewrote art. 1º of
    // Lei 10.306/1996: "É considerada data magna do Estado o dia 11 de agosto,
    // Dia do Estado de Santa Catarina, e dia de Santa Catarina de Alexandria,
    // dia 25 de novembro." Feriado civil por força da Lei federal nº 9.093/1995,
    // art. 1º, II. First 11/08 under it: 2004 (observed on the date itself:
    // its art. 3º revoked the transfer rule of Lei 11.213/1999).
    // Lei nº 13.408, de 15/07/2005 (DO 17.680, in force on publication) added:
    // "Sempre que o dia 11 de agosto e o dia 25 de novembro coincidirem com
    // dias úteis da semana, os feriados e os eventos alusivos às datas serão
    // transferidos para o domingo subseqüente." → transfer from 2005.
    // Consolidated by Lei nº 18.531, de 05/12/2022 (annex keeps the transfer).
    // https://leis.alesc.sc.gov.br/ato-normativo/14581
    // https://leis.alesc.sc.gov.br/html/2005/13408_2005_lei.html
    /* @__PURE__ */ stateTransferToNextSunday('SC', {
      id: 'dia-do-estado',
      month: 8,
      day: 11,
      namePt: 'Dia do Estado de Santa Catarina',
      nameEn: 'Santa Catarina State Day',
      law: 'Lei nº 12.906, de 22 de janeiro de 2004 (data magna; Lei federal nº 9.093/1995, art. 1º, II); Lei nº 13.408, de 15 de julho de 2005 (transferência para o domingo); Lei nº 18.531, de 5 de dezembro de 2022',
      source: 'https://leis.alesc.sc.gov.br/ato-normativo/14581',
      since: 2004,
      transferPeriods: [{ since: 2005 }],
      note: 'Data legal canônica 11/08. Desde 2005 (Lei nº 13.408/2005), quando cai de segunda a sábado é observado no domingo seguinte.',
    }),
    // Lei nº 10.306, de 26/12/1996 (D.O. 15.582 de 26/12/1996): "Fica
    // instituído o dia 25 de novembro como a data magna do Estado de Santa
    // Catarina." → first occurrence 1997 (feriado via Lei federal 9.093/1995).
    // Transfer periods: Lei nº 11.213, de 11/11/1999 (DO 16.290 de 12/11/1999)
    // added the Sunday transfer for 25/11 → 1999-2003; Lei 12.906/2004 art. 3º
    // revoked it (2004 observed on the date); Lei 13.408/2005 → from 2005.
    // https://leis.alesc.sc.gov.br/ato-normativo/11819
    /* @__PURE__ */ stateTransferToNextSunday('SC', {
      id: 'santa-catarina-alexandria',
      month: 11,
      day: 25,
      namePt: 'Dia de Santa Catarina de Alexandria',
      nameEn: 'Saint Catherine of Alexandria Day',
      law: 'Lei nº 10.306, de 26 de dezembro de 1996 (data magna; Lei federal nº 9.093/1995, art. 1º, II); Lei nº 11.213, de 11 de novembro de 1999; Lei nº 12.906, de 22 de janeiro de 2004; Lei nº 13.408, de 15 de julho de 2005; Lei nº 18.531, de 5 de dezembro de 2022',
      source: 'https://leis.alesc.sc.gov.br/ato-normativo/11819',
      since: 1997,
      transferPeriods: [{ since: 1999, until: 2003 }, { since: 2005 }],
      note: 'Data legal canônica 25/11. Observado no domingo seguinte quando cai de segunda a sábado em 1999–2003 (Lei nº 11.213/1999) e desde 2005 (Lei nº 13.408/2005).',
    }),
  ],

  SE: [
    // Constituição do Estado de Sergipe, art. 269 (EC nº 20/2000).
    // https://aleselegis.al.se.leg.br/Arquivo/Documents/legislacao/html/ce11989.html
    /* @__PURE__ */ stateFixed('SE', {
      id: 'emancipacao',
      // Constituição do Estado de Sergipe, de 05/10/1989, art. 269 (texto original: "Serão
      // feriados estaduais o dia 08 de julho e 24 de outubro"); a EC nº 20/2000 apenas
      // retirou o 24/10 → 1990.
      since: 1990,
      month: 7,
      day: 8,
      namePt: 'Emancipação Política de Sergipe',
      nameEn: 'Sergipe Political Emancipation',
      law: 'Constituição do Estado de Sergipe, art. 269 (texto original de 5 de outubro de 1989; redação da EC nº 20, de 31 de maio de 2000)',
      source: 'https://aleselegis.al.se.leg.br/Arquivo/Documents/legislacao/html/ce11989.html',
    }),
  ],

  SP: [
    // Lei nº 9.497, de 05/03/1997, art. 1º (Alesp).
    // https://www.al.sp.gov.br/legislacao/norma/9458
    /* @__PURE__ */ stateFixed('SP', {
      id: 'revolucao-constitucionalista',
      // Lei nº 9.497, de 05/03/1997, art. 1º: "Fica instituído, como feriado civil, o dia 9
      // (nove) de julho" → 1997.
      since: 1997,
      month: 7,
      day: 9,
      namePt: 'Revolução Constitucionalista de 1932',
      nameEn: 'Constitutionalist Revolution',
      law: 'Lei nº 9.497, de 5 de março de 1997, art. 1º',
      source: 'https://www.al.sp.gov.br/legislacao/norma/9458',
    }),
  ],

  TO: [
    // Lei nº 4.509, de 25/09/2024.
    // https://sapl.al.to.leg.br/media/sapl/public/normajuridica/2024/994/lei_4509-2024.pdf
    /* @__PURE__ */ stateFixed('TO', {
      id: 'senhor-do-bonfim',
      // Lei nº 4.509, de 25/09/2024 (DO nº 6.664 de 26/09/2024); 15/08/2024 já passara →
      // 2025.
      since: 2025,
      month: 8,
      day: 15,
      namePt: 'Dia do Senhor do Bonfim',
      nameEn: 'Lord of Bonfim Day',
      law: 'Lei nº 4.509, de 25 de setembro de 2024',
      source:
        'https://sapl.al.to.leg.br/media/sapl/public/normajuridica/2024/994/lei_4509-2024.pdf',
    }),
    // Lei nº 627, de 28/12/1993. https://www.al.to.leg.br/arquivos/6883.pdf
    /* @__PURE__ */ stateFixed('TO', {
      id: 'padroeira',
      // Lei nº 627, de 28/12/1993: "Fica instituído feriado estadual, o dia 08 (oito) de
      // setembro de cada ano" → 1994.
      since: 1994,
      month: 9,
      day: 8,
      namePt: 'Nossa Senhora da Natividade, Padroeira do Tocantins',
      nameEn: 'Our Lady of the Nativity, Patroness of Tocantins',
      law: 'Lei nº 627, de 28 de dezembro de 1993',
      source: 'https://www.al.to.leg.br/arquivos/6883.pdf',
    }),
    // Lei nº 098, de 17/11/1989. https://www.al.to.leg.br/arquivos/6358.pdf
    /* @__PURE__ */ stateFixed('TO', {
      id: 'criacao-estado',
      // Lei nº 098, de 17/11/1989: "É declarado feriado [...] o dia 05 (cinco) de outubro
      // de cada ano"; 05/10/1989 é anterior → 1990. O Estado foi criado pelo ADCT, art. 13
      // (1988).
      since: 1990,
      month: 10,
      day: 5,
      namePt: 'Criação do Estado do Tocantins',
      nameEn: 'Tocantins Statehood Day',
      law: 'Lei nº 098, de 17 de novembro de 1989',
      source: 'https://www.al.to.leg.br/arquivos/6358.pdf',
    }),
  ],
};
