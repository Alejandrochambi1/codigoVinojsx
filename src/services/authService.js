import { auth, db } from '../api/firebaseConfig';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export const authService = {
  // REGISTRO DE USUARIOS
  register: async (email, nombre, password) => {
    try {
      // 1. Crear el usuario en el sistema de Autenticación
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Crear el objeto de perfil para Firestore
      const userProfile = {
        uid: user.uid,
        email: email.toLowerCase(),
        nombre: nombre,
        rol: 'turista', // Por defecto
        favoritos: [],
        recetasGuardadas: [],
        aroArosFavoritos: [],
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${nombre}`,
        createdAt: new Date().toISOString(),
      };

      // 3. Guardar en la colección "users" de Firestore
      await setDoc(doc(db, "users", user.uid), userProfile);
      
      return userProfile;
    } catch (error) {
      // Traducción de errores comunes de Firebase
      let message = "Error al registrarse";
      if (error.code === 'auth/email-already-in-use') message = "Este correo ya está registrado.";
      if (error.code === 'auth/weak-password') message = "La contraseña es muy débil (mínimo 6 caracteres).";
      if (error.code === 'auth/invalid-email') message = "El formato del correo es inválido.";
      
      throw new Error(message);
    }
  },

  // INICIO DE SESIÓN
  login: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Obtener los datos del perfil desde Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        throw new Error("No se encontró el perfil del usuario.");
      }
    } catch (error) {
      let message = "Error al ingresar";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = "Correo o contraseña incorrectos.";
      }
      throw new Error(message);
    }
  },

  // CERRAR SESIÓN
  logout: async () => {
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error("Error al cerrar sesión.");
    }
  }
};