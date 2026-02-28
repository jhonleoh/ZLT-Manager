import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../constants/theme';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { RouterCredentials } from '../../types/router';
import { validateIPAddress, validateRequired } from '../../utils/validation';
import { loadCredentials } from '../../services/credentialStore';

interface LoginCardProps {
  onConnect: (credentials: RouterCredentials) => void;
  isLoading: boolean;
  error: string | null;
}

export function LoginCard({ onConnect, isLoading, error }: LoginCardProps) {
  const [ip, setIp] = useState('192.168.254.254');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Restore saved credentials on mount
  useEffect(() => {
    loadCredentials().then((saved) => {
      if (saved) {
        setIp(saved.ip);
        setUsername(saved.username);
        setPassword(saved.password);
      }
    });
  }, []);

  const handleConnect = () => {
    const ipErr = validateIPAddress(ip);
    if (ipErr) { setValidationError(ipErr); return; }
    const userErr = validateRequired(username, 'Username');
    if (userErr) { setValidationError(userErr); return; }
    const passErr = validateRequired(password, 'Password');
    if (passErr) { setValidationError(passErr); return; }
    setValidationError(null);
    onConnect({ ip, username, password });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>ZLT S10G Control</Text>
        <Text style={styles.subtitle}>Router Configuration Tool</Text>
      </View>

      <Input
        label="Router IP Address"
        value={ip}
        onChangeText={setIp}
        placeholder="192.168.254.254"
      />

      <Input
        label="Username"
        value={username}
        onChangeText={setUsername}
        placeholder="admin"
      />

      <Input
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="admin"
        secureTextEntry
      />

      {(validationError || error) && (
        <Text style={styles.error}>{validationError || error}</Text>
      )}

      <Button
        title="Connect to Router"
        onPress={handleConnect}
        loading={isLoading}
        disabled={!ip || !username || !password}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  error: {
    color: theme.colors.error,
    fontSize: theme.fontSize.sm,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
});
