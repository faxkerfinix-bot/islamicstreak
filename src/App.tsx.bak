import { useMemo, useState } from "react";
import { BookOpen, CalendarDays, Check, ChevronRight, CircleDollarSign, Clock3, Download, Heart, Home, ListMusic, Menu, Moon, QrCode, Settings, ShieldCheck, Wallet, X } from "lucide-react";
import { readStore, writeStore } from "./lib/storage";
import { dailyProgress, netBalance, PRAYERS, safeHttpUrl, type PrayerLog, type Transaction } from "./lib/domain";

type Tab = "Beranda" | "Keuangan" | "Playlist" | "Cerita" | "Lainnya";
const today = () => new Date().toLocaleDateString("en-CA");
const nav = [
  { name: "Beranda" as Tab, icon: Home }, { name: "Keuangan" as Tab, icon: Wallet },
  { name: "Playlist" as Tab, icon: ListMusic }, { name: "Cerita" as Tab, icon: BookOpen },
  { name: "Lainnya" as Tab, icon: Menu }
];

export default function App() {
  const [tab, setTab] = useState<Tab>("Beranda");
  const [showDownload, setShowDownload] = useState(false);
  const [prayers, setPrayers] = useState<PrayerLog>(() => readStore("prayer_logs", {}));
  const [transactions, setTransactions] = useState<Transaction[]>(() => readStore("transactions", []));
  const [qadha, setQadha] = useState<Record<string, number>>(() => readStore("qadha", {}));
  const [playlistUrl, setPlaylistUrl] = useState("");
  const [playlists, setPlaylists] = useState<string[]>(() => readStore("playlists", []));
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [txType, setTxType] = useState<"income" | "expense">("expense");
  const [scanText, setScanText] = useState("");
  const [notice, setNotice] = useState("");
  const date = today();
  const progress = dailyProgress(prayers, date);
  const balance = useMemo(() => netBalance(transactions), [transactions]);

  function togglePrayer(name: typeof PRAYERS[number]) {
    const next = { ...prayers, [date]: { ...prayers[date], [name]: !prayers[date]?.[name] } };
    setPrayers(next); writeStore("prayer_logs", next);
  }
  function addTransaction() {
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) { setNotice("Masukkan nominal positif yang valid."); return; }
    const next = [{ id: crypto.randomUUID(), type: txType, amount: value, category: txType === "income" ? "Pemasukan" : "Pengeluaran", date, note }, ...transactions];
    setTransactions(next); writeStore("transactions", next); setAmount(""); setNote(""); setNotice("Transaksi disimpan di perangkat.");
  }
  function addPlaylist() {
    const valid = safeHttpUrl(playlistUrl);
    if (!valid || !/^https:\/\/(open\.)?spotify\.com\//i.test(valid)) { setNotice("Masukkan URL playlist Spotify HTTPS yang valid."); return; }
    const next = [valid, ...playlists.filter(x => x !== valid)];
    setPlaylists(next); writeStore("playlists", next); setPlaylistUrl(""); setNotice("URL playlist disimpan. Pemutaran membutuhkan koneksi.");
  }
  function addQadha(name: string) {
    const next = { ...qadha, [name]: (qadha[name] || 0) + 1 };
    setQadha(next); writeStore("qadha", next);
  }
  function finishQadha(name: string) {
    if (!qadha[name]) return;
    const next = { ...qadha, [name]: Math.max(0, qadha[name] - 1) };
    setQadha(next); writeStore("qadha", next);
  }
  function exportData() {
    const payload = { exportedAt: new Date().toISOString(), prayers, transactions, qadha, playlists };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "islamic-streak-backup.json"; a.click(); URL.revokeObjectURL(url);
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark">☾</div><div><b>Islamic Streak</b><small>Small steps, steady faith.</small></div></div>
      <button className="download-btn" onClick={() => setShowDownload(true)}><Download size={16}/> Unduh Aplikasi</button>
    </header>
    <main className="main-wrap">
      <section className="hero comic-panel">
        <div className="hero-copy"><span className="eyebrow">YOUR DAILY COMPANION</span><h1>Jalani hari dengan<br/><em>lebih terarah.</em></h1><p>Catat ibadah, kelola keuangan, dan bangun kebiasaan baik sedikit demi sedikit.</p><button className="primary" onClick={() => setTab("Beranda")}>Mulai hari ini <ChevronRight size={17}/></button></div>
        <div className="dove-wrap" aria-label="Maskot merpati putih"><div className="dove">🕊️</div><span className="dove-spark">✦</span><small>Semangat hari ini!</small></div>
        <div className="halftone"/>
      </section>
      <div className="layout">
        <aside className="sidebar">{nav.map(item => <button key={item.name} className={tab === item.name ? "nav-item active" : "nav-item"} onClick={() => setTab(item.name)}><item.icon size={18}/>{item.name}</button>)}<div className="side-note"><ShieldCheck size={18}/><span>Data tersimpan di perangkat ini.</span></div></aside>
        <section className="content">
          {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice("")}><X size={14}/></button></div>}
          {tab === "Beranda" && <><div className="section-head"><div><span className="eyebrow">RINGKASAN HARIAN</span><h2>Assalamu'alaikum 👋</h2><p>{new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p></div><div className="progress-bubble"><b>{progress}/5</b><small>Salat hari ini</small></div></div>
            <div className="stats-grid"><article className="stat-card"><CalendarDays/><small>Progres salat</small><strong>{progress * 20}%</strong><div className="meter"><i style={{width:`${progress*20}%`}}/></div></article><article className="stat-card"><Clock3/><small>Streak aktif</small><strong>-- hari</strong><small className="muted">Riwayat streak belum dihitung.</small></article><article className="stat-card"><CircleDollarSign/><small>Saldo tercatat</small><strong>Rp {balance.toLocaleString("id-ID")}</strong><small className="muted">Berdasarkan transaksi aplikasi</small></article></div>
            <div className="panel"><div className="panel-title"><h3>Checklist salat</h3><span>{progress === 5 ? "Selesai hari ini ✨" : "Satu per satu, yuk."}</span></div><div className="prayer-list">{PRAYERS.map((p, i) => <button key={p} className={prayers[date]?.[p] ? "prayer-row done" : "prayer-row"} onClick={() => togglePrayer(p)}><span className="prayer-icon">{["🌅","☀️","🌤️","🌇","🌙"][i]}</span><span>{p}</span><span className="check">{prayers[date]?.[p] && <Check size={16}/>}</span></button>)}</div></div>
            <div className="panel"><div className="panel-title"><h3>Qadha salat</h3><span>Catatan terpisah dari salat hari ini</span></div><div className="qadha-grid">{PRAYERS.map(p => <div className="qadha-item" key={p}><b>{p}</b><strong>{qadha[p] || 0}</strong><div><button onClick={() => addQadha(p)}>+ Tambah</button><button disabled={!qadha[p]} onClick={() => finishQadha(p)}>Selesai 1</button></div></div>)}</div></div>
          </>}
          {tab === "Keuangan" && <><div className="section-head"><div><span className="eyebrow">MONEY, MINDFULLY</span><h2>Keuangan</h2><p>Catat uang masuk dan keluar. Semua angka berasal dari inputmu.</p></div></div><div className="finance-total"><small>Saldo bersih tercatat</small><strong>Rp {balance.toLocaleString("id-ID")}</strong></div><div className="panel"><h3>Tambah transaksi</h3><div className="segmented"><button className={txType==="income"?"selected":""} onClick={()=>setTxType("income")}>Pemasukan</button><button className={txType==="expense"?"selected":""} onClick={()=>setTxType("expense")}>Pengeluaran</button></div><div className="form-grid"><label>Nominal (Rp)<input inputMode="numeric" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Contoh: 25000"/></label><label>Catatan<input value={note} onChange={e=>setNote(e.target.value)} placeholder="Gaji, makan, transport..."/></label></div><button className="primary" onClick={addTransaction}>Simpan transaksi</button></div><div className="panel"><h3>Riwayat transaksi</h3>{transactions.length===0?<p className="muted">Belum ada transaksi.</p>:transactions.map(t=><div className="transaction" key={t.id}><div><b>{t.category}</b><small>{t.date} · {t.note || "Tanpa catatan"}</small></div><strong className={t.type==="income"?"positive":"negative"}>{t.type==="income"?"+":"−"} Rp {t.amount.toLocaleString("id-ID")}</strong></div>)}</div></>}
          {tab === "Playlist" && <><div className="section-head"><div><span className="eyebrow">YOUR SOUNDTRACK</span><h2>Playlist</h2><p>Simpan playlist Spotify publik. Streaming tetap melalui layanan Spotify resmi.</p></div></div><div className="panel"><h3>Impor URL playlist</h3><div className="inline-form"><input value={playlistUrl} onChange={e=>setPlaylistUrl(e.target.value)} placeholder="https://open.spotify.com/playlist/..."/><button className="primary" onClick={addPlaylist}>Simpan</button></div></div>{playlists.map(url=><div className="panel playlist-card" key={url}><ListMusic/><div><b>Playlist Spotify</b><small>{url}</small><a href={url} target="_blank" rel="noreferrer">Buka di Spotify ↗</a></div><button className="icon-btn" onClick={()=>{const n=playlists.filter(x=>x!==url);setPlaylists(n);writeStore("playlists",n)}}><X size={16}/></button></div>)}<p className="muted">Catatan: embed resmi dapat ditambahkan pada iterasi berikutnya. Aplikasi ini tidak mengunduh audio atau mengambil lirik.</p></>}
          {tab === "Cerita" && <><div className="section-head"><div><span className="eyebrow">READ & REFLECT</span><h2>Cerita para Nabi</h2><p>Katalog akan diisi setelah referensi setiap kisah diverifikasi.</p></div></div><div className="empty-story"><BookOpen size={38}/><h3>Perpustakaan sedang disiapkan</h3><p>Kami tidak menampilkan kisah, dialog, atau sumber yang belum ditinjau. Cerita akan hadir dengan referensi yang dapat diperiksa dan tanpa visualisasi figur nabi.</p><span className="status-pill">Menunggu verifikasi konten</span></div></>}
          {tab === "Lainnya" && <><div className="section-head"><div><span className="eyebrow">TOOLS & PREFERENCES</span><h2>Lainnya</h2><p>Pengaturan, scanner, donasi, dan data aplikasi.</p></div></div><div className="panel"><h3><QrCode size={18}/> Pemindai QR / barcode</h3><p className="muted">Pemindaian kamera memerlukan plugin native dan izin kamera. Untuk sementara, tempel hasil scan di bawah. Tautan hanya boleh HTTPS dan tidak dibuka otomatis.</p><input value={scanText} onChange={e=>setScanText(e.target.value)} placeholder="Tempel hasil scan di sini"/><div className="scan-result">{scanText ? (safeHttpUrl(scanText) ? <><b>URL HTTPS terdeteksi</b><p>{safeHttpUrl(scanText)}</p><a href={safeHttpUrl(scanText)!} target="_blank" rel="noreferrer">Buka tautan ↗</a></> : <span>Ini bukan URL HTTPS yang diizinkan. Tampilkan sebagai teks saja.</span>) : "Hasil scan akan tampil di sini."}</div></div><div className="panel"><h3><Heart size={18}/> Donasi developer</h3><p className="donation-line">"Rp 1 rupiah dari mu adalah bagian untuk mengembangkan aplikasi ini"</p><div className="pending">QRIS menunggu konfigurasi</div><small className="muted">QRIS asli DANA Bisnis harus diberikan pemilik aplikasi. Jangan transfer ke QR yang tidak terverifikasi.</small></div><div className="panel"><h3><Settings size={18}/> Data & privasi</h3><p className="muted">Data aplikasi disimpan secara lokal pada browser/perangkat ini. Starter ini belum menerapkan enkripsi finansial, jadi jangan masukkan data keuangan sensitif sebelum lapisan enkripsi selesai.</p><button className="secondary" onClick={exportData}>Ekspor data JSON</button></div></>}
        </section>
      </div>
    </main>
    <nav className="mobile-nav">{nav.map(item=><button key={item.name} className={tab===item.name?"active":""} onClick={()=>setTab(item.name)}><item.icon size={19}/><small>{item.name}</small></button>)}</nav>
    {showDownload && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowDownload(false)}}><section className="download-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="close-modal" onClick={()=>setShowDownload(false)} aria-label="Tutup"><X/></button><span className="eyebrow">ISLAMIC STREAK</span><h2 id="modal-title">Satu aplikasi, banyak langkah baik.</h2><p>Temani rutinitas ibadah dan keseharianmu.</p><div className="feature-scroll">{[["🕌","Jadwal & checklist salat","Catat lima salat harian."],["🔥","Streak & qadha","Pantau konsistensi dan catatan qadha."],["💰","Keuangan pribadi","Pemasukan, pengeluaran, dan tabungan."],["🎧","Playlist Spotify","Simpan tautan playlist resmi."],["📖","Cerita Nabi","Konten dengan referensi terverifikasi."],["🕊️","Maskot merpati","Pendamping visual yang ringan."]].map(([icon,title,desc])=><article className="feature-card" key={title}><span>{icon}</span><div><b>{title}</b><small>{desc}</small></div></article>)}</div><div className="apk-pending"><b>APK belum tersedia</b><small>Build Android dan rilis bertanda tangan belum dikonfigurasi.</small></div><button className="primary full" onClick={()=>setShowDownload(false)}>Mengerti</button></section></div>}
    <footer>Islamic Streak · Local-first starter · Data tetap di perangkatmu</footer>
  </div>;
}
