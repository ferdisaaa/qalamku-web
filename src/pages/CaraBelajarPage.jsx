import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Square,
    Pencil,
    Circle,
    Trophy,
    Check,
    Menu,
    X,
    Star,
    ChevronRight,
} from 'lucide-react';

// Komponen pembungkus untuk transisi halus saat di-scroll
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
            { threshold: 0.12 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${className}`}
        >
            {children}
        </div>
    );
}

export default function CaraBelajarPage({ hideNavbar = false }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'HOME', to: '/' },
        { label: 'CARA BELAJAR', to: '/carabelajar', active: true },
        { label: 'HARGA', to: '/#harga' },
        { label: 'FAQ', to: '/#faq' },
        { label: 'KONTAK', to: '/#kontak' },
    ];

    const learningPillars = [
        {
            title: 'Membaca Iqro',
            description: 'Jilid 1 dan 2 dengan suara tiap huruf, halaman demi halaman.',
            cardBg: 'bg-[#F9DBB9]',
            icon: <Square size={18} className="text-[#E87A24] stroke-[2.5]" />,
        },
        {
            title: 'Menulis',
            description:
                'Menulis huruf di layar, tulisan dinilai dan anak dapat bintang.',
            cardBg: 'bg-[#CBEFDB]',
            icon: <Pencil size={18} className="text-[#2BB66B] stroke-[2.5]" />,
        },
        {
            title: 'Kuis',
            description: 'Sepuluh level huruf sambung, jawab dengan suara.',
            cardBg: 'bg-[#FBCFE2]',
            icon: <Circle size={18} className="text-[#E55B98] stroke-[2.5]" />,
        },
        {
            title: 'Room',
            description:
                'Papan peringkat skor Kuis supaya belajar terasa seperti bermain.',
            cardBg: 'bg-[#FCE99F]',
            icon: <Trophy size={18} className="text-[#D99B16] stroke-[2.5]" />,
        },
    ];

    const roomHighlights = [
        'Podium juara 1 sampai 3',
        'Posisi anak selalu terlihat di bawah',
        'Hanya skor Kuis huruf sambung yang dihitung',
    ];

    const profileHighlights = [
        'Statistik bintang, halaman Iqro, dan level Kuis',
        'Lencana untuk setiap pencapaian',
        'Edit profil, ganti kata sandi, dan atur suara',
    ];

    return (
        <div className="bg-[#FFF4C8] text-[#2B193D] font-sans overflow-x-hidden selection:bg-[#FFD028] selection:text-[#2B193D]">
            <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        .animate-float-slow {
          animation: floatSlow 4.5s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: floatSlow 5.5s ease-in-out 1.5s infinite;
        }
      `}</style>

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

            {/* ================= BAGIAN 1: DIRANCANG UNTUK CARA BELAJAR ANAK ================= */}
            <section className="relative pt-10 pb-20 md:pt-14 md:pb-28">
                {/* Dekorasi Huruf Hijaiyah Melayang */}
                <div aria-hidden="true" className="pointer-events-none select-none">
                    <span className="absolute left-[10%] top-28 text-3xl font-bold text-[#9CE2BE]/80 animate-float-slow">
                        س
                    </span>
                    <span className="hidden sm:block absolute left-[28%] top-20 text-3xl font-bold text-[#F3A7C1]/75 animate-float-delayed">
                        ط
                    </span>
                    <span className="hidden sm:block absolute left-[34%] top-24 text-3xl font-bold text-[#F3A7C1]/75 animate-float-slow">
                        ض
                    </span>
                    <span className="hidden md:block absolute right-[10%] top-16 text-3xl font-bold text-[#F3A7C1]/75 animate-float-delayed">
                        ط
                    </span>
                    <span className="hidden md:block absolute left-[40%] bottom-10 text-3xl font-bold text-[#F3A7C1]/70 animate-float-slow">
                        ل
                    </span>
                    <span className="hidden md:block absolute left-[53%] bottom-12 text-3xl font-bold text-[#F3A7C1]/70 animate-float-delayed">
                        ب
                    </span>
                </div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
                    {/* Header Section */}
                    <RevealOnScroll className="text-center max-w-xl mx-auto mb-12 md:mb-14">
                        <p className="text-xs font-bold tracking-wide text-[#5A436E] mb-2">
                            Qalamku
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#2B193D]">
                            Dirancang untuk cara belajar anak
                        </h1>
                        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4A355C] font-medium">
                            Empat bagian yang saling melengkapi, dari mengenal huruf sampai
                            bermain bersama teman.
                        </p>
                    </RevealOnScroll>

                    {/* Grid 4 Kartu Kiri + Mockup Ponsel Kuis Kanan */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        {/* 4 Kartu Pilar Belajar */}
                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {learningPillars.map((item, idx) => (
                                <RevealOnScroll key={item.title} delay={idx * 90}>
                                    <div
                                        className={`${item.cardBg} h-full rounded-2xl p-6 shadow-[0_3px_0_rgba(43,25,61,0.08)] hover:-translate-y-1 transition-transform duration-300`}
                                    >
                                        <div className="mb-4">{item.icon}</div>
                                        <h2 className="text-base font-extrabold text-[#2B193D] mb-1.5">
                                            {item.title}
                                        </h2>
                                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#3D2554]/90 font-medium">
                                            {item.description}
                                        </p>
                                    </div>
                                </RevealOnScroll>
                            ))}
                        </div>

                        {/* Mockup Ponsel: Layar Kuis */}
                        <div className="lg:col-span-4 flex justify-center lg:justify-end">
                            <RevealOnScroll delay={220}>
                                <div className="w-61.25 bg-[#FFF4C8] border-4 border-[#2B193D] rounded-[34px] p-4 shadow-[0_16px_34px_rgba(43,25,61,0.12)] hover:-translate-y-1.5 transition-transform duration-500">
                                    <p className="text-xs font-extrabold text-[#2B193D] mb-3 px-1">
                                        Kuis
                                    </p>

                                    {/* Kartu Soal Ungu */}
                                    <div className="bg-[#9E77ED] rounded-2xl py-6 px-4 text-center text-white shadow-xs">
                                        <span className="text-[10px] font-bold tracking-wide text-white/90">
                                            Level 2
                                        </span>
                                        <div className="text-5xl font-bold my-2 leading-none">
                                            ب
                                        </div>
                                        <p className="text-[9px] text-white/85 font-medium mt-2">
                                            Ucapkan huruf ini
                                        </p>
                                    </div>

                                    {/* Progress Level */}
                                    <div className="mt-3 bg-white rounded-xl p-3 shadow-2xs">
                                        <div className="flex items-center justify-between text-[9px] font-bold text-[#2B193D] mb-2">
                                            <span>Level saat ini: Huruf dasar</span>
                                            <span className="text-[#E55B98]">2/10</span>
                                        </div>
                                        <div className="w-full h-2 rounded-full bg-[#FAD2E4] overflow-hidden">
                                            <div className="w-[38%] h-full rounded-full bg-[#E55B98]" />
                                        </div>
                                    </div>

                                    {/* Kartu Bintang */}
                                    <div className="mt-2.5 bg-white rounded-xl px-3.5 py-2.5 flex items-center justify-between shadow-2xs">
                                        <span className="text-[10px] font-bold text-[#2B193D]">
                                            Bintang
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#D99B16]">
                                            <Star
                                                size={12}
                                                className="fill-[#FFD028] text-[#D99B16]"
                                            />
                                            12
                                        </span>
                                    </div>

                                    <div className="h-14" />
                                </div>
                            </RevealOnScroll>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= BAGIAN 2: BERSAING SEHAT LEWAT ROOM KUIS ================= */}
            <section className="relative py-16 md:py-24">
                {/* Dekorasi Huruf Hijaiyah */}
                <div aria-hidden="true" className="pointer-events-none select-none">
                    <span className="hidden md:block absolute right-[18%] top-20 text-3xl font-bold text-[#F3A7C1]/70 animate-float-slow">
                        د
                    </span>
                    <span className="hidden md:block absolute right-[30%] bottom-24 text-3xl font-bold text-[#F3A7C1]/70 animate-float-delayed">
                        ك
                    </span>
                    <span className="hidden md:block absolute right-[18%] bottom-24 text-3xl font-bold text-[#F3A7C1]/70 animate-float-slow">
                        ت
                    </span>
                    <span className="hidden sm:block absolute left-[42%] bottom-10 text-3xl font-bold text-[#9CE2BE]/80 animate-float-delayed">
                        ز
                    </span>
                </div>

                <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Kolom Kiri: Panel Pink + Mockup Ponsel Room Kuis */}
                    <div className="lg:col-span-5 relative flex justify-center">
                        {/* Panel Latar Pink di Sisi Kiri */}
                        <div
                            aria-hidden="true"
                            className="absolute -left-12 sm:-left-24 lg:-left-36 top-6 bottom-4 w-[88%] bg-[#F7A8CA] rounded-r-[28px]"
                        />

                        <RevealOnScroll className="relative z-10">
                            <div className="w-61.25g-[#FFF4C8] boborder-4order-[#2B193D] rounded-[34px] p-4 shadow-[0_16px_34px_rgba(43,25,61,0.14)] hover:-translate-y-1.5 transition-transform duration-500">
                                <p className="text-xs font-extrabold text-[#2B193D] mb-4 px-1">
                                    Room Kuis
                                </p>

                                {/* Podium Juara 1, 2, 3 */}
                                <div className="grid grid-cols-3 gap-1.5 items-end text-center px-1 mb-3">
                                    {/* Juara 2 */}
                                    <div>
                                        <p className="text-[8px] font-bold text-[#4A355C] mb-1 truncate">
                                            Zahra
                                        </p>
                                        <div className="h-14 bg-[#F399BE] rounded-t-xl flex items-center justify-center text-xs font-black text-[#2B193D]">
                                            2
                                        </div>
                                    </div>
                                    {/* Juara 1 */}
                                    <div>
                                        <p className="text-[8px] font-extrabold text-[#2B193D] mb-1 truncate">
                                            Fatimah
                                        </p>
                                        <div className="h-20 bg-[#E55B98] rounded-t-xl flex items-center justify-center text-sm font-black text-white">
                                            1
                                        </div>
                                    </div>
                                    {/* Juara 3 */}
                                    <div>
                                        <p className="text-[8px] font-bold text-[#4A355C] mb-1 truncate">
                                            Umar
                                        </p>
                                        <div className="h-11 bg-[#F7B6D2] rounded-t-xl flex items-center justify-center text-xs font-black text-[#2B193D]">
                                            3
                                        </div>
                                    </div>
                                </div>

                                {/* Daftar Peringkat */}
                                <div className="space-y-1.5">
                                    {[
                                        { rank: '1', name: 'Fatimah', score: '620' },
                                        { rank: '2', name: 'Zahra', score: '580' },
                                        { rank: '3', name: 'Umar', score: '540' },
                                    ].map((row) => (
                                        <div
                                            key={row.rank}
                                            className="bg-white rounded-lg px-2.5 py-1.5 flex items-center justify-between text-[9px] font-bold text-[#2B193D]"
                                        >
                                            <span>
                                                {row.rank}. {row.name}
                                            </span>
                                            <span className="text-[#5A436E]">{row.score}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Posisi Anak (Selalu Terlihat di Bawah) */}
                                <div className="mt-3 bg-[#FBCFE2] border-2 border-[#E55B98] rounded-xl px-2.5 py-2 flex items-center justify-between text-[9px] font-extrabold text-[#2B193D]">
                                    <span>Aisyah (kamu)</span>
                                    <span className="text-[#B82E6B]">310</span>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>

                    {/* Kolom Kanan: Penjelasan Room Kuis */}
                    <div className="lg:col-span-7 lg:pl-6">
                        <RevealOnScroll delay={120} className="max-w-lg space-y-4">
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#2B193D]">
                                Bersaing sehat lewat Room Kuis
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A355C] font-medium">
                                Room menampilkan peringkat skor Kuis huruf sambung, pilih minggu
                                ini atau sepanjang waktu.
                            </p>

                            <ul className="pt-2 space-y-3">
                                {roomHighlights.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#2B193D]"
                                    >
                                        <Check
                                            size={17}
                                            className="text-[#1E7E48] stroke-3 shrink-0"
                                        />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* ================= BAGIAN 3: PANTAU KEMAJUAN BELAJAR DARI PROFIL ================= */}
            <section className="relative pt-16 pb-28 md:pt-24 md:pb-36">
                {/* Dekorasi Huruf Hijaiyah */}
                <div aria-hidden="true" className="pointer-events-none select-none">
                    <span className="hidden sm:block absolute left-[10%] top-24 text-3xl font-bold text-[#F6B697]/80 animate-float-slow">
                        و
                    </span>
                    <span className="hidden sm:block absolute left-[8%] bottom-36 text-3xl font-bold text-[#F6B697]/80 animate-float-delayed">
                        ر
                    </span>
                    <span className="hidden md:block absolute left-[48%] bottom-28 text-3xl font-bold text-[#F5DC7A] animate-float-slow">
                        س
                    </span>
                    <span className="hidden md:block absolute left-[51%] bottom-14 text-3xl font-bold text-[#F3A7C1]/75 animate-float-delayed">
                        ذ
                    </span>
                    <span className="hidden sm:block absolute left-[14%] bottom-10 text-3xl font-bold text-[#F3A7C1]/75 animate-float-slow">
                        ت
                    </span>
                    <span className="hidden sm:block absolute left-[26%] bottom-12 text-3xl font-bold text-[#9CE2BE]/80 animate-float-delayed">
                        ز
                    </span>
                    <span className="hidden md:block absolute right-[38%] bottom-8 text-3xl font-bold text-[#F6B697]/80 animate-float-slow">
                        ح
                    </span>
                </div>

                <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Kolom Kiri: Penjelasan Profil & Tombol CTA */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                        <RevealOnScroll className="max-w-lg space-y-4">
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#2B193D]">
                                Pantau kemajuan belajar dari Profil
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A355C] font-medium">
                                Orang tua dapat melihat bintang, lencana, dan data akun, lalu
                                mengatur nama panggilan dan kata sandi.
                            </p>

                            <ul className="pt-2 space-y-3">
                                {profileHighlights.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#2B193D]"
                                    >
                                        <Check
                                            size={17}
                                            className="text-[#1E7E48] stroke-3 shrink-0"
                                        />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-4">
                                <Link
                                    to="/profil"
                                    className="inline-block px-7 py-3 rounded-full bg-[#F39237] hover:bg-[#e58327] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#C97120] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                                >
                                    Lihat halaman Profil
                                </Link>
                            </div>
                        </RevealOnScroll>
                    </div>

                    {/* Kolom Kanan: Panel Pink + Mockup Ponsel Profil */}
                    <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center">
                        {/* Panel Latar Pink di Sisi Kanan */}
                        <div
                            aria-hidden="true"
                            className="absolute -right-12 sm:-right-24 lg:-right-36 top-6 bottom-4 w-[88%] bg-[#F7A8CA] rounded-l-[28px]"
                        />

                        <RevealOnScroll delay={150} className="relative z-10">
                            <div className="w-61.25 bg-[#FFF4C8] border-4der-[#2B193D] rounded-[34px] overflow-hidden shadow-[0_16px_34px_rgba(43,25,61,0.14)] hover:-translate-y-1.5 transition-transform duration-500">
                                {/* Header Pink Profil */}
                                <div className="bg-[#F7A8CA] pt-3.5 pb-8 px-4">
                                    <p className="text-xs font-extrabold text-white">Profil</p>
                                </div>

                                {/* Konten Profil */}
                                <div className="px-4 pb-5 -mt-6 text-center">
                                    <div className="w-12 h-12 rounded-full bg-white border-2 border-[#2B193D] mx-auto flex items-center justify-center text-sm font-black text-[#2B193D]">
                                        A
                                    </div>
                                    <p className="mt-2 text-xs font-extrabold text-[#2B193D]">
                                        Aisyah
                                    </p>
                                    <p className="text-[9px] text-[#6E5882] font-medium">
                                        aisyah@qalamku.id
                                    </p>

                                    {/* 3 Statistik */}
                                    <div className="mt-3.5 grid grid-cols-3 gap-1.5">
                                        {[
                                            { value: '12', label: 'Bintang' },
                                            { value: '5', label: 'Iqro' },
                                            { value: '3', label: 'Kuis' },
                                        ].map((stat) => (
                                            <div
                                                key={stat.label}
                                                className="bg-white rounded-xl py-2 px-1 shadow-2xs"
                                            >
                                                <p className="text-xs font-black text-[#2B193D]">
                                                    {stat.value}
                                                </p>
                                                <p className="text-[8px] font-semibold text-[#6E5882]">
                                                    {stat.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Informasi Akun */}
                                    <div className="mt-4 text-left">
                                        <p className="text-[8px] font-extrabold text-[#5A436E] mb-1.5 px-0.5">
                                            Informasi akun
                                        </p>
                                        <div className="space-y-1.5">
                                            <div className="bg-white rounded-lg px-2.5 py-2 flex items-center justify-between text-[9px] font-bold text-[#2B193D]">
                                                <span>Ganti kata sandi</span>
                                                <ChevronRight size={11} className="text-[#6E5882]" />
                                            </div>
                                            <div className="bg-white rounded-lg px-2.5 py-2 flex items-center justify-between text-[9px] font-bold text-[#2B193D]">
                                                <span>Suara dan tampilan</span>
                                                <ChevronRight size={11} className="text-[#6E5882]" />
                                            </div>
                                            <div className="bg-white rounded-lg px-2.5 py-2 flex items-center justify-between text-[9px] font-bold text-[#E04F5F]">
                                                <span>Keluar</span>
                                                <ChevronRight size={11} className="text-[#E04F5F]" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>
        </div>
    );
}