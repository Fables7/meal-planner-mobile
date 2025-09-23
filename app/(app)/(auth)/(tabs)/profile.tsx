import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MacrosForm from "../../../../components/MacrosForm";
import { api } from "../../../../convex/_generated/api";
import { useMacrosForm } from "../../../../hooks/useMacrosForm";

const ProfilePage = () => {
  const { signOut } = useAuth();
  const [showMacrosForm, setShowMacrosForm] = useState(false);
  const macrosData = useQuery(api.userSettings.getMacros);
  const { resetForm } = useMacrosForm();
  const { theme, toggleTheme } = useTheme();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <View className="p-4">
          {/* Profile Header with Gamification - Duolingo Style */}
          <View className="bg-primary rounded-3xl p-6 mb-6 shadow-sm">
            <View className="items-center mb-4">
              <View className="w-24 h-24 bg-white rounded-3xl items-center justify-center mb-3 shadow-lg">
                <Text className="text-4xl">👤</Text>
              </View>
              <Text className="text-white text-2xl font-black">John Doe</Text>
              <Text className="text-green-100 text-lg font-bold">
                Level 5 • Meal Master 🏆
              </Text>
            </View>

            {/* Stats Row - Duolingo Style */}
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

          {/* Macro Settings Section - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-2xl font-black text-text mb-4">
              Nutrition Goals 🎯
            </Text>
            <View className="bg-white rounded-3xl shadow-sm border-2 border-accent-light">
              <TouchableOpacity
                className="p-4 border-b border-gray-100 flex-row items-center justify-between"
                onPress={() => setShowMacrosForm(true)}
              >
                <View className="flex-row items-center">
                  <Ionicons name="fitness-outline" size={24} color="#10b981" />
                  <View className="ml-3 flex-1">
                    <Text className="text-gray-900 font-medium">
                      Macro Settings
                    </Text>
                    <Text className="text-gray-500 text-sm">
                      {macrosData ? Math.round(macrosData.calorieGoal) : 1500}{" "}
                      cal • {macrosData?.proteinPercent || 30}%P •{" "}
                      {macrosData?.carbPercent || 40}%C •{" "}
                      {macrosData?.fatPercent || 30}
                      %F
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </TouchableOpacity>

              <TouchableOpacity className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="scale-outline" size={24} color="#10b981" />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">
                      Weight Goals
                    </Text>
                    <Text className="text-gray-500 text-sm">
                      Track your weight progress
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Avatar Customization - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-2xl font-black text-text mb-4">
              Avatar & Rewards 🎨
            </Text>
            <View className="bg-white rounded-3xl shadow-sm border-2 border-accent-light">
              <TouchableOpacity className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons
                    name="person-circle-outline"
                    size={24}
                    color="#10b981"
                  />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">
                      Customize Avatar
                    </Text>
                    <Text className="text-gray-500 text-sm">
                      Unlock outfits and cosmetics
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </TouchableOpacity>

              <TouchableOpacity className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="trophy-outline" size={24} color="#10b981" />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">
                      Achievements
                    </Text>
                    <Text className="text-gray-500 text-sm">
                      View your progress and badges
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          {/* App Preferences - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-2xl font-black text-text mb-4">
              App Preferences ⚙️
            </Text>
            <View className="bg-white rounded-3xl shadow-sm border-2 border-accent-light">
              <View className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons
                    name="notifications-outline"
                    size={24}
                    color="#10b981"
                  />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">
                      Meal Reminders
                    </Text>
                    <Text className="text-gray-500 text-sm">
                      Get notified about meal times
                    </Text>
                  </View>
                </View>
                <Switch
                  value={true}
                  trackColor={{ false: "#d1d5db", true: "#10b981" }}
                />
              </View>

              <View className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="moon-outline" size={24} color="#10b981" />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">Dark Mode</Text>
                    <Text className="text-gray-500 text-sm">
                      Switch to dark theme
                    </Text>
                  </View>
                </View>
                <Switch
                  onValueChange={toggleTheme}
                  value={theme === "dark" ? true : false}
                  trackColor={{ false: "#d1d5db", true: "#10b981" }}
                />
              </View>
            </View>
          </View>

          {/* Account Section - Duolingo Style */}
          <View className="mb-6">
            <Text className="text-2xl font-black text-text mb-4">
              Account 👤
            </Text>
            <View className="bg-white rounded-3xl shadow-sm border-2 border-accent-light">
              <TouchableOpacity className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="person-outline" size={24} color="#10b981" />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">Profile</Text>
                    <Text className="text-gray-500 text-sm">
                      Manage your account details
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </TouchableOpacity>

              <TouchableOpacity className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Ionicons name="download-outline" size={24} color="#10b981" />
                  <View className="ml-3">
                    <Text className="text-gray-900 font-medium">
                      Export Data
                    </Text>
                    <Text className="text-gray-500 text-sm">
                      Download your meal plans
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Out Button - Duolingo Style */}
          <Button onPress={() => signOut()}>
            <Text className="text-white text-2xl mr-3">🚪</Text>
            <Text className="text-white font-black text-xl">Sign Out</Text>
          </Button>
        </View>
      </ScrollView>

      {/* Macros Form Modal */}
      <Modal
        visible={showMacrosForm}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowMacrosForm(false)}
      >
        <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
          <View className="flex-1">
            {/* Modal Header */}
            <View className="bg-white px-6 py-4 border-b border-gray-200">
              <View className="flex-row justify-between items-center">
                <TouchableOpacity onPress={() => setShowMacrosForm(false)}>
                  <Text className="text-lg font-semibold text-gray-600">
                    Cancel
                  </Text>
                </TouchableOpacity>
                <Text className="text-xl font-black text-gray-800">
                  Macro Settings
                </Text>
                <View style={{ width: 60 }} />
              </View>
            </View>

            {/* Macros Form */}
            <View className="flex-1 p-4">
              <MacrosForm
                onSave={() => setShowMacrosForm(false)}
                onCancel={() => {
                  resetForm();
                  setShowMacrosForm(false);
                }}
              />
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

export default ProfilePage;
