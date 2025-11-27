import React, { useEffect, useMemo, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function Detail({ product, onBack }) {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const akgInfo = useMemo(() => {
    if (!product || !product.summary || typeof product.summary.sugar !== 'number') {
      return { percent: 0, description: 'Rincian kalori belum tersedia.' };
    }
    const sugar = product.summary.sugar;
    const rekomendasi = 50; // gram per hari (Kemenkes & WHO 10%)
    const percent = Math.round((sugar / rekomendasi) * 100);

    const carbs = product.summary.carbs ?? 0;
    const fat = product.summary.fat ?? 0;
    const protein = product.summary.protein ?? 0;

    const carbCal = carbs * 4;
    const fatCal = fat * 9;
    const proteinCal = protein * 4;
    const totalCal = carbCal + fatCal + proteinCal;

    const description = `Perkiraan kontribusi kalori: ${Math.round(
      carbCal
    )} Kal dari karbohidrat, ${Math.round(fatCal)} Kal dari lemak, dan ${Math.round(
      proteinCal
    )} Kal dari protein (total kira-kira ${Math.round(totalCal)} Kal).`;

    return { percent, description };
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const canvas = chartRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
      chartInstanceRef.current = null;
    }

    const data = {
      labels: ['Karbohidrat', 'Lemak', 'Protein'],
      datasets: [
        {
          data: [
            product.summary?.carbs ?? 0,
            product.summary?.fat ?? 0,
            product.summary?.protein ?? 0,
          ],
          backgroundColor: ['#2dd4bf', '#fb7185', '#fbbf24'],
        },
      ],
    };

    const options = {
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
        },
      },
    };

    chartInstanceRef.current = new Chart(ctx, {
      type: 'doughnut',
      data,
      options,
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [product]);

  if (!product) {
    return (
      <section id="detail" aria-label="Detail produk">
        <div className="content-wrapper">
          <div className="main-content card">
            <button className="link-back" type="button" onClick={onBack}>
              ← Kembali
            </button>
            <p>Belum ada produk yang dipilih.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="detail" aria-label="Detail produk">
      <div className="content-wrapper">
        <div className="main-content">
          <button className="link-back" type="button" onClick={onBack}>
            ← Kembali
          </button>
          <h2 id="nama-makanan">{product.name}</h2>

          <div className="detail-photo-container">
            {product.photo ? (
              <img
                id="foto-makanan"
                src={product.photo}
                alt={product.name}
                className="detail-photo"
              />
            ) : (
              <p id="foto-makanan-na" className="image-not-available">
                Gambar produk belum tersedia
              </p>
            )}
          </div>

          <div className="product-meta-info card">
            <p>
              <strong>Diproduksi oleh:</strong>{' '}
              <span id="info-manufaktur">{product.manufacturer || '-'}</span>
            </p>
            <p>
              <strong>Barcode:</strong>{' '}
              <span id="info-barcode">{product.barcode || '-'}</span>
            </p>
          </div>

          <div className="card">
            <h3>Informasi Produk</h3>
            <p className="serving-size">
              Ukuran Porsi: <span id="ukuran-porsi">{product.servingSize}</span>
            </p>
            <p className="serving-size">
              Ukuran Kemasan: <span id="info-ukuran">{product.packageSize}</span>
            </p>
            <table className="nutrition-table">
              <thead>
                <tr>
                  <th>Kandungan</th>
                  <th>Jumlah</th>
                </tr>
              </thead>
              <tbody id="tabel-gizi">
                {product.nutrition?.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.label}</td>
                    <td>{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="sidebar">
          <div className="card">
            <h3>Ringkasan :</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <div className="value" id="info-kalori">
                  {product.summary?.calories ?? 0}
                </div>
                <div className="label">Kal</div>
              </div>
              <div className="summary-item">
                <div className="value" id="info-lemak">
                  {product.summary?.fat ?? 0}g
                </div>
                <div className="label">Lemak</div>
              </div>
              <div className="summary-item">
                <div className="value" id="info-karbo">
                  {product.summary?.carbs ?? 0}g
                </div>
                <div className="label">Karb</div>
              </div>
              <div className="summary-item">
                <div className="value" id="info-protein">
                  {product.summary?.protein ?? 0}g
                </div>
                <div className="label">Prot</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 id="persen-akg">{akgInfo.percent}% dari AKG*</h3>
            <div className="chart-container">
              <canvas id="macro-chart" ref={chartRef}></canvas>
            </div>
            <div id="rincian-makro" className="macro-detail">
              {akgInfo.description}
            </div>
          </div>

          <div className="card">
            <h3>Gambar Barcode</h3>
            <div className="detail-photo-container">
              {product.barcodeImage ? (
                <img
                  id="info-barcode-img"
                  alt={`Barcode ${product.name}`}
                  className="detail-photo"
                  src={product.barcodeImage}
                />
              ) : (
                <p className="image-not-available">
                  Gambar barcode belum tersedia
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
