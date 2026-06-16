'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  ChevronDown, ChevronUp, Download, FileText, TrendingUp, TrendingDown,
  AlertTriangle, Sparkles, CheckCircle2, Bot, Printer,
} from 'lucide-react';
import { formatXAF } from '@/lib/format';
import { revenueByRegion, revenueByProduct } from '@/data/revenue';
import { inventoryHealthSummary } from '@/data/inventory';
import { suppliers } from '@/data/suppliers';
import { customers } from '@/data/customers';
import { cn } from '@/lib/utils';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { monthlyRevenue } from '@/data/revenue';
import { motion, AnimatePresence } from 'framer-motion';

function Section({
  title,
  icon: Icon,
  iconColor,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: typeof FileText;
  iconColor: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#161B26] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center', `bg-[${iconColor}]/10`)}>
            <Icon className="w-4 h-4" style={{ color: iconColor }} />
          </div>
          <p className="text-[14px] font-semibold text-white">{title}</p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-[#6B7A99]" /> : <ChevronDown className="w-4 h-4 text-[#6B7A99]" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-[#1E2330]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ExecutiveReport() {
  const t = useTranslations('report');
  const locale = useLocale();

  const revenueData = monthlyRevenue.map((d) => ({
    month: d.month,
    value: d.value / 1_000_000,
  }));

  const riskItems = [
    { risk: locale === 'fr' ? 'Rupture de stock Riz 25kg dans 8 jours' : 'Rice 25kg stockout in 8 days', impact: 5_500_000, level: 'critical' as const, owner: 'Operations', deadline: locale === 'fr' ? 'Aujourd\'hui' : 'Today' },
    { risk: locale === 'fr' ? 'Churn client Distributeur Régional A (-45%)' : 'Regional Distributor A churn risk (-45%)', impact: 7_200_000, level: 'critical' as const, owner: 'Sales', deadline: locale === 'fr' ? 'Cette semaine' : 'This week' },
    { risk: locale === 'fr' ? 'Concentration fournisseur riz (85% un seul)' : 'Rice supplier concentration (85% single source)', impact: 22_000_000, level: 'high' as const, owner: 'Procurement', deadline: '30 days' },
    { risk: locale === 'fr' ? 'Fonds de roulement : stocks +22% vs CA +3%' : 'Working capital: inventory +22% vs revenue +3%', impact: 19_000_000, level: 'high' as const, owner: 'Finance', deadline: '60 days' },
    { risk: locale === 'fr' ? 'Yaoundé CA -18% (déclin régional)' : 'Yaoundé revenue -18% (regional decline)', impact: 4_100_000, level: 'medium' as const, owner: 'Sales', deadline: '90 days' },
  ];

  const oppItems = [
    { opp: locale === 'fr' ? 'Huile de cuisson +35% — doubler l\'allocation' : 'Cooking Oil +35% demand — double allocation', value: 14_400_000, level: 'high' as const },
    { opp: locale === 'fr' ? 'Pré-achat Ramadan — +25% demande attendue' : 'Ramadan pre-buy — +25% demand expected', value: 18_000_000, level: 'high' as const },
    { opp: locale === 'fr' ? 'Huile de palme -12% sous la moyenne' : 'Palm Oil 12% below historical average', value: 600_000, level: 'medium' as const },
    { opp: locale === 'fr' ? 'Riz Premium cannibalisé → oppo mix' : 'Premium Rice cannibalization → portfolio opportunity', value: 1_800_000, level: 'medium' as const },
  ];

  const levelColor = {
    critical: { text: 'text-[#EF4444]', bg: 'bg-[#EF4444]/10', border: 'border-[#EF4444]/30' },
    high: { text: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/30' },
    medium: { text: 'text-[#3B7EF6]', bg: 'bg-[#3B7EF6]/10', border: 'border-[#3B7EF6]/30' },
  };

  return (
    <div className="space-y-4">
      {/* Header card */}
      <div className="bg-gradient-to-br from-[#0F1117] to-[#161B26] rounded-xl border border-[#1E2330] p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Bot className="w-4 h-4 text-[#9B5CF6]" />
              <p className="text-[11px] text-[#9B5CF6] font-medium uppercase tracking-wide">{t('generatedBy')}</p>
            </div>
            <h1 className="text-xl font-bold text-white">AfriFoods Group</h1>
            <p className="text-[13px] text-[#6B7A99] mt-0.5">{t('subtitle')} — {locale === 'fr' ? 'Mai 2025' : 'May 2025'}</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 text-[12px] text-[#6B7A99] hover:text-white border border-[#1E2330] hover:border-[#252D3D] rounded-lg px-3 py-2 transition-colors">
              <Printer className="w-3.5 h-3.5" />
              {locale === 'fr' ? 'Imprimer' : 'Print'}
            </button>
            <button className="flex items-center gap-2 text-[12px] bg-[#3B7EF6] hover:bg-[#2d6de4] text-white rounded-lg px-4 py-2 transition-colors">
              <Download className="w-3.5 h-3.5" />
              {t('exportPDF')}
            </button>
          </div>
        </div>

        {/* Quick KPIs */}
        <div className="grid grid-cols-4 gap-4 mt-5">
          {[
            { label: locale === 'fr' ? 'CA Mensuel' : 'Monthly Revenue', value: '72M XAF', change: +3.2, positive: true },
            { label: locale === 'fr' ? 'Valeur Stocks' : 'Inventory Value', value: '240M XAF', change: +22, positive: false },
            { label: locale === 'fr' ? 'Marge Brute' : 'Gross Margin', value: '14.8%', change: -1.3, positive: false },
            { label: locale === 'fr' ? 'Risques Actifs' : 'Active Risks', value: '7', change: null, positive: false },
          ].map((k) => (
            <div key={k.label} className="bg-[#090B10] rounded-lg p-3 border border-[#1E2330]">
              <p className="text-[10px] text-[#6B7A99] mb-1">{k.label}</p>
              <p className="text-[16px] font-bold text-white tabular-nums">{k.value}</p>
              {k.change !== null && (
                <div className={cn('flex items-center gap-0.5 mt-0.5 text-[10px]', k.positive ? 'text-[#22C55E]' : 'text-[#EF4444]')}>
                  {k.positive ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {k.change > 0 ? '+' : ''}{k.change}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Summary */}
      <Section title={t('revenueSummary')} icon={TrendingUp} iconColor="#3B7EF6" defaultOpen={true}>
        <div className="pt-4">
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B7EF6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3B7EF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#6B7A99', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7A99', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
              <Area type="monotone" dataKey="value" stroke="#3B7EF6" strokeWidth={2} fill="url(#revGrad2)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-3 gap-3 mt-4">
            {revenueByRegion.slice(0, 3).map((r) => (
              <div key={r.region} className="bg-[#161B26] rounded-lg p-3">
                <p className="text-[11px] text-[#6B7A99] mb-1">{r.region}</p>
                <p className="text-[14px] font-bold text-white">{(r.value / 1_000_000).toFixed(1)}M XAF</p>
                <div className={cn('flex items-center gap-0.5 text-[10px] mt-0.5', r.change >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]')}>
                  {r.change >= 0 ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {r.change}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Inventory Health */}
      <Section title={t('inventoryHealth')} icon={FileText} iconColor="#F59E0B">
        <div className="pt-4 space-y-3">
          {inventoryHealthSummary.map((item) => (
            <div key={item.status} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <p className="text-[12px] text-[#6B7A99] flex-1">{item.status}</p>
              <p className="text-[12px] font-medium text-white">{item.count} {locale === 'fr' ? 'produits' : 'products'}</p>
              <p className="text-[12px] text-white tabular-nums w-28 text-right">{formatXAF(item.value, locale)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Supplier Performance */}
      <Section title={t('supplierPerformance')} icon={CheckCircle2} iconColor="#22C55E">
        <div className="pt-4 space-y-3">
          {suppliers.map((s) => (
            <div key={s.id} className="flex items-center gap-3">
              <div className={cn(
                'text-[10px] font-medium px-2 py-0.5 rounded-full border',
                s.status === 'reliable' ? 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/30' :
                s.status === 'delayed' ? 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30' :
                'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/30'
              )}>
                {s.status}
              </div>
              <p className="text-[12px] text-white flex-1">{s.name}</p>
              <div className="flex items-center gap-1 text-[12px]">
                <span className="text-[#6B7A99]">OTD:</span>
                <span className={cn('font-medium tabular-nums', s.onTimeDeliveryRate >= 90 ? 'text-[#22C55E]' : s.onTimeDeliveryRate >= 70 ? 'text-[#F59E0B]' : 'text-[#EF4444]')}>
                  {s.onTimeDeliveryRate}%
                </span>
              </div>
              {s.currentLeadTime > s.normalLeadTime && (
                <span className="text-[10px] text-[#EF4444]">+{s.currentLeadTime - s.normalLeadTime}d delay</span>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Customer Performance */}
      <Section title={t('customerPerformance')} icon={TrendingUp} iconColor="#06D6D6">
        <div className="pt-4 space-y-2">
          {customers.slice(0, 5).map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-[#161B26]">
              <div className={cn(
                'w-1.5 h-1.5 rounded-full flex-shrink-0',
                c.status === 'active' ? 'bg-[#22C55E]' :
                c.status === 'churning' ? 'bg-[#EF4444]' : 'bg-[#F59E0B]'
              )} />
              <p className="text-[12px] text-white flex-1">{c.name}</p>
              <p className="text-[11px] text-[#6B7A99]">{c.region}</p>
              <p className="text-[12px] font-medium text-white tabular-nums">{formatXAF(c.monthlyRevenue, locale)}</p>
              <div className={cn('flex items-center gap-0.5 text-[11px]', c.change >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]')}>
                {c.change >= 0 ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                {Math.abs(c.change)}%
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Top Risks */}
      <Section title={t('topRisks')} icon={AlertTriangle} iconColor="#EF4444" defaultOpen={true}>
        <div className="pt-4 space-y-2">
          {riskItems.map((item, i) => (
            <div key={i} className={cn('flex items-start gap-3 p-3 rounded-lg border', levelColor[item.level].bg, levelColor[item.level].border)}>
              <span className={cn('text-[11px] font-semibold uppercase min-w-[52px]', levelColor[item.level].text)}>
                {item.level === 'critical' ? (locale === 'fr' ? 'Critique' : 'Critical') :
                 item.level === 'high' ? (locale === 'fr' ? 'Élevé' : 'High') : (locale === 'fr' ? 'Moyen' : 'Medium')}
              </span>
              <p className="text-[12px] text-[#C0C8D8] flex-1">{item.risk}</p>
              <p className="text-[12px] font-medium text-white tabular-nums">{formatXAF(item.impact, locale)}</p>
              <p className="text-[11px] text-[#6B7A99] min-w-[60px] text-right">{item.deadline}</p>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 border-t border-[#1E2330]">
            <p className="text-[12px] text-[#6B7A99]">{t('totalRiskExposure')}</p>
            <p className="text-[14px] font-bold text-[#EF4444] tabular-nums">
              {formatXAF(riskItems.reduce((s, r) => s + r.impact, 0), locale)}
            </p>
          </div>
        </div>
      </Section>

      {/* Top Opportunities */}
      <Section title={t('topOpportunities')} icon={Sparkles} iconColor="#F0B429" defaultOpen={true}>
        <div className="pt-4 space-y-2">
          {oppItems.map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-[#22C55E]/5 border border-[#22C55E]/20">
              <span className="text-[#22C55E] text-[13px]">✦</span>
              <p className="text-[12px] text-[#C0C8D8] flex-1">{item.opp}</p>
              <p className="text-[12px] font-medium text-[#22C55E] tabular-nums">{formatXAF(item.value, locale)}</p>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 border-t border-[#1E2330]">
            <p className="text-[12px] text-[#6B7A99]">{t('totalOpportunity')}</p>
            <p className="text-[14px] font-bold text-[#22C55E] tabular-nums">
              {formatXAF(oppItems.reduce((s, r) => s + r.value, 0), locale)}
            </p>
          </div>
        </div>
      </Section>

      {/* Recommended Actions */}
      <Section title={t('recommendedActions')} icon={CheckCircle2} iconColor="#9B5CF6" defaultOpen={true}>
        <div className="pt-4 space-y-2">
          {[
            { action: locale === 'fr' ? 'Commander d\'urgence Riz 25kg — 18M XAF chez Global Rice Imports' : 'Emergency order Rice 25kg — 18M XAF from Global Rice Imports', owner: 'Operations', deadline: locale === 'fr' ? 'Aujourd\'hui' : 'Today', priority: 1 },
            { action: locale === 'fr' ? 'Appel PDG vers Distributeur Régional A — offrir remise de fidélité' : 'CEO call to Regional Distributor A — offer loyalty discount', owner: 'CEO', deadline: locale === 'fr' ? 'Aujourd\'hui' : 'Today', priority: 2 },
            { action: locale === 'fr' ? 'Qualifier fournisseur de riz secondaire dans 30 jours' : 'Qualify secondary rice supplier within 30 days', owner: 'Procurement', deadline: '30d', priority: 3 },
            { action: locale === 'fr' ? 'Geler les achats de farine pour 60 jours — libérer 18M XAF' : 'Freeze flour procurement for 60 days — free 18M XAF', owner: 'Finance', deadline: locale === 'fr' ? 'Cette semaine' : 'This week', priority: 4 },
            { action: locale === 'fr' ? 'Doubler la cible d\'approvisionnement en Huile de cuisson' : 'Double Cooking Oil procurement target immediately', owner: 'Procurement', deadline: locale === 'fr' ? 'Cette semaine' : 'This week', priority: 5 },
          ].map((item) => (
            <div key={item.priority} className="flex items-start gap-3 p-3 rounded-lg bg-[#161B26] border border-[#1E2330]">
              <div className="w-5 h-5 rounded-full bg-[#9B5CF6]/20 text-[#9B5CF6] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {item.priority}
              </div>
              <p className="text-[12px] text-[#C0C8D8] flex-1">{item.action}</p>
              <div className="text-right flex-shrink-0">
                <p className="text-[11px] text-white font-medium">{item.owner}</p>
                <p className="text-[10px] text-[#6B7A99]">{item.deadline}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
