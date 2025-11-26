
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Feather } from '@expo/vector-icons';
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, TextInput, FlatList, TouchableOpacity, ScrollView, useWindowDimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';

import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { ProductCard } from '@/components/ProductCard';

const BREAKPOINT = 768;
const CARD_SPACING = 16;

const carouselData = [
  {
    type: 'welcome',
    key: 'welcome',
    title: 'Selamat Datang di TokoAcan',
    subtitle: 'Pusat kebutuhan harian Anda',
    image: require('@/assets/images/fototokoacan.jpg'),
  },
  {
    type: 'promo',
    key: 'promo1',
    title: 'Diskon Akhir Tahun!',
    subtitle: 'Dapatkan potongan hingga 50%',
    image: require('@/assets/images/fototokoacan2.jpg'),
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= BREAKPOINT;
  const numColumns = isDesktop ? 4 : 4;

  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const screenWidth = width - (isDesktop ? 48 : 32);
  const featuredProducts = products.filter(p => p.isFeatured);

  // --- Auto-scroll logic ---
  useEffect(() => {
    if (carouselData.length > 1) {
      const interval = setInterval(() => {
        const nextIndex = (activeIndexRef.current + 1) % carouselData.length;
        flatListRef.current?.scrollToIndex({ 
          index: nextIndex,
          animated: true,
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, []);

  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / screenWidth);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  }, [screenWidth, activeIndex]);

  const getItemLayout = (data: any, index: number) => ({
    length: screenWidth,
    offset: screenWidth * index,
    index,
  });

  const onScrollToIndexFailed = (info: {
    index: number;
    highestMeasuredFrameIndex: number;
    averageItemLength: number;
  }) => {
    console.log("Failed to scroll to index:", info.index);
    flatListRef.current?.scrollToOffset({ offset: info.averageItemLength * info.index, animated: true });
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContentContainer}>
        <View style={isDesktop ? styles.desktopContainer : styles.mobileContainer}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput placeholder="Cari produk di TokoAcan..." style={styles.searchInput} />
          </View>

          {/* Carousel Banner */}
          <View style={styles.carouselWrapper}>
            <FlatList
              ref={flatListRef}
              data={carouselData}
              keyExtractor={(item) => item.key}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={onScroll}
              scrollEventThrottle={16}
              getItemLayout={getItemLayout}
              onScrollToIndexFailed={onScrollToIndexFailed}
              renderItem={({ item }) => (
                <View style={[styles.bannerContainer, { width: screenWidth }]}>
                   <Image source={item.image} style={styles.bannerImage} contentFit="cover" />
                   <View style={styles.bannerOverlay}>
                     <ThemedText style={styles.bannerTitle}>{item.title}</ThemedText>
                     <ThemedText style={styles.bannerSubtitle}>{item.subtitle}</ThemedText>
                   </View>
                </View>
              )}
            />
            <View style={styles.paginationContainer}>
              {carouselData.map((_, index) => (
                <View key={index} style={[styles.paginationDot, activeIndex === index ? styles.paginationDotActive : {}]} />
              ))}
            </View>
          </View>

          {/* Categories Section */}
          <View style={styles.sectionContainer}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Kategori Pilihan</ThemedText>
            <FlatList
              data={categories}
              keyExtractor={(item) => item.id}
              numColumns={numColumns}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <Link href={`/category/${encodeURIComponent(item.name)}`} asChild>
                  <TouchableOpacity style={styles.categoryItem}>
                    <View style={styles.categoryIconContainer}>
                      <Feather name={item.icon as any} size={24} color="#007AFF" />
                    </View>
                    <ThemedText style={styles.categoryName}>{item.name}</ThemedText>
                  </TouchableOpacity>
                </Link>
              )}
              columnWrapperStyle={isDesktop && { justifyContent: 'space-between' }}
            />
          </View>

          {/* Featured Products Section */}
          <View style={styles.sectionContainer}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Produk Unggulan</ThemedText>
            <FlatList
              data={featuredProducts}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productListContent} 
              ItemSeparatorComponent={() => <View style={{ width: CARD_SPACING }} />} 
              renderItem={({ item }) => (
                <View style={{ width: 160 }}> 
                  <ProductCard product={item} />
                </View>
              )}
            />
          </View>

        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContentContainer: { paddingBottom: 24 },
  desktopContainer: { maxWidth: 960, width: '100%', alignSelf: 'center', paddingHorizontal: 24 },
  mobileContainer: { paddingHorizontal: 16 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 12, paddingHorizontal: 16, marginVertical: 24 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 48, fontSize: 16 },
  carouselWrapper: { marginBottom: 32 },
  bannerContainer: { borderRadius: 16, overflow: 'hidden', position: 'relative', backgroundColor: '#ccc' },
  bannerImage: { width: '100%', aspectRatio: 16 / 6 },
  bannerOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(0,0,0,0.4)' },
  bannerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  bannerSubtitle: { color: '#fff', fontSize: 16 },
  paginationContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: -20, width: '100%' },
  paginationDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ccc', marginHorizontal: 4 },
  paginationDotActive: { backgroundColor: '#007AFF' },
  sectionContainer: { marginBottom: 24, paddingTop: 16 },
  sectionTitle: { 
    marginBottom: 12, // <- INI YANG SAYA TAMBAHKAN
    paddingHorizontal: 8, // Menyelaraskan dengan padding kartu
  },
  categoryItem: { flex: 1, alignItems: 'center', paddingVertical: 16, maxWidth: '25%' },
  categoryIconContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#eef', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  categoryName: { fontSize: 13, textAlign: 'center' },
  productListContent: {
    paddingHorizontal: 8, // Mengompensasi agar bayangan kartu tidak terpotong
  },
});
