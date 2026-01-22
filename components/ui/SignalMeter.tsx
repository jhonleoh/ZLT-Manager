import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../constants/theme';

interface SignalMeterProps {
  label: string;
  value: string;
  unit: string;
  type: 'sinr' | 'rsrp';
}

export function SignalMeter({ label, value, unit, type }: SignalMeterProps) {
  const numValue = parseFloat(value);

  // Calculate percentage and color based on signal type
  const getSignalData = () => {
    if (type === 'sinr') {
      // SINR range: -20 to 30 dB
      const minVal = -20;
      const maxVal = 30;
      const percentage = Math.max(
        0,
        Math.min(100, ((numValue - minVal) / (maxVal - minVal)) * 100)
      );

      let color = theme.colors.signalPoor;
      let status = 'Poor';

      if (numValue >= 15) {
        color = theme.colors.signalGood;
        status = 'Excellent';
      } else if (numValue >= 5) {
        color = theme.colors.signalMedium;
        status = 'Good';
      }

      return { percentage, color, status };
    } else {
      // RSRP range: -140 to -40 dBm
      const minVal = -140;
      const maxVal = -40;
      const percentage = Math.max(
        0,
        Math.min(100, ((numValue - minVal) / (maxVal - minVal)) * 100)
      );

      let color = theme.colors.signalPoor;
      let status = 'Weak';

      if (numValue >= -80) {
        color = theme.colors.signalGood;
        status = 'Strong';
      } else if (numValue >= -100) {
        color = theme.colors.signalMedium;
        status = 'Medium';
      }

      return { percentage, color, status };
    }
  };

  const { percentage, color, status } = getSignalData();

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.status, { color }]}>{status}</Text>
      </View>

      <View style={styles.meterContainer}>
        <View style={styles.meterBackground}>
          <View
            style={[
              styles.meterFill,
              { width: `${percentage}%`, backgroundColor: color },
            ]}
          />
        </View>
        <View style={styles.valueContainer}>
          <Text style={styles.value}>{value}</Text>
          <Text style={styles.unit}>{unit}</Text>
        </View>
      </View>

      {/* Signal strength indicators */}
      <View style={styles.indicators}>
        {[20, 40, 60, 80, 100].map((mark) => (
          <View key={mark} style={styles.indicator}>
            <View
              style={[
                styles.indicatorBar,
                percentage >= mark && { backgroundColor: color },
              ]}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  label: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  status: {
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
  },
  meterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  meterBackground: {
    flex: 1,
    height: 32,
    backgroundColor: theme.colors.surfaceLight,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    borderRadius: theme.borderRadius.md,
    minWidth: 4,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    minWidth: 80,
  },
  value: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  unit: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    marginLeft: 2,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.xs,
    paddingHorizontal: 2,
  },
  indicator: {
    width: 2,
    height: 6,
  },
  indicatorBar: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.border,
    borderRadius: 1,
  },
});
