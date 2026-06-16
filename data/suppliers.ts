export type SupplierStatus = 'reliable' | 'delayed' | 'at-risk';

export interface Supplier {
  id: string;
  name: string;
  country: string;
  products: string[];
  normalLeadTime: number;
  currentLeadTime: number;
  onTimeDeliveryRate: number;
  concentrationShare: number;
  monthlyPurchases: number;
  status: SupplierStatus;
  lastDelivery: string;
}

export const suppliers: Supplier[] = [
  // Scenario 2: Supplier Delay — Global Rice Imports
  {
    id: 'sup-001',
    name: 'Global Rice Imports',
    country: 'Thailand',
    products: ['Rice 25kg'],
    normalLeadTime: 21,
    currentLeadTime: 34,
    onTimeDeliveryRate: 62,
    concentrationShare: 85,
    monthlyPurchases: 18_500_000,
    status: 'delayed',
    lastDelivery: '2025-05-08',
  },
  // Scenario 13: Supplier Concentration (85% rice from GRI above)
  {
    id: 'sup-002',
    name: 'Agro Milling',
    country: 'Cameroon',
    products: ['Flour', 'Sugar 50kg', 'Maize Flour'],
    normalLeadTime: 14,
    currentLeadTime: 14,
    onTimeDeliveryRate: 94,
    concentrationShare: 100,
    monthlyPurchases: 9_200_000,
    status: 'reliable',
    lastDelivery: '2025-05-14',
  },
  {
    id: 'sup-003',
    name: 'Palm Gold Industries',
    country: 'Cameroon',
    products: ['Palm Oil', 'Cooking Oil 5L'],
    normalLeadTime: 10,
    currentLeadTime: 10,
    onTimeDeliveryRate: 97,
    concentrationShare: 100,
    monthlyPurchases: 7_400_000,
    status: 'reliable',
    lastDelivery: '2025-05-16',
  },
  {
    id: 'sup-004',
    name: 'Fresh Harvest Farms',
    country: 'Cameroon',
    products: ['Tomato Paste Standard', 'Tomato Paste Premium'],
    normalLeadTime: 7,
    currentLeadTime: 18,
    onTimeDeliveryRate: 55,
    concentrationShare: 100,
    monthlyPurchases: 2_100_000,
    status: 'at-risk',
    lastDelivery: '2025-04-22',
  },
  {
    id: 'sup-005',
    name: 'Prime Packaging',
    country: 'Nigeria',
    products: ['Packaging Materials'],
    normalLeadTime: 30,
    currentLeadTime: 32,
    onTimeDeliveryRate: 78,
    concentrationShare: 100,
    monthlyPurchases: 850_000,
    status: 'reliable',
    lastDelivery: '2025-05-01',
  },
];

export const supplierPerformanceHistory = [
  { month: 'Jan', globalRice: 75, agroMilling: 95, palmGold: 98, freshHarvest: 70 },
  { month: 'Feb', globalRice: 72, agroMilling: 93, palmGold: 97, freshHarvest: 68 },
  { month: 'Mar', globalRice: 70, agroMilling: 94, palmGold: 98, freshHarvest: 60 },
  { month: 'Apr', globalRice: 65, agroMilling: 95, palmGold: 97, freshHarvest: 55 },
  { month: 'May', globalRice: 62, agroMilling: 94, palmGold: 97, freshHarvest: 55 },
];
