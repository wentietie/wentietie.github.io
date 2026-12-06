:::tip 来源
- 原文（公众号）：[有人自研半年的 Agent 被 Claude Code 打趴了，Agent 产品开发者到底该学什么？](https://mp.weixin.qq.com/s/vh5kHrgMG9HM8P-mSoJ5HA)
- 复盘视频（B 站）：[我们自研了半年的 Agent，被 Claude Code 一拳打趴了](https://www.bilibili.com/video/BV18ikmzGELd)

:::

# Agent 产品开发者学习路线：8 项能力 · 4 个阶段 · 12 个仓库

> 本文是公众号「灵境星匠AI」文章《有人自研半年的 Agent 被 Claude Code 打趴了，Agent 产品开发者到底该学什么？》的要点整理，观点归属原作者。原文发布于 2026-12-06 00:15。
>
> 文中的 Star 数、章节数等数据均为原文发布时的口径。

## 背景：半年自研的 Agent，输给了一次模型升级

- 2026-12-04，B 站 UP 主「数字黑魔法」发布视频《我们自研了半年的 Agent，被 Claude Code 一拳打趴了》，到 12-05 下午播放量 4 万多。
- 复盘结论：问题不在模型，而在架构。他们给 Agent 定义了一堆动作（剪切、移动、重排），原话是「每一个 Action 都是一道天花板。少定义一个，Agent 就少一种能力；模型再聪明，也只能在我们给的工具里打转。」
- UP 主的结论：「智能的进化交给模型厂商，我们负责让自己的软件接得住这些进化。」
- 作者的补充：放到 Agent 产品开发者身上，就是别再自己造通用 Agent，该做的是把 Agent 接进自己的产品，盯住业务，用工具把业务问题解决掉。

## 先圈出 8 项能力

这一层的要求是重点投入、会构建，也就是把 Agent 集成到自己的产品里，解决实际业务问题。

1. **模型调用**：把大模型接进来，设计好提示词、参数和返回结果。
2. **工具调用**：让 Agent 能动手，调用函数、请求接口、操作你的业务系统。
3. **工作流**：把多步任务排成一条能重复执行的流程，想清楚哪几步交给 Agent 自己决定，哪几步由人决定。
4. **上下文管理**：决定每一步给模型看什么。给多了贵，给少了它糊涂。
5. **状态持久化**：把对话和任务进度存下来，程序中途出错，还能接着跑。
6. **知识检索（RAG）**：让 Agent 先查你的业务资料再回答。
7. **权限控制**：Agent 能动什么、不能动什么，高风险的操作要不要人点头。
8. **效果评估**：怎么证明它做对了，上线以后怎么一直测下去。

8 项有先后：有的要先打基础，有的放到最后再学也来得及。

## 8 项落在 4 个阶段上

路线从手写原理，到核心本事和设计模式，到协议和框架，最后到可靠交付。每学完一个阶段，留下三样东西：能跑的代码、一份简短的设计说明、一份复盘。

| 要会的 | 什么时候学 | 主攻哪个仓库 |
| --- | --- | --- |
| 模型调用 | 阶段 01 | Hello-Agents |
| 工具调用 | 阶段 01 打底，阶段 03 学透 | Hello-Agents，MCP Python SDK |
| 工作流 | 阶段 02 到 03 | LangGraph，OpenAI Agents SDK |
| 上下文管理 | 阶段 02 | Learn AI Agents from Scratch |
| 状态持久化 | 阶段 03 | LangGraph |
| 知识检索 | 阶段 02 | LangChain RAG Tutorial |
| 权限控制 | 阶段 04 | OpenAI Agents SDK 的护栏，LangGraph 的人工介入 |
| 效果评估 | 阶段 04 | DeepEval，Langfuse |

对应关系是原作者的归纳，不是一一对应。

## 12 个仓库，按阶段逐个介绍

### 阶段 01：先搞懂原理，再从零手写一个

目标是跑通一个最小的完整流程：模型、提示、工具调用、状态，以及单个 Agent 的主循环。先别急着上框架。

**Hello-Agents，Datawhale 的中文系统教程**

- 16 章，Star 约 8.9 万。
- 第四章带你手写 ReAct、Plan-and-Solve、Reflection 三种经典做法，ReAct 就是让模型想一步、做一步；第七章让你从 0 搭一个自己的 Agent 框架。
- 许可 CC BY-NC-SA 4.0，内容不能商用。
- 适合：有 Python 基础、想从头把原理弄明白的人。不适合：想直接拿来商用的人。
- <https://github.com/datawhalechina/hello-agents>

**AI Agents for Beginners，微软官方入门课**

- 18 课，Star 约 8.2 万。工具调用、记忆、MCP、多 Agent、安全、部署各有一课，有机器翻译的中文版。
- 门槛是要一个 Azure 账号。
- 想用一门课把概念过一遍的选它；不想注册 Azure 的绕开。
- <https://github.com/microsoft/ai-agents-for-beginners>

**Hugging Face Agents Course，官方免费课**

- 4 个单元，Star 约 3.6 万。最后一个单元是结课项目：做一个 Agent 交给自动评测，成绩会进学员排行榜。
- 只有英文，需要 Python 和大模型基础。
- 英语没问题、想跟着做出一个结课项目的选它；零基础先别来。
- <https://github.com/huggingface/agents-course>

三个怎么选：阶段 01 以 Hello-Agents 为主教材，另外两个按需补。

### 阶段 02：设计模式，还有记忆和检索这些核心本事

记忆、检索、路由、规划、编排、多 Agent 协作和人工审批都在这一阶段，不用每一项都学深。先记一句：RAG 只是 Agent 的一项本事，不是终点。

**Learn AI Agents from Scratch，一本双语教科书**

- 26 章，中英双语，Star 800 多。工具、记忆、RAG、上下文、Agent 通信协议、评测、安全、部署都有专章。
- 带一个模拟模型，克隆下来不用 API Key 就能离线跑测试。
- 适合：不想一上来就花钱调 API 的人。不适合：只想要现成代码的人。
- <https://github.com/Haozhe-Xing/agent_learning>

**LangChain RAG Tutorial，用 Notebook 学检索**

- 个人教程仓库，Star 只有十几颗。Notebook 从 00 排到 20，混合检索、重排、评测、让 Agent 自己调检索，每一项都有对应的本子。
- 需要 OpenAI 的 API Key。适合想把检索这一块一步步啃下来的人。
- <https://github.com/gianlucamazza/langchain-rag-tutorial>

**Claude Cookbooks，Anthropic 官方示例库**

- Star 约 5.6 万。README 分为基础用法、工具使用与集成、第三方集成、多模态和高级技巧；高级技巧下有子 Agent、自动评测，以及针对 Agent 的成本优化和延迟优化。
- 适合用 Claude API 做产品的人，需要 Claude 的 API Key，只有英文。
- <https://github.com/anthropics/claude-cookbooks>

### 阶段 03：协议和主流开发框架

这一阶段的主角是框架和协议：MCP、工作流和 Agent SDK。有一句话先放在这：能用确定的工作流解决的，就别急着上自主 Agent。

**MCP Python SDK，MCP 官方的 Python 实现**

- README 直接演示 15 行写一个服务端、10 行写一个客户端，Star 约 2.5 万。两个例子都是本地小函数，不调模型，用不着 API Key。
- 要 Python 3.11 以上，适合想弄明白工具是怎么接到 Agent 上的人。
- <https://github.com/modelcontextprotocol/python-sdk>

**LangGraph，做长时间运行的有状态 Agent**

- 官方定位是偏底层的框架，专门做长时间运行、带状态的 Agent，Star 约 4.6 万。
- 持久化执行：程序出错，任务能从停下的地方接着跑。人工介入：关键步骤可以停下来等人点头。
- 适合要把任务状态管起来的人；不适合只想快速做原型的人。
- <https://github.com/langchain-ai/langgraph>

**OpenAI Agents SDK，多 Agent 工作流**

- 交接、护栏、调用追踪、MCP 这些核心概念都在，Star 约 3.1 万。
- 不锁 OpenAI 的模型，官方说能接 100 多种其他模型；运行前要设 `OPENAI_API_KEY`。
- 适合想用多家模型、又想要现成护栏和追踪的人。
- <https://github.com/openai/openai-agents-python>

框架二选一就够了：LangGraph 和 OpenAI Agents SDK 挑一个，把第一个框架项目做完。它们是学框架的入口，不是选型结论。

### 阶段 04：可靠交付和治理

最后一个阶段管的是能不能放心上线：离线评测、回归测试、调用追踪、成本、权限、提示注入防护、人工确认、失败降级。

建议顺序：先给项目建评测集、回归测试和调用追踪，权限、安全和失败降级再一步步补。

**Building AI Agents From Zero To Production，微软的 7 节课**

- 从设计、开发、评测讲到部署，Star 200 多。另有托管 Agent、工具箱、多 Agent 和 A2A，有机器翻译的中文版。
- 适合公司本来就用 Azure、想把 Agent 从设计一路做到上线的团队。
- 动手环境在 Azure 上，要 Azure 账号；动手课会创建真实资源，资源存续期间可能产生费用。
- <https://github.com/microsoft/Building-AI-Agents-From-Zero-To-Production>

**DeepEval，给 Agent 写测试**

- 类似 Pytest，只是专门测大模型应用，Star 约 2 万。任务完成度、工具调用对不对、整条执行轨迹、RAG 的效果，都有现成的指标。
- 快速上手要 OpenAI 的 Key，适合要给 Agent 建回归测试的人。
- <https://github.com/confident-ai/deepeval>

**Langfuse，看清 Agent 每一步做了什么**

- 管追踪、评测和成本，Star 约 3.8 万。可以用云服务，也可以自己部署，仓库里有简体中文的 README。
- 适合想知道 Agent 每一步干了什么、花了多少钱的团队。
- <https://github.com/langfuse/langfuse>

## 光看不练没用：阶段 02 之后就开一个项目

12 个仓库看下来容易，真要学会，得有一个自己的项目带着。建议学完阶段 02 就动手，后面边学边改。

1. 选一个范围清楚的真实任务，比如内部知识库问答、研究助手、工单分流。
2. 先做一个最小的 Agent，带工具调用，带状态管理。
3. 接一个只读或者低风险的 MCP 工具，高风险的操作留给人确认。
4. 建一个小评测集，成功的、失败的、故意攻击的样例都要有。
5. 用 DeepEval 或者自己写测试做回归，用 Langfuse 看调用轨迹、失败在哪、花了多少钱。
6. 最后交出五样东西：代码、设计说明、评测结果、运行手册和复盘。

## 打不过就加入，也有加不进去的时候

「打不过就加入」不是对所有业务都成立。至少有四种情况，你还得自己造，或者想办法私有化部署：

1. **数据不能出域**：业务数据有保密要求，不能发给外部的通用 Agent。
2. **合规要求高**：行业监管要求过程可审计、可追溯。
3. **要离线，或者要稳定的响应速度**。
4. **结果必须可复现**：同一个输入，每次都要同样的输出，容不下模型的随机。

## 今天就能做的一步

把 Hello-Agents 的第一章打开。它有 16 章，先把前四章过一遍，自己手写一个 ReAct。

通用 Agent 还会继续变强，这件事你管不了。能管的是把 8 项学扎实，挑一个真实的业务任务做出来，这是 Agent 产品开发者该花时间的地方。

## 参考资料

1. 视频《我们自研了半年的 Agent，被 Claude Code 一拳打趴了》，B 站 UP 主数字黑魔法，2026-12-04 发布：<https://www.bilibili.com/video/BV18ikmzGELd>
2. Hello-Agents：<https://github.com/datawhalechina/hello-agents>
3. AI Agents for Beginners：<https://github.com/microsoft/ai-agents-for-beginners>
4. Hugging Face Agents Course：<https://github.com/huggingface/agents-course>
5. Learn AI Agents from Scratch：<https://github.com/Haozhe-Xing/agent_learning>
6. LangChain RAG Tutorial：<https://github.com/gianlucamazza/langchain-rag-tutorial>
7. Claude Cookbooks：<https://github.com/anthropics/claude-cookbooks>
8. MCP Python SDK：<https://github.com/modelcontextprotocol/python-sdk>
9. LangGraph：<https://github.com/langchain-ai/langgraph>
10. OpenAI Agents SDK：<https://github.com/openai/openai-agents-python>
11. Building AI Agents From Zero To Production：<https://github.com/microsoft/Building-AI-Agents-From-Zero-To-Production>
12. DeepEval：<https://github.com/confident-ai/deepeval>
13. Langfuse：<https://github.com/langfuse/langfuse>
