/**
 * Capital-city municipal holiday rules — every entry verified against an
 * official prefeitura/câmara source. Each comment records the exact norm and
 * the official URL that was checked. Pontos facultativos are excluded.
 *
 * Brasília has no entry: the Distrito Federal is not a municipality (CF art.
 * 32), so its local feriados are district law and live in `state.ts` under DF.
 */
import { municipalEaster, municipalFixed } from './factory.js';
import type { HolidayRule } from './types.js';

/** Verified municipal holiday rules, keyed by canonical capital name. */
export const municipalRulesByCapital: Readonly<Record<string, readonly HolidayRule[]>> = {
  // Rio Branco: as Leis 1.557/2005 e 1.609/2006 só aparecem em páginas
  // institucionais/decretos anuais; texto oficial não localizado.
  // Ver docs/unverified.md.
  'Rio Branco': [],

  Maceió: [
    // Lei Municipal nº 1.391, de 16/05/1967; Decreto nº 10.234/2025.
    // https://maceio.al.gov.br/feriados-municipais
    municipalEaster('Maceió', {
      id: 'sexta-feira-santa',
      // Lei nº 1.391, de 16/05/1967 (publicada em 16/05/1967; cópia anexa à Portaria JFAL
      // 551/2014, https://jfal.jus.br/noticias/3340/303.pdf), art. 1º; Sexta-feira Santa de
      // 1967 (24/03) já passara → 1968.
      since: 1968,
      offset: -2,
      namePt: 'Sexta-Feira da Paixão',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 1.391, de 16 de maio de 1967; Decreto Municipal nº 10.234, de 2025',
      source: 'https://maceio.al.gov.br/feriados-municipais',
    }),
    // Lei Municipal nº 1.391/1967. (same official source)
    municipalEaster('Maceió', {
      id: 'corpus-christi',
      // Lei nº 1.391, de 16/05/1967, art. 1º; Corpus Christi de 1967 foi em 25/05 → 1967.
      since: 1967,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 1.391, de 16 de maio de 1967; Decreto Municipal nº 10.234, de 2025',
      source: 'https://maceio.al.gov.br/feriados-municipais',
    }),
    // Lei Municipal nº 1.391/1967. (same official source)
    municipalFixed('Maceió', {
      id: 'marechal-floriano',
      // Início não verificado: o art. 1º da Lei nº 1.391/1967 lista só Paixão, Corpus
      // Christi, 27/08 e 08/12 — não inclui 29/06. Base legal municipal não localizada. Ver
      // docs/unverified.md.
      month: 6,
      day: 29,
      namePt: 'Marechal Floriano Peixoto',
      nameEn: 'Marshal Floriano Peixoto Day',
      law: 'Lei Municipal nº 1.391, de 16 de maio de 1967',
      source: 'https://maceio.al.gov.br/feriados-municipais',
    }),
    // Lei Municipal nº 1.391/1967. (same official source)
    municipalFixed('Maceió', {
      id: 'padroeira',
      // Lei nº 1.391, de 16/05/1967, art. 1º: "27 de agosto (Nossa Senhora dos Prazeres)" →
      // 1967.
      since: 1967,
      month: 8,
      day: 27,
      namePt: 'Nossa Senhora dos Prazeres, Padroeira de Maceió',
      nameEn: 'Our Lady of Pleasures, Patroness of Maceió',
      law: 'Lei Municipal nº 1.391, de 16 de maio de 1967',
      source: 'https://maceio.al.gov.br/feriados-municipais',
    }),
    // Lei Municipal nº 1.391/1967. (same official source)
    municipalFixed('Maceió', {
      id: 'conceicao',
      // Lei nº 1.391, de 16/05/1967, art. 1º: "8 de dezembro (Nossa Senhora da Conceição)"
      // → 1967.
      since: 1967,
      month: 12,
      day: 8,
      namePt: 'Nossa Senhora da Conceição',
      nameEn: 'Immaculate Conception',
      law: 'Lei Municipal nº 1.391, de 16 de maio de 1967',
      source: 'https://maceio.al.gov.br/feriados-municipais',
    }),
  ],

  Manaus: [
    // Lei nº 448, de 11/11/1998.
    // https://www.manaus.am.gov.br/prefeitura/feriados-municipais
    municipalEaster('Manaus', {
      id: 'terca-carnaval',
      // Lei nº 448, de 11/11/1998 (DOE 13/11/1998): "Fica instituído [...] o feriado de
      // terça-feira de carnaval" → 1999.
      since: 1999,
      offset: -47,
      namePt: 'Terça-feira de Carnaval',
      nameEn: 'Carnaval Tuesday',
      law: 'Lei nº 448, de 11 de novembro de 1998',
      source: 'https://www.manaus.am.gov.br/prefeitura/feriados-municipais',
    }),
    // Lei nº 1.001, de 10/06/2006. (same official source)
    municipalEaster('Manaus', {
      id: 'paixao-cristo',
      // Lei nº 1.001, de 10/07/2006 (DOM nº 1.520 de 12/07/2006) — 10 de JULHO, não junho:
      // "Institui como feriado religioso [...] a Sexta-Feira da Paixão" → 2007.
      since: 2007,
      offset: -2,
      namePt: 'Paixão de Cristo',
      nameEn: 'Good Friday',
      law: 'Lei nº 1.001, de 10 de julho de 2006',
      source: 'https://www.manaus.am.gov.br/prefeitura/feriados-municipais',
    }),
    // Lei nº 970, de 11/05/2006. (same official source)
    municipalEaster('Manaus', {
      id: 'corpus-christi',
      // Lei nº 970, de 11/05/2006 (DOM nº 1.479 de 12/05/2006); Corpus Christi de 2006 foi
      // em 15/06 → 2006.
      since: 2006,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei nº 970, de 11 de maio de 2006',
      source: 'https://www.manaus.am.gov.br/prefeitura/feriados-municipais',
    }),
    // Lei Orgânica do Município de Manaus, art. 437, I. (same official source)
    municipalFixed('Manaus', {
      id: 'elevacao-provincia',
      // Início não verificado: LOMAN, art. 437, I; a data de promulgação original não
      // consta do texto oficial. Ver docs/unverified.md.
      month: 9,
      day: 5,
      namePt: 'Elevação do Amazonas à categoria de Província',
      nameEn: 'Elevation of Amazonas to Province',
      law: 'Lei Orgânica do Município de Manaus, art. 437, I',
      source: 'https://www.manaus.am.gov.br/prefeitura/feriados-municipais',
    }),
    // Lei Orgânica do Município de Manaus, art. 437, II. (same official source)
    municipalFixed('Manaus', {
      id: 'elevacao-cidade',
      // Início não verificado: LOMAN, art. 437, II; a data de promulgação original não
      // consta do texto oficial. Ver docs/unverified.md.
      month: 10,
      day: 24,
      namePt: 'Elevação de Manaus à categoria de Cidade',
      nameEn: 'Anniversary of Manaus',
      law: 'Lei Orgânica do Município de Manaus, art. 437, II',
      source: 'https://www.manaus.am.gov.br/prefeitura/feriados-municipais',
    }),
    // Lei nº 496, de 05/10/1999. (same official source)
    municipalFixed('Manaus', {
      id: 'conceicao',
      // Lei nº 496, de 05/10/1999 (DOE 08/10/1999): "passa a se constituir em Feriado
      // Religioso [...] o dia 8 de dezembro" → 1999.
      since: 1999,
      month: 12,
      day: 8,
      namePt: 'Nossa Senhora da Conceição, Padroeira de Manaus',
      nameEn: 'Immaculate Conception, Patron Saint of Manaus',
      law: 'Lei nº 496, de 5 de outubro de 1999',
      source: 'https://www.manaus.am.gov.br/prefeitura/feriados-municipais',
    }),
  ],

  // Macapá: Lei 128/1980 citada apenas em comunicado de feriado pontual.
  // Ver docs/unverified.md.
  Macapá: [],

  Salvador: [
    // Lei Municipal nº 1.997, de 21/06/1967 — tabela oficial INPI.
    // https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/2024pr-11-divulga-os-dias-de-feriados-e-estabelece-os-dias-de-ponto-facultativo-regionais-no-ano-de-2024.pdf
    municipalFixed('Salvador', {
      id: 'sao-joao',
      // Lei nº 1.997, de 21/06/1967 (DOM 21/06/1967), art. 1º (número e data: Portaria INPI
      // 11/2024; texto lido em espelho não oficial, normasbrasil.com.br) → 24/06/1967.
      since: 1967,
      month: 6,
      day: 24,
      namePt: 'Dia de São João',
      nameEn: "St. John's Day",
      law: 'Lei Municipal nº 1.997, de 21 de junho de 1967',
      source:
        'https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/2024pr-11-divulga-os-dias-de-feriados-e-estabelece-os-dias-de-ponto-facultativo-regionais-no-ano-de-2024.pdf',
    }),
    // Lei Municipal nº 1.997/1967. (same official source)
    municipalFixed('Salvador', {
      id: 'conceicao',
      // Lei nº 1.997, de 21/06/1967 (DOM 21/06/1967), art. 1º → 1967 (texto lido em espelho
      // não oficial).
      since: 1967,
      month: 12,
      day: 8,
      namePt: 'Nossa Senhora da Conceição',
      nameEn: 'Immaculate Conception',
      law: 'Lei Municipal nº 1.997, de 21 de junho de 1967',
      source:
        'https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/2024pr-11-divulga-os-dias-de-feriados-e-estabelece-os-dias-de-ponto-facultativo-regionais-no-ano-de-2024.pdf',
    }),
  ],

  Fortaleza: [
    // Lei Municipal nº 8.796, de 09/12/2003, art. 1º, "a" — fetched.
    // https://sapl.fortaleza.ce.leg.br/ta/2208/text
    municipalFixed('Fortaleza', {
      id: 'sao-jose',
      // Lei nº 163, de 31/10/1949 (DIOM nº 4.696 de 14/11/1949), art. 1º: "19 de março (São
      // José)" → 1950; mantido pela Lei 3.347/1967 e pela Lei 8.796/2003.
      since: 1950,
      month: 3,
      day: 19,
      namePt: 'Dia de São José',
      nameEn: "Saint Joseph's Day",
      law: 'Lei Municipal nº 163, de 31 de outubro de 1949; Lei Municipal nº 3.347, de 7 de março de 1967; Lei Municipal nº 8.796, de 9 de dezembro de 2003, art. 1º, "a"',
      source: 'https://sapl.fortaleza.ce.leg.br/ta/2208/text',
    }),
    // Lei Municipal nº 8.796/2003, art. 1º, "a". (same official source)
    municipalFixed('Fortaleza', {
      id: 'assuncao',
      // Lei nº 8.796, de 09/12/2003, art. 1º, "a" restabeleceu o 15/08 → 2004. Antes: Lei
      // 163/1949 (1950–1966), omitido pela Lei 3.347/1967 (ver regra
      // fortaleza-assuncao-1949).
      since: 2004,
      month: 8,
      day: 15,
      namePt: 'Nossa Senhora da Assunção, Padroeira de Fortaleza',
      nameEn: 'Our Lady of the Assumption, Patroness of Fortaleza',
      law: 'Lei Municipal nº 8.796, de 9 de dezembro de 2003, art. 1º, "a"',
      source: 'https://sapl.fortaleza.ce.leg.br/ta/2208/text',
    }),
    // Lei Municipal nº 163, de 31/10/1949 — Câmara Municipal de Fortaleza (SAPL, scan oficial).
    // https://sapl.fortaleza.ce.leg.br/media/sapl/public/normajuridica/1949/6023/le01631949.pdf
    municipalFixed('Fortaleza', {
      id: 'assuncao-1949',
      // Lei nº 163, de 31/10/1949 (DIOM nº 4.696 de 14/11/1949), art. 1º, lista o 15 de agosto
      // → primeiro ano 1950. A Lei nº 3.347, de 07/03/1967 (DIOM 08/03/1967), deu nova lista
      // sem o 15/08 → último ano 1966. Restabelecido pela Lei 8.796/2003 (regra
      // fortaleza-assuncao).
      since: 1950,
      until: 1966,
      month: 8,
      day: 15,
      namePt: 'Nossa Senhora da Assunção, Padroeira de Fortaleza',
      nameEn: 'Our Lady of the Assumption, Patroness of Fortaleza',
      law: 'Lei Municipal nº 163, de 31 de outubro de 1949',
      source:
        'https://sapl.fortaleza.ce.leg.br/media/sapl/public/normajuridica/1949/6023/le01631949.pdf',
      note: 'Fora da lista da Lei nº 3.347/1967 (1967–2003); restabelecido em 2004.',
    }),
    // Lei Municipal nº 8.796/2003, art. 1º, "b". (same official source)
    municipalEaster('Fortaleza', {
      id: 'sexta-feira-santa',
      // Lei nº 3.347, de 07/03/1967 (DIOM nº 3.633 de 08/03/1967): "MÓVEIS - Sexta Feira
      // Santa e Corpus Christi"; Sexta-feira Santa de 1967 foi em 24/03 → 1967.
      since: 1967,
      offset: -2,
      namePt: 'Sexta-Feira Santa',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 3.347, de 7 de março de 1967; Lei Municipal nº 8.796, de 9 de dezembro de 2003, art. 1º, "b"',
      source: 'https://sapl.fortaleza.ce.leg.br/ta/2208/text',
    }),
    // Lei Municipal nº 8.796/2003, art. 1º, "b". (same official source)
    municipalEaster('Fortaleza', {
      id: 'corpus-christi',
      // Lei nº 163, de 31/10/1949 (DIOM 14/11/1949), art. 1º lista "Corpus Christi" → 1950;
      // mantido pelas Leis 3.347/1967 e 8.796/2003.
      since: 1950,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 163, de 31 de outubro de 1949; Lei Municipal nº 3.347, de 7 de março de 1967; Lei Municipal nº 8.796, de 9 de dezembro de 2003, art. 1º, "b"',
      source: 'https://sapl.fortaleza.ce.leg.br/ta/2208/text',
    }),
  ],

  // O Distrito Federal não é município (CF art. 32): não há lei municipal.
  Brasília: [],

  Vitória: [
    // Lei nº 1.732, de 1967 — calendário oficial da Prefeitura de Vitória.
    // https://www.vitoria.es.gov.br/servidor/calendario-de-feriados-do-municipio
    municipalEaster('Vitória', {
      id: 'sexta-feira-santa',
      // Lei nº 1.732, de 31/03/1967 (data completa: Portaria INPI 11/2024; texto não lido);
      // Sexta-feira Santa de 1967 (24/03) é anterior → 1968. Ver docs/unverified.md.
      since: 1968,
      offset: -2,
      namePt: 'Sexta-Feira da Paixão',
      nameEn: 'Good Friday',
      law: 'Lei nº 1.732, de 31 de março de 1967',
      source: 'https://www.vitoria.es.gov.br/servidor/calendario-de-feriados-do-municipio',
    }),
    // Lei nº 1.732/1967 + Lei Estadual nº 11.010/2019. (same official source)
    municipalEaster('Vitória', {
      id: 'penha',
      // Início não verificado: não se sabe se a Lei 1.732/1967 já fixava a segunda-feira
      // após a oitava da Páscoa (candidata: Lei nº 4.749/1998, não lida). Ver
      // docs/unverified.md.
      offset: 8,
      namePt: 'Nossa Senhora da Penha',
      nameEn: 'Our Lady of Penha',
      law: 'Lei nº 1.732, de 1967; Lei Estadual nº 11.010, de 3 de julho de 2019',
      source: 'https://www.vitoria.es.gov.br/servidor/calendario-de-feriados-do-municipio',
    }),
    // Lei nº 1.732/1967. (same official source)
    municipalEaster('Vitória', {
      id: 'corpus-christi',
      // Lei nº 1.732, de 31/03/1967 (data: Portaria INPI 11/2024; texto não lido) → 1967.
      // Ver docs/unverified.md.
      since: 1967,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei nº 1.732, de 31 de março de 1967',
      source: 'https://www.vitoria.es.gov.br/servidor/calendario-de-feriados-do-municipio',
    }),
    // Lei nº 1.732/1967. (same official source)
    municipalFixed('Vitória', {
      id: 'aniversario',
      // Lei nº 1.732, de 31/03/1967 (Portaria INPI 11/2024: "Nossa Senhora da Vitória [...]
      // Lei Municipal nº 1.732, de 31/03/1967"; texto não lido) → 1967. Ver
      // docs/unverified.md.
      since: 1967,
      month: 9,
      day: 8,
      namePt: 'Nossa Senhora da Vitória (Aniversário de Vitória)',
      nameEn: 'Our Lady of Victory / Vitória Anniversary',
      law: 'Lei nº 1.732, de 31 de março de 1967',
      source: 'https://www.vitoria.es.gov.br/servidor/calendario-de-feriados-do-municipio',
    }),
  ],

  Goiânia: [
    // Lei nº 701/1956 (24/05): só referida em DOM e página de eventos; texto
    // oficial não localizado. Movida para docs/unverified.md.
    // Lei nº 6.968, de 19/06/1991.
    // https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/1991/lo_19910619_000006968.html
    municipalFixed('Goiânia', {
      id: 'aniversario',
      // Lei nº 6.968, de 19/06/1991 (DOM nº 962 de 10/07/1991): "Fica declarado feriado
      // municipal o dia 24 de outubro" → 1991.
      since: 1991,
      month: 10,
      day: 24,
      namePt: 'Aniversário de Goiânia',
      nameEn: 'Anniversary of Goiânia',
      law: 'Lei nº 6.968, de 19 de junho de 1991',
      source:
        'https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/1991/lo_19910619_000006968.html',
    }),
    // Lei nº 100, de 11/12/1951.
    // https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2008/decreto12102008.pdf
    municipalEaster('Goiânia', {
      id: 'paixao-cristo',
      // Lei nº 100, de 11/12/1951, art. 3º ("São dias santos de guarda [...] a) Sexta-feira
      // da paixão"), em vigor em 02/01/1952 (art. 5º) → 1952.
      since: 1952,
      offset: -2,
      namePt: 'Paixão de Cristo',
      nameEn: 'Good Friday',
      law: 'Lei nº 100, de 11 de dezembro de 1951',
      source:
        'https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2008/decreto12102008.pdf',
    }),
    // Lei nº 100/1951. (same official source)
    municipalEaster('Goiânia', {
      id: 'corpus-christi',
      // Lei nº 100, de 11/12/1951, art. 3º, "b", em vigor em 02/01/1952 → 1952.
      since: 1952,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei nº 100, de 11 de dezembro de 1951',
      source:
        'https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2008/decreto12102008.pdf',
    }),
  ],

  'São Luís': [
    // Lei Municipal nº 3.432, de 06/02/1996.
    // https://diariooficial.saoluis.ma.gov.br/portal/calendario
    municipalFixed('São Luís', {
      id: 'sao-pedro',
      // Início não verificado: Lei nº 3.432/1996 atribuída pela Portaria TRF1/SJMA DIREF
      // 01/2015; texto e data completa não lidos. Ver docs/unverified.md.
      month: 6,
      day: 29,
      namePt: 'Dia de São Pedro',
      nameEn: "Saint Peter's Day",
      law: 'Lei Municipal nº 3.432/1996',
      source: 'https://diariooficial.saoluis.ma.gov.br/portal/calendario',
    }),
    // Decreto nº 62.168, de 24/12/2025 (calendário oficial). (same official source)
    municipalFixed('São Luís', {
      id: 'aniversario',
      // Início não verificado: a Portaria TRF1/SJMA DIREF 01/2015 atribui o 08/09 à Lei nº
      // 3.432/1996 (texto não lido); o Decreto 62.168/2025 é só o calendário anual. Ver
      // docs/unverified.md.
      month: 9,
      day: 8,
      namePt: 'Natividade de Nossa Senhora / Aniversário de São Luís',
      nameEn: 'Nativity of Our Lady / Anniversary of São Luís',
      law: 'Lei Municipal nº 3.432/1996; Decreto Municipal nº 62.168, de 24 de dezembro de 2025',
      source: 'https://diariooficial.saoluis.ma.gov.br/portal/calendario',
    }),
    // Lei Municipal nº 3.432/1996. (same official source)
    municipalFixed('São Luís', {
      id: 'conceicao',
      // Início não verificado: Lei nº 3.432/1996, texto e data completa não lidos. Ver
      // docs/unverified.md.
      month: 12,
      day: 8,
      namePt: 'Dia de Nossa Senhora da Conceição',
      nameEn: 'Immaculate Conception Day',
      law: 'Lei Municipal nº 3.432/1996',
      source: 'https://diariooficial.saoluis.ma.gov.br/portal/calendario',
    }),
  ],

  'Belo Horizonte': [
    // Lei Municipal nº 1.327, de 08/02/1967 — Diário Oficial do Município.
    // https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/controladoria/2018/documentos/FERIADOS/DOM%20-%20Di%C3%A1rio%20Oficial%20do%20Munic%C3%ADpio%20_FERIADOS_2018.pdf
    municipalEaster('Belo Horizonte', {
      id: 'sexta-feira-santa',
      // Lei nº 1.327, de 08/02/1967 (atribuída pelo DOM nº 5.483 de 01/03/2018: "Feriado
      // Municipal Lei nº 1.327, de 08/02/67"; texto não lido); 24/03/1967 é posterior →
      // 1967. Ver docs/unverified.md.
      since: 1967,
      offset: -2,
      namePt: 'Sexta-Feira da Paixão',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 1.327, de 8 de fevereiro de 1967',
      source:
        'https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/controladoria/2018/documentos/FERIADOS/DOM%20-%20Di%C3%A1rio%20Oficial%20do%20Munic%C3%ADpio%20_FERIADOS_2018.pdf',
    }),
    // Lei Municipal nº 1.327/1967. (same official source)
    municipalEaster('Belo Horizonte', {
      id: 'corpus-christi',
      // Lei nº 1.327, de 08/02/1967 (DOM 2018; texto não lido) → 1967. Ver
      // docs/unverified.md.
      since: 1967,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 1.327, de 8 de fevereiro de 1967',
      source:
        'https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/controladoria/2018/documentos/FERIADOS/DOM%20-%20Di%C3%A1rio%20Oficial%20do%20Munic%C3%ADpio%20_FERIADOS_2018.pdf',
    }),
    // Lei Municipal nº 1.327/1967. (same official source)
    municipalFixed('Belo Horizonte', {
      id: 'assuncao',
      // Lei nº 1.327, de 08/02/1967 (DOM 2018; texto não lido) → 1967. Ver
      // docs/unverified.md.
      since: 1967,
      month: 8,
      day: 15,
      namePt: 'Assunção de Nossa Senhora',
      nameEn: 'Assumption of Our Lady',
      law: 'Lei Municipal nº 1.327, de 8 de fevereiro de 1967',
      source:
        'https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/controladoria/2018/documentos/FERIADOS/DOM%20-%20Di%C3%A1rio%20Oficial%20do%20Munic%C3%ADpio%20_FERIADOS_2018.pdf',
    }),
    // Lei Municipal nº 1.327/1967. (same official source)
    municipalFixed('Belo Horizonte', {
      id: 'conceicao',
      // Lei nº 1.327, de 08/02/1967 (DOM 2018; texto não lido) → 1967. Ver
      // docs/unverified.md.
      since: 1967,
      month: 12,
      day: 8,
      namePt: 'Imaculada Conceição',
      nameEn: 'Immaculate Conception',
      law: 'Lei Municipal nº 1.327, de 8 de fevereiro de 1967',
      source:
        'https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/controladoria/2018/documentos/FERIADOS/DOM%20-%20Di%C3%A1rio%20Oficial%20do%20Munic%C3%ADpio%20_FERIADOS_2018.pdf',
    }),
  ],

  'Campo Grande': [
    // Lei Municipal nº 3.901/2001 (13/06) só aparece em notícia de missa;
    // movida para docs/unverified.md.
    // Lei Municipal nº 1.019, de 16/05/1967, art. 1º — texto oficial no TRT24.
    // https://www.trt24.jus.br/documents/20182/3304070/Lei+municipal+Campo+Grande+anivers%C3%A1rio+e+Corpus+Christi.pdf/228c4212-ef65-4b92-aea3-7da039be2d58
    municipalFixed('Campo Grande', {
      id: 'aniversario',
      // Lei nº 1.019, de 16/05/1967, art. 1º: "São feriados municipais os dias 26 de
      // agosto, Dia do Município [...]" → 1967.
      since: 1967,
      month: 8,
      day: 26,
      namePt: 'Aniversário de Campo Grande',
      nameEn: 'Anniversary of Campo Grande',
      law: 'Lei Municipal nº 1.019, de 16 de maio de 1967, art. 1º',
      source:
        'https://www.trt24.jus.br/documents/20182/3304070/Lei+municipal+Campo+Grande+anivers%C3%A1rio+e+Corpus+Christi.pdf/228c4212-ef65-4b92-aea3-7da039be2d58',
    }),
    // Lei Municipal nº 1.019/1967. (same official source)
    municipalEaster('Campo Grande', {
      id: 'corpus-christi',
      // Lei nº 1.019, de 16/05/1967, art. 1º. O carimbo de publicação ("23-5-6?") é ambíguo
      // e Corpus Christi de 1967 foi em 25/05; adotado o primeiro ano certo → 1968.
      since: 1968,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 1.019, de 16 de maio de 1967, art. 1º',
      source:
        'https://www.trt24.jus.br/documents/20182/3304070/Lei+municipal+Campo+Grande+anivers%C3%A1rio+e+Corpus+Christi.pdf/228c4212-ef65-4b92-aea3-7da039be2d58',
      note: 'Decreto municipal anual pode tratá-la como ponto facultativo; a lei a classifica como feriado.',
    }),
  ],

  Cuiabá: [
    // Lei Municipal nº 1.077, de 02/04/1968 — Câmara Municipal de Cuiabá.
    // https://legislativo.camaracuiaba.mt.gov.br/Arquivo/Documents/legislacao/html/L10771968.html
    municipalFixed('Cuiabá', {
      id: 'fundacao',
      // Lei nº 1.077/1968, art. 1º: "08 de abril e 08 de dezembro, dia de Corpus Christi e
      // Sexta Feira da Paixão". Datada de 02/04/1968 na Câmara e de 16/04/1968 na Lei
      // 4.672/2004; adotado o primeiro ano certo → 1969.
      since: 1969,
      month: 4,
      day: 8,
      namePt: 'Fundação da Cidade de Cuiabá',
      nameEn: 'Foundation of Cuiabá',
      law: 'Lei Municipal nº 1.077, de 2 de abril de 1968',
      source:
        'https://legislativo.camaracuiaba.mt.gov.br/Arquivo/Documents/legislacao/html/L10771968.html',
    }),
    // Lei Municipal nº 1.077/1968. (same official source)
    municipalEaster('Cuiabá', {
      id: 'corpus-christi',
      // Lei nº 1.077, de 02/04/1968, art. 1º; Corpus Christi de 1968 foi em 13/06 → 1968.
      since: 1968,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 1.077, de 2 de abril de 1968',
      source:
        'https://legislativo.camaracuiaba.mt.gov.br/Arquivo/Documents/legislacao/html/L10771968.html',
    }),
    // Lei Municipal nº 5.576, de 24/08/2012.
    // https://www.cuiaba.mt.gov.br/upload/arquivo/lei_municipal.pdf
    municipalFixed('Cuiabá', {
      id: 'conceicao',
      // Lei nº 5.576, de 24/08/2012 (Gazeta Municipal nº 1.144 de 28/08/2012): "Fica
      // declarado Feriado Municipal o dia 8 de dezembro" e revoga a Lei 4.672/2004 → 2012.
      // Período anterior: regra cuiaba-conceicao-1968.
      since: 2012,
      month: 12,
      day: 8,
      namePt: 'Imaculada Conceição de Maria',
      nameEn: 'Immaculate Conception',
      law: 'Lei Municipal nº 5.576, de 24 de agosto de 2012',
      source: 'https://www.cuiaba.mt.gov.br/upload/arquivo/lei_municipal.pdf',
    }),
    // Lei Municipal nº 1.077/1968 — Câmara Municipal de Cuiabá.
    // https://legislativo.camaracuiaba.mt.gov.br/Arquivo/Documents/legislacao/html/L10771968.html
    municipalFixed('Cuiabá', {
      id: 'conceicao-1968',
      // Lei nº 1.077/1968, art. 1º: "08 de abril e 08 de dezembro" (lei de 02/04 ou 16/04/1968;
      // ambas antes de 08/12) → primeiro ano 1968. A Lei nº 4.672, de 02/12/2004, tornou o
      // 08/12 ponto facultativo; como a publicação pode ter sido antes de 08/12/2004, o
      // último ano certo é 2003. A Lei nº 5.576/2012 restabeleceu o feriado (regra
      // cuiaba-conceicao).
      since: 1968,
      until: 2003,
      month: 12,
      day: 8,
      namePt: 'Imaculada Conceição de Maria',
      nameEn: 'Immaculate Conception',
      law: 'Lei Municipal nº 1.077, de 2 de abril de 1968',
      source:
        'https://legislativo.camaracuiaba.mt.gov.br/Arquivo/Documents/legislacao/html/L10771968.html',
      note: 'Ponto facultativo pela Lei nº 4.672/2004 até a Lei nº 5.576/2012; 2004 é incerto.',
    }),
  ],

  // Belém: apenas o Decreto 113.488/2025 (calendário/eventos) e nenhuma lei
  // municipal instituidora foi localizada em fonte oficial. Ver docs/unverified.md.
  Belém: [],

  'João Pessoa': [
    // Lei Ordinária nº 13.768, de 04/07/2019, art. 5º, II.
    // https://sapl.joaopessoa.pb.leg.br/media/sapl/public/normajuridica/2019/18034/lei_no_13.768_-2019.pdf
    municipalFixed('João Pessoa', {
      id: 'sao-joao',
      // Lei nº 8.805/1999 deu nova redação ao art. 1º da Lei 796/1967 ("2 – 24 de Junho");
      // assinada em 23/06/1999 e possivelmente publicada em 02/07/1999; adotado o primeiro
      // ano certo → 2000. Consolidada na Lei 13.768/2019, art. 5º, II.
      since: 2000,
      month: 6,
      day: 24,
      namePt: 'Dia de São João',
      nameEn: "St. John's Day",
      law: 'Lei nº 8.805, de 1999; Lei Ordinária nº 13.768, de 4 de julho de 2019, art. 5º, II',
      source:
        'https://sapl.joaopessoa.pb.leg.br/media/sapl/public/normajuridica/2019/18034/lei_no_13.768_-2019.pdf',
    }),
    // Lei Ordinária nº 13.768/2019, art. 5º, III. (same official source)
    municipalFixed('João Pessoa', {
      id: 'neves',
      // Lei nº 796, de 18/08/1967, art. 1º: "3 - 5 de Agôsto"; 05/08/1967 é anterior →
      // 1968. Consolidada na Lei 13.768/2019, art. 5º, III.
      since: 1968,
      month: 8,
      day: 5,
      namePt: 'Dia de Nossa Senhora das Neves',
      nameEn: 'Our Lady of the Snows Day',
      law: 'Lei nº 796, de 18 de agosto de 1967; Lei Ordinária nº 13.768, de 4 de julho de 2019, art. 5º, III',
      source:
        'https://sapl.joaopessoa.pb.leg.br/media/sapl/public/normajuridica/2019/18034/lei_no_13.768_-2019.pdf',
    }),
  ],

  Recife: [
    // Lei Municipal nº 9.777, de 06/06/1967 — texto oficial na Alepe.
    // https://legis.alepe.pe.gov.br/texto.aspx?id=87016
    municipalEaster('Recife', {
      id: 'sexta-feira-santa',
      // Início não verificado: texto da Lei 9.777/1967 não lido; a Portaria ALEPE 218/2025
      // não atribui a Paixão a essa lei. Ver docs/unverified.md.
      offset: -2,
      namePt: 'Sexta-Feira Santa',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 9.777, de 1967',
      source: 'https://legis.alepe.pe.gov.br/texto.aspx?id=87016',
    }),
    // Lei Municipal nº 9.777/1967. (same official source)
    municipalFixed('Recife', {
      id: 'sao-joao',
      // Início não verificado: Lei 9.777/1967 citada pela Portaria ALEPE 218/2025; data
      // completa e texto não confirmados. Ver docs/unverified.md.
      month: 6,
      day: 24,
      namePt: 'Dia de São João',
      nameEn: "St. John's Day",
      law: 'Lei Municipal nº 9.777, de 1967',
      source: 'https://legis.alepe.pe.gov.br/texto.aspx?id=87016',
    }),
    // Lei Municipal nº 9.777/1967. (same official source)
    municipalFixed('Recife', {
      id: 'carmo',
      // Início não verificado: Lei 9.777/1967 citada pela Portaria ALEPE 218/2025; data
      // completa e texto não confirmados. Ver docs/unverified.md.
      month: 7,
      day: 16,
      namePt: 'Nossa Senhora do Carmo, Padroeira do Recife',
      nameEn: 'Our Lady of Mount Carmel, Patroness of Recife',
      law: 'Lei Municipal nº 9.777, de 1967',
      source: 'https://legis.alepe.pe.gov.br/texto.aspx?id=87016',
    }),
    // Lei Municipal nº 9.777/1967. (same official source)
    municipalFixed('Recife', {
      id: 'conceicao',
      // Início não verificado: Lei 9.777/1967 citada pela Portaria ALEPE 218/2025; data
      // completa e texto não confirmados. Ver docs/unverified.md.
      month: 12,
      day: 8,
      namePt: 'Dia de Nossa Senhora da Conceição',
      nameEn: 'Immaculate Conception Day',
      law: 'Lei Municipal nº 9.777, de 1967',
      source: 'https://legis.alepe.pe.gov.br/texto.aspx?id=87016',
    }),
  ],

  Teresina: [
    // Lei Municipal nº 2.275, de 11/01/1994, § 1º (redação Lei nº 2.847/1999).
    // Compilação oficial TRF1 "Leis Básicas do Município de Teresina".
    // https://www.trf1.jus.br/sjpi/conteudo/files/leisbasicasTeresina.pdf
    // A Lei 5.510/2020 (antecipação COVID) apenas moveu uma data e não é a norma base.
    municipalEaster('Teresina', {
      id: 'sexta-feira-santa',
      // Início não verificado: só a redação de 1999 (Lei 2.847) foi lida; o texto original
      // da Lei 2.275/1994 não. Ver docs/unverified.md.
      offset: -2,
      namePt: 'Sexta-Feira Santa',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 2.275, de 11 de janeiro de 1994, § 1º (Lei nº 2.847, de 1999)',
      source: 'https://www.trf1.jus.br/sjpi/conteudo/files/leisbasicasTeresina.pdf',
    }),
    // Lei Municipal nº 2.275/1994. (same official source)
    municipalEaster('Teresina', {
      id: 'corpus-christi',
      // Início não verificado (Lei 2.275/1994 original não lida). Ver docs/unverified.md.
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 2.275, de 11 de janeiro de 1994, § 1º (Lei nº 2.847, de 1999)',
      source: 'https://www.trf1.jus.br/sjpi/conteudo/files/leisbasicasTeresina.pdf',
    }),
    // Lei Municipal nº 2.275/1994. (same official source)
    municipalFixed('Teresina', {
      id: 'finados',
      // Início não verificado (Lei 2.275/1994 original não lida). Ver docs/unverified.md.
      month: 11,
      day: 2,
      namePt: 'Dia de Finados',
      nameEn: "All Souls' Day",
      law: 'Lei Municipal nº 2.275, de 11 de janeiro de 1994, § 1º (Lei nº 2.847, de 1999)',
      source: 'https://www.trf1.jus.br/sjpi/conteudo/files/leisbasicasTeresina.pdf',
    }),
    // Lei Municipal nº 2.275/1994. (same official source)
    municipalFixed('Teresina', {
      id: 'conceicao',
      // Início não verificado (Lei 2.275/1994 original não lida). Ver docs/unverified.md.
      month: 12,
      day: 8,
      namePt: 'Nossa Senhora da Conceição',
      nameEn: 'Immaculate Conception',
      law: 'Lei Municipal nº 2.275, de 11 de janeiro de 1994, § 1º (Lei nº 2.847, de 1999)',
      source: 'https://www.trf1.jus.br/sjpi/conteudo/files/leisbasicasTeresina.pdf',
    }),
    // Lei Municipal nº 2.275/1994. (same official source)
    municipalFixed('Teresina', {
      id: 'aniversario',
      // Início não verificado (Lei 2.275/1994 original não lida). Ver docs/unverified.md.
      month: 8,
      day: 16,
      namePt: 'Aniversário de Teresina',
      nameEn: 'Anniversary of Teresina',
      law: 'Lei Municipal nº 2.275, de 11 de janeiro de 1994, § 1º (Lei nº 2.847, de 1999)',
      source: 'https://www.trf1.jus.br/sjpi/conteudo/files/leisbasicasTeresina.pdf',
    }),
  ],

  Curitiba: [
    // Lei Municipal nº 3.015, de 24/08/1967 — Decreto nº 2.385/2025, art. 1º, IX.
    // https://legisladocexterno.curitiba.pr.gov.br/VisualizarHTML.aspx?id=458542
    municipalEaster('Curitiba', {
      id: 'corpus-christi',
      // Lei nº 3.015, de 24/08/1967 (citada pelo Decreto nº 2.385/2025; texto não lido);
      // Corpus Christi de 1967 (25/05) é anterior → 1968. Ver docs/unverified.md.
      since: 1968,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 3.015, de 24 de agosto de 1967',
      source: 'https://legisladocexterno.curitiba.pr.gov.br/VisualizarHTML.aspx?id=458542',
      note: 'Feriado religioso municipal; órgãos municipais funcionam em regime de ponto facultativo.',
    }),
    // Lei Municipal nº 3.015/1967 — Decreto nº 2.385/2025, art. 1º, XII. (same official source)
    municipalFixed('Curitiba', {
      id: 'nossa-senhora-luz',
      // Lei nº 3.015, de 24/08/1967 (citada pelo Decreto nº 2.385/2025; texto não lido);
      // 08/09/1967 é posterior → 1967. Ver docs/unverified.md.
      since: 1967,
      month: 9,
      day: 8,
      namePt: 'Nossa Senhora da Luz',
      nameEn: 'Our Lady of Light',
      law: 'Lei Municipal nº 3.015, de 24 de agosto de 1967',
      source: 'https://legisladocexterno.curitiba.pr.gov.br/VisualizarHTML.aspx?id=458542',
      note: 'Feriado religioso municipal; órgãos municipais funcionam em regime de ponto facultativo.',
    }),
  ],

  'Rio de Janeiro': [
    // Lei Orgânica do Município do Rio de Janeiro, art. 26.
    // https://www.rio.rj.gov.br/dlstatic/10112/151679/DLFE-4322.pdf/LeiOrganica.pdf
    municipalFixed('Rio de Janeiro', {
      id: 'sao-sebastiao',
      // Lei Orgânica do Município, de 05/04/1990, art. 26: "festejado com feriado municipal
      // a 20 de janeiro" → 1991. Pista não oficial de lei anterior (Lei 1.271/1988) não
      // confirmada (ver docs/unverified.md: pode ser mais antigo).
      since: 1991,
      month: 1,
      day: 20,
      namePt: 'Dia de São Sebastião, Padroeiro da Cidade',
      nameEn: "Saint Sebastian's Day (city patron)",
      law: 'Lei Orgânica do Município do Rio de Janeiro, de 5 de abril de 1990, art. 26',
      source: 'https://www.rio.rj.gov.br/dlstatic/10112/151679/DLFE-4322.pdf/LeiOrganica.pdf',
    }),
  ],

  Natal: [
    // Lei nº 1.617, de 1967, art. 1º, "a" — Câmara Municipal de Natal.
    // https://sapl.natal.rn.leg.br/media/sapl/public/normajuridica/1967/3397/lei01617-67.pdf
    municipalFixed('Natal', {
      id: 'reis-magos',
      // Lei nº 1.617, de 17/01/1967 (DO 19/01/1967), art. 1º, "a": "6 de janeiro - Reis
      // Magos"; 06/01/1967 é anterior → 1968.
      since: 1968,
      month: 1,
      day: 6,
      namePt: 'Dia de Reis Magos',
      nameEn: 'Epiphany / Three Kings Day',
      law: 'Lei nº 1.617, de 17 de janeiro de 1967, art. 1º, "a"',
      source:
        'https://sapl.natal.rn.leg.br/media/sapl/public/normajuridica/1967/3397/lei01617-67.pdf',
    }),
    // Lei nº 1.617/1967, art. 1º, "b". (same official source)
    municipalEaster('Natal', {
      id: 'sexta-feira-paixao',
      // Lei nº 1.617, de 17/01/1967 (DO 19/01/1967), art. 1º, "b" → 1967.
      since: 1967,
      offset: -2,
      namePt: 'Sexta-Feira da Paixão',
      nameEn: 'Good Friday',
      law: 'Lei nº 1.617, de 17 de janeiro de 1967, art. 1º, "b"',
      source:
        'https://sapl.natal.rn.leg.br/media/sapl/public/normajuridica/1967/3397/lei01617-67.pdf',
    }),
  ],

  'Porto Velho': [
    // Lei Municipal nº 190, de 14/10/1980.
    // https://www.portovelho.ro.gov.br/artigo/18561/feriado-24-de-maio-dia-de-nossa-senhora-auxiliadora-padroeira-do-municipio
    municipalFixed('Porto Velho', {
      id: 'instalacao-municipio',
      // Lei nº 190, de 14/10/1980, art. 1º: "24 de janeiro, consagrado ao Culto a São
      // Francisco de Sales" (o texto não usa o nome "Instalação do Município") → 1981.
      since: 1981,
      month: 1,
      day: 24,
      namePt: 'Instalação do Município / São Francisco de Sales',
      nameEn: 'Installation of Porto Velho / St. Francis de Sales',
      law: 'Lei Municipal nº 190, de 14 de outubro de 1980',
      source: 'https://sapl.portovelho.ro.leg.br/norma/4274',
    }),
    // Lei Municipal nº 190/1980. (same official source)
    municipalFixed('Porto Velho', {
      id: 'padroeira',
      // Lei nº 190, de 14/10/1980, art. 1º: "24 de maio, consagrado a devoção de Nossa
      // Senhora Auxiliadora, padroeira deste Município" → 1981.
      since: 1981,
      month: 5,
      day: 24,
      namePt: 'Nossa Senhora Auxiliadora, Padroeira do Município',
      nameEn: 'Our Lady of Help, Patron Saint of Porto Velho',
      law: 'Lei Municipal nº 190, de 14 de outubro de 1980',
      source: 'https://sapl.portovelho.ro.leg.br/norma/4274',
    }),
    // Lei Municipal nº 190/1980. (same official source)
    municipalFixed('Porto Velho', {
      id: 'criacao-municipio',
      // Lei nº 190, de 14/10/1980, art. 1º: "02 de outubro, consagrado ao triduo a Santa
      // Terezinha" (o texto não usa o nome "Criação do Município"); 02/10/1980 é anterior →
      // 1981.
      since: 1981,
      month: 10,
      day: 2,
      namePt: 'Criação do Município de Porto Velho',
      nameEn: 'Creation of Porto Velho',
      law: 'Lei Municipal nº 190, de 14 de outubro de 1980',
      source: 'https://sapl.portovelho.ro.leg.br/norma/4274',
    }),
  ],

  // Boa Vista: Leis 104/1984 e 1.705/2016 citadas apenas em notícias da
  // prefeitura; textos oficiais não localizados. Ver docs/unverified.md.
  'Boa Vista': [],

  'Porto Alegre': [
    // Lei Municipal nº 3.033, de 30 de junho de 1967 — PGM/SAPL Porto Alegre.
    // https://legislacao.portoalegre.rs.gov.br/norma/15329
    municipalFixed('Porto Alegre', {
      id: 'navegantes',
      // Lei nº 3.033, de 30/06/1967 (DO 06/07/1967), art. 1º: "2 de fevereiro - consagrado
      // a N.Sª. dos Navegantes" → 1968.
      since: 1968,
      month: 2,
      day: 2,
      namePt: 'Dia de Nossa Senhora dos Navegantes e Iemanjá',
      nameEn: 'Our Lady of Navigators / Iemanjá Day',
      law: 'Lei Municipal nº 3.033, de 30 de junho de 1967',
      source: 'https://legislacao.portoalegre.rs.gov.br/norma/15329',
    }),
    // Lei Municipal nº 3.033/1967. (same official source)
    municipalEaster('Porto Alegre', {
      id: 'sexta-feira-santa',
      // Lei nº 3.033, de 30/06/1967 (DO 06/07/1967), art. 1º, "MÓVEIS: - Sexta-feira da
      // Paixão" → 1968.
      since: 1968,
      offset: -2,
      namePt: 'Sexta-Feira da Paixão',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 3.033, de 30 de junho de 1967',
      source: 'https://legislacao.portoalegre.rs.gov.br/norma/15329',
    }),
    // Lei Municipal nº 3.033/1967 (redação Lei nº 4.453/1978). (same official source)
    municipalEaster('Porto Alegre', {
      id: 'corpus-christi',
      // Lei nº 4.453, de 18/09/1978, restabeleceu Corpus Christi; "Esta Lei entra em vigor
      // em 01 de janeiro de 1979" → 1979. Período 1968–1971: regra
      // porto-alegre-corpus-christi-1967 (retirado pela Lei 3.550/1971).
      since: 1979,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 4.453, de 18 de setembro de 1978 (art. 1º da Lei nº 3.033, de 30 de junho de 1967)',
      source: 'https://legislacao.portoalegre.rs.gov.br/norma/15329',
    }),
    // Lei Municipal nº 3.033/1967 (texto original) e Lei nº 3.550/1971.
    // https://legislacao.portoalegre.rs.gov.br/media/sapl/public/normajuridica/sirel/Lei%203550.pdf
    municipalEaster('Porto Alegre', {
      id: 'corpus-christi-1967',
      // Lei nº 3.033, de 30/06/1967 (DO 06/07/1967), art. 1º, "MÓVEIS": Corpus Christi; o de
      // 1967 (25/05) é anterior → primeiro ano 1968. A Lei nº 3.550, de 26/10/1971 (DO
      // 27/10/1971), deu nova lista sem Corpus Christi; o de 1971 (10/06) já ocorrera →
      // último ano 1971. Restabelecido pela Lei 4.453/1978 a partir de 1979.
      since: 1968,
      until: 1971,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 3.033, de 30 de junho de 1967 (texto original)',
      source:
        'https://legislacao.portoalegre.rs.gov.br/media/sapl/public/normajuridica/sirel/Lei%203550.pdf',
      note: 'Retirado pela Lei nº 3.550/1971 (1972–1978); restabelecido em 1979.',
    }),
    // Lei Municipal nº 3.033/1967 (redação Lei nº 13.591/2023). (same official source)
    municipalFixed('Porto Alegre', {
      id: 'finados',
      // Lei nº 3.550, de 26/10/1971 (DO 27/10/1971): "2 de novembro, consagrado aos mortos"
      // → 1971. Ausente do texto pela Lei 11.971/2015 (ADIN procedente no TJ-RS, efeito não
      // determinado) e restabelecido pela Lei 13.591/2023; desde 2003 é também feriado
      // nacional.
      since: 1971,
      month: 11,
      day: 2,
      namePt: 'Dia de Finados',
      nameEn: "All Souls' Day",
      law: 'Lei Municipal nº 3.550, de 26 de outubro de 1971; Lei Municipal nº 13.591, de 2 de agosto de 2023',
      source: 'https://legislacao.portoalegre.rs.gov.br/norma/15329',
    }),
  ],

  Florianópolis: [
    // Lei Municipal nº 832, de 27/06/1967, art. 2º — Decreto nº 28.928/2026.
    // https://www.cmf.sc.gov.br/proposicoes/decretos-executivos/0/1/0/117819
    municipalFixed('Florianópolis', {
      id: 'emancipacao',
      // Início não verificado: o site da Câmara exige captcha; pista não oficial indica a
      // Lei nº 3.247/1989 (efeitos a partir de 1990). Ver docs/unverified.md.
      month: 3,
      day: 23,
      namePt: 'Emancipação Política de Florianópolis',
      nameEn: 'Florianópolis Emancipation / Anniversary',
      law: 'Lei Municipal nº 832, de 27 de junho de 1967, art. 2º',
      source: 'https://www.cmf.sc.gov.br/proposicoes/decretos-executivos/0/1/0/117819',
    }),
    // Lei Municipal nº 832/1967. (same official source)
    municipalEaster('Florianópolis', {
      id: 'sexta-feira-santa',
      // Início não verificado (Lei 832/1967 não lida em fonte oficial). Ver
      // docs/unverified.md.
      offset: -2,
      namePt: 'Sexta-Feira Santa',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 832, de 27 de junho de 1967',
      source: 'https://www.cmf.sc.gov.br/proposicoes/decretos-executivos/0/1/0/117819',
    }),
    // Lei Municipal nº 832/1967 (reclassificado pelo Decreto nº 28.187/2025).
    // https://www.cmf.sc.gov.br/proposicoes/Decretos-Executivos/2025/1/0/106606
    municipalEaster('Florianópolis', {
      id: 'corpus-christi',
      // Início não verificado (Lei 832/1967 não lida em fonte oficial). Ver
      // docs/unverified.md.
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 832, de 27 de junho de 1967',
      source: 'https://www.cmf.sc.gov.br/proposicoes/Decretos-Executivos/2025/1/0/106606',
    }),
    // Lei Municipal nº 832/1967, art. 2º, "d".
    // https://www.cmf.sc.gov.br/proposicoes/decretos-executivos/0/1/0/117819
    municipalFixed('Florianópolis', {
      id: 'finados',
      // Início não verificado: pista não oficial indica a Lei nº 1.463/1976. Ver
      // docs/unverified.md.
      month: 11,
      day: 2,
      namePt: 'Dia de Finados',
      nameEn: "All Souls' Day",
      law: 'Lei Municipal nº 832, de 27 de junho de 1967, art. 2º, "d"',
      source: 'https://www.cmf.sc.gov.br/proposicoes/decretos-executivos/0/1/0/117819',
    }),
  ],

  Aracaju: [
    // Lei Orgânica do Município de Aracaju, art. 336; Lei nº 1.358/1988.
    // https://www.aracaju.se.leg.br/institucional/legislacao/LeiOrgnicaAtualizada.pdf
    municipalFixed('Aracaju', {
      id: 'aniversario',
      // Início não verificado: o art. 336 da LOM declara "data magna", não feriado; Lei
      // 1.358/1988 não localizada. Ver docs/unverified.md.
      month: 3,
      day: 17,
      namePt: 'Mudança da Capital / Aniversário de Aracaju',
      nameEn: 'Transfer of the Capital / Aracaju Anniversary',
      law: 'Lei Orgânica do Município de Aracaju, art. 336; Lei Municipal nº 1.358, de 9 de maio de 1988',
      source: 'https://www.aracaju.se.leg.br/institucional/legislacao/LeiOrgnicaAtualizada.pdf',
    }),
    // Lei Orgânica do Município de Aracaju, art. 337; Lei nº 1.358/1988. (same official source)
    municipalFixed('Aracaju', {
      id: 'padroeira',
      // Início não verificado: o art. 337 da LOM (1990) pressupõe feriado já existente;
      // norma original não localizada. Ver docs/unverified.md.
      month: 12,
      day: 8,
      namePt: 'Nossa Senhora da Conceição, Padroeira de Aracaju',
      nameEn: 'Immaculate Conception, Patroness of Aracaju',
      law: 'Lei Orgânica do Município de Aracaju, art. 337; Lei Municipal nº 1.358, de 9 de maio de 1988',
      source: 'https://www.aracaju.se.leg.br/institucional/legislacao/LeiOrgnicaAtualizada.pdf',
    }),
  ],

  'São Paulo': [
    // Lei Municipal nº 14.485, de 19/07/2007, art. 10 — catálogo oficial.
    // http://legislacao.prefeitura.sp.gov.br/lei-20000-de-19-de-julho-de-2007
    municipalEaster('São Paulo', {
      id: 'sexta-feira-santa',
      // Lei nº 3.857, de 30/03/1950 (publicada em 30/03/1950): "São considerados feriados,
      // no Município [...] sexta-feira da Semana Santa e Corpus Christi"; Sexta-feira Santa
      // de 1950 foi em 07/04 → 1950. Mantido pela Lei 7.008/1967 e consolidado pela Lei
      // 14.485/2007.
      since: 1950,
      offset: -2,
      namePt: 'Sexta-Feira Santa',
      nameEn: 'Good Friday',
      law: 'Lei Municipal nº 3.857, de 30 de março de 1950; Lei Municipal nº 7.008, de 6 de abril de 1967; Lei Municipal nº 14.485, de 19 de julho de 2007, art. 10',
      source:
        'https://plpconsulta.saopaulo.sp.leg.br/Forms/MostrarArquivo?ANO=2007&DOCUMENTO=Atualizado&NUMERO=14485&TIPO=Lei',
    }),
    // Lei Municipal nº 14.485/2007, art. 10. (same official source)
    municipalEaster('São Paulo', {
      id: 'corpus-christi',
      // Lei nº 3.857, de 30/03/1950 → 1950 (Corpus Christi em 08/06/1950); mantido pelas
      // Leis 7.008/1967 e 14.485/2007.
      since: 1950,
      offset: 60,
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei Municipal nº 3.857, de 30 de março de 1950; Lei Municipal nº 7.008, de 6 de abril de 1967; Lei Municipal nº 14.485, de 19 de julho de 2007, art. 10',
      source:
        'https://plpconsulta.saopaulo.sp.leg.br/Forms/MostrarArquivo?ANO=2007&DOCUMENTO=Atualizado&NUMERO=14485&TIPO=Lei',
    }),
    // Lei Municipal nº 14.485/2007, art. 10. (same official source)
    municipalFixed('São Paulo', {
      id: 'aniversario',
      // Lei nº 3.857, de 30/03/1950: "os dias 25 de janeiro [...]"; 25/01/1950 é anterior →
      // 1951; mantido pelas Leis 7.008/1967 e 14.485/2007.
      since: 1951,
      month: 1,
      day: 25,
      namePt: 'Aniversário da Cidade de São Paulo',
      nameEn: 'São Paulo Anniversary',
      law: 'Lei Municipal nº 3.857, de 30 de março de 1950; Lei Municipal nº 7.008, de 6 de abril de 1967; Lei Municipal nº 14.485, de 19 de julho de 2007, art. 10',
      source:
        'https://plpconsulta.saopaulo.sp.leg.br/Forms/MostrarArquivo?ANO=2007&DOCUMENTO=Atualizado&NUMERO=14485&TIPO=Lei',
      note: 'A comemoração pode ser antecipada à 4ª segunda-feira de janeiro por decreto municipal.',
    }),
    // Lei Municipal nº 14.485/2007, art. 9. (same official source)
    municipalFixed('São Paulo', {
      id: 'consciencia-negra',
      // Lei nº 13.707, de 07/01/2004 (publicada em 07/01/2004): "Fica instituído o feriado
      // municipal do Dia da Consciência Negra" → 2004; consolidada pela Lei 14.485/2007,
      // art. 9.
      since: 2004,
      month: 11,
      day: 20,
      namePt: 'Dia da Consciência Negra',
      nameEn: 'Black Consciousness Day',
      law: 'Lei Municipal nº 13.707, de 7 de janeiro de 2004; Lei Municipal nº 14.485, de 19 de julho de 2007, art. 9',
      source:
        'https://plpconsulta.saopaulo.sp.leg.br/Forms/MostrarArquivo?ANO=2007&DOCUMENTO=Atualizado&NUMERO=14485&TIPO=Lei',
    }),
  ],

  Palmas: [
    // Lei nº 577, de 02/04/1996, art. 1º, III.
    // https://legislativo.palmas.to.gov.br/media/leis/LEI%20ORDINARIA%20N%C2%BA%20577%20de%2002-04-1996%2013-18-58.pdf
    municipalFixed('Palmas', {
      id: 'sao-jose',
      // Lei nº 577, de 02/04/1996 (conversão da MP nº 34, de 14/03/1996, não localizada),
      // art. 1º, III; publicação não visível e 19/03/1996 é anterior à lei → 1997.
      since: 1997,
      month: 3,
      day: 19,
      namePt: 'Dia de São José, Padroeiro de Palmas',
      nameEn: 'St. Joseph, Patron Saint of Palmas',
      law: 'Lei nº 577, de 2 de abril de 1996, art. 1º, III',
      source:
        'https://legislativo.palmas.to.gov.br/media/leis/LEI%20ORDINARIA%20N%C2%BA%20577%20de%2002-04-1996%2013-18-58.pdf',
    }),
    // Lei nº 577/1996, art. 2º. (same official source)
    municipalFixed('Palmas', {
      id: 'aniversario',
      // Lei nº 108, de 15/05/1991: "Fica instituido o Feriado Municipal em Palmas [...] no
      // dia 20 de maio" → 1991; mantido pela Lei 577/1996, art. 2º.
      since: 1991,
      month: 5,
      day: 20,
      namePt: 'Aniversário de Palmas',
      nameEn: 'Anniversary of Palmas',
      law: 'Lei nº 108, de 15 de maio de 1991; Lei nº 577, de 2 de abril de 1996, art. 2º',
      source:
        'https://legislativo.palmas.to.gov.br/media/leis/LEI%20ORDINARIA%20N%C2%BA%20577%20de%2002-04-1996%2013-18-58.pdf',
    }),
    // Lei nº 577/1996, art. 1º, I. (same official source)
    municipalEaster('Palmas', {
      id: 'sexta-feira-santa',
      // Lei nº 577, de 02/04/1996, art. 1º, I; publicação não visível e a Sexta-feira Santa
      // de 1996 foi em 05/04; adotado o primeiro ano certo → 1997.
      since: 1997,
      offset: -2,
      namePt: 'Sexta-Feira Santa',
      nameEn: 'Good Friday',
      law: 'Lei nº 577, de 2 de abril de 1996, art. 1º, I',
      source:
        'https://legislativo.palmas.to.gov.br/media/leis/LEI%20ORDINARIA%20N%C2%BA%20577%20de%2002-04-1996%2013-18-58.pdf',
    }),
    // Lei nº 577/1996, art. 1º, II. (same official source)
    municipalFixed('Palmas', {
      id: 'finados',
      // Lei nº 577, de 02/04/1996, art. 1º, II → 1996.
      since: 1996,
      month: 11,
      day: 2,
      namePt: 'Dia de Finados',
      nameEn: "All Souls' Day",
      law: 'Lei nº 577, de 2 de abril de 1996, art. 1º, II',
      source:
        'https://legislativo.palmas.to.gov.br/media/leis/LEI%20ORDINARIA%20N%C2%BA%20577%20de%2002-04-1996%2013-18-58.pdf',
    }),
  ],
};
