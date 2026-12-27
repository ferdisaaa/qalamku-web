const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(
    /\/+$/,
    '',
);

const TOKEN_KEY = 'qalamku_admin_token';
const USER_KEY = 'qalamku_admin_user';

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
    const raw = localStorage.getItem(USER_KEY);
    try {
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

function extractErrorMessage(data, fallback) {
    if (!data?.message) return fallback;
    return Array.isArray(data.message) ? data.message[0] : data.message;
}

export async function loginAdmin(email, password) {
    const res = await fetch(`${API_BASE}/auth/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(extractErrorMessage(data, 'Email atau kata sandi salah.'));
    }

    const token = data?.access_token || data?.accessToken;
    if (!token || !data?.user) {
        throw new Error('Format respons login dari server tidak sesuai.');
    }

    saveSession(token, data.user);
    return data;
}

export async function fetchCurrentAdmin() {
    const token = getToken();
    if (!token) throw new Error('Token tidak ditemukan.');

    const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
        clearSession();
        throw new Error('Sesi berakhir atau tidak valid.');
    }

    return res.json();
}