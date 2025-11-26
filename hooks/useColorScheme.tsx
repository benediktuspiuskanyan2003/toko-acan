
// Copyright 2021-present 650 Industries. All rights reserved.

import { useColorScheme as useDeviceColorScheme } from 'react-native';

// A wrapper for React Native's useColorScheme hook that falls back to 'light'.
// This is the default hook that comes with the Expo template.
export function useColorScheme() {
  return useDeviceColorScheme() ?? 'light';
}
