import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes
 * Similar to shadcn's cn function but for React Native with NativeWind
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
