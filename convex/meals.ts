import { v } from "convex/values";
import { calculateIngredientCost } from "../lib/unitConversion";
import { mutation, query } from "./_generated/server";
import { getUser } from "./auth";

export const searchAndFilter = query({
  args: {
    searchTerm: v.optional(v.string()),
    category: v.optional(
      v.union(
        v.literal("BREAKFAST"),
        v.literal("LUNCH"),
        v.literal("DINNER"),
        v.literal("SNACK"),
        v.literal("DRINK")
      )
    ),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    let query = ctx.db
      .query("meals")
      .withIndex("byUserId", (q) => q.eq("userId", user._id));

    if (args.category) {
      query = query.filter((q) => q.eq(q.field("category"), args.category));
    }

    const meals = await query.collect();

    if (args.searchTerm && args.searchTerm.trim() !== "") {
      const searchterm = args.searchTerm.trim().toLowerCase();
      return meals.filter((meal) =>
        meal.name.toLowerCase().includes(searchterm)
      );
    }

    return meals;
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    notes: v.optional(v.string()),
    category: v.union(
      v.literal("BREAKFAST"),
      v.literal("LUNCH"),
      v.literal("DINNER"),
      v.literal("SNACK"),
      v.literal("DRINK")
    ),
    ingredients: v.array(
      v.object({
        ingredientId: v.id("ingredients"),
        quantity: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);
    const now = Date.now();

    // Validate all ingredients exist and belong to user, and calculate nutrition
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let totalCost = 0;

    for (const { ingredientId, quantity } of args.ingredients) {
      const ingredient = await ctx.db.get(ingredientId);
      if (!ingredient || ingredient.userId !== user._id) {
        throw new Error(
          `Ingredient ${ingredientId} not found or access denied`
        );
      }

      // Calculate nutrition for this ingredient
      const quantityNum = quantity || 0;
      const multiplier = quantityNum / ingredient.nutritionQuantity;

      totalCalories += ingredient.calories * multiplier;
      totalProtein += ingredient.protein * multiplier;
      totalCarbs += ingredient.carbs * multiplier;
      totalFat += ingredient.fat * multiplier;

      const ingredientCost = calculateIngredientCost(
        ingredient.costPerPurchase,
        ingredient.purchaseSize,
        ingredient.purchaseUnit,
        ingredient.nutritionQuantity,
        ingredient.nutritionUnit,
        quantityNum
      );
      totalCost += ingredientCost;
    }

    const mealId = await ctx.db.insert("meals", {
      userId: user._id,
      name: args.name,
      notes: args.notes,
      calories: Math.round(totalCalories),
      protein: Math.round(totalProtein * 10) / 10,
      carbs: Math.round(totalCarbs * 10) / 10,
      fat: Math.round(totalFat * 10) / 10,
      category: args.category,
      cost: totalCost, // Store full precision, only round for display
      createdAt: now,
      updatedAt: now,
    });

    for (const { ingredientId, quantity } of args.ingredients) {
      await ctx.db.insert("mealIngredients", {
        mealId,
        ingredientId,
        quantity,
      });
    }
    return mealId;
  },
});

export const remove = mutation({
  args: { id: v.id("meals") },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    const meal = await ctx.db.get(args.id);
    if (!meal || meal.userId !== user._id) {
      throw new Error("Meal not found or access denied");
    }

    const mealIngredients = await ctx.db
      .query("mealIngredients")
      .withIndex("byMealId", (q) => q.eq("mealId", args.id))
      .collect();

    await Promise.all([
      ...mealIngredients.map((mi) => ctx.db.delete(mi._id)),
      ctx.db.delete(args.id),
    ]);
    return args.id;
  },
});
