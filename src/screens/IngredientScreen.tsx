import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../../App';

type Route = RouteProp<RootStackParamList, 'Ingredient'>;

const IngredientScreen = () => {
  const { params } = useRoute<Route>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{params.dish.name}</Text>
      <Text style={styles.subtitle}>Ingredients (mocked)</Text>
      <Text>- Tomato</Text>
      <Text>- Onion</Text>
      <Text>- Paneer</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { marginTop: 12, fontSize: 16, fontWeight: '500' },
});

export default IngredientScreen;
