@AGENTS.md

# 约束
- 【重要】所有的更改都要基于现有代码而不是当前上下文
- 【重要】优先使用opencli相关工具进行文档查找等操作
- 【重要】进入对应目录后要读取目录下的AGENTS.MD文档。没有则跳过。
- 【重要】任务完成后切换subagent 审视当前任务是否按照预期进行完成。

# 内容与路由约束（2026-12 手册原生化后固化）
- 【重要】正文必须放在 `docs/**/*.md`（Rspress 原生路由页），**禁止**用 `docs/public/` 下的静态 HTML 充当正文——静态页没有侧栏、大纲、搜索。
- 【重要】只用 `.md` 不用 `.mdx`：md 模式才保留原始 HTML；mdx 模式下 `<br>`、字符串 `style`、`{...}`、HTML 注释会编译失败。
- 【重要】站内链接写绝对路径（`/ai/agent-handbook/xxx`）；`checkDeadLinks` 会在构建期把指向不存在路由的链接判为死链并**中断构建**。上游的 `[标题](<./x.md>)` 尖括号写法必须改写。
- 【重要】图片用绝对路径（`/agent-handbook/images/xxx.png`），实体放 `docs/public/` 下。
- 【重要】`:::` 容器必须带类型（tip/note/warning/caution/danger/info/details），裸 `:::` 会变成正文文字。
- 【重要】数学公式**只在 AI Agent Handbook 正文启用**（`rspress.config.ts` 的 `MATH_SCOPE` + `restoreMathOutsideScope()`）；其它目录里的 `$` 记号属于示例文本，不要被公式插件改写。
- 【重要】新增依赖或改配置后必须 `npm run build` 通过再提交；构建失败信息里的 `Dead link found` 优先排查链接。

# 侧栏约束
- 【重要】Rspress 侧栏按路径前缀最长匹配，需要独立侧栏的目录必须在 `themeConfig.sidebar` 里有专属键（如 `/ai/agent-handbook/`）。
- 【重要】侧栏条目指向真实页面路径，不使用 hash 锚点（锚点会导致多个条目同时高亮）。

# 外部内容约束
- 【重要】收录外部书籍/手册前先确认许可：有开源许可的转载并保留署名 + `LICENSE.txt`；**没有许可声明的只做索引页 + 原站链接，不复制正文**。
- 【重要】第三方图片本地化后再入库，注意单次提交体积。

# 临时文件约束
- 【重要】临时脚本、缓存、构建日志用完即删，不入库（`.gitignore` 已忽略 `.tmp-*`）。
