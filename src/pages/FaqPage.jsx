import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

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

export default function FaqPage({ hideNavbar = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const navItems = [
    { label: 'HOME', to: '/' },
    { label: 'CARA BELAJAR', to: '/#cara-belajar' },
    { label: 'HARGA', to: '/#harga' },
    { label: 'FAQ', to: '/faq', active: true },
    { label: 'KONTAK', to: '/#kontak' },
  ];

  const trustCards = [
    {
      title: 'Keamanan anak',
      description:
        'Tanpa iklan dan tanpa obrolan dengan orang asing. Akun dikelola orang tua.',
    },
    {
      title: 'Privasi',
      description:
        'Kami hanya menyimpan nama panggilan, email orang tua, dan kemajuan belajar. Isi kebijakan masih draf.',
    },
    {
      title: 'Syarat pengguna',
      description:
        'Aplikasi gratis untuk belajar Iqro. Syarat lengkap masih draf dan perlu ditinjau tim.',
    },
  ];

  const faqItems = [
    {
      question: 'Bagaimana cara mendaftar?',
      answer:
        'Orang tua dapat mendaftarkan akun menggunakan alamat email aktif dan kata sandi melalui aplikasi Qalamku, lalu mengatur nama panggilan untuk anak.',
    },
    {
      question: 'Apakah Qalamku perlu internet?',
      answer:
        'Koneksi internet diperlukan saat proses pendaftaran, masuk akun, menyimpan progres bintang, serta memperbarui peringkat skor di Room Kuis.',
    },
    {
      question: 'Jilid Iqro apa saja yang ada?',
      answer:
        'Saat ini tersedia Iqro Jilid 1 dan Jilid 2 yang dilengkapi suara pelafalan tiap huruf, serta akses jilid lanjutan untuk pengguna Paket Premium.',
    },
    {
      question: 'Kenapa Kuis meminta izin mikrofon?',
      answer:
        'Fitur Kuis huruf sambung melatih anak menjawab dengan melafalkan bacaan secara langsung, sehingga mikrofon diperlukan untuk menangkap suara jawaban anak.',
    },
    {
      question: 'Saya lupa kata sandi, bagaimana?',
      answer:
        'Orang tua dapat memilih opsi lupa kata sandi pada halaman Masuk aplikasi atau mengubahnya melalui menu Informasi Akun di halaman Profil.',
    },
  ];

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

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

      {/* ================= SECTION FAQ ================= */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          {/* BAGIAN ATAS: AMAN UNTUK ANAK, TENANG UNTUK ORANG TUA */}
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#2B193D]">
              Aman untuk anak, tenang untuk orang tua
            </h2>
          </RevealOnScroll>

          {/* Grid 3 Kartu Keamanan & Privasi */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto mb-20 md:mb-24">
            {trustCards.map((card, idx) => (
              <RevealOnScroll key={card.title} delay={idx * 90}>
                <div className="h-full bg-[#FFF9E6] rounded-2xl p-6 sm:p-7 shadow-[0_3px_0_rgba(43,25,61,0.06)] hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#2B193D] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4A355C] font-medium">
                    {card.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* BAGIAN BAWAH: PERTANYAAN YANG SERING DITANYA */}
          <RevealOnScroll className="text-center max-w-xl mx-auto mb-9 md:mb-11">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#2B193D]">
              Pertanyaan yang sering ditanya
            </h2>
          </RevealOnScroll>

          {/* Daftar Accordion FAQ */}
          <div className="max-w-3xl mx-auto space-y-3.5">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <RevealOnScroll key={item.question} delay={idx * 70}>
                  <div className="bg-white rounded-2xl shadow-[0_3px_0_rgba(43,25,61,0.06)] overflow-hidden transition-all duration-300">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FFFDF5] transition-colors"
                    >
                      <span className="text-xs sm:text-sm font-extrabold text-[#2B193D]">
                        {item.question}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full bg-[#F8D5E6] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        <ChevronDown
                          size={15}
                          className="text-[#2B193D] stroke-[2.75]"
                        />
                      </span>
                    </button>

                    {/* Konten Jawaban Expandable */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 pt-1 text-xs sm:text-[13px] leading-relaxed text-[#4A355C] font-medium border-t border-[#FFF4C8]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}