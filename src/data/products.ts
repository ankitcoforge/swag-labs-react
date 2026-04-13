// SCRUM-32: Product catalogue reference (IDs 0-5)
// SCRUM-19: All 6 products with name, image, price, description

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  slug: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 0,
    name: 'Sauce Labs Bike Light',
    description:
      "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: 9.99,
    image: '/images/bike-light.jpg',
    slug: 'sauce-labs-bike-light',
  },
  {
    id: 1,
    name: 'Sauce Labs Bolt T-Shirt',
    description:
      'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
    price: 15.99,
    image: '/images/bolt-t-shirt.jpg',
    slug: 'sauce-labs-bolt-t-shirt',
  },
  {
    id: 2,
    name: 'Sauce Labs Onesie',
    description:
      "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two snap action shoulders, and one-stop-shop snap on bottom.",
    price: 7.99,
    image: '/images/onesie.jpg',
    slug: 'sauce-labs-onesie',
  },
  {
    id: 3,
    name: 'Test.allTheThings() T-Shirt (Red)',
    description:
      'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.',
    price: 15.99,
    image: '/images/red-tshirt.jpg',
    slug: 'test-allthethings-t-shirt-red',
  },
  {
    id: 4,
    name: 'Sauce Labs Backpack',
    description:
      'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: 29.99,
    image: '/images/backpack.jpg',
    slug: 'sauce-labs-backpack',
  },
  {
    id: 5,
    name: 'Sauce Labs Fleece Jacket',
    description:
      "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a morning coffee run to a snowport in the Himalayas.",
    price: 49.99,
    image: '/images/fleece-jacket.jpg',
    slug: 'sauce-labs-fleece-jacket',
  },
];

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  switch (sort) {
    case 'az':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'za':
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case 'lohi':
      return sorted.sort((a, b) => a.price - b.price);
    case 'hilo':
      return sorted.sort((a, b) => b.price - a.price);
    default:
      return sorted;
  }
}

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
