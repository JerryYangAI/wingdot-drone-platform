export const COMPANY_INFO = {
  name: "WingDot",
  domain: "WingDot.com",
  tagline: "Drone Light Shows On-Demand",
  description: "Book spectacular drone performances in 100+ cities worldwide. From intimate weddings to massive corporate events.",
  email: "support@wingdot.com",
  phone: "+1 (555) 123-DRONE",
  founded: 2019,
};

export const ACHIEVEMENT_STATS = {
  worldRecordDrones: 10197,
  cctvAppearances: 6,
  globalClients: 1000,
  citiesCovered: 100,
  totalPerformances: 10000,
};

export const PACKAGE_TYPES = {
  CORPORATE: {
    LAUNCH: { minDrones: 50, maxDrones: 200, basePrice: 15000 },
    FESTIVAL: { minDrones: 500, maxDrones: 1500, basePrice: 75000 },
    SPECTACULAR: { minDrones: 2000, maxDrones: 10000, basePrice: null },
  },
  PERSONAL: {
    PROPOSAL: { drones: 30, duration: 3, basePrice: 5200 },
    WEDDING: { drones: 50, duration: 5, basePrice: 8500 },
    BIRTHDAY: { drones: 40, duration: 4, basePrice: 6800 },
    ANNIVERSARY: { drones: 60, duration: 6, basePrice: 9200 },
  },
};

export const NAVIGATION_LINKS = [
  { href: "/", label: "Home" },
  { href: "/business-events", label: "Business Events" },
  { href: "/personal-shows", label: "Personal Shows" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
];

export const EVENT_CATEGORIES = [
  "Corporate Event",
  "Wedding", 
  "Fashion",
  "Tourism",
  "World Record",
  "TV Performance",
  "International Expo",
  "Entertainment",
  "Transportation",
  "Brand Campaign",
];

export const COMPLEXITY_OPTIONS = [
  "Simple patterns",
  "Text & shapes", 
  "3D formations",
  "Complex choreography",
];

export const DURATION_OPTIONS = [3, 5, 8, 12];

export const DRONE_COUNT_OPTIONS = [30, 50, 100, 200, 500, 1000, 2000];
