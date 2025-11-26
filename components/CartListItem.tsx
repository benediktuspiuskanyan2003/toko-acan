
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '@/context/CartContext';
import type { CartItem } from '@/context/CartContext';
import { ThemedText } from './themed-text';
import { Link } from 'expo-router'; // <-- 1. Impor Link

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

interface CartListItemProps {
  item: CartItem;
}

const CartListItem: React.FC<CartListItemProps> = ({ item }) => {
  const { updateItemQuantity } = useCart();

  const increaseQuantity = () => {
    updateItemQuantity(item.product.id, item.quantity + 1);
  };

  const decreaseQuantity = () => {
    updateItemQuantity(item.product.id, item.quantity - 1);
  };

  return (
    <View style={styles.container}>
      {/* 2. Bungkus area produk dengan Link */}
      <Link href={`/product/${item.product.id}`} asChild>
        <TouchableOpacity style={styles.productInfoContainer}>
          <Image source={item.product.image} style={styles.image} />
          <View style={styles.infoTextContainer}>
            <ThemedText style={styles.productName} numberOfLines={1}>{item.product.name}</ThemedText>
            <ThemedText style={styles.productPrice}>{formatRupiah(item.product.price)}</ThemedText>
          </View>
        </TouchableOpacity>
      </Link>

      {/* Area kuantitas tetap terpisah */}
      <View style={styles.quantityContainer}>
        <TouchableOpacity onPress={decreaseQuantity} style={styles.quantityButton}>
          <Feather name="minus" size={18} color="#007AFF" />
        </TouchableOpacity>
        <ThemedText style={styles.quantityText}>{item.quantity}</ThemedText>
        <TouchableOpacity onPress={increaseQuantity} style={styles.quantityButton}>
          <Feather name="plus" size={18} color="#007AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  // Kontainer baru untuk area yang bisa diklik
  productInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Memastikan area ini mengambil ruang yang tersedia
    marginRight: 16, // Memberi jarak ke pengatur kuantitas
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
  },
  infoTextContainer: {
    flex: 1, // Agar nama produk bisa dipotong (ellipsis)
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: '#888',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    padding: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 30, // Memberi lebar minimum agar tampilan stabil
    textAlign: 'center',
    marginHorizontal: 8,
  },
});

export default CartListItem;
