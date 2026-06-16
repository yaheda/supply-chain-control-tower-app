'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import {
  LayoutDashboard,
  Bot,
  Package,
  ShoppingCart,
  FileText,
  Zap,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { key: 'dashboard', href: '/dashboard', icon: LayoutDashboard },
  { key: 'copilot', href: '/copilot', icon: Bot },
  { key: 'inventory', href: '/inventory', icon: Package },
  { key: 'procurement', href: '/procurement', icon: ShoppingCart },
  { key: 'report', href: '/report', icon: FileText },
];

export default function Sidebar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-[#0C0E14] border-r border-[#1E2330] transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className={cn('flex items-center h-16 px-4 border-b border-[#1E2330]', collapsed ? 'justify-center' : 'justify-between')}>
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#3B7EF6] to-[#9B5CF6] flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-white leading-none">AfriFoods</p>
              <p className="text-[10px] text-[#6B7A99] leading-none mt-0.5">Control Tower</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#3B7EF6] to-[#9B5CF6] flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'w-6 h-6 rounded-md flex items-center justify-center text-[#6B7A99] hover:text-white hover:bg-[#161B26] transition-colors',
            collapsed && 'hidden'
          )}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map(({ key, href, icon: Icon }) => {
          const fullHref = `/${locale}${href}`;
          const isActive = pathname === fullHref || pathname.startsWith(`${fullHref}/`);

          return (
            <Link
              key={key}
              href={fullHref}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[#161B26] text-white border border-[#252D3D]'
                  : 'text-[#6B7A99] hover:text-white hover:bg-[#161B26]',
                collapsed && 'justify-center px-2'
              )}
            >
              <Icon className={cn('flex-shrink-0', isActive ? 'text-[#3B7EF6]' : 'text-current', 'w-4 h-4')} />
              {!collapsed && (
                <span className="truncate">{t(key as 'dashboard' | 'copilot' | 'inventory' | 'procurement' | 'report')}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1 h-1 rounded-full bg-[#3B7EF6]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      {!collapsed && (
        <div className="p-4 border-t border-[#1E2330]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3B7EF6] to-[#9B5CF6] flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0">
              YA
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-white leading-none truncate">Yayah Abbo</p>
              <p className="text-[10px] text-[#6B7A99] leading-none mt-0.5">CEO</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
