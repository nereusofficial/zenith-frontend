import { useState } from 'react';
import { loginRequest } from '../model/authApi';
import { useAuthStore } from '../../../store/authStore';

export function useLoginViewModel() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setAuth = useAuthStore((s) => s.setAuth);

  const login = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { accessToken, user } = await loginRequest({ email, password });
      await setAuth(accessToken, user);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return { email, setEmail, password, setPassword, isLoading, error, login };
}