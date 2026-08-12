import { apiClient } from '../../../services/apiClient';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  username: string;
  password: string;
  preferredName?: string;
  goals?: string[];
  habits?: string[];
  mealPrepFrequency?: string;
  wantsMealPlan?: boolean;
  activityType?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: { id: string; email: string; username: string };
}

export async function loginRequest(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
  return data;
}

export async function registerRequest(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', payload);
  return data;
}