import { INGREDIENT_TYPES, MEAL_CATEGORY_TYPES } from "@/lib/constants";
import React from "react";
import { TouchableOpacity } from "react-native";
import { Text } from "./ui/text";

interface FilterButtonProps {
  label: string;
  emoji: string;
  isSelected: boolean;
  onPress: () => void;
  filterKey: string;
}

// Map filter keys to their Tailwind classes
const getFilterClasses = (filterKey: string, isSelected: boolean) => {
  if (isSelected) {
    return "bg-primary";
  }

  switch (filterKey) {
    // Meal categories
    case "ALL":
      return "bg-primary/20 border-2 border-primary";
    case MEAL_CATEGORY_TYPES.BREAKFAST:
      return "bg-orange-500/20 border-2 border-orange-500";
    case MEAL_CATEGORY_TYPES.LUNCH:
      return "bg-yellow-500/20 border-2 border-yellow-500";
    case MEAL_CATEGORY_TYPES.DINNER:
      return "bg-purple-400/20 border-2 border-purple-400";
    case MEAL_CATEGORY_TYPES.SNACK:
      return "bg-red-500/20 border-2 border-red-500";
    case MEAL_CATEGORY_TYPES.DRINK:
      return "bg-blue-500/20 border-2 border-blue-500";
    // Ingredient types
    case INGREDIENT_TYPES.PANTRY:
      return "bg-orange-900/20 border-2 border-orange-900";
    case INGREDIENT_TYPES.STAPLES:
      return "bg-orange-500/20 border-2 border-orange-500";
    case INGREDIENT_TYPES.PERISHABLE:
      return "bg-green-400/20 border-2 border-green-400";
    case INGREDIENT_TYPES.FREEZER:
      return "bg-blue-400/20 border-2 border-blue-400";
    default:
      return "bg-gray-100 border-2 border-gray-300";
  }
};

export function FilterButton({
  label,
  emoji,
  isSelected,
  onPress,
  filterKey,
}: FilterButtonProps) {
  return (
    <TouchableOpacity
      className={`px-6 py-3 rounded-2xl shadow-sm ${getFilterClasses(filterKey, isSelected)}`}
      activeOpacity={1}
      onPress={onPress}
    >
      <Text
        className={`font-black text-base ${
          isSelected ? "text-white" : "text-foreground"
        }`}
      >
        {emoji} {label}
      </Text>
    </TouchableOpacity>
  );
}
