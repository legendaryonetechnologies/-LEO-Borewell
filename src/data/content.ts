import type {
  EquipmentItem,
  FaqItem,
  JourneyStage,
  PortfolioItem,
  ServiceItem,
} from '../types/site';

export const SERVICES: ServiceItem[] = [
  {
    id: 'borewell-enquiries',
    code: '01',
    category: 'new-project',
    title: 'Borewell project enquiries',
    tamilHint: 'புதிய திட்ட விசாரணை',
    summary:
      'Share broad site details to begin a structured discussion about a planned borewell project for residential, agricultural, or commercial land.',
    includedDetails: [
      'Initial review of plot type and road access',
      'General conversation around expected timeline',
      'Identification of information needed before scheduling',
    ],
    enquiryValue: 'Borewell project enquiry',
    actionLabel: 'Enquire about a project',
    highlight: true,
  },
  {
    id: 'site-visit-coordination',
    code: '02',
    category: 'site-visit',
    title: 'Site visit coordination',
    tamilHint: 'இடப் பார்வை ஒருங்கிணைப்பு',
    summary:
      'Request an illustrative appointment slot so a contractor can inspect vehicle approach, boundary clearance, and general ground conditions.',
    includedDetails: [
      'Broad locality and gate access check',
      'Preferred morning or afternoon visit window',
      'Clear notes on who will meet on site',
    ],
    enquiryValue: 'Site visit coordination',
    actionLabel: 'Request a site visit',
  },
  {
    id: 'existing-borewell-service',
    code: '03',
    category: 'existing-service',
    title: 'Existing borewell service enquiry',
    tamilHint: 'ஏற்கனவே உள்ள கிணறு சேவை',
    summary:
      'Log a preliminary service enquiry for an existing borewell installation to discuss inspection scheduling and contractor availability.',
    includedDetails: [
      'Basic description of site access and age if known',
      'No technical repair steps or diagnostics provided online',
      'Follow-up scope discussed directly with the contractor',
    ],
    enquiryValue: 'Existing borewell service enquiry',
    actionLabel: 'Log service enquiry',
  },
  {
    id: 'documentation-quotes',
    code: '04',
    category: 'documentation',
    title: 'Project documentation & quote requests',
    tamilHint: 'மதிப்பீடு மற்றும் ஆவணங்கள்',
    summary:
      'Ask how formal project estimates, scope summaries, and billing paperwork are typically structured after a site review.',
    includedDetails: [
      'Request an itemised written quote after inspection',
      'Clarify standard commercial or landowner documentation',
      'Placeholder demo workflow — no prices committed online',
    ],
    enquiryValue: 'Project documentation & quote request',
    actionLabel: 'Request quote details',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    title: 'Share basic site context',
    description:
      'Send your broad locality, site type, and preferred service category. Exact plot coordinates or bore points are never collected on this page.',
    typicalExchange: 'Broad locality + site type + contact preference',
  },
  {
    step: '02',
    title: 'Coordinate a site visit window',
    description:
      'Align on a practical day and time window for a contractor representative to review approach width, entry clearance, and general site readiness.',
    typicalExchange: 'Preferred morning or afternoon slot',
  },
  {
    step: '03',
    title: 'Review written scope & quote',
    description:
      'After an in-person review, a real contractor prepares formal project documentation, scope boundaries, and an estimate tailored to the site.',
    typicalExchange: 'Illustrative stage — handled offline by owner',
  },
  {
    step: '04',
    title: 'Confirm schedule & next steps',
    description:
      'Once both parties agree on written terms and scheduling, project mobilisation details are coordinated directly outside this website.',
    typicalExchange: 'Direct contractor-to-landowner confirmation',
  },
];

export const EQUIPMENT_GALLERY: EquipmentItem[] = [
  {
    id: 'support-truck',
    category: 'vehicles',
    title: 'Flatbed support vehicle',
    label: 'Vehicles · Stationary view',
    caption:
      'Illustrative contractor support truck used for transporting casing materials and site accessories to accessible plots.',
    image: './images/equipment-truck.jpg',
    alt: 'Stationary cobalt blue and earth-grey flatbed support truck parked on a sandy yard with strapped pipes',
    specs: [
      { label: 'Display mode', value: 'Stationary yard view' },
      { label: 'Typical use', value: 'Material & pipe transport' },
      { label: 'Data notice', value: 'Illustrative demo image' },
    ],
  },
  {
    id: 'casing-pipes',
    category: 'casing',
    title: 'Casing pipe inventory',
    label: 'Materials · Depot storage',
    caption:
      'Illustrative stock of neatly stacked PVC and steel casing lengths stored horizontally on timber supports at a depot yard.',
    image: './images/equipment-pipes.jpg',
    alt: 'Neatly stacked unused blue-grey PVC and steel casing pipes resting on timber blocks against a sand-coloured wall',
    specs: [
      { label: 'Material types', value: 'PVC & steel (illustrative)' },
      { label: 'Storage note', value: 'Stacked on depot blocks' },
      { label: 'Data notice', value: 'Specifications confirmed offline' },
    ],
  },
  {
    id: 'compressor-unit',
    category: 'support',
    title: 'Mobile air-compressor trailer',
    label: 'Support · Parked unit',
    caption:
      'Illustrative stationary trailer-mounted support unit photographed parked on a gravel pad prior to dispatch.',
    image: './images/equipment-compressor.jpg',
    alt: 'Stationary deep cobalt blue mobile air-compressor trailer parked on a gravel depot pad in warm morning light',
    specs: [
      { label: 'Display mode', value: 'Parked — not in operation' },
      { label: 'Role', value: 'Field support equipment' },
      { label: 'Data notice', value: 'Illustrative demo image' },
    ],
  },
  {
    id: 'rig-vehicle',
    category: 'vehicles',
    title: 'Borewell rig carrier',
    label: 'Vehicles · Golden hour field',
    caption:
      'Illustrative contractor rig carrier parked on open rural terrain. No active drilling or operational instructions are depicted.',
    image: './images/hero-rig.jpg',
    alt: 'Stationary blue and charcoal borewell rig truck parked calmly on an open red-earth rural plot at sunset',
    specs: [
      { label: 'Display mode', value: 'Stationary field view' },
      { label: 'Typical site', value: 'Open rural & plot access' },
      { label: 'Data notice', value: 'Illustrative demo image' },
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'farmland-enquiry-example',
    referenceCode: 'DEMO-REF-01',
    title: 'Agricultural parcel site review',
    siteType: 'Agricultural farmland',
    regionLabel: 'Illustrative South India rural belt',
    scopeSummary:
      'Example pre-work site documentation scenario showing open red-brown terrain, stone boundary markers, and wide tractor-track approach.',
    notes: [
      'Illustrative example — not a completed client project',
      'Shows general plot condition prior to any contractor quote',
    ],
    image: './images/portfolio-farmland.jpg',
    alt: 'Open agricultural farmland parcel with warm red-brown earth, stone boundary markers, and distant palms under a cobalt sky',
    illustrativeTag: 'Illustrative Demo Example',
  },
  {
    id: 'commercial-plot-example',
    referenceCode: 'DEMO-REF-02',
    title: 'Enclosed commercial plot access check',
    siteType: 'Commercial site',
    regionLabel: 'Illustrative peri-urban corridor',
    scopeSummary:
      'Example scenario for a walled commercial parcel requiring gate-width review and parked vehicle staging area confirmation.',
    notes: [
      'Illustrative example — not a real client endorsement',
      'Demonstrates the type of site context discussed during enquiry',
    ],
    image: './images/portfolio-commercial.jpg',
    alt: 'Level sandy commercial plot surrounded by a precast boundary wall with a stationary blue utility truck near the gate',
    illustrativeTag: 'Illustrative Demo Example',
  },
];

export const SITE_TYPES = [
  { value: 'Residential plot', label: 'Residential plot' },
  { value: 'Agricultural farmland', label: 'Agricultural farmland' },
  { value: 'Commercial site', label: 'Commercial site' },
  { value: 'Rural facility', label: 'Rural facility' },
] as const;

export const APPOINTMENT_WINDOWS = [
  { value: 'Morning (08:00 – 12:00 placeholder)', label: 'Morning (illustrative window)' },
  { value: 'Afternoon (13:00 – 17:00 placeholder)', label: 'Afternoon (illustrative window)' },
  { value: 'Flexible / discuss on call', label: 'Flexible / confirm later' },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-demo-purpose',
    question: 'Is this a real borewell booking website or a demonstration?',
    answer:
      'This is a fictional business website demo created by Legendary One. Submitting the quote request form only generates a local preview summary in your browser — no message, email, SMS, or WhatsApp enquiry is sent.',
  },
  {
    id: 'faq-what-to-include',
    question: 'What details should I include in a contractor enquiry?',
    answer:
      'Share your name or alias, a preferred contact method placeholder, your broad locality (town, taluk, or area — not an exact pin), the service category you are asking about, the type of site, and a preferred visit window.',
  },
  {
    id: 'faq-groundwater',
    question: 'Can this site predict groundwater depth or bore locations?',
    answer:
      'No. This page is strictly an enquiry and information overview. It does not offer groundwater predictions, bore location marking, technical drilling procedures, equipment operation instructions, or water yield guarantees.',
  },
  {
    id: 'faq-pricing',
    question: 'Why are no prices or guaranteed timelines listed here?',
    answer:
      'Real borewell project quotes depend on individual site inspection, material selections, local conditions, and contractor schedules. A real business owner would provide written estimates only after an offline review.',
  },
  {
    id: 'faq-privacy',
    question: 'How is data entered in the quote request form handled?',
    answer:
      'Everything entered in this demo stays strictly inside your local browser memory using React state. No backend server, database, analytics tracker, or third-party form API is connected. Clicking Reset clears all fields immediately.',
  },
  {
    id: 'faq-owner-setup',
    question: 'How would a real contractor connect phone, email, or WhatsApp later?',
    answer:
      'All business identity, placeholder contact fields, and content arrays live inside `src/config/siteConfig.ts` and `src/data/content.ts`. Verified contact details and an authorised form endpoint can be wired there before switching SEO indexing on.',
  },
];
