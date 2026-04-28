import React, { useState } from 'react';
import { KargoBirimi, UcakBolmesi, YerlestirmeRaporu } from '../types';
import { yerlestirmeHesapla } from '../utils/placementAlgorithm';
import SonucGorsellestirme from './SonucGorsellestirme';
import './YerlestirmeSimulasyonu.css';

interface YerlestirmeSimulasyonuProps {
  kargoBirimleri: KargoBirimi[];
  ucakBolmeleri: UcakBolmesi[];
}

const YerlestirmeSimulasyonu: React.FC<YerlestirmeSimulasyonuProps> = ({
  kargoBirimleri,
  ucakBolmeleri
}) => {
  const [rapor, setRapor] = useState<YerlestirmeRaporu | null>(null);
  const [hesaplaniyor, setHesaplaniyor] = useState(false);

  const handleHesapla = () => {
    if (kargoBirimleri.length === 0) {
      alert('Lütfen önce kargo birimleri ekleyin.');
      return;
    }

    setHesaplaniyor(true);
    
    // Kısa bir gecikme ekleyerek animasyon efekti verelim
    setTimeout(() => {
      const sonuc = yerlestirmeHesapla(kargoBirimleri, ucakBolmeleri);
      setRapor(sonuc);
      setHesaplaniyor(false);
    }, 500);
  };

  return (
    <div className="yerlestirme-simulasyonu">
      <h2>Yerleştirme Simülasyonu</h2>
      
      <div className="simulasyon-bilgi">
        <div className="bilgi-kart">
          <div className="bilgi-deger">{kargoBirimleri.length}</div>
          <div className="bilgi-etiket">Toplam Kargo Birimi</div>
        </div>
        <div className="bilgi-kart">
          <div className="bilgi-deger">{ucakBolmeleri.length}</div>
          <div className="bilgi-etiket">Toplam Bölme</div>
        </div>
        <div className="bilgi-kart">
          <div className="bilgi-deger">
            {kargoBirimleri.reduce((toplam, kargo) => toplam + kargo.agirlik, 0).toFixed(2)} kg
          </div>
          <div className="bilgi-etiket">Toplam Ağırlık</div>
        </div>
        <div className="bilgi-kart">
          <div className="bilgi-deger">
            {kargoBirimleri.reduce((toplam, kargo) => toplam + kargo.hacim, 0).toFixed(2)} m³
          </div>
          <div className="bilgi-etiket">Toplam Hacim</div>
        </div>
      </div>

      <div className="hesapla-buton-container">
        <button
          onClick={handleHesapla}
          disabled={hesaplaniyor || kargoBirimleri.length === 0}
          className="btn btn-hesapla"
        >
          {hesaplaniyor ? 'Hesaplanıyor...' : 'Yerleştirmeyi Hesapla'}
        </button>
      </div>

      {rapor && (
        <div className="rapor-container">
          <div className="rapor-ozet">
            <h3>Yerleştirme Özeti</h3>
            <div className="ozet-grid">
              <div className="ozet-item basarili">
                <span className="ozet-label">Başarılı Yerleştirme:</span>
                <span className="ozet-deger">{rapor.basariliYerlestirilen}</span>
              </div>
              <div className="ozet-item basarisiz">
                <span className="ozet-label">Başarısız Yerleştirme:</span>
                <span className="ozet-deger">{rapor.basarisizYerlestirilen}</span>
              </div>
              <div className="ozet-item kayma">
                <span className="ozet-label">Ağırlık Merkezi Kayması:</span>
                <span className="ozet-deger">{rapor.toplamAgirlikMerkeziKaymasi.toFixed(2)}%</span>
              </div>
            </div>
          </div>

          <SonucGorsellestirme
            rapor={rapor}
            ucakBolmeleri={ucakBolmeleri}
          />
        </div>
      )}

      {!rapor && kargoBirimleri.length > 0 && (
        <div className="bilgilendirme">
          <p>Yerleştirme hesaplamasını başlatmak için yukarıdaki butona tıklayın.</p>
        </div>
      )}
    </div>
  );
};

export default YerlestirmeSimulasyonu;

