import { api } from "@/convex/_generated/api";
import { CreateMealData, Meal, MealId } from "@/types/schema";
import { useMutation, useQuery } from "convex/react";
import { Alert } from "react-native";

export const useMeals = (
  searchTerm?: string,
  category?: string,
  id?: string
) => {
  const allMeals = useQuery(api.meals.searchAndFilter, {
    searchTerm: searchTerm || undefined,
    category: category && category !== "ALL" ? (category as any) : undefined,
  });

  const mealIngredients = useQuery(
    api.mealIngredients.getByMealId,
    id ? { mealId: id as MealId } : "skip"
  );

  // Mutations
  const createMealMutation = useMutation(api.meals.create);
  const deleteMealMutation = useMutation(api.meals.remove);

  // Create meal with error handling
  const createMeal = async (data: CreateMealData) => {
    try {
      const result = await createMealMutation(data);
      Alert.alert("Success", "Meal created successfully!");
      return result;
    } catch (error) {
      Alert.alert("Error", "Failed to create meal. Please try again.");
      console.error("Error creating meal:", error);
      throw error;
    }
  };

  const deleteMeal = async (meal: Pick<Meal, "_id" | "name">) => {
    return new Promise((resolve, reject) => {
      Alert.alert(
        "Delete Meal",
        `Are you sure you want to delete "${meal.name}"? This action cannot be undone.`,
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
                await deleteMealMutation({ id: meal._id as any });
                resolve(true);
              } catch (error) {
                Alert.alert(
                  "Error",
                  "Failed to delete meal. Please try again."
                );
                console.error("Error deleting meal:", error);
                reject(error);
              }
            },
          },
        ]
      );
    });
  };

  return {
    mealIngredients,
    allMeals,
    createMeal,
    deleteMeal,
  };
};
