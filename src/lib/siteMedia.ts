/**
 * Gallery and catering media, served from /public/media so the files work on
 * any static host (Lovable hosting or Vercel) without managed-asset pointers.
 * Stills are 4:5 crops (540×675) taken from the Zeren dining vlog.
 */
export interface SiteStill {
  id: string;
  title: string;
  caption: string;
  alt: string;
  webp: string;
  jpg: string;
  width: number;
  height: number;
}

const still = (id: string, file: string, title: string, caption: string, alt: string): SiteStill => ({
  id,
  title,
  caption,
  alt,
  webp: `/media/${file}.webp`,
  jpg: `/media/${file}.jpg`,
  width: 540,
  height: 675,
});

export const diningVlog = {
  title: 'A morning at Zeren',
  description: 'Brunch plates, fresh pours and the kitchen at work, filmed by guests at the table.',
  mp4: '/media/zeren-dining-vlog.mp4',
  poster: {
    webp: '/media/zeren-dining-vlog-poster.webp',
    jpg: '/media/zeren-dining-vlog-poster.jpg',
  },
  width: 540,
  height: 960,
  durationLabel: '1:45',
} as const;

export const DISH_STILLS: SiteStill[] = [
  still('full-brunch-plate', 'zeren-dish-full-brunch-plate', 'The full brunch plate', 'Sausage, beans, eggs, pancake and fresh fruit', 'A brunch plate with a sausage, baked beans, scrambled eggs, a sugar-dusted pancake and fresh fruit'),
  still('plantain-and-sides', 'zeren-dish-plantain-and-sides', 'Golden plantain', 'Fried plantain served alongside brunch', 'A plate of golden fried plantain next to citrus and dragon fruit'),
  still('caramel-french-toast', 'zeren-dish-caramel-french-toast', 'Caramel French toast', 'French toast with a caramel crumble topping', 'French toast topped with caramel sauce and crumble, with berry pancakes behind'),
  still('berry-pancakes', 'zeren-dish-berry-pancakes', 'Berry pancakes', 'Pancakes with berry compote and butter', 'A stack of pancakes topped with berry compote and strawberries, with a pot of butter'),
  still('fruit-and-eggs-platter', 'zeren-dish-fruit-and-eggs-platter', 'Fruit and eggs platter', 'Avocado, berries, passion fruit and scrambled eggs', 'A platter of sliced avocado, a carved rose garnish, berries, passion fruit and scrambled eggs on toast'),
  still('iced-latte-brunch', 'zeren-dish-iced-latte-brunch', 'Iced latte and brunch', 'An iced latte with a fruit and eggs plate', 'An iced latte with a red-striped straw beside a fruit and eggs brunch plate'),
];

export const chefPlating = still(
  'chef-plating',
  'zeren-chef-plating',
  'Plated in our kitchen',
  'A Zeren chef finishing a brunch platter',
  'Gloved hands finishing a brunch platter with an avocado and a carved rose garnish',
);
