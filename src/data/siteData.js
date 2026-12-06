import rooftopHeroImg from '../assets/images/rooftop-solar-hero.jpg'
import inverterSetupImg from '../assets/images/acdb-dcdb-inverter.jpg'
import mountingEarthingImg from '../assets/images/mounting-earthing-detail.jpg'
import companyLogo from '../assets/images/futurevolt-logo.png'

export const COMPANY_INFO = {
  brandShort: 'FutureVolt',
  companyName: 'Future Volt Enterprises',
  businessType: 'Electrical Contractor & Solar Solutions Provider',
  location: 'Malkapur, DIST: Buldhana, Maharashtra',
  pinCode: '443101',
  contact: '7756062446',
  contactDisplay: '+91 77560 62446',
  email: 'futurevoltentp@gmail.com',
  linkedinLabel: 'Future Volt Enterprises',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Future%20Volt%20Enterprises',
  logo: companyLogo,
}

export const HERO_MEDIA = {
  image: rooftopHeroImg,
  alt: 'Residential rooftop solar panel installation on cement blocks with grip clamps',
}

export const ENGINEERING_FEATURES = [
  {
    id: 'panels',
    badge: 'High Efficiency',
    title: 'Premium Quality Solar Panels',
    description:
      'High-yield monocrystalline solar panels engineered for strong power generation across hot Maharashtra summers and long-term durability.',
    highlights: ['Weather-resistant tempered glass', 'High power output per sq. ft.', 'Long service reliability'],
  },
  {
    id: 'acdb-dcdb',
    badge: 'Core Control',
    title: 'ACDB + DCDB & Inverter Premium Setup',
    description:
      'Complete AC & DC Distribution Boxes paired with high-efficiency inverters, surge arresters, isolators, and neat labeled conduit wiring.',
    highlights: ['Dual ACDB & DCDB protection', 'Clean wall-mounted cabling', 'Overload & surge cutoff'],
  },
  {
    id: 'antirust',
    badge: 'Weather Shield',
    title: 'Anti-Rust Paint Protection',
    description:
      'Every steel rail, joint, and base plate receives multi-coat anti-rust protective paint so monsoon rain and moisture never weaken your structure.',
    highlights: ['Corrosion-resistant coating', 'Joint & weld-point sealing', 'All-season outdoor durability'],
  },
  {
    id: 'earthing',
    badge: 'Ground Safety',
    title: 'Earthing Rods & Surge Grounding',
    description:
      'Dedicated copper-bonded earthing rods and proper array grounding safeguard your inverter, home appliances, and roof structure from lightning & faults.',
    highlights: ['Copper-bonded earthing rods', 'Dedicated panel frame grounding', 'Low-resistance safety pit'],
  },
  {
    id: 'clamps',
    badge: 'Precision Fit',
    title: 'Firm On-Home Grip Clamps',
    description:
      'Heavy-duty anodized aluminum mid and end grip clamps lock every solar module securely onto the rails without twisting or rattling in high winds.',
    highlights: ['Anodized aluminum clamps', 'Stainless steel fasteners', 'Zero panel frame slippage'],
  },
  {
    id: 'cement-blocks',
    badge: 'Solid Base',
    title: 'Cement Block Rooftop Anchoring',
    description:
      'Custom-cast reinforced cement foundation blocks hold the solar structure rock-steady on residential roofs while keeping terrace waterproofing protected.',
    highlights: ['High-strength concrete blocks', 'Wind-load stability', 'Clean terrace installation'],
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'rooftop',
    tag: 'Home Rooftop Fitting',
    title: 'Elevated Terrace Solar Array on Cement Blocks',
    description:
      'Complete upside rooftop fitting with elevated steel structure, firm concrete foundation blocks, and high-efficiency solar panels angled for maximum sunlight.',
    image: rooftopHeroImg,
    specs: ['Cement Block Base', 'Anti-Rust Painted Rails', 'Optimal Tilt Angle'],
  },
  {
    id: 'inverter',
    tag: 'Electrical Protection',
    title: 'ACDB + DCDB & Inverter Premium Wall Setup',
    description:
      'Cleanly organized inverter station protected by separate DCDB and ACDB enclosures with SPD surge protection, DC isolators, MCBs, and tidy PVC conduits.',
    image: inverterSetupImg,
    specs: ['DCDB Surge Protection', 'ACDB Breaker Safety', 'Neat Conduit Layout'],
  },
  {
    id: 'hardware',
    tag: 'Structural Craftsmanship',
    title: 'Grip Clamps, Cement Anchors & Copper Earthing',
    description:
      'Up-close engineering detail: anodized grip clamps securing solar frames to anti-rust coated rails, bolted into solid cement blocks with copper earthing protection.',
    image: mountingEarthingImg,
    specs: ['Aluminum Grip Clamps', 'Copper Earthing Rod', 'Bolted Cement Block'],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Visit & Load Assessment',
    text: 'We inspect your home rooftop in Malkapur & surrounding Buldhana areas, measure shadow-free terrace area, and size the ideal kW system.',
  },
  {
    step: '02',
    title: 'Cement Block & Anti-Rust Structure',
    text: 'We build your elevated frame with anti-rust paint protection, solid cement foundation blocks, and firm aluminum grip clamps.',
  },
  {
    step: '03',
    title: 'ACDB + DCDB, Inverter & Earthing',
    text: 'Certified electrical installation of inverter, DCDB, ACDB, and copper earthing rods—tested and handed over ready for clean power.',
  },
]
