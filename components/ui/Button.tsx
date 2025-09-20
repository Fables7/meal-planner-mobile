import React from "react";
import {
  ActivityIndicator,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { cn } from "../../lib/utils";

// Button variants using our design system colors (like shadcn)
const buttonVariants = {
  variant: {
    default:
      "bg-white text-black border-slate-200 border-2 border-b-4 active:border-b-2",
    primary:
      "bg-sky-400 text-primary-foreground border-sky-500 border-1 border-sky-500 border-b-4 active:border-b-2",
  },
  size: {
    default: "px-6 py-4 rounded-2xl h-20 text-lg font-semibold",
    sm: "px-4 py-3 rounded-xl text-base font-medium",
    lg: "px-8 py-5 rounded-3xl h-24 text-xl font-bold",
    icon: "w-12 h-12 rounded-2xl text-2xl",
    rounded: "rounded-full px-6 py-4 text-lg font-semibold",
  },
} as const;

export interface ButtonProps extends TouchableOpacityProps {
  variant?: keyof typeof buttonVariants.variant;
  size?: keyof typeof buttonVariants.size;
  children: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export const Button = React.memo(function Button({
  variant = "default",
  size = "default",
  children,
  loading = false,
  disabled = false,
  className,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const buttonClasses = cn(
    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-colors disabled:opacity-50 uppercase tracking-wide",
    buttonVariants.variant[variant],
    buttonVariants.size[size],
    isDisabled && "opacity-50",
    className
  );

  return (
    <TouchableOpacity
      className={buttonClasses}
      style={style}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...props}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          //   color={
          //     variant === "outline" || variant === "ghost" || variant === "link"
          //       ? "#FF6B6B" // primary color
          //       : "#FFFFFF" // default white for all other variants
          //   }
          style={{ marginRight: 8 }}
        />
      )}
      {children}
    </TouchableOpacity>
  );
});

// Export button variants for external use
export { buttonVariants };
