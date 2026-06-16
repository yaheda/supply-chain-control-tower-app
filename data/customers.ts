export type CustomerStatus = 'active' | 'at-risk' | 'churning' | 'new';

export interface Customer {
  id: string;
  name: string;
  type: string;
  region: string;
  monthlyRevenue: number;
  revenueShare: number;
  change: number;
  status: CustomerStatus;
  lastOrder: string;
  orderFrequency: string;
}

export const customers: Customer[] = [
  // Scenario 6: Revenue Concentration — top 3 = 65%
  {
    id: 'cust-001',
    name: 'Carrefour Cameroon',
    type: 'Retail Chain',
    region: 'Douala',
    monthlyRevenue: 18_000_000,
    revenueShare: 25,
    change: +4.2,
    status: 'active',
    lastOrder: '2025-05-15',
    orderFrequency: 'Weekly',
  },
  {
    id: 'cust-002',
    name: 'Santa Lucia Supermarché',
    type: 'Supermarket',
    region: 'Yaoundé',
    monthlyRevenue: 12_960_000,
    revenueShare: 18,
    change: +2.1,
    status: 'active',
    lastOrder: '2025-05-14',
    orderFrequency: 'Weekly',
  },
  // Scenario 5: Customer Churn — Regional Distributor A down 45%
  {
    id: 'cust-003',
    name: 'Regional Distributor A',
    type: 'Distributor',
    region: 'Douala',
    monthlyRevenue: 7_200_000,
    revenueShare: 10,
    change: -45.0,
    status: 'churning',
    lastOrder: '2025-04-28',
    orderFrequency: 'Irregular',
  },
  {
    id: 'cust-004',
    name: 'Hotel & Restaurant Group X',
    type: 'HoReCa',
    region: 'Yaoundé',
    monthlyRevenue: 5_400_000,
    revenueShare: 7.5,
    change: +8.3,
    status: 'active',
    lastOrder: '2025-05-16',
    orderFrequency: 'Bi-weekly',
  },
  {
    id: 'cust-005',
    name: 'North Star Trading',
    type: 'Wholesaler',
    region: 'Garoua',
    monthlyRevenue: 4_320_000,
    revenueShare: 6,
    change: -38.0,
    status: 'at-risk',
    lastOrder: '2025-05-02',
    orderFrequency: 'Monthly',
  },
  {
    id: 'cust-006',
    name: 'Marché Central Bafoussam',
    type: 'Market',
    region: 'Bafoussam',
    monthlyRevenue: 3_600_000,
    revenueShare: 5,
    change: +12.5,
    status: 'active',
    lastOrder: '2025-05-13',
    orderFrequency: 'Weekly',
  },
  {
    id: 'cust-007',
    name: 'Regional Distributor B',
    type: 'Distributor',
    region: 'Yaoundé',
    monthlyRevenue: 3_240_000,
    revenueShare: 4.5,
    change: -8.2,
    status: 'at-risk',
    lastOrder: '2025-05-09',
    orderFrequency: 'Bi-weekly',
  },
  {
    id: 'cust-008',
    name: 'Ets. Douanla & Fils',
    type: 'Wholesaler',
    region: 'Bafoussam',
    monthlyRevenue: 2_880_000,
    revenueShare: 4,
    change: +6.7,
    status: 'active',
    lastOrder: '2025-05-12',
    orderFrequency: 'Weekly',
  },
];

// Scenario 6 metric
export const revenueConcentration = {
  top3Share: 65,
  top5Share: 76,
  top10Share: 89,
};
