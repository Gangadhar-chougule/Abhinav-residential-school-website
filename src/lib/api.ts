// API client for making requests to our backend
const API_BASE = '';

interface ApiOptions extends RequestInit {
  data?: unknown;
}

export async function api<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { data, headers: customHeaders, ...restOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...restOptions,
    headers,
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

// Auth APIs
export const authApi = {
  login: (email: string, password: string) =>
    api('/api/auth/login', { method: 'POST', data: { email, password } }),
  verify: () => api('/api/auth/verify'),
  logout: () => api('/api/auth/logout', { method: 'POST' }),
};

// Content APIs
export const contentApi = {
  getAll: () => api('/api/content'),
  update: (key: string, value: string) =>
    api('/api/content', { method: 'PUT', data: { key, value } }),
};

// Staff APIs
export const staffApi = {
  getAll: () => api('/api/staff'),
  create: (data: unknown) => api('/api/staff', { method: 'POST', data }),
  update: (data: unknown) => api('/api/staff', { method: 'PUT', data }),
  delete: (id: string) => api(`/api/staff?id=${id}`, { method: 'DELETE' }),
};

// Announcement APIs
export const announcementApi = {
  getAll: (activeOnly = false) =>
    api(`/api/announcements${activeOnly ? '?active=true' : ''}`),
  create: (data: unknown) =>
    api('/api/announcements', { method: 'POST', data }),
  update: (data: unknown) =>
    api('/api/announcements', { method: 'PUT', data }),
  delete: (id: string) =>
    api(`/api/announcements?id=${id}`, { method: 'DELETE' }),
};

// Activity APIs
export const activityApi = {
  getAll: () => api('/api/activities'),
  create: (data: unknown) => api('/api/activities', { method: 'POST', data }),
  update: (data: unknown) => api('/api/activities', { method: 'PUT', data }),
  delete: (id: string) => api(`/api/activities?id=${id}`, { method: 'DELETE' }),
};
