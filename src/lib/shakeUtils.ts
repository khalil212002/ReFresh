export type IngredientType = 'base' | 'fruit' | 'protein' | 'addin';

export interface Ingredient {
  id: string;
  name: string;
  type: IngredientType;
  defaultQuantity: number;
  unit: string;
  caloriesPerUnit: number;
  color: string; // CSS color for UI representation
}

export const INGREDIENTS: Ingredient[] = [
  // Bases
  { id: 'milk', name: 'Whole Milk', type: 'base', defaultQuantity: 250, unit: 'ml', caloriesPerUnit: 0.62, color: '#f8fafc' },
  { id: 'almond_milk', name: 'Almond Milk', type: 'base', defaultQuantity: 250, unit: 'ml', caloriesPerUnit: 0.15, color: '#f1f5f9' },
  { id: 'oat_milk', name: 'Oat Milk', type: 'base', defaultQuantity: 250, unit: 'ml', caloriesPerUnit: 0.45, color: '#fff7ed' },
  { id: 'soy_milk', name: 'Soy Milk', type: 'base', defaultQuantity: 250, unit: 'ml', caloriesPerUnit: 0.43, color: '#fffbeb' },
  { id: 'water', name: 'Water', type: 'base', defaultQuantity: 250, unit: 'ml', caloriesPerUnit: 0, color: '#e0f2fe' },
  { id: 'yogurt', name: 'Greek Yogurt', type: 'base', defaultQuantity: 150, unit: 'g', caloriesPerUnit: 0.59, color: '#f8fafc' },
  { id: 'coconut_water', name: 'Coconut Water', type: 'base', defaultQuantity: 250, unit: 'ml', caloriesPerUnit: 0.19, color: '#ecfeff' },

  // Fruits
  { id: 'banana', name: 'Banana', type: 'fruit', defaultQuantity: 1, unit: 'whole', caloriesPerUnit: 105, color: '#fef08a' },
  { id: 'strawberry', name: 'Strawberry', type: 'fruit', defaultQuantity: 5, unit: 'whole', caloriesPerUnit: 4, color: '#fca5a5' },
  { id: 'blueberry', name: 'Blueberry', type: 'fruit', defaultQuantity: 50, unit: 'g', caloriesPerUnit: 0.57, color: '#93c5fd' },
  { id: 'mango', name: 'Mango', type: 'fruit', defaultQuantity: 100, unit: 'g', caloriesPerUnit: 0.60, color: '#fcd34d' },
  { id: 'raspberry', name: 'Raspberry', type: 'fruit', defaultQuantity: 50, unit: 'g', caloriesPerUnit: 0.52, color: '#fda4af' },
  { id: 'pineapple', name: 'Pineapple', type: 'fruit', defaultQuantity: 100, unit: 'g', caloriesPerUnit: 0.50, color: '#fef3c7' },
  { id: 'spinach', name: 'Spinach', type: 'fruit', defaultQuantity: 30, unit: 'g', caloriesPerUnit: 0.23, color: '#bbf7d0' },

  // Proteins
  { id: 'whey', name: 'Whey Protein', type: 'protein', defaultQuantity: 1, unit: 'scoop', caloriesPerUnit: 120, color: '#cbd5e1' },
  { id: 'vegan_protein', name: 'Vegan Protein', type: 'protein', defaultQuantity: 1, unit: 'scoop', caloriesPerUnit: 110, color: '#d6d3d1' },
  { id: 'collagen', name: 'Collagen', type: 'protein', defaultQuantity: 1, unit: 'scoop', caloriesPerUnit: 35, color: '#e2e8f0' },

  // Add-ins
  { id: 'honey', name: 'Honey', type: 'addin', defaultQuantity: 1, unit: 'tbsp', caloriesPerUnit: 64, color: '#fde047' },
  { id: 'chia', name: 'Chia Seeds', type: 'addin', defaultQuantity: 1, unit: 'tbsp', caloriesPerUnit: 60, color: '#475569' },
  { id: 'pb', name: 'Peanut Butter', type: 'addin', defaultQuantity: 1, unit: 'tbsp', caloriesPerUnit: 94, color: '#d4d4d8' },
  { id: 'cinnamon', name: 'Cinnamon', type: 'addin', defaultQuantity: 1, unit: 'tsp', caloriesPerUnit: 6, color: '#78350f' },
  { id: 'matcha', name: 'Matcha', type: 'addin', defaultQuantity: 1, unit: 'tsp', caloriesPerUnit: 10, color: '#86efac' },
];

export interface ShakeRecipe {
  ingredients: { ingredient: Ingredient; quantity: number }[];
  totalCalories: number;
}

export function calculateRecipe(
  selectedIngredients: { ingredientId: string; quantity?: number }[],
  customIngredients: Ingredient[] = []
): ShakeRecipe {
  let totalCalories = 0;
  const allIngredients = [...INGREDIENTS, ...customIngredients];

  const ingredients = selectedIngredients.map((item) => {
    const ingredient = allIngredients.find((i) => i.id === item.ingredientId);
    if (!ingredient) {
      // Fallback for unknown ingredients (shouldn't happen if flow is correct)
      return null;
    }
    
    const quantity = item.quantity || ingredient.defaultQuantity;
    totalCalories += quantity * ingredient.caloriesPerUnit;
    
    return { ingredient, quantity };
  }).filter((item): item is { ingredient: Ingredient; quantity: number } => item !== null);

  return { ingredients, totalCalories: Math.round(totalCalories) };
}

export function getSuggestions(currentIngredients: string[]): Ingredient[] {
  // Simple suggestion logic: suggest items from categories not yet selected
  const hasBase = currentIngredients.some(id => INGREDIENTS.find(i => i.id === id)?.type === 'base');
  const hasFruit = currentIngredients.some(id => INGREDIENTS.find(i => i.id === id)?.type === 'fruit');
  const hasProtein = currentIngredients.some(id => INGREDIENTS.find(i => i.id === id)?.type === 'protein');

  let suggestions: Ingredient[] = [];

  if (!hasBase) {
    suggestions = suggestions.concat(INGREDIENTS.filter(i => i.type === 'base'));
  }
  if (!hasFruit) {
    suggestions = suggestions.concat(INGREDIENTS.filter(i => i.type === 'fruit'));
  }
  if (!hasProtein) {
    suggestions = suggestions.concat(INGREDIENTS.filter(i => i.type === 'protein'));
  }
  
  // If we have basics, suggest add-ins
  if (hasBase && hasFruit) {
    suggestions = suggestions.concat(INGREDIENTS.filter(i => i.type === 'addin'));
  }

  // Filter out already selected
  return suggestions.filter(i => !currentIngredients.includes(i.id)).slice(0, 3);
}

export function getIngredientEmoji(type: IngredientType): string {
  switch (type) {
    case 'base': return '🥛';
    case 'fruit': return '🍓';
    case 'protein': return '💪';
    case 'addin': return '✨';
    default: return '🥤';
  }
}
