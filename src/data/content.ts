export type NavSectionId = 'story' | 'menu' | 'visit' | 'next';

export interface NavItem {
  readonly id: NavSectionId;
  readonly label: string;
}

export interface StoryChapter {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
}

export interface MenuItem {
  readonly name: string;
  readonly description: string;
  readonly price: string;
}

export interface MenuGroup {
  readonly id: string;
  readonly title: string;
  readonly items: readonly MenuItem[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'story', label: 'Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'visit', label: 'Visit' },
  { id: 'next', label: 'Point 02' },
] as const;

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const HERO_CONTENT = {
  headlineLines: [
    'Cool morning light,',
    'poured in Santa Barbara.',
  ] as const,
  subheadline:
    'Sora Coffee is our first sunlit bar near the coast. Clean espresso, cold drinks, and quiet seats before the day warms up.',
  ctaLabel: 'Visit Location 01',
  note: 'Open daily from 7 AM to 4 PM in Santa Barbara',
  image: {
    src: assetUrl('images/hero-interior.webp'),
    alt: 'Sunlit white plaster coffee bar interior in Santa Barbara with tall windows, pale oak counter, and cerulean ceramic cup',
  },
} as const;

export const TICKER_ITEMS: readonly string[] = [
  'Single origin roasts',
  'Cool Pacific morning breeze',
  'White plaster and pale oak',
  'Sunlit patio seating',
  'Cold brew tonic',
  'Location 01 open now',
  'Point 02 in planning',
] as const;

export const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    id: 'morning-light',
    title: 'Morning light',
    description: 'Cool breeze, early pour overs, quiet window seats.',
    image: assetUrl('images/chapter-morning.webp'),
    alt: 'Quiet oak corner table beside a tall sunlit window with an iced latte in ribbed clear glass on a cerulean saucer',
  },
  {
    id: 'the-bar',
    title: 'The bar',
    description: 'Single origin espresso, clear glass, unhurried craft.',
    image: assetUrl('images/chapter-bar.webp'),
    alt: 'Brushed stainless espresso bar against crisp white tile with ceramic pour over dripper and stoneware cups',
  },
  {
    id: 'the-patio',
    title: 'The patio',
    description: 'Whitewashed walls, pale shadows, clear sky overhead.',
    image: assetUrl('images/chapter-patio.webp'),
    alt: 'Whitewashed California outdoor patio with two bistro chairs, palm leaf shadows, and clear morning sky',
  },
] as const;

export const TAGLINE_TEXT =
  'One bright room today, quiet enough for slow mornings and ready for the next coast town.';

export const MENU_GROUPS: readonly MenuGroup[] = [
  {
    id: 'espresso-and-cold',
    title: 'Espresso and cold',
    items: [
      {
        name: 'House espresso',
        description: 'Washed citrus and roasted almond',
        price: '$4.25',
      },
      {
        name: 'Oat cortado',
        description: 'Balanced double shot with steamed oat milk',
        price: '$5.25',
      },
      {
        name: 'Clear sky tonic',
        description: 'Bright espresso over tonic water and lemon peel',
        price: '$6.25',
      },
      {
        name: 'Iced vanilla latte',
        description: 'Madagascar vanilla bean, chilled milk, crisp finish',
        price: '$6.50',
      },
      {
        name: 'Slow cold brew',
        description: 'Steeped 18 hours for cocoa and sweet plum',
        price: '$5.50',
      },
      {
        name: 'Single origin pour over',
        description: 'Rotating light roast brewed to order',
        price: '$6.75',
      },
    ],
  },
  {
    id: 'morning-plates',
    title: 'Morning plates',
    items: [
      {
        name: 'Cardamom knot',
        description: 'Warm laminated dough brushed with citrus glaze',
        price: '$5.50',
      },
      {
        name: 'Sea salt butter croissant',
        description: 'Crisp flaky layers baked each morning',
        price: '$4.75',
      },
      {
        name: 'Ricotta toast',
        description: 'Sourdough, whipped ricotta, lemon zest, honey',
        price: '$8.50',
      },
      {
        name: 'Almond morning cake',
        description: 'Tender slice finished with powdered sugar',
        price: '$5.25',
      },
      {
        name: 'Seasonal fruit bowl',
        description: 'Stone fruit, berries, and mint yogurt',
        price: '$7.75',
      },
    ],
  },
] as const;

export const MENU_IMAGE = {
  src: assetUrl('images/menu-drinks.webp'),
  alt: 'Overhead still life on white plaster with iced espresso tonic, ceramic cortado, and flaky cardamom knot pastry',
} as const;

export const MENU_NOTE = 'Full seasonal board available daily at the bar.';

export const LOCATION_CONTENT = {
  title: 'Sora Coffee, Location 01',
  address: '510 East Yanonali Street, Santa Barbara, CA 93103',
  demoBadge: 'Demo concept address',
  hours: 'Daily, 7:00 AM to 4:00 PM',
  note: 'Patio seating open. Typical morning 64 to 72°F.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=510+East+Yanonali+Street+Santa+Barbara+CA+93103',
  mapsLabel: 'Open in Google Maps',
  image: {
    src: assetUrl('images/location-exterior.webp'),
    alt: 'Minimalist white stucco coffee shop storefront on a quiet sunny Santa Barbara street with tall windows and wood bench',
  },
} as const;

export const POINT_TWO_CONTENT = {
  heading: 'Point 02 is taking shape',
  description:
    'Santa Barbara is our first room, not our last. We are scouting a second bright neighborhood space along the coast and keeping a short list for opening day.',
  confirmationUpdates:
    'Your email is recorded locally for preview. This is a demo form, so no external email was sent.',
  confirmationSpace:
    'Your space note is recorded locally for preview. This is a demo form, so no external email was sent.',
} as const;

export const LEGAL_DOCS: Record<
  'privacy' | 'terms',
  { title: string; paragraphs: readonly string[] }
> = {
  privacy: {
    title: 'Privacy',
    paragraphs: [
      'Sora Coffee is a fictional brand concept built for portfolio presentation. This site sets zero tracking cookies and loads zero analytics scripts.',
      'Details entered in the Point 02 form stay inside your current browser session only. Nothing is sent to an external server or saved to a database.',
      'Reloading or closing this tab clears any form input immediately.',
    ],
  },
  terms: {
    title: 'Terms',
    paragraphs: [
      'Sora Coffee, its Santa Barbara address, menu items, and Point 02 expansion details are fictional demonstration content.',
      'No commercial orders, mailing lists, or property submissions are processed on this site.',
      'External links such as Google Maps open in a new tab for location reference only.',
    ],
  },
} as const;

export const FOOTER_NOTICE =
  'Fictional brand concept for portfolio presentation, Santa Barbara, California';
