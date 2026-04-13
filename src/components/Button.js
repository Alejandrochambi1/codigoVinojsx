// src/components/Button.js
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  Dimensions,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon = null,
  fullWidth = false,
  style,
  ...props
}) => {
  // Paleta de colores
  const WINE_RED = '#7A2E43';
  const WINE_RED_LIGHT = '#A64D6E';
  const GOLD = '#C9A55D';
  const CREAM = '#F8F3E9';
  const DARK_BROWN = '#3A2618';

  const estilos = StyleSheet.create({
    container: {
      alignSelf: fullWidth ? 'stretch' : 'auto',
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: size === 'sm' 
        ? Math.min(12, SCREEN_WIDTH * 0.03) 
        : size === 'lg' 
          ? Math.min(18, SCREEN_WIDTH * 0.045)
          : Math.min(15, SCREEN_WIDTH * 0.0375),
      paddingHorizontal: size === 'sm'
        ? Math.min(20, SCREEN_WIDTH * 0.05)
        : size === 'lg'
          ? Math.min(30, SCREEN_WIDTH * 0.075)
          : Math.min(25, SCREEN_WIDTH * 0.0625),
      borderRadius: Math.min(16, SCREEN_WIDTH * 0.04),
      backgroundColor: variant === 'primary' ? WINE_RED : 
                     variant === 'secondary' ? GOLD : 
                     'transparent',
      borderWidth: variant === 'outline' ? 2 : 0,
      borderColor: variant === 'outline' ? WINE_RED : 'transparent',
      opacity: disabled || loading ? 0.7 : 1,
      elevation: 3,
      shadowColor: DARK_BROWN,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    text: {
      fontSize: size === 'sm'
        ? Math.min(14, SCREEN_WIDTH * 0.035)
        : size === 'lg'
          ? Math.min(18, SCREEN_WIDTH * 0.045)
          : Math.min(16, SCREEN_WIDTH * 0.04),
      fontWeight: '800',
      color: variant === 'primary' || variant === 'secondary' 
        ? '#FFFFFF' 
        : WINE_RED,
      marginLeft: icon && !loading ? Math.min(8, SCREEN_WIDTH * 0.02) : 0,
      letterSpacing: Math.min(0.5, SCREEN_WIDTH * 0.00125),
    },
  });

  return (
    <View style={[estilos.container, style]}>
      <TouchableOpacity
        style={estilos.button}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        {...props}
      >
        {loading && (
          <ActivityIndicator 
            color="#FFFFFF" 
            size={Math.min(20, SCREEN_WIDTH * 0.05)} 
          />
        )}
        {icon && !loading && icon}
        <Text style={estilos.text}>
          {loading ? 'CARGANDO...' : title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};