'use client';

import { useTranslations } from 'next-intl';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { revenueByProduct } from '@/data/revenue';
import { TrendingUp, TrendingDown } from 'lucide-react';

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#161B26] border border-[#252D3D] rounded-lg px-3 py-2 shadow-xl">
        <p className="text-[11px] text-[#6B7A99] mb-1">{label}</p>
        <p className="text-[14px] font-semibold text-white">{payload[0].value.toFixed(1)}M XAF</p>
      </div>
    );
  }
  return null;
}

const BAR_COLORS = ['#3B7EF6', '#06D6D6', '#9B5CF6', '#F0B429', '#22C55E', '#3B7EF6', '#6B7A99', '#EF4444'];

export default function TopProductsChart() {
  const t = useTranslations('dashboard');

  const data = revenueByProduct.map((p) => ({
    name: p.product.replace(' 25kg', '').replace(' 50kg', '').replace(' 5L', '').replace(' Standard', ' Std').replace(' Premium', ' Prm'),
    value: p.value / 1_000_000,
    change: p.change,
  }));

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[13px] font-semibold text-white">{t('topProducts')}</p>
          <p className="text-[11px] text-[#6B7A99] mt-0.5">{t('byProduct')}</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 25, left: -20 }} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" horizontal={true} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#6B7A99', fontSize: 9 }}
            axisLine={false}
            tickLine={false}
            angle={-35}
            textAnchor="end"
          />
          <YAxis
            tick={{ fill: '#6B7A99', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}M`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#161B26' }} />
          <Bar dataKey="value" radius={[3, 3, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
