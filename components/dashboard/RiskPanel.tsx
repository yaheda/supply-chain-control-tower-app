'use client';

import { useTranslations, useLocale } from 'next-intl';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const riskKeys = ['riceStockout', 'supplierDelay', 'customerChurn', 'revenueConcentration', 'marginCompression', 'workingCapital'] as const;

export default function RiskPanel() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#EF4444]/20 p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#EF4444]/10 flex items-center justify-center">
            <AlertTriangle className="w-3.5 h-3.5 text-[#EF4444]" />
          </div>
          <p className="text-[13px] font-semibold text-white">{t('dashboard.topRisks')}</p>
        </div>
        <Link href={`/${locale}/copilot`} className="flex items-center gap-1 text-[11px] text-[#6B7A99] hover:text-[#3B7EF6] transition-colors">
          {t('dashboard.viewAll')} <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="space-y-2.5">
        {riskKeys.slice(0, 4).map((key, i) => (
          <div key={key} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#161B26] border border-[#1E2330] hover:border-[#EF4444]/20 transition-colors">
            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${i < 2 ? 'bg-[#EF4444]' : 'bg-[#F59E0B]'}`} />
            <p className="text-[12px] text-[#C0C8D8] leading-relaxed">{t(`risks.${key}`)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
