const images = [
  {
    url: 'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260',
    alt: 'White and Black Long Fur Cat',
  },
  {
    url: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260',
    alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
  },
  {
    url: 'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260',
    alt: 'Group of Horses Running',
  },
];

const createGalleryMarkup = (galleryItems) =>
  galleryItems
    .map(({ url, alt }) => {
      return `
        <li class="gallery-item">
          <img class="gallery-image" src="${url}" alt="${alt}" />
        </li>
      `;
    })
    .join('');

function renderGallery(documentRef = document) {
  const gallery = documentRef.querySelector('.gallery');
  gallery.insertAdjacentHTML('beforeend', createGalleryMarkup(images));
}

if (typeof document !== 'undefined') {
  renderGallery();
}

export { createGalleryMarkup, images, renderGallery };
