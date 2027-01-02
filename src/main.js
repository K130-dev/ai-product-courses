import { $, url, toast } from './ui.js'
import { chapterPath, position, library } from './library.js'
import { initGallery, navigatePhoto, showPhoto, toggleCopy } from './gallery.js'
import { catalogViews } from './pages/catalog.js'
import { classroom, mountOutline, panel, getFile } from './pages/classroom.js'
import { preparePrint } from './print.js'
import { mountActivities } from './activities.js'

const courses = window.catalogData
const loaded = (window.courseContent = new Map())
const pending = new Map()
const store = library(
  { getItem: (k) => localStorage.getItem(k), setItem: (k, v) => localStorage.setItem(k, v) },
  toast,
)
const views = catalogViews(courses, store.record)
let course,
  screen,
  moduleIndex,
  chapterIndex,
  content,
  unmount,
  version = 0

// Classic script chunks also work when a teacher opens the built site via file://.
function loadContent(c) {
  if (loaded.has(c.id)) return Promise.resolve(loaded.get(c.id))
  if (!pending.has(c.id)) {
    const task = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = url(c, c.bundle)
      script.onload = () => (loaded.has(c.id) ? resolve(loaded.get(c.id)) : reject(Error('未注册课程内容')))
      script.onerror = () => reject(Error('课程文件加载失败'))
      document.head.append(script)
    })
    pending.set(
      c.id,
      task.finally(() => pending.delete(c.id)),
    )
  }
  return pending.get(c.id)
}
function go(path) {
  const hash = '#' + path
  if (location.hash !== hash) {
    try {
      history.pushState({}, '', hash)
    } catch {
      location.hash = hash
      return
    }
  }
  render()
}
function openChapter(i, j) {
  go(chapterPath(course, i, j))
}
function adjacent(d) {
  const i = moduleIndex,
    j = chapterIndex + d,
    mods = course.modules
  if (j < 0) return i ? openChapter(i - 1, mods[i - 1].chapters.length - 1) : go('course/' + course.id)
  if (j >= mods[i].chapters.length) return i + 1 === mods.length ? go('mine') : openChapter(i + 1, 0)
  openChapter(i, j)
}
function enroll(id) {
  const c = courses.find((c) => c.id === id),
    r = store.record(c)
  const first = !r.joined
  r.joined = true
  if (store.persist() && first) toast('已加入「我的学习」 · 学习位置将保存在此浏览器')
  go(chapterPath(c, r.lesson, r.chapter))
}
function saveCourse(id) {
  const r = store.record(courses.find((c) => c.id === id))
  r.saved = !r.saved
  if (store.persist()) toast(r.saved ? '已收藏到「我的学习」' : '已取消收藏')
  if (screen === 'mine') return render()
  document.querySelectorAll('.saveCourse').forEach((b) => {
    if (b.dataset.id === id) {
      b.setAttribute('aria-pressed', r.saved)
      b.querySelector('span').textContent = r.saved ? '已收藏' : '收藏课程'
    }
  })
}
let targetedSection = '',
  anchorOffset = 0
function jump(id) {
  $(id)?.scrollIntoView({ block: 'start' })
  targetedSection = id
  anchorOffset = scrollY
  trackSection()
}
function trackSection() {
  if (screen !== 'course' || !document.querySelector('.jumpNav')) return
  let here = 'intro'
  for (const id of ['intro', 'syllabus', 'work', 'faq'])
    if ($(id).getBoundingClientRect().top <= 110) here = id
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 5) here = 'faq'
  if (Math.abs(scrollY - anchorOffset) > 3) targetedSection = ''
  if (targetedSection) here = targetedSection
  const nav = document.querySelector('.jumpNav')
  nav.classList.toggle('pinned', nav.getBoundingClientRect().top <= 1)
  nav.querySelectorAll('[data-to]').forEach((b) => b.classList.toggle('here', b.dataset.to === here))
}

async function render() {
  const token = ++version
  unmount?.()
  unmount = null
  content = null
  targetedSection = ''
  document.querySelectorAll('dialog[open]').forEach((d) => d.close())
  const [route, id, a, b] = location.hash.slice(1).split('/')
  const legacy = id && courses.find((c) => c.previousId === id)
  if (legacy && (route === 'learn' || route === 'course')) {
    history.replaceState({}, '', location.hash.replace('/' + id, '/' + legacy.id))
    return render()
  }
  course = courses.find((c) => c.id === id) || courses[0]
  const fromLink = position(course, a, b)
  screen = route === 'mine' || route === 'courses' ? route : 'course'
  if ((!route && courses.length > 1) || (id && course.id !== id)) screen = 'courses'
  if (route === 'learn' && id === course.id && store.record(course).joined && fromLink) {
    screen = 'learn'
    moduleIndex = fromLink.lesson
    chapterIndex = fromLink.chapter
  }
  $('catalogBtn').classList.toggle('at', screen === 'courses')
  $('myBtn').classList.toggle('at', screen === 'mine' || screen === 'learn')
  document.body.dataset.view = screen
  document.title =
    (screen === 'mine'
      ? '我的学习'
      : screen === 'courses'
        ? '全部课程'
        : screen === 'learn'
          ? course.modules[moduleIndex].chapters[chapterIndex].title
          : course.name) + ' · AI 实战课堂'
  const root = $('content')
  if (screen === 'learn') {
    if (!loaded.has(course.id)) root.innerHTML = '<p class="loadingState">正在加载课程…</p>'
    try {
      const bundle = await loadContent(course)
      if (token !== version) return
      content = bundle
      root.innerHTML = classroom(course, moduleIndex, chapterIndex, content)
      const m = course.modules[moduleIndex]
      const removeOutline = mountOutline(course)
      const removeActivities = mountActivities(
        course,
        m,
        m.chapters[chapterIndex],
        content,
        store.exercises(course),
      )
      unmount = () => {
        removeOutline()
        removeActivities()
      }
      store.remember(course, moduleIndex, chapterIndex)
    } catch (error) {
      if (token !== version) return
      console.error(error)
      root.innerHTML =
        '<div class="loadingState"><p>没有加载到本课内容，请检查网站文件是否完整。</p><button class="outline" data-action="retry">重新加载</button></div>'
    }
  } else root.innerHTML = screen === 'course' ? views.home(course) : views.catalog(screen === 'mine')
  initGallery(course, screen === 'learn')
  window.scrollTo(0, 0)
  trackSection()
}
const actions = {
  go,
  enroll,
  saveCourse,
  jump,
  toggleCopy,
  top: () => window.scrollTo(0, 0),
  retry: () => window.location.reload(),
  navigatePhoto: (d) => navigatePhoto(+d),
  showPhoto: (i) => showPhoto(+i),
  rotatePreview: (d) => views.rotatePreview(course, +d),
  openChapter: (i, j) => openChapter(+i, +j),
  adjacent: (d) => adjacent(+d),
  assignment: () => openChapter(moduleIndex, course.modules[moduleIndex].assignment),
  previousAssignment: () => openChapter(moduleIndex - 1, course.modules[moduleIndex - 1].assignment),
  panel: () => panel(course, moduleIndex),
  getFile: (j) => getFile(course, moduleIndex, +j),
  printCourse: () => window.print(),
  closeDialog: () => document.querySelector('dialog[open]')?.close(),
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-action]')
  if (!button) return
  const [action, ...args] = button.dataset.action.split(' ')
  if (Object.hasOwn(actions, action)) actions[action](...args)
})
$('unitDialog').addEventListener('click', (e) => {
  if (e.target === $('unitDialog')) $('unitDialog').close()
})
window.addEventListener('beforeprint', () => preparePrint(course, content))
window.addEventListener('afterprint', () => $('printAll').replaceChildren())
window.addEventListener('scroll', trackSection, { passive: true })
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.addEventListener('hashchange', render)
window.addEventListener('storage', (e) => {
  if (store.sync(e) && screen !== 'learn') render()
})
render()
