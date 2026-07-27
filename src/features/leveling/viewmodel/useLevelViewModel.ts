import { useEffect, useState, useCallback } from 'react';
import { fetchProfileSummary, ProfileSummary } from '../model/levelingApi';

export function useLevelViewModel() {
  const [profile, setProfile] = useState<ProfileSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await fetchProfileSummary();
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