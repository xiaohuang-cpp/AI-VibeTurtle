/*
 * 社区模块数据 —— 扩展卡牌只需要在这个数组末尾新增一项，页面会自动生成卡牌。
 *
 * 字段说明：
 *   id      唯一英文标识
 *   title   卡牌中文名
 *   en      英文副标题
 *   glyph   卡牌中央的大字符号（建议 1 到 5 个字符）
 *   hue     主题色相，0 到 360（决定这张卡牌的颜色）
 *   desc    一句话介绍
 *   status  "open" 已开放 / "soon" 筹备中
 *   href    已开放模块的入口页面（status 为 open 时必填）
 */
window.MODULES = [
  {
    id: "frontend",
    title: "前端开发",
    en: "Frontend",
    glyph: "</>",
    hue: 28,
    desc: "从零开始，借助 Agent 学会搭建网页与交互界面。第一站，也是本社区自己的构建过程。",
    status: "open",
    href: "frontend.html"
  },
  {
    id: "llm",
    title: "大模型",
    en: "Large Language Models",
    glyph: "LLM",
    hue: 205,
    desc: "理解大模型如何工作，怎样选型、调用与评估。",
    status: "soon"
  },
  {
    id: "agent",
    title: "智能体",
    en: "Agents",
    glyph: "AGT",
    hue: 160,
    desc: "让模型使用工具、规划任务，完成真实的多步工作。",
    status: "soon"
  },
  {
    id: "prompt",
    title: "提示词工程",
    en: "Prompt Engineering",
    glyph: "“ ”",
    hue: 335,
    desc: "把需求说清楚的方法，是用好所有 AI 工具的基本功。",
    status: "soon"
  },
  {
    id: "rag",
    title: "知识库与检索",
    en: "RAG",
    glyph: "RAG",
    hue: 255,
    desc: "让模型读懂你的资料，做出可靠的问答与搜索。",
    status: "soon"
  },
  {
    id: "multimodal",
    title: "多模态",
    en: "Multimodal",
    glyph: "◐",
    hue: 12,
    desc: "图像、音频、视频与文本，在同一个模型里相遇。",
    status: "soon"
  },
  {
    id: "coding",
    title: "AI 编程",
    en: "AI Coding",
    glyph: "{ }",
    hue: 120,
    desc: "与编程助手协作，更快地写出、读懂并修好代码。",
    status: "soon"
  },
  {
    id: "deploy",
    title: "部署与运维",
    en: "Deployment",
    glyph: "↑",
    hue: 48,
    desc: "把模型与应用稳定地交付给真实用户。",
    status: "soon"
  }
];
