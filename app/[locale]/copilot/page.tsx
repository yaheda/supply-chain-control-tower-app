'use client';

import { useTranslations } from 'next-intl';
import AppShell from '@/components/layout/AppShell';
import CopilotInterface from '@/components/copilot/CopilotInterface';

export default function CopilotPage() {
  const t = useTranslations('copilot');

  return (
    <AppShell title={t('title')} subtitle={t('subtitle')}>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <CopilotInterface />
      </div>
    </AppShell>
  );
}
