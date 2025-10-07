export function formatCost(cost: number): string {
  if (cost < 0.01 && cost > 0) {
    return "£<0.01";
  }
  return `£${cost.toFixed(2)}`;
}

export function formatCostPerUnit(costPerUnit: number, unit: string): string {
  if (costPerUnit < 0.0001 && costPerUnit > 0) {
    return `£<0.0001 per ${unit}`;
  }
  return `£${costPerUnit.toFixed(4)} per ${unit}`;
}

export function formatCostValue(cost: number): string {
  if (cost < 0.01 && cost > 0) {
    return "<0.01";
  }
  return cost.toFixed(2);
}
