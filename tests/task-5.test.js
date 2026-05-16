import { describe, expect, it } from 'vitest';
import { getRandomHexColor, setBodyBackgroundColor } from '../js/task-5.js';

describe('getRandomHexColor', () => {
  it('returns a hex color', () => {
    expect(getRandomHexColor()).toMatch(/^#[\da-f]{6}$/);
  });
});

describe('setBodyBackgroundColor', () => {
  it('sets the same color on body background and color text', () => {
    const colorElement = { textContent: '-' };
    const documentRef = {
      body: {
        style: {
          backgroundColor: '',
        },
      },
      querySelector(selector) {
        if (selector === '.color') return colorElement;
        throw new Error(`Unexpected selector: ${selector}`);
      },
    };

    setBodyBackgroundColor(documentRef, '#ff0000');

    expect(documentRef.body.style.backgroundColor).toBe('#ff0000');
    expect(colorElement.textContent).toBe('#ff0000');
  });
});
