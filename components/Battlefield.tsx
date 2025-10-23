
import React, { useState, useEffect } from 'react';
import { Unit } from './Unit';
import type { Build, BattleResult } from '../types';
import { calculateStats } from '../services/gameLogic';

interface BattlefieldProps {
  playerBuild: Build;
  aiBuild: Build;
  battleResult: BattleResult;
}

export const Battlefield: React.FC<BattlefieldProps> = ({ playerBuild, aiBuild, battleResult }) => {
  const [playerCurrentHp, setPlayerCurrentHp] = useState(0);
  const [aiCurrentHp, setAiCurrentHp] = useState(0);
  const [displayedLog, setDisplayedLog] = useState<string[]>([]);
  
  const playerStats = calculateStats(playerBuild);
  const aiStats = calculateStats(aiBuild);

  useEffect(() => {
    setPlayerCurrentHp(playerStats.hp);
    setAiCurrentHp(aiStats.hp);
    setDisplayedLog([battleResult.log[0]]);

    let logIndex = 1;
    const interval = setInterval(() => {
      if (logIndex < battleResult.log.length) {
        const logEntry = battleResult.log[logIndex];
        const hpMatch = logEntry.match(/(\w+) HP is now ([\d.]+)/);
        if (hpMatch) {
          const [, target, newHp] = hpMatch;
          if (target.toLowerCase() === 'player') {
            setPlayerCurrentHp(parseFloat(newHp));
          } else {
            setAiCurrentHp(parseFloat(newHp));
          }
        }
        setDisplayedLog(prev => [...prev, logEntry]);
        logIndex++;
      } else {
        clearInterval(interval);
      }
    }, 250); // Speed of log display

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battleResult.log, playerStats.hp, aiStats.hp]);

  return (
    <div className="flex flex-col items-center p-4">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full">
        <Unit name="Player" stats={playerStats} currentHp={playerCurrentHp} build={playerBuild} isPlayer={true} />
        <div className="text-6xl font-bold font-orbitron text-slate-500 animate-pulse">VS</div>
        <Unit name="AI" stats={aiStats} currentHp={aiCurrentHp} build={aiBuild} isPlayer={false} />
      </div>
      <div className="mt-8 w-full max-w-4xl h-72 bg-black/50 border-2 border-cyan-500/20 rounded-lg p-4 overflow-y-auto font-mono text-sm shadow-inner backdrop-blur-sm">
        {displayedLog.map((entry, index) => (
          <p key={index} className={`whitespace-pre-wrap ${entry.includes('CRIT') ? 'text-yellow-400 font-bold' : entry.includes('attacks') ? 'text-slate-300' : 'text-cyan-400'}`}>
           <span className="text-slate-500 mr-2">{`[${(index * 0.25).toFixed(2)}s]`}</span> {entry}
          </p>
        ))}
         <div ref={el => el?.scrollIntoView({ behavior: 'smooth' })} />
      </div>
    </div>
  );
};