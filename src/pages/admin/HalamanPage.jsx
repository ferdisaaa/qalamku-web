import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

export default function HalamanPage() {
  const [search, setSearch] = useState('');
  const [jilidFilter, setJilidFilter] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  function handlePendingAction() {
    setInfoMsg(
      'Endpoint backend untuk Data halaman belum tersedia. Hubungkan API halaman untuk mengaktifkan tambah/edit/hapus data.',
    );
  }

  return (
    <AdminLayout
      title="Data halaman"
      actions={
        <button
          type="button"
          onClick={handlePendingAction}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2F7A6B] hover:bg-[#1E4F46] text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Tambah Halaman
        </button>
      }
    >
      <div className="mb-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#1F2A2A]">
          Daftar halaman latihan Iqro
        </h2>
        <p className="text-sm text-[#4A5552] mt-0.5">
          Total 0 halaman terdaftar.
        </p>
      </div>

      {infoMsg && (
        <div className="mb-4 rounded-xl bg-[#D8E8E3]/70 border border-[#2F7A6B]/30 px-4 py-3 text-sm text-[#1E4F46]">
          {infoMsg}
        </div>
      )}

      <div className="mb-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E7673]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul halaman, latin, atau huruf Arab..."
            className="w-full rounded-xl bg-white border border-[#D9D6CC] pl-10 pr-4 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
          />
        </div>
        <select
          value={jilidFilter}
          onChange={(e) => setJilidFilter(e.target.value)}
          className="rounded-xl bg-white border border-[#D9D6CC] px-4 py-2.5 text-sm font-medium text-[#1F2A2A] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
        >
          <option value="">Semua Jilid</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E3DA] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[#E6E3DA] text-xs uppercase tracking-wider text-[#4A5552]">
              <tr>
                <th className="px-5 py-3.5 font-bold">Jilid</th>
                <th className="px-5 py-3.5 font-bold w-20">Hal.</th>
                <th className="px-5 py-3.5 font-bold">Judul</th>
                <th className="px-5 py-3.5 font-bold">Materi Arab</th>
                <th className="px-5 py-3.5 font-bold">Latin</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E3DA]">
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center">
                  <p className="text-base font-bold text-[#1F2A2A]">
                    Belum ada data halaman
                  </p>
                  <p className="text-sm text-[#4A5552] mt-1">
                    Data akan tampil di sini setelah endpoint backend halaman
                    dihubungkan.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
