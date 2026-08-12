import axios from 'axios';
import * as Keychain from 'react-native-keychain';

// Android emulator needs 10.0.2.2, iOS simulator can use localhost,
// physical device needs your machine's LAN IP (e.g. 192.168.x.x)
const BASE_URL = 'http://localhost:3000';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

apiClient.interceptors.request.use(async (config) => {
  const credentials = await Keychain.getGenericPassword();
  if (credentials) {
    config.headers.Authorization = `Bearer ${credentials.password}`;
  }
  return config;
});