'use client';

import { useTranslations } from 'next-intl';
import AppShell from '@/components/layout/AppShell';
import KPICard from '@/components/dashboard/KPICard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import RegionSalesChart from '@/components/dashboard/RegionSalesChart';
import TopProductsChart from '@/components/dashboard/TopProductsChart';
import SupplierPerformanceChart from '@/components/dashboard/SupplierPerformanceChart';
import InventoryHealthChart from '@/components/dashboard/InventoryHealthChart';
import RiskPanel from '@/components/dashboard/RiskPanel';
import OpportunityPanel from '@/components/dashboard/OpportunityPanel';
import AIInsightsPanel from '@/components/dashboard/AIInsightsPanel';
import {
  DollarSign, Package, AlertTriangle, ShoppingCart, Archive, Warehouse,
} from 'lucide-react';

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const tk = useTranslations('kpi');

  return (
    <AppShell
      title={t('title')}
      subtitle={t('subtitle')}
    >
      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <KPICard
          title={tk('revenue')}
          value="72M XAF"
          change={3.2}
          changeLabel={tk('vsLastMonth')}
          icon={DollarSign}
          variant="default"
        />
        <KPICard
          title={tk('inventoryValue')}
          value="240M XAF"
          change={22}
          changeLabel={tk('vsLastMonth')}
          icon={Package}
          variant="warning"
        />
        <KPICard
          title={tk('stockoutRisks')}
          value="7"
          subtitle="3 critical"
          icon={AlertTriangle}
          variant="critical"
        />
        <KPICard
          title={tk('procurementAlerts')}
          value="12"
          subtitle="5 urgent"
          icon={ShoppingCart}
          variant="warning"
        />
        <KPICard
          title={tk('deadStock')}
          value="12M XAF"
          subtitle="3 products"
          icon={Archive}
          variant="critical"
        />
        <KPICard
          title={tk('warehouses')}
          value="4"
          subtitle={`${tk('active')}`}
          icon={Warehouse}
          variant="success"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <RevenueChart />
        <RegionSalesChart />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <TopProductsChart />
        <SupplierPerformanceChart />
      </div>

      {/* Panels Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <RiskPanel />
        <OpportunityPanel />
        <AIInsightsPanel />
      </div>
    </AppShell>
  );
}
