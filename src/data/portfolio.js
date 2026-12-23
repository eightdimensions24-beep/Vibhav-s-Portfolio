export const PROFILE = {
  name: 'Vibhav Patel',
  monogram: 'VP',
  location: 'Vadodara, Gujarat, India',
  coordinates: '22.3072° N, 73.1812° E',
  timezone: 'Asia/Kolkata',
  heroEyebrow: 'VIBHAV PATEL',
  heroHeadlineLine1: 'VIDEO EDITOR',
  heroHeadlineLine2Start: '& CREATIVE ',
  heroHeadlineLine2Accent: 'visual',
  heroHeadlineLine2End: ' STORYTELLER.',
  roleLine:
    'VIDEO EDITOR · AI-ASSISTED CREATIVE PRODUCTION · AI VIDEO PRODUCTION · MOTION GRAPHICS · AFTER EFFECTS EXTENSION DEVELOPMENT · AI-ASSISTED WEBSITE DEVELOPMENT',
  supportingText:
    'Video editor crafting engaging commercial reels, storytelling cuts, and social media content — supported by AI production workflows and custom After Effects tools.',
  resume: {
    available: true,
    href: '/assets/resume/Vibhav_Patel_Resume.pdf',
    fileName: 'Vibhav_Patel_Resume.pdf',
    buttonLabel: 'Download Resume',
    showLabel: 'Show Resume',
  },
  portrait: {
    webp: '/assets/portrait/vibhav-portrait.webp',
    jpg: '/assets/portrait/vibhav-portrait.jpg',
    alt: 'Portrait photograph of Vibhav Patel, Video Editor based in Vadodara, Gujarat',
  },
  social: {
    instagram: 'https://www.instagram.com/senseitubeai24/',
    youtube: 'https://www.youtube.com/channel/UCRKBXr6yFA8D1mRJG_Uc1UA',
    github: 'https://github.com/eightdimensions24-beep',
    barodaChronicles: 'https://www.instagram.com/the.baroda.chronicles/',
    barodaChroniclesYoutube:
      'https://www.youtube.com/channel/UCA_hcCn3Scs2SBAF6GgPJog',
    lmpCoworking: 'https://www.instagram.com/lmpco.working.lounge?lqvp=eGVwaGo5ZDM4Zmkz',
    linkedin: 'https://www.linkedin.com/in/vibhav-patel-18071a273/',
    whatsapp: 'https://wa.me/919016148881',
  },
  contact: {
    phoneDisplay: '+91 9016148881',
    phoneHref: 'tel:+919016148881',
    email: 'vibhavvibhav2407@gmail.com',
    emailHref: 'mailto:vibhavvibhav2407@gmail.com',
    whatsappDisplay: '+91 9016148881',
    whatsappHref: 'https://wa.me/919016148881',
    linkedinDisplay: 'linkedin.com/in/vibhav-patel-18071a273',
    linkedinHref: 'https://www.linkedin.com/in/vibhav-patel-18071a273/',
  },
};

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@senseitubeai24',
    href: PROFILE.social.instagram,
    description: 'Reels, edits & visual storytelling work',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'SenseiTube Channel',
    href: PROFILE.social.youtube,
    description: 'Edited videos & creative showcases',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'eightdimensions24-beep',
    href: PROFILE.social.github,
    description: 'After Effects extensions & workflow tools',
  },
  {
    id: 'baroda',
    label: 'Baroda Chronicles',
    handle: '@the.baroda.chronicles',
    href: PROFILE.social.barodaChronicles,
    youtubeHref: PROFILE.social.barodaChroniclesYoutube,
    description: '6 months of video editing & social content',
  },
  {
    id: 'lmp',
    label: 'LMP Co-working Lounge',
    handle: '@lmpco.working.lounge',
    href: PROFILE.social.lmpCoworking,
    description: 'Video editing & creative content',
  },
];

export const COMPANIES_WORKED_WITH = [
  {
    id: 'company-baroda-chronicles',
    name: 'Baroda Chronicles',
    area: 'Video Editing & Creative Social Media Content',
    note: '6 months contributing video editing and social media content',
    handle: '@the.baroda.chronicles',
    href: PROFILE.social.barodaChronicles,
    youtubeHref: PROFILE.social.barodaChroniclesYoutube,
  },
  {
    id: 'company-lmp-coworking',
    name: 'LMP Co-working Lounge',
    area: 'Organization Instagram Page',
    note: 'Worked on content for this organization',
    handle: '@lmpco.working.lounge',
    href: PROFILE.social.lmpCoworking,
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    value: '01 / Primary',
    label: 'Video Editing',
    note: 'Speed ramps, food promos, reels & storytelling',
  },
  {
    value: '06 Mo',
    label: 'Baroda Chronicles',
    note: 'Video editing & social media content',
  },
  {
    value: 'Grade A+',
    label: 'ZICA Premiere Pro',
    note: 'Modular program · Vadodara',
  },
  {
    value: '11 Videos',
    label: 'Curated Library',
    note: 'AI storytelling, mural animation, cars & promos',
  },
];

/**
 * Recruiter-facing capability hierarchy:
 * 1. Video Editor — Primary identity
 * 2. AI-Assisted Creative Production
 * 3. AI Video Production
 * 4. Motion Graphics
 * 5. After Effects Extension Development
 * 6. AI-Assisted Website Development
 */
export const PRIORITY_DISCIPLINES = [
  {
    rank: '01',
    title: 'Video Editor',
    level: 'Primary Identity',
    description:
      'Story-driven pacing, restaurant & food promo reels, talking-head/podcast cuts, automotive speed ramps, commercial social edits, and wedding video editing.',
  },
  {
    rank: '02',
    title: 'AI-Assisted Creative Production',
    level: 'Supporting Capability',
    description:
      'Integrating AI-powered tools into concept development, visual generation, and modern creative workflows alongside traditional editing.',
  },
  {
    rank: '03',
    title: 'AI Video Production',
    level: 'Supporting Capability',
    description:
      'Shaping AI-generated footage and illustrated narratives through editing, pacing, captions, and sound design — clearly labeled separately from real footage.',
  },
  {
    rank: '04',
    title: 'Motion Graphics',
    level: 'Intermediate+',
    description:
      'Clean titles, masking transitions, kinetic elements, and visual polish that serve the cut rather than overwhelm it.',
  },
  {
    rank: '05',
    title: 'After Effects Extension Development',
    level: 'Technical Capability',
    description:
      'Building custom Adobe CEP extensions, ExtendScript/JSX scripts, and workflow tools that speed up repetitive timeline tasks.',
  },
  {
    rank: '06',
    title: 'AI-Assisted Website Development',
    level: 'Additional Capability',
    description:
      'Using AI-assisted workflows to turn creative ideas into responsive live websites — including Amrut Ice-Pops and Starlit Solitaire.',
  },
];

export const MOTION_GRAPHICS_INFO = {
  eyebrow: '04 / Motion Graphics',
  title: 'MOTION THAT SUPPORTS',
  titleAccent: 'the cut.',
  level: 'Intermediate+ (Above Basic / Intermediate)',
  summary:
    'I approach motion graphics as an editor first — using clean typography, visual masking, speed-synced transitions, and compositing to enhance story pacing rather than overwhelm it.',
  highlights: [
    {
      label: 'Masking & Visual Transitions',
      detail:
        'Object cutouts, match cuts, and motion-synced transitions like the floating rooftop car reveal in Car Reel 3.',
    },
    {
      label: 'Captions & On-Screen Elements',
      detail:
        'Clean readable subtitle styling and supporting callouts built for talking-head and social media retention.',
    },
    {
      label: 'Rhythm & Graph-Editor Easing',
      detail:
        'Smooth acceleration curves paired with speed ramps so visual accents land naturally on the beat.',
    },
  ],
  tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'Masking & Keyframing', 'Typography Overlays'],
};

export const TECHNICAL_CAPABILITIES = {
  aeExtensions: {
    index: '01',
    title: 'After Effects Extension Development',
    badge: 'Technical Capability',
    summary:
      'Beyond editing timelines, I build custom Adobe After Effects extensions and scripts that simplify creative workflows and automate repetitive production steps.',
    points: [
      'Custom After Effects extensions tailored for editing & motion workflows',
      'CEP extension development with HTML / CSS / JavaScript panel interfaces',
      'ExtendScript (JSX) scripting for layer, comp, and timeline automation',
      'Creative workflow tools and repeatable production utilities',
    ],
    pipeline: ['Panel UI', 'CSInterface', 'ExtendScript JSX', 'After Effects'],
  },
};

export const VERIFIED_SOFTWARE_LIST = [
  'Adobe Premiere Pro',
  'Adobe After Effects',
  'Google Flow',
  'ChatGPT',
  'ExtendScript / JSX',
  'Adobe CEP',
  'HTML / CSS / JavaScript',
  'React',
];

export const PERSONAL_STRENGTH = {
  eyebrow: 'Personal Strength',
  title: 'Quick Learner',
  titleAccent: '& Adaptive Creative.',
  description:
    'I am a quick learner, especially when it comes to subjects, tools and technologies related to my interests and passion. I enjoy exploring new creative techniques, understanding different workflows and adapting quickly to new challenges.',
  highlights: [
    'Quick learning of new creative tools',
    'Adapting to different editing styles',
    'Exploring new technologies and AI workflows',
    'Learning through experimentation and practical projects',
    'Adapting to new creative requirements',
  ],
};

export const LANGUAGES = [
  {
    name: 'Gujarati',
    level: 'Strong proficiency',
    variant: 'strong',
    note: null,
  },
  {
    name: 'Hindi',
    level: 'Strong proficiency',
    variant: 'strong',
    note: null,
  },
  {
    name: 'English',
    level: 'Good comprehension; developing spoken communication confidence',
    variant: 'developing',
    note: 'I can understand English content, instructions and technical information, but I am less confident when answering or speaking in English.',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'technglobal',
    index: '01',
    organization: 'TechnGlobal Private Limited',
    role: 'Graphic Designing Intern',
    period: '5 January 2026 – 1 March 2026',
    duration: 'Internship',
    summary:
      'Completed an intensive graphic designing internship focused on visual communication, layout precision, digital creatives, and production workflows.',
    tags: ['Graphic Design', 'Visual Layouts', 'Digital Creatives'],
    link: null,
    linkLabel: null,
  },
  {
    id: 'baroda-chronicles',
    index: '02',
    organization: 'Baroda Chronicles',
    role: 'Video Editing & Social Media Content',
    period: 'Approx. 6 Months',
    duration: 'Company Experience',
    summary:
      'Contributed video editing and creative social media content for Baroda Chronicles over approximately six months, focusing on visual pacing and short-form storytelling.',
    tags: ['Video Editing', 'Social Media Content', 'Short-Form Pacing'],
    link: PROFILE.social.barodaChronicles,
    linkLabel: 'Instagram',
    youtubeLink: PROFILE.social.barodaChroniclesYoutube,
    youtubeLinkLabel: 'YouTube',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech — Information Technology',
    institution: 'Parul University',
    meta: 'Parul Institute of Engineering & Technology · First Class',
    year: '2026',
  },
  {
    id: 'diploma',
    degree: 'Diploma — Computer Engineering',
    institution: 'Parul University',
    meta: 'Parul Polytechnic Institute · First Class with Distinction',
    year: '2023',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'zica-premiere',
    index: '01',
    issuer: 'ZICA — Zee Institute of Creative Art',
    title: 'Adobe Premiere Pro Modular Program',
    grade: 'Grade A+',
    period: '30 April 2025 – 30 May 2025',
    location: 'ZICA — Vadodara',
    certificateId: 'ZICA/VDR/463082/PRE/300525/0155',
    description:
      'One-month modular program in Adobe Premiere Pro completed with Grade A+ distinction.',
    image: '/assets/certificates/zica-premiere-pro.webp',
    imageFallback: '/assets/certificates/zica-premiere-pro.jpg',
    pdfUrl: null,
  },
  {
    id: 'technglobal-gd',
    index: '02',
    issuer: 'TechnGlobal Private Limited',
    title: 'Graphic Designing Internship Certificate',
    grade: 'Completed',
    period: '5 January 2026 – 1 March 2026',
    location: 'Student ID: TG01GD0047',
    certificateId: 'TG_K0T5B2X',
    description:
      'Official completion certificate for the intensive Graphic Designing internship at TechnGlobal.',
    image: '/assets/certificates/technglobal-graphic-design.webp',
    imageFallback: '/assets/certificates/technglobal-graphic-design.jpg',
    pdfUrl: '/assets/certificates/technglobal-graphic-design.pdf',
  },
];
