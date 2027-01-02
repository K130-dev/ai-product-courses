// Keep numeric chapter links and the original browser data readable after migration.
export function position(course, lessonId, chapterId) {
  const find = (items, key) => (/^\d+$/.test(key) ? Number(key) - 1 : items.findIndex((x) => x.id === key))
  const lesson = /^\d+$/.test(lessonId)
    ? course.modules.findIndex((unit) => unit.number === Number(lessonId))
    : find(course.modules, lessonId)
  const unit = course.modules[lesson]
  const numeric = /^\d+$/.test(chapterId)
  if (numeric && Number(chapterId) < 1) return null
  const legacyId = numeric && unit?.legacyChapterIds?.[Number(chapterId) - 1]
  const chapter = legacyId
    ? find(unit.chapters, legacyId)
    : find(unit?.chapters ?? [], chapterId) + (numeric ? (unit?.legacyChapterOffset ?? 0) : 0)
  return course.modules[lesson]?.chapters[chapter] ? { lesson, chapter } : null
}
export function chapterPath(course, i, j) {
  const unit = course.modules[i]
  return `learn/${course.id}/${unit.id}/${unit.chapters[j].id}`
}
export function library(storage, notify) {
  const key = 'ai-classroom-library-v1'
  function read(name) {
    try {
      return JSON.parse(storage.getItem(name)) || {}
    } catch {
      return {}
    }
  }
  function write(name, values) {
    try {
      storage.setItem(name, JSON.stringify(values))
      return true
    } catch {
      notify('浏览器未允许保存，记录仅在当前页面有效。')
      return false
    }
  }
  let account = read(key)
  const forms = new Map()
  function record(c) {
    if (!account[c.id] && c.previousId && account[c.previousId]) {
      account[c.id] = account[c.previousId]
      delete account[c.previousId]
    }
    const r = (account[c.id] ??= { joined: false, saved: false })
    // Legacy records counted only the regular lessons, starting at index 0.
    const lesson = r.lessonId ?? (r.joined ? r.lesson + 1 : c.modules[0].id)
    const chapter = r.chapterId ?? (r.chapter ?? 0) + 1
    const current =
      position(c, lesson, chapter) ??
      position(
        c,
        lesson,
        c.modules.find((m) => m.id === lesson || m.number === Number(lesson))?.chapters[0].id,
      )
    const { lesson: i, chapter: j } = current ?? { lesson: 0, chapter: 0 }
    Object.assign(r, {
      lesson: i,
      chapter: j,
      lessonId: c.modules[i].id,
      chapterId: c.modules[i].chapters[j].id,
    })
    return r
  }
  function remember(c, i, j) {
    const unit = c.modules[i]
    Object.assign(record(c), { lesson: i, chapter: j, lessonId: unit.id, chapterId: unit.chapters[j].id })
    return write(key, account)
  }
  function exercises(c) {
    const name = c.exerciseKey || 'ai-exercises-' + c.id
    if (!forms.has(name)) forms.set(name, read(name))
    const data = forms.get(name)
    return { data, save: () => write(name, data) }
  }
  return {
    record,
    remember,
    exercises,
    persist: () => write(key, account),
    sync(event) {
      if (event.key !== key) return false
      account = read(key)
      return true
    },
  }
}
