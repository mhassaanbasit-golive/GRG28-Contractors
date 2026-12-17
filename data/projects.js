export const PROJECT_CATEGORIES = [
  { slug: 'all', label: 'All' },
  { slug: 'steel', label: 'Commercial Steel' },
  { slug: 'specialized', label: 'Specialized Steel' },
  { slug: 'metals', label: 'Metals and Outdoor' },
  { slug: 'remodel', label: 'Remodeling' },
];

export const CATEGORY_LABELS = Object.fromEntries(
  PROJECT_CATEGORIES.map((c) => [c.slug, c.label])
);

export const FEATURED_PROJECT_SLUGS = [
  'clear-span-aircraft-hangar',
  'commercial-pemb-erection',
  'imp-cold-storage-envelope',
  'heavy-steel-canopy',
  'standing-seam-pavilions-gazebos',
];

export const PROJECTS = [
  {
    slug: 'commercial-pemb-erection',
    title: 'Commercial Pre-Engineered Metal Buildings',
    category: 'steel',
    images: ['crew-erection', 'bays-siding'],
    location: null,
    ghost: 'Metal building',
    specs: [
      'pre-engineered metal building',
      'red-oxide primary steel I-beams',
      'Z-girts',
      'corrugated and ribbed steel wall panels',
      'faced roof insulation',
      'fiberglass blanket insulation',
      'framed openings for roll-up bay doors',
    ],
    description:
      'We erected and enclosed a large commercial pre-engineered metal building. The job included red-oxide primary steel I-beams, Z-girts, corrugated steel wall cladding, and faced roof insulation. On a second multi-bay building we sheeted the walls with ribbed steel panels, installed fiberglass blanket insulation, and framed openings for several oversized roll-up bay doors.',
  },
  {
    slug: 'warehouse-steel-mezzanine-insulation',
    title: 'Warehouse Steel, Mezzanine, and Insulation',
    category: 'steel',
    images: ['mezzanine-warehouse', 'clearspan-interior'],
    location: null,
    ghost: 'Warehouse',
    specs: [
      'primary steel columns',
      'rod X-bracing',
      'structural steel mezzanine deck',
      'faced wall and roof insulation',
      'wall girts',
    ],
    description:
      'Inside a commercial warehouse we erected the primary steel columns, rod X-bracing, and a structural steel mezzanine deck, then finished the wall and roof envelope with white faced insulation. A clear-span commercial facility got the same care: red-oxide steel columns, wall girts, and continuous white faced wall insulation.',
  },
  {
    slug: 'clear-span-aircraft-hangar',
    title: 'Clear-Span Aircraft Hangar',
    category: 'steel',
    images: ['hangar-clearspan', 'hangar-erection'],
    location: null,
    ghost: 'Hangar',
    specs: [
      'wide-flange steel columns',
      'tapered roof rafters',
      'Z-purlins',
      'tensioned cable cross-bracing',
      'heavy header framing for hangar doors',
      'high-R-value white roof insulation',
    ],
    description:
      'We erected a wide clear-span steel hangar. The frame has wide-flange columns, tapered rafters, Z-purlins, tensioned cable cross-bracing, and heavy header framing built for wide-span hangar doors. Boom lifts took the high work, and we finished the roof with high-R-value white insulation.',
  },
  {
    slug: 'imp-cold-storage-envelope',
    title: 'Insulated Metal Panel Cold-Storage Building',
    category: 'specialized',
    images: ['imp'],
    location: null,
    ghost: 'Cold storage',
    specs: [
      'insulated metal panels (IMP)',
      'architectural white and slate-gray panels',
      'structural steel girts',
      'vapor-tight thermal envelope',
    ],
    description:
      'Our erection and cladding crew installed architectural white and slate-gray insulated metal panels onto the structural steel girts of a commercial cold-storage facility. The result is a vapor-tight thermal envelope.',
  },
  {
    slug: 'heavy-steel-canopy',
    title: 'Heavy Steel Commercial Canopy',
    category: 'specialized',
    images: ['canopy-steel'],
    location: null,
    ghost: 'Canopy',
    specs: [
      'red-oxide wide-flange steel columns',
      'concrete pier connections',
      'cantilevered roof framing',
      'corrugated metal decking',
    ],
    description:
      'We erected a heavy red-oxide structural steel canopy frame for a commercial site. The wide-flange columns are bolted to concrete piers, and the cantilevered roof framing carries corrugated metal decking.',
  },
  {
    slug: 'self-storage-metal-building',
    title: 'Multi-Unit Self-Storage Metal Building',
    category: 'specialized',
    images: ['self-storage'],
    location: null,
    ghost: 'Self-storage',
    specs: [
      'structural framing',
      'standing-seam metal roof',
      'ribbed steel wall panels',
      'framed roll-up unit door openings',
    ],
    description:
      'We erected a multi-unit commercial self-storage building. The job covered the structural framing, a standing-seam metal roof, ribbed steel exterior wall panels, and framed openings for roll-up unit doors.',
  },
  {
    slug: 'steel-stairs-mezzanine-railing',
    title: 'Steel Stairs and Mezzanine Railing',
    category: 'specialized',
    images: ['steel-stairs'],
    location: null,
    ghost: 'Stairs',
    specs: [
      'black powder-coated structural steel',
      'diamond-plate treads',
      'tubular steel safety railings',
      'commercial mezzanine platform',
    ],
    description:
      'We fabricated and installed black powder-coated structural steel stairs with diamond-plate treads and heavy tubular steel safety railings. They lead up to a commercial mezzanine platform.',
  },
  {
    slug: 'metal-pergolas-patio-canopies',
    title: 'Metal Pergolas and Patio Canopies',
    category: 'metals',
    images: ['pergola-white', 'pergola-black'],
    location: null,
    ghost: 'Pergolas',
    specs: [
      'white aluminum pergola',
      'white metal railings',
      'stucco pillars',
      'brick-and-paver steps',
      'black powder-coated louvered pergola',
      'posts anchored to a poured concrete slab',
    ],
    description:
      'We assembled and anchored a white aluminum patio pergola with white metal railings, stucco pillars, and brick-and-paver steps. We also installed a black powder-coated louvered metal pergola, with the posts anchored cleanly onto a poured concrete patio slab.',
  },
  {
    slug: 'timber-pergolas-built-in-seating',
    title: 'Timber Pergolas with Built-In Seating',
    category: 'metals',
    images: ['pergola-wood', 'pergola-framing'],
    location: null,
    ghost: 'Timber',
    specs: [
      'custom timber framing',
      'concrete footings',
      'integrated bench seating',
      'planter boxes',
      'stained concrete patio',
    ],
    description:
      'We built a custom timber patio pergola with integrated bench seating and planter boxes over a stained concrete patio. The framing starts from concrete footings.',
  },
  {
    slug: 'standing-seam-pavilions-gazebos',
    title: 'Standing-Seam Pavilions and Gazebos',
    category: 'metals',
    images: ['pavilion-standing', 'pavilion-timber', 'gazebo'],
    location: null,
    ghost: 'Pavilions',
    specs: [
      'concrete pad',
      'heavy timber posts',
      'standing-seam gable metal roof',
      'exposed wood rafters',
      'corrugated metal roof',
      'tiered timber gazebo',
    ],
    description:
      'We build outdoor pavilions from the slab up. One combines heavy timber posts with a standing-seam gable metal roof. Another is a timber-framed pavilion with exposed wood rafters and a weather-tight corrugated metal roof in Colorado Springs. Our crew also poured the concrete pad and built a tiered timber gazebo topped with a dark standing-seam metal roof.',
  },
  {
    slug: 'juliet-balcony-railing',
    title: 'Metal Juliet Balcony Railing',
    category: 'metals',
    images: ['juliet'],
    location: null,
    ghost: 'Railings',
    specs: [
      'custom fabricated metal',
      'second-story mounting',
      'exterior French doors',
    ],
    description:
      'We fabricated and mounted a custom second-story metal Juliet balcony railing over exterior French doors.',
  },
  {
    slug: 'exterior-siding-trim-remodels',
    title: 'Exterior Siding and Trim Remodels',
    category: 'remodel',
    images: ['siding-blue', 'hardiewrap', 'shake', 'stone-wall'],
    location: null,
    ghost: 'Siding',
    specs: [
      'James Hardie HardieWrap weather barrier',
      'horizontal lap siding',
      'shake siding',
      'exterior trim',
      'custom shutters',
      'porch railings',
      'natural stacked-stone retaining wall',
    ],
    description:
      'We strip, wrap, and re-side exteriors. One two-story home was stripped and weatherproofed with James Hardie HardieWrap before new siding went on. We finished a full exterior in winter conditions with dark slate-blue horizontal lap siding, white trim, and custom shutters. Other jobs include shake siding, lap siding with crisp trim and porch railings, and a natural stacked-stone retaining wall.',
  },
  {
    slug: 'custom-wood-decks-stucco-pillars',
    title: 'Custom Wood Decks and Stucco Pillars',
    category: 'remodel',
    images: ['deck-stucco', 'deck-siding'],
    location: 'Colorado Springs, CO',
    ghost: 'Decks',
    specs: [
      'custom wood deck',
      'stained finish',
      'matching timber railings',
      'stucco-finished support columns',
      'siding replacement',
    ],
    description:
      'We built and stained a custom wood deck in Colorado Springs with matching timber railings and stucco-finished support columns. On another home we replaced the exterior siding and built a wood deck.',
  },
  {
    slug: 'custom-tile-shower-remodel',
    title: 'Custom Tile Shower Remodel',
    category: 'remodel',
    images: ['tile-shower'],
    location: 'Colorado Springs, CO',
    ghost: 'Bathroom',
    specs: [
      'large-format gray ceramic wall tile',
      'vertical black pebble mosaic accent strip',
      'chrome fixtures',
      'full interior bathroom remodel',
    ],
    description:
      'We remodeled an interior bathroom in Colorado Springs from start to finish. It has large-format gray ceramic wall tile, a vertical black pebble mosaic accent strip, and chrome fixtures.',
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}

export function getFirstSentence(text) {
  const idx = text.indexOf('.');
  return idx === -1 ? text : text.slice(0, idx + 1);
}
