/**
 * Doc-test for the README files (plan item P1-4).
 *
 * Every ```ts block of README.md, README.pt-BR.md and docs/banking-calendar.md
 * is (1) typechecked with the TypeScript compiler API, with `diautil` mapped to
 * `src/index.ts`, and (2) executed against the library. Every expression
 * statement whose trailing `// comment` starts with a literal is checked
 * against that literal:
 *
 * - `'text'` / `"text"`     strict string equality (`'abc ...'` = prefix match)
 * - `123`, `true`, `false`, `undefined`
 * - `{ ... }` / `[ ... ]`   deep equality (a `// [` comment may continue on the
 *                           following `//` lines)
 * - `2026-11-23`            the result is a PlainDate whose ISO form is that date
 *
 * Comments that start with anything else are prose and are not checked.
 * The expected values are the ones written in the README; this test only
 * guarantees that the README and the library agree.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInThisContext } from 'node:vm';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import * as diautil from '../src/index.js';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = ['README.md', 'README.pt-BR.md', 'docs/banking-calendar.md'];

interface Block {
  readonly file: string;
  readonly line: number;
  readonly code: string;
}

function extractBlocks(file: string): Block[] {
  const text = readFileSync(resolve(repoRoot, file), 'utf8').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const blocks: Block[] = [];
  let start = -1;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? '';
    if (start < 0 && line.trim() === '```ts') {
      start = index + 1;
    } else if (start >= 0 && line.trim() === '```') {
      blocks.push({ file, line: start + 1, code: lines.slice(start, index).join('\n') });
      start = -1;
    }
  }
  return blocks;
}

const BLOCKS = DOCS.flatMap(extractBlocks);

const COMPILER_OPTIONS: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  types: [],
  lib: ['lib.es2022.d.ts'],
  baseUrl: repoRoot,
  paths: { diautil: ['src/index.ts'] },
  // Examples are fragments: unused locals are fine, but `moduleDetection`
  // must treat every block as its own module so names never collide.
  moduleDetection: ts.ModuleDetectionKind.Force,
};

function typecheck(blocks: readonly Block[]): string[] {
  const files = new Map<string, string>();
  blocks.forEach((block, index) => {
    files.set(resolve(repoRoot, `__readme_${String(index)}.ts`), block.code);
  });
  const host = ts.createCompilerHost(COMPILER_OPTIONS);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  const getSourceFile = host.getSourceFile.bind(host);
  host.readFile = (name): string | undefined => files.get(resolve(name)) ?? readFile(name);
  host.fileExists = (name): boolean => files.has(resolve(name)) || fileExists(name);
  host.getSourceFile = (name, version, onError, create): ts.SourceFile | undefined => {
    const code = files.get(resolve(name));
    return code === undefined
      ? getSourceFile(name, version, onError, create)
      : ts.createSourceFile(name, code, version);
  };
  const program = ts.createProgram([...files.keys()], COMPILER_OPTIONS, host);
  return ts
    .getPreEmitDiagnostics(program)
    .filter(
      (diagnostic) => diagnostic.file === undefined || files.has(resolve(diagnostic.file.fileName)),
    )
    .map((diagnostic) => {
      const where =
        diagnostic.file === undefined
          ? ''
          : ((): string => {
              const index = Number(/__readme_(\d+)/.exec(diagnostic.file.fileName)?.[1]);
              const block = blocks[index];
              const { line } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start ?? 0);
              return `${block?.file ?? '?'}:${String((block?.line ?? 0) + line)} `;
            })();
      return where + ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    });
}

type Expectation =
  | { readonly kind: 'value'; readonly value: unknown }
  | { readonly kind: 'prefix'; readonly value: string }
  | { readonly kind: 'iso'; readonly value: string };

/** Take a balanced `{...}` / `[...]` prefix, ignoring brackets inside quotes. */
function balanced(text: string): string | undefined {
  let depth = 0;
  let quote: string | undefined;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index] ?? '';
    if (quote !== undefined) {
      if (char === quote) quote = undefined;
      continue;
    }
    if (char === "'" || char === '"') quote = char;
    else if (char === '{' || char === '[') depth += 1;
    else if (char === '}' || char === ']') {
      depth -= 1;
      if (depth === 0) return text.slice(0, index + 1);
    }
  }
  return undefined;
}

/** Parse the literal a README comment starts with, or `undefined` for prose. */
function parseExpectation(comment: string): Expectation | undefined {
  const text = comment.trim();
  const quoted = /^(['"])(.*?)\1/.exec(text);
  if (quoted !== null) {
    const body = quoted[2] ?? '';
    return body.endsWith(' ...')
      ? { kind: 'prefix', value: body.slice(0, -4) }
      : { kind: 'value', value: body };
  }
  const iso = /^(\d{4}-\d{2}-\d{2})\b/.exec(text);
  if (iso !== null) {
    return { kind: 'iso', value: iso[1] ?? '' };
  }
  const scalar = /^(-?\d+|true|false|undefined)(?![\w-])/.exec(text);
  if (scalar !== null) {
    const raw = scalar[1] ?? '';
    const value =
      raw === 'true'
        ? true
        : raw === 'false'
          ? false
          : raw === 'undefined'
            ? undefined
            : Number(raw);
    return { kind: 'value', value };
  }
  if (text.startsWith('{') || text.startsWith('[')) {
    const literal = balanced(text);
    if (literal !== undefined) {
      return { kind: 'value', value: runInThisContext(`(${literal})`) as unknown };
    }
  }
  return undefined;
}

interface Check {
  readonly line: number;
  readonly source: string;
  readonly expectation: Expectation;
}

const CHECKABLE = /^(\s*)(?!const |let |var |import |type |export |\/\/)(\S.*?);\s*\/\/\s*(.+)$/;

/** Rewrite checkable statements into `__check(...)` calls. */
function instrument(block: Block): { readonly code: string; readonly checks: Check[] } {
  const lines = block.code.split('\n');
  const checks: Check[] = [];
  const out: string[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? '';
    let match = CHECKABLE.exec(line);
    let comment = match?.[3];
    let expression = match?.[2];
    // `expr;` followed by a `// [ ...` comment block on the next lines.
    if (
      match === null &&
      /^\s*[^/\s].*;\s*$/.test(line) &&
      /^\s*\/\/\s*[[{]/.test(lines[index + 1] ?? '')
    ) {
      const continuation: string[] = [];
      let next = index + 1;
      while (/^\s*\/\//.test(lines[next] ?? '')) {
        continuation.push((lines[next] ?? '').replace(/^\s*\/\/\s?/, ''));
        next += 1;
      }
      const statement = /^(\s*)(?!const |let |var |import )(\S.*?);\s*$/.exec(line);
      if (statement !== null) {
        match = statement;
        expression = statement[2];
        comment = continuation.join(' ');
      }
    }
    const expectation = comment === undefined ? undefined : parseExpectation(comment);
    if (match !== null && expression !== undefined && expectation !== undefined) {
      checks.push({ line: block.line + index, source: expression, expectation });
      out.push(`${match[1] ?? ''}__check(${String(checks.length - 1)}, () => (${expression}));`);
    } else {
      out.push(line);
    }
  }
  return { code: out.join('\n'), checks };
}

function run(block: Block): void {
  const { code, checks } = instrument(block);
  const js = ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const requireStub = (name: string): unknown => {
    if (name !== 'diautil') throw new Error(`README imports unexpected module ${name}`);
    return diautil;
  };
  const check = (index: number, compute: () => unknown): void => {
    const entry = checks[index];
    if (entry === undefined) throw new Error('unknown check');
    const label = `${block.file}:${String(entry.line)} ${entry.source}`;
    const actual = compute();
    const { expectation } = entry;
    if (expectation.kind === 'iso') {
      expect(diautil.toISO(actual as diautil.PlainDate), label).toBe(expectation.value);
    } else if (expectation.kind === 'prefix') {
      expect(String(actual).startsWith(expectation.value), `${label} → ${String(actual)}`).toBe(
        true,
      );
    } else {
      expect(actual, label).toEqual(expectation.value);
    }
  };
  const wrapper = runInThisContext(`(function (require, exports, __check) {
${js}
})`) as (req: typeof requireStub, exp: object, chk: typeof check) => void;
  wrapper(requireStub, {}, check);
}

describe('README doc-test', () => {
  it('finds the TypeScript examples', () => {
    expect(BLOCKS.length).toBeGreaterThan(10);
  });

  it('typechecks every TypeScript example against the library', () => {
    expect(typecheck(BLOCKS)).toEqual([]);
  });

  it.each(BLOCKS.map((block) => [`${block.file}:${String(block.line)}`, block] as const))(
    'runs %s and matches its documented values',
    (_name, block) => {
      run(block);
    },
  );

  it('checks a meaningful number of documented values', () => {
    const total = BLOCKS.reduce((sum, block) => sum + instrument(block).checks.length, 0);
    expect(total).toBeGreaterThan(40);
  });

  it('documents the 2026 national list of Lei 662/1949 (as amended), 6.802/1980 and 14.759/2023', () => {
    // Independent oracle: the nine statutory dates, written by hand.
    expect(diautil.holidays(2026).map((holiday) => diautil.toISO(holiday.date))).toEqual([
      '2026-01-01',
      '2026-04-21',
      '2026-05-01',
      '2026-09-07',
      '2026-10-12',
      '2026-11-02',
      '2026-11-15',
      '2026-11-20',
      '2026-12-25',
    ]);
  });
});

describe('toISO input validation (P1-4)', () => {
  it('rejects invalid and malformed values', () => {
    // Exact acceptance check from the plan (P1-4).
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    expect(() => diautil.toISO({ year: 2026, month: 13, day: 40 } as never)).toThrow(RangeError);
    expect(() => diautil.toISO({} as never)).toThrow();
    expect(() => diautil.toISO({} as never)).toThrow(TypeError);
    expect(() => diautil.toISO(null as never)).toThrow(TypeError);
    expect(() => diautil.toISO({ year: 2026, month: 2, day: 29 })).toThrow(RangeError);
    expect(diautil.toISO({ year: 2024, month: 2, day: 29 })).toBe('2024-02-29');
  });

  it('parses README comment literals', () => {
    expect(parseExpectation("'abc' — note")).toEqual({ kind: 'value', value: 'abc' });
    expect(parseExpectation("'abc ...'")).toEqual({ kind: 'prefix', value: 'abc' });
    expect(parseExpectation('2026-11-23 (rolls)')).toEqual({ kind: 'iso', value: '2026-11-23' });
    expect(parseExpectation('0 (Sunday)')).toEqual({ kind: 'value', value: 0 });
    expect(parseExpectation('true  — x')).toEqual({ kind: 'value', value: true });
    expect(parseExpectation('{ year: 2024, month: 3, day: 31 }')).toEqual({
      kind: 'value',
      value: { year: 2024, month: 3, day: 31 },
    });
    expect(parseExpectation('national + São Paulo')).toBeUndefined();
  });
});
