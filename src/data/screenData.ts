export interface ScreenTimeSession {
  day: string;
  totalHours: number;
  app: string;
  duration: number;
  category: 'Sosial Media' | 'Hiburan' | 'Belajar';
}

export const kpiData = {
  totalHours: 45,
  avgHoursPerDay: 6.4, 
  mostUsedApp: 'Instagram & TikTok',
  mostActiveDay: 'Sabtu (9 Jam)',
};

// Line Chart Data: Screen time harian
export const dailyScreenTime = [
  { day: 'Senin', hours: 6 },
  { day: 'Selasa', hours: 7 },
  { day: 'Rabu', hours: 5 },
  { day: 'Kamis', hours: 8 },
  { day: 'Jumat', hours: 6 },
  { day: 'Sabtu', hours: 9 },
  { day: 'Minggu', hours: 4 },
];

// Bar Chart Data: Durasi per Aplikasi
export const appUsageDuration = [
  { app: 'Instagram', duration: 9.5, category: 'Sosial Media' },
  { app: 'TikTok', duration: 9.5, category: 'Hiburan' },
  { app: 'YouTube', duration: 9, category: 'Hiburan' },
  { app: 'WhatsApp', duration: 6, category: 'Sosial Media' },
  { app: 'Google Docs', duration: 5.5, category: 'Belajar' },
  { app: 'Chrome', duration: 5.5, category: 'Belajar' },
];

// Pie Chart Data: Kategori Penggunaan (Sosial Media: Biru, Hiburan: Merah, Belajar: Hijau)
export const categoryDistribution = [
  { category: 'Hiburan', value: 18.5, color: '#ef4444' }, // Red
  { category: 'Sosial Media', value: 15.5, color: '#3b82f6' }, // Blue
  { category: 'Belajar', value: 11.0, color: '#22c55e' }, // Green
];

// Table Data: Raw Dataset
export const rawDataset: ScreenTimeSession[] = [
  { day: 'Senin', totalHours: 6, app: 'Instagram', duration: 2, category: 'Sosial Media' },
  { day: 'Senin', totalHours: 6, app: 'YouTube', duration: 1.5, category: 'Hiburan' },
  { day: 'Senin', totalHours: 6, app: 'WhatsApp', duration: 1, category: 'Sosial Media' },
  { day: 'Senin', totalHours: 6, app: 'Google Docs', duration: 1.5, category: 'Belajar' },
  { day: 'Selasa', totalHours: 7, app: 'TikTok', duration: 2.5, category: 'Hiburan' },
  { day: 'Selasa', totalHours: 7, app: 'WhatsApp', duration: 1, category: 'Sosial Media' },
  { day: 'Selasa', totalHours: 7, app: 'Chrome', duration: 2, category: 'Belajar' },
  { day: 'Selasa', totalHours: 7, app: 'Instagram', duration: 1.5, category: 'Sosial Media' },
  { day: 'Rabu', totalHours: 5, app: 'YouTube', duration: 2, category: 'Hiburan' },
  { day: 'Rabu', totalHours: 5, app: 'WhatsApp', duration: 1, category: 'Sosial Media' },
  { day: 'Rabu', totalHours: 5, app: 'Google Docs', duration: 2, category: 'Belajar' },
  { day: 'Kamis', totalHours: 8, app: 'TikTok', duration: 3, category: 'Hiburan' },
  { day: 'Kamis', totalHours: 8, app: 'Instagram', duration: 2, category: 'Sosial Media' },
  { day: 'Kamis', totalHours: 8, app: 'Chrome', duration: 2, category: 'Belajar' },
  { day: 'Kamis', totalHours: 8, app: 'WhatsApp', duration: 1, category: 'Sosial Media' },
  { day: 'Jumat', totalHours: 6, app: 'YouTube', duration: 2, category: 'Hiburan' },
  { day: 'Jumat', totalHours: 6, app: 'Instagram', duration: 2, category: 'Sosial Media' },
  { day: 'Jumat', totalHours: 6, app: 'Google Docs', duration: 2, category: 'Belajar' },
  { day: 'Sabtu', totalHours: 9, app: 'TikTok', duration: 4, category: 'Hiburan' },
  { day: 'Sabtu', totalHours: 9, app: 'YouTube', duration: 2, category: 'Hiburan' },
  { day: 'Sabtu', totalHours: 9, app: 'WhatsApp', duration: 1, category: 'Sosial Media' },
  { day: 'Sabtu', totalHours: 9, app: 'Instagram', duration: 2, category: 'Sosial Media' },
  { day: 'Minggu', totalHours: 4, app: 'YouTube', duration: 1.5, category: 'Hiburan' },
  { day: 'Minggu', totalHours: 4, app: 'WhatsApp', duration: 1, category: 'Sosial Media' },
  { day: 'Minggu', totalHours: 4, app: 'Chrome', duration: 1.5, category: 'Belajar' },
];

export const dashboardInsights = {
  insight: 'Penggunaan handphone paling tinggi terjadi pada hari Sabtu (9 Jam), didominasi oleh aplikasi hiburan.',
  trend: 'Kategori Hiburan dan Sosial Media mengambil lebih dari dua pertiga dari total screen time mingguan.',
  recommendation: 'Anda sebaiknya mengurangi porsi Hiburan & Sosial Media terutama di hari kuliah agar jadwal tidur lebih teratur dan produktivitas belajar meningkat.'
};
