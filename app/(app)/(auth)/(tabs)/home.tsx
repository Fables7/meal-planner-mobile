import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../../../../components/ui/Button";

const HomePage = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <View className="p-4">
          {/* Design System Header */}
          <View className="bg-primary rounded-3xl p-6 mb-6 shadow-sm">
            <View className="flex-row justify-between items-center mb-4">
              <View>
                <Text className="text-white text-2xl font-bold">¡Hola! 👋</Text>
                <Text className="text-green-100 text-base">
                  Ready to plan your meals?
                </Text>
              </View>
              <TouchableOpacity className="bg-white/25 p-3 rounded-2xl">
                <Ionicons name="trophy" size={28} color="white" />
              </TouchableOpacity>
            </View>

            {/* Design System Stats */}
            <View className="flex-row justify-between gap-2">
              <View className="items-center bg-white rounded-2xl p-4 flex-1 shadow-sm">
                <Text className="text-3xl font-black text-primary">1,250</Text>
                <Text className="text-sm font-semibold text-accent-gray">
                  XP
                </Text>
              </View>
              <View className="items-center bg-white rounded-2xl p-4 flex-1 shadow-sm">
                <Text className="text-3xl font-black text-secondary-yellow">
                  7
                </Text>
                <Text className="text-sm font-semibold text-accent-gray">
                  🔥 Streak
                </Text>
              </View>
              <View className="items-center bg-white rounded-2xl p-4 flex-1 shadow-sm">
                <Text className="text-3xl font-black text-secondary-blue">
                  45
                </Text>
                <Text className="text-sm font-semibold text-accent-gray">
                  💎 Coins
                </Text>
              </View>
            </View>
          </View>

          {/* Today's Meals - Duolingo Style */}
          <View className="mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-black text-gray-800">
                Today&apos;s Meals 🍽️
              </Text>
              <TouchableOpacity className="bg-orange-400 px-4 py-2 rounded-2xl">
                <Text className="text-white font-bold text-sm">View All</Text>
              </TouchableOpacity>
            </View>

            <View className="bg-white rounded-3xl p-5 shadow-sm border-2 border-green-100">
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center">
                  <View className="bg-yellow-400 w-3 h-3 rounded-full mr-2"></View>
                  <Text className="text-gray-600 font-bold">Breakfast</Text>
                </View>
                <Text className="text-sm text-gray-500 font-semibold">
                  8:00 AM
                </Text>
              </View>
              <Text className="text-gray-800 font-black text-lg mb-3">
                Oatmeal with Berries 🥣
              </Text>
              <View className="flex-row gap-3">
                <View className="bg-red-100 px-3 py-1 rounded-full">
                  <Text className="text-red-600 font-bold text-sm">
                    Cal: 320
                  </Text>
                </View>
                <View className="bg-blue-100 px-3 py-1 rounded-full">
                  <Text className="text-blue-600 font-bold text-sm">
                    P: 12g
                  </Text>
                </View>
                <View className="bg-green-100 px-3 py-1 rounded-full">
                  <Text className="text-green-600 font-bold text-sm">
                    C: 45g
                  </Text>
                </View>
                <View className="bg-purple-100 px-3 py-1 rounded-full">
                  <Text className="text-purple-600 font-bold text-sm">
                    F: 8g
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Quick Actions - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-xl font-black text-gray-800 mb-4">
              Quick Actions ⚡
            </Text>
            <View className="flex-row gap-4">
              <Button className="flex-1 ">
                <Text className=" text-2xl mr-2">➕</Text>
                <Text className="font-black">Add Meal</Text>
              </Button>
              <Button variant="primary" className="flex-1">
                <Text className=" text-2xl mr-2">📅</Text>
                <Text className=" font-black text-base">Plan Week</Text>
              </Button>
            </View>
          </View>

          {/* Recent Activity - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-xl font-black text-gray-800 mb-4">
              Recent Activity 🎯
            </Text>
            <View className="bg-white rounded-3xl p-5 shadow-sm border-2 border-blue-100">
              <View className="flex-row items-center mb-4">
                <View className="bg-green-500 p-3 rounded-2xl mr-4">
                  <Text className="text-white text-xl">✅</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-gray-800 font-black text-base">
                    Meal logged successfully! 🎉
                  </Text>
                  <Text className="text-gray-500 text-sm font-semibold">
                    2 hours ago
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center mb-4">
                <View className="bg-orange-500 p-3 rounded-2xl mr-4">
                  <Text className="text-white text-xl">🏆</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-gray-800 font-black text-base">
                    7-day streak achieved! 🔥
                  </Text>
                  <Text className="text-gray-500 text-sm font-semibold">
                    Yesterday
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center">
                <View className="bg-purple-500 p-3 rounded-2xl mr-4">
                  <Text className="text-white text-xl">⭐</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-gray-800 font-black text-base">
                    New recipe unlocked! 🍳
                  </Text>
                  <Text className="text-gray-500 text-sm font-semibold">
                    3 days ago
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Rewards Section - Duolingo Style */}
          <View>
            <Text className="text-xl font-black text-gray-800 mb-4">
              Rewards 🎁
            </Text>
            <TouchableOpacity className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-6 flex-row items-center justify-between shadow-sm">
              <View className="flex-row items-center">
                <Text className="text-white text-4xl mr-4">🎁</Text>
                <View>
                  <Text className="text-white font-black text-xl">
                    Daily Chest
                  </Text>
                  <Text className="text-yellow-100 text-base font-bold">
                    Tap to open and earn coins! 💰
                  </Text>
                </View>
              </View>
              <Text className="text-white text-2xl">➡️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomePage;
