import { aboutStats } from '../data/site-data'
import { renderAboutBoats } from './about-boats'

/** Simple vector statistic boats set against a smooth vector Lake Erie sunset. */
export function mountAbout(host: HTMLElement): { destroy(): void } {
  const art = document.createElement('div')
  art.className = 'about-boardwalk'
  art.dataset.motion = 'paused'
  art.setAttribute('role', 'group')
  art.setAttribute('aria-label', `Four boats on Lake Erie at sunset display HackCWRU statistics: ${aboutStats.hackers} hackers, ${aboutStats.prizes} in prizes, ${aboutStats.projects} projects built, and ${aboutStats.institutions} institutions represented. A sunset reflects across the water beside a small wooden landing and Lake Erie sign.`)
  art.innerHTML = `
    <svg class="about-boardwalk-scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 700" role="group" aria-label="HackCWRU statistics" focusable="false">
      <defs>
        <linearGradient id="about-upper-sunset" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#cda3b8"/>
          <stop offset=".5" stop-color="#e5b2b0"/>
          <stop offset="1" stop-color="#f5c9ad"/>
        </linearGradient>
        <linearGradient id="about-horizon-sky" x2="0" y2="1">
          <stop stop-color="#f5c9ad"/><stop offset="1" stop-color="#e99b88"/>
        </linearGradient>
        <linearGradient id="about-lake-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="700">
          <stop stop-color="#8eabbc"/><stop offset=".55" stop-color="#547d9f"/><stop offset="1" stop-color="#2d5e87"/>
        </linearGradient>
        <path id="about-sign-lettering" d="M-94 6Q0-10 94 6"/>
        <pattern id="about-sunset-ripples" width="272" height="112" patternUnits="userSpaceOnUse">
          <path d="M12 24q20 5 40 0t40 0m80 51q26 5 52 0" fill="none" stroke="#c8d9e4" stroke-width="2" stroke-linecap="round"/>
        </pattern>
        <pattern id="about-sunset-planks" width="180" height="28" patternUnits="userSpaceOnUse">
          <rect width="180" height="28" fill="#d4aa8b"/>
          <path d="M0 1h180M90 0v28" stroke="#ac7b69" stroke-width="2"/>
        </pattern>
      </defs>
      <g aria-hidden="true" class="about-scenery" shape-rendering="geometricPrecision">
        <rect class="about-upper-sky" y="-400" width="1440" height="400" fill="url(#about-upper-sunset)"/>
        <g class="about-high-clouds" fill="#f7d9c6" opacity=".55">
          <path d="M1010 14q-12-24 15-29 10-30 39-19 21-27 48-5 31-11 45 17 40-8 63 36z"/>
          <path d="M1270 74q-8-20 19-26 12-25 35-15 28-24 51 2 38-7 65 39z"/>
        </g>
        <rect width="1440" height="170" fill="url(#about-horizon-sky)"/>
        <g class="about-sunset">
          <circle cx="1020" cy="60" r="106" fill="#ffe7a6"/>
        </g>
        <g class="about-sunset-clouds" fill="#ca8f96">
          <path d="M130 58q-12-18 22-25 10-24 38-18 24-26 51-7 27-8 46 15 36-7 50 13 34-4 49 22z"/>
          <path d="M1170 83q-9-22 32-29 13-26 49-16 30-29 64-3 36-9 57 15 33-3 54 33z"/>
        </g>
        <path d="M0 153q65-35 140-12t140 19H0zM1200 158q60-42 123-17t117 5v16h-240z" fill="#8b8199"/>
        <g class="about-lake-colors">
          <rect width="1440" height="1280" fill="url(#about-lake-gradient)"/>
        </g>
        <g class="about-sunset-reflection" fill="none" stroke="#efbd9f" stroke-width="5" stroke-linecap="round" opacity=".5">
          <path d="M971 174q50 4 100 0m-123 28q69 5 138 0m-115 28q61 4 122 0m-172 33q90 5 180 0m-152 35q80 5 160 0m-207 36q99 6 198 0m-165 43q90 5 180 0m-246 51q119 7 238 0m-204 58q98 6 196 0m-246 64q138 8 276 0"/>
        </g>
        <g class="about-water" opacity=".35">
          <rect class="about-ripples" x="-16" y="180" width="1480" height="1100" fill="url(#about-sunset-ripples)"/>
        </g>
        <g class="about-sunset-gulls" fill="none" stroke="#8b667d" stroke-width="3" stroke-linecap="round">
          <path d="M438 26q12-13 24 0m23 27q9-10 18 0"/>
        </g>
      </g>

      ${renderAboutBoats()}

      <g aria-hidden="true" class="about-landing" shape-rendering="geometricPrecision">
        <path d="M-145 80h290v105h-290z" fill="url(#about-sunset-planks)"/>
        <path d="M-145 80h290v9h-290z" fill="#f0ceaa"/>
        <path d="M-51 9v84m104-84v84" stroke="#ac7b69" stroke-width="10"/>
        <g class="about-lake-sign" transform="rotate(-4)" shape-rendering="geometricPrecision">
          <path d="M-120-38C-90-62-30-34 8-47 60-65 120-42 114-5 143 31 91 48 37 36-14 55-62 32-104 42-132 22-137-13-120-38Z" fill="#fffbe7" stroke="#0b64c6" stroke-width="3"/>
          <text class="about-lake-sign-title"><textPath href="#about-sign-lettering" startOffset="50%" text-anchor="middle">Lake Erie</textPath></text>
          <path d="M-57 23q14-10 28 0t28 0t28 0t28 0" fill="none" stroke="#0b64c6" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </g>
    </svg>
  `
  for (const boat of art.querySelectorAll<SVGGElement>('.about-boat-position')) {
    boat.setAttribute('tabindex', '0')
    boat.setAttribute('role', 'img')
    const value = boat.querySelector('.about-stat-value')!.textContent
    const label = boat.querySelector('.about-stat-label')!.textContent
    boat.setAttribute('aria-label', `${value} ${label}`)
  }
  host.append(art)

  const scene = art.querySelector<SVGSVGElement>('svg')!
  const sky = art.querySelector<SVGRectElement>('.about-upper-sky')!
  const lakeGradient = art.querySelector<SVGLinearGradientElement>('#about-lake-gradient')!
  const section = host.closest<HTMLElement>('.info-webcore')!
  const events = new AbortController()
  const { signal } = events
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const compact = window.matchMedia('(max-width: 700px)')
  let visible = false
  let pageActive = true
  let destroyed = false

  function syncLayout() {
    if (destroyed) return
    const width = compact.matches ? 720 : 1440
    const lakeHeight = compact.matches ? 1240 : 700
    const skyHeight = host.offsetTop * width / Math.max(1, host.clientWidth)
    // Extend this same illustration behind the copy without changing the boats' layout.
    art.style.top = `${-host.offsetTop}px`
    scene.style.setProperty('--about-sky-height', `${skyHeight}px`)
    scene.setAttribute('viewBox', `0 ${-skyHeight} ${width} ${lakeHeight + skyHeight}`)
    sky.setAttribute('y', `${-skyHeight}`)
    sky.setAttribute('height', `${skyHeight}`)
    // End in the same deep blue as the wave leading into Tracks at every viewport size.
    lakeGradient.setAttribute('y2', `${lakeHeight - 158}`)
  }
  function syncMotion() {
    if (destroyed) return
    art.dataset.motion = visible && pageActive && !document.hidden && !reducedMotion.matches ? 'active' : 'paused'
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false
    syncMotion()
  })
  observer.observe(art)
  const layoutObserver = new ResizeObserver(syncLayout)
  layoutObserver.observe(section)
  compact.addEventListener('change', syncLayout, { signal })
  reducedMotion.addEventListener('change', syncMotion, { signal })
  document.addEventListener('visibilitychange', syncMotion, { signal })
  window.addEventListener('pagehide', () => { pageActive = false; syncMotion() }, { signal })
  window.addEventListener('pageshow', () => { pageActive = true; syncMotion() }, { signal })
  syncLayout()
  syncMotion()

  return {
    destroy() {
      if (destroyed) return
      destroyed = true
      events.abort()
      observer.disconnect()
      layoutObserver.disconnect()
      art.remove()
    },
  }
}
