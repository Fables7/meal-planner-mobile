import { useMutation, useQuery } from "convex/react";
import { Alert } from "react-native";
import { api } from "../convex/_generated/api";
import {
  CreateIngredientData,
  Ingredient,
  UpdateIngredientData,
} from "../types/schema";

export const useIngredients = (searchTerm?: string, type?: string) => {
  // Queries - use server-side filtering when search/filter params are provided
  const allIngredients = useQuery(api.ingredients.searchAndFilter, {
    searchTerm: searchTerm || undefined,
    type: type && type !== "ALL" ? (type as any) : undefined,
  });

  // Mutations
  const createIngredientMutation = useMutation(api.ingredients.create);
  const updateIngredientMutation = useMutation(api.ingredients.update);
  const deleteIngredientMutation = useMutation(api.ingredients.remove);
  const addSampleIngredientsMutation = useMutation(
    api.ingredients.addSampleIngredients
  );

  // Create ingredient with error handling
  const createIngredient = async (data: CreateIngredientData) => {
    try {
      const result = await createIngredientMutation(data);
      Alert.alert("Success", "Ingredient added successfully!");
      return result;
    } catch (error) {
      Alert.alert("Error", "Failed to add ingredient. Please try again.");
      console.error("Error creating ingredient:", error);
      throw error;
    }
  };

  // Update ingredient with error handling
  const updateIngredient = async (id: string, data: UpdateIngredientData) => {
    try {
      const result = await updateIngredientMutation({
        id: id as any,
        ...data,
      });
      Alert.alert("Success", "Ingredient updated successfully!");
      return result;
    } catch (error) {
      Alert.alert("Error", "Failed to update ingredient. Please try again.");
      console.error("Error updating ingredient:", error);
      throw error;
    }
  };

  // Delete ingredient with confirmation and error handling
  const deleteIngredient = async (
    ingredient: Pick<Ingredient, "_id" | "name">
  ) => {
    return new Promise((resolve, reject) => {
      Alert.alert(
        "Delete Ingredient",
        `Are you sure you want to delete "${ingredient.name}"? This action cannot be undone.`,
        [
          {
            text: "Cancel",
            style: "cancel",
            onPress: () => resolve(false),
          },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              try {
                await deleteIngredientMutation({ id: ingredient._id as any });
                resolve(true);
              } catch (error) {
                Alert.alert(
                  "Error",
                  "Failed to delete ingredient. Please try again."
                );
                console.error("Error deleting ingredient:", error);
                reject(error);
              }
            },
          },
        ]
      );
    });
  };

  // Add sample ingredients with error handling
  const addSampleIngredients = async () => {
    try {
      const result = await addSampleIngredientsMutation({});
      Alert.alert("Success", "Sample ingredients added successfully!");
      return result;
    } catch (error) {
      Alert.alert(
        "Error",
        "Failed to add sample ingredients. Please try again."
      );
      console.error("Error adding sample ingredients:", error);
      throw error;
    }
  };

  return {
    // Data
    allIngredients,

    // Actions
    createIngredient,
    updateIngredient,
    deleteIngredient,
    addSampleIngredients,
  };
};
