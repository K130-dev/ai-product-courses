import { url } from './ui.js'
import { csvText, downloadText } from './download.js'

// All cells, including raw customer comments, are plain text.
function element(parent, tag, text = '') {
  const el = document.createElement(tag)
  el.textContent = text
  parent.append(el)
  return el
}
function select(parent, label, first, values) {
  const el = element(parent, 'select')
  el.setAttribute('aria-label', label)
  el.add(new Option(first, ''))
  for (const value of values) el.add(new Option(value, value))
  return el
}

export function mountDataset(el, course, dataset, { data, save }, options) {
  const { name, path, rows, columns, filters, tags } = dataset
  const head = element(el, 'div')
  head.className = 'between'
  element(head, 'strong', name)
  const link = element(head, 'a', '下载原始 CSV ↓')
  link.download = name + '.csv'
  link.href = url(course, path.split('/').map(encodeURIComponent).join('/'))
  const tools = element(el, 'div')
  tools.className = 'dataTools'
  const query = element(tools, 'input')
  query.type = 'search'
  query.placeholder = '搜索编号或关键词'
  query.setAttribute('aria-label', query.placeholder)
  const selectors = filters.map((key) => {
    const index = columns.indexOf(key)
    const values = new Set(rows.map((row) => row[index]).filter(Boolean))
    return [index, select(tools, key, '全部' + key, values)]
  })
  const tag = tags && select(tools, '筛选标签', '全部标签', ['待标注', ...tags])
  const count = element(tools, 'span')
  count.setAttribute('aria-live', 'polite')
  const wrapper = element(el, 'div')
  wrapper.className = 'tablewrap'
  wrapper.tabIndex = 0
  const table = element(wrapper, 'table')
  const tr = table.createTHead().insertRow()
  for (const column of columns) element(tr, 'th', column)
  if (tags) element(tr, 'th', '主标签')
  const body = table.createTBody()
  const key = (row) => 'tag:' + el.dataset.dataset + ':' + row[0]
  const entries = rows.map((row) => {
    const line = body.insertRow()
    for (const value of row) {
      const cell = line.insertCell()
      cell.textContent = value
      if (value.length > 12) cell.className = 'dataText'
    }
    if (tags) {
      const input = select(line.insertCell(), row[0] + ' 主标签', '待标注', tags)
      input.value = data[key(row)] || ''
      input.addEventListener(
        'change',
        () => {
          data[key(row)] = input.value
          save()
          update()
        },
        options,
      )
    }
    return { row, line, text: row.join(' ').toLowerCase() }
  })
  const footer = element(el, 'div')
  footer.className = 'between'
  const summary = element(footer, 'span')
  if (tags) {
    const button = element(footer, 'button', '导出全部标注 CSV')
    button.className = 'outline'
    button.addEventListener(
      'click',
      () => {
        const result = [[...columns, '主标签'], ...rows.map((row) => [...row, data[key(row)] || ''])]
        downloadText(name + '-标注.csv', csvText(result), 'text/csv')
      },
      options,
    )
  }
  function update() {
    const search = query.value.toLowerCase().trim()
    const visible = entries
      .filter(({ row, line, text }) => {
        line.hidden =
          !text.includes(search) ||
          selectors.some(([index, s]) => s.value && row[index] !== s.value) ||
          Boolean(tag?.value && tag.value !== (data[key(row)] || '待标注'))
        return !line.hidden
      })
      .map((x) => x.row)
    count.textContent = visible.length + ' / ' + rows.length + ' 条'
    summary.textContent = visible.length ? '' : '没有匹配记录，请调整筛选条件。'
    if (tags && visible.length) {
      const counts = new Map()
      for (const row of visible) {
        const label = data[key(row)] || '待标注'
        counts.set(label, (counts.get(label) || 0) + 1)
      }
      summary.textContent = '当前记录  ·  ' + [...counts].map(([k, v]) => k + ' ' + v).join('  /  ')
    }
    el.dispatchEvent(
      new CustomEvent('rowschange', {
        bubbles: true,
        detail: visible.map((row) => Object.fromEntries(columns.map((k, i) => [k, row[i]]))),
      }),
    )
  }
  tools.addEventListener(
    'input',
    () => {
      wrapper.scrollTop = 0
      update()
    },
    options,
  )
  update()
}
