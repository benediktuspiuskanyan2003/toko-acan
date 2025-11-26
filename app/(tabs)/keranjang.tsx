
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCart } from '@/context/CartContext';
import { Feather } from '@expo/vector-icons';
import { Link, Stack } from 'expo-router';
import React from 'react';
import { StyleSheet, View, TouchableOpacity, FlatList } from 'react-native';
import CartListItem from '@/components/CartListItem'; // <-- Impor komponen kita

// Helper untuk format Rupiah
const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function KeranjangScreen() {
  // Dapatkan semua yang kita butuhkan dari context
  const { items, totalItems, totalPrice } = useCart();

  // Render status keranjang kosong jika tidak ada item
  if (totalItems === 0) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <Stack.Screen options={{ title: 'Keranjang Belanja' }} />
        <Feather name="shopping-bag" size={80} color="#ccc" />
        <ThemedText type="subtitle" style={styles.emptyTitle}>Keranjang Anda Kosong</ThemedText>
        <ThemedText style={styles.emptySubtitle}>Sepertinya Anda belum menambahkan produk apa pun. Mari kita cari sesuatu!</ThemedText>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.shopButton}>
            <ThemedText style={styles.shopButtonText}>Mulai Belanja</ThemedText>
          </TouchableOpacity>
        </Link>
      </ThemedView>
    );
  }

  // Render daftar item jika keranjang tidak kosong
  return (
    <ThemedView style={styles.container}>
      {/* Update judul dengan jumlah item */}
      <Stack.Screen options={{ title: `Keranjang (${totalItems})` }} />
      
      {/* Gunakan FlatList untuk menampilkan item */}
      <FlatList
        data={items}
        renderItem={({ item }) => <CartListItem item={item} />}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={{ paddingBottom: 200 }} // Beri ruang di bawah list
      />

      {/* Ringkasan Pesanan di bagian bawah */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryRow}>
          <ThemedText style={styles.summaryLabel}>Subtotal</ThemedText>
          <ThemedText style={styles.summaryValue}>{formatRupiah(totalPrice)}</ThemedText>
        </View>
        <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Biaya Pengiriman</ThemedText>
            <ThemedText style={styles.summaryValue}>Gratis</ThemedText>
        </View>
        <View style={styles.totalRow}>
            <ThemedText style={styles.totalLabel}>Total</ThemedText>
            <ThemedText style={styles.totalValue}>{formatRupiah(totalPrice)}</ThemedText>
        </View>
        <TouchableOpacity style={styles.checkoutButton}>
          <ThemedText style={styles.checkoutButtonText}>Lanjutkan ke Pembayaran</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

// --- STYLES --- //
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // Latar belakang abu-abu muda untuk kontras
  },
  // Style untuk status kosong
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#fff',
  },
  emptyTitle: { marginTop: 24, fontSize: 20 },
  emptySubtitle: { marginTop: 8, color: '#666', textAlign: 'center', lineHeight: 22 },
  shopButton: { marginTop: 32, backgroundColor: '#007AFF', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 12 },
  shopButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  
  // Style untuk ringkasan pesanan
  summaryContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: 32, // Padding ekstra untuk area aman
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  checkoutButton: {
    marginTop: 24,
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
