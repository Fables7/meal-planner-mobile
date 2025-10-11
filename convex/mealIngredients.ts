import { v } from "convex/values";
import { query } from "./_generated/server";

export const getByMealId = query({
  args: { mealId: v.id("meals") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("mealIngredients")
      .withIndex("byMealId", (q) => q.eq("mealId", args.mealId))
      .collect();
  },
});
