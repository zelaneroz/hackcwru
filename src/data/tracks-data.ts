export interface HackTrack {
  id: string
  filename: string
  title: string
  image: { src: string; alt: string }
  audio: { src: string; duration: number }
  bullets: string[]
  prizes: { award: string; details: string }[]
}

// Preview content. Replace with confirmed event tracks and prizes before launch.
export const hackTracks: HackTrack[] = [
  {
    id: 'software',
    filename: 'software.txt',
    title: 'Software',
    image: { src: '/track-art/coffee.svg', alt: 'Pixel art of a steaming coffee mug' },
    audio: { src: '/tracks/track1.m4a', duration: 31.704 },
    bullets: [
      'Develop intelligent agents, neural networks, or LLM-based solutions to solve modern problems.',
    ],
    prizes: [],
  },
  {
    id: 'hardware',
    filename: 'hardware.txt',
    title: 'Hardware',
    image: { src: '/track-art/flower.svg', alt: 'Pixel art of a flower' },
    audio: { src: '/tracks/track2.m4a', duration: 31.227 },
    bullets: [
      'Build tools that make everyday life more accessible, inclusive, and independent.',
    ],
    prizes: [],
  },
  {
    id: 'socialimpact',
    filename: 'socialimpact.txt',
    title: 'Suprise Track',
    image: { src: '/track-art/planet.svg', alt: 'Pixel art of a ringed planet' },
    audio: { src: '/tracks/track3.m4a', duration: 39.142 },
    bullets: [
      'To be revealed during the opening ceremony!',
    ],
    prizes: [],
  },
  {
    id: 'special',
    filename: 'special.txt',
    title: 'Challenges',
    image: { src: '/track-art/challenges.svg', alt: 'Pixel art of a trophy' },
    audio: { src: '/tracks/track3.m4a', duration: 39.142 },
    bullets: [
      'Projects from either the software or hardware track may be considered for the following special prizes & challenges:',
      '✦ Cybersecurity Challenge',
      '✦ K-12 Challenge',
      '✦ Medical Device Challenge',
      '✦ Entertainment Challenge',
      '✦ Fan Favorite',
      '✦ Best CWRU Spirit',
    ],
    prizes: [],
  },
]
