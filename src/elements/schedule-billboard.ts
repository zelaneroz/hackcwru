export type BillboardDistance = 'near' | 'middle' | 'far'

export interface ScheduleBillboard {
  element: HTMLElement
  surface: HTMLDivElement
  setContent(content: Node | null): void
  destroy(): void
}

/** An independent HTML content slot; the highway illustration contains no sign faces. */
export function createScheduleBillboard(options: {
  id: string
  distance: BillboardDistance
  label: string
}): ScheduleBillboard {
  const element = document.createElement('section')
  element.id = options.id
  element.className = `schedule-billboard schedule-billboard--${options.distance}`
  element.dataset.billboardDistance = options.distance
  element.setAttribute('aria-label', options.label)
  element.innerHTML = `
    <div class="schedule-billboard-ground-shadow" aria-hidden="true"></div>
    <div class="schedule-billboard-post" aria-hidden="true"></div>
    <div class="schedule-billboard-brace" aria-hidden="true"></div>
    <div class="schedule-billboard-frame">
      <div class="schedule-billboard-surface" data-billboard-content></div>
      <div class="schedule-billboard-scroll-hint" aria-hidden="true" hidden>Scroll for more</div>
    </div>
  `
  const surface = element.querySelector<HTMLDivElement>('[data-billboard-content]')!
  const scrollHint = element.querySelector<HTMLDivElement>('.schedule-billboard-scroll-hint')!
  const updateScrollHint = () => {
    scrollHint.hidden = surface.scrollHeight - surface.clientHeight - surface.scrollTop <= 3
  }
  const resize = new ResizeObserver(updateScrollHint)
  resize.observe(surface)
  surface.addEventListener('scroll', updateScrollHint, { passive: true })
  return {
    element,
    surface,
    setContent(content) {
      resize.disconnect()
      if (content) surface.replaceChildren(content)
      else surface.replaceChildren()
      resize.observe(surface)
      if (content instanceof Element) resize.observe(content)
      updateScrollHint()
    },
    destroy() {
      resize.disconnect()
      surface.removeEventListener('scroll', updateScrollHint)
      element.remove()
    },
  }
}
