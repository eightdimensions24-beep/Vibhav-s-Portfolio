# Project Assets Folder Guide

Drop your media files into the appropriate subfolder below, then add a matching entry in `src/data/projects.js`.

## Recommended Folder Structure

```text
public/assets/projects/
├── videos/       # .mp4 / .webm files (keep under ~15-25 MB for fast web playback)
├── thumbnails/   # .webp / .jpg poster images for videos and project cards
├── graphics/     # Graphic design work, posters, social media creatives
└── reels/        # Vertical 9:16 or 4:5 reels and cover frames
```

## Example Entry in `src/data/projects.js`

```js
{
  id: 'my-commercial-edit',
  title: 'Brand Launch Film',
  subtitle: 'Commercial Editing',
  category: 'Commercial Editing',
  aspectRatio: '16:9',       // '16:9' | '4:5' | '9:16'
  mediaType: 'video',        // 'video' | 'image' | 'placeholder'
  src: '/assets/projects/videos/brand-launch.mp4',
  poster: '/assets/projects/thumbnails/brand-launch.webp',
  year: '2026',
  role: 'Video Editor & Motion Designer',
  tools: ['Premiere Pro', 'After Effects'],
  description: 'Short factual description of what you edited or built.',
  externalUrl: '',           // Optional Instagram/YouTube link
}
```

> Original source files placed in the top-level `assets/` folder are always preserved untouched.
