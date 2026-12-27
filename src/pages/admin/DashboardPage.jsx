import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Users } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { clearSession, getStoredUser } from '../../services/authService';
import { getRoles } from '../../services/roleService';
import { getUsers } from '../../services/userService';

export default function DashboardPage() {
    const navigate = useNavigate();
    const user = getStoredUser();

    const [roleCount, setRoleCount] = useState('-');
    const [userCount, setUserCount] = useState('-');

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

            if (rolesRes.status === 'fulfilled') {
                const list = Array.isArray(rolesRes.value)
                    ? rolesRes.value
                    : rolesRes.value?.data || [];
                setRoleCount(String(list.length));
            }

            if (usersRes.status === 'fulfilled') {
                const total =
                    usersRes.value?.meta?.total ??
                    (Array.isArray(usersRes.value?.data)
                        ? usersRes.value.data.length
                        : 0);
                setUserCount(String(total));
            }
        }

        loadSummary();
        return () => {
            active = false;
        };
    }, [navigate]);

    return (
        <AdminLayout
            title="Dashboard Admin Qalamku"
            subtitle={`Selamat datang, ${user?.fullName || user?.email || 'Admin'}.`}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Link
                    to="/dashboard/users"
                    className="group bg-white rounded-2xl border-2 border-[#2B193D] shadow-[0_4px_0_#2B193D] p-6 hover:-translate-y-0.5 transition-all"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#CBE7DB] border-2 border-[#2B193D] flex items-center justify-center">
                            <Users size={22} />
                        </div>
                        <span className="text-3xl font-extrabold">{userCount}</span>
                    </div>
                    <h2 className="text-base font-extrabold mt-4">Manajemen User</h2>
                    <p className="text-sm text-[#2B193D]/70 mt-1">
                        Cari, filter, tambah, ubah role/level, dan nonaktifkan akun user.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold group-hover:translate-x-1 transition-transform">
                        Kelola User <ArrowRight size={14} />
                    </div>
                </Link>

                <Link
                    to="/dashboard/roles"
                    className="group bg-white rounded-2xl border-2 border-[#2B193D] shadow-[0_4px_0_#2B193D] p-6 hover:-translate-y-0.5 transition-all"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#FFD028] border-2 border-[#2B193D] flex items-center justify-center">
                            <ShieldCheck size={22} />
                        </div>
                        <span className="text-3xl font-extrabold">{roleCount}</span>
                    </div>
                    <h2 className="text-base font-extrabold mt-4">Manajemen Role</h2>
                    <p className="text-sm text-[#2B193D]/70 mt-1">
                        Atur role kustom untuk platform. Role bawaan admin dan user terkunci.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold group-hover:translate-x-1 transition-transform">
                        Kelola Role <ArrowRight size={14} />
                    </div>
                </Link>
            </div>
        </AdminLayout>
    );
}