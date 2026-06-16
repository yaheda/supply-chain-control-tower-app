'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const oppKeys = ['cookingOil', 'palmOil', 'northernRegion', 'ramadan', 'premiumRice'] as const;

export default function OpportunityPanel() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#22C55E]/20 p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#F0B429]/10 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#F0B429]" />
          </div>
          <p className="text-[13px] font-semibold text-white">{t('dashboard.topOpportunities')}</p>
        </div>
        <Link href={`/${locale}/copilot`} className="flex items-center gap-1 text-[11px] text-[#6B7A99] hover:text-[#3B7EF6] transition-colors">
          {t('dashboard.viewAll')} <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="space-y-2.5">
        {oppKeys.slice(0, 4).map((key) => (
          <div key={key} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#161B26] border border-[#1E2330] hover:border-[#22C55E]/20 transition-colors">
            <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-[#22C55E]" />
            <p className="text-[12px] text-[#C0C8D8] leading-relaxed">{t(`opportunities.${key}`)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
