import React from "react";
import { View, Text, FlatList, StyleSheet, Image } from "react-native";

export default function IngredientScreen({ route }) {
  const { dish } = route.params;

  return (
    <View style={styles.container}>
      {/* Dish image and title */}
      <View style={styles.header}>
        <Image source={{ uri: dish.image }} style={styles.image} />
        <Text style={styles.title}>{dish.name}</Text>
        <Text style={styles.desc}>{dish.description}</Text>
      </View>

      {/* Ingredients List */}
      <Text style={styles.sectionTitle}>Ingredients</Text>
      <FlatList
        data={dish.ingredients}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.ingredientRow}>
            <Text style={styles.ingredientName}>{item.name}</Text>
            <Text style={styles.ingredientQty}>{item.quantity}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: { alignItems: "center", marginBottom: 16 },
  image: { width: 150, height: 150, borderRadius: 12, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: "bold" },
  desc: { fontSize: 14, color: "#555", textAlign: "center", marginVertical: 4 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  ingredientName: { fontSize: 16 },
  ingredientQty: { fontSize: 16, fontWeight: "bold" },
});
