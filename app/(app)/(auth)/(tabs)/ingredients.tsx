import React, { useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";
import AddIngredientModal from "../../../../components/AddIngredientModal";
import EditIngredientModal from "../../../../components/EditIngredientModal";
import { useIngredients } from "../../../../hooks/useIngredients";
import { Ingredient, IngredientType } from "../../../../types/schema";

const IngredientsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | IngredientType>(
    "ALL"
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);

  // Use ingredients hook
  const { allIngredients, deleteIngredient, addSampleIngredients } =
    useIngredients();

  // Function to handle edit ingredient
  const handleEditIngredient = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setShowEditModal(true);
  };

  // Function to handle delete ingredient
  const handleDeleteIngredient = async (ingredient: Ingredient) => {
    await deleteIngredient(ingredient);
  };

  // Filter ingredients based on search term and selected filter
  const filteredIngredients = React.useMemo(() => {
    if (!allIngredients) return [];

    let filtered = allIngredients;

    // Apply type filter
    if (selectedFilter !== "ALL") {
      filtered = filtered.filter(
        (ingredient) => ingredient.type === selectedFilter
      );
    }

    // Apply search filter
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((ingredient) =>
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [allIngredients, searchTerm, selectedFilter]);

  const getIngredientTypeEmoji = (type: string) => {
    switch (type) {
      case "PANTRY":
        return "🏠";
      case "REFRIGERATED":
        return "🧊";
      case "STAPLES":
        return "🧂";
      case "PERISHABLE":
        return "🥬";
      case "FREEZER":
        return "❄️";
      default:
        return "🏠";
    }
  };

  const getIngredientTypeLabel = (type: string) => {
    switch (type) {
      case "PANTRY":
        return "Pantry";
      case "REFRIGERATED":
        return "Refrigerated";
      case "STAPLES":
        return "Staples";
      case "PERISHABLE":
        return "Perishable";
      case "FREEZER":
        return "Freezer";
      default:
        return "Pantry";
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View className="flex-1">
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            <View className="p-4">
              {/* Header - Duolingo Style */}
              <View className="mb-6">
                <Text className="text-3xl font-black text-gray-800 mb-2">
                  Ingredients 🥬
                </Text>
                <Text className="text-gray-600 text-lg font-semibold">
                  Manage your ingredient database
                </Text>
              </View>

              {/* Search Bar - Duolingo Style */}
              <View className="mb-6">
                <View className="bg-white rounded-3xl flex-row items-center px-5 py-4 shadow-sm border-2 border-accent-light">
                  <Text className="text-2xl mr-3">🔍</Text>
                  <TextInput
                    className="flex-1 text-gray-800 text-lg font-semibold"
                    placeholder="Search ingredients..."
                    placeholderTextColor="#9ca3af"
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                  />
                </View>
              </View>

              {/* Filter Buttons - Duolingo Style */}
              <View className="mb-6 -mx-4 px-4">
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 16 }}
                >
                  <View className="flex-row gap-3">
                    <TouchableOpacity
                      className={`px-6 py-3 rounded-2xl shadow-sm ${
                        selectedFilter === "ALL"
                          ? "bg-primary"
                          : "bg-white border-2 border-gray-300"
                      }`}
                      onPress={() => setSelectedFilter("ALL")}
                    >
                      <Text
                        className={`font-black text-base ${
                          selectedFilter === "ALL"
                            ? "text-white"
                            : "text-accent-gray"
                        }`}
                      >
                        All
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      className={`px-6 py-3 rounded-2xl shadow-sm ${
                        selectedFilter === "PANTRY"
                          ? "bg-primary"
                          : "bg-white border-2 border-secondary-red"
                      }`}
                      onPress={() => setSelectedFilter("PANTRY")}
                    >
                      <Text
                        className={`font-black text-base ${
                          selectedFilter === "PANTRY"
                            ? "text-white"
                            : "text-accent-gray"
                        }`}
                      >
                        🏠 Pantry
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      className={`px-6 py-3 rounded-2xl shadow-sm ${
                        selectedFilter === "REFRIGERATED"
                          ? "bg-primary"
                          : "bg-white border-2 border-primary"
                      }`}
                      onPress={() => setSelectedFilter("REFRIGERATED")}
                    >
                      <Text
                        className={`font-black text-base ${
                          selectedFilter === "REFRIGERATED"
                            ? "text-white"
                            : "text-accent-gray"
                        }`}
                      >
                        🧊 Refrigerated
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      className={`px-6 py-3 rounded-2xl shadow-sm ${
                        selectedFilter === "STAPLES"
                          ? "bg-primary"
                          : "bg-white border-2 border-secondary-yellow"
                      }`}
                      onPress={() => setSelectedFilter("STAPLES")}
                    >
                      <Text
                        className={`font-black text-base ${
                          selectedFilter === "STAPLES"
                            ? "text-white"
                            : "text-accent-gray"
                        }`}
                      >
                        🧂 Staples
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      className={`px-6 py-3 rounded-2xl shadow-sm ${
                        selectedFilter === "PERISHABLE"
                          ? "bg-primary"
                          : "bg-white border-2 border-secondary-blue"
                      }`}
                      onPress={() => setSelectedFilter("PERISHABLE")}
                    >
                      <Text
                        className={`font-black text-base ${
                          selectedFilter === "PERISHABLE"
                            ? "text-white"
                            : "text-accent-gray"
                        }`}
                      >
                        🥬 Perishable
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      className={`px-6 py-3 rounded-2xl shadow-sm ${
                        selectedFilter === "FREEZER"
                          ? "bg-primary"
                          : "bg-white border-2 border-secondary-green"
                      }`}
                      onPress={() => setSelectedFilter("FREEZER")}
                    >
                      <Text
                        className={`font-black text-base ${
                          selectedFilter === "FREEZER"
                            ? "text-white"
                            : "text-accent-gray"
                        }`}
                      >
                        ❄️ Freezer
                      </Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>

              {/* Ingredients List - Duolingo Style */}
              <View>
                <Text className="text-2xl font-black text-gray-800 mb-4">
                  Your Ingredients 📚
                </Text>

                {/* Loading State */}
                {allIngredients === undefined && (
                  <View className="bg-white rounded-3xl p-8 shadow-sm border-2 border-accent-light">
                    <View className="items-center">
                      <ActivityIndicator size="large" color="#3b82f6" />
                      <Text className="text-gray-600 text-center mt-4 font-semibold">
                        Loading ingredients...
                      </Text>
                    </View>
                  </View>
                )}

                {/* Ingredients List */}
                {allIngredients && filteredIngredients.length > 0 && (
                  <View>
                    {filteredIngredients.map((ingredient) => (
                      <View
                        key={ingredient._id}
                        className="bg-white rounded-3xl p-5 mb-4 shadow-sm border-2 border-accent-light"
                      >
                        <View className="flex-row justify-between items-start mb-3">
                          <Text className="text-xl font-black text-gray-800 flex-1">
                            {ingredient.name}{" "}
                            {getIngredientTypeEmoji(ingredient.type)}
                          </Text>
                          <View className="flex-row gap-2">
                            <TouchableOpacity
                              className="bg-blue-100 p-2 rounded-2xl"
                              onPress={() => handleEditIngredient(ingredient)}
                            >
                              <Text className="text-blue-600 text-lg">✏️</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              className="bg-red-100 p-2 rounded-2xl"
                              onPress={() => handleDeleteIngredient(ingredient)}
                            >
                              <Text className="text-red-600 text-lg">🗑️</Text>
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
                              Carbs: {Math.round(ingredient.carbs * 10) / 10}g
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
                      </View>
                    ))}
                  </View>
                )}

                {/* Empty State */}
                {allIngredients && filteredIngredients.length === 0 && (
                  <View className="bg-white rounded-3xl p-8 shadow-sm border-2 border-accent-light">
                    <View className="items-center">
                      <Text className="text-6xl mb-4">📚</Text>
                      <Text className="text-gray-500 text-center mt-4 mb-2 font-semibold text-lg">
                        {searchTerm
                          ? "No ingredients found"
                          : "No ingredients added yet"}
                      </Text>
                      <Text className="text-gray-400 text-center text-sm mb-6">
                        {searchTerm
                          ? "Try a different search term"
                          : "Start building your ingredient database"}
                      </Text>
                      {!searchTerm && (
                        <TouchableOpacity
                          className="bg-primary px-6 py-3 rounded-2xl shadow-sm"
                          onPress={() => addSampleIngredients()}
                        >
                          <Text className="text-white font-black text-base">
                            Add Sample Ingredients
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>

          {/* Floating Action Button - Duolingo Style */}
          <TouchableOpacity
            className="absolute bottom-6 right-6 bg-primary w-16 h-16 rounded-3xl items-center justify-center shadow-lg border-4 border-white"
            onPress={() => setShowAddModal(true)}
          >
            <Text className="text-white text-3xl font-black">➕</Text>
          </TouchableOpacity>

          {/* Add Ingredient Modal */}
          <AddIngredientModal
            visible={showAddModal}
            onClose={() => setShowAddModal(false)}
          />

          {/* Edit Ingredient Modal */}
          <EditIngredientModal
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
