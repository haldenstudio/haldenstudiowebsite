export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCanonicalUrl(baseUrl: string, pathname: string): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedPath = pathname === '/' ? '' : `/${pathname.replace(/^\/+/, '')}`;
  return `${normalizedBase}${normalizedPath}` || '/';
}
