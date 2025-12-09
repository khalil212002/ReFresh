'use client';

import { useState, useRef } from 'react';

interface IngredientSelectorProps {
  ingredients: string[];
  selectedIngredients: string[];
  onSelect: (ingredient: string) => void;
  onDelete: (ingredient: string) => void;
  customIngredients: string[];
  onAddCustomIngredient: (name: string) => void;
}

export default function IngredientSelector({ 
  ingredients,
  selectedIngredients, 
  onSelect, 
  onDelete,
  customIngredients, 
  onAddCustomIngredient 
}: IngredientSelectorProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [customName, setCustomName] = useState('');
  const [ingredientToDelete, setIngredientToDelete] = useState<string | null>(null);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  // Sort: Selected first, then others
  const sortedIngredients = [...ingredients].sort((a, b) => {
    const aSelected = selectedIngredients.includes(a);
    const bSelected = selectedIngredients.includes(b);
    if (aSelected && !bSelected) return -1;
    if (!aSelected && bSelected) return 1;
    return 0;
  });

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customName.trim()) {
      onAddCustomIngredient(customName.trim());
      setCustomName('');
      setIsMenuOpen(false);
    }
  };

  const handleTouchStart = (ingredient: string) => {
    longPressTimer.current = setTimeout(() => {
      setIngredientToDelete(ingredient);
    }, 500);
  };

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  };

  const confirmDelete = () => {
    if (ingredientToDelete) {
      onDelete(ingredientToDelete);
      setIngredientToDelete(null);
    }
  };

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex flex-wrap gap-3 pb-4">
        {sortedIngredients.map((ingredient) => {
          const isSelected = selectedIngredients.includes(ingredient);
          return (
            <button
              key={ingredient}
              onClick={() => onSelect(ingredient)}
              onMouseDown={() => handleTouchStart(ingredient)}
              onMouseUp={handleTouchEnd}
              onMouseLeave={handleTouchEnd}
              onTouchStart={() => handleTouchStart(ingredient)}
              onTouchEnd={handleTouchEnd}
              className={`
                px-4 py-2 rounded-full border transition-all duration-300 flex items-center gap-2 text-sm font-medium select-none
                ${isSelected 
                  ? 'bg-primary text-primary-foreground border-primary shadow-md scale-105' 
                  : 'bg-white border-gray-200 text-gray-600 hover:border-primary/50 hover:bg-secondary/30'}
              `}
            >
              <span>{ingredient}</span>
            </button>
          );
        })}
        
        <div className="relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="px-4 py-2 rounded-full border border-dashed border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100 hover:border-gray-400 transition-all text-sm font-medium flex items-center gap-2"
          >
            <span>✨</span>
            <span>Other...</span>
          </button>

          {isMenuOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}>
              <div 
                className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 w-full max-w-sm animate-in fade-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Add Custom Ingredient</h3>
                <form onSubmit={handleCustomSubmit} className="flex flex-col gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Cookie Dough"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button 
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={!customName.trim()}
                      className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {ingredientToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm" onClick={() => setIngredientToDelete(null)}>
          <div 
            className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 w-full max-w-sm animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Delete Ingredient?</h3>
            <p className="text-sm text-gray-500 mb-4">
              Are you sure you want to remove <span className="font-bold text-gray-700">{ingredientToDelete}</span> from the list?
            </p>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => setIngredientToDelete(null)}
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
