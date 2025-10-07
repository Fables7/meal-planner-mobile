import React from "react";
import { TouchableOpacity, View } from "react-native";
import { UNIT_OPTIONS } from "../../lib/formConstants";
import { Text } from "../ui/text";

interface UnitDropdownProps {
  value: string;
  onSelect: (value: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  type: "purchase" | "nutrition";
  placeholder?: string;
}

export const UnitDropdown: React.FC<UnitDropdownProps> = ({
  value,
  onSelect,
  isOpen,
  onToggle,
  type,
  placeholder = "Select unit",
}) => {
  const units = UNIT_OPTIONS[type];
  const selectedUnit = units.find((unit) => unit.value === value);

  return (
    <View className="relative">
      <TouchableOpacity
        onPress={onToggle}
        className="bg-background border-2 border-border rounded-2xl px-4 py-3 flex-row justify-between items-center"
      >
        <Text className="text-lg font-semibold text-foreground">
          {selectedUnit ? selectedUnit.label : placeholder}
        </Text>
        <Text className="text-lg text-foreground">{isOpen ? "▲" : "▼"}</Text>
      </TouchableOpacity>

      {isOpen && (
        <View className="absolute top-full left-0 right-0 z-50 bg-background border-2 border-border rounded-2xl mt-1 max-h-48">
          {units.map((unit) => (
            <TouchableOpacity
              key={unit.value}
              onPress={() => {
                onSelect(unit.value);
                onToggle();
              }}
              className={`px-4 py-3 ${
                value === unit.value ? "bg-primary/10" : ""
              }`}
            >
              <Text
                className={`text-lg font-semibold ${
                  value === unit.value ? "text-primary" : "text-foreground"
                }`}
              >
                {unit.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};
