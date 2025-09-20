import { zodResolver } from "@hookform/resolvers/zod";
import { useConvex } from "convex/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Alert } from "react-native";
import { z } from "zod";
import { api } from "../convex/_generated/api";
import { Ingredient } from "../types/schema";

// Validation schema for ingredient form
const ingredientSchema = z.object({
  name: z.string().min(1, "Ingredient name is required"),
  purchaseSize: z.string().min(1, "Purchase size is required"),
  purchaseUnit: z.enum([
    "g",
    "kg",
    "ml",
    "L",
    "pcs",
    "tbsp",
    "tsp",
    "oz",
    "lb",
    "pt",
  ]),
  costPerPurchase: z.string().min(1, "Cost per purchase is required"),
  type: z.enum(["PANTRY", "REFRIGERATED", "STAPLES", "PERISHABLE", "FREEZER"]),
  nutritionQuantity: z.string().min(1, "Nutrition quantity is required"),
  nutritionUnit: z.enum([
    "g",
    "kg",
    "ml",
    "L",
    "pcs",
    "tbsp",
    "tsp",
    "oz",
    "lb",
    "pt",
  ]),
  calories: z.string().min(1, "Calories is required"),
  protein: z.string().min(1, "Protein is required"),
  carbs: z.string().min(1, "Carbs is required"),
  fat: z.string().min(1, "Fat is required"),
});

type IngredientFormDataRHF = z.infer<typeof ingredientSchema>;

interface UseIngredientFormRHFProps {
  ingredient?: Ingredient | null;
  onSuccess?: () => void;
}

export const useIngredientFormRHF = ({
  ingredient,
  onSuccess,
}: UseIngredientFormRHFProps = {}) => {
  const convex = useConvex();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPurchaseUnitDropdown, setShowPurchaseUnitDropdown] =
    useState(false);
  const [showNutritionUnitDropdown, setShowNutritionUnitDropdown] =
    useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<IngredientFormDataRHF>({
    resolver: zodResolver(ingredientSchema),
    defaultValues: {
      name: "",
      purchaseSize: "",
      purchaseUnit: "g",
      costPerPurchase: "",
      type: "PANTRY",
      nutritionQuantity: "",
      nutritionUnit: "g",
      calories: "",
      protein: "",
      carbs: "",
      fat: "",
    },
    mode: "onChange",
  });

  // Populate form when ingredient changes (for edit mode)
  useEffect(() => {
    if (ingredient) {
      reset({
        name: ingredient.name,
        purchaseSize: ingredient.purchaseSize.toString(),
        purchaseUnit: ingredient.purchaseUnit,
        costPerPurchase: ingredient.costPerPurchase.toString(),
        type: ingredient.type,
        nutritionQuantity: ingredient.nutritionQuantity.toString(),
        nutritionUnit: ingredient.nutritionUnit,
        calories: ingredient.calories.toString(),
        protein: ingredient.protein.toString(),
        carbs: ingredient.carbs.toString(),
        fat: ingredient.fat.toString(),
      });
    }
  }, [ingredient, reset]);

  const onSubmit = async (data: IngredientFormDataRHF) => {
    setIsSubmitting(true);
    try {
      const ingredientData = {
        name: data.name.trim(),
        purchaseSize: parseFloat(data.purchaseSize),
        purchaseUnit: data.purchaseUnit,
        costPerPurchase: parseFloat(data.costPerPurchase),
        type: data.type,
        nutritionQuantity: parseFloat(data.nutritionQuantity),
        nutritionUnit: data.nutritionUnit,
        calories: parseFloat(data.calories),
        protein: parseFloat(data.protein),
        carbs: parseFloat(data.carbs),
        fat: parseFloat(data.fat),
      };

      if (ingredient) {
        // Edit mode
        await convex.mutation(api.ingredients.update, {
          id: ingredient._id,
          ...ingredientData,
        });
        Alert.alert("Success", "Ingredient updated successfully!");
      } else {
        // Add mode
        await convex.mutation(api.ingredients.create, ingredientData);
        Alert.alert("Success", "Ingredient added successfully!");
      }

      // Reset form
      reset({
        name: "",
        purchaseSize: "",
        purchaseUnit: "g",
        costPerPurchase: "",
        type: "PANTRY",
        nutritionQuantity: "",
        nutritionUnit: "g",
        calories: "",
        protein: "",
        carbs: "",
        fat: "",
      });

      onSuccess?.();
    } catch (error) {
      console.error("Error saving ingredient:", error);
      Alert.alert("Error", "Failed to save ingredient. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = () => {
    return handleSubmit((data) => onSubmit(data));
  };

  return {
    control,
    handleFormSubmit,
    errors,
    isSubmitting,
    isValid,
    showPurchaseUnitDropdown,
    setShowPurchaseUnitDropdown,
    showNutritionUnitDropdown,
    setShowNutritionUnitDropdown,
  };
};
