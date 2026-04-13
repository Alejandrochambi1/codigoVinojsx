import React, { createContext, useState, useEffect, useCallback } from 'react';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, updateDoc, onSnapshot } from "firebase/firestore";
import { auth, db } from '../api/firebaseConfig';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. ESCUCHAR CAMBIOS DE AUTENTICACIÓN Y DATOS EN TIEMPO REAL
  useEffect(() => {
    let unsubscribeFirestore = () => {};

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      
      if (firebaseUser) {
        // En lugar de getDoc (una sola vez), usamos onSnapshot para que 
        // si cambias algo en Firebase Console, la App se actualice sola.
        const perfilRef = doc(db, "users", firebaseUser.uid);
        
        unsubscribeFirestore = onSnapshot(perfilRef, (docSnap) => {
          if (docSnap.exists()) {
            setUsuario({ ...docSnap.data(), uid: firebaseUser.uid });
          } else {
            console.warn("El documento de perfil no existe en Firestore.");
            setUsuario(null);
          }
          setLoading(false);
        }, (error) => {
          console.error("Error en onSnapshot:", error);
          setLoading(false);
        });

      } else {
        // Limpieza total cuando no hay usuario
        setUsuario(null);
        unsubscribeFirestore();
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      unsubscribeFirestore();
    };
  }, []);

  // 2. FUNCIÓN PARA ACTUALIZAR DATOS EN FIRESTORE (FAVORITOS, ETC.)
  const syncWithCloud = async (newData) => {
    if (!auth.currentUser) return;
    try {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, newData);
      // No necesitamos setUsuario aquí porque onSnapshot lo hará por nosotros
    } catch (error) {
      console.error("Error al sincronizar con Firestore:", error);
      throw error;
    }
  };

  // --- MÉTODOS DE AUTENTICACIÓN ---

  const login = async (email, password) => {
    try {
      // El servicio ahora solo se encarga del proceso técnico de login
      await authService.login(email, password);
    } catch (error) {
      throw error;
    }
  };

  const register = async (email, nombre, password) => {
    try {
      await authService.register(email, nombre, password);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      // 1. Cerrar sesión en Firebase (Servidor)
      await signOut(auth);
      // 2. Resetear estado local inmediatamente
      setUsuario(null);
    } catch (error) {
      console.error("Error crítico al cerrar sesión:", error);
    }
  };

  // --- MÉTODOS PARA FAVORITOS (Vinos, Recetas, Aros) ---

  const toggleFavoriteVino = async (vinoId) => {
    if (!usuario) return;
    const favoritos = usuario.favoritos || [];
    const nuevosFavoritos = favoritos.includes(vinoId)
      ? favoritos.filter(id => id !== vinoId)
      : [...favoritos, vinoId];
    
    await syncWithCloud({ favoritos: nuevosFavoritos });
  };

  const toggleFavoriteReceta = async (recetaId) => {
    if (!usuario) return;
    const recetas = usuario.recetasGuardadas || [];
    const nuevasRecetas = recetas.includes(recetaId)
      ? recetas.filter(id => id !== recetaId)
      : [...recetas, recetaId];

    await syncWithCloud({ recetasGuardadas: nuevasRecetas });
  };

  const toggleFavoriteAroAro = async (aroId) => {
    if (!usuario) return;
    const aros = usuario.aroArosFavoritos || [];
    const nuevosAros = aros.includes(aroId)
      ? aros.filter(id => id !== aroId)
      : [...aros, aroId];

    await syncWithCloud({ aroArosFavoritos: nuevosAros });
  };

  // ALIAS PARA COMPATIBILIDAD CON TUS PANTALLAS (Botones de borrar)
  const removeFavoriteVino = (id) => toggleFavoriteVino(id);
  const removeFavoriteReceta = (id) => toggleFavoriteReceta(id);
  const removeFavoriteAroAro = (id) => toggleFavoriteAroAro(id);
  
  // Por si alguna pantalla usa addFavorite genérico
  const addFavorite = (id) => toggleFavoriteVino(id);

  return (
    <AuthContext.Provider value={{ 
      usuario, 
      loading, 
      login, 
      register, 
      logout,
      addFavorite,
      // Vinos
      toggleFavoriteVino,
      removeFavoriteVino,
      // Recetas
      toggleFavoriteReceta,
      removeFavoriteReceta,
      // Aro Aros
      toggleFavoriteAroAro,
      removeFavoriteAroAro,
      isAuthenticated: !!usuario 
    }}>
      {children}
    </AuthContext.Provider>
  );
};