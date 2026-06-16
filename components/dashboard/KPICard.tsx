'use client';

import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  variant?: 'default' | 'critical' | 'warning' | 'success';
  className?: string;
}

export default function KPICard({
  title, value, subtitle, change, changeLabel, icon: Icon, variant = 'default', className,
}: KPICardProps) {
  const variantStyles = {
    default: { border: 'border-[#1E2330]', iconBg: 'bg-[#161B26]', iconColor: 'text-[#3B7EF6]', glow: '' },
    critical: { border: 'border-[#EF4444]/30', iconBg: 'bg-[#EF4444]/10', iconColor: 'text-[#EF4444]', glow: 'shadow-[#EF4444]/5' },
    warning: { border: 'border-[#F59E0B]/30', iconBg: 'bg-[#F59E0B]/10', iconColor: 'text-[#F59E0B]', glow: 'shadow-[#F59E0B]/5' },
    success: { border: 'border-[#22C55E]/30', iconBg: 'bg-[#22C55E]/10', iconColor: 'text-[#22C55E]', glow: '' },
  };
  const s = variantStyles[variant];

  return (
    <div className={cn(
      'bg-[#0F1117] rounded-xl border p-5 card-hover cursor-default',
      s.border,
      s.glow && `shadow-lg ${s.glow}`,
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-[12px] text-[#6B7A99] font-medium leading-none">{title}</p>
        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', s.iconBg)}>
          <Icon className={cn('w-3.5 h-3.5', s.iconColor)} />
        </div>
      </div>

      <p className="text-2xl font-bold text-white tabular-nums leading-none mb-1">{value}</p>

      {subtitle && (
        <p className="text-[11px] text-[#6B7A99] mt-1">{subtitle}</p>
      )}

      {change !== undefined && (
        <div className="flex items-center gap-1 mt-2">
          {change >= 0 ? (
            <TrendingUp className="w-3 h-3 text-[#22C55E]" />
          ) : (
            <TrendingDown className="w-3 h-3 text-[#EF4444]" />
          )}
          <span className={cn('text-[11px] font-medium', change >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]')}>
            {change >= 0 ? '+' : ''}{change.toFixed(1)}%
          </span>
          {changeLabel && <span className="text-[11px] text-[#6B7A99]">{changeLabel}</span>}
        </div>
      )}
    </div>
  );
}
