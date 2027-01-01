import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, rmSync, cpSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { collect } from '../scripts/content.mjs'
import { scaffold } from '../scripts/new-course.mjs'
import { library, position, chapterPath } from '../src/library.js'

function fixture(t) {
  const parent = mkdtempSync(join(tmpdir(), 'classroom-'))
  t.after(() => rmSync(parent, { recursive: true, force: true }))
  cpSync('courses/taobao-618', join(parent, 'taobao-618'), { recursive: true })
  return parent
}
function patch(path, modify) {
  const obj = JSON.parse(readFileSync(path, 'utf8'))
  modify(obj)
  writeFileSync(path, JSON.stringify(obj))
}
test('迁移后所有章节和材料可用，支持旧编号链接', (t) => {
  const [{ summary: c, bodies, copies }] = collect(fixture(t))
  assert.equal(Object.keys(bodies).length, 19)
  assert.equal(copies.length, 9)
  assert.equal(c.modules.length, 3)
  assert.equal(chapterPath(c, 1, 2), 'learn/taobao-618/merchant-activation/funnel')
  assert.deepEqual(position(c, '2', '3'), position(c, 'merchant-activation', 'funnel'))
  assert.match(bodies['product-images/brief'], /data-gallery/)
  assert.match(bodies['merchant-activation/funnel'], /id="chart"/)
  assert.match(bodies['merchant-activation/funnel'], /data-correct/)
})
test('自动发现课程，跳过草稿，练习和加入记录按课程分开', (t) => {
  const dir = fixture(t)
  const path = scaffold(dir, 'another-course', '第二课程')
  assert.throws(() => scaffold(dir, 'another-course', '重复标识'))
  assert.equal(collect(dir).length, 1)
  patch(join(path, 'course.json'), (m) => (m.draft = false))
  const [a, b] = collect(dir).map((c) => c.summary)
  const saved = new Map()
  const state = library({ getItem: (k) => saved.get(k), setItem: (k, v) => saved.set(k, v) })
  state.record(a).joined = true
  state.remember(a, 1, 2)
  assert.equal(state.record(b).joined, false)
  state.exercises(b).data.note = '独立记录'
  assert.equal(state.exercises(a).data.note, undefined)
  a.modules.reverse()
  a.modules[1].chapters.reverse()
  assert.equal(a.modules[1].chapters[state.record(a).chapter].id, 'funnel')
  assert.equal(b.modules.length, 1)
})
test('旧版记录和练习可读', (t) => {
  const [c] = collect(fixture(t))
  const state = library({
    getItem: (k) =>
      k === 'taobao618plan1' ? '{"brief":"杯子"}' : '{"taobao-618":{"joined":true,"lesson":2,"chapter":5}}',
  })
  assert.equal(state.record(c.summary).chapter, 5)
  assert.equal(state.exercises(c.summary).data.brief, '杯子')
})
test('缺失资料与重复章节在构建前报错', (t) => {
  const dir = fixture(t)
  const lesson = join(dir, 'taobao-618/lessons/product-images/lesson.json')
  patch(lesson, (u) => (u.materials[0].file = 'missing.txt'))
  assert.throws(() => collect(dir), /missing.txt/)
  patch(lesson, (u) => u.chapters.push(u.chapters[0]))
  assert.throws(() => collect(dir), /重复/)
})
