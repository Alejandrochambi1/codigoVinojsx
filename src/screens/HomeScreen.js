import React, { useContext, useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
  ImageBackground,
  StatusBar,
  Platform,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// --- CONEXIÓN FIREBASE ---
import { collection, query, limit, getDocs } from 'firebase/firestore';
import { db } from '../api/firebaseConfig';

// Contexto y Estilos
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { AuthContext } from '../context/AuthContext';
import { bodegasData } from '../data/bodegasData'; 

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Paleta de Colores
const WINE_RED = '#8B3A4D';
const DARK_RED = '#6A2938';
const GOLD = '#D4AF37';
const WARM_ORANGE = '#FF7E5F';
const CREAM = '#FFF9F0';
const SOFT_BEIGE = '#F5EDE3';
const DARK_OVERLAY = 'rgba(0,0,0,0.85)';
const TEXT_DARK = '#3A2518';

const HomeScreen = ({ navigation }) => {
  const { colores } = useTheme();
  const { t } = useTranslation();
  const { usuario } = useContext(AuthContext);
  const insets = useSafeAreaInsets();
  
  const [featuredWines, setFeaturedWines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');
  const [featuredBodegas, setFeaturedBodegas] = useState([]);
  const [showWelcome, setShowWelcome] = useState(true);
  
  const scrollY = useRef(new Animated.Value(0)).current;
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    fetchInitialData();
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('¡Buenos días!');
    else if (hour < 19) setGreeting('¡Buenas tardes!');
    else setGreeting('¡Buenas noches!');
    
    // Seleccionar bodegas destacadas
    const destacadas = bodegasData
      .filter(b => b.destacada || b.rating >= 4.5)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
    
    if (destacadas.length > 0) {
      setFeaturedBodegas(destacadas);
    } else {
      setFeaturedBodegas(bodegasData.slice(0, 4));
    }
    
    setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const winesSnap = await getDocs(query(collection(db, "wines"), limit(8)));
      
      if (!winesSnap.empty) {
        const winesList = winesSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        const sortedWines = winesList.sort((a, b) => {
          if (a.destacado && !b.destacado) return -1;
          if (!a.destacado && b.destacado) return 1;
          return (b.rating || 0) - (a.rating || 0);
        });
        
        setFeaturedWines(sortedWines);
      }
    } catch (error) {
      console.log("Error cargando la cava desde Firebase:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderVino = ({ item }) => {
    const imageUrl = item.imagenes?.[0] || item.imagen;
    
    return (
      <TouchableOpacity 
        activeOpacity={0.9}
        style={estilos.premiumWineCard} 
        onPress={() => navigation.navigate('WinesTab', { 
          screen: 'WineDetailScreen', 
          params: { wineId: item.id } 
        })}
      >
        <ImageBackground 
          source={{ uri: imageUrl }} 
          style={estilos.fullImg}
          resizeMode="contain"
          imageStyle={estilos.wineImageStyle}
        >
          <LinearGradient 
            colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.85)']} 
            style={estilos.cardGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          >
            {item.destacado && (
              <View style={estilos.featuredBadge}>
                <MaterialIcons name="star" size={14} color="#FFF" />
                <Text style={estilos.featuredBadgeText}>Destacado</Text>
              </View>
            )}
            
            <View style={estilos.wineInfoContainer}>
              <View style={estilos.wineHeader}>
                <Text style={estilos.wineTitle} numberOfLines={1}>{item.nombre}</Text>
                <View style={estilos.ratingContainer}>
                  <Ionicons name="star" size={16} color={GOLD} />
                  <Text style={estilos.ratingText}>{item.rating || '5.0'}</Text>
                </View>
              </View>
              
              <Text style={estilos.winerySubtitle} numberOfLines={1}>
                {item.bodega || 'Bodega Tarijeña'}
              </Text>
              
              <Text style={estilos.wineRegion} numberOfLines={2}>
                {item.region || 'Valle Central de Tarija'} • {item.anada || '2022'}
              </Text>
              
              <View style={estilos.cardFooter}>
                <Text style={estilos.cardPrice}>
                  {item.moneda || 'Bs'} {formatPrice(item.precio)}
                </Text>
                <View style={estilos.wineTypeBadge}>
                  <Text style={estilos.wineTypeText}>
                    {item.tipo?.toUpperCase() || 'TINTO'}
                  </Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  const renderBodega = ({ item }) => (
    <TouchableOpacity 
      activeOpacity={0.9}
      style={estilos.premiumBodegaCard} 
      onPress={() => navigation.navigate('BodegaDetailScreen', { bodegaId: item.id })}
    >
      <ImageBackground 
        source={{ uri: item.imagenes?.[0] || item.imagen }} 
        style={estilos.bodegaImg}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={estilos.bodegaImgGradient}
        >
          <View style={estilos.bodegaBadge}>
            <MaterialIcons name="star" size={14} color={GOLD} />
            <Text style={estilos.bodegaBadgeText}>Destacada</Text>
          </View>
          
          <View style={estilos.bodegaTitleOverlay}>
            <Text style={estilos.bodegaTitleOverlayText}>{item.nombre}</Text>
            <View style={estilos.bodegaRating}>
              <Ionicons name="star" size={14} color={GOLD} />
              <Text style={estilos.bodegaRatingText}>{item.rating || '4.8'}</Text>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
      
      <View style={estilos.bodegaInfo}>
        <Text style={estilos.bodegaSubtitle} numberOfLines={2}>
          {item.slogan || 'Tradición y calidad en cada cosecha'}
        </Text>
        
        <View style={estilos.locRow}>
          <Ionicons name="location" size={16} color={WINE_RED} />
          <Text style={estilos.locText} numberOfLines={1}>
            {item.ubicacion?.direccion || item.ubicacion || 'Tarija, Bolivia'}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={estilos.bodegaButton}
          onPress={() => navigation.navigate('BodegaDetailScreen', { bodegaId: item.id })}
        >
          <Text style={estilos.bodegaButtonText}>Ver bodega</Text>
          <MaterialIcons name="arrow-forward" size={16} color={WINE_RED} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const formatPrice = (price) => {
    if (!price) return '0';
    return parseFloat(price).toLocaleString('es-BO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <View style={estilos.mainWrapper}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {showWelcome && (
        <View style={estilos.welcomeOverlay}>
          <LinearGradient
            colors={['rgba(139, 58, 77, 0.95)', 'rgba(212, 175, 55, 0.9)']}
            style={estilos.welcomeGradient}
          >
            <MaterialIcons name="wine-bar" size={80} color="#FFF" />
            <Text style={estilos.welcomeTitle}>¡Bienvenido a Tarija!</Text>
            <Text style={estilos.welcomeText}>
              Donde la hospitalidad es tan generosa{'\n'}como nuestros vinos
            </Text>
          </LinearGradient>
        </View>
      )}
      
      <SafeAreaView style={estilos.safeArea} edges={['top']}>
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={estilos.scrollContent}
          bounces={true}
        >
          
          {/* HERO SECTION */}
          <ImageBackground 
            source={{ uri: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop' }} 
            style={estilos.hero}
            resizeMode="cover"
          >
            <LinearGradient 
              colors={[DARK_OVERLAY, 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']} 
              style={estilos.heroGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
            >
              <View style={estilos.headerContainer}>
                <View style={estilos.userInfo}>
                  <Text style={estilos.greet}>{greeting}</Text>
                  <Text style={estilos.user} numberOfLines={1}>
                    {usuario?.nombre?.split(' ')[0] || 'Amigo del Vino'}
                  </Text>
                </View>
                <TouchableOpacity 
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('ProfileTab')}
                  style={estilos.profileButton}
                >
                  <MaterialIcons name="account-circle" size={48} color="#FFF" />
                </TouchableOpacity>
              </View>

              <View style={estilos.heroContent}>
                <Text style={estilos.heroTitle}>
                  Ruta del Vino{'\n'}Tarijeño
                </Text>
                <Text style={estilos.heroSubtitle}>
                  Donde cada botella cuenta una historia{'\n'}y cada persona te recibe como familia
                </Text>
                
                <TouchableOpacity 
                  style={estilos.exploreButton}
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('ExplorerScreen')}
                >
                  <MaterialIcons name="explore" size={22} color="#FFF" />
                  <Text style={estilos.exploreButtonText}>Explorar Rutas</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </ImageBackground>

          {/* NAVEGACIÓN RÁPIDA */}
          <View style={estilos.navSection}>
            <Text style={estilos.navSectionTitle}>Descubre Tarija</Text>
            <View style={estilos.navRow}>
              <TouchableOpacity 
                style={estilos.navBtn} 
                activeOpacity={0.8}
                onPress={() => navigation.navigate('ExplorerScreen')}
              >
                <View style={[estilos.navIconContainer, { backgroundColor: WINE_RED + '15' }]}>
                  <MaterialIcons name="map" size={26} color={WINE_RED} />
                </View>
                <Text style={estilos.navLabel}>Rutas</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={estilos.navBtn} 
                activeOpacity={0.8}
                onPress={() => navigation.navigate('BodegasScreen')}
              >
                <View style={[estilos.navIconContainer, { backgroundColor: GOLD + '15' }]}>
                  <MaterialIcons name="storefront" size={26} color={GOLD} />
                </View>
                <Text style={estilos.navLabel}>Bodegas</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={estilos.navBtn} 
                activeOpacity={0.8}
                onPress={() => navigation.navigate('CultureTab')}
              >
                <View style={[estilos.navIconContainer, { backgroundColor: WARM_ORANGE + '15' }]}>
                  <MaterialIcons name="celebration" size={26} color={WARM_ORANGE} />
                </View>
                <Text style={estilos.navLabel}>Cultura</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* SECCIÓN BODEGAS DESTACADAS */}
          <View style={estilos.sectionContainer}>
            <View style={estilos.sectionHeader}>
              <View>
                <Text style={estilos.sectionTitle}>Bodegas Recomendadas</Text>
                <Text style={estilos.sectionSubtitle}>
                  Las mejores bodegas de Tarija
                </Text>
              </View>
              <TouchableOpacity 
                style={estilos.seeAllButton}
                onPress={() => navigation.navigate('BodegasScreen')}
              >
                <Text style={estilos.seeAll}>Ver todas</Text>
                <MaterialIcons name="chevron-right" size={20} color={GOLD} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={featuredBodegas}
              renderItem={renderBodega}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={estilos.horizontalListContent}
              ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
              snapToInterval={SCREEN_WIDTH * 0.8 + 16}
              decelerationRate="fast"
              snapToAlignment="center"
            />
          </View>

          {/* BANNER INFORMATIVO */}
          <View style={estilos.bannerContainer}>
            <ImageBackground 
              source={{ uri: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop' }} 
              style={estilos.factBg}
              resizeMode="cover"
            >
              <LinearGradient 
                colors={['rgba(139, 58, 77, 0.85)', 'rgba(107, 45, 60, 0.95)']} 
                style={estilos.factOverlay}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              >
                <View style={estilos.factHeader}>
                  <MaterialIcons name="info" size={24} color={GOLD} />
                  <Text style={estilos.factSubtitle}>Sabías que...</Text>
                </View>
                <Text style={estilos.factTitle}>Vinos de Altura</Text>
                <Text style={estilos.factText}>
                  Los viñedos tarijeños se cultivan entre 1.700 y 2.400 metros sobre el nivel del mar, 
                  otorgando una acidez única y aromas intensos.
                </Text>
              </LinearGradient>
            </ImageBackground>
          </View>

          {/* SECCIÓN VINOS DESDE LA NUBE */}
          <View style={estilos.sectionContainer}>
            <View style={estilos.sectionHeader}>
              <View>
                <Text style={estilos.sectionTitle}>Colección Premium</Text>
                <Text style={estilos.sectionSubtitle}>
                  Directo desde nuestra bodega digital
                </Text>
              </View>
              <TouchableOpacity 
                style={estilos.seeAllButton}
                onPress={() => navigation.navigate('WinesTab')}
              >
                <Text style={estilos.seeAll}>Ver catálogo</Text>
                <MaterialIcons name="chevron-right" size={20} color={GOLD} />
              </TouchableOpacity>
            </View>

            {loading ? (
              <View style={estilos.loadingContainer}>
                <ActivityIndicator color={WINE_RED} size="large" />
                <Text style={estilos.loadingText}>Cargando colección...</Text>
              </View>
            ) : featuredWines.length === 0 ? (
              <View style={estilos.emptyState}>
                <MaterialIcons name="wine-bar" size={64} color={GOLD} />
                <Text style={estilos.emptyStateTitle}>Próximamente</Text>
              </View>
            ) : (
              <FlatList
                data={featuredWines}
                renderItem={renderVino}
                keyExtractor={item => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={estilos.horizontalListContent}
                ItemSeparatorComponent={() => <View style={{ width: 20 }} />}
                snapToInterval={SCREEN_WIDTH * 0.85 + 20}
                decelerationRate="fast"
                snapToAlignment="center"
              />
            )}
          </View>

          {/* FOOTER */}
          <View style={[estilos.footer, { paddingBottom: insets.bottom + 40 }]}>
            <Text style={estilos.footerText}>
              © 2024 Rutas del Vino Tarija • Todos los derechos reservados
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const estilos = StyleSheet.create({
  // CONTAINERS PRINCIPALES - FLEX CORRECTO
  mainWrapper: { 
    flex: 1, 
    backgroundColor: CREAM 
  },
  safeArea: { 
    flex: 1 
  },
  scrollContent: { 
    flexGrow: 1 
  },
  
  // WELCOME OVERLAY
  welcomeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  welcomeTitle: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: '900',
    marginTop: 20,
    textAlign: 'center',
  },
  welcomeText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },
  
  // HERO SECTION
  hero: { 
    width: '100%', 
    height: SCREEN_HEIGHT * 0.5 
  },
  heroGradient: { 
    flex: 1, 
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 30,
  },
  userInfo: {
    flex: 1,
  },
  greet: { 
    color: GOLD, 
    fontSize: 12, 
    fontWeight: '700', 
    textTransform: 'uppercase', 
    letterSpacing: 1,
    marginBottom: 4,
  },
  user: { 
    color: '#FFF', 
    fontSize: 28, 
    fontWeight: '900',
  },
  profileButton: {
    padding: 4,
  },
  heroContent: {
    marginTop: 'auto',
    marginBottom: 40,
  },
  heroTitle: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: '900',
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
    lineHeight: 40,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 24,
    lineHeight: 22,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GOLD,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 25,
    alignSelf: 'flex-start',
    minWidth: 180,
  },
  exploreButtonText: {
    color: DARK_RED,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  
  // NAV SECTION
  navSection: {
    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    marginTop: -20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  navSectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: TEXT_DARK,
    marginBottom: 20,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navBtn: {
    alignItems: 'center',
    width: (SCREEN_WIDTH - 48) / 3 - 10,
  },
  navIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  
  // SECTIONS GENERAL
  sectionContainer: {
    paddingTop: 40,
    paddingHorizontal: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: TEXT_DARK,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAll: {
    color: GOLD,
    fontWeight: '700',
    fontSize: 14,
    marginRight: 4,
  },
  horizontalListContent: {
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  
  // BODEGA CARDS
  premiumBodegaCard: {
    width: SCREEN_WIDTH * 0.8,
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  bodegaImg: {
    width: '100%',
    height: 160,
  },
  bodegaImgGradient: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  bodegaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  bodegaBadgeText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  bodegaTitleOverlay: {
    marginTop: 'auto',
  },
  bodegaTitleOverlayText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  bodegaRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bodegaRatingText: {
    color: GOLD,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
  bodegaInfo: {
    padding: 16,
  },
  bodegaSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
    lineHeight: 16,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
    flex: 1,
  },
  bodegaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(139, 58, 77, 0.1)',
    paddingVertical: 10,
    borderRadius: 20,
  },
  bodegaButtonText: {
    color: WINE_RED,
    fontSize: 13,
    fontWeight: '700',
    marginRight: 6,
  },
  
  // BANNER
  bannerContainer: {
    paddingHorizontal: 24,
    marginTop: 40,
  },
  factBg: {
    height: 220,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  factOverlay: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  factSubtitle: {
    color: GOLD,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 8,
  },
  factTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 10,
  },
  factText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  
  // WINE CARDS - IMAGEN COMPLETA
  premiumWineCard: {
    width: SCREEN_WIDTH * 0.85,
    height: 340,
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    backgroundColor: '#000', // Fondo negro para bordes
  },
  fullImg: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  wineImageStyle: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain', // Muestra la imagen completa
  },
  cardGradient: {
    padding: 20,
    paddingTop: 40, // Más espacio arriba para la imagen
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: GOLD,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 10,
    position: 'absolute',
    top: 15,
    left: 15,
  },
  featuredBadgeText: {
    color: DARK_RED,
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  wineInfoContainer: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 15,
    padding: 15,
    marginTop: 'auto',
  },
  wineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  wineTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    flex: 1,
    marginRight: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ratingText: {
    color: '#FFF',
    fontWeight: '700',
    marginLeft: 4,
    fontSize: 13,
  },
  winerySubtitle: {
    color: GOLD,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  wineRegion: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginBottom: 12,
    lineHeight: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  cardPrice: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '900',
  },
  wineTypeBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  wineTypeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  
  // LOADING
  loadingContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  loadingText: {
    color: WINE_RED,
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  
  // EMPTY STATE
  emptyState: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: SOFT_BEIGE,
    borderRadius: 20,
    marginHorizontal: 24,
    padding: 30,
  },
  emptyStateTitle: {
    color: TEXT_DARK,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 15,
  },
  
  // FOOTER
  footer: {
    paddingHorizontal: 24,
    paddingTop: 50,
    paddingBottom: 30,
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default HomeScreen;