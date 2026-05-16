import { describe, expect, it } from 'vitest';
import { getCategoryData } from '../js/task-1.js';

function createCategory(title, elementCount) {
  return {
    querySelector(selector) {
      if (selector === 'h2') return { textContent: title };
      throw new Error(`Unexpected selector: ${selector}`);
    },
    querySelectorAll(selector) {
      if (selector === 'ul li') return Array.from({ length: elementCount });
      throw new Error(`Unexpected selector: ${selector}`);
    },
  };
}

describe('getCategoryData', () => {
  it('returns category titles and nested item counts', () => {
    const categories = [
      createCategory('Animals', 4),
      createCategory('Products', 3),
      createCategory('Technologies', 5),
    ];

    expect(getCategoryData(categories)).toEqual([
      { title: 'Animals', elements: 4 },
      { title: 'Products', elements: 3 },
      { title: 'Technologies', elements: 5 },
    ]);
  });
});
