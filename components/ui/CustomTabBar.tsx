import { useTheme } from "@/components/providers/ThemeProvider";
import { THEME } from "@/lib/theme";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Dimensions, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

const { width: screenWidth } = Dimensions.get("window");

interface TabItem {
  name: string;
  title: string;
  icon: string;
  iconType: "FontAwesome" | "Ionicons";
  iconSize?: number;
}

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  // Use colors from your theme file (which matches NativeWind config)
  const currentTheme = THEME[theme];

  const colors = {
    background: currentTheme.background,
    card: currentTheme.card,
    primary: currentTheme.primary,
    accentGray: currentTheme.mutedForeground,
    border: currentTheme.foreground,
  };

  const tabs: TabItem[] = [
    {
      name: "home",
      title: "Home",
      icon: "home",
      iconType: "FontAwesome",
      iconSize: 35,
    },
    {
      name: "planner",
      title: "Planner",
      icon: "calendar",
      iconType: "FontAwesome",
      iconSize: 30,
    },
    {
      name: "meals",
      title: "Meals",
      icon: "restaurant",
      iconType: "Ionicons",
      iconSize: 30,
    },
    {
      name: "ingredients",
      title: "Ingredients",
      icon: "shopping-basket",
      iconType: "FontAwesome",
      iconSize: 30,
    },
    {
      name: "profile",
      title: "Profile",
      icon: "user-circle-o",
      iconType: "FontAwesome",
      iconSize: 30,
    },
  ];

  const renderIcon = (tab: TabItem, isFocused: boolean) => {
    const color = isFocused ? colors.primary : colors.accentGray;
    const size = tab.iconSize || 30;

    if (tab.iconType === "FontAwesome") {
      return <FontAwesome name={tab.icon as any} size={size} color={color} />;
    } else {
      return <Ionicons name={tab.icon as any} size={size} color={color} />;
    }
  };

  return (
    <View
      className="bg-card"
      style={{
        height: 50 + insets.bottom,
      }}
    >
      {/* Curved Background with Smile Shape */}
      <Svg
        width={screenWidth}
        height={100 + insets.bottom}
        style={{ position: "absolute", top: -40 }}
        className="shadow-md"
      >
        <Path
          d={`M0,${100 + insets.bottom} L0,45 Q${screenWidth / 2},15 ${screenWidth},45 L${screenWidth},${100 + insets.bottom} Z`}
          fill={colors.card}
        />
        <Path
          d={`M0,45 Q${screenWidth / 2},15 ${screenWidth},45`}
          fill="none"
          stroke={"#374151"}
          strokeWidth={4}
        />
      </Svg>

      {/* Tab Items */}
      <View
        style={{
          flexDirection: "row",
          height: 70 + insets.bottom,
          paddingBottom: 5 + insets.bottom,
          paddingTop: 0,
          paddingHorizontal: 16,
          position: "relative",
          zIndex: 1,
        }}
      >
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const tab = tabs[index];

          const onPress = () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 4,
              }}
            >
              {renderIcon(tab, isFocused)}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default CustomTabBar;
