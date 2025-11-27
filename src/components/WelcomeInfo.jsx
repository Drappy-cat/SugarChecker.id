import React from 'react';

export default function WelcomeInfo({ onContinue }) {
  return (
    <section id="welcome-info" aria-label="Informasi Kadar Gula Bebas">
      <div className="card welcome-card">
        <h2 className="welcome-title">Sugar Level Checker</h2>
        <h3 className="welcome-subtitle">Penghitung Kadar Gula Bebas</h3>

        <p id="welcome-text" className="welcome-greeting">
          Selamat datang di <strong>Sugar Checker</strong>
        </p>

        <p>
          <strong>Sugar Level Checker</strong> merupakan aplikasi penghitung kadar gula bebas pada makanan
          kemasan (snack dan minuman) yang beredar di Indonesia.
        </p>
        <p>
          Aplikasi ini dilengkapi dengan penghitungan konversi kalori total pada satu kemasan. Penggunaan aplikasi
          dilakukan dengan melakukan scan pada produk kemasan. Hasil dilengkapi gambar visual yang menarik dan
          informatif untuk pengguna.
        </p>

        <hr className="divider" />

        <h4 className="info-title-large">Apa itu Gula Bebas?</h4>
        <p>
          <strong>Gula bebas (Free sugars)</strong> adalah semua gula yang ditambahkan ke makanan/minuman oleh
          produsen, juru masak atau konsumen, serta gula alami pada madu, tebu, sirup, jus buah, konsentrat jus buah,
          dan gula refinasi. Termasuk di dalamnya glukosa, sukrosa, fruktosa, dekstrosa, maltose, laktosa, dan
          maltodekstrin.
        </p>

        <h4 className="info-title-large">Rekomendasi WHO (World Health Organization)</h4>
        <p>WHO merekomendasikan agar konsumsi gula bebas (free sugars) dibatasi pada:</p>
        <ul>
          <li>Kurang dari <strong>10%</strong> dari total energi harian untuk dewasa dan anak-anak.</li>
          <li>Kurang dari <strong>5%</strong> dari total energi harian untuk manfaat kesehatan tambahan.</li>
        </ul>

        <p>Jika dikonversi ke berat gula untuk rata-rata kebutuhan energi orang dewasa 2.000 kkal, maka:</p>
        <ul className="sugar-list">
          <li>
            ➡️ <strong>10%</strong> = 50 gram gula bebas/hari untuk dewasa dan anak di atas 11 tahun
            (sekitar 12 sendok teh atau 4 sendok makan)
            <div className="sugar-visual">
              <img
                src="/img/sugar_visual/sendok-gula-4.png"
                alt="Ilustrasi 4 sendok makan gula"
                className="sugar-spoon-img"
              />
            </div>
          </li>
          <li>
            ➡️ <strong>5%</strong> = 25 gram gula bebas/hari (sekitar 6 sendok teh atau 2 sendok makan)
            <div className="sugar-visual">
              <img
                src="/img/sugar_visual/sendok-gula-2.png"
                alt="Ilustrasi 2 sendok makan gula"
                className="sugar-spoon-img"
              />
            </div>
          </li>
        </ul>

        <h4 className="info-title-large">Anjuran Kementerian Kesehatan RI (Kemenkes)</h4>
        <p>
          <strong>Kementerian Kesehatan RI (Kemenkes)</strong> spesifik merekomendasikan:
        </p>
        <p>Maksimum 50 gram gula/hari atau setara 4 sendok makan untuk dewasa dan anak di atas 11 tahun.</p>
        <p>
          Untuk anak, secara prinsip konsumsi gula sebaiknya lebih rendah dari dewasa, mengikuti proporsi kebutuhan
          energi mereka.
        </p>

        <div className="welcome-actions">
          <button
            id="go-to-main"
            className="btn-primary"
            type="button"
            onClick={onContinue}
          >
            Lanjutkan ke Aplikasi Utama
          </button>
        </div>
      </div>
    </section>
  );
}
