import { apiClient } from '../../../services/apiClient';

export interface ProfileSummary {
  id: string;
  username: string;
  level: number;
  currentXp: number;
  totalXp: number;
  rank: 'E' | 'D' | 'C' | 'B' | 'A' | 'S';
  xpForNextLevel: number;
  xpProgressPercent: number;
  stats: {
    strength: number;
    stamina: number;
    endurance: number;
    vitality: number;
    agility: number;
  };
}

export async function fetchProfileSummary(): Promise<ProfileSummary> {
  const { data } = await apiClient.get<ProfileSummary>('/stats/me');
  return data;
}