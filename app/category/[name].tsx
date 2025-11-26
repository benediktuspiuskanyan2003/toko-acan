
import { ThemedView } from '@/components/themed-view';
import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, FlatList, useWindowDimensions, View } from 'react-native';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { ThemedText } from '@/components/themed-text';

const SPACING = 16;

export default function CategoryScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const decodedName = decodeURIComponent(name || 'Kategori');

  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const currentCategory = categories.find(cat => cat.name === decodedName);
  const categoryProducts = products.filter(prod => prod.categoryId === currentCategory?.id);

  const numColumns = isDesktop ? 4 : 2;

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: decodedName }} />
      
      {categoryProducts.length > 0 ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          key={numColumns} 
          contentContainerStyle={styles.listContainer}
          columnWrapperStyle={numColumns > 1 ? { gap: SPACING } : undefined}
          ItemSeparatorComponent={() => <View style={{ height: SPACING }} />}
          renderItem={({ item }) => (
            // TIDAK ADA LAGI WRAPPER VIEW YANG SALAH DI SINI.
            // ProductCard dengan flex: 1 akan secara otomatis mengisi ruang yang benar.
            <ProductCard product={item} />
          )}
        />
      ) : (
        <View style={styles.placeholderContainer}>
          <ThemedText style={styles.placeholderText}>
            Belum ada produk untuk kategori "{decodedName}".
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: SPACING,
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  placeholderText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  }
});
