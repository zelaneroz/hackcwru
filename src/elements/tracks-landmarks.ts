import './tracks-landmarks.css'
import { hackTracks } from '../data/tracks-data'

let instance = 0

/** Landmark posters reveal the existing track copy on hover, keyboard focus, or tap. */
export function mountTracksLandmarks(host: HTMLElement): { destroy(): void } {
  const prefix = `tracks-landmarks-${++instance}`
  const stage = document.createElement('div')
  stage.className = 'tracks-landmarks-stage'
  stage.innerHTML = `
    <section class="tracks-landmarks" aria-labelledby="${prefix}-title">
      <header class="tracks-landmarks-header">
        <h2 id="${prefix}-title">Tracks &amp; Prizes</h2>
        <p>Hover or tap a card to explore.</p>
      </header>
      <div class="tracks-landmarks-grid"></div>
    </section>
  `
  const grid = stage.querySelector<HTMLElement>('.tracks-landmarks-grid')!
  const events = new AbortController()
  const { signal } = events
  const hover = window.matchMedia('(hover: hover)')
  const cards: { close(): void }[] = []
  let destroyed = false

  for (const [index, track] of hackTracks.entries()) {
    const titleId = `${prefix}-${index}-title`
    const detailsId = `${prefix}-${index}-details`
    const hintId = `${prefix}-${index}-hint`
    const card = document.createElement('article')
    card.className = 'landmark-card'
    card.dataset.trackId = track.id
    card.dataset.kind = track.kind
    card.dataset.expanded = 'false'
    card.innerHTML = `
      <div class="landmark-card-visual">
        <button type="button" class="landmark-card-trigger" aria-expanded="false" aria-controls="${detailsId}" aria-labelledby="${titleId} ${hintId}">
          <img class="landmark-card-image" width="1000" height="800" decoding="async" draggable="false">
          <span class="landmark-card-number" aria-hidden="true">${track.kind === 'prize' ? 'Prize' : 'Track'}</span>
          <span class="landmark-card-cue" aria-hidden="true">+</span>
          <span class="landmark-card-hint" id="${hintId}">Show details</span>
        </button>
        <div class="landmark-card-details" id="${detailsId}" role="region" aria-labelledby="${titleId}" aria-hidden="true">
          <div class="landmark-card-details-inner"></div>
        </div>
      </div>
      <h3 class="landmark-card-title" id="${titleId}"></h3>
      <p class="landmark-card-place"></p>
    `
    const visual = card.querySelector<HTMLElement>('.landmark-card-visual')!
    const trigger = card.querySelector<HTMLButtonElement>('button')!
    const image = card.querySelector<HTMLImageElement>('img')!
    const details = card.querySelector<HTMLElement>('.landmark-card-details')!
    details.tabIndex = -1
    details.inert = true
    const content = card.querySelector<HTMLElement>('.landmark-card-details-inner')!
    const hint = card.querySelector<HTMLElement>('.landmark-card-hint')!
    const cue = card.querySelector<HTMLElement>('.landmark-card-cue')!
    image.src = track.image.src
    image.alt = track.image.alt
    card.querySelector('.landmark-card-title')!.textContent = track.title
    card.querySelector('.landmark-card-place')!.textContent = track.landmarkName

    const heading = document.createElement('h4')
    heading.textContent = track.title
    content.append(heading)
    const [description, ...bullets] = track.bullets
    if (description) {
      const paragraph = document.createElement('p')
      paragraph.className = 'landmark-card-description'
      paragraph.textContent = description
      content.append(paragraph)
    }
    if (bullets.length) {
      const list = document.createElement('ul')
      for (const text of bullets) {
        const item = document.createElement('li')
        item.textContent = text.replace(/^\s*✦\s*/, '')
        list.append(item)
      }
      content.append(list)
    }
    if (track.prizes.length) {
      const heading = document.createElement('h5')
      heading.textContent = 'Prizes'
      const list = document.createElement('dl')
      for (const prize of track.prizes) {
        const award = document.createElement('dt')
        const description = document.createElement('dd')
        award.textContent = prize.award
        list.append(award)
        if (prize.details) {
          description.textContent = prize.details
          list.append(description)
        }
      }
      content.append(heading, list)
    }
    if (track.link) {
      const link = document.createElement('a')
      link.className = 'landmark-card-link'
      link.href = track.link.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = track.link.label
      link.setAttribute('aria-label', `${track.link.label} (opens in a new tab)`)
      // Let the link open without the click also toggling the card closed.
      link.addEventListener('click', event => event.stopPropagation(), { signal })
      content.append(link)
    }

    let open = false
    let keyboardFocused = false
    function close() {
      open = false
      card.dataset.expanded = 'false'
      trigger.setAttribute('aria-expanded', 'false')
      details.setAttribute('aria-hidden', 'true')
      details.tabIndex = -1
      details.inert = true
      hint.textContent = 'Show details'
      cue.textContent = '+'
    }
    function reveal() {
      if (destroyed) return
      for (const other of cards) other.close()
      open = true
      card.dataset.expanded = 'true'
      trigger.setAttribute('aria-expanded', 'true')
      details.setAttribute('aria-hidden', 'false')
      details.tabIndex = 0
      details.inert = false
      hint.textContent = 'Hide details'
      cue.textContent = '−'
    }
    cards.push({ close })

    visual.addEventListener('pointerenter', event => {
      if (hover.matches && event.pointerType !== 'touch') reveal()
    }, { signal })
    visual.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch' && !trigger.matches(':focus-visible')) close()
    }, { signal })
    visual.addEventListener('click', () => {
      const selection = window.getSelection()
      if (selection && !selection.isCollapsed && selection.anchorNode && details.contains(selection.anchorNode)) return
      if (open) close()
      else reveal()
    }, { signal })
    trigger.addEventListener('focus', () => {
      keyboardFocused = trigger.matches(':focus-visible')
      if (keyboardFocused) reveal()
    }, { signal })
    card.addEventListener('focusout', event => {
      if (card.contains(event.relatedTarget as Node | null)) return
      if (keyboardFocused && (!hover.matches || !visual.matches(':hover'))) close()
      keyboardFocused = false
    }, { signal })
    grid.append(card)
  }

  if (!hackTracks.length) {
    const message = document.createElement('p')
    message.textContent = 'Tracks coming soon.'
    grid.append(message)
  }
  document.addEventListener('pointerdown', event => {
    if (!(event.target as Element).closest('.landmark-card')) cards.forEach(card => card.close())
  }, { signal })
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return
    const focused = document.activeElement
    if (focused instanceof Element && focused.closest('.landmark-card-details')) {
      focused.closest('.landmark-card')?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true })
    }
    cards.forEach(card => card.close())
  }, { signal })
  hover.addEventListener('change', () => cards.forEach(card => card.close()), { signal })
  host.append(stage)

  return {
    destroy() {
      if (destroyed) return
      destroyed = true
      events.abort()
      stage.remove()
    },
  }
}
