import './road-to-catacombs.css'

/** A decorative road cutaway leads from the highway into the FAQ tunnels. */
export function mountRoadToCatacombs(schedule: HTMLElement): { destroy(): void } {
  const transition = document.createElement('div')
  transition.className = 'road-to-catacombs-transition'
  transition.setAttribute('aria-hidden', 'true')
  transition.innerHTML = '<img src="/backgrounds/road-to-catacombs.svg" width="1600" height="420" alt="" draggable="false">'
  schedule.after(transition)
  return { destroy() { transition.remove() } }
}
