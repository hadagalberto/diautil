# Unverified and excluded holidays — Milestone 2

Every state and capital-city holiday shipped in this milestone is backed by an official source
(state legislature/government or prefeitura/câmara) with an exact law number and a checkable URL.
Those citations live next to each rule in [`src/holidays/state.ts`](../src/holidays/state.ts) and
[`src/holidays/municipal.ts`](../src/holidays/municipal.ts), and are also exposed on the returned
`Holiday` as `law` and `source`.

Nothing in this file is shipped as a holiday rule. Law numbers are never guessed and widely
repeated dates are not treated as verified without a primary source. The entries below were found
in secondary sources, in bills that never became law, or in norms whose classification conflicts
with the legal text.

## Coverage summary

Counts are verified rules included in the library. `0` is either a documented absence of a
dedicated feriado (MG, PR) or a structural fact (Brasília is not a municipality).

| UF  | Capital        | State rules | Municipal rules | Note                                                           |
| --- | -------------- | ----------: | --------------: | -------------------------------------------------------------- |
| AC  | Rio Branco     |           6 |               0 | 28/12 moved here: no official law text found.                  |
| AL  | Maceió         |           4 |               5 |                                                                |
| AM  | Manaus         |           1 |               6 |                                                                |
| AP  | Macapá         |           2 |               0 | Several state-law numbers unverified; 08/12 moved here.        |
| BA  | Salvador       |           1 |               2 | State basis is the state constitution.                         |
| CE  | Fortaleza      |           1 |               5 | Data magna is 25/03, not 19/03; 15/08 split in two periods.    |
| DF  | Brasília       |           5 |               0 | DF district law; no municipality exists.                       |
| ES  | Vitória        |           1 |               4 |                                                                |
| GO  | Goiânia        |           2 |               3 | Dia do Servidor is not a feriado; Lei 701/1956 moved here.     |
| MA  | São Luís       |           2 |               3 | Corpus Christi legally a feriado, administratively contested.  |
| MG  | Belo Horizonte |           0 |               4 | No state feriado beyond national Tiradentes.                   |
| MS  | Campo Grande   |           1 |               2 | Lei 3.901/2001 (13/06) moved here.                             |
| MT  | Cuiabá         |           1 |               4 | 08/12 split in two periods (ponto facultativo 2004–2011).      |
| PA  | Belém          |           1 |               0 | Enabling municipal law numbers not located; all moved here.    |
| PB  | João Pessoa    |           1 |               2 |                                                                |
| PE  | Recife         |           1 |               4 | Created by Lei 16.059/2017; consolidated in Lei 16.241/2017.   |
| PI  | Teresina       |           1 |               5 |                                                                |
| PR  | Curitiba       |           0 |               2 | Official state calendar lists only national feriados.          |
| RJ  | Rio de Janeiro |           4 |               1 | Corpus Christi state holiday since 2026 (law of Oct. 2025).    |
| RN  | Natal          |           1 |               2 | Padroeira date not confirmed at municipal level.               |
| RO  | Porto Velho    |           2 |               3 | 18/06 Evangélico ends in 2019 (STF, ADI 3940).                 |
| RR  | Boa Vista      |           1 |               0 | Leis 104/1984 and 1.705/2016 moved here.                       |
| RS  | Porto Alegre   |           1 |               5 | Anniversary **not** a holiday; Corpus Christi split in two.    |
| SC  | Florianópolis  |           2 |               4 | State dates move to Sunday by law (modelled, Lei 13.408/2005). |
| SE  | Aracaju        |           1 |               2 | Commonly cited state law number unverified.                    |
| SP  | São Paulo      |           1 |               4 |                                                                |
| TO  | Palmas         |           3 |               4 |                                                                |

**Total: 47 state rules + 76 municipal rules = 123 verified subnational rules.** The 76 municipal
rules are 73 holidays: three of them (Fortaleza 15/08, Cuiabá 08/12, Porto Alegre Corpus Christi)
are split into two rules because the law dropped and later restored them.

### Milestone 4 source audit

A second pass rejected sources that were news/event pages, one-off decrees that only moved a
date, or URLs pointing at a different law. Where the base law text could be confirmed on an
official legislature/government portal the citation was **replaced** (AL, AC, CE, MA, MT, PA, RN,
Teresina, São Paulo, Porto Velho, Porto Alegre). Where no official text exists the rule was
**removed from the library** and listed below. This is why Rio Branco, Macapá, Belém and Boa
Vista now ship with zero municipal rules.

## Candidates that could not be verified

| UF  | Scope                     | Candidate                                 | Claimed law                        | Status                     | Reason / source checked                                                                                                     |
| --- | ------------------------- | ----------------------------------------- | ---------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| AP  | state                     | 15/05 Cabralzinho                         | Lei 753/2003 or 2.213/2017         | conflicting-number         | No official eLegis text retrieved; two different numbers in secondary sources.                                              |
| AP  | state                     | 25/05 São Tiago                           | Lei 1.696/2012                     | no-official-source         | Number only on aggregators; official portal not located.                                                                    |
| AP  | state                     | 30/11 Evangélico (state)                  | Lei 1.134/2007                     | no-official-source         | Aggregator only; official text not retrieved.                                                                               |
| AP  | state                     | 08/12 Conceição (state)                   | Lei 340/1997                       | no-official-source         | Aggregator only; official text not retrieved.                                                                               |
| AP  | state                     | 20/11 Consciência Negra (state)           | Lei 1.169/2007                     | no-official-source         | Number unverified; date is a national holiday from 2024.                                                                    |
| AP  | municipal (Macapá)        | 04/02 aniversário                         | Lei 064/1977                       | no-official-source         | Prefeitura confirms the date but not the number.                                                                            |
| AP  | municipal (Macapá)        | 15/05 Cabralzinho                         | —                                  | no-official-source         | Prefeitura confirms the feriado but no law number found.                                                                    |
| BA  | state                     | 02/07                                     | Lei 38/1936; Lei 79/1948           | no-official-source         | Only the state constitution (art. 6º, § 3º) could be verified; that is the rule shipped.                                    |
| BA  | state                     | change of 02/07 and São João dates        | Lei 14.267/2020                    | no-official-source         | Found only on non-official law aggregators.                                                                                 |
| BA  | municipal (Salvador)      | Good Friday, Corpus Christi               | Lei 1.997/1967                     | date-unconfirmed           | Official INPI table lists only 24/06 and 08/12 for Salvador.                                                                |
| CE  | state                     | 19/03 as data magna                       | PL 53/2007                         | not-a-law                  | Bill proposed 19/03; enacted EC 73/2011 fixes 25/03.                                                                        |
| CE  | municipal (Fortaleza)     | 13/04/2026 one-off "300 anos"             | PL 185/2026, not sanctioned        | not-a-law                  | Only a Câmara news item; no enacted law number.                                                                             |
| GO  | state                     | 28/10 Dia do Servidor Público             | Lei 20.756/2020, art. 269, II, "c" | ponto-facultativo          | Norm suppresses work in state organs; annual decrees treat it as ponto facultativo.                                         |
| GO  | municipal (Goiânia)       | 20/11 Consciência Negra                   | Lei 8.786/2009                     | no-official-source         | No official Goiânia text found; date is a national holiday from 2024.                                                       |
| MA  | state                     | 20/11 Consciência Negra (state)           | Lei 8.444/2006                     | no-official-source         | Number only on aggregators; date is a national holiday from 2024.                                                           |
| MA  | municipal (São Luís)      | enabling law for 08/09 and 08/12          | Decreto 62.168/2025 (calendar)     | date-unconfirmed           | Dates confirmed in official DOM; constitutive numbers not retrieved.                                                        |
| MG  | state                     | 15/09 Nossa Senhora da Piedade            | PL 1.401/2023                      | not-a-law                  | Still in committee as of 2025; never enacted.                                                                               |
| MG  | municipal (BH)            | 12/12 aniversário                         | —                                  | not-a-holiday              | PBH treats the date as a celebration; its own veto message lists only four feriados.                                        |
| MG  | municipal (BH)            | Carnaval                                  | —                                  | ponto-facultativo          | Vetoed as unconstitutional in 2026; "feriado do comércio" only affects shop closing.                                        |
| MT  | municipal (Cuiabá)        | 20/11 Zumbi                               | Lei 3.991/2000                     | no-official-source         | Decrees cite it but its text was not retrieved; date is a national holiday from 2024.                                       |
| PA  | municipal (Belém)         | constitutive law for 12/01, 12/10, 08/12  | —                                  | date-unconfirmed           | Dates confirmed by official PGM/UFPA sources; annual Decreto 113.488/2025 is the citation shipped.                          |
| PA  | state                     | 19/11 Tratado de Petrópolis               | —                                  | wrong-jurisdiction         | That date belongs to Acre, not Pará.                                                                                        |
| PB  | state                     | 26/07                                     | Lei 3.489/1967, art. 2º            | possibly-revoked           | Lei 10.601/2015 partially revoked the older law; compiled text unavailable.                                                 |
| PR  | municipal (Curitiba)      | 29/03 aniversário                         | —                                  | not-a-holiday              | Extensive official Prefeitura coverage describes a celebration, not a feriado.                                              |
| RJ  | municipal (Rio)           | 01/03 fundação                            | Lei Orgânica art. 27               | not-a-holiday              | The article says the anniversary "is celebrated" on 01/03; the feriado is 20/01.                                            |
| RN  | municipal (Natal)         | 21/11 Nossa Senhora da Apresentação       | —                                  | no-official-source         | Date appears in official DOM calendar; enabling law not located.                                                            |
| RS  | municipal (Porto Alegre)  | 26/03 aniversário                         | —                                  | not-a-holiday              | Prefeitura explicitly states the city anniversary is not a feriado.                                                         |
| SC  | municipal (Florianópolis) | 20/11 Consciência Negra                   | Lei 8.046/2009                     | vigency-suspended          | Judicial decision suspended the municipal rule; the national holiday stands independently.                                  |
| SE  | state                     | 07/08                                     | Lei 8.441/2018                     | no-official-source         | Not found on al.se.leg.br; the verified basis is the state constitution, art. 269.                                          |
| SE  | municipal (Aracaju)       | 24/06 São João                            | Lei 3.805/2009                     | no-official-source         | Full text only on non-official repositories.                                                                                |
| SE  | municipal (Aracaju)       | Corpus Christi                            | Lei 1.358/1988 (Lei 3.805/2009)    | conflicting-classification | Some official calendars treat it as ponto facultativo.                                                                      |
| SP  | municipal (São Paulo)     | 25/01 observance                          | Lei 9.847/1985                     | observance-nuance          | The older law moves the _comemoração_ to the 4th Monday of January; the official 2026 calendar keeps the feriado on 25/01.  |
| TO  | state                     | 2026 transfer of 10/05 to 10/09           | Decreto 7.238/2026                 | one-off                    | Exceptional transfer grounded on Lei 1.088/1999, not a change to the canonical date.                                        |
| AC  | municipal (Rio Branco)    | 28/12 aniversário                         | Leis 1.557/2005, 1.609/2006        | no-official-source         | Only a LAI page and annual decrees found; no official law text.                                                             |
| AP  | municipal (Macapá)        | 08/12 Conceição                           | Lei 128/1980                       | no-official-source         | Only a city news item about a one-off holiday closure.                                                                      |
| MS  | municipal (Campo Grande)  | 13/06 Santo Antônio                       | Lei 3.901/2001                     | no-official-source         | Only union/news pages found citing the number; no official text.                                                            |
| PA  | municipal (Belém)         | 12/01 aniversário, 12/10 Pós-Círio, 08/12 | Decreto 113.488/2025               | calendar-only-decree       | No constitutive municipal law located; the annual decree only publishes dates (12/01 is ponto facultativo in some sources). |
| GO  | municipal (Goiânia)       | 24/05 Nossa Senhora Auxiliadora           | Lei 701/1956                       | no-official-source         | Referred to in an official DOM excerpt and an events page; base law text not published.                                     |
| RR  | municipal (Boa Vista)     | 20/01 São Sebastião, 29/06 São Pedro      | Lei 104/1984                       | no-official-source         | Only prefeitura news items about service during the holidays.                                                               |
| RR  | municipal (Boa Vista)     | 09/07 aniversário                         | Lei 1.705/2016                     | no-official-source         | Only a prefeitura news item found.                                                                                          |

## Verified absences and caveats (not omissions)

- **MG, PR** — no dedicated state feriado. Their "data magna" dates either duplicate a national
  holiday (MG 21/04) or are commemorative only.
- **DF** — not a municipality (CF art. 32). Its local holidays are district law under UF `DF`.
- **MA** — Corpus Christi is a state feriado by Lei 11.539/2021, upheld by TJMA, but annual
  executive decrees still label it ponto facultativo for state administration. The rule is shipped
  with a note recording the conflict.
- **RJ** — Carnaval Tuesday state holiday (Lei 5.243/2008) has a pending ADI 4131-2; Corpus Christi
  (Lei 11.002/2025) had ADI 7898 judged improcedente.
- **Curitiba** — municipal religious feriados exist under Lei 3.015/1967, but municipal bodies
  operate in ponto facultativo regime on those dates. They remain classified as feriados.
- **AC, GO, SC, TO, DF** — annual decrees may move the observance of a state feriado. The library
  stores the canonical legal date; year-specific transfers are out of scope for this milestone.

## Milestone 6 — verification of a challenged citation

The independent review asked to verify the RJ Corpus Christi state holiday. It **is** verifiable,
so the rule stays in [`src/holidays/state.ts`](../src/holidays/state.ts) and is **not** moved here:

- **Lei nº 11.002, de 22 de outubro de 2025** — official Alerj "Texto da Lei" page
  (http://alerjln1.alerj.rj.gov.br/contlei.nsf/c8aa0900025feef6032564ec0060dfff/46837e4d22b01f3503258d2c0048abda?OpenDocument),
  checked 2026-11-20. The page shows "Em Vigor com alterações", publication D.O nº 196, and the
  full text: "Fica instituído, no âmbito do Estado do Rio de Janeiro, o Dia de Corpus Christi como
  feriado estadual, a ser celebrado na primeira quinta-feira após decorridos sessenta dias do
  domingo de Páscoa."
- The same page records ADI 7898 (STF incidente 7434201) as "Declarada Constitucional", with the
  merits judgment "julgou improcedente o pedido" — matching the note in the rule.
- "Primeira quinta-feira após decorridos sessenta dias do domingo de Páscoa" is Easter Sunday + 60
  days (Thursday), the `offset: 60` stored in the rule. The law enters into force on publication
  (art. 2º, D.O. of 23/10/2025). Corpus Christi 2025 (19/06) had already passed, so the first
  holiday under the law is **2026-06-04**: `since: 2026`. (Milestone 6 had `since: 2025`, the
  publication year; the December 2026 audit, item P1-2, changed every rule to the first year in
  which the holiday falls on or after the law's publication.)

A regression test in `tests/review-findings.test.ts` pins the citation and the 2026 boundary.

## Start years (`since`) — December 2026 audit (item P1-2)

Every state and municipal rule now carries the first year in which the holiday applies, taken
from the creating norm. The rule is: `since` is the first year whose holiday date falls **on or
after** the norm's publication (or its stated start of vigência). When the publication date is
ambiguous, the later year is used. A rule that a later law dropped and restored is split into two
rules with `since`/`until`. The reasoning and the law quote sit in a comment above each `since`
in [`src/holidays/state.ts`](../src/holidays/state.ts) and
[`src/holidays/municipal.ts`](../src/holidays/municipal.ts).

`tests/rule-validity.test.ts` checks that every rule has a numeric `since`, except the ids listed
in the next table, and that the list below matches the test's allow-list exactly.

### Start year unverified

For these rules the creating norm could not be read, or its date is not known well enough. The
rule stays in the library (the holiday itself is confirmed for current years by the cited
source), but `since` is **left undefined**, so the rule applies to every supported year. Treat
dates before the cited law as unverified.

| Rule id                           | Why the start year is unknown                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `al-emancipacao`                  | Lei 9.358/2024 re-declares an older holiday; the bill's justification points to Lei 5.724/1995, text not located.   |
| `al-evangelico`                   | In the published Lei 7.530/2013 the holiday article (art. 2º) was vetoed; the veto override was not found.          |
| `go-fundacao-goias`               | Lei 20.756/2020 consolidates an older holiday (Leis 10.460/1988, 9.990/1986, 8.400/1978, 361/1910); texts unread.   |
| `go-pedra-fundamental-goiania`    | Same consolidation; the holiday appears in Lei 8.400/1978 and maybe Lei 4.100/1962, texts unread.                   |
| `maceio-marechal-floriano`        | The cited Lei 1.391/1967 does not list 29/06; the municipal basis was not located.                                  |
| `manaus-elevacao-provincia`       | Lei Orgânica art. 437, I; the original promulgation date is not on the official text.                               |
| `manaus-elevacao-cidade`          | Lei Orgânica art. 437, II; same.                                                                                    |
| `vitoria-penha`                   | Unknown whether Lei 1.732/1967 already fixed the Monday after the Easter octave (candidate Lei 4.749/1998, unread). |
| `sao-luis-sao-pedro`              | Lei 3.432/1996 is attributed by an official TRF1 Portaria; text and full date not read.                             |
| `sao-luis-aniversario`            | Same (Decreto 62.168/2025 is only the annual calendar).                                                             |
| `sao-luis-conceicao`              | Same.                                                                                                               |
| `recife-sexta-feira-santa`        | Lei 9.777/1967 text not read; the official ALEPE Portaria does not tie Good Friday to it.                           |
| `recife-sao-joao`                 | Lei 9.777/1967 text and full date not read (the day "6 de junho" was dropped from the citation as unconfirmed).     |
| `recife-carmo`                    | Same.                                                                                                               |
| `recife-conceicao`                | Same.                                                                                                               |
| `teresina-sexta-feira-santa`      | Only the 1999 wording (Lei 2.847) was read, not the original Lei 2.275/1994.                                        |
| `teresina-corpus-christi`         | Same.                                                                                                               |
| `teresina-finados`                | Same.                                                                                                               |
| `teresina-conceicao`              | Same.                                                                                                               |
| `teresina-aniversario`            | Same.                                                                                                               |
| `florianopolis-emancipacao`       | The Câmara site needs a captcha; an unofficial lead points to Lei 3.247/1989 (effects from 1990).                   |
| `florianopolis-sexta-feira-santa` | Lei 832/1967 not read on an official source.                                                                        |
| `florianopolis-corpus-christi`    | Same.                                                                                                               |
| `florianopolis-finados`           | Same; an unofficial lead points to Lei 1.463/1976.                                                                  |
| `aracaju-aniversario`             | LOM art. 336 only declares a "data magna"; Lei 1.358/1988 not located.                                              |
| `aracaju-padroeira`               | LOM art. 337 (1990) presupposes an existing holiday; the original norm not located.                                 |

### Start year from an official citation (law text not read)

For these rules an official government document gives the law number and full date and ties the
holiday to it, but the law text itself was not read. `since` is the first occurrence after that
date.

| Rule id                                         | `since` | Official citation used                                                                  |
| ----------------------------------------------- | ------: | --------------------------------------------------------------------------------------- |
| `ms-criacao-estado`                             |    1980 | ALEMS table: Lei nº 10, de 29/10/1979.                                                  |
| `mt-consciencia-negra`                          |    2003 | Lei nº 7.879, de 27/12/2002 (ALMT portal unreachable on 2026-12-03; not re-read).       |
| `vitoria-sexta-feira-santa`                     |    1968 | INPI Portaria 11/2024: Lei nº 1.732, de 31/03/1967.                                     |
| `vitoria-corpus-christi`, `vitoria-aniversario` |    1967 | Same.                                                                                   |
| `belo-horizonte-*` (four rules)                 |    1967 | DOM nº 5.483 (01/03/2018): Lei nº 1.327, de 08/02/1967.                                 |
| `curitiba-corpus-christi`                       |    1968 | Decreto nº 2.385/2025: Lei nº 3.015, de 24/08/1967.                                     |
| `curitiba-nossa-senhora-luz`                    |    1967 | Same.                                                                                   |
| `salvador-sao-joao`, `salvador-conceicao`       |    1967 | Lei nº 1.997, de 21/06/1967 (INPI Portaria 11/2024); text read on an unofficial mirror. |

### Start years that may be too late

- `ba-independencia` (1990): the earliest norm read is the 1989 state constitution. Older state
  laws (Lei 38/1936, Lei 79/1948) are cited by secondary sources only.
- `rio-de-janeiro-sao-sebastiao` (1991): the earliest norm read is the 1990 Lei Orgânica; an
  unofficial lead points to Lei 1.271/1988.

### Follow-ups found during the audit (not changed in this release)

The research for P1-2 also found holidays that the cited laws declare but the library does not
ship, and names that differ from the law text. They are recorded here for a later release; they
were not added because each one needs its own source check.

- Possibly missing municipal holidays: Natal Corpus Christi and 21/11; Porto Velho Good Friday;
  Campo Grande 02/11 and Good Friday; Cuiabá Good Friday (Lei 1.077/1968); João Pessoa Good
  Friday and 08/12 (Lei 796/1967; Lei 13.768/2019 art. 5º I and IV); Salvador Good Friday and
  Corpus Christi; Fortaleza 08/12 (1950–2003) and 13/04; Manaus Ash Wednesday until 12h; Porto
  Alegre 08/12 (1967–1978); Florianópolis 15/08 and 08/12.
- Possibly missing past state holidays: PB 26/07 (1968–2015, Lei 3.489/1967 art. 2º); SE 24/10
  (1990–1999, original art. 269 of the state constitution); PA extra dates in Lei 37/1947.
- Names: Lei 190/1980 (Porto Velho) names 24/01 after São Francisco de Sales and 02/10 after
  Santa Terezinha, not "Instalação/Criação do Município". Aracaju LOM art. 336 makes 17/03 only a
  "data magna". The AL evangélico holiday article was vetoed (see above).
- Porto Alegre Finados: Lei 11.971/2015 removed it from the municipal list and Lei 13.591/2023
  restored it; an ADIN against the 2015 law was upheld by the TJ-RS. The library keeps the
  municipal rule continuous from 1971; since 2003 the day is a national holiday anyway.
- Cuiabá 08/12/2004: Lei 4.672 is dated 02/12/2004 and its publication date was not read, so
  2004 may still have been a holiday. The split rule ends in 2003.

## One-off transfers not shipped (item P2-11)

The library ships one-year transfers only when the moving norm was read on an official site (see
[`src/holidays/overrides.ts`](../src/holidays/overrides.ts)). These candidates were found but not
read, so they are **not** modelled:

| Place          | Candidate                                                      | Status                                                               |
| -------------- | -------------------------------------------------------------- | -------------------------------------------------------------------- |
| Aracaju        | Lei 5.310, de 21/05/2020: São João (24/06) moved to 25/05/2020 | Seen only on a private law site and in news; São João is not a rule. |
| Porto Velho    | Decreto 17.221, de 30/03/2021: "Antecipa feriados municipais"  | Ementa only; dates not read.                                         |
| Rio de Janeiro | 2021 "superferiadão" (anticipated holidays)                    | News only; no norm located.                                          |

Other capitals: no 2020 transfer was found in the official searches made; that is not proof
that none exists. Use `defineHolidayOverride` to record one.

## B3 calendar before 2022 (item P2-10)

The `b3` calendar throws for years before 2022. The B3 holiday page read on 2026-12-03 lists no
equity trading on 25/01/2021 and 09/07/2021 (São Paulo holidays), but trading on those dates from 2022. No official B3 list for 2020 or earlier was read, so the exchange's closures in those years
are not modelled.

## National holidays: verified but not shipped, and open points (2026-12-24)

### One-off national holidays, 1931–1948

These norms were read on the Câmara site. The dates are **confirmed**, but only 18/09/1946 is in the
library: the others do not fit the 60 KB bundle budget (`tests/bundle-size.test.ts`). Pass them as
`extraHolidays` when you need them.

| Date                                                  | Norm                                                                                                                                                 |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 05/07 and 26/07/1931                                  | [Decreto 20.170/1931](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-20170-3-julho-1931-514676-publicacaooriginal-1-pe.html)          |
| 24/10/1931                                            | [Decreto 20.539/1931](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-20539-21-outubro-1931-521861-publicacaooriginal-1-pe.html)       |
| 22/01/1932                                            | [Decreto 20.668/1932](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-20668-20-janeiro-1932-559164-publicacaooriginal-81188-pe.html)   |
| 02/06/1932                                            | [Decreto 21.438/1932](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-21438-24-maio-1932-500628-publicacaooriginal-1-pe.html)          |
| 03/05/1933 (election)                                 | [Decreto 22.671/1933](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-22671-26-abril-1933-510401-publicacaooriginal-1-pe.html)         |
| 19/03/1934                                            | [Decreto 23.941/1934](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-23941-1-marco-1934-513595-publicacaooriginal-1-pe.html)          |
| 14/06/1935                                            | [Lei 64/1935](https://www2.camara.leg.br/legin/fed/lei/1930-1939/lei-64-13-junho-1935-557047-publicacaooriginal-77330-pl.html)                       |
| 11/07/1936                                            | [Lei 221/1936](https://www2.camara.leg.br/legin/fed/lei/1930-1939/lei-221-10-julho-1936-556245-publicacaooriginal-75992-pl.html)                     |
| 18/10/1936                                            | [Lei 276/1936](https://www2.camara.leg.br/legin/fed/lei/1930-1939/lei-276-17-outubro-1936-557278-publicacaooriginal-77628-pl.html)                   |
| 04/12/1936                                            | [Decreto 1.229/1936](https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-1229-3-dezembro-1936-459596-publicacaooriginal-1-pe.html)         |
| 06/04/1938                                            | [Decreto-Lei 355/1938](https://www2.camara.leg.br/legin/fed/declei/1930-1939/decreto-lei-355-25-marco-1938-350760-publicacaooriginal-1-pe.html)      |
| 21/07/1938                                            | [Decreto-Lei 569/1938](https://www2.camara.leg.br/legin/fed/declei/1930-1939/decreto-lei-569-20-julho-1938-365290-publicacaooriginal-1-pe.html)      |
| 10/11/1938                                            | [Decreto-Lei 830/1938](https://www2.camara.leg.br/legin/fed/declei/1930-1939/decreto-lei-830-4-novembro-1938-350297-publicacaooriginal-1-pe.html)    |
| 01/09 to 04/09/1939 (administrative offices excepted) | [Decreto-Lei 1.558/1939](https://www2.camara.leg.br/legin/fed/declei/1930-1939/decreto-lei-1558-1-setembro-1939-411478-publicacaooriginal-1-pe.html) |
| 14/04/1940                                            | [Decreto 5.524/1940](https://www2.camara.leg.br/legin/fed/decret/1940-1949/decreto-5524-12-abril-1940-344807-publicacaooriginal-1-pe.html)           |
| 08/05/1945                                            | [Decreto-Lei 7.532/1945](https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-7532-7-maio-1945-416458-publicacaooriginal-1-pe.html)     |
| 18/07/1945                                            | [Decreto 19.220/1945](https://www2.camara.leg.br/legin/fed/decret/1940-1949/decreto-19220-18-julho-1945-469602-publicacaooriginal-1-pe.html)         |
| 15/08/1945                                            | [Decreto-Lei 7.869/1945](https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-7869-15-agosto-1945-378701-publicacaooriginal-1-pe.html)  |
| 31/01/1946                                            | [Decreto 20.544/1946](https://www2.camara.leg.br/legin/fed/decret/1940-1949/decreto-20544-30-janeiro-1946-331384-publicacaooriginal-1-pe.html)       |
| 08/05/1946                                            | [Decreto-Lei 9.243/1946](https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-9243-7-maio-1946-417133-publicacaooriginal-1-pe.html)     |
| 29/07/1946                                            | [Decreto-Lei 9.488/1946](https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-9488-19-julho-1946-417566-publicacaooriginal-1-pe.html)   |
| 29/10/1948                                            | [Lei 456/1948](https://www2.camara.leg.br/legin/fed/lei/1940-1949/lei-456-28-outubro-1948-366864-publicacaooriginal-1-pl.html)                       |

Decreto 22.233/1932 also made the day of Santos Dumont's burial a holiday, without giving its date.
The list comes from a search for "feriado nacional" in the Câmara legislation database, so it may
miss a norm worded differently.

### Lei 7.320/1985 (Monday observance)

- **15/11/1985** (Friday) stays on its own date. Lei 7.332/1985 set mayoral elections for that day in
  the capitals and some other municipalities, and Decreto 91.604/1985, art. 2º keeps the holiday in
  place where there is an election. Elsewhere the text points to Monday 11/11/1985, which a single
  national calendar cannot express.
- **State and municipal holidays** are not moved. The law says "os feriados" without limiting itself
  to national ones, but no official source on how states and cities applied it was found.
- **Banking calendar**: Corpus Christi 1986–1988 and Finados 1985–1990 stay on their own dates. No
  bank calendar of the time was found, but the Banco Central daily dollar rate
  ([SGS series 1](https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados?formato=json&dataInicial=01/01/1985&dataFinal=31/12/1990))
  suggests that banks followed the Monday rule in some years: there is no rate on 26/05/1986,
  30/05/1988 and 31/10/1988, and there is one on Corpus Christi 1985–1988 and on 02/11/1988.
- **Cross-check of the six dates that are moved**: the same series has no rate on any of the six
  Mondays and has one on each of the six legal dates. It also has a rate on 11/11/1985 and none on
  15/11/1985.

### Weekday elections before 1998

Lei 1.266/1950 and Lei 4.737/1965, art. 380 made general election days national holidays. Only
03/10/1966 and 03/10/1996, which have their own decree, are included. Others, such as 03/10/1990 and
03/10/1994, still need their dates and scope checked. The Banco Central series above has no rate on
those two days, so banks were probably closed: the banking calendar of 1990 and 1994 may be wrong
there.
