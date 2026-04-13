import React, { useContext, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

// Contexto y Datos
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { vinosData } from '../data/vinosData';
import { recetasData } from '../data/recetasData';
import { aroAroData } from '../data/aroAroData';
import { spacing } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const FavoritesScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { colores } = useTheme();
  
  // Extraemos las funciones de eliminación específicas definidas en tu AuthContext
  const { 
    usuario, 
    removeFavoriteVino, 
    removeFavoriteReceta, 
    removeFavoriteAroAro 
  } = useContext(AuthContext);

  const [tabActiva, setTabActiva] = useState('vinos'); // 'vinos' | 'recetas' | 'aros'

  // Colores Premium
  const WINE_RED = '#722F37';
  const GOLD = '#C5A059';

  // --- LÓGICA: MAPEO DE IDS A OBJETOS REALES ---
  const obtenerFavoritos = () => {
    switch (tabActiva) {
      case 'vinos':
        return (usuario?.favoritos || [])
          .map(id => vinosData.find(v => v.id === id))
          .filter(Boolean);
      case 'recetas':
        return (usuario?.recetasGuardadas || [])
          .map(id => recetasData.find(r => r.id === id))
          .filter(Boolean);
      case 'aros':
        return (usuario?.aroArosFavoritos || [])
          .map(id => aroAroData.find(a => a.id === id))
          .filter(Boolean);
      default:
        return [];
    }
  };

  const listaFiltrada = obtenerFavoritos();

  // --- COMPONENTES DE RENDERIZADO ---

  const renderItemVino = (item) => (
    <TouchableOpacity 
      activeOpacity={0.9}
      style={estilos.cardItem}
      onPress={() => navigation.navigate('WineDetailScreen', { wineId: item.id })}
    >
      <View style={estilos.iconWrapper}>
        <MaterialCommunityIcons name="bottle-wine" size={32} color={WINE_RED} />
      </View>
      <View style={estilos.infoWrapper}>
        <Text style={estilos.nombreItem} numberOfLines={1}>{item.nombre}</Text>
        <Text style={estilos.subtituloItem}>{item.bodega}</Text>
        <Text style={estilos.detalleExtra}>{item.moneda} {item.precio}</Text>
      </View>
      <TouchableOpacity 
        style={estilos.btnDelete} 
        onPress={() => removeFavoriteVino(item.id)}
      >
        <Ionicons name="trash-outline" size={22} color="#E74C3C" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderItemReceta = (item) => (
    <View style={estilos.cardItem}>
      <View style={[estilos.iconWrapper, { backgroundColor: '#F9F4F4' }]}>
        <MaterialCommunityIcons name="silverware-clean" size={28} color={GOLD} />
      </View>
      <View style={estilos.infoWrapper}>
        <Text style={estilos.nombreItem} numberOfLines={1}>{item.nombre}</Text>
        <Text style={estilos.subtituloItem}>{item.tipo}</Text>
        <View style={estilos.badgeDificultad}>
          <Text style={estilos.textoDificultad}>{item.dificultad}</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={estilos.btnDelete} 
        onPress={() => removeFavoriteReceta(item.id)}
      >
        <Ionicons name="trash-outline" size={22} color="#E74C3C" />
      </TouchableOpacity>
    </View>
  );

  const renderItemAroAro = (item) => (
    <View style={[estilos.cardItem, estilos.cardAro]}>
      <View style={{ flex: 1 }}>
        <MaterialCommunityIcons name="format-quote-open" size={24} color={GOLD} />
        <Text style={estilos.textoVerso}>{item.verso}</Text>
        <View style={estilos.aroFooter}>
          <View style={estilos.regionBadge}>
            <MaterialCommunityIcons name="map-marker" size={12} color={GOLD} />
            <Text style={estilos.regionTexto}>{item.region}</Text>
          </View>
          <TouchableOpacity onPress={() => removeFavoriteAroAro(item.id)}>
            <Ionicons name="trash-outline" size={20} color="#E74C3C" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={estilos.container}>
      {/* Header Premium */}
      <View style={estilos.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={estilos.tituloHeader}>Bodega Personal</Text>
      </View>

      {/* Selector de Tabs (Pestañas) Responsivo */}
      <View style={estilos.tabContainer}>
        <TabButton 
          label="Vinos" 
          icon="bottle-wine" 
          active={tabActiva === 'vinos'} 
          onPress={() => setTabActiva('vinos')}
          color={WINE_RED}
        />
        <TabButton 
          label="Recetas" 
          icon="chef-hat" 
          active={tabActiva === 'recetas'} 
          onPress={() => setTabActiva('recetas')}
          color={WINE_RED}
        />
        <TabButton 
          label="Aro Aros" 
          icon="music-clef-treble" 
          active={tabActiva === 'aros'} 
          onPress={() => setTabActiva('aros')}
          color={WINE_RED}
        />
      </View>

      {/* Listado Principal */}
      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={[estilos.scrollLista, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          if (tabActiva === 'vinos') return renderItemVino(item);
          if (tabActiva === 'recetas') return renderItemReceta(item);
          if (tabActiva === 'aros') return renderItemAroAro(item);
        }}
        ListEmptyComponent={
          <View style={estilos.emptyState}>
            <MaterialCommunityIcons name="heart-broken" size={80} color="#DDD" />
            <Text style={estilos.emptyText}>No has guardado nada en esta categoría todavía.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

// Componente pequeño para los botones de pestañas
const TabButton = ({ label, icon, active, onPress, color }) => (
  <TouchableOpacity 
    onPress={onPress}
    style={[styles.tab, active && { backgroundColor: '#FDF2F2', borderColor: color }]}
  >
    <MaterialCommunityIcons name={icon} size={20} color={active ? color : '#999'} />
    <Text style={[styles.tabLabel, { color: active ? color : '#999' }]}>{label}</Text>
  </TouchableOpacity>
);

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFCFB' },
  header: {
    backgroundColor: '#722F37',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 8,
  },
  tituloHeader: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginLeft: 15 },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 15,
    marginVertical: 20,
    gap: 10,
  },
  scrollLista: { paddingHorizontal: 20, paddingTop: 10 },
  cardItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 15,
    backgroundColor: '#F9F9F9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },
  infoWrapper: { flex: 1, marginLeft: 15 },
  nombreItem: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  subtituloItem: { fontSize: 12, color: '#888', marginTop: 2 },
  detalleExtra: { fontSize: 14, fontWeight: 'bold', color: '#722F37', marginTop: 5 },
  btnDelete: { padding: 10 },
  
  // Aro Aro específico
  cardAro: { borderLeftWidth: 5, borderLeftColor: '#C5A059', paddingVertical: 20 },
  textoVerso: { fontSize: 16, fontStyle: 'italic', color: '#444', lineHeight: 24, marginVertical: 10 },
  aroFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  regionBadge: { flexDirection: 'row', alignItems: 'center' },
  regionTexto: { fontSize: 11, fontWeight: 'bold', color: '#C5A059', marginLeft: 5, textTransform: 'uppercase' },

  badgeDificultad: {
    alignSelf: 'flex-start',
    backgroundColor: '#722F3710',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
    marginTop: 5,
  },
  textoDificultad: { fontSize: 10, color: '#722F37', fontWeight: 'bold' },

  emptyState: { alignItems: 'center', marginTop: 100, paddingHorizontal: 40 },
  emptyText: { color: '#AAA', textAlign: 'center', marginTop: 20, fontSize: 15, lineHeight: 22 }
});

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 15,
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: '#EEE',
    gap: 8,
  },
  tabLabel: { fontSize: 12, fontWeight: '800' }
});

export default FavoritesScreen;