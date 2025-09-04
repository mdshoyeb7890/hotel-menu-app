import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function DishCard({ dish, onAdd, onRemove, onViewIngredients, isAdded }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: dish.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{dish.name}</Text>
        <Text style={styles.desc}>{dish.description.slice(0, 40)}...</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onViewIngredients}>
            <Text style={styles.ingredient}>Ingredient</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: isAdded ? '#f87171' : '#4ade80' }]}
            onPress={isAdded ? onRemove : onAdd}
          >
            <Text style={styles.buttonText}>{isAdded ? "Remove" : "Add +"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', marginVertical: 8, backgroundColor: '#fff', padding: 10, borderRadius: 10 },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { flex: 1, marginLeft: 10 },
  title: { fontSize: 16, fontWeight: 'bold' },
  desc: { fontSize: 12, color: '#555' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  ingredient: { color: '#f59e0b', fontWeight: 'bold' },
  button: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});
