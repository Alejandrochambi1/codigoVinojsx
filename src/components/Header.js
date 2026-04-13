'use client';

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import { spacing, typography, shadows } from '../theme/colors';
import { MaterialIcons } from '@expo/vector-icons';

export const Header = ({
  title,
  subtitle,
  onBackPress,
  onRightPress,
  rightIcon,
  showBack = true,
}) => {
  const { colores } = useTheme();

  const estilos = StyleSheet.create({
    header: {
      backgroundColor: colores.primary,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      ...shadows.md,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    titleSection: {
      flex: 1,
      marginLeft: showBack ? spacing.md : 0,
    },
    title: {
      fontSize: typography.sizes.lg,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    subtitle: {
      fontSize: typography.sizes.sm,
      color: '#FFFFFF',
      opacity: 0.8,
      marginTop: spacing.xs,
    },
    backButton: {
      padding: spacing.sm,
      marginLeft: -spacing.sm,
    },
    rightButton: {
      padding: spacing.sm,
    },
  });

  return (
    <SafeAreaView style={estilos.header}>
      <View style={estilos.content}>
        <View style={estilos.leftSection}>
          {showBack && (
            <TouchableOpacity
              style={estilos.backButton}
              onPress={onBackPress}
            >
              <MaterialIcons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          <View style={estilos.titleSection}>
            <Text style={estilos.title}>{title}</Text>
            {subtitle && <Text style={estilos.subtitle}>{subtitle}</Text>}
          </View>
        </View>
        {rightIcon && (
          <TouchableOpacity
            style={estilos.rightButton}
            onPress={onRightPress}
          >
            <MaterialIcons name={rightIcon} size={24} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};
