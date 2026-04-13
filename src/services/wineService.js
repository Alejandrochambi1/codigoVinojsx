import { db } from '../api/firebaseConfig';
import { collection, getDocs, doc, getDoc, query, where } from "firebase/firestore";

export const wineService = {
  // Obtener todos los vinos de Firebase
  getAllWines: async () => {
    try {
      const winesRef = collection(db, "wines");
      const snapshot = await getDocs(winesRef);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error("Error al obtener vinos:", error);
      throw error;
    }
  },

  // Obtener vinos por categoría (Tinto, Blanco, etc.)
  getWinesByType: async (type) => {
    try {
      const winesRef = collection(db, "wines");
      const q = query(winesRef, where("tipo", "==", type));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }
};