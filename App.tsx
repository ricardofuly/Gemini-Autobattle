
import React, { useState, useEffect, useCallback } from 'react';
import { ItemSelection } from './components/ItemSelection';
import { Battlefield } from './components/Battlefield';
import { GameOverModal } from './components/GameOverModal';
import { GeminiPanel } from './components/GeminiPanel';
import { simulateBattle } from './services/gameLogic';
import type { Item, Build, BattleResult } from './types';
import { GamePhase } from './types';
import { ITEMS, MAX_ITEMS_PER_BUILD } from './constants';

const PLAYER_BUILDS_KEY = 'playerBuildsHistory';

const App: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.ITEM_SELECTION);
  const [playerBuild, setPlayerBuild] = useState<Build>([]);
  const [aiBuild, setAiBuild] = useState<Build>([]);
  const [round, setRound] = useState(1);
  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);

  const getPreviousPlayerBuilds = (): Build[] => {
    const stored = localStorage.getItem(PLAYER_BUILDS_KEY);
    return stored ? JSON.parse(stored) : [];
  };

  const savePlayerBuild = (build: Build) => {
    if (build.length === 0) return;
    const history = getPreviousPlayerBuilds();
    // Keep last 10 builds to avoid overly large storage
    const newHistory = [...history, build].slice(-10); 
    localStorage.setItem(PLAYER_BUILDS_KEY, JSON.stringify(newHistory));
  };
  
  const generateAiBuild = useCallback(() => {
    const previousBuilds = getPreviousPlayerBuilds();
    if (previousBuilds.length > 0 && Math.random() > 0.3) {
      // Use a build from a previous player
      const randomBuild = previousBuilds[Math.floor(Math.random() * previousBuilds.length)];
      setAiBuild(randomBuild);
    } else {
      // Generate a random build
      const shuffledItems = [...ITEMS].sort(() => 0.5 - Math.random());
      setAiBuild(shuffledItems.slice(0, MAX_ITEMS_PER_BUILD));
    }
  }, []);

  useEffect(() => {
    generateAiBuild();
  }, [round, generateAiBuild]);

  const handleItemSelect = (item: Item) => {
    setPlayerBuild(prevBuild => {
      if (prevBuild.some(bItem => bItem.id === item.id)) {
        return prevBuild.filter(bItem => bItem.id !== item.id);
      }
      if (prevBuild.length < MAX_ITEMS_PER_BUILD) {
        return [...prevBuild, item];
      }
      return prevBuild;
    });
  };

  const handleStartBattle = () => {
    if (playerBuild.length > 0) {
      const result = simulateBattle(playerBuild, aiBuild);
      setBattleResult(result);
      setPhase(GamePhase.BATTLE);
      // Wait for animation/battle log to finish before showing modal
      setTimeout(() => {
        setPhase(GamePhase.GAME_OVER);
        if (result.winner === 'PLAYER') {
          savePlayerBuild(playerBuild);
        }
      }, result.log.length * 250 + 1000);
    }
  };
  
  const handleNextRound = () => {
    setRound(prev => prev + 1);
    setPlayerBuild([]);
    setBattleResult(null);
    setPhase(GamePhase.ITEM_SELECTION);
  };

  const renderContent = () => {
    switch (phase) {
      case GamePhase.ITEM_SELECTION:
        return (
          <div className="w-full max-w-4xl mx-auto">
            <ItemSelection
              allItems={ITEMS}
              playerBuild={playerBuild}
              maxItems={MAX_ITEMS_PER_BUILD}
              onItemSelect={handleItemSelect}
            />
            <div className="text-center mt-8">
              <button
                onClick={handleStartBattle}
                disabled={playerBuild.length === 0}
                className="px-10 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-xl transition-all transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed border-b-4 border-red-800 hover:border-red-900 disabled:transform-none disabled:border-0 shadow-lg hover:shadow-red-500/50 disabled:shadow-none"
              >
                BATTLE!
              </button>
            </div>
          </div>
        );
      case GamePhase.BATTLE:
      case GamePhase.GAME_OVER:
        if (battleResult) {
          return <Battlefield playerBuild={playerBuild} aiBuild={aiBuild} battleResult={battleResult} />;
        }
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen text-white font-sans flex flex-col items-center justify-center p-4 relative">
      <div className="z-10 text-center mb-8">
        <h1 className="text-5xl font-bold font-orbitron tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400" style={{ textShadow: '0 0 15px rgba(192, 132, 252, 0.5)'}}>
          GEMINI AUTOBATTLER
        </h1>
        <p className="text-xl text-slate-300 mt-2 font-semibold">Round {round}</p>
      </div>

      <main className="w-full flex-grow flex items-center justify-center z-10">
        {renderContent()}
      </main>
      
      {phase === GamePhase.GAME_OVER && battleResult && (
        <GameOverModal result={battleResult} onNextRound={handleNextRound} />
      )}
      
      <GeminiPanel 
        playerBuild={playerBuild} 
        allItems={ITEMS} 
        battleResult={battleResult}
        phase={phase}
      />
    </div>
  );
};

export default App;
