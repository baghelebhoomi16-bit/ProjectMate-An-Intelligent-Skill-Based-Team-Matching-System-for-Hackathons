import { useEffect, useState } from 'react';
import { socketClient } from '../services/socketClient.js';
import { useAuthStore } from '../store/authStore.js';

export function useSocket() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (accessToken) {
      const s = socketClient.connect();
      setSocket(s);
    } else {
      socketClient.disconnect();
      setSocket(null);
    }
  }, [accessToken]);

  return socket;
}
