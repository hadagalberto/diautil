/** Values that TypeScript rejects but JavaScript callers can still pass. */
import { afterEach, describe, expect, it } from 'vitest';
import {
  addBusinessDays,
  defineMunicipality,
  holidays,
  isBusinessDay,
  isHoliday,
  nthWeekdayOfMonth,
  resetDefinitions,
  toISO,
  type HolidayType,
  type MunicipalRuleInput,
  type Weekday,
} from '../src/index.js';

afterEach(() => {
  resetDefinitions();
});

const ruleOn = (month: number, day: number): MunicipalRuleInput => ({
  kind: 'fixed',
  id: 'festa',
  namePt: 'Festa de teste',
  nameEn: 'Test feast',
  law: 'Lei de teste',
  source: 'https://example.invalid/lei',
  month,
  day,
});

describe('unknown option values', () => {
  it('rejects an unknown holiday type instead of dropping every holiday', () => {
    const include = ['nacional'] as unknown as HolidayType[];
    expect(() => holidays(2026, { include })).toThrow(/unknown holiday type: nacional/);
    expect(() => isBusinessDay('2026-12-25', { include })).toThrow(RangeError);
  });

  it('rejects an unknown roll instead of rolling backward', () => {
    const roll = 'fwd' as unknown as 'forward';
    expect(() => addBusinessDays('2026-12-25', 0, { roll })).toThrow(/unknown roll: fwd/);
  });

  it('rejects a weekday outside 0–6 in nthWeekdayOfMonth', () => {
    expect(() => nthWeekdayOfMonth(2026, 3, 9 as unknown as Weekday, 1)).toThrow(RangeError);
  });
});

describe('municipal rules on dates that do not exist every year', () => {
  it('skips 29/02 in common years instead of failing the whole year', () => {
    defineMunicipality({ ibge: '3599998', name: 'Bissexta', uf: 'SP', rules: [ruleOn(2, 29)] });
    expect(isHoliday('2028-02-29', { city: 'Bissexta' })).toBe(true);
    const list = holidays(2027, { city: 'Bissexta' }).map((holiday) => toISO(holiday.date));
    expect(list).toContain('2027-12-25');
    expect(list.some((date) => date.startsWith('2027-02'))).toBe(false);
  });

  it('rejects an impossible date when the municipality is defined', () => {
    expect(() =>
      defineMunicipality({ ibge: '3599997', name: 'Impossível', uf: 'SP', rules: [ruleOn(2, 30)] }),
    ).toThrow(RangeError);
  });
});
