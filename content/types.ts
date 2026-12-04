/**
 * Shapes of the editable content files in content/<locale>/.
 *
 * Inline formatting inside strings (rendered by components/ui/RichText):
 *   **bold**   *emphasis*   [link text](/contact?reason=demo#contact-form)
 * Internal links are written without the language prefix; it is added automatically.
 */

export type Locale = 'en' | 'fr' | 'ar' | 'it' | 'es';

export interface Meta {
  title: string;
  description: string;
}

/** A heading split into lines; `accent` lines are drawn in the brand lime. */
export type HeadingLines = { text: string; accent?: boolean }[];

export interface Cta {
  eyebrow: string;
  title: string;
  text?: string;
}

export interface PageHero {
  imageAlt: string;
  breadcrumbHome: string;
  eyebrow: string;
  title: HeadingLines;
  lead: string;
}

export interface HomeContent {
  meta: Meta;
  hero: {
    eyebrow: string;
    title: HeadingLines;
    lead: string;
    secondaryCta: string;
    pointsLabel: string;
    points: string[];
    imageAlt: string;
    cardBarsLabel: string;
    cardFlowLabel: string;
    flowSteps: string[];
  };
  ticker: string[];
  challenge: {
    eyebrow: string;
    title: HeadingLines;
    lead: string;
    problem: { tag: string; title: string; items: { strong: string; text: string }[] };
    solution: { tag: string; title: string; items: { strong: string; text: string }[] };
    imageAlt: string;
    quote: string;
    quoteSource: string;
  };
  demo: {
    eyebrow: string;
    title: string;
    lead: string;
    pickerLegend: string;
    docs: { id: string; kind: string; product: string }[];
    tryOwn: string;
    note: string;
    appLabel: string;
    scoreLabel: string;
  };
  services: {
    eyebrow: string;
    title: string;
    viewAll: string;
    learnMore: string;
    items: { title: string; text: string; imageAlt: string }[];
  };
  why: {
    eyebrow: string;
    title: HeadingLines;
    items: { title: string; text: string }[];
    imageAlt: string;
    quote: string;
    quoteSource: string;
  };
  stats: { value: number; label: string }[];
  projects: {
    eyebrow: string;
    title: string;
    viewAll: string;
    viewProject: string;
    items: { meta: string; name: string; subtitle: string; text: string; imageAlt: string }[];
  };
  clients: {
    eyebrow: string;
    title: string;
    lead: string;
    requestReference: string;
    tag: string;
  };
  cta: Cta;
}

export interface AboutContent {
  meta: Meta;
  hero: PageHero & { secondaryCta: string };
  story: { eyebrow: string; title: string; lede: string; paragraphs: string[]; imageAlt: string };
  whatWeDo: { eyebrow: string; title: string; lead: string; pillars: string[]; link: string; imageAlt: string };
  missionVision: { eyebrow: string; title: string; items: { label: string; statement: string; text: string }[] };
  values: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  cta: Cta;
}

export interface ServicesContent {
  meta: Meta;
  hero: PageHero & { indexLabel: string };
  listLabel: string;
  items: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    problemLabel: string;
    problem: string;
    solutionLabel: string;
    solution: string;
    imageAlt: string;
    relatedProjects?: string;
  }[];
  approach: { eyebrow: string; title: string; steps: { label: string; title: string; text: string }[] };
  cta: Cta;
}

export interface ProjectsContent {
  meta: Meta;
  hero: PageHero & { indexLabel: string };
  railLabel: string;
  items: {
    id: string;
    category: string;
    status?: string;
    name: string;
    subtitle: string;
    lede: string;
    paragraphs: string[];
    objectiveLabel: string;
    objective: string;
    featuresLabel?: string;
    features: { title: string; text: string }[];
    imageAlt: string;
  }[];
  cta: Cta;
}

export interface FaqContent {
  meta: Meta;
  hero: PageHero;
  aside: { eyebrow: string; title: string; lead: string };
  items: { question: string; answer: string[] }[];
}

export type ArticleBlock =
  | { type: 'h'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] };

export interface InsightsContent {
  meta: Meta;
  hero: PageHero;
  list: {
    eyebrow: string;
    title: string;
    readMore: string;
    backToArticles: string;
    sectionLabel: string;
  };
  articles: {
    id: string;
    category: string;
    date: string;
    readTime: string;
    title: string;
    excerpt: string;
    imageAlt: string;
    lede: string;
    body: ArticleBlock[];
  }[];
}

export interface FormField {
  label: string;
  optional?: string;
  requiredMsg?: string;
}

export interface ContactContent {
  meta: Meta;
  hero: PageHero & { call: string };
  sectionLabel: string;
  office: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    emailLabel: string;
    regionalLabel: string;
    regions: string[];
  };
  form: {
    title: string;
    intro: string;
    fields: Record<'firstName' | 'lastName' | 'company' | 'email' | 'phone' | 'subject' | 'message', FormField>;
    reasons: { value: string; label: string }[];
    privacy: string;
    submit: string;
  };
  locations: {
    eyebrow: string;
    title: string;
    lead: string;
    headOfficeBadge: string;
    items: { id: string; region: string; city: string; country: string; markerLabel: string }[];
  };
}

export type DemoStatus = 'met' | 'partial' | 'gap';

export interface DemoData {
  ui: {
    run: string;
    again: string;
    running: string;
    idle: string;
    stages: string[];
    done: string;
    status: Record<DemoStatus, string>;
    evidence: string;
  };
  docs: Record<
    string,
    {
      file: string;
      lines: string[];
      reqs: { id: string; title: string; status: DemoStatus; line: number | null; note: string }[];
    }
  >;
}

export interface CommonContent {
  intelligence_automation: string;
  skip_to_content: string;
  topbar_head_office: string;
  brand_home_label: string;
  nav_main_label: string;
  home: string;
  about_us: string;
  services_solutions: string;
  projects: string;
  faq: string;
  insights: string;
  contact_us: string;
  lang_menu_label: string;
  lang_code: string;
  request_a_demo: string;
  arrow: string;
  open_menu: string;
  site_menu: string;
  close_menu: string;
  nav_mobile_label: string;
  nav_language_label: string;
  topbar_head_office_2: string;
  cta_eyebrow: string;
  cta_title: string;
  brand_home_label_2: string;
  footer_tagline: string;
  call_us: string;
  email_us: string;
  company: string;
  head_office: string;
  montr_al_canada: string;
  global_presence: string;
  presence_count: string;
  north_america: string;
  montr_al: string;
  canada_head_office: string;
  gatineau: string;
  canada: string;
  rhode_island: string;
  united_states: string;
  orlando: string;
  europe: string;
  marseille: string;
  france: string;
  africa: string;
  tangier: string;
  morocco: string;
  asia: string;
  hyderabad: string;
  india: string;
  copyright: string;
  back_to_top: string;
  og_locale: string;
  og_image_alt: string;
  credit_autoxia_photo: string;
  arrow_2: string;
  credit_cropped: string;
  /** Contact form messages. `demoTitle` uses {name}; the *Body strings may contain simple HTML links. */
  form: {
    required: string;
    email: string;
    phone: string;
    demoTitle: string;
    demoBody: string;
    sentTitle: string;
    sentBody: string;
    failTitle: string;
    failBody: string;
  };
  carousel: { choose: string; prev: string; next: string; project: string; region: string };
  breadcrumb: string;
  themeToDark: string;
  themeToLight: string;
  loading: string;
  drag: string;
  scroll: string;
  sending: string;
  sendAnother: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  menu: string;
  close: string;
  allLocations: string;
}
