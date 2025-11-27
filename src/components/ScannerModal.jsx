import React, { useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

export default function ScannerModal({ open, onClose, onDetected }) {
  const scannerRef = useRef(null);
  const regionId = 'qr-reader';

  useEffect(() => {
    if (!open) return;

    const html5QrCode = new Html5Qrcode(regionId);
    scannerRef.current = html5QrCode;

    const startScanner = async () => {
      try {
        const devices = await Html5Qrcode.getCameras();
        if (!devices || devices.length === 0) {
          console.warn('Tidak ada kamera yang terdeteksi');
          return;
        }

        const cameraId = devices[0].id;

        await html5QrCode.start(
          cameraId,
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            onDetected(decodedText);
          },
          () => {
            // ignore scan failure per frame
          }
        );
      } catch (error) {
        console.error('Gagal memulai scanner', error);
      }
    };

    startScanner();

    return () => {
      if (scannerRef.current) {
        scannerRef.current
          .stop()
          .then(() => {
            scannerRef.current && scannerRef.current.clear();
          })
          .catch((err) => {
            console.error('Gagal menghentikan scanner', err);
          });
      }
    };
  }, [open, onDetected]);

  if (!open) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      onClose();
    }
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-hidden={open ? 'false' : 'true'}
      aria-labelledby="scanner-title"
    >
      <div className="modal-backdrop" onClick={handleBackdropClick}></div>
      <div className="modal-body">
        <div className="modal-header">
          <h3 id="scanner-title">Pindai Barcode Produk</h3>
          <button
            className="modal-close"
            type="button"
            onClick={onClose}
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>
        <div id={regionId} style={{ width: '100%' }}></div>
        <p className="modal-hint">
          Scanner butuh HTTPS atau http://localhost. Arahkan kamera ke barcode EAN-13.
        </p>
      </div>
    </div>
  );
}
