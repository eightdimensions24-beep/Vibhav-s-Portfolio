/**
 * Centralized Curated Portfolio Sequence — Vibhav Patel
 * --------------------------------------------------------------------
 * Strict priority order (no category filters, no random reordering):
 *   1. The Empty House (Featured AI Storytelling Short)
 *   2. Talking Head / Podcast Edit (AI-Generated Raw Footage)
 *   3. AI Influencer Edit
 *   4. Restaurant Reel (Vrindavan Grand)
 *   5. Cooking Reel
 *   6. Car Speed Ramp Edits (Car Reel 1, Car Reel 2, Car Reel 3)
 *   7. LIT & CO
 *   8. Charge Zone
 *
 * Original high-bitrate files remain untouched inside `Videos/`.
 * Web-optimized H.264/AAC MP4 copies live in `public/assets/projects/reels/`
 * and crisp WebP posters live in `public/assets/projects/thumbnails/`.
 */

export const SHOWREEL = {
  eyebrow: 'Featured Showreel · 0:44',
  heading: 'SELECTED WORK — SHOWREEL',
  description: 'A glimpse into my editing style, creative direction and motion work.',
  sourceFile: 'Videos/SHOWREEL.mp4',
  resolution: '1920 × 1080 · 30fps · 16:9',
  duration: '0:44',
  src: '/assets/showreel/showreel.mp4',
  poster: '/assets/showreel/showreel-poster-v2.webp',
  mimeType: 'video/mp4',
};

export const PROJECT_EMPTY_HOUSE = {
  id: 'the-empty-house',
  order: '01',
  title: 'The Empty House',
  category: 'Featured AI Storytelling',
  footageType: 'AI-Generated Footage',
  badge: 'Featured Project',
  aspectRatio: '16:9',
  duration: '1:00',
  resolution: '1920 × 1080 · 24fps',
  sourceFile: 'Videos/The Empty House.mov',
  mediaType: 'video',
  src: '/assets/projects/reels/the-empty-house.mp4',
  poster: '/assets/projects/thumbnails/the-empty-house.webp',
  role: 'AI Storytelling & Video Editor',
  contribution: 'Narrative pacing, clip assembly, visual continuity, and sound balance.',
  tools: ['Adobe Premiere Pro', 'Google Flow', 'ChatGPT'],
  description:
    'A widescreen AI storytelling short film following quiet homecoming moments, memories, and warm golden-hour atmosphere — shaped through pacing, visual continuity, and sound design.',
};

export const PROJECT_TALKING_HEAD = {
  id: 'ai-talking-head-podcast',
  order: '02',
  title: 'Talking Head / Podcast Edit',
  category: 'Talking-Head Editing',
  footageType: 'AI-Generated Raw Footage',
  badge: 'AI-Generated Raw Footage',
  aspectRatio: '9:16',
  duration: '0:27',
  resolution: '1080 × 1920 · 24fps',
  sourceFile: 'Videos/ai podcast.mp4',
  mediaType: 'video',
  src: '/assets/projects/reels/ai-podcast-edit.mp4',
  poster: '/assets/projects/thumbnails/ai-podcast-edit.webp',
  role: 'Video Editor & Motion Graphics',
  contribution: 'Tight pacing cuts, animated captions, and supporting on-screen visual elements.',
  tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'Captions & Visual Elements'],
  description:
    'Podcast-style talking-head edit built on AI-generated raw footage — edited with pacing cuts, captions, and supporting visual elements rather than real recorded footage.',
};

export const PROJECT_AI_INFLUENCER = {
  id: 'ai-influencer-edit',
  order: '03',
  title: 'AI Influencer Edit',
  subtitle: 'Stylized portrait transitions & warm grading',
  category: 'AI Video Production',
  footageType: 'AI-Generated Footage',
  aspectRatio: '9:16',
  duration: '0:26',
  resolution: '2160 × 3840 (4K) · 48fps',
  sourceFile: 'Videos/ai infulancer edit.mp4',
  mediaType: 'video',
  src: '/assets/projects/reels/ai-influencer-edit.mp4',
  poster: '/assets/projects/thumbnails/ai-influencer-edit.webp',
  role: 'Video Editor & AI Production',
  contribution: 'AI visual workflow assembly, framing transitions, and warm color grading.',
  tools: ['Adobe Premiere Pro', 'Google Flow', 'ChatGPT'],
  description:
    'Vertical 4K-sourced AI influencer edit combining mirror-recording framing, golden portrait close-ups, and heritage corridor visuals.',
};

export const PROJECT_RESTAURANT = {
  id: 'restaurant-reel',
  order: '04',
  title: 'Restaurant Reel',
  subtitle: 'Vrindavan Grand — promotional speed-ramp edit',
  category: 'Restaurant & Food Promo',
  footageType: 'Real Footage',
  aspectRatio: '9:16',
  duration: '0:31',
  resolution: '1080 × 1920 · 60fps',
  sourceFile: 'Videos/Resturent.mp4',
  mediaType: 'video',
  src: '/assets/projects/reels/restaurant-reel.mp4',
  poster: '/assets/projects/thumbnails/restaurant-reel.webp',
  role: 'Video Editor',
  contribution: 'Promotional cut selection, speed ramping, beat-aligned pacing, and transitions.',
  tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Speed Ramping'],
  description:
    'Promotional restaurant and catering reel combining speed-ramp pacing, venue ambiance, buffet spreads, and live wok-flame cooking.',
};

export const PROJECT_COOKING = {
  id: 'cooking-reel',
  order: '05',
  title: 'Cooking Reel',
  subtitle: 'Fast-paced kitchen prep & plating cut',
  category: 'Culinary Editing',
  footageType: 'Real Footage',
  aspectRatio: '9:16',
  duration: '0:18',
  resolution: '1080 × 1920 · 60fps',
  sourceFile: 'Videos/Cooking Reel.mp4',
  mediaType: 'video',
  src: '/assets/projects/reels/cooking-reel.mp4',
  poster: '/assets/projects/thumbnails/cooking-reel.webp',
  role: 'Video Editor',
  contribution: 'Fast-paced culinary sequencing, rhythmic cuts, and plating highlight polish.',
  tools: ['Adobe Premiere Pro', 'Adobe After Effects'],
  description:
    'Vertical culinary reel capturing sizzling pan prep, simmering sauce, and final flatbread plating.',
};

export const AUTOMOTIVE_COLLECTION = [
  {
    id: 'car-reel-1',
    order: '06.1',
    title: 'Car Reel 1',
    subtitle: 'Indoor car show & burnout speed ramp',
    category: 'Car Speed Ramp Edit',
    footageType: 'Real Footage',
    aspectRatio: '9:16',
    duration: '0:23',
    resolution: '1212 × 2160 · 30fps',
    sourceFile: 'Videos/car reel 1 webm.webm',
    mediaType: 'video',
    src: '/assets/projects/reels/car-reel-1.webm',
    poster: '/assets/projects/thumbnails/car-reel-1.webp',
    role: 'Video Editor & Motion Graphics',
    contribution: 'Speed-ramp timing, energetic cuts, and wheel-rim transition effects.',
    tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'Speed Ramping'],
    description:
      'High-energy automotive showreel featuring rapid speed ramps and fiery wheel-rim transition effects.',
  },
  {
    id: 'car-reel-2',
    order: '06.2',
    title: 'Car Reel 2',
    subtitle: 'Lakeside golden-hour speed ramp cut',
    category: 'Car Speed Ramp Edit',
    footageType: 'Real Footage',
    aspectRatio: '9:16',
    duration: '0:26',
    resolution: '1080 × 1920 · 30fps',
    sourceFile: 'Videos/car reel 2.mov',
    mediaType: 'video',
    src: '/assets/projects/reels/car-reel-2.mp4',
    poster: '/assets/projects/thumbnails/car-reel-2.webp',
    role: 'Video Editor & Motion Graphics',
    contribution: 'Smooth lakeside speed ramps, exterior angle pacing, and detail reveals.',
    tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'Speed Ramping'],
    description:
      'Outdoor lakeside automotive edit highlighting smooth speed-ramp pacing across exterior angles and glowing headlight details.',
  },
  {
    id: 'car-reel-3',
    order: '06.3',
    title: 'Car Reel 3',
    subtitle: 'Rooftop Audi R8 speed ramp & masking',
    category: 'Car Speed Ramp Edit',
    footageType: 'Real Footage',
    aspectRatio: '9:16',
    duration: '0:30',
    resolution: '1080 × 1920 · 60fps',
    sourceFile: 'Videos/car reel 3.mov',
    mediaType: 'video',
    src: '/assets/projects/reels/car-reel-3.mp4',
    poster: '/assets/projects/thumbnails/car-reel-3.webp',
    role: 'Video Editor & Motion Graphics',
    contribution: '60fps speed-ramp pacing and masked cutout car transitions.',
    tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'Speed Ramping'],
    description:
      'Rooftop Audi R8 edit pairing 60fps speed ramps with masked cutout car transitions.',
  },
];

export const PROJECT_LIT_AND_CO = {
  id: 'lit-and-co',
  order: '07',
  title: 'LIT & CO',
  subtitle: 'AI-assisted restaurant launch promotional reel',
  category: 'AI Commercial Promo',
  footageType: 'AI-Assisted Visuals',
  aspectRatio: '9:16',
  duration: '0:18',
  resolution: '1080 × 1920 · 24fps',
  sourceFile: 'Videos/litncooo.mp4',
  mediaType: 'video',
  src: '/assets/projects/reels/lit-and-co.mp4',
  poster: '/assets/projects/thumbnails/lit-and-co.webp',
  role: 'AI Production & Video Editing',
  contribution: 'AI-assisted café launch assembly, pacing, and web audio loudness normalization.',
  tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'AI-Assisted Visuals'],
  description:
    'Illustrated-style AI-assisted café launch promo blending warm barista moments, sunlit interiors, and coffee swirl visuals (audio loudness normalized for web playback).',
};

export const PROJECT_CHARGE_ZONE = {
  id: 'charge-zone',
  order: '08',
  title: 'Charge Zone',
  subtitle: 'AI-animated painted wall creative project',
  category: 'AI Visual Experiment',
  footageType: 'Real + AI-Animated Mural',
  aspectRatio: '16:9',
  duration: '0:35',
  resolution: '1920 × 1080 · 24fps',
  sourceFile: 'Videos/charge zone.mov',
  mediaType: 'video',
  src: '/assets/charge-zone/charge-zone.mp4',
  poster: '/assets/charge-zone/charge-zone.webp',
  role: 'AI Video Production & Compositing',
  contribution: 'AI mural animation blended with real site footage and loudness normalization.',
  tools: ['Adobe After Effects', 'AI-Assisted Animation', 'Sound Normalization'],
  description:
    'Creative project where AI was used to bring a giant painted wall mural to life — transitioning from real scaffolding and brushwork into vibrant animated storytelling.',
};

export const PROJECT_MATAJI = {
  id: 'mataji-ai-storytelling',
  order: '09',
  title: 'Mataji',
  subtitle: 'AI-generated illustrated storytelling video',
  category: 'AI-Assisted Storytelling',
  footageType: 'AI-Generated Footage',
  badge: 'AI-Generated Footage',
  aspectRatio: '9:16',
  duration: '0:40',
  resolution: '1080 × 1920 · 24fps',
  sourceFile: 'Videos/Aggresive.mp4',
  mediaType: 'video',
  src: '/assets/projects/reels/mataji-reel.mp4',
  poster: '/assets/projects/thumbnails/mataji-reel.webp',
  role: 'AI Storytelling & Video Editing',
  contribution: 'Illustrated AI visual storytelling assembly and timeline pacing.',
  tools: ['AI-Assisted Visuals', 'DaVinci Resolve Studio'],
  description:
    'An illustrated AI-generated storytelling video following a devotional visual narrative — crafted with folk-art frames, crimson-and-gold lighting, and rhythmic pacing.',
};

/**
 * Selected Website Development Projects
 * Screenshots captured directly from the live deployed websites.
 * Descriptions reflect only verified text visible on each live site.
 */
export const WEBSITE_PROJECTS = [
  {
    id: 'amrut-icepops',
    order: '01',
    title: 'Amrut Ice-Pops',
    category: 'AI-Assisted Website Development',
    liveUrl: 'https://amrut-icepops.vercel.app/',
    domainLabel: 'amrut-icepops.vercel.app',
    screenshot: '/assets/websites/amrut-icepops.webp',
    alt: 'Live screenshot of the Amrut Ice-Pops website homepage',
    tagline: 'Bachpan Wali Chuski Ka Swaad.',
    description:
      'Developed using AI-assisted workflows and creative development tools — a concept showcase website featuring an illustrated sky-blue hero, bilingual copy, flavour exploration, mixed-pack details, FAQ, and direct WhatsApp ordering.',
    theme: 'fresh',
  },
  {
    id: 'starlit-solitaire',
    order: '02',
    title: 'Starlit Solitaire',
    category: 'AI-Assisted Website Development',
    status: 'IN DEVELOPMENT',
    statusNote: 'Work in Progress',
    liveUrl: 'https://starlitsolitairee.vercel.app/',
    domainLabel: 'starlitsolitairee.vercel.app',
    screenshot: '/assets/websites/starlit-solitaire.webp',
    alt: 'Live screenshot of the Starlit Solitaire 3D virtual jewellery boutique',
    tagline: '3D Virtual Jewellery Boutique',
    description:
      'An ongoing website development project for Starlit Solitaire. Currently working on building and refining the website experience.',
    theme: 'luxury',
  },
];
