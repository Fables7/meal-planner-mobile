import CustomTabBar from "@/components/ui/CustomTabBar";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

const Layout = () => {
  return (
    <>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
          }}
        />
        <Tabs.Screen
          name="planner"
          options={{
            title: "Planner",
          }}
        />
        <Tabs.Screen
          name="meals"
          options={{
            title: "Meals",
          }}
        />
        <Tabs.Screen
          name="ingredients"
          options={{
            title: "Ingredients",
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
          }}
        />
      </Tabs>
    </>
  );
};

export default Layout;
