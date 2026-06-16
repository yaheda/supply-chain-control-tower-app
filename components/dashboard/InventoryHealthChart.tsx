'use client';

import { useTranslations } from 'next-intl';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { inventoryHealthSummary } from '@/data/inventory';
import { formatXAF } from '@/lib/format';

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-[#161B26] border border-[#252D3D] rounded-lg px-3 py-2 shadow-xl">
        <p className="text-[11px] text-[#6B7A99] mb-1">{d.status}</p>
        <p className="text-[12px] font-semibold text-white">{d.count} products</p>
        <p className="text-[11px] text-[#6B7A99]">{formatXAF(d.value)}</p>
      </div>
    );
  }
  return null;
}

export default function InventoryHealthChart() {
  const t = useTranslations('dashboard');

  return (
    <div className="bg-[#0F1117] rounded-xl border border-[#1E2330] p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[13px] font-semibold text-white">{t('inventoryHealth')}</p>
          <p className="text-[11px] text-[#6B7A99] mt-0.5">240M XAF total value</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={130} height={130}>
          <PieChart>
            <Pie
              data={inventoryHealthSummary}
              dataKey="count"
              cx="50%"
              cy="50%"
              innerRadius={35}
              outerRadius={60}
              strokeWidth={0}
              paddingAngle={2}
            >
              {inventoryHealthSummary.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {inventoryHealthSummary.map((item) => (
            <div key={item.status} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-[11px] text-[#6B7A99] flex-1">{item.status}</span>
              <span className="text-[11px] font-medium text-white tabular-nums">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
