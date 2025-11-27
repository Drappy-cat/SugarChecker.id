# Sugar Checker - React (Vite)

Ini adalah versi React dari layout **Sugar Checker** yang kamu kirim sebelumnya.

## Cara pakai

1. Ekstrak folder proyek ini (atau unzip jika kamu dapat file ZIP).
2. Buka folder `sugar-checker-react` di VS Code.
3. Jalankan perintah berikut di terminal (di dalam folder proyek):

   ```bash
   npm install
   npm run dev
   ```

4. Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

## Catatan

- Data produk masih **dummy** ada di file `src/App.jsx` pada konstanta `DUMMY_PRODUCTS`. Kamu bisa menambah / mengubah produk di sana, atau menyambungkan ke API milikmu sendiri.
- Fitur **chart** menggunakan `chart.js` dan sudah otomatis menampilkan komposisi makro (karbohidrat, lemak, protein) dari data produk.
- Fitur **scan barcode** menggunakan `html5-qrcode` (kamera). Pastikan kamu menjalankan di:
  - `http://localhost` (mode dev) atau
  - Domain dengan **HTTPS** kalau sudah di-deploy.

Kalau kamu sudah punya file gambar logo & ilustrasi sendok gula, taruh di:

- `public/img/logo/sugar-checker-logo.png`
- `public/img/sugar_visual/sendok-gula-4.png`
- `public/img/sugar_visual/sendok-gula-2.png`

Sekarang kamu bisa langsung modifikasi tampilan atau logikanya di React 😄
