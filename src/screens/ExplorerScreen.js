// src/screens/ExplorerScreen.js
import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Linking,
  Dimensions,
  Alert,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Contextos y Servicios
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { AuthContext } from '../context/AuthContext';
import { dataService } from '../services/dataService';
import { lugaresData } from '../data/lugaresData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Colores de la Marca
const WINE_RED = '#722F37';
const GOLD = '#C5A059';
const SOFT_BG = '#FDFCFB';

const ExplorerScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  
  const [statsResenas, setStatsResenas] = useState({});
  const [loadingStats, setLoadingStats] = useState(false);

  useEffect(() => {
    cargarContadores();
  }, []);

  const cargarContadores = async () => {
    setLoadingStats(true);
    const stats = {};
    try {
      for (const lugar of lugaresData) {
        const resenas = await dataService.getReviews(lugar.id);
        stats[lugar.id] = resenas.length;
      }
      setStatsResenas(stats);
    } catch (error) {
      console.log("Error consultando contadores.");
    } finally {
      setLoadingStats(false);
    }
  };

  const handleWhatsApp = (lugar) => {
    const msg = `Hola! Quisiera consultar sobre el destino turístico: ${lugar}`;
    Linking.openURL(`whatsapp://send?text=${msg}`).catch(() => {
      Alert.alert("Atención", "WhatsApp no está instalado.");
    });
  };

  const renderLugar = ({ item }) => {
    const numResenas = statsResenas[item.id] || 0;

    return (
      <View style={estilos.lugarCard}>
        {/* IMAGEN Y BADGES */}
        <View style={estilos.imageWrapper}>
          <Image 
            source={{ uri: item.imagenes[0] }} 
            style={estilos.imgLugar} 
            resizeMode="cover"
          />
          <LinearGradient 
            colors={['rgba(0,0,0,0.6)', 'transparent']} 
            style={estilos.imageGradient} 
          />
          <View style={estilos.tipoBadge}>
            <Text style={estilos.tipoBadgeText}>{item.tipo.toUpperCase()}</Text>
          </View>
          <View style={estilos.ratingBadge}>
            <Ionicons name="star" size={12} color={GOLD} />
            <Text style={estilos.ratingText}>{item.rating}</Text>
          </View>
        </View>

        {/* CUERPO DE LA TARJETA */}
        <View style={estilos.cardBody}>
          <View style={estilos.titleRow}>
            <Text style={estilos.nombre} numberOfLines={1}>{item.nombre}</Text>
            <View style={estilos.resenasBadge}>
              <MaterialCommunityIcons name="comment-multiple-outline" size={14} color={WINE_RED} />
              <Text style={estilos.resenasText}>{numResenas}</Text>
            </View>
          </View>

          <Text style={estilos.descripcion} numberOfLines={2}>
            {item.descripcion}
          </Text>

          {/* INFORMACIÓN TÉCNICA */}
          <View style={estilos.infoGrid}>
            <View style={estilos.infoFila}>
              <Ionicons name="location" size={16} color={WINE_RED} />
              <Text style={estilos.infoTexto} numberOfLines={1}>{item.ubicacion.direccion}</Text>
            </View>
            <View style={estilos.infoFila}>
              <MaterialCommunityIcons name="weather-partly-cloudy" size={16} color={WINE_RED} />
              <Text style={estilos.infoTexto}>{item.ubicacion.altura} msnm • {item.horarios}</Text>
            </View>
          </View>

          {/* BOTONES DE ACCIÓN */}
          <View style={estilos.botonesRow}>
            <TouchableOpacity 
              activeOpacity={0.8}
              style={[estilos.btnAction, estilos.btnDetails]}
              onPress={() => navigation.navigate('PlaceDetailScreen', { placeId: item.id })}
            >
              <Text style={estilos.btnText}>VER DETALLES</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.8}
              style={[estilos.btnAction, estilos.btnConsultar]}
              onPress={() => handleWhatsApp(item.nombre)}
            >
              <MaterialCommunityIcons name="whatsapp" size={18} color="#FFF" />
              <Text style={estilos.btnText}>CONSULTAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    // 1. Estructura Flex 1
    <SafeAreaView style={estilos.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <View style={estilos.container}>
        {/* HEADER PREMIUM */}
        <View style={estilos.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={estilos.headerBtn}>
            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={estilos.headerTextContainer}>
            <Text style={estilos.tituloHeader}>Explora Destinos</Text>
            <Text style={estilos.subHeader}>Tarija y sus alrededores</Text>
          </View>
          <TouchableOpacity onPress={cargarContadores} style={estilos.headerBtn}>
            {loadingStats ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <Ionicons name="refresh" size={24} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>

        {/* 2. FLATLIST CON PADDING INFERIOR PARA EVITAR DESBORDE DEL MENÚ */}
        <FlatList
          data={lugaresData}
          renderItem={renderLugar}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          // ESTO ES LO QUE SOLUCIONA EL PROBLEMA DEL MENÚ:
          contentContainerStyle={[
            estilos.listaContent, 
            { paddingBottom: 120 } 
          ]}
        />
      </View>
    </SafeAreaView>
  );
};

const estilos = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: WINE_RED 
  },
  container: { 
    flex: 1, 
    backgroundColor: SOFT_BG 
  },
  header: {
    backgroundColor: WINE_RED,
    paddingBottom: 30,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 10,
  },
  tituloHeader: { 
    fontSize: 24, 
    fontWeight: '900', 
    color: '#FFFFFF',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  subHeader: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
  },
  headerBtn: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  listaContent: { 
    paddingTop: 20, 
    flexGrow: 1 
  },
  lugarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    marginHorizontal: 16,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  imageWrapper: { 
    width: '100%', 
    height: 220,
    position: 'relative' 
  },
  imgLugar: { 
    width: '100%', 
    height: '100%' 
  },
  imageGradient: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0
  },
  tipoBadge: { 
    position: 'absolute', 
    top: 15, 
    left: 15, 
    backgroundColor: WINE_RED, 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 10,
  },
  tipoBadgeText: { 
    color: '#FFF', 
    fontWeight: '800', 
    fontSize: 10, 
    letterSpacing: 1 
  },
  ratingBadge: { 
    position: 'absolute', 
    bottom: 12, 
    right: 12, 
    backgroundColor: 'rgba(255,255,255,0.95)', 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 12 
  },
  ratingText: { 
    color: '#1A1A1A', 
    fontSize: 12, 
    fontWeight: 'bold', 
    marginLeft: 4 
  },
  cardBody: { 
    padding: 20 
  },
  titleRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  nombre: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#1A1A1A', 
    flex: 1 
  },
  resenasBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F9F4F4', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EEDDDD'
  },
  resenasText: { 
    fontSize: 12, 
    color: WINE_RED, 
    fontWeight: 'bold', 
    marginLeft: 5 
  },
  descripcion: { 
    fontSize: 14, 
    color: '#666', 
    lineHeight: 20, 
    marginBottom: 15 
  },
  infoGrid: { 
    backgroundColor: '#FBFBFB', 
    padding: 12, 
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F0F0F0'
  },
  infoFila: { 
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 5
  },
  infoTexto: { 
    fontSize: 13, 
    color: '#555', 
    marginLeft: 8, 
    flex: 1 
  },
  botonesRow: { 
    flexDirection: 'row', 
    gap: 12 
  },
  btnAction: { 
    flex: 1, 
    height: 50, 
    borderRadius: 15, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 8 
  },
  btnDetails: { 
    backgroundColor: WINE_RED 
  },
  btnConsultar: { 
    backgroundColor: '#25D366' 
  },
  btnText: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 13, 
    letterSpacing: 0.5 
  },
});

export default ExplorerScreen;