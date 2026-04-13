import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
  Linking,
  useWindowDimensions, // Hook para dimensiones dinámicas
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import * as Location from 'expo-location';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { GOOGLE_MAPS_APIKEY } from '@env';

// Datos
import { bodegasData } from '../data/bodegasData';

const WINE_RED = '#722F37';
const GOLD = '#C5A059';

const MapScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const mapRef = useRef(null);
  
  const { destination } = route.params || {}; 

  const [origin, setOrigin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [routeInfo, setRouteInfo] = useState({ distance: 0, duration: 0 });

  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert("Permiso Denegado", "No podemos mostrar tu ubicación sin permiso.");
          setLoading(false);
          return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setOrigin({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      } catch (error) {
        console.log("Error GPS:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const centerOnUser = () => {
    if (origin && mapRef.current) {
      mapRef.current.animateToRegion({
        ...origin,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      }, 1000);
    }
  };

  const estilos = StyleSheet.create({
    container: { 
      flex: 1, 
      backgroundColor: '#E5E5E5' 
    },
    // El mapa ahora ocupa el 100% real sin salirse
    map: { 
      ...StyleSheet.absoluteFillObject 
    },
    // Botón Volver con mejor visibilidad
    backButton: {
      position: 'absolute',
      top: insets.top + 10,
      left: 15,
      backgroundColor: '#FFF',
      width: 45,
      height: 45,
      borderRadius: 22.5,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 10,
      shadowColor: '#000',
      shadowOpacity: 0.3,
      shadowRadius: 5,
      zIndex: 100,
    },
    // Botón Mi Ubicación (Flotante inteligente)
    locationBtn: {
      position: 'absolute',
      right: 15,
      bottom: (destination && routeInfo.distance > 0) ? insets.bottom + 120 : insets.bottom + 20,
      backgroundColor: '#FFF',
      width: 50,
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 8,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 5,
      zIndex: 90,
    },
    // Tarjeta de información Premium (Responsiva)
    infoCard: {
      position: 'absolute',
      bottom: insets.bottom + 15,
      left: 15,
      right: 15,
      backgroundColor: 'rgba(255, 255, 255, 0.96)',
      borderRadius: 20,
      padding: 18,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 15,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 10,
      borderWidth: 1,
      borderColor: 'rgba(0,0,0,0.05)',
    },
    markerWine: {
      backgroundColor: WINE_RED,
      padding: 6,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: '#FFF',
    },
    statBox: { flex: 1, alignItems: 'center' },
    statTitle: { fontSize: 10, color: '#888', fontWeight: 'bold', textTransform: 'uppercase' },
    statValue: { fontSize: 16, fontWeight: 'bold', color: WINE_RED },
    divider: { width: 1, height: 35, backgroundColor: '#DDD', marginHorizontal: 10 }
  });

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FDFCFB' }}>
        <ActivityIndicator size="large" color={WINE_RED} />
        <Text style={{marginTop: 10, color: WINE_RED, fontWeight: 'bold'}}>Preparando mapa...</Text>
      </View>
    );
  }

  return (
    <View style={estilos.container}>
      {/* BOTÓN VOLVER */}
      <TouchableOpacity style={estilos.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={WINE_RED} />
      </TouchableOpacity>

      {/* BOTÓN MI UBICACIÓN */}
      <TouchableOpacity style={estilos.locationBtn} onPress={centerOnUser}>
        <MaterialCommunityIcons name="crosshairs-gps" size={26} color={WINE_RED} />
      </TouchableOpacity>

      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={estilos.map}
        customMapStyle={mapTheme} // Aplicamos tema premium
        initialRegion={{
          latitude: destination?.latitude || -21.432,
          longitude: destination?.longitude || -65.395,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation={true}
        showsMyLocationButton={false}
      >
        {/* Marcadores de Bodegas de la Data */}
        {bodegasData.map((bodega) => (
          <Marker
            key={bodega.id}
            coordinate={{
              latitude: bodega.ubicacion.latitude,
              longitude: bodega.ubicacion.longitude,
            }}
          >
            <View style={estilos.markerWine}>
              <MaterialCommunityIcons name="glass-wine" size={16} color="#FFF" />
            </View>
          </Marker>
        ))}

        {/* Marcador de Destino Seleccionado */}
        {destination && (
          <Marker coordinate={destination}>
            <View style={[estilos.markerWine, { backgroundColor: GOLD }]}>
              <MaterialCommunityIcons name="flag-variant" size={18} color="#FFF" />
            </View>
          </Marker>
        )}

        {/* Trazado de Ruta Inteligente */}
        {origin && destination && (
          <MapViewDirections
            origin={origin}
            destination={destination}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={4}
            strokeColor={WINE_RED}
            onReady={(result) => {
              setRouteInfo({
                distance: result.distance.toFixed(1),
                duration: Math.ceil(result.duration)
              });
              // El zoom ahora es proporcional al tamaño de la pantalla
              mapRef.current.fitToCoordinates(result.coordinates, {
                edgePadding: { 
                  top: windowHeight * 0.1, 
                  right: windowWidth * 0.1, 
                  bottom: windowHeight * 0.3, 
                  left: windowWidth * 0.1 
                },
              });
            }}
          />
        )}
      </MapView>

      {/* TARJETA INFERIOR (Solo aparece si hay ruta activa) */}
      {destination && routeInfo.distance > 0 && (
        <View style={estilos.infoCard}>
          <View style={estilos.statBox}>
            <Text style={estilos.statTitle}>Distancia</Text>
            <Text style={estilos.statValue}>{routeInfo.distance} km</Text>
          </View>
          
          <View style={estilos.divider} />

          <View style={estilos.statBox}>
            <Text style={estilos.statTitle}>Tiempo</Text>
            <Text style={[estilos.statValue, { color: GOLD }]}>{routeInfo.duration} min</Text>
          </View>

          <View style={estilos.divider} />

          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => {
              const url = Platform.select({
                ios: `maps:0,0?q=${destination.latitude},${destination.longitude}`,
                android: `geo:0,0?q=${destination.latitude},${destination.longitude}`
              });
              Linking.openURL(url);
            }}
          >
            <MaterialCommunityIcons name="google-maps" size={32} color={WINE_RED} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// Tema de Mapa Premium (Silver/Minimal) para que no distraiga
const mapTheme = [
  { "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }] },
  { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
  { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#ffffff" }] },
  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#e9e9e9" }] }
];

export default MapScreen;