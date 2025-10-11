import { useIngredients } from "@/hooks/useIngredients";
import { useMealFormRHF } from "@/hooks/useMealFormRHF";
import { useMeals } from "@/hooks/useMeals";
import { MEAL_CATEGORIES, getCategoryBgColor } from "@/lib/constants";
import { Meal } from "@/types/schema";
import React from "react";
import { Controller } from "react-hook-form";
import { Pressable, ScrollView, TouchableOpacity, View } from "react-native";
import { BaseModal } from "../forms/BaseModal";
import { FormField } from "../forms/FormField";
import { Button, Input } from "../ui";
import { Text } from "../ui/text";

interface AddMealModalProps {
  visible: boolean;
  onClose: () => void;
  meal?: Meal | null;
}

const MealFormModal = ({ visible, onClose, meal }: AddMealModalProps) => {
  const { allIngredients } = useIngredients();
  const { mealIngredients } = useMeals(undefined, undefined, meal?._id);
  const mealWithIngredients = meal
    ? {
        ...meal,
        ingredients:
          mealIngredients?.map((mi) => ({
            ingredientId: mi.ingredientId,
            quantity: mi.quantity,
            unit: mi.unit || getDefaultUnit(mi.ingredientId),
          })) || [],
      }
    : undefined;
  const isEditMode = !!meal;

  const {
    control,
    isSubmitting,
    handleFormSubmit,
    addIngredientToMeal,
    removeIngredientFromMeal,
    updateIngredientQuantity,
    updateIngredientUnit,
    selectedIngredients,
    totalNutrition,
    isIngredientSelected,
    openUnitDropdowns,
    toggleUnitDropdown,
    getAvailableUnits,
    getDefaultUnit,
    errors,
  } = useMealFormRHF({
    meal: mealWithIngredients || undefined,
    onSuccess: onClose,
    allIngredients: allIngredients || [],
    existingMealIngredients: mealIngredients || [],
  });

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };
  console.log("selected ingredients", mealIngredients);
  return (
    <BaseModal
      visible={visible}
      onClose={onClose}
      title={isEditMode ? "Edit Meal" : "Add Meal"}
      isSubmitting={isSubmitting}
    >
      <View className="flex-1 bg-background">
        {/* Nutrition Summary */}
        {selectedIngredients.length > 0 && (
          <View className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-4">
            <Text className="text-white text-lg font-bold mb-3 text-center">
              📊 Nutrition Summary
            </Text>
            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {totalNutrition.calories}
                </Text>
                <Text className="text-white/80 text-sm font-semibold">
                  Calories
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {totalNutrition.protein}g
                </Text>
                <Text className="text-white/80 text-sm font-semibold">
                  Protein
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {totalNutrition.carbs}g
                </Text>
                <Text className="text-white/80 text-sm font-semibold">
                  Carbs
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {totalNutrition.fat}g
                </Text>
                <Text className="text-white/80 text-sm font-semibold">Fat</Text>
              </View>
            </View>
          </View>
        )}

        {/* Meal Name */}
        <View className="mb-6 bg-card rounded-xl p-4">
          <FormField
            control={control}
            name="name"
            label="Meal Name"
            placeholder="Enter meal name..."
            error={errors.name}
          />
        </View>

        {/* Meal Notes */}
        <View className="mb-6 bg-card rounded-xl p-4">
          <FormField
            control={control}
            name="notes"
            label="Notes (optional)"
            placeholder="Add any notes about this meal..."
            error={errors.notes}
          />
        </View>

        {/* Category Selection */}
        <View className="mb-6">
          <Text className="text-lg font-semibold mb-3">Category</Text>
          <Controller
            control={control}
            name="category"
            render={({ field: { onChange, value } }) => (
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-3">
                  {MEAL_CATEGORIES.map((category) => (
                    <Pressable
                      key={category.key}
                      onPress={() => onChange(category.key)}
                      className={`px-4 py-3 rounded-2xl border-2 ${
                        value === category.key
                          ? `${category.borderColor} ${getCategoryBgColor(category.key)}`
                          : "border-border bg-card"
                      }`}
                    >
                      <Text className="font-semibold text-center">
                        {category.emoji} {category.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            )}
          />
        </View>

        {/* Selected Ingredients */}
        {selectedIngredients.length > 0 ? (
          <View className="mb-6 bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-lg font-bold text-green-800 dark:text-green-200">
                ✅ Selected Ingredients ({selectedIngredients.length})
              </Text>
              <View className="bg-green-200 dark:bg-green-800 px-3 py-1 rounded-full">
                <Text className="text-green-800 dark:text-green-200 text-sm font-semibold">
                  {totalNutrition.calories} cal
                </Text>
              </View>
            </View>
            <View className="gap-3">
              {selectedIngredients.map((ingredient) => {
                const ing = ingredient.ingredient;
                if (!ing) return null;

                return (
                  <View
                    key={ingredient.ingredientId}
                    className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-green-200 dark:border-green-700"
                  >
                    <View className="flex-row justify-between items-center mb-3">
                      <View className="flex-1">
                        <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {ing.name}
                        </Text>
                        <Text className="text-sm text-gray-600 dark:text-gray-400">
                          {ing.calories} cal per {ing.nutritionQuantity}
                          {ing.nutritionUnit}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() =>
                          removeIngredientFromMeal(ingredient.ingredientId)
                        }
                        className="bg-red-100 dark:bg-red-900/30 p-2 rounded-lg"
                      >
                        <Text className="text-red-600 dark:text-red-400 font-bold text-lg">
                          ✕
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <View className="flex-row items-center gap-3">
                      <Text className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Quantity:
                      </Text>
                      <Input
                        value={ingredient.quantity.toString()}
                        onChangeText={(text) =>
                          updateIngredientQuantity(
                            ingredient.ingredientId,
                            text
                          )
                        }
                        className="flex-1 text-center bg-gray-50 dark:bg-gray-700"
                        keyboardType="numeric"
                        placeholder="0"
                      />
                      <View className="w-24">
                        <TouchableOpacity
                          onPress={() =>
                            toggleUnitDropdown(ingredient.ingredientId)
                          }
                          className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-2 flex-row justify-between items-center"
                        >
                          <Text className="text-sm text-gray-700 dark:text-gray-300">
                            {ingredient.unit || ing.nutritionUnit}
                          </Text>
                          <Text className="text-xs text-gray-500">▼</Text>
                        </TouchableOpacity>

                        {openUnitDropdowns[ingredient.ingredientId] && (
                          <View className="absolute top-full left-0 right-0 z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg mt-1 max-h-32">
                            {getAvailableUnits(ingredient.ingredientId).map(
                              (unit) => (
                                <TouchableOpacity
                                  key={unit.value}
                                  onPress={() => {
                                    updateIngredientUnit(
                                      ingredient.ingredientId,
                                      unit.value
                                    );
                                    toggleUnitDropdown(ingredient.ingredientId);
                                  }}
                                  className={`px-3 py-2 ${
                                    (ingredient.unit || ing.nutritionUnit) ===
                                    unit.value
                                      ? "bg-blue-100 dark:bg-blue-900/30"
                                      : ""
                                  }`}
                                >
                                  <Text
                                    className={`text-sm ${
                                      (ingredient.unit || ing.nutritionUnit) ===
                                      unit.value
                                        ? "text-blue-600 dark:text-blue-400 font-semibold"
                                        : "text-gray-700 dark:text-gray-300"
                                    }`}
                                  >
                                    {unit.label}
                                  </Text>
                                </TouchableOpacity>
                              )
                            )}
                          </View>
                        )}
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : (
          <View className="mb-6 bg-gray-50 dark:bg-gray-900/20 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <View className="items-center">
              <Text className="text-4xl mb-2">🥗</Text>
              <Text className="text-gray-600 dark:text-gray-400 text-center font-semibold">
                No ingredients selected yet
              </Text>
              <Text className="text-gray-500 dark:text-gray-500 text-center text-sm mt-1">
                Choose ingredients from the list below to start building your
                meal
              </Text>
            </View>
          </View>
        )}
        {errors.ingredients && (
          <Text className="text-red-500 text-sm  mb-6 font-semibold">
            {errors.ingredients.message}
          </Text>
        )}

        {/* Available Ingredients */}
        <View className="mb-6 bg-card rounded-xl p-4">
          <Text className="text-lg font-semibold mb-3">
            Available Ingredients
          </Text>
          {allIngredients && allIngredients.length > 0 ? (
            <View className="gap-2">
              {allIngredients.map((ingredient) => {
                const isSelected = isIngredientSelected(ingredient._id);
                return (
                  <Pressable
                    key={ingredient._id}
                    onPress={() => addIngredientToMeal(ingredient._id)}
                    disabled={isSelected}
                    className={`p-4 rounded-2xl border ${
                      isSelected
                        ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700"
                        : "bg-background border-border active:bg-primary/10"
                    }`}
                  >
                    <View className="flex-row justify-between items-center">
                      <View className="flex-1">
                        <Text
                          className={`text-lg font-semibold ${
                            isSelected
                              ? "text-green-800 dark:text-green-200"
                              : ""
                          }`}
                        >
                          {ingredient.name}
                        </Text>
                        <Text
                          className={`text-sm ${
                            isSelected
                              ? "text-green-600 dark:text-green-400"
                              : "text-muted-foreground"
                          }`}
                        >
                          {ingredient.calories} cal per{" "}
                          {ingredient.nutritionQuantity}
                          {ingredient.nutritionUnit}
                          {ingredient.purchaseSize !==
                            ingredient.nutritionQuantity && (
                            <Text className="text-xs opacity-75">
                              {" "}
                              (bought in {ingredient.purchaseSize}
                              {ingredient.purchaseUnit})
                            </Text>
                          )}
                        </Text>
                      </View>
                      {isSelected ? (
                        <Text className="text-green-600 dark:text-green-400 font-bold text-lg">
                          ✓
                        </Text>
                      ) : (
                        <Text className="text-primary font-bold text-lg">
                          +
                        </Text>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ) : (
            <View className="bg-muted/20 rounded-2xl p-8 border border-border">
              <View className="items-center">
                <Text className="text-4xl mb-2">🥘</Text>
                <Text className="text-muted-foreground text-center font-semibold">
                  No ingredients available
                </Text>
                <Text className="text-muted-foreground text-center text-sm mt-1">
                  Add some ingredients first to create meals
                </Text>
              </View>
            </View>
          )}
        </View>
        <View className="flex-row gap-4 mt-6">
          <Button
            className="flex-1"
            onPress={handleClose}
            disabled={isSubmitting}
          >
            <Text>Cancel</Text>
          </Button>

          <Button
            className={`flex-1`}
            variant="primary"
            onPress={handleFormSubmit()}
            disabled={isSubmitting}
          >
            <Text>
              {isSubmitting
                ? isEditMode
                  ? "Updating..."
                  : "Adding..."
                : isEditMode
                  ? "Update Meal"
                  : "Add Meal"}
            </Text>
          </Button>
        </View>
      </View>
    </BaseModal>
  );
};

export default MealFormModal;
