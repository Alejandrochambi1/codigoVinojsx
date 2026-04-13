// src/screens/PlaceDetailScreen.js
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
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Contextos y Servicios
import { AuthContext } from '../context/AuthContext';
import { dataService } from '../services/dataService';
import { lugaresData } from '../data/lugaresData';
import { StarRating } from '../components/StarRating';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Colores Premium
const WINE_RED = '#722F37';
const GOLD = '#C5A059';
const SOFT_BG = '#FDFCFB';

const PlaceDetailScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { placeId } = route.params;
  const lugar = lugaresData.find(l => l.id === placeId);

  const { usuario } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [userComment, setUserComment] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (lugar) loadReviews();
  }, [placeId]);

  const loadReviews = async () => {
    try {
      const data = await dataService.getReviews(placeId);
      setReviews(data);
    } catch (e) {
      console.log("Error al cargar reseñas");
    } finally {
      setLoading(false);
    }
  };

  const handlePostReview = async () => {
    if (!usuario) return Alert.alert("Inicia sesión", "Debes estar registrado para comentar.");
    if (!userComment.trim()) return Alert.alert("Campo vacío", "Escribe tu experiencia.");

    setSending(true);
    try {
      await dataService.sendReview(placeId, usuario.uid, usuario.nombre, userComment, userRating);
      setUserComment('');
      setUserRating(5);
      loadReviews();
      Alert.alert("¡Gracias!", "Tu reseña se ha publicado con éxito.");
    } catch (e) {
      Alert.alert("Error", "No se pudo publicar la reseña.");
    } finally {
      setSending(false);
    }
  };

  const handleOpenGPS = () => {
    const { latitude, longitude } = lugar.ubicacion;
    const url = Platform.select({
      ios: `maps:0,0?q=${lugar.nombre}@${latitude},${longitude}`,
      android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${lugar.nombre})`
    });
    Linking.openURL(url);
  };

  if (!lugar) return <ActivityIndicator style={{ flex: 1 }} color={WINE_RED} />;

  return (
    // 1. SafeAreaView protegiendo solo los lados para que la imagen suba hasta el notch
    <SafeAreaView style={styles.mainContainer} edges={['left', 'right']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Botón Volver Flotante Premium */}
      <TouchableOpacity 
        style={[styles.backBtn, { top: insets.top + 10 }]} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={26} color={WINE_RED} />
      </TouchableOpacity>

      {/* 2. KeyboardAvoidingView para que el teclado no tape el input de reseñas */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          bounces={false}
          // 3. contentContainerStyle con PADDING BOTTOM de 130 para el MENÚ DE NAVEGACIÓN
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 130 }]}
        >
          {/* Cabecera con Imagen */}
          <View style={styles.imageContainer}>
            <Image source={{ uri: lugar.imagenes[0] }} style={styles.image} />
            <LinearGradient 
              colors={['rgba(0,0,0,0.4)', 'transparent']} 
              style={styles.imageOverlay} 
            />
          </View>
          
          {/* Tarjeta de Contenido (Efecto solapado) */}
          <View style={styles.mainCard}>
            <Text style={styles.typeTag}>{lugar.tipo.toUpperCase()}</Text>
            <Text style={styles.title}>{lugar.nombre}</Text>

            {/* Acceso Rápido GPS */}
            <TouchableOpacity style={styles.btnGPS} onPress={handleOpenGPS}>
              <MaterialCommunityIcons name="google-maps" size={22} color="#FFF" />
              <Text style={styles.btnGPSText}>VER RUTA TURÍSTICA</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Descripción del Destino</Text>
            <Text style={styles.description}>{lugar.descripcion}</Text>

            {/* Ficha Técnica */}
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                 <Ionicons name="location-sharp" size={20} color={WINE_RED} />
                 <Text style={styles.infoText}>{lugar.ubicacion.direccion}</Text>
              </View>
              <View style={styles.infoRow}>
                 <Ionicons name="time" size={20} color={WINE_RED} />
                 <Text style={styles.infoText}>{lugar.horarios}</Text>
              </View>
              <View style={styles.infoRow}>
                 <MaterialCommunityIcons name="elevation-rise" size={20} color={WINE_RED} />
                 <Text style={styles.infoText}>{lugar.ubicacion.altura} msnm</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* SECCIÓN DE RESEÑAS DINÁMICAS */}
            <Text style={styles.sectionTitle}>Experiencias y Opiniones</Text>
            
            <View style={styles.reviewForm}>
              <Text style={styles.formLabel}>¿Visitaste este lugar? Danos tu opinión:</Text>
              <StarRating rating={userRating} setRating={setUserRating} interactive />
              <TextInput
                style={styles.textInput}
                placeholder="Escribe aquí tu reseña sobre el lugar..."
                placeholderTextColor="#999"
                value={userComment}
                onChangeText={setUserComment}
                multiline
              />
              <TouchableOpacity 
                style={[styles.btnSend, sending && { opacity: 0.7 }]} 
                onPress={handlePostReview} 
                disabled={sending}
              >
                {sending ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnSendText}>PUBLICAR MI EXPERIENCIA</Text>}
              </TouchableOpacity>
            </View>

            {/* Listado de comentarios */}
            {loading ? (
              <ActivityIndicator color={WINE_RED} style={{ marginVertical: 20 }} />
            ) : reviews.length > 0 ? (
              reviews.map(r => (
                <View key={r.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewerName}>{r.userName}</Text>
                    <StarRating rating={r.rating} />
                  </View>
                  <Text style={styles.reviewComment}>{r.comment}</Text>
                </View>
              ))
            ) : (
              <View style={styles.emptyContainer}>
                <MaterialCommunityIcons name="comment-edit-outline" size={40} color="#CCC" />
                <Text style={styles.emptyText}>No hay reseñas todavía. ¡Sé el primero en compartir!</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: WINE_RED },
  scrollContent: { flexGrow: 1, backgroundColor: SOFT_BG },
  imageContainer: { width: '100%', height: 350 },
  image: { width: '100%', height: '100%' },
  imageOverlay: { ...StyleSheet.absoluteFillObject },
  backBtn: { 
    position: 'absolute', 
    left: 20, 
    backgroundColor: 'rgba(255,255,255,0.9)', 
    width: 45, 
    height: 45, 
    borderRadius: 25, 
    zIndex: 10, 
    elevation: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  mainCard: { 
    flex: 1, 
    marginTop: -40, 
    backgroundColor: SOFT_BG, 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    paddingHorizontal: 25,
    paddingTop: 35
  },
  typeTag: { fontSize: 12, color: GOLD, fontWeight: '900', letterSpacing: 1.5, marginBottom: 5 },
  title: { fontSize: 28, fontWeight: '900', color: '#1A1A1A', marginBottom: 20 },
  btnGPS: { 
    backgroundColor: WINE_RED, 
    flexDirection: 'row', 
    height: 55, 
    borderRadius: 18, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 30,
    elevation: 4
  },
  btnGPSText: { color: '#FFF', fontWeight: 'bold', marginLeft: 10, letterSpacing: 0.5 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#1A1A1A', marginBottom: 12, marginTop: 10 },
  description: { fontSize: 15, color: '#555', lineHeight: 24, textAlign: 'justify', marginBottom: 25 },
  infoCard: { backgroundColor: '#FFF', padding: 20, borderRadius: 25, borderWidth: 1, borderColor: '#EEE', elevation: 2 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  infoText: { marginLeft: 12, color: '#444', flex: 1, fontSize: 14, fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 35 },
  reviewForm: { backgroundColor: '#F9F4F4', padding: 20, borderRadius: 25, marginBottom: 25, borderWidth: 1, borderColor: '#F0E5E5' },
  formLabel: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  textInput: { 
    backgroundColor: '#FFF', 
    borderRadius: 15, 
    padding: 15, 
    height: 100, 
    textAlignVertical: 'top', 
    marginTop: 15, 
    borderWidth: 1, 
    borderColor: '#DDD',
    fontSize: 14
  },
  btnSend: { backgroundColor: GOLD, height: 50, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginTop: 15, elevation: 2 },
  btnSendText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  reviewItem: { backgroundColor: '#FFF', padding: 20, borderRadius: 20, marginBottom: 12, borderWidth: 1, borderColor: '#F5F5F5', elevation: 1 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  reviewerName: { fontWeight: 'bold', color: '#1A1A1A', fontSize: 15 },
  reviewComment: { color: '#666', fontSize: 14, lineHeight: 20 },
  emptyContainer: { alignItems: 'center', marginVertical: 20, opacity: 0.5 },
  emptyText: { textAlign: 'center', color: '#666', fontSize: 13, marginTop: 10, paddingHorizontal: 40 }
});

export default PlaceDetailScreen;