import React from "react";
import { Controller, FieldError } from "react-hook-form";
import { Text, View } from "react-native";
import { Input } from "../ui";

interface FormFieldProps {
  control: any;
  name: string;
  label: string;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address";
  multiline?: boolean;
  numberOfLines?: number;
  className?: string;
  inputClassName?: string;
  error?: FieldError;
  type?: "text" | "number";
}

export const FormField: React.FC<FormFieldProps> = ({
  control,
  name,
  label,
  placeholder,
  keyboardType = "default",
  multiline = false,
  numberOfLines = 1,
  className = "",
  inputClassName = "",
  error,
  type = "text",
}) => {
  return (
    <View className={`mb-4 ${className}`}>
      <Text className="text-lg font-semibold text-foreground mb-2">
        {label}
      </Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <View>
            <Input
              className={`text-lg ${inputClassName}`}
              placeholder={placeholder}
              value={type === "number" ? value?.toString() || "" : value}
              onChangeText={(text) => {
                if (type === "number") {
                  onChange(parseInt(text) || 0);
                } else {
                  onChange(text);
                }
              }}
              keyboardType={keyboardType}
              multiline={multiline}
              numberOfLines={numberOfLines}
            />
            {error && (
              <Text className="text-red-500 text-sm mt-1 font-semibold">
                {error.message}
              </Text>
            )}
          </View>
        )}
      />
    </View>
  );
};
