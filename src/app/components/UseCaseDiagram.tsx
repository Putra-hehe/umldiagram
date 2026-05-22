export default function UseCaseDiagram() {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Use Case Diagram - Sistem Pemesanan Makanan Kantin Online
      </h2>

      <svg width="1200" height="700" className="mx-auto">
        {/* Kotak pembatas sistem */}
        <rect x="200" y="50" width="800" height="600" fill="none" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
        <text x="600" y="40" textAnchor="middle" fontSize="16" fontWeight="bold">Sistem Pemesanan Makanan Kantin Online</text>

        {/* Aktor Mahasiswa */}
        <g id="mahasiswa">
          <circle cx="80" cy="150" r="20" fill="none" stroke="black" strokeWidth="2" />
          <line x1="80" y1="170" x2="80" y2="230" stroke="black" strokeWidth="2" />
          <line x1="80" y1="190" x2="50" y2="210" stroke="black" strokeWidth="2" />
          <line x1="80" y1="190" x2="110" y2="210" stroke="black" strokeWidth="2" />
          <line x1="80" y1="230" x2="50" y2="260" stroke="black" strokeWidth="2" />
          <line x1="80" y1="230" x2="110" y2="260" stroke="black" strokeWidth="2" />
          <text x="80" y="280" textAnchor="middle" fontSize="14" fontWeight="bold">Mahasiswa</text>
        </g>

        {/* Aktor Penjual */}
        <g id="penjual">
          <circle cx="80" cy="420" r="20" fill="none" stroke="black" strokeWidth="2" />
          <line x1="80" y1="440" x2="80" y2="500" stroke="black" strokeWidth="2" />
          <line x1="80" y1="460" x2="50" y2="480" stroke="black" strokeWidth="2" />
          <line x1="80" y1="460" x2="110" y2="480" stroke="black" strokeWidth="2" />
          <line x1="80" y1="500" x2="50" y2="530" stroke="black" strokeWidth="2" />
          <line x1="80" y1="500" x2="110" y2="530" stroke="black" strokeWidth="2" />
          <text x="80" y="550" textAnchor="middle" fontSize="14" fontWeight="bold">Penjual Kantin</text>
        </g>

        {/* Aktor Admin */}
        <g id="admin">
          <circle cx="1120" cy="150" r="20" fill="none" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="170" x2="1120" y2="230" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="190" x2="1090" y2="210" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="190" x2="1150" y2="210" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="230" x2="1090" y2="260" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="230" x2="1150" y2="260" stroke="black" strokeWidth="2" />
          <text x="1120" y="280" textAnchor="middle" fontSize="14" fontWeight="bold">Admin</text>
        </g>

        {/* Aktor Sistem Pembayaran */}
        <g id="sistem-pembayaran">
          <circle cx="1120" cy="500" r="20" fill="none" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="520" x2="1120" y2="580" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="540" x2="1090" y2="560" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="540" x2="1150" y2="560" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="580" x2="1090" y2="610" stroke="black" strokeWidth="2" />
          <line x1="1120" y1="580" x2="1150" y2="610" stroke="black" strokeWidth="2" />
          <text x="1120" y="630" textAnchor="middle" fontSize="14" fontWeight="bold">Sistem Pembayaran</text>
        </g>

        {/* Use Cases - Kolom Kiri */}
        <ellipse cx="350" cy="120" rx="80" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="350" y="125" textAnchor="middle" fontSize="13">Login</text>

        <ellipse cx="350" cy="180" rx="80" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="350" y="185" textAnchor="middle" fontSize="13">Melihat Menu</text>

        <ellipse cx="350" cy="240" rx="90" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="350" y="245" textAnchor="middle" fontSize="13">Memilih Makanan</text>

        <ellipse cx="350" cy="300" rx="90" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="350" y="305" textAnchor="middle" fontSize="13">Membuat Pesanan</text>

        <ellipse cx="350" cy="360" rx="100" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="350" y="365" textAnchor="middle" fontSize="13">Melakukan Pembayaran</text>

        <ellipse cx="350" cy="420" rx="100" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="350" y="420" textAnchor="middle" fontSize="12">Melihat Status</text>
        <text x="350" y="432" textAnchor="middle" fontSize="12">Pesanan</text>

        {/* Use Cases - Kolom Tengah */}
        <ellipse cx="600" cy="140" rx="90" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="600" y="145" textAnchor="middle" fontSize="13">Mengelola Menu</text>

        <ellipse cx="600" cy="200" rx="90" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="600" y="205" textAnchor="middle" fontSize="13">Menerima Pesanan</text>

        <ellipse cx="600" cy="260" rx="110" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="600" y="260" textAnchor="middle" fontSize="12">Mengubah Status</text>
        <text x="600" y="272" textAnchor="middle" fontSize="12">Pesanan</text>

        {/* Use Cases - Kolom Kanan */}
        <ellipse cx="850" cy="140" rx="110" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="850" y="140" textAnchor="middle" fontSize="12">Mengelola Data</text>
        <text x="850" y="152" textAnchor="middle" fontSize="12">Pengguna</text>

        <ellipse cx="850" cy="200" rx="110" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="850" y="200" textAnchor="middle" fontSize="12">Mengelola Data</text>
        <text x="850" y="212" textAnchor="middle" fontSize="12">Kantin</text>

        <ellipse cx="850" cy="500" rx="110" ry="30" fill="#BBDEFB" stroke="black" strokeWidth="2" />
        <text x="850" y="500" textAnchor="middle" fontSize="12">Memproses</text>
        <text x="850" y="512" textAnchor="middle" fontSize="12">Pembayaran</text>

        {/* Koneksi Mahasiswa */}
        <line x1="110" y1="200" x2="270" y2="120" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="200" x2="270" y2="180" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="200" x2="260" y2="240" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="200" x2="260" y2="300" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="200" x2="250" y2="360" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="200" x2="250" y2="420" stroke="black" strokeWidth="1.5" />

        {/* Koneksi Penjual */}
        <line x1="110" y1="470" x2="270" y2="120" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="470" x2="510" y2="140" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="470" x2="510" y2="200" stroke="black" strokeWidth="1.5" />
        <line x1="110" y1="470" x2="490" y2="260" stroke="black" strokeWidth="1.5" />

        {/* Koneksi Admin */}
        <line x1="1090" y1="200" x2="960" y2="140" stroke="black" strokeWidth="1.5" />
        <line x1="1090" y1="200" x2="960" y2="200" stroke="black" strokeWidth="1.5" />
        <line x1="1090" y1="200" x2="270" y2="120" stroke="black" strokeWidth="1.5" />

        {/* Koneksi Sistem Pembayaran */}
        <line x1="1090" y1="540" x2="960" y2="500" stroke="black" strokeWidth="1.5" />

        {/* Include Relationships */}
        <line x1="350" y1="330" x2="350" y2="270" stroke="black" strokeWidth="1.5" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
        <text x="365" y="300" fontSize="11" fill="#666">&lt;&lt;include&gt;&gt;</text>

        <line x1="450" y1="360" x2="740" y2="500" stroke="black" strokeWidth="1.5" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
        <text x="600" y="420" fontSize="11" fill="#666">&lt;&lt;include&gt;&gt;</text>

        {/* Extend Relationship */}
        <line x1="350" y1="390" x2="350" y2="330" stroke="black" strokeWidth="1.5" strokeDasharray="5,5" markerEnd="url(#arrowhead2)" />
        <text x="365" y="360" fontSize="11" fill="#666">&lt;&lt;extend&gt;&gt;</text>

        {/* Arrow markers */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="black" />
          </marker>
          <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="black" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}
