import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Input } from "./Input";
import { Text } from "./text";

interface SearchInputProps {
  placeholder?: string;
  onSearchChange: (searchTerm: string) => void;
  debounceMs?: number;
  className?: string;
  containerClassName?: string;
  showIcon?: boolean;
  icon?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  onSearchChange,
  debounceMs = 300,
  className,
  containerClassName,
  showIcon = true,
  icon = "🔍",
}) => {
  const [inputValue, setInputValue] = useState("");

  // Debounce the input value and call onSearchChange
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(inputValue);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [inputValue, debounceMs, onSearchChange]);

  return (
    <View
      className={`bg-card rounded-3xl flex-row items-center px-5 py-2 shadow-sm ${containerClassName}`}
    >
      {showIcon && <Text className="text-2xl mr-3">{icon}</Text>}
      <View className="flex-1">
        <Input
          containerClassName="m-0"
          className={`text-lg font-semibold bg-card ${className}`}
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          value={inputValue}
          onChangeText={setInputValue}
        />
      </View>
    </View>
  );
};
