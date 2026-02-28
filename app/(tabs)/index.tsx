import React from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import {
  LoginCard,
  SignalCard,
  BandLockCard,
  FrequencyLockCard,
} from '@/components';
import { useRouterConnection } from '@/hooks/useRouterConnection';
import { useSignalMonitor } from '@/hooks/useSignalMonitor';
import { useRouterActions } from '@/hooks/useRouterActions';
import { StatusToast } from '@/components/ui/StatusToast';
import { DisconnectBanner } from '@/components/ui/DisconnectBanner';

export default function HomeScreen() {
  const { isConnected, isLoading, error, routerApi, connect, disconnect } =
    useRouterConnection();
  const { signalData, isRefreshing, lastUpdate, refresh } =
    useSignalMonitor(routerApi);
  const { isExecuting, lockBand, lockFrequency, unlockFrequency } =
    useRouterActions(routerApi);

  const [toast, setToast] = React.useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLockBand = async (bandId: string) => {
    const result = await lockBand(bandId);
    showToast(result.message, result.success ? 'success' : 'error');
  };

  const handleLockFrequency = async (pci: string, earfcn: string) => {
    const result = await lockFrequency(pci, earfcn);
    showToast(result.message, result.success ? 'success' : 'error');
  };

  const handleUnlockFrequency = async () => {
    const result = await unlockFrequency();
    showToast(result.message, result.success ? 'success' : 'error');
  };

  const handleDisconnect = () => {
    Alert.alert('Disconnect', 'Are you sure you want to disconnect?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Disconnect',
        style: 'destructive',
        onPress: disconnect,
      },
    ]);
  };

  if (!isConnected) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loginContainer}>
          <LoginCard
            onConnect={connect}
            isLoading={isLoading}
            error={error}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <DisconnectBanner onDisconnect={handleDisconnect} />

        <SignalCard
          signalData={signalData}
          isRefreshing={isRefreshing}
          onRefresh={refresh}
          lastUpdate={lastUpdate}
        />

        <BandLockCard onLockBand={handleLockBand} isExecuting={isExecuting} />

        <FrequencyLockCard
          onLockFrequency={handleLockFrequency}
          onUnlockFrequency={handleUnlockFrequency}
          isExecuting={isExecuting}
        />
      </ScrollView>

      {toast && <StatusToast message={toast.message} type={toast.type} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl * 2,
  },
});
