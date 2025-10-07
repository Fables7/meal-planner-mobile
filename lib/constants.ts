import { MealCategory } from "@/types/schema";

export const INGREDIENT_TYPES = {
  PANTRY: "PANTRY",
  STAPLES: "STAPLES",
  PERISHABLE: "PERISHABLE",
  FREEZER: "FREEZER",
} as const;

export type IngredientType =
  (typeof INGREDIENT_TYPES)[keyof typeof INGREDIENT_TYPES];

export const MEAL_CATEGORY_TYPES = {
  BREAKFAST: "BREAKFAST",
  LUNCH: "LUNCH",
  DINNER: "DINNER",
  SNACK: "SNACK",
  DRINK: "DRINK",
} as const;

export const MEAL_CATEGORY_ARRAY = Object.values(MEAL_CATEGORY_TYPES);

export const INGREDIENT_TYPE_CONFIG = [
  {
    key: INGREDIENT_TYPES.PANTRY,
    label: "Pantry",
    emoji: "🏠",
    borderColor: "border-orange-900",
    bgColor: "bg-orange-900/20",
  },
  {
    key: INGREDIENT_TYPES.STAPLES,
    label: "Staples",
    emoji: "🧂",
    borderColor: "border-orange-500",
    bgColor: "bg-orange-500/20",
  },
  {
    key: INGREDIENT_TYPES.PERISHABLE,
    label: "Perishable",
    emoji: "🥬",
    borderColor: "border-green-400",
    bgColor: "bg-green-400/20",
  },
  {
    key: INGREDIENT_TYPES.FREEZER,
    label: "Freezer",
    emoji: "❄️",
    borderColor: "border-blue-400",
    bgColor: "bg-blue-400/20",
  },
] as const;

export const getIngredientTypeEmoji = (type: string) => {
  const config = getIngredientTypeConfig(type as IngredientType);
  return config.emoji;
};

export const getIngredientTypeLabel = (type: string) => {
  const config = getIngredientTypeConfig(type as IngredientType);
  return config.label;
};

export const MEAL_CATEGORIES = [
  {
    key: "BREAKFAST" as const,
    label: "Breakfast",
    emoji: "🌅",
    borderColor: "border-orange-500",
    bgColor: "bg-orange-500/20",
    color: "orange-500",
  },
  {
    key: "LUNCH" as const,
    label: "Lunch",
    emoji: "☀️",
    borderColor: "border-yellow-500",
    bgColor: "bg-yellow-500/20",
    color: "yellow-500",
  },
  {
    key: "DINNER" as const,
    label: "Dinner",
    emoji: "🌙",
    borderColor: "border-purple-400",
    bgColor: "bg-purple-400/20",
    color: "purple-400",
  },
  {
    key: "SNACK" as const,
    label: "Snacks",
    emoji: "🍿",
    borderColor: "border-red-500",
    bgColor: "bg-red-500/20",
    color: "red-500",
  },
  {
    key: "DRINK" as const,
    label: "Drinks",
    emoji: "🥤",
    borderColor: "border-blue-500",
    bgColor: "bg-blue-500/20",
    color: "blue-500",
  },
] as const;

export const MEAL_FILTER_OPTIONS = [
  {
    key: "ALL" as const,
    label: "All",
    emoji: "",
    borderColor: "border-primary",
    bgColor: "bg-primary/20",
  },
  ...MEAL_CATEGORIES,
] as const;

export type MealFilterType = (typeof MEAL_FILTER_OPTIONS)[number]["key"];

export const getIngredientTypeConfig = (type: IngredientType) => {
  return (
    INGREDIENT_TYPE_CONFIG.find((config) => config.key === type) ||
    INGREDIENT_TYPE_CONFIG[0]
  );
};

export const getCategoryConfig = (category: MealCategory) => {
  return (
    MEAL_CATEGORIES.find((cat) => cat.key === category) || MEAL_CATEGORIES[0]
  );
};

export const getCategoryBgColor = (category: string) => {
  const config = getCategoryConfig(category as MealCategory);
  return config?.bgColor || "bg-gray-500/20";
};
export const getCategoryBorderColor = (category: string) => {
  const config = getCategoryConfig(category as MealCategory);
  return `${config?.borderColor}` || "border-gray-500/20";
};
export const getCategoryColor = (category: string) => {
  const config = getCategoryConfig(category as MealCategory);
  return config?.color || "gray-500";
};

export const getCategoryEmoji = (category: string) => {
  const config = getCategoryConfig(category as MealCategory);
  return config?.emoji || "🍽️";
};

export const getCategoryLabel = (category: string) => {
  const config = getCategoryConfig(category as MealCategory);
  return config?.label || "Meal";
};
