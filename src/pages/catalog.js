import { ic } from '../icons.js'
import { $, cover, photo, headline, lessonIcon } from '../ui.js'
export function catalogViews(courses, record) {
  function chapterCount(c) {
    return c.modules.reduce((a, m) => a + m.chapters.length, 0)
  }
  function scope(c) {
    return c.modules[0].number === 0
      ? c.modules[0].title + ' + ' + (c.modules.length - 1) + ' 节正课'
      : c.modules.length + ' 节课'
  }
  function info(c) {
    return [['level', c.level], ['book', scope(c)], ...(c.duration ? [['clock', c.duration]] : [])]
      .map(([i, t]) => `<span>${ic(i)}${t}</span>`)
      .join('')
  }
  function cta(c) {
    const b = record(c)
    return `<button class="primary join" data-action="enroll ${c.id}">${b.joined ? '继续学习' : '加入课程'} ${ic('arrow')}</button>`
  }
  function savedButton(c) {
    return `<button class="saveCourse" data-id="${c.id}" aria-pressed="${record(c).saved}" data-action="saveCourse ${c.id}">${ic('bookmark')}<span>${record(c).saved ? '已收藏' : '收藏课程'}</span></button>`
  }
  function home(c) {
    slide = 0
    return `<section class="splash"><div class="wrap heroFlex"><div class="lead">
 <div class="crumbs"><button data-action="go courses">全部课程</button>${ic('next')}<span>${c.category}</span></div>
 <h1>${headline(c)}</h1>
 <p>${c.intro}</p>
 <div class="meta">${info(c)}</div>
 <div class="call">${cta(c)}${savedButton(c)}</div></div>
 <div class="heroPic">${cover(c)}</div></div></section>
 <nav class="jumpNav" aria-label="课程介绍导航"><div class="wrap"><div class="links">${[
   ['intro', '课程介绍'],
   ['syllabus', '课程大纲'],
   ['work', '项目成果'],
   ['faq', '常见问题'],
 ]
   .map(
     ([k, t], i) =>
       `<button data-to="${k}" class="${i ? '' : 'here'}" data-action="jump ${k}">${t}</button>`,
   )
   .join('')}</div><div class="pinJoin">${cta(c)}</div></div></nav>
 <div class="wrap infoGrid">
 <div class="mainColumn">
 <section id="intro" class="module"><h2>课程内容概览</h2><div class="outcomes">${c.skills.map(([t, p]) => `<div class="outcome"><span>${ic('check')}</span><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')}</div></section>
 <section id="syllabus" class="module"><div class="between"><h2>课程大纲</h2><span class="minor">${scope(c)} · ${chapterCount(c)} 个章节</span></div><div class="outlineList">${c.modules.map((m, i) => outline(c, m, i)).join('')}</div></section>
 <section id="work" class="module"><h2>项目成果</h2><p class="projectText">${c.project}</p><div class="worklist">${c.deliverables.map((t, i) => `<p>${ic(['pic', 'clip', 'chat'][i] || 'file')} ${t}</p>`).join('')}</div></section>
 <section id="faq" class="module"><h2>常见问题</h2>${c.faq.map(([q, a]) => `<details class="faq"><summary>${q}</summary><div>${a}</div></details>`).join('')}</section>
 </div>
 ${c.preview.length ? `<aside class="showcase" aria-label="实战项目预览"><div class="previewBox" id="previewBox" aria-live="polite">${preview(c)}</div></aside>` : ''}
 </div>`
  }
  function outline(c, m, i) {
    const joined = record(c).joined
    return `<details class="syllabusItem course${m.number % 4}"><summary><span class="lessonThumb">${lessonIcon(c, m)}</span><div><span class="unit">第 ${m.number} 课</span><h3>${m.title}</h3><span class="minor">${m.chapters.length} 个章节</span></div>${ic('arrowDown')}</summary>
 <div class="outlineBody"><p>${m.goal}</p>${m.chapters.map((s, j) => `<button class="chapterRow" ${joined ? `data-action="openChapter ${i} ${j}"` : 'disabled'}><span class="chNo">${m.number}.${j + 1}</span>${s.title}<small>${s.type}</small>${ic(joined ? 'next' : 'lock')}</button>`).join('')}
 <div class="syllabusFoot">${joined ? `<button class="textbtn" data-action="openChapter ${i} 0">开始本课 ${ic('arrow')}</button>` : `<button class="textbtn" data-action="enroll ${c.id}">加入课程，学习完整内容 ${ic('arrow')}</button>`}</div></div></details>`
  }
  let slide = 0
  function preview(c) {
    const entry = c.preview[slide]
    return `<div class="previewPhoto"><button class="peek" aria-label="查看${entry.title}大图" data-action="showPhoto ${slide}">${photo(c, slide)}</button>
 <span class="previewLabel">${ic('pic')} 项目预览${entry.generated ? ' · AI 示意图' : ''}</span>
 ${c.preview.length > 1 ? `<div class="slideArrows"><button aria-label="上一张示例" data-action="rotatePreview -1">${ic('previous')}</button><button aria-label="下一张示例" data-action="rotatePreview 1">${ic('next')}</button></div>` : ''}</div>
 <div class="previewCaption"><div class="between"><h3>${entry.title}</h3><div class="dots">${c.preview.map((_, i) => `<button aria-label="示例 ${i + 1}" class="${i === slide ? 'selected' : ''}" data-action="rotatePreview ${i - slide}"></button>`).join('')}</div></div><p>${entry.caption}</p></div>`
  }
  function rotatePreview(course, by) {
    slide = (slide + by + course.preview.length) % course.preview.length
    $('previewBox').innerHTML = preview(course)
  }
  function courseCard(c) {
    const r = record(c)
    return `<article class="courseCard"><button class="miniCover" aria-label="查看${c.name}介绍" data-action="go course/${c.id}">${cover(c)}</button>
 <div class="cardText"><div class="between"><span class="minor">${c.category}　/　${c.type}</span>${savedButton(c)}</div>
 <h2><button data-action="go course/${c.id}">${c.name}</button></h2>
 <p>${c.intro}</p><div class="meta">${info(c)}</div>
 ${r.joined ? `<div class="lastRead">上次读到　第 ${c.modules[r.lesson].number} 课 · ${c.modules[r.lesson].chapters[r.chapter].title}</div>` : ''}
 <div class="row">${r.joined ? cta(c) : ''}<button class="${r.joined ? 'textbtn' : 'dark'}" data-action="go course/${c.id}">查看课程介绍 ${ic('arrow')}</button></div></div></article>`
  }
  function catalog(mine) {
    const selected = mine ? courses.filter((c) => record(c).saved || record(c).joined) : courses
    return `<section class="wrap library"><h1>${mine ? '我的学习' : '全部课程'}</h1><p>${mine ? '已加入和收藏的课程会显示在这里。记录保存在当前浏览器。' : '从具体的业务任务出发，学习 AI 工具在实际工作中的用法。'}</p>
 ${selected.length ? selected.map(courseCard).join('') : `<div class="empty"><div>${ic('book')}</div><h2>还没有加入或收藏课程</h2><button class="primary" data-action="go courses">浏览全部课程 ${ic('arrow')}</button></div>`}
 </section>`
  }

  return { catalog, home, preview, rotatePreview }
}
