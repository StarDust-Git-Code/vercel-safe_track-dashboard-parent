const API_BASE = __DEV__
  ? 'http://10.0.2.2:5000/api/v1' // Android emulator -> host machine
  : 'https://your-production-server.com/api/v1';

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

export function getAuthToken(): string | null {
  return authToken;
}

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

/**
 * Make an authenticated API request to the Safe Track backend.
 */
export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const json = await res.json();

    if (!res.ok) {
      return { success: false, error: json.error || json.message || 'Request failed' };
    }

    return { success: true, data: json.data, message: json.message };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Network error';
    return { success: false, error: message };
  }
}

// ─── Auth ────────────────────────────────────────────────────
export const authApi = {
  login: (idToken: string) =>
    apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ idToken }) }),
  getProfile: () => apiFetch('/auth/profile'),
  logout: () => apiFetch('/auth/logout', { method: 'POST' }),
};

// ─── Parent ──────────────────────────────────────────────────
export const parentApi = {
  submitSchoolRequest: (data: Record<string, unknown>) =>
    apiFetch('/parent/request-school', { method: 'POST', body: JSON.stringify(data) }),
  getRequests: () => apiFetch('/parent/requests'),
  pairWatch: (data: Record<string, unknown>) =>
    apiFetch('/parent/watch/pair', { method: 'POST', body: JSON.stringify(data) }),
  createHomeFence: (data: Record<string, unknown>) =>
    apiFetch('/parent/geofence/home', { method: 'POST', body: JSON.stringify(data) }),
  saveRoute: (data: Record<string, unknown>) =>
    apiFetch('/parent/route', { method: 'POST', body: JSON.stringify(data) }),
};

// ─── Students ────────────────────────────────────────────────
export const studentApi = {
  getAll: () => apiFetch('/students'),
  getById: (id: string) => apiFetch(`/students/${id}`),
  getLive: (id: string) => apiFetch(`/students/${id}/live`),
  getHistory: (id: string) => apiFetch(`/students/${id}/history`),
};

// ─── Tracking ────────────────────────────────────────────────
export const trackingApi = {
  getLive: () => apiFetch('/tracking/live'),
  getStudentLocation: (id: string) => apiFetch(`/tracking/student/${id}`),
};

// ─── Alerts ──────────────────────────────────────────────────
export const alertApi = {
  getAll: () => apiFetch('/alerts'),
  getActive: () => apiFetch('/alerts/active'),
  acknowledge: (id: string) => apiFetch(`/alerts/${id}/read`, { method: 'PATCH' }),
  resolve: (id: string) => apiFetch(`/alerts/${id}/resolve`, { method: 'PATCH' }),
};

// ─── Routes ──────────────────────────────────────────────────
export const routeApi = {
  getByStudent: (id: string) => apiFetch(`/routes/student/${id}`),
  create: (data: Record<string, unknown>) =>
    apiFetch('/routes/create', { method: 'POST', body: JSON.stringify(data) }),
};

// ─── Geofences ───────────────────────────────────────────────
export const geofenceApi = {
  getByStudent: (id: string) => apiFetch(`/geofences/student/${id}`),
  create: (data: Record<string, unknown>) =>
    apiFetch('/geofences/create', { method: 'POST', body: JSON.stringify(data) }),
};

// ─── Notifications ───────────────────────────────────────────
export const notificationApi = {
  getAll: () => apiFetch('/notifications'),
  markAsRead: (ids: string[]) =>
    apiFetch('/notifications/read', { method: 'PATCH', body: JSON.stringify({ ids }) }),
};
