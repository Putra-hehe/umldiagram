export default function StateDiagram() {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6">
        State Diagram - Status Pesanan
      </h2>

      <svg width="1000" height="550" className="mx-auto">
        {/* Start */}
        <circle cx="100" cy="100" r="20" fill="black" />
        <text x="100" y="140" textAnchor="middle" fontSize="13" fontWeight="bold">Mulai</text>

        {/* Pesanan Dibuat */}
        <rect x="200" y="60" width="160" height="80" rx="40" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="280" y="105" textAnchor="middle" fontSize="14" fontWeight="500">Pesanan Dibuat</text>
        <line x1="120" y1="100" x2="200" y2="100" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />

        {/* Menunggu Pembayaran */}
        <rect x="430" y="60" width="180" height="80" rx="40" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="520" y="95" textAnchor="middle" fontSize="13" fontWeight="500">Menunggu</text>
        <text x="520" y="115" textAnchor="middle" fontSize="13" fontWeight="500">Pembayaran</text>
        <line x1="360" y1="100" x2="430" y2="100" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />

        {/* Pembayaran Gagal (state alternatif) */}
        <rect x="450" y="220" width="140" height="70" rx="35" fill="#FFCDD2" stroke="black" strokeWidth="2" />
        <text x="520" y="250" textAnchor="middle" fontSize="13" fontWeight="500">Pembayaran</text>
        <text x="520" y="268" textAnchor="middle" fontSize="13" fontWeight="500">Gagal</text>

        {/* Arrow from Menunggu to Gagal */}
        <line x1="520" y1="140" x2="520" y2="220" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />
        <text x="540" y="180" fontSize="11" fill="#666">gagal</text>

        {/* Arrow from Gagal back to Menunggu */}
        <path d="M 450 255 Q 400 255 400 140 L 430 140" fill="none" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />
        <text x="380" y="200" fontSize="11" fill="#666">coba lagi</text>

        {/* Pembayaran Berhasil */}
        <rect x="680" y="60" width="170" height="80" rx="40" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="765" y="95" textAnchor="middle" fontSize="13" fontWeight="500">Pembayaran</text>
        <text x="765" y="115" textAnchor="middle" fontSize="13" fontWeight="500">Berhasil</text>
        <line x1="610" y1="100" x2="680" y2="100" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />
        <text x="640" y="90" fontSize="11" fill="#666">berhasil</text>

        {/* Diproses Penjual */}
        <rect x="685" y="220" width="160" height="80" rx="40" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="765" y="255" textAnchor="middle" fontSize="13" fontWeight="500">Diproses</text>
        <text x="765" y="275" textAnchor="middle" fontSize="13" fontWeight="500">Penjual</text>
        <line x1="765" y1="140" x2="765" y2="220" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />

        {/* Siap Diambil */}
        <rect x="460" y="370" width="150" height="80" rx="40" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="535" y="410" textAnchor="middle" fontSize="13" fontWeight="500">Siap Diambil</text>
        <line x1="685" y1="260" x2="610" y2="410" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />

        {/* Selesai */}
        <rect x="230" y="370" width="150" height="80" rx="40" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="305" y="415" textAnchor="middle" fontSize="14" fontWeight="500">Selesai</text>
        <line x1="460" y1="410" x2="380" y2="410" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />

        {/* End */}
        <circle cx="100" cy="410" r="20" fill="none" stroke="black" strokeWidth="3" />
        <circle cx="100" cy="410" r="14" fill="black" />
        <text x="100" y="450" textAnchor="middle" fontSize="13" fontWeight="bold">Akhir</text>
        <line x1="230" y1="410" x2="120" y2="410" stroke="black" strokeWidth="2" markerEnd="url(#arrowState)" />

        {/* Arrow marker */}
        <defs>
          <marker id="arrowState" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="black" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}
