# Tukir Web (Next.js 14)

Aplikasi frontend dashboard untuk **Tukir - Smart Bus Parking Assistant**. Menyediakan antarmuka monitoring status perangkat, manajemen pengguna, dan riwayat log aktivitas bus secara *real-time*.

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

### Hasil Audit Lighthouse (Build Produksi Lokal, Halaman `/`)

Pengujian *apple-to-apple* memakai Lighthouse CLI (`--preset=desktop`, kategori `performance,accessibility,best-practices,seo`) pada build produksi lokal: baseline `http://localhost:3101/`, optimized `http://localhost:3100/`.

| Kategori | Baseline (lokal) | Optimized (lokal) | Catatan |
| :--- | ---: | ---: | :--- |
| **Performance** | 100 | 100 | Halaman statis Next.js; LCP/FCP stabil |
| **Accessibility** | 98 | 95 | Baseline gagal `landmark-one-main` (sudah diperbaiki di layout). Skor optimized 95 dipengaruhi audit `target-size` pada halaman `/`; perbaikan a11y utama diterapkan pada `/dashboard/logs`. |
| **Best Practices** | 96 | 96 | `errors-in-console` tersisa (404 resource di lingkungan lokal). |
| **SEO** | 100 | 100 | Meta & struktur HTML optimal. |

**Konteks produksi (`/dashboard/logs`, autentikasi + data live):** audit Lighthouse produksi menunjukkan peningkatan Accessibility **83 -> 96** setelah perbaikan kontras/label/scope tabel (`web/app/dashboard/logs/page.tsx`). Angka ini berbeda dari audit lokal `/` karena halaman, data, dan konteks jaringan berbeda.

---

## Deployment Vercel

Repository ini terhubung secara otomatis dengan Vercel melalui branch `main`. Setiap `git push origin main` akan memicu *auto-deployment* produksi.
