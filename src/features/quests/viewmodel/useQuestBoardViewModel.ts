import { useEffect, useState, useCallback } from 'react';
import { fetchTodaysQuests, completeQuestRequest, QuestInstance, CompleteQuestResult } from '../model/questsApi';

export function useQuestBoardViewModel() {
  const [quests, setQuests] = useState<QuestInstance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchTodaysQuests();
      setQuests(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const completeQuest = async (id: string): Promise<CompleteQuestResult> => {
    const result = await completeQuestRequest(id);
    await load();
    return result;
  };

  return { quests, isLoading, completeQuest, reload: load };
}