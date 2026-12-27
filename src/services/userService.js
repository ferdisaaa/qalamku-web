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

export function getUsers({ page = 1, limit = 10, search = '', roleId = '' } = {}) {
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', String(limit));
    if (search.trim()) params.set('search', search.trim());
    if (roleId !== '' && roleId !== null && roleId !== undefined) {
        params.set('roleId', String(roleId));
    }

    return request(`/users?${params.toString()}`);
}

export function getUserById(id) {
    return request(`/users/${id}`);
}

export function createUser(payload) {
    return request('/users', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

export function updateUser(id, payload) {
    return request(`/users/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
    });
}

export function deleteUser(id) {
    return request(`/users/${id}`, {
        method: 'DELETE',
    });
}