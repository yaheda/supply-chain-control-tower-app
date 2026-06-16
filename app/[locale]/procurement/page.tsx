'use client';

import { useTranslations } from 'next-intl';
import AppShell from '@/components/layout/AppShell';
import ProcurementView from '@/components/procurement/ProcurementView';

export default function ProcurementPage() {
  const t = useTranslations('procurement');

  return (
    <AppShell title={t('title')} subtitle={t('subtitle')}>
      <ProcurementView />
    </AppShell>
  );
}
