import React from 'react';
import { 
  SafeAreaView, 
  KeyboardAvoidingView, 
  ScrollView, 
  View, 
  Platform, 
  StyleSheet 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../hooks/useTheme';

const Layout = ({ children, useScroll = true }) => {
  const { colores } = useTheme();

  return (
    // Capa 1: SafeArea para evitar el notch (muesca) de la cámara
    <SafeAreaView style={{ flex: 1, backgroundColor: colores.background }}>
      
      {/* Capa 2: Gradiente de fondo que ocupa todo */}
      <LinearGradient colors={[colores.primary || '#722F37', '#000']} style={{ flex: 1 }}>
        
        {/* Capa 3: Evita que el teclado tape los inputs */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={{ flex: 1 }}
        >
          {/* Capa 4: ScrollView con flexGrow: 1 para que el contenido se estire */}
          {useScroll ? (
            <ScrollView 
              contentContainerStyle={{ flexGrow: 1 }} 
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.innerContainer}>
                {children}
              </View>
            </ScrollView>
          ) : (
            <View style={styles.innerContainer}>
              {children}
            </View>
          )}
          
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  innerContainer: {
    flex: 1, // Esto hace que el contenido se distribuya bien
    paddingHorizontal: 20,
    paddingBottom: 100, // Espacio extra para que el menú de abajo no tape nada
  }
});

export default Layout;