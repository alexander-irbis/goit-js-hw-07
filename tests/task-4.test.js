import { describe, expect, it } from 'vitest';
import { getLoginFormData, hasEmptyLoginFormFields } from '../js/task-4.js';

describe('getLoginFormData', () => {
  it('returns trimmed form values by input names', () => {
    const elements = {
      email: { value: '  mango@mail.com  ' },
      password: { value: '  secret  ' },
    };

    expect(getLoginFormData(elements)).toEqual({
      email: 'mango@mail.com',
      password: 'secret',
    });
  });
});

describe('hasEmptyLoginFormFields', () => {
  it('returns false when all fields are filled', () => {
    expect(
      hasEmptyLoginFormFields({
        email: 'mango@mail.com',
        password: 'secret',
      }),
    ).toBe(false);
  });

  it('returns true when email is empty', () => {
    expect(
      hasEmptyLoginFormFields({
        email: '',
        password: 'secret',
      }),
    ).toBe(true);
  });

  it('returns true when password is empty', () => {
    expect(
      hasEmptyLoginFormFields({
        email: 'mango@mail.com',
        password: '',
      }),
    ).toBe(true);
  });
});
