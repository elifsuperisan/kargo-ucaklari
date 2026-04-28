import React from 'react';
import { UcakBolmesi } from '../types';
import './UcakBolmeleri.css';

interface UcakBolmeleriProps {
  bolmeler: UcakBolmesi[];
}

const UcakBolmeleri: React.FC<UcakBolmeleriProps> = ({ bolmeler }) => {
  return (
    <div className="ucak-bolmeleri">
      <h2>Uçak Bölmeleri - A330</h2>
      
      <div className="ucak-gorsel">
        <div className="ucak-anahat">
          <div className="ucak-baslik">A330 Kargo Uçağı</div>
          <div className="bolmeler-container">
            {bolmeler.map((bolme) => (
              <div
                key={bolme.id}
                className="bolme-blok"
                style={{
                  left: `${bolme.pozisyon.x}%`,
                  top: `${bolme.pozisyon.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                title={bolme.ad}
              >
                <div className="bolme-nokta"></div>
                <div className="bolme-tooltip">{bolme.ad}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bolmeler-detay">
        <h3>Bölme Detayları</h3>
        <div className="bolme-kartlari">
          {bolmeler.map((bolme) => (
            <div key={bolme.id} className="bolme-kart">
              <h4>{bolme.ad}</h4>
              <div className="bolme-bilgi">
                <div className="bilgi-item">
                  <span className="bilgi-label">Maksimum Ağırlık:</span>
                  <span className="bilgi-deger">{bolme.maxAgirlik.toLocaleString('tr-TR')} kg</span>
                </div>
                <div className="bilgi-item">
                  <span className="bilgi-label">Maksimum Hacim:</span>
                  <span className="bilgi-deger">{bolme.maxHacim.toLocaleString('tr-TR')} m³</span>
                </div>
                <div className="bilgi-item">
                  <span className="bilgi-label">Pozisyon:</span>
                  <span className="bilgi-deger">X: {bolme.pozisyon.x}%, Y: {bolme.pozisyon.y}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UcakBolmeleri;

