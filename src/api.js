// frontend/src/api.js
const BASE = 'http://127.0.0.1:5000/api';

function getToken() {
  return localStorage.getItem('hermind_token');
}

export async function api(url, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(BASE + url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data.detail ? `${data.error || res.statusText}: ${data.detail}` : (data.error || res.statusText);
    throw new Error(msg);
  }
  return data;
}

export async function apiFormData(url, formData, method = 'POST') {
  const token = getToken();
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(BASE + url, { method, body: formData, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data.detail ? `${data.error || res.statusText}: ${data.detail}` : (data.error || res.statusText);
    throw new Error(msg);
  }
  return data;
}

export const auth = {
  login: (email, password) => api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (body) => api('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
};

export const campuses = () => api('/campuses');

export const mood = {
  list: () => api('/mood'),
  add: (text_content) => api('/mood', { method: 'POST', body: JSON.stringify({ text_content }) }),
  addFace: (imageFile) => {
    const fd = new FormData();
    fd.append('image', imageFile);
    return apiFormData('/mood/face', fd);
  },
};

export const appointments = {
  list: () => api('/appointments'),
  create: (campus_id, scheduled_at, notes) =>
    api('/appointments', { method: 'POST', body: JSON.stringify({ campus_id, scheduled_at, notes }) }),
};

export const me = () => api('/me');
