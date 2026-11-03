# Riset identitas KOPTUM dari Instagram

Diperiksa: 3 November 2026 menggunakan Playwright Chromium, tanpa login.
Sumber utama: https://www.instagram.com/tuamuda.kopi/

## Informasi terverifikasi di tampilan publik

- Nama tampilan: KOPTUM; logotipe: KopTum; akun: @tuamuda.kopi.
- Tagline bio: "Kopi Lintas Generasi: Rasa Klasik, Harga Asik."
- Jam pada bio: buka setiap hari, 07.20-12.40 WIB. Ini jam yang tercantum di bio; belum ada verifikasi jadwal tiap titik.
- Cakupan pada bio: 8 titik ngopi di Bukittinggi-Pasaman. Ini jumlah titik menurut akun, bukan bukti delapan gerai permanen.
- Pesan poster utama: "Satu Kopi Untuk Semua Generasi".
- Label varian yang terbaca pada gambar produk: Matcha, Cokelat, Strong, Soft. Label ini belum membuktikan daftar menu lengkap atau komposisinya.
- Highlights yang terlihat: Testi Testi, GENERASI 1 sampai GENERASI 6, Express, Mr & Mrs Pac, Tum Tum. Isinya belum diverifikasi.

## Palet acuan

Warna diambil dari piksel screenshot gambar logo dan tiga unggahan utama. Ini hasil sampling gambar JPEG, bukan kode resmi brand; tekstur, kompresi, dan foto menghasilkan variasi warna.

| Peran | HEX acuan | Bukti / pemakaian yang disarankan |
| --- | --- | --- |
| Cokelat mustard | #8E5D00 | Bidang gelombang dan tulisan poster; warna utama, heading, tombol |
| Krem kertas | #E6D9C7 | Warna dominan latar poster; latar halaman |
| Krem muda | #F1EEE7 | Latar logo profil; kartu atau bagian selingan |

Hitam/cokelat sangat gelap dapat dipakai sebagai warna teks pendukung, tetapi token tepatnya perlu dipilih saat implementasi dan diperiksa kontrasnya. Hijau matcha berasal dari produk, bukan bukti warna utama brand.

## Ciri visual yang teramati

- Latar terang dan hangat dengan tekstur kertas serta noda kopi lembut.
- Huruf logo/headline membulat, tebal, organik, dan santai. Nama font resmi tidak diketahui.
- Ilustrasi garis tipis: orang lintas generasi, biji/tanaman kopi, tangan, dan cup.
- Gelombang mustard, panah melengkung, serta foto minuman sebagai aksen.
- Gaya komunikasi akrab dan inklusif; penekanan pada lintas generasi dan harga terjangkau.

## Sumber unggahan visual

1. https://www.instagram.com/tuamuda.kopi/p/Ddd3B85zmWd/ - poster lintas generasi.
2. https://www.instagram.com/tuamuda.kopi/p/Ddd2_XyTMqq/ - logo dan Matcha.
3. https://www.instagram.com/tuamuda.kopi/p/Ddd29bRTWfi/ - cup dengan label Cokelat, Strong, Soft.

Bukti lokal: ../.playwright-mcp/tuamuda-instagram-observations.json dan ../.playwright-mcp/tuamuda-post-observations.json. Referensi screenshot gambar: ../.playwright-mcp/tuamuda-brand-0.png sampai tuamuda-brand-3.png. Screenshot profil dapat menampilkan dialog ajakan login Instagram.

## Informasi yang belum berhasil diverifikasi

- Alamat dan tautan peta masing-masing titik; bio mengarahkan pencarian titik terdekat tetapi tautan tujuan tidak muncul pada tampilan publik yang terbaca.
- Harga, ukuran minuman, bahan, daftar menu lengkap, dan ketersediaan per titik.
- WhatsApp, nomor telepon, email resmi, kanal pemesanan, akun TikTok/X resmi.
- Tahun berdiri, statistik penjualan, tingkat kepuasan, dan testimoni yang boleh dipublikasikan.
- Isi highlights; akses publik dibatasi ajakan login. Nama highlight tidak boleh ditafsirkan sebagai alamat outlet.

## Implikasi untuk web yang ada

- Palet saat ini di app/globals.css (#1c1800, #0e0c00, #c8a96e) memiliki arah gelap/emas; referensi Instagram mendukung arah krem/mustard yang lebih terang.
- app/components/SequenceScroll.tsx, CtaSection.tsx, dan Footer.tsx menyebut Jakarta. Rujukan wilayah yang terverifikasi dari bio adalah Bukittinggi-Pasaman.
- Tahun 2022, angka statistik pada StatsSection.tsx, serta nama/kutipan pada TestimonialsSection.tsx belum mendapat dukungan dari riset ini.
- Email hello@koptum.id dan nomor +62 812 3456 7890 pada Footer.tsx belum terverifikasi; jangan dianggap kontak resmi.
- Struktur konten yang didukung sumber: identitas dan tagline, pengenalan lintas generasi, sorotan produk, jam operasional, cakupan titik, dan tautan Instagram resmi.

Catatan ini merupakan hasil riset. Komponen dan tampilan web belum diubah.
