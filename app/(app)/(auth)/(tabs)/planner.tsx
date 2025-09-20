import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PlannerPage = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <View className="p-4">
          {/* Header - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-3xl font-black text-gray-800 mb-2">
              Meal Planner 📅
            </Text>
            <Text className="text-gray-600 text-lg font-semibold">
              Plan your meals for the week
            </Text>
          </View>

          {/* Week Navigation - Duolingo Style */}
          <View className="bg-white rounded-3xl p-6 shadow-sm mb-6 border-2 border-accent-light">
            <View className="flex-row justify-between items-center mb-6">
              <TouchableOpacity className="bg-gray-100 p-3 rounded-2xl">
                <Text className="text-gray-600 text-xl">⬅️</Text>
              </TouchableOpacity>
              <Text className="text-xl font-black text-gray-800">
                Dec 16 - Dec 22, 2024
              </Text>
              <TouchableOpacity className="bg-gray-100 p-3 rounded-2xl">
                <Text className="text-gray-600 text-xl">➡️</Text>
              </TouchableOpacity>
            </View>

            {/* Calendar Grid - Duolingo Style */}
            <View className="flex-row justify-between">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                (day, index) => (
                  <View key={day} className="items-center flex-1">
                    <Text className="text-gray-600 text-sm font-bold mb-2">
                      {day}
                    </Text>
                    <View className="w-12 h-12 rounded-2xl bg-green-100 items-center justify-center shadow-sm">
                      <Text className="text-green-600 font-black text-lg">
                        {16 + index}
                      </Text>
                    </View>
                  </View>
                )
              )}
            </View>
          </View>

          {/* Generate Plan Button - Duolingo Style */}
          <TouchableOpacity className="bg-primary mb-6 py-5 rounded-3xl flex-row items-center justify-center shadow-sm">
            <Text className="text-white text-2xl mr-3">✨</Text>
            <Text className="text-white font-black text-xl">
              Generate Meal Plan
            </Text>
          </TouchableOpacity>

          {/* Today's Plan - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-2xl font-black text-gray-800 mb-4">
              Today&apos;s Plan 🎯
            </Text>
            <View className="bg-white rounded-3xl p-5 shadow-sm border-2 border-accent-light">
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center">
                  <View className="bg-yellow-400 w-3 h-3 rounded-full mr-2"></View>
                  <Text className="text-gray-600 font-bold">Breakfast</Text>
                </View>
                <TouchableOpacity className="bg-gray-100 p-2 rounded-2xl">
                  <Text className="text-gray-600 text-lg">🔄</Text>
                </TouchableOpacity>
              </View>
              <Text className="text-gray-800 font-black text-lg mb-3">
                Oatmeal with Berries 🥣
              </Text>
              <View className="flex-row gap-3">
                <View className="bg-red-100 px-3 py-2 rounded-2xl">
                  <Text className="text-red-600 font-black text-sm">
                    Cal: 320
                  </Text>
                </View>
                <View className="bg-blue-100 px-3 py-2 rounded-2xl">
                  <Text className="text-blue-600 font-black text-sm">
                    P: 12g
                  </Text>
                </View>
                <View className="bg-green-100 px-3 py-2 rounded-2xl">
                  <Text className="text-green-600 font-black text-sm">
                    C: 45g
                  </Text>
                </View>
                <View className="bg-purple-100 px-3 py-2 rounded-2xl">
                  <Text className="text-purple-600 font-black text-sm">
                    F: 8g
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Weekly Overview - Duolingo Style */}
          <View>
            <Text className="text-2xl font-black text-gray-800 mb-4">
              This Week 📊
            </Text>
            <View className="bg-white rounded-3xl p-5 shadow-sm border-2 border-accent-light">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-gray-600 font-bold">Meals Planned</Text>
                <Text className="text-green-600 font-black text-lg">12/21</Text>
              </View>
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-gray-600 font-bold">
                  Avg. Daily Calories
                </Text>
                <Text className="text-gray-800 font-black text-lg">1,850</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-gray-600 font-bold">Macro Balance</Text>
                <View className="flex-row items-center">
                  <View className="w-4 h-4 bg-green-500 rounded-full mr-2"></View>
                  <Text className="text-green-600 font-black text-lg">
                    Good
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PlannerPage;
