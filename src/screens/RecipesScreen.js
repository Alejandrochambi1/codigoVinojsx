import React, { useState, useContext, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Alert,
  ImageBackground,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Importaciones de tu proyecto
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { AuthContext } from '../context/AuthContext';
import { recetasData, tiposReceta } from '../data/recetasData';
import { spacing } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const RecipesScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { colores } = useTheme();
  const { t } = useTranslation();
  
  const { usuario, toggleFavoriteReceta } = useContext(AuthContext);
  const [tipoSeleccionado, setTipoSeleccionado] = useState('todas');

  // Paleta de Colores de Lujo
  const WINE_RED = '#722F37';
  const GOLD = '#C5A059';
  const SOFT_BG = '#FDFCFB';

  const recetasFiltradas = useMemo(() => {
    if (tipoSeleccionado === 'todas') return recetasData;
    return recetasData.filter(r => r.tipo.toLowerCase() === tipoSeleccionado.toLowerCase());
  }, [tipoSeleccionado]);

  const handleToggleFavorite = async (id, nombre) => {
    try {
      await toggleFavoriteReceta(id);
      const isFavNow = !usuario?.recetasGuardadas?.includes(id);
      Alert.alert(
        "Bodega de Recetas", 
        isFavNow ? `¡${nombre} ha sido guardada!` : `Se ha retirado de tu selección.`
      );
    } catch (error) {
      Alert.alert("Error", "No se pudo actualizar favoritos.");
    }
  };

  const renderRecetaCard = ({ item }) => {
    const isFav = usuario?.recetasGuardadas?.includes(item.id);

    return (
      <View style={estilos.cardContainer}>
        {/* CABECERA: IMAGEN DE FONDO CON GRADIENTE */}
        <ImageBackground 
          source={{ uri: item.imagen }} 
          style={estilos.cardHero}
          imageStyle={{ borderRadius: 30 }}
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.85)']}
            style={estilos.gradient}
          >
            <View style={estilos.heroContent}>
              <View style={estilos.badgeTipo}>
                <Text style={estilos.badgeTipoTexto}>{item.tipo.toUpperCase()}</Text>
              </View>
              <Text style={estilos.nombreRecetaHero}>{item.nombre}</Text>
              <View style={estilos.ratingRow}>
                <Ionicons name="star" size={14} color={GOLD} />
                <Text style={estilos.ratingTexto}>{item.rating} ({item.resenas} catadores)</Text>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={estilos.cardBody}>
          <Text style={estilos.introduccionTexto}>{item.introduccion}</Text>

          {/* FICHA TÉCNICA (STATS) */}
          <View style={estilos.statsGrid}>
            <View style={estilos.statBox}>
              <MaterialCommunityIcons name="clock-outline" size={20} color={WINE_RED} />
              <Text style={estilos.statValue}>{item.tiempo}</Text>
            </View>
            <View style={estilos.statBox}>
              <MaterialCommunityIcons name="chef-hat" size={20} color={WINE_RED} />
              <Text style={estilos.statValue}>{item.dificultad}</Text>
            </View>
            <View style={estilos.statBox}>
              <MaterialCommunityIcons name="glass-tulip" size={20} color={WINE_RED} />
              <Text style={estilos.statValue}>{item.porciones} copa(s)</Text>
            </View>
          </View>

          <View style={estilos.divider} />

          {/* INGREDIENTES DETERMINANTES */}
          <Text style={estilos.seccionTitulo}>Elementos del Valle</Text>
          {item.ingredientes.map((ing, idx) => (
            <View key={idx} style={estilos.itemFila}>
              <MaterialCommunityIcons name="check-circle" size={18} color={GOLD} />
              <Text style={estilos.itemTexto}>{ing}</Text>
            </View>
          ))}

          {/* PREPARACIÓN DETERMINANTE */}
          <Text style={[estilos.seccionTitulo, { marginTop: 25 }]}>Arte de la Preparación</Text>
          {item.preparacion.map((paso, idx) => (
            <View key={idx} style={estilos.pasoFila}>
              <View style={estilos.pasoCircle}>
                <Text style={estilos.pasoNumeroTexto}>{idx + 1}</Text>
              </View>
              <Text style={estilos.pasoTexto}>{paso}</Text>
            </View>
          ))}

          {/* MARIDAJE Y NOTAS DEL SOMMELIER */}
          <View style={estilos.expertNote}>
             <MaterialCommunityIcons name="lightbulb-on" size={20} color={GOLD} />
             <Text style={estilos.notaTexto}>
               <Text style={{fontWeight: 'bold', color: WINE_RED}}>Secreto del Sommelier: </Text>
               {item.notas}
             </Text>
          </View>

          {/* BOTÓN GUARDAR PREMIUM */}
          <View style={estilos.botonesAccion}>
            <TouchableOpacity 
              activeOpacity={0.8}
              style={[estilos.btnFav, isFav && estilos.btnFavActivo]} 
              onPress={() => handleToggleFavorite(item.id, item.nombre)}
            >
              <Ionicons 
                name={isFav ? "bookmark" : "bookmark-outline"} 
                size={22} 
                color={isFav ? "#FFF" : WINE_RED} 
              />
              <Text style={[estilos.btnTexto, { color: isFav ? "#FFF" : WINE_RED }]}>
                {isFav ? "GUARDADA" : "GUARDAR EN MI BODEGA"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={estilos.root}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={estilos.flex1}
      >
        <SafeAreaView style={estilos.safeArea} edges={['top']}>
          {/* HEADER PREMIUM */}
          <View style={estilos.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={estilos.backBtn}>
              <Ionicons name="chevron-back" size={30} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={estilos.tituloHeader}>Recetario Chapaco</Text>
          </View>

          {/* FILTROS (CHIPS) */}
          <View style={estilos.filtrosBar}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              contentContainerStyle={estilos.scrollFiltros}
            >
              {tiposReceta.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setTipoSeleccionado(cat.id)}
                  style={[estilos.chip, tipoSeleccionado === cat.id && estilos.chipActivo]}
                >
                  <Text style={[estilos.chipTexto, tipoSeleccionado === cat.id && estilos.chipTextoActivo]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </SafeAreaView>

        <FlatList
          data={recetasFiltradas}
          renderItem={renderRecetaCard}
          keyExtractor={(item) => item.id}
          // flexGrow: 1 es la clave para que no se corte el diseño
          contentContainerStyle={[
            estilos.listContent, 
            { paddingBottom: insets.bottom + 110 }
          ]}
          showsVerticalScrollIndicator={false}
          bounces={true}
        />
      </KeyboardAvoidingView>
    </View>
  );
};

const estilos = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FDFCFB' },
  flex1: { flex: 1 },
  safeArea: { backgroundColor: '#722F37', borderBottomLeftRadius: 35, borderBottomRightRadius: 35, elevation: 10 },
  header: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: { position: 'absolute', left: 20 },
  tituloHeader: { fontSize: 22, fontWeight: '900', color: '#FFFFFF', letterSpacing: 1 },
  
  filtrosBar: { paddingVertical: 15 },
  scrollFiltros: { paddingHorizontal: 20 },
  chip: { 
    paddingHorizontal: 20, 
    paddingVertical: 10, 
    borderRadius: 25, 
    marginRight: 10, 
    backgroundColor: 'rgba(255,255,255,0.12)', 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.2)' 
  },
  chipActivo: { backgroundColor: '#C5A059', borderColor: '#C5A059' },
  chipTexto: { color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', fontSize: 13 },
  chipTextoActivo: { color: '#FFF' },

  listContent: { paddingTop: 25 },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 35,
    marginHorizontal: 20,
    marginBottom: 35,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F5F5F5'
  },
  cardHero: { width: '100%', height: 280, justifyContent: 'flex-end' },
  gradient: { height: '100%', justifyContent: 'flex-end', padding: 25 },
  badgeTipo: { alignSelf: 'flex-start', backgroundColor: '#C5A059', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, marginBottom: 8 },
  badgeTipoTexto: { color: '#FFF', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  nombreRecetaHero: { fontSize: 28, fontWeight: 'bold', color: '#FFF', letterSpacing: -0.5 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  ratingTexto: { color: 'rgba(255,255,255,0.9)', fontSize: 12, marginLeft: 6, fontWeight: '600' },

  cardBody: { padding: 25 },
  introduccionTexto: { fontSize: 15, color: '#666', fontStyle: 'italic', lineHeight: 24, marginBottom: 25, textAlign: 'center' },
  
  statsGrid: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    backgroundColor: '#F9F4F4', 
    paddingVertical: 15, 
    paddingHorizontal: 10, 
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#EEE'
  },
  statBox: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 11, fontWeight: '800', color: '#722F37', marginTop: 6, textAlign: 'center', textTransform: 'uppercase' },
  
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 30, width: '80%', alignSelf: 'center' },
  seccionTitulo: { fontSize: 19, fontWeight: '900', color: '#1A1A1A', marginBottom: 15, letterSpacing: -0.5 },
  itemFila: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  itemTexto: { fontSize: 15, color: '#444', marginLeft: 12, flex: 1, fontWeight: '500' },
  
  pasoFila: { flexDirection: 'row', marginBottom: 20, alignItems: 'flex-start' },
  pasoCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#722F37', justifyContent: 'center', alignItems: 'center', marginRight: 15, elevation: 4 },
  pasoNumeroTexto: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  pasoTexto: { flex: 1, fontSize: 15, color: '#555', lineHeight: 24 },

  expertNote: { 
    backgroundColor: '#F9F6F0', 
    padding: 20, 
    borderRadius: 25, 
    marginTop: 15, 
    borderLeftWidth: 6, 
    borderLeftColor: '#C5A059',
    flexDirection: 'row',
    gap: 12
  },
  notaTexto: { flex: 1, fontSize: 13, color: '#555', lineHeight: 20, fontStyle: 'italic' },

  botonesAccion: { marginTop: 35 },
  btnFav: { 
    flexDirection: 'row', 
    height: 60, 
    borderRadius: 25, 
    borderWidth: 2, 
    borderColor: '#722F37', 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 12 
  },
  btnFavActivo: { backgroundColor: '#722F37' },
  btnTexto: { fontSize: 14, fontWeight: '900', letterSpacing: 1.2 }
});

export default RecipesScreen;