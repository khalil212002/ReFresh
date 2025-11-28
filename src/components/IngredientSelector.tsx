'use client';

import { useState } from 'react';
import { INGREDIENTS, getIngredientEmoji } from '../lib/shakeUtils';

interface IngredientSelectorProps {
  selectedIds: string[];
  onSelect: (id: string) => void;
}

export default function IngredientSelector({ selectedIds, onSelect }: IngredientSelectorProps) {
  const [isSearching, setIsSearching] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Default visible ingredients (not searching)
  const visibleIngredients = INGREDIENTS.slice(0, 12); // Show first 12 as "popular" or default

  // Filtered ingredients when searching
  const filteredIngredients = INGREDIENTS.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {isSearching ? (
        <div className="mb-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="relative flex items-center gap-2">
            <input
              type="text"
              placeholder="Search ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all pl-10"
              autoFocus
            />
            <span className="absolute left-3 text-gray-400">🔍</span>
            <button 
              onClick={() => { setIsSearching(false); setSearchTerm(''); }}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2 overflow-y-auto max-h-[60vh] pb-20 custom-scrollbar">
             {filteredIngredients.map((ingredient) => {
                const isSelected = selectedIds.includes(ingredient.id);
                return (
                  <button
                    key={ingredient.id}
                    onClick={() => onSelect(ingredient.id)}
                    className={`
                      px-4 py-2 rounded-full border transition-all duration-200 flex items-center gap-2 text-sm font-medium
                      ${isSelected 
                        ? 'bg-primary text-primary-foreground border-primary shadow-sm' 
                        : 'bg-white border-gray-200 text-gray-600 hover:border-primary/50 hover:bg-secondary/30'}
                    `}
                  >
                    <span>{getIngredientEmoji(ingredient.type)}</span>
                    <span>{ingredient.name}</span>
                    {isSelected && <span>✓</span>}
                  </button>
                );
              })}
              {filteredIngredients.length === 0 && (
                <div className="w-full text-center py-8 text-gray-500">
                  No ingredients found matching "{searchTerm}"
                </div>
              )}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3 pb-4">
          {visibleIngredients.map((ingredient) => {
            const isSelected = selectedIds.includes(ingredient.id);
            return (
              <button
                key={ingredient.id}
                onClick={() => onSelect(ingredient.id)}
                className={`
                  px-4 py-2 rounded-full border transition-all duration-200 flex items-center gap-2 text-sm font-medium
                  ${isSelected 
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-primary/50 hover:bg-secondary/30'}
                `}
              >
                <span>{getIngredientEmoji(ingredient.type)}</span>
                <span>{ingredient.name}</span>
                {isSelected && <span>✓</span>}
              </button>
            );
          })}
          
          <button
            onClick={() => setIsSearching(true)}
            className="px-4 py-2 rounded-full border border-dashed border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100 hover:border-gray-400 transition-all text-sm font-medium flex items-center gap-2"
          >
            <span>🔎</span>
            <span>Other...</span>
          </button>
        </div>
      )}
    </div>
  );
}
