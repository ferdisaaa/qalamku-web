import { getToken } from './authService';

const API_BASE = (
    import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
).replace(/\/+$/, '');

function extractErrorMessage(data, fallback) {
    if (!data?.message) return fallback;
    return Array.isArray(data.message) ? data.message[0] : data.message;
}

async function request(path, options = {}) {
    const token = getToken();
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
    };

    const res = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        const err = new Error(
            extractErrorMessage(data, `Permintaan gagal (${res.status}).`),
        );
        err.status = res.status;
        throw err;
    }

    return data;
}

export function getRoles() {
    return request('/roles');
}

export function createRole(payload) {
    return request('/roles', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

export function updateRole(id, payload) {
    return request(`/roles/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
    });
}

export function deleteRole(id) {
    return request(`/roles/${id}`, {
        method: 'DELETE',
    });
}