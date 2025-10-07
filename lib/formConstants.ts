export const PURCHASE_UNITS = [
  { value: "g", label: "g (grams)" },
  { value: "kg", label: "kg (kilograms)" },
  { value: "ml", label: "ml (milliliters)" },
  { value: "L", label: "L (liters)" },
  { value: "pcs", label: "pcs (pieces)" },
  { value: "tbsp", label: "tbsp (tablespoons)" },
  { value: "tsp", label: "tsp (teaspoons)" },
  { value: "oz", label: "oz (ounces)" },
  { value: "lb", label: "lb (pounds)" },
  { value: "pt", label: "pt (pints)" },
] as const;

export const NUTRITION_UNITS = [
  { value: "g", label: "g (grams)" },
  { value: "kg", label: "kg (kilograms)" },
  { value: "ml", label: "ml (milliliters)" },
  { value: "L", label: "L (liters)" },
  { value: "pcs", label: "pcs (pieces)" },
  { value: "tbsp", label: "tbsp (tablespoons)" },
  { value: "tsp", label: "tsp (teaspoons)" },
  { value: "oz", label: "oz (ounces)" },
  { value: "lb", label: "lb (pounds)" },
  { value: "pt", label: "pt (pints)" },
] as const;

export const UNIT_OPTIONS = {
  purchase: PURCHASE_UNITS,
  nutrition: NUTRITION_UNITS,
} as const;
