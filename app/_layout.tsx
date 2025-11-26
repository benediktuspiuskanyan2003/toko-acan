
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import { CartProvider } from '@/context/CartContext';

// Mencegah splash screen hilang otomatis
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  
  // Menghapus referensi ke font yang hilang
  // Kita akan menganggap font sudah loaded agar aplikasi bisa berjalan.
  // Jika Anda ingin menambahkan font kustom di masa depan, kita bisa mengaturnya di sini.
  const [loaded] = useState(true); 

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    // Bungkus seluruh aplikasi dengan CartProvider
    <CartProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="product/[id]" options={{ title: 'Detail Produk' }} />
          <Stack.Screen name="+not-found" />
        </Stack>
      </ThemeProvider>
    </CartProvider>
  );
}
