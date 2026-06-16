'use client';

import { useState, useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Search, ArrowUpDown, Package } from 'lucide-react';
import { inventoryItems, type RiskLevel } from '@/data/inventory';
import { formatXAF, formatNumber_locale } from '@/lib/format';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

type Filter = 'all' | RiskLevel;

const riskConfig: Record<RiskLevel, { label: { en: string; fr: string }; bg: string; text: string; border: string; dot: string }> = {
  critical: {
    label: { en: 'Critical', fr: 'Critique' },
    bg: 'bg-[#EF4444]/10',
    text: 'text-[#EF4444]',
    border: 'border-[#EF4444]/30',
    dot: 'bg-[#EF4444]',
  },
  warning: {
    label: { en: 'Warning', fr: 'Attention' },
    bg: 'bg-[#F59E0B]/10',
    text: 'text-[#F59E0B]',
    border: 'border-[#F59E0B]/30',
    dot: 'bg-[#F59E0B]',
  },
  healthy: {
    label: { en: 'Healthy', fr: 'Sain' },
    bg: 'bg-[#22C55E]/10',
    text: 'text-[#22C55E]',
    border: 'border-[#22C55E]/30',
    dot: 'bg-[#22C55E]',
  },
  dead: {
    label: { en: 'Dead Stock', fr: 'Dormant' },
    bg: 'bg-[#6B7A99]/10',
    text: 'text-[#6B7A99]',
    border: 'border-[#6B7A99]/30',
    dot: 'bg-[#6B7A99]',
  },
  excess: {
    label: { en: 'Excess', fr: 'Excédent' },
    bg: 'bg-[#9B5CF6]/10',
    text: 'text-[#9B5CF6]',
    border: 'border-[#9B5CF6]/30',
    dot: 'bg-[#9B5CF6]',
  },
};

const actionConfig: Record<string, { label: { en: string; fr: string }; color: string }> = {
  orderNow: { label: { en: 'Order Now', fr: 'Commander' }, color: 'text-[#EF4444]' },
  watch: { label: { en: 'Monitor', fr: 'Surveiller' }, color: 'text-[#F59E0B]' },
  reduce: { label: { en: 'Reduce Orders', fr: 'Réduire' }, color: 'text-[#9B5CF6]' },
  liquidate: { label: { en: 'Liquidate', fr: 'Liquider' }, color: 'text-[#6B7A99]' },
  transfer: { label: { en: 'Transfer', fr: 'Transférer' }, color: 'text-[#F59E0B]' },
  normal: { label: { en: 'Normal', fr: 'Normal' }, color: 'text-[#22C55E]' },
  buyMore: { label: { en: 'Buy More', fr: 'Acheter plus' }, color: 'text-[#06D6D6]' },
};

function StockBar({ daysRemaining, riskLevel }: { daysRemaining: number; riskLevel: RiskLevel }) {
  const maxDays = 60;
  const pct = Math.min((daysRemaining / maxDays) * 100, 100);
  const colors = {
    critical: '#EF4444',
    warning: '#F59E0B',
    healthy: '#22C55E',
    dead: '#6B7A99',
    excess: '#9B5CF6',
  };
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 h-1.5 bg-[#1E2330] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: colors[riskLevel] }}
        />
      </div>
      <span className="text-[12px] font-medium text-white tabular-nums w-8 text-right">
        {daysRemaining === 999 ? '—' : daysRemaining}d
      </span>
    </div>
  );
}

export default function InventoryTable() {
  const t = useTranslations('inventory');
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'daysRemaining' | 'inventoryValue' | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    let items = inventoryItems;

    if (filter !== 'all') {
      items = items.filter((i) => i.riskLevel === filter);
    }

    if (search) {
      const s = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.productName.en.toLowerCase().includes(s) ||
          i.productName.fr.toLowerCase().includes(s) ||
          i.warehouse.toLowerCase().includes(s) ||
          i.supplier.toLowerCase().includes(s)
      );
    }

    if (sortField) {
      items = [...items].sort((a, b) => {
        const av = a[sortField];
        const bv = b[sortField];
        return sortDir === 'asc' ? av - bv : bv - av;
      });
    } else {
      // Default sort by risk severity
      const riskOrder: Record<RiskLevel, number> = { critical: 0, dead: 1, warning: 2, excess: 3, healthy: 4 };
      items = [...items].sort((a, b) => riskOrder[a.riskLevel] - riskOrder[b.riskLevel]);
    }

    return items;
  }, [filter, search, sortField, sortDir]);

  const counts = useMemo(() => ({
    all: inventoryItems.length,
    critical: inventoryItems.filter((i) => i.riskLevel === 'critical').length,
    warning: inventoryItems.filter((i) => i.riskLevel === 'warning').length,
    healthy: inventoryItems.filter((i) => i.riskLevel === 'healthy').length,
    dead: inventoryItems.filter((i) => i.riskLevel === 'dead').length,
    excess: inventoryItems.filter((i) => i.riskLevel === 'excess').length,
  }), []);

  function toggleSort(field: 'daysRemaining' | 'inventoryValue') {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  }

  const filterButtons: { key: Filter; labelKey: string; count: number }[] = [
    { key: 'all', labelKey: 'filterAll', count: counts.all },
    { key: 'critical', labelKey: 'filterCritical', count: counts.critical },
    { key: 'warning', labelKey: 'filterWarning', count: counts.warning },
    { key: 'healthy', labelKey: 'filterHealthy', count: counts.healthy },
  ];

  const totalValue = inventoryItems.reduce((s, i) => s + i.inventoryValue, 0);

  return (
    <div>
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: t('totalItems'), value: counts.all, color: 'text-white' },
          { label: t('criticalItems'), value: counts.critical, color: 'text-[#EF4444]' },
          { label: t('warningItems'), value: counts.warning, color: 'text-[#F59E0B]' },
          { label: t('totalValue'), value: formatXAF(totalValue, locale), color: 'text-[#3B7EF6]' },
        ].map((stat) => (
          <div key={stat.label} className="bg-[#0F1117] rounded-xl border border-[#1E2330] px-4 py-3">
            <p className="text-[11px] text-[#6B7A99] mb-1">{stat.label}</p>
            <p className={`text-[18px] font-bold tabular-nums ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center rounded-lg overflow-hidden border border-[#1E2330] bg-[#0F1117]">
          {filterButtons.map(({ key, labelKey, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={cn(
                'px-3 py-2 text-[12px] font-medium transition-colors flex items-center gap-1.5',
                filter === key ? 'bg-[#161B26] text-white' : 'text-[#6B7A99] hover:text-white'
              )}
            >
              {t(labelKey as any)}
              <span className={cn(
                'text-[10px] rounded-full px-1.5 py-0.5',
                key === 'critical' ? 'bg-[#EF4444]/20 text-[#EF4444]' :
                key === 'warning' ? 'bg-[#F59E0B]/20 text-[#F59E0B]' :
                key === 'healthy' ? 'bg-[#22C55E]/20 text-[#22C55E]' :
                'bg-[#252D3D] text-[#6B7A99]'
              )}>
                {count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 bg-[#0F1117] border border-[#1E2330] rounded-lg px-3 py-2 flex-1 max-w-xs">
          <Search className="w-3.5 h-3.5 text-[#6B7A99] flex-shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="bg-transparent text-[12px] text-white placeholder-[#6B7A99] outline-none flex-1"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr_1fr] gap-4 px-4 py-3 border-b border-[#1E2330] bg-[#161B26]">
          <p className="text-[11px] font-medium text-[#6B7A99] uppercase tracking-wide">{t('product')}</p>
          <p className="text-[11px] font-medium text-[#6B7A99] uppercase tracking-wide">{t('warehouse')}</p>
          <button
            onClick={() => toggleSort('daysRemaining')}
            className="flex items-center gap-1 text-[11px] font-medium text-[#6B7A99] uppercase tracking-wide hover:text-white transition-colors"
          >
            {t('daysRemaining')} <ArrowUpDown className="w-3 h-3" />
          </button>
          <p className="text-[11px] font-medium text-[#6B7A99] uppercase tracking-wide">{t('riskLevel')}</p>
          <button
            onClick={() => toggleSort('inventoryValue')}
            className="flex items-center gap-1 text-[11px] font-medium text-[#6B7A99] uppercase tracking-wide hover:text-white transition-colors"
          >
            {t('inventoryValue')} <ArrowUpDown className="w-3 h-3" />
          </button>
          <p className="text-[11px] font-medium text-[#6B7A99] uppercase tracking-wide">{t('recommendedAction')}</p>
        </div>

        {/* Rows */}
        <AnimatePresence mode="wait">
          {filtered.map((item, i) => {
            const cfg = riskConfig[item.riskLevel];
            const actionCfg = actionConfig[item.action];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className={cn(
                  'grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr_1fr] gap-4 px-4 py-3 border-b border-[#1E2330] last:border-0 hover:bg-[#161B26]/60 transition-colors',
                  item.riskLevel === 'critical' && 'border-l-2 border-l-[#EF4444]',
                  item.riskLevel === 'dead' && 'border-l-2 border-l-[#6B7A99]',
                )}
              >
                {/* Product */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#161B26] flex items-center justify-center flex-shrink-0">
                    <Package className="w-3.5 h-3.5 text-[#6B7A99]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-white truncate">
                      {locale === 'fr' ? item.productName.fr : item.productName.en}
                    </p>
                    <p className="text-[10px] text-[#6B7A99]">{item.supplier}</p>
                  </div>
                </div>

                {/* Warehouse */}
                <div className="flex items-center">
                  <span className="text-[11px] text-[#6B7A99] bg-[#161B26] px-2 py-0.5 rounded-md font-mono">{item.warehouseId}</span>
                </div>

                {/* Days remaining */}
                <div className="flex items-center">
                  <StockBar daysRemaining={item.daysRemaining} riskLevel={item.riskLevel} />
                </div>

                {/* Risk badge */}
                <div className="flex items-center">
                  <span className={cn('flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md border', cfg.bg, cfg.text, cfg.border)}>
                    <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    {locale === 'fr' ? cfg.label.fr : cfg.label.en}
                  </span>
                </div>

                {/* Value */}
                <div className="flex items-center">
                  <span className="text-[12px] font-medium text-white tabular-nums">
                    {formatXAF(item.inventoryValue, locale)}
                  </span>
                </div>

                {/* Action */}
                <div className="flex items-center">
                  <button className={cn('text-[11px] font-medium hover:underline transition-colors', actionCfg.color)}>
                    {locale === 'fr' ? actionCfg.label.fr : actionCfg.label.en}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-[13px] text-[#6B7A99]">{t('searchPlaceholder')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
