/**
 * Role constants for the application
 */

export const ROLE_LABELS: Record<string, string> = {
  admin: 'מנהל',
  agent: 'נציג',
  customer: 'לקוח'
} as const;

export const ROLE_COLORS: Record<string, 'default' | 'primary' | 'error'> = {
  admin: 'error',
  agent: 'primary',
  customer: 'default'
} as const;

export type UserRole = 'admin' | 'agent' | 'customer';
