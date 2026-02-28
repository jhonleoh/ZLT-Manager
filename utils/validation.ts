/**
 * Input validation utilities for router configuration values.
 */

const IP_REGEX = /^(\d{1,3}\.){3}\d{1,3}$/;

/**
 * Validates an IPv4 address string.
 * Returns an error message or null if valid.
 */
export function validateIPAddress(ip: string): string | null {
  if (!ip.trim()) return 'IP address is required';

  if (!IP_REGEX.test(ip)) return 'Invalid IP format (e.g. 192.168.1.1)';

  const octets = ip.split('.').map(Number);
  for (const octet of octets) {
    if (octet < 0 || octet > 255) return 'Each octet must be 0–255';
  }

  return null;
}

/**
 * Validates PCI (Physical Cell ID) — integer 0‑503 for LTE.
 */
export function validatePCI(pci: string): string | null {
  if (!pci.trim()) return 'PCI is required';
  const num = Number(pci);
  if (!Number.isInteger(num) || num < 0 || num > 503) {
    return 'PCI must be 0–503';
  }
  return null;
}

/**
 * Validates EARFCN — positive integer up to 262143 (LTE range).
 */
export function validateEARFCN(earfcn: string): string | null {
  if (!earfcn.trim()) return 'EARFCN is required';
  const num = Number(earfcn);
  if (!Number.isInteger(num) || num < 0 || num > 262143) {
    return 'EARFCN must be 0–262143';
  }
  return null;
}

/**
 * Validates a non-empty string field.
 */
export function validateRequired(value: string, fieldName: string): string | null {
  if (!value.trim()) return `${fieldName} is required`;
  return null;
}
