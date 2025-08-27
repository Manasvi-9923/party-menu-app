import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelection } from '../state/SelectionContext';
import type { Dish } from '../data/dishes';

interface Props {
  dish: Dish;
}

const DishCard: React.FC<Props> = ({ dish }) => {
  const { selectedDishes, toggleDishSelection } = useSelection();
  const navigation = useNavigation();
  const isSelected = selectedDishes.some(d => d.id === dish.id);

  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description}>{dish.description}</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Ingredients', { dish })}
        >
          <Text style={styles.ingredient}>🧾 Ingredient</Text>
        </TouchableOpacity>
      </View>

      <Image source={dish.image} style={styles.image} />

      <TouchableOpacity
        style={[styles.button, isSelected ? styles.removeBtn : styles.addBtn]}
        onPress={() => toggleDishSelection(dish)}
      >
        <Text style={styles.btnText}>{isSelected ? 'Remove' : 'Add +'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DishCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3,
    alignItems: 'center',
    gap: 10,
  },
  name: { fontWeight: 'bold', fontSize: 16 },
  description: { fontSize: 13, color: '#666', marginVertical: 4 },
  ingredient: { color: '#F77F00', fontWeight: 'bold', marginTop: 6 },
  image: { width: 70, height: 70, borderRadius: 8 },
  button: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginLeft: 'auto',
  },
  addBtn: { backgroundColor: '#DFF5DC' },
  removeBtn: { backgroundColor: '#FFDAD6' },
  btnText: { fontWeight: 'bold', color: '#333' },
});
