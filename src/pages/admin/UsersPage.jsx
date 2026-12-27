import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    ChevronRight,
    Pencil,
    Plus,
    Search,
    Trash2,
    X,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { clearSession, getStoredUser } from '../../services/authService';
import { getRoles } from '../../services/roleService';
import {
    createUser,
    deleteUser,
    getUsers,
    updateUser,
} from '../../services/userService';

const LIMIT = 10;
const SKILL_LEVELS = ['Pemula', 'Menengah', 'Mahir'];

function formatDate(value) {
    if (!value) return '-';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

export default function UsersPage() {
    const navigate = useNavigate();
    const currentUser = getStoredUser();

    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        password: '',
        roleId: '',
        skillLevel: 'Pemula',
        isActive: true,
    });
    const [formError, setFormError] = useState('');
    const [saving, setSaving] = useState(false);

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const handleAuthError = useCallback(
        (err) => {
            if (err?.status === 401 || err?.status === 403) {
                clearSession();
                navigate('/login', { replace: true });
                return true;
            }
            return false;
        },
        [navigate],
    );

    // Debounce pencarian (skip saat nilai sama agar tidak fetch dua kali saat awal render)
    useEffect(() => {
        if (searchInput === search) return;
        const timer = setTimeout(() => {
            setLoading(true);
            setPage(1);
            setSearch(searchInput);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput, search]);

    useEffect(() => {
        let active = true;
        async function loadRoles() {
            try {
                const res = await getRoles();
                if (active) setRoles(Array.isArray(res) ? res : res?.data || []);
            } catch (err) {
                if (active) handleAuthError(err);
            }
        }
        loadRoles();
        return () => {
            active = false;
        };
    }, [handleAuthError]);

    useEffect(() => {
        let active = true;

        async function fetchUsers() {
            try {
                const res = await getUsers({
                    page,
                    limit: LIMIT,
                    search,
                    roleId: roleFilter,
                });
                if (!active) return;

                const list = res?.data || [];
                const totalCount = res?.meta?.total ?? list.length;
                const pages =
                    res?.meta?.totalPages ?? Math.max(1, Math.ceil(totalCount / LIMIT));
                setUsers(list);
                setTotal(totalCount);
                setTotalPages(pages);
                setError('');
            } catch (err) {
                if (!active) return;
                if (!handleAuthError(err)) {
                    setError(err.message || 'Gagal memuat data user.');
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        fetchUsers();
        return () => {
            active = false;
        };
    }, [page, search, roleFilter, handleAuthError]);

    const loadUsers = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await getUsers({
                page,
                limit: LIMIT,
                search,
                roleId: roleFilter,
            });

            const list = res?.data || [];
            const totalCount = res?.meta?.total ?? list.length;
            const pages =
                res?.meta?.totalPages ?? Math.max(1, Math.ceil(totalCount / LIMIT));
            setUsers(list);
            setTotal(totalCount);
            setTotalPages(pages);
        } catch (err) {
            if (!handleAuthError(err)) {
                setError(err.message || 'Gagal memuat data user.');
            }
        } finally {
            setLoading(false);
        }
    }, [page, search, roleFilter, handleAuthError]);

    function openCreateModal() {
        const defaultUserRole = roles.find((r) => r.name === 'user');
        setEditingUser(null);
        setForm({
            fullName: '',
            email: '',
            password: '',
            roleId: defaultUserRole?.id ? String(defaultUserRole.id) : '',
            skillLevel: 'Pemula',
            isActive: true,
        });
        setFormError('');
        setModalOpen(true);
    }

    function openEditModal(u) {
        const currentRoleId = u.roleId ?? u.role?.id ?? '';
        setEditingUser(u);
        setForm({
            fullName: u.fullName || '',
            email: u.email || '',
            password: '',
            roleId: currentRoleId ? String(currentRoleId) : '',
            skillLevel: u.skillLevel || 'Pemula',
            isActive: Boolean(u.isActive ?? true),
        });
        setFormError('');
        setModalOpen(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setFormError('');

        if (!form.fullName.trim()) {
            setFormError('Nama lengkap wajib diisi.');
            return;
        }
        if (!editingUser && form.password.length < 8) {
            setFormError('Kata sandi minimal 8 karakter untuk akun baru.');
            return;
        }
        if (editingUser && form.password && form.password.length < 8) {
            setFormError('Kata sandi baru minimal 8 karakter.');
            return;
        }
        if (!form.roleId) {
            setFormError('Role wajib dipilih.');
            return;
        }

        const payload = {
            fullName: form.fullName.trim(),
            email: form.email.trim(),
            roleId: Number(form.roleId),
            skillLevel: form.skillLevel,
            isActive: form.isActive,
        };
        if (form.password) payload.password = form.password;

        setSaving(true);
        try {
            if (editingUser) {
                await updateUser(editingUser.id, payload);
            } else {
                await createUser(payload);
            }
            setModalOpen(false);
            await loadUsers();
        } catch (err) {
            if (!handleAuthError(err)) {
                setFormError(err.message || 'Gagal menyimpan data user.');
            }
        } finally {
            setSaving(false);
        }
    }

    async function handleConfirmDelete() {
        if (!deleteTarget) return;
        setDeleting(true);
        setError('');
        try {
            await deleteUser(deleteTarget.id);
            setDeleteTarget(null);
            await loadUsers();
        } catch (err) {
            if (!handleAuthError(err)) {
                setError(err.message || 'Gagal menonaktifkan user.');
                setDeleteTarget(null);
            }
        } finally {
            setDeleting(false);
        }
    }

    const isEditingSelf = editingUser && editingUser.id === currentUser?.id;

    return (
        <AdminLayout
            title="Manajemen User"
            subtitle={`Total ${total} akun terdaftar.`}
            actions={
                <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD028] border-2 border-[#2B193D] text-xs lg:text-sm font-extrabold text-[#2B193D] shadow-[0_3px_0_#2B193D] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                >
                    <Plus size={16} />
                    Tambah User
                </button>
            }
        >
            {/* Filter Bar */}
            <div className="mb-4 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2B193D]/45"
                    />
                    <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Cari nama atau email..."
                        className="w-full rounded-xl bg-white border border-[#2B193D]/20 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                    />
                </div>
                <select
                    value={roleFilter}
                    onChange={(e) => {
                        setLoading(true);
                        setPage(1);
                        setRoleFilter(e.target.value);
                    }}
                    className="rounded-xl bg-white border border-[#2B193D]/20 px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                >
                    <option value="">Semua Role</option>
                    {roles.map((r) => (
                        <option key={r.id} value={r.id}>
                            {r.name}
                        </option>
                    ))}
                </select>
            </div>

            {error && (
                <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="bg-white rounded-2xl border-2 border-[#2B193D]/15 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-[#FFF4C8]/70 border-b border-[#2B193D]/10 text-xs uppercase tracking-wider text-[#2B193D]/70">
                            <tr>
                                <th className="px-5 py-3.5 font-extrabold">Nama & Email</th>
                                <th className="px-5 py-3.5 font-extrabold">Role</th>
                                <th className="px-5 py-3.5 font-extrabold">Level</th>
                                <th className="px-5 py-3.5 font-extrabold">Status</th>
                                <th className="px-5 py-3.5 font-extrabold">Terdaftar</th>
                                <th className="px-5 py-3.5 font-extrabold text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2B193D]/10">
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-5 py-10 text-center text-[#2B193D]/60"
                                    >
                                        Memuat data user...
                                    </td>
                                </tr>
                            ) : users.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-5 py-10 text-center text-[#2B193D]/60"
                                    >
                                        Tidak ada user yang cocok dengan filter.
                                    </td>
                                </tr>
                            ) : (
                                users.map((u) => {
                                    const roleName =
                                        typeof u.role === 'string'
                                            ? u.role
                                            : u.role?.name || 'user';
                                    const isActive = Boolean(u.isActive ?? true);
                                    const isSelf = u.id === currentUser?.id;

                                    return (
                                        <tr key={u.id} className="hover:bg-[#FAF6E8]/60">
                                            <td className="px-5 py-3.5">
                                                <p className="font-extrabold">
                                                    {u.fullName || '-'}{' '}
                                                    {isSelf && (
                                                        <span className="ml-1.5 px-2 py-0.5 rounded-full bg-[#FFF4C8] text-[10px] font-extrabold">
                                                            Anda
                                                        </span>
                                                    )}
                                                </p>
                                                <p className="text-xs text-[#2B193D]/65">{u.email}</p>
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${roleName === 'admin'
                                                            ? 'bg-[#FFD028] text-[#2B193D]'
                                                            : 'bg-[#CBE7DB] text-[#2B193D]'
                                                        }`}
                                                >
                                                    {roleName}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 font-semibold text-xs">
                                                {u.skillLevel || 'Pemula'}
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${isActive
                                                            ? 'bg-emerald-100 text-emerald-800'
                                                            : 'bg-red-100 text-red-700'
                                                        }`}
                                                >
                                                    {isActive ? 'Aktif' : 'Nonaktif'}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-xs text-[#2B193D]/70 whitespace-nowrap">
                                                {formatDate(u.createdAt)}
                                            </td>
                                            <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(u)}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#2B193D]/20 text-xs font-bold hover:bg-[#FFF4C8] cursor-pointer"
                                                >
                                                    <Pencil size={13} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={isSelf || !isActive}
                                                    onClick={() => setDeleteTarget(u)}
                                                    title={
                                                        isSelf
                                                            ? 'Tidak dapat menonaktifkan akun sendiri'
                                                            : !isActive
                                                                ? 'Akun sudah nonaktif'
                                                                : 'Nonaktifkan akun'
                                                    }
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                                >
                                                    <Trash2 size={13} /> Nonaktifkan
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-5 py-3.5 border-t border-[#2B193D]/10 flex items-center justify-between text-xs font-semibold text-[#2B193D]/70">
                    <span>
                        Halaman {page} dari {totalPages}
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={page <= 1}
                            onClick={() => {
                                setLoading(true);
                                setPage((p) => Math.max(1, p - 1));
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#2B193D]/20 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FFF4C8] cursor-pointer"
                        >
                            <ChevronLeft size={14} /> Sebelumnya
                        </button>
                        <button
                            type="button"
                            disabled={page >= totalPages}
                            onClick={() => {
                                setLoading(true);
                                setPage((p) => Math.min(totalPages, p + 1));
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#2B193D]/20 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FFF4C8] cursor-pointer"
                        >
                            Berikutnya <ChevronRight size={14} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal Tambah / Edit */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md bg-white rounded-2xl border-2 border-[#2B193D] p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-extrabold">
                                {editingUser ? 'Edit User' : 'Tambah User Baru'}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {formError && (
                            <div className="mb-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                                {formError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold mb-1">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.fullName}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                                    }
                                    placeholder="Nama lengkap pengguna"
                                    className="w-full rounded-xl border border-[#2B193D]/25 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, email: e.target.value }))
                                    }
                                    placeholder="nama@email.com"
                                    className="w-full rounded-xl border border-[#2B193D]/25 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold mb-1">
                                    Kata Sandi{' '}
                                    {editingUser && (
                                        <span className="font-normal text-[#2B193D]/60">
                                            (kosongkan jika tidak diubah)
                                        </span>
                                    )}
                                </label>
                                <input
                                    type="password"
                                    required={!editingUser}
                                    value={form.password}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, password: e.target.value }))
                                    }
                                    placeholder="Minimal 8 karakter"
                                    className="w-full rounded-xl border border-[#2B193D]/25 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold mb-1">Role</label>
                                    <select
                                        required
                                        disabled={isEditingSelf}
                                        value={form.roleId}
                                        onChange={(e) =>
                                            setForm((prev) => ({ ...prev, roleId: e.target.value }))
                                        }
                                        className="w-full rounded-xl border border-[#2B193D]/25 px-3 py-2.5 text-sm disabled:bg-slate-100 disabled:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                    >
                                        <option value="" disabled>
                                            Pilih role
                                        </option>
                                        {roles.map((r) => (
                                            <option key={r.id} value={r.id}>
                                                {r.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold mb-1">
                                        Level Belajar
                                    </label>
                                    <select
                                        value={form.skillLevel}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                skillLevel: e.target.value,
                                            }))
                                        }
                                        className="w-full rounded-xl border border-[#2B193D]/25 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                    >
                                        {SKILL_LEVELS.map((lvl) => (
                                            <option key={lvl} value={lvl}>
                                                {lvl}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <label className="inline-flex items-center gap-2 text-sm font-semibold">
                                <input
                                    type="checkbox"
                                    disabled={isEditingSelf}
                                    checked={form.isActive}
                                    onChange={(e) =>
                                        setForm((prev) => ({
                                            ...prev,
                                            isActive: e.target.checked,
                                        }))
                                    }
                                    className="w-4 h-4 rounded accent-[#2B193D]"
                                />
                                Akun aktif
                            </label>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-[#2B193D]/20 text-sm font-bold hover:bg-slate-50 cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="px-5 py-2 rounded-xl bg-[#FFD028] border-2 border-[#2B193D] text-sm font-extrabold disabled:opacity-60 cursor-pointer"
                                >
                                    {saving ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Dialog Konfirmasi Nonaktifkan */}
            {deleteTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-sm bg-white rounded-2xl border-2 border-[#2B193D] p-6">
                        <h2 className="text-lg font-extrabold">Nonaktifkan Akun?</h2>
                        <p className="text-sm text-[#2B193D]/75 mt-2">
                            Akun <span className="font-bold">{deleteTarget.email}</span> akan
                            dinonaktifkan sehingga tidak dapat login kembali. Riwayat belajar
                            tetap tersimpan dan akun bisa diaktifkan lagi lewat tombol Edit.
                        </p>
                        <div className="flex justify-end gap-2 mt-5">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(null)}
                                className="px-4 py-2 rounded-xl border border-[#2B193D]/20 text-sm font-bold hover:bg-slate-50 cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleConfirmDelete}
                                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 disabled:opacity-60 cursor-pointer"
                            >
                                {deleting ? 'Memproses...' : 'Nonaktifkan'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}