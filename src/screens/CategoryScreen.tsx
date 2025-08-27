import React, { useState, useContext, useMemo } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import SearchBar from "../components/SearchBar";
import FilterToggle from "../components/FilterToggle";
import DishCard from "../components/DishCard";
import { dishes } from "../data/dishes"; // ✅ fixed import
import { useSelection } from "../state/SelectionContext";
import type { RootStackParamList } from "../../App";

const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

const CategoryScreen = () => {
  const [activeCategory, setActiveCategory] = useState("STARTER");
  const [searchText, setSearchText] = useState("");
  const [filter, setFilter] = useState<"ALL" | "VEG" | "NON_VEG">("ALL"); // ✅ fixed type
  const { selectedDishes } = useSelection();

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Filter logic
  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const categoryMatch = dish.mealType.toUpperCase() === activeCategory; // ✅ normalize case
      const filterMatch = filter === "ALL" ? true : dish.type === filter;
      const searchMatch = dish.name.toLowerCase().includes(searchText.toLowerCase());
      return categoryMatch && filterMatch && searchMatch;
    });
  }, [activeCategory, filter, searchText]);

  return (
    <View style={styles.container}>
      {/* Category Tabs */}
      <View style={styles.tabContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.tab, activeCategory === cat && styles.activeTab]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.tabText, activeCategory === cat && styles.activeTabText]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search Bar */}
      <SearchBar value={searchText} onChange={setSearchText} />

      {/* Filter Toggle */}
      <FilterToggle value={filter} onChange={setFilter} />

      {/* Dish List */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <DishCard dish={item} />}
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Total Selected: {selectedDishes.length}</Text>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => {
            if (selectedDishes.length > 0) {
              navigation.navigate("Ingredient", { dish: selectedDishes[0] });
            }
          }}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "#f5f5f5",
  },
  tab: { padding: 10, borderRadius: 8 },
  activeTab: { backgroundColor: "#007bff" },
  tabText: { color: "#333", fontWeight: "500" },
  activeTabText: { color: "#fff" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  footerText: { fontSize: 16, fontWeight: "bold" },
  continueBtn: {
    backgroundColor: "#28a745",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  continueText: { color: "#fff", fontWeight: "bold" },
});
