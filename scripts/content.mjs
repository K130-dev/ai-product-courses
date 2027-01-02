import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, basename, extname } from 'node:path'
import { marked } from 'marked'

export function slug(id) {
  if (!/^[a-z][a-z0-9-]*$/.test(id) || typeof id !== 'string')
    throw Error('目录标识须以小写字母开头，只能用英文小写、数字和短横线：' + id)
  return id
}
const text = (file) => readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
function json(file) {
  try {
    return JSON.parse(text(file))
  } catch (error) {
    throw Error(file + ' · ' + error.message)
  }
}
function required(obj, keys, file) {
  for (const key of keys)
    if (typeof obj[key] !== 'string' || !obj[key].trim()) throw Error(file + ' 缺少 ' + key)
}
function unique(list, label) {
  if (!Array.isArray(list) || !list.length || new Set(list).size !== list.length)
    throw Error(label + ' 不能为空或重复')
}
function asset(dir, file) {
  if (!file || basename(file) !== file || /[\\?#]/.test(file) || file.startsWith('.'))
    throw Error(dir + ' 文件名无效：' + file)
  const path = join(dir, file)
  if (!statSync(path).isFile() || !statSync(path).size) throw Error(path + ' 文件无效')
  return file
}
// Markdown and inline HTML are authored by the course owner. Do not compile user submissions.
function chapterBody(unit, chapter, references, hasPreview, assets) {
  const file = join(unit, 'chapters', slug(chapter.id) + '.md')
  const raw = text(file).trim()
  if (!raw) throw Error(file + ' 没有正文')
  return marked
    .parse(raw)
    .replace(/<table>/g, '<div class="tablewrap"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<p>(\{\{(?:(?:activity|shared):[^}]+|gallery)\}\})<\/p>/g, '$1')
    .replace(/\{\{([^}]+)\}\}/g, (_, token) => {
      if (token === 'gallery' && hasPreview) return '<div data-gallery></div>'
      const [kind, key] = token.split(':')
      if (kind === 'shared') return text(join(assets, '..', 'activities', slug(key) + '.html'))
      if (kind === 'activity') return text(join(unit, 'activities', slug(key) + '.html'))
      if (kind === 'reference' && references[Number(key) - 1]) {
        const r = references[Number(key) - 1]
        return `<a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.name} ↗</a>`
      }
      throw Error(file + ' 未找到 ' + token)
    })
    .replace(
      /(src|href)="assets\/([^"]+)"/g,
      (_, attr, name) => `${attr}="{{assets}}${encodeURIComponent(asset(assets, name))}"`,
    )
}

export function collect(base) {
  const courses = []
  for (const entry of readdirSync(base, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const dir = join(base, entry.name),
      file = join(dir, 'course.json'),
      meta = json(file)
    if (meta.draft === true) continue
    const id = slug(entry.name),
      assets = join(dir, 'assets')
    required(meta, ['name', 'category', 'level', 'intro', 'project', 'type'], file)
    unique(meta.lessons, file + ' lessons')
    for (const key of ['skills', 'faq']) {
      if (
        !Array.isArray(meta[key]) ||
        !meta[key].length ||
        meta[key].some(
          (p) => !Array.isArray(p) || p.length !== 2 || p.some((t) => typeof t !== 'string' || !t.trim()),
        )
      )
        throw Error(file + ' 检查 ' + key)
    }
    if (!meta.deliverables?.length) throw Error(file + ' 缺少 deliverables')
    if (meta.cover) asset(assets, meta.cover)
    meta.preview ??= []
    for (const p of [...meta.preview, ...(meta.lessonGallery ?? [])]) {
      required(p, ['file', 'alt', 'title', 'caption'], file)
      asset(assets, p.file)
    }
    const bodies = {},
      copies = []
    const start = meta.firstLessonNumber ?? 1
    if (![0, 1].includes(start)) throw Error(file + ' firstLessonNumber 只能是 0 或 1')
    const modules = meta.lessons.map((lesson, index) => {
      const unit = join(dir, 'lessons', slug(lesson)),
        lessonFile = join(unit, 'lesson.json')
      const u = json(lessonFile)
      required(u, ['title', 'goal'], lessonFile)
      unique(
        u.chapters?.map((ch) => ch.id),
        lessonFile + ' chapters',
      )
      if (u.icon) asset(assets, u.icon)
      const references = u.references ?? []
      for (const ref of references) {
        required(ref, ['name', 'url'], lessonFile)
        if (!/^https?:\/\//.test(ref.url)) throw Error(lessonFile + ' 参考链接无效 ' + ref.url)
      }
      const files = (u.materials || []).map((item) => {
        required(item, ['name', 'file'], lessonFile)
        const source = join(unit, 'materials'),
          filename = asset(source, item.file)
        const path = 'lessons/' + lesson + '/materials/' + filename
        copies.push(path)
        return { name: item.name, path, ext: extname(filename).slice(1) }
      })
      const chapters = u.chapters.map((ch) => {
        required(ch, ['id', 'title', 'type'], lessonFile)
        bodies[lesson + '/' + ch.id] = chapterBody(
          unit,
          ch,
          references,
          (meta.lessonGallery ?? meta.preview).length,
          assets,
        )
        return { id: ch.id, title: ch.title, type: ch.type }
      })
      return {
        id: lesson,
        number: start + index,
        legacyChapterOffset: u.legacyChapterOffset ?? 0,
        assignment: u.chapters.findIndex((ch) => ch.assignment),
        title: u.title,
        goal: u.goal,
        icon: u.icon,
        chapters,
        files,
        refs: references,
      }
    })
    const intro = join(dir, 'print-intro.html')
    const { lessons, ...properties } = meta
    courses.push({
      dir,
      summary: { ...properties, id, modules },
      bodies,
      copies,
      printIntro: existsSync(intro) ? text(intro) : '',
    })
  }
  if (!courses.length) throw Error('没有可发布的课程')
  unique(
    courses.flatMap(({ summary }) =>
      summary.previousId ? [summary.id, slug(summary.previousId)] : [summary.id],
    ),
    '课程路径',
  )
  unique(
    courses.map(({ summary: c }) => c.exerciseKey || 'ai-exercises-' + c.id),
    '练习存储标识',
  )
  return courses.sort(
    (a, b) =>
      (a.summary.order ?? 100) - (b.summary.order ?? 100) || a.summary.id.localeCompare(b.summary.id),
  )
}
