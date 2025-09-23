// components/ui/button.tsx
import { cn } from "@/lib/utils"; // simple utility: (...classes) => classes.filter(Boolean).join(" ")
import { cva, type VariantProps } from "class-variance-authority";
import { ActivityIndicator, Pressable, Text } from "react-native";

const buttonVariants = cva(
  "flex-row items-center justify-center rounded-xl font-medium",
  {
    variants: {
      variant: {
        default:
          "bg-primary border-primary-700 border-2 border-b-8 text-white active:border-b-2",
        destructive: "bg-red-600 text-white",
        outline: "border border-gray-300 bg-transparent text-black",
        ghost: "bg-transparent text-black",
        link: "bg-transparent text-blue-600 underline",
      },
      size: {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-3 text-base",
        lg: "px-5 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ComponentProps<typeof Pressable>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  children: React.ReactNode;
}

export function Button({
  children,
  variant,
  size,
  isLoading,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      disabled={disabled || isLoading}
      className={cn(buttonVariants({ variant, size }), className)}
      style={({ pressed }) => {
        const baseOpacity = disabled || isLoading ? 0.6 : 1;
        const pressOpacity =
          pressed && !disabled && !isLoading ? 0.7 : baseOpacity;
        return { opacity: pressOpacity };
      }}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text
          className={cn(
            "font-semibold",
            variant === "outline" || variant === "ghost"
              ? "text-black"
              : variant === "link"
                ? "text-blue-600"
                : "text-white"
          )}
        >
          {children}
        </Text>
      )}
    </Pressable>
  );
}
