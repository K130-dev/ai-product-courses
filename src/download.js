export function downloadText(name, text, type = 'text/plain') {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(['\ufeff', text], { type: type + ';charset=utf-8' }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}

export function csvText(rows) {
  function cell(value) {
    const text = String(value)
    const safe = /^\s*[=+@-]/.test(text) ? "'" + text : text
    return '"' + safe.replaceAll('"', '""') + '"'
  }
  return rows.map((row) => row.map(cell).join(',')).join('\r\n')
}

export function exportSheet(button, data) {
  const title = button.dataset.exportSheet
  const lines = [title]
  for (const field of button.closest('[data-sheet]').querySelectorAll('[data-save],[data-field]')) {
    const value = data[field.dataset.save || field.dataset.field]
    const label = field.closest('label').textContent.trim()
    lines.push(
      field.type === 'checkbox' ? (value ? '☑ ' : '□ ') + label : label + '\n' + (value || '（未填写）'),
    )
  }
  downloadText(title + '.txt', lines.join('\n\n'))
}
