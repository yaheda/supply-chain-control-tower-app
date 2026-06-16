'use client';

import { useTranslations, useLocale } from 'next-intl';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { monthlyRevenue } from '@/data/revenue';

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    const v = payload[0].value;
    const m = (v / 1_000_000).toFixed(1);
    return (
      <div className="bg-[#161B26] border border-[#252D3D] rounded-lg px-3 py-2 shadow-xl">
        <p className="text-[11px] text-[#6B7A99] mb-1">{label}</p>
        <p className="text-[14px] font-semibold text-white">{m}M XAF</p>
      </div>
    );
  }
  return null;
}

export default function RevenueChart() {
  const t = useTranslations('dashboard');
  const locale = useLocale();

  const data = monthlyRevenue.map((d) => ({
    month: d.month,
    value: d.value,
    valueM: d.value / 1_000_000,
  }));

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[13px] font-semibold text-white">{t('revenueTrend')}</p>
          <p className="text-[11px] text-[#6B7A99] mt-0.5">{t('last12Months')}</p>
        </div>
        <div className="text-right">
          <p className="text-[13px] font-bold text-white">72.0M XAF</p>
          <p className="text-[11px] text-[#22C55E]">+3.2%</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B7EF6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3B7EF6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#6B7A99', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#6B7A99', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v).toFixed(0)}M`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#252D3D', strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="valueM"
            stroke="#3B7EF6"
            strokeWidth={2}
            fill="url(#revenueGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#3B7EF6', stroke: '#090B10', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
