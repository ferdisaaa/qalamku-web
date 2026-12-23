import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Menu, X } from 'lucide-react';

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
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function LandingPage({ hideNavbar = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'HOME', href: '#home', active: true },
    { label: 'CARA BELAJAR', href: '#cara-belajar' },
    { label: 'HARGA', href: '#harga' },
    { label: 'FAQ', href: '#faq' },
    { label: 'KONTAK', href: '#kontak' },
  ];

  const phoneFeatures = [
    {
      title: 'Membaca Iqro',
      subtitle: 'Jilid 1 dan 2, ada suara',
      bgColor: 'bg-[#F78C38]',
    },
    {
      title: 'Menulis',
      subtitle: 'Tulis di layar, dapat bintang',
      bgColor: 'bg-[#44C97E]',
    },
    {
      title: 'Kuis',
      subtitle: '10 level huruf sambung',
      bgColor: 'bg-[#9A6DF2]',
    },
  ];

  return (
    <div className="bg-[#FFF4C8] text-[#2B193D] font-sans overflow-x-hidden selection:bg-[#FFD028] selection:text-[#2B193D]">
      {/* Animasi mengambang halus untuk dekorasi latar */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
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
            {/* Logo Qalamku */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-full bg-[#CBE7DB] border-2 border-[#2B193D] transition-transform duration-300 group-hover:scale-105" />
              <span className="text-xl font-extrabold tracking-tight text-[#2B193D]">
                Qalamku
              </span>
            </Link>

            {/* Menu Navigasi Desktop */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative py-1.5 text-xs font-extrabold tracking-wider transition-opacity ${
                    item.active
                      ? 'text-[#2B193D]'
                      : 'text-[#2B193D]/75 hover:opacity-70'
                  }`}
                >
                  {item.label}
                  {item.active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#2B193D]" />
                  )}
                </a>
              ))}
            </nav>

            {/* Tombol Aksi Kanan */}
            <div className="hidden sm:flex items-center gap-3.5">
              <Link
                to="/login"
                className="px-6 py-2 rounded-full border-2 border-[#2B193D] text-xs font-extrabold tracking-wider text-[#2B193D] hover:bg-[#2B193D] hover:text-[#FFF4C8] transition-colors duration-200"
              >
                MASUK
              </Link>
              <a
                href="#harga"
                className="px-6 py-2.5 rounded-full bg-[#FFD028] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#E2B214] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Download App
              </a>
            </div>

            {/* Tombol Hamburger Mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border-2 border-[#2B193D] text-[#2B193D]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Dropdown Menu Mobile */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-[#FFF4C8] border-b-2 border-[#2B193D]/15 px-6 pb-6 pt-2 space-y-4">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-extrabold tracking-wider text-[#2B193D] py-1"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  to="/login"
                  className="flex-1 text-center py-2.5 rounded-full border-2 border-[#2B193D] text-xs font-extrabold text-[#2B193D]"
                >
                  MASUK
                </Link>
                <a
                  href="#harga"
                  className="flex-1 text-center py-2.5 rounded-full bg-[#FFD028] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#E2B214]"
                >
                  Download App
                </a>
              </div>
            </div>
          )}
        </header>
      )}

      {/* ================= HERO SECTION (qalamku-landing 1) ================= */}
      <section className="relative pt-3">
        {/* Pola Bergerigi (Zigzag) Pembatas Atas Pink */}
        <div
          className="w-full h-3.5 overflow-hidden"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='14' viewBox='0 0 28 14'%3E%3Cpolygon points='14,0 28,14 0,14' fill='%23F9B8D3'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat-x',
            backgroundPosition: 'left bottom',
          }}
        />

        {/* Area Utama Pink dengan Potongan Diagonal di Bawah */}
        <div className="relative bg-[#F499BE] pt-12 pb-28 md:pt-16 md:pb-36 overflow-hidden">
          {/* Dekorasi Huruf Hijaiyah & Bentuk Geometris Latar */}
          <div aria-hidden="true" className="pointer-events-none select-none">
            {/* Setengah lingkaran peach di kiri bawah */}
            <div className="absolute -left-6 bottom-24 w-24 h-12 bg-[#F7A683] rounded-t-full rotate-32ity-90" />

            {/* Lingkaran lembut di tengah */}
            <div className="hidden md:block absolute left-[44%] top-[44%] w-16 h-16 rounded-full bg-[#FBC4DC]/80 animate-float-slow" />

            {/* Huruf-huruf Hijaiyah transparan */}
            <span className="absolute left-[4%] top-[42%] text-3xl md:text-4xl font-bold text-[#FAD2E4]/75 animate-float-slow">
              د
            </span>
            <span className="absolute left-[31%] top-[33%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-delayed">
              ي
            </span>
            <span className="absolute left-[14%] bottom-[16%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-slow">
              ح
            </span>
            <span className="hidden sm:block absolute left-[44%] top-[16%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-delayed">
              ث
            </span>
            <span className="hidden sm:block absolute left-[52%] top-[14%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-slow">
              ط
            </span>
            <span className="hidden md:block absolute left-[44%] top-[32%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-delayed">
              ل
            </span>
            <span className="hidden md:block absolute left-[58%] top-[46%] text-3xl md:text-4xl font-bold text-[#FAD2E4]/75 animate-float-slow">
              و
            </span>
            <span className="hidden md:block absolute left-[45%] top-[59%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-delayed">
              م
            </span>
            <span className="hidden md:block absolute left-[49%] bottom-[18%] text-4xl md:text-5xl font-bold text-[#FAD2E4]/75 animate-float-slow">
              ظ
            </span>
            <span className="hidden lg:block absolute right-[2%] top-[35%] text-4xl font-bold text-[#FAD2E4]/75 animate-float-delayed">
              ث
            </span>
            <span className="hidden lg:block absolute right-[2%] top-[56%] text-4xl font-bold text-[#FAD2E4]/75 animate-float-slow">
              ط
            </span>
          </div>

          {/* Konten Utama Hero */}
          <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Kolom Kiri: Headline & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <RevealOnScroll delay={50}>
                <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black leading-[1.12] tracking-tight text-[#2B193D]">
                  Belajar Iqro jadi
                  <br />
                  lebih
                  <br />
                  menyenangkan
                </h1>
              </RevealOnScroll>

              <RevealOnScroll delay={150}>
                <p className="text-base md:text-[17px] leading-relaxed text-[#3D2554] max-w-md font-medium">
                  Membaca huruf hijaiyah dengan suara, menulis di layar, lalu
                  bermain kuis untuk mengumpulkan bintang. Untuk anak, ditemani
                  orang tua.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay={250}>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <a
                    href="#harga"
                    className="px-8 py-3.5 rounded-full bg-[#FFD028] text-sm font-extrabold text-[#2B193D] shadow-[0_4px_0_#E2B214] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                  >
                    Mulai belajar
                  </a>

                  <a
                    href="#cara-belajar"
                    className="inline-flex items-center gap-2.5 text-sm font-extrabold text-[#2B193D] hover:opacity-75 transition-opacity group"
                  >
                    <span className="w-6 h-6 rounded-full border-2 border-[#2B193D] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Play size={11} className="fill-[#2B193D] ml-0.5" />
                    </span>
                    Lihat cara kerjanya
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            {/* Kolom Kanan: Mockup UI Aplikasi Mobile Qalamku */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <RevealOnScroll delay={200}>
                <div className="w-67.5 sm:w-71.25 bg-[#FFF4C8] border-4 border-[#2B193D] rounded-[36px] p-4 shadow-[0_18px_38px_rgba(43,25,61,0.14)] transition-transform duration-500 hover:-translate-y-1.5">
                  {/* Header Dalam Ponsel */}
                  <div className="flex items-center gap-3 pt-1 pb-4">
                    <div className="w-9 h-9 rounded-full bg-[#F8D5E6] border-2 border-[#2B193D] flex items-center justify-center text-xs font-extrabold text-[#2B193D]">
                      A
                    </div>
                    <div className="leading-tight">
                      <p className="text-[10px] font-medium text-[#5A436E]">
                        Selamat datang,
                      </p>
                      <p className="text-xs font-extrabold text-[#2B193D]">
                        Halo, Aisyah!
                      </p>
                    </div>
                  </div>

                  {/* Subjudul Pilihan Belajar */}
                  <p className="text-[10px] font-semibold text-[#4A355C] mb-2.5">
                    Mau belajar apa hari ini?
                  </p>

                  {/* 3 Kartu Fitur Showcase */}
                  <div className="space-y-2.5">
                    {phoneFeatures.map((feat) => (
                      <div
                        key={feat.title}
                        className={`${feat.bgColor} rounded-xl px-3.5 py-3 flex items-center justify-between text-white shadow-xs`}
                      >
                        <div>
                          <h3 className="text-xs font-extrabold leading-snug">
                            {feat.title}
                          </h3>
                          <p className="text-[9px] text-white/90 mt-0.5">
                            {feat.subtitle}
                          </p>
                        </div>
                        <div className="w-10 h-5 rounded-full bg-white shrink-0" />
                      </div>
                    ))}
                  </div>

                  {/* Ruang Kosong & Navigasi Bawah Ponsel */}
                  <div className="mt-24 pt-3 flex items-center justify-around text-[9px] font-bold text-[#6E5882]">
                    <span className="px-4 py-1 rounded-full bg-[#F7B2D0] text-[#2B193D] font-extrabold">
                      Beranda
                    </span>
                    <span>Room</span>
                    <span>Profil</span>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>

          {/* Potongan Diagonal Bawah Transisi ke Section Berikutnya (#FFF4C8) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none"
          >
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="w-full h-14 sm:h-20 md:h-24 block"
            >
              <polygon points="0,120 1440,20 1440,120" fill="#FFF4C8" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}