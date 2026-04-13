import { db } from '../api/firebaseConfig';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";

/**
 * Servicio encargado de la gestión de datos dinámicos en Firebase Firestore.
 * Maneja reseñas, calificaciones y comentarios de los usuarios.
 */
export const dataService = {
  
  /**
   * 1. ENVIAR RESEÑA Y CALIFICACIÓN
   * Guarda la opinión de un turista sobre una bodega o lugar turístico.
   * @param {string} placeId - ID de la bodega o lugar (ej: 'b1', 'l1').
   * @param {string} userId - UID del usuario autenticado.
   * @param {string} userName - Nombre que se mostrará en la reseña.
   * @param {string} comment - Texto de la opinión.
   * @param {number} rating - Calificación del 1 al 5.
   */
  sendReview: async (placeId, userId, userName, comment, rating) => {
    try {
      const reviewRef = collection(db, "reviews");
      
      const newReview = {
        placeId, 
        userId,
        userName,
        comment: comment.trim(),
        rating: Number(rating),
        createdAt: serverTimestamp(), // Fecha oficial del servidor de Google
      };

      const docRef = await addDoc(reviewRef, newReview);
      console.log("Reseña enviada con ID: ", docRef.id);
      return docRef.id;
    } catch (error) {
      console.error("Error al enviar reseña a Firestore:", error);
      throw new Error("No se pudo publicar tu comentario. Inténtalo de nuevo.");
    }
  },

  /**
   * 2. OBTENER RESEÑAS DE UN LUGAR
   * Trae todas las opiniones guardadas para un ID específico, ordenadas por las más recientes.
   * @param {string} placeId - ID de la bodega o lugar.
   */
  getReviews: async (placeId) => {
    try {
      const reviewsRef = collection(db, "reviews");
      
      // Creamos la consulta filtrando por lugar y ordenando por fecha descendente
      const q = query(
        reviewsRef,
        where("placeId", "==", placeId),
        orderBy("createdAt", "desc")
      );

      const querySnapshot = await getDocs(q);
      
      // Mapeamos los documentos a un array de objetos limpios
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Convertimos el timestamp de Firebase a un objeto Date de JS si existe
        createdAt: doc.data().createdAt?.toDate() || new Date(),
      }));
    } catch (error) {
      console.error("Error al obtener reseñas de Firestore:", error);
      // Retornamos un array vacío para no romper la interfaz
      return [];
    }
  }
};