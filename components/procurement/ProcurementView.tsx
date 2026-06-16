'use client';

import { useTranslations, useLocale } from 'next-intl';
import { procurementRecommendations, budgetSummary, type ProcurementUrgency } from '@/data/procurement';
import { formatXAF } from '@/lib/format';
import { AlertTriangle, TrendingUp, ShoppingCart, Bot, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const urgencyConfig: Record<ProcurementUrgency, { label: { en: string; fr: string }; color: string; bg: string; border: string; icon: typeof AlertTriangle }> = {
  urgent: { label: { en: 'Urgent', fr: 'Urgent' }, color: 'text-[#EF4444]', bg: 'bg-[#EF4444]/10', border: 'border-[#EF4444]/30', icon: AlertTriangle },
  high: { label: { en: 'High', fr: 'Élevé' }, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/30', icon: TrendingUp },
  medium: { label: { en: 'Medium', fr: 'Moyen' }, color: 'text-[#3B7EF6]', bg: 'bg-[#3B7EF6]/10', border: 'border-[#3B7EF6]/30', icon: ShoppingCart },
  low: { label: { en: 'Low', fr: 'Faible' }, color: 'text-[#6B7A99]', bg: 'bg-[#6B7A99]/10', border: 'border-[#6B7A99]/30', icon: CheckCircle2 },
};

function BudgetBar({ allocated, total, locale }: { allocated: number; total: number; locale: string }) {
  const pct = Math.min((allocated / total) * 100, 100);
  const remaining = total - allocated;
  const t = useTranslations('procurement');

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] p-5 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#9B5CF6]" />
          <p className="text-[13px] font-semibold text-white">{t('monthlyBudget')}</p>
        </div>
        <p className="text-[13px] font-bold text-white">{formatXAF(total, locale)}</p>
      </div>

      <div className="h-2.5 bg-[#1E2330] rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#3B7EF6] to-[#9B5CF6] transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[12px]">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#3B7EF6] to-[#9B5CF6]" />
          <span className="text-[#6B7A99]">{t('budgetUsed')}: </span>
          <span className="text-white font-medium">{formatXAF(allocated, locale)}</span>
          <span className="text-[#6B7A99]">({pct.toFixed(0)}%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#1E2330]" />
          <span className="text-[#6B7A99]">{t('remaining')}: </span>
          <span className={remaining >= 0 ? 'text-[#22C55E] font-medium' : 'text-[#EF4444] font-medium'}>
            {formatXAF(remaining, locale)}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-[#6B7A99] mt-3 italic">{t('aiGenerated')}</p>
    </div>
  );
}

function ProcurementCard({
  rec,
  locale,
  index,
}: {
  rec: typeof procurementRecommendations[0];
  locale: string;
  index: number;
}) {
  const t = useTranslations('procurement');
  const cfg = urgencyConfig[rec.urgency];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className={cn(
        'bg-[#0F1117] rounded-xl border p-5 card-hover',
        cfg.border
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', cfg.bg)}>
            <Icon className={cn('w-4 h-4', cfg.color)} />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-white">
              {locale === 'fr' ? rec.productName.fr : rec.productName.en}
            </p>
            <p className="text-[11px] text-[#6B7A99]">{rec.supplier}</p>
          </div>
        </div>
        <span className={cn('text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full border', cfg.bg, cfg.color, cfg.border)}>
          {locale === 'fr' ? cfg.label.fr : cfg.label.en}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-[#161B26] rounded-lg p-3">
          <p className="text-[10px] text-[#6B7A99] uppercase tracking-wide mb-1">{t('recommended')}</p>
          <p className="text-[16px] font-bold text-white tabular-nums">{formatXAF(rec.totalCost, locale)}</p>
          <p className="text-[11px] text-[#6B7A99] mt-0.5">
            {rec.recommendedAmount.toLocaleString()} {locale === 'fr' ? 'unités' : rec.unit}
          </p>
        </div>
        {rec.daysUntilStockout !== null && (
          <div className="bg-[#161B26] rounded-lg p-3">
            <p className="text-[10px] text-[#6B7A99] uppercase tracking-wide mb-1">
              {locale === 'fr' ? 'Jours restants' : 'Days remaining'}
            </p>
            <p className={cn('text-[16px] font-bold tabular-nums', rec.daysUntilStockout <= 10 ? 'text-[#EF4444]' : rec.daysUntilStockout <= 20 ? 'text-[#F59E0B]' : 'text-white')}>
              {rec.daysUntilStockout}d
            </p>
          </div>
        )}
      </div>

      <div className="space-y-2.5">
        <div>
          <p className="text-[10px] text-[#6B7A99] uppercase tracking-wide mb-1">{t('reason')}</p>
          <p className="text-[12px] text-[#C0C8D8] leading-relaxed">
            {locale === 'fr' ? rec.reason.fr : rec.reason.en}
          </p>
        </div>
        <div className="border-t border-[#1E2330] pt-2.5">
          <p className="text-[10px] text-[#6B7A99] uppercase tracking-wide mb-1">{t('expectedImpact')}</p>
          <p className="text-[12px] text-[#22C55E] leading-relaxed font-medium">
            {locale === 'fr' ? rec.expectedImpact.fr : rec.expectedImpact.en}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProcurementView() {
  const t = useTranslations('procurement');
  const locale = useLocale();

  return (
    <div>
      <BudgetBar
        allocated={budgetSummary.allocated}
        total={budgetSummary.total}
        locale={locale}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {procurementRecommendations.map((rec, i) => (
          <ProcurementCard key={rec.id} rec={rec} locale={locale} index={i} />
        ))}
      </div>

      {/* Total summary */}
      <div className="mt-6 bg-[#0F1117] rounded-xl border border-[#3B7EF6]/20 p-5 flex items-center justify-between">
        <div>
          <p className="text-[12px] text-[#6B7A99]">{t('totalRecommended')}</p>
          <p className="text-[22px] font-bold text-white tabular-nums mt-0.5">
            {formatXAF(budgetSummary.allocated, locale)}
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#3B7EF6] hover:bg-[#2d6de4] text-white text-[13px] font-medium px-5 py-2.5 rounded-lg transition-colors">
          <CheckCircle2 className="w-4 h-4" />
          {t('approve')}
        </button>
      </div>
    </div>
  );
}
