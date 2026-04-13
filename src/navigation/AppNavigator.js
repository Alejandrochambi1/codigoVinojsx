import React, { useContext, useState, useEffect } from 'react';
import { 
  Dimensions, 
  Platform, 
  StatusBar, 
  View, 
  StyleSheet 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// IMPORTANTE: Asegúrate de tener estas dos importaciones
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

// Contexto y Temas
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

// --- IMPORTACIÓN DE PANTALLAS ---
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import WinesScreen from '../screens/WinesScreen';
import WineDetailScreen from '../screens/WineDetailScreen';
import BodegasScreen from '../screens/BodegasScreen';
import BodegaDetailScreen from '../screens/BodegaDetailScreen';
import RecipesScreen from '../screens/RecipesScreen';
import ExplorerScreen from '../screens/ExplorerScreen';
import PlaceDetailScreen from '../screens/PlaceDetailScreen'; 
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

// --- PANTALLAS DE CULTURA ---
import CultureMenuScreen from '../screens/CultureMenuScreen';
import MusicListScreen from '../screens/MusicListScreen';
import MusicDetailScreen from '../screens/MusicDetailScreen';
import AroAroScreen from '../screens/AroAroScreen';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- STACKS DE NAVEGACIÓN ---
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeScreen" component={HomeScreen} />
    <Stack.Screen name="ExplorerScreen" component={ExplorerScreen} />
    <Stack.Screen name="PlaceDetailScreen" component={PlaceDetailScreen} />
    <Stack.Screen name="MapScreen" component={MapScreen} />
    <Stack.Screen name="BodegasScreen" component={BodegasScreen} />
    <Stack.Screen name="BodegaDetailScreen" component={BodegaDetailScreen} />
    <Stack.Screen name="WineDetailScreen" component={WineDetailScreen} />
    <Stack.Screen name="FavoritesScreen" component={FavoritesScreen} />
  </Stack.Navigator>
);

const WinesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="WinesList" component={WinesScreen} />
    <Stack.Screen name="WineDetailScreen" component={WineDetailScreen} />
  </Stack.Navigator>
);

const CultureStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CultureMenu" component={CultureMenuScreen} />
    <Stack.Screen name="MusicList" component={MusicListScreen} />
    <Stack.Screen name="MusicDetail" component={MusicDetailScreen} />
    <Stack.Screen name="AroAroScreen" component={AroAroScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
    <Stack.Screen name="FavoritesScreen" component={FavoritesScreen} />
    <Stack.Screen name="WineDetailScreen" component={WineDetailScreen} />
    <Stack.Screen name="PlaceDetailScreen" component={PlaceDetailScreen} />
  </Stack.Navigator>
);

// --- NAVEGADOR POR PESTAÑAS (TABS) ---
const MainTabNavigator = () => {
  const { colores } = useTheme();
  const insets = useSafeAreaInsets(); // ESTO MIDE LOS BOTONES DEL CELULAR
  
  const iconSize = SCREEN_WIDTH < 380 ? 22 : 25;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#722F37', 
        tabBarInactiveTintColor: '#94a3b8',
        tabBarHideOnKeyboard: true, 
        tabBarStyle: { 
          backgroundColor: colores.card, 
          // SOLUCIÓN DEFINITIVA AL DESBORDE:
          // Sumamos la altura base (60) + el espacio de los botones del celular (insets.bottom)
          height: 60 + insets.bottom, 
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 10,
          borderTopWidth: 1,
          borderTopColor: colores.border,
          elevation: 20,
          // NUNCA USAR position: 'absolute' si se sale de la pantalla
          position: 'flex', 
        },
        tabBarLabelStyle: {
          fontSize: SCREEN_WIDTH < 380 ? 10 : 11,
          fontWeight: 'bold',
          marginBottom: 5,
        }
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeStack} 
        options={{ 
          tabBarLabel: 'Inicio', 
          tabBarIcon: ({ color }) => <Ionicons name="home" color={color} size={iconSize} /> 
        }} 
      />
      <Tab.Screen 
        name="WinesTab" 
        component={WinesStack} 
        options={{ 
          tabBarLabel: 'Vinos', 
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="bottle-wine" color={color} size={iconSize} /> 
        }} 
      />
      <Tab.Screen 
        name="RecipesTab" 
        component={RecipesScreen} 
        options={{ 
          tabBarLabel: 'Recetas', 
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="silverware-fork-knife" color={color} size={iconSize} /> 
        }} 
      />
      <Tab.Screen 
        name="CultureTab" 
        component={CultureStack} 
        options={{ 
          tabBarLabel: 'Cultura', 
          tabBarIcon: ({ color }) => <Ionicons name="musical-notes" color={color} size={iconSize} /> 
        }} 
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileStack} 
        options={{ 
          tabBarLabel: 'Perfil', 
          tabBarIcon: ({ color }) => <Ionicons name="person" color={color} size={iconSize} /> 
        }} 
      />
    </Tab.Navigator>
  );
};

// --- COMPONENTE PRINCIPAL (EL QUE ARREGLA TODO) ---
export const AppNavigator = () => {
  const { usuario, loading } = useContext(AuthContext);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000); 
    return () => clearTimeout(timer);
  }, []);

  if (loading || showSplash) {
    return <SplashScreen />;
  }

  return (
    // ESTE WRAPPER SafeAreaProvider ES OBLIGATORIO PARA QUE EL MENU NO SE BAJE
    <SafeAreaProvider>
      <NavigationContainer>
        {/* StatusBar fija para que no mueva el diseño */}
        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
        
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {usuario ? (
            <Stack.Screen name="Main" component={MainTabNavigator} />
          ) : (
            <Stack.Group screenOptions={{ animation: 'fade' }}>
              <Stack.Screen name="LoginScreen" component={LoginScreen} />
              <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
            </Stack.Group>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default AppNavigator;