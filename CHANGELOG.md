# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The package is not published to npm yet;
the README explains how to install it from source.

## [Unreleased] — December 2026 improvements

See [`docs/IMPROVEMENTS-2026-12.md`](docs/IMPROVEMENTS-2026-12.md) for the item-by-item status.

### Added

- National holidays from 1931 (Decreto 19.488/1930 and later federal norms); `HOLIDAY_DATA_MIN_YEAR`
  is 1931, and the holiday and business-day APIs throw `RangeError` for earlier years.
- Election days as opt-in holidays of type `'election'` (Lei 4.737/1965, art. 380), from 1998,
  with the 2020 dates moved by EC 107/2020.
- One-year legal transfers: built-in 2020 overrides (SP Lei 17.264/2020, São Paulo city Decreto
  59.450/2020, Porto Velho Decreto 16.943/2020) and `defineHolidayOverride`.
- `defineMunicipality` registers municipalities beyond the 27 capitals by name and IBGE code.
- `calendar: 'b3'`: the banking calendar plus 24/12 and the last business day of the year, from
  2022, as listed on the B3 holiday page. `businessDays252(from, to)` counts banking business days
  in `[from, to)`. The CLI accepts `--calendario b3`.
- `transferToNextSunday` rule kind, `canonicalDate` on moved holidays, and `parity` in rule
  metadata.
- Installation from source in both READMEs.

### Fixed

- National holidays of 1987–1990 are observed on Mondays where Lei 7.320/1985 required it (for
  example 12/10/1988 on 10/10/1988), and the one-off national holidays 03/10/1966, 13/05/1988 and
  03/10/1996 are included.
- `boletoDueDateAdjust`, `settlementDate`, `settlementD1` and `settlementD2` honour
  `includeCustomaryNational`.
- `createCalendar` no longer returns the names and citations of an earlier calendar whose
  `extraHolidays` had the same dates.
- An unknown `include` type, an unknown `roll` and a weekday outside 0–6 throw `RangeError`. An
  unknown `include` used to turn every holiday into a business day.
- `defineHolidayOverride` replaces a built-in transfer of the same rule and year instead of adding a
  second date.
- A municipal rule on 29/02 is skipped in common years instead of making the whole year throw;
  `defineMunicipality` rejects impossible dates.
- The business-day calendar honours `includeCustomaryNational`: with it, Good Friday is a
  non-business day of the civil calendar too, and the CLI `--customarios` flag now affects `util`,
  `soma`, `entre` and `quinto-dia-util` instead of being silently ignored.
- The banking calendar closes on Corpus Christi and, before 2003, on Finados, as the ANBIMA and
  FEBRABAN lists do.
- Santa Catarina 11/08 and 25/11 move to the following Sunday (Lei 13.408/2005).
- Every state and municipal rule has the start year of its law (`since`), or is listed in
  `docs/unverified.md`. Corrected start years include ES Penha 2020, RJ Corpus Christi 2026, MA
  Corpus Christi 2022; Rondônia's evangélico day ends in 2019 (ADI 3940).
- README examples used `toISO` on holidays; every README code block is now typechecked and run by
  the tests, and `toISO` rejects invalid input.
- CommonJS consumers get `.d.cts` declarations (`exports` has per-condition types).
- The CLI help lists every option each command accepts, from the parser's own table; unknown
  options are rejected, and a negative day count works in `soma`.

### Changed

- Tree-shaking: importing `toISO` or `easterSunday` no longer bundles the holiday tables. The ESM
  build is not minified so that bundlers keep the `/* @__PURE__ */` annotations; the tarball has no
  source maps, and `docs/unverified.md` is no longer shipped (it stays in the repository).
- `package.json` has `repository`, `homepage` and `bugs`.
- CI runs on ubuntu, windows and macos with Node 20, 22 and 24, checks the package with
  `@arethetypeswrong/cli` and `publint`, and audits runtime dependencies. Dependabot is enabled.
- Development dependency vitest upgraded to 4.1 (fixes the critical tinypool and cross-spawn
  advisories).

## [Unreleased] — Milestone 6

### Fixed

- Reject incompatible `uf`/`city` scopes (e.g. RJ with São Paulo) with `RangeError` instead of
  silently mixing calendars; matching remains accent/case/whitespace insensitive.
- Added the missing `timeZone` option to `HolidayOptions` and propagated it through the holiday,
  business-day, settlement and CLI APIs. Unknown IANA zones now fail at the boundary.
- `fromISO` accepts full ISO datetimes: offset-less values use the configured zone's wall-clock
  date, offset-bearing values are converted to that zone.
- Replaced the circular `dist`-generated 2000–2035 fixture with an independent oracle (statutory
  fixed dates + Gauss Easter + a hand-written, officially cross-checked ten-year table).
- Clarified the open-interval semantics of `businessDaysBetween` and its `inclusive` option in both
  READMEs.

### Verified

- RJ Corpus Christi state holiday (Lei nº 11.002/2025) confirmed on the official Alerj text; the
  rule, its `since: 2025` boundary and its ADI 7898 note remain unchanged.

See [`docs/REVIEW-FIXES.md`](docs/REVIEW-FIXES.md) for the full regression-test report.

## [Unreleased] — Milestone 4

### Added

- `diautil` CLI: `feriados`, `util`, `soma`, `entre`, `quinto-dia-util`, `--json`, `--inclusive`,
  pt-BR text output and the new `--customarios` flag. Tests spawn the built binary.
- `README.pt-BR.md` with a full table of legal sources, plus an expanded source table in `README.md`.
- `CONTRIBUTING.md` with the verification policy for new holiday rules.
- `includeCustomaryNational: true` option: adds a labelled, non-legal national Good Friday entry
  for callers who want the common-sense holiday list.
- Good Friday is a non-business day in the `bancario` calendar in every city (B3/ANBIMA/BCB/FEBRABAN).
- Date deduplication with `Holiday.alsoDeclaredBy`: one entry per date, precedence
  `national > state > municipal > optional`, all legal citations preserved.

### Changed

- Source audit: weak URLs (news/event pages, one-off COVID date-anticipation laws, wrong-law
  slugs, one-off TRE portarias) replaced with official base-law texts for AL, AC, CE, MA, MT, PA,
  RN, Teresina, São Paulo, Porto Velho and Porto Alegre. Incorrect Acre sanction dates were
  corrected against the assembled law texts.
- Documentation explains why `isHoliday('2026-04-03')` is false without a city while
  `isBusinessDay('2026-04-03', { calendar: 'bancario' })` is false.

### Removed

- Municipal rules without a verifiable official law text (Rio Branco 28/12, Macapá 08/12,
  Campo Grande 13/06, all three Belém rules, Goiânia 24/05, all three Boa Vista rules). They are
  now recorded in `docs/unverified.md`. Verified subnational rules: 47 state + 73 municipal.

## [0.1.0] — Milestones 1–3

### Added

- Plain-date model (1900–2199) with `Date`/ISO boundary conversion in America/Sao_Paulo.
- Gregorian Easter and movable dates, declarative rule engine with year validity.
- Legal national holidays, including Lei 14.759/2023 from 2024.
- Verified state and capital-city holiday calendars.
- Business-day arithmetic, configurable weekends, custom calendars, banking calendar and
  settlement helpers (`boletoDueDateAdjust`, D+1/D+2).
- Vitest suite with fast-check properties, checked-in 2000–2035 expected table and CI for
  Node 20/22/24.
