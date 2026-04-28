import React from 'react';
import { YerlestirmeRaporu, UcakBolmesi } from '../types';
import './SonucGorsellestirme.css';

interface SonucGorsellestirmeProps {
  rapor: YerlestirmeRaporu;
  ucakBolmeleri: UcakBolmesi[];
}

const SonucGorsellestirme: React.FC<SonucGorsellestirmeProps> = ({
  rapor,
  ucakBolmeleri
}) => {
  const getBolmeAdi = (bolmeId: string): string => {
    const bolme = ucakBolmeleri.find(b => b.id === bolmeId);
    return bolme ? bolme.ad : bolmeId;
  };

  const getKapasiteRenk = (oran: number): string => {
    if (oran >= 90) return '#dc3545'; // Kırmızı - dolu
    if (oran >= 70) return '#ffc107'; // Sarı - dikkat
    if (oran >= 50) return '#17a2b8'; // Mavi - orta
    return '#28a745'; // Yeşil - iyi
  };

  return (
    <div className="sonuc-gorsellestirme">
      <h3>Bölme Detayları</h3>
      
      <div className="bolme-sonuclari">
        {rapor.sonuclar.map((sonuc) => {
          const bolme = ucakBolmeleri.find(b => b.id === sonuc.bolmeId);
          if (!bolme) return null;

          const agirlikOrani = (sonuc.toplamAgirlik / bolme.maxAgirlik) * 100;
          const hacimOrani = (sonuc.toplamHacim / bolme.maxHacim) * 100;
          const kapasiteRenk = getKapasiteRenk(sonuc.kapasiteKullanimOrani);

          return (
            <div key={sonuc.bolmeId} className="sonuc-kart">
              <div className="sonuc-kart-baslik">
                <h4>{bolme.ad}</h4>
                <div
                  className="kapasite-badge"
                  style={{ backgroundColor: kapasiteRenk }}
                >
                  {sonuc.kapasiteKullanimOrani.toFixed(1)}% Dolu
                </div>
              </div>

              <div className="sonuc-istatistikler">
                <div className="istatistik-item">
                  <span className="istatistik-label">Toplam Ağırlık:</span>
                  <span className="istatistik-deger">
                    {sonuc.toplamAgirlik.toFixed(2)} / {bolme.maxAgirlik.toLocaleString('tr-TR')} kg
                  </span>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.min(agirlikOrani, 100)}%`,
                        backgroundColor: getKapasiteRenk(agirlikOrani)
                      }}
                    ></div>
                  </div>
                </div>

                <div className="istatistik-item">
                  <span className="istatistik-label">Toplam Hacim:</span>
                  <span className="istatistik-deger">
                    {sonuc.toplamHacim.toFixed(2)} / {bolme.maxHacim.toLocaleString('tr-TR')} m³
                  </span>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.min(hacimOrani, 100)}%`,
                        backgroundColor: getKapasiteRenk(hacimOrani)
                      }}
                    ></div>
                  </div>
                </div>

                <div className="istatistik-item">
                  <span className="istatistik-label">Yerleştirilen Birim Sayısı:</span>
                  <span className="istatistik-deger">{sonuc.kargoBirimleri.length}</span>
                </div>
              </div>

              {sonuc.kargoBirimleri.length > 0 && (
                <div className="kargo-listesi-detay">
                  <h5>Yerleştirilen Kargo Birimleri:</h5>
                  <div className="kargo-items">
                    {sonuc.kargoBirimleri.map((kargo, index) => (
                      <div key={kargo.id} className="kargo-item">
                        <span className="kargo-index">{index + 1}.</span>
                        <span className="kargo-id">{kargo.id}</span>
                        <span className="kargo-bilgi">
                          {kargo.agirlik.toFixed(2)} kg, {kargo.hacim.toFixed(2)} m³
                        </span>
                        {kargo.tehlikeliMadde && (
                          <span className="tehlikeli-etiket">⚠️ Tehlikeli</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {sonuc.kargoBirimleri.length === 0 && (
                <div className="bos-bolme">
                  <p>Bu bölmeye henüz kargo yerleştirilmedi.</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SonucGorsellestirme;

