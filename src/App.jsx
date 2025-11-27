import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import WelcomeInfo from './components/WelcomeInfo';
import Landing from './components/Landing';
import Detail from './components/Detail';
import BrandStrip from './components/BrandStrip';
import ScannerModal from './components/ScannerModal';

const DUMMY_PRODUCTS = [
  {
    id: 'indomilk-uht-cokelat',
    name: 'Indomilk UHT Cokelat 200 ml',
    manufacturer: 'PT Indolakto',
    barcode: '8991234567890',
    servingSize: '200 ml',
    packageSize: '200 ml',
    photo: '/img/logo/sugar-checker-logo.png',
    barcodeImage: '',
    nutrition: [
      { label: 'Energi total', amount: '130 kkal' },
      { label: 'Gula', amount: '18 g' },
      { label: 'Lemak total', amount: '4 g' },
      { label: 'Protein', amount: '6 g' }
    ],
    summary: {
      calories: 130,
      fat: 4,
      carbs: 18,
      protein: 6,
      sugar: 18
    }
  },
  {
    id: 'teh-botol',
    name: 'Teh Botol Sosro 250 ml',
    manufacturer: 'PT Sinar Sosro',
    barcode: '8993240000012',
    servingSize: '250 ml',
    packageSize: '250 ml',
    photo: '/img/logo/sugar-checker-logo.png',
    barcodeImage: '',
    nutrition: [
      { label: 'Energi total', amount: '90 kkal' },
      { label: 'Gula', amount: '22 g' },
      { label: 'Lemak total', amount: '0 g' },
      { label: 'Protein', amount: '0 g' }
    ],
    summary: {
      calories: 90,
      fat: 0,
      carbs: 22,
      protein: 0,
      sugar: 22
    }
  }
];

const THEME_KEY = 'sc-theme';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [view, setView] = useState('welcome'); // 'welcome' | 'home' | 'detail'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [scannerOpen, setScannerOpen] = useState(false);

  // Load theme preference
  useEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') {
        setTheme(stored);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // ignore
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenProduct = (product) => {
    setSelectedProduct(product);
    setView('detail');
  };

  const handleBackHome = () => {
    setView('home');
  };

  const handleLogoClick = () => {
    setView('home');
  };

  const handleContinueFromWelcome = () => {
    setView('home');
  };

  const handleScanDetected = (decodedText) => {
    if (!decodedText) return;
    const value = String(decodedText).trim();
    const found = DUMMY_PRODUCTS.find(p => p.barcode === value);
    if (found) {
      setSelectedProduct(found);
      setView('detail');
    } else {
      alert(`Barcode ${value} belum ada di data contoh. Anda bisa menambahkan data produk sendiri di kode React.`);
      setView('home');
    }
    setScannerOpen(false);
  };

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onLogoClick={handleLogoClick}
      />

      <main className="container">
        {view === 'welcome' && (
          <WelcomeInfo onContinue={handleContinueFromWelcome} />
        )}

        {view === 'home' && (
          <>
            <Landing
              products={DUMMY_PRODUCTS}
              onOpenDetail={handleOpenProduct}
              onOpenScanner={() => setScannerOpen(true)}
            />
          </>
        )}

        {view === 'detail' && (
          <Detail product={selectedProduct} onBack={handleBackHome} />
        )}

        <BrandStrip />
      </main>

      <ScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onDetected={handleScanDetected}
      />
    </>
  );
}
