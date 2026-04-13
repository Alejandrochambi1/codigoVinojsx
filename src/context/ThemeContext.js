'use client';

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { colors } from '../theme/colors';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const deviceColorScheme = useColorScheme();
  const [theme, setTheme] = useState(deviceColorScheme || 'light');
  const [idioma, setIdioma] = useState('es');

  useEffect(() => {
    cargarPreferencias();
  }, []);

  const cargarPreferencias = async () => {
    try {
      const temaGuardado = await AsyncStorage.getItem('tema');
      const idiomaGuardado = await AsyncStorage.getItem('idioma');

      if (temaGuardado) {
        setTheme(temaGuardado);
      }

      if (idiomaGuardado) {
        setIdioma(idiomaGuardado);
      }
    } catch (error) {
      console.log('[ThemeContext] Error cargando preferencias:', error);
    }
  };

  const cambiarTema = async (nuevoTema) => {
    try {
      setTheme(nuevoTema);
      await AsyncStorage.setItem('tema', nuevoTema);
    } catch (error) {
      console.log('[ThemeContext] Error cambiando tema:', error);
    }
  };

  const cambiarIdioma = async (nuevoIdioma) => {
    try {
      setIdioma(nuevoIdioma);
      await AsyncStorage.setItem('idioma', nuevoIdioma);
    } catch (error) {
      console.log('[ThemeContext] Error cambiando idioma:', error);
    }
  };

  const coloresActuales = colors[theme] || colors.light;

  const value = {
    tema: theme,
    idioma,
    colores: coloresActuales,
    cambiarTema,
    cambiarIdioma,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
