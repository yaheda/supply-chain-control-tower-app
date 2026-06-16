'use client';

import { useTranslations } from 'next-intl';
import AppShell from '@/components/layout/AppShell';
import ExecutiveReport from '@/components/report/ExecutiveReport';

export default function ReportPage() {
  const t = useTranslations('report');

  return (
    <AppShell title={t('title')} subtitle={t('subtitle')}>
      <ExecutiveReport />
    </AppShell>
  );
}
