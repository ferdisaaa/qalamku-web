import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginAdmin } from '../../services/authService';

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await loginAdmin(email.trim(), password);
            navigate('/dashboard', { replace: true });
        } catch (err) {
            setError(err.message || 'Gagal masuk. Periksa koneksi ke server.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFF4C8] px-4 text-[#2B193D]">
            <div className="w-full max-w-md bg-white rounded-2xl border-2 border-[#2B193D] shadow-[0_6px_0_#2B193D] p-8">
                <div className="mb-6">
                    <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-8 h-8 rounded-full bg-[#CBE7DB] border-2 border-[#2B193D]" />
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#2B193D]/70">
                            Qalamku Panel
                        </span>
                    </div>
                    <h1 className="text-2xl font-extrabold">Login Admin</h1>
                    <p className="text-sm text-[#2B193D]/70 mt-1">
                        Masuk menggunakan akun admin terdaftar untuk mengelola dashboard.
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-bold mb-1"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@qalamku.local"
                            className="w-full rounded-xl border-2 border-[#2B193D]/25 px-3.5 py-2.5 text-sm focus:border-[#2B193D] focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-bold mb-1"
                        >
                            Kata Sandi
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
                                className="w-full rounded-xl border-2 border-[#2B193D]/25 px-3.5 py-2.5 pr-16 text-sm focus:border-[#2B193D] focus:outline-none focus:ring-2 focus:ring-[#FFD028]"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-0 px-3 text-xs font-bold text-[#2B193D]/60 hover:text-[#2B193D] cursor-pointer"
                            >
                                {showPassword ? 'Tutup' : 'Lihat'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#FFD028] border-2 border-[#2B193D] py-2.5 text-sm font-extrabold shadow-[0_3px_0_#2B193D] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                        {loading ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link
                        to="/"
                        className="text-xs font-bold text-[#2B193D]/70 hover:text-[#2B193D] underline"
                    >
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </div>
    );
}