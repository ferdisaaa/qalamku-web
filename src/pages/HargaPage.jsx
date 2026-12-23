import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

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
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HargaPage({ hideNavbar = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'HOME', to: '/' },
    { label: 'CARA BELAJAR', to: '/#cara-belajar' },
    { label: 'HARGA', to: '/harga', active: true },
    { label: 'FAQ', to: '/#faq' },
    { label: 'KONTAK', to: '/#kontak' },
  ];

  const freeFeatures = [
    'Membaca Iqro 1 dan 2 dengan suara',
    'Menulis huruf, dinilai dan dapat bintang',
    'Kuis huruf sambung (10 level)',
    'Room peringkat mingguan',
    'Profil dan lencana',
  ];

  const premiumFeatures = [
    'Semua fitur Gratis',
    'Laporan kemajuan untuk orang tua',
    'Lebih dari satu profil anak',
    'Iqro jilid lanjutan',
    'Dukungan prioritas',
  ];

  return (
    <div className="bg-[#FFF4C8] text-[#2B193D] font-sans overflow-x-hidden selection:bg-[#FFD028] selection:text-[#2B193D]">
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

      {/* ================= SECTION HARGA: PILIH PAKET BELAJAR ================= */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          {/* Header Section */}
          <RevealOnScroll className="text-center max-w-xl mx-auto mb-12 md:mb-14">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#2B193D]">
              Pilih paket belajar
            </h2>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4A355C] font-medium">
              Mulai gratis, naik paket kapan saja. Harga di bawah contoh dan
              masih bisa diubah tim.
            </p>
          </RevealOnScroll>

          {/* Grid 2 Kartu Paket */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto items-stretch">
            {/* KARTU 1: PAKET GRATIS */}
            <RevealOnScroll delay={80} className="flex">
              <div className="w-full bg-white rounded-[28px] p-8 sm:p-9 flex flex-col justify-between shadow-[0_6px_0_#F8C5DC] hover:-translate-y-1.5 transition-transform duration-300">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#2B193D]">
                    Paket Gratis
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#5A436E] font-medium">
                    Cukup untuk belajar Iqro setiap hari.
                  </p>

                  {/* Nominal Harga */}
                  <div className="mt-6 mb-7">
                    <span className="text-4xl sm:text-[44px] font-black tracking-tight text-[#2B193D]">
                      Rp 0
                    </span>
                  </div>

                  {/* Daftar Fitur Paket Gratis */}
                  <ul className="space-y-3.5">
                    {freeFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-xs sm:text-[13px] font-bold text-[#2B193D]"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#1B4D3E] ring-2 ring-[#CBE7DB] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tombol CTA Paket Gratis */}
                <div className="mt-9">
                  <Link
                    to="/login"
                    className="block w-full text-center py-3.5 rounded-full bg-white border-2 border-[#B81D65] text-xs sm:text-sm font-extrabold text-[#B81D65] hover:bg-[#B81D65] hover:text-white transition-colors duration-200"
                  >
                    Gunakan Gratis
                  </Link>
                </div>
              </div>
            </RevealOnScroll>

            {/* KARTU 2: PAKET PREMIUM */}
            <RevealOnScroll delay={180} className="flex">
              <div className="w-full bg-[#B81D65] text-white rounded-[28px] p-8 sm:p-9 flex flex-col justify-between shadow-[0_6px_0_#851146] hover:-translate-y-1.5 transition-transform duration-300">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Paket Premium
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-white/85 font-medium">
                    Akses penuh dan dukungan prioritas.
                  </p>

                  {/* Nominal Harga */}
                  <div className="mt-6 mb-7 flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-[44px] font-black tracking-tight text-white">
                      Rp 20rb
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white/90">
                      /bulan
                    </span>
                  </div>

                  {/* Daftar Fitur Paket Premium */}
                  <ul className="space-y-3.5">
                    {premiumFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-xs sm:text-[13px] font-bold text-white"
                      >
                        <span className="w-4 h-4 rounded-full bg-white ring-2 ring-[#FFD028]/70 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tombol CTA Paket Premium */}
                <div className="mt-9">
                  <Link
                    to="/login"
                    className="block w-full text-center py-3.5 rounded-full bg-[#FFD028] text-xs sm:text-sm font-extrabold text-[#2B193D] shadow-[0_3px_0_#D4A411] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                  >
                    Pilih Premium
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}