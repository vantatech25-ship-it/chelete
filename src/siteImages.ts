/**
 * Static image paths served from /public/images/.
 * Each section of the site uses its own DISTINCT image set so the same
 * photo never repeats on a single page.
 *
 * 13 unique images available:
 *   hero.jpg, auth.jpg, strip.jpg, card.jpg, team-banner.jpg, founder-ceo.png,
 *   pillar-1..3.jpg, extra-1..4.jpg
 */

/** Single-use images that anchor specific sections */
export const SITE_IMAGES = {
  hero: '/images/hero.jpg',
  auth: '/images/auth.jpg',
  strip: '/images/strip.jpg',
  card: '/images/card.jpg',
  teamBanner: '/images/team-banner.jpg',
  founder: '/images/founder-ceo.png',
} as const

/** 3 images used for the landing "our approach" pillar cards. */
export const SITE_IMAGES_PILLARS = [
  '/images/pillar-1.jpg',
  '/images/pillar-2.jpg',
  '/images/pillar-3.jpg',
] as const

/** 3 images used for the homepage "Learn more" cards. */
export const SITE_IMAGES_LEARN = [
  '/images/card.jpg',
  '/images/strip.jpg',
  '/images/team-banner.jpg',
] as const

/** 3 images used for the "But lending is not all we do" holistic section. */
export const SITE_IMAGES_HOLISTIC = [
  '/images/extra-1.jpg',
  '/images/extra-2.jpg',
  '/images/extra-3.jpg',
] as const

/** 4 images used for the Loan Products cards. */
export const SITE_IMAGES_PRODUCTS = [
  '/images/pillar-1.jpg',
  '/images/pillar-2.jpg',
  '/images/pillar-3.jpg',
  '/images/extra-4.jpg',
] as const

/** 6 images used for the Team page portraits. */
export const SITE_IMAGES_TEAM = [
  '/images/founder-ceo.png',
  '/images/extra-1.jpg',
  '/images/extra-2.jpg',
  '/images/extra-3.jpg',
  '/images/extra-4.jpg',
  '/images/auth.jpg',
] as const
