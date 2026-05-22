export default function SequenceDiagram() {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Sequence Diagram - Proses Pemesanan Makanan
      </h2>

      <svg width="1200" height="900" className="mx-auto">
        {/* Lifeline boxes */}
        <rect x="30" y="20" width="120" height="50" fill="#90CAF9" stroke="black" strokeWidth="2" rx="5" />
        <text x="90" y="50" textAnchor="middle" fontSize="14" fontWeight="bold">Mahasiswa</text>

        <rect x="200" y="20" width="100" height="50" fill="#90CAF9" stroke="black" strokeWidth="2" rx="5" />
        <text x="250" y="50" textAnchor="middle" fontSize="14" fontWeight="bold">Sistem</text>

        <rect x="360" y="20" width="100" height="50" fill="#90CAF9" stroke="black" strokeWidth="2" rx="5" />
        <text x="410" y="50" textAnchor="middle" fontSize="14" fontWeight="bold">Menu</text>

        <rect x="520" y="20" width="100" height="50" fill="#90CAF9" stroke="black" strokeWidth="2" rx="5" />
        <text x="570" y="50" textAnchor="middle" fontSize="14" fontWeight="bold">Pesanan</text>

        <rect x="680" y="20" width="120" height="50" fill="#90CAF9" stroke="black" strokeWidth="2" rx="5" />
        <text x="740" y="50" textAnchor="middle" fontSize="14" fontWeight="bold">Pembayaran</text>

        <rect x="860" y="20" width="100" height="50" fill="#90CAF9" stroke="black" strokeWidth="2" rx="5" />
        <text x="910" y="50" textAnchor="middle" fontSize="14" fontWeight="bold">Penjual</text>

        {/* Lifelines (dashed vertical lines) */}
        <line x1="90" y1="70" x2="90" y2="850" stroke="black" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="250" y1="70" x2="250" y2="850" stroke="black" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="410" y1="70" x2="410" y2="850" stroke="black" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="570" y1="70" x2="570" y2="850" stroke="black" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="740" y1="70" x2="740" y2="850" stroke="black" strokeWidth="1" strokeDasharray="5,5" />
        <line x1="910" y1="70" x2="910" y2="850" stroke="black" strokeWidth="1" strokeDasharray="5,5" />

        {/* Activation boxes */}
        <rect x="85" y="100" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="115" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="85" y="160" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="85" y="205" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="220" width="10" height="50" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="405" y="235" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="285" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="85" y="330" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="85" y="375" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="390" width="10" height="50" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="565" y="405" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="455" width="10" height="50" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="735" y="470" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="520" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="905" y="535" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="580" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="905" y="595" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />
        <rect x="245" y="640" width="10" height="30" fill="#E3F2FD" stroke="black" strokeWidth="1" />

        {/* Messages */}
        {/* 1. login() */}
        <line x1="95" y1="115" x2="245" y2="115" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="170" y="110" textAnchor="middle" fontSize="12">login()</text>

        {/* 2. tampilkan halaman utama */}
        <line x1="245" y1="145" x2="95" y2="160" stroke="black" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowSeq)" />
        <text x="145" y="155" textAnchor="middle" fontSize="11">tampilkan halaman utama</text>

        {/* 3. lihatMenu() */}
        <line x1="95" y1="190" x2="245" y2="205" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="170" y="200" textAnchor="middle" fontSize="12">lihatMenu()</text>

        {/* 4. ambilDataMenu() */}
        <line x1="255" y1="235" x2="405" y2="235" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="330" y="230" textAnchor="middle" fontSize="12">ambilDataMenu()</text>

        {/* 5. dataMenu */}
        <line x1="405" y1="265" x2="255" y2="265" stroke="black" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowSeq)" />
        <text x="330" y="260" textAnchor="middle" fontSize="12">dataMenu</text>

        {/* 6. tampilkanMenu() */}
        <line x1="245" y1="315" x2="95" y2="330" stroke="black" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowSeq)" />
        <text x="170" y="325" textAnchor="middle" fontSize="12">tampilkanMenu()</text>

        {/* 7. pilihMakanan() */}
        <line x1="95" y1="360" x2="245" y2="375" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="170" y="370" textAnchor="middle" fontSize="12">pilihMakanan()</text>

        {/* 8. buatPesanan() */}
        <line x1="95" y1="390" x2="245" y2="390" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="170" y="385" textAnchor="middle" fontSize="12">buatPesanan()</text>

        {/* 9. simpanPesanan() */}
        <line x1="255" y1="405" x2="565" y2="405" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="410" y="400" textAnchor="middle" fontSize="12">simpanPesanan()</text>

        {/* 10. pesananBerhasilDibuat */}
        <line x1="565" y1="435" x2="255" y2="435" stroke="black" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowSeq)" />
        <text x="410" y="450" textAnchor="middle" fontSize="11">pesananBerhasilDibuat</text>

        {/* 11. prosesPembayaran() */}
        <line x1="255" y1="470" x2="735" y2="470" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="495" y="465" textAnchor="middle" fontSize="12">prosesPembayaran()</text>

        {/* 12. pembayaranBerhasil */}
        <line x1="735" y1="500" x2="255" y2="500" stroke="black" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowSeq)" />
        <text x="495" y="515" textAnchor="middle" fontSize="11">pembayaranBerhasil</text>

        {/* 13. kirimPesanan() */}
        <line x1="255" y1="535" x2="905" y2="535" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="580" y="530" textAnchor="middle" fontSize="12">kirimPesanan()</text>

        {/* 14. ubahStatusPesanan() */}
        <line x1="905" y1="595" x2="255" y2="580" stroke="black" strokeWidth="2" markerEnd="url(#arrowSeq)" />
        <text x="580" y="590" textAnchor="middle" fontSize="12">ubahStatusPesanan()</text>

        {/* 15. tampilkanStatusPesanan() */}
        <line x1="245" y1="655" x2="95" y2="655" stroke="black" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowSeq)" />
        <text x="150" y="670" textAnchor="middle" fontSize="11">tampilkanStatusPesanan()</text>

        {/* Arrow marker */}
        <defs>
          <marker id="arrowSeq" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="black" />
          </marker>
        </defs>

        {/* Notes */}
        <rect x="20" y="750" width="950" height="80" fill="#FFF9C4" stroke="#FBC02D" strokeWidth="2" rx="5" />
        <text x="40" y="775" fontSize="13" fontWeight="bold">Keterangan:</text>
        <text x="40" y="795" fontSize="12">• Garis solid (—→) : Pemanggilan method/fungsi (synchronous call)</text>
        <text x="40" y="815" fontSize="12">• Garis putus-putus (- - →) : Return/respon dari pemanggilan method</text>
      </svg>
    </div>
  );
}
