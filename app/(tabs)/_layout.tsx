import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { DesktopHeader } from '@/components/DesktopHeader';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';

// You can experiment with this value
const BREAKPOINT = 768;

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { width } = useWindowDimensions();

  const isDesktop = Platform.OS === 'web' && width >= BREAKPOINT;

  return (
    <>
      <DesktopHeader />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarStyle: {
            // Hide the tab bar on desktop
            display: isDesktop ? 'none' : 'flex',
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Beranda',
            tabBarIcon: ({ color }) => (
              <Image
              source={require('@/assets/images/beranda.png')}
              style={{ width: 28, height: 28, tintColor: color }}
              />
            )
          }}
        />
        <Tabs.Screen
          name="keranjang"
          options={{
            title: 'Keranjang',
            tabBarIcon: ({ color }) => (
              <Image
              source={require('@/assets/images/keranjang.png')}
              style={{ width: 28, height: 28, tintColor: color }}
              />
            )
          }}
        />
        <Tabs.Screen
          name="transaksi"
          options={{
            title: 'Transaksi',
            tabBarIcon: ({ color }) => (
              <Image
              source={require('@/assets/images/transaksi.png')}
              style={{ width: 28, height: 28, tintColor: color }}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="akun"
          options={{
            title: 'Akun',
            tabBarIcon: ({ color }) => (
              <Image
              source={require('@/assets/images/user.png')}
              style={{ width: 28, height: 28, tintColor: color }}
              />
            )
          }}
        />
      </Tabs>
    </>
  );
}
