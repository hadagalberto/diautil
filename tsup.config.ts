import { defineConfig } from 'tsup';

// No source maps in the tarball (plan item P2-7): they were ~600 KB of the
// 1.0 MB unpacked size. The law comments live in the TypeScript sources.
export default defineConfig([
  {
    // ESM build: not minified, because esbuild drops the `/* @__PURE__ */`
    // annotations when it minifies, and bundlers need them to tree-shake the
    // state and municipal tables away.
    entry: { index: 'src/index.ts' },
    format: ['esm'],
    dts: true,
    sourcemap: false,
    target: 'node20',
    treeshake: true,
  },
  {
    // CommonJS build: `require()` loads the whole file anyway, so whitespace and
    // comments are dropped to keep the tarball small. Identifiers are kept, so
    // stack traces still show function names.
    entry: { index: 'src/index.ts' },
    format: ['cjs'],
    dts: true,
    sourcemap: false,
    minifyWhitespace: true,
    target: 'node20',
    treeshake: true,
  },
  {
    entry: { cli: 'src/cli.ts' },
    format: ['esm'],
    // The CLI imports the published entry by its package name (a self-reference
    // that Node resolves through `exports`), so the library is not bundled twice.
    external: ['diautil'],
    sourcemap: false,
    target: 'node20',
    banner: { js: '#!/usr/bin/env node' },
  },
]);
