/**
 * Size budgets (plan item P2-7).
 *
 * Bundles single named imports from the built ESM entry with esbuild, the way
 * an application bundler would (minified, UTF-8 output, sizes in bytes), and checks that the state and municipal rule
 * tables are tree-shaken away when they are not needed. The budgets come from
 * the plan, not from the library's current output:
 * - `toISO` ≤ 3 KB minified (≤ 1.5 KB gzip), with no "Lei Municipal" string;
 * - `easterSunday` ≤ 4 KB minified;
 * - `isBusinessDay` ≤ 60 KB minified (it can reach every state and city table);
 * - `npm pack` unpacked size ≤ 400 KB.
 * The library is built by tests/global-setup.ts.
 */
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import { describe, expect, it } from 'vitest';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const KB = 1024;

async function bundle(names: string): Promise<string> {
  const result = await build({
    stdin: {
      contents: `export { ${names} } from ${JSON.stringify(resolve(repoRoot, 'dist/index.js'))};`,
      resolveDir: repoRoot,
      loader: 'js',
    },
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'browser',
    // Emit UTF-8 (as Vite does) so the budget counts real bytes; esbuild's default
    // ASCII output spells every accented character as a 4-byte \xNN escape.
    charset: 'utf8',
    write: false,
    logLevel: 'silent',
  });
  const [output] = result.outputFiles;
  if (output === undefined) {
    throw new Error('esbuild produced no output');
  }
  return output.text;
}

const bytes = (code: string): number => Buffer.byteLength(code, 'utf8');

describe('bundle size budgets', () => {
  it('keeps toISO small and free of holiday tables', async () => {
    const code = await bundle('toISO');
    expect(bytes(code)).toBeLessThanOrEqual(3 * KB);
    expect(gzipSync(code).length).toBeLessThanOrEqual(1.5 * KB);
    expect(code).not.toContain('Lei Municipal');
    expect(code).not.toContain('Constitui');
  });

  it('keeps easterSunday within 4 KB', async () => {
    const code = await bundle('easterSunday');
    expect(bytes(code)).toBeLessThanOrEqual(4 * KB);
    expect(code).not.toContain('Lei Municipal');
  });

  it('keeps isBusinessDay within 60 KB', async () => {
    const code = await bundle('isBusinessDay');
    expect(bytes(code)).toBeLessThanOrEqual(60 * KB);
  });
});

describe('package size', () => {
  it('packs to at most 400 KB unpacked, without source maps', () => {
    const output = execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
      cwd: repoRoot,
      encoding: 'utf8',
      shell: process.platform === 'win32',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 16 * KB * KB,
    });
    const [info] = JSON.parse(output) as {
      unpackedSize: number;
      files: { path: string }[];
    }[];
    expect(info).toBeDefined();
    expect(info?.unpackedSize).toBeLessThanOrEqual(400 * KB);
    expect(info?.files.some((file) => file.path.endsWith('.map'))).toBe(false);
  });
});
