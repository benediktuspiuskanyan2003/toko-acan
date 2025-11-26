
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { products } from '@/data/products';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, useWindowDimensions, ScrollView, Text } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useCart } from '@/context/CartContext';

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = products.find(p => p.id === id);

  // Dapatkan addItem dan totalItems dari context
  const { addItem, totalItems } = useCart();
  const [wasAdded, setWasAdded] = useState(false);

  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  if (!product) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: 'Produk Tidak Ditemukan' }} />
        <ThemedText>Maaf, produk yang Anda cari tidak dapat ditemukan.</ThemedText>
      </ThemedView>
    );
  }

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      setWasAdded(true);
      setTimeout(() => {
        setWasAdded(false);
      }, 2000);
    }
  };

  return (
    <ScrollView>
      <ThemedView style={styles.container}>
        {/* Kustomisasi Header dengan Ikon Keranjang */}
        <Stack.Screen 
          options={{
            title: product.name,
            headerRight: () => (
              <Link href="/keranjang" asChild>
                <TouchableOpacity style={styles.headerCartContainer}>
                  <Feather name="shopping-cart" size={24} color="#007AFF" />
                  {totalItems > 0 && (
                    <View style={styles.cartBadge}>
                      <Text style={styles.cartBadgeText}>{totalItems}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </Link>
            )
          }}
        />

        <View style={[styles.content, isDesktop && styles.desktopContent]}>
          <Image source={product.image} style={[styles.image, isDesktop && styles.desktopImage]} contentFit="cover" />
          
          <View style={[styles.infoContainer, isDesktop && styles.desktopInfoContainer]}>
            <ThemedText type="title" style={styles.name}>{product.name}</ThemedText>
            <ThemedText type="subtitle" style={styles.price}>{formatRupiah(product.price)}</ThemedText>
            
            <View style={styles.separator} />

            <ThemedText style={styles.descriptionTitle}>Deskripsi Produk</ThemedText>
            <ThemedText style={styles.description}>Deskripsi lengkap untuk produk ini akan segera tersedia. Ini adalah tempat untuk menjelaskan fitur, bahan, dan keunggulan produk Anda.</ThemedText>

            <TouchableOpacity 
              style={[styles.addToCartButton, wasAdded && styles.addedButton]} 
              onPress={handleAddToCart}
              disabled={wasAdded}
            >
              {wasAdded ? <Feather name="check" size={20} color="#fff" /> : <Feather name="shopping-cart" size={20} color="#fff" />}
              <ThemedText style={styles.addToCartButtonText}>
                {wasAdded ? 'Ditambahkan' : 'Tambah ke Keranjang'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingVertical: 24 },
  content: { flex: 1 },
  desktopContent: { maxWidth: 960, alignSelf: 'center', flexDirection: 'row', gap: 32 },
  image: { width: '100%', aspectRatio: 1 },
  desktopImage: { flex: 1, width: 'auto' },
  infoContainer: { padding: 24, flex: 1 },
  desktopInfoContainer: { flex: 1, padding: 0 },
  name: { marginBottom: 8 },
  price: { color: '#007AFF', marginBottom: 24 },
  separator: { height: 1, backgroundColor: '#eee', marginVertical: 24 },
  descriptionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  description: { lineHeight: 22, color: '#666', marginBottom: 32 },
  addToCartButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#007AFF', paddingVertical: 16, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  addedButton: { backgroundColor: '#28a745' },
  addToCartButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 12 },

  // Style untuk Ikon Keranjang di Header
  headerCartContainer: {
    marginRight: 16,
    padding: 4,
  },
  cartBadge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: '#FF3B30', // Warna merah khas notifikasi
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
