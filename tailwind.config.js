/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Design System Color Palette
        primary: {
          DEFAULT: '#FF6B6B', // Coral/Orange - Primary brand color
          foreground: '#FFFFFF', // White text on primary background
          50: '#FFF5F5',
          100: '#FFE5E5',
          200: '#FFCCCC',
          300: '#FF9999',
          400: '#FF6666',
          500: '#FF6B6B',
          600: '#E55A5A',
          700: '#CC4949',
          800: '#B23838',
          900: '#992727',
        },
        secondary: {
          red: '#FF4B4B',
          'red-foreground': '#FFFFFF',
          yellow: '#FFC800',
          'yellow-foreground': '#000000',
          blue: '#1CB0F6',
          'blue-foreground': '#FFFFFF',
        },
        background: {
          white: '#FFFFFF',
          light: '#F7F9FB',
        },
        accent: {
          gray: '#AAAAAA',
          'gray-foreground': '#FFFFFF',
          light: '#F2F2F2',
          'light-foreground': '#000000',
        },
        // Additional design system colors
        muted: {
          DEFAULT: '#F2F2F2',
          foreground: '#666666',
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