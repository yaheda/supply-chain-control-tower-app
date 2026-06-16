'use client';

import { useTranslations } from 'next-intl';
import { suppliers } from '@/data/suppliers';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

const statusConfig = {
  reliable: { icon: CheckCircle2, color: 'text-[#22C55E]', bg: 'bg-[#22C55E]/10', label: { en: 'Reliable', fr: 'Fiable' } },
  delayed: { icon: AlertTriangle, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', label: { en: 'Delayed', fr: 'En retard' } },
  'at-risk': { icon: XCircle, color: 'text-[#EF4444]', bg: 'bg-[#EF4444]/10', label: { en: 'At Risk', fr: 'À risque' } },
};

export default function SupplierPerformanceChart() {
  const t = useTranslations('dashboard');

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[13px] font-semibold text-white">{t('supplierPerformance')}</p>
          <p className="text-[11px] text-[#6B7A99] mt-0.5">{t('onTimeDelivery')}</p>
        </div>
      </div>
      <div className="space-y-3">
        {suppliers.slice(0, 5).map((s) => {
          const cfg = statusConfig[s.status];
          const Icon = cfg.icon;
          const delayPct = s.currentLeadTime > s.normalLeadTime
            ? Math.round(((s.currentLeadTime - s.normalLeadTime) / s.normalLeadTime) * 100)
            : 0;

          return (
            <div key={s.id} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                <Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[12px] font-medium text-white truncate">{s.name}</p>
                  <span className="text-[11px] font-medium text-white ml-2 tabular-nums">{s.onTimeDeliveryRate}%</span>
                </div>
                <div className="h-1.5 bg-[#1E2330] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${s.onTimeDeliveryRate}%`,
                      backgroundColor: s.onTimeDeliveryRate >= 90 ? '#22C55E' : s.onTimeDeliveryRate >= 70 ? '#F59E0B' : '#EF4444',
                    }}
                  />
                </div>
                {delayPct > 0 && (
                  <p className="text-[10px] text-[#EF4444] mt-0.5">
                    +{delayPct}% lead time ({s.normalLeadTime}→{s.currentLeadTime}d)
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
