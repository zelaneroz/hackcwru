export interface ScheduleEvent {
  title: string
  detail: string
  color: 'amber' | 'green' | 'blue' | 'purple'
  time?: string
  timeZone?: string
  block?: 1 | 2
}

export interface ScheduleDay {
  date: string
  day: string
  weekday: string
  events: ScheduleEvent[]
}

// Calendar labels and the confirmed event agenda.
export const scheduleContent = {
  title: 'Schedule',
  dateRangeLabel: 'JAN 21–24, 2027',
  monthShort: 'JAN',
  monthName: 'January',
  year: '2027',
  agendaLabel: 'Event agenda',
  defaultEventTime: 'TBA',
  timeZoneLabel: 'EST',
  timeZoneNote: 'All times Eastern',
}

// Event time/timeZone overrides are set on this confirmed agenda.
export const scheduleDays: ScheduleDay[] = [
  {
    date: '2027-01-21', day: '21', weekday: 'Thursday',
    events: [
      { title: 'Opening Ceremony + Dinner', detail: 'Speaker, rules and prizes. Communications run through Discord. Pizza provided!', color: 'green', time: '4:00 PM', timeZone: 'EST' },
      { title: 'Hacking begins', detail: 'Engineering track participants may use ThinkBox all day Thursday, Friday, and Saturday.', color: 'purple', time: '5:00 PM', timeZone: 'EST' },
    ],
  },
  {
    date: '2027-01-22', day: '22 - 23', weekday: 'Friday & Saturday',
    events: [
      { title: 'Hacking continues', detail: 'Everyone continues working on their projects.', color: 'purple', time: '8:00 AM', timeZone: 'EST' },
      { title: 'Workshops', detail: 'Workshops in ThinkBox throughout the afternoon and evening.', color: 'blue', time: '1:00 PM', timeZone: 'EST' }
    ],
  },
  {
    date: '2027-01-24', day: '24', weekday: 'Sunday',
    events: [
      { title: 'Project Submission', detail: 'Submit your project.', color: 'amber', time: '12:00 PM', timeZone: 'EST' },
      { title: 'Judging Check-in', detail: 'Teams should arrive at the judging location for check-in.', color: 'purple', time: '12:30 PM', timeZone: 'EST' },
      { title: 'Gallery Walk', detail: 'The gallery walk starts.', color: 'blue', time: '1:00 PM', timeZone: 'EST' },
    ],
  },
]
