
import React, { useState, useCallback } from 'react';
import type { Item, Build, SuggestedCombination } from '../types';
import { suggestCombinations } from '../services/geminiService';

interface ItemSelectionProps {
  allItems: Item[];
  playerBuild: Build;
  maxItems: number;
  onItemSelect: (item: Item) => void;
}

const LoadingSpinner = () => (
    <div className="flex justify-center items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-purple-400 animate-bounce"></div>
        <div className="w-3 h-3 rounded-full bg-purple-400 animate-bounce" style={{animationDelay: '0.2s'}}></div>
        <div className="w-3 h-3 rounded-full bg-purple-400 animate-bounce" style={{animationDelay: '0.4s'}}></div>
    </div>
);

const GeminiIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
);


export const ItemSelection: React.FC<ItemSelectionProps> = ({ allItems, playerBuild, maxItems, onItemSelect }) => {
  const [suggestions, setSuggestions] = useState<SuggestedCombination[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  
  const handleSuggestClick = useCallback(async () => {
    if (playerBuild.length > 0) {
      setIsSuggesting(true);
      setSuggestions([]);
      const result = await suggestCombinations(playerBuild, allItems);
      setSuggestions(result);
      setIsSuggesting(false);
    }
  }, [playerBuild, allItems]);


  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-lg shadow-2xl">
      <h2 className="text-3xl font-bold font-orbitron text-center mb-2 text-cyan-300">Assemble Your Build</h2>
      <p className="text-center text-slate-400 mb-6">Select up to {maxItems} items for the upcoming battle.</p>
      
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-8">
        {allItems.map(item => {
          const isSelected = playerBuild.some(bItem => bItem.id === item.id);
          const isDisabled = !isSelected && playerBuild.length >= maxItems;

          return (
            <div
              key={item.id}
              onClick={() => !isDisabled && onItemSelect(item)}
              className={`group relative p-3 border-2 rounded-lg flex flex-col items-center justify-center transition-all duration-200 cursor-pointer 
                ${isSelected ? 'border-cyan-400 bg-cyan-900/50 shadow-[0_0_10px_rgba(0,255,255,0.5)]' : 'border-slate-600 bg-slate-700 hover:border-cyan-500 hover:bg-slate-600'}
                ${isDisabled ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <item.icon className={`w-12 h-12 ${isSelected ? 'text-cyan-300' : 'text-slate-300'}`} />
              <div className="absolute bottom-full mb-2 w-max max-w-xs p-3 bg-slate-900 border border-slate-600 rounded-lg text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none shadow-lg">
                <h4 className="font-bold text-cyan-400">{item.name}</h4>
                <p className="text-slate-300 mb-2">{item.description}</p>
                <div className="border-t border-slate-500 pt-1">
                  {Object.entries(item.stats).map(([stat, value]) => (
                    <p key={stat} className="text-green-400 font-semibold">{`+${value} ${stat}`}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="border-t-2 border-purple-500/30 pt-6">
          <div className="flex justify-center items-center mb-4">
             <h3 className="text-xl font-bold text-center text-purple-300 font-orbitron">Strategic Advisor</h3>
          </div>
          <div className="text-center mb-6">
            <button 
                onClick={handleSuggestClick}
                disabled={playerBuild.length === 0 || isSuggesting}
                className="inline-flex items-center gap-2 px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-purple-700 transition-all transform hover:scale-105 shadow-md disabled:transform-none"
            >
                <GeminiIcon />
                Ask Gemini for Suggestions
            </button>
          </div>

          {isSuggesting && (
            <div className="flex flex-col justify-center items-center h-24 text-purple-400">
                <LoadingSpinner />
                <p className="mt-2 text-sm">Analyzing synergies...</p>
            </div>
          )}

          {!isSuggesting && suggestions.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 flex flex-col hover:border-purple-500 transition-colors">
                  <h4 className="font-bold text-lg text-purple-400 mb-2">{suggestion.combinationName}</h4>
                  <div className="flex space-x-2 mb-3">
                    {suggestion.itemNames.map(itemName => {
                      const item = allItems.find(i => i.name === itemName);
                      if (!item) return null;
                      return (
                        <div key={item.id} className="p-1 bg-slate-800 border border-slate-500 rounded-md" title={item.name}>
                          <item.icon className="w-6 h-6 text-cyan-400" />
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-sm text-slate-300 flex-grow">{suggestion.synergy}</p>
                </div>
              ))}
            </div>
          )}
          
          {!isSuggesting && suggestions.length === 0 && (
              <div className="text-slate-500 col-span-full text-center py-4">
                <p>Select an item and ask for build suggestions!</p>
              </div>
          )}
        </div>
    </div>
  );
};