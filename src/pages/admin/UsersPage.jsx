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
      title="Progres pengguna"
      actions={
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2F7A6B] hover:bg-[#1E4F46] text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Tambah Pengguna
        </button>
      }
    >
      <div className="mb-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#1F2A2A]">
          Daftar pengguna
        </h2>
        <p className="text-sm text-[#4A5552] mt-0.5">
          Total {total} akun terdaftar.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mb-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E7673]"
          />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Cari nama atau email..."
            className="w-full rounded-xl bg-white border border-[#D9D6CC] pl-10 pr-4 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => {
            setLoading(true);
            setPage(1);
            setRoleFilter(e.target.value);
          }}
          className="rounded-xl bg-white border border-[#D9D6CC] px-4 py-2.5 text-sm font-medium text-[#1F2A2A] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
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
        <div className="mb-4 rounded-xl bg-[#FDECEA] border-[1.5px] border-[#B3261E] px-4 py-3 text-sm text-[#8C1D18]">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#E6E3DA] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[#E6E3DA] text-xs uppercase tracking-wider text-[#4A5552]">
              <tr>
                <th className="px-5 py-3.5 font-bold">Nama & Email</th>
                <th className="px-5 py-3.5 font-bold">Role</th>
                <th className="px-5 py-3.5 font-bold">Level</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold">Terdaftar</th>
                <th className="px-5 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E3DA]">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-[#4A5552]"
                  >
                    Memuat data pengguna...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-[#4A5552]"
                  >
                    Tidak ada pengguna yang cocok dengan filter.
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
                    <tr key={u.id} className="hover:bg-[#FAF8F2]/70">
                      <td className="px-5 py-3.5">
                        <p className="font-bold text-[#1F2A2A]">
                          {u.fullName || '-'}{' '}
                          {isSelf && (
                            <span className="ml-1.5 px-2 py-0.5 rounded-full bg-[#D8E8E3] text-[#1E4F46] text-[10px] font-bold">
                              Anda
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#4A5552]">{u.email}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                            roleName === 'admin'
                              ? 'bg-[#1E4F46] text-white'
                              : 'bg-[#D8E8E3] text-[#1E4F46]'
                          }`}
                        >
                          {roleName}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-xs text-[#1F2A2A]">
                        {u.skillLevel || 'Pemula'}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                            isActive
                              ? 'bg-[#D8E8E3] text-[#1E4F46]'
                              : 'bg-[#FDECEA] text-[#8C1D18]'
                          }`}
                        >
                          {isActive ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#4A5552] whitespace-nowrap">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(u)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D9D6CC] text-xs font-semibold text-[#1F2A2A] hover:bg-[#FAF8F2] cursor-pointer"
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#B3261E]/30 text-xs font-semibold text-[#B3261E] hover:bg-[#FDECEA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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
        <div className="px-5 py-3.5 border-t border-[#E6E3DA] flex items-center justify-between text-xs font-medium text-[#4A5552]">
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D9D6CC] text-[#1F2A2A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FAF8F2] cursor-pointer"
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D9D6CC] text-[#1F2A2A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FAF8F2] cursor-pointer"
            >
              Berikutnya <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Tambah / Edit */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#E6E3DA] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#1F2A2A]">
                {editingUser ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}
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
                  className="w-full rounded-xl border border-[#D9D6CC] px-3.5 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2A2A] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-[#D9D6CC] px-3.5 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2A2A] mb-1.5">
                  Kata Sandi{' '}
                  {editingUser && (
                    <span className="font-normal text-[#4A5552]">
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
                  className="w-full rounded-xl border border-[#D9D6CC] px-3.5 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2A2A] mb-1.5">
                    Role
                  </label>
                  <select
                    required
                    disabled={isEditingSelf}
                    value={form.roleId}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, roleId: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#D9D6CC] px-3 py-2.5 text-sm text-[#1F2A2A] disabled:bg-[#FAF8F2] disabled:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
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
                  <label className="block text-xs font-semibold text-[#1F2A2A] mb-1.5">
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
                    className="w-full rounded-xl border border-[#D9D6CC] px-3 py-2.5 text-sm text-[#1F2A2A] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
                  >
                    {SKILL_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-[#1F2A2A]">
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
                  className="w-4 h-4 rounded accent-[#2F7A6B]"
                />
                Akun aktif
              </label>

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

      {/* Dialog Konfirmasi Nonaktifkan */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E6E3DA] p-6">
            <h2 className="text-lg font-bold text-[#1F2A2A]">
              Nonaktifkan Akun?
            </h2>
            <p className="text-sm text-[#4A5552] mt-2 leading-relaxed">
              Akun{' '}
              <span className="font-bold text-[#1F2A2A]">
                {deleteTarget.email}
              </span>{' '}
              akan dinonaktifkan sehingga tidak dapat login kembali. Riwayat
              belajar tetap tersimpan dan akun bisa diaktifkan lagi lewat tombol
              Edit.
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
                {deleting ? 'Memproses...' : 'Nonaktifkan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
