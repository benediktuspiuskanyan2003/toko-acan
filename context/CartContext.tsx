
import React, { createContext, useState, useContext, PropsWithChildren, useMemo } from 'react';
import { Product } from '@/data/products';

// Interface untuk item di dalam keranjang
export interface CartItem {
  product: Product;
  quantity: number;
}

// Interface untuk nilai dari context
interface ICartContext {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateItemQuantity: (productId: string, newQuantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

// Membuat Context
const CartContext = createContext<ICartContext | null>(null);

// Membuat komponen Provider
export function CartProvider({ children }: PropsWithChildren<{}>) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Fungsi untuk menambah item
  const addItem = (product: Product, quantity: number = 1) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      if (existingItem) {
        // Jika sudah ada, update kuantitasnya
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      // Jika belum ada, tambahkan sebagai item baru
      return [...prevItems, { product, quantity }];
    });
    console.log(`Menambahkan ${product.name} ke keranjang.`);
  };

  // Fungsi untuk menghapus item
  const removeItem = (productId: string) => {
    setItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };
  
  // Fungsi untuk update kuantitas
  const updateItemQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      // Jika kuantitas 0 atau kurang, hapus item
      removeItem(productId);
    } else {
      setItems(prevItems =>
        prevItems.map(item =>
          item.product.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Fungsi untuk membersihkan keranjang
  const clearCart = () => {
    setItems([]);
  };

  // Menghitung total item dan total harga menggunakan useMemo untuk optimasi
  const totalItems = useMemo(() => 
    items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(() =>
    items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const value = {
    items,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook untuk mempermudah penggunaan context
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart harus digunakan di dalam CartProvider');
  }
  return context;
};
