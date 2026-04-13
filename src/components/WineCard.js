import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext'; // Sincronizado con tu Firebase

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Calculamos el ancho de la tarjeta para que siempre entren 2 por fila sin salirse
const cardWidth = (SCREEN_WIDTH - 50) / 2; 

export const WineCard = ({ vino, onPress, variant = 'grid' }) => {
  const { colores } = useTheme();
  const { usuario, toggleFavoriteVino } = useContext(AuthContext);
  
  // Colores Premium
  const WINE_RED = '#722F37';
  const GOLD = '#C5A059';

  // Verificamos si este vino es favorito del usuario actual
  const isFavorite = usuario?.favoritos?.includes(vino.id);

  const handleToggleFavorite = () => {
    toggleFavoriteVino(vino.id);
  };

  const estilos = StyleSheet.create({
    // --- ESTILO GRID (2 POR FILA) ---
    gridCard: {
      width: cardWidth,
      backgroundColor: '#FFF',
      borderRadius: 25,
      marginBottom: 15,
      elevation: 4,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#F5F5F5',
    },
    // --- ESTILO LISTA (ANCHO COMPLETO) ---
    listCard: {
      width: '100%',
      backgroundColor: '#FFF',
      borderRadius: 22,
      marginBottom: 15,
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      elevation: 3,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 5,
      borderWidth: 1,
      borderColor: '#F5F5F5',
    },
    imageGrid: {
      width: '100%',
      height: 150,
      backgroundColor: '#F9F9F9',
    },
    imageList: {
      width: 80,
      height: 80,
      borderRadius: 15,
      backgroundColor: '#F9F9F9',
    },
    content: {
      padding: 12,
      flex: 1,
    },
    title: {
      fontSize: 15,
      fontWeight: 'bold',
      color: '#1A1A1A',
      flexShrink: 1, // Evita que el texto empuje la tarjeta
    },
    bodega: {
      fontSize: 11,
      color: GOLD,
      fontWeight: '700',
      marginTop: 2,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
    },
    precio: {
      fontSize: 16,
      fontWeight: '900',
      color: WINE_RED,
    },
    ratingBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FDF7E7',
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 6,
    },
    ratingText: {
      fontSize: 11,
      fontWeight: 'bold',
      color: '#A67C00',
      marginLeft: 3,
    },
    favButton: {
      position: 'absolute',
      top: 10,
      right: 10,
      backgroundColor: 'rgba(255,255,255,0.85)',
      width: 34,
      height: 34,
      borderRadius: 17,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 5,
    }
  });

  if (variant === 'list') {
    return (
      <TouchableOpacity style={estilos.listCard} onPress={onPress} activeOpacity={0.9}>
        <Image source={{ uri: vino.imagenes?.[0] }} style={estilos.imageList} resizeMode="cover" />
        <View style={estilos.content}>
          <Text style={estilos.title} numberOfLines={1}>{vino.nombre}</Text>
          <Text style={estilos.bodega}>{vino.bodega}</Text>
          <View style={estilos.footer}>
            <Text style={estilos.precio}>{vino.moneda || 'Bs'} {vino.precio}</Text>
            <TouchableOpacity onPress={handleToggleFavorite}>
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={22} 
                color={isFavorite ? "#E74C3C" : "#CCC"} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={estilos.gridCard} onPress={onPress} activeOpacity={0.9}>
      {/* Botón de favoritos flotante sobre la imagen */}
      <TouchableOpacity style={estilos.favButton} onPress={handleToggleFavorite}>
        <Ionicons 
          name={isFavorite ? "heart" : "heart-outline"} 
          size={20} 
          color={isFavorite ? "#E74C3C" : "#AAA"} 
        />
      </TouchableOpacity>
      
      <Image source={{ uri: vino.imagenes?.[0] }} style={estilos.imageGrid} resizeMode="cover" />
      
      <View style={estilos.content}>
        <Text style={estilos.title} numberOfLines={1}>{vino.nombre}</Text>
        <Text style={estilos.bodega} numberOfLines={1}>{vino.bodega}</Text>
        
        <View style={estilos.footer}>
          <Text style={estilos.precio}>{vino.moneda || 'Bs'} {vino.precio}</Text>
          <View style={estilos.ratingBadge}>
            <Ionicons name="star" size={10} color="#FFB800" />
            <Text style={estilos.ratingText}>{vino.rating || '5.0'}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};