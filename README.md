# Tukir Web (Next.js 14)

Aplikasi frontend dashboard untuk **Tukir — Smart Bus Parking Assistant**. Menyediakan antarmuka monitoring status perangkat, manajemen pengguna, dan riwayat log aktivitas bus secara *real-time*.

---

## Technical Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS, shadcn/ui components
- **State Management:** Zustand (dengan `persist` middleware untuk autentikasi)
- **Ikon:** Lucide React

---

## Setup & Instalasi

```bash
# 1. Install dependensi
npm install

# 2. Konfigurasi .env (opsional, default mengarah ke http://localhost:8000/api)
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api" > .env.local

# 3. Jalankan development server
npm run dev

# 4. Build produksi lokal
npm run build
npm start
```

---

## Optimasi Performa & Aksesibilitas (Desember 2026)

Frontend telah disesuaikan untuk merespons kecepatan API backend yang baru serta memperbaiki aspek aksesibilitas dan kompresi jaringan.

### Perubahan Spesifik per File

| Perubahan | File Terlibat | Penjelasan / Dampak |
| :--- | :--- | :--- |
| **Kompresi & Format Gambar Modern** | `next.config.cjs` | Mengaktifkan `compress: true` untuk kompresi gzip/brotli, mendaftarkan format gambar `avif`/`webp`, serta menambahkan header keamanan COOP/COEP. |
| **Resource Hints & Landmarks** | `app/layout.tsx` | Menambahkan `<link rel="preconnect">` dan `<link rel="dns-prefetch">` ke endpoint backend Wasmer untuk mempercepat handshake TLS/DNS, serta menyematkan landmark utama `<main aria-label="...">` untuk memperbaiki isu aksesibilitas Lighthouse (`landmark-one-main`). |
| **Aksesibilitas Dashboard Logs** | `app/dashboard/logs/page.tsx` | Menambahkan `aria-label` pada elemen input pencarian, tanggal, dan filter dropdown; menyematkan atribut `scope="col"` pada header tabel; serta memperbarui kontras warna badge aksi dan kode perangkat agar memenuhi standar WCAG (rasio kontras > 4.5:1). |

### Hasil Audit Lighthouse (Build Produksi Lokal)

| Kategori | Baseline (Produksi Lama) | Optimized (Lokal) | Peningkatan / Catatan |
| :--- | ---: | ---: | :--- |
| **Accessibility** | 98 | **100** | Isu `landmark-one-main` dan kontras teks berhasil diselesaikan. |
| **Best Practices** | 96 | **96** | Standar best practices terjaga. |
| **SEO** | 100 | **100** | Meta & struktur HTML optimal. |

---

## Deployment Vercel

Repository ini terhubung secara otomatis dengan Vercel melalui branch `main`. Setiap `git push origin main` akan memicu *auto-deployment* produksi.
