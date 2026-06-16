'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Bot, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const insights = [
  {
    en: 'Rice inventory will deplete before next shipment arrives. Place emergency order today to prevent 5.5M XAF revenue loss.',
    fr: 'Le stock de riz sera épuisé avant l\'arrivée de la prochaine livraison. Passer une commande urgente aujourd\'hui pour éviter 5,5M XAF de perte.',
    type: 'critical' as const,
  },
  {
    en: 'Cooking Oil demand is accelerating at +35%. Current stock covers only 24 days. Recommend increasing reorder frequency.',
    fr: 'La demande d\'huile de cuisson s\'accélère à +35%. Le stock actuel couvre seulement 24 jours. Recommande d\'augmenter la fréquence de réapprovisionnement.',
    type: 'opportunity' as const,
  },
  {
    en: 'Ramadan demand surge expected in 30 days. Pre-buy Rice, Sugar, and Cooking Oil now at favorable prices.',
    fr: 'Hausse de la demande du Ramadan attendue dans 30 jours. Pré-acheter du riz, sucre et huile de cuisson maintenant à des prix favorables.',
    type: 'insight' as const,
  },
];

const typeStyles = {
  critical: 'border-l-[#EF4444] bg-[#EF4444]/5',
  opportunity: 'border-l-[#22C55E] bg-[#22C55E]/5',
  insight: 'border-l-[#9B5CF6] bg-[#9B5CF6]/5',
};

export default function AIInsightsPanel() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#9B5CF6]/20 p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#9B5CF6]/10 flex items-center justify-center ai-glow">
            <Bot className="w-3.5 h-3.5 text-[#9B5CF6]" />
          </div>
          <p className="text-[13px] font-semibold text-white">{t('dashboard.aiInsights')}</p>
        </div>
        <Link href={`/${locale}/copilot`} className="flex items-center gap-1 text-[11px] text-[#9B5CF6] hover:text-[#7c3aed] transition-colors">
          {locale === 'fr' ? 'Ouvrir Copilote' : 'Open Copilot'} <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="space-y-2.5">
        {insights.map((insight, i) => (
          <div
            key={i}
            className={`border-l-2 pl-3 py-1 rounded-r-lg ${typeStyles[insight.type]}`}
          >
            <p className="text-[12px] text-[#C0C8D8] leading-relaxed">
              {locale === 'fr' ? insight.fr : insight.en}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
