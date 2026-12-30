export type SponsorTier = 1 | 2 | 3

export interface Sponsor {
  id: string
  name: string
  image: string
  /** 1 = headline sponsors, 2 = partners, 3 = supporters. Controls grouping, card size, and frame color. */
  tier: SponsorTier
  /** Company website; the whole card links here. Without one the card is not clickable. */
  url?: string
  /** One short paragraph. */
  description: string
  /** A small ribbon such as "3rd year sponsor". */
  badge?: string
}

export const sponsorTiers: { tier: SponsorTier; label: string }[] = [
  { tier: 1, label: 'Headline sponsors' },
  { tier: 2, label: 'Partners' },
  { tier: 3, label: 'Supporters' },
]

// Sponsors appear in this order within their tier.
// Put logos in public/sponsors and use their /sponsors/... URL.
// Prize and challenge details belong on the tracks/challenges page, not here.
export const sponsors: Sponsor[] = [
  {
    id: 'eox-vantage',
    name: 'EOX Vantage',
    image: '/sponsors/eox-vantage.svg',
    tier: 1,
    url: 'https://eoxvantage.com/',
    description:
      'EOX Vantage is a Cleveland software company that has built SaaS platforms and business solutions since 2004, including TaruviBase, a managed backend platform that lets developers skip the backend boilerplate.',
  },
  {
    id: 'anycubic',
    name: 'Anycubic',
    image: '/sponsors/anycubic.png',
    tier: 1,
    url: 'https://us.anycubic3d.com/',
    description:
      'The Official & Exclusive 3D Printing Partner of HackCWRU. Anycubic is bringing 2 Kobra X printers, a Kobra S1 Max, a Photon P1 resin printer (subject to availability), and printing materials so you can print your builds on-site.',
  },
  {
    id: 'pathmaster',
    name: 'Path Master',
    image: '/sponsors/pathmaster.png',
    tier: 1,
    url: 'https://www.pathmasterinc.com/',
    description:
      'Based in Twinsburg, Ohio, Path Master has brought innovative traffic technology to intersections, smart cities, and connected vehicles since 1976, and is supporting the HackCWRU general prize pool.',
  },
  {
    id: 'moreland-connect',
    name: 'Moreland Connect',
    image: '/sponsors/moreland-connect.png',
    tier: 1,
    url: 'https://www.morelandconnect.com/',
    badge: '3rd year sponsor',
    description:
      'Moreland Connect is a Twinsburg, Ohio software and AI company building AI agents, custom software, and IoT solutions. Special shoutout to Mark Murphy and Caden Kacarmynszki!',
  },
  {
    id: 'xlab',
    name: 'xLab at Weatherhead School of Management',
    image: '/sponsors/xlab.png',
    tier: 2,
    url: 'https://case.edu/weatherhead/xlab/',
    badge: '3rd year sponsor',
    description:
      'xLab is the business transformation lab of CWRU’s Weatherhead School of Management, pairing organizations with professor-led student teams to tackle complex challenges with cutting-edge technology.',
  },
  {
    id: 'veale',
    name: 'Veale Institute for Entrepreneurship',
    image: '/sponsors/veale.png',
    tier: 2,
    url: 'https://case.edu/entrepreneurship/',
    description:
      'Many projects that start at HackCWRU go on to the Veale Institute’s Morgenthaler-Pavey Startup Competition and grow into real ventures long after the weekend ends, which makes this partnership a natural fit.',
  },
  {
    id: 'agileblue',
    name: 'AgileBlue',
    image: '/sponsors/agileblue.png',
    tier: 2,
    url: 'https://agileblue.com/',
    description:
      'AgileBlue is a Cleveland-based, AI-native security operations platform that detects, investigates, and responds to cyber threats 24/7, backed by a US-based team of security experts.',
  },
  {
    id: 'humtown',
    name: 'Humtown',
    image: '/sponsors/humtown.png',
    tier: 2,
    url: 'https://humtown.com/',
    description:
      'Family-owned since 1959 in Columbiana, Ohio, Humtown makes conventional and 3D-printed sand cores and molds for the foundry industry and helped commercialize 3D sand printing.',
  },
  {
    id: 'caa',
    name: 'Case Alumni Association',
    image: '/sponsors/caa.png',
    tier: 3,
    description: 'Special thanks to the Case Alumni Association for supporting student organizations and their impact on the community.',
  },
  {
    id: 'champ',
    name: 'CHAMP',
    image: '/sponsors/champ.svg',
    tier: 3,
    url: 'https://www.champtitles.com/',
    description: 'CHAMP builds digital title, registration, and driver-credential systems for motor vehicle agencies.',
  },
  {
    id: 'rockwell-automation',
    name: 'Rockwell Automation',
    image: '/sponsors/rockwell.png',
    tier: 3,
    url: 'https://www.rockwellautomation.com/en-us.html',
    badge: '3rd year sponsor',
    description: 'Rockwell Automation is a global leader in industrial automation and digital transformation.',
  },
]
