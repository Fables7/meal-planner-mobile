/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./utils/**/*.{js,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        // Design System Color Palette with all primary shades
        primary: {
          50: "var(--color-primary-50)",
          100: "var(--color-primary-100)",
          200: "var(--color-primary-200)",
          300: "var(--color-primary-300)",
          400: "var(--color-primary-400)",
          500: "var(--color-primary-500)",
          600: "var(--color-primary-600)",
          700: "var(--color-primary-700)",
          800: "var(--color-primary-800)",
          900: "var(--color-primary-900)",
          DEFAULT: "var(--color-primary)",
        },
        card: {
          DEFAULT: "var(--color-card)",
        },
        secondary: {
          red: "var(--color-secondary-red)",
          yellow: "var(--color-secondary-yellow)",
          blue: "var(--color-secondary-blue)",
        },
        background: {
          DEFAULT: "var(--color-background)",
          light: "var(--color-background-light)",
        },
        accent: {
          gray: "var(--color-accent-gray)",
          light: "var(--color-accent-light)",
        },
        text: {
          DEFAULT: "var(--color-text)",
          muted: "var(--color-text-muted)",
        },
        // Legacy colors for compatibility
        dark: '#131417',
      },
      fontFamily: {
        Poppins_400Regular: "Poppins_400Regular",
        Poppins_500Medium: "Poppins_500Medium",
        Poppins_600SemiBold: "Poppins_600SemiBold",
        Poppins_700Bold: "Poppins_700Bold",
      },
    },
  },
  plugins: [],
}