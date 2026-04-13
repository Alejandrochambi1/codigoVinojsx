// src/screens/RegisterScreen.js
import React, { useState, useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ImageBackground,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Contextos y Componentes
import { AuthContext } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_IOS = Platform.OS === 'ios';

// Paleta de colores
const WINE_RED = '#7A2E43';
const GOLD = '#C9A55D';
const PAPER = '#FFFCF5';
const DARK_BROWN = '#3A2618';

const RegisterScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { register } = useContext(AuthContext);

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nombre || !email || !password || !confirmPassword) {
      Alert.alert('Atención', 'Por favor, completa todos los campos.');
      return;
    }
    
    if (password.length < 6) {
      Alert.alert('Contraseña corta', 'Mínimo 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    try {
      setLoading(true);
      await register(email, nombre, password);
    } catch (error) {
      let errorMessage = "No se pudo crear la cuenta.";
      if (error.message.includes('auth/email-already-in-use')) {
        errorMessage = "Este correo ya está registrado.";
      }
      Alert.alert('Error de Registro', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    // 1. Contenedor principal con flex 1
    <View style={styles.safeArea}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ImageBackground 
        source={{ uri: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80' }} 
        style={styles.background}
      >
        <LinearGradient
          colors={['rgba(58, 40, 24, 0.7)', 'rgba(25, 15, 10, 0.9)']}
          style={styles.overlay}
        >
          {/* 2. KeyboardAvoidingView para manejar el teclado sin desbordes */}
          <KeyboardAvoidingView
            style={styles.keyboardContainer}
            behavior={IS_IOS ? 'padding' : 'height'}
          >
            {/* 3. ScrollView con flexGrow 1 para que el contenido sea elástico */}
            <ScrollView 
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              
              {/* HEADER CON BOTÓN VOLVER */}
              <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity 
                  style={styles.backBtn} 
                  onPress={() => navigation.goBack()}
                >
                  <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              {/* TÍTULOS */}
              <View style={styles.titleContainer}>
                <Text style={styles.titulo}>Crear Cuenta</Text>
                <Text style={styles.subtitulo}>
                  Únete a nuestra comunidad y descubre la magia de los vinos de Tarija
                </Text>
              </View>

              {/* 4. FORMULARIO (Contenedor Blanco) */}
              <View style={styles.formContainer}>
                <Input
                  label="Nombre Completo"
                  placeholder="Ej. Juan Pérez"
                  value={nombre}
                  onChangeText={setNombre}
                  icon="account-outline"
                  autoCapitalize="words"
                  editable={!loading}
                />
                
                <Input
                  label="Correo Electrónico"
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChangeText={setEmail}
                  icon="email-outline"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!loading}
                />

                <Input
                  label="Contraseña"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChangeText={setPassword}
                  icon="lock-outline"
                  secureTextEntry={true}
                  editable={!loading}
                />

                <Input
                  label="Confirmar Contraseña"
                  placeholder="Repite tu contraseña"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  icon="lock-check-outline"
                  secureTextEntry={true}
                  editable={!loading}
                />

                <View style={styles.termsContainer}>
                  <Text style={styles.termsText}>
                    Al registrarte, aceptas nuestros{' '}
                    <Text style={styles.termsLink}>Términos</Text> y{' '}
                    <Text style={styles.termsLink}>Privacidad</Text>
                  </Text>
                </View>

                <Button
                  title="REGISTRARME"
                  onPress={handleRegister}
                  disabled={loading}
                  loading={loading}
                  variant="primary"
                  fullWidth
                />

                {/* FOOTER INTERNO (Para que se vea en pantallas pequeñas) */}
                <View style={styles.footer}>
                  <Text style={styles.noAccountText}>¿Ya tienes una cuenta?</Text>
                  <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
                    <Text style={styles.loginLink}>Iniciar Sesión</Text>
                  </TouchableOpacity>
                </View>

              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DARK_BROWN,
  },
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1, // Esto permite que el contenido crezca
  },
  header: {
    paddingHorizontal: 20,
    height: 70,
    justifyContent: 'center',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    paddingHorizontal: 30,
    marginVertical: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  subtitulo: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 5,
    lineHeight: 20,
  },
  formContainer: {
    flex: 1, // Hace que el papel blanco crezca para llenar el fondo
    backgroundColor: PAPER,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 25,
    paddingTop: 35,
    paddingBottom: 40, // Espacio para que el botón no quede pegado abajo
    minHeight: SCREEN_HEIGHT * 0.7, 
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  termsText: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
  termsLink: {
    color: WINE_RED,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto', // Empuja el login link al fondo del formulario
    paddingTop: 25,
  },
  noAccountText: {
    color: '#666',
    fontSize: 14,
  },
  loginLink: {
    color: WINE_RED,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 5,
    textDecorationLine: 'underline',
  },
});

export default RegisterScreen;