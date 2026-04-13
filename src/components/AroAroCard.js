'use client';

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';

export const AroAroCard = ({ verso, onPress }) => {
  const { colores } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colores.card,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: colores.primary,
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
    },
    header: {
      backgroundColor: colores.secondary,
      paddingHorizontal: 12,
      paddingVertical: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    categoria: {
      fontSize: 13,
      fontWeight: '600',
      color: colores.primary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    content: {
      paddingHorizontal: 12,
      paddingVertical: 12,
    },
    verso: {
      fontSize: 14,
      color: colores.text,
      fontStyle: 'italic',
      lineHeight: 20,
      marginBottom: 10,
    },
    autor: {
      fontSize: 12,
      color: colores.textSecondary,
      fontWeight: '600',
      marginBottom: 10,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: colores.border,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colores.surface,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 6,
      gap: 6,
      flex: 1,
    },
    badgeText: {
      fontSize: 12,
      color: colores.text,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.categoria}>{verso.categoria}</Text>
        <MaterialCommunityIcons name="music-note-multiple" size={18} color={colores.primary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.verso}>"{verso.verso}"</Text>
        <Text style={styles.autor}>— {verso.autor}</Text>
        <View style={styles.footer}>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="calendar" size={14} color={colores.primary} />
            <Text style={styles.badgeText}>{verso.año || 'Tradicional'}</Text>
          </View>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="heart-outline" size={14} color={colores.primary} />
            <Text style={styles.badgeText}>Guardar</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
