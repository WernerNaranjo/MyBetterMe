const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:7117').replace(/\/+$/, '');

export function apiFetch(path, options, accessToken) {
  const url = `${apiUrl}/api${path}`;
  if (!accessToken) return options ? fetch(url, options) : fetch(url);

  return fetch(url, {
    ...options,
    headers: { ...options?.headers, Authorization: `Bearer ${accessToken}` },
  });
}
