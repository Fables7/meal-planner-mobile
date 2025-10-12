import { zodResolver } from "@hookform/resolvers/zod";
import { useConvex } from "convex/react";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { api } from "../convex/_generated/api";

// Validation schema for macros
const macrosSchema = z
  .object({
    calorieGoal: z
      .number()
      .min(1, "Calorie goal must be at least 1")
      .max(10000, "Maximum 10000 calories"),
    proteinPercent: z
      .number()
      .min(5, "Minimum 5% protein")
      .max(50, "Maximum 50% protein"),
    carbPercent: z
      .number()
      .min(5, "Minimum 5% carbs")
      .max(70, "Maximum 70% carbs"),
    fatPercent: z.number().min(5, "Minimum 5% fat").max(50, "Maximum 50% fat"),
    goalType: z.enum(["DEFICIT", "BALANCED", "SURPLUS"]),
  })
  .refine(
    (data) => {
      const total = data.proteinPercent + data.carbPercent + data.fatPercent;
      return total === 100;
    },
    {
      message: "Macro percentages must sum to 100%",
      path: ["fatPercent"], // Show error on fat percentage field
    }
  );

type MacrosFormData = z.infer<typeof macrosSchema>;

export const useMacrosForm = (initialData?: Partial<MacrosFormData>) => {
  const convex = useConvex();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
    setValue,
  } = useForm<MacrosFormData>({
    resolver: zodResolver(macrosSchema),
    defaultValues: {
      calorieGoal: initialData?.calorieGoal || 1500,
      proteinPercent: initialData?.proteinPercent || 30,
      carbPercent: initialData?.carbPercent || 40,
      fatPercent: initialData?.fatPercent || 30,
      goalType: initialData?.goalType || "BALANCED",
    },
    mode: "onChange", // Validate on change for real-time feedback
  });

  // Load macros data from database
  const loadMacros = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await convex.query(api.userSettings.getMacros);

      // Update form with loaded data
      reset({
        calorieGoal: data.calorieGoal,
        proteinPercent: data.proteinPercent,
        carbPercent: data.carbPercent,
        fatPercent: data.fatPercent,
        goalType: data.goalType || "BALANCED",
      });
    } catch (error) {
      console.error("Error loading macros:", error);
      // Use default values if there's an error
      const defaultData = {
        calorieGoal: 1500,
        proteinPercent: 30,
        carbPercent: 40,
        fatPercent: 30,
        goalType: "BALANCED" as const,
      };
      reset(defaultData);
    } finally {
      setIsLoading(false);
    }
  }, [convex, reset]);

  // Load macros data on mount
  useEffect(() => {
    loadMacros();
  }, [loadMacros]); // Include loadMacros in dependencies

  const watchedValues = watch();

  // Check if total equals 100%
  const totalPercent =
    watchedValues.proteinPercent +
    watchedValues.carbPercent +
    watchedValues.fatPercent;
  const isValidRatio = totalPercent === 100;

  // Calculate remaining percentage for display (what's left to reach 100%)
  const remainingPercent = 100 - totalPercent;

  // Note: All macro percentages are user-editable
  // No auto-calculation - users can set any distribution they want

  const onSubmit = async (data: MacrosFormData, onSuccess: () => void) => {
    setIsSubmitting(true);
    try {
      // Convert percentages to ratios for the API
      const macrosData = {
        calorieGoal: data.calorieGoal,
        proteinPercent: data.proteinPercent,
        carbPercent: data.carbPercent,
        fatPercent: data.fatPercent,
        goalType: data.goalType,
      };
      await convex.mutation(api.userSettings.saveMacros, macrosData);
      // Refresh the data after saving
      await loadMacros();
      onSuccess();
    } catch (error) {
      console.error("Error saving macros:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = (onSuccess: () => void) => {
    return handleSubmit((data) => onSubmit(data, onSuccess));
  };

  const resetForm = () => {
    reset({
      calorieGoal: 1500,
      proteinPercent: 30,
      carbPercent: 40,
      fatPercent: 30,
      goalType: "BALANCED",
    });
  };

  // Helper to calculate macro grams
  const calculateMacroGrams = (percentage: number, calories: number) => {
    const caloriesFromMacro = (calories * percentage) / 100;
    return Math.round(caloriesFromMacro / 4); // 4 calories per gram for protein/carbs
  };

  const calculateFatGrams = (percentage: number, calories: number) => {
    const caloriesFromFat = (calories * percentage) / 100;
    return Math.round(caloriesFromFat / 9); // 9 calories per gram for fat
  };

  const macroGrams = {
    protein: calculateMacroGrams(
      watchedValues.proteinPercent,
      watchedValues.calorieGoal
    ),
    carbs: calculateMacroGrams(
      watchedValues.carbPercent,
      watchedValues.calorieGoal
    ),
    fat: calculateFatGrams(watchedValues.fatPercent, watchedValues.calorieGoal),
  };

  return {
    control,
    handleFormSubmit,
    errors,
    isSubmitting,
    isLoading,
    isValid,
    resetForm,
    watch,
    setValue,
    watchedValues,
    remainingPercent,
    isValidRatio,
    macroGrams,
  };
};
