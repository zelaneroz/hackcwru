export interface HackTrack {
  id: string
  title: string
  landmarkName: string
  image: { src: string; alt: string }
  bullets: string[]
  prizes: { award: string; details: string }[]
}

// Preview content. Replace with confirmed event tracks and prizes before launch.
export const hackTracks: HackTrack[] = [
  {
    id: 'software',
    title: 'Software',
    landmarkName: 'Rock & Roll Hall of Fame',
    image: { src: '/landmarks/rock-and-roll-hall-of-fame.svg', alt: 'Vector illustration of the Rock & Roll Hall of Fame glass pyramid' },
    bullets: [
      'Develop intelligent agents, neural networks, or LLM-based solutions to solve modern problems.',
    ],
    prizes: [],
  },
  {
    id: 'hardware',
    title: 'Hardware',
    landmarkName: 'West Side Market',
    image: { src: '/landmarks/west-side-market.svg', alt: 'Vector illustration of West Side Market and its clock tower' },
    bullets: [
      'Build tools that make everyday life more accessible, inclusive, and independent.',
    ],
    prizes: [],
  },
  // {
  //   id: 'socialimpact',
  //   title: 'Suprise Track',
  //   image: { src: '/track-art/planet.svg', alt: 'Pixel art of a ringed planet' },
  //   bullets: [
  //     'To be revealed during the opening ceremony!',
  //   ],
  //   prizes: [],
  // },
  {
    id: 'special',
    title: 'Challenges',
    landmarkName: 'Cleveland Museum of Art',
    image: { src: '/landmarks/cleveland-museum-of-art.svg', alt: 'Vector illustration of the Cleveland Museum of Art columned facade' },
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
