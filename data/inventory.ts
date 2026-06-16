export type RiskLevel = 'critical' | 'warning' | 'healthy' | 'dead' | 'excess';
export type ActionType = 'orderNow' | 'watch' | 'reduce' | 'liquidate' | 'transfer' | 'normal' | 'buyMore';

export interface InventoryItem {
  id: string;
  productName: { en: string; fr: string };
  warehouse: string;
  warehouseId: string;
  currentStock: number;
  unit: string;
  dailyConsumption: number;
  daysRemaining: number;
  riskLevel: RiskLevel;
  inventoryValue: number;
  action: ActionType;
  margin: number;
  lastRestocked: string;
  supplier: string;
}

export const inventoryItems: InventoryItem[] = [
  // CRITICAL — Rice stockout scenario (Scenario 1)
  {
    id: 'inv-001',
    productName: { en: 'Rice 25kg', fr: 'Riz 25kg' },
    warehouse: 'Douala Central',
    warehouseId: 'DL',
    currentStock: 1200,
    unit: 'bags',
    dailyConsumption: 150,
    daysRemaining: 8,
    riskLevel: 'critical',
    inventoryValue: 14_400_000,
    action: 'orderNow',
    margin: 12.4,
    lastRestocked: '2025-04-28',
    supplier: 'Global Rice Imports',
  },
  // CRITICAL — Dead stock (Scenario 10)
  {
    id: 'inv-002',
    productName: { en: 'Tomato Paste Premium', fr: 'Concentré de tomate Premium' },
    warehouse: 'Douala Central',
    warehouseId: 'DL',
    currentStock: 840,
    unit: 'cartons',
    dailyConsumption: 0,
    daysRemaining: 999,
    riskLevel: 'dead',
    inventoryValue: 3_200_000,
    action: 'liquidate',
    margin: -5.2,
    lastRestocked: '2025-01-12',
    supplier: 'Fresh Harvest Farms',
  },
  // WARNING — Sugar (approaching risk)
  {
    id: 'inv-003',
    productName: { en: 'Sugar 50kg', fr: 'Sucre 50kg' },
    warehouse: 'Douala Central',
    warehouseId: 'DL',
    currentStock: 1800,
    unit: 'bags',
    dailyConsumption: 152,
    daysRemaining: 12,
    riskLevel: 'warning',
    inventoryValue: 9_900_000,
    action: 'watch',
    margin: 14.1,
    lastRestocked: '2025-05-10',
    supplier: 'Agro Milling',
  },
  // EXCESS — Flour overstocked (Scenario 4)
  {
    id: 'inv-004',
    productName: { en: 'Flour', fr: 'Farine' },
    warehouse: 'Bafoussam Regional',
    warehouseId: 'BA',
    currentStock: 5640,
    unit: 'bags',
    dailyConsumption: 60,
    daysRemaining: 94,
    riskLevel: 'excess',
    inventoryValue: 18_000_000,
    action: 'reduce',
    margin: 9.8,
    lastRestocked: '2025-04-05',
    supplier: 'Agro Milling',
  },
  // HEALTHY — Cooking oil growing fast (Scenario 7)
  {
    id: 'inv-005',
    productName: { en: 'Cooking Oil 5L', fr: 'Huile de cuisson 5L' },
    warehouse: 'Yaoundé Regional',
    warehouseId: 'YA',
    currentStock: 2250,
    unit: 'cartons',
    dailyConsumption: 50,
    daysRemaining: 45,
    riskLevel: 'healthy',
    inventoryValue: 16_875_000,
    action: 'buyMore',
    margin: 18.6,
    lastRestocked: '2025-05-15',
    supplier: 'Palm Gold Industries',
  },
  // WARNING — Palm Oil (opportunity, Scenario 12)
  {
    id: 'inv-006',
    productName: { en: 'Palm Oil', fr: 'Huile de palme' },
    warehouse: 'Garoua Regional',
    warehouseId: 'GA',
    currentStock: 680,
    unit: 'barrels',
    dailyConsumption: 31,
    daysRemaining: 22,
    riskLevel: 'warning',
    inventoryValue: 8_160_000,
    action: 'buyMore',
    margin: 16.2,
    lastRestocked: '2025-05-02',
    supplier: 'Palm Gold Industries',
  },
  // HEALTHY — Tomato Paste Standard
  {
    id: 'inv-007',
    productName: { en: 'Tomato Paste Standard', fr: 'Concentré de tomate Standard' },
    warehouse: 'Douala Central',
    warehouseId: 'DL',
    currentStock: 1920,
    unit: 'cartons',
    dailyConsumption: 55,
    daysRemaining: 35,
    riskLevel: 'healthy',
    inventoryValue: 7_680_000,
    action: 'normal',
    margin: 15.3,
    lastRestocked: '2025-05-08',
    supplier: 'Fresh Harvest Farms',
  },
  // WARNING — Maize Flour (low in Garoua, Scenario 8)
  {
    id: 'inv-008',
    productName: { en: 'Maize Flour', fr: 'Farine de maïs' },
    warehouse: 'Garoua Regional',
    warehouseId: 'GA',
    currentStock: 320,
    unit: 'bags',
    dailyConsumption: 18,
    daysRemaining: 18,
    riskLevel: 'warning',
    inventoryValue: 1_920_000,
    action: 'transfer',
    margin: 11.7,
    lastRestocked: '2025-04-20',
    supplier: 'Agro Milling',
  },
  // HEALTHY — Rice 25kg Yaoundé
  {
    id: 'inv-009',
    productName: { en: 'Rice 25kg', fr: 'Riz 25kg' },
    warehouse: 'Yaoundé Regional',
    warehouseId: 'YA',
    currentStock: 2400,
    unit: 'bags',
    dailyConsumption: 80,
    daysRemaining: 30,
    riskLevel: 'healthy',
    inventoryValue: 28_800_000,
    action: 'normal',
    margin: 11.9,
    lastRestocked: '2025-05-12',
    supplier: 'Global Rice Imports',
  },
  // EXCESS — Flour Douala (Scenario 8 warehouse imbalance)
  {
    id: 'inv-010',
    productName: { en: 'Flour', fr: 'Farine' },
    warehouse: 'Douala Central',
    warehouseId: 'DL',
    currentStock: 4200,
    unit: 'bags',
    dailyConsumption: 85,
    daysRemaining: 49,
    riskLevel: 'excess',
    inventoryValue: 13_440_000,
    action: 'transfer',
    margin: 9.5,
    lastRestocked: '2025-04-18',
    supplier: 'Agro Milling',
  },
  // CRITICAL — Sugar Bafoussam
  {
    id: 'inv-011',
    productName: { en: 'Sugar 50kg', fr: 'Sucre 50kg' },
    warehouse: 'Bafoussam Regional',
    warehouseId: 'BA',
    currentStock: 390,
    unit: 'bags',
    dailyConsumption: 42,
    daysRemaining: 9,
    riskLevel: 'critical',
    inventoryValue: 2_145_000,
    action: 'orderNow',
    margin: 13.8,
    lastRestocked: '2025-04-30',
    supplier: 'Agro Milling',
  },
  // HEALTHY — Cooking Oil Douala
  {
    id: 'inv-012',
    productName: { en: 'Cooking Oil 5L', fr: 'Huile de cuisson 5L' },
    warehouse: 'Douala Central',
    warehouseId: 'DL',
    currentStock: 1650,
    unit: 'cartons',
    dailyConsumption: 68,
    daysRemaining: 24,
    riskLevel: 'warning',
    inventoryValue: 12_375_000,
    action: 'watch',
    margin: 18.1,
    lastRestocked: '2025-05-05',
    supplier: 'Palm Gold Industries',
  },
];

export const inventoryHealthSummary = [
  { status: 'Healthy', count: 4, value: 65_855_000, color: '#22C55E' },
  { status: 'Warning', count: 4, value: 32_035_000, color: '#F59E0B' },
  { status: 'Critical', count: 2, value: 16_545_000, color: '#EF4444' },
  { status: 'Excess', count: 2, value: 31_440_000, color: '#9B5CF6' },
  { status: 'Dead Stock', count: 1, value: 3_200_000, color: '#6B7A99' },
];
