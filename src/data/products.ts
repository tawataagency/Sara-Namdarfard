import type { CategoryId } from './categories';

import coupleDollImg from '../assets/images/product_couple_doll_1796637943474.jpg';
import mugClayImg from '../assets/images/product_mug_clay_1796637943608.jpg';
import keychainCharmImg from '../assets/images/product_keychain_charm_1796637943578.jpg';
import frameKeepsakeImg from '../assets/images/product_frame_keepsake_1796637944064.jpg';
import deskFigurineImg from '../assets/images/product_desk_figurine_1796637943982.jpg';
import clayBookmarkSvg from '../assets/images/clay_bookmark.svg';
import clayJewelryDishSvg from '../assets/images/clay_jewelry_dish.svg';
import clayBabyKeepsakeSvg from '../assets/images/clay_baby_keepsake.svg';
import clayWeddingTopperSvg from '../assets/images/clay_wedding_topper.svg';
import clayGiftBoxSvg from '../assets/images/clay_gift_box.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'clay-couple-doll',
    title: 'عروسک خمیری سفارشی زوج روی پایه چوب راش',
    englishModel: 'Custom Couple Portrait Figurine',
    brandName: 'سارا نامدارفرد',
    categoryId: 'custom-dolls',
    categoryLabel: 'عروسک‌های سفارشی',
    image: coupleDollImg,
    gallery: [coupleDollImg, clayWeddingTopperSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'سفارش ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ساخته‌شده با خمیر پلیمری آلمانی بر اساس عکس دلخواه شما، با بافت لباس و حالت چهره اختصاصی.',
    fullDescription:
      'عروسک خمیری زوج برای ثبت لحظه‌های خاص مثل سالگرد آشنایی، نامزدی یا تولد طراحی و تماماً با دست فرم‌دهی می‌شود. مدل مو، لباس، اکسسوری و پلاک یادبود روی پایه چوبی کاملاً مطابق با عکس و سلیقه شما قابل اجراست.',
    variants: [
      {
        id: 'couple-16cm-classic',
        label: 'ارتفاع ۱۶ سانتی‌متر · پایه چوب راش گرد',
        colorName: 'پالت گرم زمستانی',
        colorHex: '#b47b44',
        optionGroupLabel: 'ابعاد و سبک اجرا',
        optionValue: '16 cm · پایه راش طبیعی',
        price: 2450000,
        originalPrice: 2800000,
        stock: 6,
        image: coupleDollImg,
      },
      {
        id: 'couple-20cm-deluxe',
        label: 'ارتفاع ۲۰ سانتی‌متر · با حکاکی اسم و تاریخ',
        colorName: 'پالت کلاسیک رمانتیک',
        colorHex: '#b8325a',
        optionGroupLabel: 'ابعاد و سبک اجرا',
        optionValue: '20 cm · پلاک حکاکی‌شده',
        price: 3150000,
        originalPrice: 3500000,
        stock: 4,
        image: coupleDollImg,
      },
      {
        id: 'couple-24cm-collector',
        label: 'ارتفاع ۲۴ سانتی‌متر · نسخه نمایشگاهی با باکس شیشه‌ای',
        colorName: 'ذغالی و طلایی',
        colorHex: '#27272a',
        optionGroupLabel: 'ابعاد و سبک اجرا',
        optionValue: '24 cm · باکس محافظ',
        price: 3980000,
        stock: 0,
        image: coupleDollImg,
      },
    ],
    specs: [
      { label: 'متریال اصلی', value: 'خمیر پلیمری پختی درجه‌یک (FIMO / Sculpey)' },
      { label: 'پایه نگهدارنده', value: 'چوب راش طبیعی روغن‌کاری‌شده ضد رطوبت' },
      { label: 'پوشش محافظ', value: 'وارنیش مات ضدگردوغبار و مقاوم در برابر تغییر رنگ' },
      { label: 'زمان آماده‌سازی', value: '۷ تا ۱۰ روز کاری پس از تأیید طرح' },
      { label: 'بسته‌بندی', value: 'جعبه هدیه ضربه‌گیر به‌همراه کارت دست‌نویس' },
    ],
    faqs: [
      {
        question: 'برای سفارش عروسک از روی عکس چه تصاویری لازم است؟',
        answer: 'یک تا دو عکس واضح از چهره و تصویری از مدل لباس یا اکسسوری دلخواه کافی است؛ در صورت تمایل جزئیات رنگ لباس قابل تغییر است.',
      },
      {
        question: 'آیا عروسک‌های خمیری در برابر شست‌وشو یا گردگیری مقاوم هستند؟',
        answer: 'پس از پخت و اجرای لایه محافظ، سطح خمیر کاملاً سفت و مقاوم می‌شود و با دستمال خشک یا مرطوب به‌آرامی تمیز می‌گردد.',
      },
    ],
  },
  {
    id: 'clay-floral-mug',
    title: 'ماگ سرامیکی دست‌ساز با عروسک برجسته گل و بهار',
    englishModel: 'Hand-Sculpted Relief Ceramic Mug',
    brandName: 'سارا نامدارفرد',
    categoryId: 'mugs',
    categoryLabel: 'ماگ و ظروف خمیری',
    image: mugClayImg,
    gallery: [mugClayImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ماگ سرامیکی کرم‌مات همراه با کاراکتر سه‌بعدی خمیری، دسته‌گل مینیاتوری و چسب رزین ضدآب.',
    fullDescription:
      'این ماگ هنری ترکیبی از سرامیک باکیفیت و مجسمه‌سازی مینیاتوری با خمیر پلیمری است. تمام گلبرگ‌ها و بافت لباس به‌صورت تک‌تک فرم داده شده و با چسب تخصصی دوجزئی روی بدنه ماگ فیکس می‌شوند.',
    variants: [
      {
        id: 'mug-cream-350',
        label: 'کرم خال‌دار · ۳۵۰ میلی‌لیتر',
        colorName: 'کرم خال‌دار',
        colorHex: '#e7dec8',
        optionGroupLabel: 'حجم و مدل',
        optionValue: '350 ml · طرح آماده یا سفارشی',
        price: 980000,
        originalPrice: 1150000,
        stock: 11,
        image: mugClayImg,
      },
      {
        id: 'mug-blush-400',
        label: 'رز پودری · ۴۰۰ میلی‌لیتر با اسم دلخواه',
        colorName: 'رز پودری',
        colorHex: '#d9728c',
        optionGroupLabel: 'حجم و مدل',
        optionValue: '400 ml · همراه پلاک اسم',
        price: 1180000,
        stock: 7,
        image: mugClayImg,
      },
    ],
    specs: [
      { label: 'جنس ماگ', value: 'سرامیک لعاب‌دار مقاوم در برابر حرارت نوشیدنی داغ' },
      { label: 'تزئین برجسته', value: 'خمیر پلیمری پختی ضدآب با پوشش محافظ براق/مات' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی دستی ملایم با اسکاچ نرم (بدون ماشین ظرفشویی)' },
      { label: 'شخصی‌سازی', value: 'امکان تغییر رنگ مو، لباس و افزودن نام کوتاه' },
    ],
    faqs: [
      {
        question: 'آیا هنگام شست‌وشو عروسک از روی ماگ جدا می‌شود؟',
        answer: 'خیر، پس از پخت کامل با چسب اپوکسی مقاوم به آب و حرارت متصل می‌شود و برای استفاده روزمره کاملاً ایمن است.',
      },
    ],
  },
  {
    id: 'clay-family-frame',
    title: 'قاب یادبود سه‌بعدی خانواده با مینی‌عروسک‌های شخصی‌سازی‌شده',
    englishModel: '3D Polymer Clay Family Shadow Box',
    brandName: 'سارا نامدارفرد',
    categoryId: 'frames',
    categoryLabel: 'قاب و یادبود',
    image: frameKeepsakeImg,
    gallery: [frameKeepsakeImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'قاب چوب بلوط عمیق با پس‌زمینه کتان، مجسمه‌های مینیاتوری اعضای خانواده و المان‌های خاطره‌انگیز.',
    fullDescription:
      'قاب یادبود خانواده یک اثر هنری ماندگار برای دیوار منزل یا هدیه روز مادر و پدر است. اعضای خانواده، حیوان خانگی، پلاک تاریخ و نمادهای کوچک علایق شخصی با ظرافت تمام درون قاب شیشه‌دار چیدمان می‌شوند.',
    variants: [
      {
        id: 'frame-oak-25',
        label: 'چوب بلوط · ۲۵×۲۵ سانتی‌متر (تا ۳ نفر)',
        colorName: 'بلوط طبیعی',
        colorHex: '#c99b6b',
        optionGroupLabel: 'سایز قاب',
        optionValue: '25×25 cm · تا ۳ کاراکتر',
        price: 2850000,
        originalPrice: 3250000,
        stock: 5,
        image: frameKeepsakeImg,
      },
      {
        id: 'frame-walnut-30',
        label: 'چوب گردو · ۳۰×۳۰ سانتی‌متر (تا ۵ نفر)',
        colorName: 'گردویی تیره',
        colorHex: '#5c4033',
        optionGroupLabel: 'سایز قاب',
        optionValue: '30×30 cm · تا ۵ کاراکتر',
        price: 3650000,
        stock: 3,
        image: frameKeepsakeImg,
      },
    ],
    specs: [
      { label: 'جنس قاب', value: 'چوب طبیعی بلوط یا گردو با شیشه شفاف محافظ گردوغبار' },
      { label: 'ابعاد و عمق', value: 'عمق ۵ سانتی‌متری مناسب نمایش ایستاده و دیواری' },
      { label: 'بستر داخلی', value: 'پارچه کتان نخ طبیعی به‌همراه طاقچه چوبی مینیاتوری' },
      { label: 'زمان ساخت', value: '۸ تا ۱۲ روز کاری' },
    ],
    faqs: [
      {
        question: 'آیا امکان اضافه کردن عروسک حیوان خانگی یا المان‌های کوچک وجود دارد؟',
        answer: 'بله، سگ، گربه، کتاب، کلید خانه جدید یا تاریخ یادبود بدون محدودیت در طراحی قاب جای می‌گیرند.',
      },
    ],
  },
  {
    id: 'clay-portrait-keychain',
    title: 'جاسوئیچی و آویز کیف خمیری طرح چهره چیبی با گل مینیاتوری',
    englishModel: 'Chibi Portrait Clay Keychain',
    brandName: 'سارا نامدارفرد',
    categoryId: 'charms',
    categoryLabel: 'جاسوئیچی و اکسسوری',
    image: keychainCharmImg,
    gallery: [keychainCharmImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'آویز سبک و مقاوم با یراق برنجی طلایی مات، طراحی فانتزی از چهره و دسته‌گل کوچک.',
    fullDescription:
      'اگر به‌دنبال یک هدیه دوست‌داشتنی، سبک و همیشه همراه هستید، جاسوئیچی چیبی با خمیر پلیمری انعطاف‌پذیر ساخته می‌شود تا در استفاده روزمره داخل کیف یا همراه کلید دچار شکستگی نشود.',
    variants: [
      {
        id: 'charm-gold-flower',
        label: 'یراق طلایی مات · با آویز گل',
        colorName: 'صورتی گل‌بهی',
        colorHex: '#d9728c',
        optionGroupLabel: 'نوع یراق',
        optionValue: 'گیره برنجی طلایی + آویز گل',
        price: 490000,
        originalPrice: 580000,
        stock: 15,
        image: keychainCharmImg,
      },
      {
        id: 'charm-silver-minimal',
        label: 'یراق نقره‌ای استیل · مدل مینیمال',
        colorName: 'نقره‌ای استیل',
        colorHex: '#94a3b8',
        optionGroupLabel: 'نوع یراق',
        optionValue: 'حلقه استیل ضدحساسیت',
        price: 450000,
        stock: 10,
        image: keychainCharmImg,
      },
    ],
    specs: [
      { label: 'ارتفاع عروسک', value: 'حدود ۶ تا ۷ سانتی‌متر' },
      { label: 'ویژگی متریال', value: 'خمیر پلیمری نیمه‌انعطاف ضدشکنندگی در ضربه‌های روزمره' },
      { label: 'یراق‌آلات', value: 'استیل و برنج رنگ‌ثابت' },
    ],
    faqs: [
      {
        question: 'وزن جاسوئیچی چقدر است؟ آیا برای آویز کیف مناسب است؟',
        answer: 'وزن کل اثر کمتر از ۲۵ گرم است و برای دسته کیف، کوله‌پشتی و کلید خودرو کاملاً ایده‌آل است.',
      },
    ],
  },
  {
    id: 'clay-artist-desk',
    title: 'مجسمه رومیزی سفارشی مشاغل (هنرمند و نقاش) روی استند چوبی',
    englishModel: 'Custom Profession Desk Figurine',
    brandName: 'سارا نامدارفرد',
    categoryId: 'custom-dolls',
    categoryLabel: 'عروسک‌های سفارشی',
    image: deskFigurineImg,
    gallery: [deskFigurineImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'تندیس فانتزی متناسب با شغل یا هنر شما (نقاش، پزشک، معمار، برنامه‌نویس و...) برای میز کار.',
    fullDescription:
      'مجسمه‌های رومیزی مشاغل یکی از محبوب‌ترین هدایای شخصی‌سازی‌شده برای جشن فارغ‌التحصیلی، روز معلم، روز پزشک و افتتاح کسب‌وکار هستند. تمامی ابزارهای کوچک مثل پالت رنگ، قلم‌مو یا کتاب با ظرافت اجرا می‌شوند.',
    variants: [
      {
        id: 'desk-14cm-artist',
        label: 'ارتفاع ۱۴ سانتی‌متر · تم نقاش و هنرمند',
        colorName: 'آبی جین و خردلی',
        colorHex: '#3b6d8c',
        optionGroupLabel: 'شخصیت و شغل',
        optionValue: '14 cm · تم هنری',
        price: 1680000,
        originalPrice: 1920000,
        stock: 8,
        image: deskFigurineImg,
      },
      {
        id: 'desk-16cm-custom',
        label: 'ارتفاع ۱۶ سانتی‌متر · اجرای شغل دلخواه شما',
        colorName: 'شخصی‌سازی کامل',
        colorHex: '#b8325a',
        optionGroupLabel: 'شخصیت و شغل',
        optionValue: '16 cm · طراحی اختصاصی شغل',
        price: 1950000,
        stock: 6,
        image: deskFigurineImg,
      },
    ],
    specs: [
      { label: 'ابعاد پایه', value: 'قطر ۹ سانتی‌متر چوب راش تراش‌خورده' },
      { label: 'جزئیات قابل سفارش', value: 'لباس فرم، ابزار کار، رنگ چشم و مدل مو' },
      { label: 'زمان آماده‌سازی', value: '۶ تا ۹ روز کاری' },
    ],
    faqs: [
      {
        question: 'برای مشاغل دیگر مثل معماری یا پزشکی هم قابل سفارش است؟',
        answer: 'بله، در نسخه شخصی‌سازی‌شده تمام ابزارها و پوشش متناسب با شغل مورد نظر شما طراحی و ساخته می‌شود.',
      },
    ],
  },
  {
    id: 'clay-wedding-topper',
    title: 'تاپر کیک و مجسمه یادبود عروس و داماد با طاق گل',
    englishModel: 'Bespoke Wedding Cake Topper',
    brandName: 'سارا نامدارفرد',
    categoryId: 'custom-dolls',
    categoryLabel: 'عروسک‌های سفارشی',
    image: clayWeddingTopperSvg,
    gallery: [clayWeddingTopperSvg, coupleDollImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'مجسمه سبک عروس و داماد با تاج گل خمیری؛ قابل استفاده روی کیک مراسم و یادگاری همیشگی.',
    fullDescription:
      'تاپر عروسی پس از اتمام مراسم به‌عنوان دکور یادبود روی کنسول یا کتابخانه باقی می‌ماند. مدل لباس عروس، دسته‌گل و کت‌وشلوار داماد طبق عکس لباس واقعی شما اجرا می‌شود.',
    variants: [
      {
        id: 'topper-arch-gold',
        label: 'طاق گل طلایی · ارتفاع ۱۸ سانتی‌متر',
        colorName: 'سفید و رزگلد',
        colorHex: '#d4a359',
        optionGroupLabel: 'مدل پایه',
        optionValue: '18 cm · با طاق گل',
        price: 2780000,
        originalPrice: 3100000,
        stock: 4,
        image: clayWeddingTopperSvg,
      },
      {
        id: 'topper-minimal-wood',
        label: 'پایه چوبی مینیمال · ارتفاع ۱۶ سانتی‌متر',
        colorName: 'عاجی و چوب طبیعی',
        colorHex: '#c99b6b',
        optionGroupLabel: 'مدل پایه',
        optionValue: '16 cm · پایه ساده',
        price: 2350000,
        stock: 5,
        image: clayWeddingTopperSvg,
      },
    ],
    specs: [
      { label: 'وزن استاندارد کیک', value: 'سبک‌سازی‌شده با هسته فویل داخلی مناسب قرارگیری روی کیک' },
      { label: 'ضخامت پایه', value: 'صفحه بهداشتی زیر پایه چوبی' },
      { label: 'زمان سفارش', value: 'حداقل ۱۰ روز پیش از تاریخ مراسم' },
    ],
    faqs: [
      {
        question: 'آیا قرار دادن این تاپر روی خامه کیک مشکلی ایجاد نمی‌کند؟',
        answer: 'زیر پایه از روکش بهداشتی استفاده می‌شود تا تماس مستقیم با خامه نداشته باشد و به‌راحتی تمیز شود.',
      },
    ],
  },
  {
    id: 'clay-botanical-bookmark',
    title: 'بوکمارک هنری با برجسته‌سازی گل رز و برگ خمیری',
    englishModel: 'Botanical Polymer Clay Bookmark',
    brandName: 'سارا نامدارفرد',
    categoryId: 'charms',
    categoryLabel: 'جاسوئیچی و اکسسوری',
    image: clayBookmarkSvg,
    gallery: [clayBookmarkSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'چوب‌الف کاغذی ضخیم و لمینت مات همراه با شاخه گل سه‌بعدی خمیری و منگوله ابریشمی.',
    fullDescription:
      'هدیه‌ای ظریف و شاعرانه برای دوستداران کتاب و مطالعه؛ ترکیب تصویرسازی لطیف با گلبرگ‌های دست‌ساز خمیری که حال‌وهوای خاصی به صفحات کتاب می‌بخشد.',
    variants: [
      {
        id: 'bookmark-rose-std',
        label: 'طرح گل رز و کفشدوزک',
        colorName: 'گلبهی و سبز یشمی',
        colorHex: '#b8325a',
        optionGroupLabel: 'مدل',
        optionValue: '۱۷×۵ سانتی‌متر · لمینت مخملی',
        price: 295000,
        originalPrice: 340000,
        stock: 18,
        image: clayBookmarkSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'مقوای ۳۵۰ گرم با روکش سلفون مخملی ضدخش' },
      { label: 'جزئیات خمیری', value: 'گل و برگ ظریف برجسته با پوشش محافظ' },
      { label: 'اقلام همراه', value: 'کارت هدیه کوچک و پاکت دست‌ساز' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان اسم دریافت‌کننده هدیه را روی بوکمارک نوشت؟',
        answer: 'بله، امکان درج نام کوتاه یا جمله یادبود به خط خوش روی لبه پایینی وجود دارد.',
      },
    ],
  },
  {
    id: 'clay-trinket-dish',
    title: 'سینی و زیرجواهری دست‌ساز با مجسمه خرگوش سفید',
    englishModel: 'Sculpted Bunny Ring & Jewelry Dish',
    brandName: 'سارا نامدارفرد',
    categoryId: 'gift-sets',
    categoryLabel: 'پک هدیه و دکوراتیو',
    image: clayJewelryDishSvg,
    gallery: [clayJewelryDishSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ظرف دکوراتیو لبه طلایی برای نگهداری انگشتر، گوشواره و ساعت روی میز آرایش.',
    fullDescription:
      'زیرجواهری خمیری با بافت طبیعی دست‌ساز و دورگیری طلایی، همراه با مینی‌خرگوش سفید نشسته روی لبه ظرف که نظم و زیبایی خاصی به میز شما می‌دهد.',
    variants: [
      {
        id: 'dish-cream-gold',
        label: 'کرم استخوانی با لبه طلایی',
        colorName: 'کرم و طلایی',
        colorHex: '#d4a359',
        optionGroupLabel: 'قطر ظرف',
        optionValue: '۱۲ سانتی‌متر · دست‌ساز',
        price: 680000,
        stock: 9,
        image: clayJewelryDishSvg,
      },
    ],
    specs: [
      { label: 'قطر ظرف', value: '۱۲ سانتی‌متر با عمق ۲.۵ سانتی‌متر' },
      { label: 'روکش نهایی', value: 'ورق طلای ظریف و رزین محافظ ضدخش' },
      { label: 'کاربری', value: 'نگهداری اکسسوری، انگشتر و شمع‌های کوچک' },
    ],
    faqs: [],
  },
  {
    id: 'clay-baby-keepsake',
    title: 'تندیس یادبود نوزاد روی ابر و رنگین‌کمان با تاریخ تولد',
    englishModel: 'Newborn Milestone Clay Keepsake',
    brandName: 'سارا نامدارفرد',
    categoryId: 'frames',
    categoryLabel: 'قاب و یادبود',
    image: clayBabyKeepsakeSvg,
    gallery: [clayBabyKeepsakeSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'یادگاری ظریف برای جشن قدم، سیسمونی و تولد یک‌سالگی با رنگ‌های پاستلی ملایم.',
    fullDescription:
      'تندیس یادبود نوزاد با رنگ‌های آرامش‌بخش پاستلی، نام کودک و تاریخ تولد روی قلب چوبی طراحی می‌شود و برای اتاق کودک گزینه‌ای ایمن و بادوام است.',
    variants: [
      {
        id: 'baby-berry-pastel',
        label: 'رنگ‌بندی رز و پاستلی',
        colorName: 'رز و پاستلی',
        colorHex: '#d9728c',
        optionGroupLabel: 'تم رنگی',
        optionValue: 'پاستلی گرم · با پلاک اسم',
        price: 1520000,
        originalPrice: 1750000,
        stock: 6,
        image: clayBabyKeepsakeSvg,
      },
      {
        id: 'baby-sage-pastel',
        label: 'رنگ‌بندی سبز مریم‌گلی و کرم',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#6ba37c',
        optionGroupLabel: 'تم رنگی',
        optionValue: 'پاستلی ملایم · با پلاک اسم',
        price: 1520000,
        stock: 5,
        image: clayBabyKeepsakeSvg,
      },
    ],
    specs: [
      { label: 'ارتفاع کلی', value: '۱۳ سانتی‌متر روی پایه چوب راش ۱۴ سانتی‌متری' },
      { label: 'متریال', value: 'خمیر پلیمری غیرسمی و پوشش بدون بو' },
      { label: 'شخصی‌سازی', value: 'درج نام، تاریخ تولد، قد و وزن نوزاد' },
    ],
    faqs: [],
  },
  {
    id: 'clay-signature-giftbox',
    title: 'باکس هدیه سفارشی سارا نامدارفرد (مینی‌عروسک + بج گل + کارت)',
    englishModel: 'Curated Artisan Gift Box',
    brandName: 'سارا نامدارفرد',
    categoryId: 'gift-sets',
    categoryLabel: 'پک هدیه و دکوراتیو',
    image: clayGiftBoxSvg,
    gallery: [clayGiftBoxSvg, keychainCharmImg, clayBookmarkSvg],
    hasVariants: true,
    shortDescription:
      'پکیج کامل هدیه شامل یک مینی‌عروسک سفارشی، گل‌سینه خمیری، روبان ساتن و کارت دست‌نویس.',
    fullDescription:
      'اگر می‌خواهید یک هدیه آماده، منسجم و کاملاً شخصی‌سازی‌شده تقدیم کنید، این باکس اختصاصی تمام اقلام هماهنگ را در بسته‌بندی کادویی شکیل گرد هم آورده است.',
    variants: [
      {
        id: 'giftbox-berry',
        label: 'پکیج زرشکی-صورتی با مینی‌عروسک و گل‌سینه',
        colorName: 'زرشکی کلاسیک',
        colorHex: '#b8325a',
        optionGroupLabel: 'محتوای باکس',
        optionValue: 'مینی‌عروسک + گل‌سینه + کارت',
        price: 1890000,
        originalPrice: 2150000,
        stock: 7,
        image: clayGiftBoxSvg,
      },
      {
        id: 'giftbox-vip-mug',
        label: 'پکیج کامل همراه با ماگ خمیری سفارشی',
        colorName: 'طلایی و کرم',
        colorHex: '#d4a359',
        optionGroupLabel: 'محتوای باکس',
        optionValue: 'ماگ سفارشی + جاسوئیچی + کارت',
        price: 2490000,
        stock: 4,
        image: clayGiftBoxSvg,
      },
    ],
    specs: [
      { label: 'ابعاد جعبه', value: '۲۲×۱۸×۸ سانتی‌متر مقوای سخت با روبان ساتن' },
      { label: 'متن اختصاصی', value: 'چاپ یا دست‌نویس پیام دلخواه شما روی کارت کتان' },
      { label: 'زمان آماده‌سازی', value: '۵ تا ۸ روز کاری' },
    ],
    faqs: [
      {
        question: 'آیا امکان ارسال مستقیم باکس به آدرس گیرنده هدیه وجود دارد؟',
        answer: 'بله، باکس بدون فاکتور قیمت و همراه با کارت تبریک دست‌نویس مستقیماً برای عزیزتان بسته‌بندی می‌شود.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
