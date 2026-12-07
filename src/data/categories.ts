export type CategoryId =
  | 'all'
  | 'custom-dolls'
  | 'mugs'
  | 'frames'
  | 'charms'
  | 'gift-sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه آثار',
    shortTitle: 'همه',
    description: 'نمایش تمام عروسک‌های خمیری، ماگ‌های هنری و هدایای دست‌ساز گالری سارا نامدارفرد',
  },
  {
    id: 'custom-dolls',
    title: 'عروسک‌های سفارشی',
    shortTitle: 'عروسک',
    description: 'عروسک‌های خمیری ساخته‌شده از روی چهره، لباس و جزئیات دلخواه شما',
  },
  {
    id: 'mugs',
    title: 'ماگ و ظروف خمیری',
    shortTitle: 'ماگ',
    description: 'ماگ‌های سرامیکی با برجسته‌سازی خمیر پلیمری قابل شست‌وشو',
  },
  {
    id: 'frames',
    title: 'قاب و یادبود',
    shortTitle: 'قاب',
    description: 'تابلوهای سه‌بعدی خانواده، سالگرد و تندیس‌های ماندگار',
  },
  {
    id: 'charms',
    title: 'جاسوئیچی و اکسسوری',
    shortTitle: 'جاسوئیچی',
    description: 'مینی‌عروسک‌های آویز کیف و کلید، بوکمارک و ظرایف روزمره',
  },
  {
    id: 'gift-sets',
    title: 'پک هدیه و دکوراتیو',
    shortTitle: 'پک هدیه',
    description: 'باکس‌های هدیه شخصی‌سازی‌شده، سینی جواهر و دکور میز کار',
  },
];
