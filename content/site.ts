/**
 * Facts that are the same in every language: contact details, image files,
 * locations on the map, clients. Translated wording lives in content/<locale>/.
 */

export const COMPANY = {
  name: 'Logiciel ZRJ Inc',
  shortName: 'Logiciel ZRJ',
  email: 'services@logicielzrj.com',
  phone: { display: '+1 514-416-9098', href: 'tel:+15144169098' },
  regional: [
    { key: 'europe', phone: { display: '+33 7 61 48 51 00', href: 'tel:+33761485100' }, email: 'europe@logicielzrj.com' },
    { key: 'morocco', phone: { display: '+212 6 24 16 50 74', href: 'tel:+212624165074' } },
  ],
  city: 'Montréal',
  country: 'CA',
} as const;

/** The original logo files, copied unchanged. Only ever scaled proportionally. */
export const LOGO = {
  full: { src: '/brand/logo.png', width: 1024, height: 1024 },
  mark: { src: '/brand/logo-mark.png', width: 96, height: 96 },
} as const;

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

/**
 * Photos from Unsplash (free to use under the Unsplash License, https://unsplash.com/license),
 * served from Unsplash's image CDN and cropped there to 1600 × 1066 so next/image knows the size.
 * The full list with links is in REPORT.md.
 */
const photo = (id: string, width = 1600, height = 1066, quality = 80): ImageAsset => ({
  src: `https://images.unsplash.com/${id}?w=${width}&h=${height}&fit=crop&crop=entropy&q=${quality}&auto=format`,
  width,
  height,
});

export const IMAGES = {
  heroDashboard: photo('photo-1686061593213-98dad7c599b9'),
  manualPaperwork: photo('photo-1531347334762-59780ece5c76'),
  teamCollaboration: photo('photo-1690383922009-477ea4edc20d'),
  officeCorridor: photo('photo-1765371514743-45bd8e6c0a28'),
  services: {
    hero: photo('photo-1479839672679-a46483c0e7c8'),
    'compliance-checks': photo('photo-1518976024611-28bf4b48222e'),
    'workflow-automation': photo('photo-1531403009284-440f080d1e12'),
    'custom-integrations': photo('photo-1518181835702-6eef8b4b2113'),
  },
  projects: {
    hero: photo('photo-1483366774565-c783b9f70e2c'),
    autoxia: photo('photo-1697461132284-7f1110d1f061'),
    judixia: photo('photo-1620342217727-32395770ea17'),
    santixia: photo('photo-1758691462878-6edc3d3da1be'),
    conduxia: photo('photo-1698047681432-006d2449c631'),
  },
  about: {
    hero: photo('photo-1774853094610-89be6f1a7690'),
    story: photo('photo-1724598340855-5a13537f67ac'),
    office: photo('photo-1505860422494-8782515c5341'),
  },
  insights: {
    'beyond-excel': photo('photo-1686061592689-312bbfb5c055'),
    'better-decisions': photo('photo-1686061594225-3e92c0cd51b0'),
    'smarter-workflows': photo('photo-1677506048148-0c914dd8197b'),
  },
  worldDots: { src: '/images/general/world-dots.svg', width: 1000, height: 414 },
} as const;

/**
 * Home hero photo wall: three columns of portrait photos that drift up and down (decorative).
 * Same Unsplash source; see REPORT.md.
 */
const tile = (id: string) => photo(id, 800, 1000);
export const HERO_WALL: ImageAsset[][] = [
  [tile('photo-1686061593213-98dad7c599b9'), tile('photo-1572635148687-307f8ca9b737'), tile('photo-1697461132284-7f1110d1f061'), tile('photo-1600172454132-ada7faa101cf')],
  [tile('photo-1741874092037-80951e183ce7'), tile('photo-1531403009284-440f080d1e12'), tile('photo-1625225230517-7426c1be750c'), tile('photo-1724598340855-5a13537f67ac')],
  [tile('photo-1526235591527-15084c256bad'), tile('photo-1517816743773-6e0fd518b4a6'), tile('photo-1690383922009-477ea4edc20d'), tile('photo-1570993492881-25240ce854f4')],
];

/**
 * Closing-band video: "People Working in an Office" by Kindel Media, Pexels video 6773475
 * (free Pexels License, no credit required), in three sizes. The page picks one by screen size.
 */
export const CTA_VIDEO = {
  720: '/videos/office-team-720.mp4',
  1080: '/videos/office-team-1080.mp4',
  2160: '/videos/office-team-2160.mp4',
  /** First 4K frame of the video, shown until it plays (and instead of it with reduced motion). */
  poster: { src: '/videos/office-team-poster.jpg', width: 3840, height: 2160 },
} as const;

/** Short muted loops; a small file for phones and a 1280px file for larger screens. */
export const VIDEOS = {
  analytics: { sm: '/images/video/analytics-m.mp4', lg: '/images/video/analytics-1280.mp4' },
  team: { sm: '/images/video/team-m.mp4', lg: '/images/video/team-1280.mp4' },
  meeting: { sm: '/images/video/meeting-m.mp4', lg: '/images/video/meeting-1280.mp4' },
} as const;

export const SERVICE_IDS = ['compliance-checks', 'workflow-automation', 'custom-integrations'] as const;
export const PROJECT_IDS = ['autoxia', 'judixia', 'santixia', 'conduxia'] as const;

export const CLIENTS = [
  { id: 'intelliskills', name: 'IntelliSkills Inc.', badge: { src: '/images/clients/intelliskills-brain.webp', width: 192, height: 192 } },
  { id: 'harvard', name: 'Harvard University', logo: { src: '/images/clients/harvard.svg', width: 600, height: 165 } },
  { id: 'concordia', name: 'Concordia University', logo: { src: '/images/clients/concordia.svg', width: 452, height: 108 } },
] as const;

/** Map positions (percent of the world-dots map) for each location id used in content/<locale>/contact.ts. */
export const MAP_POINTS: Record<string, { x: number; y: number; hq?: boolean }> = {
  montreal: { x: 21.18, y: 22.08, hq: true },
  gatineau: { x: 19.6, y: 20.2 },
  'rhode-island': { x: 22.6, y: 26.8 },
  orlando: { x: 18.49, y: 36.22 },
  marseille: { x: 48.4, y: 23.92 },
  tangier: { x: 44.55, y: 30.2 },
  hyderabad: { x: 73.62, y: 45.51 },
};

/**
 * Real latitude/longitude of each location (city centres; Rhode Island: Providence), for the
 * contact page globe.
 */
export const MAP_COORDS: Record<string, { lat: number; lon: number }> = {
  montreal: { lat: 45.5, lon: -73.57 },
  gatineau: { lat: 45.48, lon: -75.7 },
  'rhode-island': { lat: 41.82, lon: -71.41 },
  orlando: { lat: 28.54, lon: -81.38 },
  marseille: { lat: 43.3, lon: 5.37 },
  tangier: { lat: 35.77, lon: -5.8 },
  hyderabad: { lat: 17.39, lon: 78.49 },
};

