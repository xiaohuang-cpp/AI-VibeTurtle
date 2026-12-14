(function () {
  "use strict";

  var PAGES = [
    {
      tag: "上篇 01 · 核心概念与工作台",
      title: "先搞懂：VS Code 是什么？Agent 是什么？",
      goal: "VS Code（Visual Studio Code）是微软推出的免费开源代码编辑器，用来打开和管理整个网页项目文件夹。普通网页版 AI 只能对话给建议；而 Coding Agent（如 Cursor、Claude Code、Antigravity 等）具备读写文件与执行命令的能力，能直接替你搭建和修改项目。",
      f12: "去 code.visualstudio.com 下载安装 VS Code，常用基础插件：Chinese (Simplified) 中文包、Live Server（一键本地预览网页）。",
      prompt: "我刚在 VS Code 打开了一个空白项目文件夹。请帮我规划标准的静态网页目录结构（HTML、CSS、JS 与数据分离），并解释每个文件的作用。",
      task: "验证任务：在右页切换「概念对比」与「标准项目结构」，分清普通 AI 与 Agent 的区别，再点开各文件了解通用分工。",
      foot: "上篇进度 1/3：理解 VS Code、Agent 与通用项目目录"
    },
    {
      tag: "上篇 02 · 运行与调试",
      title: "本地服务与 F12：为什么不能只双击打开",
      goal: "直接双击 .html（file:// 协议）常会遇到字体不加载、外部资源被浏览器安全拦截的问题。让 Agent 启动本地服务器（http://localhost），才是真实的运行环境。",
      f12: "按 F12 记住三大面板：Elements 看结构样式、Console 看红色 JS 报错、Network 看资源有没有 404 加载失败。",
      prompt: "请帮我用 Python 或 Node 在当前目录启动一个本地 HTTP 测试服务器，给我可访问的 localhost 地址，并检查 Console 是否有报错。",
      task: "验证任务：在右页切换 file:// 与 http://localhost，观察资源加载状态和报错提示的区别。",
      foot: "上篇进度 2/3：掌握 localhost 本地运行与 F12 三大面板"
    },
    {
      tag: "上篇 03 · 工程管理与存档",
      title: "安全网：Git 时光机与包管理",
      goal: "零基础最怕“Agent 改着改着把原本好看的页面改崩了”。Git 就是你的无限存档时光机；而 Node.js / pnpm 与 package.json 则是以后引入 React/Next.js 时的工具清单。",
      f12: "每当你觉得当前页面效果很满意，就立刻让 Agent 用 Git 提交一次快照（Commit）；一旦改坏，随时一键退回。",
      prompt: "当前版本效果我很满意，请帮我用 Git 初始化并提交一个存档节点（Commit），写清楚本次修改内容，方便后续随时回退。",
      task: "验证任务：在右页依次点「让 Agent 改版（模拟改崩）」再点「一键回退到存档点」，体验零风险试错。",
      foot: "上篇进度 3/3：工程环境就绪，下一页正式开始造卡！"
    },
    {
      tag: "下篇 04 · 卡牌骨架",
      title: "只放内容：卡牌的 HTML 素颜",
      goal: "制作精美卡牌的第一步，不是画框，而是先把牌面上的文字信息（英文副标题、中文名、符号、状态）声明出来。",
      f12: "按 F12 打开 Elements 面板，你会看到卡牌其实只是一组 <h3>、<p>、<span> 标签，没有任何比例和装饰。",
      prompt: "帮我建一张社区模块卡牌的 HTML 骨架，包含符号 </>、英文名 FRONTEND、中文名“前端开发”和状态“已开放”，先不加样式。",
      task: "验证任务：观察右页白底黑字的原始文本——它还完全不像一张卡牌，下一页我们给它穿上金框皮肤。",
      foot: "造卡进度 1/7：纯 HTML 内容骨架"
    },
    {
      tag: "下篇 05 · 比例与金框皮肤",
      title: "1:1.65 比例、拱窗与 24K 金框",
      goal: "用 CSS 给同一段 HTML 穿上“实体卡牌皮肤”：锁定 1:1.65 塔罗牌比例，挖出拱形卡窗，叠加 24K 金属渐变边框与酒红铭牌。",
      f12: "在 F12 Styles 里查看 .gc，能看到 aspect-ratio: 1 / 1.65；查看 .gc-frame，能看到用 SVG mask 镂空出来的金框。",
      prompt: "给这张卡牌设置 1:1.65 竖版比例，用 CSS 渐变做出深色拱形卡窗、24K 金色镂空边框和底部酒红色铭牌。",
      task: "验证任务：对比上一页，现在它已经长成了一张静态的精装金卡。",
      foot: "造卡进度 2/7：CSS 比例、拱窗与金框完成"
    },
    {
      tag: "下篇 06 · 交互与卡背",
      title: "接通神经：点击翻转 & 扫光",
      goal: "一张死板的图片不够高级。用 JS 给卡牌绑定点击翻转，并用 CSS backface-visibility 做出酒红色的封印卡背。",
      f12: "在 F12 里可以看到正面和背面两层 .gc-face，背面旋转了 180deg 并隐藏了背面穿透（backface-visibility: hidden）。",
      prompt: "给卡牌加上酒红色卡背，用 JS 监听点击按钮触发 rotateY(180deg) 翻面动画，并加上悬停金色扫光。",
      task: "验证任务：点击右页下方的「翻转查看卡背」，确认卡牌能平滑翻到背面再翻回来。",
      foot: "造卡进度 3/7：具备翻面交互与悬停扫光"
    },
    {
      tag: "下篇 07 · 响应式缩放",
      title: "多端适配：卡牌在不同屏幕等比缩放",
      goal: "一张卡片既要在 1440px 电脑屏上舒展，又不能在 390px 手机屏上被裁切。用相对单位和宽度约束让卡牌等比缩放。",
      f12: "在 F12 切换手机/桌面视口，观察卡牌如何保持 1:1.65 比例整体缩小，铭牌文字不会挤出边框。",
      prompt: "让卡牌宽度根据容器自适应缩放（如 clamp(140px, 20vw, 220px)），内部字号按卡牌宽度比例计算，保证手机端不溢出。",
      task: "验证任务：拖动右页的「容器宽度」滑块，看卡牌如何随容器优雅缩小而不变形。",
      foot: "造卡进度 4/7：支持桌面与手机端等比适配"
    },
    {
      tag: "下篇 08 · 2.5D 破框视差",
      title: "点睛之笔：破框金环与 3D 视差",
      goal: "让卡牌从“平面贴纸”变成“立体流麻盒”。把金环和 </> 符号放到 translateZ(54px) 前方，随鼠标产生真实景深错位。",
      f12: "在 F12 选中 .gc-sym，能看到 transform: translateZ(54px)；父容器必须有 preserve-3d，立体感才会生效。",
      prompt: "开启 preserve-3d，把金环放在 26px、主符号放在 54px 景深，加入卡窗星尘层，监听 pointermove 平滑倾斜并同步移动金框扫光。",
      task: "验证任务：把鼠标移到右页卡牌上晃动，观察 </> 符号、金环与底层卡窗的立体错位。",
      foot: "造卡进度 5/7：完成 2.5D 破框视差与流光质感"
    },
    {
      tag: "下篇 09 · 数据驱动换肤",
      title: "一套模板，生成整个社区卡组",
      goal: "做成一张精美卡牌后，不需要为大模型、智能体再重画 7 遍。把标题、符号、色相（--h）抽成数据，改配置就能换出全新卡牌。",
      f12: "在真实项目中，这类配置通常放在独立的 data/cards.js 或 JSON 文件里。修改 --h 色相变量，整张卡牌氛围瞬间切换。",
      prompt: "把卡牌的中文名、符号、色相和状态抽离为数据对象，通过 JS 注入 CSS 变量 --h，实现一套金框模板无限生成不同模块卡牌。",
      task: "验证任务：在右页直接修改名称、符号或拖动「色相」滑块，亲手变出一张属于你的新模块卡牌！",
      foot: "造卡进度 6/7：已实现数据驱动，可扩展任意模块"
    },
    {
      tag: "下篇 10 · F12 排错与定稿",
      title: "最后一步：排查 3D 破框与文字溢出 Bug",
      goal: "做精美卡牌最常踩两个坑：外层误加 overflow: hidden 导致 3D 立体感被拍扁；铭牌长文字不换行冲出边框。",
      f12: "在 F12 检查 .gc-front 是否误写了 overflow: hidden（它会破坏 preserve-3d），以及铭牌文字是否设置了 white-space: nowrap。",
      prompt: "这张卡牌的 .gc-front 误加了 overflow: hidden 截断了破框金环，且铭牌文字因 white-space: nowrap 溢出。请移除前者并允许正常换行。",
      task: "验证任务：先看右页被截断金环和文字溢出的故障卡，再点「应用 Agent 修复指令」见证它恢复完美。",
      foot: "恭喜通关！你已经掌握了工具链准备与 3D 卡牌开发的全链路。"
    }
  ];

  var idx = 0;
  var turning = false;
  var book = document.getElementById("book");
  var turnSheet = document.getElementById("turn-sheet");
  var bookmarks = document.getElementById("bookmarks");
  var stage = document.getElementById("evo-stage");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var copyBtn = document.getElementById("copy-btn");

  /* ---------- 生成顶部书签（分两组：工具链 + 造卡实战） ---------- */
  PAGES.forEach(function (p, i) {
    if (i === 0 || i === 3) {
      var g = document.createElement("span");
      g.className = "bm-group";
      g.textContent = i === 0 ? "工具链" : "造卡实战";
      bookmarks.appendChild(g);
    }
    var b = document.createElement("button");
    b.type = "button"; b.className = "bm";
    b.textContent = (i + 1 < 10 ? "0" : "") + (i + 1);
    b.title = p.title;
    b.addEventListener("click", function () { goTo(i); });
    bookmarks.appendChild(b);
  });

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- 渲染左页文字 + 右页渐进 Demo（只更新文本与 #evo-stage，不销毁按钮监听） ---------- */
  function fillLeft(i) {
    var p = PAGES[i];
    document.getElementById("ch-tag").textContent = p.tag;
    document.getElementById("p-num-left").textContent = pad2(i + 1) + " / " + pad2(PAGES.length);
    document.getElementById("ch-title").textContent = p.title;
    document.getElementById("ch-goal").textContent = p.goal;
    document.getElementById("ch-f12").textContent = p.f12;
    document.getElementById("ch-prompt").textContent = p.prompt;
    document.getElementById("ch-task").textContent = p.task;
    btnPrev.disabled = i === 0;
  }

  function fillRight(i) {
    var p = PAGES[i];
    document.getElementById("p-num-right").textContent = "DEMO · " + pad2(i + 1);
    document.getElementById("stage-foot").textContent = p.foot;
    btnNext.disabled = i === PAGES.length - 1;
    renderDemo(i);
  }

  function renderPage(i) {
    fillLeft(i);
    fillRight(i);
    book.style.setProperty("--lp", i + 1);
    book.style.setProperty("--rp", PAGES.length - i);
    bookmarks.querySelectorAll(".bm").forEach(function (b, k) { b.classList.toggle("active", k === i); });
  }

  /* 生成同一张精美卡牌的 HTML 模板，按页码逐步解锁能力 */
  function buildCardHTML(opts) {
    var cls = "gc" + (opts.interactive ? " interactive" : "");
    var fCls = "gc-front gc-face" + (opts.clipBug ? " clip-bug" : "");
    var pCls = "gc-plate" + (opts.textBug ? " bug-nowrap" : "");
    return (
      '<div class="gc-stage">' +
        '<div class="' + cls + '" id="evo-gc" style="--h:' + (opts.hue || 28) + ';--gc-w:' + (opts.w || 194) + 'px;--sym-z:' + (opts.depth ? "54px" : "0px") + '">' +
          '<div class="' + fCls + '">' +
            '<div class="gc-win">' + (opts.dust ? '<div class="gc-dust"></div>' : '') + '</div>' +
            '<div class="gc-frame"></div>' +
            (opts.ring ? '<div class="gc-ring"></div>' : '') +
            '<div class="gc-sym" id="gc-sym">' + (opts.sym || "&lt;/&gt;") + '</div>' +
            '<div class="' + pCls + '" id="gc-plate"><b id="gc-en">' + (opts.en || "FRONTEND") + '</b><span id="gc-zh">' + (opts.zh || "前端开发") + '</span></div>' +
            '<div class="gc-state" id="gc-state">' + (opts.state || "已开放") + '</div>' +
            (opts.sheen ? '<div class="gc-sheen"></div>' : '') +
          '</div>' +
          (opts.back ? '<div class="gc-face gc-back"><div>AI · GRIMOIRE<br><small style="opacity:.7">MODULE SEAL</small></div></div>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function bindParallax(el, card) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", (px * 32).toFixed(1) + "deg");
      card.style.setProperty("--rx", (-py * 24).toFixed(1) + "deg");
      card.style.setProperty("--px", (px * 2).toFixed(2));
      card.style.setProperty("--py", (py * 2).toFixed(2));
      card.style.setProperty("--sweep", (50 + px * 80).toFixed(1) + "%");
    });
    el.addEventListener("pointerleave", function () {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--sweep", "50%");
    });
  }

  var cardState = { sym: "</>", zh: "前端开发", en: "FRONTEND", hue: 28, state: "已开放" };

  var TREE_FILES = [
    { name: "my-frontend-app/", depth: 0, folder: true, role: "工程根目录", desc: "整个项目的主文件夹，在 VS Code 中通过「打开文件夹」打开它，Agent 也在这一层读写所有文件。" },
    { name: "public/", depth: 1, folder: true, role: "静态公共资源", desc: "存放无需打包处理的固定资源（如 favicon.ico、robots.txt、静态图片），打包时会原样复制到输出目录。" },
    { name: "src/", depth: 1, folder: true, role: "核心源码目录", desc: "Source 的缩写，几乎所有页面结构、样式、组件与业务逻辑都写在这个目录下。" },
    { name: "assets/", depth: 2, folder: true, role: "待编译资源", desc: "存放全局样式（main.css）、局部图片或字体，构建工具（如 Vite）会自动压缩优化它们。" },
    { name: "components/", depth: 2, folder: true, role: "可复用 UI 组件", desc: "按职责拆分的小积木（如 Card 卡牌组件、Navbar 导航栏），多页面共用，改一处全站同步。" },
    { name: "data/", depth: 2, folder: true, role: "数据与配置层", desc: "存放 modules.json / cards.js 等纯数据，实现“数据与视图分离”，扩充模块只需改这里。" },
    { name: "pages/", depth: 2, folder: true, role: "页面路由视图", desc: "存放具体页面（如首页 index、详情页 detail），在 Next.js/Nuxt 中会自动映射为对应网址路由。" },
    { name: "main.js / main.tsx", depth: 2, folder: false, role: "应用入口脚本", desc: "整个前端应用的启动起点，负责把根组件挂载到网页上，并初始化全局状态与事件。" },
    { name: ".gitignore", depth: 1, folder: false, role: "Git 忽略清单", desc: "告诉 Git 哪些临时/体积巨大的文件夹（如 node_modules、dist）不要上传到云端仓库。" },
    { name: "package.json", depth: 1, folder: false, role: "工程配置清单", desc: "记录项目名称、第三方依赖包（如 React、Tailwind）以及 dev / build 等常用启动脚本命令。" }
  ];

  function renderDemo(i) {
    stage.innerHTML = "";
    if (i === 0) {
      stage.innerHTML =
        '<div class="tool-panel">' +
          '<div class="srv-tabs">' +
            '<button class="srv-btn active" id="p1-role" type="button">VS Code &amp; Agent 是什么</button>' +
            '<button class="srv-btn" id="p1-tree" type="button">VS Code 文件树</button>' +
          '</div>' +
          '<div id="p1-body"></div>' +
        '</div>';
      var p1Role = document.getElementById("p1-role"), p1Tree = document.getElementById("p1-tree"), p1Body = document.getElementById("p1-body");
      function showConcepts() {
        p1Role.classList.add("active"); p1Tree.classList.remove("active");
        p1Body.innerHTML =
          '<div class="concept-grid">' +
            '<div class="concept-card"><strong>普通对话式 AI（只输出文本）</strong>如常规网页聊天：它只提供代码片段，需要人工新建文件、复制粘贴并自行排查报错。</div>' +
            '<div class="concept-card highlight"><strong>Coding Agent（具备工具调用能力）</strong>如 Cursor、Claude Code、Antigravity：可直接读写本地项目文件、运行终端命令并验证页面效果。</div>' +
            '<div class="concept-card"><strong>VS Code（Visual Studio Code）</strong>微软开源的通用代码编辑器：在 Agent 协作中充当“文件浏览器 + 实时预览工作台”。</div>' +
          '</div>';
      }
      function showTree() {
        p1Tree.classList.add("active"); p1Role.classList.remove("active");
        p1Body.innerHTML = '<div class="tool-panel"><div class="tree-list" id="t-list"></div><div class="tree-detail" id="t-detail"></div></div>';
        var tList = document.getElementById("t-list"), tDet = document.getElementById("t-detail");
        function selectFile(k) {
          tList.querySelectorAll(".tree-item").forEach(function (el, m) { el.classList.toggle("active", m === k); });
          tDet.innerHTML = "<strong>" + TREE_FILES[k].name + "（" + TREE_FILES[k].role + "）</strong>" + TREE_FILES[k].desc;
        }
        TREE_FILES.forEach(function (f, k) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "tree-item" + (f.folder ? " folder" : "");
          b.style.setProperty("--depth", f.depth);
          b.innerHTML = "<span>" + (f.folder ? "📁 " : "📄 ") + f.name + "</span><small>" + f.role + "</small>";
          b.addEventListener("click", function () { selectFile(k); });
          tList.appendChild(b);
        });
        selectFile(0);
      }
      p1Role.addEventListener("click", showConcepts);
      p1Tree.addEventListener("click", showTree);
      showConcepts();
    } else if (i === 1) {
      stage.innerHTML =
        '<div class="tool-panel">' +
          '<div class="srv-tabs">' +
            '<button class="srv-btn active" id="s-file" type="button">直接双击 (file://)</button>' +
            '<button class="srv-btn" id="s-http" type="button">本地服务 (localhost)</button>' +
          '</div>' +
          '<div class="srv-screen">' +
            '<div class="srv-url" id="s-url">file:///C:/Users/demo/my-project/index.html</div>' +
            '<div class="srv-log err" id="s-log">[Console 报错] ERR_DISALLOWED_URL / CORS 策略已拦截模块脚本与字体加载，页面交互可能失效。</div>' +
          '</div>' +
        '</div>';
      var sf = document.getElementById("s-file"), sh = document.getElementById("s-http");
      var su = document.getElementById("s-url"), sl = document.getElementById("s-log");
      sf.addEventListener("click", function () {
        sf.classList.add("active"); sh.classList.remove("active");
        su.textContent = "file:///C:/Users/demo/my-project/index.html";
        sl.className = "srv-log err";
        sl.textContent = "[Console 报错] ERR_DISALLOWED_URL / CORS 策略已拦截模块脚本与字体加载，页面交互可能失效。";
      });
      sh.addEventListener("click", function () {
        sh.classList.add("active"); sf.classList.remove("active");
        su.textContent = "http://localhost:5500/index.html";
        sl.className = "srv-log ok";
        sl.textContent = "[Network 200 OK] 所有 HTML / CSS / JS / 字体加载成功，Console 零报错！";
      });
    } else if (i === 2) {
      stage.innerHTML =
        '<div class="tool-panel">' +
          '<div class="git-timeline">' +
            '<div class="git-node current" id="g-v1"><span>Commit #1 · 搭好基础金卡</span><small>稳定存档</small></div>' +
            '<div class="git-node" id="g-v2"><span>Commit #2 · 实验性大改</span><small id="g-v2-tag">未触发</small></div>' +
          '</div>' +
          '<div class="git-preview" id="g-prev">当前页面状态：布局整齐，运行正常 ✓</div>' +
          '<div class="evo-bar">' +
            '<button class="evo-btn" id="g-break" type="button">让 Agent 大改（模拟改崩）</button>' +
            '<button class="evo-btn" id="g-revert" type="button" style="display:none">回退到 Commit #1</button>' +
          '</div>' +
        '</div>';
      var gv1 = document.getElementById("g-v1"), gv2 = document.getElementById("g-v2"), gTag = document.getElementById("g-v2-tag");
      var gp = document.getElementById("g-prev"), gb = document.getElementById("g-break"), gr = document.getElementById("g-revert");
      gb.addEventListener("click", function () {
        gv1.classList.remove("current"); gv2.classList.add("broken"); gTag.textContent = "页面错位";
        gp.classList.add("skew"); gp.textContent = "糟糕！样式被改乱了，卡片歪斜且文字重叠 ✕";
        gb.style.display = "none"; gr.style.display = "inline-block";
      });
      gr.addEventListener("click", function () {
        gv2.classList.remove("broken"); gv1.classList.add("current"); gTag.textContent = "已丢弃";
        gp.classList.remove("skew"); gp.textContent = "已瞬间回到 Commit #1，页面恢复完美 ✓";
        gr.style.display = "none"; gb.style.display = "inline-block";
      });
    } else if (i === 3) {
      stage.innerHTML =
        '<div class="c-raw"><h3>FRONTEND</h3><p>前端开发 · &lt;/&gt;</p><span>状态：已开放</span><button type="button">进入模块</button></div>';
    } else if (i === 4) {
      stage.innerHTML = '<div class="evo-card-shell">' + buildCardHTML({}) + '</div>';
    } else if (i === 5) {
      stage.innerHTML =
        '<div class="evo-card-shell">' + buildCardHTML({ sheen: true, back: true }) +
        '<div class="evo-bar"><button class="evo-btn" id="flip-btn" type="button">翻转查看卡背</button></div></div>';
      var flipped = false;
      document.getElementById("flip-btn").addEventListener("click", function () {
        flipped = !flipped;
        document.getElementById("evo-gc").style.setProperty("--flip", flipped ? "180deg" : "0deg");
        this.textContent = flipped ? "翻回正面" : "翻转查看卡背";
      });
    } else if (i === 6) {
      stage.innerHTML =
        '<div class="evo-card-shell">' +
        '<div class="evo-bar"><label class="evo-ctrl">容器宽度 <input type="range" id="r-sl" min="180" max="340" value="300"> <strong id="r-val">300px</strong></label></div>' +
        '<div class="resp-frame" id="r-frame" style="width:300px">' + buildCardHTML({ sheen: true, w: 174 }) + '</div></div>';
      var sl = document.getElementById("r-sl"), rf = document.getElementById("r-frame"), rv = document.getElementById("r-val");
      sl.addEventListener("input", function () {
        var v = +sl.value;
        rf.style.width = v + "px"; rv.textContent = v + "px";
        document.getElementById("evo-gc").style.setProperty("--gc-w", Math.round(v * 0.56) + "px");
      });
    } else if (i === 7) {
      stage.innerHTML =
        '<div class="evo-card-shell" id="p5-box">' +
        buildCardHTML({ sheen: true, ring: true, depth: true, dust: true, interactive: true }) + '</div>';
      bindParallax(document.getElementById("p5-box"), document.getElementById("evo-gc"));
    } else if (i === 8) {
      stage.innerHTML =
        '<div class="evo-card-shell" id="p6-box">' +
        buildCardHTML({ sheen: true, ring: true, depth: true, dust: true, interactive: true, w: 168, sym: cardState.sym, zh: cardState.zh, en: cardState.en, hue: cardState.hue, state: cardState.state }) +
        '<div class="evo-bar">' +
          '<label class="evo-ctrl">名称 <input type="text" id="d-zh" value="' + cardState.zh + '" maxlength="8"></label>' +
          '<label class="evo-ctrl">符号 <input type="text" id="d-sym" value="' + cardState.sym + '" maxlength="4" style="width:62px"></label>' +
          '<label class="evo-ctrl">色相 <input type="range" id="d-hue" min="0" max="360" value="' + cardState.hue + '" style="width:76px"></label>' +
        '</div></div>';
      var gc6 = document.getElementById("evo-gc");
      bindParallax(document.getElementById("p6-box"), gc6);
      document.getElementById("d-zh").addEventListener("input", function () {
        cardState.zh = this.value || "未命名";
        document.getElementById("gc-zh").textContent = cardState.zh;
      });
      document.getElementById("d-sym").addEventListener("input", function () {
        cardState.sym = this.value || "AI";
        document.getElementById("gc-sym").textContent = cardState.sym;
      });
      document.getElementById("d-hue").addEventListener("input", function () {
        cardState.hue = this.value;
        gc6.style.setProperty("--h", this.value);
      });
    } else if (i === 9) {
      stage.innerHTML =
        '<div class="evo-card-shell" id="p7-box">' +
        buildCardHTML({ sheen: true, ring: true, depth: true, dust: true, interactive: true, clipBug: true, textBug: true, zh: "超长模块名称会导致溢出边框", w: 178 }) +
        '<div class="evo-bar"><button class="evo-btn" id="fix7-btn" type="button">应用 Agent 修复指令</button></div></div>';
      var gc7 = document.getElementById("evo-gc");
      bindParallax(document.getElementById("p7-box"), gc7);
      document.getElementById("fix7-btn").addEventListener("click", function () {
        var f = gc7.querySelector(".gc-front"), pl = document.getElementById("gc-plate");
        var broken = f.classList.toggle("clip-bug");
        pl.classList.toggle("bug-nowrap", broken);
        this.textContent = broken ? "应用 Agent 修复指令" : "已修复（点击可还原 Bug 对比）";
      });
    }
  }

  var pageLeft = document.getElementById("page-left");
  var pageRight = document.getElementById("page-right");
  var sheetFront = document.getElementById("sheet-front");
  var sheetBack = document.getElementById("sheet-back");
  var turnShadow = document.getElementById("turn-shadow");

  function setSheetAngle(deg) {
    turnSheet.style.setProperty("--turn", deg.toFixed(2));
    var p = Math.abs(deg) / 180;
    var mid = Math.sin(Math.PI * p);                   // 0 -> 1 -> 0，翻到 90° 时折痕与阴影最强
    turnSheet.style.setProperty("--crease", mid.toFixed(3));
    turnShadow.style.setProperty("--so", (mid * 0.95).toFixed(3));
    turnShadow.style.setProperty("--sx", (50 + (0.5 - p) * 28).toFixed(1) + "%");
  }

  function clonePageInto(src, dst) {
    dst.innerHTML = "";
    var clone = src.cloneNode(true);
    clone.removeAttribute("id");
    clone.style.height = "100%";
    dst.appendChild(clone);
  }

  /* ---------- 真实双面内容 3D 翻页 + 拖拽手势 ---------- */
  function finishTurn(targetIdx) {
    idx = targetIdx;
    renderPage(idx);
    turnSheet.classList.remove("active", "settling");
    turnShadow.classList.remove("active");
    turning = false;
  }

  function beginTurn(targetIdx, startDeg) {
    var forward = targetIdx > idx;
    turning = true;
    turnSheet.classList.remove("settling");

    if (forward) {
      clonePageInto(pageRight, sheetFront);            // 翻折页正面 = 当前右页
      fillLeft(targetIdx);
      clonePageInto(pageLeft, sheetBack);              // 翻折页背面 = 目标左页
      fillLeft(idx);                                   // 翻页过程中左页保持旧页
      fillRight(targetIdx);                            // 底层右页提前露出新页
    } else {
      clonePageInto(pageLeft, sheetBack);              // 翻折页背面 = 当前左页
      fillRight(targetIdx);
      clonePageInto(pageRight, sheetFront);            // 翻折页正面 = 目标右页
      fillRight(idx);                                  // 翻页过程中右页保持旧页
      fillLeft(targetIdx);                             // 底层左页提前露出新页
    }

    turnSheet.classList.add("active");
    turnShadow.classList.add("active");
    setSheetAngle(startDeg);
  }

  function goTo(nextIdx) {
    if (turning || nextIdx === idx || nextIdx < 0 || nextIdx >= PAGES.length) return;
    if (window.innerWidth <= 820) { idx = nextIdx; renderPage(idx); return; }

    var forward = nextIdx > idx;
    beginTurn(nextIdx, forward ? 0 : -180);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        turnSheet.classList.add("settling");
        setSheetAngle(forward ? -180 : 0);
      });
    });
    setTimeout(function () { finishTurn(nextIdx); }, 700);
  }

  btnPrev.addEventListener("click", function () { goTo(idx - 1); });
  btnNext.addEventListener("click", function () { goTo(idx + 1); });
  window.addEventListener("keydown", function (e) {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") goTo(idx + 1);
    else if (e.key === "ArrowLeft") goTo(idx - 1);
  });

  /* 实时拖拽书页：随手势角度翻折，松手过半自动翻过，否则回弹 */
  var drag = null;
  var spreadEl = document.getElementById("spread");
  spreadEl.addEventListener("pointerdown", function (e) {
    if (turning || window.innerWidth <= 820) return;
    if (e.target.closest("input, button, select, form, .p3d-wrap")) return;
    var rect = spreadEl.getBoundingClientRect();
    var onRight = (e.clientX - rect.left) > rect.width * 0.5;
    var targetIdx = onRight ? idx + 1 : idx - 1;
    if (targetIdx < 0 || targetIdx >= PAGES.length) return;
    drag = { x0: e.clientX, w: rect.width * 0.5, forward: onRight, targetIdx: targetIdx, deg: onRight ? 0 : -180, started: false };
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x0;
    if (!drag.started && Math.abs(dx) < 8) return;
    if (!drag.started) {
      drag.started = true;
      beginTurn(drag.targetIdx, drag.forward ? 0 : -180);
    }
    var ratio = Math.max(0, Math.min(1, (drag.forward ? -dx : dx) / drag.w));
    drag.deg = drag.forward ? -180 * ratio : -180 * (1 - ratio);
    setSheetAngle(drag.deg);
  });
  function endDrag() {
    if (!drag) return;
    var d = drag; drag = null;
    if (!d.started) return;
    var commit = d.forward ? d.deg < -55 : d.deg > -125;
    turnSheet.classList.add("settling");
    if (commit) {
      setSheetAngle(d.forward ? -180 : 0);
      setTimeout(function () { finishTurn(d.targetIdx); }, 680);
    } else {
      setSheetAngle(d.forward ? 0 : -180);
      setTimeout(function () { finishTurn(idx); }, 680);
    }
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  copyBtn.addEventListener("click", function () {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(document.getElementById("ch-prompt").textContent).then(function () {
      copyBtn.textContent = "已复制";
      setTimeout(function () { copyBtn.textContent = "复制提示词"; }, 1200);
    });
  });

  renderPage(0);
})();
