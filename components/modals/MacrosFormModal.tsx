import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useMacrosForm } from "../../hooks/useMacrosForm";
import { GOAL_TYPE_OPTIONS } from "../../lib/formConstants";
import { BaseModal } from "../forms/BaseModal";
import { FormField } from "../forms/FormField";
import { Button, Card } from "../ui";
import { Text } from "../ui/text";

interface MacrosFormModalProps {
  visible: boolean;
  onClose: () => void;
}

const MacrosFormModal: React.FC<MacrosFormModalProps> = ({
  visible,
  onClose,
}) => {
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
      onClose();
    })();
  };

  if (isLoading) {
    return (
      <BaseModal
        visible={visible}
        onClose={onClose}
        title="Macro Settings"
        isLoading={true}
      >
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#10b981" />
          <Text className="text-gray-600 font-semibold mt-4">
            Loading macros...
          </Text>
        </View>
      </BaseModal>
    );
  }

  return (
    <BaseModal
      visible={visible}
      onClose={onClose}
      title="Macro Settings"
      isSubmitting={isSubmitting}
    >
      <View className="gap-6">
        {/* Calorie Goal */}
        <Card variant="modal">
          <Text className="text-xl font-black mb-6">Daily Calorie Goal</Text>
          <FormField
            control={control}
            name="calorieGoal"
            label="Calories"
            placeholder="Enter calorie goal"
            keyboardType="numeric"
            type="number"
            error={errors.calorieGoal}
          />
        </Card>
        <Card variant="modal">
          <Text className="text-xl font-black mb-6">Goal Type</Text>
          <FormField
            control={control}
            name="goalType"
            label=""
            type="select"
            selectOptions={GOAL_TYPE_OPTIONS}
            placeholder="Select goal type"
            error={errors.goalType}
          />
        </Card>

        {/* Macro Percentages */}
        <Card variant="modal">
          <Text className="text-xl font-black mb-6">Macro Distribution</Text>

          <View className="gap-4">
            {/* Protein */}
            <FormField
              control={control}
              name="proteinPercent"
              label="Protein (%)"
              placeholder="Protein %"
              keyboardType="numeric"
              type="number"
              error={errors.proteinPercent}
            />

            {/* Carbs */}
            <FormField
              control={control}
              name="carbPercent"
              label="Carbs (%)"
              placeholder="Carbs %"
              keyboardType="numeric"
              type="number"
              error={errors.carbPercent}
            />

            {/* Fat */}
            <FormField
              control={control}
              name="fatPercent"
              label="Fat (%)"
              placeholder="Fat %"
              keyboardType="numeric"
              type="number"
              error={errors.fatPercent}
            />
          </View>
        </Card>

        {/* Summary */}
        {(watchedValues.proteinPercent ||
          watchedValues.carbPercent ||
          watchedValues.fatPercent) && (
          <View className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-4">
            <Text className="text-white text-lg font-bold mb-3 text-center">
              📊 Macro Summary
            </Text>

            <View className="flex-row justify-between mb-4">
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {watchedValues.proteinPercent || 0}%
                </Text>
                <Text className="text-white/80 text-sm font-semibold">
                  Protein ({macroGrams.protein}g)
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {watchedValues.carbPercent || 0}%
                </Text>
                <Text className="text-white/80 text-sm font-semibold">
                  Carbs ({macroGrams.carbs}g)
                </Text>
              </View>
              <View className="items-center">
                <Text className="text-white text-2xl font-black">
                  {watchedValues.fatPercent || 0}%
                </Text>
                <Text className="text-white/80 text-sm font-semibold">
                  Fat ({macroGrams.fat}g)
                </Text>
              </View>
            </View>

            <View className="bg-white/20 rounded-xl p-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-white font-semibold">Total:</Text>
                <Text
                  className={`font-bold text-lg ${
                    isValidRatio ? "text-green-300" : "text-red-300"
                  }`}
                >
                  {(watchedValues.proteinPercent || 0) +
                    (watchedValues.carbPercent || 0) +
                    (watchedValues.fatPercent || 0)}
                  %
                </Text>
              </View>

              {!isValidRatio && (
                <Text className="text-white/80 text-sm mt-1 text-center">
                  {remainingPercent > 0
                    ? `${remainingPercent}% remaining`
                    : `${Math.abs(remainingPercent)}% over 100%`}
                </Text>
              )}
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View className="flex-row gap-3 pt-4">
          <Button onPress={onClose} disabled={isSubmitting} className="flex-1">
            <Text className="text-lg font-semibold">Cancel</Text>
          </Button>

          <Button
            onPress={handleSubmit}
            disabled={!isValid || isSubmitting}
            className="flex-1"
            variant="primary"
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text className="text-lg font-semibold text-white">Save</Text>
            )}
          </Button>
        </View>
      </View>
    </BaseModal>
  );
};

export default MacrosFormModal;
