import axios from 'axios';
import { VITE_API_URL } from '../utils/constants.js';
import { useAuthStore, getAccessToken } from '../store/authStore.js';

export const api = axios.create({
  baseURL: VITE_API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshing = null;

api.interceptors.response.use(
  (response) => response,
  async (err) => {
    const { config, response } = err;
    if (
      response?.status !== 401 ||
      config._retried ||
      (config.url && config.url.includes('/auth/login')) ||
      (config.url && config.url.includes('/auth/register'))
    ) {
      throw err;
    }

    config._retried = true;

    // Single-flight refresh so concurrent 401s reuse the same promise
    refreshing ??= axios
      .post(`${VITE_API_URL}/auth/refresh`, {}, { withCredentials: true })
      .then((res) => res.data)
      .finally(() => {
        refreshing = null;
      });

    try {
      const data = await refreshing;
      useAuthStore.getState().setSession({
        user: data.user,
        accessToken: data.accessToken,
      });

      config.headers.Authorization = `Bearer ${data.accessToken}`;
      return api(config);
    } catch (refreshErr) {
      useAuthStore.getState().logout();
      throw refreshErr;
    }
  },
);
