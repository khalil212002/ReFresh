'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import IngredientSelector from '@/components/IngredientSelector';
import { Ingredient } from '@/lib/shakeUtils';

export default function Home() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [customIngredients, setCustomIngredients] = useState<Ingredient[]>([]);
  const [sweetness, setSweetness] = useState(3);
  const [thickness, setThickness] = useState(3);
  const router = useRouter();

  const handleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleAddCustomIngredient = (name: string) => {
    const newId = `custom_${Date.now()}`;
    const newIngredient: Ingredient = {
      id: newId,
      name,
      type: 'addin', // Default type for custom
      defaultQuantity: 1,
      unit: 'serving',
      caloriesPerUnit: 50, // Estimate
      color: '#e2e8f0'
    };
    setCustomIngredients([...customIngredients, newIngredient]);
    setSelectedIds([...selectedIds, newId]);
  };

  const handleShake = () => {
    if (selectedIds.length === 0) return;
    
    // Encode custom ingredients to pass via URL
    // Only pass custom ingredients that are actually selected
    const selectedCustom = customIngredients.filter(i => selectedIds.includes(i.id));
    const customParam = encodeURIComponent(JSON.stringify(selectedCustom));
    
    router.push(`/result?ingredients=${selectedIds.join(',')}&sweetness=${sweetness}&thickness=${thickness}&custom=${customParam}`);
  };

  return (
    <div className="h-screen bg-white font-[family-name:var(--font-sans)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="px-6 py-6 flex-none">
        <h1 className="text-3xl font-bold text-primary tracking-tight">ReFresh</h1>
      </header>

      {/* Main Content - Scrollable Selector */}
      <main className="flex-1 px-6 overflow-y-auto custom-scrollbar pb-32">
        <div className="mb-8">
          <IngredientSelector 
            selectedIds={selectedIds} 
            onSelect={handleSelect}
            customIngredients={customIngredients}
            onAddCustomIngredient={handleAddCustomIngredient}
          />
        </div>

        {/* Sliders */}
        <div className="space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Sweetness</label>
              <span className="text-sm text-gray-500 font-mono">{sweetness}/5</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              step="1"
              value={sweetness} 
              onChange={(e) => setSweetness(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <div className="flex justify-between px-1 mt-2">
              {[1, 2, 3, 4, 5].map((step) => (
                <div key={step} className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => setSweetness(step)}>
                  <div className={`w-1 h-1 rounded-full ${step <= sweetness ? 'bg-primary' : 'bg-gray-200'}`} />
                  <span className={`text-[10px] ${step === sweetness ? 'text-primary font-bold' : 'text-gray-300'}`}>{step}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
              <span>Less Sweet</span>
              <span>Very Sweet</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Thickness</label>
              <span className="text-sm text-gray-500 font-mono">{thickness}/5</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              step="1"
              value={thickness} 
              onChange={(e) => setThickness(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <div className="flex justify-between px-1 mt-2">
              {[1, 2, 3, 4, 5].map((step) => (
                <div key={step} className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => setThickness(step)}>
                  <div className={`w-1 h-1 rounded-full ${step <= thickness ? 'bg-primary' : 'bg-gray-200'}`} />
                  <span className={`text-[10px] ${step === thickness ? 'text-primary font-bold' : 'text-gray-300'}`}>{step}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
              <span>Thin</span>
              <span>Thick</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-md border-t border-gray-100 z-10">
        <button
          onClick={handleShake}
          disabled={selectedIds.length === 0}
          className={`
            w-full py-4 rounded-full font-bold text-lg transition-all transform shadow-lg
            ${selectedIds.length > 0 
              ? 'bg-primary text-primary-foreground hover:bg-accent hover:shadow-xl hover:-translate-y-1' 
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
          `}
        >
          {selectedIds.length > 0 ? 'Shake Shake! 🥤' : 'Pick ingredients first'}
        </button>
      </div>
    </div>
  );
}
