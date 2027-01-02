import { ic } from './icons.js'
export const $ = (id) => document.getElementById(id)
export const base = new URL('.', document.currentScript.src)
export const url = (c, path) => new URL('courses/' + c.id + '/' + path, base).href
export const asset = (c, name) => url(c, 'assets/' + encodeURIComponent(name))
let timeout
export function toast(text) {
  const box = $('toast')
  box.hidden = false
  box.textContent = text
  clearTimeout(timeout)
  timeout = setTimeout(() => (box.hidden = true), 2800)
}
export function lessonIcon(c, m) {
  return m.icon ? `<img class="art" src="${asset(c, m.icon)}" alt="">` : ic('book')
}
export function cover(c) {
  return c.cover
    ? `<img class="heroArt" src="${asset(c, c.cover)}" alt="${c.name}">`
    : `<div class="fallback">${ic('book')}</div>`
}
export function headline(c) {
  if (!c.highlight) return c.name
  return c.name.replace(
    c.highlight,
    `<em>${c.highlight}<svg viewBox="0 0 100 12" fill="none"><path d="M3 9Q47 0 97 6M15 11Q46 6 87 8" stroke="#ff701d" stroke-width="2.6" stroke-linecap="round"/></svg></em>`,
  )
}
export function lessonBody(c, i, j, content) {
  const unit = c.modules[i]
  return content.bodies[unit.id + '/' + unit.chapters[j].id]
    .replaceAll('{{assets}}', url(c, 'assets/'))
    .replaceAll('<div data-gallery></div>', () => gallery(c))
    .replaceAll('<summary>讲师提示与追问', '<summary>' + ic('bulb') + '讲师提示与追问')
    .replaceAll('<div class="exercise"><h4>', '<div class="exercise"><h4>' + ic('note'))
}
export function photo(c, i) {
  const item = c.preview[i],
    crop = item.frame == null ? '' : 'crop crop' + item.frame
  return `<span class="photo ${crop}${item.square ? ' square' : ''}"><img src="${asset(c, item.file)}" alt="${item.alt}" draggable="false">${item.overlay ? '<span class="adcopy">' + item.overlay.join('<br>') + '</span>' : ''}</span>`
}
export function gallery(course) {
  const c = course.lessonGallery ? { ...course, preview: course.lessonGallery } : course
  return `<div class="gallery">${c.preview.map(({ tag, title, caption }, i) => `<figure><button class="zoom" data-action="showPhoto ${i}" aria-label="放大查看${title}">${photo(c, i)}<span class="enlarge" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></span></button><figcaption><h4><small>${tag || ''}</small>${title}</h4><p>${caption}</p></figcaption></figure>`).join('')}</div>
 <div class="galleryTools"><span class="minor">${c.galleryNote || '点击图片可放大'}</span>${c.preview.some((x) => x.overlay) ? '<button class="outline copySwitch" aria-pressed="false" data-action="toggleCopy">叠加活动文案</button>' : ''}</div>`
}
