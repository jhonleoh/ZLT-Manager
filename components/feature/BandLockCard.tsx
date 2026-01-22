import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';
import { BandOption } from '../../types/router';

interface BandLockCardProps {
  onLockBand: (bandId: string) => void;
  isExecuting: boolean;
}

const BANDS: BandOption[] = [
  { id: '3', name: 'Band 3', value: '1800 MHz', description: 'Urban coverage' },
  {
    id: '28',
    name: 'Band 28',
    value: '700 MHz',
    description: 'Wide coverage',
  },
  {
    id: '40',
    name: 'Band 40',
    value: '2300 MHz',
    description: 'High speed',
  },
  {
    id: '41',
    name: 'Band 41',
    value: '2500 MHz',
    description: 'Ultra speed',
  },
];

export function BandLockCard({ onLockBand, isExecuting }: BandLockCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Band Lock</Text>

      <View style={styles.bandGrid}>
        {BANDS.map((band) => (
          <Pressable
            key={band.id}
            onPress={() => onLockBand(band.id)}
            disabled={isExecuting}
            style={({ pressed }) => [
              styles.bandButton,
              pressed && styles.bandPressed,
              isExecuting && styles.bandDisabled,
            ]}
          >
            <View style={styles.bandIcon}>
              <MaterialIcons name="cell-tower" size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.bandName}>{band.name}</Text>
            <Text style={styles.bandValue}>{band.value}</Text>
            <Text style={styles.bandDesc}>{band.description}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => onLockBand('0')}
        disabled={isExecuting}
        style={({ pressed }) => [
          styles.autoButton,
          pressed && styles.autoPressed,
          isExecuting && styles.bandDisabled,
        ]}
      >
        <MaterialIcons name="settings-backup-restore" size={20} color={theme.colors.text} />
        <Text style={styles.autoText}>Auto Select (Unlock All)</Text>
      </Pressable>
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
  title: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  bandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  bandButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: theme.colors.surfaceLight,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  bandPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  bandDisabled: {
    opacity: 0.5,
  },
  bandIcon: {
    marginBottom: theme.spacing.sm,
  },
  bandName: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  bandValue: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  bandDesc: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  autoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  autoPressed: {
    opacity: 0.7,
  },
  autoText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    fontWeight: '500',
  },
});
