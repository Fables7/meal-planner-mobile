import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { cn } from "../../lib/utils";

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  variant?: "default" | "filled" | "outlined";
  size?: "sm" | "default" | "lg";
  className?: string;
  containerClassName?: string;
}

const inputVariants = {
  variant: {
    default: "bg-background rounded-xl",
    filled: "bg-accent-light border-0 rounded-xl",
    outlined: "bg-transparent border-2 border-primary rounded-xl",
  },
  size: {
    sm: "px-3 py-2 text-sm",
    default: "px-4 py-3 text-base",
    lg: "px-5 py-4 text-lg",
  },
} as const;

export function Input({
  label,
  error,
  variant = "default",
  size = "default",
  className,
  containerClassName,
  style,
  ...props
}: InputProps) {
  const inputClasses = cn(
    "text-foreground font-medium",
    inputVariants.variant[variant],
    inputVariants.size[size],
    error && "border-secondary-red",
    className
  );

  return (
    <View className={cn("mb-4", containerClassName)}>
      {label && (
        <Text className="text-foreground font-semibold text-base mb-2">
          {label}
        </Text>
      )}
      <TextInput
        className={inputClasses}
        style={[
          {
            textAlignVertical: "center",
            includeFontPadding: false,
            lineHeight: undefined,
          },
          style,
        ]}
        placeholderTextColor="#AAAAAA"
        {...props}
      />
      {error && (
        <Text className="text-secondary-red text-sm mt-1 font-medium">
          {error}
        </Text>
      )}
    </View>
  );
}
