import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getUser } from "./auth";

// Get user's macro settings
export const getMacros = query({
  args: {},
  handler: async (ctx) => {
    const user = await getUser(ctx);

    const settings = await ctx.db
      .query("userSettings")
      .withIndex("byUserId", (q) => q.eq("userId", user._id))
      .first();

    // Return default values if no settings exist
    if (!settings) {
      return {
        calorieGoal: 1500,
        proteinPercent: 30,
        carbPercent: 40,
        fatPercent: 30,
      };
    }

    return {
      calorieGoal: settings.calorieGoal,
      proteinPercent: settings.proteinPercent,
      carbPercent: settings.carbPercent,
      fatPercent: settings.fatPercent,
    };
  },
});

// Save user's macro settings
export const saveMacros = mutation({
  args: {
    calorieGoal: v.number(),
    proteinPercent: v.number(),
    carbPercent: v.number(),
    fatPercent: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getUser(ctx);

    // Check if settings already exist
    const existingSettings = await ctx.db
      .query("userSettings")
      .withIndex("byUserId", (q) => q.eq("userId", user._id))
      .first();

    const now = Date.now();

    if (existingSettings) {
      // Update existing settings
      await ctx.db.patch(existingSettings._id, {
        calorieGoal: args.calorieGoal,
        proteinPercent: args.proteinPercent,
        carbPercent: args.carbPercent,
        fatPercent: args.fatPercent,
        updatedAt: now,
      });
    } else {
      // Create new settings
      await ctx.db.insert("userSettings", {
        userId: user._id,
        calorieGoal: args.calorieGoal,
        proteinPercent: args.proteinPercent,
        carbPercent: args.carbPercent,
        fatPercent: args.fatPercent,
        preventDuplicateMeals: true,
        createdAt: now,
        updatedAt: now,
      });
    }

    return { success: true };
  },
});

// Get all user settings
export const getUserSettings = query({
  args: {},
  handler: async (ctx) => {
    const user = await getUser(ctx);

    const settings = await ctx.db
      .query("userSettings")
      .withIndex("byUserId", (q) => q.eq("userId", user._id))
      .first();

    return settings;
  },
});
