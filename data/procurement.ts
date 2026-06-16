export type ProcurementUrgency = 'urgent' | 'high' | 'medium' | 'low';

export interface ProcurementRecommendation {
  id: string;
  productName: { en: string; fr: string };
  urgency: ProcurementUrgency;
  recommendedAmount: number;
  unit: string;
  totalCost: number;
  supplier: string;
  reason: { en: string; fr: string };
  expectedImpact: { en: string; fr: string };
  daysUntilStockout: number | null;
  scenarioTag?: string;
}

export const monthlyBudget = 40_000_000;

// Scenario 17: Procurement prioritization with 40M XAF budget
export const procurementRecommendations: ProcurementRecommendation[] = [
  // Scenario 1: Rice stockout
  {
    id: 'proc-001',
    productName: { en: 'Rice 25kg', fr: 'Riz 25kg' },
    urgency: 'urgent',
    recommendedAmount: 3000,
    unit: 'bags',
    totalCost: 18_000_000,
    supplier: 'Global Rice Imports',
    reason: {
      en: 'Stockout expected in 8 days. Current stock: 1,200 bags at 150/day consumption. Supplier lead time: 34 days — emergency air freight required.',
      fr: 'Rupture de stock prévue dans 8 jours. Stock actuel : 1 200 sacs à 150/jour. Délai fournisseur : 34 jours — fret aérien d\'urgence requis.',
    },
    expectedImpact: {
      en: 'Prevent 5.5M XAF in lost revenue. Maintain supply to top 3 customers.',
      fr: 'Éviter 5,5M XAF de chiffre d\'affaires perdu. Maintenir l\'approvisionnement des 3 meilleurs clients.',
    },
    daysUntilStockout: 8,
    scenarioTag: 'stockout',
  },
  // Scenario 7: Cooking Oil growing demand
  {
    id: 'proc-002',
    productName: { en: 'Cooking Oil 5L', fr: 'Huile de cuisson 5L' },
    urgency: 'high',
    recommendedAmount: 1200,
    unit: 'cartons',
    totalCost: 10_000_000,
    supplier: 'Palm Gold Industries',
    reason: {
      en: 'Demand up 35% over 60 days. Current stock of 24 days may not cover accelerating consumption. Lock in current favorable pricing.',
      fr: 'Demande en hausse de 35% sur 60 jours. Le stock actuel de 24 jours peut ne pas couvrir la consommation accélérée. Profiter des prix actuels favorables.',
    },
    expectedImpact: {
      en: 'Capture 3.2M XAF in additional revenue. Maintain service levels during demand peak.',
      fr: 'Capter 3,2M XAF de chiffre d\'affaires supplémentaire. Maintenir les niveaux de service pendant le pic de demande.',
    },
    daysUntilStockout: 24,
    scenarioTag: 'opportunity',
  },
  // Sugar replenishment
  {
    id: 'proc-003',
    productName: { en: 'Sugar 50kg', fr: 'Sucre 50kg' },
    urgency: 'high',
    recommendedAmount: 1500,
    unit: 'bags',
    totalCost: 7_000_000,
    supplier: 'Agro Milling',
    reason: {
      en: 'Douala stock at 12 days, Bafoussam at 9 days critical. Combined reorder covers 3 weeks at current consumption rates.',
      fr: 'Stock Douala à 12 jours, Bafoussam à 9 jours critique. La commande combinée couvre 3 semaines aux taux de consommation actuels.',
    },
    expectedImpact: {
      en: 'Prevent potential 2.1M XAF revenue loss across two warehouses.',
      fr: 'Éviter une perte potentielle de 2,1M XAF de chiffre d\'affaires sur deux entrepôts.',
    },
    daysUntilStockout: 9,
    scenarioTag: 'risk',
  },
  // Scenario 12: Palm Oil price opportunity
  {
    id: 'proc-004',
    productName: { en: 'Palm Oil', fr: 'Huile de palme' },
    urgency: 'medium',
    recommendedAmount: 200,
    unit: 'barrels',
    totalCost: 5_000_000,
    supplier: 'Palm Gold Industries',
    reason: {
      en: 'Current price 12% below 6-month average at 850 XAF/L. Building forward stock at this price will reduce COGS. Price window expected to close in 2 weeks.',
      fr: 'Prix actuel 12% sous la moyenne des 6 derniers mois à 850 XAF/L. Constituer un stock à l\'avance à ce prix réduira le coût des marchandises vendues. La fenêtre de prix devrait se fermer dans 2 semaines.',
    },
    expectedImpact: {
      en: 'Save approximately 600K XAF in procurement costs versus buying at normal pricing.',
      fr: 'Économiser environ 600K XAF en coûts d\'approvisionnement par rapport à un achat au prix normal.',
    },
    daysUntilStockout: 22,
    scenarioTag: 'opportunity',
  },
  // Maize Flour transfer + top-up
  {
    id: 'proc-005',
    productName: { en: 'Maize Flour', fr: 'Farine de maïs' },
    urgency: 'medium',
    recommendedAmount: 400,
    unit: 'bags',
    totalCost: 2_400_000,
    supplier: 'Agro Milling',
    reason: {
      en: 'Garoua warehouse at 18 days with no inter-warehouse transfer feasible. Direct replenishment recommended.',
      fr: 'L\'entrepôt de Garoua est à 18 jours sans transfert entre entrepôts possible. Réapprovisionnement direct recommandé.',
    },
    expectedImpact: {
      en: 'Maintain Northern region service levels. Prevent customer defection to competitors.',
      fr: 'Maintenir les niveaux de service en région Nord. Prévenir la défection des clients vers la concurrence.',
    },
    daysUntilStockout: 18,
    scenarioTag: 'risk',
  },
];

export const budgetSummary = {
  total: monthlyBudget,
  allocated: procurementRecommendations.reduce((sum, r) => sum + r.totalCost, 0),
  get remaining() { return this.total - this.allocated; },
};
