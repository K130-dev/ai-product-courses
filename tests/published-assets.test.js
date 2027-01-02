import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

test('Pages 入口按发布内容引用脚本、课程目录和样式的当前版本', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  for (const name of ['app.js', 'catalog.js', 'site.css']) {
    const hash = createHash('sha256').update(readFileSync('docs/' + name)).digest('hex').slice(0, 10)
    assert.ok(html.includes(`"./${name}?v=${hash}"`), name)
    assert.ok(!html.includes(`"./${name}"`), name)
  }
})
