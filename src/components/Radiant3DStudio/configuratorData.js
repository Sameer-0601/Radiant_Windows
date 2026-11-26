// Configuration data for Radiant 3D Studio
// Authentic profile mappings derived from Radiant Corporate Brochure & AMAZE by Akshara Technical Catalog

export const PRODUCTS_3D = [
  {
    id: 'casement',
    name: 'AMAZE 60mm Casement Window',
    shortName: 'Casement System',
    profileCode: 'AZ-60C / IS 277',
    category: 'Hinged Architectural Sash',
    chambers: '3-Chamber Core',
    wallThickness: '2.5mm (Class A)',
    reinforcement: '1.5mm Continuous Galvanized Steel',
    acoustic: 'Up to 40 dB Acoustic Isolation',
    mechanismType: 'hinged',
    mechanismDescription: 'Dual outward-projecting sash on heavy-duty stainless steel friction stays',
    openLabel: 'Shutter Opening Angle',
    openUnit: '°',
    maxOpen: 65,
    defaultOpen: 25,
    depth: '60mm Frame Depth',
    dimensionsDisplay: '1200mm × 1400mm',
    badges: ['High Wind Deflection', 'Multipoint Locking', 'Zero Water Seepage'],
    highlights: [
      'Twin-sash configuration with centered structural T-mullion (AZ03-WHG)',
      'Continuous EPDM dual-compression weather seals preventing air infiltration',
      'Dual-action perimeter multipoint locking espagnolettes for enhanced security'
    ]
  },
  {
    id: 'sliding',
    name: 'AMAZE 80mm Multi-Track Sliding Window',
    shortName: 'Sliding System',
    profileCode: 'AZ-80S / DIN 16830',
    category: 'Horizontal Architectural Glide',
    chambers: 'Multi-Chamber Energy Core',
    wallThickness: '2.5mm (Class A)',
    reinforcement: 'Continuous GI Steel Core',
    acoustic: 'Up to 34 dB Acoustic Isolation',
    mechanismType: 'sliding',
    mechanismDescription: 'Twin horizontal glide panels with stainless steel dual-tandem roller tracks',
    openLabel: 'Panel Slide Opening',
    openUnit: '%',
    maxOpen: 100,
    defaultOpen: 40,
    depth: '80mm 2.5-Track Depth',
    dimensionsDisplay: '1500mm × 1400mm',
    badges: ['Smooth Roller Glide', 'Anti-Lift Block Safety', 'Wool-Pile Weather Strips'],
    highlights: [
      'Precision extruded low-friction aluminum bottom track rail',
      'Interlocking meeting stiles with fin-seal high-density wool pile',
      'Concealed drainage channels with directional exterior weeping vents'
    ]
  }
];

export const FINISHES_3D = [
  {
    id: 'golden-oak',
    name: 'Golden Oak',
    tab: 'asa',
    category: 'ASA Textured Woodgrain',
    hex: '#9C6234',
    secondaryHex: '#7A451A',
    gradient: 'linear-gradient(135deg, #7A451A 0%, #B2773E 50%, #7A451A 100%)',
    roughness: 0.40,
    metalness: 0.04,
    grainScale: 1.0,
    description: 'Warm natural honey oak grain texture offering an inviting Scandinavian and contemporary villa aesthetic.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'dark-oak',
    name: 'Dark Oak',
    tab: 'asa',
    category: 'ASA Textured Woodgrain',
    hex: '#442D1F',
    secondaryHex: '#2A1910',
    gradient: 'linear-gradient(135deg, #2A1910 0%, #4D3323 50%, #2A1910 100%)',
    roughness: 0.42,
    metalness: 0.04,
    grainScale: 1.1,
    description: 'Deep earthy aged oak timber grain delivering timeless gravitas and rich exterior warmth.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'walnut',
    name: 'Walnut',
    tab: 'asa',
    category: 'ASA Textured Woodgrain',
    hex: '#5C3426',
    secondaryHex: '#3A1F16',
    gradient: 'linear-gradient(135deg, #3A1F16 0%, #6E3F2E 50%, #3A1F16 100%)',
    roughness: 0.38,
    metalness: 0.05,
    grainScale: 0.9,
    description: 'Rich dark walnut tone characterized by sophisticated linear grain patterns, perfect for luxury residential architecture.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'mahagony',
    name: 'Mahogany',
    tab: 'asa',
    category: 'ASA Textured Woodgrain',
    hex: '#48181B',
    secondaryHex: '#2F0E10',
    gradient: 'linear-gradient(135deg, #2F0E10 0%, #5C2023 50%, #2F0E10 100%)',
    roughness: 0.36,
    metalness: 0.06,
    grainScale: 0.95,
    description: 'Luxurious deep reddish-brown mahogany with royal luster that complements classical facades.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'grey',
    name: 'Grey',
    tab: 'asa',
    category: 'ASA Textured Industrial',
    hex: '#5A6065',
    secondaryHex: '#3E4347',
    gradient: 'linear-gradient(135deg, #3E4347 0%, #6B7278 50%, #3E4347 100%)',
    roughness: 0.48,
    metalness: 0.08,
    grainScale: 0.3,
    description: 'Tactile architectural grey with fine micro-stippling, complementing exposed concrete and structural glass.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'black',
    name: 'Shadow Black',
    tab: 'asa',
    category: 'ASA Textured Industrial',
    hex: '#1A1D20',
    secondaryHex: '#0F1113',
    gradient: 'linear-gradient(135deg, #0F1113 0%, #262A2E 50%, #0F1113 100%)',
    roughness: 0.45,
    metalness: 0.08,
    grainScale: 0.2,
    description: 'Ultra-matte architectural black with deep light absorption for razor-sharp framing lines.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'solid-white',
    name: 'Pure White',
    tab: 'solid',
    category: 'Solid Co-extruded',
    hex: '#F4F6F9',
    secondaryHex: '#E2E8F0',
    gradient: 'linear-gradient(135deg, #FFFFFF 0%, #E2E8F0 100%)',
    roughness: 0.30,
    metalness: 0.02,
    grainScale: 0.1,
    description: '90% Resin core high-reflectance UV Titanium Dioxide white extrusion with smooth satin sheen.',
    warranty: 'Tropical Formulation Guarantee (DIN 16830)'
  }
];

export const CAMERA_PRESETS = [
  { id: 'isometric', label: '3/4 Perspective', azimuth: 32, elevation: 18, distance: 3.4 },
  { id: 'front', label: 'Front Elevation', azimuth: 0, elevation: 0, distance: 3.1 },
  { id: 'side', label: 'Side Profile', azimuth: 75, elevation: 8, distance: 3.3 },
  { id: 'detail', label: 'Handle Detail', azimuth: 20, elevation: 5, distance: 2.1 }
];
