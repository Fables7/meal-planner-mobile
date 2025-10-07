import React from "react";
import { Controller } from "react-hook-form";
import { TouchableOpacity, View } from "react-native";
import { useIngredientFormRHF } from "../../hooks/useIngredientFormRHF";
import { INGREDIENT_TYPE_CONFIG } from "../../lib/constants";
import { Ingredient } from "../../types/schema";
import { BaseModal } from "../forms/BaseModal";
import { FormField } from "../forms/FormField";
import { UnitDropdown } from "../forms/UnitDropdown";
import { Button } from "../ui";
import { Text } from "../ui/text";

interface IngredientFormModalProps {
  visible: boolean;
  onClose: () => void;
  ingredient?: Ingredient | null; // If provided, it's edit mode
}

export const IngredientFormModal: React.FC<IngredientFormModalProps> = ({
  visible,
  onClose,
  ingredient,
}) => {
  const isEditMode = !!ingredient;

  const {
    control,
    handleFormSubmit,
    errors,
    isSubmitting,
    isValid,
    showPurchaseUnitDropdown,
    setShowPurchaseUnitDropdown,
    showNutritionUnitDropdown,
    setShowNutritionUnitDropdown,
  } = useIngredientFormRHF({
    ingredient: ingredient || undefined,
    onSuccess: onClose,
  });

  const handleClose = () => {
    if (!isSubmitting) {
      setShowPurchaseUnitDropdown(false);
      setShowNutritionUnitDropdown(false);
      onClose();
    }
  };

  return (
    <BaseModal
      visible={visible}
      onClose={handleClose}
      title={isEditMode ? "Edit Ingredient" : "Add Ingredient"}
      isSubmitting={isSubmitting}
    >
      <View className="gap-6">
        {/* Basic Information */}
        <View className="bg-card rounded-3xl p-6 shadow-sm border-2 border-background">
          <Text className="text-xl font-black mb-6">Basic Information</Text>

          <FormField
            control={control}
            name="name"
            label="Ingredient Name"
            placeholder="e.g., Chicken Breast"
            error={errors.name}
          />

          <View className="mb-4">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Type
            </Text>
            <Controller
              control={control}
              name="type"
              render={({ field: { onChange, value } }) => (
                <View className="flex-row flex-wrap gap-2">
                  {INGREDIENT_TYPE_CONFIG.map((type) => (
                    <TouchableOpacity
                      key={type.key}
                      onPress={() => onChange(type.key)}
                      className={`px-4 py-3 rounded-2xl border-2 ${
                        value === type.key
                          ? "bg-primary border-primary"
                          : "bg-background border-border"
                      }`}
                    >
                      <Text
                        className={`font-semibold ${
                          value === type.key ? "text-white" : "text-foreground"
                        }`}
                      >
                        {type.emoji} {type.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            />
            {errors.type && (
              <Text className="text-red-500 text-sm mt-1 font-semibold">
                {errors.type.message}
              </Text>
            )}
          </View>
        </View>

        {/* Purchase Information */}
        <View className="bg-card rounded-3xl p-6 shadow-sm border-2 border-background">
          <Text className="text-xl font-black mb-6">Purchase Information</Text>

          <View className="flex-row gap-4">
            <View className="flex-1">
              <FormField
                control={control}
                name="purchaseSize"
                label="Purchase Size"
                placeholder="500"
                keyboardType="numeric"
                error={errors.purchaseSize}
              />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-semibold text-foreground mb-2">
                Unit
              </Text>
              <Controller
                control={control}
                name="purchaseUnit"
                render={({ field: { onChange, value } }) => (
                  <UnitDropdown
                    value={value}
                    onSelect={onChange}
                    isOpen={showPurchaseUnitDropdown}
                    onToggle={() =>
                      setShowPurchaseUnitDropdown(!showPurchaseUnitDropdown)
                    }
                    type="purchase"
                  />
                )}
              />
              {errors.purchaseUnit && (
                <Text className="text-red-500 text-sm mt-1 font-semibold">
                  {errors.purchaseUnit.message}
                </Text>
              )}
            </View>
          </View>

          <FormField
            control={control}
            name="costPerPurchase"
            label="Cost per Purchase ($)"
            placeholder="5.99"
            keyboardType="numeric"
            error={errors.costPerPurchase}
          />
        </View>

        {/* Nutrition Information */}
        <View className="bg-card rounded-3xl p-6 shadow-sm border-2 border-background">
          <Text className="text-xl font-black mb-6">Nutrition Information</Text>

          <View className="flex-row gap-4 mb-4">
            <View className="flex-1">
              <FormField
                control={control}
                name="nutritionQuantity"
                label="Nutrition Quantity"
                placeholder="100"
                keyboardType="numeric"
                error={errors.nutritionQuantity}
              />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-semibold text-foreground mb-2">
                Unit
              </Text>
              <Controller
                control={control}
                name="nutritionUnit"
                render={({ field: { onChange, value } }) => (
                  <UnitDropdown
                    value={value}
                    onSelect={onChange}
                    isOpen={showNutritionUnitDropdown}
                    onToggle={() =>
                      setShowNutritionUnitDropdown(!showNutritionUnitDropdown)
                    }
                    type="nutrition"
                  />
                )}
              />
              {errors.nutritionUnit && (
                <Text className="text-red-500 text-sm mt-1 font-semibold">
                  {errors.nutritionUnit.message}
                </Text>
              )}
            </View>
          </View>

          <View className="grid grid-cols-2 gap-4">
            <FormField
              control={control}
              name="calories"
              label="Calories"
              placeholder="165"
              keyboardType="numeric"
              error={errors.calories}
            />
            <FormField
              control={control}
              name="protein"
              label="Protein (g)"
              placeholder="31"
              keyboardType="numeric"
              error={errors.protein}
            />
            <FormField
              control={control}
              name="carbs"
              label="Carbs (g)"
              placeholder="0"
              keyboardType="numeric"
              error={errors.carbs}
            />
            <FormField
              control={control}
              name="fat"
              label="Fat (g)"
              placeholder="3.6"
              keyboardType="numeric"
              error={errors.fat}
            />
          </View>
        </View>

        {/* Action Buttons */}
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
            disabled={!isValid || isSubmitting}
          >
            <Text>
              {isSubmitting
                ? isEditMode
                  ? "Updating..."
                  : "Adding..."
                : isEditMode
                  ? "Update Ingredient"
                  : "Add Ingredient"}
            </Text>
          </Button>
        </View>
      </View>
    </BaseModal>
  );
};
