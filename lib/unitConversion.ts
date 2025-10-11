export type Unit =
  | "g"
  | "kg"
  | "ml"
  | "L"
  | "pcs"
  | "tbsp"
  | "tsp"
  | "oz"
  | "lb"
  | "pt";

// Conversion factors to base units (grams for weight, milliliters for volume)
const CONVERSION_FACTORS: Record<Unit, number> = {
  // Weight units (converted to grams)
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,

  // Volume units (converted to milliliters)
  ml: 1,
  L: 1000,
  tbsp: 14.7868,
  tsp: 4.92892,
  pt: 473.176,

  // Count units (no conversion needed)
  pcs: 1,
};

// Check if a unit is a weight unit
export function isWeightUnit(unit: Unit): boolean {
  return ["g", "kg", "oz", "lb"].includes(unit);
}

// Check if a unit is a volume unit
export function isVolumeUnit(unit: Unit): boolean {
  return ["ml", "L", "tbsp", "tsp", "pt"].includes(unit);
}

// Check if a unit is a count unit
export function isCountUnit(unit: Unit): boolean {
  return unit === "pcs";
}

// Convert a value from one unit to another
export function convertUnits(
  value: number,
  fromUnit: Unit,
  toUnit: Unit
): number {
  // If units are the same, no conversion needed
  if (fromUnit === toUnit) {
    return value;
  }

  // If both are count units, no conversion needed
  if (isCountUnit(fromUnit) && isCountUnit(toUnit)) {
    return value;
  }

  // If both are weight units, convert via grams
  if (isWeightUnit(fromUnit) && isWeightUnit(toUnit)) {
    const grams = value * CONVERSION_FACTORS[fromUnit];
    return grams / CONVERSION_FACTORS[toUnit];
  }

  // If both are volume units, convert via milliliters
  if (isVolumeUnit(fromUnit) && isVolumeUnit(toUnit)) {
    const milliliters = value * CONVERSION_FACTORS[fromUnit];
    return milliliters / CONVERSION_FACTORS[toUnit];
  }

  // Cannot convert between different types of units (weight vs volume vs count)
  throw new Error(
    `Unit '${fromUnit}' is not compatible with '${toUnit}'. Please use compatible units (weight: g, kg, oz, lb | volume: ml, L, tbsp, tsp, pt | count: pcs).`
  );
}

// Calculate cost per nutrition unit, handling unit conversions properly
export function calculateCostPerNutritionUnit(
  costPerPurchase: number,
  purchaseSize: number,
  purchaseUnit: Unit,
  nutritionQuantity: number,
  nutritionUnit: Unit
): number {
  // Convert purchase size to nutrition units
  const purchaseSizeInNutritionUnits = convertUnits(
    purchaseSize,
    purchaseUnit,
    nutritionUnit
  );

  // Calculate cost per nutrition unit
  // This gives us the cost per gram (or ml, etc.) of the ingredient
  return costPerPurchase / purchaseSizeInNutritionUnits;
}

// Calculate ingredient cost for a given quantity
export function calculateIngredientCost(
  costPerPurchase: number,
  purchaseSize: number,
  purchaseUnit: Unit,
  nutritionQuantity: number,
  nutritionUnit: Unit,
  usedQuantity: number
): number {
  const costPerNutritionUnit = calculateCostPerNutritionUnit(
    costPerPurchase,
    purchaseSize,
    purchaseUnit,
    nutritionQuantity,
    nutritionUnit
  );

  return costPerNutritionUnit * usedQuantity;
}
