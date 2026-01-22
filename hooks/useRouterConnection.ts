import { useState, useCallback } from 'react';
import { RouterCredentials, SignalData } from '../types/router';
import { RouterApiService } from '../services/routerApi';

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

  const disconnect = useCallback(() => {
    setRouterApi(null);
    setIsConnected(false);
    setError(null);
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
