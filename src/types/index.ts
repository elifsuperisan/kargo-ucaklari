// Kargo birimi tipi
export interface KargoBirimi {
  id: string;
  agirlik: number; // kg
  hacim: number; // m³
  tehlikeliMadde: boolean;
}

// Uçak bölmesi tipi
export interface UcakBolmesi {
  id: string;
  ad: string;
  maxAgirlik: number; // kg
  maxHacim: number; // m³
  pozisyon: {
    x: number; // Uçağın ön-arka ekseninde pozisyon (0-100)
    y: number; // Uçağın sağ-sol ekseninde pozisyon (0-100)
  };
}

// Yerleştirme sonucu tipi
export interface YerlestirmeSonucu {
  bolmeId: string;
  kargoBirimleri: KargoBirimi[];
  toplamAgirlik: number;
  toplamHacim: number;
  kapasiteKullanimOrani: number; // 0-100
}

// Tüm yerleştirme sonuçları
export interface YerlestirmeRaporu {
  sonuclar: YerlestirmeSonucu[];
  toplamAgirlikMerkeziKaymasi: number; // Basit hesaplama için
  basariliYerlestirilen: number;
  basarisizYerlestirilen: number;
}

