import { v } from "convex/values";
import { calculateIngredientCost, convertUnits } from "../lib/unitConversion";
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
        unit: v.optional(v.string()), // User's preferred unit
      })
    ),
    // Pre-fetched data to avoid database calls
    allIngredients: v.optional(v.array(v.any())),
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

    // Use pre-fetched ingredients if available, otherwise fetch from DB
    let fetchedIngredients;
    if (args.allIngredients && args.allIngredients.length > 0) {
      // Use pre-fetched data - much faster!
      const ingredientMap = new Map(
        args.allIngredients.map((ing) => [ing._id, ing])
      );
      fetchedIngredients = args.ingredients.map(({ ingredientId }) =>
        ingredientMap.get(ingredientId)
      );
    } else {
      // Fallback to database fetch
      const ingredientIds = args.ingredients.map((i) => i.ingredientId);
      fetchedIngredients = await Promise.all(
        ingredientIds.map((id) => ctx.db.get(id))
      );
    }

    // Validate ownership
    for (let i = 0; i < fetchedIngredients.length; i++) {
      const ing = fetchedIngredients[i];
      if (!ing || ing.userId !== user._id) {
        throw new Error(
          `Ingredient ${args.ingredients[i].ingredientId} not found or access denied`
        );
      }
    }

    // Calculate totals using fetched ingredients
    for (let i = 0; i < args.ingredients.length; i++) {
      const { quantity, unit } = args.ingredients[i];
      const ingredient = fetchedIngredients[i]!;

      const quantityNum = quantity || 0;
      // Convert the entered quantity (with user's unit) to the ingredient's nutrition unit
      const usedQuantityInNutritionUnits = convertUnits(
        quantityNum,
        (unit as any) || ingredient.nutritionUnit,
        ingredient.nutritionUnit
      );
      const multiplier =
        usedQuantityInNutritionUnits / ingredient.nutritionQuantity;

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
        usedQuantityInNutritionUnits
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

    for (let i = 0; i < args.ingredients.length; i++) {
      const { ingredientId, quantity, unit } = args.ingredients[i];
      const ingredient = fetchedIngredients[i];
      if (!ingredient) continue;
      const quantityNum = quantity || 0;
      // Always store quantity normalized to the ingredient's nutrition unit
      const usedQuantityInNutritionUnits = convertUnits(
        quantityNum,
        (unit as any) || ingredient.nutritionUnit,
        ingredient.nutritionUnit
      );
      await ctx.db.insert("mealIngredients", {
        mealId,
        ingredientId,
        quantity: usedQuantityInNutritionUnits,
        unit,
      });
    }
    return mealId;
  },
});

export const update = mutation({
  args: {
    id: v.id("meals"),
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
        unit: v.optional(v.string()), // User's preferred unit
      })
    ),
    dirtyFields: v.optional(
      v.object({
        name: v.boolean(),
        notes: v.boolean(),
        category: v.boolean(),
        ingredients: v.boolean(),
      })
    ),
    // Pre-fetched data to avoid database calls
    allIngredients: v.optional(v.array(v.any())),
    existingMealIngredients: v.optional(v.array(v.any())),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);
    const meal = await ctx.db.get(args.id);
    if (!meal || meal.userId !== user._id) {
      throw new Error("Meal not found or access denied");
    }

    // Use dirtyFields to determine what needs updating (much more efficient!)
    const ingredientsChanged = args.dirtyFields?.ingredients || false;
    const basicFieldsChanged =
      args.dirtyFields?.name ||
      args.dirtyFields?.notes ||
      args.dirtyFields?.category ||
      false;

    // Early return if nothing changed
    if (!ingredientsChanged && !basicFieldsChanged) {
      return args.id;
    }

    let updateData: any = {
      updatedAt: Date.now(),
    };

    // Only update fields that actually changed
    if (args.dirtyFields?.name) updateData.name = args.name;
    if (args.dirtyFields?.notes) updateData.notes = args.notes;
    if (args.dirtyFields?.category) updateData.category = args.category;

    // Only recalculate nutrition if ingredients changed
    if (ingredientsChanged) {
      // Validate all ingredients exist and belong to user, and calculate nutrition
      let totalCalories = 0;
      let totalProtein = 0;
      let totalCarbs = 0;
      let totalFat = 0;
      let totalCost = 0;

      // Use pre-fetched ingredients if available, otherwise fetch from DB
      let ingredients;
      if (args.allIngredients && args.allIngredients.length > 0) {
        // Use pre-fetched data - much faster!
        const ingredientMap = new Map(
          args.allIngredients.map((ing) => [ing._id, ing])
        );
        ingredients = args.ingredients.map(({ ingredientId }) =>
          ingredientMap.get(ingredientId)
        );
      } else {
        // Fallback to database fetch
        const ingredientIds = args.ingredients.map((i) => i.ingredientId);
        ingredients = await Promise.all(
          ingredientIds.map((id) => ctx.db.get(id))
        );
      }

      // Validate and calculate nutrition in a single pass
      for (let i = 0; i < args.ingredients.length; i++) {
        const { quantity, unit } = args.ingredients[i];
        const ingredient = ingredients[i];

        // Validate ingredient
        if (!ingredient || ingredient.userId !== user._id) {
          throw new Error(
            `Ingredient ${args.ingredients[i].ingredientId} not found or access denied`
          );
        }

        // Calculate nutrition for this ingredient
        const quantityNum = quantity || 0;
        // Convert the entered quantity (with user's unit) to the ingredient's nutrition unit
        const usedQuantityInNutritionUnits = convertUnits(
          quantityNum,
          (unit as any) || ingredient.nutritionUnit,
          ingredient.nutritionUnit
        );
        const multiplier =
          usedQuantityInNutritionUnits / ingredient.nutritionQuantity;

        totalCalories += ingredient.calories * multiplier;
        totalProtein += ingredient.protein * multiplier;
        totalCarbs += ingredient.carbs * multiplier;
        totalFat += ingredient.fat * multiplier;
        totalCost += calculateIngredientCost(
          ingredient.costPerPurchase,
          ingredient.purchaseSize,
          ingredient.purchaseUnit,
          ingredient.nutritionQuantity,
          ingredient.nutritionUnit,
          usedQuantityInNutritionUnits
        );
      }

      updateData.calories = Math.round(totalCalories);
      updateData.protein = Math.round(totalProtein * 10) / 10;
      updateData.carbs = Math.round(totalCarbs * 10) / 10;
      updateData.fat = Math.round(totalFat * 10) / 10;
      updateData.cost = totalCost;

      // Use pre-fetched meal ingredients if available, otherwise fetch from DB
      let existingMealIngredients;
      if (Array.isArray(args.existingMealIngredients)) {
        // Use pre-fetched data - much faster!
        existingMealIngredients = args.existingMealIngredients;
      } else {
        // Fallback to database fetch
        existingMealIngredients = await ctx.db
          .query("mealIngredients")
          .withIndex("byMealId", (q) => q.eq("mealId", args.id))
          .collect();
      }

      // Create maps for efficient comparison
      const existingByIngredientId = new Map(
        existingMealIngredients.map((mi) => [mi.ingredientId, mi])
      );
      const newByIngredientId = new Map(
        args.ingredients.map((ing) => [ing.ingredientId, ing])
      );

      // Process all ingredient changes in a single optimized pass
      const ingredientsToDelete: any[] = [];
      const ingredientsToAdd: any[] = [];
      const ingredientsToUpdate: any[] = [];

      // Process existing ingredients
      for (const existing of existingMealIngredients) {
        const newIngredient = newByIngredientId.get(existing.ingredientId);
        if (!newIngredient) {
          ingredientsToDelete.push(existing);
        } else if (
          existing.quantity !== newIngredient.quantity ||
          existing.unit !== newIngredient.unit
        ) {
          ingredientsToUpdate.push({ existing, newIngredient });
        }
      }

      // Process new ingredients (only those not in existing)
      for (const newIngredient of args.ingredients) {
        if (!existingByIngredientId.has(newIngredient.ingredientId)) {
          ingredientsToAdd.push(newIngredient);
        }
      }

      // Execute all database operations in parallel with optimized batching
      const dbOperations = [
        // Delete removed ingredients
        ...ingredientsToDelete.map((mi) => ctx.db.delete(mi._id)),
        // Add new ingredients
        ...ingredientsToAdd.map(({ ingredientId, quantity, unit }) =>
          ctx.db.insert("mealIngredients", {
            mealId: args.id,
            ingredientId,
            quantity,
            unit,
          })
        ),
        // Update changed ingredients
        ...ingredientsToUpdate.map(({ existing, newIngredient }) =>
          ctx.db.patch(existing._id, {
            quantity: newIngredient.quantity,
            unit: newIngredient.unit,
          })
        ),
      ];

      // Only execute if there are operations to perform
      if (dbOperations.length > 0) {
        await Promise.all(dbOperations);
      }
    }

    // Update the meal (we already checked for changes above)
    await ctx.db.patch(args.id, updateData);

    return args.id;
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
