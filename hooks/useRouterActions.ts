import { useState, useCallback } from 'react';
import { RouterApiService } from '../services/routerApi';

export function useRouterActions(routerApi: RouterApiService | null) {
  const [isExecuting, setIsExecuting] = useState(false);

  const lockBand = useCallback(
    async (bandId: string) => {
      if (!routerApi) return { success: false, message: 'Not connected' };

      setIsExecuting(true);
      try {
        const success = await routerApi.lockBand(bandId);
        return {
          success,
          message: success ? 'Band locked successfully' : 'Lock failed',
        };
      } catch (error: any) {
        return { success: false, message: error.message };
      } finally {
        setIsExecuting(false);
      }
    },
    [routerApi]
  );

  const lockFrequency = useCallback(
    async (pci: string, earfcn: string) => {
      if (!routerApi) return { success: false, message: 'Not connected' };

      setIsExecuting(true);
      try {
        const success = await routerApi.lockFrequency(pci, earfcn);
        return {
          success,
          message: success
            ? 'Frequency locked. Router rebooting...'
            : 'Lock failed',
        };
      } catch (error: any) {
        return { success: false, message: error.message };
      } finally {
        setIsExecuting(false);
      }
    },
    [routerApi]
  );

  const unlockFrequency = useCallback(async () => {
    if (!routerApi) return { success: false, message: 'Not connected' };

    setIsExecuting(true);
    try {
      const success = await routerApi.unlockFrequency();
      return {
        success,
        message: success ? 'Unlocked. Router rebooting...' : 'Unlock failed',
      };
    } catch (error: any) {
      return { success: false, message: error.message };
    } finally {
      setIsExecuting(false);
    }
  }, [routerApi]);

  return {
    isExecuting,
    lockBand,
    lockFrequency,
    unlockFrequency,
  };
}
