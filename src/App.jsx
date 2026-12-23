import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LandingPage from './pages/LandingPage';
import CaraBelajarPage from './pages/CaraBelajarPage';
import HargaPage from './pages/HargaPage';
// Nanti tinggal aktifkan import halaman berikutnya di bawah ini:
// import HargaPage from './pages/HargaPage';
import FaqPage from './pages/FaqPage';
import KontakPage from './pages/KontakPage';
// import LoginPage from './pages/LoginPage';

const NAV_SECTIONS = [
  { id: 'home', label: 'HOME' },
  { id: 'cara-belajar', label: 'CARA BELAJAR' },
  { id: 'harga', label: 'HARGA' },
  { id: 'faq', label: 'FAQ' },
  { id: 'kontak', label: 'KONTAK' },
];

function MainProfileWebsite() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Otomatis memindahkan garis bawah tab mengikuti posisi scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(NAV_SECTIONS[i].id);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveTab(NAV_SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll mulus saat tab diklik
  const scrollToSection = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);

    const target = document.getElementById(id);
    if (target) {
      const yOffset = -76; // Kompensasi tinggi navbar sticky
      const y =
        target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF4C8] text-[#2B193D] font-sans selection:bg-[#FFD028] selection:text-[#2B193D]">
      {/* ================= STICKY NAVBAR ================= */}
      <header className="sticky top-0 z-50 bg-[#FFF4C8]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          {/* Logo Qalamku */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-[#CBE7DB] border-2 border-[#2B193D] transition-transform duration-300 group-hover:scale-105" />
            <span className="text-xl font-extrabold tracking-tight text-[#2B193D]">
              Qalamku
            </span>
          </button>

          {/* Menu Tab Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1.5 text-xs font-extrabold tracking-wider cursor-pointer transition-colors duration-200 ${isActive
                    ? 'text-[#2B193D]'
                    : 'text-[#2B193D]/70 hover:text-[#2B193D]'
                    }`}
                >
                  {item.label}
                  {/* Garis di bawah tulisan tab aktif */}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#2B193D] transition-all duration-300 ${isActive
                      ? 'opacity-100 scale-x-100'
                      : 'opacity-0 scale-x-0'
                      }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Tombol Aksi Kanan */}
          <div className="hidden sm:flex items-center gap-3.5">
            <Link
              to="/login"
              className="px-6 py-2 rounded-full border-2 border-[#2B193D] text-xs font-extrabold tracking-wider text-[#2B193D] hover:bg-[#2B193D] hover:text-[#FFF4C8] transition-colors duration-200"
            >
              MASUK
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('harga')}
              className="px-6 py-2.5 rounded-full bg-[#FFD028] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#E2B214] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              Download App
            </button>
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
            <div className="flex flex-col items-start gap-3">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative py-1 text-xs font-extrabold tracking-wider ${isActive ? 'text-[#2B193D]' : 'text-[#2B193D]/70'
                      }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="block h-[2.5px] w-full rounded-full bg-[#2B193D] mt-1" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-full border-2 border-[#2B193D] text-xs font-extrabold text-[#2B193D]"
              >
                MASUK
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('harga')}
                className="flex-1 text-center py-2.5 rounded-full bg-[#FFD028] text-xs font-extrabold text-[#2B193D] shadow-[0_3px_0_#E2B214]"
              >
                Download App
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ================= RANGKAIAN SECTION (1 SECTION = 1 FILE) ================= */}
      <main>
        <section id="home">
          <LandingPage hideNavbar />
        </section>

        <section id="cara-belajar">
          <CaraBelajarPage hideNavbar />
        </section>

        {/* Tempat komponen file berikutnya (Harga, FAQ, Kontak) */}
        <section id="harga">
          <HargaPage hideNavbar />
        </section>

        <section id="faq">
          <FaqPage hideNavbar />
        </section>

        <section id="kontak">
          <KontakPage hideNavbar />
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainProfileWebsite />} />
        <Route path="/carabelajar" element={<CaraBelajarPage />} />
        {/* <Route path="/login" element={<LoginPage />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;