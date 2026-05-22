export default function ActivityDiagram() {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Activity Diagram - Proses Pemesanan Makanan
      </h2>

      <svg width="900" height="1100" className="mx-auto">
        {/* Swimlanes */}
        <text x="100" y="30" fontSize="16" fontWeight="bold">Mahasiswa</text>
        <text x="370" y="30" fontSize="16" fontWeight="bold">Sistem</text>
        <text x="650" y="30" fontSize="16" fontWeight="bold">Penjual</text>

        <line x1="250" y1="40" x2="250" y2="1080" stroke="#999" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="550" y1="40" x2="550" y2="1080" stroke="#999" strokeWidth="1" strokeDasharray="5,5" />

        {/* Start */}
        <circle cx="150" cy="80" r="15" fill="black" />
        <text x="150" y="110" textAnchor="middle" fontSize="12">Mulai</text>

        {/* Login */}
        <rect x="80" y="130" width="140" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="160" textAnchor="middle" fontSize="13">Login</text>
        <line x1="150" y1="100" x2="150" y2="130" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Melihat daftar menu */}
        <rect x="80" y="200" width="140" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="230" textAnchor="middle" fontSize="13">Melihat daftar menu</text>
        <line x1="150" y1="180" x2="150" y2="200" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Memilih makanan */}
        <rect x="80" y="270" width="140" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="300" textAnchor="middle" fontSize="13">Memilih makanan</text>
        <line x1="150" y1="250" x2="150" y2="270" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Menentukan jumlah pesanan */}
        <rect x="70" y="340" width="160" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="365" textAnchor="middle" fontSize="12">Menentukan jumlah</text>
        <text x="150" y="378" textAnchor="middle" fontSize="12">pesanan</text>
        <line x1="150" y1="320" x2="150" y2="340" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Membuat pesanan */}
        <rect x="80" y="410" width="140" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="440" textAnchor="middle" fontSize="13">Membuat pesanan</text>
        <line x1="150" y1="390" x2="150" y2="410" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Sistem menghitung total harga */}
        <rect x="300" y="480" width="170" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="385" y="505" textAnchor="middle" fontSize="12">Menghitung total</text>
        <text x="385" y="518" textAnchor="middle" fontSize="12">harga</text>
        <line x1="150" y1="460" x2="385" y2="480" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Melakukan pembayaran */}
        <rect x="70" y="550" width="160" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="575" textAnchor="middle" fontSize="12">Melakukan</text>
        <text x="150" y="588" textAnchor="middle" fontSize="12">pembayaran</text>
        <line x1="300" y1="505" x2="150" y2="550" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Decision Diamond - Pembayaran berhasil? */}
        <polygon points="385,630 455,680 385,730 315,680" fill="#FFE082" stroke="black" strokeWidth="2" />
        <text x="385" y="675" textAnchor="middle" fontSize="11">Pembayaran</text>
        <text x="385" y="688" textAnchor="middle" fontSize="11">berhasil?</text>
        <line x1="150" y1="600" x2="385" y2="630" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Pembayaran gagal path */}
        <rect x="480" y="655" width="140" height="50" rx="25" fill="#FFCDD2" stroke="black" strokeWidth="2" />
        <text x="550" y="675" textAnchor="middle" fontSize="11">Tampilkan</text>
        <text x="550" y="688" textAnchor="middle" fontSize="11">pembayaran gagal</text>
        <line x1="455" y1="680" x2="480" y2="680" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="465" y="672" fontSize="11">Tidak</text>

        {/* Loop back */}
        <path d="M 550 655 L 550 575 L 230 575" fill="none" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Pesanan masuk ke penjual */}
        <rect x="595" y="750" width="140" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="665" y="775" textAnchor="middle" fontSize="11">Pesanan masuk</text>
        <text x="665" y="788" textAnchor="middle" fontSize="11">ke penjual</text>
        <line x1="385" y1="730" x2="665" y2="750" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="400" y="742" fontSize="11">Ya</text>

        {/* Penjual menyiapkan makanan */}
        <rect x="595" y="820" width="140" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="665" y="845" textAnchor="middle" fontSize="11">Menyiapkan</text>
        <text x="665" y="858" textAnchor="middle" fontSize="11">makanan</text>
        <line x1="665" y1="800" x2="665" y2="820" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Status pesanan "Siap Diambil" */}
        <rect x="305" y="890" width="160" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="385" y="915" textAnchor="middle" fontSize="11">Status pesanan:</text>
        <text x="385" y="928" textAnchor="middle" fontSize="11">"Siap Diambil"</text>
        <line x1="595" y1="845" x2="465" y2="915" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Mahasiswa mengambil pesanan */}
        <rect x="70" y="960" width="160" height="50" rx="25" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="150" y="985" textAnchor="middle" fontSize="11">Mengambil</text>
        <text x="150" y="998" textAnchor="middle" fontSize="11">pesanan</text>
        <line x1="305" y1="915" x2="150" y2="960" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* End */}
        <circle cx="150" cy="1050" r="15" fill="none" stroke="black" strokeWidth="3" />
        <circle cx="150" cy="1050" r="10" fill="black" />
        <text x="150" y="1080" textAnchor="middle" fontSize="12">Selesai</text>
        <line x1="150" y1="1010" x2="150" y2="1035" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Arrow marker */}
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="black" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}
