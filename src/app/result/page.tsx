'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  is_optional: boolean;
}

interface Recipe {
  smoothie_name: string;
  recipe: Ingredient[];
  date?: string;
}

export default function ResultPage() {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedRecipe = localStorage.getItem('lastGeneratedRecipe');
    if (savedRecipe) {
      try {
        setRecipe(JSON.parse(savedRecipe));
      } catch (e) {
        console.error("Failed to parse recipe from local storage");
      }
    } else {
      // Redirect back if no recipe found
      router.push('/');
    }
  }, [router]);

  const handleSave = () => {
    if (!recipe) return;
    
    const savedRecipes = localStorage.getItem('savedRecipes');
    const recipes = savedRecipes ? JSON.parse(savedRecipes) : [];
    
    // Check if already saved (optional, but good UX)
    // For now, just append
    const newRecipe = { ...recipe, date: new Date().toISOString() };
    recipes.push(newRecipe);
    
    localStorage.setItem('savedRecipes', JSON.stringify(recipes));
    // Update current recipe to include date so button disappears
    setRecipe(newRecipe);
    setIsSaved(true);
  };

  const handleShare = async () => {
    if (!recipe) return;

    // Encode recipe data to Base64 (handling Unicode)
    const jsonString = JSON.stringify(recipe);
    const encodedData = btoa(encodeURIComponent(jsonString).replace(/%([0-9A-F]{2})/g,
        function toSolidBytes(match, p1) {
            return String.fromCharCode(parseInt(p1, 16));
    }));
    
    const shareUrl = `${window.location.origin}/share?data=${encodedData}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Check out this ${recipe.smoothie_name} recipe!`,
          text: `I made a delicious ${recipe.smoothie_name} with ReFresh!`,
          url: shareUrl,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support navigator.share
      navigator.clipboard.writeText(shareUrl);
      alert('Link copied to clipboard!');
    }
  };

  if (!recipe) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="animate-pulse text-gray-400">Loading recipe...</div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-white font-[family-name:var(--font-sans)] flex flex-col overflow-hidden">
      <header className="px-6 py-6 flex-none">
        <h1 className="text-3xl font-bold text-primary tracking-tight">Your Shake</h1>
      </header>

      <main className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-32">
        <div className="space-y-6">
          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{recipe.smoothie_name}</h2>
            <div className="h-1 w-20 bg-primary rounded-full mb-6" />
            
            <div className="space-y-4">
              {[...recipe.recipe].sort((a, b) => {
                if (a.is_optional === b.is_optional) return 0;
                return a.is_optional ? 1 : -1;
              }).map((ingredient, index) => (
                <div key={index} className="flex items-center justify-between border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${ingredient.is_optional ? 'bg-yellow-400' : 'bg-primary'}`} />
                    <span className="font-medium text-gray-700">{ingredient.name}</span>
                    {ingredient.is_optional && (
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Suggested</span>
                    )}
                  </div>
                  <span className="text-gray-500 font-medium">
                    {ingredient.amount} {ingredient.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 flex gap-3">
        <button
          onClick={() => router.push('/')}
          className="flex-1 py-4 rounded-full font-bold text-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all"
        >
          Back
        </button>
        <button
          onClick={handleShare}
          className="flex-1 py-4 rounded-full font-bold text-lg bg-blue-500 text-white hover:bg-blue-600 transition-all shadow-lg"
        >
          Share 🔗
        </button>
        {!recipe.date && (
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`
              flex-1 py-4 rounded-full font-bold text-lg transition-all transform shadow-lg
              ${isSaved 
                ? 'bg-green-500 text-white cursor-default' 
                : 'bg-primary text-primary-foreground hover:bg-accent hover:shadow-xl hover:-translate-y-1'}
            `}
          >
            {isSaved ? 'Saved! ✅' : 'Save 💾'}
          </button>
        )}
      </div>
    </div>
  );
}
