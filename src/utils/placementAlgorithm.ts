import { KargoBirimi, UcakBolmesi, YerlestirmeRaporu, YerlestirmeSonucu } from '../types';

/**
 * Basit yerleştirme algoritması:
 * 1. Kargo birimlerini ağırlığa göre azalan sırada sırala
 * 2. Her kargo birimini, uygun kapasitesi olan ilk bölmeye yerleştir
 * 3. Tehlikeli maddeler için özel kontrol yapılabilir (şimdilik aynı mantık)
 */
export function yerlestirmeHesapla(
  kargoBirimleri: KargoBirimi[],
  ucakBolmeleri: UcakBolmesi[]
): YerlestirmeRaporu {
  // Kargo birimlerini ağırlığa göre azalan sırada sırala
  const siraliKargo = [...kargoBirimleri].sort((a, b) => b.agirlik - a.agirlik);

  // Her bölme için başlangıç durumu
  const bolmeDurumlari: Map<string, YerlestirmeSonucu> = new Map();
  
  ucakBolmeleri.forEach(bolme => {
    bolmeDurumlari.set(bolme.id, {
      bolmeId: bolme.id,
      kargoBirimleri: [],
      toplamAgirlik: 0,
      toplamHacim: 0,
      kapasiteKullanimOrani: 0
    });
  });

  let basarisizYerlestirilen = 0;

  // Her kargo birimini yerleştirmeye çalış
  for (const kargo of siraliKargo) {
    let yerlestirildi = false;

    // Her bölmeyi kontrol et
    for (const bolme of ucakBolmeleri) {
      const durum = bolmeDurumlari.get(bolme.id)!;
      
      // Bölme kapasitesi kontrolü
      const yeniAgirlik = durum.toplamAgirlik + kargo.agirlik;
      const yeniHacim = durum.toplamHacim + kargo.hacim;

      if (yeniAgirlik <= bolme.maxAgirlik && yeniHacim <= bolme.maxHacim) {
        // Yerleştir
        durum.kargoBirimleri.push(kargo);
        durum.toplamAgirlik = yeniAgirlik;
        durum.toplamHacim = yeniHacim;
        durum.kapasiteKullanimOrani = Math.max(
          (durum.toplamAgirlik / bolme.maxAgirlik) * 100,
          (durum.toplamHacim / bolme.maxHacim) * 100
        );
        yerlestirildi = true;
        break;
      }
    }

    if (!yerlestirildi) {
      basarisizYerlestirilen++;
    }
  }

  // Ağırlık merkezi kayması hesaplama (basit formül)
  // Her bölmenin pozisyonuna göre ağırlık merkezi hesaplanır
  let toplamAgirlik = 0;
  let agirlikliToplamX = 0;

  ucakBolmeleri.forEach(bolme => {
    const durum = bolmeDurumlari.get(bolme.id)!;
    toplamAgirlik += durum.toplamAgirlik;
    agirlikliToplamX += durum.toplamAgirlik * bolme.pozisyon.x;
  });

  const agirlikMerkeziX = toplamAgirlik > 0 ? agirlikliToplamX / toplamAgirlik : 50;
  const idealMerkez = 50; // Uçağın ortası
  const agirlikMerkeziKaymasi = Math.abs(agirlikMerkeziX - idealMerkez);

  return {
    sonuclar: Array.from(bolmeDurumlari.values()),
    toplamAgirlikMerkeziKaymasi: agirlikMerkeziKaymasi,
    basariliYerlestirilen: kargoBirimleri.length - basarisizYerlestirilen,
    basarisizYerlestirilen: basarisizYerlestirilen
  };
}

