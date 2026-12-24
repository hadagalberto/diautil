# diautil

Brazilian holidays and business-day calendar for TypeScript/JavaScript. Every rule cites its
legal source. Zero runtime dependencies, ESM + CJS, strict TypeScript.

> Includes the date model, Easter and movable dates, the declarative rule engine, national/state
> and 27-capital municipal holidays, business-day arithmetic, civil and banking calendars,
> settlement helpers and the CLI.

## Installation

diautil is not on npm yet. Once it is published, `npm install diautil` will be enough. Until then,
build it from source and install the packed tarball (Node 20 or later):

```sh
git clone https://github.com/hadagalberto/diautil.git
cd diautil
npm ci
npm run build
npm pack                      # writes diautil-0.1.0.tgz
cd ../your-project
npm install ../diautil/diautil-0.1.0.tgz
```

`npm install github:hadagalberto/diautil` does not work yet, because `dist/` is not committed.
The package ships ESM and CommonJS builds with their own type declarations, and the `diautil`
CLI (`npx diautil --help`).

## Date model

Internally diautil uses plain calendar dates, never timezone-dependent `Date` math:

```ts
type PlainDate = { readonly year: number; readonly month: number; readonly day: number };
```

Supported range: proleptic Gregorian years **1900–2199**. At the API boundary, `Date` objects are
interpreted in **America/Sao_Paulo** by default, and both strict `YYYY-MM-DD` strings and full ISO
datetimes (`YYYY-MM-DDTHH:mm[:ss[.sss]][Z|±HH:mm]`) are accepted. Every options-taking API exposes a
`timeZone` field (IANA name) to choose the zone; it is validated at the boundary. A datetime with an
explicit offset is converted to that zone before its calendar date is taken; an offset-less datetime
is read as wall-clock time in that zone. `fromDate`/`toDate` accept the same zone as a second
argument. Weekdays are computed arithmetically (0 = Sunday).

Date arithmetic (`addDays`, `easterSunday`, `dayOfWeek`, ...) covers 1900–2199. **Holiday data
starts in 1931** (`HOLIDAY_DATA_MIN_YEAR`), the first full year under Decreto nº 19.488/1930.
Earlier holiday lists are not modelled, so `holidays()`, `isHoliday()` and every business-day API
throw `RangeError` for a year before 1931. From 1931 to 1949 the national list follows the
federal norms then in force (Decreto 19.488/1930, Decreto 22.647/1933, Lei 108/1935,
Decreto-Lei 486/1938); Lei 662/1949 applies from its publication on 13/04/1949. That covers the
recurring dates: most one-off national holidays decreed between 1931 and 1948 are not included, and
[`docs/unverified.md`](docs/unverified.md) lists them.

```ts
import { HOLIDAY_DATA_MIN_YEAR, holidays, toISO } from 'diautil';

HOLIDAY_DATA_MIN_YEAR; // 1931
holidays(1940).map((h) => toISO(h.date)).length; // 7
toISO(holidays(1940)[1]!.date); // '1940-04-21'
```

```ts
import { dayOfWeek, fromDate, fromISO, plainDate, toISO } from 'diautil';

const easter = fromISO('2024-03-31');
dayOfWeek(easter); // 0 (Sunday)
toISO(plainDate(2024, 2, 29)); // '2024-02-29'
fromDate(new Date('2024-01-01T02:00:00Z')); // { year: 2023, month: 12, day: 31 }
fromISO('2024-03-31T00:00:00Z', 'UTC'); // { year: 2024, month: 3, day: 31 }
fromISO('2024-03-31T00:00:00Z', 'America/Sao_Paulo'); // { year: 2024, month: 3, day: 30 }
```

## Holidays

```ts
import { holidays, isHoliday, holidayName, nextHoliday, toISO } from 'diautil';

holidays(2026).map((h) => toISO(h.date));
// ['2026-01-01', '2026-04-21', '2026-05-01', '2026-09-07',
//  '2026-10-12', '2026-11-02', '2026-11-15', '2026-11-20', '2026-12-25']

isHoliday('2023-11-20'); // false — not a national holiday in 2023
isHoliday('2024-11-20'); // true  — Lei 14.759/2023
holidayName('2024-11-20'); // 'Dia Nacional de Zumbi e da Consciência Negra'
holidayName('2024-11-20', {}, 'en'); // 'Zumbi and Black Consciousness Day'
nextHoliday('2024-11-20')?.date; // { year: 2024, month: 12, day: 25 }
```

`holidays()` defaults to `national` holidays. Carnaval Monday/Tuesday, Ash Wednesday and Corpus
Christi are **ponto facultativo**, not national holidays; include them explicitly:

```ts
import { holidays, toISO } from 'diautil';

holidays(2026, { include: ['optional'] }).map((h) => toISO(h.date));
// ['2026-02-16', '2026-02-17', '2026-02-18', '2026-06-04']
```

Easter uses the Meeus/Jones/Butcher (Anonymous Gregorian) algorithm. Derived dates: Carnaval
Monday/Tuesday (Easter −48/−47), Ash Wednesday (−46), Good Friday (−2), Corpus Christi (+60).

### State and capital-city calendars

The calendar is the union of the selected scopes. Pass `uf` to add a state's holidays and `city`
to add a capital's municipal holidays; `include` filters by type. With no scope, the calendar stays
national-only. Capital names are matched case- and accent-insensitively.

```ts
import { holidays, isHoliday, holidayName, nextHoliday } from 'diautil';

holidays(2026, { uf: 'SP' }); // national + São Paulo state holidays
holidays(2026, { city: 'São Paulo' }); // national + São Paulo city holidays
holidays(2026, { uf: 'RJ', city: 'Rio de Janeiro' }); // all three scopes
isHoliday('2026-04-23', { uf: 'RJ' }); // São Jorge — true
holidayName('2026-04-23', { uf: 'RJ' }, 'en'); // 'Saint George Day'
nextHoliday('2026-01-25', { city: 'São Paulo' })?.date;
```

Some state laws move the observance. In Santa Catarina, Lei nº 13.408/2005 moves 11/08 and 25/11
to the following Sunday whenever they fall on Monday–Saturday (25/11 was also moved in 1999–2003
under Lei nº 11.213/1999). The returned holiday carries the observed `date` and the legal
`canonicalDate`:

```ts
import { holidayName, isBusinessDay } from 'diautil';

isBusinessDay('2026-08-11', { uf: 'SC' }); // true — Tuesday, holiday moved
holidayName('2026-08-16', { uf: 'SC' }); // 'Dia do Estado de Santa Catarina'
```

`uf` and `city` must agree: a capital belongs to exactly one UF, so
`holidays(2026, { uf: 'RJ', city: 'São Paulo' })` throws a `RangeError` instead of silently mixing
RJ state rules with São Paulo municipal rules. Matching is case- and accent-insensitive.

Only holidays verified against an official source (state legislature/government or prefeitura)
are included, each carrying its law number and source URL in the rule metadata and in code
comments. Anything that could not be verified is recorded in [`docs/unverified.md`](docs/unverified.md)
instead of being guessed.

### Legal sources

| Date  | Holiday                    | Source                                            |
| ----- | -------------------------- | ------------------------------------------------- |
| 01/01 | Confraternização Universal | Lei 662/1949, art. 1º (redação Lei 10.607/2002)   |
| 21/04 | Tiradentes                 | Lei 1.266/1950, art. 3º; Lei 10.607/2002, art. 1º |
| 01/05 | Dia do Trabalho            | Lei 662/1949, art. 1º (redação Lei 10.607/2002)   |
| 07/09 | Independência              | Lei 662/1949, art. 1º (redação Lei 10.607/2002)   |
| 12/10 | Nossa Senhora Aparecida    | Lei 6.802/1980                                    |
| 02/11 | Finados                    | Lei 10.607/2002, art. 1º                          |
| 15/11 | Proclamação da República   | Lei 662/1949, art. 1º (redação Lei 10.607/2002)   |
| 20/11 | Zumbi e Consciência Negra  | Lei 14.759/2023 — national from 2024              |
| 25/12 | Natal                      | Lei 662/1949, art. 1º (redação Lei 10.607/2002)   |

Before Lei 662/1949 (1931–1949) the dates come from Decreto 19.488/1930 (01/01, 01/05, 07/09,
02/11, 15/11, 25/12), Decreto 22.647/1933 (21/04), Lei 108/1935 (adds 03/05, 16/07 and 12/10 in
1936–1938) and Decreto-Lei 486/1938, plus the one-off 18/09/1946 (Decreto-Lei 9.908/1946).

Ponto facultativo dates are set by annual federal decree; they are explicitly marked as _not_
national holidays in the rule metadata.

Every rule carries the official URL used to verify it. A representative sample of the source
table (the complete citation set lives in the rule metadata and in code comments):

| Scope                        | Holiday                             | Official source                                                                                                                                             |
| ---------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| National                     | 01/01, 01/05, 07/09, 15/11, 25/12   | [Lei 662/1949](http://www.planalto.gov.br/ccivil_03/leis/l0662.htm)                                                                                         |
| National                     | 21/04, 02/11                        | [Lei 10.607/2002](https://www.planalto.gov.br/ccivil_03/leis/2002/l10607.htm)                                                                               |
| National                     | 12/10                               | [Lei 6.802/1980](http://www.planalto.gov.br/ccivil_03/leis/l6802.htm)                                                                                       |
| National                     | 20/11 (from 2024)                   | [Lei 14.759/2023](https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm)                                                                      |
| Religious (municipal option) | Good Friday                         | [Lei 9.093/1995, art. 2º](https://www.planalto.gov.br/ccivil_03/leis/l9093.htm)                                                                             |
| Banking / settlement         | national holidays, no BCB reporting | [Resolução CMN 4.880/2020 via FEBRABAN](https://feriadosbancarios.febraban.org.br)                                                                          |
| Banking / settlement         | Good Friday, no clearing            | [B3 holiday calendar](https://www.b3.com.br/pt_br/solucoes/plataformas/puma-trading-system/para-participantes-e-traders/calendario-de-negociacao/feriados/) |
| State (SP)                   | 09/07                               | [Lei 9.497/1997 (Alesp)](https://www.al.sp.gov.br/legislacao/norma/9458)                                                                                    |
| Municipal (São Paulo)        | 25/01, 04/03, 06/04, 20/11          | [Lei 14.485/2007 (Câmara Municipal)](https://plpconsulta.saopaulo.sp.leg.br/Forms/MostrarArquivo?ANO=2007&DOCUMENTO=Atualizado&NUMERO=14485&TIPO=Lei)       |

State and municipal rules use official legislature/government or prefeitura sources only. Rules
whose base law could not be verified were removed and are listed in
[`docs/unverified.md`](docs/unverified.md).

### Same-date holidays

A state or municipal law may restate a national holiday (Finados on 02/11 in Teresina, for
example). The calendar returns **one entry per date**: the highest-precedence type wins
(`national > state > municipal > optional`) and the other law citations are kept in
`alsoDeclaredBy`. Nothing is silently dropped.

```ts
import { holidays } from 'diautil';

const finados = holidays(2026, { city: 'Teresina' }).find(
  (h) => h.date.day === 2 && h.date.month === 11,
);
finados?.type; // 'national'
finados?.alsoDeclaredBy?.[0]?.law; // 'Lei Municipal nº 2.275, de 11 de janeiro de 1994, § 1º ...'
```

### Good Friday (03/04/2026)

```ts
import { holidays, isBusinessDay, isHoliday } from 'diautil';

isHoliday('2026-04-03'); // false — no city, no law makes it national
isHoliday('2026-04-03', { city: 'São Paulo' }); // true  — municipal religious holiday
isBusinessDay('2026-04-03', { calendar: 'bancario' }); // false — no interbank settlement anywhere

holidays(2026, { includeCustomaryNational: true }); // common-sense list: adds 2026-04-03
```

Lei 9.093/1995 art. 2º lets municipalities declare Good Friday a religious holiday, so the legal
calendar needs a city to mark it. Banks and clearing houses do not operate on that date nationwide
(B3/ANBIMA/BCB/FEBRABAN), so the banking calendar marks it unconditionally. The opt-in
`includeCustomaryNational: true` flag adds a clearly-labelled customary (non-legal) national entry
for callers who want the everyday list.

### Election days (opt-in)

Lei 4.737/1965 (Código Eleitoral), art. 380 makes election day a national holiday. Since EC
16/1997 the Constitution fixes the first round on the first Sunday of October and the second round
on the last Sunday of October (arts. 28, 29, II and 77), every even year from 1998. Election days
always fall on Sundays, so they never change a business-day count; they are opt-in with
`include: ['election']`. 2020 uses the dates set by EC 107/2020 (15/11 and 29/11). The second
round has its own id (`election-second-round`) and a note: it only happens where no candidate won
an absolute majority.

```ts
import { holidays, isHoliday, toISO } from 'diautil';

holidays(2026, { include: ['election'] }).map((h) => toISO(h.date)); // ['2026-10-04', '2026-10-25']
holidays(2025, { include: ['election'] }).length; // 0
isHoliday('2026-10-04'); // false — not in the default calendar
isHoliday('2026-10-04', { include: ['national', 'election'] }); // true
```

### Monday observance, 1985–1990

Lei 7.320/1985 moved national holidays that fell from Tuesday to Friday to the Monday of that week.
It excepted 01/01, 07/09, 25/12 and Good Friday; election days (Decreto 91.604/1985) and, from 1986,
01/05 (Lei 7.466/1986) also stayed put. Lei 8.087/1990 revoked it. The library observes Tiradentes
on 20/04/1987, 18/04/1988 and 17/04/1989, and Nossa Senhora Aparecida on 10/10/1988, 09/10/1989 and
08/10/1990. State and municipal holidays of those years keep their legal date.

Three one-off national holidays are also included: 03/10/1966 and 03/10/1996 (weekday elections,
Decretos 59.347/1966 and 2.012/1996) and 13/05/1988 (centenary of the Abolition, Lei 7.658/1988).

```ts
import { holidayName, isHoliday } from 'diautil';

isHoliday('1988-10-12'); // false — observed two days earlier
holidayName('1988-10-10'); // 'Dia de Nossa Senhora Aparecida'
isHoliday('1988-05-13'); // true
```

### One-off transfers

Some laws move a holiday in a single year. The library ships the transfers whose text was read on
an official site: São Paulo state moved 9 July 2020 to 25 May 2020 (Lei 17.264/2020), São Paulo
city brought Corpus Christi and Consciência Negra 2020 forward to 20 and 21 May (Decreto
59.450/2020), Porto Velho moved 2 October 2020 to 5 January 2021 (Decreto 16.943/2020), and EC
107/2020 moved the 2020 elections. In that year the rule's own date is not a holiday; the new date
is, with `law` citing the transfer and `canonicalDate` holding the legal date.

```ts
import { defineHolidayOverride, findHolidays, isHoliday } from 'diautil';

isHoliday('2020-07-09', { uf: 'SP' }); // false
isHoliday('2020-05-25', { uf: 'SP' }); // true
findHolidays('2020-05-25', { uf: 'SP' })[0]!.law; // 'Lei nº 17.264, de 22 de maio de 2020, art. 1º'

// Record a decree of your own: rule id, year of the occurrence, new date, citation.
defineHolidayOverride({
  ruleId: 'curitiba-nossa-senhora-luz',
  year: 2031,
  date: '2031-09-12',
  law: 'Decreto municipal nº 0/2031 (exemplo)',
  source: 'https://example.org/decreto',
});
isHoliday('2031-09-08', { city: 'Curitiba' }); // false
isHoliday('2031-09-12', { city: 'Curitiba' }); // true
```

### Other municipalities

Only the 27 capitals are built in. Register any other municipality with its 7-digit IBGE code
(whose first two digits must match `uf`) and its own rules; `city` then accepts the name or the
code. Rule ids are stamped as `<name-slug>-<id>`. Every rule needs a `law` and an http(s) `source`.
The values below are illustrative: use your municipality's law and official URL.

```ts
import { defineMunicipality, isBusinessDay, isHoliday } from 'diautil';

defineMunicipality({
  ibge: '3599991', // illustrative; 35 = SP
  name: 'Exemplópolis',
  uf: 'SP',
  rules: [
    {
      kind: 'fixed',
      id: 'aniversario',
      namePt: 'Aniversário da cidade',
      nameEn: 'City anniversary',
      law: 'Lei municipal nº 0/2000 (exemplo)',
      source: 'https://example.org/lei',
      month: 8,
      day: 14,
    },
    {
      kind: 'easter',
      id: 'corpus-christi',
      namePt: 'Corpus Christi',
      nameEn: 'Corpus Christi',
      law: 'Lei municipal nº 0/2000 (exemplo)',
      source: 'https://example.org/lei',
      offset: 60,
    },
  ],
});

isHoliday('2026-08-14', { city: 'Exemplópolis' }); // true
isBusinessDay('2026-06-04', { city: '3599991' }); // false — Corpus Christi
isHoliday('2026-08-14'); // false — no leak into other calendars
```

## Rule engine (custom calendars)

Rules are declarative and reusable: `fixed`, `easter` offset, `nthWeekday`, `movedToMonday` and
`transferToNextSunday`, each with optional `since`/`until` year bounds, an optional `parity`
(`'even'`/`'odd'` years) and a mandatory `law` citation.

```ts
import { evaluateRule, toISO } from 'diautil';

const rule = {
  kind: 'nthWeekday' as const,
  id: 'example',
  namePt: 'Segunda-feira de exemplo',
  nameEn: 'Example Monday',
  type: 'state' as const,
  law: 'Lei estadual nº 0 (exemplo)',
  month: 2,
  weekday: 1 as const,
  nth: 1,
};
const holiday = evaluateRule(rule, 2024);
toISO(holiday!.date); // '2024-02-05' — first Monday of February
```

## Business days

A business day is a date that is neither a configured weekend day (Saturday/Sunday by default)
nor a holiday in the selected calendar.

```ts
import {
  addBusinessDays,
  businessDaysBetween,
  isBusinessDay,
  lastBusinessDayOfMonth,
  nextBusinessDay,
  nthBusinessDayOfMonth,
  previousBusinessDay,
  quintoDiaUtilSalario,
  toISO,
} from 'diautil';

isBusinessDay('2026-11-20'); // false — Zumbi, national holiday since 2024
isBusinessDay('2026-11-23'); // true — Monday
addBusinessDays('2026-11-19', 1); // 2026-11-23 (skips the holiday and the weekend)
addBusinessDays('2026-11-21', 0); // 2026-11-23 (rolls forward)
addBusinessDays('2026-11-21', 0, { roll: 'backward' }); // 2026-11-19
businessDaysBetween('2026-11-19', '2026-11-25'); // 2 — open interval (a, b)
businessDaysBetween('2026-11-19', '2026-11-25', { inclusive: true }); // 4
nextBusinessDay('2026-11-19'); // 2026-11-23
previousBusinessDay('2026-11-23'); // 2026-11-19
lastBusinessDayOfMonth(2026, 12); // 2026-12-31
nthBusinessDayOfMonth(2026, 12, 5); // 2026-12-07 — 5th Mon–Fri business day of the month
nthBusinessDayOfMonth(2026, 12, -1); // 2026-12-31
quintoDiaUtilSalario(2026, 12); // 2026-12-05 — legal salary deadline (CLT art. 459, § 1º)
```

`nthBusinessDayOfMonth` always uses the calendar's weekend (Saturday and Sunday by default).
The legal salary deadline is different: per the Ministério do Trabalho's official interpretation
(Instrução Normativa SRT nº 01, de 07/11/1989, item I — reaffirmed by IN/MTP nº 2/2021), Saturday
**counts** and only Sundays and holidays (including municipal ones) are excluded. For that reason
`quintoDiaUtilSalario` ignores a `weekends` option and fixes the weekend to Sunday only;
December 2026 therefore yields `2026-12-05` for the salary deadline but `2026-12-07` for the
ordinary Mon–Fri count. Source:
[gov.br/MTE IN nº 2/2021](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/areas-de-atuacao/documentos-pdf/in-2-de-8-denovembro-de-2021.pdf).

**`businessDaysBetween` counts the OPEN interval `(a, b)` by default — this deliberately differs
from libraries that include one or both endpoints.** Neither endpoint is counted unless it is
supplied with `{ inclusive: true }`, which counts both endpoints `[a, b]`:

```ts
import { businessDaysBetween } from 'diautil';

businessDaysBetween('2026-11-19', '2026-11-23'); // 0  — 20/11 holiday, 21–22 weekend
businessDaysBetween('2026-11-19', '2026-11-23', { inclusive: true }); // 2  — 19 and 23
businessDaysBetween('2026-11-19', '2026-11-19'); // 0
businessDaysBetween('2026-11-19', '2026-11-19', { inclusive: true }); // 1
```

`inclusive` is available on `businessDaysBetween`, `createCalendar(...).businessDaysBetween` and
the CLI's `entre --inclusive`. The result is signed: swapping the endpoints negates it.
`addBusinessDays` accepts negative offsets. Months and years are cached per calendar, so counting
across a century is a cache lookup plus a binary search, not a day-by-day walk.

### Custom calendars

`createCalendar` returns an immutable, cached calendar. Standalone functions accept the same
options as their second/third argument.

```ts
import { createCalendar, isBusinessDay } from 'diautil';

const calendar = createCalendar({
  uf: 'RJ',
  city: 'Rio de Janeiro',
  weekends: [0, 6],
  extraHolidays: [{ date: '2026-11-18', namePt: 'Feriado interno', law: 'Política interna' }],
  removeHolidays: ['2026-11-20'],
});
calendar.isBusinessDay('2026-11-18'); // false — extra holiday
calendar.isBusinessDay('2026-11-20'); // true — national holiday removed
```

### Banking calendar and settlement

```ts
import { boletoDueDateAdjust, settlementD1, settlementD2, isBusinessDay } from 'diautil';

isBusinessDay('2026-02-16', { calendar: 'bancario' }); // false — Carnaval Monday
boletoDueDateAdjust('2026-12-25'); // 2026-12-28 (Lei 7.089/1983, art. 1º)
settlementD1('2026-11-19'); // 2026-11-23 — D+1 interbank business day
settlementD2('2026-11-19'); // 2026-11-24
```

The banking calendar adds Carnaval Monday/Tuesday, Good Friday and Corpus Christi (and, before
2003, Finados) to the national holidays as non-business days for interbank settlement, matching
the ANBIMA and FEBRABAN national bank-holiday lists. Ash Wednesday stays a business day (branches
open at 12h).

```ts
import { isBusinessDay, settlementD1, toISO } from 'diautil';

isBusinessDay('2026-06-04'); // true — Corpus Christi is only ponto facultativo
isBusinessDay('2026-06-04', { calendar: 'bancario' }); // false — ANBIMA/FEBRABAN bank holiday
toISO(settlementD1('2026-06-03')); // '2026-06-05'
```

Sources, deliberate scope and examples are in
[`docs/banking-calendar.md`](docs/banking-calendar.md).

### B3 calendar and the 252-day count

`calendar: 'b3'` is the banking calendar plus the two closures that only the exchange has, as
listed on the [B3 holiday page](https://www.b3.com.br/pt_br/solucoes/plataformas/puma-trading-system/para-participantes-e-traders/calendario-de-negociacao/feriados/):
24/12 and the last business day of the year (31/12, or the Friday before when 31/12 falls on a
weekend). B3 trades on São Paulo city and state holidays, so the `b3` calendar rejects `uf` and
`city`. It starts in 2022 (`B3_CALENDAR_MIN_YEAR`): until 2021 B3 also closed on São Paulo
holidays, which is not modelled.

`businessDays252(from, to)` counts the business days of the banking calendar in `[from, to)`, the
ANBIMA count used for DI/CDI accrual on a 252-day basis.

```ts
import { businessDays252, isBusinessDay } from 'diautil';

isBusinessDay('2026-12-24', { calendar: 'b3' }); // false — no B3 trading session
isBusinessDay('2026-12-24', { calendar: 'bancario' }); // true
isBusinessDay('2023-12-29', { calendar: 'b3' }); // false — last business day of 2023
isBusinessDay('2026-02-18', { calendar: 'b3' }); // true — Ash Wednesday, trading from 13h
businessDays252('2026-01-01', '2027-01-01'); // 249
businessDays252('2026-06-01', '2026-06-08'); // 4 — Corpus Christi (04/06) is excluded
```

## CLI

```sh
diautil feriados 2026 --uf SP --cidade "São Paulo" --json
diautil util 2026-11-20 --uf RJ
diautil soma 2026-11-19 10 --calendario bancario
diautil util 2026-12-31 --calendario b3
diautil entre 2026-01-01 2026-12-31 --uf MG
diautil quinto-dia-util 2026-12
diautil feriados 2026 --customarios --json
diautil --version
```

All commands support `--json` for machine-readable output; `entre` also accepts `--inclusive`,
`--timezone` selects the IANA zone used for full ISO datetimes, and `--customarios` opts into the
customary national Good Friday entry. `quinto-dia-util` prints
both the ordinary Mon–Fri date (`diaUtilSegSex`) and the legal salary date with Saturday counted
(`diaUtilSalario`). Output is pt-BR by default; `--json` is stable and machine-readable.

## Development

```sh
npm ci
npm run check   # typecheck + lint + prettier + build + coverage
```

Coverage threshold: 95% lines. CI runs on Node 20, 22 and 24. The national 2000–2035 expectations
are **not** generated from the library: `tests/national.test.ts` reconstructs them independently
from the statutes (fixed dates with their `since` years) and from Gauss's Easter algorithm, plus a
hand-written ten-year movable-date table cross-checked against the official MGI/Portaria calendar.
See [`docs/REVIEW-FIXES.md`](docs/REVIEW-FIXES.md) for the independent-review fixes.

## License

MIT © Hadagalberto Junior. See [LICENSE](LICENSE).
