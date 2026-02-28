import * as SecureStore from 'expo-secure-store';
import { RouterCredentials } from '@/types/router';

const CREDENTIALS_KEY = 'zlt_router_credentials';

/**
 * Saves router credentials securely on-device.
 */
export async function saveCredentials(credentials: RouterCredentials): Promise<void> {
  try {
    await SecureStore.setItemAsync(CREDENTIALS_KEY, JSON.stringify(credentials));
  } catch {
    // Silently fail — the app still works without persistence
  }
}

/**
 * Loads previously saved credentials, or returns null.
 */
export async function loadCredentials(): Promise<RouterCredentials | null> {
  try {
    const raw = await SecureStore.getItemAsync(CREDENTIALS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RouterCredentials;
  } catch {
    return null;
  }
}

/**
 * Removes stored credentials.
 */
export async function clearCredentials(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(CREDENTIALS_KEY);
  } catch {
    // Silently fail
  }
}
