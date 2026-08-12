import { useState } from 'react';
import { registerRequest } from '../model/authApi';
import { useAuthStore } from '../../../store/authStore';
import { useOnboardingStore } from '../../../store/onboardingStore';

export function useRegisterViewModel() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setAuth = useAuthStore((s) => s.setAuth);

  const register = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const survey = useOnboardingStore.getState();
      console.log('SURVEY DATA AT REGISTER:', JSON.stringify(survey));
      const { accessToken, user } = await registerRequest({
        email,
        username,
        password,
        preferredName: survey.preferredName || undefined,
        goals: survey.goals.length ? survey.goals : undefined,
        habits: survey.habits.length ? survey.habits : undefined,
        mealPrepFrequency: survey.mealPrepFrequency || undefined,
        wantsMealPlan: survey.wantsMealPlan ?? undefined,
        activityType: survey.activityType || undefined,
      });
      await setAuth(accessToken, user);
    } catch (err: any) {
      const messages = err?.response?.data?.message;
      setError(Array.isArray(messages) ? messages.join('\n') : messages ?? 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return { email, setEmail, username, setUsername, password, setPassword, isLoading, error, register };
}