/**
 * Centralized Adobe After Effects Extensions Catalog — Vibhav Patel
 * -----------------------------------------------------------------
 * Each extension has a unique ID, its own isolated screenshot gallery
 * (copied untouched from `assets/extension screenshorts/`), and its
 * own categorized feature accordions.
 *
 * No invented downloads, sales, user counts, or fake product links.
 * SenseiCore category counts match the exact numbers visible in the
 * actual extension screenshot (`senseicrousal.png`).
 */

export const EXTENSIONS_INTRO = {
  homepageTitle: 'BUILT FOR CREATORS.',
  homepageTitleAccent: 'DEVELOPED BY ME.',
  homepageSubtitle:
    'Beyond editing, I build custom Adobe After Effects extensions to simplify creative workflows, improve productivity and bring powerful tools into one workspace.',
  showcaseTitle: 'MY AFTER EFFECTS EXTENSIONS',
  showcaseSubtitle:
    'Select any extension below to inspect its dedicated interface, description, and categorized capabilities.',
};

export const AFTER_EFFECTS_EXTENSIONS = [
  {
    id: 'kinetix-deck',
    index: '01',
    name: 'Kinetix Deck',
    versionLabel: 'v2.9.0 CEP',
    statusNote:
      'Active development toolkit — select modules may be experimental or in active refinement.',
    shortDescription:
      'Multi-tool workflow panel combining graph editor controls, motion engines, scene tools, and utilities.',
    description:
      'An advanced After Effects creative workflow toolkit combining motion design engines, graph controls, animation systems, scene creation and productivity utilities.',
    cardScreenshot: '/assets/extensions/kinetix-deck.webp',
    cardScreenshotFallback: '/assets/extensions/kinetix-deck.png',
    screenshots: [
      {
        src: '/assets/extensions/kinetix-deck.webp',
        fallback: '/assets/extensions/kinetix-deck.png',
        caption: 'Kinetix Deck — Graph Editor, Anchor, Align, Quick Layers & Text FX Panel',
        alt: 'Actual Kinetix Deck Adobe After Effects Graph Editor interface screenshot',
      },
    ],
    featureCategories: [
      {
        id: 'graph-editor',
        title: 'Graph Editor',
        features: [
          'Speed Graph and Value Graph editing',
          'In, Out and In-Out graph modes',
          'Bezier curve control',
          'Graph presets',
          'Graph copy and paste',
          'Graph application to selected keyframes',
          'Easing and interpolation controls',
        ],
      },
      {
        id: 'motion-physics',
        title: 'Motion Physics Engine',
        features: [
          'Bounce',
          'Shake',
          'Elastic',
          'Overshoot',
          'Spring',
          'Inertia',
          'Follow Through',
        ],
      },
      {
        id: 'text-animation',
        title: 'Advanced Text Animation',
        features: [
          'Character-based animation',
          'Word-based animation',
          'Line-based animation',
          'Kinetic typography',
          'Reusable text animation presets',
        ],
      },
      {
        id: 'subtitle-studio',
        title: 'Subtitle Studio',
        features: [
          'SRT import',
          'Caption generation',
          'Animated subtitles',
          'Caption animation presets',
        ],
      },
      {
        id: 'motion-reveal-lab',
        title: 'Motion & Reveal Lab',
        features: [
          '64 reveal presets',
          'Advanced reveal transitions',
          'Shape and media morphing',
          'Animated backgrounds',
          'Editable SaaS and documentary-style backgrounds',
        ],
      },
      {
        id: 'carousel-engine',
        title: 'Carousel Engine',
        features: [
          '3D rotating carousel',
          'Circular image layouts',
          'Image card arrangements',
          'Camera animation',
        ],
      },
      {
        id: 'null-reactor',
        title: 'Null Reactor',
        features: [
          'Smart null rigs',
          'Controllers',
          'Parenting workflows',
          'Camera controls',
          'Procedural animation',
        ],
      },
      {
        id: 'scene-builder',
        title: 'Scene Builder',
        features: [
          'Camera creation',
          'Light creation',
          'Background setup',
          'Scene composition and animation workflows',
        ],
      },
      {
        id: 'additional-systems',
        title: 'Additional Creative Systems',
        features: [
          'Liquid Glass Engine',
          'Shape Morph',
          'Color Lab',
          'Universal Animator',
          'Audio Reactive tools',
          'Speed Ramp tools',
          'Infographic Studio',
          'Beat Analysis and beat markers',
          'Audio Spectrum Analysis',
          'Advanced graph and spacing/interpolation workflows',
        ],
      },
      {
        id: 'workflow-automation',
        title: 'Workflow and Automation',
        features: [
          'Smart Automation',
          'Project Doctor',
          'Render Manager',
          'Project Manager',
          'Controller and Rigging utilities',
        ],
      },
    ],
  },
  {
    id: 'senseiflow',
    index: '02',
    name: 'SenseiFlow',
    versionLabel: 'v1.0 CEP',
    statusNote: null,
    shortDescription:
      'Compact workflow toolkit uniting layer controls, composition tools, and animation utilities.',
    description:
      'A compact After Effects workflow toolkit designed to bring essential layer controls, composition actions and animation utilities into one interface.',
    cardScreenshot: '/assets/extensions/senseiflow.webp',
    cardScreenshotFallback: '/assets/extensions/senseiflow.png',
    screenshots: [
      {
        src: '/assets/extensions/senseiflow.webp',
        fallback: '/assets/extensions/senseiflow.png',
        caption: 'SenseiFlow v1.0 — Full Workflow Toolkit Interface',
        alt: 'Actual SenseiFlow Adobe After Effects extension interface screenshot',
      },
    ],
    featureCategories: [
      {
        id: 'anchor-alignment',
        title: 'Anchor & Alignment',
        features: [
          'Anchor point positioning',
          'Alignment controls',
          'Composition alignment utilities',
        ],
      },
      {
        id: 'precomp-tools',
        title: 'Precomp Tools',
        features: ['Precompose', 'Separate', 'Unprecompose', 'Duplicate'],
      },
      {
        id: 'animation',
        title: 'Animation',
        features: [
          'Animation controls',
          'Number Counter',
          'Timeline animation actions',
        ],
      },
      {
        id: 'splitters',
        title: 'Splitters',
        features: ['Word splitter', 'Letter splitter'],
      },
      {
        id: 'quick-layers',
        title: 'Quick Layers',
        features: [
          'Solid',
          'Null',
          'Link',
          'Camera + Null',
          'Adjustment Layer',
          'Shape',
          'Text',
          'Camera',
          'Light',
          '3D',
        ],
      },
      {
        id: 'composition',
        title: 'Composition',
        features: [
          'Aspect ratio presets',
          'Frame rate settings',
          'Composition creation controls',
        ],
      },
      {
        id: 'timeline-actions',
        title: 'Timeline Actions',
        features: [
          'Trim and layer timing utilities',
          'Keyframe and timeline navigation actions',
        ],
      },
      {
        id: 'layer-utilities',
        title: 'Layer Utilities',
        features: [
          'Layer management',
          'Copy FX',
          'Paste FX',
          'Layer navigation and utility actions',
        ],
      },
      {
        id: 'easing-bounce',
        title: 'Easing & Bounce',
        features: [
          'Linear',
          'In',
          'Out',
          'In-Out',
          'Quad',
          'Cubic',
          'Back',
          'Elastic',
          'Soft, Normal, Strong, Fast and Heavy bounce presets',
        ],
      },
    ],
  },
  {
    id: 'senseicore-animations',
    index: '03',
    name: 'SenseiCore Animations',
    versionLabel: 'v1.0.0',
    statusNote: null,
    shortDescription:
      'Reusable animation preset library for fast carousel, scene, orbit, and kinetic setups.',
    description:
      'A dedicated animation preset library for quickly applying reusable motion design systems in After Effects.',
    cardScreenshot: '/assets/extensions/senseicore-animations.webp',
    cardScreenshotFallback: '/assets/extensions/senseicore-animations.png',
    screenshots: [
      {
        src: '/assets/extensions/senseicore-animations.webp',
        fallback: '/assets/extensions/senseicore-animations.png',
        caption: 'SenseiCore Animations v1.0.0 — Categorized Preset Browser',
        alt: 'Actual SenseiCore Animations Adobe After Effects extension interface screenshot',
      },
    ],
    featureCategories: [
      {
        id: 'carousel',
        title: 'Carousel',
        count: 96,
        features: [
          '3D carousel',
          'Smooth premium carousel',
          'Cinematic slow movement',
          'Snappy UI',
          'Responsive carousel',
          'Infinite loop',
          'Center focus',
          'Gentle float',
        ],
      },
      {
        id: 'scenes',
        title: 'Scenes',
        count: 34,
        features: [
          '3D curved scenes',
          'Infinite gallery',
          'Floating card arrangements',
          'Focus and expansion',
          'Cinematic positioning',
          'Premium product-style scenes',
        ],
      },
      {
        id: 'line-orbit',
        title: 'Line & Orbit',
        count: 34,
        features: [
          '2D planar circle',
          '2D linear array',
          '2D staggered layouts',
          '2D wave path',
          '2D zigzag steps',
          '2D ellipse ring',
        ],
      },
      {
        id: 'null-reactor',
        title: 'Null Reactor',
        count: 34,
        features: [
          '2D null controller',
          '2D follow null',
          '2D position influence',
          '2D rotation influence',
          '2D scale influence',
          '2D opacity influence',
        ],
      },
      {
        id: 'animation',
        title: 'Animation',
        count: 40,
        features: [
          'Moving spotlight',
          'Light sweep',
          'Spotlight focus',
          'Chroma snap',
          'Elastic pop',
          'Gravity drop',
        ],
      },
      {
        id: 'random-motion',
        title: 'Random Motion',
        count: 25,
        features: [
          'Documentary-style movement',
          'Cinematic shake',
          'Dolly zoom',
          'Slingshot',
          'Boomerang',
          'Orbiting motion',
        ],
      },
    ],
  },
  {
    id: 'senseishape',
    index: '04',
    name: 'SenseiShape',
    versionLabel: 'Shape & Matte',
    statusNote: null,
    shortDescription:
      'Shape creation, styling, animation, and advanced Shape Matte Studio compositing toolkit.',
    description:
      'A creative After Effects extension focused on shape creation, styling, animation and advanced shape-based compositing workflows.',
    cardScreenshot: '/assets/extensions/senseishape.webp',
    cardScreenshotFallback: '/assets/extensions/senseishape.png',
    screenshots: [
      {
        src: '/assets/extensions/senseishape.webp',
        fallback: '/assets/extensions/senseishape.png',
        caption: 'SenseiShape — Shape Matte Studio & Procedural Random Generator',
        alt: 'Actual SenseiShape Adobe After Effects extension interface screenshot',
      },
    ],
    featureCategories: [
      {
        id: 'shape-tools',
        title: 'Shape Tools',
        features: ['Shape creation', 'Shape editing', 'Shape styling'],
      },
      {
        id: 'style',
        title: 'Style',
        features: ['Shape appearance controls', 'Custom shape styling'],
      },
      {
        id: 'animate',
        title: 'Animate',
        features: ['Shape animation controls', 'Animation workflows'],
      },
      {
        id: 'shape-matte-studio',
        title: 'Shape Matte Studio',
        features: [
          'Alpha Matte',
          'Matte Type selection',
          'Fit Mode',
          'Matte Feather',
          'Preserve Original Scale',
          'Apply Shape Matte',
          'Invert Matte',
          'Remove Matte',
          'Replace Matte',
          'Fit to Shape',
          'Fill Shape',
          'Center Media',
        ],
      },
      {
        id: 'procedural-generator',
        title: 'Procedural Random Generator',
        features: [
          'Procedural geometry',
          'Organic Blob',
          'Complexity settings',
          'Randomized shape generation',
          'Lock Seed functionality',
        ],
      },
    ],
  },
];

export function getExtensionById(id) {
  return AFTER_EFFECTS_EXTENSIONS.find((ext) => ext.id === id) || null;
}
