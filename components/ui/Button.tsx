import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as Haptics from "expo-haptics";
import { Platform, Pressable } from "react-native";
// "flex-row items-center justify-center rounded-xl font-medium",

// "bg-primary-500 border-primary-900 border-[1px] border-b-8 text-white active:border-b-2",

const buttonVariants = cva(
  cn(
    "group shrink-0 flex-row items-center justify-center gap-2 rounded-xl font-medium shadow-none ",
    Platform.select({
      web: "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap outline-none transition-all focus-visible:ring-[3px] disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    })
  ),
  {
    variants: {
      variant: {
        default: cn(
          "bg-background border-gray-700 border-[2px] border-b-8 active:border-b-2 active:bg-background shadow-sm shadow-black/5",
          Platform.select({ web: "hover:bg-primary/90" })
        ),
        primary: cn(
          "bg-primary border-primary-900 border-[1px] border-b-8 active:border-b-2 active:bg-primary-400 shadow-sm shadow-black/5",
          Platform.select({ web: "hover:bg-primary/90" })
        ),
        destructive: cn(
          "bg-rose-700 border-rose-900 border-[1px] border-b-8 active:border-b-2 active:bg-primary-400 shadow-sm shadow-black/5",
          Platform.select({
            web: "hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
          })
        ),
        outline: cn(
          "border-border bg-background active:bg-accent dark:bg-input/30 dark:border-input dark:active:bg-input/50 border shadow-sm shadow-black/5",
          Platform.select({
            web: "hover:bg-accent dark:hover:bg-input/50",
          })
        ),
        secondary: cn(
          "bg-secondary-600 border-primary-700/60 border-[1px] border-b-8 active:border-b-2 active:bg-secondary-400 shadow-sm shadow-black/5",
          Platform.select({ web: "hover:bg-secondary/80" })
        ),
        ghost: cn(
          "active:bg-accent dark:active:bg-accent/50",
          Platform.select({ web: "hover:bg-accent dark:hover:bg-accent/50" })
        ),
        action: cn(
          "absolute bottom-6 right-6 bg-primary w-16 h-16 rounded-3xl items-center justify-center shadow-sm border-2 border-b-8 active:border-b-2 active:bg-primary-400 border-primary-800"
        ),
        actionSecondary: cn(
          "absolute bottom-6 right-6 bg-secondary-600 w-16 h-36 rounded-3xl items-center justify-center shadow-sm border-2 border-b-8 active:border-b-2 active:bg-secondary-400 border-primary-600/80"
        ),
        link: "",
      },
      size: {
        default: cn(
          "h-14 px-4 py-2 sm:h-9",
          Platform.select({ web: "has-[>svg]:px-3" })
        ),
        sm: cn(
          "h-9 gap-1.5 rounded-md px-3 sm:h-8",
          Platform.select({ web: "has-[>svg]:px-2.5" })
        ),
        lg: cn(
          "h-11 rounded-md px-6 sm:h-10",
          Platform.select({ web: "has-[>svg]:px-4" })
        ),
        icon: "h-10 w-10 sm:h-9 sm:w-9",
        action: "h-16",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const buttonTextVariants = cva(
  cn(
    "text-foreground text-sm font-medium",
    Platform.select({ web: "pointer-events-none transition-colors" })
  ),
  {
    variants: {
      variant: {
        default: "font-black text-lg",
        primary: "font-black text-lg text-white",
        destructive: "text-white",
        outline: cn(
          "group-active:text-accent-foreground",
          Platform.select({ web: "group-hover:text-accent-foreground" })
        ),
        secondary: "font-black text-lg",
        ghost: "group-active:text-accent-foreground",
        action: "font-black text-3xl",
        actionSecondary: "font-black text-3xl text-red-500",
        link: cn(
          "text-primary group-active:underline",
          Platform.select({
            web: "underline-offset-4 hover:underline group-hover:underline",
          })
        ),
      },
      size: {
        default: "",
        sm: "",
        lg: "",
        icon: "",
        action: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type ButtonProps = React.ComponentProps<typeof Pressable> &
  React.RefAttributes<typeof Pressable> &
  VariantProps<typeof buttonVariants> & {
    hapticFeedback?: boolean | Haptics.ImpactFeedbackStyle;
  };

function Button({
  className,
  variant,
  size,
  hapticFeedback = true,
  onPressIn,
  ...props
}: ButtonProps) {
  const handlePressIn = (event: any) => {
    // Trigger haptic feedback on press
    if (hapticFeedback && !props.disabled) {
      if (typeof hapticFeedback === "boolean") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        Haptics.impactAsync(hapticFeedback);
      }
    }

    // Call original onPressIn if provided
    onPressIn?.(event);
  };

  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
      <Pressable
        className={cn(
          props.disabled && "opacity-50",
          buttonVariants({ variant, size }),
          className
        )}
        role="button"
        onPressIn={handlePressIn}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
