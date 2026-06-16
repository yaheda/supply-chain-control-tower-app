'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useRouter as useNextRouter } from 'next/navigation';

const TICKER_ITEMS = [
  { en: '850M XAF Annual Revenue', fr: '850M XAF Chiffre d\'affaires annuel' },
  { en: '450 Customers', fr: '450 Clients' },
  { en: '4 Warehouses', fr: '4 Entrepôts' },
  { en: '15 Suppliers', fr: '15 Fournisseurs' },
  { en: '240M XAF Inventory', fr: '240M XAF Stocks' },
  { en: '55 Employees', fr: '55 Employés' },
  { en: '7 Stockout Risks', fr: '7 Risques de rupture' },
  { en: '12 Procurement Alerts', fr: '12 Alertes approvisionnement' },
];

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number; alpha: number; size: number;
    }> = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.4 + 0.05,
        size: Math.random() * 2 + 0.5,
      });
    }

    let animId: number;
    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 126, 246, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59, 126, 246, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }
    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

function Ticker({ locale }: { locale: string }) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-[ticker_30s_linear_infinite] gap-8">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} className="text-[11px] text-[#6B7A99] px-4">
            <span className="text-[#3B7EF6]">◆</span>{' '}
            {locale === 'fr' ? item.fr : item.en}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LoginPage() {
  const t = useTranslations('login');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  function handleEnterDemo() {
    setLoading(true);
    setTimeout(() => {
      router.push(`/${locale}/dashboard`);
    }, 600);
  }

  function switchLocale(newLocale: string) {
    router.push(`/${newLocale}`);
  }

  return (
    <div className="relative min-h-screen bg-[#090B10] flex flex-col overflow-hidden">
      {/* Animated particle background */}
      <AnimatedBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B7EF6]/5 via-transparent to-[#9B5CF6]/5 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B7EF6]/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#9B5CF6]/20 to-transparent" />

      {/* Main content */}
      <div className="relative flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-[#0F1117]/90 backdrop-blur-xl border border-[#1E2330] rounded-2xl p-8 shadow-2xl shadow-black/50">
            {/* Logo mark */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B7EF6] to-[#9B5CF6] flex items-center justify-center shadow-lg shadow-[#3B7EF6]/20">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">AfriFoods Group</p>
                <p className="text-[11px] text-[#6B7A99]">Supply Chain Control Tower</p>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-2xl font-bold text-white leading-tight mb-3">
              {t('headline')}
            </h1>
            <p className="text-[14px] text-[#6B7A99] leading-relaxed mb-8">
              {t('subheadline')}
            </p>

            {/* Stats preview */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { value: '850M', label: locale === 'fr' ? 'CA Annuel' : 'Annual Rev.', unit: 'XAF' },
                { value: '450', label: locale === 'fr' ? 'Clients' : 'Customers', unit: '' },
                { value: '4', label: locale === 'fr' ? 'Entrepôts' : 'Warehouses', unit: '' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#161B26] rounded-lg p-3 text-center border border-[#1E2330]">
                  <p className="text-[17px] font-bold text-white tabular-nums">
                    {stat.value}
                    {stat.unit && <span className="text-[10px] text-[#6B7A99] ml-0.5">{stat.unit}</span>}
                  </p>
                  <p className="text-[10px] text-[#6B7A99] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={handleEnterDemo}
              disabled={loading}
              className="w-full h-11 flex items-center justify-center gap-2 bg-[#3B7EF6] hover:bg-[#2d6de4] text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#3B7EF6]/25 disabled:opacity-70 disabled:cursor-not-allowed text-sm"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {t('cta')}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="mt-6 pt-6 border-t border-[#1E2330] flex items-center justify-between">
              <p className="text-[11px] text-[#6B7A99]">{t('language')}</p>
              <div className="flex items-center rounded-lg overflow-hidden border border-[#1E2330] bg-[#161B26]">
                {(['en', 'fr'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLocale(l)}
                    className={`px-3 py-1.5 text-[11px] font-medium uppercase transition-colors ${
                      locale === l
                        ? 'bg-[#3B7EF6] text-white'
                        : 'text-[#6B7A99] hover:text-white'
                    }`}
                  >
                    {l === 'en' ? '🇬🇧 EN' : '🇫🇷 FR'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Powered by */}
          <p className="text-center text-[11px] text-[#6B7A99]/60 mt-4">
            {t('tagline')}
          </p>
        </div>
      </div>

      {/* Bottom ticker */}
      <div className="relative border-t border-[#1E2330] py-2.5 overflow-hidden">
        <Ticker locale={locale} />
      </div>

      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
