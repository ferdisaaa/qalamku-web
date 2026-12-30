import { Fragment, useEffect, useRef, useState } from 'react'
import './ChatBot.css'
import maskot from '../assets/Maskot.png'

const API_BASE_URL = (import.meta.env.VITE_CHAT_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')

const GUEST_CHIPS = [
  'Apa itu Qalamku?',
  'Iqro apa saja yang ada?',
  'Apa itu Room?',
  'Lencana apa saja?',
  'Anak saya sudah sampai mana?',
]

const PARENT_CHIPS = [
  'Anak saya sudah sampai mana?',
  'Anak saya sering salah huruf ba, apa yang bisa saya lakukan?',
]

const WELCOME_MESSAGE = {
  from: 'bot',
  text: 'Halo! Aku teman Qalamku. Mau tahu apa tentang aplikasi ini?',
}

function createSessionId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `sesi-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

// Pisahkan karakter Arab/hijaiyah agar bisa diberi ukuran & font khusus
function renderArabAndText(text, keyPrefix) {
  const arabicParts = String(text).split(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+)/g)
  return arabicParts.map((chunk, idx) =>
    /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(chunk) ? (
      <span key={`${keyPrefix}-${idx}`} className="lpc-arab" lang="ar" dir="rtl">
        {chunk}
      </span>
    ) : (
      <Fragment key={`${keyPrefix}-${idx}`}>{chunk}</Fragment>
    )
  )
}

// Render teks **tebal**, baris baru, dan huruf Arab secara aman (tanpa dangerouslySetInnerHTML)
function renderFormattedText(text) {
  const cleaned = String(text || '').replace(/\*"([^"]+)"\*/g, '$1')
  const lines = cleaned.split('\n')
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g)
    return (
      <Fragment key={lineIdx}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx}>
                {renderArabAndText(part.slice(2, -2), `${lineIdx}-${partIdx}`)}
              </strong>
            )
          }
          const plain = part.replace(/\*/g, '')
          return (
            <Fragment key={partIdx}>
              {renderArabAndText(plain, `${lineIdx}-${partIdx}`)}
            </Fragment>
          )
        })}
        {lineIdx < lines.length - 1 && <br />}
      </Fragment>
    )
  })
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [loading, setLoading] = useState(false)

  // Status sesi & login
  const [sessionId, setSessionId] = useState(() => createSessionId())
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [parentName, setParentName] = useState('')
  const [showLoginForm, setShowLoginForm] = useState(false)

  // State form login
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginInfo, setLoginInfo] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, open, showLoginForm, loading])

  async function send(text) {
    const clean = text.trim()
    if (!clean || loading || showLoginForm) return

    setMessages((prev) => [...prev, { from: 'user', text: clean }])
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          session_id: sessionId,
        }),
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.detail || `Server error (${res.status})`)
      }

      const data = await res.json()

      if (data.session_id) setSessionId(data.session_id)
      setIsLoggedIn(Boolean(data.is_logged_in))
      setParentName(data.nama_orang_tua || '')

      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: data.jawaban || 'Maaf, belum ada jawaban saat ini.',
          steps: Array.isArray(data.agen_bekerja) ? data.agen_bekerja : [],
          showLogin: Boolean(data.show_login),
          progress: data.kartu_progres || null,
          actions: Array.isArray(data.tombol_aksi) ? data.tombol_aksi : [],
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text:
            err.message && !err.message.includes('Failed to fetch')
              ? `Maaf, terjadi kendala: ${err.message}`
              : 'Tidak dapat terhubung ke server Teman Qalamku. Pastikan backend FastAPI di http://127.0.0.1:8000 sedang menyala.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const current = input
    setInput('')
    send(current)
  }

  function handleActionClick(label) {
    if (label === 'Masuk sebagai orang tua') {
      setLoginError('')
      setLoginInfo('')
      setShowLoginForm(true)
      return
    }
    send(`Tolong jelaskan ${label.toLowerCase()}`)
  }

  async function handleLoginSubmit(e) {
    e.preventDefault()
    setLoginError('')
    setLoginInfo('')

    if (!email.trim() || !password) {
      setLoginError('Email dan kata sandi wajib diisi.')
      return
    }

    setLoginLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
          session_id: sessionId,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setLoginError(data.detail || 'Email atau kata sandi salah.')
        return
      }

      if (data.session_id) setSessionId(data.session_id)
      setIsLoggedIn(true)
      setParentName(data.nama_orang_tua || 'Orang Tua')
      setShowLoginForm(false)
      setPassword('')
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: data.pesan || `Berhasil masuk. Halo, ${data.nama_orang_tua}!`,
        },
      ])
    } catch {
      setLoginError('Tidak dapat terhubung ke server login. Pastikan API sedang menyala.')
    } finally {
      setLoginLoading(false)
    }
  }

  async function handleLogout() {
    try {
      const res = await fetch(`${API_BASE_URL}/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId }),
      })
      const data = await res.json().catch(() => ({}))
      setIsLoggedIn(false)
      setParentName('')
      setShowLoginForm(false)
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: data.pesan || 'Berhasil keluar. Kembali ke mode pengunjung.',
        },
      ])
    } catch {
      setIsLoggedIn(false)
      setParentName('')
      setShowLoginForm(false)
      setSessionId(createSessionId())
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: 'Anda sudah keluar dan kembali ke mode pengunjung.' },
      ])
    }
  }

  if (!open) {
    return (
      <button type="button" className="lp-chat" onClick={() => setOpen(true)}>
        <span>Tanya Qalamku</span>
        <img src={maskot} alt="" />
      </button>
    )
  }

  const headerSubtitle = showLoginForm
    ? 'Masuk sebagai orang tua'
    : isLoggedIn
      ? `Halo, ${parentName}`
      : 'Tanya seputar aplikasi'

  const chips = isLoggedIn ? PARENT_CHIPS : GUEST_CHIPS

  return (
    <section
      className="lpc"
      role="dialog"
      aria-label="Teman Qalamku"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <header className="lpc-head">
        {showLoginForm && (
          <button
            type="button"
            className="lpc-back"
            onClick={() => setShowLoginForm(false)}
            aria-label="Kembali ke chat"
          >
            ‹
          </button>
        )}
        <img src={maskot} alt="" />
        <div>
          <h3>Teman Qalamku</h3>
          <p>{headerSubtitle}</p>
        </div>
        {isLoggedIn && !showLoginForm && (
          <button type="button" className="lpc-logout" onClick={handleLogout}>
            Keluar
          </button>
        )}
        <button
          type="button"
          className="lpc-close"
          onClick={() => setOpen(false)}
          aria-label="Tutup chat"
        >
          ×
        </button>
      </header>

      {showLoginForm ? (
        <div className="lpc-login-view">
          <form className="lpc-login-card" onSubmit={handleLoginSubmit}>
            <h4>Masuk sebagai orang tua</h4>
            <p className="lpc-login-sub">Pakai email yang sama dengan akun di aplikasi.</p>

            <label className="lpc-field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ibu.aisyah@gmail.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="lpc-field">
              <span>Kata sandi</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </label>

            {loginError && <p className="lpc-login-error">{loginError}</p>}
            {loginInfo && <p className="lpc-login-info">{loginInfo}</p>}

            <button type="submit" className="lpc-login-btn" disabled={loginLoading}>
              {loginLoading ? 'Memeriksa...' : 'Masuk'}
            </button>

            <button
              type="button"
              className="lpc-login-link"
              onClick={() =>
                setLoginInfo('Silakan atur ulang kata sandi melalui aplikasi Qalamku.')
              }
            >
              Lupa kata sandi?
            </button>

            <p className="lpc-login-note">Belum punya akun? Daftar lewat aplikasi Qalamku.</p>
          </form>
        </div>
      ) : (
        <>
          <div className="lpc-messages" ref={listRef} aria-live="polite">
            {messages.map((m, i) =>
              m.from === 'user' ? (
                <p key={i} className="lpc-msg lpc-user">
                  {m.text}
                </p>
              ) : (
                <div key={i} className="lpc-bot-group">
                  {isLoggedIn && m.steps && m.steps.length > 0 && (
                    <div className="lpc-agent-box">
                      <span className="lpc-agent-title">Agen bekerja</span>
                      <ul>
                        {m.steps.map((step, idx) => (
                          <li key={idx}>
                            <span className="lpc-check" aria-hidden="true">✓</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="lpc-msg lpc-bot">
                    <div className="lpc-bot-text">{renderFormattedText(m.text)}</div>

                    {m.progress && (
                      <div className="lpc-progress-card">
                        <span className="lpc-progress-label">Progres anak</span>
                        <div className="lpc-progress-row">
                          <strong>
                            Iqro {m.progress.iqro}, halaman {m.progress.halaman}
                          </strong>
                          <div className="lpc-progress-bar" aria-label={`Progres ${m.progress.persen}%`}>
                            <div
                              className="lpc-progress-fill"
                              style={{ width: `${Math.min(100, Math.max(0, m.progress.persen || 0))}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {(m.showLogin || (m.actions && m.actions.length > 0)) && (
                      <div className="lpc-actions">
                        {(m.actions && m.actions.length > 0
                          ? m.actions
                          : ['Masuk sebagai orang tua']
                        ).map((label) => (
                          <button
                            type="button"
                            key={label}
                            className="lpc-action-btn"
                            onClick={() => handleActionClick(label)}
                            disabled={loading}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}

            {loading && (
              <p className="lpc-msg lpc-bot lpc-typing">Teman Qalamku sedang menyiapkan jawaban...</p>
            )}
          </div>

          <div className="lpc-chips">
            {chips.map((item) => (
              <button type="button" key={item} onClick={() => send(item)} disabled={loading}>
                {item}
              </button>
            ))}
          </div>
        </>
      )}

      <p className="lpc-mode-note">
        {isLoggedIn
          ? 'Asisten hanya membaca data. Topik Iqro dan belajar.'
          : 'Mode RAG: jawaban dari dataset Qalamku'}
      </p>

      <form className="lpc-form" onSubmit={handleSubmit}>
        <input
          autoFocus={!showLoginForm}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            showLoginForm ? 'Masuk dulu untuk bertanya...' : 'Tulis pertanyaan...'
          }
          aria-label="Tulis pertanyaan"
          disabled={showLoginForm || loading}
        />
        <button type="submit" disabled={showLoginForm || loading || !input.trim()}>
          Kirim
        </button>
      </form>
    </section>
  )
}