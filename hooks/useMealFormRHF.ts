import { api } from "@/convex/_generated/api";
import { MEAL_CATEGORY_ARRAY, MEAL_CATEGORY_TYPES } from "@/lib/constants";
import {
  convertUnits,
  isCountUnit,
  isVolumeUnit,
  isWeightUnit,
  Unit,
} from "@/lib/unitConversion";
import { Ingredient, IngredientId, Meal } from "@/types/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useConvex } from "convex/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Alert } from "react-native";
import { z } from "zod";

const mealSchema = z.object({
  name: z.string().min(1, "Name is required"),
  notes: z.string().optional(),
  category: z.enum(MEAL_CATEGORY_ARRAY),
  ingredients: z
    .array(
      z.object({
        ingredientId: z.string(),
        quantity: z.number(),
        unit: z.string().optional(), // User's preferred unit for input
      })
    )
    .min(1, "At least one ingredient is required"),
});

type MealFormRHF = z.infer<typeof mealSchema>;

interface useMealFormRHFProps {
  meal?:
    | (Meal & {
        ingredients: { ingredientId: IngredientId; quantity: number }[];
      })
    | null;
  onSuccess?: () => void;
  allIngredients?: Ingredient[];
  existingMealIngredients?: any[];
}

export const useMealFormRHF = ({
  meal,
  onSuccess,
  allIngredients = [],
  existingMealIngredients = [],
}: useMealFormRHFProps = {}) => {
  const convex = useConvex();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openUnitDropdowns, setOpenUnitDropdowns] = useState<
    Record<string, boolean>
  >({});
  const [unitsChanged, setUnitsChanged] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, dirtyFields },
    reset,
    watch,
    setValue,
  } = useForm<MealFormRHF>({
    resolver: zodResolver(mealSchema),
    defaultValues: {
      name: "",
      notes: "",
      category: MEAL_CATEGORY_TYPES.BREAKFAST,
      ingredients: [],
    },
    mode: "onChange",
  });

  const watchedIngredients = watch("ingredients");

  // Calculate total nutrition for selected ingredients using proper unit conversion
  const totalNutrition = watchedIngredients.reduce(
    (totals, ingredient) => {
      const ing = allIngredients.find((i) => i._id === ingredient.ingredientId);
      if (!ing) return totals;

      const quantityNum = ingredient.quantity || 0;
      const userUnit = (ingredient.unit as Unit) || (ing.nutritionUnit as Unit);
      const nutritionUnit = ing.nutritionUnit as Unit;

      // Convert user input to nutrition units if needed
      let quantityInNutritionUnits = quantityNum;
      if (userUnit !== nutritionUnit) {
        try {
          quantityInNutritionUnits = convertUnits(
            quantityNum,
            userUnit,
            nutritionUnit
          );
        } catch (error) {
          console.warn(
            `Cannot convert ${userUnit} to ${nutritionUnit}:`,
            error
          );
          // Fallback to original quantity if conversion fails
          quantityInNutritionUnits = quantityNum;
        }
      }

      const multiplier = quantityInNutritionUnits / ing.nutritionQuantity;

      return {
        calories: totals.calories + ing.calories * multiplier,
        protein: totals.protein + ing.protein * multiplier,
        carbs: totals.carbs + ing.carbs * multiplier,
        fat: totals.fat + ing.fat * multiplier,
      };
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  // Round only at the end for accuracy
  const roundedNutrition = {
    calories: Math.round(totalNutrition.calories),
    protein: Math.round(totalNutrition.protein * 10) / 10,
    carbs: Math.round(totalNutrition.carbs * 10) / 10,
    fat: Math.round(totalNutrition.fat * 10) / 10,
  };

  // Get selected ingredients with full ingredient data
  const selectedIngredients = watchedIngredients
    .map((ingredient) => {
      const ing = allIngredients.find((i) => i._id === ingredient.ingredientId);
      return {
        ...ingredient,
        ingredient: ing,
      };
    })
    .filter((item) => item.ingredient);

  useEffect(() => {
    if (meal) {
      reset(
        {
          name: meal.name,
          notes: meal.notes,
          category: meal.category,
          ingredients: meal.ingredients,
        },
        {
          keepDefaultValues: false, // This ensures the form recognizes the new values as the baseline
        }
      );
      setUnitsChanged(false); // Reset units changed flag when loading new meal
    }
  }, [meal, reset]);

  const onSubmit = async (data: MealFormRHF) => {
    setIsSubmitting(true);
    try {
      const mealData = {
        name: data.name,
        notes: data.notes,
        category: data.category,
        ingredients: data.ingredients.map((i) => ({
          ingredientId: i.ingredientId as IngredientId,
          quantity: i.quantity,
          unit: i.unit,
        })),
      };

      if (meal) {
        await convex.mutation(api.meals.update, {
          id: meal._id,
          ...mealData,
          ingredients: data.ingredients.map((i) => ({
            ingredientId: i.ingredientId as IngredientId,
            quantity: i.quantity,
            unit: i.unit,
          })),
          // Pass dirty fields information to optimize backend processing
          dirtyFields: {
            name: !!dirtyFields.name,
            notes: !!dirtyFields.notes,
            category: !!dirtyFields.category,
            ingredients: !!dirtyFields.ingredients || unitsChanged,
          },
          // Pass pre-fetched data to avoid database calls
          allIngredients,
          existingMealIngredients,
        });
        Alert.alert("Success", "Meal updated successfully!");
        setUnitsChanged(false); // Reset units changed flag after successful update
      } else {
        await convex.mutation(api.meals.create, {
          ...mealData,
          // Pass pre-fetched data to avoid database calls
          allIngredients,
        });
        Alert.alert("Success", "Meal created successfully!");
        setUnitsChanged(false); // Reset units changed flag after successful creation
      }

      reset({
        name: "",
        notes: "",
        category: MEAL_CATEGORY_TYPES.BREAKFAST,
        ingredients: [],
      });

      onSuccess?.();
    } catch (error) {
      console.error("Error saving meal:", error);
      Alert.alert("Error", "Failed to save meal. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Ingredient management functions
  const addIngredientToMeal = (ingredientId: string) => {
    const currentIngredients = watchedIngredients;
    const existingIngredient = currentIngredients.find(
      (ing) => ing.ingredientId === ingredientId
    );

    if (!existingIngredient) {
      // Only add if not already selected
      const ing = allIngredients.find((i) => i._id === ingredientId);
      const newIngredients = [
        ...currentIngredients,
        {
          ingredientId,
          quantity: 1,
          unit: ing?.nutritionUnit || undefined,
        },
      ];
      setValue("ingredients", newIngredients, { shouldDirty: true });
    }
  };

  const removeIngredientFromMeal = (ingredientId: string) => {
    const currentIngredients = watchedIngredients;
    const newIngredients = currentIngredients.filter(
      (ing) => ing.ingredientId !== ingredientId
    );
    setValue("ingredients", newIngredients, { shouldDirty: true });
  };

  const updateIngredientQuantity = (
    ingredientId: string,
    quantity: number | string
  ) => {
    const currentIngredients = watchedIngredients;
    const numQuantity =
      typeof quantity === "string" ? parseFloat(quantity) || 0 : quantity;

    if (numQuantity <= 0) {
      removeIngredientFromMeal(ingredientId);
      return;
    }

    const newIngredients = currentIngredients.map((ing) =>
      ing.ingredientId === ingredientId
        ? { ...ing, quantity: numQuantity }
        : ing
    );
    setValue("ingredients", newIngredients, { shouldDirty: true });
  };

  const updateIngredientUnit = (ingredientId: string, unit: string) => {
    const currentIngredients = watchedIngredients;
    const newIngredients = currentIngredients.map((ing) =>
      ing.ingredientId === ingredientId ? { ...ing, unit } : ing
    );
    setValue("ingredients", newIngredients, { shouldDirty: true });
    setUnitsChanged(true); // Mark that units have changed
  };

  const toggleUnitDropdown = (ingredientId: string) => {
    setOpenUnitDropdowns((prev) => ({
      ...prev,
      [ingredientId]: !prev[ingredientId],
    }));
  };

  const handleFormSubmit = () => {
    return handleSubmit((data) => onSubmit(data));
  };

  // Check if an ingredient is already selected
  const isIngredientSelected = (ingredientId: string) => {
    return watchedIngredients.some((ing) => ing.ingredientId === ingredientId);
  };

  // Get available units for an ingredient based on its nutrition unit type
  const getAvailableUnits = (ingredientId: string) => {
    const ing = allIngredients.find((i) => i._id === ingredientId);
    if (!ing) return [];

    const nutritionUnit = ing.nutritionUnit as Unit;

    if (isWeightUnit(nutritionUnit)) {
      return [
        { value: "g", label: "g (grams)" },
        { value: "kg", label: "kg (kilograms)" },
        { value: "oz", label: "oz (ounces)" },
        { value: "lb", label: "lb (pounds)" },
      ];
    } else if (isVolumeUnit(nutritionUnit)) {
      return [
        { value: "ml", label: "ml (milliliters)" },
        { value: "L", label: "L (liters)" },
        { value: "tbsp", label: "tbsp (tablespoons)" },
        { value: "tsp", label: "tsp (teaspoons)" },
        { value: "pt", label: "pt (pints)" },
      ];
    } else if (isCountUnit(nutritionUnit)) {
      return [{ value: "pcs", label: "pcs (pieces)" }];
    }

    return [{ value: nutritionUnit, label: nutritionUnit }];
  };

  // Get default unit for an ingredient based on its nutrition unit type
  const getDefaultUnit = (ingredientId: string) => {
    const ingredient = allIngredients.find((i) => i._id === ingredientId);
    return ingredient?.nutritionUnit || "g";
  };

  return {
    control,
    handleFormSubmit,
    errors,
    isSubmitting,
    isValid,
    // Ingredient management
    addIngredientToMeal,
    removeIngredientFromMeal,
    updateIngredientQuantity,
    updateIngredientUnit,
    selectedIngredients,
    totalNutrition: roundedNutrition,
    isIngredientSelected,
    // Unit management
    openUnitDropdowns,
    toggleUnitDropdown,
    getAvailableUnits,
    getDefaultUnit,
    // Form data
    formData: {
      name: watch("name"),
      notes: watch("notes"),
      category: watch("category"),
    },
  };
};
