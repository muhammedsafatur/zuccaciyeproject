import type { Product } from './products';

const compareTr = (left: string, right: string) => left.localeCompare(right, 'tr-TR');
const searchKey = (value: string) => value.trim().normalize('NFC').toLocaleLowerCase('tr-TR');

export function catalogOptions(products: Product[]) {
  return {
    types: [...new Set(products.map(product => product.type))].sort(compareTr),
    brands: [...new Set(products.map(product => product.brand))].sort(compareTr),
    colors: [...new Set(products.map(product => product.color))].sort(compareTr),
  };
}

export const filterProducts = (
  products: Product[],
  filter: string,
  priceRange: number[],
  productType: string,
  brand: string,
  color: string,
  productName: string,
  sortBy: string
): Product[] => {
  let filteredProducts = products;

  if (filter !== 'Hepsi') {
    filteredProducts = filteredProducts.filter(product => product.stock === filter);
  }

  if (productType !== 'Hepsi') {
    filteredProducts = filteredProducts.filter(product => product.type === productType);
  }

  if (brand !== 'Hepsi') {
    filteredProducts = filteredProducts.filter(product => product.brand === brand);
  }

  if (color !== 'Hepsi') {
    filteredProducts = filteredProducts.filter(product => product.color === color);
  }

  const query = searchKey(productName);
  if (query) filteredProducts = filteredProducts.filter(product => searchKey(product.name).includes(query));

  filteredProducts = filteredProducts.filter(
    product => parseFloat(product.price.replace('₺', '')) >= priceRange[0] &&
               parseFloat(product.price.replace('₺', '')) <= priceRange[1]
  );

  switch (sortBy) {
    case 'alphabetical':
      filteredProducts.sort((a, b) => compareTr(a.name, b.name));
      break;
    case 'alphabetical-desc':
      filteredProducts.sort((a, b) => compareTr(b.name, a.name));
      break;
    case 'price-asc':
      filteredProducts.sort((a, b) => parseFloat(a.price.replace('₺', '')) - parseFloat(b.price.replace('₺', '')));
      break;
    case 'price-desc':
      filteredProducts.sort((a, b) => parseFloat(b.price.replace('₺', '')) - parseFloat(a.price.replace('₺', '')));
      break;
    case 'discount-asc':
      filteredProducts.sort((a, b) => a.discount - b.discount);
      break;
    case 'discount-desc':
      filteredProducts.sort((a, b) => b.discount - a.discount);
      break;
    default:
      break;
  }

  return filteredProducts;
};