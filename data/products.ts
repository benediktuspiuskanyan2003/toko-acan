
export interface Product {
  id: string;
  name: string;
  price: number;
  image: any; // Menggunakan 'any' untuk mengakomodasi require()
  categoryId: string;
  isFeatured?: boolean;
}

export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Keyboard Mekanikal Gaming',
    price: 750000,
    image: require('@/assets/images/fototokoacan.jpg'), // Placeholder image
    categoryId: '1', // Elektronik
    isFeatured: true,
  },
  {
    id: 'prod-002',
    name: 'Kaos Polos Katun Premium',
    price: 120000,
    image: require('@/assets/images/fototokoacan2.jpg'), // Placeholder image
    categoryId: '2', // Pakaian
    isFeatured: true,
  },
  {
    id: 'prod-003',
    name: 'Buku Self-Improvement Best-Seller',
    price: 95000,
    image: require('@/assets/images/fototokoacan.jpg'), // Placeholder image
    categoryId: '3', // Buku
    isFeatured: true,
  },
  {
    id: 'prod-004',
    name: 'Blender Serbaguna 2-in-1',
    price: 450000,
    image: require('@/assets/images/fototokoacan2.jpg'), // Placeholder image
    categoryId: '4', // Rumah Tangga
    isFeatured: true,
  },
  {
    id: 'prod-005',
    name: 'Sepatu Lari Ultralight',
    price: 890000,
    image: require('@/assets/images/fototokoacan.jpg'), // Placeholder image
    categoryId: '6', // Olahraga
    isFeatured: true,
  },
  {
    id: 'prod-006',
    name: 'Mouse Wireless Ergonomis',
    price: 250000,
    image: require('@/assets/images/fototokoacan2.jpg'), // Placeholder image
    categoryId: '1', // Elektronik
  },
];
