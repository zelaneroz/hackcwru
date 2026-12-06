import './cleveland-journey.css'

let instance = 0

/** One responsive landscape carries the landmarks and schedule down the same road. */
export function mountClevelandJourney(host: HTMLElement): { destroy(): void } {
  const prefix = `cleveland-journey-${++instance}`
  const scene = document.createElement('div')
  scene.className = 'cleveland-journey-scene'
  scene.setAttribute('aria-hidden', 'true')
  host.prepend(scene)
  let frame = 0
  let destroyed = false

  function draw() {
    frame = 0
    if (destroyed) return
    const bounds = host.getBoundingClientRect()
    const width = bounds.width
    const height = bounds.height
    if (!width || !height) return
    const grid = host.querySelector('.tracks-landmarks-grid')
    const horizon = Math.max(340, (grid?.getBoundingClientRect().top ?? bounds.top + 420) - bounds.top - 40)
    const center = width / 2
    const depth = Math.max(1, height - horizon)
    const point = (x: number, t: number) => `${(center + x * width * t).toFixed(2)},${(horizon + depth * t).toFixed(2)}`
    const band = (left: number, right: number, start = 0, end = 1) =>
      `${point(left, start)} ${point(right, start)} ${point(right, end)} ${point(left, end)}`
    const dashes = [.014, .03, .055, .09, .14, .21, .3, .42, .56, .73, .92]
      .flatMap(start => [-.2, .2].map(lane => `<polygon points="${band(lane - .0018, lane + .0018, start, Math.min(1, start + .006 + start * .08))}"/>`)).join('')
    const treeScale = Math.max(.42, width / 1500)
    const trees = [[.025, .36, .55], [.975, .43, .65], [-.01, .64, 1], [1.02, .73, 1.15], [.02, .94, 1.5], [1.015, .98, 1.7]]
      .map(([x, distance, size]) => `<use href="#${prefix}-tree" transform="translate(${x! * width} ${horizon + depth * distance!}) scale(${treeScale * size!})"/>`).join('')

    scene.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" fill="none">
      <defs>
        <linearGradient id="${prefix}-sky" x1="0" y1="280" x2="0" y2="${horizon + 70}" gradientUnits="userSpaceOnUse"><stop stop-color="#e7eee5"/><stop offset="1" stop-color="#d5e2d1"/></linearGradient>
        <linearGradient id="${prefix}-grass" x1="0" y1="${horizon}" x2="0" y2="${height}" gradientUnits="userSpaceOnUse"><stop stop-color="#91aa7b"/><stop offset=".55" stop-color="#7c9b63"/><stop offset="1" stop-color="#658652"/></linearGradient>
        <linearGradient id="${prefix}-road" x1="0" y1="${horizon}" x2="0" y2="${height}" gradientUnits="userSpaceOnUse"><stop stop-color="#7c8a89"/><stop offset=".35" stop-color="#697777"/><stop offset="1" stop-color="#424f54"/></linearGradient>
        <g id="${prefix}-tree"><path d="M-6-61H6V0H-6Z" fill="#6f7760"/><path d="M0-141C-33-140-50-117-48-97-74-86-67-49-40-46-25-27 18-29 31-44 65-43 78-76 57-95 59-125 35-146 0-141Z" fill="#4e7256"/><path d="M-27-128C-43-119-48-105-46-94-66-83-60-57-41-52-26-43-3-47 8-59-11-59-18-74-14-87-37-88-43-109-27-128Z" fill="#648565"/></g>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#${prefix}-sky)"/>
      <path d="M0 ${horizon + 5}Q${width * .12} ${horizon - 74} ${width * .27} ${horizon - 18}T${width * .5} ${horizon - 5}Q${width * .64} ${horizon - 55} ${width * .78} ${horizon - 16}T${width} ${horizon - 32}V${horizon + 90}H0Z" fill="#a7bbb0"/>
      <path d="M0 ${horizon + 35}Q${width * .23} ${horizon - 24} ${center} ${horizon}Q${width * .76} ${horizon - 20} ${width} ${horizon + 14}V${height}H0Z" fill="url(#${prefix}-grass)"/>
      <path d="M0 ${horizon + depth * .11}Q${width * .2} ${horizon + 18} ${center} ${horizon}L${width * .12} ${height}H0Z" fill="#9ab37d" opacity=".3"/>
      <path d="M${width} ${horizon + depth * .1}Q${width * .79} ${horizon + 20} ${center} ${horizon}L${width * .87} ${height}H${width}Z" fill="#537d52" opacity=".13"/>
      <polygon points="${band(-.423, .423)}" fill="#a6af9d"/>
      <polygon points="${band(-.4, .4)}" fill="url(#${prefix}-road)"/>
      <g fill="#f2eed9"><polygon points="${band(-.392, -.388)}"/><polygon points="${band(.388, .392)}"/></g>
      <g fill="#efcf79"><polygon points="${band(-.006, -.0014)}"/><polygon points="${band(.0014, .006)}"/></g>
      <g fill="#f4f0dc">${dashes}</g>
      <path d="M${point(-.28, .4)}L${point(-.28, 1)}M${point(.28, .4)}L${point(.28, 1)}" stroke="#243d45" stroke-width="1.5" opacity=".12"/>
      ${trees}
    </svg>`
  }

  function scheduleDraw() {
    if (!destroyed && !frame) frame = requestAnimationFrame(draw)
  }
  const resize = new ResizeObserver(scheduleDraw)
  resize.observe(host)
  const grid = host.querySelector('.tracks-landmarks-grid')
  if (grid) resize.observe(grid)
  draw()
  return {
    destroy() {
      destroyed = true
      resize.disconnect()
      cancelAnimationFrame(frame)
      scene.remove()
    },
  }
}
