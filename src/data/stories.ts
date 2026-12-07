import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'coffee'
  | 'frame'
  | 'key'
  | 'palette'
  | 'gift'
  | 'shield'
  | 'heart';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-couple-portrait',
    title: 'عروسک زوج',
    icon: 'heart',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'طراحی عروسک خمیری از روی عکس دلخواه شما',
        caption: 'بافت لباس، مدل مو و حالت چهره با ظرافت کامل روی پایه چوب راش طبیعی ساخته می‌شوند.',
        accentLabel: 'سفارش اختصاصی',
        targetProductId: 'clay-couple-doll',
        gradientClass: 'from-[#1d1c21] via-[#4a1c30] to-[#18181b]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب ابعاد ۱۶ و ۲۰ سانتی‌متر با پلاک تاریخ',
        caption: 'امکان درج حکاکی اسم و تاریخ سالگرد روی پایه چوبی در صفحه سفارش محصول.',
        accentLabel: 'جزئیات هدیه',
        targetProductId: 'clay-couple-doll',
        gradientClass: 'from-[#1c1b22] via-[#3b1c2d] to-[#1d1c21]',
      },
    ],
  },
  {
    id: 'story-clay-mug',
    title: 'ماگ خمیری',
    icon: 'coffee',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ماگ سرامیکی با برجسته‌سازی ضدآب',
        caption: 'ترکیب سرامیک کرم‌مات و عروسک مینیاتوری پخته‌شده با پوشش مقاوم در برابر شست‌وشو.',
        accentLabel: 'ظرافت روزمره',
        targetProductId: 'clay-floral-mug',
        gradientClass: 'from-[#201c1f] via-[#342329] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-family-frame',
    title: 'قاب خانواده',
    icon: 'frame',
    slides: [
      {
        id: 'st-3-1',
        headline: 'قاب یادبود سه‌بعدی با چیدمان دلخواه',
        caption: 'اعضای خانواده، حیوان خانگی و المان‌های کوچک خاطره‌انگیز درون قاب چوب بلوط.',
        accentLabel: 'یادگار همیشگی',
        targetProductId: 'clay-family-frame',
        gradientClass: 'from-[#1c1d22] via-[#223532] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-keychain',
    title: 'آویز چهره',
    icon: 'key',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'جاسوئیچی چیبی با یراق برنجی و آویز گل',
        caption: 'ساخته‌شده از خمیر نیمه‌انعطاف برای همراهی همیشگی با کیف و دسته‌کلید بدون شکستگی.',
        accentLabel: 'اکسسوری دست‌ساز',
        targetProductId: 'clay-portrait-keychain',
        gradientClass: 'from-[#1f1d24] via-[#412131] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-professions',
    title: 'تندیس مشاغل',
    icon: 'palette',
    slides: [
      {
        id: 'st-5-1',
        headline: 'هدیه خاص برای هنرمندان، پزشکان و معماران',
        caption: 'تمام ابزارهای کوچک مثل پالت نقاشی، قلم‌مو یا کتاب مطابق شغل مورد نظر شما ساخته می‌شوند.',
        accentLabel: 'دکور میز کار',
        targetProductId: 'clay-artist-desk',
        gradientClass: 'from-[#1b1d24] via-[#25364a] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-giftbox',
    title: 'پک هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-6-1',
        headline: 'باکس هدیه آماده با کارت تبریک دست‌نویس',
        caption: 'مینی‌عروسک، گل‌سینه خمیری و بسته‌بندی کادویی شکیل با روبان ساتن.',
        accentLabel: 'بسته‌بندی ویژه',
        targetProductId: 'clay-signature-giftbox',
        gradientClass: 'from-[#1e1b20] via-[#4a1c30] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'دوام خمیر',
    icon: 'shield',
    slides: [
      {
        id: 'st-7-1',
        headline: 'چرا خمیر پلیمری پختی رنگ و فرم خود را حفظ می‌کند؟',
        caption: 'استفاده از خمیرهای اصلی FIMO و Sculpey همراه با لایه محافظ مات ضدگردوغبار.',
        accentLabel: 'کیفیت کارگاه',
        targetProductId: 'clay-wedding-topper',
        gradientClass: 'from-[#1c1c21] via-[#2c2a35] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-baby',
    title: 'یادبود نوزاد',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ثبت نخستین روزهای شیرین با رنگ‌های پاستلی',
        caption: 'ساخت تندیس نوزاد همراه با درج نام، تاریخ تولد و جزئیات دلخواه برای اتاق کودک.',
        accentLabel: 'هدیه سیسمونی',
        targetProductId: 'clay-baby-keepsake',
        gradientClass: 'from-[#1d1c22] via-[#263833] to-[#18181b]',
      },
    ],
  },
];
