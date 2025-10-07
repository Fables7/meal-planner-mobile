import { vars } from "nativewind";

export const themes = {
  light: vars({
    // Primary colors with all shades
    "--color-primary-50": "#fef2f2",
    "--color-primary-100": "#fee2e2",
    "--color-primary-200": "#fecaca",
    "--color-primary-300": "#fca5a5",
    "--color-primary-400": "#f87171",
    "--color-primary-500": "#FF6B6B",
    "--color-primary-600": "#dc2626",
    "--color-primary-700": "#b91c1c",
    "--color-primary-800": "#991b1b",
    "--color-primary-900": "#7f1d1d",
    "--color-primary": "#FF6B6B", // DEFAULT

    // Secondary colors with all shades
    "--color-secondary-50": "#fff7ed",
    "--color-secondary-100": "#ffedd5",
    "--color-secondary-200": "#fed7aa",
    "--color-secondary-300": "#fdba74",
    "--color-secondary-400": "#fb923c",
    "--color-secondary-500": "#FFB56B",
    "--color-secondary-600": "#ea580c",
    "--color-secondary-700": "#c2410c",
    "--color-secondary-800": "#9a3412",
    "--color-secondary-900": "#7c2d12",
    "--color-secondary": "#FFB56B", // DEFAULT

    // Legacy secondary colors (keeping for backward compatibility)
    "--color-secondary-red": "#FF4B4B",
    "--color-secondary-yellow": "#FFC800",
    "--color-secondary-blue": "#1CB0F6",

    // Card colors
    "--color-card": "#ffffff",

    // Background colors
    "--color-background": "#FAFAFA",
    "--color-background-light": "#F7F9FB",

    // Accent colors
    "--color-accent-gray": "#AAAAAA",
    "--color-accent-light": "#F2F2F2",

    // Text colors
    "--color-text": "#000000",
    "--color-text-muted": "#666666",
  }),
  dark: vars({
    // Primary colors with all shades
    "--color-primary-50": "#fef2f2",
    "--color-primary-100": "#fee2e2",
    "--color-primary-200": "#fecaca",
    "--color-primary-300": "#fca5a5",
    "--color-primary-400": "#f87171",
    "--color-primary-500": "#FF6B6B",
    "--color-primary-600": "#dc2626",
    "--color-primary-700": "#b91c1c",
    "--color-primary-800": "#991b1b",
    "--color-primary-900": "#7f1d1d",
    "--color-primary": "#FF6B6B", // DEFAULT

    // Secondary colors with all shades
    "--color-secondary-50": "#fff7ed",
    "--color-secondary-100": "#ffedd5",
    "--color-secondary-200": "#fed7aa",
    "--color-secondary-300": "#fdba74",
    "--color-secondary-400": "#fb923c",
    "--color-secondary-500": "#FFB56B",
    "--color-secondary-600": "#ea580c",
    "--color-secondary-700": "#c2410c",
    "--color-secondary-800": "#9a3412",
    "--color-secondary-900": "#7c2d12",
    "--color-secondary": "#FFB56B", // DEFAULT

    // Legacy secondary colors (keeping for backward compatibility)
    "--color-secondary-red": "#FF6B6B",
    "--color-secondary-yellow": "#FFD700",
    "--color-secondary-blue": "#4FC3F7",

    // Card colors
    "--color-card": "#0d1b2a",

    // Background colors
    "--color-background": "#1b263b",
    "--color-background-light": "#1A1A1A",

    // Accent colors
    "--color-accent-gray": "#9CA3AF",
    "--color-accent-light": "#4B5563",

    // Text colors
    "--color-text": "#ffffff",
    "--color-text-muted": "#D1D5DB",
  }),
};
