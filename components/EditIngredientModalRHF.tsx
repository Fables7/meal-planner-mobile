import React from "react";
import { Controller } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useIngredientFormRHF } from "../hooks/useIngredientFormRHF";
import { Ingredient } from "../types/schema";

interface EditIngredientModalProps {
  visible: boolean;
  onClose: () => void;
  ingredient: Ingredient | null;
}

const EditIngredientModal: React.FC<EditIngredientModalProps> = ({
  visible,
  onClose,
  ingredient,
}) => {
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
  } = useIngredientFormRHF({ ingredient, onSuccess: onClose });

  const handleClose = () => {
    if (!isSubmitting) {
      setShowPurchaseUnitDropdown(false);
      setShowNutritionUnitDropdown(false);
      onClose();
    }
  };

  const purchaseUnits = [
    { value: "g", label: "g (grams)" },
    { value: "kg", label: "kg (kilograms)" },
    { value: "ml", label: "ml (milliliters)" },
    { value: "L", label: "L (liters)" },
    { value: "pcs", label: "pcs (pieces)" },
    { value: "tbsp", label: "tbsp (tablespoons)" },
    { value: "tsp", label: "tsp (teaspoons)" },
    { value: "oz", label: "oz (ounces)" },
    { value: "lb", label: "lb (pounds)" },
    { value: "pt", label: "pt (pints)" },
  ];

  const nutritionUnits = [
    { value: "g", label: "g (grams)" },
    { value: "kg", label: "kg (kilograms)" },
    { value: "ml", label: "ml (milliliters)" },
    { value: "L", label: "L (liters)" },
    { value: "pcs", label: "pcs (pieces)" },
    { value: "tbsp", label: "tbsp (tablespoons)" },
    { value: "tsp", label: "tsp (teaspoons)" },
    { value: "oz", label: "oz (ounces)" },
    { value: "lb", label: "lb (pounds)" },
    { value: "pt", label: "pt (pints)" },
  ];

  const ingredientTypes = [
    { value: "PANTRY", label: "🥫 Pantry", emoji: "🥫" },
    { value: "REFRIGERATED", label: "🧊 Refrigerated", emoji: "🧊" },
    { value: "STAPLES", label: "🧂 Staples", emoji: "🧂" },
    { value: "PERISHABLE", label: "🥬 Perishable", emoji: "🥬" },
    { value: "FREEZER", label: "❄️ Freezer", emoji: "❄️" },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        className="flex-1 bg-gray-50"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View className="bg-white border-b border-gray-200 px-4 py-3">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={handleClose}
              disabled={isSubmitting}
              className="p-2"
            >
              <Text className="text-lg font-semibold text-gray-600">
                Cancel
              </Text>
            </TouchableOpacity>
            <Text className="text-xl font-black text-gray-800">
              Edit Ingredient
            </Text>
            <TouchableOpacity
              onPress={handleFormSubmit()}
              disabled={isSubmitting || !isValid}
              className="bg-primary px-4 py-2 rounded-2xl"
            >
              <Text className="text-white font-black text-base">
                {isSubmitting ? "Saving..." : "Save"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView className="flex-1 p-6">
          {/* Basic Information */}
          <View className="mb-6">
            <Text className="text-lg font-bold text-gray-800 mb-4">
              Basic Information
            </Text>

            {/* Ingredient Name */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Ingredient Name *
              </Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                    placeholder="e.g., Almond Milk"
                    value={value}
                    onChangeText={onChange}
                    editable={!isSubmitting}
                  />
                )}
              />
              {errors.name && (
                <Text className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </Text>
              )}
            </View>

            {/* Ingredient Type */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Category *
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {ingredientTypes.map((type) => (
                  <Controller
                    key={type.value}
                    control={control}
                    name="type"
                    render={({ field: { onChange, value } }) => (
                      <TouchableOpacity
                        onPress={() => onChange(type.value)}
                        disabled={isSubmitting}
                        className={`px-4 py-2 rounded-xl border-2 ${
                          value === type.value
                            ? "border-primary bg-primary/10"
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        <Text
                          className={`font-medium ${
                            value === type.value
                              ? "text-primary"
                              : "text-gray-700"
                          }`}
                        >
                          {type.label}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                ))}
              </View>
              {errors.type && (
                <Text className="text-red-500 text-sm mt-1">
                  {errors.type.message}
                </Text>
              )}
            </View>
          </View>

          {/* Purchase Information */}
          <View className="mb-6">
            <Text className="text-lg font-bold text-gray-800 mb-4">
              Purchase Information
            </Text>

            <View className="flex-row gap-4">
              {/* Purchase Size */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Size *
                </Text>
                <Controller
                  control={control}
                  name="purchaseSize"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                      placeholder="1.5"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      editable={!isSubmitting}
                    />
                  )}
                />
                {errors.purchaseSize && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.purchaseSize.message}
                  </Text>
                )}
              </View>

              {/* Purchase Unit */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Unit *
                </Text>
                <Controller
                  control={control}
                  name="purchaseUnit"
                  render={({ field: { onChange, value } }) => (
                    <View>
                      <TouchableOpacity
                        onPress={() =>
                          setShowPurchaseUnitDropdown(!showPurchaseUnitDropdown)
                        }
                        disabled={isSubmitting}
                        className="bg-white border border-gray-300 rounded-xl px-4 py-3 flex-row justify-between items-center"
                      >
                        <Text className="text-gray-900">
                          {purchaseUnits.find((unit) => unit.value === value)
                            ?.label || "Select unit"}
                        </Text>
                        <Text className="text-gray-500">▼</Text>
                      </TouchableOpacity>

                      {showPurchaseUnitDropdown && (
                        <View className="absolute top-full left-0 right-0 z-10 bg-white border border-gray-300 rounded-xl mt-1 max-h-40">
                          <ScrollView className="max-h-40">
                            {purchaseUnits.map((unit) => (
                              <TouchableOpacity
                                key={unit.value}
                                onPress={() => {
                                  onChange(unit.value);
                                  setShowPurchaseUnitDropdown(false);
                                }}
                                className="px-4 py-3 border-b border-gray-100"
                              >
                                <Text className="text-gray-900">
                                  {unit.label}
                                </Text>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        </View>
                      )}
                    </View>
                  )}
                />
                {errors.purchaseUnit && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.purchaseUnit.message}
                  </Text>
                )}
              </View>
            </View>

            {/* Cost Per Purchase */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Cost Per Purchase *
              </Text>
              <Controller
                control={control}
                name="costPerPurchase"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                    placeholder="2.49"
                    value={value}
                    onChangeText={onChange}
                    keyboardType="numeric"
                    editable={!isSubmitting}
                  />
                )}
              />
              {errors.costPerPurchase && (
                <Text className="text-red-500 text-sm mt-1">
                  {errors.costPerPurchase.message}
                </Text>
              )}
            </View>
          </View>

          {/* Nutrition Information */}
          <View className="mb-6">
            <Text className="text-lg font-bold text-gray-800 mb-4">
              Nutrition Information
            </Text>

            <View className="flex-row gap-4">
              {/* Nutrition Quantity */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Quantity *
                </Text>
                <Controller
                  control={control}
                  name="nutritionQuantity"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                      placeholder="100"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      editable={!isSubmitting}
                    />
                  )}
                />
                {errors.nutritionQuantity && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.nutritionQuantity.message}
                  </Text>
                )}
              </View>

              {/* Nutrition Unit */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Unit *
                </Text>
                <Controller
                  control={control}
                  name="nutritionUnit"
                  render={({ field: { onChange, value } }) => (
                    <View>
                      <TouchableOpacity
                        onPress={() =>
                          setShowNutritionUnitDropdown(
                            !showNutritionUnitDropdown
                          )
                        }
                        disabled={isSubmitting}
                        className="bg-white border border-gray-300 rounded-xl px-4 py-3 flex-row justify-between items-center"
                      >
                        <Text className="text-gray-900">
                          {nutritionUnits.find((unit) => unit.value === value)
                            ?.label || "Select unit"}
                        </Text>
                        <Text className="text-gray-500">▼</Text>
                      </TouchableOpacity>

                      {showNutritionUnitDropdown && (
                        <View className="absolute top-full left-0 right-0 z-10 bg-white border border-gray-300 rounded-xl mt-1 max-h-40">
                          <ScrollView className="max-h-40">
                            {nutritionUnits.map((unit) => (
                              <TouchableOpacity
                                key={unit.value}
                                onPress={() => {
                                  onChange(unit.value);
                                  setShowNutritionUnitDropdown(false);
                                }}
                                className="px-4 py-3 border-b border-gray-100"
                              >
                                <Text className="text-gray-900">
                                  {unit.label}
                                </Text>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        </View>
                      )}
                    </View>
                  )}
                />
                {errors.nutritionUnit && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.nutritionUnit.message}
                  </Text>
                )}
              </View>
            </View>

            {/* Macronutrients */}
            <View className="flex-row gap-4">
              {/* Calories */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Calories *
                </Text>
                <Controller
                  control={control}
                  name="calories"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                      placeholder="15"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      editable={!isSubmitting}
                    />
                  )}
                />
                {errors.calories && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.calories.message}
                  </Text>
                )}
              </View>

              {/* Protein */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Protein (g) *
                </Text>
                <Controller
                  control={control}
                  name="protein"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                      placeholder="0.6"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      editable={!isSubmitting}
                    />
                  )}
                />
                {errors.protein && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.protein.message}
                  </Text>
                )}
              </View>
            </View>

            <View className="flex-row gap-4">
              {/* Carbs */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Carbs (g) *
                </Text>
                <Controller
                  control={control}
                  name="carbs"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                      placeholder="0.6"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      editable={!isSubmitting}
                    />
                  )}
                />
                {errors.carbs && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.carbs.message}
                  </Text>
                )}
              </View>

              {/* Fat */}
              <View className="flex-1 mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Fat (g) *
                </Text>
                <Controller
                  control={control}
                  name="fat"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
                      placeholder="1.1"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                      editable={!isSubmitting}
                    />
                  )}
                />
                {errors.fat && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.fat.message}
                  </Text>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default EditIngredientModal;
