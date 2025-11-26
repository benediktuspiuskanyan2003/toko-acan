
import { Feather } from '@expo/vector-icons';

export interface Category {
  id: string;
  name: string;
  icon: keyof typeof Feather.glyphMap; // Menggunakan tipe yang aman untuk ikon
}

export const categories: Category[] = [
  { id: '1', name: 'Elektronik', icon: 'cpu' },
  { id: '2', name: 'Pakaian', icon: 'shopping-bag' },
  { id: '3', name: 'Buku', icon: 'book-open' },
  { id: '4', name: 'Rumah Tangga', icon: 'home' },
  { id: '5', name: 'Kesehatan', icon: 'heart' },
  { id: '6', name: 'Olahraga', icon: 'activity' },
  { id: '7', name: 'Mainan', icon: 'gift' },
  { id: '8', name: 'Lainnya', icon: 'layers' },
];
