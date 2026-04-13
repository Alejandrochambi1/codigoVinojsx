import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  View, StyleSheet, Text, FlatList, TouchableOpacity, ScrollView, 
  Image, ActivityIndicator, Dimensions, RefreshControl, StatusBar 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Firebase
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../api/firebaseConfig';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Paleta Premium - Fondo Blanco
const WINE_RED = '#7A2E43';
const GOLD = '#C9A55D';
const WHITE = '#FFFFFF'; // Fondo blanco puro
const LIGHT_GRAY = '#F9F9F9'; // Para el fondo de la imagen

const tiposVino = [
  { id: 'todos', label: 'Todos' },
  { id: 'Tinto', label: 'Tintos' },
  { id: 'Blanco', label: 'Blancos' },
  { id: 'Rosado', label: 'Rosados' },
  { id: 'Singani', label: 'Singanis' },
];

const WinesScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [vinos, setVinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [tipoSeleccionado, setTipoSeleccionado] = useState('todos');

  const fetchVinos = async () => {
    try {
      const q = query(collection(db, "wines"), orderBy("nombre", "asc"));
      const querySnapshot = await getDocs(q);
      const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setVinos(docs);
    } catch (error) {
      console.error("Error Firebase:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchVinos(); }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchVinos();
  }, []);

  const vinosFiltrados = useMemo(() => {
    if (tipoSeleccionado === 'todos') return vinos;
    return vinos.filter(v => v.tipo?.toLowerCase() === tipoSeleccionado.toLowerCase());
  }, [tipoSeleccionado, vinos]);

  const renderWineItem = ({ item }) => {
    const accentColor = item.tipo?.toLowerCase() === 'tinto' ? WINE_RED : GOLD;
    const imgUri = item.imagenes?.[0] || item.imagen || 'https://via.placeholder.com/400x600';

    return (
      <TouchableOpacity 
        activeOpacity={0.9} 
        style={estilos.wineCard}
        onPress={() => navigation.navigate('WineDetailScreen', { wineId: item.id })}
      >
        {/* Contenedor de Imagen Optimizado para Botellas Completas */}
        <View style={estilos.imageWrapper}>
          <Image 
            source={{ uri: imgUri }} 
            style={estilos.wineImage} 
            resizeMode="contain" // MUESTRA LA IMAGEN COMPLETA
          />
          
          <LinearGradient colors={[WINE_RED, '#4A1525']} style={estilos.priceBadge}>
            <Text style={estilos.priceText}>{item.moneda || 'Bs'} {item.precio}</Text>
          </LinearGradient>
        </View>
        
        <View style={estilos.infoWrapper}>
          <View style={estilos.rowBetween}>
            <Text style={estilos.wineName} numberOfLines={1}>{item.nombre}</Text>
            <View style={estilos.ratingTag}>
              <Ionicons name="star" size={12} color={GOLD} />
              <Text style={estilos.ratingValue}>{item.rating || '5.0'}</Text>
            </View>
          </View>

          <View style={estilos.wineryRow}>
            <MaterialCommunityIcons name="fruit-grapes" size={16} color={GOLD} />
            <Text style={estilos.wineryName} numberOfLines={1}>{item.bodega}</Text>
          </View>

          <Text style={estilos.description} numberOfLines={2}>{item.descripcion}</Text>

          <View style={estilos.footerCard}>
             <View style={[estilos.typeTag, { backgroundColor: accentColor + '15' }]}>
                <Text style={[estilos.typeTagText, { color: accentColor }]}>{item.tipo?.toUpperCase()}</Text>
             </View>
             <View style={estilos.btnMore}>
                <Text style={estilos.btnMoreText}>Ver más</Text>
                <Ionicons name="chevron-forward" size={14} color={WINE_RED} />
             </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) return (
    <View style={estilos.center}>
      <ActivityIndicator size="large" color={WINE_RED} />
      <Text style={estilos.loadingTxt}>CARGANDO LA CAVA...</Text>
    </View>
  );

  return (
    <View style={estilos.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      
      <LinearGradient colors={[WINE_RED, '#5A1E29']} style={[estilos.header, { paddingTop: insets.top + 10 }]}>
        <View style={estilos.headerInner}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={estilos.roundBtn}>
            <Ionicons name="chevron-back" size={26} color="#FFF" />
          </TouchableOpacity>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={estilos.headerTitle}>Nuestra Cava</Text>
            <Text style={estilos.headerSubtitle}>{vinosFiltrados.length} Vinos Exclusivos</Text>
          </View>
          <View style={{ width: 45 }} />
        </View>
      </LinearGradient>

      <View style={estilos.filterArea}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={estilos.filterScroll}>
          {tiposVino.map((cat) => (
            <TouchableOpacity 
              key={cat.id} 
              onPress={() => setTipoSeleccionado(cat.id)}
              style={[estilos.chip, tipoSeleccionado === cat.id && estilos.chipActive]}
            >
              <Text style={[estilos.chipText, tipoSeleccionado === cat.id && estilos.chipTextActive]}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList 
        data={vinosFiltrados} 
        renderItem={renderWineItem} 
        keyExtractor={(item) => item.id} 
        contentContainerStyle={[estilos.list, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={WINE_RED} />}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: WHITE },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: WHITE },
  loadingTxt: { marginTop: 10, color: WINE_RED, fontWeight: 'bold' },
  
  header: { paddingBottom: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 10 },
  headerInner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#FFF', letterSpacing: 0.5 },
  headerSubtitle: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
  roundBtn: { width: 45, height: 45, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },

  filterArea: { marginVertical: 15 },
  filterScroll: { paddingHorizontal: 20 },
  chip: { 
    paddingHorizontal: 20, 
    paddingVertical: 10, 
    borderRadius: 25, 
    marginRight: 10, 
    backgroundColor: '#FFF', 
    borderWidth: 1, 
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5
  },
  chipActive: { backgroundColor: GOLD, borderColor: GOLD },
  chipText: { fontSize: 13, fontWeight: '700', color: '#888' },
  chipTextActive: { color: '#FFF' },

  list: { paddingHorizontal: 20 },
  wineCard: { 
    backgroundColor: '#FFF', 
    borderRadius: 25, 
    marginBottom: 25, 
    overflow: 'hidden', 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: '#F5F5F5'
  },
  imageWrapper: { 
    width: '100%', 
    height: 300, // Altura mayor para botellas rectangulares
    backgroundColor: LIGHT_GRAY, // Fondo suave para que la imagen contenida luzca mejor
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10
  },
  wineImage: { 
    width: '100%', 
    height: '100%',
  },
  priceBadge: { 
    position: 'absolute', 
    top: 15, 
    right: 15, 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 12,
    elevation: 5 
  },
  priceText: { color: '#FFF', fontWeight: '900', fontSize: 16 },

  infoWrapper: { padding: 20 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  wineName: { fontSize: 20, fontWeight: '900', color: '#1A1A1A', flex: 1, marginRight: 10 },
  ratingTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  ratingValue: { fontSize: 13, fontWeight: 'bold', color: '#A67C00', marginLeft: 4 },
  
  wineryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  wineryName: { fontSize: 15, color: GOLD, fontWeight: '700', marginLeft: 6, flex: 1 },
  
  description: { fontSize: 13, color: '#666', lineHeight: 19, marginBottom: 15 },
  
  footerCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 15, 
    borderTopWidth: 1, 
    borderTopColor: '#F0F0F0' 
  },
  typeTag: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },
  typeTagText: { fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },
  btnMore: { flexDirection: 'row', alignItems: 'center' },
  btnMoreText: { color: WINE_RED, fontWeight: '800', fontSize: 14, marginRight: 4 }
});

export default WinesScreen;