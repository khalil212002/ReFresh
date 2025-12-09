'use client';

import { useState, useEffect } from 'react';
import IngredientSelector from '@/components/IngredientSelector';
import { submitShake, INGREDIENTS } from '@/lib/shakeUtils';

export default function Home() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [customIngredients, setCustomIngredients] = useState<string[]>([]);
  const [hiddenIngredients, setHiddenIngredients] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [sweetness, setSweetness] = useState(3);
  const [thickness, setThickness] = useState(2);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedCustom = localStorage.getItem('customIngredients');
    const savedHidden = localStorage.getItem('hiddenIngredients');
    
    if (savedCustom) {
      setCustomIngredients(JSON.parse(savedCustom));
    }
    if (savedHidden) {
      setHiddenIngredients(JSON.parse(savedHidden));
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('customIngredients', JSON.stringify(customIngredients));
      localStorage.setItem('hiddenIngredients', JSON.stringify(hiddenIngredients));
    }
  }, [customIngredients, hiddenIngredients, isLoaded]);

  const handleSelect = (ingredient: string) => {
    if (selectedIngredients.includes(ingredient)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i !== ingredient));
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const handleAddCustomIngredient = (name: string) => {
    setCustomIngredients([...customIngredients, name]);
    setSelectedIngredients([...selectedIngredients, name]);
  };

  const handleDeleteIngredient = (ingredient: string) => {
    if (customIngredients.includes(ingredient)) {
      setCustomIngredients(customIngredients.filter((i) => i !== ingredient));
    } else {
      setHiddenIngredients([...hiddenIngredients, ingredient]);
    }
    
    if (selectedIngredients.includes(ingredient)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i !== ingredient));
    }
  };

  const displayedIngredients = [...INGREDIENTS.filter(i => !hiddenIngredients.includes(i)), ...customIngredients];

  const handleShake = () => {
    if (selectedIngredients.length === 0) return;
    submitShake(selectedIngredients, sweetness, thickness);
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
          {isLoaded ? (
            <IngredientSelector 
              ingredients={displayedIngredients}
              selectedIngredients={selectedIngredients} 
              onSelect={handleSelect}
              onDelete={handleDeleteIngredient}
              customIngredients={customIngredients}
              onAddCustomIngredient={handleAddCustomIngredient}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="animate-pulse text-gray-400 text-sm">Loading ingredients...</div>
            </div>
          )}
        </div>

        {/* Fixed Sliders & Button */}
        <div className="flex-none px-6 py-6 bg-white border-t border-gray-100 space-y-8 z-10">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-gray-700">
                {sweetness === 1 ? 'Not Sweet' :
                 sweetness === 2 ? 'Regular' : 'Sweet'}
              </label>
            </div>
            <input 
              type="range" 
              min="1" 
              max="3" 
              step="1"
              value={sweetness} 
              onChange={(e) => setSweetness(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <div className="flex justify-between px-1 mt-2">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => setSweetness(step)}>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-gray-700">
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
            disabled={selectedIngredients.length === 0}
            className={`
              w-full py-4 rounded-full font-bold text-lg transition-all transform shadow-lg
              ${selectedIngredients.length > 0 
                ? 'bg-primary text-primary-foreground hover:bg-accent hover:shadow-xl hover:-translate-y-1' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
            `}
          >
            {selectedIngredients.length > 0 ? 'Shake Shake! 🥤' : 'Pick ingredients first'}
          </button>
        </div>
      </main>
    </div>
  );
}
