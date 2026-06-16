'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Bell, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Header({ title, subtitle }: { title?: string; subtitle?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(newLocale: string) {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  }

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-[#1E2330] bg-[#090B10]/80 backdrop-blur-sm sticky top-0 z-10">
      <div>
        {title && (
          <h1 className="text-[15px] font-semibold text-white leading-none">{title}</h1>
        )}
        {subtitle && (
          <p className="text-[12px] text-[#6B7A99] mt-0.5 leading-none">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161B26] border border-[#1E2330]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
          <span className="text-[11px] text-[#6B7A99]">{t('header.live')}</span>
        </div>

        {/* Notifications */}
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#161B26] text-[#6B7A99] hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
        </button>

        {/* Refresh */}
        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#161B26] text-[#6B7A99] hover:text-white transition-colors">
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        {/* Language switcher */}
        <div className="flex items-center rounded-lg overflow-hidden border border-[#1E2330] bg-[#161B26]">
          {(['en', 'fr'] as const).map((l) => (
            <button
              key={l}
              onClick={() => switchLocale(l)}
              className={`px-2.5 py-1 text-[11px] font-medium uppercase transition-colors ${
                locale === l
                  ? 'bg-[#3B7EF6] text-white'
                  : 'text-[#6B7A99] hover:text-white'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
