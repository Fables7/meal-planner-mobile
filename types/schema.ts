import { Doc, Id } from "../convex/_generated/dataModel";

// Extract types from the schema
export type Ingredient = Doc<"ingredients">;
export type IngredientId = Id<"ingredients">;

export type User = Doc<"users">;
export type UserId = Id<"users">;

export type UserSettings = Doc<"userSettings">;
export type UserSettingsId = Id<"userSettings">;

export type Meal = Doc<"meals">;
export type MealId = Id<"meals">;

export type MealIngredient = Doc<"mealIngredients">;
export type MealIngredientId = Id<"mealIngredients">;

export type MealPlan = Doc<"mealPlans">;
export type MealPlanId = Id<"mealPlans">;

export type DailyMeal = Doc<"dailyMeals">;
export type DailyMealId = Id<"dailyMeals">;

// Extract enum types from the schema
export type PurchaseUnit = Ingredient["purchaseUnit"];
export type IngredientType = Ingredient["type"];
export type MealCategory = Meal["category"];

// Helper types for creating/updating ingredients
export type CreateIngredientData = Omit<
  Ingredient,
  "_id" | "_creationTime" | "userId" | "createdAt" | "updatedAt"
>;
export type UpdateIngredientData = Partial<
  Omit<
    Ingredient,
    "_id" | "_creationTime" | "userId" | "createdAt" | "updatedAt"
  >
>;

export type CreateMealData = Omit<
  Meal & {
    ingredients: { ingredientId: IngredientId; quantity: number }[];
  },
  "_id" | "_creationTime" | "userId" | "createdAt" | "updatedAt"
>;
export type UpdateMealData = Partial<
  Omit<
    Meal & {
      ingredients: { ingredientId: IngredientId; quantity: number }[];
    },
    "_id" | "_creationTime" | "userId" | "createdAt" | "updatedAt"
  >
>;

// Helper types for form data (with string values for inputs)
export type IngredientFormData = {
  name: string;
  purchaseSize: string;
  purchaseUnit: PurchaseUnit;
  costPerPurchase: string;
  type: IngredientType;
  nutritionQuantity: string;
  nutritionUnit: PurchaseUnit;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
};
