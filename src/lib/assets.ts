/**
 * Resolves public asset paths (e.g. "/images/...", "/brand/...", "/docs/...")
 * against Vite's BASE_URL so both local dev ("/") and GitHub Pages ("/frc1807/")
 * load every image, logo, and PDF reliably.
 */
export function assetUrl(path?: string): string {
  if (!path) return '';
  if (/^(?:https?:|mailto:|tel:|data:|#)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
