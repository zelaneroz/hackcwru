import './catacombs-to-soil.css'

/** The tunnel lining opens into the soil cutaway above the sponsor plaques. */
export function mountCatacombsToSoil(faq: HTMLElement): { destroy(): void } {
  const transition = document.createElement('div')
  transition.className = 'catacombs-to-soil-transition'
  transition.setAttribute('aria-hidden', 'true')
  transition.innerHTML = '<img src="/backgrounds/catacombs-to-soil.svg" width="1600" height="320" alt="" draggable="false">'
  faq.after(transition)
  return { destroy() { transition.remove() } }
}
