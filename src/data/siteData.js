import natureHeroImg from '../assets/images/nature-solar-hero.jpg'
import ecoNatureBgImg from '../assets/images/eco-nature-bg.jpg'
import rooftopHeroImg from '../assets/images/rooftop-solar-hero.jpg'
import inverterSetupImg from '../assets/images/acdb-dcdb-inverter.jpg'
import mountingEarthingImg from '../assets/images/mounting-earthing-detail.jpg'
import companyLogo from '../assets/images/futurevolt-logo.png'
import satyamevaEmblem from '../assets/images/satyameva-jayate.png'

export const COMPANY_INFO = {
  brandShort: 'FutureVolt',
  companyName: 'Future Volt Enterprises',
  tagline: 'Your Future, Our Focus.',
  subsidyTitle: 'Bharat Sarkar Subsidy Niyojan',
  subsidyDetail: 'Bharat Sarkar Subsidy Niyojan (PM Surya Ghar Solar Subsidy Assistance)',
  credentials:
    'Government Licensed Contractor | Solar Rooftop Specialist | Electrical Infrastructure Expert',
  credentialsShort: 'Government Licensed Electrical Contractor',
  businessType: 'Government Licensed Electrical Contractor & Solar Solutions Provider',
  officeName: 'OFFICE HOUSE',
  addressLine: 'OFFICE HOUSE, Chaitanyawadi Rd, Dist:Buldhana, Malkapur, Malkapur Rural, Maharashtra 443101 India',
  location: 'Chaitanyawadi Rd, Dist:Buldhana, Malkapur, Malkapur Rural, Maharashtra 443101 India',
  pinCode: '443101',
  contact: '7756062446',
  contactDisplay: '+91 77560 62446',
  email: 'futurevoltentp@gmail.com',
  linkedinLabel: 'Future Volt Enterprises',
  linkedinUrl: 'https://www.linkedin.com/company/future-volt-enterprises/',
  mapsUrl: 'https://www.google.com/maps/place/Future+Volt+Enterprises/@20.875935,76.2055832,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd9e997d9483957:0x5973a9e997137a29!8m2!3d20.875935!4d76.2081581!16s%2Fg%2F11n4dcb4m_?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
  logo: companyLogo,
  emblem: satyamevaEmblem,
}

export const SYSTEM_SIZE_OPTIONS = [
  '1 kW Residential Rooftop',
  '1.5 kW Residential Rooftop',
  '2 kW Residential Rooftop',
  '2.5 kW Residential Rooftop',
  '3 kW Residential Rooftop',
  '3.5 kW Residential Rooftop',
  '4 kW Home / Villa System',
  '4.5 kW Home / Villa System',
  '5 kW Home / Villa System',
  '5.5 kW Home / Villa System',
  '6 kW Home / Villa System',
  '6.5 kW Home / Villa System',
  '7 kW Home / Villa System',
  '7.5 kW Commercial / Villa System',
  '8 kW Commercial / Villa System',
  '8.5 kW Commercial / Villa System',
  '9 kW Commercial / Villa System',
  '9.5 kW Commercial / Villa System',
  '10 kW Commercial / Industrial',
  '10.5 kW Commercial / Industrial',
  '12+ kW Commercial / Industrial',
  'Electrical Contracting / ACDB-DCDB / Earthing',
]

export const HERO_MEDIA = {
  background: natureHeroImg,
  rooftopShowcase: rooftopHeroImg,
  ecoBackdrop: ecoNatureBgImg,
  alt: 'Modern home surrounded by lush green nature with rooftop solar panels mounted on concrete blocks',
}

export const HERO_STATS = [
  { value: 'Tier-1 TOPCon', label: 'Mono PERC Solar Modules' },
  { value: 'ACDB + DCDB', label: 'SPD, MCB & Isolator Safety' },
  { value: 'GI + Anti-Rust', label: 'Heavy-Duty Cement Anchored' },
  { value: 'Chemical Earth', label: 'Copper Earthing & Lightning' },
]

export const BRAND_PARTNERS = {
  panels: [
    'Waaree',
    'Tata Power Solar',
    'Adani Solar',
    'Vikram Solar',
    'Goldi Solar',
    'Rayzon Solar',
    'Loom Solar',
    'Redren Solar',
  ],
  inverters: [
    'Polycab',
    'Havells',
    'UTL Solar',
    'Sungrow',
    'Growatt',
    'GoodWe',
    'Waaree',
    'Microtek',
    'Luminous',
    'Sansati',
  ],
}

export const ENGINEERING_FEATURES = [
  {
    id: 'panels',
    badge: 'Tier-1 Modules',
    title: 'Premium Quality Solar Panels',
    description:
      'High-efficiency Mono PERC & TOPCon modules (DCR & Non-DCR) from Waaree, Tata Power Solar, Adani Solar, Vikram, Goldi, Rayzon, Loom & Redren Solar.',
    highlights: ['Mono PERC / TOPCon tech', 'DCR & Non-DCR options', '25-year performance output'],
  },
  {
    id: 'acdb-dcdb',
    badge: 'Smart Safety',
    title: 'ACDB + DCDB & Inverter Setup',
    description:
      'On-Grid, Off-Grid & Hybrid inverters with smart Wi-Fi monitoring paired with SPD, MCB, MCCB, and DC isolator distribution boxes.',
    highlights: ['Polycab, Havells, UTL, Sungrow, Growatt & more', 'Dual ACDB & DCDB protection', 'GoodWe, Waaree, Microtek, Luminous & Sansati'],
  },
  {
    id: 'antirust',
    badge: 'GI + Anti-Rust',
    title: 'Heavy-Duty GI & Anti-Rust Paint',
    description:
      'Strong galvanized iron (GI) pipe framing with precision welding and multi-coat anti-rust protective finish for monsoon durability.',
    highlights: ['Heavy-duty GI pipes', 'Corrosion-resistant finish', 'Weld & joint sealing'],
  },
  {
    id: 'earthing',
    badge: 'Surge Ground',
    title: 'Earthing Rods & Lightning Arresters',
    description:
      'Chemical earthing systems with copper-bonded electrodes, dedicated AC/DC earthing pits, and lightning arresters with down conductors.',
    highlights: ['Chemical copper-bonded rods', 'Separate AC & DC earthing', 'Lightning arrester protection'],
  },
  {
    id: 'clamps',
    badge: 'Precision Fit',
    title: 'Grip Clamps & Mounting Hardware',
    description:
      'Stainless steel nuts & bolts, heavy-duty aluminium grip clamps, MC4 connectors, UV-resistant DC/AC cables, and waterproof cable glands.',
    highlights: ['SS bolts & aluminium clamps', 'Original MC4 & UV cables', 'Roof protection rubber bushes'],
  },
  {
    id: 'cement-blocks',
    badge: 'Solid Anchor',
    title: 'Cement Blocks & Battery Backup',
    description:
      'Reinforced concrete foundation blocks for firm rooftop fitting, plus LiFePO4 lithium-ion battery backup with smart BMS for Off-Grid & Hybrid.',
    highlights: ['Solid cement block anchoring', 'LiFePO4 battery with BMS', 'Net metering & commissioning'],
  },
]

export const SYSTEM_SPEC_CATEGORIES = [
  { id: 'all', label: 'All 10 Systems' },
  { id: 'generation', label: 'Panels, Inverters & Battery' },
  { id: 'protection', label: 'ACDB/DCDB, Cables & Earthing' },
  { id: 'structure', label: 'GI Frame, Clamps & Connectors' },
  { id: 'commissioning', label: 'Testing & Commissioning' },
]

export const COMPLETE_SYSTEM_SPECS = [
  {
    number: '01',
    id: 'solar-panels',
    category: 'generation',
    title: 'Solar Panels',
    subtitle: 'Tier-1 Mono PERC / TOPCon Modules (DCR & Non-DCR)',
    brands: [
      'Waaree',
      'Tata Power Solar',
      'Adani Solar',
      'Vikram Solar',
      'Goldi Solar',
      'Rayzon Solar',
      'Loom Solar',
      'Redren Solar',
    ],
    items: [
      'Premium-quality Tier-1 solar modules.',
      'High-efficiency Mono PERC / TOPCon technology.',
      'DCR and Non-DCR panels as per project requirements.',
      'Reputed brands such as Waaree, Tata Power Solar, Adani Solar, Vikram Solar, Goldi Solar, Rayzon Solar, Loom Solar and Redren Solar.',
    ],
  },
  {
    number: '02',
    id: 'solar-inverter',
    category: 'generation',
    title: 'Premium Solar Inverter',
    subtitle: 'On-Grid, Off-Grid & Hybrid with Wi-Fi Monitoring',
    brands: [
      'Polycab',
      'Havells',
      'UTL Solar',
      'Sungrow',
      'Growatt',
      'GoodWe',
      'Waaree',
      'Microtek',
      'Luminous',
      'Sansati',
    ],
    items: [
      'High-quality On-Grid, Off-Grid and Hybrid inverters.',
      'High-efficiency power conversion.',
      'Smart Wi-Fi monitoring facility.',
      'Advanced safety and protection features.',
      'Trusted inverter brands such as Polycab, Havells, UTL Solar, Sungrow, Growatt, GoodWe, Waaree, Microtek, Luminous and Sansati.',
    ],
  },
  {
    number: '03',
    id: 'gi-structure',
    category: 'structure',
    title: 'Heavy-Duty GI Structure',
    subtitle: 'Galvanized Iron Frame + Anti-Rust Coating + Cement Blocks',
    brands: ['Heavy-Duty GI', 'Anti-Rust Paint', 'Cement Anchored'],
    items: [
      'Strong and durable galvanized iron (GI) pipes.',
      'Heavy-duty mounting structure anchored on solid cement blocks.',
      'Proper welding, fabrication and installation.',
      'Corrosion-resistant anti-rust protective finish.',
      'Secure panel mounting for long-term stability.',
    ],
  },
  {
    number: '04',
    id: 'acdb-dcdb',
    category: 'protection',
    title: 'ACDB & DCDB',
    subtitle: 'Dual Distribution Boxes with SPD, MCBs & Isolators',
    brands: ['ACDB', 'DCDB', 'SPD Surge Guard'],
    items: [
      'Premium-quality AC Distribution Box (ACDB).',
      'Premium-quality DC Distribution Box (DCDB).',
      'Suitable MCBs and MCCBs.',
      'DC fuses and isolator switches.',
      'Surge Protection Devices (SPD).',
      'Proper electrical protection and distribution.',
    ],
  },
  {
    number: '05',
    id: 'cables',
    category: 'protection',
    title: 'Solar DC & AC Cables',
    subtitle: 'UV-Resistant & Double-Insulated Capacity-Matched Wiring',
    brands: ['TUV Solar DC', 'Double-Insulated AC', 'UV-Shielded'],
    items: [
      'Premium-quality DC solar cables.',
      'Double-insulated AC cables.',
      'UV-resistant and weather-resistant cables.',
      'Suitable cable sizing according to system capacity.',
      'Quality connectors and cable accessories.',
    ],
  },
  {
    number: '06',
    id: 'earthing-lightning',
    category: 'protection',
    title: 'Earthing & Lightning Protection',
    subtitle: 'Chemical Copper-Bonded Electrodes & Lightning Arrester',
    brands: ['Chemical Earthing', 'Copper-Bonded Rods', 'LA Arrester'],
    items: [
      'Chemical earthing system.',
      'Copper-bonded earthing electrodes.',
      'Dedicated AC and DC earthing.',
      'Lightning arrester installation.',
      'Suitable-size copper or aluminium down conductor.',
      'Proper earthing connections and bonding.',
    ],
  },
  {
    number: '07',
    id: 'mounting-accessories',
    category: 'structure',
    title: 'Solar Mounting Accessories',
    subtitle: 'SS Fasteners, Grip Clamps & Roof Protection Bushes',
    brands: ['SS Bolts', 'Grip Clamps', 'Rubber Bushes'],
    items: [
      'Stainless steel nuts and bolts.',
      'Heavy-duty clamps and grip clamps.',
      'Aluminium mounting accessories.',
      'Roof protection rubber bushes.',
      'Quality cable ties and fasteners.',
      'Weather-resistant installation accessories.',
    ],
  },
  {
    number: '08',
    id: 'connectors-accessories',
    category: 'structure',
    title: 'Solar Connectors & Accessories',
    subtitle: 'Original MC4 Connectors, Isolators & Waterproof Glands',
    brands: ['Original MC4', 'AC/DC Isolators', 'IP68 Glands'],
    items: [
      'Original MC4 connectors.',
      'Premium-quality junction connectors.',
      'DC isolator switches.',
      'AC isolator switches.',
      'Cable glands and waterproof accessories.',
      'Proper cable management systems.',
    ],
  },
  {
    number: '09',
    id: 'battery-backup',
    category: 'generation',
    title: 'Battery Backup (Off-Grid & Hybrid)',
    subtitle: 'LiFePO4 Lithium-Ion Storage with Smart BMS Protection',
    brands: ['LiFePO4 Tech', 'Smart BMS', 'Hybrid Ready'],
    items: [
      'Premium lithium-ion batteries.',
      'LiFePO4 battery technology.',
      'Compatible battery management system (BMS).',
      'Battery protection and monitoring.',
      'Proper battery installation and connections.',
    ],
  },
  {
    number: '10',
    id: 'testing-commissioning',
    category: 'commissioning',
    title: 'Installation, Testing & Commissioning',
    subtitle: 'End-to-End Execution, Net Metering & Customer Handover',
    brands: ['Safety Tested', 'Net Metering', 'Full Handover'],
    items: [
      'Professional rooftop installation.',
      'Proper electrical wiring and connections.',
      'System safety inspection.',
      'Earthing and protection testing.',
      'Inverter configuration.',
      'Net metering coordination.',
      'System commissioning and customer guidance.',
    ],
  },
]

export const COMMITMENT_TEXT =
  'We focus on quality materials, reliable electrical protection, strong mounting structures and professional installation to deliver safe, efficient and long-lasting solar energy solutions.'

export const GALLERY_ITEMS = [
  {
    id: 'rooftop',
    tag: 'Home Rooftop Fitting',
    title: 'Elevated Terrace Solar Array on Cement Blocks',
    description:
      'Complete upside rooftop fitting with heavy-duty GI pipes, anti-rust paint finish, solid cement foundation blocks, and Tier-1 solar panels.',
    image: rooftopHeroImg,
    specs: ['Cement Block Base', 'GI Anti-Rust Frame', 'Tier-1 Solar Modules'],
  },
  {
    id: 'inverter',
    tag: 'Electrical Protection',
    title: 'ACDB + DCDB & Inverter Premium Wall Setup',
    description:
      'Cleanly organized inverter station protected by separate DCDB and ACDB enclosures with SPD surge protection, MCB/MCCB, isolators, and UV-resistant conduits.',
    image: inverterSetupImg,
    specs: ['DCDB + SPD Safety', 'ACDB MCB / Isolator', 'Smart Wi-Fi Inverter'],
  },
  {
    id: 'hardware',
    tag: 'Structural Craftsmanship',
    title: 'Grip Clamps, SS Fasteners & Copper Earthing',
    description:
      'Up-close engineering detail: anodized aluminium grip clamps and stainless steel bolts fastening frames onto anti-rust GI rails with chemical copper-bonded earthing.',
    image: mountingEarthingImg,
    specs: ['Aluminium Grip Clamps', 'Copper Earthing Rod', 'SS Bolts & Cement Block'],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Terrace Survey in Malkapur & Buldhana',
    text: 'Our team from OFFICE HOUSE, Chaitanywadi inspects your rooftop, shadow clearance, and load profile to recommend DCR / Non-DCR Tier-1 modules and inverter sizing.',
  },
  {
    step: '02',
    title: 'Heavy-Duty GI Structure, Cement Blocks & Grip Clamps',
    text: 'We fabricate and weld GI pipe structures finished with anti-rust paint, anchor firmly with cement blocks & rubber bushes, and lock panels using aluminium grip clamps and SS bolts.',
  },
  {
    step: '03',
    title: 'ACDB + DCDB, Earthing, Net Metering & Commissioning',
    text: 'Complete installation of inverter, ACDB/DCDB, UV-shielded DC/AC cables, chemical copper earthing, lightning arrester, safety testing, and net metering coordination.',
  },
]
