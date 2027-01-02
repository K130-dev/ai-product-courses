import { mountAudit, printAudit } from './activities/audit.js'
import { updateMetrics } from './activities/metrics.js'

export function mount(context) {
  const { root, options } = context
  root.querySelectorAll('[data-batch]').forEach((el) => mountAudit(el, context))
  root.addEventListener('rowschange', (e) => updateMetrics(e.target, e.detail), options)
}

export function preparePrint(root) {
  root.querySelectorAll('[data-batch]').forEach(printAudit)
}
