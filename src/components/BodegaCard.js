'use client';

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';

export const BodegaCard = ({ bodega, onPress }) => {
  const { colores } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colores.card,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 12,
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
    titulo: {
      fontSize: 16,
      fontWeight: '700',
      color: colores.text,
      flex: 1,
    },
    content: {
      paddingHorizontal: 12,
      paddingVertical: 12,
    },
    fila: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
      gap: 10,
    },
    texto: {
      fontSize: 13,
      color: colores.text,
      flex: 1,
    },
    boton: {
      backgroundColor: colores.primary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 6,
      alignItems: 'center',
      marginTop: 8,
    },
    botonTexto: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.titulo}>{bodega.nombre}</Text>
        <MaterialCommunityIcons name="wine" size={20} color={colores.primary} />
      </View>
      <View style={styles.content}>
        <View style={styles.fila}>
          <MaterialCommunityIcons name="map-marker" size={16} color={colores.primary} />
          <Text style={styles.texto}>{bodega.ubicacion}</Text>
        </View>
        <View style={styles.fila}>
          <MaterialCommunityIcons name="phone" size={16} color={colores.primary} />
          <Text style={styles.texto}>{bodega.telefono}</Text>
        </View>
        <View style={styles.fila}>
          <MaterialCommunityIcons name="clock" size={16} color={colores.primary} />
          <Text style={styles.texto}>{bodega.horario}</Text>
        </View>
        <TouchableOpacity style={styles.boton} onPress={onPress}>
          <Text style={styles.botonTexto}>Ver detalles</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};
