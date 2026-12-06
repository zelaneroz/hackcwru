import './faq.css'
import { faqContent, type FAQContent } from '../data/faq-data'

let nextInstance = 0

/** Native, keyboard-accessible disclosures; all editable copy lives in faq-data.ts. */
export function mountFAQ(container: HTMLElement, content: FAQContent = faqContent) {
  const events = new AbortController()
  const prefix = `faq-hatches-${++nextInstance}`
  const stage = document.createElement('div')
  stage.className = 'faq-hatches-stage'
  stage.innerHTML = `
    <section class="faq-hatches" aria-labelledby="${prefix}-title">
      <header class="faq-hatches-heading">
        <h2 class="faq-title" id="${prefix}-title"></h2>
      </header>
      <div class="faq-list" aria-label="Frequently asked questions"></div>
    </section>`
  container.append(stage)

  stage.querySelector('.faq-title')!.textContent = content.title

  const list = stage.querySelector<HTMLElement>('.faq-list')!
  const disclosures: HTMLDetailsElement[] = []

  content.items.forEach((item, index) => {
    const details = document.createElement('details')
    details.className = 'faq-item'
    details.dataset.faqId = item.id
    details.setAttribute('name', prefix)
    details.open = index === 0

    const summary = document.createElement('summary')
    summary.className = 'faq-summary'
    const light = document.createElement('span')
    light.className = 'faq-status-light'
    light.setAttribute('aria-hidden', 'true')
    const question = document.createElement('span')
    question.className = 'faq-question'
    question.textContent = item.question
    const indicator = document.createElement('span')
    indicator.className = 'faq-indicator'
    indicator.setAttribute('aria-hidden', 'true')
    const bolts = document.createElement('span')
    bolts.className = 'faq-bolts'
    bolts.setAttribute('aria-hidden', 'true')
    bolts.innerHTML = '<span></span><span></span><span></span><span></span>'
    summary.append(light, question, indicator, bolts)

    const answer = document.createElement('div')
    answer.className = 'faq-answer'
    item.answer.trim().split(/\n\s*\n/).forEach(text => {
      const paragraph = document.createElement('p')
      paragraph.textContent = text
      answer.append(paragraph)
    })

    // Leave toggling and expanded-state announcements to the native disclosure.
    // Closing the other rows here also supports browsers without details grouping.
    summary.addEventListener('click', () => {
      if (!details.open) disclosures.forEach(other => { if (other !== details) other.open = false })
    }, { signal: events.signal })

    details.append(summary, answer)
    disclosures.push(details)
    list.append(details)
  })

  return { destroy() { events.abort(); stage.remove() } }
}
