'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import IngredientSelector from '@/components/IngredientSelector';
import { Ingredient } from '@/lib/shakeUtils';

export default function Home() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [customIngredients, setCustomIngredients] = useState<Ingredient[]>([]);
  const [sweetness, setSweetness] = useState(3);
  const [thickness, setThickness] = useState(2);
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Ingredients Header */}
        <div className="px-6 pb-2 pt-2 flex-none">
          <h2 className="text-lg font-bold text-gray-800">Ingredients</h2>
        </div>

        {/* Scrollable Ingredients */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-4">
          <IngredientSelector 
            selectedIds={selectedIds} 
            onSelect={handleSelect}
            customIngredients={customIngredients}
            onAddCustomIngredient={handleAddCustomIngredient}
          />
        </div>

        {/* Fixed Sliders & Button */}
        <div className="flex-none px-6 py-6 bg-white border-t border-gray-100 space-y-8 z-10">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">
                {sweetness === 1 ? 'Not Sweet' :
                 sweetness === 2 ? 'Less Sweet' :
                 sweetness === 3 ? 'Regular Sweetness' : 
                 sweetness === 4 ? 'Sweeter' : 'Sweetest'}
              </label>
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
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">
                {thickness === 1 ? 'Thin' :
                 thickness === 2 ? 'Regular Thickness' : 'Thickest'}
              </label>
            </div>
            <input 
              type="range" 
              min="1" 
              max="3" 
              step="1"
              value={thickness} 
              onChange={(e) => setThickness(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <div className="flex justify-between px-1 mt-2">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => setThickness(step)}>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
              ))}
            </div>
          </div>

          {/* Shake Button */}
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
      </main>
    </div>
  );
}
