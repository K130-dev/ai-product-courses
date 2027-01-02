import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { collect } from '../scripts/content.mjs'
import { scaffold } from '../scripts/new-course.mjs'
import { csvText } from '../src/download.js'
import { independent, counts, percent } from '../courses/taobao-ai-images/activities/metrics.js'
import { samples } from '../courses/taobao-ai-images/activities/audit.js'
import { parse } from 'csv-parse/sync'

const course = collect('courses').find((c) => c.summary.id === 'taobao-ai-images')
function records(id) {
  const { columns, rows } = course.datasets[id]
  return rows.map((row) => Object.fromEntries(columns.map((col, i) => [col, row[i]])))
}
test('课程正文与材料清单一致，目录不携带原始样本', () => {
  assert.doesNotMatch(JSON.stringify(course.summary), /"rows":/)
  const text = Object.values(course.bodies).join('\n')
  assert.doesNotMatch(text, /同学|学生|同伴|作业|data-correct|data-timer|讲师提示/)
  for (const [id, dataset] of Object.entries(course.datasets)) {
    assert.ok(text.includes('data-dataset="' + id + '"'))
    assert.ok(course.copies.includes(dataset.path))
  }
  assert.equal(new Set(samples.map((s) => s.id)).size, 21)
  assert.deepEqual(
    parse(readFileSync(join(course.dir, 'lessons/product-images/materials/revision-log.csv')), {
      bom: true,
    })
      .slice(1)
      .map((row) => row[0]),
    samples.map((s) => s.id),
  )
})
test('目标池、入口去重与复盘一致', () => {
  const users = records('users')
  assert.equal(users.length, 240)
  assert.deepEqual(
    ['未尝试', '尝试未采用', '持续使用', '沉默'].map(
      (stage) => users.filter((u) => u.用户阶段 === stage).length,
    ),
    [120, 36, 48, 36],
  )
  const weekly = records('weekly')
  for (const w of [weekly.at(0), weekly.at(-1)]) {
    const channels = records('channels').filter((c) => c.周期 === w.周期)
    for (const [col, metric] of [
      ['曝光店铺', '入口曝光'],
      ['开始店铺', '开始使用'],
    ]) {
      assert.equal(
        channels.reduce((n, c) => n + Number(c[col]), 0),
        Number(w[metric]),
      )
    }
  }
  assert.deepEqual(
    weekly.map((w) => (w.开始使用 * 100) / w.目标店铺),
    [16, 14.25, 12.5, 10],
  )
  assert.equal(records('followup')[1].开始使用, '1440')
})
test('工单清洗、首用漏斗及七日采用按店铺复算', () => {
  const pilot = records('pilot')
  const valid = records('feedback').filter(
    (row) => row.原话 && row.日期 <= '10-06' && pilot.some((u) => u.商家 === row.商家),
  )
  assert.equal(valid.length, 32)
  assert.equal(new Set(valid.map((row) => row.商家)).size, 28)
  assert.deepEqual(counts(pilot), [60, 48, 40, 34, 21])
  assert.deepEqual(counts(pilot.filter((row) => row.设备 === '手机')), [33, 27, 22, 18, 9])
  const adopted = records('adoption')
  assert.deepEqual(
    adopted.map((row) => row.商家).sort(),
    pilot
      .filter(independent)
      .map((row) => row.商家)
      .sort(),
  )
  assert.equal(adopted.filter((row) => row.首次采用距曝光小时).length, 14)
  assert.equal(adopted.filter((row) => row.七日内再用 === '1').length, 6)
  const saved = pilot.find(independent)
  assert.ok(independent({ ...saved, 保存用时秒: '600' }))
  for (const change of [
    { 保存用时秒: '' },
    { 保存用时秒: '601' },
    { 提示次数: '1' },
    { 终审: '驳回' },
    { 保存: '0' },
  ])
    assert.equal(independent({ ...saved, ...change }), false)
  assert.equal(percent(0, 0), '—')
})
test('复测按版本与设备复算，分组结果与汇总口径对应', () => {
  const retest = records('retest')
  assert.equal(new Set(retest.map((row) => row.商家)).size, 80)
  for (const [version, expected] of [
    [
      'v1',
      [
        [30, 12],
        [10, 9],
      ],
    ],
    [
      'v2',
      [
        [10, 3],
        [30, 24],
      ],
    ],
  ]) {
    const group = retest.filter((r) => r.版本 === version)
    assert.deepEqual(
      ['手机', '电脑'].map((device) => {
        const rows = group.filter((r) => r.设备 === device)
        return [rows.length, rows.filter(independent).length]
      }),
      expected,
    )
    const report = records('followup').find((r) => r.统计范围.endsWith(version))
    assert.equal(group.length, +report.开始使用)
    assert.equal(group.filter((r) => r.保存 === '1').length, +report.保存成功)
    assert.equal(group.filter(independent).length, +report.独立合格)
  }
  assert.deepEqual(
    retest.filter((r) => r.终审 === '驳回').map((r) => r.商家),
    ['R009', 'R043', 'R049'],
  )
  assert.equal(
    records('outcomes').reduce((n, r) => n + Number(r.分配店数), 0),
    760,
  )
})
test('其他课程也可插入 CSV，校验表头、标签、编号与引用', (t) => {
  const parent = mkdtempSync(join(tmpdir(), 'operations-'))
  t.after(() => rmSync(parent, { recursive: true, force: true }))
  const coursePath = scaffold(parent, 'other', '产品数据')
  const meta = join(coursePath, 'course.json')
  writeFileSync(meta, JSON.stringify({ ...JSON.parse(readFileSync(meta)), draft: false }))
  const dir = join(coursePath, 'lessons/intro')
  const lesson = join(dir, 'lesson.json')
  const config = JSON.parse(readFileSync(lesson))
  const dataset = { id: 'tickets', filters: ['渠道'], tags: ['跟进'] }
  config.materials = [{ name: '明细', file: 'tickets.csv', dataset }]
  const file = join(dir, 'materials/tickets.csv')
  const chapter = join(dir, 'chapters/overview.md')
  const build = () => {
    writeFileSync(lesson, JSON.stringify(config))
    return collect(parent)[0]
  }
  writeFileSync(chapter, '{{dataset:tickets}}')
  writeFileSync(file, '编号,渠道\n1,客服\n1,回访')
  assert.throws(build, /首列编号/)
  writeFileSync(file, '编号,渠道,内容\n1,客服,"一,二\n三"')
  assert.equal(build().datasets.tickets.rows[0][2], '一,二\n三')
  dataset.filters = ['缺列']
  assert.throws(build, /筛选列/)
  dataset.filters = []
  dataset.tags = ['重复', '重复']
  assert.throws(build, /标签/)
  delete dataset.tags
  writeFileSync(chapter, '{{dataset:missing}}')
  assert.throws(build, /未找到/)
})
test('标注导出保留引号、换行并避免表格公式执行', () => {
  assert.deepEqual(parse(csvText([['a,"b"\n', '  =2+1']])), [['a,"b"\n', "'  =2+1"]])
})
