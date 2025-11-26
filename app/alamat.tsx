
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Feather } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, useWindowDimensions, FlatList } from 'react-native';

const BREAKPOINT = 768;

const mockAddresses = [
  {
    id: '1',
    label: 'Rumah',
    recipient: 'John Doe',
    phone: '081234567890',
    details: 'Jl. Merdeka No. 17, Jakarta Pusat',
    isPrimary: true,
  },
  {
    id: '2',
    label: 'Kantor',
    recipient: 'Jane Doe',
    phone: '087654321098',
    details: 'Gedung ABC Lt. 12, Jl. Sudirman Kav. 5',
    isPrimary: false,
  },
];

export default function AlamatScreen() {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const isDesktop = width >= BREAKPOINT;

  return (
    <>
      <Stack.Screen 
        options={{
          title: 'Alamat Saya',
        }}
      />
      <ThemedView style={isDesktop ? styles.desktopContainer : styles.mobileContainer}>
        <TouchableOpacity style={styles.addButton} onPress={() => { /* TODO: Navigate to Add Address Screen */ }}>
          <Feather name="plus" size={16} color="#fff" />
          <ThemedText style={styles.addButtonText}>Tambah Alamat Baru</ThemedText>
        </TouchableOpacity>

        <FlatList
          data={mockAddresses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.addressCard}>
              <View style={styles.addressHeader}>
                <ThemedText style={styles.addressLabel}>{item.label}</ThemedText>
                {item.isPrimary && <ThemedText style={styles.primaryBadge}>Utama</ThemedText>}
              </View>
              <ThemedText style={styles.recipientName}>{item.recipient}</ThemedText>
              <ThemedText style={styles.addressText}>{item.phone}</ThemedText>
              <ThemedText style={styles.addressText}>{item.details}</ThemedText>

              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.actionButton} onPress={() => { /* TODO: Navigate to Edit Address Screen */ }}>
                  <ThemedText style={styles.actionText}>Edit</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => { /* TODO: Handle Delete */ }}>
                  <ThemedText style={[styles.actionText, styles.deleteText]}>Hapus</ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listContentContainer}
        />
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  desktopContainer: {
    flex: 1,
    maxWidth: 700,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24, 
  },
  mobileContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    marginVertical: 24,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listContentContainer: {
    paddingBottom: 24,
  },
  addressCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 16,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  primaryBadge: {
    backgroundColor: '#eef',
    color: '#007AFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  recipientName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  addressText: {
    color: '#666',
    marginBottom: 4,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    marginTop: 16,
  },
  actionButton: {},
  actionText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  deleteText: {
    color: '#ff3b30',
  },
});
