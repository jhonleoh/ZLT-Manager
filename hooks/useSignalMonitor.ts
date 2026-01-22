import { useState, useEffect, useCallback } from 'react';
import { SignalData } from '../types/router';
import { RouterApiService } from '../services/routerApi';

const REFRESH_INTERVAL = 5000;

export function useSignalMonitor(routerApi: RouterApiService | null) {
  const [signalData, setSignalData] = useState<SignalData | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchSignal = useCallback(async () => {
    if (!routerApi) return;

    setIsRefreshing(true);
    try {
      const data = await routerApi.getSignalData();
      setSignalData(data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Signal fetch error:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [routerApi]);

  useEffect(() => {
    if (!routerApi) {
      setSignalData(null);
      return;
    }

    fetchSignal();
    const interval = setInterval(fetchSignal, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [routerApi, fetchSignal]);

  return {
    signalData,
    isRefreshing,
    lastUpdate,
    refresh: fetchSignal,
  };
}
import { useState, useEffect, useCallback } from 'react';
import { SignalData } from '../types/router';
import { RouterApiService } from '../services/routerApi';

const REFRESH_INTERVAL = 5000;

export function useSignalMonitor(routerApi: RouterApiService | null) {
  const [signalData, setSignalData] = useState<SignalData | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchSignal = useCallback(async () => {
    if (!routerApi) return;

    setIsRefreshing(true);
    try {
      const data = await routerApi.getSignalData();
      setSignalData(data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Signal fetch error:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [routerApi]);

  useEffect(() => {
    if (!routerApi) {
      setSignalData(null);
      return;
    }

    fetchSignal();
    const interval = setInterval(fetchSignal, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [routerApi, fetchSignal]);

  return {
    signalData,
    isRefreshing,
    lastUpdate,
    refresh: fetchSignal,
  };
}
