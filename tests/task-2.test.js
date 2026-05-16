import { describe, expect, it } from 'vitest';
import { createGalleryMarkup, images } from '../js/task-2.js';

describe('createGalleryMarkup', () => {
  it('creates three gallery items from images', () => {
    const markup = createGalleryMarkup(images);

    expect(markup.match(/class="gallery-item"/g)).toHaveLength(3);
    expect(markup.match(/class="gallery-image"/g)).toHaveLength(3);
  });

  it('uses image url and alt attributes', () => {
    const markup = createGalleryMarkup([
      {
        url: 'https://example.com/image.jpg',
        alt: 'Example image',
      },
    ]);

    expect(markup).toContain('src="https://example.com/image.jpg"');
    expect(markup).toContain('alt="Example image"');
  });
});
