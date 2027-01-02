// Keep numeric chapter links and the original browser data readable after migration.
export function position(course, lessonId, chapterId) {
  const find = (items, key) => (/^\d+$/.test(key) ? Number(key) - 1 : items.findIndex((x) => x.id === key))
  const lesson = find(course.modules, lessonId)
  const chapter = find(course.modules[lesson]?.chapters ?? [], chapterId)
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
    const r = (account[c.id] ??= { joined: false, saved: false, lesson: 0, chapter: 0 })
    const current = r.lessonId
      ? position(c, r.lessonId, r.chapterId)
      : position(c, r.lesson + 1, r.chapter + 1)
    Object.assign(r, current ?? { lesson: 0, chapter: 0 })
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
