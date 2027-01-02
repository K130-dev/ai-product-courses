import { ic } from '../icons.js'
import { mountSidebar } from '../sidebar.js'
import { chapterPath } from '../library.js'
import { $, lessonIcon, lessonBody, url } from '../ui.js'

const outlines = new Map()
function outline(c, i, j) {
  if (!outlines.has(c.id)) outlines.set(c.id, { expanded: new Set(), scroll: 0 })
  const { expanded } = outlines.get(c.id)
  expanded.add(i)
  return `<nav id="courseOutline" aria-label="完整课程目录">
    <div class="outlineHeader between">
      <h2>课程目录</h2>
      <button type="button" id="toggleUnits">${expanded.size === c.modules.length ? '全部收起' : '全部展开'}</button>
      <button type="button" id="collapseOutline" aria-controls="desktopOutline" aria-expanded="true" aria-label="收起课程目录" title="收起课程目录">${ic('sidebar')}<span>收起目录</span></button>
      <button type="button" class="drawerClose" data-action="closeDialog" aria-label="关闭课程目录">${ic('close')}</button>
    </div>
    <div id="unitList">
    ${c.modules
      .map((unit, k) => {
        const open = expanded.has(k)
        return `<section class="outlineUnit ${k === i ? 'activeUnit' : ''}">
        <button class="unitToggle" aria-controls="chapters-${k}" aria-expanded="${open}" data-unit="${k}">
          ${lessonIcon(c, unit)}
          <span><small>第 ${unit.number} 课 · ${unit.chapters.length} 章</small><strong>${unit.title}</strong></span>
          ${ic('arrowDown')}
        </button>
        <div class="unitChapters" id="chapters-${k}" ${open ? '' : 'hidden'}>
          ${unit.chapters
            .map(
              (
                ch,
                n,
              ) => `<a href="#${chapterPath(c, k, n)}" ${k === i && n === j ? 'aria-current="page"' : ''}>
            <span>${unit.number}.${n + 1}</span><span>${ch.title}</span>${unit.assignment === n ? ic('note') : ''}
          </a>`,
            )
            .join('')}
        </div>
      </section>`
      })
      .join('')}
    </div>
    <div id="outlineGrip" role="separator" aria-label="调整课程目录宽度" aria-orientation="vertical" aria-controls="desktopOutline" title="拖动调整目录宽度，双击恢复默认宽度" tabindex="0"></div>
    <button class="backToCourse" data-action="go course/${c.id}">${ic('previous')} 返回课程介绍</button>
  </nav>`
}

export function mountOutline(course) {
  const nav = $('courseOutline'),
    list = $('unitList'),
    drawer = $('courseDrawer')
  const state = outlines.get(course.id)
  const mobile = matchMedia('(max-width: 900px)')
  const toggleAll = $('toggleUnits')
  function setExpanded(button, open) {
    const index = Number(button.dataset.unit)
    state.expanded[open ? 'add' : 'delete'](index)
    button.setAttribute('aria-expanded', String(open))
    $(button.getAttribute('aria-controls')).hidden = !open
  }
  nav.addEventListener('click', (e) => {
    const button = e.target.closest('.unitToggle')
    if (button) setExpanded(button, !state.expanded.has(Number(button.dataset.unit)))
    if (e.target.closest('#toggleUnits')) {
      const expand = state.expanded.size !== course.modules.length
      list.querySelectorAll('.unitToggle').forEach((b) => setExpanded(b, expand))
    }
    toggleAll.textContent = state.expanded.size === course.modules.length ? '全部收起' : '全部展开'
    if (e.target.closest('a')) {
      state.scroll = list.scrollTop
      if (drawer.open) drawer.close()
    }
  })
  function revealCurrent() {
    list.scrollTop = state.scroll
    const active = list.querySelector('[aria-current="page"]')
    if (!active || !active.offsetHeight) return
    const box = active.getBoundingClientRect(),
      bounds = list.getBoundingClientRect()
    if (box.top < bounds.top || box.bottom > bounds.bottom)
      list.scrollTop += box.top - bounds.top - (list.clientHeight - box.height) / 2
  }
  list.addEventListener('scroll', () => {
    state.scroll = list.scrollTop
  })
  function layout() {
    if (drawer.open) drawer.close()
    const host = mobile.matches ? drawer : $('desktopOutline')
    host.append(nav)
    if (!mobile.matches) revealCurrent()
  }
  const removeSidebar = mountSidebar(revealCurrent)
  layout()
  mobile.addEventListener('change', layout)
  $('contentsBtn').addEventListener('click', () => {
    drawer.showModal()
    revealCurrent()
  })
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) drawer.close()
  })
  return () => {
    if (!mobile.matches) state.scroll = list.scrollTop
    removeSidebar()
    mobile.removeEventListener('change', layout)
  }
}

export function classroom(c, i, j, content) {
  const m = c.modules[i],
    s = m.chapters[j],
    last = j === m.chapters.length - 1,
    assignment = m.chapters[m.assignment]
  return `<section class="classroom">
 <aside id="desktopOutline">${outline(c, i, j)}</aside>
 <dialog id="courseDrawer" aria-label="课程目录"></dialog>
 <div class="readingColumn">
 <div class="readingBar between">
 <button id="contentsBtn" aria-haspopup="dialog" aria-controls="courseDrawer">${ic('list')} 课程目录</button>
 <div class="readingPath"><button id="expandOutline" aria-controls="desktopOutline" aria-expanded="false" aria-label="展开课程目录" title="展开课程目录">${ic('sidebar')}展开目录</button><button data-action="go course/${c.id}" title="返回课程介绍">${c.name}</button>${ic('next')}<span>第 ${m.number} 课</span></div>
 <div class="lessonTools">
 ${assignment ? `<button id="assignmentBtn" data-action="assignment" ${j === m.assignment ? 'aria-current="page"' : ''}>${ic('note')}${assignment.type}</button>` : ''}
 <button id="filesBtn" data-action="panel" aria-haspopup="dialog">${ic('folder')} 本课材料</button>
 <button class="printLesson" data-action="printCourse" aria-label="打印讲义" title="打印讲义">${ic('print')}</button></div></div>
 <article class="step course${m.number % 4} lessonPage">
 <h3><span class="num">${m.number}.${j + 1}</span>${s.title}</h3>${lessonBody(c, i, j, content)}
 <div class="between bottomNav"><button class="outline" data-action="adjacent -1">${ic('prev')} ${j ? '上一章' : i ? '上一课' : '课程介绍'}</button>
 <button class="primary" data-action="adjacent 1">${last ? (i + 1 === c.modules.length ? '返回我的学习' : '进入下一课') : j + 1 === m.assignment ? assignment.type : '下一章'} ${ic('arrow')}</button></div></article></div></section>`
}
export function panel(course, moduleIndex) {
  const m = course.modules[moduleIndex]
  $('unitHeading').textContent = '第 ' + m.number + ' 课 · 本课材料'
  $('unitPanel').innerHTML =
    `<p class="minor">${m.files.length ? '点击文件名，下载到你的设备。' : '本课没有附加文件。'}</p>
 ${m.files.map(({ name, ext }, j) => `<button class="dl" data-action="getFile ${j}">${ic('file')}<span>${name} <small>${ext.toUpperCase()}</small></span>${ic('download')}</button>`).join('')}
 ${m.refs.length ? '<h3 class="refHeading">延伸阅读</h3>' : ''}${m.refs.map(({ name, url, description: hint }) => `<div class="refBlock"><a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a><p>${hint || ''}</p></div>`).join('')}`
  if (!$('unitDialog').open) $('unitDialog').showModal()
  $('unitDialog').scrollTop = 0
}

export function getFile(c, i, j) {
  const { path, name, ext } = c.modules[i].files[j]
  const a = document.createElement('a')
  a.download = name + '.' + ext
  a.href = url(c, path.split('/').map(encodeURIComponent).join('/'))
  document.body.append(a)
  a.click()
  a.remove()
}
