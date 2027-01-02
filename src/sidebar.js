// Desktop reading preferences are independent of course progress and the mobile drawer.
const storageKey = 'ai-classroom-sidebar-v1'
const settings = { collapsed: false, width: null }
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  settings.collapsed = saved?.collapsed === true
  if (Number.isFinite(saved?.width)) settings.width = saved.width
} catch {
  // Browsers with storage disabled still keep preferences during this session.
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(settings))
  } catch {
    // Persistence is optional.
  }
}

export function mountSidebar(revealCurrent) {
  const sidebar = document.getElementById('desktopOutline')
  const shell = sidebar.closest('.classroom')
  const grip = document.getElementById('outlineGrip')
  const collapse = document.getElementById('collapseOutline')
  const expand = document.getElementById('expandOutline')
  const min = 248
  let width, max, drag

  function resize() {
    const room = shell.clientWidth
    max = Math.max(min, Math.min(500, room - 560))
    const preferred = settings.width ?? Math.min(350, Math.max(302, room / 4))
    width = Math.round(Math.max(min, Math.min(max, preferred)))
    shell.style.setProperty('--outline-width', width + 'px')
    grip.setAttribute('aria-valuemin', min)
    grip.setAttribute('aria-valuemax', max)
    grip.setAttribute('aria-valuenow', width)
    grip.setAttribute('aria-valuetext', width + ' 像素')
  }
  function setWidth(value) {
    settings.width = value === null ? null : Math.min(max, Math.max(min, Math.round(value)))
    resize()
  }
  function toggle(collapsed) {
    settings.collapsed = collapsed
    shell.classList.toggle('outlineHidden', collapsed)
    if (!collapsed) revealCurrent()
    ;(collapsed ? expand : collapse).focus({ preventScroll: true })
    save()
  }
  shell.classList.toggle('outlineHidden', settings.collapsed)
  collapse.addEventListener('click', () => toggle(true))
  expand.addEventListener('click', () => toggle(false))

  grip.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 || drag) return
    event.preventDefault()
    grip.focus({ preventScroll: true })
    drag = { id: event.pointerId, x: event.clientX, width }
    grip.setPointerCapture(event.pointerId)
    shell.classList.add('resizingOutline')
  })
  grip.addEventListener('pointermove', (event) => {
    if (event.pointerId === drag?.id) setWidth(drag.width + event.clientX - drag.x)
  })
  grip.addEventListener('lostpointercapture', (event) => {
    if (event.pointerId !== drag?.id) return
    drag = null
    shell.classList.remove('resizingOutline')
    save()
  })
  grip.addEventListener('dblclick', () => {
    setWidth(null)
    save()
  })
  grip.addEventListener('keydown', (event) => {
    const steps = { ArrowLeft: width - 16, ArrowRight: width + 16, Home: min, End: max }
    if (!Object.hasOwn(steps, event.key)) return
    event.preventDefault()
    setWidth(steps[event.key])
    save()
  })
  resize()
  window.addEventListener('resize', resize)
  return () => window.removeEventListener('resize', resize)
}
