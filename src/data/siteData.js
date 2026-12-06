import natureHeroImg from '../assets/images/nature-solar-hero.jpg'
import ecoNatureBgImg from '../assets/images/eco-nature-bg.jpg'
import rooftopHeroImg from '../assets/images/rooftop-solar-hero.jpg'
import inverterSetupImg from '../assets/images/acdb-dcdb-inverter.jpg'
import mountingEarthingImg from '../assets/images/mounting-earthing-detail.jpg'
import companyLogo from '../assets/images/futurevolt-logo-dark.png'
import satyamevaEmblem from '../assets/images/satyameva-jayate.png'

export const COMPANY_INFO = {
  brandShort: 'FutureVolt',
  companyName: 'Future Volt Enterprises',
  tagline: 'Your Future, Our Focus.',
  subsidyTitle: 'Bharat Sarkar Subsidy Niyojan',
  subsidyDetail: 'PM Surya Ghar Solar Subsidy Assistance',
  credentials:
    'Government Licensed Contractor | Solar Rooftop Specialist | Electrical Infrastructure Expert',
  credentialsShort: 'Government Licensed Electrical Contractor',
  officeName: 'OFFICE HOUSE',
  addressLine: 'OFFICE HOUSE, Chaitanyawadi Rd, Malkapur, Dist: Buldhana, Maharashtra 443101',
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
  '2 kW Residential Rooftop',
  '3 kW Residential Rooftop',
  '4 kW Home / Villa System',
  '5 kW Home / Villa System',
  '6 kW Home / Villa System',
  '8 kW Commercial / Villa System',
  '10 kW Commercial / Industrial',
  '12+ kW Commercial / Industrial',
  'Electrical Contracting / ACDB-DCDB / Earthing',
]

export const HERO_MEDIA = {
  background: natureHeroImg,
  heroVideo: './videos/hero-solar.mp4',
  estimatorVideo: './videos/estimator-solar.mp4',
  rooftopShowcase: rooftopHeroImg,
  ecoBackdrop: ecoNatureBgImg,
  alt: 'Solar rooftop arrays surrounded by green nature',
}

export const HERO_STATS = [
  { value: 'Tier-1 TOPCon', label: 'Mono PERC Modules' },
  { value: 'ACDB + DCDB', label: 'SPD & Isolator Safety' },
  { value: 'GI + Anti-Rust', label: 'Cement Anchored' },
  { value: 'Copper Earth', label: 'Lightning Protection' },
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
    title: 'Solar Panels (DCR & Non-DCR)',
    description: 'High-efficiency Mono PERC & TOPCon modules with 25-year performance output.',
    highlights: ['Mono PERC / TOPCon', 'DCR Subsidy Eligible'],
  },
  {
    id: 'acdb-dcdb',
    badge: 'Smart Safety',
    title: 'ACDB + DCDB & Inverter',
    description: 'On-Grid, Off-Grid & Hybrid Wi-Fi inverters paired with SPD, MCB & DC isolators.',
    highlights: ['Dual ACDB & DCDB', 'Wi-Fi App Monitoring'],
  },
  {
    id: 'antirust',
    badge: 'GI + Anti-Rust',
    title: 'Heavy-Duty GI Structure',
    description: 'Galvanized iron pipe framing with precision welding and anti-rust coating.',
    highlights: ['Monsoon-Proof GI', 'Multi-Coat Anti-Rust'],
  },
  {
    id: 'earthing',
    badge: 'Surge Ground',
    title: 'Copper Earthing & LA',
    description: 'Chemical copper-bonded earthing pits and lightning arresters for total safety.',
    highlights: ['AC & DC Earthing', 'Lightning Arrester'],
  },
  {
    id: 'clamps',
    badge: 'Precision Fit',
    title: 'Grip Clamps & UV Wiring',
    description: 'SS fasteners, aluminium grip clamps, original MC4 connectors, and UV DC cables.',
    highlights: ['SS Bolts & Clamps', 'UV-Shielded Cables'],
  },
  {
    id: 'cement-blocks',
    badge: 'Solid Anchor',
    title: 'Cement Blocks & Battery',
    description: 'Reinforced concrete block anchoring plus LiFePO4 battery backup for Hybrid.',
    highlights: ['Solid Cement Base', 'Net Metering Setup'],
  },
]

export const SYSTEM_SPEC_CATEGORIES = [
  { id: 'all', label: 'All 10 Systems' },
  { id: 'generation', label: 'Panels, Inverters & Battery' },
  { id: 'protection', label: 'ACDB/DCDB, Cables & Earthing' },
  { id: 'structure', label: 'GI Frame & Hardware' },
  { id: 'commissioning', label: 'Commissioning' },
]

export const COMPLETE_SYSTEM_SPECS = [
  {
    number: '01',
    id: 'solar-panels',
    category: 'generation',
    title: 'Solar Panels',
    subtitle: 'Tier-1 Mono PERC / TOPCon (DCR & Non-DCR)',
    brands: ['Waaree', 'Tata Power', 'Adani', 'Vikram', 'Goldi', 'Rayzon', 'Loom', 'Redren'],
    items: [
      'High-efficiency Tier-1 Mono PERC & TOPCon modules.',
      'DCR & Non-DCR options for PM Surya Ghar subsidy.',
      'Waaree, Tata Power, Adani, Vikram, Goldi, Rayzon, Loom & Redren.',
    ],
  },
  {
    number: '02',
    id: 'solar-inverter',
    category: 'generation',
    title: 'Premium Solar Inverter',
    subtitle: 'On-Grid, Off-Grid & Hybrid with Wi-Fi',
    brands: ['Polycab', 'Havells', 'UTL', 'Sungrow', 'Growatt', 'GoodWe', 'Luminous', 'Microtek'],
    items: [
      'On-Grid, Off-Grid & Hybrid high-efficiency inverters.',
      'Live smart Wi-Fi mobile monitoring & surge safety.',
      'Polycab, Havells, UTL, Sungrow, Growatt, GoodWe, Waaree, Microtek, Luminous & Sansati.',
    ],
  },
  {
    number: '03',
    id: 'gi-structure',
    category: 'structure',
    title: 'Heavy-Duty GI Structure',
    subtitle: 'Galvanized Frame + Anti-Rust + Cement Blocks',
    brands: ['Heavy-Duty GI', 'Anti-Rust Paint', 'Cement Anchored'],
    items: [
      'Durable galvanized iron (GI) pipes anchored on solid cement blocks.',
      'Precision welding with corrosion-resistant anti-rust coating.',
    ],
  },
  {
    number: '04',
    id: 'acdb-dcdb',
    category: 'protection',
    title: 'ACDB & DCDB',
    subtitle: 'Dual Boxes with SPD, MCBs & Isolators',
    brands: ['ACDB', 'DCDB', 'SPD Surge Guard'],
    items: [
      'Dedicated AC & DC Distribution Boxes with MCB/MCCB & DC fuses.',
      'Surge Protection Devices (SPD) and isolator switches.',
    ],
  },
  {
    number: '05',
    id: 'cables',
    category: 'protection',
    title: 'Solar DC & AC Cables',
    subtitle: 'UV-Resistant & Double-Insulated Wiring',
    brands: ['TUV Solar DC', 'Double-Insulated AC'],
    items: [
      'UV- and weather-resistant DC solar & double-insulated AC cables.',
      'Capacity-matched cable sizing with safe routing.',
    ],
  },
  {
    number: '06',
    id: 'earthing-lightning',
    category: 'protection',
    title: 'Earthing & Lightning Protection',
    subtitle: 'Chemical Copper Rods & Lightning Arrester',
    brands: ['Chemical Earthing', 'Copper Rods', 'LA Arrester'],
    items: [
      'Chemical earthing with copper-bonded electrodes for AC & DC.',
      'Lightning arrester with copper/aluminium down conductor.',
    ],
  },
  {
    number: '07',
    id: 'mounting-accessories',
    category: 'structure',
    title: 'Solar Mounting Accessories',
    subtitle: 'SS Fasteners, Grip Clamps & Rubber Bushes',
    brands: ['SS Bolts', 'Grip Clamps', 'Rubber Bushes'],
    items: [
      'Stainless steel nuts & bolts with aluminium grip clamps.',
      'Roof-protection rubber bushes and UV cable ties.',
    ],
  },
  {
    number: '08',
    id: 'connectors-accessories',
    category: 'structure',
    title: 'Solar Connectors & Accessories',
    subtitle: 'Original MC4, Isolators & IP68 Glands',
    brands: ['Original MC4', 'AC/DC Isolators', 'IP68 Glands'],
    items: [
      'Original MC4 connectors with waterproof glands.',
      'Dedicated AC & DC isolator switches and clean conduits.',
    ],
  },
  {
    number: '09',
    id: 'battery-backup',
    category: 'generation',
    title: 'Battery Backup (Off-Grid & Hybrid)',
    subtitle: 'LiFePO4 Lithium-Ion with Smart BMS',
    brands: ['LiFePO4 Tech', 'Smart BMS'],
    items: [
      'Long-life LiFePO4 lithium-ion battery storage.',
      'Integrated Battery Management System (BMS) protection.',
    ],
  },
  {
    number: '10',
    id: 'testing-commissioning',
    category: 'commissioning',
    title: 'Testing & Commissioning',
    subtitle: 'Inspection, Net Metering & Handover',
    brands: ['Safety Tested', 'Net Metering'],
    items: [
      'Complete earthing, voltage & safety inspection.',
      'MSEDCL net metering coordination and customer handover.',
    ],
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'rooftop',
    tag: 'Rooftop Fitting',
    title: 'Elevated Terrace Array on Cement Blocks',
    description: 'Heavy-duty GI pipes, anti-rust finish, solid cement blocks & Tier-1 panels.',
    image: rooftopHeroImg,
    specs: ['Cement Base', 'GI Anti-Rust', 'Tier-1 Modules'],
  },
  {
    id: 'inverter',
    tag: 'Electrical Safety',
    title: 'ACDB + DCDB & Smart Inverter Station',
    description: 'Separate DCDB & ACDB enclosures with SPD surge protection & neat conduits.',
    image: inverterSetupImg,
    specs: ['DCDB + SPD', 'ACDB Isolator', 'Wi-Fi Inverter'],
  },
  {
    id: 'hardware',
    tag: 'Craftsmanship',
    title: 'Grip Clamps, SS Bolts & Copper Earthing',
    description: 'Anodized aluminium grip clamps, SS bolts & chemical copper-bonded earthing.',
    image: mountingEarthingImg,
    specs: ['Grip Clamps', 'Copper Earth', 'SS Fasteners'],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Terrace Survey',
    text: 'Site inspection in Malkapur & Buldhana for shadow clearance, load & subsidy sizing.',
  },
  {
    step: '02',
    title: 'GI Structure & Cement Anchoring',
    text: 'Anti-rust GI fabrication locked on cement blocks with aluminium grip clamps & SS bolts.',
  },
  {
    step: '03',
    title: 'ACDB/DCDB, Earthing & Net Metering',
    text: 'Full inverter wiring, chemical earthing, lightning protection, testing & net metering.',
  },
]
