import prompts from './lessons/product-images/activities/prompts.json'
import qa from './lessons/project-review/activities/questions.json'
const { rules, lights, scenes, restrict } = prompts
const $ = (id) => document.getElementById(id)
let idx = 0
const p = (value) => '<p>' + value + '</p>'
const fold = (title, body) =>
  `<details class="answer"><summary>${title}</summary><div>${body}</div></details>`
const promptText = (s, l) => [rules, scenes[s], lights[l], restrict].join('')
function pick(btn, i) {
  btn.parentNode.querySelectorAll('button').forEach((b) => {
    b.classList.remove('wrong', 'right')
    b.setAttribute('aria-pressed', b === btn)
  })
  btn.classList.add(i === 1 ? 'right' : 'wrong')
  btn.parentNode.nextElementSibling.textContent = [
    '再看正面。两朵花改变了实际商品图案。请找只有一朵笑脸花的版本。',
    '选对了。单杯、单把手、单朵花，没有额外配件。早餐食物退到后景，不抢主体。',
    '留意杯底。多出的配套托碟容易被理解为随杯赠送，商家只卖一只杯子。',
  ][i]
}
function question(i) {
  const q = qa[i]
  return `<div class="minor">第 ${i + 1} / ${qa.length} 题</div><div class="interview">${q[0]}</div>${fold('面试官参考与追问', p('<b>看什么　</b>' + q[1]) + p('<b>回答示例　</b>' + q[2]) + p('<b>继续追问　</b>' + q[3]))}`
}
function turn(d) {
  idx = (idx + (d || 1 + Math.floor(Math.random() * (qa.length - 1))) + qa.length) % qa.length
  $('question').innerHTML = question(idx)
}
async function copyPrompt(toast) {
  const text = $('promptText').textContent
  try {
    await navigator.clipboard.writeText(text)
    toast('已复制场景描述')
  } catch {
    const r = document.createRange()
    r.selectNodeContents($('promptText'))
    const sel = getSelection()
    sel.removeAllRanges()
    sel.addRange(r)
    try {
      if (document.execCommand('copy')) return toast('已复制场景描述')
    } catch {}
    toast('已选中描述，请手动复制')
  }
}
const inputFor = (k) => document.querySelector('#content [data-save="' + k + '"]')
function resetFunnel(data, save) {
  ;[100, 60, 45, 27].forEach((v, i) => {
    inputFor('funnel' + i).value = v
    data['funnel' + i] = String(v)
  })
  save()
  drawFunnel()
}
function drawFunnel() {
  const el = $('chart'),
    labels = ['看到邀请', '开始作图', '完成生成', '独立保存合格图']
  const vals = labels.map((_, i) => inputFor('funnel' + i).value)
  const v = vals.map(Number)
  if (
    vals.includes('') ||
    v.some((n, i) => n < 0 || n > 1e7 || !Number.isInteger(n) || (i > 0 && n > v[i - 1]))
  ) {
    el.textContent = '请填写 0 到 1000 万之间的整数，后一步人数不能多于前一步。'
    return
  }
  const pct = (a, b) => (b ? Number(((a / b) * 100).toFixed(1)) + '%' : '无分母')
  const gaps = v.slice(1).map((n, i) => v[i] - n),
    max = Math.max(...gaps)
  el.innerHTML =
    v
      .map(
        (n, i) =>
          `<div class="bar"><i style="width:${v[0] ? (n / v[0]) * 100 : 0}%"></i><span>${labels[i]}</span><b>${n} 人 · ${pct(n, v[0])}</b></div>`,
      )
      .join('') +
    `<p><b>使用率 ${pct(v[1], v[0])}　任务完成率 ${pct(v[3], v[1])}　整体激活率 ${pct(v[3], v[0])}</b></p><p>${
      max
        ? '人数减少最多的步骤为 ' +
          gaps
            .map((n, i) => (n === max ? labels[i] + ' → ' + labels[i + 1] : ''))
            .filter(Boolean)
            .join('、') +
          '，减少 ' +
          max +
          ' 人。'
        : '各环节人数相同。'
    } 条形长度按看到邀请的人数计算。</p>`
}
function updatePrompt() {
  $('promptText').textContent = promptText($('scene').value, $('light').value)
}

export function preparePrint(root) {
  root
    .querySelectorAll('[data-questions]')
    .forEach((el) => (el.innerHTML = qa.map((_, n) => question(n)).join('')))
}
export function mount({ root, options, data, save, toast, updateGrade }) {
  idx = 0
  if ($('question')) $('question').innerHTML = question(0)
  if ($('scene')) updatePrompt()
  if ($('quality')) updateGrade($('quality'), true)
  if ($('chart')) drawFunnel()
  root.addEventListener(
    'input',
    (e) => {
      const el = e.target
      if (el.closest('#quality')) updateGrade($('quality'), true)
      if (el.dataset.save?.startsWith('funnel')) drawFunnel()
      if (el === $('scene') || el === $('light')) updatePrompt()
    },
    options,
  )
  root.addEventListener(
    'click',
    (e) => {
      const btn = e.target.closest('button')
      if (!btn) return
      const d = btn.dataset
      if ('cup' in d) pick(btn, Number(d.cup))
      if ('copyPrompt' in d) copyPrompt(toast)
      if ('resetFunnel' in d) resetFunnel(data, save)
      if ('turn' in d) turn(Number(d.turn))
    },
    options,
  )
}
