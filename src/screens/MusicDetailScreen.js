// src/screens/MusicDetailScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import YoutubePlayer from "react-native-youtube-iframe";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_IOS = Platform.OS === 'ios';

// Colores Premium
const WINE_RED = '#7A2E43';
const GOLD = '#C9A55D';
const PAPER = '#FFFCF5';
const SOFT_BG = '#F8F3E9';

const MusicDetailScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { song } = route.params;

  // Altura del video responsiva (16:9)
  const VIDEO_HEIGHT = SCREEN_WIDTH * 0.56;

  // Extraer ID de YouTube
  const extraerId = (url) => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const videoId = extraerId(song.youtubeUrl);

  return (
    // 1. SafeAreaView con flex: 1
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* 2. LinearGradient para fondo premium */}
      <LinearGradient colors={[WINE_RED, '#3A2618']} style={styles.mainGradient}>
        
        {/* HEADER FIJO */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={26} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>{song.titulo}</Text>
          <View style={{ width: 44 }} /> 
        </View>

        {/* 3. KeyboardAvoidingView por si acaso hay interacción */}
        <KeyboardAvoidingView behavior={IS_IOS ? 'padding' : 'height'} style={{ flex: 1 }}>
          
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            // 4. flexGrow: 1 y PADDING BOTTOM para que el menú no tape nada
            contentContainerStyle={[styles.scrollContent, { paddingBottom: 130 }]}
          >
            
            {/* CONTENEDOR DEL VIDEO */}
            <View style={styles.videoWrapper}>
              {videoId ? (
                <YoutubePlayer
                  height={VIDEO_HEIGHT}
                  videoId={videoId}
                  play={false}
                />
              ) : (
                <View style={[styles.errorBox, { height: VIDEO_HEIGHT }]}>
                  <MaterialCommunityIcons name="video-off" size={50} color={GOLD} />
                  <Text style={styles.errorText}>Video no disponible</Text>
                </View>
              )}
            </View>

            {/* CUERPO BLANCO (Hoja de letra) */}
            <View style={styles.bodyContainer}>
              
              <View style={styles.infoRow}>
                <Text style={styles.songTitle}>{song.titulo}</Text>
                <View style={styles.traditionBadge}>
                  <FontAwesome5 name="music" size={12} color={WINE_RED} />
                  <Text style={styles.badgeText}>TRADICIÓN CHAPACA</Text>
                </View>
              </View>

              <View style={styles.lyricsCard}>
                <View style={styles.decorationRow}>
                  <View style={styles.line} />
                  <MaterialCommunityIcons name="music-clef-treble" size={24} color={GOLD} />
                  <View style={styles.line} />
                </View>

                <Text style={styles.lyricsTitle}>Letra Tradicional</Text>
                
                {/* Texto de la letra */}
                <Text style={styles.lyricsText}>{song.letra}</Text>

                <View style={styles.footerBrand}>
                  <Text style={styles.brandText}>• TARIJA: TIERRA DE VINOS •</Text>
                </View>
              </View>

            </View>
          </ScrollView>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
  },
  scrollContent: {
    flexGrow: 1,
  },
  videoWrapper: {
    width: '100%',
    backgroundColor: '#000',
    overflow: 'hidden',
    elevation: 10,
  },
  errorBox: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
  },
  errorText: {
    color: '#FFF',
    marginTop: 10,
    fontWeight: 'bold',
  },
  bodyContainer: {
    flex: 1,
    backgroundColor: SOFT_BG,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -20,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  infoRow: {
    alignItems: 'center',
    marginBottom: 25,
  },
  songTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#3A2618',
    textAlign: 'center',
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
    marginBottom: 10,
  },
  traditionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(122, 46, 67, 0.1)',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(201, 165, 93, 0.3)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: WINE_RED,
    marginLeft: 8,
    letterSpacing: 1,
  },
  lyricsCard: {
    backgroundColor: PAPER,
    borderRadius: 25,
    padding: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E6D4D9',
  },
  decorationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E6D4D9',
    marginHorizontal: 15,
  },
  lyricsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: WINE_RED,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: IS_IOS ? 'Georgia' : 'serif',
  },
  lyricsText: {
    fontSize: 16,
    lineHeight: 28,
    color: '#3A2618',
    textAlign: 'center',
    fontStyle: 'italic',
    fontWeight: '500',
  },
  footerBrand: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 15,
    alignItems: 'center',
  },
  brandText: {
    fontSize: 10,
    color: GOLD,
    fontWeight: '900',
    letterSpacing: 2,
  }
});

export default MusicDetailScreen;