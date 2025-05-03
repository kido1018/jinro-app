// utils/roleAssignment.ts
import { Player } from '@/types';

const roles = [
  'werewolf', 'werewolf', 'werewolf',
  'madman', 'seer', 'medium', 'knight',
  'villager', 'villager', 'villager', 'villager', 'villager', 'villager'
];

export function assignRoles(players: Player[]): Player[] {
  const shuffledPlayers = [...players].sort(() => Math.random() - 0.5);
  const shuffledRoles = [...roles].sort(() => Math.random() - 0.5);

  return shuffledPlayers.map((p, i) => ({
    ...p,
    role: shuffledRoles[i]
  }));
}
