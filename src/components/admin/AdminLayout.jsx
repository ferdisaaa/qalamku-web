import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoQalamku from '../../assets/Logo Qalamku.png';
import { clearSession, getStoredUser } from '../../services/authService';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dasbor', end: true },
  { to: '/dashboard/jilid', label: 'Data jilid', end: false },
  { to: '/dashboard/halaman', label: 'Data halaman', end: false },
  { to: '/dashboard/users', label: 'Progres pengguna', end: false },
  { to: '/dashboard/roles', label: 'Kelola admin', end: false },
];

export default function AdminLayout({ title, actions, children }) {
  const navigate = useNavigate();
  const user = getStoredUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const rawRole =
    typeof user?.role === 'string' ? user.role : user?.role?.name || 'admin';
  const roleLabel =
    rawRole.toLowerCase() === 'admin' ? 'Admin' : rawRole;
  const displayName = user?.fullName || 'Admin';

  function handleLogout() {
    clearSession();
    navigate('/login', { replace: true });
  }

  return (
    <div
      className="h-screen overflow-hidden bg-[#FAF8F2] text-[#1F2A2A] flex"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 h-full shrink-0 overflow-y-auto bg-[#1E4F46] text-white flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 pt-7 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logoQalamku}
              alt="Qalamku"
              className="w-10 h-10 object-contain shrink-0"
            />
            <span className="text-[22px] font-extrabold tracking-tight text-white">
              Qalamku
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg text-[#CFE0DA] hover:bg-white/10 lg:hidden cursor-pointer"
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1.5">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl text-[15px] transition-colors ${
                  isActive
                    ? 'bg-[#2F7A6B] text-white font-bold'
                    : 'text-[#CFE0DA] font-medium hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Area kanan */}
      <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
        <header className="shrink-0 z-20 bg-white border-b border-[#E6E3DA] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg border border-[#D9D6CC] bg-white text-[#1F2A2A] lg:hidden cursor-pointer"
              aria-label="Buka menu"
            >
              <Menu size={18} />
            </button>
            <h1 className="text-lg sm:text-[20px] font-bold text-[#1F2A2A] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span className="hidden sm:inline text-sm text-[#1F2A2A]">
              Halo, {displayName}
            </span>
            <span className="hidden md:inline-flex items-center px-3.5 py-1 rounded-full bg-[#D8E8E3] text-[#1E4F46] text-xs font-semibold">
              {roleLabel}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm font-semibold text-[#2F7A6B] underline underline-offset-4 hover:text-[#1E4F46] cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </header>

        <main className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-8 lg:p-10">
          <div className="max-w-6xl mx-auto">
            {actions && (
              <div className="mb-6 flex flex-wrap items-center justify-end gap-2">
                {actions}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
