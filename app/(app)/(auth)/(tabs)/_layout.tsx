import { useTheme } from "@/components/providers/ThemeProvider";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

const Layout = () => {
  const { theme } = useTheme();

  // Define colors based on theme
  const colors = {
    background: theme === "dark" ? "#0d1b2a" : "#FAFAFA",
    primary: "#FF6B6B",
    accentGray: theme === "dark" ? "#9CA3AF" : "#AAAAAA",
  };

  return (
    <>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.accentGray,
          tabBarLabel: "",
          tabBarIconStyle: {
            height: 35,
            width: 35,
          },

          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.accentGray,
            borderTopWidth: 1,
            paddingBottom: 20, // Increased for iPhone safe area
            paddingTop: 8,
            height: 85, // Increased height to accommodate padding
            paddingHorizontal: 16, // Add horizontal padding
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: -2,
            },

            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 8,
            // Fix black corners by using overflow hidden
            overflow: "hidden",
          },
          tabBarItemStyle: {
            paddingVertical: 4, // Add vertical padding to each tab item
          },
          headerShown: false, // Hide headers for all tabs
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="home" size={35} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="planner"
          options={{
            title: "Planner",
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="calendar" size={30} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="meals"
          options={{
            title: "Meals",
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="restaurant" size={30} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="ingredients"
          options={{
            title: "Ingredients",
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="shopping-basket" size={30} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="user-circle-o" size={30} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
};

export default Layout;
