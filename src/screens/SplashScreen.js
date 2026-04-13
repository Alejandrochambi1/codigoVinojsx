// src/screens/SplashScreen.js
import React from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  ActivityIndicator, 
  Dimensions, 
  StatusBar, 
  SafeAreaView,
  Platform, // <--- FALTABA ESTO
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SplashScreen = () => {
  return (
    <View style={estilos.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <LinearGradient
        colors={['#722F37', '#4A1C22']} 
        style={estilos.gradient}
      >
        <SafeAreaView style={estilos.safeArea}>
          
          <View style={estilos.content}>
            <View style={estilos.logoWrapper}>
              <MaterialCommunityIcons 
                name="glass-wine" 
                size={width * 0.25} 
                color="#C5A059" 
              />
            </View>
            
            <Text style={estilos.titulo}>VINOS TARIJA</Text>
            <Text style={estilos.subtitulo}>EL VALLE EN TUS MANOS</Text>
          </View>

          <View style={estilos.footer}>
            <ActivityIndicator size="large" color="#C5A059" />
            <Text style={estilos.loadingText}>CARGANDO EXPERIENCIA...</Text>
          </View>

        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const estilos = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: height * 0.1,
  },
  logoWrapper: {
    width: width * 0.45,
    height: width * 0.45,
    borderRadius: (width * 0.45) / 2,
    backgroundColor: 'rgba(255,255,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(197, 160, 89, 0.3)',
    marginBottom: 30,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  titulo: {
    fontSize: width * 0.09,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 5,
    textAlign: 'center',
    // Aquí es donde se usa Platform
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', 
  },
  subtitulo: {
    fontSize: width * 0.032,
    color: '#C5A059', 
    letterSpacing: 4,
    marginTop: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  footer: {
    paddingBottom: height * 0.08,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 15,
    fontWeight: '500',
  }
});

export default SplashScreen;