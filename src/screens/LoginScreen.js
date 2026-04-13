// src/screens/LoginScreen.js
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
  ImageBackground,
  StatusBar,
  Dimensions
} from 'react-native';
import {  SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Contextos y Componentes
import { AuthContext } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Paleta de colores
const WINE_RED = '#7A2E43';
const GOLD = '#C9A55D';
const PAPER = '#FFFCF5';
const DARK_BROWN = '#3A2618';

const IS_IOS = Platform.OS === 'ios';

const LoginScreen = ({ navigation }) => {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Atención', 'Por favor ingresa tus credenciales.');
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
    } catch (error) {
      let errorMessage = "No se pudo iniciar sesión.";
      if (error.message.includes('auth/invalid-credential') || error.message.includes('auth/wrong-password')) {
        errorMessage = "El correo o la contraseña son incorrectos.";
      } else if (error.message.includes('auth/too-many-requests')) {
        errorMessage = "Demasiados intentos. Intenta más tarde.";
      } else if (error.message.includes('auth/user-not-found')) {
        errorMessage = "No existe una cuenta con este correo.";
      }
      Alert.alert('Error de Acceso', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    // 1. Imagen de Fondo ocupando todo (flex: 1)
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80' }} 
      style={styles.container}
    >
      {/* 2. Gradiente que cubre la imagen */}
      <LinearGradient
        colors={['rgba(122, 46, 67, 0.85)', 'rgba(58, 38, 24, 0.95)']} 
        style={styles.gradient}
      >
        {/* 3. SafeAreaView para respetar muescas de pantalla */}
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
          
          {/* 4. KeyboardAvoidingView para que el teclado no tape inputs */}
          <KeyboardAvoidingView
            style={styles.keyboardContainer}
            behavior={IS_IOS ? 'padding' : 'height'}
          >
            {/* 5. ScrollView con flexGrow: 1 (CLAVE PARA QUE NO SE DESBORDE) */}
            <ScrollView 
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              
              {/* Contenedor Superior (Cabecera) */}
              <View style={styles.headerContainer}>
                <View style={styles.logoWrapper}>
                  <MaterialCommunityIcons name="glass-wine" size={45} color={GOLD} />
                </View>
                <Text style={styles.tituloApp}>TARIJA</Text>
                <Text style={styles.subtituloApp}>Rutas del Vino</Text>
              </View>

              {/* 6. Form Container (El área blanca que se estira) */}
              <View style={styles.formContainer}>
                <View style={styles.formContent}>
                  <Text style={styles.welcomeText}>Iniciar Sesión</Text>
                  <Text style={styles.instructionText}>
                    Ingresa a tu cuenta para explorar los sabores de Tarija
                  </Text>

                  <Input
                    label="Correo Electrónico"
                    placeholder="ejemplo@correo.com"
                    value={email}
                    onChangeText={setEmail}
                    icon="email-outline"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!loading}
                  />

                  <Input
                    label="Contraseña"
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    icon="lock-outline"
                    secureTextEntry={true}
                    editable={!loading}
                  />

                  <TouchableOpacity 
                    style={styles.forgotPassword}
                    onPress={() => Alert.alert('Recuperar', 'Enlace enviado.')}
                    disabled={loading}
                  >
                    <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
                  </TouchableOpacity>

                  <Button
                    title="INGRESAR A MI CUENTA"
                    onPress={handleLogin}
                    disabled={loading}
                    loading={loading}
                    variant="primary"
                    fullWidth
                    style={styles.loginButton}
                  />

                  {/* 7. Footer dentro del formulario */}
                  <View style={styles.footer}>
                    <Text style={styles.noAccountText}>¿No tienes una cuenta?</Text>
                    <TouchableOpacity 
                      onPress={() => navigation.navigate('RegisterScreen')}
                      disabled={loading}
                    >
                      <Text style={styles.registerLink}>Regístrate aquí</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1, // Permite que el contenido crezca y sea scrolleable
  },
  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  logoWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: GOLD,
    marginBottom: 15,
  },
  tituloApp: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  subtituloApp: {
    fontSize: 14,
    color: GOLD,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 4,
  },
  formContainer: {
    flex: 1, // Esto es lo que pediste: ocupa todo el espacio restante
    backgroundColor: PAPER,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 35,
    paddingHorizontal: 25,
    paddingBottom: 40, // Padding extra para que no se pegue al borde inferior
    minHeight: SCREEN_HEIGHT * 0.6, // Asegura que siempre tenga un tamaño mínimo decente
  },
  formContent: {
    flex: 1, // Distribuye los elementos internos
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '800',
    color: DARK_BROWN,
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  instructionText: {
    fontSize: 15,
    color: '#666',
    marginBottom: 25,
    lineHeight: 22,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginVertical: 12,
  },
  forgotPasswordText: {
    color: WINE_RED,
    fontSize: 14,
    fontWeight: '700',
  },
  loginButton: {
    marginTop: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto', // Esto empuja el footer al final del formContainer
    paddingTop: 30,
  },
  noAccountText: {
    color: '#666',
    fontSize: 15,
  },
  registerLink: {
    color: WINE_RED,
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 6,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;