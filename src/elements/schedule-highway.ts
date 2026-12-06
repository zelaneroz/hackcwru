import './schedule-highway.css'
import { scheduleContent, scheduleDays } from '../data/schedule-data'
import { createScheduleBillboard, type ScheduleBillboard } from './schedule-billboard'
import { createBillboardAgenda } from './schedule-billboard-agenda'

let instance = 0

/** One schedule group per independent billboard, from near to far. */
export function mountScheduleHighway(host: HTMLElement): {
  billboards: readonly ScheduleBillboard[]
  destroy(): void
} {
  const prefix = `schedule-highway-${++instance}`
  const stage = document.createElement('div')
  stage.className = 'schedule-highway'
  stage.innerHTML = `
    <picture class="schedule-highway-scenery" aria-hidden="true">
      <source media="(max-width: 760px)" srcset="/backgrounds/schedule-highway-mobile.svg">
      <img src="/backgrounds/schedule-highway.svg" width="1600" height="1440" alt="" decoding="async" draggable="false">
    </picture>
    <header class="schedule-highway-heading"><h2>Schedule</h2></header>
    <div class="schedule-highway-billboards"></div>
  `
  const layer = stage.querySelector<HTMLElement>('.schedule-highway-billboards')!
  stage.querySelector('h2')!.textContent = scheduleContent.title
  const dateRange = document.createElement('p')
  dateRange.textContent = scheduleContent.dateRangeLabel
  stage.querySelector('.schedule-highway-heading')!.append(dateRange)
  const billboards = [
    createScheduleBillboard({ id: `${prefix}-1`, distance: 'near', label: 'Schedule billboard 1, nearest on the left' }),
    createScheduleBillboard({ id: `${prefix}-2`, distance: 'middle', label: 'Schedule billboard 2, farther along on the right' }),
    createScheduleBillboard({ id: `${prefix}-3`, distance: 'far', label: 'Schedule billboard 3, farthest along on the left' }),
  ]
  const billboardDays = [scheduleDays[2], scheduleDays[1], scheduleDays[0]]
  billboards.forEach((billboard, index) => {
    const day = billboardDays[index]
    if (!day) return
    const headingId = `${billboard.element.id}-heading`
    billboard.element.removeAttribute('aria-label')
    billboard.element.setAttribute('aria-labelledby', headingId)
    billboard.setContent(createBillboardAgenda(day, headingId))
    billboard.surface.tabIndex = 0
    billboard.surface.setAttribute('role', 'region')
    billboard.surface.setAttribute('aria-label', `${day.weekday}, ${scheduleContent.monthName} ${day.day} ${scheduleContent.year} schedule`)
  })
  layer.append(...billboards.map(billboard => billboard.element))
  host.append(stage)
  return {
    billboards,
    destroy() {
      billboards.forEach(billboard => billboard.destroy())
      stage.remove()
    },
  }
}
