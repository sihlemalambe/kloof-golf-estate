export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  featuredTitle?: string;
  featuredSubtitle?: string;
  featuredImage?: string;
  featuredCta?: string;
  featuredHref?: string;
  children?: NavLinkItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      {
        label: "Our Heritage",
        href: "/about",
        description: "Rooted in the natural kloof ridges of Centurion",
      },
      {
        label: "Conservation Sanctuary",
        href: "/about#conservation",
        description: "Indigenous Highveld flora, dams and birdlife",
      },
      {
        label: "Location & Access",
        href: "/about#location",
        description: "Moments from Pretoria, Midrand and the Gautrain",
      },
    ],
    featuredTitle: "Explore Kloof Estate",
    featuredSubtitle: "220+ hectares of serene valley living in Gauteng.",
    featuredImage: "/images/hero-estate.jpg",
    featuredCta: "Our Story",
    featuredHref: "/about",
  },
  {
    label: "Golf",
    href: "/golf",
    children: [
      {
        label: "Golf Overview",
        href: "/golf",
        description: "Welcome to Kloof Golf Club & tee-time booking",
      },
      {
        label: "Courses",
        href: "/golf/courses",
        description: "The Escarpment & The Valley 18-hole layouts",
      },
      {
        label: "Facilities & Academy",
        href: "/golf/facilities",
        description: "Driving range, PGA coaching & club facilities",
      },
      {
        label: "Golf & Etiquette",
        href: "/golf/etiquette",
        description: "Dress code, pace of play & course care",
      },
      {
        label: "The Pro Shop",
        href: "/golf/pro-shop",
        description: "Apparel, custom fitting & equipment hire",
      },
      {
        label: "Membership & Fees",
        href: "/golf/membership",
        description: "Residential & non-residential packages",
      },
      {
        label: "Book a Round of Golf",
        href: "/golf#book-a-round",
        description: "Reserve member or visitor tee times",
      },
      {
        label: "Book Your Golf Day",
        href: "/golf/golf-days",
        description: "Corporate & charity golf day packages",
      },
    ],
    featuredTitle: "Play the Kloof",
    featuredSubtitle: "Two championship courses carved through the valley.",
    featuredImage: "/images/golf-course.jpg",
    featuredCta: "Book a Round",
    featuredHref: "/golf#book-a-round",
  },
  {
    label: "Living",
    href: "/living",
    children: [
      {
        label: "Residential Precincts",
        href: "/living",
        description: "The Ridge, The Dam Villas and Fairway Terraces",
      },
      {
        label: "Security & Medical",
        href: "/living#security",
        description: "24/7 biometric access and rapid response",
      },
      {
        label: "Homeowner Governance",
        href: "/living#governance",
        description: "Architectural guidelines and estate rules",
      },
    ],
    featuredTitle: "Refined Estate Living",
    featuredSubtitle: "Contemporary Highveld homes framing quiet fairways.",
    featuredImage: "/images/community-dusk.jpg",
    featuredCta: "Explore Homes",
    featuredHref: "/living",
  },
  {
    label: "Experience",
    href: "/experience",
    children: [
      {
        label: "Clubhouse & Dining",
        href: "/experience#dining",
        description: "Terrace dining overlooking the 18th dam",
      },
      {
        label: "Padel & Racquet Club",
        href: "/experience#padel",
        description: "Floodlit glass-walled blue courts among the trees",
      },
      {
        label: "Walking & MTB Trails",
        href: "/experience#trails",
        description: "Scenic loops through woodland and rocky outcrops",
      },
      {
        label: "Private Functions",
        href: "/experience#functions",
        description: "Weddings, celebrations and executive retreats",
      },
    ],
    featuredTitle: "Leisure & Wellness",
    featuredSubtitle: "Every day designed around calm, sport and connection.",
    featuredImage: "/images/lifestyle-padel.jpg",
    featuredCta: "Explore Lifestyle",
    featuredHref: "/experience",
  },
  { label: "Membership", href: "/golf/membership" },
  { label: "Contact", href: "/contact" },
];

export const GOLF_SUBNAV = [
  { label: "Overview", href: "/golf" },
  { label: "Courses", href: "/golf/courses" },
  { label: "Facilities & Academy", href: "/golf/facilities" },
  { label: "Golf & Etiquette", href: "/golf/etiquette" },
  { label: "The Pro Shop", href: "/golf/pro-shop" },
  { label: "Membership", href: "/golf/membership" },
  { label: "Book a Round", href: "/golf#book-a-round" },
  { label: "Book a Golf Day", href: "/golf/golf-days" },
];

export const ESTATE_STATS = [
  { value: "2 × 18", label: "Championship Courses", sub: "The Escarpment & The Valley" },
  { value: "220+", label: "Hectares of Estate", sub: "Indigenous Kloof Reserve" },
  { value: "24/7", label: "Tiered Security", sub: "Biometric & LPR Perimeter" },
  { value: "15 min", label: "To Gautrain Centurion", sub: "Easy N1 & R21 Access" },
];

export const GOLF_TABS = [
  {
    id: "course",
    label: "Championship Courses",
    eyebrow: "TWO SIGNATURE LAYOUTS",
    title: "The Escarpment & The Valley",
    description:
      "Honouring the natural contours of Centurion’s dolomite ridges and tranquil valley dams, our two 18-hole championship courses reward thoughtful shot-making across sweeping emerald fairways and crisp bentgrass greens. Mature acacia trees frame every vista, delivering serene country play minutes from the city.",
    image: "/images/golf-course.jpg",
    imageAlt: "Championship golf hole curving beside a calm blue lake at Kloof Golf Estate",
    highlights: [
      { label: "The Escarpment", value: "Par 72 · 6 840 m" },
      { label: "The Valley", value: "Par 72 · 6 610 m" },
      { label: "Turf Standard", value: "Year-Round Bentgrass" },
      { label: "Cart Fleet", value: "GPS Lithium Carts" },
    ],
  },
  {
    id: "academy",
    label: "Academy & Driving Range",
    eyebrow: "PERFORMANCE & COACHING",
    title: "Elevate Your Game in Unhurried Highveld Light",
    description:
      "Our architectural driving range pavilion pairs covered cream-stone hitting bays with expansive turf practice grounds, short-game greens and targeted chipping bunkers. Led by PGA-qualified professionals, the Kloof Academy nurtures junior golfers, social weekend players and competitive amateurs alike.",
    image: "/images/golf-academy.jpg",
    imageAlt: "Covered cream stone driving range bays overlooking emerald turf at Kloof Golf Estate",
    highlights: [
      { label: "Practice Bays", value: "14 Covered · Grass Tee Line" },
      { label: "Coaching Team", value: "PGA-Qualified Pros" },
      { label: "Technology", value: "Radar Launch Analysis" },
      { label: "Junior Pathway", value: "Weekly Clinics & Leagues" },
    ],
  },
];

export const LIFESTYLE_SLIDES = [
  {
    id: "padel",
    category: "Sport & Racquet",
    title: "Blue-Surface Padel & Courts",
    description:
      "Tucked between indigenous acacia groves and sandstone pathways, our floodlit glass-walled padel courts invite spirited matches from golden sunrise sessions to crisp Highveld evenings.",
    image: "/images/lifestyle-padel.jpg",
    imageAlt: "Blue-turf glass-walled padel courts nestled in lush greenery at Kloof Golf Estate",
    meta: "4 Floodlit Courts · Coaching & Social Mixers",
  },
  {
    id: "dining",
    category: "Clubhouse & Dining",
    title: "The Kloof Veranda & Terrace",
    description:
      "Gather beside warm sandstone pillars and lantern-lit loungers overlooking the mirror-calm main dam. Seasonal South African fare, curated Cape vintages and unhurried Sunday lunches define club life.",
    image: "/images/community-dusk.jpg",
    imageAlt: "Sandstone clubhouse veranda overlooking a calm blue lake and golf fairways at dusk",
    meta: "Open Daily · Breakfast, Lunch & Sundowners",
  },
  {
    id: "academy-life",
    category: "Golf Performance",
    title: "Driving Range Pavilion",
    description:
      "Warm up before your morning tee time or sharpen your short game beneath timber-lined canopies overlooking manicured fairways and wide blue Gauteng skies.",
    image: "/images/golf-academy.jpg",
    imageAlt: "Kloof Golf Estate driving range pavilion at golden hour",
    meta: "Open 06:00 – 18:30 · Custom Fitting Studio",
  },
  {
    id: "nature",
    category: "Conservation & Trails",
    title: "Valley Fairways & Morning Walks",
    description:
      "Early mornings belong to runners, dog-walkers and birdwatchers tracing peaceful pathways beside reed-lined dams and sunlit green hollows where Highveld wildlife thrives.",
    image: "/images/golf-course.jpg",
    imageAlt: "Serene lake beside manicured green fairway and acacia trees",
    meta: "12 km Estate Loop · Birding Hides & Picnic Lawns",
  },
  {
    id: "sanctuary",
    category: "Estate Sanctuary",
    title: "Panorama Over the Valley",
    description:
      "Low-density planning preserves sweeping sightlines across rocky kloof escarpments and emerald valleys, giving every resident the stillness of a private countryside retreat.",
    image: "/images/hero-estate.jpg",
    imageAlt: "Aerial view of Kloof Golf Estate nestled inside a green valley in Centurion",
    meta: "Low-Density Masterplan · Dark-Sky Lighting",
  },
];

export const PRECINCTS = [
  {
    id: "ridge",
    name: "The Ridge Residences",
    tag: "Elevated Escarpment",
    stands: "800 – 1 400 m² stands",
    summary:
      "Elevated architectural homes oriented for northern winter sun and commanding twilight panoramas across the kloof escarpment and central dam.",
  },
  {
    id: "dam",
    name: "The Dam Villas",
    tag: "Waterfront Sanctuary",
    stands: "650 – 1 100 m² stands",
    summary:
      "Serene lock-up-and-go and family residences framed by reed-lined water features, willow groves and immediate footpath access to the clubhouse.",
  },
  {
    id: "fairway",
    name: "Fairway Terraces",
    tag: "Golf Frontage",
    stands: "500 – 950 m² stands",
    summary:
      "Generous contemporary plots lining the quieter inner fairways, crafted for effortless indoor-outdoor Highveld entertaining year-round.",
  },
];

export const ESTATE_PILLARS = [
  { icon: "flag", title: "Championship Golf", desc: "Two 18-hole par 72 courses" },
  { icon: "utensils", title: "Clubhouse Dining", desc: "Terrace & lounge views" },
  { icon: "activity", title: "Padel & Wellness", desc: "Floodlit courts & studio" },
  { icon: "trees", title: "Kloof Nature Trails", desc: "12 km scenic reserve" },
  { icon: "shield", title: "24/7 Security", desc: "Biometric & medical desk" },
  { icon: "users", title: "Family Community", desc: "Multi-generational living" },
] as const;

export const GOLF_COURSES = [
  {
    id: "escarpment",
    name: "The Escarpment",
    subtitle: "Estate Ridge · Championship 18-Hole Layout",
    par: 72,
    length: "6 840 m",
    slope: "136",
    rating: "73.4",
    signatureHole: "Hole 17 · Par 3 (178 m) over the upper dolomite gorge",
    image: "/images/hero-estate.jpg",
    imageAlt: "Elevated ridge fairways on The Escarpment course at Kloof Golf Estate",
    description:
      "Elevated tee boxes, sweeping ridge doglegs and crisp bentgrass greens define The Escarpment. Shaped along natural Centurion dolomite outcrops, it offers rewarding risk-reward lines and expansive late-afternoon views across the Highveld horizon.",
    features: [
      "Dramatic elevation shifts across front and back nines",
      "Strategically sculpted silica sand bunkers",
      "USGA-spec bentgrass putting surfaces",
      "Panoramic halfway house overlooking the 9th green",
    ],
  },
  {
    id: "valley",
    name: "The Valley",
    subtitle: "Kloof Dams · Championship 18-Hole Layout",
    par: 72,
    length: "6 610 m",
    slope: "131",
    rating: "72.1",
    signatureHole: "Hole 18 · Par 4 (396 m) sweeping beside the main clubhouse dam",
    image: "/images/golf-course.jpg",
    imageAlt: "Tranquil lake-lined fairway on The Valley course at Kloof Golf Estate",
    description:
      "A strategic, tree-lined test winding beside four tranquil kloof dams and indigenous reed beds. Mature acacia canopies shelter generous landing areas, making accuracy and course management the keys to scoring well on The Valley.",
    features: [
      "Four signature water holes along the back stretch",
      "Sheltered valley fairways with minimal wind exposure",
      "Flat walking routing ideal for morning social rounds",
      "Direct approach to the sandstone clubhouse veranda",
    ],
  },
];
