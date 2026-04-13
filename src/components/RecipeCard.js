import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // Instalado previamente
import { useTheme } from '../hooks/useTheme';

const { width } = Dimensions.get('window');

export const RecipeCard = ({ recipe, onPress }) => {
  const { colores } = useTheme();

  // Colores de la marca Tarija
  const WINE_RED = '#722F37';
  const GOLD = '#C5A059';

  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={onPress} 
      activeOpacity={0.9}
    >
      <ImageBackground
        source={{ uri: recipe.imagen }}
        style={styles.imageBackground}
        imageStyle={{ borderRadius: 25 }}
      >
        {/* Gradiente para asegurar que el texto sea legible sobre cualquier imagen */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.85)']}
          style={styles.gradient}
        >
          <View style={styles.header}>
            <View style={styles.typeBadge}>
              <Text style={styles.typeText}>{recipe.tipo.toUpperCase()}</Text>
            </View>
            <MaterialCommunityIcons name="glass-cocktail" size={24} color={GOLD} />
          </View>

          <View style={styles.footer}>
            <Text style={styles.titulo} numberOfLines={1}>{recipe.nombre}</Text>
            
            <View style={styles.infoRow}>
              <View style={styles.badge}>
                <MaterialCommunityIcons name="clock-outline" size={14} color="#FFF" />
                <Text style={styles.badgeText}>{recipe.tiempo}</Text>
              </View>
              <View style={styles.badge}>
                <MaterialCommunityIcons name="gauge" size={14} color="#FFF" />
                <Text style={styles.badgeText}>{recipe.dificultad}</Text>
              </View>
              <View style={styles.badge}>
                <MaterialCommunityIcons name="account-group" size={14} color="#FFF" />
                <Text style={styles.badgeText}>{recipe.porciones} pers.</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    height: 220,
    marginBottom: 20,
    borderRadius: 25,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    backgroundColor: '#000', // Evita destellos blancos al cargar
  },
  imageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
    padding: 15,
    justifyContent: 'space-between',
    borderRadius: 25,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    backgroundColor: '#722F37', // Bordeaux
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C5A059', // Oro
  },
  typeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  footer: {
    width: '100%',
  },
  titulo: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
});