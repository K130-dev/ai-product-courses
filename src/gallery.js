import { $, photo } from './ui.js'
let current
export function initGallery(c, lesson) {
  current = lesson && c.lessonGallery ? { ...c, preview: c.lessonGallery } : c
  showAd = false
  syncCopy()
}
export function navigatePhoto(delta) {
  showPhoto(photoIndex + delta)
}
let photoIndex = 0,
  showAd = false
function syncCopy() {
  document.body.classList.toggle('withCopy', showAd)
  document.querySelectorAll('.copySwitch').forEach((btn) => {
    btn.textContent = showAd ? '隐藏活动文案' : '叠加活动文案'
    btn.setAttribute('aria-pressed', String(showAd))
  })
}
export function toggleCopy() {
  showAd = !showAd
  syncCopy()
}
export function showPhoto(i) {
  const images = current.preview
  photoIndex = (i + images.length) % images.length
  const item = images[photoIndex]
  $('photoTitle').textContent = (item.tag || '') + ' · ' + item.title
  $('photoView').innerHTML = photo(current, photoIndex)
  $('photoCaption').textContent = item.caption
  $('adToggle').hidden = !item.overlay
  $('pageCount').textContent = photoIndex + 1 + ' / ' + images.length
  syncCopy()
  if (!$('lightbox').open) $('lightbox').showModal()
}
$('lightbox').addEventListener('click', (e) => {
  if (e.target === $('lightbox')) $('lightbox').close()
})
$('lightbox').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showPhoto(photoIndex - 1)
  if (e.key === 'ArrowRight') showPhoto(photoIndex + 1)
})
