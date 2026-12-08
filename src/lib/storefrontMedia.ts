/**
 * Zeren storefront media, served from /public/media so the files work on any
 * static host (Lovable hosting or Vercel) without managed-asset pointers.
 */
export const storefrontMedia = {
  loop: {
    webm: '/media/zeren-storefront-loop.webm',
    mp4: '/media/zeren-storefront-loop.mp4',
  },
  poster: {
    webp: '/media/zeren-storefront-poster.webp',
    jpg: '/media/zeren-storefront-poster.jpg',
  },
  photo: {
    webp: '/media/zeren-storefront.webp',
    jpg: '/media/zeren-storefront.jpg',
  },
  width: 540,
  height: 960,
  alt: 'The sage-green Zeren shopfront on Bolton Crescent, with its sign above the door and a chalkboard menu outside',
} as const;
