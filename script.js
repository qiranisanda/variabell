jl// Mengaktifkan ikon Lucide
lucide.createIcons();

// =======================================================
// 1. INPUT DATA TRANSAKSI (Menggunakan prompt)
// =======================================================
let inputNama = prompt("Masukkan Nama Pelanggan:", "  Budi Santoso  ");
let inputKelas = prompt("Masukkan Kelas Pelanggan:", "XI TKJ 1");
let nomorUrut = prompt("Masukkan Nomor Urut Transaksi:", "001");
let inputJenisVoucher = prompt("Masukkan Jenis Voucher (1 Jam / 3 Jam / 1 Hari / 7 Hari / 30 Hari):", "1 Hari");

// Konversi input angka dari string ke number menggunakan Number()
let hargaVoucher = Number(prompt("Masukkan Harga Voucher (angka saja, contoh: 10000):", "10000"));
let jumlahBeli = Number(prompt("Masukkan Jumlah Voucher yang Dibeli:", "3"));
let uangBayar = Number(prompt("Masukkan Uang Pembayaran (angka saja, contoh: 50000):", "50000"));

// =======================================================
// 2. MANIPULASI STRING & PEMBENTUKAN KODE TRANSAKSI
// =======================================================
// Membersihkan spasi di awal dan akhir nama menggunakan trim()
let namaBersih = inputNama.trim();

// Mengubah nama pelanggan menjadi huruf kapital menggunakan toUpperCase()
let namaKapital = namaBersih.toUpperCase();

// Menghitung jumlah karakter nama setelah dibersihkan menggunakan length
let panjangNama = namaBersih.length;

// Mengubah jenis voucher menjadi huruf kecil menggunakan toLowerCase()
let jenisVoucherKecil = inputJenisVoucher.trim().toLowerCase();

// Membersihkan dan mengkapitalkan kelas
let kelasKapital = inputKelas.trim().toUpperCase();

// Penggabungan string untuk membuat kode transaksi standar (SV-001)
let kodeTransaksi = "SV-" + nomorUrut.trim();

// Misi Tambahan (Level 2): Kode transaksi gabungan inisial nama + kelas
let inisialNama = namaKapital.slice(0, 3);
let kelasTanpaSpasi = kelasKapital.replaceAll(" ", "");
let kodeTransaksiLengkap = kodeTransaksi + "-" + inisialNama + "-" + kelasTanpaSpasi;

// =======================================================
// 3. OPERASI ARITMATIKA & PERHITUNGAN TRANSAKSI
// =======================================================
const PERSEN_DISKON = 5 / 100; // 5%
const BIAYA_ADMIN = 1000;      // Rp1.000

// Rumus wajib sesuai ketentuan proyek
let subtotal = hargaVoucher * jumlahBeli;
let diskon = PERSEN_DISKON * subtotal;
let totalPembayaran = subtotal - diskon + BIAYA_ADMIN;
let uangKembalian = uangBayar - totalPembayaran;

// Misi Tambahan (Level 2): Menghitung rata-rata harga 5 paket voucher
let hargaPaket1 = 2000;
let hargaPaket2 = 5000;
let hargaPaket3 = 10000;
let hargaPaket4 = 25000;
let hargaPaket5 = 75000;
let rataRataHarga = (hargaPaket1 + hargaPaket2 + hargaPaket3 + hargaPaket4 + hargaPaket5) / 5;

// =======================================================
// 4. MENAMPILKAN HASIL KE ELEMEN HTML (DOM)
// =======================================================
document.getElementById("kode-transaksi-header").textContent = "KODE: " + kodeTransaksiLengkap;
document.getElementById("out-nama").textContent = namaKapital;
document.getElementById("out-panjang-nama").textContent = panjangNama + " karakter";
document.getElementById("out-kelas").textContent = kelasKapital;
document.getElementById("out-kode").textContent = kodeTransaksi + " (" + kodeTransaksiLengkap + ")";

document.getElementById("out-jenis").textContent = jenisVoucherKecil;
document.getElementById("out-harga").textContent = "Rp" + hargaVoucher.toLocaleString("id-ID");
document.getElementById("out-jumlah").textContent = jumlahBeli + " pcs";

document.getElementById("out-subtotal").textContent = "Rp" + subtotal.toLocaleString("id-ID");
document.getElementById("out-diskon").textContent = "- Rp" + diskon.toLocaleString("id-ID");
document.getElementById("out-admin").textContent = "Rp" + BIAYA_ADMIN.toLocaleString("id-ID");
document.getElementById("out-total").textContent = "Rp" + totalPembayaran.toLocaleString("id-ID");
document.getElementById("out-bayar").textContent = "Rp" + uangBayar.toLocaleString("id-ID");
document.getElementById("out-kembalian").textContent = "Rp" + uangKembalian.toLocaleString("id-ID");

document.getElementById("rata-rata-harga").textContent = "Rp" + rataRataHarga.toLocaleString("id-ID");

// Ringkasan transaksi menggunakan Template Literal
let ringkasanTransaksi = `Pelanggan atas nama ${namaKapital} (${kelasKapital}) membeli ${jumlahBeli} unit voucher (${jenisVoucherKecil}) dengan kode ${kodeTransaksiLengkap}. Total bayar Rp${totalPembayaran.toLocaleString("id-ID")} dan kembalian Rp${uangKembalian.toLocaleString("id-ID")}.`;
document.getElementById("out-ringkasan").textContent = ringkasanTransaksi;

// =======================================================
// 5. LAPORAN LENGKAP & PEMERIKSAAN TYPEOF DI CONSOLE
// =======================================================
console.log("==========================================");
console.log("   LAPORAN TRANSAKSI SMART VOUCHER TKJ    ");
console.log("==========================================");
console.log("Nama Pelanggan   :", namaKapital);
console.log("Jumlah Karakter  :", panjangNama);
console.log("Kelas            :", kelasKapital);
console.log("Kode Transaksi   :", kodeTransaksi);
console.log("Kode Level 2     :", kodeTransaksiLengkap);
console.log("Jenis Voucher    :", jenisVoucherKecil);
console.log("Harga Voucher    :", hargaVoucher);
console.log("Jumlah Beli      :", jumlahBeli);
console.log("------------------------------------------");
console.log("Subtotal         : Rp" + subtotal);
console.log("Diskon (5%)      : Rp" + diskon);
console.log("Biaya Admin      : Rp" + BIAYA_ADMIN);
console.log("Total Pembayaran : Rp" + totalPembayaran);
console.log("Uang Pembayaran  : Rp" + uangBayar);
console.log("Uang Kembalian   : Rp" + uangKembalian);
console.log("Rata-rata Paket  : Rp" + rataRataHarga);
console.log("------------------------------------------");
console.log("PENGECEKAN TIPE DATA (typeof):");
console.log("Tipe data namaKapital  :", typeof namaKapital);
console.log("Tipe data hargaVoucher :", typeof hargaVoucher);
console.log("Tipe data jumlahBeli   :", typeof jumlahBeli);
console.log("Tipe data totalBayar   :", typeof totalPembayaran);
console.log("==========================================");

