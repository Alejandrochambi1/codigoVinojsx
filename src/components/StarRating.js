import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const StarRating = ({ rating, setRating, interactive = false }) => {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity
          key={star}
          disabled={!interactive}
          onPress={() => setRating(star)}
        >
          <Ionicons
            name={star <= rating ? "star" : "star-outline"}
            size={interactive ? 32 : 16}
            color="#C5A059" // Dorado
            style={{ marginRight: 5 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 }
});