import { describe, expect, it } from 'vitest';
import { getNameOutputValue } from '../js/task-3.js';

describe('getNameOutputValue', () => {
  it('returns the entered name', () => {
    expect(getNameOutputValue('Mango')).toBe('Mango');
  });

  it('trims whitespace around the entered name', () => {
    expect(getNameOutputValue('  Mango  ')).toBe('Mango');
  });

  it('returns Anonymous for an empty string', () => {
    expect(getNameOutputValue('')).toBe('Anonymous');
  });

  it('returns Anonymous for whitespace', () => {
    expect(getNameOutputValue('   ')).toBe('Anonymous');
  });
});
