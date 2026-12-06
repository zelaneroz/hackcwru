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
import { registrationUrl, siteContent, siteTitle } from '../data/site-data'
import '../elements/info.css'
import './homepage-backup.css'

const sections = [
  { id: 'main', name: siteTitle },
  { id: 'info', name: `About ${siteContent.eventName}` },
  { id: 'tracks', name: 'Hackathon tracks and prizes' },
  { id: 'schedule', name: 'Event schedule' },
  { id: 'faq', name: 'Frequently asked questions' },
  { id: 'sponsors', name: 'Our sponsors' },
] as const

const heroContent = `
  <div class="hero">
    <div class="hero-trinkets" aria-hidden="true">
      <img class="hero-trinket hero-trinket--beeper" src="/trinkets/beeper.png" width="300" height="267" alt="" decoding="async" draggable="false">
      <img class="hero-trinket hero-trinket--texting" src="/trinkets/texting.png" width="338" height="328" alt="" decoding="async" draggable="false">
      <img class="hero-trinket hero-trinket--mac" src="/trinkets/mac.png" width="405" height="303" alt="" decoding="async" draggable="false">
      <img class="hero-trinket hero-trinket--flip-phone" src="/trinkets/flip_phone.png" width="276" height="359" alt="" decoding="async" draggable="false">
    </div>
    <h1 class="hero-title" aria-label="${siteTitle}">
      <span class="hero-bracket" aria-hidden="true">&lt;</span>
      <span class="hero-title-text" aria-hidden="true">
        <span>${siteContent.eventName}</span>
        <span>${siteContent.eventYear}</span>
      </span>
      <span class="hero-bracket" aria-hidden="true">/&gt;</span>
    </h1>
  </div>
`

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
app.innerHTML = `
  <main class="world-scroll-container" aria-label="${siteTitle}">
    ${sections.map((section) => `
      <section id="${section.id}" class="world-section" data-world-section aria-label="${section.name}" tabindex="-1">
        ${section.id === 'main' ? heroContent : ''}
        ${section.id === 'info' ? infoContent : ''}
      </section>`).join('')}
  </main>
`

const teamFooter = mountTeamFooter(app)
const about = mountAbout(app.querySelector<HTMLElement>('.info-webcore-art')!)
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
const pixelCursor = mountPixelCursor()
if (import.meta.hot) import.meta.hot.dispose(() => {
  pixelCursor.destroy()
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
