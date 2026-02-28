import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../constants/theme';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { validatePCI, validateEARFCN } from '../../utils/validation';

interface FrequencyLockCardProps {
  onLockFrequency: (pci: string, earfcn: string) => void;
  onUnlockFrequency: () => void;
  isExecuting: boolean;
}

export function FrequencyLockCard({
  onLockFrequency,
  onUnlockFrequency,
  isExecuting,
}: FrequencyLockCardProps) {
  const [pci, setPci] = useState('');
  const [earfcn, setEarfcn] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleLock = () => {
    const pciErr = validatePCI(pci);
    if (pciErr) { setValidationError(pciErr); return; }
    const earfcnErr = validateEARFCN(earfcn);
    if (earfcnErr) { setValidationError(earfcnErr); return; }
    setValidationError(null);
    onLockFrequency(pci, earfcn);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frequency & Tower Lock</Text>
      <Text style={styles.warning}>⚠️ Router will reboot after locking</Text>

      <Input
        label="PCI (Physical Cell ID)"
        value={pci}
        onChangeText={setPci}
        placeholder="e.g., 123"
        keyboardType="numeric"
      />

      <Input
        label="EARFCN (Frequency ID)"
        value={earfcn}
        onChangeText={setEarfcn}
        placeholder="e.g., 1850"
        keyboardType="numeric"
      />

      {validationError && (
        <Text style={styles.validationError}>{validationError}</Text>
      )}

      <View style={styles.buttonRow}>
        <View style={styles.buttonHalf}>
          <Button
            title="Lock Tower"
            onPress={handleLock}
            disabled={!pci || !earfcn || isExecuting}
            loading={isExecuting}
          />
        </View>
        <View style={styles.buttonHalf}>
          <Button
            title="Unlock"
            onPress={onUnlockFrequency}
            variant="secondary"
            disabled={isExecuting}
          />
        </View>
      </View>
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
    marginBottom: theme.spacing.sm,
  },
  warning: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.warning,
    marginBottom: theme.spacing.md,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  buttonHalf: {
    flex: 1,
  },
  validationError: {
    color: theme.colors.error,
    fontSize: theme.fontSize.sm,
    marginBottom: theme.spacing.sm,
  },
});
