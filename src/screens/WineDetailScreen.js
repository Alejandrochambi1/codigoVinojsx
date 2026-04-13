import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  ActivityIndicator,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Firebase
import { doc, getDoc } from "firebase/firestore";
import { db } from '../api/firebaseConfig';

// Contextos y Servicios
import { AuthContext } from '../context/AuthContext';
import { dataService } from '../services/dataService';
import { StarRating } from '../components/StarRating';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Paleta de Colores Premium
const WINE_RED = '#7A2E43';
const GOLD = '#C9A55D';
const WHITE = '#FFFFFF';
const LIGHT_BG = '#F9F9F9';

const WineDetailScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { wineId } = route.params;
  const { usuario, toggleFavoriteVino } = useContext(AuthContext);

  const [wine, setWine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [sendingReview, setSendingReview] = useState(false);

  useEffect(() => {
    fetchWineAndReviews();
  }, [wineId]);

  const fetchWineAndReviews = async () => {
    setLoading(true);
    try {
      const docRef = doc(db, "wines", wineId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setWine({ id: docSnap.id, ...docSnap.data() });
        const reviewsData = await dataService.getReviews(wineId);
        setReviews(reviewsData);
      } else {
        Alert.alert("Error", "Vino no encontrado.");
        navigation.goBack();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReview = async () => {
    if (!usuario) return Alert.alert("Sommelier", "Inicia sesión para calificar.");
    if (!comment.trim()) return Alert.alert("Atención", "Escribe una nota de cata.");
    
    setSendingReview(true);
    try {
      await dataService.sendReview(wineId, usuario.uid, usuario.nombre, comment, rating);
      setComment('');
      setRating(5);
      setReviews(await dataService.getReviews(wineId));
      Alert.alert("¡Gracias!", "Tu reseña ha sido publicada.");
    } catch (e) {
      Alert.alert("Error", "No se pudo enviar.");
    } finally {
      setSendingReview(false);
    }
  };

  if (loading) return (
    <View style={estilos.center}>
      <ActivityIndicator size="large" color={WINE_RED} />
    </View>
  );

  const isFavorite = usuario?.favoritos?.includes(wineId);

  return (
    <View style={estilos.mainContainer}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      
      {/* Botones Flotantes Blindados */}
      <View style={[estilos.headerButtons, { top: insets.top + 10 }]}>
        <TouchableOpacity style={estilos.circleBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color={WINE_RED} />
        </TouchableOpacity>
        <TouchableOpacity style={estilos.circleBtn} onPress={() => toggleFavoriteVino(wineId)}>
          <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={26} color={isFavorite ? "#E74C3C" : WINE_RED} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={estilos.flex1}
      >
        <ScrollView 
          contentContainerStyle={estilos.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* SECCIÓN IMAGEN: BOTELLA COMPLETA */}
          <View style={estilos.imageSection}>
            <Image 
              source={{ uri: wine.imagenes?.[0] || wine.imagen }} 
              style={estilos.bottleImg}
              resizeMode="contain"
            />
            <View style={estilos.typePill}>
              <Text style={estilos.typePillText}>{wine.tipo?.toUpperCase()}</Text>
            </View>
          </View>

          {/* CUERPO DE INFORMACIÓN DINÁMICO */}
          <View style={estilos.contentSheet}>
            
            {/* Header de Info */}
            <View style={estilos.mainHeader}>
              <View style={estilos.titleWrap}>
                <Text style={estilos.wineTitle}>{wine.nombre}</Text>
                <Text style={estilos.wineryTitle}>{wine.bodega}</Text>
              </View>
              <View style={estilos.priceTag}>
                <Text style={estilos.priceVal}>{wine.moneda || 'Bs'} {wine.precio}</Text>
              </View>
            </View>

            {/* Metadatos Rápidos */}
            <View style={estilos.metaRow}>
              <View style={estilos.metaItem}>
                <Ionicons name="star" size={16} color={GOLD} />
                <Text style={estilos.metaText}>{wine.rating || '5.0'}</Text>
              </View>
              <View style={estilos.metaItem}>
                <Ionicons name="location-sharp" size={16} color={WINE_RED} />
                <Text style={estilos.metaText}>{wine.detalles?.origen || 'Tarija'}</Text>
              </View>
            </View>

            <View style={estilos.divider} />

            {/* DESCRIPCIÓN: Se ajusta a cualquier largo */}
            <Text style={estilos.sectionLabel}>Nota del Sommelier</Text>
            <Text style={estilos.descriptionText}>{wine.descripcion}</Text>

            {/* FICHA TÉCNICA: Grid que nunca se tapa */}
            <Text style={[estilos.sectionLabel, { marginTop: 25 }]}>Ficha Enológica</Text>
            <View style={estilos.techGrid}>
              <TechCard label="Añada" value={wine.detalles?.cosecha} icon="calendar-outline" />
              <TechCard label="Suelo" value={wine.detalles?.suelo} icon="earth-outline" />
              <TechCard label="Color" value={wine.detalles?.color} icon="color-palette-outline" />
              <TechCard label="Aroma" value={wine.detalles?.aroma} icon="rose-outline" />
            </View>

            {/* MARIDAJE */}
            <View style={estilos.pairingBox}>
              <MaterialCommunityIcons name="silverware-variant" size={24} color={GOLD} />
              <View style={estilos.pairingTextWrap}>
                <Text style={estilos.pairingLabel}>Maridaje Ideal</Text>
                <Text style={estilos.pairingVal}>{wine.detalles?.acompaña || 'Carnes rojas y pastas.'}</Text>
              </View>
            </View>

            <View style={estilos.divider} />

            {/* SECCIÓN RESEÑAS */}
            <Text style={estilos.sectionLabel}>Experiencia de Catadores</Text>
            <View style={estilos.reviewInputCard}>
              <StarRating rating={rating} setRating={setRating} interactive />
              <TextInput 
                style={estilos.input} 
                placeholder="Escribe tu nota de cata..." 
                multiline
                value={comment}
                onChangeText={setComment}
              />
              <TouchableOpacity onPress={handleSendReview} disabled={sendingReview}>
                <LinearGradient colors={[WINE_RED, '#5A1E29']} style={estilos.btnSubmit}>
                  {sendingReview ? <ActivityIndicator color="#FFF" /> : <Text style={estilos.btnText}>PUBLICAR RESEÑA</Text>}
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Listado de Reseñas */}
            {reviews.map(r => (
              <View key={r.id} style={estilos.reviewItem}>
                <View style={estilos.reviewTop}>
                  <Text style={estilos.reviewer}>{r.userName}</Text>
                  <StarRating rating={r.rating} />
                </View>
                <Text style={estilos.reviewComment}>{r.comment}</Text>
              </View>
            ))}

            <View style={{ height: insets.bottom + 50 }} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

// Componente Interno para los cuadritos de la ficha
const TechCard = ({ label, value, icon }) => (
  <View style={estilos.techCard}>
    <Ionicons name={icon} size={20} color={GOLD} />
    <View style={estilos.techContent}>
      <Text style={estilos.techLabel}>{label}</Text>
      <Text style={estilos.techValue}>{value || '---'}</Text>
    </View>
  </View>
);

const estilos = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: WHITE },
  flex1: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { flexGrow: 1 },

  headerButtons: { position: 'absolute', left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between', zIndex: 10 },
  circleBtn: { width: 45, height: 45, borderRadius: 23, backgroundColor: WHITE, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },

  imageSection: { width: '100%', height: SCREEN_HEIGHT * 0.45, backgroundColor: LIGHT_BG, justifyContent: 'center', alignItems: 'center', paddingTop: 40 },
  bottleImg: { width: '85%', height: '85%' },
  typePill: { position: 'absolute', bottom: 40, right: 0, backgroundColor: GOLD, paddingHorizontal: 15, paddingVertical: 6, borderTopLeftRadius: 15, borderBottomLeftRadius: 15 },
  typePillText: { color: WHITE, fontSize: 10, fontWeight: '900', letterSpacing: 1 },

  contentSheet: { flex: 1, backgroundColor: WHITE, marginTop: -30, borderTopLeftRadius: 35, borderTopRightRadius: 35, paddingHorizontal: 25, paddingTop: 35 },
  
  mainHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  titleWrap: { flex: 1, marginRight: 10 },
  wineTitle: { fontSize: 26, fontWeight: '900', color: '#1A1A1A' },
  wineryTitle: { fontSize: 16, color: GOLD, fontWeight: '700', marginTop: 2 },
  priceTag: { backgroundColor: '#FDF2F2', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 15 },
  priceVal: { fontSize: 20, fontWeight: '900', color: WINE_RED },

  metaRow: { flexDirection: 'row', marginTop: 15 },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  metaText: { marginLeft: 6, fontSize: 14, fontWeight: '700', color: '#555' },

  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 25 },
  sectionLabel: { fontSize: 18, fontWeight: '900', color: '#1A1A1A', marginBottom: 12 },
  descriptionText: { fontSize: 15, color: '#666', lineHeight: 24, fontStyle: 'italic' },

  techGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  techCard: { width: '48%', backgroundColor: '#FBFBFB', padding: 15, borderRadius: 18, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F0F0F0' },
  techContent: { marginLeft: 10, flex: 1 },
  techLabel: { fontSize: 10, color: '#999', fontWeight: 'bold', textTransform: 'uppercase' },
  techValue: { fontSize: 13, fontWeight: 'bold', color: '#333', marginTop: 1 },

  pairingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FDFCF7', padding: 20, borderRadius: 22, borderStyle: 'dashed', borderWidth: 1, borderColor: GOLD, marginTop: 15 },
  pairingTextWrap: { marginLeft: 15, flex: 1 },
  pairingLabel: { fontSize: 12, color: GOLD, fontWeight: '900', textTransform: 'uppercase' },
  pairingVal: { fontSize: 14, color: WINE_RED, fontWeight: '700', marginTop: 2 },

  reviewInputCard: { backgroundColor: '#F9F4F4', padding: 20, borderRadius: 25, marginVertical: 10 },
  input: { backgroundColor: WHITE, borderRadius: 15, padding: 15, minHeight: 80, textAlignVertical: 'top', marginTop: 15, borderWidth: 1, borderColor: '#EEE' },
  btnSubmit: { height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  btnText: { color: WHITE, fontWeight: '900', letterSpacing: 0.5 },

  reviewItem: { backgroundColor: WHITE, padding: 18, borderRadius: 20, marginBottom: 15, borderWidth: 1, borderColor: '#F5F5F5' },
  reviewTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  reviewer: { fontWeight: 'bold', color: '#1A1A1A' },
  reviewComment: { color: '#666', fontSize: 14, lineHeight: 22 }
});

export default WineDetailScreen;