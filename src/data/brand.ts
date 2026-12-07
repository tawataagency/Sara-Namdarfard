export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'sara-namdarfard',
  persianName: 'سارا نامدارفرد',
  latinName: 'SARA NAMDARFARD',
  domainTitle: 'عروسک‌های خمیری و هدایای دست‌ساز',
  slogan: 'هنرِ ماندگار، ساخته شده برای تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی سارا نامدارفرد — طراحی، ساخت و فروش انواع عروسک‌های خمیری سفارشی، هدایای هنری و دست‌ساز و محصولات شخصی‌سازی‌شده، با تمرکز بر ترکیب هنر، خلاقیت، ظرافت و اجرای طرح‌های دلخواه مشتریان.',
  previewNotice: 'پیش‌نمایش طراحی؛ آثار، قیمت‌ها و زمان‌های آماده‌سازی نمونه هستند.',
  palette: {
    primary: '#b8325a',
    primaryHover: '#9b2649',
    primarySoft: 'rgba(184, 50, 90, 0.1)',
    secondary: '#0f766e',
    background: '#f7f7f9',
    surface: '#ffffff',
    surfaceAlt: '#efeff3',
    text: '#18181b',
    muted: '#63636e',
    border: '#e4e4ea',
    dark: '#1d1c21',
    darkElevated: '#28272e',
  },
  searchKeywords: [
    'عروسک خمیری سفارشی',
    'ماگ خمیری',
    'قاب خانواده',
    'جاسوئیچی چهره',
    'تندیس رومیزی',
    'باکس هدیه هنری',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
