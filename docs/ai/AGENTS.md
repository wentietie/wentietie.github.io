<!-- Parent: ../../AGENTS.md -->

# docs/ai

## Purpose

AI and LLM documentation covering large language model study materials and related AI topics.

## Key Files

| File | Purpose |
|------|---------|
| `llm/chatglm/part1.md` | ChatGLM study notes |
| `llm/llm-study/part1.md` | LLM learning materials |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `agent-handbook/` | 阿里云 AI Agent Handbook 正文（原生 md 路由页：`index.md` 为全书目录，其余为篇/章页面）+ `native-handbook/` 为 AI Native 手册索引页 |
| `agent-roadmap/` | Agent 产品开发者学习路线：8 项能力、4 个阶段、12 个仓库（单页 `index.md`） |
| `llm/chatglm/` | ChatGLM model documentation |
| `llm/llm-study/` | General LLM study materials |

## For AI Agents

- Content is in Simplified Chinese
- Focus on LLM concepts, architectures, and applications
- Image assets stored in relevant subdirectory `images/` folders

## Dependencies

- Parent: `docs/AGENTS.md`

<!-- MANUAL: -->

## AI Agent Handbook 约定

- 正文是**原生 md 路由页**（`docs/ai/agent-handbook/**.md`），图片在 `docs/public/agent-handbook/images/`，许可副本 `docs/public/agent-handbook/LICENSE.txt`。
- `index.md` 是全书目录，条目固定为 `- [标题](/ai/agent-handbook/xxx)`；`rspress.config.ts` 的 `getHandbookSidebar()` **依赖这个格式**生成侧栏，改目录条目格式必须同步改配置。
- 页面路由：篇首页 `xxx/index.md` → `/ai/agent-handbook/xxx/`；章节页 `xxx/chapter-04.md` → `/ai/agent-handbook/xxx/chapter-04`。
- 数学公式只出现在 `cases/jev/decision-model-evals.md` 与 `optimization/chapter-17/overview.md`；KaTeX 样式按路由注入，别改成全站注入。
- mermaid 图由 `docs/public/agent-handbook/mermaid-render.js` 客户端渲染，mermaid 产物在 `docs/public/agent-handbook/vendor/`，用 `npm run vendor:mermaid` 刷新。
- 转载来源：阿里云 AI Agent Handbook（Apache-2.0），正文可转载但**必须保留署名与 LICENSE.txt**。

