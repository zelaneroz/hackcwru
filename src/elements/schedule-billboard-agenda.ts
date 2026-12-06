import { scheduleContent, type ScheduleDay } from '../data/schedule-data'

/** Plain HTML agenda that can be mounted in any billboard's editable surface. */
export function createBillboardAgenda(day: ScheduleDay, headingId: string): HTMLElement {
  const agenda = document.createElement('div')
  agenda.className = 'billboard-agenda'

  const header = document.createElement('header')
  header.className = 'billboard-agenda-heading'
  const date = document.createElement('time')
  date.className = 'billboard-agenda-date'
  date.dateTime = day.date
  date.textContent = `${scheduleContent.monthName} ${day.day.replace(/\s*-\s*/g, '–')}, ${scheduleContent.year}`
  const heading = document.createElement('h3')
  heading.id = headingId
  heading.textContent = day.weekday
  header.append(date, heading)

  const events = document.createElement('ol')
  events.className = 'billboard-agenda-events'
  events.setAttribute('aria-label', scheduleContent.agendaLabel)
  day.events.forEach(event => {
    const item = document.createElement('li')
    item.className = `billboard-agenda-event billboard-agenda-event--${event.color}`

    const time = document.createElement('span')
    time.className = 'billboard-agenda-time'
    const hour = document.createElement('strong')
    hour.textContent = event.time ?? scheduleContent.defaultEventTime
    const zone = document.createElement('span')
    zone.textContent = event.timeZone ?? scheduleContent.timeZoneLabel
    time.append(hour, zone)

    const copy = document.createElement('div')
    copy.className = 'billboard-agenda-copy'
    const title = document.createElement('h4')
    title.textContent = event.title
    const detail = document.createElement('p')
    detail.textContent = event.detail
    copy.append(title, detail)
    item.append(time, copy)
    events.append(item)
  })

  agenda.append(header, events)
  return agenda
}
