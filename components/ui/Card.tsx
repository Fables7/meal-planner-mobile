import React from "react";
import { View, ViewProps } from "react-native";
import { cn } from "../../lib/utils";

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: "default" | "elevated" | "outlined";
  className?: string;
}

const cardVariants = {
  variant: {
    default: "bg-white rounded-2xl shadow-sm",
    elevated: "bg-white rounded-2xl shadow-lg",
    outlined: "bg-white rounded-2xl border-2 border-accent-light",
  },
} as const;

export function Card({
  children,
  variant = "default",
  className,
  style,
  ...props
}: CardProps) {
  const cardClasses = cn("p-4", cardVariants.variant[variant], className);

  return (
    <View className={cardClasses} style={style} {...props}>
      {children}
    </View>
  );
}

export function CardHeader({ children, className, ...props }: ViewProps) {
  return (
    <View className={cn("mb-4", className)} {...props}>
      {children}
    </View>
  );
}

export function CardContent({ children, className, ...props }: ViewProps) {
  return (
    <View className={cn("", className)} {...props}>
      {children}
    </View>
  );
}

export function CardFooter({ children, className, ...props }: ViewProps) {
  return (
    <View className={cn("mt-4", className)} {...props}>
      {children}
    </View>
  );
}
