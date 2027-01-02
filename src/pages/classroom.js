import { ic } from '../icons.js'
import { $, lessonIcon, lessonBody, url } from '../ui.js'
export function classroom(course, moduleIndex, chapterIndex, content) {
  const c = course,
    i = moduleIndex,
    j = chapterIndex,
    m = c.modules[i],
    s = m.chapters[j],
    last = j === m.chapters.length - 1,
    assignment = m.chapters[m.assignment]
  return `<section class="wrap classroom">
 <div class="classTitle between"><button data-action="go course/${c.id}">${ic('previous')} 课程介绍</button><strong>${c.name}</strong><button data-action="printCourse">${ic('print')} 打印教案</button></div>
 <div class="lessonSwitcher" aria-label="选择课次" role="group">${c.modules.map((unit, k) => `<button class="lessonSwitch course${unit.number % 4} ${i === k ? 'chosen' : ''}" aria-pressed="${i === k}" data-action="${i === k && j === 0 ? 'panel 0' : `openChapter ${k} 0`}">${lessonIcon(c, unit)}<span><small>第 ${unit.number} 课</small><b>${unit.title}</b></span></button>`).join('')}</div>
 <div class="readingBar between">
 <button id="contentsBtn" data-action="panel 0" aria-haspopup="dialog">${ic('list')} 章节目录 <span>${j + 1} / ${m.chapters.length}</span> ${ic('arrowDown')}</button>
 <div class="lessonTools">
 ${assignment ? `<button id="assignmentBtn" data-action="assignment" ${j === m.assignment ? 'aria-current="page"' : ''}>${ic('note')}${assignment.type}</button>` : ''}
 <button id="filesBtn" data-action="panel 1" aria-haspopup="dialog">${ic('folder')} 本课材料</button></div></div>
 <article class="step course${m.number % 4} lessonPage">
 <h3><span class="num">${m.number}.${j + 1}</span>${s.title}</h3>${lessonBody(c, i, j, content)}
 <div class="between bottomNav"><button class="outline" data-action="adjacent -1">${ic('prev')} ${j ? '上一章' : i ? '上一课' : '课程介绍'}</button>
 <button class="primary" data-action="adjacent 1">${last ? (i + 1 === c.modules.length ? '返回我的学习' : '进入下一课') : j + 1 === m.assignment ? '总结与作业' : '下一章'} ${ic('arrow')}</button></div></article></section>`
}
export function panel(course, moduleIndex, chapterIndex, mode) {
  const i = moduleIndex,
    m = course.modules[i]
  $('unitHeading').textContent = '第 ' + m.number + ' 课　' + m.title
  $('unitPanel').innerHTML =
    `<div class="dialogTabs"><button class="${mode ? '' : 'active'}" data-action="panel 0">章节目录</button><button class="${mode ? 'active' : ''}" data-action="panel 1">本课材料</button></div></div>` +
    (mode
      ? `<p class="minor">${m.files.length ? '点击文件名，下载到你的设备。' : '本课没有附加文件。'}</p>
 ${m.files.map(({ name, ext }, j) => `<button class="dl" data-action="getFile ${j}">${ic('file')}<span>${name} <small>${ext.toUpperCase()}</small></span>${ic('download')}</button>`).join('')}
 ${m.refs.length ? '<h3 class="refHeading">延伸阅读</h3>' : ''}${m.refs.map(({ name, url, description: hint }) => `<div class="refBlock"><a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a><p>${hint || ''}</p></div>`).join('')}`
      : `<p class="minor">${m.goal}</p>${m.chapters.map((s, j) => `<button class="chapterRow ${j === chapterIndex ? 'readingNow' : ''}" data-action="openChapter ${i} ${j}"><span class="chNo">${m.number}.${j + 1}</span>${s.title}<small>${j === chapterIndex ? '当前章节' : s.type}</small>${ic('next')}</button>`).join('')}`)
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
