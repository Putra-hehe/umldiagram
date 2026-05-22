import type { ReactNode } from "react";

const stats = [
  { value: "4", label: "Aktor" },
  { value: "5", label: "Diagram UML" },
  { value: "7", label: "Class inti" },
  { value: "9", label: "Relasi penting" },
];

const navItems = [
  ["Studi Kasus", "#studi-kasus"],
  ["OOAD", "#ooad"],
  ["Relasi", "#relasi"],
  ["Diagram", "#diagram"],
  ["Materi", "#materi"],
];

const actors = [
  {
    name: "Mahasiswa",
    role: "Pengguna utama yang memesan makanan.",
    actions: ["login", "melihat menu", "membuat pesanan", "membayar", "melihat status"],
  },
  {
    name: "Penjual Kantin",
    role: "Pihak yang mengelola menu dan memproses pesanan.",
    actions: ["mengelola menu", "menerima pesanan", "mengubah status", "mengatur stok"],
  },
  {
    name: "Admin",
    role: "Pihak yang menjaga data pengguna dan data kantin tetap tertata.",
    actions: ["kelola pengguna", "kelola kantin", "pantau data sistem"],
  },
  {
    name: "Sistem Pembayaran",
    role: "Sistem eksternal yang memvalidasi transaksi pembayaran.",
    actions: ["proses pembayaran", "verifikasi pembayaran", "kirim status transaksi"],
  },
];

const ooadConcepts = [
  {
    title: "Object",
    text: "Objek adalah representasi benda atau pelaku di sistem. Dalam kasus ini, contoh objeknya adalah mahasiswa, menu, pesanan, detail pesanan, penjual, dan pembayaran.",
  },
  {
    title: "Class",
    text: "Class adalah cetakan dari objek. Misalnya class Pesanan menjadi rancangan untuk setiap pesanan yang dibuat mahasiswa.",
  },
  {
    title: "Atribut",
    text: "Atribut adalah data yang dimiliki class. Contohnya Pesanan punya idPesanan, tanggal, totalHarga, dan statusPesanan.",
  },
  {
    title: "Method",
    text: "Method adalah perilaku atau fungsi dalam class. Contohnya hitungTotal(), ubahStatus(), prosesPembayaran(), dan updateStok().",
  },
  {
    title: "Encapsulation",
    text: "Data dan fungsi dibungkus dalam satu class agar lebih rapi. Pesanan bertanggung jawab terhadap total harga dan statusnya sendiri.",
  },
  {
    title: "Inheritance",
    text: "Class turunan mewarisi atribut dan method dari class induk. Mahasiswa dan Penjual mewarisi User karena sama-sama bisa login dan logout.",
  },
  {
    title: "Association",
    text: "Association menunjukkan class yang saling berhubungan. Mahasiswa berhubungan dengan Pesanan karena mahasiswa membuat pesanan.",
  },
  {
    title: "Polymorphism",
    text: "Polymorphism berarti method yang sama dapat memiliki perilaku berbeda. Misalnya login() bisa dipakai oleh Mahasiswa, Penjual, dan Admin dengan hak akses berbeda.",
  },
];

const relations = [
  {
    type: "Inheritance / Generalization",
    symbol: "User → Mahasiswa, Penjual",
    text: "Mahasiswa dan Penjual adalah jenis User. Keduanya mewarisi data umum seperti idUser, nama, email, password, dan method login().",
    example: "User sebagai class induk. Mahasiswa dan Penjual sebagai class turunan.",
  },
  {
    type: "Association",
    symbol: "Mahasiswa 1 → * Pesanan",
    text: "Satu mahasiswa bisa membuat banyak pesanan. Satu pesanan biasanya dibuat oleh satu mahasiswa.",
    example: "Putra memesan nasi goreng hari ini, lalu memesan es teh besok. Keduanya tetap milik mahasiswa yang sama.",
  },
  {
    type: "Composition",
    symbol: "Pesanan 1 → * DetailPesanan",
    text: "DetailPesanan adalah bagian dari Pesanan. Jika Pesanan dihapus, detail pesanannya ikut hilang karena tidak punya makna berdiri sendiri.",
    example: "Pesanan #001 berisi detail: nasi goreng 1, es teh 1.",
  },
  {
    type: "Association",
    symbol: "DetailPesanan * → 1 Menu",
    text: "Banyak detail pesanan bisa mengacu pada satu menu yang sama. Menu tetap ada walaupun detail pesanan berubah.",
    example: "Menu Nasi Goreng bisa muncul di banyak detail pesanan berbeda.",
  },
  {
    type: "Association One to One",
    symbol: "Pesanan 1 → 1 Pembayaran",
    text: "Satu pesanan memiliki satu data pembayaran. Data ini menyimpan metode, status, dan waktu bayar.",
    example: "Pesanan #001 dibayar dengan QRIS dan statusnya berhasil.",
  },
  {
    type: "Association",
    symbol: "Penjual 1 → * Menu",
    text: "Satu penjual kantin dapat memiliki banyak menu. Setiap menu dikelola oleh penjual tertentu.",
    example: "Kantin Bu Ani menjual nasi goreng, ayam geprek, dan es teh.",
  },
  {
    type: "Dependency",
    symbol: "Pesanan → Pembayaran",
    text: "Pesanan membutuhkan proses pembayaran untuk berpindah ke tahap berikutnya. Jika pembayaran gagal, pesanan belum bisa diproses penjual.",
    example: "Status tidak berubah menjadi Diproses sebelum pembayaran valid.",
  },
  {
    type: "Include",
    symbol: "Membuat Pesanan include Memilih Makanan",
    text: "Use case membuat pesanan selalu membutuhkan proses memilih makanan. Karena wajib terjadi, relasinya include.",
    example: "Tidak mungkin membuat pesanan kosong tanpa menu yang dipilih.",
  },
  {
    type: "Extend",
    symbol: "Melihat Status extend Membuat Pesanan",
    text: "Melihat status terjadi setelah pesanan dibuat. Aktivitas ini merupakan perluasan, bukan langkah wajib saat membuat pesanan.",
    example: "Mahasiswa bisa mengecek status beberapa menit setelah membayar.",
  },
];

const diagrams = [
  {
    title: "Use Case Diagram",
    focus: "Siapa memakai sistem dan fitur apa yang dipakai.",
    explanation: "Diagram ini menjelaskan batas sistem. Aktor Mahasiswa memakai fitur pemesanan, Penjual Kantin memakai fitur pengelolaan menu dan pesanan, Admin mengelola data, sedangkan Sistem Pembayaran memproses transaksi.",
    bullets: ["Aktor utama terlihat jelas", "Use case dibuat berdasarkan kebutuhan pengguna", "Relasi include dan extend menjelaskan ketergantungan fitur"],
  },
  {
    title: "Activity Diagram",
    focus: "Alur aktivitas dari awal sampai selesai.",
    explanation: "Diagram ini menggambarkan proses kerja. Alurnya dimulai dari login, memilih menu, membuat pesanan, membayar, lalu pesanan diproses penjual. Titik keputusan ada pada pembayaran berhasil atau gagal.",
    bullets: ["Cocok untuk menjelaskan proses bisnis", "Ada keputusan pembayaran", "Menunjukkan alur normal dan alur gagal"],
  },
  {
    title: "State Diagram",
    focus: "Perubahan status objek Pesanan.",
    explanation: "Objek Pesanan tidak diam. Statusnya berubah dari dibuat, menunggu pembayaran, pembayaran berhasil, diproses, siap diambil, sampai selesai. Jika pembayaran gagal, status kembali ke menunggu pembayaran.",
    bullets: ["Fokus pada satu objek", "Menjelaskan transisi status", "Berguna untuk validasi logika sistem"],
  },
  {
    title: "Class Diagram",
    focus: "Struktur data, method, dan relasi antar class.",
    explanation: "Diagram ini menjadi dasar desain berorientasi objek. Di dalamnya ada class User, Mahasiswa, Penjual, Menu, Pesanan, DetailPesanan, dan Pembayaran. Relasinya menunjukkan siapa memiliki apa dan siapa bergantung pada siapa.",
    bullets: ["Ada atribut dan method", "Ada inheritance", "Ada multiplicity seperti 1 ke banyak"],
  },
  {
    title: "Sequence Diagram",
    focus: "Urutan pesan antar objek saat sistem berjalan.",
    explanation: "Diagram ini menunjukkan komunikasi antara Mahasiswa, Sistem, Menu, Pesanan, Pembayaran, dan Penjual. Urutannya memperlihatkan bagaimana satu aksi pengguna memicu beberapa objek bekerja sama.",
    bullets: ["Fokus pada waktu dan urutan", "Menjelaskan pesan antar objek", "Membantu memahami skenario pemesanan"],
  },
];

const classes = [
  ["User", "idUser, nama, email, password, role", "login(), logout()", "Class induk untuk pengguna sistem."],
  ["Mahasiswa", "nim, jurusan", "lihatMenu(), buatPesanan(), bayarPesanan()", "Aktor yang membuat pesanan."],
  ["Penjual", "idPenjual, namaKantin", "tambahMenu(), ubahMenu(), terimaPesanan(), ubahStatusPesanan()", "Aktor yang mengelola menu dan pesanan."],
  ["Menu", "idMenu, namaMenu, harga, stok", "updateStok(), updateHarga()", "Data makanan atau minuman yang dijual."],
  ["Pesanan", "idPesanan, tanggal, totalHarga, statusPesanan", "hitungTotal(), ubahStatus()", "Data transaksi utama."],
  ["DetailPesanan", "idDetail, jumlah, subtotal", "hitungSubtotal()", "Rincian item dalam pesanan."],
  ["Pembayaran", "idPembayaran, metodePembayaran, statusPembayaran, tanggalBayar", "prosesPembayaran(), verifikasiPembayaran()", "Data proses bayar."],
];

const timeline = [
  ["01", "Login", "Mahasiswa masuk ke sistem agar identitas pengguna dikenali."],
  ["02", "Melihat Menu", "Sistem menampilkan daftar menu, harga, dan stok yang tersedia."],
  ["03", "Membuat Pesanan", "Mahasiswa memilih item, menentukan jumlah, lalu sistem membuat data Pesanan dan DetailPesanan."],
  ["04", "Menghitung Total", "Sistem menjumlahkan subtotal dari semua detail pesanan."],
  ["05", "Pembayaran", "Pembayaran diproses. Jika gagal, mahasiswa mengulang pembayaran."],
  ["06", "Pesanan Diproses", "Jika pembayaran berhasil, pesanan masuk ke penjual."],
  ["07", "Siap Diambil", "Penjual mengubah status pesanan menjadi siap diambil."],
  ["08", "Selesai", "Mahasiswa mengambil makanan dan transaksi dianggap selesai."],
];

const material = [
  {
    title: "Analisis Kebutuhan",
    text: "Tahap untuk memahami apa yang dibutuhkan pengguna. Dalam studi kasus ini, mahasiswa butuh pesan makanan, penjual butuh mengelola menu, admin butuh mengelola data, dan sistem butuh memproses pembayaran.",
  },
  {
    title: "Identifikasi Aktor",
    text: "Aktor adalah pihak yang berinteraksi dengan sistem. Aktor tidak selalu manusia. Sistem Pembayaran termasuk aktor karena berada di luar sistem utama tetapi ikut berkomunikasi dengannya.",
  },
  {
    title: "Identifikasi Use Case",
    text: "Use case adalah layanan yang diberikan sistem kepada aktor. Contohnya login, melihat menu, membuat pesanan, melakukan pembayaran, dan mengubah status pesanan.",
  },
  {
    title: "Identifikasi Class",
    text: "Class dicari dari kata benda penting dalam studi kasus. Dari narasi sistem, class yang muncul adalah User, Mahasiswa, Penjual, Menu, Pesanan, DetailPesanan, dan Pembayaran.",
  },
  {
    title: "Atribut dan Method",
    text: "Atribut menjawab data apa yang disimpan. Method menjawab aksi apa yang bisa dilakukan class. Menu punya harga dan stok, lalu punya method updateHarga() dan updateStok().",
  },
  {
    title: "Relasi Antar Class",
    text: "Relasi menjelaskan hubungan objek. Mahasiswa membuat Pesanan, Pesanan memiliki DetailPesanan, DetailPesanan mengacu ke Menu, dan Pesanan memiliki Pembayaran.",
  },
  {
    title: "Multiplicity",
    text: "Multiplicity menunjukkan jumlah hubungan. Simbol 1 ke * berarti satu objek dapat berhubungan dengan banyak objek lain. Contohnya satu mahasiswa bisa memiliki banyak pesanan.",
  },
  {
    title: "Skenario Sistem",
    text: "Skenario menjelaskan urutan kejadian ketika sistem digunakan. Skenario utama dalam project ini adalah mahasiswa memesan makanan sampai makanan siap diambil.",
  },
];

function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">{children}</span>;
}

function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="text-sm font-black uppercase tracking-[0.28em] text-sky-500">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-black tracking-tight md:text-5xl ${light ? "text-white" : "text-slate-950"}`}>{title}</h2>
      <p className={`mt-5 text-base leading-8 ${light ? "text-slate-300" : "text-slate-600"}`}>{text}</p>
    </div>
  );
}

function MiniDiagram() {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-2xl shadow-sky-900/10 backdrop-blur">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-sky-600">Preview sistem</p>
          <h3 className="text-xl font-black text-slate-950">Relasi inti</h3>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">OOAD</span>
      </div>
      <svg viewBox="0 0 620 430" className="h-full w-full">
        <rect x="225" y="30" width="170" height="70" rx="18" fill="#0f172a" />
        <text x="310" y="60" textAnchor="middle" fill="white" fontSize="17" fontWeight="800">User</text>
        <text x="310" y="82" textAnchor="middle" fill="#bae6fd" fontSize="12">login(), logout()</text>
        <rect x="80" y="150" width="170" height="78" rx="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="165" y="180" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Mahasiswa</text>
        <text x="165" y="202" textAnchor="middle" fill="#0369a1" fontSize="12">buatPesanan()</text>
        <rect x="370" y="150" width="170" height="78" rx="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="455" y="180" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Penjual</text>
        <text x="455" y="202" textAnchor="middle" fill="#0369a1" fontSize="12">kelolaMenu()</text>
        <line x1="250" y1="150" x2="285" y2="100" stroke="#334155" strokeWidth="2" />
        <line x1="370" y1="150" x2="335" y2="100" stroke="#334155" strokeWidth="2" />
        <polygon points="310,100 292,122 328,122" fill="white" stroke="#334155" strokeWidth="2" transform="rotate(180 310 111)" />
        <rect x="70" y="300" width="160" height="75" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <text x="150" y="330" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Pesanan</text>
        <text x="150" y="352" textAnchor="middle" fill="#64748b" fontSize="12">1 mahasiswa → banyak</text>
        <rect x="270" y="300" width="160" height="75" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <text x="350" y="330" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">DetailPesanan</text>
        <text x="350" y="352" textAnchor="middle" fill="#64748b" fontSize="12">bagian dari pesanan</text>
        <rect x="470" y="300" width="110" height="75" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <text x="525" y="330" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">Menu</text>
        <text x="525" y="352" textAnchor="middle" fill="#64748b" fontSize="12">harga, stok</text>
        <line x1="165" y1="228" x2="150" y2="300" stroke="#0284c7" strokeWidth="2" />
        <text x="118" y="270" fill="#0369a1" fontSize="13" fontWeight="700">1..*</text>
        <line x1="230" y1="338" x2="270" y2="338" stroke="#0284c7" strokeWidth="2" />
        <circle cx="242" cy="338" r="5" fill="#0284c7" />
        <line x1="430" y1="338" x2="470" y2="338" stroke="#0284c7" strokeWidth="2" />
        <line x1="455" y1="228" x2="525" y2="300" stroke="#0284c7" strokeWidth="2" />
      </svg>
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>;
}

function NumberBadge({ value }: { value: string }) {
  return <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white">{value}</div>;
}

function ClassRow({ row }: { row: string[] }) {
  return (
    <div className="grid gap-3 border-b border-slate-100 px-4 py-5 text-sm last:border-b-0 lg:grid-cols-[150px_1fr_1.2fr_1fr]">
      <div className="font-black text-slate-950">{row[0]}</div>
      <div className="text-slate-600">{row[1]}</div>
      <div className="font-mono text-xs leading-6 text-sky-700">{row[2]}</div>
      <div className="text-slate-600">{row[3]}</div>
    </div>
  );
}

export default function App() {
  return (
    <main id="home" className="min-h-screen scroll-smooth bg-[#f6fbff] text-slate-900">
      <nav className="sticky top-0 z-30 border-b border-sky-100 bg-white/85 px-5 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 font-black text-white">U</div>
            <div>
              <p className="text-sm font-black leading-none text-slate-950">UML Kantin Online</p>
              <p className="text-xs text-slate-500">OOAD Landing Page</p>
            </div>
          </a>
          <div className="hidden items-center gap-5 text-sm font-bold text-slate-600 lg:flex">
            {navItems.map(([label, href]) => <a key={href} href={href} className="hover:text-sky-700">{label}</a>)}
          </div>
          <a href="#relasi" className="rounded-full bg-slate-950 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-slate-900/15">Lihat Relasi</a>
        </div>
      </nav>

      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute left-[-120px] top-[-120px] h-72 w-72 rounded-full bg-sky-200/70 blur-3xl" />
        <div className="absolute bottom-[-160px] right-[-120px] h-96 w-96 rounded-full bg-cyan-200/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6 flex flex-wrap gap-2">
              <Pill>Analisis Desain Berorientasi Objek</Pill>
              <Pill>UML</Pill>
              <Pill>Studi Kasus Kantin</Pill>
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 md:text-7xl">
              Sistem Pemesanan Makanan Kantin Online
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600">
              Landing page ini menjelaskan rancangan OOAD secara lengkap: studi kasus, kebutuhan sistem, aktor, class, atribut, method, hubungan antar objek, relasi UML, sampai alur kerja sistem dari pemesanan hingga makanan siap diambil.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#studi-kasus" className="rounded-full bg-sky-600 px-7 py-3 text-center font-bold text-white shadow-xl shadow-sky-700/20 hover:bg-sky-700">Mulai Baca</a>
              <a href="#materi" className="rounded-full border border-slate-300 bg-white px-7 py-3 text-center font-bold text-slate-800 hover:border-sky-300 hover:text-sky-700">Materi OOAD</a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm">
                  <p className="text-3xl font-black text-sky-700">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <MiniDiagram />
        </div>
      </section>

      <section id="studi-kasus" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Studi kasus"
            title="Kantin online yang mengurangi antrean dan membuat pesanan lebih terkontrol."
            text="Sistem dibuat untuk membantu mahasiswa memesan makanan melalui aplikasi. Mahasiswa tidak perlu menunggu lama di kantin, penjual bisa melihat pesanan masuk, dan status pesanan bisa dipantau sampai makanan siap diambil."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <h3 className="text-2xl font-black text-slate-950">Deskripsi sistem</h3>
              <p className="mt-4 leading-8 text-slate-600">
                Sistem Pemesanan Makanan Kantin Online adalah sistem sederhana untuk memesan makanan di lingkungan kampus. Mahasiswa memilih menu, menentukan jumlah, membuat pesanan, membayar, lalu menunggu status berubah menjadi siap diambil. Penjual menerima pesanan yang sudah dibayar, menyiapkan makanan, kemudian memperbarui status pesanan. Admin menjaga data pengguna dan data kantin agar sistem tetap rapi.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-sky-50 p-5">
                  <p className="font-black text-slate-950">Tujuan sistem</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">Mempercepat proses pemesanan, mengurangi antrean, dan membuat status pesanan lebih jelas.</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="font-black text-slate-950">Batasan sistem</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">Tidak membahas pengiriman makanan. Pesanan tetap diambil langsung oleh mahasiswa di kantin.</p>
                </div>
              </div>
            </Card>
            <Card>
              <h3 className="text-2xl font-black text-slate-950">Kebutuhan utama</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                <li>• Pengguna bisa login sesuai role.</li>
                <li>• Mahasiswa bisa melihat menu dan stok.</li>
                <li>• Sistem menghitung total harga otomatis.</li>
                <li>• Pembayaran harus diverifikasi.</li>
                <li>• Penjual bisa mengubah status pesanan.</li>
                <li>• Admin bisa mengelola data pengguna dan kantin.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section id="aktor" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Aktor sistem"
            title="Setiap aktor punya peran yang berbeda."
            text="Dalam OOAD, aktor dipakai untuk melihat siapa saja yang berinteraksi dengan sistem. Dari aktor inilah use case mulai dibentuk."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {actors.map((actor) => (
              <Card key={actor.name} className="transition hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10">
                <h3 className="text-xl font-black text-slate-950">{actor.name}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-600">{actor.role}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {actor.actions.map((item) => <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{item}</span>)}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="ooad" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Konsep OOAD"
            title="Materi dasarnya dibuat menyatu dengan studi kasus."
            text="Bagian ini menjelaskan istilah penting dalam analisis dan desain berorientasi objek, bukan sekadar teori kosong. Semua konsep langsung dikaitkan dengan sistem kantin online."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ooadConcepts.map((item) => (
              <Card key={item.title}>
                <h3 className="text-xl font-black text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="relasi" className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Hubungan dan relasi"
            title="Bagian penting yang sering ditanya dosen."
            text="Relasi menjelaskan bagaimana objek saling terhubung. Tanpa relasi, class diagram hanya menjadi daftar kotak. Di sinilah rancangan mulai terlihat sebagai sistem."
            light
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {relations.map((rel, index) => (
              <div key={rel.type + index} className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <NumberBadge value={String(index + 1).padStart(2, "0")} />
                  <div>
                    <h3 className="text-xl font-black text-white">{rel.type}</h3>
                    <p className="mt-2 font-mono text-xs leading-6 text-sky-300">{rel.symbol}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">{rel.text}</p>
                <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm leading-7 text-slate-200"><span className="font-black text-sky-300">Contoh: </span>{rel.example}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="diagram" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Diagram UML"
            title="Lima diagram dengan fungsi yang berbeda, tapi alurnya tetap satu."
            text="Diagram UML membantu memecah sistem dari beberapa sudut pandang: pengguna, proses, status, struktur data, dan komunikasi antar objek."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {diagrams.map((diagram, index) => (
              <Card key={diagram.title} className="transition hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10">
                <div className="flex items-start gap-4">
                  <NumberBadge value={String(index + 1)} />
                  <div>
                    <h3 className="text-2xl font-black text-slate-950">{diagram.title}</h3>
                    <p className="mt-1 text-sm font-bold text-sky-700">{diagram.focus}</p>
                  </div>
                </div>
                <p className="mt-5 leading-8 text-slate-600">{diagram.explanation}</p>
                <div className="mt-5 grid gap-2 sm:grid-cols-3">
                  {diagram.bullets.map((bullet) => <div key={bullet} className="rounded-2xl bg-slate-50 p-3 text-xs font-semibold leading-6 text-slate-600">{bullet}</div>)}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="class" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Class diagram"
            title="Atribut, method, dan tanggung jawab tiap class."
            text="Class yang baik tidak hanya berisi data. Ia juga punya tanggung jawab yang jelas. Pesanan menghitung total, Menu mengatur stok dan harga, Pembayaran memproses transaksi."
          />
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
            <div className="hidden grid-cols-[150px_1fr_1.2fr_1fr] bg-slate-950 px-4 py-4 text-sm font-bold text-white lg:grid">
              <div>Class</div>
              <div>Atribut</div>
              <div>Method</div>
              <div>Tanggung jawab</div>
            </div>
            {classes.map((row) => <ClassRow key={row[0]} row={row} />)}
          </div>
        </div>
      </section>

      <section id="alur" className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-sky-300">Alur sistem</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Dari login sampai pesanan selesai.</h2>
            <p className="mt-5 leading-8 text-slate-300">
              Alur ini bisa dipakai untuk menjelaskan Activity Diagram dan Sequence Diagram. Activity Diagram melihat aktivitasnya, Sequence Diagram melihat pesan antar objeknya.
            </p>
          </div>
          <div className="grid gap-4">
            {timeline.map(([num, title, text]) => (
              <div key={num} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500 font-black">{num}</div>
                <div>
                  <h3 className="font-black text-white">{title}</h3>
                  <p className="mt-1 leading-7 text-slate-300">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="materi" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Materi lengkap"
            title="Ringkasan materi Analisis Desain Berorientasi Objek."
            text="Bagian ini bisa kamu pakai sebagai isi penjelasan laporan atau bahan presentasi. Kalimatnya sengaja dibuat langsung dan gampang dijelaskan ulang."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {material.map((item, index) => (
              <Card key={item.title}>
                <div className="mb-4 flex items-center gap-3">
                  <NumberBadge value={String(index + 1)} />
                  <h3 className="text-xl font-black text-slate-950">{item.title}</h3>
                </div>
                <p className="leading-8 text-slate-600">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-8 text-center shadow-sm md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-sky-600">Kesimpulan</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">Rancangan ini sederhana, tapi sudah memenuhi inti OOAD.</h2>
          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            Sistem memiliki aktor, kebutuhan, alur aktivitas, status objek, class, atribut, method, relasi, dan skenario komunikasi. Itu sudah cukup kuat untuk tugas analisis desain berorientasi objek, apalagi karena semua bagian saling terhubung dalam satu studi kasus yang sama.
          </p>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-10 text-center text-sm text-slate-400">
        <p className="font-semibold text-white">Analisis dan Desain Berorientasi Objek</p>
        <p className="mt-2">Studi kasus: Sistem Pemesanan Makanan Kantin Online.</p>
      </footer>
    </main>
  );
}
