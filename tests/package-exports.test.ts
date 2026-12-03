/**
 * Packaging checks (plan item P2-6): the tarball works for CommonJS and ESM
 * consumers, and CommonJS consumers get CommonJS type declarations.
 *
 * Oracle for the 2026 list: Lei 662/1949, art. 1º (redação Lei 10.607/2002),
 * Lei 6.802/1980 and Lei 14.759/2023 give nine national holidays in 2026:
 * 01/01, 21/04, 01/05, 07/09, 12/10, 02/11, 15/11, 20/11 and 25/12.
 *
 * The test runs `npm pack`, installs the tarball into a temporary project and
 * uses it from there, so it checks what users actually download. The library
 * itself is built by tests/global-setup.ts.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NATIONAL_2026 = [
  '2026-01-01',
  '2026-04-21',
  '2026-05-01',
  '2026-09-07',
  '2026-10-12',
  '2026-11-02',
  '2026-11-15',
  '2026-11-20',
  '2026-12-25',
];

let workDir = '';
let projectDir = '';

/** Run npm. On Windows npm is a .cmd shim, which Node only spawns through a shell. */
function npm(args: readonly string[], cwd: string): string {
  return execFileSync('npm', args, {
    cwd,
    encoding: 'utf8',
    shell: process.platform === 'win32',
    stdio: ['ignore', 'pipe', 'pipe'],
    maxBuffer: 16 * 1024 * 1024,
  });
}

function node(args: readonly string[], cwd: string): string {
  return execFileSync(process.execPath, args, { cwd, encoding: 'utf8' });
}

beforeAll(() => {
  workDir = mkdtempSync(join(tmpdir(), 'diautil-pack-'));
  npm(['pack', '--pack-destination', workDir, '--silent'], repoRoot);
  const tarball = readdirSync(workDir).find((file) => file.endsWith('.tgz'));
  if (tarball === undefined) {
    throw new Error('npm pack produced no tarball');
  }
  projectDir = join(workDir, 'consumer');
  mkdirSync(projectDir);
  writeFileSync(join(projectDir, 'package.json'), '{"name":"consumer","private":true}\n');
  npm(
    [
      'install',
      join(workDir, tarball),
      '--no-audit',
      '--no-fund',
      '--ignore-scripts',
      '--no-package-lock',
      '--offline',
    ],
    projectDir,
  );
}, 180_000);

afterAll(() => {
  if (workDir !== '') {
    rmSync(workDir, { recursive: true, force: true });
  }
});

describe('installed tarball', () => {
  it('works through require() (CommonJS)', () => {
    const output = node(
      [
        '-e',
        "const d = require('diautil'); console.log(JSON.stringify(d.holidays(2026).map((h) => d.toISO(h.date))));",
      ],
      projectDir,
    );
    const dates = JSON.parse(output) as string[];
    expect(dates).toHaveLength(9);
    expect(dates).toEqual(NATIONAL_2026);
  });

  it('works through import (ESM)', () => {
    const output = node(
      [
        '--input-type=module',
        '-e',
        "import { holidays, toISO } from 'diautil'; console.log(JSON.stringify(holidays(2026).map((h) => toISO(h.date))));",
      ],
      projectDir,
    );
    expect(JSON.parse(output)).toEqual(NATIONAL_2026);
  });

  it('exposes ./package.json', () => {
    const output = node(['-e', "console.log(require('diautil/package.json').name)"], projectDir);
    expect(output.trim()).toBe('diautil');
  });

  it('typechecks a .cts consumer under module node16', () => {
    writeFileSync(
      join(projectDir, 'consumer.cts'),
      [
        "import { holidays, toISO, type Holiday } from 'diautil';",
        'const list: Holiday[] = holidays(2026);',
        'const first: string = toISO(list[0]!.date);',
        'export = first;',
        '',
      ].join('\n'),
    );
    writeFileSync(
      join(projectDir, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: {
          module: 'node16',
          moduleResolution: 'node16',
          target: 'ES2022',
          strict: true,
          noEmit: true,
          types: [],
        },
        files: ['consumer.cts'],
      }),
    );
    const tsc = join(repoRoot, 'node_modules', 'typescript', 'bin', 'tsc');
    // Throws (failing the test) with the compiler output when the types do not resolve.
    expect(() => node([tsc, '-p', join(projectDir, 'tsconfig.json')], projectDir)).not.toThrow();
  });
});
