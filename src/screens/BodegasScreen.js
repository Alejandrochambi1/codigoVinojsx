// src/screens/BodegasScreen.js
import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Importaciones de tu proyecto
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { bodegasData } from '../data/bodegasData';
import { spacing } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Paleta de colores Premium
const WINE_RED = '#722F37';
const GOLD = '#C5A059';
const SOFT_BG = '#FDFCFB';

const BodegasScreen = ({ navigation }) => {
  const { colores } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const renderBodegaItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => navigation.navigate('BodegaDetailScreen', { bodegaId: item.id })}
    >
      <View style={styles.imagenContainer}>
        <Image 
          source={{ uri: item.imagenes[0] }} 
          style={styles.imagenBodega} 
          resizeMode="cover"
        />
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={16} color="#FFB800" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.especialidadTag}>{item.especialidad}</Text>
        <Text style={styles.nombreBodega}>{item.nombre}</Text>

        <View style={styles.detallesRow}>
          <Ionicons name="location-sharp" size={18} color={GOLD} />
          <Text style={styles.textoDetalle} numberOfLines={1}>
            {item.ubicacion.direccion}
          </Text>
        </View>

        <View style={styles.detallesRow}>
          <Ionicons name="time" size={18} color={GOLD} />
          <Text style={styles.textoDetalle}>
            Abierto: {item.horario.lunes_viernes}
          </Text>
        </View>

        <View style={styles.footerAction}>
          <Text style={styles.btnTexto}>DESCUBRIR EXPERIENCIA</Text>
          <Ionicons name="chevron-forward-circle" size={28} color={WINE_RED} />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    // 1. Estructura Flex 1 para que nada se corte
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <View style={styles.container}>
        
        {/* HEADER FIJO */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()} 
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View>
            <Text style={styles.tituloHeader}>Ruta de Bodegas</Text>
            <Text style={styles.subtituloHeader}>Explora los viñedos de Tarija</Text>
          </View>
        </View>

        {/* 2. FLATLIST CON PADDING INFERIOR CLAVE */}
        <FlatList
          data={bodegasData}
          renderItem={renderBodegaItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: 120 } // <--- ESTO evita que el menú de abajo tape la última tarjeta
          ]}
        />

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: WINE_RED,
  },
  container: {
    flex: 1,
    backgroundColor: SOFT_BG,
  },
  header: {
    backgroundColor: WINE_RED,
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 10,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  tituloHeader: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  subtituloHeader: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 15,
    paddingTop: 20,
    flexGrow: 1, // Permite que el contenido sea elástico
  },
  card: {
    marginBottom: 20,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  imagenContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  imagenBodega: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 3,
  },
  infoContainer: {
    padding: 20,
  },
  especialidadTag: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  nombreBodega: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  detallesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  textoDetalle: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
  },
  footerAction: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F8F8F8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  btnTexto: {
    fontSize: 13,
    fontWeight: 'bold',
    color: WINE_RED,
    letterSpacing: 0.5,
  }
});

export default BodegasScreen;