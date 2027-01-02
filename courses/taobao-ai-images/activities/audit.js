import batches from './batches.json' with { type: 'json' }
import { csvText, downloadText } from '../../../src/download.js'

export const samples = batches.flatMap((group) =>
  Array.from({ length: group.count }, (_, i) => ({
    group,
    id: group.id + String(i + 1).padStart(2, '0'),
    frame: group.start + i,
  })),
)

function photo(src, frame, alt, columns = 4, rows = 3) {
  const crop = document.createElement('div')
  crop.className = rows === 1 ? 'auditCrop portraitCrop' : 'auditCrop'
  const image = new Image()
  image.src = src
  image.alt = alt
  image.style.width = columns * 100 + '%'
  image.style.height = rows * 100 + '%'
  image.style.left = -(frame % columns) * 100 + '%'
  image.style.top = -Math.floor(frame / columns) * 100 + '%'
  crop.append(image)
  return crop
}

export function mountAudit(el, { data, save, options }) {
  const find = (sel) => el.querySelector(sel)
  const sources = [...el.querySelectorAll('a[download]')].map((a) => a.href)
  const samplePhoto = (s) => photo(sources[s.group.sheet], s.frame, s.id + ' 候选图')
  const verdict = find('[data-verdict]'),
    evidence = find('[data-evidence]')
  const read = (s) => data['audit:' + s.id] || {}
  const done = (s) => read(s).verdict && read(s).evidence?.trim()
  let active
  function refresh() {
    const total = samples.filter(done).length
    const count = (v) => samples.filter((s) => done(s) && read(s).verdict === v).length
    find('[data-progress]').textContent =
      '已记录 ' +
      total +
      ' / ' +
      samples.length +
      '　通过 ' +
      count('通过') +
      ' · 返工 ' +
      count('返工') +
      ' · 驳回 ' +
      count('驳回')
    for (const btn of el.querySelectorAll('[data-id]')) {
      const s = samples.find((s) => s.id === btn.dataset.id)
      btn.lastChild.textContent = s.id + ' · ' + (done(s) ? read(s).verdict : '待审')
    }
  }
  function show(sample) {
    active = sample
    const { group, id } = sample
    const thumbs = find('[data-thumbs]')
    if (thumbs.dataset.group !== group.id) {
      thumbs.dataset.group = group.id
      thumbs.replaceChildren()
      for (const s of samples.filter((s) => s.group === group)) {
        const btn = document.createElement('button')
        btn.dataset.id = s.id
        btn.append(samplePhoto(s), document.createElement('span'))
        thumbs.append(btn)
      }
    }
    for (const btn of el.querySelectorAll('[data-group-id],[data-id]'))
      btn.setAttribute('aria-pressed', btn.dataset.groupId === group.id || btn.dataset.id === id)
    find('[data-base]').replaceChildren(
      group.sheet === 0
        ? photo(sources[0], group.start - 1, group.label + '基准图')
        : photo(sources[2], 0, '单杯基准图', 3, 1),
    )
    const target = find('[data-sample]')
    target.replaceChildren(samplePhoto(sample))
    target.classList.toggle('copyZone', !!group.copy)
    target.nextElementSibling.textContent =
      id + ' · ' + group.label + (group.copy ? '（虚线左侧为标题区）' : '')
    find('[data-spec]').textContent = group.spec
    verdict.value = read(active).verdict || ''
    evidence.value = read(active).evidence || ''
    refresh()
  }
  for (const group of batches) {
    const button = document.createElement('button')
    button.dataset.groupId = group.id
    button.textContent = group.label
    find('[data-groups]').append(button)
  }
  el.addEventListener(
    'click',
    (e) => {
      const btn = e.target.closest('button')
      if (!btn) return
      const d = btn.dataset
      if (d.groupId) show(samples.find((s) => s.group.id === d.groupId))
      if (d.id) show(samples.find((s) => s.id === d.id))
      if ('next' in d) show(samples[(samples.indexOf(active) + 1) % samples.length])
      if ('exportAudit' in d) {
        const rows = samples.map((s) => [
          s.id,
          s.group.label,
          read(s).verdict || '待审',
          read(s).evidence || '',
          done(s) ? '已记录' : '待补充',
        ])
        downloadText(
          'AI商品图质量抽检.csv',
          csvText([['编号', '批次', '处置', '判断依据与处理动作', '状态'], ...rows]),
          'text/csv',
        )
      }
    },
    options,
  )
  el.addEventListener(
    'input',
    () => {
      data['audit:' + active.id] = { verdict: verdict.value, evidence: evidence.value }
      save()
      refresh()
    },
    options,
  )
  show(samples.find((s) => !done(s)) || samples[0])
}

export function printAudit(el) {
  const sources = [...el.querySelectorAll('a[download]')]
  el.replaceChildren()
  for (const [i, caption] of [
    '鞋履、箱包、灯具，每行依次为基准图与 01–03。',
    '陶瓷，按行从左至右为 D01–06 和 A01–06。',
  ].entries()) {
    const image = new Image()
    image.src = sources[i].href
    const p = document.createElement('p')
    p.textContent = caption
    el.append(p, image)
  }
}
