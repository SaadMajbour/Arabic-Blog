/*
 * Site name, as requested: «مدونة سعدالدين مجبور» (the author's blog).
 * Earlier options considered: المِداد، الملحق، الهامش.
 *
 * Every field below that is an empty string is simply not rendered.
 * Do not put invented facts here: fill them in only with real details.
 */

export const site = {
  name: 'مدونة سعدالدين مجبور',
  /** Small line above the masthead name. */
  tagline: 'ملحق صحفي',
  author: 'سعد الدين مجبور',
  authorLatin: 'Saadeddine Majbour',
  /** Production URL, used for canonical links, Open Graph and the sitemap.
   *  Change it here AND in astro.config.mjs if you add a custom domain. */
  url: 'https://arabic-blog.pages.dev',

  // ——— Fill these in (leave '' to hide) ———
  /** e.g. 'كانون الأول 2026' — shown in the masthead strip and article bylines. */
  publishedDate: '',
  /** e.g. 'ARAB 223' or the Arabic course name — shown in the footer. */
  course: 'ARAB 223',
  /** Professor's name — shown in the footer. */
  professor: 'جهاد الملاح',
  /** University name — shown in the footer. */
  university: '',
  /** Semester, e.g. 'خريف 2026' — shown in the footer. */
  semester: '',
};

/** Type labels shown above headlines. */
export const typeLabels = {
  feature: 'تقرير',
  interview: 'حوار',
} as const;

/** The two dossiers, in front-page order (first one is the lead story). */
export const dossiers = {
  basketball: { kicker: 'ملف: كرة السلة' },
  payments: { kicker: 'ملف: الدفع الرقمي' },
} as const;

export type DossierKey = keyof typeof dossiers;
export const dossierOrder: DossierKey[] = ['basketball', 'payments'];
