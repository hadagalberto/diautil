/**
 * Option table of the `diautil` CLI. The parser accepts, for each command, only
 * the options listed here, and the help text is generated from the same table,
 * so every accepted option is documented (plan item P3-12).
 */

export interface CliOption {
  /** Placeholder for the option's value; absent for boolean switches. */
  readonly value?: string;
  readonly help: string;
}

export const CLI_OPTIONS = {
  '--uf': { value: 'UF', help: 'sigla da unidade federativa (ex.: SP, RJ, MG)' },
  '--cidade': { value: 'NOME', help: 'capital cujos feriados municipais entram no calendário' },
  '--calendario': {
    value: 'civil|bancario|b3',
    help: 'calendário: civil (padrão), bancario ou b3 (sem --uf/--cidade)',
  },
  '--inclusive': { help: 'conta as duas datas em "entre"' },
  '--customarios': { help: 'inclui a Sexta-feira da Paixão como feriado nacional costumeiro' },
  '--timezone': {
    value: 'ZONA',
    help: 'fuso IANA para datas ISO com hora/offset (padrão: America/Sao_Paulo)',
  },
  '--json': { help: 'saída legível por máquina' },
} as const satisfies Readonly<Record<string, CliOption>>;

export type CliOptionName = keyof typeof CLI_OPTIONS;

export interface CliCommand {
  /** Positional arguments, as shown in the usage line. */
  readonly args: string;
  /** Options this command accepts, in usage order. */
  readonly options: readonly CliOptionName[];
}

const SCOPE: readonly CliOptionName[] = ['--uf', '--cidade', '--customarios'];

export const CLI_COMMANDS = {
  feriados: { args: '<ano>', options: [...SCOPE, '--timezone', '--json'] },
  util: { args: '<data>', options: [...SCOPE, '--calendario', '--timezone', '--json'] },
  soma: { args: '<data> <n>', options: [...SCOPE, '--calendario', '--timezone', '--json'] },
  entre: {
    args: '<inicio> <fim>',
    options: [...SCOPE, '--calendario', '--inclusive', '--timezone', '--json'],
  },
  'quinto-dia-util': {
    args: '<YYYY-MM>',
    options: [...SCOPE, '--calendario', '--timezone', '--json'],
  },
} as const satisfies Readonly<Record<string, CliCommand>>;

export type CliCommandName = keyof typeof CLI_COMMANDS;

/** True when `name` is one of the CLI commands. */
export function isCliCommand(name: string): name is CliCommandName {
  return Object.hasOwn(CLI_COMMANDS, name);
}

/** True when the option takes a value (`--uf SP`) rather than being a switch. */
export function optionTakesValue(name: string): boolean {
  return Object.hasOwn(CLI_OPTIONS, name) && 'value' in CLI_OPTIONS[name as CliOptionName];
}

function usageOption(name: CliOptionName): string {
  const option: CliOption = CLI_OPTIONS[name];
  return option.value === undefined ? `[${name}]` : `[${name} ${option.value}]`;
}

/** Help text generated from {@link CLI_COMMANDS} and {@link CLI_OPTIONS}. */
export function buildHelp(version: string): string {
  const usage = Object.entries(CLI_COMMANDS).map(
    ([name, command]: [string, CliCommand]) =>
      `  diautil ${name} ${command.args} ${command.options.map(usageOption).join(' ')}`,
  );
  const entries = Object.entries(CLI_OPTIONS).map(([name, option]: [string, CliOption]) => {
    const label = option.value === undefined ? name : `${name} ${option.value}`;
    return `  ${label.padEnd(30)} ${option.help}`;
  });
  return [
    `diautil ${version} — feriados e calendário brasileiro`,
    '',
    'Uso:',
    ...usage,
    '  diautil --version',
    '',
    'Opções:',
    ...entries,
    `  ${'-h, --help'.padEnd(30)} mostra esta ajuda`,
    '',
  ].join('\n');
}
