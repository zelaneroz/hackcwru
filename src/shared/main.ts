import { mountFloatingNav } from '../elements/floating-nav'
import { mountTracksLandmarks } from '../elements/tracks-landmarks'
import { mountScheduleHighway } from '../elements/schedule-highway'
import { mountRoadToCatacombs } from '../elements/road-to-catacombs'
import { mountCatacombsToSoil } from '../elements/catacombs-to-soil'
import { mountFAQ } from '../elements/faq'
import { mountSponsorsGrid } from '../elements/sponsors-grid'
import { mountTeamFooter } from '../elements/team-footer'
import { mountAbout } from '../elements/about'
import { mountPixelCursor } from '../elements/pixel-cursor'
import { mountScrollHero } from '../elements/scroll-hero'
import { mountBlissMotion } from '../elements/bliss-motion'
import { registrationUrl, siteContent, siteTitle } from '../data/site-data'
import '../elements/info.css'
import './site.css'
import '../elements/bliss-chapter.css'
import '../elements/tracks-bliss-transition.css'

const sections = [
  { id: 'main', name: siteTitle },
  { id: 'info', name: `About ${siteContent.eventName}` },
  { id: 'tracks', name: 'Hackathon tracks and prizes' },
  { id: 'schedule', name: 'Event schedule' },
  { id: 'faq', name: 'Frequently asked questions' },
  { id: 'sponsors', name: 'Our sponsors' },
] as const

const infoContent = `
  <div class="info-webcore">
    <figure class="info-webcore-art"></figure>
    <div class="info-webcore-copy">
      <h2 class="info-webcore-heading">About HackCWRU</h2>
      <p class="info-webcore-description">${siteContent.aboutCopy}</p>
    </div>
  </div>
`

const app = document.querySelector<HTMLDivElement>('#app')!

function renderSection(section: (typeof sections)[number]) {
  return `
    <section id="${section.id}" class="world-section" data-world-section aria-label="${section.name}" tabindex="-1">
      ${section.id === 'info' ? infoContent : ''}
    </section>`
}

app.innerHTML = `
  <main class="world-scroll-container" aria-label="${siteTitle}">
    ${sections.slice(0, 4).map(renderSection).join('')}
    <div class="bliss-chapter">
      <div class="bliss-chapter-backdrop" aria-hidden="true">
        <span class="bliss-chapter-clouds"></span>
        <span class="bliss-chapter-grass"></span>
        <span class="bliss-chapter-wash"></span>
      </div>
      <div class="bliss-chapter-content">
        ${sections.slice(4).map(renderSection).join('')}
      </div>
    </div>
  </main>
`

const teamFooter = mountTeamFooter(app)
const about = mountAbout(app.querySelector<HTMLElement>('.info-webcore-art')!)
const scrollHero = mountScrollHero(app.querySelector<HTMLElement>('#main')!, { registrationUrl })
const navigation = mountFloatingNav(app, {
  world: app,
  registrationUrl,
})
const trackGallery = mountTracksLandmarks(app.querySelector<HTMLElement>('#tracks')!)
const scheduleHighway = mountScheduleHighway(app.querySelector<HTMLElement>('#schedule')!)
const undergroundTransition = mountRoadToCatacombs(app.querySelector<HTMLElement>('#schedule')!)
const faq = mountFAQ(app.querySelector<HTMLElement>('#faq')!)
const soilTransition = mountCatacombsToSoil(app.querySelector<HTMLElement>('#faq')!)
const sponsorsGrid = mountSponsorsGrid(app.querySelector<HTMLElement>('#sponsors')!)
const blissMotion = mountBlissMotion(app.querySelector<HTMLElement>('.bliss-chapter')!)
const pixelCursor = mountPixelCursor()
if (import.meta.hot) import.meta.hot.dispose(() => {
  pixelCursor.destroy()
  blissMotion.destroy()
  scrollHero.destroy()
  about.destroy()
  teamFooter.destroy()
  sponsorsGrid.destroy()
  soilTransition.destroy()
  faq.destroy()
  undergroundTransition.destroy()
  scheduleHighway.destroy()
  trackGallery.destroy()
  navigation.destroy()
})
