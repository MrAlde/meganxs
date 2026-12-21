MEGANXS V4.4 PROFESSIONAL
=========================

FITUR UTAMA
- Dashboard 5 KPI: Uang Masuk, Uang Keluar, Selisih, Adjustment, Transaksi.
- Tab Overview, Bank / QRIS, Category, Detail Transaksi, Adjustment.
- Filter global: pencarian, category, arus, tanggal, dan Bank / QRIS.
- Tombol Reset Filter.
- Warning otomatis jika Details tidak berhasil dibaca sebagai Bank / QRIS.
- Detail transaksi dapat diklik untuk melihat Details serta debit/credit asli.
- Pagination detail transaksi.
- Upload Excel langsung: XLSX / XLS.
- Tetap mendukung CSV / TSV / TXT dan paste langsung dari Excel.
- Sheet Excel dengan header Mega akan dideteksi otomatis.
- Export CSV dengan nilai efektif dan nilai asli untuk audit.

ATURAN BANK / QRIS
- BCA -> BCA
- BNI -> BNI
- BRI -> BRI
- MANDIRI / MDR -> MDR
- QRIS diprioritaskan: NXPAY/NXSPAY, OASIS, MINERA, STO.
- Jika Details berisi QRIS sekaligus bank, QRIS yang dipakai.
- Pada baris ADJUST KEMBALI, Bank / QRIS di Details dapat menunjukkan jalur sumber, bukan selalu transaksi fee yang dikoreksi.

ATURAN ADJUST KEMBALI
- ADJUST KEMBALI di Debit: Debit tidak dihitung sebagai Uang Keluar dan nominal mengurangi Uang Masuk.
- ADJUST KEMBALI di Credit: Credit tidak dihitung sebagai Uang Masuk dan nominal mengurangi Uang Keluar.
- Semua adjustment tetap ditampilkan di tab Adjustment agar dapat diaudit.
- Pencocokan prioritas: nama Category yang jelas di Details pada Bank / QRIS yang sama; lalu nominal persis pada Bank / QRIS yang sama; lalu nominal persis yang unik lintas Bank / QRIS.
- Pencocokan lintas Bank / QRIS hanya dilakukan jika nominal persis menunjuk ke satu Category unik. Jika nominal yang sama ditemukan pada beberapa Category, adjustment tidak dialokasikan.
- Jika tidak ada nominal persis lintas Bank / QRIS, fallback satu-satunya Category hanya berlaku pada Bank / QRIS yang sama.
- Tab Adjustment, detail transaksi, dan export menampilkan Bank / QRIS tujuan alokasi secara terpisah dari Bank / QRIS yang terbaca dari Details.

FORMAT INPUT
Date Time | Details | Debit | Credit | Category

UPLOAD EXCEL
- Pilih file .xlsx atau .xls langsung dari tombol Pilih File.
- MegaNXS mencari sheet yang memiliki header Date Time, Details, Debit, Credit, Category.
- Header dapat berada dalam 30 baris pertama sheet.


AKSES PIN SEDERHANA
- Pertama kali membuka aplikasi setelah fitur PIN dipasang, pengguna diminta membuat PIN 6 digit dan mengulanginya.
- Pada pembukaan aplikasi berikutnya, PIN wajib dimasukkan sebelum dashboard dapat digunakan.
- PIN disimpan sebagai hash PBKDF2-SHA256 di penyimpanan browser perangkat tersebut, bukan sebagai teks biasa.
- Fitur ini adalah pengunci sederhana di sisi browser, bukan autentikasi server; jangan gunakan sebagai perlindungan untuk data yang sangat rahasia.
- Jika data situs/browser dihapus, pengaturan PIN lokal juga dapat terhapus dan perlu dibuat ulang.
