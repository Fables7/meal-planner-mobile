import AsyncStorage from "@react-native-async-storage/async-storage";

const THEME_STORAGE_KEY = "@meal_planner_theme";

export type ThemeMode = "light" | "dark";

export const getStoredTheme = async (): Promise<ThemeMode | null> => {
  try {
    const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return null;
  } catch (error) {
    console.error("Error loading theme from storage:", error);
    return null;
  }
};

export const setStoredTheme = async (theme: ThemeMode): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error("Error saving theme to storage:", error);
    throw error;
  }
};

export const clearStoredTheme = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing theme from storage:", error);
    throw error;
  }
};
