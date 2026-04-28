import React, { useState } from 'react';
import { KargoBirimi } from '../types';
import './KargoGirisi.css';

interface KargoGirisiProps {
  kargoBirimleri: KargoBirimi[];
  onKargoEkle: (kargo: KargoBirimi) => void;
  onKargoSil: (id: string) => void;
}

const KargoGirisi: React.FC<KargoGirisiProps> = ({
  kargoBirimleri,
  onKargoEkle,
  onKargoSil
}) => {
  const [formData, setFormData] = useState({
    agirlik: '',
    hacim: '',
    tehlikeliMadde: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const agirlik = parseFloat(formData.agirlik);
    const hacim = parseFloat(formData.hacim);

    if (isNaN(agirlik) || isNaN(hacim) || agirlik <= 0 || hacim <= 0) {
      alert('Lütfen geçerli ağırlık ve hacim değerleri girin.');
      return;
    }

    const yeniKargo: KargoBirimi = {
      id: `kargo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      agirlik,
      hacim,
      tehlikeliMadde: formData.tehlikeliMadde
    };

    onKargoEkle(yeniKargo);
    
    // Formu temizle
    setFormData({
      agirlik: '',
      hacim: '',
      tehlikeliMadde: false
    });
  };

  return (
    <div className="kargo-girisi">
      <h2>Kargo Girişi</h2>
      
      <form onSubmit={handleSubmit} className="kargo-form">
        <div className="form-group">
          <label htmlFor="agirlik">Ağırlık (kg):</label>
          <input
            type="number"
            id="agirlik"
            step="0.01"
            min="0"
            value={formData.agirlik}
            onChange={(e) => setFormData({ ...formData, agirlik: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="hacim">Hacim (m³):</label>
          <input
            type="number"
            id="hacim"
            step="0.01"
            min="0"
            value={formData.hacim}
            onChange={(e) => setFormData({ ...formData, hacim: e.target.value })}
            required
          />
        </div>

        <div className="form-group checkbox-group">
          <label htmlFor="tehlikeliMadde">
            <input
              type="checkbox"
              id="tehlikeliMadde"
              checked={formData.tehlikeliMadde}
              onChange={(e) => setFormData({ ...formData, tehlikeliMadde: e.target.checked })}
            />
            Tehlikeli Madde
          </label>
        </div>

        <button type="submit" className="btn btn-primary">Kargo Ekle</button>
      </form>

      <div className="kargo-listesi">
        <h3>Eklenen Kargo Birimleri ({kargoBirimleri.length})</h3>
        
        {kargoBirimleri.length === 0 ? (
          <p className="bos-mesaj">Henüz kargo birimi eklenmedi.</p>
        ) : (
          <table className="kargo-tablo">
            <thead>
              <tr>
                <th>ID</th>
                <th>Ağırlık (kg)</th>
                <th>Hacim (m³)</th>
                <th>Tehlikeli Madde</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {kargoBirimleri.map((kargo) => (
                <tr key={kargo.id}>
                  <td>{kargo.id}</td>
                  <td>{kargo.agirlik.toFixed(2)}</td>
                  <td>{kargo.hacim.toFixed(2)}</td>
                  <td>
                    {kargo.tehlikeliMadde ? (
                      <span className="tehlikeli-badge">Var</span>
                    ) : (
                      <span className="normal-badge">Yok</span>
                    )}
                  </td>
                  <td>
                    <button
                      onClick={() => onKargoSil(kargo.id)}
                      className="btn btn-danger btn-small"
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default KargoGirisi;

