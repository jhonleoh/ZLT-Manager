import { useState, useCallback } from 'react';
import { RouterCredentials } from '../types/router';
import { RouterApiService } from '../services/routerApi';
import { saveCredentials, clearCredentials } from '../services/credentialStore';

export function useRouterConnection() {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [routerApi, setRouterApi] = useState<RouterApiService | null>(null);

  const connect = useCallback(async (credentials: RouterCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      const api = new RouterApiService(credentials);
      const success = await api.login();

      if (success) {
        setRouterApi(api);
        setIsConnected(true);
        // Persist credentials for next launch
        await saveCredentials(credentials);
        return true;
      } else {
        setError('Login failed. Check credentials.');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Connection failed');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const disconnect = useCallback(async () => {
    setRouterApi(null);
    setIsConnected(false);
    setError(null);
    await clearCredentials();
  }, []);

  return {
    isConnected,
    isLoading,
    error,
    routerApi,
    connect,
    disconnect,
  };
}
