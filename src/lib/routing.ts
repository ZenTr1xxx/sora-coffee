export type AppRoute = 'home' | 'not-found';

export function resolveRoute(pathname: string): AppRoute {
  const trimmed = pathname.trim();
  const normalized = trimmed.replace(/\/+$/, '');

  if (normalized === '' || normalized === '/index.html') {
    return 'home';
  }

  return 'not-found';
}
