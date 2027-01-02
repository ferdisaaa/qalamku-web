import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

export default function JilidPage() {
  const [search, setSearch] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  function handlePendingAction() {
    setInfoMsg(
      'Endpoint backend untuk Data jilid belum tersedia. Hubungkan API jilid untuk mengaktifkan tambah/edit/hapus data.',
    );
  }

  return (
    <AdminLayout
      title="Data jilid"
      actions={
        <button
          type="button"
          onClick={handlePendingAction}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2F7A6B] hover:bg-[#1E4F46] text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Tambah Jilid
        </button>
      }
    >
      <div className="mb-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#1F2A2A]">
          Daftar jilid Iqro
        </h2>
        <p className="text-sm text-[#4A5552] mt-0.5">
          Total 0 jilid terdaftar.
        </p>
      </div>

      {infoMsg && (
        <div className="mb-4 rounded-xl bg-[#D8E8E3]/70 border border-[#2F7A6B]/30 px-4 py-3 text-sm text-[#1E4F46]">
          {infoMsg}
        </div>
      )}

      <div className="mb-4 relative max-w-md">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E7673]"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama atau deskripsi jilid..."
          className="w-full rounded-xl bg-white border border-[#D9D6CC] pl-10 pr-4 py-2.5 text-sm text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20"
        />
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E3DA] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[#E6E3DA] text-xs uppercase tracking-wider text-[#4A5552]">
              <tr>
                <th className="px-5 py-3.5 font-bold w-20">Urut</th>
                <th className="px-5 py-3.5 font-bold">Judul Jilid</th>
                <th className="px-5 py-3.5 font-bold">Deskripsi</th>
                <th className="px-5 py-3.5 font-bold">Jumlah Halaman</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E3DA]">
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center">
                  <p className="text-base font-bold text-[#1F2A2A]">
                    Belum ada data jilid
                  </p>
                  <p className="text-sm text-[#4A5552] mt-1">
                    Data akan tampil di sini setelah endpoint backend jilid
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
