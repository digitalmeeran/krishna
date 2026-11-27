import krishna1 from '../assets/photos/krishna-1.jpg';
import krishna2 from '../assets/photos/krishna-2.jpg';
import krishna3 from '../assets/photos/krishna-3.jpg';
import krishna4 from '../assets/photos/krishna-4.jpg';
import krishna5 from '../assets/photos/krishna-5.jpg';
import krishna6 from '../assets/photos/krishna-6.jpg';
import krishna7 from '../assets/photos/krishna-7.jpg';

export const SECRET_PASSWORD = 'KRISHNA27';

export const MUSIC_TRACK = {
  title: 'Tere Liye',
  subtitle: 'Birthday Soundtrack',
  // Place your audio file at public/audio/tere-liye.mp3
  src: './audio/tere-liye.mp3',
};

/**
 * 7 pre-loaded photos of Krishna + 5 ready empty slots (12 total slots, within 10-20).
 * Visitors can also add extra photos directly in the gallery UI.
 */
export const INITIAL_MEMORIES = [
  {
    id: 'krishna-4',
    src: krishna4,
    caption: 'Always Special',
    layout: 'span-featured',
    objectPosition: '50% 20%',
    alt: 'Krishna smiling gently while resting her chin on her hand in a white and blue floral outfit',
  },
  {
    id: 'krishna-3',
    src: krishna3,
    caption: 'Beautiful Memories',
    layout: 'span-tall',
    objectPosition: '50% 18%',
    alt: 'Krishna standing in front of fairy lights wearing a pastel yellow jacket with a bright smile',
  },
  {
    id: 'krishna-2',
    src: krishna2,
    caption: 'Golden Hour Glow',
    layout: 'span-square',
    objectPosition: '50% 42%',
    alt: 'Warm golden close-up portrait of Krishna resting her head on her arms',
  },
  {
    id: 'krishna-6',
    src: krishna6,
    caption: 'Pure Sunshine',
    layout: 'span-square',
    objectPosition: '50% 25%',
    alt: 'Sunlit outdoor portrait of Krishna smiling beside garden leaves',
  },
  {
    id: 'krishna-7',
    src: krishna7,
    caption: 'Unforgettable Moments',
    layout: 'span-tall',
    objectPosition: '50% 72%',
    alt: 'Krishna in a brown maxi dress standing in front of a lush green hedge wall',
  },
  {
    id: 'krishna-5',
    src: krishna5,
    caption: 'Festive Grace',
    layout: 'span-tall',
    objectPosition: '50% 16%',
    alt: 'Krishna dressed in a colourful traditional embroidered vest and white skirt',
  },
  {
    id: 'krishna-1',
    src: krishna1,
    caption: 'Sweetest Smile',
    layout: 'span-square',
    objectPosition: '50% 24%',
    alt: 'Classic black and white portrait of Krishna smiling softly',
  },
];

export const EMPTY_SLOT_COUNT = 5;
export const MAX_TOTAL_SLOTS = 20;

export const BIRTHDAY_LETTER = `Dear Krishna,

Happy Birthday to my favourite person to laugh with! 🌸

I wanted to make something just for you today—something a tiny bit extra, just like our inside jokes and all the random conversations we somehow turn into two-hour stories.

Thank you for being the kind of best friend who shows up, listens without judging, and makes even ordinary days feel lighter just by being around. Whether we are dressing up, taking way too many photos, or doing absolutely nothing, those moments always end up being my favourite memories.

I hope this new year of your life brings you soft mornings, big wins, endless peace, good food, and reasons to smile like you do in every single photo here. (And yes, I still reserve the right to annoy you whenever I want—that's part of the best-friend contract.)

Stay bright, stay kind, and never lose that warmth you carry everywhere.

With lots of love and good wishes,
Your Best Friend 💗`;
