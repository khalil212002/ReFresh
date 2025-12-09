'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function ShareHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const data = searchParams.get('data');
    if (data) {
      try {
        // Decode Base64 (handling Unicode)
        const jsonString = decodeURIComponent(atob(data).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        
        const recipe = JSON.parse(jsonString);

        // Save to saved recipes if not already there (based on name/content check?)
        // For now, let's just save it as a new entry if it doesn't have a date, 
        // OR we can just display it.
        // The user request said "saves the recipe and saves it".
        // Let's add it to saved recipes immediately.
        
        const savedRecipes = localStorage.getItem('savedRecipes');
        const recipes = savedRecipes ? JSON.parse(savedRecipes) : [];
        
        // Avoid duplicate saving if possible, but simple append is safer for now.
        // Let's add a date if it doesn't have one (it shouldn't if it was just generated)
        // If it was shared from a saved state, it might have a date.
        // Let's treat it as a new save for the recipient.
        
        const newRecipe = { ...recipe, date: new Date().toISOString() };
        recipes.push(newRecipe);
        localStorage.setItem('savedRecipes', JSON.stringify(recipes));

        // Set as last generated so result page shows it
        localStorage.setItem('lastGeneratedRecipe', JSON.stringify(newRecipe));
        
        // Redirect to result page
        router.push('/result');

      } catch (e) {
        console.error("Failed to parse shared recipe", e);
        alert("Invalid share link!");
        router.push('/');
      }
    } else {
      router.push('/');
    }
  }, [router, searchParams]);

  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="animate-pulse text-gray-400">Unpacking your shake... 📦</div>
    </div>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ShareHandler />
    </Suspense>
  );
}
