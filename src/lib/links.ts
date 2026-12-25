export function localUrl(path: string): string {
  if (!/^\/(?!\/)/.test(path) || /[\\\x00-\x1f]/.test(path)) throw new Error('Invalid site path');
  const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
  return base && (path === base || path.startsWith(base + '/') || path.startsWith(base + '#') || path.startsWith(base + '?')) ? path : base + path;
}
