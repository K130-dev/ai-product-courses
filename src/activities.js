import { mountDataset } from './datasets.js'
import { exportSheet } from './download.js'
import { $, toast } from './ui.js'
import { ic } from './icons.js'
let interval,
  deadline,
  running = '',
  seconds = {}
function pad(x) {
  return ('0' + x).slice(-2)
}
function mins(t) {
  return pad(Math.floor(t / 60)) + ':' + pad(t % 60)
}
function displayTimer(id) {
  const b = $(id)
  if (!b) return
  const v = seconds[id] ?? Number(b.dataset.sec),
    on = running === id
  b.classList.toggle('running', on)
  b.innerHTML =
    ic(on ? 'pause' : 'play') +
    mins(v) +
    ' ' +
    (on ? '暂停' : v === 0 ? '重新开始' : v === Number(b.dataset.sec) ? '计时' : '继续')
}
function pause() {
  if (running) {
    const id = running
    running = ''
    clearInterval(interval)
    displayTimer(id)
  }
}
function toggleTimer(id) {
  const on = running === id
  pause()
  if (on) return
  running = id
  seconds[id] = seconds[id] || Number($(id).dataset.sec)
  deadline = Date.now() + seconds[id] * 1000
  displayTimer(id)
  interval = setInterval(() => {
    seconds[id] = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
    displayTimer(id)
    if (!seconds[id]) {
      pause()
      toast('本轮计时结束')
    }
  }, 250)
}
function resetClock(id) {
  if (id === running) pause()
  delete seconds[id]
  displayTimer(id)
}
function updateGrade(el, strict = false) {
  const values = [...el.querySelectorAll('select')].map((v) => v.value),
    cnt = values.filter((v) => v !== '').length,
    total = values.reduce((s, v) => s + Number(v), 0)
  const info = el.querySelector('.result')
  let result = cnt === 4 ? '总分 ' + total + ' / 8 分' : '已评 ' + cnt + ' / 4 项'
  if (strict) {
    if (!el.querySelector('input').checked) result += '　真实性未确认，暂不交付'
    else if (cnt === 4) result += total >= 7 ? '　达到本次交付标准' : '　需要修改，优先检查低分项'
  } else if (cnt === 4) result += total === 8 ? '　四项均达标' : '　请对照未得满分的项目补充材料'
  info.textContent = result
}

export function mountActivities(course, lesson, chapter, content, values) {
  const { data, save } = values
  const root = $('content')
  const controller = new AbortController()
  const options = { signal: controller.signal }
  root.querySelectorAll('[data-recall]').forEach((el) => {
    const saved = data[el.dataset.recall]
    if (typeof saved === 'string' && saved.trim()) el.textContent = saved
    else el.classList.add('unsaved')
  })
  root.querySelectorAll('[data-save],[data-field]').forEach((e) => {
    const k = e.dataset.save || e.dataset.field
    if (data[k] !== undefined) {
      if (e.type === 'checkbox') e.checked = !!data[k]
      else e.value = data[k]
    }
  })
  root.querySelectorAll('.grade').forEach((e) => updateGrade(e))
  root.querySelectorAll('.timer').forEach((e) => displayTimer(e.id))
  root.addEventListener(
    'input',
    (e) => {
      const el = e.target,
        k = el.dataset.save || el.dataset.field
      if (!k) return
      data[k] = el.type === 'checkbox' ? el.checked : el.value
      save()
      if (el.closest('.grade')) updateGrade(el.closest('.grade'))
    },
    options,
  )
  root.addEventListener(
    'click',
    (e) => {
      const btn = e.target.closest('button')
      if (!btn) return
      if (btn.hasAttribute('data-export-sheet') && btn.closest('[data-sheet]')) exportSheet(btn, data)
      if (btn.hasAttribute('data-timer')) toggleTimer(btn.id)
      if (btn.hasAttribute('data-reset-clock')) resetClock(btn.parentElement.querySelector('.timer').id)
      if (!btn.hasAttribute('data-choice')) return
      const quiz = btn.closest('[data-correct]')
      const correct = quiz.dataset.correct === btn.dataset.choice
      quiz.querySelectorAll('[data-choice]').forEach((b) => {
        b.classList.remove('right', 'wrong')
        b.setAttribute('aria-pressed', b === btn)
      })
      btn.classList.add(correct ? 'right' : 'wrong')
      quiz.querySelector('.result').textContent =
        (correct ? '回答正确。' : '再想一想。') + quiz.querySelector('[data-feedback]').textContent
    },
    options,
  )
  content.activities.mount?.({ root, lesson, chapter, data, save, options, updateGrade, toast })
  root
    .querySelectorAll('[data-dataset]')
    .forEach((el) => mountDataset(el, course, content.datasets[el.dataset.dataset], values, options))
  return () => {
    controller.abort()
    pause()
    seconds = {}
  }
}
