
import { Link } from 'expo-router';
import { StyleSheet, useWindowDimensions, View, Text } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { HoverableLink } from './HoverableLink';
import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext'; // <-- 1. Impor useCart

const BREAKPOINT = 768;

export function DesktopHeader() {
  const { width } = useWindowDimensions();
  const { totalItems } = useCart(); // <-- 2. Dapatkan totalItems

  if (width < BREAKPOINT) {
    return null;
  }

  return (
    <ThemedView style={styles.header}>
      <ThemedText style={styles.title}>TokoAcan</ThemedText>
      <ThemedView style={styles.links}>
        <Link href="/(tabs)" asChild>
          <HoverableLink style={styles.link}>Beranda</HoverableLink>
        </Link>
        
        {/* 3. Modifikasi Tautan Keranjang */}
        <Link href="/(tabs)/keranjang" asChild>
          <HoverableLink style={styles.link}>
            <View style={styles.cartLinkContainer}>
              <Text>Keranjang</Text>
              {totalItems > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{totalItems}</Text>
                </View>
              )}
            </View>
          </HoverableLink>
        </Link>

        <Link href="/(tabs)/transaksi" asChild>
          <HoverableLink style={styles.link}>Transaksi</HoverableLink>
        </Link>
        <Link href="/(tabs)/akun" asChild>
          <HoverableLink style={styles.link}>Akun</HoverableLink>
        </Link>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  links: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  link: {
    marginLeft: 20,
    fontSize: 16,
    color: Colors.light.text,
  },
  // Style untuk tautan keranjang
  cartLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartBadge: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
