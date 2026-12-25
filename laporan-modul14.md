# Laporan Praktikum PPWEB Modul 14: Deployment

- Nama: Danu Warisman
- NIM: 103122400041
- Kelas: S1SE-08-02
- Repositori: https://github.com/danuwarisman/ppwebs

## Link aplikasi

- Aplikasi: https://inventaris-fe-nonsens1.vercel.app
- API: https://inventaris-be-nonsens1.vercel.app

## Akun untuk mencoba

- Email: demo.inventaris@ppwebs.test
- Password: Inventaris14!

Akun demo ini dibuat khusus untuk laporan. Data contohnya 2 kategori dan 4 produk, silakan login dan coba tambah atau ubah produk.

## Platform yang dipakai

- Frontend: React dengan Vite, di-deploy ke Vercel (proyek inventaris-fe).
- Backend: NestJS dengan Prisma, di-deploy ke Vercel sebagai serverless function (proyek inventaris-be).
- Database: PostgreSQL di Neon.

Frontend dan backend saya pisahkan karena backend berjalan sebagai serverless function dan frontend sebagai static site. Keduanya tetap di Vercel dan dihubungkan lewat URL API pada variabel VITE_API_URL; CORS backend dibatasi ke domain frontend.

## Environment variables

Backend: DATABASE_URL, JWT_SECRET, CORS_ORIGIN.
Frontend: VITE_API_URL.

Nilai rahasia tidak ditulis di sini dan tidak disimpan di repositori.

## Cara deploy

1. Kode di-push ke GitHub di branch main.
2. Vercel mendeteksi push dan menjalankan build otomatis untuk deployment production.
3. Setiap proyek memakai root directory sendiri: inventaris-be dan inventaris-fe.
4. Database diatur di Neon, lalu struktur tabel dipasang dengan prisma migrate deploy.
5. Push ke main merilis versi baru; pull request membuat deployment preview.

## Verifikasi

- Halaman aplikasi merespons HTTP 200.
- Endpoint API yang butuh login menolak tanpa token dengan HTTP 401, jadi API dan autentikasi aktif.
- Aplikasi memakai data contoh: 2 kategori dan 4 produk.
- Build backend lokal dan 51 unit test lolos.