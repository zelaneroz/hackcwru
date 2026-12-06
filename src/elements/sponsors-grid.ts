import './sponsors-grid.css'
import { sponsors as defaultSponsors, type Sponsor } from '../data/sponsors-data'

let instance = 0

/** Reusable stone display plaques; all logos and sizes come from sponsor data. */
export function mountSponsorsGrid(host: HTMLElement, sponsors: readonly Sponsor[] = defaultSponsors): { destroy(): void } {
  const stage = document.createElement('div')
  stage.className = 'sponsors-grid-stage'
  const heading = document.createElement('h2')
  heading.className = 'sponsors-grid-title'
  heading.id = `sponsors-grid-${++instance}-title`
  heading.textContent = 'Thanks to our sponsors!'
  const grid = document.createElement('ul')
  grid.className = 'sponsors-grid'
  grid.setAttribute('aria-labelledby', heading.id)
  const events = new AbortController()
  const plaqueTemplate = document.createElement('template')
  plaqueTemplate.innerHTML = `
    <div class="sponsor-plaque">
      <div class="sponsor-plaque-mounts" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="sponsor-plaque-surface"></div>
    </div>`

  for (const sponsor of sponsors) {
    const item = document.createElement('li')
    item.className = 'sponsor-grid-item'
    item.dataset.size = sponsor.size
    item.dataset.sponsorId = sponsor.id
    const plaque = plaqueTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement
    const logoFrame = document.createElement(sponsor.url ? 'a' : 'div')
    logoFrame.className = sponsor.url ? 'sponsor-logo-link' : 'sponsor-logo-frame'
    if (sponsor.url) {
      logoFrame.setAttribute('href', sponsor.url)
      logoFrame.setAttribute('target', '_blank')
      logoFrame.setAttribute('rel', 'noopener noreferrer')
      logoFrame.setAttribute('aria-label', `Visit ${sponsor.name} (opens in a new tab)`)
    }

    const image = document.createElement('img')
    image.className = 'sponsor-logo'
    image.alt = sponsor.name
    image.loading = 'lazy'
    image.decoding = 'async'
    image.draggable = false
    const fallback = document.createElement('p')
    fallback.className = 'sponsor-logo-fallback'
    fallback.textContent = sponsor.name
    fallback.hidden = true
    image.addEventListener('error', () => {
      image.hidden = true
      fallback.hidden = false
    }, { once: true, signal: events.signal })
    image.src = sponsor.image
    logoFrame.append(image, fallback)
    plaque.querySelector('.sponsor-plaque-surface')!.append(logoFrame)
    item.append(plaque)
    grid.append(item)
  }

  if (!sponsors.length) {
    const empty = document.createElement('li')
    empty.className = 'sponsors-grid-empty'
    empty.textContent = 'More sponsors coming soon.'
    grid.append(empty)
  }
  stage.append(heading, grid)
  host.append(stage)

  return { destroy() { events.abort(); stage.remove() } }
}
