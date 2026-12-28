import { useEffect, useRef, useState } from 'react'
import './ChatBot.css'
import maskot from '../assets/Maskot.png'

const ANSWERS = [
  { q: 'Apa itu Qalamku?', keys: ['qalamku', 'aplikasi'], a: 'Qalamku adalah aplikasi belajar Iqro untuk anak: membaca, menulis, dan bermain kuis, ditemani orang tua.' },
  { q: 'Iqro apa saja yang ada?', keys: ['iqro', 'jilid'], a: 'Ada Iqro Jilid 1 dan 2, dengan suara tiap huruf, halaman demi halaman.' },
  { q: 'Bagaimana cara menulis?', keys: ['tulis'], a: 'Anak menulis huruf di layar. Tulisannya dinilai dan anak dapat bintang.' },
  { q: 'Seperti apa Kuis-nya?', keys: ['kuis', 'level'], a: 'Kuis huruf sambung punya 10 level. Anak menjawab dengan suaranya sendiri.' },
  { q: 'Apa itu Room?', keys: ['room', 'peringkat'], a: 'Room adalah papan peringkat skor Kuis, pilih Minggu ini atau Semua waktu. Yang tampil hanya nama panggilan.' },
  { q: 'Lencana apa saja?', keys: ['lencana'], a: 'Ada 7 lencana: Lancar Membaca Iqro 1 dan 2, Tulisan Rapi, serta Ahli Huruf Awal, Tengah, Akhir, dan Menyambung.' },
]

// Pertanyaan yang bisa diketik, tetapi tidak ditampilkan sebagai tombol
const EXTRA = [
  { keys: ['gratis', 'bayar', 'harga', 'iklan'], a: 'Qalamku gratis untuk belajar Iqro dan tanpa iklan.' },
]

const FALLBACK = 'Maaf, aku belum punya jawabannya. Coba pilih salah satu pertanyaan di bawah, ya.'

function findAnswer(text) {
  const exact = ANSWERS.find((item) => item.q === text)
  if (exact) return exact.a
  const lower = text.toLowerCase()
  // Kata kunci yang spesifik dicek dulu, "Apa itu Qalamku" paling akhir
  const list = [...EXTRA, ...ANSWERS.slice(1), ANSWERS[0]]
  return list.find((item) => item.keys.some((k) => lower.includes(k)))?.a ?? FALLBACK
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Halo! Aku teman Qalamku. Mau tahu apa tentang aplikasi ini?' },
  ])
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, open])

  function send(text) {
    const clean = text.trim()
    if (!clean) return
    setMessages((prev) => [...prev, { from: 'user', text: clean }, { from: 'bot', text: findAnswer(clean) }])
  }

  function handleSubmit(e) {
    e.preventDefault()
    send(input)
    setInput('')
  }

  if (!open) {
    return (
      <button type="button" className="lp-chat" onClick={() => setOpen(true)}>
        <span>Tanya Qalamku</span>
        <img src={maskot} alt="" />
      </button>
    )
  }

  return (
    <section
      className="lpc"
      role="dialog"
      aria-label="Teman Qalamku"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <header className="lpc-head">
        <img src={maskot} alt="" />
        <div>
          <h3>Teman Qalamku</h3>
          <p>Tanya seputar aplikasi</p>
        </div>
        <button type="button" className="lpc-close" onClick={() => setOpen(false)} aria-label="Tutup chat">
          ×
        </button>
      </header>

      <div className="lpc-messages" ref={listRef} aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={`lpc-msg lpc-${m.from}`}>{m.text}</p>
        ))}
      </div>

      <div className="lpc-chips">
        {ANSWERS.map((item) => (
          <button type="button" key={item.q} onClick={() => send(item.q)}>{item.q}</button>
        ))}
      </div>

      <form className="lpc-form" onSubmit={handleSubmit}>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tulis pertanyaan..."
          aria-label="Tulis pertanyaan"
        />
        <button type="submit">Kirim</button>
      </form>
    </section>
  )
}