import { Text, TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { View, type ViewProps } from "react-native";

function Card({
  className,
  variant = "default",
  ...props
}: ViewProps &
  React.RefAttributes<View> & {
    variant?: "default" | "elevated" | "outlined" | "modal";
  }) {
  const variantStyles = {
    default: "bg-card border-border shadow-sm shadow-black/5",
    elevated: "bg-card border-border shadow-lg shadow-black/10",
    outlined: "bg-card border-2 border-border shadow-none",
    modal: "bg-card rounded-3xl p-6 shadow-sm border-2 border-background",
  };

  return (
    <TextClassContext.Provider value="text-card-foreground">
      <View
        className={cn(
          variant === "modal"
            ? variantStyles[variant]
            : "flex flex-col gap-6 rounded-xl border py-6",
          variant !== "modal" && variantStyles[variant],
          className
        )}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

function CardHeader({
  className,
  ...props
}: ViewProps & React.RefAttributes<View>) {
  return (
    <View className={cn("flex flex-col gap-1.5 px-6", className)} {...props} />
  );
}

function CardTitle({
  className,
  ...props
}: React.ComponentProps<typeof Text> & React.RefAttributes<Text>) {
  return (
    <Text
      role="heading"
      aria-level={3}
      className={cn("font-semibold leading-none", className)}
      {...props}
    />
  );
}

function CardDescription({
  className,
  ...props
}: React.ComponentProps<typeof Text> & React.RefAttributes<Text>) {
  return (
    <Text
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function CardContent({
  className,
  ...props
}: ViewProps & React.RefAttributes<View>) {
  return <View className={cn("px-6", className)} {...props} />;
}

function CardFooter({
  className,
  ...props
}: ViewProps & React.RefAttributes<View>) {
  return (
    <View
      className={cn("flex flex-row items-center px-6", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
