'use client';

import { calculateRecipe, getSuggestions, INGREDIENTS } from '../lib/shakeUtils';

interface RecipeDisplayProps {
  selectedIds: string[];
  onRemove: (id: string) => void;
  onAddSuggestion: (id: string) => void;
}

export default function RecipeDisplay({ selectedIds, onRemove, onAddSuggestion }: RecipeDisplayProps) {
  const recipe = calculateRecipe(selectedIds.map(id => ({ ingredientId: id })));
  const suggestions = getSuggestions(selectedIds);

  if (selectedIds.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Shake</h2>
        <p className="text-gray-500">Select ingredients to start building your custom shake!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-primary/20 sticky top-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Your Shake</h2>
          <div className="bg-secondary px-4 py-2 rounded-full">
            <span className="font-bold text-primary-foreground">{recipe.totalCalories}</span>
            <span className="text-sm text-primary-foreground/80 ml-1">kcal</span>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {recipe.ingredients.map(({ ingredient, quantity }) => (
            <div key={ingredient.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl group hover:bg-red-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full" style={{ backgroundColor: ingredient.color }} />
                <div>
                  <p className="font-medium text-gray-700">{ingredient.name}</p>
                  <p className="text-xs text-gray-500">{quantity} {ingredient.unit}</p>
                </div>
              </div>
              <button 
                onClick={() => onRemove(ingredient.id)}
                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2"
                aria-label="Remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {suggestions.length > 0 && (
          <div className="border-t pt-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Suggested Additions</h3>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  onClick={() => onAddSuggestion(suggestion.id)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-primary/50 hover:bg-secondary/50 hover:border-primary transition-colors text-sm text-gray-600"
                >
                  <span>+ Add {suggestion.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
