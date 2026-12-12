import type { ImageMetadata } from 'astro';
import team from '../assets/lebanon-national-team.png';
import omar from '../assets/omar-tabsh.png';
import whishLogo from '../assets/whish-logo.png';
import whishIcon from '../assets/whish-icon.png';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** 'wide' fills the column, 'portrait' and 'logo' are shown smaller. */
  shape: 'wide' | 'portrait' | 'logo';
}

/** One photo per article, keyed by content id. */
export const photos: Record<string, Photo> = {
  'basketball/feature': {
    src: team,
    alt: 'لاعبو المنتخب اللبناني لكرة السلة بقمصان المنتخب الحمراء',
    shape: 'wide',
  },
  'basketball/interview': {
    src: omar,
    alt: 'عمر الطبش بقميص نادي بيروت الأبيض رقم 5',
    shape: 'portrait',
  },
  'payments/feature': {
    src: whishLogo,
    alt: 'شعار Whish Money',
    shape: 'logo',
  },
  'payments/interview': {
    src: whishIcon,
    alt: 'شعار تطبيق Whish',
    shape: 'logo',
  },
};
