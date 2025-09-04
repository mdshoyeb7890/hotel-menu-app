import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CategoryTabs({
  categories,
  selectedCategory,
  setSelectedCategory,
  selectedDishes,
}) {
  return (
    <View style={styles.tabs}>
      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={[
            styles.tab,
            selectedCategory === cat && styles.activeTab,
          ]}
          onPress={() => setSelectedCategory(cat)}
        >
          <Text
            style={[
              styles.tabText,
              { color: selectedCategory === cat ? "#fff" : "#000" },
            ]}
          >
            {cat}
          </Text>
          <Text
            style={[
              styles.count,
              { color: selectedCategory === cat ? "#fff" : "#000" },
            ]}
          >
            {selectedDishes.filter((d) => d.mealType === cat).length}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    padding: 8,
    backgroundColor: "#e5e7eb",
    marginHorizontal: 4,
    alignItems: "center",
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "center",
  },
  activeTab: {
    backgroundColor: "#f97316", // orange highlight
  },
  tabText: {
    fontWeight: "bold",
    marginRight: 6,
  },
  count: {
    fontWeight: "bold",
  },
});
