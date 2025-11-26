
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

// We must use React.forwardRef to pass the ref and props from <Link> down to the underlying <View>
// This is necessary for 'asChild' to work correctly.
export const HoverableLink = React.forwardRef(({ children, style, ...props }: any, ref: any) => {
  const [isHovered, setIsHovered] = useState(false);
  const tintColor = useThemeColor({}, 'tint');

  // We need to merge the onMouseEnter/Leave handlers from props with our own
  const handleMouseEnter = (e: any) => {
    setIsHovered(true);
    if (props.onMouseEnter) {
      props.onMouseEnter(e);
    }
  };

  const handleMouseLeave = (e: any) => {
    setIsHovered(false);
    if (props.onMouseLeave) {
      props.onMouseLeave(e);
    }
  };

  const hoveredStyle = {
    color: tintColor,
  };

  return (
    <View
      ref={ref}
      {...props} // Pass down all other props from <Link> (like onPress, href, etc.)
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <ThemedText style={[style, isHovered && hoveredStyle]}>
        {children}
      </ThemedText>
    </View>
  );
});
