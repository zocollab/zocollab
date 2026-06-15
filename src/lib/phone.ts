// Phone helpers. Supabase phone auth requires E.164 format (e.g. +919876543210),
// and the number we send must match the dashboard "test phone number" exactly.

/** Default country calling code used when the user omits one. India (+91). */
export const DEFAULT_COUNTRY_CODE = '+91';

/**
 * Normalize a user-typed phone number to E.164.
 * - Strips spaces, dashes, parentheses.
 * - Keeps a leading '+' if present; otherwise prepends the default country code.
 *
 * Examples: "98765 43210" -> "+919876543210", "+1 (415) 555-0100" -> "+14155550100"
 */
export function toE164(input: string, defaultCc: string = DEFAULT_COUNTRY_CODE): string {
  const trimmed = input.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  return hasPlus ? `+${digits}` : `${defaultCc}${digits}`;
}
