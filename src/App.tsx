import React, { useState } from 'react';
import { KargoBirimi } from './types';
import { mockUcakBolmeleri } from './data/mockData';
import KargoGirisi from './components/KargoGirisi';
import UcakBolmeleri from './components/UcakBolmeleri';
import YerlestirmeSimulasyonu from './components/YerlestirmeSimulasyonu';
import './App.css';

type Sayfa = 'kargo' | 'bolmeler' | 'simulasyon';

function App() {
  const [aktifSayfa, setAktifSayfa] = useState<Sayfa>('kargo');
  const [kargoBirimleri, setKargoBirimleri] = useState<KargoBirimi[]>([]);

  const handleKargoEkle = (kargo: KargoBirimi) => {
    setKargoBirimleri([...kargoBirimleri, kargo]);
  };

  const handleKargoSil = (id: string) => {
    setKargoBirimleri(kargoBirimleri.filter(k => k.id !== id));
  };

  const renderSayfa = () => {
    switch (aktifSayfa) {
      case 'kargo':
        return (
          <KargoGirisi
            kargoBirimleri={kargoBirimleri}
            onKargoEkle={handleKargoEkle}
            onKargoSil={handleKargoSil}
          />
        );
      case 'bolmeler':
        return <UcakBolmeleri bolmeler={mockUcakBolmeleri} />;
      case 'simulasyon':
        return (
          <YerlestirmeSimulasyonu
            kargoBirimleri={kargoBirimleri}
            ucakBolmeleri={mockUcakBolmeleri}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-baslik">Kargo Uçakları Yük Yerleştirme Optimizasyonu</h1>
          <p className="app-alt-baslik">A330 Kargo Uçağı Yerleştirme Simülasyonu</p>
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-button ${aktifSayfa === 'kargo' ? 'active' : ''}`}
          onClick={() => setAktifSayfa('kargo')}
        >
          📦 Kargo Girişi
        </button>
        <button
          className={`nav-button ${aktifSayfa === 'bolmeler' ? 'active' : ''}`}
          onClick={() => setAktifSayfa('bolmeler')}
        >
          ✈️ Uçak Bölmeleri
        </button>
        <button
          className={`nav-button ${aktifSayfa === 'simulasyon' ? 'active' : ''}`}
          onClick={() => setAktifSayfa('simulasyon')}
        >
          🎯 Yerleştirme Simülasyonu
        </button>
      </nav>

      <main className="app-main">
        {renderSayfa()}
      </main>

      <footer className="app-footer">
        <p>Kargo Uçakları Yük Yerleştirme Optimizasyonu Demo - 2024</p>
      </footer>
    </div>
  );
}

export default App;
