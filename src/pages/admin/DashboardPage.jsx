import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { clearSession } from '../../services/authService';
import { getRoles } from '../../services/roleService';
import { getUsers } from '../../services/userService';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ users: '-', roles: '-' });

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      const [rolesRes, usersRes] = await Promise.allSettled([
        getRoles(),
        getUsers({ page: 1, limit: 1 }),
      ]);

      if (!active) return;

      const authFailed = [rolesRes, usersRes].some(
        (r) =>
          r.status === 'rejected' &&
          (r.reason?.status === 401 || r.reason?.status === 403),
      );
      if (authFailed) {
        clearSession();
        navigate('/login', { replace: true });
        return;
      }

      const rCount =
        rolesRes.status === 'fulfilled'
          ? String(
              (Array.isArray(rolesRes.value)
                ? rolesRes.value
                : rolesRes.value?.data || []
              ).length,
            )
          : '-';

      const uCount =
        usersRes.status === 'fulfilled'
          ? String(
              usersRes.value?.meta?.total ??
                (Array.isArray(usersRes.value?.data)
                  ? usersRes.value.data.length
                  : 0),
            )
          : '-';

      setCounts({ users: uCount, roles: rCount });
    }

    loadSummary();
    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <AdminLayout title="Dasbor">
      <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1F2A2A] mb-6">
        Selamat datang di panel admin
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Link
          to="/dashboard/users"
          className="group bg-white rounded-2xl border border-[#E6E3DA] hover:border-[#2F7A6B] p-6 transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-[#4A5552]">
              Progres pengguna
            </p>
            <ArrowRight
              size={16}
              className="text-[#2F7A6B] group-hover:translate-x-0.5 transition-transform"
            />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#1F2A2A]">
            {counts.users}
          </p>
          <p className="mt-1.5 text-xs text-[#6E7673]">
            Jumlah akun terdaftar dari server
          </p>
        </Link>

        <Link
          to="/dashboard/roles"
          className="group bg-white rounded-2xl border border-[#E6E3DA] hover:border-[#2F7A6B] p-6 transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-[#4A5552]">Kelola admin</p>
            <ArrowRight
              size={16}
              className="text-[#2F7A6B] group-hover:translate-x-0.5 transition-transform"
            />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#1F2A2A]">
            {counts.roles}
          </p>
          <p className="mt-1.5 text-xs text-[#6E7673]">
            Jumlah role terdaftar dari server
          </p>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border-2 border-dashed border-[#CFCBBE] min-h-[300px] px-6 py-16 flex flex-col items-center justify-center text-center">
        <h3 className="text-xl sm:text-[22px] font-bold text-[#1F2A2A]">
          Data jilid &amp; halaman masih kosong
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-[#4A5552] max-w-md leading-relaxed">
          Data jilid dan halaman akan tampil di sini setelah master data diinput
          melalui backend.
        </p>
      </div>
    </AdminLayout>
  );
}
