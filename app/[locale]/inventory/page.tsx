'use client';

import { useTranslations } from 'next-intl';
import AppShell from '@/components/layout/AppShell';
import InventoryTable from '@/components/inventory/InventoryTable';

export default function InventoryPage() {
  const t = useTranslations('inventory');

  return (
    <AppShell title={t('title')} subtitle={t('subtitle')}>
      <InventoryTable />
    </AppShell>
  );
}
