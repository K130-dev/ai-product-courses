import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { slug } from './content.mjs'

export function scaffold(parent, id, name) {
  const dir = join(parent, slug(id))
  if (!name?.trim()) throw Error('请指定课程名称')
  mkdirSync(dir)
  const write = (path, content) =>
    writeFileSync(
      join(dir, path),
      typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n',
      { flag: 'wx' },
    )
  mkdirSync(join(dir, 'assets'))
  const unit = 'lessons/intro'
  for (const section of ['chapters', 'materials', 'activities'])
    mkdirSync(join(dir, unit, section), { recursive: true })
  write('course.json', {
    draft: true,
    name,
    order: 100,
    category: 'AI 产品运营',
    type: '项目实战',
    level: '零基础入门',
    duration: '',
    intro: '说明用户遇到的问题和项目的业务目标。',
    skills: [['课程主题', '介绍本课程覆盖的具体业务问题。']],
    project: '说明项目背景和角色。',
    deliverables: ['项目作品'],
    faq: [['适合谁学习？', '描述适合的学习者和所需基础。']],
    preview: [],
    lessons: ['intro'],
  })
  write(unit + '/lesson.json', {
    title: '认识项目',
    goal: '明确项目目标与交付标准。',
    chapters: [{ id: 'overview', title: '项目任务', type: '案例' }],
    materials: [{ name: '项目任务单', file: 'task.txt' }],
    references: [],
  })
  write(
    unit + '/chapters/overview.md',
    '## 任务背景\n\n在这里介绍本章的具体案例。\n\n## 练习\n\n打开本课材料，填写任务单。\n',
  )
  write(unit + '/materials/task.txt', '任务对象：\n业务目标：\n交付物：\n验收标准：\n')
  return dir
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , id, ...title] = process.argv
  if (!id || !title.length) throw Error('用法：npm run new-course -- course-id "课程名称"')
  const dir = scaffold(fileURLToPath(new URL('../courses/', import.meta.url)), id, title.join(' '))
  console.log(
    '已新建课程草稿 ' + dir + '。编辑完成后，在 course.json 中将 draft 改为 false，再运行 npm run build。',
  )
}
