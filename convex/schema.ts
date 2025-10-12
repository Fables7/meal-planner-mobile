import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// Enums
export const PurchaseUnit = v.union(
  v.literal("g"), // grams
  v.literal("kg"), // kilograms
  v.literal("ml"), // milliliters
  v.literal("L"), // liters
  v.literal("pcs"), // pieces
  v.literal("tbsp"), // tablespoons
  v.literal("tsp"), // teaspoons
  v.literal("oz"), // ounces
  v.literal("lb"), // pounds
  v.literal("pt") // pints
);

export const IngredientType = v.union(
  v.literal("PANTRY"), // Canned goods, dry goods like oats, rice, pasta
  v.literal("STAPLES"), // Salt, oil, flour, sugar
  v.literal("PERISHABLE"), // Dairy, meat, eggs, fresh produce that need refrigeration
  v.literal("FREEZER") // Frozen food
);

export const MealCategory = v.union(
  v.literal("BREAKFAST"),
  v.literal("SNACK"),
  v.literal("DRINK"),
  v.literal("LUNCH"),
  v.literal("DINNER")
);

export const GoalType = v.union(
  v.literal("DEFICIT"),
  v.literal("BALANCED"),
  v.literal("SURPLUS")
);

// User table (existing)
export const User = {
  email: v.string(),
  externalId: v.string(),
  imageUrl: v.optional(v.string()),
  name: v.optional(v.string()),
};

// UserSettings table
export const UserSettings = {
  userId: v.string(),
  calorieGoal: v.number(),
  proteinPercent: v.number(), // percentage, e.g., 30 for 30%
  carbPercent: v.number(),
  fatPercent: v.number(),
  preventDuplicateMeals: v.optional(v.boolean()), // defaults to true in application logic
  mealsPerDay: v.optional(v.number()),
  mealTypes: v.optional(v.array(MealCategory)),
  goalType: v.optional(GoalType),

  createdAt: v.number(),
  updatedAt: v.number(),
};

// Ingredient table
export const Ingredient = {
  userId: v.string(),
  name: v.string(), // e.g., "Almond Milk"
  purchaseSize: v.number(), // e.g., 1.5 (liters)
  purchaseUnit: PurchaseUnit, // e.g., "L", "g", "ml", "pcs"
  costPerPurchase: v.number(), // e.g., 2.49 (for the whole bottle)
  type: IngredientType, // STAPLE, SHELF_STABLE, or PERISHABLE

  nutritionQuantity: v.number(),
  nutritionUnit: PurchaseUnit,
  calories: v.number(),
  protein: v.number(),
  carbs: v.number(),
  fat: v.number(),

  createdAt: v.number(),
  updatedAt: v.number(),
};

// Meal table
export const Meal = {
  userId: v.string(),
  name: v.string(),
  notes: v.optional(v.string()),
  calories: v.number(),
  protein: v.number(),
  carbs: v.number(),
  fat: v.number(),
  category: MealCategory,
  cost: v.optional(v.number()),
  createdAt: v.number(),
  updatedAt: v.number(),
};

// MealIngredient table (junction table)
export const MealIngredient = {
  mealId: v.id("meals"),
  ingredientId: v.id("ingredients"),
  quantity: v.number(), // Always stored in base unit (e.g., 1000g)
  unit: v.optional(v.string()), // User's preferred unit (e.g., "kg")
};

// MealPlan table
export const MealPlan = {
  userId: v.string(),
  weekStart: v.number(), // ISO week start (e.g., Monday) as timestamp
  totalCost: v.optional(v.number()),
  estimatedWasteCost: v.optional(v.number()),
  createdAt: v.number(),
  updatedAt: v.number(),
};

// DailyMeal table
export const DailyMeal = {
  mealPlanId: v.id("mealPlans"),
  mealId: v.id("meals"),
  date: v.number(), // DateTime as timestamp
  mealType: MealCategory,
};

export default defineSchema({
  users: defineTable(User).index("byExternalId", ["externalId"]),
  userSettings: defineTable(UserSettings).index("byUserId", ["userId"]), // for unique constraint
  ingredients: defineTable(Ingredient)
    .index("byUserId", ["userId"])
    .index("byUserIdAndName", ["userId", "name"]), // for unique constraint
  meals: defineTable(Meal)
    .index("byUserId", ["userId"])
    .index("byUserIdAndCategory", ["userId", "category"]),
  mealIngredients: defineTable(MealIngredient)
    .index("byMealId", ["mealId"])
    .index("byIngredientId", ["ingredientId"])
    .index("byMealAndIngredient", ["mealId", "ingredientId"]), // for unique constraint
  mealPlans: defineTable(MealPlan)
    .index("byUserId", ["userId"])
    .index("byUserIdAndWeekStart", ["userId", "weekStart"]),
  dailyMeals: defineTable(DailyMeal)
    .index("byMealPlanId", ["mealPlanId"])
    .index("byMealId", ["mealId"])
    .index("byDate", ["date"])
    .index("byMealPlanAndDate", ["mealPlanId", "date"]),
});
