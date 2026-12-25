import { useState } from 'react'
import './LandingPage.css'
import logo from '../assets/Logo Qalamku.png'
import heroAnak from '../assets/foto aisyah.png'
import kuisAnak from '../assets/foto ferdi.png'
import chatbot from '../assets/Maskot.png'

// Ganti dengan link Play Store aplikasi kamu
const PLAY_STORE_URL = '#'

const NAV = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Cara Belajar', href: '#cara-belajar' },
  { label: 'Room & Lencana', href: '#room' },
  { label: 'Unduh', href: '#unduh' },
]

const FEATURES = [
  { icon: 'book', title: 'Membaca Iqro', text: 'Jilid 1 dan 2 dengan suara tiap huruf, halaman demi halaman.' },
  { icon: 'pencil', title: 'Menulis', text: 'Menulis huruf di layar. Tulisan dinilai dan anak dapat bintang.' },
  { icon: 'target', title: 'Kuis', text: 'Sepuluh level huruf sambung, jawab dengan suara.' },
  { icon: 'trophy', title: 'Room', text: 'Papan peringkat skor Kuis supaya belajar terasa seperti bermain.' },
]

const STATS = [
  { value: '2', title: 'Jilid Iqro', text: 'Jilid 1 dan 2', color: 'green' },
  { value: '10', title: 'Level Kuis', text: 'huruf sambung', color: 'orange' },
  { value: '28', title: 'Huruf Hijaiyah', text: 'dengan suara', color: 'orange' },
  { value: '3', title: 'Cara Belajar', text: 'membaca, menulis, kuis', color: 'green' },
]

const RANKS = {
  week: [
    { rank: 1, name: 'Fatimah', score: 950 },
    { rank: 2, name: 'Zahra', score: 820 },
    { rank: 3, name: 'Umar', score: 760 },
    { rank: 4, name: 'Hasan', score: 640 },
    { rank: 5, name: 'Khadijah', score: 580 },
    { rank: 6, name: 'Yusuf', score: 470 },
    { rank: 9, name: 'Aisyah (kamu)', score: 310, me: true },
  ],
  all: [
    { rank: 1, name: 'Zahra', score: 4200 },
    { rank: 2, name: 'Fatimah', score: 3950 },
    { rank: 3, name: 'Hasan', score: 3400 },
    { rank: 4, name: 'Umar', score: 3100 },
    { rank: 5, name: 'Yusuf', score: 2600 },
    { rank: 6, name: 'Khadijah', score: 2350 },
    { rank: 9, name: 'Aisyah (kamu)', score: 1500, me: true },
  ],
}

const BADGES = [
  { icon: 'book', title: 'Lancar Membaca Iqro 1', text: 'Selesaikan Iqro 1', done: true, color: 'orange' },
  { icon: 'pencil', title: 'Tulisan Rapi', text: 'Dapat bintang 3', done: true, color: 'green' },
  { icon: 'lock', title: 'Lancar Membaca Iqro 2', text: 'Selesaikan Iqro 2', progress: 12 },
  { icon: 'lock', title: 'Ahli Huruf Awal', text: 'Kuis level 1–3, level 2 dari 3', progress: 66 },
  { icon: 'lock', title: 'Ahli Huruf Tengah', text: 'Kuis level 4–6' },
  { icon: 'lock', title: 'Ahli Huruf Akhir', text: 'Kuis level 7–8' },
  { icon: 'lock', title: 'Ahli Menyambung', text: 'Kuis level 9–10' },
]

const SAFETY = [
  { title: 'Keamanan anak', text: 'Tanpa iklan dan tanpa obrolan dengan orang asing. Akun dikelola orang tua.' },
  { title: 'Privasi', text: 'Kami hanya menyimpan nama panggilan, email orang tua, dan kemajuan belajar. Isi kebijakan masih draf.' },
  { title: 'Syarat pengguna', text: 'Aplikasi gratis untuk belajar Iqro. Syarat lengkap masih draf dan perlu ditinjau tim.' },
]

const FOOTER_LINKS = [
  {
    title: 'Eksplorasi',
    links: [
      { label: 'Membaca Iqro', href: '#fitur' },
      { label: 'Menulis huruf', href: '#fitur' },
      { label: 'Kuis huruf sambung', href: '#cara-belajar' },
      { label: 'Room peringkat', href: '#room' },
    ],
  },
  {
    title: 'Dukungan',
    links: [
      { label: 'Pusat bantuan', href: '#' },
      { label: 'Kebijakan privasi', href: '#' },
      { label: 'Syarat dan ketentuan', href: '#' },
      { label: 'Hubungi kami', href: '#' },
    ],
  },
]

const ICONS = {
  lock: <path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3" />,
  book: <path d="M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5v-14c-4-.5-7 0-9 1.5Zm0 0v14" />,
  pencil: <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Zm11-14 3 3" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  trophy: <path d="M8 4h8v5a4 4 0 0 1-8 0V4Zm0 2H4c0 3 1.5 4.5 4.2 5M16 6h4c0 3-1.5 4.5-4.2 5M12 13v4m-4 3h8m-7 0 1-3h4l1 3" />,
}

function Icon({ name }) {
  return (
    <svg className="lp-icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

function PlayButton() {
  return (
    <a href={PLAY_STORE_URL} className="lp-play">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#00d2ff" d="M4 3v18l9-9z" />
        <path fill="#00f076" d="M4 3l13 7-4 2z" />
        <path fill="#ffce00" d="M17 10l4 2-4 2-4-2z" />
        <path fill="#ff3a44" d="M4 21l13-7-4-2z" />
      </svg>
      <span>
        <small>DAPATKAN DI</small>
        Google Play
      </span>
    </a>
  )
}

export default function LandingPage() {
  const [period, setPeriod] = useState('week')
  const ranks = RANKS[period]
  const topScore = ranks[0].score
  const earned = BADGES.filter((b) => b.done).length

  return (
    <div className="lp">
      <header className="lp-header">
        <div className="lp-container lp-nav">
          <a href="#" className="lp-brand">
            <img src={logo} alt="" />
            <span>Qalamku</span>
          </a>
          <nav>
            {NAV.map((item) => (
              <a key={item.label} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="lp-container lp-hero">
          <div>
            <span className="lp-pill">Aplikasi belajar Iqro untuk anak</span>
            <h1>
              Belajar Iqro
              <br />
              jadi lebih
              <br />
              <span className="lp-underline">menyenangkan</span>
            </h1>
            <p className="lp-lead">
              Membaca huruf hijaiyah dengan suara, menulis di layar, lalu bermain kuis untuk
              mengumpulkan bintang. Untuk anak, ditemani orang tua.
            </p>

            <div className="lp-actions">
              <PlayButton />
              <a href="#cara-belajar" className="lp-how">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M10 8.5v7l5.5-3.5z" fill="currentColor" />
                </svg>
                Lihat cara kerjanya
              </a>
            </div>

            <div className="lp-info">
              <div>
                <small>Iqro Jilid 1 dan 2</small>
                <strong>2 Jilid</strong>
                <span>dengan suara tiap huruf</span>
              </div>
              <div>
                <small>Kuis huruf sambung</small>
                <strong>10 Level</strong>
                <span>jawab dengan suara</span>
              </div>
            </div>
          </div>

          <div className="lp-visual">
            <div className="lp-circle" />
            <div className="lp-frame">
              <img src={heroAnak} alt="Anak perempuan menunjukkan aplikasi Qalamku" />
            </div>
            <div className="lp-badge">
              <i>★</i>
              <span>
                Bintang
                <strong>+12</strong>
              </span>
            </div>
          </div>
        </section>

        <section className="lp-container lp-section" id="fitur">
          <div className="lp-heading">
            <h2>
              Cara yang lebih mudah
              <br />
              untuk <span className="lp-highlight">belajar Iqro</span>
            </h2>
            <p>
              Empat bagian yang saling melengkapi, dari mengenal huruf sampai bermain bersama
              teman. Dirancang untuk cara belajar anak.
            </p>
          </div>

          <div className="lp-cards">
            {FEATURES.map((f) => (
              <article key={f.title} className="lp-card">
                <Icon name={f.icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="lp-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-container lp-showcase" id="cara-belajar">
          <figure className="lp-photo">
            <img src={kuisAnak} alt="Anak laki-laki menjawab kuis huruf" />
            <figcaption>
              <h3>Ucapkan huruf ini</h3>
              <p>Anak menjawab Kuis dengan suaranya sendiri.</p>
            </figcaption>
          </figure>

          <div className="lp-stats">
            {STATS.map((s) => (
              <div key={s.title} className={`lp-stat lp-${s.color}`}>
                <strong>{s.value}</strong>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-container lp-compete" id="room">
          <h2>
            Bersaing sehat, kumpulkan
            <br />
            <span className="lp-highlight">lencana</span>
          </h2>

          <div className="lp-boards">
            <div className="lp-room">
              <div className="lp-room-head">
                <h3>Room Kuis</h3>
                <div className="lp-tabs">
                  <button type="button" className={period === 'week' ? 'active' : ''} onClick={() => setPeriod('week')}>
                    Minggu ini
                  </button>
                  <button type="button" className={period === 'all' ? 'active' : ''} onClick={() => setPeriod('all')}>
                    Semua waktu
                  </button>
                </div>
              </div>
              <p>Peringkat dari skor Kuis huruf sambung. Posisi anak selalu terlihat di bawah.</p>

              <ol>
                {ranks.map((r) => (
                  <li key={r.name} className={r.me ? 'me' : `rank-${r.rank}`}>
                    <i>{r.rank}</i>
                    <div>
                      <b>{r.name}</b>
                      <span className="lp-bar">
                        <span style={{ width: `${(r.score / topScore) * 100}%` }} />
                      </span>
                    </div>
                    <strong>{r.score}</strong>
                  </li>
                ))}
              </ol>
              <small>Contoh data untuk gambaran tampilan.</small>
            </div>

            <div className="lp-medals">
              <div className="lp-medals-head">
                <div className="lp-ring">
                  <svg viewBox="0 0 80 80" aria-hidden="true">
                    <circle cx="40" cy="40" r="35" />
                    <circle cx="40" cy="40" r="35" pathLength="100" />
                  </svg>
                  <strong>{earned}/{BADGES.length}</strong>
                  <span>lencana</span>
                </div>
                <div>
                  <h3>Lencana</h3>
                  <p>Tiap kemajuan belajar membuka lencana baru. Sisanya tinggal dikejar satu per satu.</p>
                </div>
              </div>

              <ul>
                {BADGES.map((b) => {
                  const locked = !b.done && !b.progress
                  return (
                    <li key={b.title} className={locked ? 'locked' : ''}>
                      <i className={b.color}>
                        <Icon name={b.icon} />
                      </i>
                      <div>
                        <b>{b.title}</b>
                        <span>{b.text}</span>
                        {b.progress && (
                          <span className="lp-bar">
                            <span style={{ width: `${b.progress}%` }} />
                          </span>
                        )}
                      </div>
                      <em className={b.done ? 'done' : b.progress ? 'going' : ''}>
                        {b.done ? '✓ Didapat' : b.progress ? `${b.progress}%` : 'Belum'}
                      </em>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        <section className="lp-container lp-safety">
          <h2>Aman untuk anak, tenang untuk orang tua</h2>
          <div className="lp-safety-cards">
            {SAFETY.map((s) => (
              <article key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-container lp-cta" id="unduh">
          <div>
            <small>Gabung bersama Qalamku</small>
            <h2>Mulai belajar Iqro hari ini, gratis</h2>
            <p>Unduh Qalamku dan temani anak membaca, menulis, lalu bermain kuis.</p>
          </div>
          <PlayButton />
          <svg className="lp-spark" viewBox="0 0 100 40" aria-hidden="true">
            <path d="M5 12l22 22M52 0v22M98 12L76 34" />
          </svg>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-container">
          <div className="lp-foot-grid">
            <div>
              <div className="lp-foot-brand">
                <img src={logo} alt="" />
                <span>Qalamku</span>
              </div>
              <p className="lp-foot-about">
                Aplikasi belajar Iqro dan huruf hijaiyah untuk anak, aman dan ditemani orang tua.
              </p>
            </div>

            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <form onSubmit={(e) => e.preventDefault()}>
              <h3>Tetap terhubung</h3>
              <input type="email" placeholder="Email orang tua..." aria-label="Email orang tua" />
            </form>
          </div>

          <div className="lp-foot-bottom">
            <span>© 2026 Qalamku. Belajar Iqro bersama, dari rumah.</span>
            <span>Dibuat oleh Mahasiswa Teknik Informatika</span>
          </div>
        </div>
      </footer>

      <button type="button" className="lp-chat">
        <span>Tanya Qalamku</span>
        <img src={chatbot} alt="" />
      </button>
    </div>
  )
}