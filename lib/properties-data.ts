export type TransactionType = 'sale' | 'rent';

export type PropertyCategory =
  | 'builder-floor'
  | 'dda-flat'
  | 'residential-apartment'
  | 'commercial';

export interface PropertyListing {
  slug: string;
  title: string;
  subtitle: string;
  transaction: TransactionType;
  category: PropertyCategory;
  categoryLabel: string;
  block: string;
  locality: string;
  configurationLabel: string;
  bedrooms: string;
  bathrooms: string;
  areaSpec: string;
  priceDisplay: string;
  availabilityNote: string;
  visualNotice: string;
  description: string;
  highlights: string[];
  nearbyLandmarks: { name: string; context: string }[];
  images: string[];
  featured: boolean;
}

export const PROPERTY_IMAGES = {
  // Block C3 Contemporary Builder Floor Portfolio (Janakpuri Homes Official Shoot)
  c3FacadeExterior: '/images/builder-floors/c3-block-facade-exterior.webp',
  c3MarbleLiving: '/images/builder-floors/c3-block-marble-living-salon.webp',
  c3OakBedroom: '/images/builder-floors/c3-block-oak-master-bedroom.webp',
  c3TimberBalcony: '/images/builder-floors/c3-block-timber-balcony-view.webp',

  // Block B1 Designer Builder Floor Carousel (@janakpurihomes Instagram Archive)
  b1DrawingDining: '/images/builder-floors/b1-block-furnished-drawing-dining.webp',
  b1Kitchen: '/images/builder-floors/b1-block-modular-kitchen.webp',
  b1MasterSuite: '/images/builder-floors/b1-block-master-suite.webp',
  b1TerraceSuite: '/images/builder-floors/b1-block-terrace-suite.webp',

  // Block C1 Luxury Residences (@janakpurihomes Instagram + Portfolio Shoot)
  c1ChandelierHall: '/images/residences/c1-block-chandelier-hall.webp',
  c1WalnutSalon: '/images/residences/c1-block-walnut-salon.webp',
  c1RenovatedSuite: '/images/residences/c1-block-renovated-suite.webp',

  // Block C4G Renovated DDA Residence (Janakpuri Homes Official Shoot)
  c4gGroundFoyer: '/images/dda-flats/c4g-block-ground-foyer.webp',
  c4gLivingConsole: '/images/dda-flats/c4g-block-living-console.webp',

  // Commercial Furnished Office Space in Janakpuri
  janakpuriOfficeSuite: '/images/commercial/janakpuri-furnished-office-suite.webp',
} as const;

export const PORTRAIT_IMAGE_PATHS = new Set<string>([
  PROPERTY_IMAGES.c3TimberBalcony,
  PROPERTY_IMAGES.b1DrawingDining,
  PROPERTY_IMAGES.b1Kitchen,
  PROPERTY_IMAGES.b1MasterSuite,
  PROPERTY_IMAGES.b1TerraceSuite,
  PROPERTY_IMAGES.c1ChandelierHall,
  PROPERTY_IMAGES.c1WalnutSalon,
]);

export const PROPERTIES: PropertyListing[] = [
  {
    slug: 'block-c-park-facing-builder-floor-lease',
    title: 'Block C Park-Facing Residence',
    subtitle: 'Full-floor residential lease mandate near Street 3a & C-Block greens',
    transaction: 'rent',
    category: 'builder-floor',
    categoryLabel: 'Builder Floor',
    block: 'Block C',
    locality: 'Block C, Janakpuri, New Delhi 110058',
    configurationLabel: '3 BHK Family Floor',
    bedrooms: '3 Bedrooms',
    bathrooms: '3 Bathrooms',
    areaSpec: 'Park-facing elevation · Details on briefing',
    priceDisplay: 'Monthly Lease Terms on Enquiry',
    availabilityNote: 'Live lease options verified upon scheduled site visit',
    visualNotice:
      'Authentic Block C3 residence photography from Janakpuri Homes portfolio; exact unit floorplates previewed during visits.',
    description:
      'Quiet residential leasing mandate in Block C, positioned minutes from our Street 3a advisory office. Ideal for families and corporate tenants seeking airy cross-ventilation, proximity to established schools, and verified landlord documentation.',
    highlights: [
      'Park-facing orientation with quiet residential street access',
      'Transparent lease drafting, police verification & society coordination',
      'Dedicated car parking and modern modular utility layouts',
      'Accompanied site visits tailored to your move-in timeline',
    ],
    nearbyLandmarks: [
      { name: 'C5-B Community Parks', context: 'Neighborhood Walking Greens' },
      { name: 'Janakpuri East Metro Station', context: 'Blue Line Connectivity' },
      { name: 'Deshbandhu College / Local Markets', context: 'Daily Conveniences' },
      { name: 'Jail Road & Pankha Road Corridor', context: 'West Delhi Arterial Access' },
    ],
    images: [
      PROPERTY_IMAGES.c3MarbleLiving,
      PROPERTY_IMAGES.c3OakBedroom,
      PROPERTY_IMAGES.c3TimberBalcony,
      PROPERTY_IMAGES.c3FacadeExterior,
    ],
    featured: true,
  },
  {
    slug: 'block-b-dda-lig-mig-residential-flat',
    title: 'Block B Renovated DDA Flat',
    subtitle: 'Established DDA community apartment with freehold conversion clarity',
    transaction: 'sale',
    category: 'dda-flat',
    categoryLabel: 'DDA Flat',
    block: 'Block B',
    locality: 'Block B, Janakpuri, New Delhi 110058',
    configurationLabel: '2 BHK / 3 BHK DDA Layouts',
    bedrooms: '2–3 Bedrooms',
    bathrooms: '2 Bathrooms',
    areaSpec: 'Standard & expanded DDA pocket footprints',
    priceDisplay: 'Market Guidance on Enquiry',
    availabilityNote: 'Active DDA flat inventory curated daily by block',
    visualNotice:
      'Representative Janakpuri Homes DDA renovation photography (Block C4G residence shown); unit specifics verified on site.',
    description:
      'Sought-after DDA residential flats in Janakpuri’s mature Block B pockets, prized for gated security, wide internal lawns, and seamless metro connectivity. We assist buyers through freehold conveyance deeds, chain-of-title checks, and bank valuation.',
    highlights: [
      'Low-density DDA pocket planning with mature neighborhood parks',
      'Verified freehold conveyance deed & mutation review',
      'Walkable access to B-Block markets and metro feeder routes',
      'Suitable for end-user families and steady rental-yield investors',
    ],
    nearbyLandmarks: [
      { name: 'Janakpuri West & Tilak Nagar Metro', context: 'Rapid Commute Links' },
      { name: 'B1 & B2 Local Shopping Complexes', context: 'Daily Needs & Banking' },
      { name: 'St. Mark’s & Prominent Schools', context: 'Education Corridor' },
      { name: 'Janakpuri Super Speciality Hospital', context: 'Healthcare Access' },
    ],
    images: [
      PROPERTY_IMAGES.c4gGroundFoyer,
      PROPERTY_IMAGES.c4gLivingConsole,
    ],
    featured: true,
  },
  {
    slug: 'district-centre-commercial-office-arcade',
    title: 'District Centre Commercial Suite',
    subtitle: 'Prime commercial leasing & investment floorplate in Janakpuri',
    transaction: 'rent',
    category: 'commercial',
    categoryLabel: 'Commercial',
    block: 'District Centre',
    locality: 'District Centre, Janakpuri, New Delhi 110058',
    configurationLabel: 'Showroom / Office Floorplate',
    bedrooms: 'Commercial Bay',
    bathrooms: 'Restroom Provisioned',
    areaSpec: 'Flexible office & retail footprints',
    priceDisplay: 'Commercial Lease Terms on Enquiry',
    availabilityNote: 'Current commercial bays & shop listings shared on request',
    visualNotice:
      'Authentic 800 sq. ft. furnished Janakpuri commercial office suite photographed by Janakpuri Homes.',
    description:
      'High-visibility commercial suites and retail storefronts centered around Janakpuri District Centre and main market corridors. Tailored for clinics, wealth advisory practices, flagship retail, and corporate offices seeking West Delhi footfall and metro adjacency.',
    highlights: [
      'Direct pedestrian access to Janakpuri West Metro interchange',
      'Commercial lease structuring, lock-in & escalation advisory',
      'High-street visibility and multi-level parking ecosystem',
      'Inspection & negotiation managed directly by senior advisors',
    ],
    nearbyLandmarks: [
      { name: 'Janakpuri West Metro Interchange', context: 'Direct Hub Access' },
      { name: 'Unity One & Pacific Mall Corridor', context: 'Retail Catchment' },
      { name: 'Najafgarh Road Arterial', context: 'Primary West Delhi Spine' },
      { name: 'District Centre Commercial Complex', context: 'Banking & Corporate Hub' },
    ],
    images: [
      PROPERTY_IMAGES.janakpuriOfficeSuite,
    ],
    featured: true,
  },
  {
    slug: 'block-a-luxury-builder-floor-mandate',
    title: 'Block A Boutique Builder Floor',
    subtitle: 'Private elevator-serviced residential floorplate in Janakpuri Block A',
    transaction: 'sale',
    category: 'builder-floor',
    categoryLabel: 'Builder Floor',
    block: 'Block A',
    locality: 'Janakpuri, New Delhi 110058',
    configurationLabel: '3 BHK / 4 BHK Formats',
    bedrooms: '3–4 Bedrooms',
    bathrooms: '3–4 Bathrooms',
    areaSpec: 'Plot sizes & built-up specs shared on briefing',
    priceDisplay: 'Valuation & Pricing on Enquiry',
    availabilityNote: 'Confirm current availability directly with our Janakpuri desk',
    visualNotice:
      'Representative @janakpurihomes portfolio photography from Janakpuri Block B1 & C1 luxury builder floors.',
    description:
      'Independent boutique builder-floor living along Janakpuri’s tree-lined Block A avenues. Designed for families seeking single-floor privacy, dedicated stilt parking, elevator access, and generous balcony frontage overlooking neighborhood greens.',
    highlights: [
      'Freehold residential plot typology with clear title verification support',
      'Stilt-level covered parking and private elevator lobby access',
      'Wide road frontage near Janakpuri West Metro & District Centre',
      'End-to-end Registry, DDA/MCD records & home-loan documentation assistance',
    ],
    nearbyLandmarks: [
      { name: 'Janakpuri West Metro Station', context: 'Blue & Magenta Line Interchange' },
      { name: 'District Centre Janakpuri', context: 'Business, Dining & Retail Hub' },
      { name: 'Mata Chanan Devi Hospital', context: 'Multi-Specialty Medical Centre' },
      { name: 'Dilli Haat Janakpuri', context: 'Cultural & Community Landmark' },
    ],
    images: [
      PROPERTY_IMAGES.c1RenovatedSuite,
      PROPERTY_IMAGES.b1DrawingDining,
      PROPERTY_IMAGES.b1Kitchen,
      PROPERTY_IMAGES.b1MasterSuite,
    ],
    featured: true,
  },
  {
    slug: 'block-c2-contemporary-villa-redevelopment',
    title: 'Block C Independent Villa & Plot',
    subtitle: 'Private residential bungalow & bespoke plot mandate in Janakpuri',
    transaction: 'sale',
    category: 'residential-apartment',
    categoryLabel: 'Residential',
    block: 'Block C',
    locality: 'Block C, Janakpuri, New Delhi 110058',
    configurationLabel: 'Independent Residence / Plot',
    bedrooms: '4+ Bedrooms',
    bathrooms: '4+ Bathrooms',
    areaSpec: 'Independent freehold land parcel',
    priceDisplay: 'Confidential Consultation on Request',
    availabilityNote: 'Off-market & private plot mandates briefed in person',
    visualNotice:
      'Authentic Block C3 & Block C1 residence photography from Janakpuri Homes & @janakpurihomes archives.',
    description:
      'Rare independent residential house and redevelopment plot advisory in prime Janakpuri pockets. Ideal for multi-generational family estates or long-term capital preservation, backed by Janakpuri Homes’ due diligence on FAR norms and clear title.',
    highlights: [
      'Freehold independent residential land ownership',
      'Detailed verification of chain of documents and sanctioned plans',
      'Advisory on redevelopment feasibility and long-term neighborhood value',
      'Private, discreet buyer-seller coordination',
    ],
    nearbyLandmarks: [
      { name: 'Dilli Haat Janakpuri', context: 'Cultural & Exhibition Precinct' },
      { name: 'Janakpuri Club', context: 'Private Social & Sports Club' },
      { name: 'Pankha Road & Outer Ring Road', context: 'Airport & Gurgaon Connectivity' },
      { name: 'C-Block Central Green Belt', context: 'Neighborhood Parkland' },
    ],
    images: [
      PROPERTY_IMAGES.c3FacadeExterior,
      PROPERTY_IMAGES.c1ChandelierHall,
      PROPERTY_IMAGES.c1WalnutSalon,
      PROPERTY_IMAGES.c3TimberBalcony,
    ],
    featured: false,
  },
  {
    slug: 'block-a-commercial-investment-showroom',
    title: 'Main Road Commercial Showroom',
    subtitle: 'Freehold commercial acquisition & pre-leased investment advisory',
    transaction: 'sale',
    category: 'commercial',
    categoryLabel: 'Commercial',
    block: 'Block A',
    locality: 'Main Road Corridor, Janakpuri, New Delhi 110058',
    configurationLabel: 'Ground / Multi-Level Commercial',
    bedrooms: 'Retail / Office',
    bathrooms: 'Provisioned',
    areaSpec: 'Corner & main-road commercial formats',
    priceDisplay: 'Investment Brief on Enquiry',
    availabilityNote: 'Commercial acquisition mandates reviewed privately',
    visualNotice:
      'Representative commercial workspace photography from Janakpuri Homes portfolio; frontage assets briefed privately.',
    description:
      'Strategic commercial real estate acquisition opportunities across Janakpuri’s established retail markets and main road corridors. Our team evaluates tenant covenant strength, commercial zoning status, and documentation clarity prior to every recommendation.',
    highlights: [
      'Zoning, conversion & commercial status verification before commitment',
      'Comparative block-level yield and rental-demand analysis',
      'End-to-end sale deed registration and escrow coordination',
      'Direct access to established West Delhi commercial owners',
    ],
    nearbyLandmarks: [
      { name: 'Janakpuri West Metro Station', context: 'High Commuter Footfall' },
      { name: 'A-Block Commercial Market', context: 'Established Retail Catchment' },
      { name: 'Najafgarh Road', context: 'Major Arterial Road' },
      { name: 'Vikaspuri & Tilak Nagar Border', context: 'West Delhi Trade Belt' },
    ],
    images: [
      PROPERTY_IMAGES.janakpuriOfficeSuite,
    ],
    featured: false,
  },
  {
    slug: 'block-b-dda-flat-family-rental',
    title: 'Block B DDA Residence for Lease',
    subtitle: 'Move-in ready DDA pocket flat for family & working professionals',
    transaction: 'rent',
    category: 'dda-flat',
    categoryLabel: 'DDA Flat',
    block: 'Block B',
    locality: 'Block B, Janakpuri, New Delhi 110058',
    configurationLabel: '2 BHK / 3 BHK DDA Flat',
    bedrooms: '2–3 Bedrooms',
    bathrooms: '2 Bathrooms',
    areaSpec: 'Gated DDA pocket apartment',
    priceDisplay: 'Rental Quote on Enquiry',
    availabilityNote: 'Multiple verified DDA rental options confirmed via call',
    visualNotice:
      'Representative renovated Janakpuri DDA interiors (Block C4G reference); exact rental unit shown on visit.',
    description:
      'Well-maintained DDA residential apartments available for lease across Janakpuri Block B and C pockets. Known for calm gated courtyards, dependable water and power infrastructure, and quick access to metro corridors.',
    highlights: [
      'Gated DDA residential pocket with neighborhood security',
      'Rapid move-in coordination and registered rent agreements',
      'Proximity to parks, schools, and metro feeder transport',
      'Dedicated advisory support throughout tenancy onboarding',
    ],
    nearbyLandmarks: [
      { name: 'Janakpuri East Metro Station', context: 'Blue Line Station' },
      { name: 'B-Block Central Park', context: 'Green Courtyard' },
      { name: 'Local Grocery & Pharmacy Arcade', context: '2-Minute Walk' },
      { name: 'Tihar & Pankha Road Junction', context: 'South-West Connectivity' },
    ],
    images: [
      PROPERTY_IMAGES.c4gLivingConsole,
      PROPERTY_IMAGES.c4gGroundFoyer,
    ],
    featured: false,
  },
  {
    slug: 'block-c5-modern-residential-apartment',
    title: 'Block C5-B Modern Floor Apartment',
    subtitle: 'Contemporary residential apartment close to Janakpuri Homes office',
    transaction: 'sale',
    category: 'residential-apartment',
    categoryLabel: 'Residential',
    block: 'Block C',
    locality: 'Block C5-B, Janakpuri, New Delhi 110058',
    configurationLabel: '3 BHK Contemporary Apartment',
    bedrooms: '3 Bedrooms',
    bathrooms: '3 Bathrooms',
    areaSpec: 'Newly built & ready residential formats',
    priceDisplay: 'Pricing Shared on Direct Consultation',
    availabilityNote: 'Speak with our Street 3a desk for live floor-by-floor availability',
    visualNotice:
      'Curated Janakpuri Homes Block C & Block B1 builder-floor interior photography from @janakpurihomes.',
    description:
      'Thoughtfully planned residential floor apartments in Janakpuri Block C5-B, combining quiet neighborhood living with immediate access to Pankha Road, Dilli Haat, and Janakpuri West Metro. Every recommended residence undergoes thorough document scrutiny.',
    highlights: [
      'Walking proximity to our C5-B/13A advisory office',
      'Modern kitchen, wardrobe, and natural-light room planning',
      'Clear builder/owner title verification and loan facilitation',
      'Accompanied family walkthroughs at your convenience',
    ],
    nearbyLandmarks: [
      { name: 'Janakpuri Homes Advisory Office', context: 'C5-B/13A, Street No. 3a' },
      { name: 'Janakpuri West & Dabri Mor Metro', context: 'Magenta & Blue Lines' },
      { name: 'Dilli Haat Janakpuri', context: 'Cultural Precinct' },
      { name: 'Janakpuri Super Speciality Hospital', context: 'Nearby Healthcare' },
    ],
    images: [
      PROPERTY_IMAGES.c3OakBedroom,
      PROPERTY_IMAGES.c3MarbleLiving,
      PROPERTY_IMAGES.b1TerraceSuite,
      PROPERTY_IMAGES.c1WalnutSalon,
    ],
    featured: false,
  },
];

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}
