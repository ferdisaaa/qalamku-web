import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Menu, X } from 'lucide-react';

// Komponen pembungkus untuk animasi transisi halus saat di-scroll
function RevealOnScroll({ children, delay = 0, className = '' }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
                } ${className}`}
        >
            {children}
        </div>
    );
}

export default function KontakPage({ hideNavbar = false }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'HOME', to: '/' },
        { label: 'CARA BELAJAR', to: '/#cara-belajar' },
        { label: 'HARGA', to: '/#harga' },
        { label: 'FAQ', to: '/#faq' },
        { label: 'KONTAK', to: '/kontak', active: true },
    ];

    const explorationLinks = [
        { label: 'Membaca Iqro', href: '#cara-belajar' },
        { label: 'Menulis huruf', href: '#cara-belajar' },
        { label: 'Kuis huruf sambung', href: '#cara-belajar' },
        { label: 'Room peringkat', href: '#cara-belajar' },
    ];

    const supportLinks = [
        { label: 'Pusat bantuan', href: '#faq' },
        { label: 'Kebijakan privasi', href: '#faq' },
        { label: 'Syarat dan ketentuan', href: '#faq' },
        { label: 'Hubungi kami', href: '#kontak' },
    ];


    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="bg-[#FFF8E3] text-[#2B193D] font-sans overflow-x-hidden selection:bg-[#FFD028] selection:text-[#2B193D]">
            {/* ================= NAVBAR (Hanya tampil jika dibuka terpisah) ================= */}
            {!hideNavbar && (
                <header className="sticky top-0 z-50 bg-[#FFF4C8]/95 backdrop-blur-sm">
                    <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="w-9 h-9 rounded-full bg-[#CBE7DB] border-2 border-[#2B193D] transition-transform duration-300 group-hover:scale-105" />
                            <span className="text-xl font-extrabold tracking-tight text-[#2B193D]">
                                Qalamku
                            </span>
                        </Link>

                        <nav className="hidden lg:flex items-center gap-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.label}
                                    to={item.to}
                                    className={`relative py-1.5 text-xs font-extrabold tracking-wider transition-opacity ${item.active
                                        ? 'text-[#2B193D]'
                                        : 'text-[#2B193D]/75 hover:opacity-70'
                                        }`}
                                >
                                    {item.label}
                                    {item.active && (
                                        <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#2B193D]" />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        <div className="hidden sm:flex items-center gap-3.5">
                            <Link
                                to="/login"
                                className="px-6 py-2 rounded-full border-2 border-[#2B193D] text-xs font-extrabold tracking-wider text-[#2B193D] hover:bg-[#2B193D] hover:text-[#FFF4C8] transition-colors duration-200"
                            >
                                MASUK
                            </Link>
                            <Link
                                to="/#harga"
                                className="px-6 py-2.5 rounded-full bg-[#FFD028] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#E2B214] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                            >
                                Download App
                            </Link>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 rounded-xl border-2 border-[#2B193D] text-[#2B193D]"
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    {mobileMenuOpen && (
                        <div className="lg:hidden bg-[#FFF4C8] border-b-2 border-[#2B193D]/15 px-6 pb-6 pt-2 space-y-4">
                            <div className="flex flex-col gap-3">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.label}
                                        to={item.to}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-xs font-extrabold tracking-wider text-[#2B193D] py-1"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                            <div className="flex items-center gap-3 pt-2">
                                <Link
                                    to="/login"
                                    className="flex-1 text-center py-2.5 rounded-full border-2 border-[#2B193D] text-xs font-extrabold text-[#2B193D]"
                                >
                                    MASUK
                                </Link>
                                <Link
                                    to="/#harga"
                                    className="flex-1 text-center py-2.5 rounded-full bg-[#FFD028] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#E2B214]"
                                >
                                    Download App
                                </Link>
                            </div>
                        </div>
                    )}
                </header>
            )}

            {/* ================= FOOTER / SECTION KONTAK ================= */}
            <footer className="relative border-t border-[#F0DC9E] pt-16 pb-12">
                <div className="max-w-6xl mx-auto px-6 md:px-10">
                    {/* Grid Utama 4 Kolom */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
                        {/* Kolom 1: Brand Qalamku & Sosmed */}
                        <RevealOnScroll className="lg:col-span-4 space-y-4">
                            <a href="#home" className="inline-flex items-center gap-3 group">
                                <div className="w-9 h-9 rounded-full bg-[#CBE7DB] border-2 border-[#2B193D] transition-transform duration-300 group-hover:scale-105" />
                                <span className="text-xl font-extrabold tracking-tight text-[#2B193D]">
                                    Qalamku
                                </span>
                            </a>

                            <p className="text-xs leading-relaxed text-[#5A436E] font-medium max-w-57.5">
                                Aplikasi belajar Iqro dan huruf hijaiyah untuk anak, aman dan
                                ditemani orang tua.
                            </p>

                            {/* 3 Lingkaran Media Sosial Pink Pastel */}
                            <div className="pt-2 flex items-center gap-3">
                                {['Instagram', 'YouTube', 'WhatsApp'].map((social) => (
                                    <a
                                        key={social}
                                        href="#kontak"
                                        aria-label={social}
                                        title={social}
                                        className="w-8 h-8 rounded-full bg-[#FBCFE2] hover:bg-[#F499BE] hover:-translate-y-0.5 transition-all duration-200"
                                    />
                                ))}
                            </div>
                        </RevealOnScroll>

                        {/* Kolom 2: Eksplorasi */}
                        <RevealOnScroll delay={80} className="lg:col-span-2 space-y-4">
                            <h3 className="text-xs sm:text-[13px] font-extrabold text-[#2B193D]">
                                Eksplorasi
                            </h3>
                            <ul className="space-y-3">
                                {explorationLinks.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            className="text-xs font-medium text-[#5A436E] hover:text-[#2B193D] transition-colors"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </RevealOnScroll>

                        {/* Kolom 3: Dukungan */}
                        <RevealOnScroll delay={150} className="lg:col-span-3 space-y-4">
                            <h3 className="text-xs sm:text-[13px] font-extrabold text-[#2B193D]">
                                Dukungan
                            </h3>
                            <ul className="space-y-3">
                                {supportLinks.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            className="text-xs font-medium text-[#5A436E] hover:text-[#2B193D] transition-colors"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </RevealOnScroll>

                        {/* Kolom 4: Dapatkan Aplikasi & Tetap Terhubung */}
                        <RevealOnScroll delay={220} className="lg:col-span-3 space-y-6">
                            {/* Dapatkan Aplikasi */}
                            <div className="space-y-3">
                                <h3 className="text-xs sm:text-[13px] font-extrabold text-[#2B193D]">
                                    Dapatkan Aplikasi
                                </h3>

                                <div className="space-y-2.5 max-w-53.75">
                                    {/* Tombol Google Play */}
                                    <a
                                        href="#harga"
                                        className="flex items-center gap-3.5 bg-[#121212] hover:bg-[#242424] text-white px-4 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                                    >
                                        <span className="w-4 h-6 rounded-[3px] bg-[#38BDF8] shrink-0" />
                                        <div className="leading-tight">
                                            <span className="block text-[7px] uppercase tracking-wider text-white/75">
                                                DAPATKAN DI
                                            </span>
                                            <span className="block text-xs font-extrabold">
                                                Google Play
                                            </span>
                                        </div>
                                    </a>

                                    {/* Tombol App Store */}
                                    <a
                                        href="#harga"
                                        className="flex items-center gap-3.5 bg-[#121212] hover:bg-[#242424] text-white px-4 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                                    >
                                        <span className="w-4 h-4 rounded-full bg-white shrink-0" />
                                        <div className="leading-tight">
                                            <span className="block text-[7px] tracking-wide text-white/75">
                                                Unduh di
                                            </span>
                                            <span className="block text-xs font-extrabold">
                                                App Store
                                            </span>
                                        </div>
                                    </a>
                                </div>
                            </div>


                        </RevealOnScroll>
                    </div>

                    {/* Garis Pembatas Bawah */}
                    <div className="border-t border-[#EAD79C] pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-[11px] font-medium text-[#6E5882]">
                            © 2026 Qalamku. Belajar Iqro bersama, dari rumah.
                        </p>

                        <div className="flex items-center gap-4">

                            {/* Tombol Scroll Ke Atas */}
                            <button
                                type="button"
                                onClick={scrollToTop}
                                aria-label="Kembali ke atas"
                                title="Kembali ke atas"
                                className="w-10 h-10 rounded-full bg-[#FFD028] border-2 border-[#2B193D] shadow-[0_3px_0_#2B193D] flex items-center justify-center text-[#2B193D] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shrink-0"
                            >
                                <ArrowUp size={17} className="stroke-[2.75]" />
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}