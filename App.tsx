import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoryScreen from './src/screens/CategoryScreen';
import IngredientScreen from './src/screens/IngredientScreen';
import { SelectionProvider } from './src/state/SelectionContext';
import type { Dish } from './src/data/dishes';

// Define navigation types
export type RootStackParamList = {
  Category: undefined;
  Ingredient: { dish: Dish };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SelectionProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="Ingredient" component={IngredientScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SelectionProvider>
  );
}
