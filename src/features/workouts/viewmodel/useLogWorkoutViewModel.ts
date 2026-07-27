import { useState } from 'react';
import { logWorkoutRequest, LogWorkoutResult } from '../model/workoutsApi';

const CATEGORIES = ['strength', 'cardio', 'endurance', 'flexibility', 'recovery'];

export function useLogWorkoutViewModel() {
  const [category, setCategory] = useState('strength');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [reps, setReps] = useState('');
  const [sets, setSets] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logWorkout = async (): Promise<LogWorkoutResult | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await logWorkoutRequest({
        category,
        durationMinutes: durationMinutes ? parseInt(durationMinutes, 10) : undefined,
        reps: reps ? parseInt(reps, 10) : undefined,
        sets: sets ? parseInt(sets, 10) : undefined,
      });
      // reset form
      setDurationMinutes('');
      setReps('');
      setSets('');
      return result;
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Failed to log workout');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    categories: CATEGORIES,
    category,
    setCategory,
    durationMinutes,
    setDurationMinutes,
    reps,
    setReps,
    sets,
    setSets,
    isLoading,
    error,
    logWorkout,
  };
}