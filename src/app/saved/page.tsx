'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  is_optional: boolean;
}

interface SavedRecipe {
  smoothie_name: string;
  recipe: Ingredient[];
  date: string;
}

export default function SavedPage() {
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipe[]>([]);
  const [recipeToDelete, setRecipeToDelete] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('savedRecipes');
    if (saved) {
      try {
        setSavedRecipes(JSON.parse(saved).reverse()); // Show newest first
      } catch (e) {
        console.error("Failed to parse saved recipes");
      }
    }
  }, []);

  const handleDeleteClick = (index: number) => {
    setRecipeToDelete(index);
  };

  const confirmDelete = () => {
    if (recipeToDelete === null) return;

    const indexToDelete = recipeToDelete;
    
    // Note: indexToDelete is based on the displayed (reversed) list
    // So we need to find the index in the original list
    // Actually, let's simplify and just filter the current state and save it reversed back to storage
    // This assumes the storage was saved in chronological order.
    // If we want to maintain chronological order in storage but display reversed:
    // Original: [Old, New]
    // Displayed: [New, Old] (indices: 0, 1)
    // Delete index 0 (New) -> Remaining: [Old]
    // Save: [Old]
    
    // Let's just work with the current state and save it as is (reversed). 
    // It simplifies things and the order will be preserved as "newest first" in storage too.
    
    const newRecipes = [...savedRecipes];
    newRecipes.splice(indexToDelete, 1);
    setSavedRecipes(newRecipes);
    
    // Save reversed (displayed) order back to storage. 
    // Next time we load, we reverse again? No, if we save reversed, next load we reverse again -> original order.
    // Wait, let's fix the loading logic to be consistent.
    // If we save [New, Old], next load we reverse -> [Old, New].
    // So we should save in chronological order [Old, New].
    
    const chronological = [...newRecipes].reverse();
    localStorage.setItem('savedRecipes', JSON.stringify(chronological));
    setRecipeToDelete(null);
  };

  const handleRecipeClick = (recipe: SavedRecipe) => {
    localStorage.setItem('lastGeneratedRecipe', JSON.stringify(recipe));
    router.push('/result');
  };

  return (
    <div className="h-screen bg-white font-[family-name:var(--font-sans)] flex flex-col overflow-hidden relative">
      <header className="px-6 py-6 flex-none flex items-center justify-between">
        <h1 className="text-3xl font-bold text-primary tracking-tight">Saved Shakes</h1>
        <button 
          onClick={() => router.push('/')}
          className="text-sm font-bold text-gray-500 hover:text-primary"
        >
          Close
        </button>
      </header>

      <main className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-6">
        {savedRecipes.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 space-y-4">
            <div className="text-6xl">🥤</div>
            <p>No saved recipes yet.</p>
            <button 
              onClick={() => router.push('/')}
              className="px-6 py-2 bg-primary text-white rounded-full font-bold text-sm"
            >
              Create One
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {savedRecipes.map((recipe, index) => (
              <div 
                key={index} 
                onClick={() => handleRecipeClick(recipe)}
                className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-800">{recipe.smoothie_name}</h3>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteClick(index);
                    }}
                    className="text-gray-400 hover:text-red-500 p-1"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-xs text-gray-400 mb-3">
                  {new Date(recipe.date).toLocaleDateString()}
                </p>
                <div className="flex flex-wrap gap-1">
                  {recipe.recipe.map((ing, i) => (
                    <span key={i} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-md">
                      {ing.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {recipeToDelete !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm" onClick={() => setRecipeToDelete(null)}>
          <div 
            className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 w-full max-w-sm animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Delete Recipe?</h3>
            <p className="text-sm text-gray-500 mb-4">
              Are you sure you want to delete <span className="font-bold text-gray-700">{savedRecipes[recipeToDelete].smoothie_name}</span>?
            </p>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => setRecipeToDelete(null)}
                className="flex-1 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2 rounded-lg bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
