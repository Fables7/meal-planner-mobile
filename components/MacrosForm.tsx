import React from "react";
import { Controller } from "react-hook-form";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useMacrosForm } from "../hooks/useMacrosForm";

interface MacrosFormProps {
  onSave: () => void;
  onCancel: () => void;
}

const MacrosForm: React.FC<MacrosFormProps> = ({ onSave, onCancel }) => {
  const {
    control,
    handleFormSubmit,
    errors,
    isSubmitting,
    isLoading,
    isValid,
    watchedValues,
    remainingPercent,
    isValidRatio,
    macroGrams,
  } = useMacrosForm();

  const handleSubmit = () => {
    handleFormSubmit(() => {
      onSave();
    })();
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#10b981" />
        <Text className="text-gray-600 font-semibold mt-4">
          Loading macros...
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      className="flex-1"
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bounces={false}
        scrollEventThrottle={16}
      >
        <View className="space-y-8">
          {/* Calorie Goal */}
          <View className="bg-white rounded-3xl p-6 shadow-sm border-2 border-accent-light">
            <Text className="text-xl font-black text-gray-800 mb-6">
              Daily Calorie Goal
            </Text>

            <Controller
              control={control}
              name="calorieGoal"
              render={({ field: { onChange, value } }) => (
                <View>
                  <TextInput
                    className="bg-gray-50 rounded-2xl px-4 py-4 text-2xl font-black text-center text-gray-800"
                    placeholder="1500"
                    value={value.toString()}
                    onChangeText={(text) => onChange(parseInt(text) || 0)}
                    keyboardType="numeric"
                  />
                  {errors.calorieGoal && (
                    <Text className="text-red-500 text-sm mt-2 font-semibold">
                      {errors.calorieGoal.message}
                    </Text>
                  )}
                </View>
              )}
            />
          </View>

          {/* Macro Distribution */}
          <View className="bg-white rounded-3xl p-6 shadow-sm border-2 border-accent-light">
            <Text className="text-xl font-black text-gray-800 mb-6">
              Macro Distribution
            </Text>

            <View className="space-y-6">
              {/* Protein */}
              <View>
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-lg font-semibold text-blue-600">
                    Protein
                  </Text>
                  <View className="flex-row items-center">
                    <Text className="text-lg font-black text-gray-800 mr-2">
                      {watchedValues.proteinPercent}%
                    </Text>
                    <Text className="text-sm font-semibold text-gray-500">
                      ({macroGrams.protein}g)
                    </Text>
                  </View>
                </View>
                <Controller
                  control={control}
                  name="proteinPercent"
                  render={({ field: { onChange, value } }) => (
                    <View>
                      <TextInput
                        className="bg-gray-50 rounded-2xl px-4 py-3 text-lg font-semibold text-center text-gray-800"
                        placeholder="30"
                        value={value.toString()}
                        onChangeText={(text) => onChange(parseInt(text) || 0)}
                        keyboardType="numeric"
                      />
                      {errors.proteinPercent && (
                        <Text className="text-red-500 text-sm mt-1 font-semibold">
                          {errors.proteinPercent.message}
                        </Text>
                      )}
                    </View>
                  )}
                />
              </View>

              {/* Carbs */}
              <View>
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-lg font-semibold text-green-600">
                    Carbs
                  </Text>
                  <View className="flex-row items-center">
                    <Text className="text-lg font-black text-gray-800 mr-2">
                      {watchedValues.carbPercent}%
                    </Text>
                    <Text className="text-sm font-semibold text-gray-500">
                      ({macroGrams.carbs}g)
                    </Text>
                  </View>
                </View>
                <Controller
                  control={control}
                  name="carbPercent"
                  render={({ field: { onChange, value } }) => (
                    <View>
                      <TextInput
                        className="bg-gray-50 rounded-2xl px-4 py-3 text-lg font-semibold text-center text-gray-800"
                        placeholder="40"
                        value={value.toString()}
                        onChangeText={(text) => onChange(parseInt(text) || 0)}
                        keyboardType="numeric"
                      />
                      {errors.carbPercent && (
                        <Text className="text-red-500 text-sm mt-1 font-semibold">
                          {errors.carbPercent.message}
                        </Text>
                      )}
                    </View>
                  )}
                />
              </View>

              {/* Fat */}
              <View>
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-lg font-semibold text-purple-600">
                    Fat
                  </Text>
                  <View className="flex-row items-center">
                    <Text className="text-lg font-black text-gray-800 mr-2">
                      {watchedValues.fatPercent}%
                    </Text>
                    <Text className="text-sm font-semibold text-gray-500">
                      ({macroGrams.fat}g)
                    </Text>
                  </View>
                </View>
                <Controller
                  control={control}
                  name="fatPercent"
                  render={({ field: { onChange, value } }) => (
                    <View>
                      <TextInput
                        className="bg-gray-50 rounded-2xl px-4 py-3 text-lg font-semibold text-center text-gray-800"
                        placeholder="30"
                        value={value.toString()}
                        onChangeText={(text) => onChange(parseInt(text) || 0)}
                        keyboardType="numeric"
                      />
                      {errors.fatPercent && (
                        <Text className="text-red-500 text-sm mt-1 font-semibold">
                          {errors.fatPercent.message}
                        </Text>
                      )}
                    </View>
                  )}
                />
              </View>
            </View>

            {/* Ratio Validation */}
            <View
              className={`mt-6 p-4 rounded-2xl ${
                isValidRatio
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-sm font-semibold text-gray-600">
                  Total:{" "}
                  {watchedValues.proteinPercent +
                    watchedValues.carbPercent +
                    watchedValues.fatPercent}
                  %
                </Text>
                <Text
                  className={`text-sm font-bold ${isValidRatio ? "text-green-600" : "text-red-600"}`}
                >
                  {isValidRatio ? "✓ Valid" : "Must equal 100%"}
                </Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm font-semibold text-gray-600">
                  {remainingPercent === 0
                    ? "Perfect! 100%"
                    : `Need: ${remainingPercent}% more`}
                </Text>
                <Text className="text-sm font-semibold text-gray-600">
                  Total:{" "}
                  {watchedValues.proteinPercent +
                    watchedValues.carbPercent +
                    watchedValues.fatPercent}
                  %
                </Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="mt-8">
            <View className="flex-row gap-4">
              <TouchableOpacity
                className="flex-1 bg-gray-300 px-6 py-4 rounded-3xl shadow-sm"
                onPress={onCancel}
                disabled={isSubmitting}
              >
                <Text className="text-gray-700 font-black text-lg text-center">
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-1 px-6 py-4 rounded-3xl shadow-sm ${
                  isValid && isValidRatio && !isSubmitting
                    ? "bg-primary"
                    : "bg-gray-300"
                }`}
                onPress={handleSubmit}
                disabled={!isValid || !isValidRatio || isSubmitting}
              >
                <View className="flex-row items-center justify-center">
                  {isSubmitting && (
                    <ActivityIndicator
                      size="small"
                      color="white"
                      className="mr-2"
                    />
                  )}
                  <Text
                    className={`font-black text-lg text-center ${
                      isValid && isValidRatio && !isSubmitting
                        ? "text-white"
                        : "text-gray-500"
                    }`}
                  >
                    {isSubmitting ? "Saving..." : "Save Macros"}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default MacrosForm;
