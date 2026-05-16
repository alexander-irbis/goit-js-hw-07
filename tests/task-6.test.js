import { describe, expect, it } from 'vitest';
import { createBoxElements, isValidAmount } from '../js/task-6.js';

function createDocumentRef() {
  return {
    createElement(tagName) {
      return {
        tagName,
        style: {
          width: '',
          height: '',
          backgroundColor: '',
        },
      };
    },
  };
}

describe('isValidAmount', () => {
  it('returns true for values from 1 to 100', () => {
    expect(isValidAmount(1)).toBe(true);
    expect(isValidAmount(100)).toBe(true);
  });

  it('returns false for values outside 1 to 100', () => {
    expect(isValidAmount(0)).toBe(false);
    expect(isValidAmount(101)).toBe(false);
  });
});

describe('createBoxElements', () => {
  it('creates the requested number of boxes', () => {
    expect(createBoxElements(3, createDocumentRef())).toHaveLength(3);
  });

  it('sets dimensions starting from 30px with 10px step', () => {
    const boxes = createBoxElements(3, createDocumentRef());

    expect(boxes[0].style.width).toBe('30px');
    expect(boxes[0].style.height).toBe('30px');
    expect(boxes[1].style.width).toBe('40px');
    expect(boxes[1].style.height).toBe('40px');
    expect(boxes[2].style.width).toBe('50px');
    expect(boxes[2].style.height).toBe('50px');
  });

  it('sets random background colors', () => {
    const boxes = createBoxElements(3, createDocumentRef());

    boxes.forEach((box) => {
      expect(box.style.backgroundColor).toMatch(/^#[\da-f]{6}$/);
    });
  });
});
