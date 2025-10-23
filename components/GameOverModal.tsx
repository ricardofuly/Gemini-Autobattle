
import React from 'react';
import type { BattleResult } from '../types';

interface GameOverModalProps {
  result: BattleResult;
  onNextRound: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ result, onNextRound }) => {
  if (!result.winner) return null;

  const isPlayerWinner = result.winner === 'PLAYER';

  const modalStyle = isPlayerWinner 
    ? {
        borderColor: '#22d3ee',
        boxShadow: '0 0 30px rgba(34, 211, 238, 0.5)',
        background: 'radial-gradient(circle, rgba(6,78,99,0.5) 0%, rgba(15,23,42,1) 70%)',
      }
    : {
        borderColor: '#f43f5e',
        boxShadow: '0 0 30px rgba(244, 63, 94, 0.5)',
        background: 'radial-gradient(circle, rgba(136,19,55,0.5) 0%, rgba(15,23,42,1) 70%)',
      };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="p-10 rounded-lg border-2" style={modalStyle}>
        <h2 className={`text-7xl font-bold font-orbitron text-center mb-4 ${isPlayerWinner ? 'text-cyan-300' : 'text-red-400'}`} style={{ textShadow: '0 0 10px currentColor' }}>
          {isPlayerWinner ? 'VICTORY' : 'DEFEAT'}
        </h2>
        <p className="text-center text-lg text-slate-300 mb-8">
          The {result.winner?.toLowerCase()} has won the battle.
        </p>
        <div className="flex justify-center">
          <button
            onClick={onNextRound}
            className="px-8 py-3 bg-slate-600 hover:bg-slate-700 text-white font-bold rounded-lg transition-transform transform hover:scale-105 border-b-4 border-slate-800 hover:border-slate-900"
          >
            Continue to Next Round
          </button>
        </div>
      </div>
    </div>
  );
};