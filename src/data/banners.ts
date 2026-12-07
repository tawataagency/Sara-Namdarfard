import type { CategoryId } from './categories';

import heroClayStudioImg from '../assets/images/hero_clay_studio_1796637942972.jpg';
import coupleDollImg from '../assets/images/product_couple_doll_1796637943474.jpg';
import mugClayImg from '../assets/images/product_mug_clay_1796637943608.jpg';
import keychainCharmImg from '../assets/images/product_keychain_charm_1796637943578.jpg';
import frameKeepsakeImg from '../assets/images/product_frame_keepsake_1796637944064.jpg';
import deskFigurineImg from '../assets/images/product_desk_figurine_1796637943982.jpg';
import clayGiftBoxSvg from '../assets/images/clay_gift_box.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface CraftHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-studio-portraits',
    eyebrow: 'کارگاه مجسمه‌سازی خمیری سارا نامدارفرد',
    title: 'خاطره‌ها در ظریف‌ترین شکل ممکن',
    subtitle: 'طراحی و ساخت عروسک‌های خمیری سفارشی از روی عکس با ظرافت دست‌ساز — هنرِ ماندگار، ساخته شده برای تو',
    ctaLabel: 'سفارش عروسک زوج',
    targetProductId: 'clay-couple-doll',
    image: heroClayStudioImg,
    gradientBg: 'from-[#1a1518] via-[#261d22] to-[#1d1c21]',
  },
  {
    id: 'slide-clay-mugs',
    eyebrow: 'نوشیدنی با طعم هنر دست',
    title: 'ماگ‌های سرامیکی با برجسته‌سازی خمیری',
    subtitle: 'ترکیب سرامیک باکیفیت و کاراکترهای سه‌بعدی قابل شست‌وشو، شخصی‌سازی‌شده با رنگ و اسم دلخواه شما',
    ctaLabel: 'مشاهده ماگ‌های هنری',
    targetProductId: 'clay-floral-mug',
    image: mugClayImg,
    gradientBg: 'from-[#1d1c21] via-[#341c27] to-[#18181b]',
  },
  {
    id: 'slide-family-frames',
    eyebrow: 'هدایای ماندگار مناسبتی',
    title: 'قاب‌های یادبود سه‌بعدی خانواده',
    subtitle: 'ثبت چهره عزیزان، حیوانات خانگی و المان‌های خاطره‌انگیز در قاب چوب بلوط شیشه‌دار',
    ctaLabel: 'بررسی قاب‌های یادبود',
    targetCategory: 'frames',
    image: frameKeepsakeImg,
    gradientBg: 'from-[#1b1a1f] via-[#22302d] to-[#1d1c21]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-dolls',
    tag: 'ساخت از روی عکس',
    title: 'عروسک‌های سفارشی',
    subtitle: 'زوج، خانواده و مشاغل',
    categoryId: 'custom-dolls',
    image: coupleDollImg,
    surfaceGradient: 'from-[#231b20] via-[#31232b] to-[#4a1c30]',
  },
  {
    id: 'quad-mugs',
    tag: 'ظرافت روزمره',
    title: 'ماگ‌های برجسته خمیری',
    subtitle: 'مقاوم و قابل شست‌وشو',
    categoryId: 'mugs',
    image: mugClayImg,
    surfaceGradient: 'from-[#1f1e24] via-[#2c2a33] to-[#1e3a38]',
  },
  {
    id: 'quad-frames',
    tag: 'یادگار ماندگار',
    title: 'قاب یادبود و تندیس',
    subtitle: 'قاب بلوط سه‌بعدی خانواده',
    categoryId: 'frames',
    image: frameKeepsakeImg,
    surfaceGradient: 'from-[#221d1b] via-[#352b26] to-[#27272e]',
  },
  {
    id: 'quad-charms',
    tag: 'هدیه‌های دوست‌داشتنی',
    title: 'جاسوئیچی و باکس هدیه',
    subtitle: 'آویز کیف، بوکمارک و پک',
    categoryId: 'charms',
    image: keychainCharmImg,
    surfaceGradient: 'from-[#1d1c22] via-[#2a2831] to-[#3f2030]',
  },
];

export const PARTNER_BRANDS_ROW_1: CraftHighlightItem[] = [
  { id: 'c-fimo', name: 'FIMO Soft', subtitle: 'خمیر پلیمری پختی آلمان' },
  { id: 'c-sculpey', name: 'Sculpey', subtitle: 'ظرافت رنگ و بافت طبیعی' },
  { id: 'c-beech', name: 'Beechwood', subtitle: 'پایه چوب راش طبیعی' },
  { id: 'c-varnish', name: 'Matte Finish', subtitle: 'وارنیش محافظ ضد رطوبت' },
  { id: 'c-portrait', name: 'Custom Portrait', subtitle: 'شباهت‌سازی از روی عکس' },
  { id: 'c-handmade', name: '100% Handmade', subtitle: 'ساخت تک‌تک جزئیات با دست' },
];

export const PARTNER_BRANDS_ROW_2: CraftHighlightItem[] = [
  { id: 'c-anniversary', name: 'Anniversary', subtitle: 'هدیه سالگرد و ماهگرد' },
  { id: 'c-birthday', name: 'Birthday Gift', subtitle: 'هدیه تولد شخصی‌سازی‌شده' },
  { id: 'c-wedding', name: 'Wedding Topper', subtitle: 'تاپر کیک و یادبود ازدواج' },
  { id: 'c-professions', name: 'Professions', subtitle: 'عروسک مشاغل و فارغ‌التحصیلی' },
  { id: 'c-giftbox', name: 'Curated Box', subtitle: 'بسته‌بندی هدیه با کارت دستی' },
  { id: 'c-keepsake', name: 'Family Frame', subtitle: 'قاب سه‌بعدی خاطرات خانواده' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-professions',
    title: 'عروسک‌های مشاغل و رومیزی',
    subtitle: 'هدیه‌ای منحصربه‌فرد متناسب با حرفه و علایق شخصی',
    categoryId: 'custom-dolls',
    image: deskFigurineImg,
  },
  {
    id: 'spot-giftboxes',
    title: 'پک‌های هدیه و دکوراتیو',
    subtitle: 'ترکیب مینی‌عروسک، ماگ، زیرجواهری و کارت دست‌نویس',
    categoryId: 'gift-sets',
    image: clayGiftBoxSvg,
  },
];
