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
      title="Kelola admin"
      actions={
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2F7A6B] hover:bg-[#1E4F46] text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Tambah Role
        </button>
      }
    >
      <div className="mb-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#1F2A2A]">
          Manajemen role & akses
        </h2>
        <p className="text-sm text-[#4A5552] mt-0.5">
          Total {roles.length} role terdaftar. Role bawaan (admin &amp; user)
          dikunci.
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-xl bg-[#FDECEA] border-[1.5px] border-[#B3261E] px-4 py-3 text-sm text-[#8C1D18]">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#E6E3DA] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[#E6E3DA] text-xs uppercase tracking-wider text-[#4A5552]">
              <tr>
                <th className="px-5 py-3.5 font-bold w-20">ID</th>
                <th className="px-5 py-3.5 font-bold">Nama Role</th>
                <th className="px-5 py-3.5 font-bold">Deskripsi</th>
                <th className="px-5 py-3.5 font-bold">Jenis</th>
                <th className="px-5 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E3DA]">
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-[#4A5552]"
                  >
                    Memuat data role...
                  </td>
                </tr>
              ) : roles.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-[#4A5552]"
                  >
                    Belum ada data role.
                  </td>
                </tr>
              ) : (
                roles.map((r) => {
                  const isLocked = LOCKED_ROLES.includes(r.name);
                  return (
                    <tr key={r.id} className="hover:bg-[#FAF8F2]/70">
                      <td className="px-5 py-3.5 font-semibold text-[#4A5552]">
                        {r.id}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            r.name === 'admin'
                              ? 'bg-[#1E4F46] text-white'
                              : r.name === 'user'
                                ? 'bg-[#D8E8E3] text-[#1E4F46]'
                                : 'bg-[#FAF8F2] text-[#1F2A2A] border border-[#D9D6CC]'
                          }`}
                        >
                          {isLocked && <Lock size={11} />}
                          {r.name}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-[#4A5552]">
                        {r.description || '-'}
                      </td>
                      <td className="px-5 py-3.5 text-xs font-semibold text-[#4A5552]">
                        {isLocked ? 'Bawaan' : 'Kustom'}
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(r)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D9D6CC] text-xs font-semibold text-[#1F2A2A] hover:bg-[#FAF8F2] cursor-pointer"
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#B3261E]/30 text-xs font-semibold text-[#B3261E] hover:bg-[#FDECEA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#E6E3DA] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#1F2A2A]">
                {editingRole ? 'Edit Role' : 'Tambah Role Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-[#4A5552] hover:bg-[#FAF8F2] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {formError && (
              <div className="mb-3 rounded-xl bg-[#FDECEA] border border-[#B3261E] px-3.5 py-2.5 text-xs text-[#8C1D18]">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F2A2A] mb-1.5">
                  Nama Role{' '}
                  {isEditingLocked && (
                    <span className="font-normal text-[#4A5552]">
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
                  className="w-full rounded-xl border border-[#D9D6CC] px-3.5 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] disabled:bg-[#FAF8F2] disabled:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2A2A] mb-1.5">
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
                  className="w-full rounded-xl border border-[#D9D6CC] px-3.5 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#D9D6CC] text-sm font-semibold text-[#1F2A2A] hover:bg-[#FAF8F2] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#2F7A6B] hover:bg-[#1E4F46] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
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
          <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E6E3DA] p-6">
            <h2 className="text-lg font-bold text-[#1F2A2A]">Hapus Role?</h2>
            <p className="text-sm text-[#4A5552] mt-2 leading-relaxed">
              Role{' '}
              <span className="font-bold text-[#1F2A2A]">
                {deleteTarget.name}
              </span>{' '}
              akan dihapus permanen dari database. Role yang masih dipakai oleh
              user tidak dapat dihapus.
            </p>
            <div className="flex justify-end gap-2 mt-5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-[#D9D6CC] text-sm font-semibold text-[#1F2A2A] hover:bg-[#FAF8F2] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-[#B3261E] text-white text-sm font-semibold hover:bg-[#8C1D18] disabled:opacity-60 cursor-pointer"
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
