export function getDeviceId() {
  try {
    let id = localStorage.getItem("vestra_device_fp_v1");
    if (!id) {
      id = "DEV-" + Math.random().toString(36).slice(2, 10).toUpperCase() + Date.now().toString(36).toUpperCase();
      localStorage.setItem("vestra_device_fp_v1", id);
    }
    return id;
  } catch {
    return "DEV-UNKNOWN";
  }
}

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const BackendAPI = {
  health: () => apiRequest('/api/health'),
  auth: (payload) => apiRequest('/api/auth', { method: 'POST', body: payload }),
  getState: (token) => apiRequest('/api/state', { token }),
  autoVerifyDeposit: (token, payload) =>
    apiRequest('/api/deposits/auto-verify', {
      method: 'POST',
      token,
      body: { ...payload, providerStatus: 'SUCCESS' }
    }),
  allocateTranche: (token, payload) =>
    apiRequest('/api/allocations', { method: 'POST', token, body: payload }),
  requestWithdrawal: (token, payload) =>
    apiRequest('/api/withdrawals', { method: 'POST', token, body: payload }),
  addBeneficiary: (token, payload) =>
    apiRequest('/api/beneficiaries', { method: 'POST', token, body: payload }),
  verifyKyc: (token, payload) =>
    apiRequest('/api/kyc', { method: 'POST', token, body: payload }),
  updateSecurity: (token, payload) =>
    apiRequest('/api/security', { method: 'POST', token, body: payload })
};
