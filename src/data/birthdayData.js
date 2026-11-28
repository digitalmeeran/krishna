import memory1 from '../assets/photos/memory-1.jpg';
import memory2 from '../assets/photos/memory-2.jpg';
import memory3 from '../assets/photos/memory-3.jpg';
import memory4 from '../assets/photos/memory-4.jpg';
import memory5 from '../assets/photos/memory-5.jpg';
import memory6 from '../assets/photos/memory-6.jpg';
import memory7 from '../assets/photos/memory-7.jpg';
import memory8 from '../assets/photos/memory-8.jpg';
import memory9 from '../assets/photos/memory-9.jpg';
import memory10 from '../assets/photos/memory-10.jpg';

import video1 from '../assets/videos/video-1.mp4';
import video2 from '../assets/videos/video-2.mp4';
import video3 from '../assets/videos/video-3.mp4';
import video4 from '../assets/videos/video-4.mp4';

export const SECRET_PASSWORD = 'krishna2007';

export const MUSIC_TRACK = {
  title: 'Tere Liye',
  subtitle: 'Birthday Soundtrack',
  src: './audio/tere-liye.mp3',
};

/**
 * 10 permanent photo memories arranged for a gapless 4x5 collage on desktop
 * and a clean 2-column collage on mobile.
 */
export const GALLERY_MEMORIES = [
  {
    id: 'memory-2',
    type: 'image',
    src: memory2,
    caption: 'Always Special',
    layout: 'span-featured',
    objectPosition: '50% 20%',
    alt: 'Krishna smiling warmly in a black and colourful embroidered traditional chaniya choli',
  },
  {
    id: 'memory-1',
    type: 'image',
    src: memory1,
    caption: 'Grace & Glow',
    layout: 'span-tall',
    objectPosition: '50% 15%',
    alt: 'Krishna in a rose-pink embroidered jacket dress smiling softly',
  },
  {
    id: 'memory-3',
    type: 'image',
    src: memory3,
    caption: 'Joyful Twirl',
    layout: 'span-tall',
    objectPosition: '50% 14%',
    alt: 'Krishna twirling joyfully in a black and white colourful Navratri outfit',
  },
  {
    id: 'memory-6',
    type: 'image',
    src: memory6,
    caption: 'Starry Evening',
    layout: 'span-tall',
    objectPosition: '50% 20%',
    alt: 'Krishna in a navy blue and white embroidered lehenga under warm fairy lights',
  },
  {
    id: 'memory-9',
    type: 'image',
    src: memory9,
    caption: 'Beautiful Memories',
    layout: 'span-featured',
    objectPosition: '50% 28%',
    alt: 'Krishna smiling in a sky-blue and orange traditional lehenga',
  },
  {
    id: 'memory-8',
    type: 'image',
    src: memory8,
    caption: 'Pure Happiness',
    layout: 'span-tall',
    objectPosition: '50% 0%',
    alt: 'Krishna waving happily with a bright smile in traditional attire',
  },
  {
    id: 'memory-4',
    type: 'image',
    src: memory4,
    caption: 'Festive Lights',
    layout: 'span-square',
    objectPosition: '50% 30%',
    alt: 'Krishna outdoors beneath evening string lights in sky-blue and orange ethnic wear',
  },
  {
    id: 'memory-5',
    type: 'image',
    src: memory5,
    caption: 'Unforgettable Moments',
    layout: 'span-square',
    objectPosition: '50% 38%',
    alt: 'Krishna standing beneath festive decorations in a pastel blue embroidered outfit',
  },
  {
    id: 'memory-7',
    type: 'image',
    src: memory7,
    caption: 'Golden Smile',
    layout: 'span-square',
    objectPosition: '50% 18%',
    alt: 'Krishna smiling under night fairy lights in a blue and orange lehenga',
  },
  {
    id: 'memory-10',
    type: 'image',
    src: memory10,
    caption: 'Sweetest Vibe',
    layout: 'span-square',
    objectPosition: '50% 20%',
    alt: 'Close-up portrait of Krishna smiling warmly over her shoulder',
  },
];

/**
 * 4 video memories displayed cleanly in a 4-column row on desktop (2x2 on mobile).
 */
export const GALLERY_VIDEOS = [
  {
    id: 'video-1',
    type: 'video',
    src: video1,
    caption: 'Sweetest Clip',
    layout: 'span-square',
    objectPosition: '50% 25%',
    rotateDeg: 0,
    alt: 'Short video of Krishna smiling with pink hearts',
  },
  {
    id: 'video-2',
    type: 'video',
    src: video2,
    caption: 'Happy Vibes',
    layout: 'span-square',
    objectPosition: '50% 35%',
    rotateDeg: 90,
    alt: 'Short video of Krishna smiling during a drive',
  },
  {
    id: 'video-3',
    type: 'video',
    src: video3,
    caption: 'Peace & Smiles',
    layout: 'span-square',
    objectPosition: '50% 35%',
    rotateDeg: 90,
    alt: 'Short video of Krishna flashing a cheerful peace sign',
  },
  {
    id: 'video-4',
    type: 'video',
    src: video4,
    caption: 'Sunny Moments',
    layout: 'span-square',
    objectPosition: '50% 30%',
    rotateDeg: -90,
    alt: 'Short sunlit video of Krishna smiling outdoors',
  },
];

export const ALL_MEMORIES = [...GALLERY_MEMORIES, ...GALLERY_VIDEOS];

export const BIRTHDAY_LETTER = `Dear Krishna,

Happy Birthday to my favourite person to laugh with! 🌸

I wanted to make something just for you today—something a tiny bit extra, just like our inside jokes and all the random conversations we somehow turn into two-hour stories.

Thank you for being the kind of best friend who shows up, listens without judging, and makes even ordinary days feel lighter just by being around. Whether we are dressing up, taking way too many photos, or doing absolutely nothing, those moments always end up being my favourite memories.

I hope this new year of your life brings you soft mornings, big wins, endless peace, good food, and reasons to smile like you do in every single photo here. (And yes, I still reserve the right to annoy you whenever I want—that's part of the best-friend contract.)

Stay bright, stay kind, and never lose that warmth you carry everywhere.

With lots of love and good wishes,
Your Best Friend 💗`;
