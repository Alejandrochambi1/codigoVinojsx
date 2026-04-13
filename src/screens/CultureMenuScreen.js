// src/screens/CultureMenuScreen.js
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions,
  ImageBackground,
  Platform,
  StatusBar,
  ScrollView
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_IOS = Platform.OS === 'ios';

const CultureMenuScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  
  // Paleta de colores Tarija Premium
  const WINE_RED = '#7A2E43';
  const GOLD = '#C9A55D';
  const DARK_BROWN = '#3A2618';
  const PAPER = '#FFFCF5';

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* 1. IMAGEN DE FONDO SUPERIOR (HEADER) */}
      <ImageBackground
        source={{ uri: 'https://www.turismo.produccion.gob.bo/wp-content/uploads/2021/02/t4.jpg' }}
        style={styles.headerImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.2)', 'transparent']}
          style={styles.headerGradient}
        >
          {/* Botón Volver con Inset Superior */}
          <TouchableOpacity 
            style={[styles.backButton, { top: insets.top + 10 }]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>Folclore</Text>
              <Text style={styles.titleHighlight}>Tarijeño</Text>
            </View>
            <Text style={styles.subtitle}>TRADICIÓN • VINO • ALEGRÍA</Text>
          </View>
        </LinearGradient>
      </ImageBackground>

      {/* 2. CUERPO DE LA PANTALLA (CONTENIDO SCROLLABLE) */}
      <View style={styles.bodyContainer}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          // contentContainerStyle con flexGrow y paddingBottom para el MENÚ DE NAVEGACIÓN
          contentContainerStyle={[
            styles.scrollContent, 
            { paddingBottom: 130 } // Evita que los Tabs tapen el contenido
          ]}
        >
          {/* Tarjeta: Cuecas y Coplas */}
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('MusicList')}
            activeOpacity={0.9}
          >
            <View style={styles.cardContent}>
              <View style={[styles.iconCircle, { backgroundColor: WINE_RED }]}>
                <MaterialCommunityIcons name="music-clef-treble" size={35} color={GOLD} />
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>CUECAS Y COPLAS</Text>
                <Text style={styles.cardDesc}>Letras y melodías tradicionales del valle de Tarija.</Text>
                <View style={styles.cardBadge}>
                  <MaterialCommunityIcons name="guitar-acoustic" size={14} color={WINE_RED} />
                  <Text style={styles.badgeText}>Colección Musical</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#CCC" />
            </View>
          </TouchableOpacity>

          {/* Tarjeta: Aro Aros */}
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('AroAroScreen')}
            activeOpacity={0.9}
          >
            <View style={styles.cardContent}>
              <View style={[styles.iconCircle, { backgroundColor: GOLD }]}>
                <MaterialCommunityIcons name="comment-quote-outline" size={35} color={WINE_RED} />
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>ARO AROS</Text>
                <Text style={styles.cardDesc}>Versos picantes y chistosos para brindar con vino.</Text>
                <View style={styles.cardBadge}>
                  <FontAwesome5 name="wine-bottle" size={12} color={WINE_RED} />
                  <Text style={styles.badgeText}>Picaresca Tarijeña</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#CCC" />
            </View>
          </TouchableOpacity>

          {/* Caja de Información Cultural */}
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="information-outline" size={24} color={GOLD} />
            <Text style={styles.infoText}>
              Tarija es tierra de canto, vino y tradición. Descubre la riqueza cultural a través de la música y versos que han pasado de generación en generación.
            </Text>
          </View>

        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  headerImage: {
    width: '100%',
    height: SCREEN_HEIGHT * 0.35, // El header ocupa el 35% de la pantalla
  },
  headerGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
    paddingHorizontal: 25,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextContainer: {
    alignItems: 'flex-start',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
  },
  titleHighlight: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#C9A55D',
    marginLeft: 10,
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
  },
  subtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 2,
    marginTop: 5,
    fontWeight: '600',
  },
  bodyContainer: {
    flex: 1,
    backgroundColor: '#F8F3E9', // Color Crema cálido
    marginTop: -30, // Solapamiento elegante con la imagen
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    overflow: 'hidden',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 25,
    marginBottom: 20,
    padding: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3A2618',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: '#777',
    lineHeight: 18,
    marginBottom: 8,
  },
  cardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(122, 46, 67, 0.05)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 10,
    color: '#7A2E43',
    fontWeight: 'bold',
    marginLeft: 5,
    textTransform: 'uppercase',
  },
  infoBox: {
    backgroundColor: 'rgba(201, 165, 93, 0.1)',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(201, 165, 93, 0.3)',
    marginTop: 10,
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    color: '#5D4037',
    lineHeight: 20,
    fontStyle: 'italic',
  }
});

export default CultureMenuScreen;