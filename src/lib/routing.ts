export type AppRoute = 'home' | 'not-found';

export function resolveRoute(pathname: string, baseUrl = '/'): AppRoute {
  const normalizedBase = baseUrl.trim().replace(/\/+$/, '');
  const trimmedPath = pathname.trim().replace(/\/+$/, '');

  let relativePath = trimmedPath;
  if (normalizedBase && normalizedBase !== '') {
    if (trimmedPath === normalizedBase) {
      relativePath = '';
    } else if (trimmedPath.startsWith(`${normalizedBase}/`)) {
      relativePath = trimmedPath.slice(normalizedBase.length);
    } else {
      return 'not-found';
    }
  }

  if (relativePath === '' || relativePath === '/index.html') {
    return 'home';
  }

  return 'not-found';
}
