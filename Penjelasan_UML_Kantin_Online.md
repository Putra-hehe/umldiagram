# Penjelasan UML Sistem Pemesanan Makanan Kantin Online

## Deskripsi Studi Kasus
Sistem Pemesanan Makanan Kantin Online adalah sistem yang membantu mahasiswa memesan makanan dari kantin kampus. Mahasiswa dapat melihat daftar menu, memilih makanan, membuat pesanan, melakukan pembayaran, dan melihat status pesanan. Penjual kantin dapat mengelola menu, menerima pesanan, menyiapkan makanan, dan mengubah status pesanan. Admin bertugas mengelola data pengguna dan data kantin.

## Tujuan Sistem
Tujuan sistem ini adalah mengurangi antrean di kantin, mempercepat proses pemesanan, memudahkan mahasiswa memantau status pesanan, dan membantu penjual mengatur pesanan yang masuk.

## Batasan Sistem
Sistem ini hanya membahas proses pemesanan makanan, pengelolaan menu, pembayaran, dan perubahan status pesanan. Sistem tidak membahas layanan pengantaran karena makanan diambil langsung oleh mahasiswa di kantin.

## 1. Use Case Diagram
Use Case Diagram menggambarkan hubungan antara aktor dengan fitur sistem. Aktor dalam sistem ini adalah Mahasiswa, Penjual Kantin, Admin, dan Sistem Pembayaran. Mahasiswa menjadi aktor utama karena proses pemesanan dimulai dari mahasiswa. Penjual Kantin mengelola menu dan memproses pesanan. Admin mengelola data pengguna dan data kantin. Sistem Pembayaran menangani proses pembayaran.

Relasi include digunakan saat suatu use case wajib menjalankan use case lain. Contohnya, Membuat Pesanan membutuhkan Memilih Makanan. Relasi extend digunakan untuk fitur tambahan yang muncul setelah kondisi tertentu, contohnya Melihat Status Pesanan setelah pesanan dibuat.

## 2. Activity Diagram
Activity Diagram menjelaskan alur proses pemesanan makanan dari awal sampai akhir. Proses dimulai ketika mahasiswa login, melihat menu, memilih makanan, menentukan jumlah pesanan, lalu membuat pesanan. Setelah itu sistem menghitung total harga dan mahasiswa melakukan pembayaran.

Pada bagian pembayaran terdapat keputusan. Jika pembayaran gagal, sistem menampilkan pesan gagal dan mahasiswa mengulangi pembayaran. Jika pembayaran berhasil, pesanan masuk ke penjual. Penjual menyiapkan makanan, sistem mengubah status menjadi Siap Diambil, lalu mahasiswa mengambil pesanan.

## 3. State Diagram
State Diagram menjelaskan perubahan status objek Pesanan. Pesanan dimulai dari state Pesanan Dibuat, lalu masuk ke Menunggu Pembayaran. Jika pembayaran gagal, pesanan berpindah ke Pembayaran Gagal dan kembali lagi ke Menunggu Pembayaran. Jika pembayaran berhasil, pesanan masuk ke Pembayaran Berhasil, kemudian Diproses Penjual, Siap Diambil, dan terakhir Selesai.

Diagram ini penting karena status pesanan menjadi informasi utama yang dilihat mahasiswa dan penjual.

## 4. Class Diagram
Class Diagram menggambarkan struktur objek dalam sistem. Class User menjadi class induk untuk Mahasiswa dan Penjual karena keduanya memiliki data login. Class Mahasiswa berisi data mahasiswa dan method untuk melihat menu, membuat pesanan, dan membayar pesanan. Class Penjual berisi data penjual serta method untuk mengelola menu dan status pesanan.

Class Menu menyimpan data makanan seperti nama menu, harga, dan stok. Class Pesanan menyimpan informasi transaksi utama. Class DetailPesanan digunakan agar satu pesanan dapat memiliki banyak item makanan. Class Pembayaran menyimpan informasi pembayaran seperti metode, status, dan tanggal bayar.

Relasi penting dalam class diagram adalah satu Mahasiswa dapat memiliki banyak Pesanan, satu Pesanan memiliki banyak DetailPesanan, DetailPesanan mengacu pada Menu, satu Pesanan memiliki satu Pembayaran, dan satu Penjual dapat mengelola banyak Menu.

## 5. Sequence Diagram
Sequence Diagram menunjukkan urutan komunikasi antar objek. Proses dimulai saat Mahasiswa login ke Sistem. Setelah login berhasil, mahasiswa melihat menu. Sistem mengambil data dari objek Menu dan menampilkannya kepada mahasiswa. Mahasiswa memilih makanan dan membuat pesanan. Sistem menyimpan pesanan ke objek Pesanan, lalu memproses pembayaran melalui objek Pembayaran.

Jika pembayaran berhasil, Sistem mengirim pesanan kepada Penjual. Penjual memproses pesanan dan mengubah status pesanan. Terakhir, Sistem menampilkan status pesanan kepada Mahasiswa.

## Kesimpulan
Dengan pendekatan berorientasi objek, sistem ini dapat dipahami melalui pembagian aktor, proses, status, class, dan komunikasi antar objek. Setiap diagram saling berhubungan: Use Case menjelaskan fitur, Activity menjelaskan alur kerja, State menjelaskan perubahan status pesanan, Class menjelaskan struktur data, dan Sequence menjelaskan urutan interaksi antar objek.
