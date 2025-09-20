# Schema Types

This directory contains TypeScript types extracted from the Convex schema, similar to how Prisma generates types.

## Usage

Instead of hardcoding types everywhere, import them from the schema:

```typescript
import {
  Ingredient,
  IngredientType,
  PurchaseUnit,
  CreateIngredientData,
  UpdateIngredientData
} from "../types/schema";

// Use the types
const ingredient: Ingredient = await getIngredient();
const newIngredient: CreateIngredientData = { ... };
const updateData: UpdateIngredientData = { name: "New Name" };
```

## Available Types

### Document Types

- `Ingredient` - Full ingredient document
- `User` - User document
- `Meal` - Meal document
- `MealPlan` - Meal plan document
- etc.

### ID Types

- `IngredientId` - Ingredient document ID
- `UserId` - User document ID
- etc.

### Enum Types

- `PurchaseUnit` - "g" | "kg" | "ml" | "L" | "pcs" | "tbsp" | "tsp" | "oz" | "lb" | "pt"
- `IngredientType` - "PANTRY" | "REFRIGERATED" | "STAPLES" | "PERISHABLE" | "FREEZER"
- `MealCategory` - "BREAKFAST" | "SNACK" | "DRINK" | "LUNCH" | "DINNER"

### Helper Types

- `CreateIngredientData` - For creating new ingredients (excludes auto-generated fields)
- `UpdateIngredientData` - For updating ingredients (all fields optional)
- `IngredientFormData` - For form inputs (string values for numeric fields)

## Benefits

1. **Type Safety** - All types are automatically derived from the schema
2. **Consistency** - Same types used across the entire application
3. **Maintainability** - Schema changes automatically update all types
4. **IntelliSense** - Better autocomplete and error detection
5. **No Duplication** - No need to hardcode types everywhere
