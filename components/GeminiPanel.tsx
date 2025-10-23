
import React, { useState } from 'react';
import { analyzeBuild, generateCommentary } from '../services/geminiService';
import type { Item, Build, BattleResult } from '../types';

interface GeminiPanelProps {
  playerBuild: Build;
  allItems: Item[];
  battleResult: BattleResult | null;
  phase: string;
}

const LoadingSpinner = () => (
    <div className="flex justify-center items-center space-x-2">
        <div className="w-4 h-4 rounded-full bg-cyan-400 animate-bounce"></div>
        <div className="w-4 h-4 rounded-full bg-cyan-400 animate-bounce" style={{animationDelay: '0.2s'}}></div>
        <div className="w-4 h-4 rounded-full bg-cyan-400 animate-bounce" style={{animationDelay: '0.4s'}}></div>
    </div>
);

const GeminiIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 12l4.293 4.293a1 1 0 01-1.414 1.414L10 13.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 12 4.293 7.707a1 1 0 011.414-1.414L10 10.586l4.293-4.293a1 1 0 011.414 0z" /></svg>
)

export const GeminiPanel: React.FC<GeminiPanelProps> = ({ playerBuild, allItems, battleResult, phase }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);

  const handleAnalyzeBuild = async () => {
    setIsLoading(true);
    setResponse('');
    const result = await analyzeBuild(playerBuild, allItems);
    setResponse(result);
    setIsLoading(false);
  };

  const handleGenerateCommentary = async () => {
    if (!battleResult) return;
    setIsLoading(true);
    setResponse('');
    const result = await generateCommentary(battleResult.log);
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setPanelOpen(!panelOpen)}
        className="fixed top-4 right-4 z-40 p-3 bg-purple-600 hover:bg-purple-700 rounded-full text-white shadow-lg transition-transform transform hover:scale-110 shadow-purple-500/50"
        aria-label="Toggle Gemini Panel"
      >
        <GeminiIcon />
      </button>

      <div className={`fixed top-0 right-0 h-full bg-slate-900/80 backdrop-blur-md border-l-2 border-purple-500/30 shadow-2xl transform transition-transform duration-300 ease-in-out z-30 w-full max-w-md ${panelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-purple-400 font-orbitron">Gemini Assistant</h3>
            <button onClick={() => setPanelOpen(false)} className="p-2 text-slate-400 hover:text-white text-3xl leading-none">&times;</button>
          </div>
          
          <div className="flex space-x-2 mb-4">
             <button
              onClick={handleAnalyzeBuild}
              disabled={isLoading || phase !== 'ITEM_SELECTION' || playerBuild.length === 0}
              className="flex-1 px-4 py-2 bg-cyan-600 text-white font-semibold rounded-md disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-cyan-700 transition"
            >
              Analyze Build
            </button>
            <button
              onClick={handleGenerateCommentary}
              disabled={isLoading || !battleResult}
              className="flex-1 px-4 py-2 bg-green-600 text-white font-semibold rounded-md disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-green-700 transition"
            >
              Battle Commentary
            </button>
          </div>
          
          <div className="flex-grow bg-slate-800/50 rounded-lg p-4 overflow-y-auto border border-slate-700">
            {isLoading && <LoadingSpinner />}
            {response && <pre className="whitespace-pre-wrap text-slate-300 text-sm font-sans">{response}</pre>}
            {!isLoading && !response && <p className="text-slate-500 text-center mt-8">Ask Gemini for insights!</p>}
          </div>
        </div>
      </div>
    </>
  );
};