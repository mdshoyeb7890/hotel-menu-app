import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MenuScreen from "../screens/MenuScreen";
import IngredientScreen from "../screens/IngredientScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Ingredient"
          component={IngredientScreen}
          options={{ title: "Ingredient list" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
