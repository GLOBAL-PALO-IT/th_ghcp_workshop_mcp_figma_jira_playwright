export const emissionFactorsData = [
  {
    id: 'EF004',
    name: 'Air Travel - Long Haul',
    category: 'Transportation',
    value: '0.15',
    unit: 'kgCO2e/km',
    source: 'DEFRA001',
    year: '2023',
    lastUpdated: '2023-08-30',
    status: 'active',
    usage: 178
  },
  {
    id: 'EF003',
    name: 'Diesel - Vehicle',
    category: 'Transportation', 
    value: '2.68',
    unit: 'kgCO2e/L',
    source: 'GHG Protocol',
    year: '2022',
    lastUpdated: '2023-11-05',
    status: 'active',
    usage: 245
  },
  {
    id: 'EF001',
    name: 'Electricity - EU Mix',
    category: 'Energy',
    value: '0.275',
    unit: 'kgCO2e/kWh',
    source: 'European Environment Agency test 1 xyz98342',
    year: '2023',
    lastUpdated: '2023-10-15',
    status: 'active',
    usage: 156
  },
  {
    id: 'EF002',
    name: 'Natural Gas Combustion',
    category: 'Energy',
    value: '0.185',
    unit: 'kgCO2e/kWh',
    source: 'IPCC Guidelines',
    year: '2021',
    lastUpdated: '2023-09-22',
    status: 'active',
    usage: 89
  },
  {
    id: 'EF005',
    name: 'Paper Production - Recycled',
    category: 'Materials',
    value: '0.8',
    unit: 'kgCO2e/kg',
    source: 'Environmental Paper Network',
    year: '2022',
    lastUpdated: '2023-07-12',
    status: 'inactive',
    usage: 32
  },
  {
    id: 'EF006',
    name: 'Waste - Landfill',
    category: 'Waste',
    value: '0.58',
    unit: 'kgCO2e/kg',
    source: 'EPA',
    year: '2023',
    lastUpdated: '2023-10-01',
    status: 'active',
    usage: 67
  },
  {
    id: 'EF007',
    name: 'Water Supply',
    category: 'Water',
    value: '0.344',
    unit: 'kgCO2e/m³',
    source: 'Water Footprint Network',
    year: '2022',
    lastUpdated: '2023-09-15',
    status: 'active',
    usage: 54
  }
];

export const categories = [
  'All Categories',
  'Transportation',
  'Energy',
  'Materials',
  'Waste',
  'Water'
];

export const sourceData = [
  { id: 'DEFRA001', name: 'DEFRA 2023', year: '2023' },
  { id: 'GHG001', name: 'GHG Protocol', year: '2022' },
  { id: 'EEA001', name: 'European Environment Agency', year: '2023' },
  { id: 'IPCC001', name: 'IPCC Guidelines', year: '2021' },
  { id: 'EPN001', name: 'Environmental Paper Network', year: '2022' },
  { id: 'EPA001', name: 'EPA', year: '2023' },
  { id: 'WFN001', name: 'Water Footprint Network', year: '2022' }
];