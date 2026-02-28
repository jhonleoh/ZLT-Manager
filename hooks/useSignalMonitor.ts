import { useState, useEffect, useCallback, useRef } from 'react';
import { SignalData } from '../types/router';
import { RouterApiService } from '../services/routerApi';

const REFRESH_INTERVAL = 5000;
const MAX_CONSECUTIVE_ERRORS = 5;
const ERROR_BACKOFF_INTERVAL = 15000;

export function useSignalMonitor(routerApi: RouterApiService | null) {
  const [signalData, setSignalData] = useState<SignalData | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [errorCount, setErrorCount] = useState(0);
  const [connectionLost, setConnectionLost] = useState(false);
  const errorCountRef = useRef(0);

  const fetchSignal = useCallback(async () => {
    if (!routerApi) return;

    setIsRefreshing(true);
    try {
      const data = await routerApi.getSignalData();
      setSignalData(data);
      setLastUpdate(new Date());
      errorCountRef.current = 0;
      setErrorCount(0);
      setConnectionLost(false);
    } catch (error) {
      errorCountRef.current += 1;
      setErrorCount(errorCountRef.current);
      if (errorCountRef.current >= MAX_CONSECUTIVE_ERRORS) {
        setConnectionLost(true);
      }
    } finally {
      setIsRefreshing(false);
    }
  }, [routerApi]);

  useEffect(() => {
    if (!routerApi) {
      setSignalData(null);
      setErrorCount(0);
      errorCountRef.current = 0;
      setConnectionLost(false);
      return;
    }

    fetchSignal();

    // Use longer interval after repeated errors
    const getInterval = () =>
      errorCountRef.current >= MAX_CONSECUTIVE_ERRORS
        ? ERROR_BACKOFF_INTERVAL
        : REFRESH_INTERVAL;

    const interval = setInterval(() => {
      fetchSignal();
    }, getInterval());

    return () => clearInterval(interval);
  }, [routerApi, fetchSignal]);

  return {
    signalData,
    isRefreshing,
    lastUpdate,
    errorCount,
    connectionLost,
    refresh: fetchSignal,
  };
}
