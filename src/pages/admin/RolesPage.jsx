import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Pencil, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { clearSession } from '../../services/authService';
import {
    createRole,
    deleteRole,
    getRoles,
    updateRole,
} from '../../services/roleService';

const LOCKED_ROLES = ['admin', 'user'];

export default function RolesPage() {
    const navigate = useNavigate();

    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [modalOpen, setModalOpen] = useState(false);
    const [editingRole, setEditingRole] = useState(null);
    const [form, setForm] = useState({ name: '', description: '' });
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

    const loadRoles = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await getRoles();
            setRoles(Array.isArray(res) ? res : res?.data || []);
        } catch (err) {
            if (!handleAuthError(err)) {
                setError(err.message || 'Gagal memuat data role.');
            }
        } finally {
            setLoading(false);
        }
    }, [handleAuthError]);

    useEffect(() => {
        let active = true;

        async function fetchInitialRoles() {
            try {
                const res = await getRoles();
                if (!active) return;
                setRoles(Array.isArray(res) ? res : res?.data || []);
                setError('');
            } catch (err) {
                if (!active) return;
                if (!handleAuthError(err)) {
                    setError(err.message || 'Gagal memuat data role.');
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        fetchInitialRoles();
        return () => {
            active = false;
        };
    }, [handleAuthError]);

    function openCreateModal() {
        setEditingRole(null);
        setForm({ name: '', description: '' });
        setFormError('');
        setModalOpen(true);
    }

    function openEditModal(role) {
        setEditingRole(role);
        setForm({
            name: role.name || '',
            description: role.description || '',
        });
        setFormError('');
        setModalOpen(true);
    }

    const isEditingLocked =
        editingRole && LOCKED_ROLES.includes(editingRole.name);

    async function handleSubmit(e) {
        e.preventDefault();
        setFormError('');

        const normalizedName = form.name.trim().toLowerCase();
        const trimmedDesc = form.description.trim();

        if (!isEditingLocked && !normalizedName) {
            setFormError('Nama role wajib diisi.');
            return;
        }

        setSaving(true);
        try {
            if (editingRole) {
                const payload = isEditingLocked
                    ? { description: trimmedDesc || null }
                    : { name: normalizedName, description: trimmedDesc || null };
                await updateRole(editingRole.id, payload);
            } else {
                await createRole({
                    name: normalizedName,
                    description: trimmedDesc || undefined,
                });
            }
            setModalOpen(false);
            await loadRoles();
        } catch (err) {
            if (!handleAuthError(err)) {
                setFormError(err.message || 'Gagal menyimpan data role.');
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
            await deleteRole(deleteTarget.id);
            setDeleteTarget(null);
            await loadRoles();
        } catch (err) {
            if (!handleAuthError(err)) {
                setError(err.message || 'Gagal menghapus role.');
                setDeleteTarget(null);
            }
        } finally {
            setDeleting(false);
        }
    }

    return (
        <AdminLayout
            title="Manajemen Role"
            subtitle={`Total ${roles.length} role terdaftar. Role bawaan (admin & user) dikunci.`}
            actions={
                <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD028] border-2 border-[#2B193D] text-xs lg:text-sm font-extrabold text-[#2B193D] shadow-[0_3px_0_#2B193D] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                >
                    <Plus size={16} />
                    Tambah Role
                </button>
            }
        >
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
                                <th className="px-5 py-3.5 font-extrabold w-20">ID</th>
                                <th className="px-5 py-3.5 font-extrabold">Nama Role</th>
                                <th className="px-5 py-3.5 font-extrabold">Deskripsi</th>
                                <th className="px-5 py-3.5 font-extrabold">Jenis</th>
                                <th className="px-5 py-3.5 font-extrabold text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2B193D]/10">
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-5 py-10 text-center text-[#2B193D]/60"
                                    >
                                        Memuat data role...
                                    </td>
                                </tr>
                            ) : roles.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-5 py-10 text-center text-[#2B193D]/60"
                                    >
                                        Belum ada data role.
                                    </td>
                                </tr>
                            ) : (
                                roles.map((r) => {
                                    const isLocked = LOCKED_ROLES.includes(r.name);
                                    return (
                                        <tr key={r.id} className="hover:bg-[#FAF6E8]/60">
                                            <td className="px-5 py-3.5 font-bold text-[#2B193D]/70">
                                                {r.id}
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold ${r.name === 'admin'
                                                        ? 'bg-[#FFD028] text-[#2B193D]'
                                                        : r.name === 'user'
                                                            ? 'bg-[#CBE7DB] text-[#2B193D]'
                                                            : 'bg-slate-100 text-[#2B193D]'
                                                        }`}
                                                >
                                                    {isLocked && <Lock size={11} />}
                                                    {r.name}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-[#2B193D]/80">
                                                {r.description || '-'}
                                            </td>
                                            <td className="px-5 py-3.5 text-xs font-bold text-[#2B193D]/65">
                                                {isLocked ? 'Bawaan' : 'Kustom'}
                                            </td>
                                            <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(r)}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#2B193D]/20 text-xs font-bold hover:bg-[#FFF4C8] cursor-pointer"
                                                >
                                                    <Pencil size={13} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={isLocked}
                                                    onClick={() => setDeleteTarget(r)}
                                                    title={
                                                        isLocked
                                                            ? 'Role bawaan sistem tidak dapat dihapus'
                                                            : 'Hapus role'
                                                    }
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                                >
                                                    <Trash2 size={13} /> Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Tambah / Edit */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md bg-white rounded-2xl border-2 border-[#2B193D] p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-extrabold">
                                {editingRole ? 'Edit Role' : 'Tambah Role Baru'}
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
                                    Nama Role{' '}
                                    {isEditingLocked && (
                                        <span className="font-normal text-[#2B193D]/60">
                                            (terkunci untuk role bawaan)
                                        </span>
                                    )}
                                </label>
                                <input
                                    type="text"
                                    required={!isEditingLocked}
                                    disabled={isEditingLocked}
                                    maxLength={50}
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, name: e.target.value }))
                                    }
                                    placeholder="Contoh: moderator"
                                    className="w-full rounded-xl border border-[#2B193D]/25 px-3.5 py-2.5 text-sm disabled:bg-slate-100 disabled:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold mb-1">
                                    Deskripsi
                                </label>
                                <textarea
                                    rows={3}
                                    maxLength={255}
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm((prev) => ({
                                            ...prev,
                                            description: e.target.value,
                                        }))
                                    }
                                    placeholder="Keterangan singkat hak akses role ini"
                                    className="w-full rounded-xl border border-[#2B193D]/25 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                                />
                            </div>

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

            {/* Dialog Konfirmasi Hapus */}
            {deleteTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-sm bg-white rounded-2xl border-2 border-[#2B193D] p-6">
                        <h2 className="text-lg font-extrabold">Hapus Role?</h2>
                        <p className="text-sm text-[#2B193D]/75 mt-2">
                            Role <span className="font-bold">{deleteTarget.name}</span> akan
                            dihapus permanen dari database. Role yang masih dipakai oleh user
                            tidak dapat dihapus.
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
                                {deleting ? 'Menghapus...' : 'Hapus'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}