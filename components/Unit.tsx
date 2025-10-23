
import React from 'react';
import type { UnitStats, Build } from '../types';

interface UnitProps {
  name: string;
  stats: UnitStats;
  currentHp: number;
  build: Build;
  isPlayer: boolean;
}

const StatDisplay: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="text-sm">
    <span className="font-semibold text-slate-400">{label}: </span>
    <span className="text-slate-200 font-medium">{value}</span>
  </div>
);

export const Unit: React.FC<UnitProps> = ({ name, stats, currentHp, build, isPlayer }) => {
  const healthPercentage = (currentHp / stats.hp) * 100;
  const healthBarColor = healthPercentage > 50 ? 'bg-green-400' : healthPercentage > 20 ? 'bg-yellow-400' : 'bg-red-500';

  const borderGlow = isPlayer 
    ? 'border-cyan-500 shadow-[0_0_15px_rgba(0,255,255,0.4)]' 
    : 'border-red-500 shadow-[0_0_15px_rgba(255,0,0,0.4)]';
    
  const backgroundGradient = isPlayer
    ? 'bg-gradient-to-br from-cyan-900/30 to-slate-900'
    : 'bg-gradient-to-br from-red-900/30 to-slate-900';

  return (
    <div className={`flex flex-col items-center p-4 border-2 rounded-lg shadow-lg w-72 ${borderGlow} ${backgroundGradient} backdrop-blur-sm`}>
      <h3 className="text-2xl font-bold font-orbitron mb-2 text-slate-100">{name}</h3>
      <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-3 border-4 ${isPlayer ? 'border-cyan-700' : 'border-red-700'}`}>
        <span className="text-5xl font-mono">{isPlayer ? 'P' : 'A'}</span>
      </div>
      
      {/* Health Bar */}
      <div className="w-full bg-slate-700 rounded-full h-5 mb-2 border-2 border-slate-600 p-0.5">
        <div className={`${healthBarColor} h-full rounded-full transition-all duration-300 flex items-center justify-end`}>
            <div className="h-full w-1/2 bg-white/20 rounded-full blur-[2px]"></div>
        </div>
      </div>
      <div className="text-center font-bold text-md mb-4">{Math.ceil(currentHp)} / {stats.hp}</div>

      {/* Stats */}
      <div className="w-full grid grid-cols-2 gap-x-4 gap-y-1 mb-4 bg-slate-900/50 p-2 rounded-md border border-slate-700">
        <StatDisplay label="ATK" value={stats.attackDamage} />
        <StatDisplay label="ASPD" value={stats.attackSpeed.toFixed(2)} />
        <StatDisplay label="ARM" value={stats.armor} />
        <StatDisplay label="CRIT" value={`${(stats.critChance * 100).toFixed(0)}%`} />
      </div>

      {/* Items */}
      <div className="flex space-x-2">
        {build.map((item) => (
          <div key={item.id} className="p-2 bg-slate-800 border border-slate-600 rounded-lg shadow-md" title={item.name}>
            <item.icon className="w-8 h-8 text-cyan-400" />
          </div>
        ))}
        {Array.from({ length: 3 - build.length }).map((_, i) => (
           <div key={`empty-${i}`} className="p-2 bg-slate-800/50 border border-dashed border-slate-600 rounded-lg w-[48px] h-[48px]"></div>
        ))}
      </div>
    </div>
  );
};