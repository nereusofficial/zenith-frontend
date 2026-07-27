import { apiClient } from '../../../services/apiClient';

export interface LogWorkoutPayload {
  category?: string;
  durationMinutes?: number;
  reps?: number;
  sets?: number;
  weightKg?: number;
  caloriesBurned?: number;
}

export interface LogWorkoutResult {
  workoutLog: { id: string };
  user: { level: number; rank: string; currentXp: number; totalXp: number };
  leveledUp: boolean;
  xpGained: number;
}

export async function logWorkoutRequest(payload: LogWorkoutPayload): Promise<LogWorkoutResult> {
  const { data } = await apiClient.post<LogWorkoutResult>('/workouts', payload);
  return data;
}