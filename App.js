import 'react-native-gesture-handler'; // Debe ser la primera línea
import React from 'react';
import { View, StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Importación de Contextos
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';

/**
 * COMPONENTE RAÍZ DE LA APLICACIÓN
 * Aquí se establece el contenedor maestro que evita desbordamientos.
 */
export default function App() {
  return (
    // 1. GestureHandlerRootView: El cimiento para que los gestos y navegación sean fluidos.
    <GestureHandlerRootView style={styles.masterContainer}>
      
      {/* 2. SafeAreaProvider: Mide y gestiona los bordes físicos (Notch, barras de gestos). */}
      <SafeAreaProvider>
        
        {/* 3. ThemeProvider: Provee los colores y estilos globales. */}
        <ThemeProvider>
          
          {/* 4. AuthProvider: Gestiona la sesión de Firebase. */}
          <AuthProvider>
            
            {/* 5. Contenedor de Seguridad: Evita que la App se salga de los límites. */}
            <View style={styles.appWrapper}>
              
              {/* StatusBar: Configuración Premium para la barra de arriba (Batería, hora). */}
              <StatusBar 
                style="light" 
                translucent={true} 
                backgroundColor="transparent" 
              />
              
              {/* 6. Navegador Principal: Donde viven todas tus pantallas. */}
              <AppNavigator />
              
            </View>
            
          </AuthProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  /**
   * Contenedor Maestro: Ocupa el 100% de la pantalla del hardware.
   */
  masterContainer: {
    flex: 1,
  },
  /**
   * App Wrapper: Asegura que la navegación no se desborde.
   * El flex: 1 es vital aquí para la responsividad.
   */
  appWrapper: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#000', // Fondo negro para evitar destellos blancos en transiciones.
    overflow: 'hidden', // Corta cualquier contenido que intente salirse por error.
  },
});