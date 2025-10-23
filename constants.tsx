
import type { Item, UnitStats } from './types';

// SVG Icon Components
const SwordIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M20.707 2.293a1 1 0 0 0-1.414 0l-7 7-1.414-1.414a1 1 0 0 0-1.414 1.414L10.879 12l-1.72 1.72-2.474-2.475a1 1 0 0 0-1.414 1.414l2.474 2.475L3 19.879V21h1.121l4.242-4.242 2.475 2.474a1 1 0 0 0 1.414-1.414l-2.475-2.474 1.72-1.72 2.414 2.414a1 1 0 0 0 1.414-1.414L12 10.879l7-7a1 1 0 0 0 0-1.414Z"/></svg>
);

const ShieldIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-9.88 9.535c.299 5.373 4.223 9.71 9.38 10.413a1.001 1.001 0 0 0 .5.002c5.155-.703 9.079-5.04 9.379-10.415A10 10 0 0 0 12 2Z"/></svg>
);

const HeartIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.354a1 1 0 0 1-.379-.083A14.2 14.2 0 0 1 3.05 11.085 7.42 7.42 0 0 1 8.5 4a6.45 6.45 0 0 1 3.5 1.05A6.45 6.45 0 0 1 15.5 4a7.42 7.42 0 0 1 5.45 7.085 14.2 14.2 0 0 1-8.571 9.186A1 1 0 0 1 12 20.354Z"/></svg>
);

const DaggerIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="m20.284 6.2-4.484-4.484a1 1 0 0 0-1.414 0L4.93 11.172a1 1 0 0 0-.293.707v4.242a1 1 0 0 0 1 1h4.242a1 1 0 0 0 .707-.293l9.456-9.456a1 1 0 0 0 .242-1.172ZM9.08 15.08H7.16v-1.92l6-6L15.08 9.08Z"/></svg>
);

const BowIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M21.624 10.376a1 1 0 0 0-1.414.07L18.414 12l1.796 1.554a1 1 0 0 0 1.344-1.484ZM18 12.5a.5.5 0 0 1-.5-.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5a.5.5 0 0 1-.5.5ZM17 21a1 1 0 0 0 .894-.553l2-4A1 1 0 0 0 19 15H5a1 1 0 0 0-.894 1.447l2 4A1 1 0 0 0 7 21h10Zm-4.832-7.5H18c0-3.86-2.239-7-5-7s-5 3.14-5 7h4.168a1.5 1.5 0 1 1 0 1Z"/></svg>
);

const GloveIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19.467 11.43a1 1 0 0 0-.967.332L17 13.562V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v5.562l-1.5-1.8a1 1 0 0 0-.967-.332 1 1 0 0 0-.71.517l-1.5 2.6A1 1 0 0 0 8 13v6a1 1 0 0 0 1 1h7a1 1 0 0 0 .963-.713l1.5-3.5a1 1 0 0 0-.496-1.357Z"/></svg>
);

export const BASE_UNIT_STATS: UnitStats = {
  hp: 500,
  attackDamage: 50,
  attackSpeed: 1.0,
  armor: 20,
  critChance: 0.2,
  critDamage: 1.5,
};

export const ITEMS: Item[] = [
  {
    id: 'bf_sword',
    name: 'B.F. Sword',
    icon: SwordIcon,
    description: 'A very big sword.',
    stats: { attackDamage: 40 },
  },
  {
    id: 'giants_belt',
    name: "Giant's Belt",
    icon: HeartIcon,
    description: "A belt worn by giants. Makes you healthier.",
    stats: { hp: 350 },
  },
  {
    id: 'chain_vest',
    name: 'Chain Vest',
    icon: ShieldIcon,
    description: 'Increases armor.',
    stats: { armor: 40 },
  },
  {
    id: 'recurve_bow',
    name: 'Recurve Bow',
    icon: BowIcon,
    description: 'More attacks per second.',
    stats: { attackSpeed: 0.3 },
  },
  {
    id: 'sparring_gloves',
    name: 'Sparring Gloves',
    icon: GloveIcon,
    description: 'Higher chance to critically strike.',
    stats: { critChance: 0.2 },
  },
  {
    id: 'infinity_edge',
    name: 'Infinity Edge',
    icon: SwordIcon,
    description: 'Deal massive critical damage.',
    stats: { attackDamage: 20, critChance: 0.15, critDamage: 0.5 },
  },
  {
    id: 'warmogs_armor',
    name: "Warmog's Armor",
    icon: HeartIcon,
    description: 'Massive health boost.',
    stats: { hp: 800 },
  },
  {
    id: 'thornmail',
    name: 'Thornmail',
    icon: ShieldIcon,
    description: 'Heavy armor. Attackers take damage.',
    stats: { armor: 70 },
  },
  {
    id: 'rapid_firecannon',
    name: 'Rapid Firecannon',
    icon: BowIcon,
    description: 'Greatly increases attack speed.',
    stats: { attackSpeed: 0.6 },
  },
  {
    id: 'bloodthirster',
    name: 'Bloodthirster',
    icon: DaggerIcon,
    description: 'Life steal on attacks.',
    stats: { attackDamage: 30 },
  },
];

export const MAX_ITEMS_PER_BUILD = 3;
