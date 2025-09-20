import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MealsPage = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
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
                  My Meals 🍽️
                </Text>
                <Text className="text-gray-600 text-lg font-semibold">
                  Manage your meal recipes
                </Text>
              </View>

              {/* Search Bar - Duolingo Style */}
              <View className="mb-6">
                <View className="bg-white rounded-3xl flex-row items-center px-5 py-4 shadow-sm border-2 border-accent-light">
                  <Text className="text-2xl mr-3">🔍</Text>
                  <TextInput
                    className="flex-1 text-gray-800 text-lg font-semibold"
                    placeholder="Search meals..."
                    placeholderTextColor="#9ca3af"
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
                    <TouchableOpacity className="bg-primary px-6 py-3 rounded-2xl shadow-sm">
                      <Text className="text-white font-black text-base">
                        All
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-secondary-yellow">
                      <Text className="font-black text-base text-accent-gray">
                        🌅 Breakfast
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-secondary-blue">
                      <Text className="font-black text-base text-accent-gray">
                        ☀️ Lunch
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-secondary-red">
                      <Text className="font-black text-base text-accent-gray">
                        🌙 Dinner
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-secondary-yellow">
                      <Text className="font-black text-base text-accent-gray">
                        🍿 Snacks
                      </Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>

              {/* Meals List - Duolingo Style */}
              <View>
                <Text className="text-2xl font-black text-gray-800 mb-4">
                  Your Meals 📚
                </Text>

                {/* Sample Meal Card - Duolingo Style */}
                <View className="bg-white rounded-3xl p-5 mb-4 shadow-sm border-2 border-accent-light">
                  <View className="flex-row justify-between items-start mb-3">
                    <Text className="text-xl font-black text-gray-800 flex-1">
                      Grilled Chicken Salad 🥗
                    </Text>
                    <TouchableOpacity className="bg-gray-100 p-2 rounded-2xl">
                      <Text className="text-gray-600 text-lg">⋯</Text>
                    </TouchableOpacity>
                  </View>
                  <Text className="text-gray-600 mb-4 text-base font-semibold">
                    Fresh mixed greens with grilled chicken breast
                  </Text>
                  <View className="flex-row justify-between items-center">
                    <View className="flex-row gap-3">
                      <View className="bg-secondary-red px-3 py-2 rounded-2xl">
                        <Text className="text-white font-black text-sm">
                          Cal: 350
                        </Text>
                      </View>
                      <View className="bg-secondary-blue px-3 py-2 rounded-2xl">
                        <Text className="text-white font-black text-sm">
                          Prep: 15min
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row gap-2">
                      <TouchableOpacity className="bg-secondary-blue px-4 py-2 rounded-2xl">
                        <Text className="text-white font-black text-sm">
                          ☀️ Lunch
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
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
            </View>
          </ScrollView>

          {/* Floating Action Button - Duolingo Style */}
          <TouchableOpacity className="absolute bottom-6 right-6 bg-primary w-16 h-16 rounded-3xl items-center justify-center shadow-lg border-4 border-white">
            <Text className="text-white text-3xl font-black">➕</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MealsPage;
