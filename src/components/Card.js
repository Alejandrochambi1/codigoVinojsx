'use client';

import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { spacing, shadows } from '../theme/colors';

export const Card = ({
  children,
  onPress = null,
  variant = 'default',
  style = {},
  ...props
}) => {
  const { colores } = useTheme();

  const estilos = StyleSheet.create({
    container: {
      backgroundColor: colores.card,
      borderRadius: 12,
      padding: spacing.md,
      marginVertical: spacing.sm,
      ...shadows.md,
      overflow: 'hidden',
    },
    elevated: {
      backgroundColor: colores.card,
      borderRadius: 12,
      padding: spacing.md,
      marginVertical: spacing.sm,
      ...shadows.lg,
      overflow: 'hidden',
    },
    outlined: {
      backgroundColor: colores.surface,
      borderRadius: 12,
      padding: spacing.md,
      marginVertical: spacing.sm,
      borderWidth: 1,
      borderColor: colores.border,
      overflow: 'hidden',
    },
  });

  const containerStyle =
    variant === 'elevated'
      ? estilos.elevated
      : variant === 'outlined'
        ? estilos.outlined
        : estilos.container;

  if (onPress) {
    return (
      <Pressable
        style={[containerStyle, style]}
        onPress={onPress}
        android_ripple={{ color: colores.secondary, radius: 24 }}
        {...props}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[containerStyle, style]} {...props}>
      {children}
    </View>
  );
};
