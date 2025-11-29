'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { calculateRecipe, getSuggestions, INGREDIENTS, getIngredientEmoji } from '@/lib/shakeUtils';
import { Suspense } from 'react';

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const ingredientsParam = searchParams.get('ingredients');
  const sweetness = searchParams.get('sweetness') || '3';
  const thickness = searchParams.get('thickness') || '3';
  const customParam = searchParams.get('custom');
  
  const selectedIds = ingredientsParam ? ingredientsParam.split(',') : [];
  
  // Parse custom ingredients
  const customIngredients = customParam ? JSON.parse(decodeURIComponent(customParam)) : [];

  const recipe = calculateRecipe(
    selectedIds.map(id => ({ ingredientId: id })),
    customIngredients
  );
  const suggestions = getSuggestions(selectedIds);

  const handleAddSuggestion = (id: string) => {
    const newIds = [...selectedIds, id];
    // Keep custom ingredients in the URL
    router.replace(`/result?ingredients=${newIds.join(',')}&sweetness=${sweetness}&thickness=${thickness}&custom=${customParam || ''}`);
  };

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-sans)] p-6 flex flex-col items-center">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-4xl mx-auto shadow-lg mb-4 animate-bounce">
            🥤
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Your Shake is Ready!</h1>
          <p className="text-gray-500">Here's what goes into your perfect blend.</p>
        </div>

        <div className="bg-secondary/30 p-8 rounded-3xl border border-primary/20 shadow-sm">
          <div className="flex justify-center mb-6">
            <div className="text-center">
              <span className="text-5xl font-bold text-primary-foreground">{recipe.totalCalories}</span>
              <p className="text-sm font-medium text-primary-foreground/70 uppercase tracking-wider mt-1">Total Calories</p>
            </div>
          </div>

          {/* Preferences Summary */}
          <div className="flex justify-center gap-4 mb-8">
            <div className="px-3 py-1 rounded-full bg-white/50 border border-primary/10 text-xs text-primary-foreground font-medium">
              Sweetness: {sweetness}/5
            </div>
            <div className="px-3 py-1 rounded-full bg-white/50 border border-primary/10 text-xs text-primary-foreground font-medium">
              Thickness: {thickness}/5
            </div>
          </div>

          <div className="space-y-4">
            {recipe.ingredients.map(({ ingredient, quantity }) => (
              <div key={ingredient.id} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-gray-50">
                    {getIngredientEmoji(ingredient.type)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{ingredient.name}</p>
                    <p className="text-xs text-gray-500">{quantity} {ingredient.unit}</p>
                  </div>
                </div>
                <span className="font-semibold text-gray-400 text-sm">{Math.round(quantity * ingredient.caloriesPerUnit)} cal</span>
              </div>
            ))}
          </div>
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider">Why not add?</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  onClick={() => handleAddSuggestion(suggestion.id)}
                  className="px-4 py-2 rounded-full bg-white border border-dashed border-primary text-primary-foreground text-sm font-medium hover:bg-secondary transition-colors shadow-sm"
                >
                  + {suggestion.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="pt-8 pb-8">
          <button
            onClick={() => router.push('/')}
            className="w-full py-4 rounded-full bg-gray-900 text-white font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Make Another Shake
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ResultContent />
    </Suspense>
  );
}
