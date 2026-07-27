import { apiClient } from '../../../services/apiClient';
import { ProfileSummary } from '../../leveling/model/levelingApi';

export async function fetchStats(): Promise<ProfileSummary> {
  const { data } = await apiClient.get<ProfileSummary>('/stats/me');
  return data;
}