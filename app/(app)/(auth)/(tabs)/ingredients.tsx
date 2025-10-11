import { FilterButton } from "@/components/FilterButton";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button, SearchInput } from "@/components/ui";
import { Text } from "@/components/ui/text";
import { FontAwesome } from "@expo/vector-icons";

import {
  getIngredientTypeEmoji,
  getIngredientTypeLabel,
  INGREDIENT_TYPE_CONFIG,
} from "@/lib/constants";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IngredientFormModal } from "../../../../components/modals/IngredientFormModal";
import { useIngredients } from "../../../../hooks/useIngredients";
import { Ingredient } from "../../../../types/schema";

// Filter configuration
const FILTER_OPTIONS = [
  { key: "ALL", label: "All", emoji: "", borderColor: "border-primary" },
  ...INGREDIENT_TYPE_CONFIG,
] as const;

type FilterType = (typeof FILTER_OPTIONS)[number]["key"];

const IngredientsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("ALL");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);
  const [viewMode, setViewMode] = useState<"detailed" | "simple">("detailed");
  const { theme } = useTheme();

  const { allIngredients, deleteIngredient } = useIngredients(
    searchTerm,
    selectedFilter
  );

  const handleEditIngredient = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setShowEditModal(true);
  };

  const handleDeleteIngredient = async (ingredient: Ingredient) => {
    await deleteIngredient(ingredient);
  };

  // Server-side filtering is now handled by Convex
  const filteredIngredients = allIngredients || [];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View className="flex-1">
          <View className="bg-background border-b border-border/20 z-10">
            <View className="p-4">
              <View className="mb-4">
                <Text className="text-3xl font-black text-foreground mb-2">
                  Ingredients 🥬
                </Text>
                <Text className="text-secondary-foreground text-lg font-semibold">
                  Manage your ingredient database
                </Text>
              </View>

              <View className="mb-4">
                <SearchInput
                  placeholder="Search ingredients..."
                  onSearchChange={setSearchTerm}
                  icon="🔍"
                />
              </View>

              <View className="mb-4 -mx-4 px-4">
                <View className="relative">
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 16 }}
                  >
                    <View className="flex-row gap-3">
                      {FILTER_OPTIONS.map((filter) => (
                        <FilterButton
                          key={filter.key}
                          label={filter.label}
                          emoji={filter.emoji}
                          isSelected={selectedFilter === filter.key}
                          onPress={() => setSelectedFilter(filter.key)}
                          filterKey={filter.key}
                        />
                      ))}
                    </View>
                  </ScrollView>

                  <LinearGradient
                    colors={
                      theme === "dark"
                        ? ["hsl(211, 53%, 11%)", "hsla(211, 53%, 11%, 0)"]
                        : ["hsl(0, 0%, 98%)", "hsla(0, 0%, 98%, 0)"]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 20,
                      pointerEvents: "none",
                    }}
                  />

                  <LinearGradient
                    colors={
                      theme === "dark"
                        ? ["hsla(211, 53%, 11%, 0)", "hsl(211, 53%, 11%)"]
                        : ["hsla(0, 0%, 98%, 0)", "hsl(0, 0%, 98%)"]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: 20,
                      pointerEvents: "none",
                    }}
                  />
                </View>
              </View>
            </View>
          </View>

          <View className="flex-1 relative">
            <ScrollView
              className="flex-1"
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
            >
              <View className="p-4">
                <View>
                  {allIngredients === undefined && (
                    <View className="bg-card rounded-3xl p-8 shadow-sm border-2 border-background">
                      <View className="items-center">
                        <ActivityIndicator size="large" color="#3b82f6" />
                        <Text className="text-gray-600 text-center mt-4 font-semibold">
                          Loading ingredients...
                        </Text>
                      </View>
                    </View>
                  )}

                  {allIngredients &&
                    filteredIngredients.length > 0 &&
                    filteredIngredients.map((ingredient) => (
                      <View
                        key={ingredient._id}
                        className="bg-card rounded-3xl p-5 mb-4 shadow-sm border-2 border-background "
                      >
                        {viewMode === "detailed" ? (
                          <>
                            <View className="flex-row justify-between items-start mb-3">
                              <Text className="text-xl font-black flex-1">
                                {ingredient.name}{" "}
                                {getIngredientTypeEmoji(ingredient.type)}
                              </Text>
                              <View className="flex-row gap-2">
                                <TouchableOpacity
                                  className="bg-blue-100 p-2 rounded-2xl"
                                  onPress={() =>
                                    handleEditIngredient(ingredient)
                                  }
                                >
                                  <Text className="text-blue-600 text-lg">
                                    ✏️
                                  </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                  className="bg-red-100 p-2 rounded-2xl"
                                  onPress={() =>
                                    handleDeleteIngredient(ingredient)
                                  }
                                >
                                  <Text className="text-red-600 text-lg">
                                    🗑️
                                  </Text>
                                </TouchableOpacity>
                              </View>
                            </View>
                            <View className="flex-row justify-between items-center mb-3">
                              <Text className="text-gray-600 font-semibold">
                                Per {ingredient.nutritionQuantity}
                                {ingredient.nutritionUnit}
                              </Text>
                              <Text className="text-sm text-gray-500 font-bold">
                                {getIngredientTypeLabel(ingredient.type)}
                              </Text>
                            </View>
                            <View className="flex-row gap-3 flex-wrap">
                              <View className="bg-red-100 px-3 py-2 rounded-2xl">
                                <Text className="text-red-600 font-black text-sm">
                                  Cal: {Math.round(ingredient.calories)}
                                </Text>
                              </View>
                              <View className="bg-blue-100 px-3 py-2 rounded-2xl">
                                <Text className="text-blue-600 font-black text-sm">
                                  Protein:{" "}
                                  {Math.round(ingredient.protein * 10) / 10}g
                                </Text>
                              </View>
                              <View className="bg-purple-100 px-3 py-2 rounded-2xl">
                                <Text className="text-purple-600 font-black text-sm">
                                  Fat: {Math.round(ingredient.fat * 10) / 10}g
                                </Text>
                              </View>
                              <View className="bg-green-100 px-3 py-2 rounded-2xl">
                                <Text className="text-green-600 font-black text-sm">
                                  Carbs:{" "}
                                  {Math.round(ingredient.carbs * 10) / 10}g
                                </Text>
                              </View>
                            </View>
                            <View className="mt-3 pt-3 border-t border-gray-100">
                              <Text className="text-sm text-gray-500">
                                Purchase: {ingredient.purchaseSize}
                                {ingredient.purchaseUnit} • $
                                {ingredient.costPerPurchase.toFixed(2)}
                              </Text>
                            </View>
                          </>
                        ) : (
                          <View className="flex-row justify-between items-center">
                            <View className="flex-1">
                              <Text className="text-xl font-black flex-1">
                                {ingredient.name}{" "}
                                {getIngredientTypeEmoji(ingredient.type)}
                              </Text>
                              <Text className="text-base font-semibold text-foreground mt-1">
                                {Math.round(ingredient.calories)} cal per{" "}
                                {ingredient.nutritionQuantity}{" "}
                                {ingredient.nutritionUnit}
                              </Text>
                            </View>
                            <View className="flex-row gap-2">
                              <TouchableOpacity
                                className="bg-blue-100 p-2 rounded-2xl"
                                onPress={() => handleEditIngredient(ingredient)}
                              >
                                <Text className="text-blue-600 text-lg">
                                  ✏️
                                </Text>
                              </TouchableOpacity>
                              <TouchableOpacity
                                className="bg-red-100 p-2 rounded-2xl"
                                onPress={() =>
                                  handleDeleteIngredient(ingredient)
                                }
                              >
                                <Text className="text-red-600 text-lg">🗑️</Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        )}
                      </View>
                    ))}
                </View>
              </View>
            </ScrollView>

            <LinearGradient
              colors={
                theme === "dark"
                  ? ["hsl(211, 53%, 11%)", "hsla(211, 53%, 11%, 0)"]
                  : ["hsl(0, 0%, 98%)", "hsla(0, 0%, 98%, 0)"]
              }
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 20,
                pointerEvents: "none",
              }}
            />

            <LinearGradient
              colors={
                theme === "dark"
                  ? ["hsla(211, 53%, 11%, 0)", "hsl(211, 53%, 11%)"]
                  : ["hsla(0, 0%, 98%, 0)", "hsl(0, 0%, 98%)"]
              }
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 20,
                pointerEvents: "none",
              }}
            />
          </View>

          <Button
            variant="action"
            size="action"
            onPress={() => setShowAddModal(true)}
          >
            <FontAwesome name="plus" size={30} color="white" />
          </Button>
          <Button
            variant="actionSecondary"
            className="right-24"
            size="action"
            onPress={() =>
              setViewMode(viewMode === "detailed" ? "simple" : "detailed")
            }
          >
            {viewMode === "simple" ? (
              <FontAwesome name="sliders" size={30} color="white" />
            ) : (
              <FontAwesome name="list-ul" size={28} color="white" />
            )}
          </Button>

          <IngredientFormModal
            visible={showAddModal}
            onClose={() => setShowAddModal(false)}
          />

          <IngredientFormModal
            visible={showEditModal}
            onClose={() => {
              setShowEditModal(false);
              setSelectedIngredient(null);
            }}
            ingredient={selectedIngredient}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default IngredientsPage;
