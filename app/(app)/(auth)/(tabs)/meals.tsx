import { FilterButton } from "@/components/FilterButton";
import MealFormModal from "@/components/modals/MealFormModal";
import { Button, SearchInput } from "@/components/ui";
import { Text } from "@/components/ui/text";
import { useMeals } from "@/hooks/useMeals";
import {
  getCategoryColor,
  getCategoryLabel,
  MEAL_FILTER_OPTIONS,
  MealFilterType,
} from "@/lib/constants";
import { formatCost } from "@/lib/costFormatting";
import { Meal } from "@/types/schema";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {} from "nativewind";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MealsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddMealModal, setShowAddMealModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [showEditMealModal, setShowEditMealModal] = useState(false);
  const [viewMode, setViewMode] = useState<"detailed" | "simple">("detailed");

  const [selectedFilter, setSelectedFilter] = useState<MealFilterType>("ALL");
  const colorScheme = useColorScheme();

  const { allMeals, createMeal, deleteMeal } = useMeals(
    searchTerm,
    selectedFilter
  );

  const handleEditMeal = (meal: Meal) => {
    setSelectedMeal(meal);
    setShowEditMealModal(true);
  };

  const handleDeleteMeal = (meal: Meal) => {
    deleteMeal(meal);
  };

  const filteredMeals = allMeals || [];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View className="flex-1 ">
          <View>
            <View className="p-4">
              {/* Header - Duolingo Style */}
              <View className="mb-4">
                <Text className="text-3xl font-black  mb-2">My Meals 🍽️</Text>
                <Text className="-muted text-lg font-semibold">
                  Manage your meal recipes
                </Text>
              </View>

              {/* Search Bar */}
              <View className="mb-4">
                <SearchInput
                  placeholder="Search meals..."
                  onSearchChange={setSearchTerm}
                  icon="🔍"
                />
              </View>

              {/* Filter Buttons - Duolingo Style */}
              <View className="mb-4 -mx-4 px-4">
                <View className="relative">
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 16 }}
                  >
                    <View className="flex-row gap-3">
                      {MEAL_FILTER_OPTIONS.map((filter) => (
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
                      colorScheme === "dark"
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
                      colorScheme === "dark"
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
          {/* Meals List - Duolingo Style */}

          <View className="flex-1 relative">
            <ScrollView
              className="flex-1 "
              contentContainerStyle={{ paddingBottom: 70 }}
              showsVerticalScrollIndicator={false}
            >
              <View className="p-4">
                <View>
                  {allMeals === undefined && (
                    <View className="bg-card rounded-3xl p-8 shadow-sm border-2 border-background">
                      <View className="items-center">
                        <ActivityIndicator size="large" color="#3b82f6" />
                        <Text className="text-gray-600 text-center mt-4 font-semibold">
                          Loading meals...
                        </Text>
                      </View>
                    </View>
                  )}
                  {allMeals &&
                    filteredMeals.length > 0 &&
                    filteredMeals.map((meal: Meal) => (
                      <View
                        key={meal._id}
                        className={`bg-card rounded-3xl  mb-4 shadow-sm relative border-gray-700 border-4 border-b-6 flex flex-row gap-4`}
                      >
                        <View className="flex justify-between flex-1">
                          <View className="flex-row justify-between items-start  p-4  pb-0">
                            <View className="flex-1">
                              <Text className="text-xl font-black">
                                {meal.name}
                              </Text>
                              <Text className="text-lg font-bold text-primary mt-1">
                                {formatCost(meal.cost || 0)}
                              </Text>
                            </View>
                          </View>
                          {viewMode === "detailed" && (
                            <View className="p-4">
                              <Text className="text-secondary-foreground  text-base font-semibold">
                                {meal.notes}dadjsakdjsakldjksadj asdhjsakd asd
                                asd jas dasd asd dajsd sad k
                              </Text>
                            </View>
                          )}
                          <View>
                            {viewMode === "detailed" && (
                              <View className="p-4 flex-row gap-4 ">
                                <View className=" gap-2 grid grid-cols-3 flex-1">
                                  <View className="border-red-500 border-2 px-3 py-2 flex flex-row justify-between rounded-2xl">
                                    <Text className="font-black text-sm text-white">
                                      Protein:
                                    </Text>
                                    <Text className="font-black text-sm text-white">
                                      {meal.protein.toFixed(1)}g
                                    </Text>
                                  </View>
                                  <View className="border-blue-500 border-2 px-3 py-2 flex flex-row justify-between rounded-2xl">
                                    <Text className="font-black text-sm text-white">
                                      Carbs:
                                    </Text>
                                    <Text className="font-black text-sm text-white">
                                      {meal.carbs.toFixed(1)}g
                                    </Text>
                                  </View>
                                  <View className="border-green-500 border-2 px-3 py-2 flex flex-row justify-between rounded-2xl">
                                    <Text className="font-black text-sm text-white">
                                      Fat:
                                    </Text>
                                    <Text className="font-black text-sm text-white">
                                      {meal.fat.toFixed(1)}g
                                    </Text>
                                  </View>
                                </View>
                                <View className="flex gap-2   justify-between ">
                                  <Button
                                    variant="secondary"
                                    // className={viewMode === "detailed" ? "flex-1" : ""}
                                    onPress={() => handleEditMeal(meal)}
                                  >
                                    <FontAwesome
                                      name="pencil"
                                      size={24}
                                      color="white"
                                    />
                                  </Button>
                                  <Button
                                    variant="destructive"
                                    // className={viewMode === "detailed" ? "flex-1" : ""}
                                    onPress={() => deleteMeal(meal)}
                                  >
                                    <FontAwesome
                                      name="trash"
                                      size={24}
                                      color="white"
                                    />
                                  </Button>
                                </View>
                              </View>
                            )}

                            <View
                              className={`flex-row  items-center bg-background/50 rounded-3xl rounded-tl-none rounded-br-none overflow-hidden`}
                            >
                              <View>
                                <View
                                  className={`bg-background px-4 py-3 shadow-lg rounded-tr-3xl rounded-bl-3xl flex-row items-center gap-2 `}
                                >
                                  <View className=" h-4 w-4 rounded-full overflow-hidden">
                                    <View
                                      className={`flex-1 rounded-full bg-${getCategoryColor(meal.category)}`}
                                    />
                                  </View>
                                  <Text className="font-black text-lg text-white ">
                                    {meal.calories} Kcl
                                  </Text>
                                </View>
                              </View>
                              <View className=" px-3 py-2 rounded-2xl">
                                <Text className="font-black text-base text-center">
                                  {getCategoryLabel(meal.category)}
                                </Text>
                              </View>
                            </View>
                          </View>
                        </View>
                        {viewMode === "simple" && (
                          <View className="flex gap-2  p-4  ">
                            <Button
                              variant="secondary"
                              // className={viewMode === "detailed" ? "flex-1" : ""}
                              onPress={() => handleEditMeal(meal)}
                            >
                              <FontAwesome
                                name="pencil"
                                size={24}
                                color="white"
                              />
                            </Button>
                            <Button
                              variant="destructive"
                              // className={viewMode === "detailed" ? "flex-1" : ""}
                              onPress={() => deleteMeal(meal)}
                            >
                              <FontAwesome
                                name="trash"
                                size={24}
                                color="white"
                              />
                            </Button>
                          </View>
                        )}
                      </View>
                    ))}

                  {filteredMeals.length === 0 && allMeals && (
                    <View className="bg-card rounded-3xl p-8 shadow-sm border-2 border-background">
                      <View className="items-center">
                        <Text className="text-6xl mb-4">🍽️</Text>
                        <Text className="text-secondary-foreground text-center mt-4 mb-2 font-semibold text-lg">
                          No meals found
                        </Text>
                        <Text className="text-muted-foreground text-center text-sm">
                          Try selecting a different category or add some meals
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </ScrollView>

            <LinearGradient
              colors={
                colorScheme === "dark"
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
                colorScheme === "dark"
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

          {/* Empty State (hidden when there are meals) */}
          {/* 
            <View className="bg-white rounded-lg p-8 shadow-sm">
              <View className="items-center">
                <Ionicons name="restaurant-outline" size={64} color="#d1d5db" />
                <Text className="text-gray-500 text-center mt-4 mb-2">
                  No meals added yet
                </Text>
                <Text className="text-gray-400 text-center text-sm">
                  Start by adding your first meal recipe
                </Text>
              </View>
            </View>
            */}
        </View>

        <MealFormModal
          visible={showAddMealModal}
          onClose={() => setShowAddMealModal(false)}
        />

        {/* Floating Action Button - Duolingo Style */}

        <Button
          variant="action"
          size="action"
          onPress={() => setShowAddMealModal(true)}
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MealsPage;
