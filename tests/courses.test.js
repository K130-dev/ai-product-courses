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
  cpSync('courses/taobao-ai-images', join(parent, 'taobao-ai-images'), { recursive: true })
  return parent
}
function patch(path, modify) {
  const obj = JSON.parse(readFileSync(path, 'utf8'))
  modify(obj)
  writeFileSync(path, JSON.stringify(obj))
}
test('迁移后所有章节和材料可用，支持旧编号链接', (t) => {
  const [{ summary: c, bodies, copies }] = collect(fixture(t))
  assert.equal(Object.keys(bodies).length, 24)
  assert.equal(copies.length, 23)
  assert.equal(c.modules.length, 4)
  assert.equal(chapterPath(c, 2, 3), 'learn/taobao-ai-images/merchant-activation/funnel')
  assert.deepEqual(position(c, '2', '3'), position(c, 'merchant-activation', 'funnel'))
  assert.match(bodies['orientation/background'], /productWalk/)
  assert.match(bodies['product-images/prompt'], /data-dataset="pilot"/)
  assert.match(bodies['merchant-activation/funnel'], /data-dataset="uat"/)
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
  state.remember(a, 2, 3)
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
  assert.equal(state.record(c.summary).lesson, 3)
  assert.equal(state.record(c.summary).chapter, 0)
  assert.equal(state.exercises(c.summary).data.brief, '杯子')
})
test('缺失资料与重复章节在构建前报错', (t) => {
  const dir = fixture(t)
  const lesson = join(dir, 'taobao-ai-images/lessons/product-images/lesson.json')
  patch(lesson, (u) => (u.materials[0].file = 'missing.txt'))
  assert.throws(() => collect(dir), /missing.txt/)
  patch(lesson, (u) => u.chapters.push(u.chapters[0]))
  assert.throws(() => collect(dir), /重复/)
})
test('双 11 课程分开使用公开预览和质检样本，保留原有学习记录', (t) => {
  const [{ summary: c, bodies }] = collect(fixture(t))
  assert.equal(c.faq.length, 2)
  assert.match(c.duration, /小时/)
  assert.deepEqual(
    c.preview.map((p) => p.tag),
    ['运动鞋', '帆布包', '台灯'],
  )
  assert.match(bodies['product-images/generation'], /data-batch/)
  assert.match(bodies['merchant-activation/campaign'], /退出规则/)
  assert.doesNotMatch(JSON.stringify(bodies), /618/)
  let value = JSON.stringify({ [c.previousId]: { joined: true, saved: true, lesson: 1, chapter: 3 } })
  const state = library({ getItem: () => value, setItem: (_, next) => (value = next) })
  assert.equal(state.record(c).saved, true)
  state.persist()
  assert.equal(JSON.parse(value)[c.id].chapter, 4)
  assert.equal(JSON.parse(value)[c.previousId], undefined)
})
test('产品导览从第 0 课开始，正式课沿用旧编号和章节位置', (t) => {
  const [{ summary: c, bodies }] = collect(fixture(t))
  assert.deepEqual(
    c.modules.map((m) => m.number),
    [0, 1, 2, 3],
  )
  assert.deepEqual(position(c, '0', '2'), { lesson: 0, chapter: 3 })
  assert.deepEqual(position(c, '1', '1'), { lesson: 1, chapter: 1 })
  assert.deepEqual(position(c, '3', '3'), { lesson: 3, chapter: 3 })
  const state = library({ getItem: () => null, setItem: () => {} })
  const first = state.record(c)
  first.joined = true
  assert.equal(state.record(c).lessonId, 'orientation')
  assert.deepEqual(position(c, '0', '2'), position(c, 'orientation', 'assignment'))
  assert.equal(c.modules[0].title, '课前准备')
  assert.match(bodies['orientation/background'], /万相营造/)
  assert.match(bodies['orientation/background'], /PosterMaker/)
  assert.match(bodies['orientation/role'], /KR1[\s\S]+13%[\s\S]+KR2[\s\S]+25%/)
  assert.match(bodies['orientation/team'], /商品线商家综合体验运营[\s\S]+产品经理[\s\S]+研发/)
  for (const file of ['channels.csv', 'operations.csv']) {
    const shared = c.modules[0].files.filter((f) => f.path.endsWith('/' + file))
    assert.equal(shared.length, 1)
    assert.ok(c.modules[1].files.some((f) => f.path === shared[0].path))
  }
  const prep = bodies['orientation/assignment']
  for (const id of ['weekly', 'channels', 'operations']) assert.ok(prep.includes('data-dataset="' + id + '"'))
  assert.match(prep, /进入第 1 课前[\s\S]+计算底表[\s\S]+验收标准/)
  assert.doesNotMatch(prep, /data-export-sheet|data-sheet|\d+:\d+/)
  assert.doesNotMatch(JSON.stringify({ c, bodies }), /立项书|打印讲义|scopeM11|eventM11|ownersM11/)
  assert.match(bodies['project-review/experiment'], /data-dataset="retest"/)
  assert.match(bodies['project-review/final'], /20–30 分钟/)
  assert.doesNotMatch(JSON.stringify({ c, bodies }), /面试|简历|STAR|个人介绍稿/)
})
test('课内材料按文件名定位，校验无效下载与旧链接', (t) => {
  const dir = fixture(t)
  const lesson = join(dir, 'taobao-ai-images/lessons/orientation/lesson.json')
  patch(lesson, (u) => u.materials.reverse())
  assert.match(collect(dir)[0].bodies['orientation/background'], /data-action="getFile 3"/)
  patch(lesson, (u) => u.legacyChapterIds.push('missing'))
  assert.throws(() => collect(dir), /旧链接指向未知章节/)
  patch(lesson, (u) => {
    u.legacyChapterIds.pop()
    u.materials.pop()
  })
  assert.throws(() => collect(dir), /material:prototype.txt/)
})
test('正式课可回看前一阶段资料并导出当前决策', (t) => {
  const [{ summary: c, bodies }] = collect(fixture(t))
  for (const m of c.modules) {
    const first = m.chapters[0]
    if (!m.number) assert.match(first.title, /产品导览/)
    if (m.number) {
      const intro = bodies[m.id + '/' + first.id]
      assert.match(intro, /回看第/)
      if (m.number > 1) assert.match(intro, /data-recall=/)
      assert.match(intro, /data-action="previousAssignment"/)
    }
    assert.equal(m.assignment, m.chapters.length - 1)
    const end = m.chapters[m.assignment]
    assert.doesNotMatch(end.title, /作业/)
    const body = bodies[m.id + '/' + end.id]
    if (!m.number) continue
    assert.match(body, /本课总结/)
    assert.ok(body.indexOf('本课总结') < body.lastIndexOf('data-export-sheet'))
    assert.match(body, /data-export-sheet/)
  }
})
