// src/screens/ProfileScreen.js
import React, { useContext, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  Switch,
  Modal,
  Dimensions,
  StatusBar,
  Platform, // <-- IMPORTANTE
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Contextos y Hooks
import { useTheme } from '../hooks/useTheme';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { useTranslation } from '../hooks/useTranslation';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IS_IOS = Platform.OS === 'ios'; // <-- ESTA LÍNEA ES LA QUE FALTABA

const ProfileScreen = ({ navigation }) => {
  const { colores } = useTheme();
  const insets = useSafeAreaInsets();
  
  const { usuario, logout } = useContext(AuthContext);
  const { tema, cambiarTema, cambiarIdioma } = useContext(ThemeContext);
  const { t, idioma } = useTranslation();
  
  const [modalIdioma, setModalIdioma] = useState(false);
  const [loading, setLoading] = useState(false);

  const WINE_RED = '#722F37';
  const GOLD = '#C5A059';
  const SOFT_BG = '#FDFCFB';

  const handleLogout = () => {
    Alert.alert(
      t('logout_title') || "Cerrar Sesión", 
      t('logout_msg') || "¿Deseas salir de tu bodega personal?", 
      [
        { text: t('cancel') || "Cancelar", style: "cancel" },
        { 
          text: t('confirm') || "Salir", 
          style: "destructive", 
          onPress: async () => {
            setLoading(true);
            await logout(); 
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <View style={styles.mainContainer}>
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={GOLD} />
          </View>
        )}

        <ScrollView 
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 130 }]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* HEADER PREMIUM */}
          <LinearGradient colors={[WINE_RED, '#4A1C22']} style={styles.header}>
            <View style={styles.avatarWrapper}>
              <Text style={styles.avatarText}>{usuario?.nombre?.charAt(0).toUpperCase()}</Text>
              <View style={styles.editBadge}>
                <Ionicons name="camera" size={14} color="#FFF" />
              </View>
            </View>
            <Text style={styles.userName}>{usuario?.nombre}</Text>
            <Text style={styles.userEmail}>{usuario?.email}</Text>
          </LinearGradient>

          {/* ESTADÍSTICAS */}
          <View style={styles.statsBar}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{usuario?.favoritos?.length || 0}</Text>
              <Text style={styles.statLabel}>Vinos</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{usuario?.recetasGuardadas?.length || 0}</Text>
              <Text style={styles.statLabel}>Recetas</Text>
            </View>
            <View style={[styles.statItem, { borderRightWidth: 0 }]}>
              <Text style={styles.statNumber}>{usuario?.aroArosFavoritos?.length || 0}</Text>
              <Text style={styles.statLabel}>Aros</Text>
            </View>
          </View>

          <View style={styles.body}>
            <Text style={styles.sectionTitle}>MI BODEGA</Text>
            <View style={styles.menuCard}>
              <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('FavoritesScreen')}>
                <MaterialCommunityIcons name="heart-outline" size={22} color={WINE_RED} />
                <Text style={styles.menuLabel}>Mis Favoritos</Text>
                <Ionicons name="chevron-forward" size={18} color="#CCC" />
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>PREFERENCIAS</Text>
            <View style={styles.menuCard}>
              <View style={styles.menuItem}>
                <MaterialCommunityIcons name="theme-light-dark" size={22} color={WINE_RED} />
                <Text style={styles.menuLabel}>Modo Oscuro</Text>
                <Switch 
                  value={tema === 'dark'} 
                  onValueChange={(v) => cambiarTema(v ? 'dark' : 'light')} 
                  trackColor={{ false: '#DDD', true: GOLD }}
                  thumbColor={IS_IOS ? '#FFF' : (tema === 'dark' ? GOLD : '#F4F3F4')}
                />
              </View>
              <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={() => setModalIdioma(true)}>
                <MaterialCommunityIcons name="translate" size={22} color={WINE_RED} />
                <Text style={styles.menuLabel}>Idioma</Text>
                <Text style={styles.languageText}>{idioma.toUpperCase()}</Text>
                <Ionicons name="chevron-forward" size={18} color="#CCC" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.btnSignOut} onPress={handleLogout}>
              <MaterialCommunityIcons name="logout" size={20} color="#E74C3C" />
              <Text style={styles.signOutText}>CERRAR MI SESIÓN</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      {/* MODAL DE IDIOMA */}
      <Modal visible={modalIdioma} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Seleccionar Idioma</Text>
            {['es', 'en', 'pt'].map((l) => (
              <TouchableOpacity 
                key={l} 
                style={[styles.langOption, idioma === l && { backgroundColor: '#F9F4F4' }]}
                onPress={() => { cambiarIdioma(l); setModalIdioma(false); }}
              >
                <Text style={[styles.langText, idioma === l && { fontWeight: 'bold', color: WINE_RED }]}>
                  {l === 'es' ? 'Español' : l === 'en' ? 'English' : 'Português'}
                </Text>
                {idioma === l && <Ionicons name="checkmark-circle" size={20} color={GOLD} />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.btnCloseModal} onPress={() => setModalIdioma(false)}>
              <Text style={styles.btnCloseText}>CERRAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#722F37' },
  mainContainer: { flex: 1, backgroundColor: '#FDFCFB' },
  loadingOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.7)', zIndex: 99, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { flexGrow: 1 },
  header: {
    paddingTop: 30, paddingBottom: 70, alignItems: 'center',
    borderBottomLeftRadius: 45, borderBottomRightRadius: 45, elevation: 10,
  },
  avatarWrapper: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#C5A059', marginBottom: 15,
  },
  avatarText: { fontSize: 42, fontWeight: 'bold', color: '#FFF' },
  editBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#C5A059', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#722F37' },
  userName: { fontSize: 24, fontWeight: '900', color: '#FFF' },
  userEmail: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  statsBar: {
    flexDirection: 'row', backgroundColor: '#FFF', marginHorizontal: 30, marginTop: -35,
    borderRadius: 25, paddingVertical: 20, elevation: 8, borderWidth: 1, borderColor: '#F0F0F0',
  },
  statItem: { flex: 1, alignItems: 'center', borderRightWidth: 1, borderRightColor: '#F0F0F0' },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#722F37' },
  statLabel: { fontSize: 10, color: '#999', textTransform: 'uppercase', marginTop: 2, fontWeight: '700' },
  body: { paddingHorizontal: 25, marginTop: 30 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#BBB', marginBottom: 15, letterSpacing: 1.5 },
  menuCard: { backgroundColor: '#FFF', borderRadius: 25, marginBottom: 25, overflow: 'hidden', borderWidth: 1, borderColor: '#F5F5F5', elevation: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 18, borderBottomWidth: 1, borderBottomColor: '#F9F9F9' },
  menuLabel: { flex: 1, fontSize: 16, color: '#333', marginLeft: 15, fontWeight: '600' },
  languageText: { color: '#C5A059', fontWeight: 'bold', marginRight: 10 },
  btnSignOut: {
    backgroundColor: '#FFF5F5', padding: 18, borderRadius: 20, flexDirection: 'row',
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFE0E0', marginTop: 10
  },
  signOutText: { color: '#E74C3C', fontWeight: 'bold', marginLeft: 10, fontSize: 15 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#FFF', width: '85%', borderRadius: 30, padding: 25 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  langOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, borderRadius: 15, marginBottom: 10 },
  langText: { fontSize: 16, color: '#555' },
  btnCloseModal: { marginTop: 15, padding: 15 },
  btnCloseText: { textAlign: 'center', fontWeight: 'bold', color: '#999' }
});

export default ProfileScreen;