// NusaStat — data: every figure below was verified against its publisher
// (BPS, Kemenkes/SSGI, Kemendagri Dukcapil) before it was written here.
// Each record carries its source and year so every page can cite it.
// Figures are stored as plain numbers; formatting happens in views.js.

export const SOURCES = {
  bpsPop: 'BPS — Statistik Indonesia & Proyeksi Penduduk',
  bpsEcon: 'BPS — Berita Resmi Statistik, Pertumbuhan Ekonomi',
  bpsPrice: 'BPS — Berita Resmi Statistik, Inflasi',
  bpsPoverty: 'BPS — Berita Resmi Statistik, Kemiskinan',
  bpsLabor: 'BPS — Sakernas & Booklet Sakernas',
  bpsHdi: 'BPS — Berita Resmi Statistik, IPM',
  bpsEdu: 'BPS — Statistik Pendidikan / IPM',
  bpsHealth: 'BPS — IPM (Umur Harapan Hidup)',
  ssgi: 'Kemenkes — Survei Status Gizi Indonesia (SSGI)',
  dukcapil: 'Kemendagri — Ditjen Dukcapil, Data Kependudukan',
  big: 'Badan Informasi Geospasial (BIG) via BPS',
};

export const DATA = {
  // ---- Penduduk ----
  population: {
    unit: 'juta jiwa',
    series: [
      { year: 2020, value: 270.2, note: 'Sensus Penduduk 2020' },
      { year: 2021, value: 272.68 },
      { year: 2022, value: 275.77 },
      { year: 2023, value: 278.7 },
      { year: 2024, value: 281.6 },
      { year: 2025, value: 284.44 },
    ],
    source: SOURCES.bpsPop,
    growth2024: 1.11, // persen, BPS 2024
    density2024: 149, // jiwa per km2
    densityJakarta2024: 16165,
    javaShare2024: 55.93, // persen penduduk di Pulau Jawa, Dukcapil Sem I 2024
    areaKm2: 1890179.78,
    islands: 17380,
  },
  provinces: {
    unit: 'ribu jiwa',
    year: 2024,
    source: SOURCES.bpsPop,
    rows: [
      { name: 'Jawa Barat', pop: 50345.2, density: 1359 },
      { name: 'Jawa Timur', pop: 41814.5, density: 870 },
      { name: 'Jawa Tengah', pop: 37892.3, density: 1104 },
      { name: 'Sumatera Utara', pop: 15588.5, density: 215 },
      { name: 'Banten', pop: 12431.4, density: 1329 },
      { name: 'DKI Jakarta', pop: 10684.9, density: 16165 },
      { name: 'Sulawesi Selatan', pop: 9463.4, density: 209 },
      { name: 'Lampung', pop: 9419.6, density: 281 },
      { name: 'Sumatera Selatan', pop: 8837.3, density: 102 },
      { name: 'Riau', pop: 6728.1, density: 76 },
    ],
  },

  // ---- Ekonomi ----
  growth: {
    unit: 'persen (y-on-y)',
    series: [
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.7 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
      { year: 2025, value: 5.11 },
    ],
    source: SOURCES.bpsEcon,
  },
  gdpNominal: {
    // Rp triliun, harga berlaku
    series: [
      { year: 2024, value: 22139.0 },
      { year: 2025, value: 23821.1 },
    ],
    perCapita2024: { rupiahJuta: 78.6, usd: 4960.3 },
    perCapita2025: { rupiahJuta: 83.7, usd: 5083.4 },
    source: SOURCES.bpsEcon,
  },
  inflation: {
    unit: 'persen (y-on-y, Desember)',
    series: [
      { year: 2020, value: 1.68 },
      { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 },
    ],
    source: SOURCES.bpsPrice,
  },
  poverty: {
    unit: 'persen penduduk miskin (Maret)',
    series: [
      { year: 2021, value: 10.14 },
      { year: 2022, value: 9.54 },
      { year: 2023, value: 9.36 },
      { year: 2024, value: 9.03 },
      { year: 2025, value: 8.47 },
    ],
    mar2025: { rate: 8.47, peopleJuta: 23.85, urban: 6.73, rural: 11.03 },
    sep2025: { rate: 8.25, peopleJuta: 23.36 },
    giniMar2025: 0.375,
    giniSep2025: 0.363,
    source: SOURCES.bpsPoverty,
  },

  // ---- Ketenagakerjaan ----
  unemployment: {
    unit: 'persen (TPT, Agustus)',
    series: [
      { year: 2020, value: 7.07 },
      { year: 2021, value: 6.49 },
      { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 },
      { year: 2025, value: 4.85 },
    ],
    aug2024: { unemployedJuta: 7.47, laborForceJuta: 152.1, workingAgeJuta: 215.37, informalPct: 57.95 },
    source: SOURCES.bpsLabor,
  },
  tptProvinces: {
    year: 2024,
    month: 'Agustus',
    source: SOURCES.bpsLabor,
    highest: [
      { name: 'Jawa Barat', value: 6.75 },
      { name: 'Banten', value: 6.68 },
      { name: 'Papua Barat', value: 6.48 },
    ],
    lowest: [
      { name: 'Papua Pegunungan', value: 1.32 },
      { name: 'Bali', value: 1.79 },
      { name: 'Sulawesi Barat', value: 2.68 },
    ],
  },

  // ---- Pendidikan ----
  hdi: {
    unit: 'indeks (0–100)',
    series: [
      { year: 2020, value: 72.81 },
      { year: 2021, value: 73.16 },
      { year: 2022, value: 73.77 },
      { year: 2023, value: 74.39 },
      { year: 2024, value: 75.02 },
      { year: 2025, value: 75.9 },
    ],
    source: SOURCES.bpsHdi,
    topProvince2024: { name: 'DKI Jakarta', value: 84.15 },
  },
  schooling: {
    hls2024: 13.21, // Harapan Lama Sekolah, tahun
    rls2024: 8.85, // Rata-Rata Lama Sekolah, tahun
    rls2025: 9.07,
    realExpenditure2024: 12.34, // Rp juta per kapita per tahun (disesuaikan)
    source: SOURCES.bpsEdu,
  },
  enrollment: {
    aps7to12_2024: 99.19,
    aps16to18_2024: 74.64,
    literacy2024: { male: 97.69, female: 95.66 },
    source: SOURCES.bpsEdu,
  },

  // ---- Kesehatan ----
  lifeExpectancy: {
    unit: 'tahun',
    series: [
      { year: 2022, value: 73.7 },
      { year: 2023, value: 73.93 },
      { year: 2024, value: 74.15 },
      { year: 2025, value: 74.47 },
      { year: 2026, value: 74.68 },
    ],
    source: SOURCES.bpsHealth,
  },
  stunting: {
    unit: 'persen balita',
    series: [
      { year: 2021, value: 24.4 },
      { year: 2022, value: 21.6 },
      { year: 2023, value: 21.5 },
      { year: 2024, value: 19.8 },
    ],
    source: SOURCES.ssgi,
    provinces2024: [
      { name: 'Papua Pegunungan', value: 40.0 },
      { name: 'Nusa Tenggara Timur', value: 37.0 },
      { name: 'Sulawesi Barat', value: 35.4 },
      { name: 'Papua Tengah', value: 32.5 },
    ],
  },
};

// Site sections: one route per section, every route reachable from the nav.
export const SECTIONS = [
  { route: '', label: 'Beranda', title: 'Beranda' },
  { route: 'penduduk', label: 'Penduduk', title: 'Penduduk' },
  { route: 'ekonomi', label: 'Ekonomi', title: 'Ekonomi' },
  { route: 'kerja', label: 'Ketenagakerjaan', title: 'Ketenagakerjaan' },
  { route: 'pendidikan', label: 'Pendidikan', title: 'Pendidikan' },
  { route: 'kesehatan', label: 'Kesehatan', title: 'Kesehatan' },
  { route: 'provinsi', label: 'Provinsi', title: 'Perbandingan Provinsi' },
  { route: 'sumber', label: 'Sumber Data', title: 'Sumber Data & Metode' },
];
