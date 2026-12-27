import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { clearSession, getStoredUser } from '../../services/authService';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/users', label: 'Manajemen User', icon: Users, end: false },
  {
    to: '/dashboard/roles',
    label: 'Manajemen Role',
    icon: ShieldCheck,
    end: false,
  },
];

export default function AdminLayout({ title, subtitle, actions, children }) {
  const navigate = useNavigate();
  const user = getStoredUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const roleName =
    typeof user?.role === 'string' ? user.role : user?.role?.name || 'admin';
  const displayName = user?.fullName || user?.email || 'Admin';

  function handleLogout() {
    clearSession();
    navigate('/login', { replace: true });
  }

  const navLinks = (
    <nav className="flex-1 px-3 py-4 space-y-1.5">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                isActive
                  ? 'bg-[#FFD028] text-[#2B193D] border-2 border-[#2B193D] shadow-[0_2px_0_#2B193D]'
                  : 'text-[#2B193D]/75 hover:bg-[#FFF4C8] hover:text-[#2B193D] border-2 border-transparent'
              }`
            }
          >
            <Icon size={18} />
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#FAF6E8] text-[#2B193D] flex">
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r-2 border-[#2B193D]/15 flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b-2 border-[#2B193D]/10 bg-[#FFF4C8]/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#CBE7DB] border-2 border-[#2B193D]" />
            <div>
              <p className="text-sm font-extrabold leading-tight">Qalamku</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B193D]/60">
                Admin Panel
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg hover:bg-[#FFF4C8] lg:hidden cursor-pointer"
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        </div>

        {navLinks}

        <div className="p-4 border-t-2 border-[#2B193D]/10 bg-[#FAF6E8]/60">
          <div className="mb-3 px-1">
            <p className="text-sm font-extrabold truncate">{displayName}</p>
            <p className="text-xs text-[#2B193D]/65 truncate">
              {user?.email || '-'} ({roleName})
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border-2 border-[#2B193D] bg-white text-xs font-extrabold hover:bg-[#2B193D] hover:text-[#FFF4C8] transition-colors cursor-pointer"
          >
            <LogOut size={15} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-[#FFF4C8] border-b-2 border-[#2B193D]/15 px-4 sm:px-6 py-4">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-xl border-2 border-[#2B193D]/20 bg-white lg:hidden cursor-pointer"
                aria-label="Buka menu"
              >
                <Menu size={18} />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-extrabold truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs sm:text-sm text-[#2B193D]/70 truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}