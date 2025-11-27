import React, { useMemo, useState } from 'react';

export default function Landing({ products, onOpenDetail, onOpenScanner }) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [message, setMessage] = useState('');

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.barcode && p.barcode.includes(query.replace(/\s/g, '')))
    );
  }, [query, products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    if (!query.trim()) return;

    const q = query.toLowerCase();
    const exact = products.find(
      (p) =>
        p.name.toLowerCase() === q ||
        (p.barcode && p.barcode === query.replace(/\s/g, ''))
    );
    const target = exact || suggestions[0];

    if (target) {
      onOpenDetail(target);
      setShowSuggestions(false);
    } else {
      setMessage(
        'Produk tidak ditemukan di data contoh. Anda bisa menambahkan data produk sendiri di App.jsx.'
      );
    }
  };

  const handleSelectSuggestion = (product) => {
    setQuery(product.name);
    setShowSuggestions(false);
    onOpenDetail(product);
  };

  return (
    <>
      <section id="landing" aria-label="Halaman awal">
        <div className="hero">
          <h2 className="hero-title">Cek Kandungan</h2>
          <p className="hero-subtitle">
            Cari nama produk, nomor barcode (EAN-13).
          </p>

          <form
            id="search-form"
            className="search-bar"
            autoComplete="off"
            onSubmit={handleSubmit}
          >
            <div className="search-input-wrapper">
              <input
                id="search-input"
                type="search"
                placeholder="Contoh: Indomilk"
                aria-label="Cari produk"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
              />
              {showSuggestions && suggestions.length > 0 && (
                <ul id="search-suggestions" className="suggestions-container">
                  {suggestions.map((product) => (
                    <li
                      key={product.id}
                      className="suggestion-item"
                      onClick={() => handleSelectSuggestion(product)}
                    >
                      <span className="suggestion-name">{product.name}</span>
                      {product.barcode && (
                        <span className="suggestion-barcode">
                          {product.barcode}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button type="submit" className="btn-primary">
              Cari
            </button>
            <button
              type="button"
              id="open-scanner"
              className="btn-outline"
              onClick={onOpenScanner}
            >
              Scan Barcode
            </button>
          </form>
        </div>

        <div id="search-results" className="results" aria-live="polite">
          {message && <p className="results-message">{message}</p>}
        </div>
      </section>

      <section
        id="ecodes-info"
        className="band full-bleed"
        aria-label="Understanding E-Codes"
      >
        <div className="container band-inner">
          <h2 className="band-title">Sugar Checker</h2>
          <span className="brand-tagline">
            Cek kandungan gula, lemak, dan kalori makananmu!
          </span>
          <span className="brand-tagline">
            Sugar Checker membantu kamu membaca label lebih cerdas—scan barcode, cek komposisi,
            dan pahami kandungan produk makanan atau minuman dalam sekali klik.
          </span>
        </div>
      </section>
    </>
  );
}
