import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';
import { SignalData } from '../../types/router';
import { SignalMeter } from '../ui/SignalMeter';

interface SignalCardProps {
  signalData: SignalData | null;
  isRefreshing: boolean;
  onRefresh: () => void;
  lastUpdate: Date | null;
}

export function SignalCard({
  signalData,
  isRefreshing,
  onRefresh,
  lastUpdate,
}: SignalCardProps) {
  if (!signalData) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Connecting to router...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Signal Status</Text>
        <Pressable
          onPress={onRefresh}
          disabled={isRefreshing}
          style={({ pressed }) => [
            styles.refreshButton,
            pressed && styles.refreshPressed,
          ]}
        >
          <MaterialIcons
            name="refresh"
            size={20}
            color={theme.colors.primary}
          />
        </Pressable>
      </View>

      <View style={styles.metersContainer}>
        <SignalMeter
          label="SINR (Quality)"
          value={signalData.sinr}
          unit="dB"
          type="sinr"
        />
        <SignalMeter
          label="RSRP (Strength)"
          value={signalData.rsrp}
          unit="dBm"
          type="rsrp"
        />
      </View>

      <View style={styles.grid}>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>PCI</Text>
          <Text style={styles.gridValue}>{signalData.pci}</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>EARFCN</Text>
          <Text style={styles.gridValue}>{signalData.earfcn}</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Band</Text>
          <Text style={styles.gridValue}>{signalData.band}</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Cell ID</Text>
          <Text style={styles.gridValue}>{signalData.cellId}</Text>
        </View>
      </View>

      {lastUpdate && (
        <Text style={styles.timestamp}>
          Updated: {lastUpdate.toLocaleTimeString()}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text,
  },
  refreshButton: {
    padding: theme.spacing.xs,
  },
  refreshPressed: {
    opacity: 0.6,
  },
  loading: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontSize: theme.fontSize.md,
  },
  metersContainer: {
    marginBottom: theme.spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  gridItem: {
    flex: 1,
    minWidth: '40%',
    backgroundColor: theme.colors.surfaceLight,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.md,
  },
  gridLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  gridValue: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  timestamp: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
});
