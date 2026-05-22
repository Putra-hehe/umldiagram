export default function ClassDiagram() {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Class Diagram - Sistem Pemesanan Makanan Kantin Online
      </h2>

      <svg width="1300" height="900" className="mx-auto">
        {/* Class User */}
        <g id="user-class">
          <rect x="50" y="50" width="200" height="180" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="50" y="50" width="200" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="150" y="75" textAnchor="middle" fontSize="15" fontWeight="bold">User</text>

          <line x1="50" y1="90" x2="250" y2="90" stroke="black" strokeWidth="1" />
          <text x="60" y="110" fontSize="12">- idUser: String</text>
          <text x="60" y="128" fontSize="12">- nama: String</text>
          <text x="60" y="146" fontSize="12">- email: String</text>
          <text x="60" y="164" fontSize="12">- password: String</text>
          <text x="60" y="182" fontSize="12">- role: String</text>

          <line x1="50" y1="190" x2="250" y2="190" stroke="black" strokeWidth="1" />
          <text x="60" y="208" fontSize="12">+ login(): Boolean</text>
          <text x="60" y="223" fontSize="12">+ logout(): void</text>
        </g>

        {/* Class Mahasiswa */}
        <g id="mahasiswa-class">
          <rect x="50" y="300" width="220" height="200" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="50" y="300" width="220" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="160" y="325" textAnchor="middle" fontSize="15" fontWeight="bold">Mahasiswa</text>

          <line x1="50" y1="340" x2="270" y2="340" stroke="black" strokeWidth="1" />
          <text x="60" y="360" fontSize="12">- nim: String</text>
          <text x="60" y="378" fontSize="12">- jurusan: String</text>

          <line x1="50" y1="388" x2="270" y2="388" stroke="black" strokeWidth="1" />
          <text x="60" y="408" fontSize="12">+ lihatMenu(): List</text>
          <text x="60" y="426" fontSize="12">+ buatPesanan(): Pesanan</text>
          <text x="60" y="444" fontSize="12">+ bayarPesanan(): Boolean</text>
        </g>

        {/* Class Penjual */}
        <g id="penjual-class">
          <rect x="320" y="300" width="230" height="210" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="320" y="300" width="230" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="435" y="325" textAnchor="middle" fontSize="15" fontWeight="bold">Penjual</text>

          <line x1="320" y1="340" x2="550" y2="340" stroke="black" strokeWidth="1" />
          <text x="330" y="360" fontSize="12">- idPenjual: String</text>
          <text x="330" y="378" fontSize="12">- namaKantin: String</text>

          <line x1="320" y1="388" x2="550" y2="388" stroke="black" strokeWidth="1" />
          <text x="330" y="408" fontSize="12">+ tambahMenu(): void</text>
          <text x="330" y="426" fontSize="12">+ ubahMenu(): void</text>
          <text x="330" y="444" fontSize="12">+ terimaPesanan(): void</text>
          <text x="330" y="462" fontSize="12">+ ubahStatusPesanan(): void</text>
        </g>

        {/* Inheritance arrows from Mahasiswa and Penjual to User */}
        <line x1="160" y1="300" x2="150" y2="230" stroke="black" strokeWidth="2" />
        <polygon points="150,230 144,242 156,242" fill="white" stroke="black" strokeWidth="2" />

        <line x1="435" y1="300" x2="150" y2="230" stroke="black" strokeWidth="2" />
        <polygon points="150,230 144,242 156,242" fill="white" stroke="black" strokeWidth="2" />

        {/* Class Menu */}
        <g id="menu-class">
          <rect x="630" y="50" width="200" height="180" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="630" y="50" width="200" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="730" y="75" textAnchor="middle" fontSize="15" fontWeight="bold">Menu</text>

          <line x1="630" y1="90" x2="830" y2="90" stroke="black" strokeWidth="1" />
          <text x="640" y="110" fontSize="12">- idMenu: String</text>
          <text x="640" y="128" fontSize="12">- namaMenu: String</text>
          <text x="640" y="146" fontSize="12">- harga: Double</text>
          <text x="640" y="164" fontSize="12">- stok: Integer</text>

          <line x1="630" y1="172" x2="830" y2="172" stroke="black" strokeWidth="1" />
          <text x="640" y="192" fontSize="12">+ updateStok(): void</text>
          <text x="640" y="210" fontSize="12">+ updateHarga(): void</text>
        </g>

        {/* Class Pesanan */}
        <g id="pesanan-class">
          <rect x="50" y="590" width="220" height="190" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="50" y="590" width="220" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="160" y="615" textAnchor="middle" fontSize="15" fontWeight="bold">Pesanan</text>

          <line x1="50" y1="630" x2="270" y2="630" stroke="black" strokeWidth="1" />
          <text x="60" y="650" fontSize="12">- idPesanan: String</text>
          <text x="60" y="668" fontSize="12">- tanggal: Date</text>
          <text x="60" y="686" fontSize="12">- totalHarga: Double</text>
          <text x="60" y="704" fontSize="12">- statusPesanan: String</text>

          <line x1="50" y1="712" x2="270" y2="712" stroke="black" strokeWidth="1" />
          <text x="60" y="732" fontSize="12">+ hitungTotal(): Double</text>
          <text x="60" y="750" fontSize="12">+ ubahStatus(): void</text>
        </g>

        {/* Class DetailPesanan */}
        <g id="detailpesanan-class">
          <rect x="380" y="600" width="200" height="170" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="380" y="600" width="200" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="480" y="625" textAnchor="middle" fontSize="15" fontWeight="bold">DetailPesanan</text>

          <line x1="380" y1="640" x2="580" y2="640" stroke="black" strokeWidth="1" />
          <text x="390" y="660" fontSize="12">- idDetail: String</text>
          <text x="390" y="678" fontSize="12">- jumlah: Integer</text>
          <text x="390" y="696" fontSize="12">- subtotal: Double</text>

          <line x1="380" y1="704" x2="580" y2="704" stroke="black" strokeWidth="1" />
          <text x="390" y="724" fontSize="12">+ hitungSubtotal(): Double</text>
        </g>

        {/* Class Pembayaran */}
        <g id="pembayaran-class">
          <rect x="680" y="590" width="230" height="200" fill="#BBDEFB" stroke="black" strokeWidth="2" />
          <rect x="680" y="590" width="230" height="40" fill="#90CAF9" stroke="black" strokeWidth="2" />
          <text x="795" y="615" textAnchor="middle" fontSize="15" fontWeight="bold">Pembayaran</text>

          <line x1="680" y1="630" x2="910" y2="630" stroke="black" strokeWidth="1" />
          <text x="690" y="650" fontSize="12">- idPembayaran: String</text>
          <text x="690" y="668" fontSize="12">- metodePembayaran: String</text>
          <text x="690" y="686" fontSize="12">- statusPembayaran: String</text>
          <text x="690" y="704" fontSize="12">- tanggalBayar: Date</text>

          <line x1="680" y1="712" x2="910" y2="712" stroke="black" strokeWidth="1" />
          <text x="690" y="732" fontSize="12">+ prosesPembayaran(): Boolean</text>
          <text x="690" y="750" fontSize="12">+ verifikasiPembayaran()</text>
          <text x="690" y="768" fontSize="12">   : Boolean</text>
        </g>

        {/* Association: Mahasiswa 1 -- * Pesanan */}
        <line x1="160" y1="500" x2="160" y2="590" stroke="black" strokeWidth="2" />
        <text x="135" y="530" fontSize="12" fontWeight="bold">1</text>
        <text x="135" y="580" fontSize="12" fontWeight="bold">*</text>
        <text x="175" y="550" fontSize="11" fill="#333">memiliki</text>

        {/* Composition: Pesanan 1 --◆ * DetailPesanan */}
        <line x1="270" y1="685" x2="380" y2="685" stroke="black" strokeWidth="2" />
        <polygon points="380,685 368,680 368,690" fill="black" stroke="black" strokeWidth="2" />
        <text x="290" y="680" fontSize="12" fontWeight="bold">1</text>
        <text x="355" y="680" fontSize="12" fontWeight="bold">*</text>

        {/* Association: DetailPesanan * -- 1 Menu */}
        <line x1="480" y1="600" x2="730" y2="230" stroke="black" strokeWidth="2" />
        <text x="490" y="590" fontSize="12" fontWeight="bold">*</text>
        <text x="710" y="240" fontSize="12" fontWeight="bold">1</text>
        <text x="600" y="420" fontSize="11" fill="#333">mengacu</text>

        {/* Association: Pesanan 1 -- 1 Pembayaran */}
        <line x1="270" y1="685" x2="680" y2="690" stroke="black" strokeWidth="2" />
        <text x="290" y="700" fontSize="12" fontWeight="bold">1</text>
        <text x="655" y="705" fontSize="12" fontWeight="bold">1</text>

        {/* Association: Penjual 1 -- * Menu */}
        <line x1="435" y1="300" x2="730" y2="230" stroke="black" strokeWidth="2" />
        <text x="445" y="295" fontSize="12" fontWeight="bold">1</text>
        <text x="710" y="245" fontSize="12" fontWeight="bold">*</text>
        <text x="580" y="265" fontSize="11" fill="#333">mengelola</text>

        {/* Legend */}
        <rect x="1050" y="50" width="220" height="140" fill="#F5F5F5" stroke="#999" strokeWidth="1" />
        <text x="1160" y="75" textAnchor="middle" fontSize="14" fontWeight="bold">Keterangan</text>

        <line x1="1070" y1="95" x2="1120" y2="95" stroke="black" strokeWidth="2" />
        <polygon points="1120,95 1108,90 1108,100" fill="white" stroke="black" strokeWidth="2" />
        <text x="1135" y="100" fontSize="12">Inheritance</text>

        <line x1="1070" y1="120" x2="1120" y2="120" stroke="black" strokeWidth="2" />
        <text x="1135" y="125" fontSize="12">Association</text>

        <line x1="1070" y1="145" x2="1120" y2="145" stroke="black" strokeWidth="2" />
        <polygon points="1120,145 1108,140 1108,150" fill="black" stroke="black" strokeWidth="2" />
        <text x="1135" y="150" fontSize="12">Composition</text>

        <text x="1070" y="175" fontSize="11" fill="#666">1, * = Kardinalitas</text>
      </svg>
    </div>
  );
}
