export interface FeeRow {
  category: string;
  detail?: string;
  annual?: string;
  monthly?: string;
  rate?: string;
  nineHoles?: string;
  eighteenHoles?: string;
}

export interface FeeSection {
  id: string;
  title: string;
  subtitle?: string;
  columns: { key: keyof FeeRow; label: string; align?: "left" | "right" }[];
  rows: FeeRow[];
  note?: string;
}

export const RESIDENTIAL_FEES: FeeSection[] = [
  {
    id: "res-subscriptions",
    title: "Residential Subscription Fees",
    subtitle:
      "Exclusive annual packages for Kloof Golf Estate homeowners. Family access includes your spouse and children under 21.",
    columns: [
      { key: "category", label: "Membership Category" },
      { key: "detail", label: "Eligibility & Inclusions" },
      { key: "annual", label: "Annual (incl. VAT)", align: "right" },
      { key: "monthly", label: "Debit Order / mo", align: "right" },
    ],
    rows: [
      {
        category: "Full Residential (7-Day)",
        detail: "Primary member · Includes spouse & children U21 club access",
        annual: "R24 600",
        monthly: "R2 150",
      },
      {
        category: "Residential Spouse Add-On (Golf)",
        detail: "Full playing rights & handicap registration",
        annual: "R14 800",
        monthly: "R1 295",
      },
      {
        category: "Residential 5-Day Playing",
        detail: "Monday – Friday (excl. public holidays)",
        annual: "R18 900",
        monthly: "R1 650",
      },
      {
        category: "Residential Senior (60+ Years)",
        detail: "Full 7-day privileges on written proof of age",
        annual: "R19 200",
        monthly: "R1 680",
      },
      {
        category: "Residential Young Adult (21 – 29)",
        detail: "7-day playing rights & club competitions",
        annual: "R13 400",
        monthly: "R1 175",
      },
      {
        category: "Residential Junior (Under 21)",
        detail: "Complimentary social · Full golf & academy access",
        annual: "R3 950",
        monthly: "R345",
      },
    ],
    note: "Illustrative 2027 season rates. Affiliation fees (GNGU & Handicaps Network Africa) are billed separately where applicable.",
  },
  {
    id: "res-prepaid",
    title: "Pre-Paid Golf Options (Terms & Conditions Apply)",
    subtitle:
      "Lock in your annual playing rounds upfront for casual and club competition golf across The Escarpment and The Valley.",
    columns: [
      { key: "category", label: "Package" },
      { key: "detail", label: "Valid Days" },
      { key: "rate", label: "Annual Fee (incl. VAT)", align: "right" },
    ],
    rows: [
      {
        category: "Unlimited 7-Day Prepaid",
        detail: "Unlimited casual & club competition rounds",
        rate: "R22 400",
      },
      {
        category: "Unlimited 5-Day Prepaid",
        detail: "Mon – Fri only (excludes weekends & public holidays)",
        rate: "R16 800",
      },
      {
        category: "Flex 30-Round Prepaid",
        detail: "30 × 18-hole rounds valid for 2027 season only",
        rate: "R12 900",
      },
      {
        category: "Flex 15-Round Prepaid",
        detail: "15 × 18-hole rounds valid for 2027 season only",
        rate: "R7 150",
      },
    ],
  },
  {
    id: "res-senior-prepaid",
    title: "Senior: Pre-Paid Golf Options (Terms & Conditions Apply)",
    subtitle:
      "Available to residential members aged 60 years and older upon written notification to the Club.",
    columns: [
      { key: "category", label: "Senior Package (60+)" },
      { key: "detail", label: "Valid Days" },
      { key: "rate", label: "Annual Fee (incl. VAT)", align: "right" },
    ],
    rows: [
      {
        category: "Senior Unlimited 7-Day Prepaid",
        detail: "Unlimited casual & club competition rounds",
        rate: "R17 800",
      },
      {
        category: "Senior Unlimited 5-Day Prepaid",
        detail: "Mon – Fri only (excludes weekends & public holidays)",
        rate: "R13 500",
      },
      {
        category: "Senior Flex 25-Round Prepaid",
        detail: "25 × 18-hole rounds valid for 2027 season only",
        rate: "R9 400",
      },
    ],
  },
  {
    id: "res-entrance",
    title: "Residential Entrance Fees",
    subtitle: "Once-off joining fee applicable to new residential golf memberships.",
    columns: [
      { key: "category", label: "Category" },
      { key: "detail", label: "Notes" },
      { key: "rate", label: "Once-Off Fee", align: "right" },
    ],
    rows: [
      {
        category: "Principal Homeowner",
        detail: "Covers household social access (spouse & children U21)",
        rate: "R28 500",
      },
      {
        category: "Spouse Playing Upgrade",
        detail: "Reduced rate when joining alongside principal member",
        rate: "R14 000",
      },
      {
        category: "Junior & Student (U21)",
        detail: "Waived for children of active residential members",
        rate: "Nil",
      },
    ],
  },
  {
    id: "res-carts",
    title: "Carts",
    subtitle: "GPS-equipped lithium golf cart fleet maintained daily.",
    columns: [
      { key: "category", label: "Cart Option" },
      { key: "nineHoles", label: "9 Holes", align: "right" },
      { key: "eighteenHoles", label: "18 Holes", align: "right" },
    ],
    rows: [
      {
        category: "Member Cart Hire (per seat)",
        nineHoles: "R165",
        eighteenHoles: "R260",
      },
      {
        category: "Member Cart Hire (shared cart)",
        nineHoles: "R295",
        eighteenHoles: "R460",
      },
      {
        category: "Visitor Cart Hire (shared cart)",
        nineHoles: "R350",
        eighteenHoles: "R540",
      },
      {
        category: "Private Cart Annual Trail Fee",
        nineHoles: "—",
        eighteenHoles: "R5 900 / yr",
      },
    ],
  },
  {
    id: "res-member-green-fees",
    title: "Members Green Fee Rate (The Escarpment & The Valley)",
    subtitle: "Applies to residential members not on an unlimited prepaid golf package.",
    columns: [
      { key: "category", label: "Player Category" },
      { key: "nineHoles", label: "9 Holes", align: "right" },
      { key: "eighteenHoles", label: "18 Holes", align: "right" },
    ],
    rows: [
      {
        category: "Full Residential Member (Weekday)",
        nineHoles: "R240",
        eighteenHoles: "R395",
      },
      {
        category: "Full Residential Member (Weekend / PH)",
        nineHoles: "R285",
        eighteenHoles: "R465",
      },
      {
        category: "Senior Member 60+ (Tue – Thu)",
        nineHoles: "R195",
        eighteenHoles: "R320",
      },
      {
        category: "Junior Member (Under 21)",
        nineHoles: "R145",
        eighteenHoles: "R235",
      },
      {
        category: "Members Guest Rate (1× per month)",
        nineHoles: "R390",
        eighteenHoles: "R650",
      },
    ],
  },
  {
    id: "res-visitor-green-fees",
    title: "Visitors Green Fee Rate (The Escarpment & The Valley)",
    subtitle: "Includes access to practice chipping green and warm-up putting surfaces.",
    columns: [
      { key: "category", label: "Visitor Category" },
      { key: "nineHoles", label: "9 Holes", align: "right" },
      { key: "eighteenHoles", label: "18 Holes", align: "right" },
    ],
    rows: [
      {
        category: "Standard Visitor (Weekday)",
        nineHoles: "R495",
        eighteenHoles: "R850",
      },
      {
        category: "Standard Visitor (Weekend / PH)",
        nineHoles: "R595",
        eighteenHoles: "R1 090",
      },
      {
        category: "Senior Visitor 60+ (Weekday)",
        nineHoles: "R380",
        eighteenHoles: "R640",
      },
      {
        category: "Affiliated SAGA / HNA Visitor (Weekday)",
        nineHoles: "R430",
        eighteenHoles: "R740",
      },
      {
        category: "Twilight Visitor (After 14:30)",
        nineHoles: "R350",
        eighteenHoles: "R560",
      },
    ],
  },
];

export const NON_RESIDENTIAL_FEES: FeeSection[] = [
  {
    id: "nonres-membership",
    title: "Non-Residential Membership",
    subtitle:
      "Enjoy Kloof Golf Estate’s championship courses, clubhouse dining and welcoming community without residing on the estate.",
    columns: [
      { key: "category", label: "Membership Category" },
      { key: "detail", label: "Privileges & Entrance Fee" },
      { key: "annual", label: "Annual (incl. VAT)", align: "right" },
      { key: "monthly", label: "Debit Order / mo", align: "right" },
    ],
    rows: [
      {
        category: "Full Non-Residential (7-Day)",
        detail: "Full playing rights · R38 000 once-off entrance",
        annual: "R31 800",
        monthly: "R2 780",
      },
      {
        category: "5-Day Non-Residential",
        detail: "Mon – Fri (excl. public holidays) · R26 000 entrance",
        annual: "R24 200",
        monthly: "R2 115",
      },
      {
        category: "Country Membership",
        detail: "Max 20 rounds / yr · Residing >80 km from Centurion",
        annual: "R11 400",
        monthly: "R995",
      },
      {
        category: "Young Adult (21 – 29)",
        detail: "7-day playing rights · Reduced entrance R15 000",
        annual: "R16 900",
        monthly: "R1 480",
      },
      {
        category: "Senior Non-Residential (60+)",
        detail: "Full 7-day privileges · Written age proof required",
        annual: "R24 600",
        monthly: "R2 150",
      },
      {
        category: "Junior Non-Residential (U21)",
        detail: "Includes weekly academy clinics · Entrance waived",
        annual: "R5 200",
        monthly: "R455",
      },
    ],
  },
  {
    id: "nonres-other-sport",
    title: "Other Sport Membership Options",
    subtitle: "Lifestyle and racquet memberships for non-golfers and multi-sport families.",
    columns: [
      { key: "category", label: "Lifestyle Option" },
      { key: "detail", label: "Included Access" },
      { key: "annual", label: "Annual (incl. VAT)", align: "right" },
    ],
    rows: [
      {
        category: "Padel & Racquet Membership",
        detail: "Preferential booking & member rates on 4 floodlit blue courts",
        annual: "R6 800",
      },
      {
        category: "Social & Clubhouse Membership",
        detail: "Dining, veranda lounges, events & member guest privileges",
        annual: "R4 950",
      },
      {
        category: "Wellness & Trails Membership",
        detail: "12 km estate trail access, morning fitness classes & studio",
        annual: "R5 400",
      },
      {
        category: "Family Sport Bundle (2 Adults + 2 U21)",
        detail: "Padel, trails & clubhouse social privileges combined",
        annual: "R12 600",
      },
    ],
  },
  {
    id: "nonres-prepaid",
    title: "Pre-Paid Golf Options (Terms & Conditions Apply)",
    subtitle: "Optional annual prepaid rounds available to active non-residential golf members.",
    columns: [
      { key: "category", label: "Package" },
      { key: "detail", label: "Valid Days" },
      { key: "rate", label: "Annual Fee (incl. VAT)", align: "right" },
    ],
    rows: [
      {
        category: "Unlimited 7-Day Prepaid",
        detail: "Unlimited casual & club competition rounds",
        rate: "R26 800",
      },
      {
        category: "Unlimited 5-Day Prepaid",
        detail: "Mon – Fri only (excludes weekends & public holidays)",
        rate: "R19 900",
      },
      {
        category: "Flex 24-Round Prepaid",
        detail: "24 × 18-hole rounds valid for 2027 season only",
        rate: "R13 800",
      },
    ],
  },
  {
    id: "nonres-carts",
    title: "Carts",
    subtitle: "Convenient fleet bookings available directly via the Pro Shop.",
    columns: [
      { key: "category", label: "Cart Option" },
      { key: "nineHoles", label: "9 Holes", align: "right" },
      { key: "eighteenHoles", label: "18 Holes", align: "right" },
    ],
    rows: [
      {
        category: "Member Cart Hire (per seat)",
        nineHoles: "R165",
        eighteenHoles: "R260",
      },
      {
        category: "Member Cart Hire (shared cart)",
        nineHoles: "R295",
        eighteenHoles: "R460",
      },
      {
        category: "Visitor Cart Hire (shared cart)",
        nineHoles: "R350",
        eighteenHoles: "R540",
      },
    ],
  },
  {
    id: "nonres-member-green-fees",
    title: "Members Green Fee Rate (The Escarpment & The Valley)",
    subtitle: "Standard member playing rates across both championship courses.",
    columns: [
      { key: "category", label: "Member Category" },
      { key: "nineHoles", label: "9 Holes", align: "right" },
      { key: "eighteenHoles", label: "18 Holes", align: "right" },
    ],
    rows: [
      {
        category: "Non-Residential Member (Weekday)",
        nineHoles: "R270",
        eighteenHoles: "R440",
      },
      {
        category: "Non-Residential Member (Weekend / PH)",
        nineHoles: "R315",
        eighteenHoles: "R510",
      },
      {
        category: "Country Member (Max 20 rounds / yr)",
        nineHoles: "R295",
        eighteenHoles: "R485",
      },
      {
        category: "Members Guest Rate (1× per month)",
        nineHoles: "R390",
        eighteenHoles: "R650",
      },
    ],
  },
  {
    id: "nonres-visitor-green-fees",
    title: "Visitors Green Fee Rate (The Escarpment & The Valley)",
    subtitle: "Advance booking recommended, particularly for Friday afternoons and weekends.",
    columns: [
      { key: "category", label: "Visitor Category" },
      { key: "nineHoles", label: "9 Holes", align: "right" },
      { key: "eighteenHoles", label: "18 Holes", align: "right" },
    ],
    rows: [
      {
        category: "Standard Visitor (Weekday)",
        nineHoles: "R495",
        eighteenHoles: "R850",
      },
      {
        category: "Standard Visitor (Weekend / PH)",
        nineHoles: "R595",
        eighteenHoles: "R1 090",
      },
      {
        category: "Senior Visitor 60+ (Weekday)",
        nineHoles: "R380",
        eighteenHoles: "R640",
      },
      {
        category: "International Guest Rate",
        nineHoles: "R790",
        eighteenHoles: "R1 450",
      },
    ],
  },
];

export const MEMBERSHIP_TERMS = [
  {
    title: "Members Guest Rate",
    items: [
      "A visitor will only be entitled to this rate once a month; thereafter the applicable Visitor rate will apply.",
    ],
  },
  {
    title: "Prepaid Golf Options",
    items: [
      "Only applicable to casual & club competition golf at Kloof Golf Estate.",
      "Green fees are payable for external events & corporate golf days.",
      "No refunds on any prepaid options, and rounds are to be used during the 2027 season only.",
      "You need to have a booked tee time to play either 9 or 18 holes and check in at the Pro Shop at all times before commencing play.",
      "5-Day prepaid golf packages exclude weekends and public holidays.",
      "All fees are inclusive of VAT.",
    ],
  },
  {
    title: "Country Membership",
    items: [
      "Limited to a maximum of 20 rounds per year, and applicants must reside beyond an 80 km radius of Centurion (such as Witbank/eMalahleni, Rustenburg, Bela-Bela, Vaal Triangle, or beyond).",
    ],
  },
  {
    title: "Senior Green Fee Rates",
    items: [
      "Applies to golfers as soon as they turn 60 years of age. The onus is on the golfer to inform Kloof Golf Club in writing of this change.",
    ],
  },
];
