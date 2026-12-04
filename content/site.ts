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
const photo = (id: string, width = 1600, height = 1066): ImageAsset => ({
  src: `https://images.unsplash.com/${id}?w=${width}&h=${height}&fit=crop&crop=entropy&q=80&auto=format`,
  width,
  height,
});

export const IMAGES = {
  heroDashboard: photo('photo-1551288049-bebda4e38f71'),
  manualPaperwork: photo('photo-1583521214690-73421a1829a9'),
  teamCollaboration: photo('photo-1680459575585-390ed5cfcae0'),
  ctaMeeting: photo('photo-1758518731706-be5d5230e5a5'),
  officeCorridor: photo('photo-1497366754035-f200968a6e72'),
  services: {
    hero: photo('photo-1564457461758-8ff96e439e83'),
    'compliance-checks': photo('photo-1754548930574-6a995e5eb5a7'),
    'workflow-automation': photo('photo-1716191299980-a6e8827ba10b'),
    'custom-integrations': photo('photo-1627398242454-45a1465c2479'),
  },
  projects: {
    hero: photo('photo-1758691736483-5f600b509962'),
    autoxia: photo('photo-1697461132284-7f1110d1f061'),
    judixia: photo('photo-1767972159871-b9f5d320be2b'),
    santixia: photo('photo-1758691462353-36b215702253'),
  },
  about: {
    hero: photo('photo-1522071820081-009f0129c71c'),
    story: photo('photo-1681949287382-052ea3954a51'),
    office: photo('photo-1631193816258-28b44b21e78b'),
  },
  insights: {
    'beyond-excel': photo('photo-1587400563263-e77a5590bfe7'),
    'better-decisions': photo('photo-1758691736545-5c33b6255dca'),
    'smarter-workflows': photo('photo-1655393001768-d946c97d6fd1'),
  },
  worldDots: { src: '/images/general/world-dots.svg', width: 1000, height: 414 },
} as const;

/** Short muted loops; a small file for phones and a 1280px file for larger screens. */
export const VIDEOS = {
  analytics: { sm: '/images/video/analytics-m.mp4', lg: '/images/video/analytics-1280.mp4' },
  team: { sm: '/images/video/team-m.mp4', lg: '/images/video/team-1280.mp4' },
  meeting: { sm: '/images/video/meeting-m.mp4', lg: '/images/video/meeting-1280.mp4' },
} as const;

export const SERVICE_IDS = ['compliance-checks', 'workflow-automation', 'custom-integrations'] as const;
export const PROJECT_IDS = ['autoxia', 'judixia', 'santixia'] as const;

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

/** Photo credit shown in the footer (Unsplash; no attribution is required, but it is given). */
export const PHOTO_CREDIT = {
  author: 'Unsplash',
  source: 'https://unsplash.com',
  license: 'Unsplash License',
  licenseUrl: 'https://unsplash.com/license',
} as const;
