// src/screens/BodegaDetailScreen.js
import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Linking,
  Alert,
  Image,
  Dimensions,
  Platform,
  TextInput,
  ActivityIndicator,
  StatusBar,
  KeyboardAvoidingView, // Añadido
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SwiperFlatList } from 'react-native-swiper-flatlist';

// Contextos y Servicios
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { AuthContext } from '../context/AuthContext';
import { dataService } from '../services/dataService';
import { bodegasData } from '../data/bodegasData';
import { StarRating } from '../components/StarRating';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Colores Premium
const WINE_RED = '#722F37';
const GOLD = '#C5A059';
const SOFT_BG = '#FDFCFB';

const BodegaDetailScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { bodegaId } = route.params;
  const bodega = bodegasData.find(b => b.id === bodegaId);
  
  const { colores } = useTheme();
  const { t } = useTranslation();
  const { usuario } = useContext(AuthContext);

  const [reviews, setReviews] = useState([]);
  const [userComment, setUserComment] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [isSending, setIsSending] = useState(false);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);

  useEffect(() => {
    if (bodega) loadReviews();
  }, [bodegaId]);

  const loadReviews = async () => {
    setIsLoadingReviews(true);
    try {
      const data = await dataService.getReviews(bodegaId);
      setReviews(data);
    } catch (error) {
      console.log("Error al cargar reseñas");
    } finally {
      setIsLoadingReviews(false);
    }
  };

  const handlePostReview = async () => {
    if (!usuario) return Alert.alert("Identifícate", "Inicia sesión para calificar.");
    if (!userComment.trim()) return Alert.alert("Comentario vacío", "Escribe tu experiencia.");

    setIsSending(true);
    try {
      await dataService.sendReview(bodegaId, usuario.uid, usuario.nombre, userComment, userRating);
      setUserComment('');
      setUserRating(5);
      Alert.alert("¡Gracias!", "Tu reseña ha sido publicada.");
      loadReviews(); 
    } catch (error) {
      Alert.alert("Error", "No se pudo publicar.");
    } finally {
      setIsSending(false);
    }
  };

  const handleOpenGPS = () => {
    const { latitude, longitude } = bodega.ubicacion;
    const url = Platform.select({
      ios: `maps:0,0?q=${bodega.nombre}@${latitude},${longitude}`,
      android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${bodega.nombre})`
    });
    Linking.openURL(url);
  };

  if (!bodega) return <ActivityIndicator style={{flex:1}} color={WINE_RED}/>;

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Botón Volver Flotante */}
      <TouchableOpacity 
        style={[styles.backButton, { top: insets.top + 10 }]} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={WINE_RED} />
      </TouchableOpacity>

      {/* 1. KeyboardAvoidingView para que el teclado no tape el formulario de reseñas */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.flex1} 
          showsVerticalScrollIndicator={false} 
          bounces={false}
          // 2. paddingBottom: 120 es CLAVE para que el menú inferior no tape nada
          contentContainerStyle={styles.scrollContent}
        >
          
          {/* Carrusel */}
          <View style={styles.carouselWrapper}>
            <SwiperFlatList
              autoplay
              autoplayDelay={4}
              autoplayLoop
              showPagination
              paginationActiveColor={GOLD}
              data={bodega.imagenes}
              renderItem={({ item }) => (
                <Image source={{ uri: item }} style={styles.carouselImage} />
              )}
            />
          </View>

          {/* Tarjeta de Contenido */}
          <View style={styles.mainCard}>
            <Text style={styles.especialidad}>{bodega.especialidad}</Text>
            <Text style={styles.nombre}>{bodega.nombre}</Text>

            {/* Stats */}
            <View style={styles.statsBar}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{bodega.rating} <Ionicons name="star" size={14} color={GOLD} /></Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{reviews.length}</Text>
                <Text style={styles.statLabel}>Reseñas</Text>
              </View>
              <TouchableOpacity style={styles.statBox} onPress={() => Linking.openURL(bodega.sitioWeb)}>
                <MaterialCommunityIcons name="web" size={22} color={WINE_RED} />
                <Text style={styles.statLabel}>Web</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.btnActionGPS} onPress={handleOpenGPS}>
              <MaterialCommunityIcons name="google-maps" size={24} color="#FFF" />
              <Text style={styles.btnActionText}>INICIAR RUTA GPS</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Sobre la Bodega</Text>
            <Text style={styles.descriptionText}>{bodega.descripcion}</Text>

            <View style={styles.toursCard}>
              <MaterialCommunityIcons name="glass-wine" size={24} color={GOLD} />
              <Text style={styles.toursText}>{bodega.tours}</Text>
            </View>

            <View style={styles.contactCard}>
              <View style={styles.infoRow}>
                <Ionicons name="location-sharp" size={20} color={WINE_RED} />
                <Text style={styles.infoText}>{bodega.ubicacion.direccion}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="time" size={20} color={WINE_RED} />
                <View style={{flex:1}}>
                  <Text style={styles.infoText}>Lun-Vie: {bodega.horario.lunes_viernes}</Text>
                  <Text style={styles.infoText}>Sáb: {bodega.horario.sabado}</Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            {/* SECCIÓN RESEÑAS */}
            <Text style={styles.sectionTitle}>Opiniones</Text>
            
            <View style={styles.formContainer}>
              <Text style={styles.formLabel}>¿Cómo fue tu visita?</Text>
              <StarRating rating={userRating} setRating={setUserRating} interactive />
              <TextInput
                style={styles.textInput}
                placeholder="Escribe tu comentario..."
                value={userComment}
                onChangeText={setUserComment}
                multiline
              />
              <TouchableOpacity 
                style={styles.btnPost} 
                onPress={handlePostReview}
                disabled={isSending}
              >
                {isSending ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnPostText}>PUBLICAR</Text>}
              </TouchableOpacity>
            </View>

            {reviews.map((item) => (
              <View key={item.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{item.userName}</Text>
                  <StarRating rating={item.rating} />
                </View>
                <Text style={styles.reviewComment}>{item.comment}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: WINE_RED },
  flex1: { flex: 1, backgroundColor: SOFT_BG },
  scrollContent: { 
    flexGrow: 1, 
    paddingBottom: 120 // Espacio para que el BottomTab no tape nada
  },
  carouselWrapper: { height: SCREEN_WIDTH * 0.85, width: SCREEN_WIDTH },
  carouselImage: { width: SCREEN_WIDTH, height: SCREEN_WIDTH * 0.85 },
  backButton: { 
    position: 'absolute', 
    left: 20, 
    backgroundColor: 'rgba(255,255,255,0.9)', 
    width: 45, height: 45, borderRadius: 25, 
    zIndex: 10, elevation: 5,
    justifyContent: 'center', alignItems: 'center'
  },
  mainCard: { 
    flex: 1, 
    paddingHorizontal: 25, 
    paddingTop: 30, 
    backgroundColor: SOFT_BG, 
    borderTopLeftRadius: 40, borderTopRightRadius: 40, 
    marginTop: -40 
  },
  especialidad: { fontSize: 12, color: GOLD, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
  nombre: { fontSize: 28, fontWeight: '900', color: '#1A1A1A', marginBottom: 15 },
  statsBar: { 
    flexDirection: 'row', justifyContent: 'space-around', 
    paddingVertical: 15, backgroundColor: '#FFF', borderRadius: 20, 
    marginBottom: 20, elevation: 2, borderWidth: 1, borderColor: '#F0F0F0'
  },
  statBox: { alignItems: 'center' },
  statValue: { fontSize: 16, fontWeight: 'bold' },
  statLabel: { fontSize: 10, color: '#999', textTransform: 'uppercase' },
  btnActionGPS: { 
    backgroundColor: WINE_RED, height: 55, borderRadius: 15, 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20
  },
  btnActionText: { color: '#FFF', fontWeight: 'bold', fontSize: 14, marginLeft: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1A1A1A', marginTop: 20, marginBottom: 10 },
  descriptionText: { fontSize: 14, color: '#555', lineHeight: 22, textAlign: 'justify' },
  toursCard: { 
    backgroundColor: '#F9F6F0', padding: 15, borderRadius: 15, 
    flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: GOLD, marginVertical: 15
  },
  toursText: { flex: 1, marginLeft: 10, fontSize: 13, color: '#444', fontWeight: '600' },
  contactCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 15, borderWidth: 1, borderColor: '#EEE' },
  infoRow: { flexDirection: 'row', marginBottom: 10 },
  infoText: { marginLeft: 10, fontSize: 13, color: '#666', flex: 1 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 25 },
  formContainer: { backgroundColor: '#F4EFEF', padding: 20, borderRadius: 20, marginBottom: 20 },
  formLabel: { fontSize: 14, fontWeight: 'bold', marginBottom: 10 },
  textInput: { backgroundColor: '#FFF', borderRadius: 12, padding: 12, height: 80, textAlignVertical: 'top', marginTop: 10 },
  btnPost: { backgroundColor: GOLD, height: 45, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 15 },
  btnPostText: { color: '#FFF', fontWeight: 'bold' },
  reviewCard: { backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 10, borderWidth: 1, borderColor: '#F0F0F0' },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  reviewerName: { fontWeight: 'bold', fontSize: 14 },
  reviewComment: { fontSize: 13, color: '#666' }
});

export default BodegaDetailScreen;