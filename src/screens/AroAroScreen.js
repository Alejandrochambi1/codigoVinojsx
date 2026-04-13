// src/screens/AroAroScreen.js
import React, { useState, useMemo, useContext } from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
  Platform,
  StatusBar,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // Añadido

// Importaciones de tu proyecto
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { AuthContext } from '../context/AuthContext';
import { aroAroData } from '../data/aroAroData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IS_IOS = Platform.OS === 'ios';

const AroAroScreen = ({ navigation }) => {
  const { colores } = useTheme();
  const { usuario, toggleFavoriteAroAro } = useContext(AuthContext);
  const [filtroCategoria, setFiltroCategoria] = useState('todas');
  const [searchText, setSearchText] = useState('');

  // Paleta de colores
  const WINE_RED = '#7A2E43';
  const GOLD = '#C9A55D';
  const PAPER = '#FFFCF5';
  const DARK_BROWN = '#3A2618';
  const SOFT_RED = '#E6D4D9';

  const categorias = [
    { id: 'todas', label: 'Todos', icon: 'apps' },
    { id: 'amor', label: 'Amor', icon: 'heart' },
    { id: 'humor', label: 'Humor', icon: 'emoticon-lol-outline' },
    { id: 'travieso', label: 'Picante', icon: 'fire' },
    { id: 'trabajo', label: 'Trabajo', icon: 'hand-okay' },
    { id: 'ingenio', label: 'Ingenio', icon: 'lightbulb-on' },
  ];

  const versosFiltrados = useMemo(() => {
    let filtered = filtroCategoria === 'todas' 
      ? aroAroData 
      : aroAroData.filter(v => v.categoria === filtroCategoria);
    
    if (searchText.trim() !== '') {
      const searchLower = searchText.toLowerCase();
      filtered = filtered.filter(v => 
        v.verso.toLowerCase().includes(searchLower) ||
        v.region.toLowerCase().includes(searchLower)
      );
    }
    return filtered;
  }, [filtroCategoria, searchText]);

  const renderVersoCard = ({ item }) => {
    const isFav = usuario?.aroArosFavoritos?.includes(item.id);
    const categoriaInfo = categorias.find(c => c.id === item.categoria);

    return (
      <View style={styles.versoCard}>
        <MaterialCommunityIcons name="format-quote-open" size={24} color={WINE_RED} style={styles.quoteIcon} />
        <Text style={styles.versoTexto}>{item.verso}</Text>
        <View style={styles.infoRow}>
          <View style={styles.badge}>
            <FontAwesome5 name="map-marker-alt" size={10} color={WINE_RED} />
            <Text style={styles.badgeText}>{item.region}</Text>
          </View>
          <TouchableOpacity
            onPress={() => toggleFavoriteAroAro(item.id)}
            style={[styles.btnFav, { backgroundColor: isFav ? WINE_RED : 'transparent' }]}
          >
            <Ionicons name={isFav ? "heart" : "heart-outline"} size={18} color={isFav ? "#FFF" : WINE_RED} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    // 1. SafeAreaView con flex: 1
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* 2. LinearGradient de fondo para toda la pantalla */}
      <LinearGradient colors={[WINE_RED, DARK_BROWN]} style={styles.gradient}>
        
        {/* 3. KeyboardAvoidingView para que el buscador no se tape */}
        <KeyboardAvoidingView 
          behavior={IS_IOS ? 'padding' : 'height'} 
          style={{ flex: 1 }}
        >
          
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                <Ionicons name="chevron-back" size={24} color="#FFF" />
              </TouchableOpacity>
              <View>
                <Text style={styles.headerTitle}>Aro Aros</Text>
                <Text style={styles.headerSub}>{versosFiltrados.length} versos tradicionales</Text>
              </View>
            </View>

            {/* BUSCADOR */}
            <View style={styles.searchBar}>
              <Ionicons name="search" size={20} color={WINE_RED} />
              <TextInput
                style={styles.searchInput}
                placeholder="Buscar tradición..."
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
          </View>

          {/* CUERPO BLANCO (La "hoja" que sube) */}
          <View style={styles.bodyContainer}>
            
            {/* Chips de Categorías */}
            <View style={{ height: 60 }}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipScroll}>
                {categorias.map(cat => (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setFiltroCategoria(cat.id)}
                    style={[styles.chip, filtroCategoria === cat.id && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, filtroCategoria === cat.id && styles.chipTextActive]}>{cat.label}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* LISTA CON FLEXGROW Y PADDING INFERIOR PARA EL MENÚ */}
            <FlatList
              data={versosFiltrados}
              keyExtractor={item => item.id.toString()}
              renderItem={renderVersoCard}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={<Text style={styles.emptyText}>No se encontraron versos.</Text>}
            />
          </View>

        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#7A2E43',
  },
  gradient: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
  },
  headerSub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
  },
  searchBar: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  bodyContainer: {
    flex: 1, // Ocupa el resto de la pantalla
    backgroundColor: '#FFFCF5', // Color PAPER
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingTop: 20,
  },
  chipScroll: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E6D4D9',
  },
  chipActive: {
    backgroundColor: '#7A2E43',
    borderColor: '#7A2E43',
  },
  chipText: {
    color: '#7A2E43',
    fontWeight: 'bold',
    fontSize: 13,
  },
  chipTextActive: {
    color: '#FFF',
  },
  listContent: {
    flexGrow: 1, // Importante
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 120, // <--- CLAVE: Evita que el Tab Navigator tape el contenido
  },
  versoCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  versoTexto: {
    fontSize: 16,
    color: '#3A2618',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
    marginVertical: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F3E9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    color: '#7A2E43',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  btnFav: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#7A2E43',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  }
});

export default AroAroScreen;