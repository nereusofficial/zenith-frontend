import { useState } from 'react';
import { registerRequest } from '../model/authApi';
import { useAuthStore } from '../../../store/authStore';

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
      const { accessToken, user } = await registerRequest({ email, username, password });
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