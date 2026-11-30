export function safeReturnUrl(raw: string | null, fallback = '/account'): string {
  return raw && raw.startsWith('/') && !raw.startsWith('//') ? raw : fallback;
}