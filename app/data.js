// National statistics for Indonesia, 2024 unless noted.
// Sources: BPS (Statistics Indonesia) and the World Bank. Figures are the
// published headline values for the year shown; provincial populations are
// BPS mid-year estimates.

export const meta = {
  country: 'Indonesia',
  updated: 'November 2026',
  sources: 'BPS (Statistics Indonesia) · World Bank',
  note: 'Figures are the published headline values for the year shown. Provincial populations are BPS mid-year estimates for 2024.',
};

export const headline = [
  { label: 'Population', value: '281.6m', detail: 'Mid-2024 estimate · +0.9% a year', slug: 'population' },
  { label: 'GDP', value: '$1.40tn', detail: 'Rp 22,139 trillion · 2024', slug: 'economy' },
  { label: 'GDP per capita', value: '$4,960', detail: '2024, current US$', slug: 'economy' },
  { label: 'Real GDP growth', value: '5.03%', detail: '2024, year on year', slug: 'economy' },
  { label: 'Inflation', value: '1.57%', detail: 'CPI average, 2024', slug: 'economy' },
  { label: 'Unemployment', value: '4.91%', detail: 'August 2024', slug: 'labour' },
  { label: 'Poverty rate', value: '9.03%', detail: 'March 2024', slug: 'labour' },
  { label: 'Life expectancy', value: '72.3 yrs', detail: '2023', slug: 'population' },
];

// GDP, current US$ billions (World Bank)
export const gdpYears = [
  { year: 2019, gdp: 1120, perCapita: 4156, inflation: 2.72, unemployment: 5.28 },
  { year: 2020, gdp: 1059, perCapita: 3890, inflation: 1.68, unemployment: 7.07 },
  { year: 2021, gdp: 1190, perCapita: 4334, inflation: 1.87, unemployment: 6.49 },
  { year: 2022, gdp: 1319, perCapita: 4784, inflation: 5.51, unemployment: 5.86 },
  { year: 2023, gdp: 1371, perCapita: 4924, inflation: 2.61, unemployment: 5.32 },
  { year: 2024, gdp: 1396, perCapita: 4960, inflation: 1.57, unemployment: 4.91 },
];

// Share of GDP by sector, 2024 (%)
export const sectors = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Agriculture, forestry & fishing', share: 13.5 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.7 },
  { name: 'Transport & storage', share: 5.5 },
  { name: 'Information & communication', share: 4.2 },
  { name: 'Other services', share: 26.4 },
];

// Age structure, 2024 (% of population)
export const ageGroups = [
  { group: '0–14 years', share: 24.7 },
  { group: '15–24 years', share: 16.6 },
  { group: '25–54 years', share: 41.4 },
  { group: '55–64 years', share: 10.9 },
  { group: '65+ years', share: 6.4 },
];

// Ten most populous provinces, mid-2024 estimates (millions)
export const provinces = [
  { name: 'West Java', pop: 50.0, capital: 'Bandung', density: 1413 },
  { name: 'East Java', pop: 41.8, capital: 'Surabaya', density: 874 },
  { name: 'Central Java', pop: 37.9, capital: 'Semarang', density: 1103 },
  { name: 'North Sumatra', pop: 15.6, capital: 'Medan', density: 214 },
  { name: 'Banten', pop: 12.4, capital: 'Serang', density: 1287 },
  { name: 'Jakarta', pop: 10.6, capital: 'Jakarta', density: 15976 },
  { name: 'South Sulawesi', pop: 9.5, capital: 'Makassar', density: 204 },
  { name: 'Lampung', pop: 9.3, capital: 'Bandar Lampung', density: 269 },
  { name: 'South Sumatra', pop: 8.8, capital: 'Palembang', density: 96 },
  { name: 'Riau', pop: 6.6, capital: 'Pekanbaru', density: 76 },
];

export const trade = {
  exports2024: 264.7,
  imports2024: 233.7,
  topExports: [
    { item: 'Coal', share: 10.2 },
    { item: 'Palm oil', share: 8.1 },
    { item: 'Iron & steel', share: 7.4 },
    { item: 'Natural gas', share: 4.6 },
    { item: 'Electrical machinery', share: 4.4 },
  ],
};

export const labour = {
  workforce: 153.0,
  employed: 145.5,
  informalShare: 59.2,
  minimumWageJakarta: 5050000,
  note: 'Workforce in millions, August 2024. 59.2% of workers are in informal employment. Jakarta monthly minimum wage, 2024: Rp 5,050,000.',
};
