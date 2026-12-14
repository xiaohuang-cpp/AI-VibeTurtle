# AI 学习社区（标准工程目录）

面向零基础学习者、基于 Agent 协作构建的 AI 教学社区。

## 目录结构

```text
AI-Vibe/
├── public/                 # 静态公共资源（图标、固定媒体预留）
├── docs/                   # 教学文档与基础讲义
│   ├── 00-frontend-ecosystem.md
│   └── 01-html/
├── src/                    # 核心源码目录
│   ├── assets/             # 样式表（home.css, frontend.css）
│   ├── data/               # 数据配置层（modules.js，扩展板块只需改这里）
│   ├── scripts/            # 交互逻辑（cosmos.js, home.js, frontend.js）
│   └── pages/              # 页面视图（index.html, frontend.html）
├── index.html              # 根入口（自动跳转至 src/pages/index.html）
├── .gitignore              # Git 忽略清单
└── package.json            # 工程配置与启动脚本
```

## 本地预览

在项目根目录启动本地 HTTP 服务后访问：
- 首页（3D 星盘卡牌）：`http://localhost:8765/src/pages/index.html`
- 前端生态手札（翻书教学）：`http://localhost:8765/src/pages/frontend.html`
# AI-VibeTurtle
