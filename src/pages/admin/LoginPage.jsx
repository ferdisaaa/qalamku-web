import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import logoQalamku from '../../assets/Logo Qalamku.png';
import { loginAdmin } from '../../services/authService';

function getErrorCopy(err) {
  const raw = err?.message || '';
  const lower = raw.toLowerCase();
  if (
    err?.status === 403 ||
    lower.includes('bukan') ||
    lower.includes('role') ||
    lower.includes('akses') ||
    lower.includes('forbidden')
  ) {
    return {
      title: 'Akun ini bukan akun admin',
      detail: 'Hanya akun dengan role admin yang bisa masuk ke panel ini.',
      highlightEmail: true,
    };
  }
  return {
    title: 'Gagal masuk',
    detail: raw || 'Periksa email, kata sandi, atau koneksi ke server.',
    highlightEmail: false,
  };
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorInfo(null);
    setLoading(true);

    try {
      await loginAdmin(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setErrorInfo(getErrorCopy(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Panel kiri */}
      <aside className="bg-[#1E4F46] text-[#F6F2E7] px-8 py-10 sm:px-14 sm:py-14 lg:px-16 lg:py-16 flex flex-col justify-between gap-12">
        <div className="flex items-center gap-3.5">
          <img
            src={logoQalamku}
            alt="Qalamku"
            className="w-12 h-12 object-contain shrink-0"
          />
          <span className="text-[28px] font-extrabold tracking-tight text-[#F6F2E7]">
            Qalamku
          </span>
        </div>

        <div className="max-w-lg py-4 lg:py-0">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#F5A31A]">
            Panel Admin
          </p>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.12] tracking-tight text-[#F6F2E7]">
            Kelola isi belajar Iqro di Qalamku
          </h1>
        </div>

        <p className="text-sm text-[#CFE0DA]">
          Qalamku · Aplikasi belajar Iqro untuk anak
        </p>
      </aside>

      {/* Panel kanan */}
      <main className="bg-[#FAF8F2] px-6 py-12 sm:px-12 flex items-center justify-center">
        <div className="w-full max-w-[420px]">
          <h2 className="text-3xl sm:text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#1F2A2A]">
            Masuk sebagai admin
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5552]">
            Gunakan email dan kata sandi akun admin.
          </p>

          {errorInfo && (
            <div
              role="alert"
              className="mt-6 rounded-xl bg-[#FDECEA] border-[1.5px] border-[#B3261E] px-4 py-3.5"
            >
              <p className="text-sm font-bold text-[#8C1D18]">
                {errorInfo.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#8C1D18]">
                {errorInfo.detail}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#1F2A2A] mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorInfo) setErrorInfo(null);
                }}
                placeholder="admin@qalamku.local"
                className={`w-full rounded-xl bg-white px-4 py-3 text-sm sm:text-base text-[#1F2A2A] placeholder:text-[#6E7673] focus:outline-none focus:ring-2 transition-colors ${
                  errorInfo?.highlightEmail
                    ? 'border-[1.5px] border-[#B3261E] focus:border-[#B3261E] focus:ring-[#B3261E]/20'
                    : 'border border-[#D9D6CC] focus:border-[#2F7A6B] focus:ring-[#2F7A6B]/20'
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-[#1F2A2A] mb-2"
              >
                Kata sandi
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-xl bg-white border border-[#D9D6CC] px-4 py-3 pr-11 text-sm sm:text-base text-[#1F2A2A] placeholder:text-[#6E7673] focus:border-[#2F7A6B] focus:outline-none focus:ring-2 focus:ring-[#2F7A6B]/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-3.5 flex items-center text-[#6E7673] hover:text-[#1F2A2A] cursor-pointer"
                  aria-label={
                    showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'
                  }
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#2F7A6B] hover:bg-[#1E4F46] text-white py-3.5 text-base font-bold disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <p className="mt-6 text-sm leading-relaxed text-[#4A5552]">
            Lupa kata sandi? Hubungi tim pengembang untuk mengatur ulang.
          </p>
        </div>
      </main>
    </div>
  );
}
