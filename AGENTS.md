<!-- Generated: 2026-04-05 | Updated: 2026-12-06 -->

# web-docs

## Purpose
A personal documentation site built with Rspress (Vite-based documentation framework). Contains comprehensive learning notes covering AI/LLM, JavaScript, frontend frameworks, backend technologies, and server administration.

## Key Files

| File | Description |
|------|-------------|
| `package.json` | Project dependencies - Rspress 2.1.6 + remark-math / rehype-katex / katex / mermaid |
| `rspress.config.ts` | Rspress configuration defining site navigation, sidebar structure, math/mermaid plugin setup |
| `tsconfig.json` | TypeScript configuration |
| `README.md` | Project readme |
| `src/index.tsx` | React component source for API documentation demo |
| `styles/` | Global stylesheets injected via Rspress plugins (`nav-active.css`, `handbook.css`) |
| `scripts/` | Build helper scripts (`copy-mermaid.mjs` vendors mermaid into `docs/public/`) |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `src/` | React component source code (see `src/AGENTS.md`) |
| `docs/` | All documentation content in Markdown (see `docs/AGENTS.md`) |
| `.github/workflows/` | GitHub Actions CI/CD workflows for deployment |
| `.omc/` | oh-my-claudecode plugin state and memory |
| `.idea/` | IntelliJ IDEA project configuration |

## For AI Agents

### Working In This Directory

- **Framework**: Rspress v2.1.6 - Vite-based static site generator for documentation
- **Content root**: All docs are in `/docs/` directory (configured as `root` in rspress.config.ts)
- **Commands**: `npm run dev` (dev server), `npm run build` (production build), `npm run preview` (preview build), `npm run vendor:mermaid` (refresh vendored mermaid bundle)
- **Language**: Documentation is written in Simplified Chinese (中文)

### Development Notes

- The `docs` directory is the document root (not the project root)
- Navigation sidebar is configured in `rspress.config.ts`
- `pluginApiDocgen` parses `./src/index.tsx` for API documentation
- `pluginPreview` enables live preview for code blocks

## Dependencies

### External
- Rspress 2.1.x - Documentation framework
- React 19.x - UI framework (for src/components)
- TypeScript 5.x - Type safety
- remark-math + rehype-katex + katex - Math formula rendering
- mermaid - Client-side diagram rendering (vendored into `docs/public/agent-handbook/vendor/`)

<!-- MANUAL: -->

## 全局约束（手册原生化后固化）

> 以下规则由 2026-12 的「AI Agent Handbook 迁入 Rspress 原生路由」任务沉淀而来，改动文档前请先读。

### 1. 正文必须是 Rspress 原生路由页

- **禁止**把正文 HTML 放在 `docs/public/` 下当静态页。`docs/public/` 只参与 Vite 静态资源拷贝，**不进入 Rspress 路由**，因此没有侧栏、大纲、搜索与主题切换。
- 正文统一放在 `docs/<section>/<page>.md`，路由规则：`docs/ai/agent-handbook/build/chapter-04.md` → `/ai/agent-handbook/build/chapter-04`；`.../index.md` → 目录路由（带尾斜杠）。
- **只用 `.md`，不要用 `.mdx`**：Rspress 的 md 模式才会跑 `rehype_raw`（保留原始 HTML），mdx 模式下 `<br>`、字符串 `style` 属性、`{...}` 表达式、HTML 注释都会导致编译失败。
- md 模式**不支持 JSX/React 组件**（`markdown.globalComponents` 的 ESM 注入在 md 模式下不生效），需要交互效果时用「原始 HTML + 客户端脚本」方案（见 mermaid 约定）。

### 2. 链接与图片

- **站内链接必须写绝对路径**（如 `/ai/agent-handbook/build/chapter-04`）。`checkDeadLinks` 只校验能解析成站内路由的链接，指向不存在路由的链接会让 `npm run build` 直接失败。
- 上游常见的尖括号写法 `[标题](<./某文档.md>)` 在本仓库**必须改写为绝对路径**，不要原样保留。
- **图片用绝对路径**（如 `/agent-handbook/images/xxx.png`），文件放在 `docs/public/...` 下；`remarkImage` 对绝对路径不做 Vite import，文件名保持稳定即可。

### 3. Markdown 语法约定

- `:::` 容器**必须带类型**：`tip | note | warning | caution | danger | info | details`。裸 `:::` 不会渲染成容器，会原样变成正文文字。
- `<script setup>` 块必须删除；页面级 `<style>` 抽到 `styles/handbook.css`，由本地 Rspress 插件通过 `globalStyles` 注入。
- 自定义组件（如 `<ChapterIndex />`）必须替换为普通链接列表，否则其后的内容会被当作标签内容吞掉。

### 4. 数学公式与 mermaid

- 数学公式依赖 `remark-math` + `rehype-katex`（`rspress.config.ts` 的 `markdown.remarkPlugins` / `markdown.rehypePlugins`）。
- **公式只在 AI Agent Handbook 正文启用**（`MATH_SCOPE`）。`remark-math` 是解析期扩展、对全站生效，配置里的 `restoreMathOutsideScope()` 会把范围之外的公式节点还原成普通文本——其它目录（`tang/`、`JavaScript/` 等）里作为示例出现的 `$` 记号因此保持原样，**不要删掉这个插件**。
- KaTeX 样式通过**顶层 `config.head` 的函数形式**按路由注入（只给 `getMathRoutes()` 判定含公式的手册页注入），避免全站加载字体。
- shiki 会把块级公式当成 `language-math` 报错，**必须**配置 `markdown.shiki.onError` 跳过。
- mermaid 图用 ```mermaid 代码围栏 + `docs/public/agent-handbook/mermaid-render.js` 客户端渲染；**不要**引入会把 mermaid 打进共享 chunk 的 Rspress 插件（如 `rspress-plugin-mermaid`）。mermaid 产物由 `npm run vendor:mermaid` 生成到 `docs/public/agent-handbook/vendor/`。
- 公式源码里的下标要写成 `_`（不要写 `\_`，KaTeX 会当成字面下划线），行内公式里不要用 `\[` / `\]`。

### 5. 侧栏

- Rspress 侧栏按**路径前缀最长匹配**，`themeConfig.sidebar` 的键就是路由前缀；每个需要独立侧栏的目录都要有专属键（如 `/ai/agent-handbook/`），否则会落到更宽泛的分组里。
- 侧栏条目必须指向真实页面路径，**不能用 hash 锚点**（`matchPath` 只比较 pathname，锚点会让多个条目同时高亮）。
- 手册侧栏由 `rspress.config.ts` 的 `getHandbookSidebar()` 从 `docs/ai/agent-handbook/index.md` 的目录条目解析生成，条目格式固定为 `- [标题](/ai/agent-handbook/xxx)`。

### 6. 外部内容收录

- 收录外部书/手册前**必须**确认许可：有明确开源许可（如 Apache-2.0）的可转载，并保留署名与 `LICENSE.txt` 副本；**没有许可声明的只做索引页 + 原站链接，不复制正文**（例如 AI Native 研发范式实践手册）。
- 图片本地化后再入库，注意单次提交的体积（手册图片约 260MB）。

### 7. 临时文件

- 临时脚本、缓存、构建日志一律不入库；`.gitignore` 已忽略 `.tmp-*`，自行产生的临时文件用完即删。

