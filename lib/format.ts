export function formatXAF(value: number, locale: string = 'en'): string {
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absValue >= 1_000_000_000) {
    const b = absValue / 1_000_000_000;
    return `${sign}${formatNumber(b, locale, 1)}B XAF`;
  }
  if (absValue >= 1_000_000) {
    const m = absValue / 1_000_000;
    return `${sign}${formatNumber(m, locale, 1)}M XAF`;
  }
  if (absValue >= 1_000) {
    const k = absValue / 1_000;
    return `${sign}${formatNumber(k, locale, 0)}K XAF`;
  }
  return `${sign}${formatNumber(absValue, locale, 0)} XAF`;
}

export function formatXAFFull(value: number, locale: string = 'en'): string {
  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.NumberFormat(numberLocale, {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    currencyDisplay: 'code',
  }).format(value);
}

function formatNumber(n: number, locale: string, decimals: number): string {
  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.NumberFormat(numberLocale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function formatCompact(value: number, locale: string = 'en'): string {
  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.NumberFormat(numberLocale, {
    notation: 'compact',
    maximumSignificantDigits: 3,
  }).format(value);
}

export function formatPercent(value: number, locale: string = 'en', showSign = false): string {
  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  const formatted = new Intl.NumberFormat(numberLocale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(value));
  const sign = showSign ? (value >= 0 ? '+' : '-') : (value < 0 ? '-' : '');
  return `${sign}${formatted}%`;
}

export function formatDate(dateStr: string, locale: string = 'en'): string {
  const date = new Date(dateStr);
  const dateLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return date.toLocaleDateString(dateLocale, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatNumber_locale(value: number, locale: string = 'en'): string {
  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.NumberFormat(numberLocale).format(value);
}
