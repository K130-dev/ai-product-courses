(()=>{var b=Object.defineProperty;var m=(e,l)=>{for(var i in l)b(e,i,{get:l[i],enumerable:!0})};var p={};m(p,{mount:()=>C});var h={rules:"保留原图中唯一一只奶油白马克杯，保持杯型、单个弧形把手、正面橙色笑脸花和原始视角。",scenes:["早餐桌，浅木桌面，远处一小片虚化面包。杯子居中，完整展示杯底和把手。","办公室下午茶，背景有虚化的键盘。杯子位于画面右侧，左侧三分之一留白。"],lights:["柔和窗光从左侧照入，杯底有自然接触阴影。","阴天漫射光，保留杯身奶油白色和桌面接触阴影。"],restrict:"只替换环境，不新增杯子、杯碟、勺子、商标或文字。"};var{rules:y,lights:x,scenes:g,restrict:w}=h,r=e=>document.getElementById(e),k=(e,l)=>[y,g[e],x[l],w].join("");function M(e,l){e.parentNode.querySelectorAll("button").forEach(i=>{i.classList.remove("wrong","right"),i.setAttribute("aria-pressed",i===e)}),e.classList.add(l===1?"right":"wrong"),e.parentNode.nextElementSibling.textContent=["再看正面。两朵花改变了实际商品图案。请找只有一朵笑脸花的版本。","选对了。单杯、单把手、单朵花，没有额外配件。早餐食物退到后景，不抢主体。","留意杯底。多出的配套托碟容易被理解为随杯赠送，商家只卖一只杯子。"][l]}async function Q(e){let l=r("promptText").textContent;try{await navigator.clipboard.writeText(l),e("已复制场景描述")}catch{let i=document.createRange();i.selectNodeContents(r("promptText"));let n=getSelection();n.removeAllRanges(),n.addRange(i);try{if(document.execCommand("copy"))return e("已复制场景描述")}catch{}e("已选中描述，请手动复制")}}var v=e=>document.querySelector('#content [data-save="'+e+'"]');function A(e,l){[100,60,45,27].forEach((i,n)=>{v("funnel"+n).value=i,e["funnel"+n]=String(i)}),l(),c()}function c(){let e=r("chart"),l=["看到邀请","开始作图","完成生成","独立保存合格图"],i=l.map((t,a)=>v("funnel"+a).value),n=i.map(Number);if(i.includes("")||n.some((t,a)=>t<0||t>1e7||!Number.isInteger(t)||a>0&&t>n[a-1])){e.textContent="请填写 0 到 1000 万之间的整数，后一步人数不能多于前一步。";return}let o=(t,a)=>a?Number((t/a*100).toFixed(1))+"%":"无分母",d=n.slice(1).map((t,a)=>n[a]-t),s=Math.max(...d);e.innerHTML=n.map((t,a)=>`<div class="bar"><i style="width:${n[0]?t/n[0]*100:0}%"></i><span>${l[a]}</span><b>${t} 人 · ${o(t,n[0])}</b></div>`).join("")+`<p><b>使用率 ${o(n[1],n[0])}　任务完成率 ${o(n[3],n[1])}　整体激活率 ${o(n[3],n[0])}</b></p><p>${s?"人数减少最多的步骤为 "+d.map((t,a)=>t===s?l[a]+" → "+l[a+1]:"").filter(Boolean).join("、")+"，减少 "+s+" 人。":"各环节人数相同。"} 条形长度按看到邀请的人数计算。</p>`}function f(){r("promptText").textContent=k(r("scene").value,r("light").value)}function C({root:e,options:l,data:i,save:n,toast:o,updateGrade:d}){r("scene")&&f(),r("quality")&&d(r("quality"),!0),r("chart")&&c(),e.addEventListener("input",s=>{let t=s.target;t.closest("#quality")&&d(r("quality"),!0),t.dataset.save?.startsWith("funnel")&&c(),(t===r("scene")||t===r("light"))&&f()},l),e.addEventListener("click",s=>{let t=s.target.closest("button");if(!t)return;let a=t.dataset;"cup"in a&&M(t,Number(a.cup)),"copyPrompt"in a&&Q(o),"resetFunnel"in a&&A(i,n),"exportSheet"in a&&_(t,i)},l)}function _(e,l){let i=e.dataset.exportSheet,n=[i];for(let s of e.closest("[data-sheet]").querySelectorAll("[data-save],[data-field]")){let t=l[s.dataset.save||s.dataset.field],a=s.closest("label").textContent.trim();n.push(s.type==="checkbox"?(t?"☑ ":"□ ")+a:a+`
`+(t||"（未填写）"))}let o=new Blob(["\uFEFF",n.join(`

`)],{type:"text/plain;charset=utf-8"}),d=document.createElement("a");d.href=URL.createObjectURL(o),d.download=i+".txt",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4)}window.courseContent.set("taobao-ai-images",{bodies:{"orientation/background":`<p>双 11 是淘宝每年重要的促销活动。活动开始前，参加活动的商家要把新品放上货架，还要在店铺活动页展示主推商品。为这些位置提前准备商品图片，就是这次项目里的<strong>双 11 备图</strong>。</p>
<p><strong>本课任务</strong>是弄清商家需要哪两种图、平台能提供什么帮助，再为第 1 课选好参考图。课前约 15 分钟，不计入正式课时。</p>
<h3>商家要准备哪些图？</h3>
<div class="placementExamples">
<div><button class="zoom" data-action="showPhoto 1" aria-label="放大早餐桌详情图"><span class="photo crop crop1"><img src="{{assets}}gallery.png" alt="早餐桌上的陶瓷杯，正面图案完整可见"></span></button><div><h4>商品详情页 · 场景图</h4><p>买家点进商品后，想看清款式和使用效果。用早餐桌展示杯子，保留完整的杯口、把手和花纹。</p></div></div>
<div><button class="zoom" data-action="showPhoto 2" aria-label="放大办公室活动图"><span class="photo crop crop2"><img src="{{assets}}gallery.png" alt="杯子放在办公桌右侧，左侧留出活动标题的位置"></span></button><div><h4>店铺活动页 · 活动图</h4><p>买家浏览活动时，需要同时看见商品和活动信息。把杯子放在办公桌右侧，左侧留给双 11 标题。</p></div></div>
</div>
<div class="sourceProduct">
<button class="zoom" data-action="showPhoto 0" aria-label="放大查看陶瓷店原图"><span class="photo crop crop0"><img src="{{assets}}gallery.png" alt="单只奶油白陶瓷杯，右侧一个把手，正面一朵橙色笑脸花"></span></button>
<div><h4>试点商家 · 陶瓷店</h4><p>店里只卖单杯，不送托碟。店主需要一张早餐桌详情图和一张办公室下午茶活动图，活动图要能放两行字。</p><p>放大原图，先找出即使换了背景也不能变的细节。把它们写进课前作业单。</p><small>AI 教学示意图 · 点击原图可放大</small></div>
</div>
<h3>商家遇到了什么困难？</h3>
<p>赶在同一天上新的商品多，每款都重新搭景拍摄，预算和时间很快就会用完。AI 可以替换背景，但也可能改动花纹或多画配件。商家需要一套能快速判断图片是否可用的方法。</p>
<h3>你在项目里负责什么？</h3>
<p>你将模拟淘宝平台侧的 AI 产品运营，以阿里妈妈「万相营造」为产品原型，组织一次新商家试用。先帮陶瓷店做出两张图，再把步骤写成指南，交给其他品类的商家试用。团队关心的是，商家能否在无人提示的情况下独立保存一张合格图。店铺和任务均为教学模拟。</p>
<details class="answer"><summary>行业参考 · 为什么要把商品和场景分开看？</summary><div>阿里妈妈团队的 PosterMaker 公开示例分别提供商品主体、背景和文字位置。看参考图时也可以分开记录这三件事。你可以借用照片的光线和布局，商品的外形与配件仍以商家原图为准。<a href="https://github.com/alimama-creative/PosterMaker/blob/main/inference.py#L139-L151" target="_blank" rel="noopener noreferrer">PosterMaker · 护肤品海报示例 ↗</a></div></details>
<div class="assignmentCall"><h4>课前作业 · 第 1 课前完成</h4><p>确认 AI 工具可用，查看商品原图。收集早餐桌和办公室下午茶参考图各一张，每张写一句用途说明。</p><button class="primary" data-action="assignment">填写课前作业</button></div>`,"orientation/assignment":`<h3>本课总结</h3>
<p>双 11 备图要先确定图片放在哪里。详情图帮助买家看清商品，活动图还要让标题有地方放。换景时，商品本身的外形、图案和售卖件数都以商家原图为准。</p>
<h3>课前作业 · 第 1 课前完成</h3>
<p>用约 15 分钟完成以下三项准备，带着作业单和两张参考图上课。</p>
<ol>
<li><strong>准备工具。</strong> 打开一款能保留主体、替换背景的 AI 作图工具，确认能导入和保存图片。正式出图留到课堂。</li>
<li><strong>查看原图。</strong> 点击下方原图放大，写出至少两处换景时不能改变的特征。</li>
<li><strong>选两张参考图。</strong> 早餐桌和办公室下午茶各找一张。记录图片文件名或来源链接，分别用一句话说明图片用途，以及想借用的构图或光线。</li>
</ol>
<details class="answer"><summary>查看陶瓷店的商品原图</summary><div class="sourceProduct"><button class="zoom" data-action="showPhoto 0" aria-label="放大商品原图"><span class="photo crop crop0"><img src="{{assets}}gallery.png" alt="陶瓷店单杯白底图"></span></button><p>逐项看杯口、把手、花纹和件数。店主只售单杯，不附赠托碟。</p></div></details>
<p><strong>用途说明示例</strong></p>
<ul>
<li>早餐桌详情图选用窗边侧光，方便买家看清杯身图案。</li>
<li>办公室活动图借用右侧构图，左侧可以放两行双 11 标题。</li>
</ul>
<div class="exercise" data-sheet>
  <h4>我的课前作业单</h4>
  <label class="check"><input type="checkbox" data-save="toolReady" />已找到导入商品、替换背景和保存图片的入口</label>
  <label>商品原图中要保留的特征<textarea data-field="productNotes" placeholder="写出至少两处特征，例如件数、把手位置和图案。"></textarea></label>
  <label>早餐桌参考图与详情页用途<textarea data-field="breakfastRef" placeholder="图 1 文件名或来源链接，以及想借用的细节和原因。"></textarea></label>
  <label>办公室参考图与活动页用途<textarea data-field="officeRef" placeholder="图 2 文件名或来源链接，标题放在哪里？为什么？"></textarea></label>
  <p class="minor">填写内容保存在本浏览器。下载的是文字记录，请另存两张参考图。</p>
  <button type="button" class="outline" data-export-sheet="双11课前作业单">下载我的作业单</button>
</div>

<details class="teacher"><summary>讲师提示与追问</summary><div>检查工具能否打开、商品特征是否准确、两张参考图是否分别对应详情页与活动页。请学生指着活动图说出标题放在哪里。若只能说“好看”，再追问一个能迁移到这款商品的具体细节。</div></details>
<p><strong>带到第 1 课</strong>　打开两张参考图，指出哪张适合详情页、哪张适合活动页，并指给同伴看标题可以放在哪里。</p>
`,"product-images/opening":`<p>本课要帮陶瓷店把两种投放需求变成两张商品图。先用课前选的参考图确定构图，再读商家委托、写场景描述、生成候选图，最后选一张做修改。下课时要能说清楚，哪些商品细节不能动、这一版还差在哪里。</p>
<h3>回看第 0 课的课前作业</h3>
<p>拿出早餐桌和办公室两张参考图，和商家白底图放在一起。请同伴先猜哪张适合详情页、哪张适合活动页，再听你的选择理由。</p>
<div class="workReview"><h4>我的课前作业</h4>
<dl><dt>商品原图</dt><dd data-recall="productNotes">说出两处换背景时要保留的特征。</dd><dt>早餐桌</dt><dd data-recall="breakfastRef">指一指光线从哪边来、主体在哪里。</dd><dt>办公室</dt><dd data-recall="officeRef">用手比出两行标题需要的空白区域。</dd></dl>
<button class="textbtn" data-action="previousAssignment">查看或补填课前作业 →</button></div>
<h3>用参考图做第一个取舍</h3>
<p>如果早餐图里有成套杯碟，而商家只卖单杯，哪些元素可以借用？哪些必须去掉？</p>
<details class="answer"><summary>示范判断</summary><div>可以借用窗光、木桌和背景虚化。托碟容易让人以为商品是套装，生成时要明确排除。先圈出能借用的环境元素，再核对商家原图。</div></details>
<p>带着这两个判断去读店主留言。把你从参考图里得到的想法和商家明确提出的要求分开记录。</p>
`,"product-images/brief":`<p>对照刚才选定的构图，读一遍店主的留言。记下哪些判断可以教给其他店主，哪些只适用于这款商品。</p>
<div class="brief"><p>“双 11 要上新，手里只有一张白底图。想要一张放在早餐桌上的详情图，再来一张办公室下午茶活动图，给文案留点地方。想让人一眼看出是我的杯子，别让人以为还送碟子。”</p>
<div data-gallery></div>
</div>
<p><b>商品档案　</b>奶油白陶瓷马克杯，单只售卖。圆杯口、一个弧形把手、正面橙色笑脸花。杯型、颜色、图案以原图为准。无杯碟、无赠品，价格和优惠尚未确认。</p>
<p>请看图复述委托。先说清店主卖什么、需要几张图，再指出哪些细节不能改。平台运营还要考虑，怎样把这次经验教给下一位店主。</p>
<div class="exercise" data-correct="1">
  <h4>接单后，你先确认什么？</h4>
  <button class="choice" data-choice="0">A.　把近期爆款的风格都整理出来</button>
  <button class="choice" data-choice="1">B.　确认单品范围、展示位置和不可改动的特征</button>
  <button class="choice" data-choice="2">C.　先用最低价吸引点击，后面再改</button>
  <div class="result" aria-live="polite"></div>
  <div class="printAnswer" data-feedback="">
    参考答案　B · 先约定卖什么、图放哪里、什么算错。活动价格和赠品需要商家确认，不能从“双 11”推断。
  </div>
</div>

<details class="teacher"><summary>讲师提示与追问</summary><div>可直接问“如果一张图很好看，但让人以为会收到两只杯子，你会交付吗？”请学生说出买家会误解的具体内容，再引出商品真实性。</div></details>`,"product-images/requirements":`<details class="answer"><summary>对照上一章的商品图</summary><div><div data-gallery></div></div></details>
<p>对比上一章的早餐图和办公室图，分别写下买家第一眼会看到什么。把两张图的要求写出来，互换检查。检验方法很简单，另一位同学看完要求，能否指出一张图为什么不合格？</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>决策</th>
<th>早餐桌 · 详情页</th>
<th>办公室 · 活动图</th>
</tr>
</thead>
<tbody><tr>
<td>假设买家想看什么</td>
<td>日常早餐时，杯子的外观与握持位置</td>
<td>放在办公桌上的使用感，活动信息是否清楚</td>
</tr>
<tr>
<td>构图约定</td>
<td>杯子居中，保留杯底与把手</td>
<td>杯子偏右，左侧约三分之一干净留白</td>
</tr>
<tr>
<td>场景线索</td>
<td>浅木桌、柔和侧光、远处少量面包</td>
<td>桌面、虚化键盘、窗光，避免可读商标</td>
</tr>
<tr>
<td>共同底线</td>
<td>单杯，图案清楚，杯口不变形</td>
<td>不多生成配件，不编价格、折扣或功效</td>
</tr>
</tbody></table></div>
<div class="citation"><h4>方法借鉴 · 视觉偏好测试</h4><p>18F 建议用中性问题收集对不同视觉方向的反应。课堂简化为先单独看图，再问“你觉得在卖什么？会收到哪些东西？”避免先暗示“这张更高级吧”。</p><a href="https://github.com/18F/methods/blob/main/_methods/visual-preference-testing.md" target="_blank" rel="noopener noreferrer">18F · 视觉偏好测试 ↗</a></div>
<div class="exercise"><h4>写一条能验收的需求</h4><label>用一句话描述第二张图<textarea data-field="brief" placeholder="给谁看 / 用在何处 / 一定要看见什么 / 不能出现什么"></textarea></label></div>
<details class="answer"><summary>参考表述</summary><div>为挑选办公室用杯的买家制作一张活动图。单只杯放右侧，杯口、单把手和正面花朵完整可见。左侧能放两行短文案，不出现杯碟、赠品和未经确认的促销字样。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>区分“商家告诉我”和“我推测”。办公室人群、留白比例都是本课的设计假设。若学生说买家都喜欢奶油风，请追问证据从何而来。</div></details>`,"product-images/prompt":`<div class="citation"><h4>真实案例 · PosterMaker 怎样组织一张护肤品海报？</h4><p>阿里妈妈团队公开的示例中，商品图和标明商品区域的遮罩单独输入。场景描述指定深色木桌、花叶与花园背景。三行文案分别配有位置坐标。文字和画面可以分开检查。</p><a href="https://github.com/alimama-creative/PosterMaker/blob/main/inference.py#L139-L151" target="_blank" rel="noopener noreferrer">PosterMaker · 护肤品海报示例 ↗</a></div>
<p>把这个思路迁移到马克杯。主体层确定什么不能动，环境层说明物体放在哪里，信息层决定哪里留给活动标题。本次先输出无字版，商家确认文案后再排版。不同工具的实际输入项可能不同。</p>
<div class="exercise">
  <h4>组合一条场景描述</h4>
  <div class="row">
    <label>
      画面用途
      <select id="scene" data-save="scene">
        <option value="0">早餐详情图</option>
        <option value="1">办公室活动图</option>
      </select>
    </label>
    <label>
      光线
      <select id="light" data-save="light">
        <option value="0">左侧窗光</option>
        <option value="1">阴天漫射光</option>
      </select>
    </label>
  </div>
  <div class="prompt" id="promptText">
    保留原图中唯一一只奶油白马克杯，保持杯型、单个弧形把手、正面橙色笑脸花和原始视角。早餐桌，浅木桌面，远处一小片虚化面包。杯子居中，完整展示杯底和把手。柔和窗光从左侧照入，杯底有自然接触阴影。只替换环境，不新增杯子、杯碟、勺子、商标或文字。
  </div>
  <div class="row hideprint" style="margin-top: 12px">
    <button class="outline" data-copy-prompt="">复制描述</button>
    <span class="minor">更换选项，观察哪些约束保持不变。</span>
  </div>
  <div class="printAnswer">
    办公室版本　保留原图中唯一一只奶油白马克杯，保持杯型、单个弧形把手、正面橙色笑脸花和原始视角。办公室下午茶，背景有虚化的键盘。杯子位于画面右侧，左侧三分之一留白。柔和窗光从左侧照入，杯底有自然接触阴影。只替换环境，不新增杯子、杯碟、勺子、商标或文字。
  </div>
</div>

<details class="answer"><summary>课堂提问 · 为什么写了“保留原图”仍要验图？</summary><div>文字描述不能保证每个细节稳定。工具支持时优先保护商品区域、只改背景。仍要把结果与原图并排对照，尤其检查细把手、花朵和杯口。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>先只给学生一句“高级感咖啡杯”，让大家分别描述想象中的桌面。用答案的差异说明含糊词的成本。再讨论结构化描述能控制哪些部分、哪些仍需要人工检查。</div></details>`,"product-images/generation":`<p>先做出一张早餐场景候选图。按照下表逐步操作，记录每一步的选择。生成等待期间先预测最容易出错的位置。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>操作步骤</th>
<th>操作方法</th>
<th>当场核对</th>
</tr>
</thead>
<tbody><tr>
<td>核对原图</td>
<td>打开原图并另存副本。先看杯口、把手、花朵，记下商品件数。</td>
<td>原图是否足以判断真实形状？</td>
</tr>
<tr>
<td>设置场景</td>
<td>导入原图，若可选则保护主体。用早餐场景描述，选适合课堂版面的画幅。</td>
<td>边缘是否漏选？杯把内侧能否透出背景？</td>
</tr>
<tr>
<td>生成候选</td>
<td>生成首版，条件允许时保留两张候选。记录工具、输入、版本和等待时间。</td>
<td>每个结果能追溯到哪次输入？</td>
</tr>
<tr>
<td>对照检查</td>
<td>并排看原图与结果，先缩小看主次，再放大看边缘、阴影与花朵。</td>
<td>有无商品失真或误导？</td>
</tr>
<tr>
<td>标记版本</td>
<td>标记一张待改图，给文件加上场景与版本号，如“早餐_v1”。</td>
<td>下一轮只打算改哪个因素？</td>
</tr>
</tbody></table></div>
<div class="exercise"><h4>首轮操作记录</h4><label>记录实际结果，失败也保留<textarea data-field="run" placeholder="原图名 / 工具与模式 / 描述与设置 / 候选数 / 等待时间 / 最明显的错误"></textarea></label></div>
<details class="answer"><summary>卡住时怎么排查</summary><div><ul><li>把手被截断 → 检查原图边界和主体选区，扩展背景空间。</li><li>杯子像在飘 → 明确桌面、光源、接触阴影，再核对透视。</li><li>图案被改写 → 尝试锁定主体或只替换背景，仍失真就淘汰。</li><li>排队超时 → 保存输入和等待状态，用下一节的三张示意图先练验收，课后补图。</li></ul></div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>连续出图仍不满意时，先对照原图定位问题，再决定改选区还是改场景描述。演示时不上传未经授权的店铺文件，不投屏账号或客户信息。</div></details>`,"product-images/revision":`<p>先独立判断，再从买家和店主两个角度分别说明理由。</p>
<div class="exercise">
  <h4>看图投票 · 哪张可以作为早餐详情图？</h4>
  <p>模拟构图示意。对照商品档案，点击一张图作答。</p>
  <div class="compare">
    <button class="choice" data-cup="0">
      <svg viewBox="0 0 218 155" role="img" aria-label="两朵花的单杯">
        <rect width="218" height="155" fill="#f9e4c4"></rect>
        <path d="M0 0h165L20 155H0M192 0h26v22L87 155H46Z" fill="#fff5dd"></path>
        <path d="M0 76h218v79H0Z" fill="#eac292"></path>
        <path d="M0 109h218M0 137h218M0 90h218" stroke="#cd9f67" opacity=".6"></path>
        <g fill="#ce8343" stroke="#b66f35" stroke-width="2">
          <path d="M-8 80Q8 54 17 66C26 49 43 60 41 72Q55 66 55 86L12 95Z"></path>
          <path d="M13 72l7 7m10-9 5 7" stroke="#ffdda8" stroke-width="4"></path>
        </g>
        <ellipse cx="116" cy="127" rx="65" ry="11" fill="#996839" opacity=".34"></ellipse>
        <g stroke="#4e3825" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path
            d="M137 69Q177 47 176 80Q175 103 139 103v-10Q166 92 166 78Q167 64 137 80Z"
            fill="#fffcef"
          ></path>
          <path d="M57 53Q57 106 66 119C79 132 126 132 137 119Q146 105 146 53Z" fill="#fffdf4"></path>
          <ellipse cx="101.5" cy="53" rx="44.5" ry="12" fill="#fffdf4"></ellipse>
          <ellipse cx="101.5" cy="53" rx="38" ry="8.5" fill="#955637" stroke-width="1.8"></ellipse>
          <g transform="translate(85 93) scale(0.72)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
          <g transform="translate(118 93) scale(0.72)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
        </g>
      </svg>
      <b>候选 A</b>
    </button>
    <button class="choice" data-cup="1">
      <svg viewBox="0 0 218 155" role="img" aria-label="一朵花的单杯">
        <rect width="218" height="155" fill="#f9e4c4"></rect>
        <path d="M0 0h165L20 155H0M192 0h26v22L87 155H46Z" fill="#fff5dd"></path>
        <path d="M0 76h218v79H0Z" fill="#eac292"></path>
        <path d="M0 109h218M0 137h218M0 90h218" stroke="#cd9f67" opacity=".6"></path>
        <g fill="#ce8343" stroke="#b66f35" stroke-width="2">
          <path d="M-8 80Q8 54 17 66C26 49 43 60 41 72Q55 66 55 86L12 95Z"></path>
          <path d="M13 72l7 7m10-9 5 7" stroke="#ffdda8" stroke-width="4"></path>
        </g>
        <ellipse cx="116" cy="127" rx="65" ry="11" fill="#996839" opacity=".34"></ellipse>
        <g stroke="#4e3825" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path
            d="M137 69Q177 47 176 80Q175 103 139 103v-10Q166 92 166 78Q167 64 137 80Z"
            fill="#fffcef"
          ></path>
          <path d="M57 53Q57 106 66 119C79 132 126 132 137 119Q146 105 146 53Z" fill="#fffdf4"></path>
          <ellipse cx="101.5" cy="53" rx="44.5" ry="12" fill="#fffdf4"></ellipse>
          <ellipse cx="101.5" cy="53" rx="38" ry="8.5" fill="#955637" stroke-width="1.8"></ellipse>
          <g transform="translate(101 93) scale(1)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
        </g>
      </svg>
      <b>候选 B</b>
    </button>
    <button class="choice" data-cup="2">
      <svg viewBox="0 0 218 155" role="img" aria-label="带托碟的单杯">
        <rect width="218" height="155" fill="#f9e4c4"></rect>
        <path d="M0 0h165L20 155H0M192 0h26v22L87 155H46Z" fill="#fff5dd"></path>
        <path d="M0 76h218v79H0Z" fill="#eac292"></path>
        <path d="M0 109h218M0 137h218M0 90h218" stroke="#cd9f67" opacity=".6"></path>
        <g fill="#ce8343" stroke="#b66f35" stroke-width="2">
          <path d="M-8 80Q8 54 17 66C26 49 43 60 41 72Q55 66 55 86L12 95Z"></path>
          <path d="M13 72l7 7m10-9 5 7" stroke="#ffdda8" stroke-width="4"></path>
        </g>
        <ellipse cx="116" cy="127" rx="65" ry="11" fill="#996839" opacity=".34"></ellipse>
        <g stroke="#4e3825" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M36 119C35 153 179 153 182 119Z" fill="#e2c49d"></path>
          <ellipse cx="109" cy="119" rx="73" ry="15" fill="#fffcf2"></ellipse>
          <path
            d="M137 69Q177 47 176 80Q175 103 139 103v-10Q166 92 166 78Q167 64 137 80Z"
            fill="#fffcef"
          ></path>
          <path d="M57 53Q57 106 66 119C79 132 126 132 137 119Q146 105 146 53Z" fill="#fffdf4"></path>
          <ellipse cx="101.5" cy="53" rx="44.5" ry="12" fill="#fffdf4"></ellipse>
          <ellipse cx="101.5" cy="53" rx="38" ry="8.5" fill="#955637" stroke-width="1.8"></ellipse>
          <g transform="translate(101 93) scale(1)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
        </g>
      </svg>
      <b>候选 C</b>
    </button>
  </div>
  <div class="result" aria-live="polite"></div>
  <div class="printAnswer">选 B。A 图案数量有误，C 容易误认成套装。</div>
</div>

<div class="case"><h4>店主反馈 · 模拟</h4><p>“早餐图可以。办公室那张杯子没问题，但我把标题放上去，字就压住了花朵。”</p></div>
<div class="exercise"><h4>把反馈改成下一轮操作</h4><label>问题 → 改动 → 验收<textarea data-field="revision" placeholder="保留什么？只改什么？怎样证明已经解决？"></textarea></label></div>
<details class="answer"><summary>示范一条修改记录</summary><div>办公室_v1 的主体居中，左侧放两行标题会遮住花朵。v2 仅调整主体位置，保持光线和背景设定，杯子右移。叠加两行占位字后再次核对杯身与留白。生成可能波动，单次改善不能证明某个词一定有效。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>引导学生用“看见了什么”回答，拒绝只说“没感觉”。若有时间，交换两人的操作记录，检查另一个人能否照着复现。</div></details>`,"product-images/delivery":`<h3>本课总结</h3>
<p>本课把商家留言拆成了图片用途、商品特征和验收要求。早餐详情图要看清商品，办公室活动图还要给标题留白。选图时先排除商品失真和虚构赠品，再检查构图。修改时保留前后版本，才能判断问题是否解决。</p>
<details class="answer"><summary>回看本课作业评分标准</summary><div>
<div class="exercise">
  <h4>作业评判 · 四项各 0–2 分</h4>
  <p>缺失记 0 分，有产出但缺关键证据记 1 分，达到下列要求记 2 分。按实际交付逐项评分。</p>
  <div class="grade">
    <div class="between scoreline">
      <div>
        <b>用途匹配</b>
        <small>两张图用途清晰，活动图有可验证的标题留白。</small>
      </div>
      <select data-save="grade10" aria-label="用途匹配得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>商品真实</b>
        <small>件数、杯型、把手、花朵与原图一致，没有虚构配件。</small>
      </div>
      <select data-save="grade11" aria-label="商品真实得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>针对性迭代</b>
        <small>有修改前后对照，能说明具体反馈如何被解决。</small>
      </div>
      <select data-save="grade12" aria-label="针对性迭代得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>过程可追溯</b>
        <small>保留原图、版本、描述、关键设置和筛选理由。</small>
      </div>
      <select data-save="grade13" aria-label="过程可追溯得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="result" aria-live="polite"></div>
  </div>
</div>

</div></details>
<h3>课后作业 · 第 2 课前完成</h3>
<ol>
<li><strong>完成两张图。</strong> 交付早餐桌详情图和办公室下午茶活动图，附上商品原图。</li>
<li><strong>完成一轮优化。</strong> 任选一张图，标出具体问题，只调整一个因素。保留修改前后两版，写清验收结果。</li>
<li><strong>记录一个操作难点。</strong> 写下最容易做错的一步，下一课用它设计新手指南。</li>
</ol>
<div class="exercise" data-sheet><h4>我的出图作业单</h4>
<label>原图与两张成图的文件名或链接<textarea data-field="sceneFiles" placeholder="原图 / 早餐详情图 / 办公室活动图"></textarea></label>
<label>首轮操作记录<textarea data-field="run" placeholder="工具、模式、输入描述与生成结果"></textarea></label>
<label>修改前后与验收结果<textarea data-field="revision" placeholder="问题出在哪里？只改了什么？复查结果如何？"></textarea></label>
<label>操作难点<textarea data-field="imageBlocker" placeholder="如果让第一次用工具的商家来做，哪一步最容易出错？"></textarea></label>
<button class="outline" data-export-sheet="第1课商品图作业单">下载出图作业单</button></div>
<p><strong>下次带来</strong>　原图、两张成图、修改前后对比和作业单。请把图片与文字记录一起保存，第 2 课开场要用这些作品做匿名评图。</p>
`,"merchant-activation/opening":`<p>本课要把第 1 课的出图经验写成一份新商家能照着用的指南。先评审上次交的场景图，再找出新手容易卡住的步骤，设计一次试用，并确定怎样记录商家是否独立完成。</p>
<h3>回看第 1 课的出图作业</h3>
<p>请打开商品原图、两张成图和修改前后对比。先遮住版本号，让同伴选出更适合交付的一张，再对照你的修改记录。</p>
<div class="workReview"><h4>我的出图记录</h4>
<dl><dt>场景与文件</dt><dd data-recall="sceneFiles">找出早餐详情图和办公室活动图。</dd><dt>修改前后</dt><dd data-recall="revision">指出画面里发生变化的位置，说明怎样验收。</dd><dt>操作难点</dt><dd data-recall="imageBlocker">回想哪一步最需要别人的帮助。</dd></dl>
<button class="textbtn" data-action="previousAssignment">查看或补填第 1 课作业 →</button></div>
<h3>把分歧写成验收标准</h3>
<p>同伴选的版本和你一致吗？如果一个人更在意氛围，另一个人更在意标题留白，就在两张图上叠加同样的标题，比较商品是否被遮挡。即使意见一致，也要指出可以复查的依据。</p>
<div class="exercise"><h4>带入本课的第一条标准</h4><label>针对上次作业，写一句别人也能照着检查的要求。<textarea data-field="peerCriterion" placeholder="例如，叠加两行标题后，杯口、把手和正面花朵仍完整可见。"></textarea></label></div>
<p>下一章把这条要求放进评分表，先核对商品真实性，再比较画面质量。</p>
`,"merchant-activation/quality":`<details class="answer"><summary>查看商品原图与场景示例</summary><div><div data-gallery></div></div></details>
<p>用刚才写下的标准和下面的评分表给同一张图打分。每个人先单独判断，再请评分差距最大的一组说明各自看到了什么。</p>
<div class="citation"><h4>真实案例 · PITA 怎样筛选电商广告图？</h4><p>公开说明显示，PITA 收集时排除了背景杂乱、标语呈现不佳、元素拥挤等图片，并且分别记录商品区域、前后景与图文布局。可借鉴的是把“画面好不好”拆成能指出位置的问题。它的筛选条件不等于淘宝上架要求。</p><a href="https://github.com/alimama-creative/PITA-dataset" target="_blank" rel="noopener noreferrer">PITA · 电商广告图数据集 ↗</a></div>
<div class="case"><h4>课堂验收约定</h4><p>第一关核对件数、杯型、花朵、配件与宣传信息，任一失真即退回。第二关按下列四项评分。总分至少 7 分、没有 0 分且通过第一关才可作为本次交付候选。</p></div>
<div class="exercise">
  <h4>给一张候选图打分</h4>
  <div id="quality">
    <label class="check">
      <input type="checkbox" data-save="truth" />
      已对照原图，确认商品真实、无误导信息
    </label>
    <div class="scoreline between">
      <div>
        <b>主体清晰</b>
        <small>缩略图仍能看清，边缘完整</small>
      </div>
      <select data-save="quality0" aria-label="主体清晰分数">
        <option value="">未评分</option>
        <option value="0">0 · 不满足</option>
        <option value="1">1 · 有瑕疵</option>
        <option value="2">2 · 满足</option>
      </select>
    </div>
    <div class="scoreline between">
      <div>
        <b>场景可信</b>
        <small>光影、比例和摆放自然</small>
      </div>
      <select data-save="quality1" aria-label="场景可信分数">
        <option value="">未评分</option>
        <option value="0">0 · 不满足</option>
        <option value="1">1 · 有瑕疵</option>
        <option value="2">2 · 满足</option>
      </select>
    </div>
    <div class="scoreline between">
      <div>
        <b>贴合用途</b>
        <small>详情看得清，或活动区放得下文案</small>
      </div>
      <select data-save="quality2" aria-label="贴合用途分数">
        <option value="">未评分</option>
        <option value="0">0 · 不满足</option>
        <option value="1">1 · 有瑕疵</option>
        <option value="2">2 · 满足</option>
      </select>
    </div>
    <div class="scoreline between">
      <div>
        <b>画面整洁</b>
        <small>道具不抢眼，无乱码、杂乱贴纸</small>
      </div>
      <select data-save="quality3" aria-label="画面整洁分数">
        <option value="">未评分</option>
        <option value="0">0 · 不满足</option>
        <option value="1">1 · 有瑕疵</option>
        <option value="2">2 · 满足</option>
      </select>
    </div>
    <div class="result" aria-live="polite"></div>
  </div>
</div>

<details class="answer"><summary>课堂提问 · 两个人打了 5 分和 8 分，怎么处理？</summary><div>先找分歧最大的维度，让两人指出证据。若分歧在“留白够不够”，放上同样大小的两行占位标题再评。若分歧涉及真实性，拿原图逐项对照，不能用平均分掩盖。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>先让学生独立打分，再对照原图解释分歧，一起修订标准。满分也可能是错商品，务必演示取消勾选真实性的结果。</div></details>`,"merchant-activation/journey":`<p>回看你第一次作图的过程，按时间画出店主从收到邀请到保存结果的路径。课堂把“首次独立保存一张通过验收的图”定义为激活事件。仅打开工具或点过生成，都还没完成任务。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>步骤</th>
<th>观察得到的行为</th>
<th>待验证的原因与应对</th>
</tr>
</thead>
<tbody><tr>
<td>看到邀请</td>
<td>已看到活动页，没有开始</td>
<td>可能无法判断价值。把成品用途和所需底图说清。</td>
</tr>
<tr>
<td>选择原图</td>
<td>反复换图或放弃上传</td>
<td>可能不知道哪种图合适。写明主体完整、边缘清晰。</td>
</tr>
<tr>
<td>完成生成</td>
<td>写了几次描述又删掉</td>
<td>可能不知从何写起。给一条可改的早餐场景描述。</td>
</tr>
<tr>
<td>验收并保存</td>
<td>生成后离开或保存了错图</td>
<td>可能缺少筛选依据。加原图对照与保存前检查。</td>
</tr>
</tbody></table></div>
<div class="citation"><h4>方法借鉴 · 用户旅程图</h4><p>18F 的方法把行为、关键决策与痛点按顺序排开。上表是课堂假设。用追问和观察补上原因，避免从“人离开了”直接推断“入口不好找”。</p><a href="https://github.com/18F/methods/blob/main/_methods/journey-mapping.md" target="_blank" rel="noopener noreferrer">18F · 用户旅程图 ↗</a></div>
<div class="exercise"><h4>复盘自己的操作</h4><label>选一个时刻，写清事实、猜测与验证问题<textarea data-field="friction" placeholder="事实：我重写了三次描述。猜测：不知道该说什么。提问：刚才你在考虑哪些信息？"></textarea></label></div>
<details class="teacher"><summary>讲师提示与追问</summary><div>把“商家不会用”退回重写。一个可观察的说法是“停在选择图片的页面 70 秒，问白底图能不能用”。再问有没有第二个解释，例如网速或素材没准备好。</div></details>`,"merchant-activation/funnel":`<div class="exercise">
  <h4>试算一次活动漏斗 · 教学模拟</h4>
  <p>
    同一批新商家，按活动开始后 7
    天内依次完成的最远步骤累计，每人每步只算一次。改动人数，观察分母和最大人数损失。
  </p>
  <div class="row">
    <label>
      看到邀请
      <br />
      <input
        aria-label="看到邀请人数"
        data-save="funnel0"
        type="number"
        min="0"
        max="10000000"
        step="1"
        value="100"
        style="width: 105px"
      />
      人
    </label>
    <label>
      开始作图
      <br />
      <input
        aria-label="开始作图人数"
        data-save="funnel1"
        type="number"
        min="0"
        max="10000000"
        step="1"
        value="60"
        style="width: 105px"
      />
      人
    </label>
    <label>
      完成生成
      <br />
      <input
        aria-label="完成生成人数"
        data-save="funnel2"
        type="number"
        min="0"
        max="10000000"
        step="1"
        value="45"
        style="width: 105px"
      />
      人
    </label>
    <label>
      独立保存合格图
      <br />
      <input
        aria-label="独立保存合格图人数"
        data-save="funnel3"
        type="number"
        min="0"
        max="10000000"
        step="1"
        value="27"
        style="width: 105px"
      />
      人
    </label>
  </div>
  <div id="chart" class="bars" aria-live="polite"></div>
  <button class="under" data-reset-funnel="">恢复示例数据</button>
</div>

<div class="tablewrap"><table>
<thead>
<tr>
<th>指标</th>
<th>计算口径</th>
<th>默认示例</th>
</tr>
</thead>
<tbody><tr>
<td>功能使用率</td>
<td>开始作图人数 ÷ 看到邀请人数</td>
<td>60 ÷ 100 = 60%</td>
</tr>
<tr>
<td>任务完成率</td>
<td>独立保存合格图人数 ÷ 开始作图人数</td>
<td>27 ÷ 60 = 45%</td>
</tr>
<tr>
<td>整体激活率</td>
<td>独立保存合格图人数 ÷ 看到邀请人数</td>
<td>27 ÷ 100 = 27%</td>
</tr>
<tr>
<td>出图可用率</td>
<td>合格图片张数 ÷ 实际评估图片总张数</td>
<td>另抽 50 张，合格 35 张，则为 70%</td>
</tr>
</tbody></table></div>
<div class="exercise" data-correct="1">
  <h4>45 人完成生成，27 人独立保存合格图。可以说出图可用率是 60% 吗？</h4>
  <button class="choice" data-choice="0">A.　可以，27 除以 45 就是 60%</button>
  <button class="choice" data-choice="1">B.　不可以，还需要按张统计结果</button>
  <div class="result" aria-live="polite"></div>
  <div class="printAnswer" data-feedback="">
    参考答案　B · 27 ÷ 45
    是这批生成过图片的商家中，独立保存合格图的比例。一个人可能生成多张，图片合格还可能没有保存。
  </div>
</div>

<details class="answer"><summary>课堂提问 · 默认示例下，先改活动入口还是出图流程？</summary><div>若目标是增加参与人数，先调查看到邀请后没开始的 40 人。若重点是已进入工具的商家，生成到合格保存少了 18 人，值得观察如何选图。先看目标，再考虑影响和修改成本。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>把最后一格改成 36，问哪两个指标变化。任务完成率变为 60%，整体激活率变为 36%，使用率仍为 60%。这组数字只供算术演练。</div></details>`,"merchant-activation/campaign":`<p>课堂交付是一页能发给店主的邀请和指南。先确定人群与目标，写出任务，再互相删掉一句多余的话。优先解决一个卡点。</p>
<div class="citation"><h4>方法借鉴 · 先写可验证的假设</h4><p>用 18F 的设计假设结构写清楚给谁做什么、预期行为、看到什么证据才支持判断。例如，为缺少拍摄经验的店主提供可改写的模板，预期他们能独立生成第一版。记录是否求助、首次生成用时和最终图片质量。</p><a href="https://github.com/18F/methods/blob/main/_methods/design-hypothesis.md" target="_blank" rel="noopener noreferrer">18F · 设计假设 ↗</a></div>
<div class="exercise"><h4>写一版活动邀请</h4><label>谁会收到？在哪看到？第一步点什么？<textarea data-field="invite" placeholder="渠道 / 人群 / 具体收益 / 准备材料 / 唯一行动按钮"></textarea></label></div>
<details class="answer"><summary>一页活动指南示范 · 模拟商家工作台</summary><div><div class="case"><h4>双 11 新品上架，给你的杯子拍一张早餐照</h4><p>没有摄影棚也能试一试。准备一张清晰、完整的单杯照片，跟着下面四步，做出一张用于详情页的场景图。</p></div><ol><li>选图。上传有权使用的单品图，确认杯口和把手未被裁切。</li><li>换场景。选背景替换或同类模式。写“保留原杯，放在浅木早餐桌上，窗光从左侧照入，远处有少量虚化面包，不添加配件和文字”。</li><li>选结果。与原图对照，数杯子、看把手和花朵，再看桌面阴影。花朵变了就重新保护主体，只换背景。</li><li>存图。放大检查边缘，保存最清楚的一张并打开文件复核。没有合格图就记录卡点，不要勉强提交。</li></ol><p><b>行动按钮文案　</b>用我的商品图试一次。<br><b>反馈问题　</b>刚才哪一步最拿不准？当时你希望看到什么帮助？</p></div></details>
<h3>换一家店，指南还能用吗？</h3>
<p><img src="{{assets}}categories.png" alt="运动鞋、帆布包和台灯的 AI 场景示意图"></p>
<p>任选一家店，把指南里的“看把手和花朵”改成这家店能执行的检查动作。下表给出模拟商品档案。上图只用于讨论构图，实际验收时还要和商家的原图核对。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>店铺与用途</th>
<th>已确认的商品信息</th>
<th>哪种结果要退回？</th>
</tr>
</thead>
<tbody><tr>
<td>跑鞋店 · 跑道场景图</td>
<td>橘白拼色，浅色鞋带，薄底</td>
<td>AI 把薄底改成厚底，买家会误判鞋型。</td>
</tr>
<tr>
<td>箱包店 · 详情页</td>
<td>绿色帆布，两根提手，一个前袋</td>
<td>新增拉链或侧袋，让人误以为有额外收纳空间。</td>
</tr>
<tr>
<td>灯具店 · 双 11 海报</td>
<td>淡紫色圆顶台灯，圆盘底座</td>
<td>标题挡住灯罩，或画面暗示未经确认的调色功能。</td>
</tr>
</tbody></table></div>
<div class="exercise"><h4>改写保存前的检查步骤</h4><label>选一个品类，写出新商家能照着做的一句话。<textarea data-field="categoryGuide" placeholder="先对照原图看……再检查……如果出现……就……"></textarea></label></div>
<details class="answer"><summary>参考示范 · 箱包店</summary><div>放大原图和候选图，沿包口数两根提手，再核对前袋数量和开口。如果多出拉链或侧袋，退回换景步骤，保护整个包身后重新生成。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>“活动入口”是模拟触点。让学生口头演示从看到邀请到进入指南的第一步。避免承诺必定提升点击率、限时优惠或未经核实的免费额度。</div></details>`,"merchant-activation/testing":`<div class="citation"><h4>方法借鉴 · 主持式可用性测试</h4><p>18F 建议预先确定任务与参与者，征得同意，观察用户操作并鼓励说出想法。课堂先练习发布任务、追问和记录，课后再邀请同伴完成一次完整试用。</p><a href="https://github.com/18F/methods/blob/main/_methods/usability-testing.md" target="_blank" rel="noopener noreferrer">18F · 可用性测试 ↗</a><a href="https://github.com/18F/methods/blob/main/pages/archive/usability-test-script.md" target="_blank" rel="noopener noreferrer">18F · 测试主持脚本 ↗</a></div>
<div class="tablewrap"><table>
<thead>
<tr>
<th>试用步骤</th>
<th>主持人可照读或执行</th>
</tr>
</thead>
<tbody><tr>
<td>征得同意</td>
<td>“我们想看看这页指南哪里难懂，操作遇到问题也很有帮助。可以匿名记录步骤和原话吗？随时可以停。”默认不录音、不收个人信息。</td>
</tr>
<tr>
<td>发布任务（陶瓷店示例）</td>
<td>“假设明天要上架这只杯子，请用这页指南做一张早餐详情图并保存。边做边说说你在想什么。”从发出任务开始计时。</td>
</tr>
<tr>
<td>观察操作</td>
<td>先不示范。停顿时问“你现在在找什么？”若对方明确求助，可以提供提示并标记。超时就记未完成及停留步骤。</td>
</tr>
<tr>
<td>回访验收</td>
<td>“哪处和你预期不同？哪句话会让你想放弃？”请对方指出文件，再按质量表检查。感谢并结束。</td>
</tr>
</tbody></table></div>
<p>选择其他品类时，把任务换成相应的用途，例如“为这款帆布包做一张详情图并保存”。提前备好可授权使用的原图和对应的验收清单，任务里不要透露检查答案。</p>
<div class="exercise" data-correct="2">
  <h4>参与者在选图页停了很久，第一句话怎么问？</h4>
  <button class="choice" data-choice="0">A.　是不是上传按钮太隐蔽了？</button>
  <button class="choice" data-choice="1">B.　点右上角试试。</button>
  <button class="choice" data-choice="2">C.　你现在在考虑什么？</button>
  <div class="result" aria-live="polite"></div>
  <div class="printAnswer" data-feedback="">
    参考答案　C · 先让参与者描述预期。前两句分别暗示原因和给出答案，都会影响对独立操作的判断。
  </div>
</div>

<div class="exercise"><h4>试用观察记录</h4><label>使用匿名编号，每次帮助都要记录<textarea data-field="trial" placeholder="P01 / 指南版号 / 开始与结束 / 步骤 / 行为和原话 / 是否提示 / 保存与验收结果 / 下一步"></textarea></label></div>
<details class="teacher"><summary>讲师提示与追问</summary><div>一对一授课时教师扮店主，学生做主持。如果操作时间被生成等待占满，单列等待用时。没有取得同意时不记录个人原话，改用教师演练样例。</div></details>`,"merchant-activation/iteration":`<h3>本课总结</h3>
<p>商品图通过验收，说明这张图可以交付。商家不用求助就能完成并保存合格图，才说明本次试用达到了独立完成的目标。漏斗能提示商家在哪一步离开，实际操作记录能帮助判断应该改哪句话。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>结果分类</th>
<th>本课约定</th>
</tr>
</thead>
<tbody><tr>
<td>独立成功</td>
<td>限时内未接受操作提示，保存文件且通过验收。</td>
</tr>
<tr>
<td>协助后成功</td>
<td>接受了操作提示后，限时内保存并通过验收。</td>
</tr>
<tr>
<td>未完成</td>
<td>超时、未保存或图片不合格，写明停在哪一步。</td>
</tr>
</tbody></table></div>
<details class="answer"><summary>查看指南与试用记录的评分标准</summary><div>
<div class="exercise">
  <h4>作业评判 · 四项各 0–2 分</h4>
  <p>缺失记 0 分，有产出但缺关键证据记 1 分，达到下列要求记 2 分。按实际交付逐项评分。</p>
  <div class="grade">
    <div class="between scoreline">
      <div>
        <b>入口明确</b>
        <small>人群、收益、准备与行动清楚，能找到第一步。</small>
      </div>
      <select data-save="grade20" aria-label="入口明确得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>指南可执行</b>
        <small>有操作顺序、示例、验收与出错后的处理办法。</small>
      </div>
      <select data-save="grade21" aria-label="指南可执行得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>试用可核查</b>
        <small>有时间、行为、提示次数、保存状态和图像验收记录。</small>
      </div>
      <select data-save="grade22" aria-label="试用可核查得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>修改有依据</b>
        <small>至少一处文案或流程修改能对应到具体卡点。</small>
      </div>
      <select data-save="grade23" aria-label="修改有依据得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="result" aria-live="polite"></div>
  </div>
</div>

</div></details>
<h3>课后作业 · 第 3 课前完成</h3>
<ol>
<li><strong>准备指南初稿。</strong> 选择一个品类，完成一页商家指南和对应的验收清单。</li>
<li><strong>请一位同伴试用。</strong> 找没看过演示的同伴，征得同意后给对方 10 分钟完成任务。记录在哪一步停顿、是否求助、保存的图是否合格。</li>
<li><strong>只改一处。</strong> 把初稿中需要调整的原句和修订后的句子放在一起，写下第 3 课要复测的问题。</li>
</ol>
<div class="exercise" data-sheet><h4>我的试用作业单</h4>
<label>品类与验收要求<textarea data-field="categoryGuide" placeholder="商品、图片用途、关键验收要求"></textarea></label>
<label>匿名试用记录<textarea data-field="trial" placeholder="参与者编号 / 操作与原话 / 用时 / 提示次数 / 保存和验收结果"></textarea></label>
<label>指南修改前后<textarea data-field="changePair" placeholder="初稿原句、修订稿原句，以及改动依据"></textarea></label>
<label>待复测的问题<textarea data-field="trialQuestion" placeholder="例如，把件数检查提前，商家能否无提示排除多出托碟的图？"></textarea></label>
<button class="outline" data-export-sheet="第2课商家试用作业单">下载试用作业单</button></div>
<p><strong>下次带来</strong>　指南的两个版本、对应验收清单、原图和候选图，以及匿名试用作业单。没有完成实测的部分请注明“待验证”。</p>
`,"project-review/opening":`<p>本课要完成商家试用项目。先用上次作业选出最值得解决的问题，再用同一组候选图复测新版指南，决定可以交付给哪些商家。最后留 20–30 分钟，把证据、交付决定和下一步写成一页项目总结。</p>
<h3>回看第 2 课的试用作业</h3>
<p>打开指南初稿、修订稿和匿名试用记录。先核对同伴是否保存了合格图，再核对你有没有给过操作提示。两件事会影响本次复测应该验证什么。</p>
<div class="workReview"><h4>我的商家试用记录</h4>
<dl><dt>同伴试用</dt><dd data-recall="trial">找出第一次停顿、误选或求助的时刻。</dd><dt>指南改动</dt><dd data-recall="changePair">对照新旧版本，指出改动的是哪句话。</dd><dt>待复测问题</dt><dd data-recall="trialQuestion">想一想如何观察这次改动是否有用。</dd></dl>
<button class="textbtn" data-action="previousAssignment">查看或补填第 2 课作业 →</button></div>
<h3>选定本课的复测任务</h3>
<ul>
<li><strong>同伴求助后才选对图</strong>，先测试新版提示能否让新手独立排除错误图片。</li>
<li><strong>选对了图却没有保存</strong>，保留原来的选图步骤，改测导出入口和保存后的检查步骤。</li>
<li><strong>已经独立完成</strong>，找另一位没看过演示的同伴重复任务，看看同样的指南能否复用。</li>
</ul>
<p>还没有真实试用记录时，可以使用下一章的模拟案例练习，在结课作业中标明哪些步骤仍待实测。</p>
`,"project-review/case":`<p>打开第 2 课的试用记录，找出商家第一次停顿、误选或求助的位置。把当时的操作与原图、验收标准和指南逐项对照。没有实际记录时，使用下面的陶瓷店模拟案例。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>材料</th>
<th>需要核对的事实</th>
</tr>
</thead>
<tbody><tr>
<td>店主留言与原图</td>
<td>店主只有单杯白底图，需要早餐详情和办公室活动两种素材。先把“单只”和“无配件”列为底线。</td>
</tr>
<tr>
<td>候选图及前后对比</td>
<td>淘汰多出杯碟的候选。办公室图右移主体后，用两行占位字检查留白。</td>
</tr>
<tr>
<td>指南与评图标准</td>
<td>把容易忽略的杯把、花朵、件数做成保存前检查项。</td>
</tr>
<tr>
<td>试用记录与修订稿</td>
<td>观察同伴能否独立保存合格图，再用具体行为决定指南改哪里。</td>
</tr>
</tbody></table></div>
<div class="case"><h4>贯穿案例 · 以下为模拟试用记录</h4><p>P01 使用指南 v1。00:00 接到任务，01:10 导入底图，03:20 生成两张图，04:05 指着多出托碟的一张说“这张更像礼物”。05:20 主持人提示“请对照原图看件数”，06:40 保存另一张合格图。v2 已把件数检查提前，尚未复测。</p></div>
<details class="answer"><summary>课堂提问 · 这次试用可以记为独立成功吗？</summary><div>不能。参与者在 10 分钟内完成了任务，但主持人给了操作提示。记录为协助后成功。保留 6 分 40 秒、一次提示和最终文件，分开描述结果与帮助。</div></details>
<details class="teacher"><summary>讲师提示与追问</summary><div>请学生圈出提示发生的时刻。假如记录只写了“完成”，会怎样影响团队对指南的判断？</div></details>
<div class="exercise"><h4>选出这次最值得改的一步</h4><label>上一轮的匿名试用记录（与第 2 课同步）<textarea data-field="trial" placeholder="粘贴本人记录。没有实测时，注明采用上方 P01 模拟案例。"></textarea></label><label>要解决的问题<textarea data-field="issue" placeholder="谁在第几步做了什么？如果不处理，会导致什么后果？"></textarea></label></div>
<p>先处理可能误导买家的问题，再处理妨碍商家独立完成的步骤。比如 P01 喜欢附带托碟的图，最直接的风险是买家误以为会收到套装。保留原始记录，修改时只动一处，方便复测。</p>
`,"project-review/metrics":`<p>先写下这次要观察的行为。以陶瓷店为例，目标是让商家在没有提示时排除多出托碟的图片。选图正确只是完成全流程的一步。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>要回答的问题</th>
<th>怎么判断</th>
<th>不能据此推断什么</th>
</tr>
</thead>
<tbody><tr>
<td>指南能帮商家选对图吗？</td>
<td>给定候选图，无提示选出与商品档案一致的图片，并说出依据。</td>
<td>能独立使用工具出图。</td>
</tr>
<tr>
<td>商家能独立完成吗？</td>
<td>沿用第二课的 10 分钟窗口，独立生成、保存且通过验收。</td>
<td>其他品类商家也一定成功。</td>
</tr>
<tr>
<td>试用活动值得扩大吗？</td>
<td>分品类记录开始作图、独立保存合格图的人数，核查误选和求助原因。</td>
<td>销量或广告点击率一定提高。</td>
</tr>
</tbody></table></div>
<div class="exercise"><h4>复测前先定规则</h4><label>测试范围、通过条件和失败信号<textarea data-field="criterion" placeholder="本轮只测选图。无提示选对且能说出原因才通过，求助或误选要单独记录。"></textarea></label></div>
<h3>判断证据能否用于本次验收</h3>
<p>有人建议用下方的广告点击率证明新手指南有效。先看这两条记录测量的是谁的行为，再做判断。</p>
<div class="citation"><h4>公开数据 · 两条线上广告创意记录</h4><p>阿里妈妈公开仓库将 ctr_online.txt 标为线上原始数据。下表取文件前两行，最后一列由小数转为百分比。创意编码仅末项不同。仓库没有在这两行提供曝光量、分流方式或置信区间。</p><a href="https://github.com/alimama-creative/AES-Adaptive-and-Efficient-ad-creative-Selection" target="_blank" rel="noopener noreferrer">阿里妈妈 · 广告创意组合研究 ↗</a><a href="https://github.com/alimama-creative/AES-Adaptive-and-Efficient-ad-creative-Selection/blob/main/data/ctr_online.txt#L1-L2" target="_blank" rel="noopener noreferrer">线上点击率原始记录 ↗</a></div>
<div class="tablewrap"><table>
<thead>
<tr>
<th>记录编号</th>
<th>创意编码</th>
<th>点击率（CTR）</th>
</tr>
</thead>
<tbody><tr>
<td>10000</td>
<td>0　0　0　0　0</td>
<td>1.9111662%</td>
</tr>
<tr>
<td>10001</td>
<td>0　0　0　0　1</td>
<td>1.9656644%</td>
</tr>
</tbody></table></div>
<p>点击率 = 点击次数 ÷ 展示次数。先算两个百分比之差，再判断这组记录能支持什么结论。</p>
<div class="exercise" data-correct="0">
  <h4>下面哪句话能得到这两条记录的支持？</h4>
  <button class="choice" data-choice="0">A.　第二条记录的点击率高约 0.0545 个百分点</button>
  <button class="choice" data-choice="1">B.　换了字体就一定会提高点击率</button>
  <button class="choice" data-choice="2">C.　这说明我们的商家激活率提升了约 5%</button>
  <div class="result" aria-live="polite"></div>
  <div class="printAnswer" data-feedback="">
    参考答案　A · 两数相减约为 0.0545
    个百分点。缺少曝光量和分流信息，不能判断显著性或因果关系。广告点击、商家激活是不同对象的行为。
  </div>
</div>

<div class="citation"><h4>真实研究 · 怎样看待“这张更好看”？</h4><p>CreativeRanking 研究把视觉评估作为新创意的初步判断，之后随着实际反馈更新。课堂可用评分表做上线前筛选。要说明点击或成交变化，还需要相应行为数据。</p><a href="https://github.com/alimama-creative/A_Hybrid_Bandit_Model_with_Visual_Priors_for_Creative_Ranking" target="_blank" rel="noopener noreferrer">阿里妈妈 · CreativeRanking ↗</a></div>
<details class="teacher"><summary>讲师提示与追问</summary><div>请学生找出哪些数字属于公开广告记录、哪些是上节漏斗演练、哪些来自本人观察。请学生说清楚每项数据能回答什么问题。</div></details>`,"project-review/experiment":`<p>拿出第 2 课的指南初稿和修订稿，标出针对上一个问题的那处变化。若改了很多地方，挑出最关键的一句单独复测。</p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>位置</th>
<th>试点指南 v1</th>
<th>修订稿 v2</th>
</tr>
</thead>
<tbody><tr>
<td>选图之前</td>
<td>选一张最有早餐氛围的图。</td>
<td>先核对售卖清单。只卖一只杯子，排除多出托碟、杯子或花纹的候选图。</td>
</tr>
<tr>
<td>选图之后</td>
<td>保存后检查商品是否和原图一致。</td>
<td>保留原来的保存后检查。</td>
</tr>
</tbody></table></div>
<div class="exercise"><h4>写出发给商家的新版本</h4><label>旧版原句与新版原句<textarea data-field="changePair" placeholder="旧版放在哪里？新版用哪一句提醒商家做出什么判断？"></textarea></label></div>
<h3>现场做一次选图复测</h3>
<ol>
<li>邀请一位没看过答案的同伴，征得同意后用匿名编号记录。给对方看商品档案、新版指南和与上次相同的候选图。换了品类就用自己准备的那组图。</li>
<li>只说“请选一张你愿意交给店主的图，并说说理由”。先记录对方的第一选择、用时和是否求助，再核对答案。若对方看过第 1 课示例，改用未见过的图片或标注为演练。</li>
<li>对照上一章写下的规则判断是否通过。独立选对图、提示后选对、误选要分开记录。没人可参与时，用下方模拟记录演练，保留“待实测”标记。</li>
</ol>
<details class="answer"><summary>陶瓷店复测用图 · 首次选择后再看反馈</summary><div>
<div class="exercise">
  <h4>看图投票 · 哪张可以作为早餐详情图？</h4>
  <p>模拟构图示意。对照商品档案，点击一张图作答。</p>
  <div class="compare">
    <button class="choice" data-cup="0">
      <svg viewBox="0 0 218 155" role="img" aria-label="两朵花的单杯">
        <rect width="218" height="155" fill="#f9e4c4"></rect>
        <path d="M0 0h165L20 155H0M192 0h26v22L87 155H46Z" fill="#fff5dd"></path>
        <path d="M0 76h218v79H0Z" fill="#eac292"></path>
        <path d="M0 109h218M0 137h218M0 90h218" stroke="#cd9f67" opacity=".6"></path>
        <g fill="#ce8343" stroke="#b66f35" stroke-width="2">
          <path d="M-8 80Q8 54 17 66C26 49 43 60 41 72Q55 66 55 86L12 95Z"></path>
          <path d="M13 72l7 7m10-9 5 7" stroke="#ffdda8" stroke-width="4"></path>
        </g>
        <ellipse cx="116" cy="127" rx="65" ry="11" fill="#996839" opacity=".34"></ellipse>
        <g stroke="#4e3825" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path
            d="M137 69Q177 47 176 80Q175 103 139 103v-10Q166 92 166 78Q167 64 137 80Z"
            fill="#fffcef"
          ></path>
          <path d="M57 53Q57 106 66 119C79 132 126 132 137 119Q146 105 146 53Z" fill="#fffdf4"></path>
          <ellipse cx="101.5" cy="53" rx="44.5" ry="12" fill="#fffdf4"></ellipse>
          <ellipse cx="101.5" cy="53" rx="38" ry="8.5" fill="#955637" stroke-width="1.8"></ellipse>
          <g transform="translate(85 93) scale(0.72)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
          <g transform="translate(118 93) scale(0.72)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
        </g>
      </svg>
      <b>候选 A</b>
    </button>
    <button class="choice" data-cup="1">
      <svg viewBox="0 0 218 155" role="img" aria-label="一朵花的单杯">
        <rect width="218" height="155" fill="#f9e4c4"></rect>
        <path d="M0 0h165L20 155H0M192 0h26v22L87 155H46Z" fill="#fff5dd"></path>
        <path d="M0 76h218v79H0Z" fill="#eac292"></path>
        <path d="M0 109h218M0 137h218M0 90h218" stroke="#cd9f67" opacity=".6"></path>
        <g fill="#ce8343" stroke="#b66f35" stroke-width="2">
          <path d="M-8 80Q8 54 17 66C26 49 43 60 41 72Q55 66 55 86L12 95Z"></path>
          <path d="M13 72l7 7m10-9 5 7" stroke="#ffdda8" stroke-width="4"></path>
        </g>
        <ellipse cx="116" cy="127" rx="65" ry="11" fill="#996839" opacity=".34"></ellipse>
        <g stroke="#4e3825" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path
            d="M137 69Q177 47 176 80Q175 103 139 103v-10Q166 92 166 78Q167 64 137 80Z"
            fill="#fffcef"
          ></path>
          <path d="M57 53Q57 106 66 119C79 132 126 132 137 119Q146 105 146 53Z" fill="#fffdf4"></path>
          <ellipse cx="101.5" cy="53" rx="44.5" ry="12" fill="#fffdf4"></ellipse>
          <ellipse cx="101.5" cy="53" rx="38" ry="8.5" fill="#955637" stroke-width="1.8"></ellipse>
          <g transform="translate(101 93) scale(1)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
        </g>
      </svg>
      <b>候选 B</b>
    </button>
    <button class="choice" data-cup="2">
      <svg viewBox="0 0 218 155" role="img" aria-label="带托碟的单杯">
        <rect width="218" height="155" fill="#f9e4c4"></rect>
        <path d="M0 0h165L20 155H0M192 0h26v22L87 155H46Z" fill="#fff5dd"></path>
        <path d="M0 76h218v79H0Z" fill="#eac292"></path>
        <path d="M0 109h218M0 137h218M0 90h218" stroke="#cd9f67" opacity=".6"></path>
        <g fill="#ce8343" stroke="#b66f35" stroke-width="2">
          <path d="M-8 80Q8 54 17 66C26 49 43 60 41 72Q55 66 55 86L12 95Z"></path>
          <path d="M13 72l7 7m10-9 5 7" stroke="#ffdda8" stroke-width="4"></path>
        </g>
        <ellipse cx="116" cy="127" rx="65" ry="11" fill="#996839" opacity=".34"></ellipse>
        <g stroke="#4e3825" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M36 119C35 153 179 153 182 119Z" fill="#e2c49d"></path>
          <ellipse cx="109" cy="119" rx="73" ry="15" fill="#fffcf2"></ellipse>
          <path
            d="M137 69Q177 47 176 80Q175 103 139 103v-10Q166 92 166 78Q167 64 137 80Z"
            fill="#fffcef"
          ></path>
          <path d="M57 53Q57 106 66 119C79 132 126 132 137 119Q146 105 146 53Z" fill="#fffdf4"></path>
          <ellipse cx="101.5" cy="53" rx="44.5" ry="12" fill="#fffdf4"></ellipse>
          <ellipse cx="101.5" cy="53" rx="38" ry="8.5" fill="#955637" stroke-width="1.8"></ellipse>
          <g transform="translate(101 93) scale(1)" stroke-width="1.4">
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(0)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(45)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(90)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(135)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(180)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(225)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(270)"></ellipse>
            <ellipse rx="6.2" ry="9" cy="-11" fill="#ff763d" transform="rotate(315)"></ellipse>
            <circle r="11" fill="#ffda77"></circle>
            <path d="M-4-3v2m8-2v2M-5 2q5 6 10 0" fill="none" stroke-width="2"></path>
          </g>
        </g>
      </svg>
      <b>候选 C</b>
    </button>
  </div>
  <div class="result" aria-live="polite"></div>
  <div class="printAnswer">选 B。A 图案数量有误，C 容易误认成套装。</div>
</div>

</div></details>
<div class="exercise"><h4>保存本轮结果</h4><label>复测记录<textarea data-field="recheck" placeholder="实测或模拟 / 匿名编号 / 指南版本 / 第一选择与理由 / 用时 / 提示次数 / 是否通过"></textarea></label></div>
<details class="answer"><summary>没有同伴时可用的模拟记录</summary><div>P02 首次阅读 v2，在 48 秒时选择 B，解释“杯子只有一朵花，旁边也没多出托碟”。没有接受提示。按预定标准，选图环节通过。没有测试生成和保存，不能记为全流程独立完成。</div></details>
<div class="citation"><h4>方法依据 · 主持式试用与对照测试</h4><p>本轮固定候选图以减少生成随机性的影响，观察具体行为。不同同伴各试一次，无法证明改版带来的提升幅度。后续若有足够流量，可随机分配指南版本，比较独立完成率，并监测误选率和用时。</p><a href="https://github.com/18F/methods/blob/main/_methods/usability-testing.md" target="_blank" rel="noopener noreferrer">18F · 可用性测试 ↗</a> <a href="https://github.com/18F/methods/blob/main/_methods/multivariate-testing.md" target="_blank" rel="noopener noreferrer">18F · 多变量测试 ↗</a> <a href="https://github.com/18F/methods/blob/main/_methods/design-hypothesis.md" target="_blank" rel="noopener noreferrer">18F · 设计假设 ↗</a></div>`,"project-review/delivery":`<p>把材料交给一名没参加项目的同学，请他依次核对。先确认商品不会误导买家，再决定指南适合发给哪些商家。<strong>完成本次交付也可以得出“暂缓扩大”的结论。</strong></p>
<div class="tablewrap"><table>
<thead>
<tr>
<th>交付内容</th>
<th>对方应能核对什么</th>
</tr>
</thead>
<tbody><tr>
<td>原图、详情图、活动图与修改对比</td>
<td>商品、数量、配件和原图一致。活动文案不遮挡商品。</td>
</tr>
<tr>
<td>一页商家指南 v2 与品类清单</td>
<td>店主能找到第一步、验收条件和失败时的处理方法。</td>
</tr>
<tr>
<td>匿名试用与复测记录</td>
<td>区分实际观察和课堂模拟，写明提示次数、验收结果及未测步骤。</td>
</tr>
<tr>
<td>下一轮试用建议</td>
<td>指明适用品类、待解决的问题和再次验收的条件。</td>
</tr>
</tbody></table></div>
<div class="exercise" data-correct="1"><h4>交付判断 · P02 独立选对了图，能扩大到全部店铺吗？</h4>
<button class="choice" data-choice="0">A. 可以，记录为新商家激活率 100%。</button>
<button class="choice" data-choice="1">B. 先交付陶瓷店指南，安排同品类的小范围全流程试用。</button>
<button class="choice" data-choice="2">C. 直接把陶瓷店检查清单发给所有箱包店。</button>
<div class="result" aria-live="polite"></div><div class="printAnswer" data-feedback>参考答案　B。P02 只完成了选图，无法说明其他店铺能独立生成和保存合格图。若仍有误导风险，应先退回修改再复测。</div></div>
<div class="exercise"><h4>完成交接</h4><label class="check"><input type="checkbox" data-save="imageChecked">原图、两张成图和修改对比已核对</label><label class="check"><input type="checkbox" data-save="guideChecked">新版指南和对应品类验收清单已定稿</label><label class="check"><input type="checkbox" data-save="logChecked">记录已匿名，模拟数据与实际观察已分开</label><label>交付决定和范围<textarea data-field="decision" placeholder="交付哪个版本、给哪些店铺？继续小范围试用还是暂缓？下次满足什么条件才扩大？"></textarea></label></div>
<p>下一章用一页纸总结这个项目。保留以上文件，方便读者逐条核对你的结论。</p>
`,"project-review/final":`<h3>本课总结</h3>
<p>这节课从同伴试用记录中选出了一个问题，修改了指南并复测关键步骤。最后的交付决定取决于验证范围。独立选对图只能支持选图步骤的判断，要评估完整流程，还要观察生成、保存和验收。</p>
<h3>课堂收尾 · 一页项目总结</h3>
<p><strong>本课最后预留 20–30 分钟。</strong> 把刚才的交付决定写成一页项目总结，交给负责下一轮试用的运营同事。请同伴读完后，用自己的话说出“改了什么、哪些已经验证、下一步先做什么”。如果他说不清，就补上缺失的依据。</p>
<details class="answer"><summary>示例 · 陶瓷店试点总结（教学模拟）</summary><div><p><b>目标</b>　帮助新商家独立选出与原图一致的商品图，避免把拍摄道具当成赠品。</p><p><b>发现与改动</b>　P01 偏好带托碟的图，得到一次提示后才选对。指南 v2 在选图前增加了售卖清单核对，保留保存后的复核。</p><p><b>结果</b>　P02 无提示选对 B，能指出图案与配件的差异。这次仅测了选图，没有验证完整出图流程。</p><p><b>决定</b>　交付陶瓷店试用版，暂不向所有品类推广。下一轮请未参与过的店主走完整流程，记录独立保存合格图人数和误选原因。</p></div></details>
<div class="exercise" data-sheet>
<h4>一页项目总结</h4>
<p>前面填写的内容会自动带入。可直接修改，修改也会同步到对应章节。</p>
<label>商家需求与项目目标<textarea data-field="summaryGoal" placeholder="哪类商家在什么场景遇到了什么困难？这次优先解决什么？"></textarea></label>
<label>试用中发现的问题<textarea data-field="issue" placeholder="写一条可核对的观察。"></textarea></label>
<label>指南修改前后<textarea data-field="changePair" placeholder="改了哪一句，为什么？"></textarea></label>
<label>复测的成功标准<textarea data-field="criterion" placeholder="怎么判断商家独立完成？"></textarea></label>
<label>复测结果和证据来源<textarea data-field="recheck" placeholder="注明实测或模拟。附匿名记录编号和未测试的环节。"></textarea></label>
<label>交付决定和范围<textarea data-field="decision" placeholder="交付给谁，哪些结论还不能下？"></textarea></label>
<label>下一步行动<textarea data-field="nextTrial" placeholder="接下来由谁验证什么？看哪个指标？"></textarea></label>
<button type="button" class="outline" data-export-sheet="双11商家试用项目总结">下载我的项目总结</button>
</div>

<details class="answer"><summary>查看结课评分标准</summary><div>
<div class="exercise">
  <h4>作业评判 · 四项各 0–2 分</h4>
  <p>缺失记 0 分，有产出但缺关键证据记 1 分，达到下列要求记 2 分。按实际交付逐项评分。</p>
  <div class="grade">
    <div class="between scoreline">
      <div>
        <b>项目逻辑</b>
        <small>从商家问题到运营动作，再到验证结果，前后对应。</small>
      </div>
      <select data-save="gradeDelivery0" aria-label="项目逻辑得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>指南改进</b>
        <small>指南的具体修改能对应到试用问题，前后版本可比较。</small>
      </div>
      <select data-save="gradeDelivery1" aria-label="指南改进得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>证据与边界</b>
        <small>复测有成功标准和匿名记录，实测与模拟分开，未测环节有说明。</small>
      </div>
      <select data-save="gradeDelivery2" aria-label="证据与边界得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="between scoreline">
      <div>
        <b>交付决定</b>
        <small>明确适用范围、剩余风险和下一轮验收条件。</small>
      </div>
      <select data-save="gradeDelivery3" aria-label="交付决定得分">
        <option value="">待评</option>
        <option>0</option>
        <option>1</option>
        <option>2</option>
      </select>
    </div>
    <div class="result" aria-live="polite"></div>
  </div>
</div>

</div></details>
<h3>结课作业 · 课后提交</h3>
<p>根据同伴反馈修订课堂上的一页项目总结，把它与以下材料放在同一份项目文件夹里。</p>
<ol>
<li><strong>商品图</strong>　原图、详情图、活动图及修改前后对比。</li>
<li><strong>商家指南</strong>　标注版本的指南初稿、修订稿和对应品类的验收清单。</li>
<li><strong>验证记录</strong>　匿名试用与复测记录，注明是否提供过提示。若使用模拟案例，请标出尚未实测的内容。</li>
</ol>
<p><strong>提交前自查</strong>　请一位没参加项目的同学读完总结，看看他能不能说出改动依据、交付范围和下一步。若有一项说不清，补上证据或写明限制，再下载最终版。</p>
`},printIntro:`<section class="sect">
  <h2 class="sectionTitle">
    <svg class="burst" viewBox="0 0 28 28" aria-hidden="true">
      <path
        d="M14 3v22M3 14h22M6 6l16 16M6 22 22 6"
        stroke="currentColor"
        stroke-width="4.6"
        stroke-linecap="round"
      />
    </svg>
    项目背景
  </h2>
  <div class="pane">
    <h3>让新商家独立做出第一张可用图</h3>
    <p>
      以淘宝双 11 为业务节点，模拟平台侧 AI
      产品运营实习生的工作。双 11 前，中小商家需要为多款商品备图，逐款拍摄成本高，AI 换景又可能改变商品细节。以陶瓷店为试点，再从鞋履、箱包、灯具中选一个品类，检验指南能否复用。
    </p>
    <p>
      课堂用阿里妈妈「万相营造」作为产品原型。作图可在任意支持保留商品主体、替换背景的工具中完成，无需登录店铺或真正投放。
    </p>
    <div class="tablewrap">
      <table>
        <thead>
          <tr>
            <th>阶段</th>
            <th>关键判断</th>
            <th>交付物及下一步</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>第 0 课</td>
            <td>工具和两张参考图是否就绪？</td>
            <td>课前约 15 分钟，准备商品特征和两种场景的用途说明。</td>
          </tr>
          <tr>
            <td>第 1 课</td>
            <td>画面能否真实呈现商品？</td>
            <td>两张场景图和修改记录，供第二课评估。</td>
          </tr>
          <tr>
            <td>第 2 课</td>
            <td>商家能否独立完成？</td>
            <td>一页活动指南与一次同伴试用记录，供第三课复测。</td>
          </tr>
          <tr>
            <td>第 3 课</td>
            <td>修订后的指南能否交付？</td>
            <td>复测、交付指南和验收结果。最后 20–30 分钟完成一页项目总结。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="minor">
      本课为教学模拟。店铺、任务、评分阈值、演练数据由课程设定。公开案例和方法均标注出处，不代表淘宝官方教程、平台规则或实习经历。
    </p>
  </div>
</section>
`,activities:p});})();
