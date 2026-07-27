import { apiClient } from '../../../services/apiClient';

export interface QuestInstance {
  id: string;
  status: 'PENDING' | 'COMPLETED' | 'EXPIRED';
  progressValue: number;
  template: {
    title: string;
    description: string;
    xpReward: number;
    targetValue: number;
    unit: string;
  };
}

export interface CompleteQuestResult {
  user: { level: number; rank: string; currentXp: number; totalXp: number };
  leveledUp: boolean;
  xpGained: number;
}

export async function fetchTodaysQuests(): Promise<QuestInstance[]> {
  const { data } = await apiClient.get<QuestInstance[]>('/quests/today');
  return data;
}

export async function completeQuestRequest(questInstanceId: string): Promise<CompleteQuestResult> {
  const { data } = await apiClient.post<CompleteQuestResult>(`/quests/${questInstanceId}/complete`);
  return data;
}