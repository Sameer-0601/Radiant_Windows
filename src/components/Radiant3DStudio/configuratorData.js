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
    defaultVariantId: 'casement-2',
    variants: [
      {
        id: 'casement-2',
        label: '2 Panel',
        shortDesc: 'Two independently opening shutters',
        panelCount: 2,
        trackCount: 0,
        controls: [
          { id: 'left', label: 'Left Shutter', defaultValue: 0.35 },
          { id: 'right', label: 'Right Shutter', defaultValue: 0.35 }
        ]
      },
      {
        id: 'casement-3',
        label: '3 Panel',
        shortDesc: 'Fixed centre panel + independent left & right shutters',
        panelCount: 3,
        trackCount: 0,
        controls: [
          { id: 'left', label: 'Left Shutter', defaultValue: 0.35 },
          { id: 'right', label: 'Right Shutter', defaultValue: 0.35 }
        ],
        hasFixedCentre: true
      }
    ],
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
    depth: '80mm Multi-Track Depth',
    dimensionsDisplay: '1500mm × 1400mm',
    defaultVariantId: 'sliding-2',
    variants: [
      {
        id: 'sliding-2',
        label: '2 Track',
        shortDesc: 'Two sliding glass panels',
        panelCount: 2,
        trackCount: 2,
        controls: [
          { id: 'panel1', label: 'Track 1 Panel (Front)', defaultValue: 0.4 },
          { id: 'panel2', label: 'Track 2 Panel (Rear)', defaultValue: 0.0 }
        ]
      },
      {
        id: 'sliding-3',
        label: '3 Track',
        shortDesc: 'Three glass panels, each on its own track',
        panelCount: 3,
        trackCount: 3,
        controls: [
          { id: 'panel1', label: 'Track 1 Panel (Front)', defaultValue: 0.45 },
          { id: 'panel2', label: 'Track 2 Panel (Centre)', defaultValue: 0.0 },
          { id: 'panel3', label: 'Track 3 Panel (Rear)', defaultValue: 0.0 }
        ]
      }
    ],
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
    hex: '#9E5F2E',
    secondaryHex: '#4A230B',
    gradient: 'linear-gradient(135deg, #7A4218 0%, #B8763A 50%, #7A4218 100%)',
    roughness: 0.38,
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
    hex: '#4A2E1D',
    secondaryHex: '#1D0F07',
    gradient: 'linear-gradient(135deg, #26160E 0%, #523522 50%, #26160E 100%)',
    roughness: 0.40,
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
    hex: '#5E3424',
    secondaryHex: '#2A120A',
    gradient: 'linear-gradient(135deg, #381C13 0%, #6E3F2E 50%, #381C13 100%)',
    roughness: 0.36,
    metalness: 0.05,
    grainScale: 0.95,
    description: 'Rich dark walnut tone characterized by sophisticated linear grain patterns, perfect for luxury residential architecture.',
    warranty: '25-Year Anti-Fading Warranty (UV Protected)'
  },
  {
    id: 'mahagony',
    name: 'Mahogany',
    tab: 'asa',
    category: 'ASA Textured Woodgrain',
    hex: '#4E181C',
    secondaryHex: '#220608',
    gradient: 'linear-gradient(135deg, #2F0C0F 0%, #632227 50%, #2F0C0F 100%)',
    roughness: 0.35,
    metalness: 0.06,
    grainScale: 1.0,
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
  },
  {
    id: 'solid-black',
    name: 'Solid Black',
    tab: 'solid',
    category: 'Solid Co-extruded',
    hex: '#141619',
    secondaryHex: '#0A0B0D',
    gradient: 'linear-gradient(135deg, #0A0B0D 0%, #23272C 50%, #0A0B0D 100%)',
    roughness: 0.34,
    metalness: 0.05,
    grainScale: 0.1,
    description: 'Deep satin co-extruded solid black profile for bold modern architectural contrast.',
    warranty: 'Tropical Formulation Guarantee (DIN 16830)'
  }
];

export const CAMERA_PRESETS = [
  { id: 'isometric', label: '3/4 Perspective', azimuth: 32, elevation: 18, distance: 3.4 },
  { id: 'front', label: 'Front Elevation', azimuth: 0, elevation: 0, distance: 3.1 },
  { id: 'side', label: 'Side Profile', azimuth: 75, elevation: 8, distance: 3.3 },
  { id: 'detail', label: 'Handle Detail', azimuth: 20, elevation: 5, distance: 2.1 }
];

// Optional Mosquito Mesh component architecture
export const MESH_CONFIG = {
  enabled: true,
  status: 'optional_toggle',
  label: 'Mosquito Mesh Screen',
  options: [
    { id: 'none', label: 'No Mesh' },
    { id: 'mesh', label: 'With Mosquito Mesh' }
  ]
};
