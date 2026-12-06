import { aboutStats } from '../data/site-data'

/** Smooth illustrated boats, kept separate from the pixel scenery around them. */
export function renderAboutBoats(): string {
  return `
    <g class="about-boat-position about-boat-position--hackers"><g class="about-boat" shape-rendering="geometricPrecision" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-46 0-124 169M-46 0l173 169" fill="none" stroke="#547ca0" stroke-width="1.5"/>
      <path d="M-46-9v179" fill="none" stroke="#164d83" stroke-width="4"/>
      <path d="M-46-9c20-11 32 9 51 1v17C-14 17-26-3-46 8Z" fill="#e58c73"/>
      <path d="M-57 25Q-106 80-122 153h65Z" fill="#bed8e6" stroke="#164d83" stroke-width="2.5"/>
      <path d="M-46 4C-10 29 82 39 111 153H-46Z" fill="#fff6dd" stroke="#164d83" stroke-width="2.5"/>
      <path d="M-38 25C5 50 71 66 96 143M-111 145h45" fill="none" stroke="#d8c9ac" stroke-width="1.5"/>
      <text x="15" y="111" class="about-stat-value" text-anchor="middle">${aboutStats.hackers}</text>
      <text x="15" y="139" class="about-stat-label" text-anchor="middle">hackers</text>
      <path d="M-137 169q130 9 274 0l-24 31q-9 13-29 13H-84q-21 0-31-14Z" fill="#0b64c6" stroke="#164d83" stroke-width="3"/>
      <path d="M-126 178q122 7 249 0" fill="none" stroke="#fff6dd" stroke-width="3"/>
      <path d="M-102 203H98" fill="none" stroke="#448ec2" stroke-width="2"/>
      <circle cx="-72" cy="190" r="4" fill="#fff6dd"/>
      <circle cx="70" cy="190" r="4" fill="#fff6dd"/>
    </g></g>

    <g class="about-boat-position about-boat-position--prizes"><g class="about-boat" shape-rendering="geometricPrecision" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-120 0-204 235M-120 0l315 235" fill="none" stroke="#547ca0" stroke-width="1.5"/>
      <path d="M-120-12v247" fill="none" stroke="#164d83" stroke-width="4"/>
      <path d="M-120-12c20-8 33 7 51 1l-8 16c-14 3-26-10-43-2Z" fill="#e58c73"/>
      <path d="M-130 45Q-180 114-207 214h77Z" fill="#bed8e6" stroke="#164d83" stroke-width="2.5"/>
      <path d="M-111 8C-27 20 139 69 165 222H-111Z" fill="#fff6dd" stroke="#164d83" stroke-width="2.5"/>
      <path d="M-100 29C-22 43 122 90 150 211M-194 203h54" fill="none" stroke="#d8c9ac" stroke-width="1.5"/>
      <path d="M-116 222H165" fill="none" stroke="#164d83" stroke-width="3"/>
      <text x="8" y="188" class="about-stat-value" text-anchor="middle">${aboutStats.prizes}</text>
      <text x="8" y="213" class="about-stat-label" text-anchor="middle">in prizes</text>
      <path d="M-215 235h430l-26 32q-8 15-28 15H-159q-17 0-26-15Z" fill="#fff6dd" stroke="#164d83" stroke-width="3"/>
      <path d="M-183 270h370q-8 12-26 12H-159q-16 0-24-12Z" fill="#0b64c6"/>
      <path d="M-205 242H205" fill="none" stroke="#e58c73" stroke-width="3"/>
      <circle cx="-162" cy="255" r="4" fill="#164d83"/>
      <circle cx="162" cy="255" r="4" fill="#164d83"/>
    </g></g>

    <g class="about-boat-position about-boat-position--projects"><g class="about-boat" shape-rendering="geometricPrecision" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-101 12h169q17 0 27 18l23 38h-231Z" fill="#fff6dd" stroke="#164d83" stroke-width="2.5"/>
      <path d="M-104 11H72q13 0 21 13" fill="none" stroke="#164d83" stroke-width="6"/>
      <path d="M-86 24h66v30h-77Z" fill="#bed8e6" stroke="#164d83" stroke-width="2"/>
      <path d="M-8 24h61v30H-8Z" fill="#bed8e6" stroke="#164d83" stroke-width="2"/>
      <path d="M65 25h10q7 0 12 9l12 20H65Z" fill="#bed8e6" stroke="#164d83" stroke-width="2"/>
      <path d="M-69 29-84 48M5 29 20 29" fill="none" stroke="#edf6f6" stroke-width="2"/>
      <path d="M-130 60v15m253-21v16M-139 60h22m229-6h22" fill="none" stroke="#164d83" stroke-width="2.5"/>
      <path d="M-155 68C-65 86 74 86 155 60l-22 73q-9 26-35 26H-104q-28 0-51-91Z" fill="#fff6dd" stroke="#164d83" stroke-width="3"/>
      <path d="M-150 79Q-113 86-79 88M79 88Q117 83 150 72" fill="none" stroke="#0b64c6" stroke-width="4"/>
      <path d="M-119 152H113q-6 7-15 7H-104q-8 0-15-7Z" fill="#e58c73"/>
      <text y="116" class="about-stat-value" text-anchor="middle">${aboutStats.projects}</text>
      <text y="142" class="about-stat-label" text-anchor="middle">projects built</text>
    </g></g>

    <g class="about-boat-position about-boat-position--institutions"><g class="about-boat" shape-rendering="geometricPrecision" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-110 1-162-19m271 20 52-20" fill="none" stroke="#b97a59" stroke-width="5"/>
      <path d="M-171-24q13 0 19 10l-5 4q-14-3-18-11ZM171-24q-13 0-19 10l5 4q14-3 18-11Z" fill="#164d83"/>
      <path d="M-155-3Q0 15 155-3c-7 60-23 101-57 105H-98C-132 98-148 57-155-3Z" fill="#fff6dd" stroke="#164d83" stroke-width="3"/>
      <ellipse cy="-3" rx="155" ry="13" fill="#dba783" stroke="#164d83" stroke-width="2.5"/>
      <ellipse cy="-4" rx="138" ry="7" fill="#eac9a4"/>
      <path d="M-79-10v13M77-10v13" fill="none" stroke="#b97a59" stroke-width="12"/>
      <path d="M-126 83q126 22 252 0" fill="none" stroke="#0b64c6" stroke-width="2"/>
      <text y="49" class="about-stat-value" text-anchor="middle">${aboutStats.institutions}</text>
      <text y="77" class="about-stat-label" text-anchor="middle">institutions</text>
    </g></g>
  `
}
