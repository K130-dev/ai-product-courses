export function independent(row) {
  return (
    row.保存 === '1' &&
    row.终审 === '合格' &&
    row.提示次数 === '0' &&
    row.保存用时秒.trim() !== '' &&
    Number(row.保存用时秒) >= 0 &&
    Number(row.保存用时秒) <= 600
  )
}
export function counts(rows) {
  const count = (k) => rows.filter((row) => row[k] === '1').length
  return [rows.length, count('开始'), count('生成'), count('保存'), rows.filter(independent).length]
}
export const percent = (n, total) => (total ? ((100 * n) / total).toFixed(1) + '%' : '—')

export function updateMetrics(el, rows) {
  const box = el.nextElementSibling
  if (!box?.hasAttribute('data-metrics')) return
  if (el.dataset.dataset === 'pilot') {
    const labels = ['看到邀请', '开始作图', '完成生成', '保存文件', '独立合格']
    const values = counts(rows)
    box.innerHTML =
      values
        .map(
          (value, i) =>
            `<div class="bar"><i style="width:${rows.length ? percent(value, rows.length) : 0}"></i><span>${labels[i]}</span><b>${value} 家 · ${percent(value, rows.length)}</b></div>`,
        )
        .join('') +
      `<p>独立完成率（开始口径） ${percent(values[4], values[1])}　·　整体激活率 ${percent(values[4], rows.length)}</p>`
  }
  if (el.dataset.dataset === 'retest') {
    const versions = ['v1', 'v2'].map((v) => {
      const group = rows.filter((row) => row.版本 === v)
      const passed = group.filter(independent).length
      const errors = group.filter((row) => row.终审 === '驳回').length
      return `<tr><td>${v}</td><td>${group.length}</td><td>${passed} · ${percent(passed, group.length)}</td><td>${errors} · ${percent(errors, group.length)}</td></tr>`
    })
    box.innerHTML =
      '<table><thead><tr><th>版本</th><th>开始</th><th>独立合格</th><th>错图保存</th></tr></thead><tbody>' +
      versions.join('') +
      '</tbody></table>'
  }
}
