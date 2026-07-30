// Fictional yet realistic data for Dots.eco concept demo

export interface MapPin {
  id: string;
  name: string;
  country: string;
  impactType: string;
  impactQuantity: string;
  coords: { x: number; y: number }; // percentage coords on flat map
}

export interface ActivityEvent {
  id: string;
  partner: string;
  action: string;
  impact: string;
  timeAgo: string;
}

export interface Campaign {
  name: string;
  actions: number;
  impact: string;
  completion: number; // percentage
}

export const METRIC_CARDS = [
  {
    id: 'actions',
    title: 'Total Converted Actions',
    value: '4,102,482',
    trend: '+12.4%',
    isPositive: true,
    sparkline: [20, 24, 22, 28, 30, 26, 32, 35, 38],
    color: 'var(--color-sage)',
  },
  {
    id: 'trees',
    title: 'Trees Planted',
    value: '1,489,102',
    trend: '+8.2%',
    isPositive: true,
    sparkline: [40, 42, 45, 43, 48, 52, 50, 55, 58],
    color: 'var(--color-forest)',
  },
  {
    id: 'plastic',
    title: 'Ocean Plastic Removed',
    value: '842,501 lbs',
    trend: '+18.1%',
    isPositive: true,
    sparkline: [15, 18, 24, 22, 28, 32, 35, 38, 42],
    color: 'var(--color-ocean)',
  },
  {
    id: 'turtles',
    title: 'Sea Turtles Saved',
    value: '64,102',
    trend: '+5.3%',
    isPositive: true,
    sparkline: [10, 12, 11, 14, 15, 13, 16, 17, 18],
    color: 'var(--color-clay)',
  }
];

export const MAP_PINS: MapPin[] = [
  {
    id: 'pin-1',
    name: 'Mangrove Restoration',
    country: 'Kenya',
    impactType: 'Trees Planted',
    impactQuantity: '250,000 Mangroves',
    coords: { x: 55, y: 64 },
  },
  {
    id: 'pin-2',
    name: 'Coral Reef Protection',
    country: 'Philippines',
    impactType: 'Reef Restored',
    impactQuantity: '1,200 Coral Polyps',
    coords: { x: 80, y: 55 },
  },
  {
    id: 'pin-3',
    name: 'Sea Turtle Nesting Guards',
    country: 'Costa Rica',
    impactType: 'Hatchlings Saved',
    impactQuantity: '45,000 Turtles',
    coords: { x: 28, y: 56 },
  },
  {
    id: 'pin-4',
    name: 'Ocean Plastic Interception',
    country: 'Indonesia',
    impactType: 'Plastic Collected',
    impactQuantity: '120,000 lbs plastic',
    coords: { x: 78, y: 66 },
  },
  {
    id: 'pin-5',
    name: 'Wildlife Corridor Protection',
    country: 'South Africa',
    impactType: 'Land Saved',
    impactQuantity: '8,500 Acres',
    coords: { x: 53, y: 76 },
  },
  {
    id: 'pin-6',
    name: 'Kelpen Forest Reforestation',
    country: 'USA (California)',
    impactType: 'Kelp Restored',
    impactQuantity: '14,000 SQ Ft',
    coords: { x: 15, y: 38 },
  }
];

export const RECENT_ACTIVITIES: ActivityEvent[] = [
  {
    id: 'evt-1',
    partner: 'Tripadvisor',
    action: 'Review Written',
    impact: '1 lb Plastic Recovered',
    timeAgo: 'Just now',
  },
  {
    id: 'evt-2',
    partner: 'Rovio (Angry Birds)',
    action: 'Level 50 Cleared',
    impact: '1 Mangrove Seedling Planted',
    timeAgo: '2m ago',
  },
  {
    id: 'evt-3',
    partner: 'Scopely (Monopoly GO)',
    action: 'Event Milestone reached',
    impact: '10 sq ft Rainforest Saved',
    timeAgo: '5m ago',
  },
  {
    id: 'evt-4',
    partner: 'Playtika',
    action: 'Daily login streak (7 days)',
    impact: '1 Sea Turtle Hatchling Guided',
    timeAgo: '8m ago',
  },
  {
    id: 'evt-5',
    partner: 'Unity Ads Integration',
    action: 'Ad impression video watched',
    impact: '0.1 kg Ocean Plastic Intercepted',
    timeAgo: '12m ago',
  },
  {
    id: 'evt-6',
    partner: 'Duolingo Concept App',
    action: 'Spanish Lesson Perfect Score',
    impact: '1 Tree Seed Planted',
    timeAgo: '15m ago',
  }
];

export const CAMPAIGNS: Campaign[] = [
  {
    name: 'Eco-Review Challenge (Tripadvisor)',
    actions: 450000,
    impact: '450k lbs plastic',
    completion: 90,
  },
  {
    name: 'Forest Quest (Rovio)',
    actions: 1200000,
    impact: '1.2M trees planted',
    completion: 78,
  },
  {
    name: 'Marine Guardian 2026 (Scopely)',
    actions: 850000,
    impact: '85k turtles guided',
    completion: 95,
  },
  {
    name: 'Green Onboard Promo (Duolingo)',
    actions: 300000,
    impact: '300k trees planted',
    completion: 60,
  }
];

export const DESIGN_NOTES = {
  nav: {
    id: 'note-nav',
    title: 'Information Architecture (IA) Simplification',
    description: 'Collapsed the current site\'s multi-tiered mega-menu into 3 core B2B-focused links. Simplifies paths to conversion and reduces friction for key enterprise buyers evaluating partnerships.'
  },
  heroCanvas: {
    id: 'note-hero-canvas',
    title: 'Generative Canvas Treatment',
    description: 'Replaced high-bandwidth video headers with a responsive HTML5 Canvas particle system. Depicts \'small connected acts\' programmatically at <15KB with zero licensing overhead.'
  },
  trustBar: {
    id: 'note-trust-bar',
    title: 'Monochromatic Trust Marquee',
    description: 'Unified partner brand logos into a desaturated sand-toned ticker. Retains social proof without clashing with the eco-centric color palette or visual hierarchy.'
  },
  howItWorks: {
    id: 'note-how-it-works',
    title: 'Action-to-Impact Storytelling',
    description: 'Structured the landing page in a clear linear narrative (Engage → Impact → Celebrate) rather than scattered feature lists. Highlights the circular B2B2C value proposition.'
  },
  certificate: {
    id: 'note-certificate',
    title: 'Interactive Achievement Artifact',
    description: 'Replaced standard static PDF images with an interactive 3D certificate flip card. Prompts physical engagement and mimics the rewarding user-experience end-users receive.'
  },
  contactForm: {
    id: 'note-contact',
    title: 'Floating Label Form UX',
    description: 'Designed floating input labels with inline feedback and a soft focus color palette. Eliminates form friction and replaces full-page reloads with instant inline success states.'
  },
  dashboardMetrics: {
    id: 'note-dash-metrics',
    title: 'Micro-Sparkline Visualization',
    description: 'Added mini-sparkline histories directly to metric containers. Provides immediate longitudinal context (trends) without cluttering the primary dashboard layout.'
  },
  dashboardMap: {
    id: 'note-dash-map',
    title: 'Interactive Flat-Vector Impact Map',
    description: 'Demonstrates dashboard development skills with a responsive world SVG map. Pulsing locations load with staggered triggers to feel active, dynamic, and alive.'
  },
  dashboardFeed: {
    id: 'note-dash-feed',
    title: 'Simulated Real-Time Events',
    description: 'Constructed an auto-inserting list of global milestones. Communicates platform volume and authenticity, answering the client\'s desire for live reporting.'
  },
  designSystemColors: {
    id: 'note-ds-colors',
    title: 'Systemized Design Tokens',
    description: 'Exposes the custom color palette (e.g. linen background, clay CTA) as design tokens. Demonstrates an scalable foundation ready for developers, matching B Corp aesthetics.'
  }
};
