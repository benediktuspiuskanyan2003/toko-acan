
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from './themed-text';
import { Product } from '@/data/products';
import { Link } from 'expo-router';

interface ProductCardProps {
  product: Product;
}

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} asChild>
      <TouchableOpacity style={styles.container}>
        <Image source={product.image} style={styles.image} contentFit="cover" />
        <View style={styles.infoContainer}>
          <ThemedText style={styles.name} numberOfLines={2}>{product.name}</ThemedText>
          <ThemedText style={styles.price}>{formatRupiah(product.price)}</ThemedText>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: {
    // width: 160, // Dihapus
    // margin: 8, // Dihapus
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
    overflow: 'hidden',
    flex: 1, // Memastikan kartu mengisi ruang kolom
  },
  image: {
    width: '100%',
    height: 140,
  },
  infoContainer: {
    padding: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    minHeight: 36, // Memastikan tinggi konsisten
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
    marginTop: 4,
  },
});
