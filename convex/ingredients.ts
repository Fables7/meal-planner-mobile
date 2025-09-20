import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getUser } from "./auth";

// Query to get all ingredients for the current user
export const list = query({
  args: {},
  handler: async (ctx) => {
    const user = await getUser(ctx);

    const ingredients = await ctx.db
      .query("ingredients")
      .withIndex("byUserId", (q) => q.eq("userId", user._id))
      .collect();

    return ingredients;
  },
});

// Query to get ingredients by type
export const listByType = query({
  args: {
    type: v.union(
      v.literal("PANTRY"),
      v.literal("REFRIGERATED"),
      v.literal("STAPLES"),
      v.literal("PERISHABLE"),
      v.literal("FREEZER")
    ),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    const ingredients = await ctx.db
      .query("ingredients")
      .withIndex("byUserId", (q) => q.eq("userId", user._id))
      .filter((q) => q.eq(q.field("type"), args.type))
      .collect();

    return ingredients;
  },
});

// Query to search ingredients by name
export const search = query({
  args: { searchTerm: v.string() },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    const ingredients = await ctx.db
      .query("ingredients")
      .withIndex("byUserId", (q) => q.eq("userId", user._id))
      .filter((q) =>
        q.or(
          q.eq(q.field("name"), args.searchTerm),
          q.gt(q.field("name"), args.searchTerm)
        )
      )
      .collect();

    // Filter by search term (case insensitive)
    return ingredients.filter((ingredient) =>
      ingredient.name.toLowerCase().includes(args.searchTerm.toLowerCase())
    );
  },
});

// Mutation to create a new ingredient
export const create = mutation({
  args: {
    name: v.string(),
    purchaseSize: v.number(),
    purchaseUnit: v.union(
      v.literal("g"),
      v.literal("kg"),
      v.literal("ml"),
      v.literal("L"),
      v.literal("pcs"),
      v.literal("tbsp"),
      v.literal("tsp"),
      v.literal("oz"),
      v.literal("lb"),
      v.literal("pt")
    ),
    costPerPurchase: v.number(),
    type: v.union(
      v.literal("PANTRY"),
      v.literal("REFRIGERATED"),
      v.literal("STAPLES"),
      v.literal("PERISHABLE"),
      v.literal("FREEZER")
    ),
    nutritionQuantity: v.number(),
    nutritionUnit: v.union(
      v.literal("g"),
      v.literal("kg"),
      v.literal("ml"),
      v.literal("L"),
      v.literal("pcs"),
      v.literal("tbsp"),
      v.literal("tsp"),
      v.literal("oz"),
      v.literal("lb"),
      v.literal("pt")
    ),
    calories: v.number(),
    protein: v.number(),
    carbs: v.number(),
    fat: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    const now = Date.now();

    const ingredientId = await ctx.db.insert("ingredients", {
      userId: user._id,
      name: args.name,
      purchaseSize: args.purchaseSize,
      purchaseUnit: args.purchaseUnit,
      costPerPurchase: args.costPerPurchase,
      type: args.type,
      nutritionQuantity: args.nutritionQuantity,
      nutritionUnit: args.nutritionUnit,
      calories: args.calories,
      protein: args.protein,
      carbs: args.carbs,
      fat: args.fat,
      createdAt: now,
      updatedAt: now,
    });

    return ingredientId;
  },
});

// Mutation to update an ingredient
export const update = mutation({
  args: {
    id: v.id("ingredients"),
    name: v.optional(v.string()),
    purchaseSize: v.optional(v.number()),
    purchaseUnit: v.optional(
      v.union(
        v.literal("g"),
        v.literal("kg"),
        v.literal("ml"),
        v.literal("L"),
        v.literal("pcs"),
        v.literal("tbsp"),
        v.literal("tsp"),
        v.literal("oz"),
        v.literal("lb"),
        v.literal("pt")
      )
    ),
    costPerPurchase: v.optional(v.number()),
    type: v.optional(
      v.union(
        v.literal("PANTRY"),
        v.literal("REFRIGERATED"),
        v.literal("STAPLES"),
        v.literal("PERISHABLE"),
        v.literal("FREEZER")
      )
    ),
    nutritionQuantity: v.optional(v.number()),
    nutritionUnit: v.optional(
      v.union(
        v.literal("g"),
        v.literal("kg"),
        v.literal("ml"),
        v.literal("L"),
        v.literal("pcs"),
        v.literal("tbsp"),
        v.literal("tsp"),
        v.literal("oz"),
        v.literal("lb"),
        v.literal("pt")
      )
    ),
    calories: v.optional(v.number()),
    protein: v.optional(v.number()),
    carbs: v.optional(v.number()),
    fat: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    // Verify the ingredient belongs to the user
    const ingredient = await ctx.db.get(args.id);
    if (!ingredient || ingredient.userId !== user._id) {
      throw new Error("Ingredient not found or access denied");
    }

    const { id, ...updates } = args;
    const updateData = Object.fromEntries(
      Object.entries(updates).filter(([_, value]) => value !== undefined)
    );

    await ctx.db.patch(args.id, {
      ...updateData,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

// Mutation to delete an ingredient
export const remove = mutation({
  args: { id: v.id("ingredients") },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    // Verify the ingredient belongs to the user
    const ingredient = await ctx.db.get(args.id);
    if (!ingredient || ingredient.userId !== user._id) {
      throw new Error("Ingredient not found or access denied");
    }

    await ctx.db.delete(args.id);
    return args.id;
  },
});

// Mutation to add sample ingredients for testing
export const addSampleIngredients = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await getUser(ctx);
    const now = Date.now();

    const sampleIngredients = [
      {
        name: "Chicken Breast",
        purchaseSize: 1,
        purchaseUnit: "kg" as const,
        costPerPurchase: 8.99,
        type: "REFRIGERATED" as const,
        nutritionQuantity: 100,
        nutritionUnit: "g" as const,
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6,
      },
      {
        name: "Brown Rice",
        purchaseSize: 1,
        purchaseUnit: "kg" as const,
        costPerPurchase: 3.49,
        type: "PANTRY" as const,
        nutritionQuantity: 100,
        nutritionUnit: "g" as const,
        calories: 111,
        protein: 2.6,
        carbs: 23,
        fat: 0.9,
      },
      {
        name: "Broccoli",
        purchaseSize: 500,
        purchaseUnit: "g" as const,
        costPerPurchase: 2.99,
        type: "PERISHABLE" as const,
        nutritionQuantity: 100,
        nutritionUnit: "g" as const,
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4,
      },
      {
        name: "Almond Milk",
        purchaseSize: 1,
        purchaseUnit: "L" as const,
        costPerPurchase: 3.99,
        type: "REFRIGERATED" as const,
        nutritionQuantity: 100,
        nutritionUnit: "ml" as const,
        calories: 24,
        protein: 1,
        carbs: 1,
        fat: 2.1,
      },
      {
        name: "Olive Oil",
        purchaseSize: 500,
        purchaseUnit: "ml" as const,
        costPerPurchase: 6.99,
        type: "STAPLES" as const,
        nutritionQuantity: 15,
        nutritionUnit: "ml" as const,
        calories: 124,
        protein: 0,
        carbs: 0,
        fat: 14,
      },
    ];

    const ingredientIds = [];
    for (const ingredient of sampleIngredients) {
      const id = await ctx.db.insert("ingredients", {
        userId: user._id,
        ...ingredient,
        createdAt: now,
        updatedAt: now,
      });
      ingredientIds.push(id);
    }

    return ingredientIds;
  },
});
