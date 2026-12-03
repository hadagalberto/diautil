/**
 * Build the package once before the test suite runs.
 *
 * Uses the tsup API with the entries of tsup.config.ts instead of deriving
 * npm's location from `process.execPath` — that path differs across Node
 * installers (notably on GitHub Actions ubuntu runners). The CLI tests spawn
 * `dist/cli.js`; the package-exports and bundle-size tests pack and bundle the
 * library entry, so both entries are rebuilt here.
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'tsup';
import configs from '../tsup.config.js';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function setup(): Promise<void> {
  const list = Array.isArray(configs) ? configs : [configs];
  for (const config of list) {
    if (typeof config === 'function') {
      throw new TypeError('tsup.config.ts must export plain option objects');
    }
    const entry = Object.fromEntries(
      Object.entries(config.entry as Record<string, string>).map(([name, file]) => [
        name,
        resolve(repoRoot, file),
      ]),
    );
    await build({
      ...config,
      // Do not let tsup load the config file again; the options are passed here.
      config: false,
      entry,
      outDir: resolve(repoRoot, 'dist'),
      silent: true,
    });
  }
}
