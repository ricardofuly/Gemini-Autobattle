
import type { UnitStats, Build, BattleResult } from '../types';
import { BASE_UNIT_STATS } from '../constants';

export const calculateStats = (build: Build): UnitStats => {
  const finalStats: UnitStats = { ...BASE_UNIT_STATS };

  for (const item of build) {
    for (const key in item.stats) {
      const statKey = key as keyof UnitStats;
      if (finalStats[statKey] !== undefined) {
        (finalStats[statKey] as number) += (item.stats[statKey] || 0) as number;
      }
    }
  }

  return finalStats;
};

export const simulateBattle = (playerBuild: Build, aiBuild: Build): BattleResult => {
  const playerStats = calculateStats(playerBuild);
  const aiStats = calculateStats(aiBuild);

  let playerCurrentHp = playerStats.hp;
  let aiCurrentHp = aiStats.hp;
  let time = 0;
  let playerAttackCd = 1 / playerStats.attackSpeed;
  let aiAttackCd = 1 / aiStats.attackSpeed;
  let playerNextAttack = 0;
  let aiNextAttack = 0;

  const log: string[] = [];
  log.push('Battle starts!');
  log.push(`Player HP: ${playerCurrentHp.toFixed(0)}, AI HP: ${aiCurrentHp.toFixed(0)}`);
  
  while (playerCurrentHp > 0 && aiCurrentHp > 0) {
    if (playerNextAttack <= time) {
      let damage = playerStats.attackDamage;
      const isCrit = Math.random() < playerStats.critChance;
      if (isCrit) {
        damage *= playerStats.critDamage;
      }
      const mitigatedDamage = damage * (100 / (100 + aiStats.armor));
      aiCurrentHp -= mitigatedDamage;
      log.push(`Player attacks for ${mitigatedDamage.toFixed(0)} damage.${isCrit ? ' (CRIT!)' : ''} AI HP is now ${aiCurrentHp.toFixed(0)}.`);
      playerNextAttack += playerAttackCd;
    }
    if (aiCurrentHp <= 0) break;

    if (aiNextAttack <= time) {
      let damage = aiStats.attackDamage;
      const isCrit = Math.random() < aiStats.critChance;
      if (isCrit) {
        damage *= aiStats.critDamage;
      }
      const mitigatedDamage = damage * (100 / (100 + playerStats.armor));
      playerCurrentHp -= mitigatedDamage;
      log.push(`AI attacks for ${mitigatedDamage.toFixed(0)} damage.${isCrit ? ' (CRIT!)' : ''} Player HP is now ${playerCurrentHp.toFixed(0)}.`);
      aiNextAttack += aiAttackCd;
    }
    
    time += 0.01; // Advance time
  }

  const winner = playerCurrentHp > 0 ? 'PLAYER' : 'AI';
  log.push(`${winner} wins the battle!`);
  
  return { winner, log };
};
