// src/components/Input.js
import React, { useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const Input = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  label,
  error = null,
  icon = null,
  keyboardType = 'default',
  autoCapitalize = 'none',
  style,
  editable = true,
  onFocus,
  onBlur,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Paleta de colores Premium consistente
  const WINE_RED = '#7A2E43';
  const GOLD = '#C9A55D';
  const CREAM = '#F8F3E9';
  const DARK_BROWN = '#3A2618';

  const estilos = StyleSheet.create({
    container: {
      marginBottom: Math.min(20, SCREEN_WIDTH * 0.05),
      width: '100%',
    },
    label: {
      fontSize: Math.min(14, SCREEN_WIDTH * 0.035),
      fontWeight: '700',
      color: DARK_BROWN,
      marginBottom: Math.min(6, SCREEN_WIDTH * 0.015),
      marginLeft: Math.min(4, SCREEN_WIDTH * 0.01),
      opacity: 0.9,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: CREAM,
      borderRadius: Math.min(16, SCREEN_WIDTH * 0.04),
      borderWidth: 1.5,
      borderColor: error 
        ? '#E74C3C' 
        : isFocused 
          ? WINE_RED 
          : 'rgba(122, 46, 67, 0.2)',
      paddingHorizontal: Math.min(16, SCREEN_WIDTH * 0.04),
      height: Math.min(54, SCREEN_WIDTH * 0.135),
    },
    input: {
      flex: 1,
      fontSize: Math.min(16, SCREEN_WIDTH * 0.04),
      color: DARK_BROWN,
      paddingHorizontal: Math.min(8, SCREEN_WIDTH * 0.02),
      textAlignVertical: 'center',
      includeFontPadding: false,
      paddingTop: Platform.OS === 'android' ? Math.min(4, SCREEN_WIDTH * 0.01) : 0,
      paddingBottom: Platform.OS === 'android' ? Math.min(4, SCREEN_WIDTH * 0.01) : 0,
    },
    iconLeft: {
      marginRight: Math.min(8, SCREEN_WIDTH * 0.02),
    },
    passwordToggle: {
      padding: Math.min(8, SCREEN_WIDTH * 0.02),
      marginLeft: Math.min(4, SCREEN_WIDTH * 0.01),
    },
    errorText: {
      fontSize: Math.min(12, SCREEN_WIDTH * 0.03),
      color: '#E74C3C',
      marginTop: Math.min(4, SCREEN_WIDTH * 0.01),
      marginLeft: Math.min(12, SCREEN_WIDTH * 0.03),
      fontWeight: '600',
    },
  });

  const handleFocus = (e) => {
    setIsFocused(true);
    onFocus && onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur && onBlur(e);
  };

  return (
    <View style={[estilos.container, style]}>
      {label && <Text style={estilos.label}>{label}</Text>}

      <View style={estilos.inputWrapper}>
        {icon && (
          <MaterialCommunityIcons 
            name={icon} 
            size={Math.min(22, SCREEN_WIDTH * 0.055)} 
            color={isFocused ? WINE_RED : '#666'} 
            style={estilos.iconLeft}
          />
        )}

        <TextInput
          style={estilos.input}
          placeholder={placeholder}
          placeholderTextColor="#999"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={handleFocus}
          onBlur={handleBlur}
          selectionColor={WINE_RED}
          editable={editable}
          blurOnSubmit={false}
          {...props}
        />

        {secureTextEntry && (
          <TouchableOpacity 
            onPress={() => setShowPassword(!showPassword)}
            style={estilos.passwordToggle}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={Math.min(22, SCREEN_WIDTH * 0.055)}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>

      {error && <Text style={estilos.errorText}>{error}</Text>}
    </View>
  );
};