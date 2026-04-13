// src/screens/MusicListScreen.js
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Linking,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// IMPORTACIÓN DE DATOS
import { musicaData } from '../data/musicaData'; 

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IS_IOS = Platform.OS === 'ios';

// Paleta de colores premium Tarija
const WINE_RED = '#7A2E43';
const GOLD = '#C9A55D';
const PAPER = '#FFFCF5';
const SOFT_BG = '#F8F3E9';

const MusicListScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [busqueda, setBusqueda] = useState('');

  // Lógica de búsqueda
  const cancionesFiltradas = useMemo(() => {
    return musicaData.filter((item) =>
      item.titulo.toLowerCase().includes(busqueda.toLowerCase())
    );
  }, [busqueda]);

  const renderMusicaItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={() => navigation.navigate('MusicDetail', { song: item })}
    >
      <View style={styles.cardContent}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="music-clef-treble" size={26} color={GOLD} />
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.tituloCancion} numberOfLines={1}>{item.titulo}</Text>
          <View style={styles.tagRow}>
            <MaterialCommunityIcons name="music-note" size={12} color={GOLD} />
            <Text style={styles.tagTexto}>Letra Tradicional</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward-circle" size={30} color={WINE_RED} />
      </View>
    </TouchableOpacity>
  );

  return (
    // 1. SafeAreaView con flex: 1 para ocupar toda la pantalla
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* 2. LinearGradient para el fondo completo */}
      <LinearGradient colors={[WINE_RED, '#3A2618']} style={styles.mainGradient}>
        
        {/* 3. KeyboardAvoidingView para que el buscador no tenga problemas */}
        <KeyboardAvoidingView 
          behavior={IS_IOS ? 'padding' : 'height'} 
          style={{ flex: 1 }}
        >
          
          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backBtn} 
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={26} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Cancionero</Text>
              <Text style={styles.headerSub}>Tradición Chapaca</Text>
            </View>
          </View>

          {/* BUSCADOR */}
          <View style={styles.searchContainer}>
            <View style={styles.searchInner}>
              <Ionicons name="search" size={20} color={GOLD} />
              <TextInput
                style={styles.searchInput}
                placeholder="Buscar cueca, copla..."
                placeholderTextColor="#999"
                value={busqueda}
                onChangeText={setBusqueda}
              />
              {busqueda.length > 0 && (
                <TouchableOpacity onPress={() => setBusqueda('')}>
                  <Ionicons name="close-circle" size={20} color="#CCC" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* 4. CUERPO BLANCO/CREMA CON LISTA */}
          <View style={styles.bodyContainer}>
            <FlatList
              data={cancionesFiltradas}
              renderItem={renderMusicaItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              // ESTO EVITA QUE EL MENÚ TAPE EL CONTENIDO:
              contentContainerStyle={[
                styles.listContent, 
                { paddingBottom: 130 } 
              ]}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <MaterialCommunityIcons name="music-note-off" size={60} color="#DDD" />
                  <Text style={styles.emptyText}>No se encontró "{busqueda}"</Text>
                  <TouchableOpacity 
                    style={styles.googleBtn}
                    onPress={() => Linking.openURL(`https://www.google.com/search?q=${busqueda}+cueca+tarijeña+letra`)}
                  >
                    <Text style={styles.googleBtnText}>Buscar en Google</Text>
                  </TouchableOpacity>
                </View>
              }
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
  mainGradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
  },
  headerSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInner: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  bodyContainer: {
    flex: 1,
    backgroundColor: SOFT_BG,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    overflow: 'hidden',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 25,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginBottom: 15,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: '#EEE',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(122, 46, 67, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 15,
  },
  tituloCancion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3A2618',
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  tagTexto: {
    fontSize: 11,
    color: GOLD,
    fontWeight: '700',
    marginLeft: 5,
    textTransform: 'uppercase',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: 40,
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 20,
  },
  googleBtn: {
    backgroundColor: WINE_RED,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  googleBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
  }
});

export default MusicListScreen;