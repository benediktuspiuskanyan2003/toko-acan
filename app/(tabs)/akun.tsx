
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, useWindowDimensions } from 'react-native';

// We can reuse the breakpoint from the header
const BREAKPOINT = 768;

const MenuItem = ({ icon, name, onPress, isLogout = false }: { icon: any, name: string, onPress: () => void, isLogout?: boolean }) => (
  <TouchableOpacity onPress={onPress} style={styles.menuItem}>
    <View style={styles.menuItemContent}>
      <Feather name={icon} size={20} color={isLogout ? '#ff3b30' : '#666'} />
      <ThemedText style={[styles.menuItemText, isLogout && styles.logoutText]}>{name}</ThemedText>
    </View>
    <Feather name="chevron-right" size={20} color="#ccc" />
  </TouchableOpacity>
);

export default function AkunScreen() {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const isDesktop = width >= BREAKPOINT;

  return (
    <ThemedView style={styles.container}>
      <View style={isDesktop ? styles.desktopContainer : styles.mobileContainer}>
        <ThemedText type="title" style={styles.title}>Akun</ThemedText>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Feather name="user" size={24} color="#666" />
          </View>
          <View>
            <ThemedText style={styles.profileName}>Pengguna TokoAcan</ThemedText>
            <ThemedText style={styles.profileEmail}>pengguna@example.com</ThemedText>
          </View>
        </View>

        {/* Menu Group */}
        <View style={styles.menuGroup}>
          <MenuItem icon="map-pin" name="Alamat" onPress={() => router.push('/alamat')} />
          <MenuItem icon="log-out" name="Keluar" onPress={() => { /* TODO: Handle Logout */ }} isLogout />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60, 
  },
  desktopContainer: {
    maxWidth: 700,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24, 
  },
  mobileContainer: {
    paddingHorizontal: 24,
  },
  title: {
    marginBottom: 24,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileEmail: {
    color: '#666',
  },
  menuGroup: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuItemText: {
    fontSize: 16,
  },
  logoutText: {
    color: '#ff3b30',
  },
});
