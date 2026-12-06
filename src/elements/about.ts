import { aboutStats } from '../data/site-data'
import { renderAboutBoats } from './about-boats'

/** Simple vector statistic boats set against a pixel-art Lake Erie sunset. */
export function mountAbout(host: HTMLElement): { destroy(): void } {
  const art = document.createElement('div')
  art.className = 'about-boardwalk'
  art.dataset.motion = 'paused'
  art.setAttribute('role', 'group')
  art.setAttribute('aria-label', `Four boats on Lake Erie at sunset display HackCWRU statistics: ${aboutStats.hackers} hackers, ${aboutStats.prizes} in prizes, ${aboutStats.projects} projects built, and ${aboutStats.institutions} institutions represented. A pixel sunset reflects across the water beside a small wooden landing and Lake Erie sign.`)
  art.innerHTML = `
    <svg class="about-boardwalk-scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 700" role="group" aria-label="HackCWRU statistics" focusable="false">
      <defs>
        <linearGradient id="about-upper-sunset" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#cda3b8"/><stop offset=".24" stop-color="#cda3b8"/>
          <stop offset=".24" stop-color="#dfadb2"/><stop offset=".5" stop-color="#dfadb2"/>
          <stop offset=".5" stop-color="#edbaaf"/><stop offset=".76" stop-color="#edbaaf"/>
          <stop offset=".76" stop-color="#f5c9ad"/>
        </linearGradient>
        <path id="about-sign-lettering" d="M-94 6Q0-10 94 6"/>
        <pattern id="about-sunset-ripples" width="272" height="112" patternUnits="userSpaceOnUse">
          <path d="M12 24h28v4h28v-4h24m80 51h32v4h20M106 100h36" fill="none" stroke="#c8d9e4" stroke-width="3"/>
        </pattern>
        <pattern id="about-sunset-planks" width="180" height="28" patternUnits="userSpaceOnUse">
          <rect width="180" height="28" fill="#d4aa8b"/>
          <path d="M0 1h180M90 0v28" stroke="#ac7b69" stroke-width="2"/>
        </pattern>
      </defs>
      <g aria-hidden="true" class="about-pixel-scenery" shape-rendering="crispEdges">
        <rect class="about-upper-sky" y="-400" width="1440" height="444" fill="url(#about-upper-sunset)"/>
        <g class="about-high-clouds" fill="#f7d9c6" opacity=".55">
          <path d="M1010 0h26v-14h44v-12h62v12h40V0h38v14h-210z"/>
          <path d="M1270 60h32V46h50V36h58v10h30v28h-170z"/>
        </g>
        <path d="M0 0h1440v44H0z" fill="#f5c9ad"/>
        <path d="M0 44h1440v50H0z" fill="#efb398"/>
        <path d="M0 94h1440v76H0z" fill="#e99b88"/>
        <g class="about-sunset">
          <path d="M966-24h108v12h24v18h18v24h12v58h-12v24h-18v18h-24v12H966v-12h-24v-18h-18V88h-12V30h12V6h18v-18h24z" fill="#ffe7a6"/>
          <path d="M916 73h208v7H916zm8 23h192v9H924zm18 24h156v10H942z" fill="#f5bb8d"/>
        </g>
        <g class="about-sunset-clouds" fill="#ca8f96">
          <path d="M130 46h32V32h50V22h70v10h58v14h46v12H130z"/>
          <path d="M1170 65h38V51h68v-9h64v13h38v16h48v12h-256z"/>
        </g>
        <path d="M0 153h46v-11h40v11h54v-18h30v18h46v-8h54v17H0zM1200 151h45v-12h38v12h57v-20h29v20h71v12h-240z" fill="#8b8199"/>
        <g class="about-lake-colors">
          <path d="M0 0h1440v210H0z" fill="#7f9eb8"/>
          <path d="M0 210h1440v220H0z" fill="#547d9f"/>
          <path d="M0 430h1440v850H0z" fill="#2d5e87"/>
        </g>
        <g class="about-sunset-reflection" fill="#efbd9f" opacity=".64">
          <path d="M965 172h112v6H965zm-26 27h151v5H939zm34 29h124v7H973zm-58 33h184v6H915zm31 37h162v5H946zm-48 36h204v7H898zm41 43h186v6H939zm-66 51h240v7H873zm35 58h196v6H908zm-50 64h280v5H858z"/>
        </g>
        <g class="about-water" opacity=".35">
          <rect class="about-ripples" x="-16" y="180" width="1480" height="1100" fill="url(#about-sunset-ripples)"/>
        </g>
        <g class="about-sunset-gulls" fill="none" stroke="#8b667d" stroke-width="3">
          <path d="M438 26v-5h8v-5h8v5h8v5m23 27v-4h6v-4h6v4h6v4"/>
        </g>
      </g>

      ${renderAboutBoats()}

      <g aria-hidden="true" class="about-landing" shape-rendering="crispEdges">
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
    sky.setAttribute('height', `${skyHeight + 44}`)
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
