import './sponsors-grid.css'
import { sponsors as defaultSponsors, sponsorTiers, type Sponsor } from '../data/sponsors-data'

let instance = 0

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

/** Stone display plaques grouped by tier; all logos and copy come from sponsor data. */
export function mountSponsorsGrid(host: HTMLElement, sponsors: readonly Sponsor[] = defaultSponsors): { destroy(): void } {
  const id = ++instance
  const stage = el('div', 'sponsors-grid-stage')
  const heading = el('h2', 'sponsors-grid-title', 'Thanks to our sponsors!')
  heading.id = `sponsors-grid-${id}-title`
  stage.append(heading)
  const events = new AbortController()
  const mountsTemplate = document.createElement('template')
  mountsTemplate.innerHTML = '<div class="sponsor-plaque-mounts" aria-hidden="true"><span></span><span></span><span></span><span></span></div>'

  function renderCard(sponsor: Sponsor): HTMLLIElement {
    const item = el('li', 'sponsor-grid-item')
    item.dataset.tier = String(sponsor.tier)
    item.dataset.sponsorId = sponsor.id
    // The whole plaque is one link to the sponsor's website; without a URL it is a plain card.
    let plaque: HTMLElement
    if (sponsor.url) {
      const link = el('a', 'sponsor-plaque sponsor-card-link')
      link.href = sponsor.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      plaque = link
    } else {
      plaque = el('div', 'sponsor-plaque')
    }
    plaque.append(mountsTemplate.content.firstElementChild!.cloneNode(true))
    const surface = el('div', 'sponsor-plaque-surface')

    const logoFrame = el('div', 'sponsor-logo-frame')
    const image = el('img', 'sponsor-logo')
    image.alt = '' // The name is announced by the heading below.
    image.loading = 'lazy'
    image.decoding = 'async'
    image.draggable = false
    const fallback = el('p', 'sponsor-logo-fallback', sponsor.name)
    fallback.setAttribute('aria-hidden', 'true')
    fallback.hidden = true
    image.addEventListener('error', () => {
      image.hidden = true
      fallback.hidden = false
    }, { once: true, signal: events.signal })
    image.src = sponsor.image
    logoFrame.append(image, fallback)

    const body = el('div', 'sponsor-card-body')
    body.append(el('h4', 'sponsor-name', sponsor.name))
    if (sponsor.badge) body.append(el('p', 'sponsor-badge', sponsor.badge))
    body.append(el('p', 'sponsor-description', sponsor.description))
    if (sponsor.url) body.append(el('span', 'sponsor-sr-only', '(opens in a new tab)'))

    surface.append(logoFrame, body)
    plaque.append(surface)
    item.append(plaque)
    return item
  }

  for (const { tier, label } of sponsorTiers) {
    const tierSponsors = sponsors.filter(sponsor => sponsor.tier === tier)
    if (!tierSponsors.length) continue
    const section = el('section', 'sponsors-tier')
    section.dataset.tier = String(tier)
    const tierHeading = el('h3', 'sponsors-tier-title', label)
    tierHeading.id = `sponsors-grid-${id}-tier-${tier}`
    const grid = el('ul', 'sponsors-grid')
    grid.setAttribute('aria-labelledby', tierHeading.id)
    grid.append(...tierSponsors.map(renderCard))
    section.append(tierHeading, grid)
    stage.append(section)
  }

  if (!sponsors.length) stage.append(el('p', 'sponsors-grid-empty', 'More sponsors coming soon.'))
  host.append(stage)

  return { destroy() { events.abort(); stage.remove() } }
}
