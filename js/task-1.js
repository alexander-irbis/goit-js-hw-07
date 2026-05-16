const getCategoryData = (categoryItems) =>
  [...categoryItems].map((category) => {
    return {
      title: category.querySelector('h2').textContent,
      elements: category.querySelectorAll('ul li').length,
    };
  });

function logCategories(documentRef = document) {
  const categories = documentRef.querySelectorAll('#categories .item');
  const categoryData = getCategoryData(categories);

  console.log(`Number of categories: ${categoryData.length}`);

  categoryData.forEach(({ title, elements }) => {
    console.log(`Category: ${title}`);
    console.log(`Elements: ${elements}`);
  });
}

if (typeof document !== 'undefined') {
  logCategories();
}

export { getCategoryData, logCategories };
