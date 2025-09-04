import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Switch,
  TouchableOpacity,
  FlatList,
} from "react-native";
import CategoryTabs from "../components/CategoryTabs";
import DishCard from "../components/DishCard";
import dishesData from "../data/dishes.json";

export default function MenuScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("MAIN COURSE");
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);

  const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

  // Filter dishes
  const filteredDishes = dishesData.filter((dish) => {
    const matchCategory = dish.mealType === selectedCategory;
    const matchSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    const matchType =
      (vegOnly && dish.type === "VEG") ||
      (nonVegOnly && dish.type === "NONVEG") ||
      (!vegOnly && !nonVegOnly);
    return matchCategory && matchSearch && matchType;
  });

  const handleAdd = (dish) => {
    setSelectedDishes((prev) => [...prev, dish]);
  };

  const handleRemove = (dish) => {
    setSelectedDishes((prev) => prev.filter((d) => d.id !== dish.id));
  };

  return (
    <View style={styles.container}>
      {/* Search */}
      <TextInput
        style={styles.search}
        placeholder="Search dish for your party..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Category Tabs */}
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDishes={selectedDishes}
      />

      {/* Veg / Non-Veg Filters */}
      <View style={styles.filters}>
        <View style={styles.filter}>
          <Text>Veg</Text>
          <Switch value={vegOnly} onValueChange={setVegOnly} />
        </View>
        <View style={styles.filter}>
          <Text>Non-Veg</Text>
          <Switch value={nonVegOnly} onValueChange={setNonVegOnly} />
        </View>
      </View>

      {/* Dish List (no cuisine accordion) */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isAdded={selectedDishes.some((d) => d.id === item.id)}
            onAdd={() => handleAdd(item)}
            onRemove={() => handleRemove(item)}
            onViewIngredients={() =>
              navigation.navigate("Ingredient", { dish: item })
            }
          />
        )}
      />

      {/* Footer Summary */}
      <View style={styles.footer}>
        <Text style={{ fontWeight: "bold" }}>
          Total Dish Selected {selectedDishes.length}
        </Text>
        <TouchableOpacity style={styles.continueBtn}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 10 },
  search: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  filters: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  filter: { flexDirection: "row", alignItems: "center" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  continueBtn: {
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
});
