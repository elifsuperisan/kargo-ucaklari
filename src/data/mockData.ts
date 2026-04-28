import { UcakBolmesi } from '../types';

// A330 uçağı için örnek bölmeler
export const mockUcakBolmeleri: UcakBolmesi[] = [
  {
    id: 'bolme-1',
    ad: 'Ön Kargo Bölmesi',
    maxAgirlik: 5000, // kg
    maxHacim: 20, // m³
    pozisyon: { x: 20, y: 50 }
  },
  {
    id: 'bolme-2',
    ad: 'Orta Ön Kargo Bölmesi',
    maxAgirlik: 8000, // kg
    maxHacim: 35, // m³
    pozisyon: { x: 40, y: 50 }
  },
  {
    id: 'bolme-3',
    ad: 'Orta Arka Kargo Bölmesi',
    maxAgirlik: 8000, // kg
    maxHacim: 35, // m³
    pozisyon: { x: 60, y: 50 }
  },
  {
    id: 'bolme-4',
    ad: 'Arka Kargo Bölmesi',
    maxAgirlik: 5000, // kg
    maxHacim: 20, // m³
    pozisyon: { x: 80, y: 50 }
  },
  {
    id: 'bolme-5',
    ad: 'Alt Kargo Bölmesi',
    maxAgirlik: 6000, // kg
    maxHacim: 25, // m³
    pozisyon: { x: 50, y: 70 }
  },
  {
    id: 'bolme-6',
    ad: 'Üst Kargo Bölmesi',
    maxAgirlik: 4000, // kg
    maxHacim: 15, // m³
    pozisyon: { x: 50, y: 30 }
  }
];

