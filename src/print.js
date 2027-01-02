import { $, lessonBody, lessonIcon } from './ui.js'
export function preparePrint(course, content) {
  const root = $('printAll')
  if (!content) {
    root.innerHTML = $('content').innerHTML
  } else {
    const refs = new Map()
    const pages = course.modules.map((unit, i) => {
      for (const ref of unit.refs) refs.set(ref.url, ref)
      const color = 'course' + (unit.number % 4)
      return (
        `<section class="lessonTop ${color}"><div><span class="label">第 ${unit.number} 课</span><h2>${unit.title}</h2><p>${unit.goal}</p></div>${lessonIcon(course, unit)}</section>` +
        unit.chapters
          .map(
            (ch, j) =>
              `<article class="pane step ${color}"><h3><span class="num">${unit.number}.${j + 1}</span>${ch.title}</h3>${lessonBody(course, i, j, content)}</article>`,
          )
          .join('')
      )
    })
    const bibliography = refs.size
      ? `<h2>教学参考资料</h2><ol class="refs">${[...refs.values()].map((r) => `<li><a href="${r.url}">${r.name}</a> ${r.description || ''}</li>`).join('')}</ol>`
      : ''
    root.innerHTML = `<h2>${course.name} · 完整教案</h2>${content.printIntro}${pages.join('')}${bibliography}`
    content.activities.preparePrint?.(root)
  }
  root.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'))
  root.querySelectorAll('details').forEach((e) => (e.open = true))
  root.querySelectorAll('select').forEach((e) => {
    if (/^(grade|quality)/.test(e.dataset.save)) e.replaceWith('＿ / 2')
  })
  root
    .querySelectorAll('textarea')
    .forEach((e) => e.replaceWith(document.createElement('br'), e.placeholder))
}
