import { useEffect, useState, useCallback } from 'react';
import { fetchStats } from '../model/statsApi';
import { ProfileSummary } from '../../leveling/model/levelingApi';

export function useStatsViewModel() {
  const [profile, setProfile] = useState<ProfileSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchStats();
      setProfile(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { profile, isLoading, reload: load };
}