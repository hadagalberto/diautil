# Improvements — December 2026

Status of every item of the December 2026 improvement plan. The score before this work was 6/10.

Status values:

- **DONE**: every acceptance criterion of the item is met.
- **PARTIAL**: the item is implemented, but part of it is not done, for the reason given.
- **SKIPPED**: not done, for the reason given.

| Item  | Subject                                                       | Status  | Tests                                                                                            |
| ----- | ------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------ |
| P1-1  | Banking calendar closes on Corpus Christi (ANBIMA/FEBRABAN)   | DONE    | `tests/banking-anbima.test.ts`                                                                   |
| P1-2  | Legal start year (`since`) for every state and municipal rule | PARTIAL | `tests/rule-validity.test.ts`, `tests/state.test.ts`, `tests/review-findings.test.ts`            |
| P1-3  | Santa Catarina 11/08 and 25/11 move to the following Sunday   | DONE    | `tests/state-transfer.test.ts`, `tests/state.test.ts`                                            |
| P1-4  | README examples and `toISO` input validation                  | DONE    | `tests/readme.test.ts`                                                                           |
| P1-5  | National holidays before 1949                                 | DONE    | `tests/national-pre1949.test.ts`, `tests/national.test.ts`                                       |
| P2-6  | CommonJS type declarations                                    | DONE    | `tests/package-exports.test.ts`; CI runs `@arethetypeswrong/cli --pack .` and `publint --strict` |
| P2-7  | Tree-shaking and package size                                 | DONE    | `tests/bundle-size.test.ts`                                                                      |
| P2-8  | Election days                                                 | DONE    | `tests/election.test.ts`                                                                         |
| P2-9  | Municipalities beyond the 27 capitals                         | DONE    | `tests/custom-municipality.test.ts`                                                              |
| P2-10 | B3 calendar and `businessDays252`                             | PARTIAL | `tests/b3-calendar.test.ts`, `tests/cli.test.ts`                                                 |
| P2-11 | One-year legal transfers                                      | DONE    | `tests/one-off-transfers.test.ts`                                                                |
| P3-12 | Package metadata, CI matrix, audit, Dependabot, CLI help      | PARTIAL | `tests/cli.test.ts` ("CLI help generated from the option table"); CI matrix 3 OS × Node 20/22/24 |

## Reasons for PARTIAL

**P1-2.** 97 of the 123 state and municipal rules have a numeric `since` taken from the creating
norm. 26 rules keep `since` undefined because their creating norm could not be read on an official
site. They are listed in [`docs/unverified.md`](unverified.md) ("Start year unverified"), and the
test checks that this list and the code agree. For 8 rules the start year comes from an official
citation of the norm whose text was not read; they are listed in the same file. Two start years
may be too late (`ba-independencia`, `rio-de-janeiro-sao-sebastiao`), also documented there.

**P2-10.** The `b3` calendar starts in 2022. The B3 page lists no equity trading on the São Paulo
holidays 25/01/2021 and 09/07/2021, and no official B3 list for 2020 or earlier was read, so years
before 2022 throw `RangeError` instead of guessing the exchange's closures.

**P3-12.**

- `publishConfig.provenance` was not added, because no publication is planned.
- The dated `## [0.1.0]` CHANGELOG entry was not added, because no release plan exists. The
  "does not publish to npm" sentence now points to the install-from-source instructions.
- `npm audit --audit-level=critical` exits 0. One low advisory remains: esbuild's development
  server on Windows (GHSA-g7r4-m6w7-qqqr). The build does not use that server. npm audit flags
  the fix (esbuild 0.28) as a breaking change, and tsup 8.5 depends on esbuild ^0.27; moving to
  esbuild 0.28 needs tsup 9, a major upgrade that was not done.
- vitest was upgraded to 4.1, not 5, because vitest 5 requires Node 22 and the package supports
  Node 20.

## Deviations from the plan

- **P1-5, 1940 vector.** The plan's six-date list for 1940 omits 21/04 (Tiradentes), which
  Decreto-Lei 486/1938 lists. The test uses seven dates.
- **P1-5, years before 1931.** Holiday data starts in 1931 (Decreto 19.488/1930). Earlier years
  throw `RangeError` in the holiday and business-day APIs; date arithmetic still covers 1900–2199.
- **P1-2, `since` policy.** `since` is the first year whose holiday date falls on or after the
  norm's publication. Rules with an official citation but no text read have a numeric `since` and
  a row in `docs/unverified.md`.
- **P1-2, Cuiabá 08/12.** Lei 4.672 is dated 02/12/2004, but its publication date was not read, so
  08/12/2004 may already have been a holiday. The split rule ends in 2003; the doubt is recorded in
  `docs/unverified.md`.
- **P2-7, size measurement.** Bundle sizes are measured as UTF-8 bytes (`charset: 'utf8'`, the
  Vite default). esbuild's default ASCII output spells each accented character as a multi-byte
  escape and overstates the size.
- **P2-7, minification.** The ESM build is not minified, because esbuild drops `/* @__PURE__ */`
  annotations when it minifies and bundlers then keep the tables. The CommonJS build is
  whitespace-minified. The CLI imports the library by its package name instead of bundling a second
  copy.
- **P2-7, shipped docs.** `docs/unverified.md` is no longer in the npm tarball. It stays in the
  repository, and npm resolves the README's relative links against the `repository` field.
- **P2-9, IBGE codes.** `city` accepts an IBGE code for registered municipalities only. The 27
  built-in capitals are matched by name.
- **P2-11, unread transfers.** Only transfers whose decree text was read on an official site
  ship. Candidates that were not read (Aracaju Lei 5.310/2020, Porto Velho Decreto 17.221/2021, Rio
  de Janeiro 2021) are listed in `docs/unverified.md`.
- **P2-10, B3 scope.** The `b3` calendar starts in 2022 and rejects `uf` and `city`, because B3
  trades on São Paulo city and state holidays from 2022. Arithmetic that crosses into 2021, such as
  `previousBusinessDay('2022-01-03', { calendar: 'b3' })`, throws `RangeError`.
- **P3-12, vitest version.** vitest was upgraded to 4.1 instead of the latest 5.x, which needs
  Node 22.
- **P3-12, CLI parsing.** Besides generating the help, the parser now rejects options that a
  command does not accept (for example `feriados --calendario`), and reads `soma <data> -1` as a
  negative count.

## Edited existing assertions

Each edited assertion carries a comment naming its item.

- `tests/state.test.ts`
  - RO 2026 expected list: `['2026-01-04', '2026-06-18']` → `['2026-01-04']` (P1-2, ADI 3940).
  - SC 2026 expected list: `['2026-08-11', '2026-11-25']` → `['2026-08-16', '2026-11-29']` (P1-3).
  - ES Penha 2019-04-29: `true` → `false`, plus 2020-04-20 `true` (P1-2).
  - RJ Corpus Christi 2025-06-19: `true` → `false`, plus 2026-06-04 `true` (P1-2).
  - MA Corpus Christi 2021-06-03: `true` → `false`, plus 2022-06-16 `true` (P1-2).
- `tests/review-findings.test.ts`: RJ Corpus Christi `since` 2025 → 2026; the 2025 holiday is
  now absent and the 2026 one present; the test title says 2026 (P1-2).
- `tests/sources.test.ts`: municipal rule count 73 → 76 (P1-2, three split rules).
- `tests/national.test.ts`: `nationalRules` length 13 → 24 and national rule count 9 → 20 (P1-5).
- `tests/geo.test.ts`: the default rule set may contain `'election'` rules (P2-8).
