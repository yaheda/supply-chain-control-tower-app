'use client';

import { useTranslations } from 'next-intl';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { revenueByRegion } from '@/data/revenue';
import { TrendingUp, TrendingDown } from 'lucide-react';

const COLORS = ['#3B7EF6', '#06D6D6', '#9B5CF6', '#F0B429', '#6B7A99'];

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-[#161B26] border border-[#252D3D] rounded-lg px-3 py-2 shadow-xl">
        <p className="text-[11px] text-[#6B7A99] mb-1">{d.region}</p>
        <p className="text-[14px] font-semibold text-white">{(d.value / 1_000_000).toFixed(1)}M XAF</p>
        <p className="text-[11px] text-[#6B7A99]">{d.percentage}%</p>
      </div>
    );
  }
  return null;
}

export default function RegionSalesChart() {
  const t = useTranslations('dashboard');

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[13px] font-semibold text-white">{t('salesByRegion')}</p>
          <p className="text-[11px] text-[#6B7A99] mt-0.5">{t('allWarehouses')}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={140} height={140}>
          <PieChart>
            <Pie
              data={revenueByRegion}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={65}
              strokeWidth={0}
              paddingAngle={2}
            >
              {revenueByRegion.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {revenueByRegion.map((r, i) => (
            <div key={r.region} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-[12px] text-[#6B7A99]">{r.region}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[12px] font-medium text-white">{r.percentage}%</span>
                <div className={`flex items-center gap-0.5 text-[10px] ${r.change >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                  {r.change >= 0 ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {Math.abs(r.change)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
