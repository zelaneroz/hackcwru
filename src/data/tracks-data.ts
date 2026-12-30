export interface HackTrack {
  id: string
  /** 'track' cards show a landmark illustration; 'prize' cards show the sponsor's logo. */
  kind: 'track' | 'prize'
  title: string
  /** Small line under the card title: the landmark name, or the sponsor and award for prizes. */
  landmarkName: string
  image: { src: string; alt: string }
  /** The first entry is the description paragraph; the rest render as a bullet list. */
  bullets: string[]
  prizes: { award: string; details?: string }[]
  /** Optional link shown at the end of the details panel. */
  link?: { label: string; url: string }
}

export const hackTracks: HackTrack[] = [
  {
    id: 'software',
    kind: 'track',
    title: 'Software',
    landmarkName: 'Rock & Roll Hall of Fame',
    image: { src: '/landmarks/rock-and-roll-hall-of-fame.svg', alt: 'Vector illustration of the Rock & Roll Hall of Fame glass pyramid' },
    bullets: [
      'Develop intelligent agents, neural networks, or LLM-based solutions to solve modern problems.',
    ],
    prizes: [
      { award: 'General software prize pool' },
      { award: 'EOX Vantage TaruviBase Prize ($3,000)', details: 'For projects built with TaruviBase.' },
    ],
  },
  {
    id: 'hardware',
    kind: 'track',
    title: 'Hardware',
    landmarkName: 'West Side Market',
    image: { src: '/landmarks/west-side-market.svg', alt: 'Vector illustration of West Side Market and its clock tower' },
    bullets: [
      'Build tools that make everyday life more accessible, inclusive, and independent.',
    ],
    prizes: [
      { award: 'General engineering prize pool' },
      { award: 'Anycubic Prize', details: '2 Anycubic 3D printers up for grabs.' },
    ],
  },
  {
    id: 'taruvibase',
    kind: 'prize',
    title: 'TaruviBase Prize',
    landmarkName: 'EOX Vantage · $3,000 · Software',
    image: { src: '/sponsors/eox-vantage.svg', alt: 'EOX Vantage logo' },
    bullets: [
      'A $3,000 prize from EOX Vantage. Eligibility: use TaruviBase technology in your software project.',
      'Heads up: the TaruviBase Prize is a standalone award, so its winning team won’t also collect other prizes.',
      'Using TaruviBase does not disqualify you from the general software prize pool.',
    ],
    prizes: [],
    // When EOX Vantage sends their guide, link it here or add it as another bullet.
    link: { label: 'Explore TaruviBase', url: 'https://www.taruvibase.com/' },
  },
  {
    id: 'anycubic-maker',
    kind: 'prize',
    title: 'Anycubic Prize',
    landmarkName: 'Anycubic · 2 × 3D printers · Hardware',
    image: { src: '/sponsors/anycubic.png', alt: 'Anycubic logo' },
    bullets: [
      'Dream it, print it, and take it home: Anycubic is awarding two of its 3D printers to the hardware projects that push additive manufacturing in the most creative directions.',
      'Open to Hardware track projects.',
    ],
    prizes: [],
    link: { label: 'Explore Anycubic', url: 'https://us.anycubic3d.com/' },
  },
]
