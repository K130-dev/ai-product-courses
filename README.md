# AI 实战课堂

网站共用一套课程目录、课程介绍、学习页和「我的学习」。每门课程使用自己的目录管理大纲、章节、图片和下载材料。当前发布《淘宝双 11 AI 商品图运营实战》，含第 0–3 课、24 章、23 份材料，预计 6–8 小时。项目模拟一款上线半年后使用率下滑的产品。第 0 课为课前准备，包含原型导读、岗位 OKR、团队分工和诊断预读，第 1 课诊断流失并提报需求，第 2 课跟进版本、验收和分群运营，第 3 课复盘实际采用并安排下一轮迭代。产品设定、商家记录和指标均为模拟，图片由 AI 生成。

学习页的左侧目录按课程配置和课次配置生成。点击课次可展开或收起章节，当前章随正文切换自动高亮。点击目录标题旁的侧栏图标收起目录，用「展开目录」恢复。拖动分隔线调节宽度，双击复位。分隔线获得键盘焦点后可用左右方向键微调。电脑端的宽度和收起状态保存在当前浏览器。窄屏设备点「课程目录」打开侧栏。

## 先找到要改的文件

| 想改什么 | 去哪里 |
| --- | --- |
| 课程名、介绍、预计用时、课程范围、封面、项目预览、课次顺序 | [课程配置](courses/taobao-ai-images/course.json) |
| 课前准备、岗位目标和诊断预读 | [第 0 课配置](courses/taobao-ai-images/lessons/orientation/lesson.json) |
| 第一课的章节顺序、材料清单和参考资料 | [第一课配置](courses/taobao-ai-images/lessons/product-images/lesson.json) |
| 用户角色与存量工单 | [用户研究](courses/taobao-ai-images/lessons/product-images/chapters/brief.md) |
| 可下载的原始材料 | [第一课材料](courses/taobao-ai-images/lessons/product-images/materials/) |
| 项目图片、封面和课次图标 | [本课图片](courses/taobao-ai-images/assets/) |
| 全站布局与交互 | [页面](src/pages/) 和 [样式](src/styles/) |

## 打开和发布

拿到网站发布包时，先解压，再用浏览器打开里面的 `index.html`。发布时把解压后的整套文件放到静态站点目录，保留相对路径。章节链接使用 # 路由，部署在域名的子目录也能工作。

维护源码时，安装 Node.js 22 或更高版本。在项目根目录运行以下命令。

```sh
npm ci
npm run build
```

构建后可打开根目录或 `dist/` 下的 `index.html`。改完内容再次运行 `npm run build`，刷新浏览器。预览服务器可以用 `npm run preview` 启动，需要 Python 3，默认地址为 [本地预览](http://127.0.0.1:8765/)。

- `npm run check` 校验待发布的内容和代码，不改动现有发布目录。
- `npm test` 测试课程发现、资料校验、旧链接兼容和学习记录隔离。
- `dist/` 是自动生成的发布目录，每次构建会重建。手工修改请保留在源码目录。部署只需发布 `dist/` 内的文件。

### 从 main 发布到 GitHub Pages

在仓库的 Settings → Pages 中选择 **Deploy from a branch**，分支选 `main`，目录选 `/docs`，然后保存。这个目录只包含网站和已发布的课程资料。

更新课程后运行 `npm run build:pages`，将生成的 `docs/` 变更和源码一起提交到 `main`。该命令会重建整个 `docs/`，请将手写的内容保存在源码目录。日常预览仍用 `npm run build`，不会改动发布目录。

## 新增一门课

例如，准备一门「AI 用户调研」课程。

```sh
npm run new-course -- user-research "AI 用户调研"
```

1. 打开生成的 `courses/user-research/course.json`，填写介绍、学习目标和交付物。新课程默认是草稿。
2. 编辑 `lessons/intro/lesson.json` 和 `chapters/overview.md`，把示例任务单换成自己的内容。
3. 需要更多课次时，在 `lessons/` 新建一个课次目录并填写其 `lesson.json`。将课次目录名按顺序写入 `course.json` 的 `lessons` 数组。
4. 准备发布时，将 `draft` 改为 `false`，运行 `npm run check` 和 `npm run build`。网站会自动发现新课程。只有一门正式课程时，首页直接展示该课程。多门时，首页按 `order` 从小到大展示全部课程。

需要从第 0 课开始时，在课程配置中设置 `firstLessonNumber` 为 `0`，把导入单元放在 `lessons` 首位。其他课程默认从第 1 课开始。在 `lesson.json` 的交付章节设置 `assignment: true`，顶部会显示该章的 `type` 作为入口。新增导入章节时，`legacyChapterOffset` 可保留原来的数字链接。若仅部分章节移动，可用 `legacyChapterIds` 按旧编号依次列出章节 ID，旧链接会优先匹配该列表。正文里的 `{{material:prototype.txt}}` 可直接引用本课材料清单中的文件，构建时会校验并生成下载入口。跨课引用的数据集会自动出现在引用课的材料面板中，沿用同一份源文件。

课程、课次、章节都用稳定标识。标识以小写英文字母开头，可包含小写字母、数字和短横线。改显示标题或排序时保留标识，避免之前分享的链接失效。课程和课次的标识来自目录名，章节标识来自 `lesson.json` 里的 `id`。

## 课程文件怎么放

```text
courses/
└── taobao-ai-images/
    ├── course.json
    ├── assets/                       封面、课次图标、场景图
    ├── activities.js                 选填，本课程专用互动
    └── lessons/
        ├── product-images/
        │   ├── lesson.json
        │   ├── chapters/             一章一个 Markdown 文件
        │   ├── materials/            可下载的文件
        │   └── activities/           选填，章节内嵌练习和数据
        ├── merchant-activation/
        └── project-review/
```

### 添加一章和一份材料

在对应课次的 `chapters/` 建立 `research.md`，按照 Markdown 语法写正文。章节标题由配置提供，正文可以直接从第一段开始。把 `interview-guide.pdf` 放进同级的 `materials/`，再将以下两条记录分别追加到 `lesson.json` 的数组中。

```json
{
  "chapters": [
    { "id": "research", "title": "访谈前如何确认需求", "type": "练习" }
  ],
  "materials": [
    { "name": "访谈提纲", "file": "interview-guide.pdf" }
  ]
}
```

材料可以使用 TXT、PDF、表格、演示文稿等实际文件。材料对象的 `file` 只填写文件名。网站根据所在的课程与课次找到文件。只有列入清单的材料才随网站发布。

### 图片和互动

- 在 `assets/` 放入图片，用 `![图片说明](assets/photo.jpg)` 在任意章节里引用。教学示例图可在 `lessonGallery` 中单独指定，未指定时沿用项目预览。公开预览由 `course.json` 中的 `preview` 列表控制。普通图片填写 `file`、`title`、`alt`、`caption` 和可选的 `tag`。淘宝示例的 `frame` 只用于三联图，新图片可以省略。
- 在正文中单独写一行 `{{gallery}}` 插入本课预览图库。写 `{{reference:1}}` 引用当前课次参考资料的第一条。
- 写 `{{shared:audit}}` 引入课程目录的 `activities/audit.html`。写 `{{activity:product}}` 引入当前课次的 `activities/product.html`。图片路径使用 `assets/文件名`，构建时会检查文件。
- `activities.js` 可导出 `mount({root,lesson,chapter,data,save,options,toast})`。用 `options` 绑定事件，离开章节时会自动解除。图像抽检和运营指标逻辑放在课程的 `activities/` 下，普通课程只需 Markdown。
- 在 `data-sheet` 容器中把 `textarea data-field="稳定字段名"` 放进 `label`，加上 `button data-export-sheet="导出标题"` 即可导出该容器的文字。下一课可用 `data-recall` 加同一字段名回看。字段按课程持久化。已发布的字段不要改作其他含义。

### 在讲义中使用 CSV

在课次的 `materials/` 增加 UTF-8 CSV，将材料登记在该课的 `lesson.json` 里。下面的例子要求有“渠道”列，并按首列记录编号保存标签。

```json
{
  "name": "原始工单",
  "file": "tickets.csv",
  "dataset": {
    "id": "tickets",
    "filters": ["渠道"],
    "tags": ["待跟进", "已解决"]
  }
}
```

在本课程任意章节独立写一行 `{{dataset:tickets}}`。构建时从同一个 CSV 生成表格数据及下载文件，记录只进入对应课程的正文包。页面支持搜索、筛选和原始文件下载，无需在线接口。仅 `dataset.id` 必填，标识在同一课程内唯一。可省略 `filters` 或 `tags`。启用标签后，首列须稳定、非空且唯一，标签不能重复或使用保留值“待标注”。汇总只统计当前筛选，导出保留全部行。

在 `mount` 里监听容器冒泡的 `rowschange` 事件即可为某个数据集添加计算。用 `event.target.dataset.dataset` 识别数据集，`event.detail` 是当前可见行的对象数组，字段值为字符串。示例见 [指标计算](courses/taobao-ai-images/activities/metrics.js)。只打算作为附件发布的大文件无需配置 `dataset`。

## 网站分层和后续扩展

| 层 | 职责 |
| --- | --- |
| `index.html` | 站点头部、页面容器、对话框及资源入口 |
| `src/main.js` | 路由、课程内容按需加载、页面切换 |
| `src/pages/` | 课程列表、介绍页、我的学习、章节阅读和材料面板 |
| `src/library.js` | 加入、收藏、上次阅读位置和表单存储，兼容原淘宝课程的数据键 |
| `src/styles/`、`src/ui.js`、`src/gallery.js` | 共用样式、图标与图库展示 |
| `src/activities.js` | 练习控件与章节事件清理 |
| `src/datasets.js`、`src/download.js` | 通用数据表、筛选、标注、CSV 与文字导出 |
| `scripts/` | 课程发现、内容检查、网站构建、新建课程 |
| `tests/` | 自动化回归测试 |

公开地址示例为 `#courses`、`#course/taobao-ai-images`、`#mine`。学习地址示例为 `#learn/taobao-ai-images/product-images/brief`。旧版数字章节链接仍可打开。课程目录加载简介和大纲，进入学习页后再加载所选课程的正文与互动代码。

当前适合公开课程和岗位训练。学习位置与练习保存在同一浏览器的本地存储里，更换设备、站点地址或本地文件路径可能无法沿用。加入课程是浏览器内的学习状态，静态文件没有服务端访问控制。请勿放入个人信息、密钥或受限课程内容。构建会发布每门正式课程的整个 `assets/`。课程允许可信作者使用 HTML 和脚本，未经审核的用户投稿不能直接编入网站。

需要跨设备同步时，可以先将 `src/library.js` 的本地存储换为账户和学习记录接口。需要收费或私密材料时，再由服务端核验权限并控制正文、附件下载。课程和章节的稳定标识可以继续使用。
