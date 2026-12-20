# ParkirKu — Sistem E-Ticketing & Payment Parkir Digital

Aplikasi web **mobile-first** untuk simulasi check-in parkir, perhitungan tarif real-time, pembayaran cashless, dan QR Code keluar gerbang dengan batas waktu 15 menit.

## Fitur Utama
- **Check-in & Simulasi Scan**: Pilih kendaraan tersimpan atau input plat baru (otomatis dinormalisasi, mis. `b1234xyz` → `B 1234 XYZ`) dan pilih gedung parkir.
- **Timer & Tarif Otomatis**: Durasi parkir berjalan real-time dengan aturan jam pertama, jam berikutnya, dan batas maksimal per jenis kendaraan.
- **Metode Pembayaran**: QRIS, e-Wallet, dan Saldo Parkir (dengan top-up simulasi & pengecekan saldo).
- **Exit Pass QR (15 Menit)**: QR Code dinamis dengan countdown keluar gerbang, otomatis `Expired` jika habis, serta tombol simulasi habis waktu untuk mode demo.
- **Riwayat Parkir**: Filter `Semua`, `Paid`, dan `Expired` dengan persistensi `localStorage`.

## Tech Stack
- **Framework**: Next.js (App Router, Turbopack) + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand (`persist`)
- **UI & QR**: `lucide-react`, `qrcode.react`

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
