# AI Agent Handbook

阿里云与社区贡献者编写的企业级 Agent 工程实践指南。以下目录按官方阅读顺序收录序言、开发者调研、七篇导读、30 章正文及专题。配图随文保存，可在站内阅读。

[官方在线版](https://aliyun.github.io/ai-agent-handbook/) · [源仓库](https://github.com/aliyun/ai-agent-handbook) · <a href="/agent-handbook/LICENSE.txt">Apache-2.0 许可全文</a>

## 序言与调研

- <a href="/agent-handbook/preface.html">序言</a>
- <a href="/agent-handbook/preface/putting-intelligence-to-work.html">智以致用：从造出智能，到用好智能</a>
- <a href="/agent-handbook/survey.html">2026 年 Agent 开发者调研</a>

## 架构篇

- <a href="/agent-handbook/architecture/index.html">本篇导读</a>
- <a href="/agent-handbook/architecture/chapter-01.html">第 01 章 AI 原生应用的新阶段</a>
- <a href="/agent-handbook/architecture/chapter-02.html">第 02 章 Agentic Application 参考架构</a>

## 构建篇

- <a href="/agent-handbook/build/index.html">本篇导读</a>
- <a href="/agent-handbook/build/chapter-03.html">第 03 章 范式：Harness 的主流构建方式和责任边界</a>
- <a href="/agent-handbook/build/chapter-03/overview.html">01 Harness 的主流构建方式和责任边界综述</a>
- <a href="/agent-handbook/build/chapter-03/harness-practice.html">02 缰绳握在人手里：Agent Harness 标准化后，工程师还要握住什么？</a>
- <a href="/agent-handbook/build/chapter-04.html">第 04 章 任务：编排、长程推进与协作流转</a>
- <a href="/agent-handbook/build/chapter-05.html">第 05 章 信息：上下文、状态与可复用能力资产</a>
- <a href="/agent-handbook/build/chapter-06.html">第 06 章 行动：受控执行、验证反馈与交付准备</a>

## 运行篇

- <a href="/agent-handbook/run/index.html">本篇导读</a>
- <a href="/agent-handbook/run/chapter-07.html">第 07 章 Agent 运行时与沙箱</a>
- <a href="/agent-handbook/run/chapter-08.html">第 08 章 Agent 状态存储与语义资产</a>
- <a href="/agent-handbook/run/chapter-09.html">第 09 章 AI 网关与统一流量治理</a>
- <a href="/agent-handbook/run/chapter-09/overview.html">AI 网关与统一流量治理综述</a>
- <a href="/agent-handbook/run/chapter-09/intelligent-routing.html">智能路由：如何利用便宜模型提升智价比</a>
- <a href="/agent-handbook/run/chapter-09/hiroute-coding-practice.html">把主力模型用在刀刃上：一个月 300 亿 Token、31 万行 Rust 背后的 AI Coding 实践</a>
- <a href="/agent-handbook/run/chapter-10.html">第 10 章 Agent 异步任务与自动化流程</a>
- <a href="/agent-handbook/run/chapter-10/overview.html">01 Agent 异步任务与自动化流程综述</a>
- <a href="/agent-handbook/run/chapter-10/durable-agent.html">02 Durable Agent 详解：如何让 Agent 在云端长期稳定运行</a>
- <a href="/agent-handbook/run/chapter-10/agentscope-durable.html">03 AgentScope Durable 详解</a>
- <a href="/agent-handbook/run/chapter-11.html">第 11 章 Multi-Agent 协作与编排</a>
- <a href="/agent-handbook/run/chapter-12.html">第 12 章 Agent 分布式通信</a>

## 治理篇

- <a href="/agent-handbook/governance/index.html">本篇导读</a>
- <a href="/agent-handbook/governance/chapter-13.html">第 13 章 Agent 的可观测性</a>
- <a href="/agent-handbook/governance/chapter-14.html">第 14 章 Agent 安全</a>
- <a href="/agent-handbook/governance/chapter-15.html">第 15 章 AI 资产的发现与管理</a>
- <a href="/agent-handbook/governance/chapter-16.html">第 16 章 Agent 行为生成与质量验证</a>

## 调优篇

- <a href="/agent-handbook/optimization/index.html">本篇导读</a>
- <a href="/agent-handbook/optimization/chapter-17.html">第 17 章 模型调优</a>
- <a href="/agent-handbook/optimization/chapter-17/overview.html">模型调优综述</a>
- <a href="/agent-handbook/optimization/chapter-17/inference.html">深入浅出推理框架</a>
- <a href="/agent-handbook/optimization/chapter-18.html">第 18 章 Agent 调优总览和实践</a>
- <a href="/agent-handbook/optimization/chapter-18/overview.html">Agent 调优总览</a>
- <a href="/agent-handbook/optimization/chapter-18/flywheel-platform.html">Agent 数据飞轮平台的选型和实践</a>
- <a href="/agent-handbook/optimization/chapter-18/agentloop-overview.html">AgentLoop 数据飞轮实践（一）：总览，让 Agent 持续调优的闭环</a>
- <a href="/agent-handbook/optimization/chapter-18/agentloop-ingestion.html">AgentLoop 数据飞轮实践（二）：数据接入，四种方式把 Agent 连进 AgentLoop</a>
- <a href="/agent-handbook/optimization/chapter-18/agentloop-evaluation.html">AgentLoop 数据飞轮实践（三）：评估，从黄金指标到 Rubric</a>
- <a href="/agent-handbook/optimization/chapter-18/agentloop-experiment.html">AgentLoop 数据飞轮实践（四）：实验，回测、离线实验平台与题目级 Rubric</a>
- <a href="/agent-handbook/optimization/chapter-18/agentloop-experience.html">AgentLoop 数据飞轮实践（五）：经验自进化，自动挖掘经验资产，消融实验验证真实收益</a>
- <a href="/agent-handbook/optimization/chapter-19.html">第 19 章 Agent 轨迹数据</a>
- <a href="/agent-handbook/optimization/chapter-20.html">第 20 章 Agent 运行时数据处理</a>
- <a href="/agent-handbook/optimization/chapter-21.html">第 21 章 Agent 黄金数据集</a>
- <a href="/agent-handbook/optimization/chapter-22.html">第 22 章 Agent 优化：Badcase</a>
- <a href="/agent-handbook/optimization/chapter-23.html">第 23 章 受控自进化</a>
- <a href="/agent-handbook/optimization/chapter-24.html">第 24 章 Agent 边缘运行时与全球优化</a>

## 实践篇

- <a href="/agent-handbook/cases/index.html">本篇导读</a>

## 第 25 章 研发效能

- <a href="/agent-handbook/cases/chapter-25/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/chapter-25/abaci.html">智能体：面向内核补丁的定向测试与缺陷检测智能体</a>
- <a href="/agent-handbook/cases/chapter-25/kitta.html">智能体：增强 Code Review 的智能体实践</a>
- <a href="/agent-handbook/cases/chapter-25/patchpilot.html">智能体：提升内核补丁交付效率的实践</a>
- <a href="/agent-handbook/cases/chapter-25/aiops-agent-evaluation.html">智能体：运维领域的智能体评测和调优实践</a>
- <a href="/agent-handbook/cases/chapter-25/customer-support.html">智能体：解放日常答疑琐事，客服 Agent 的构建和调优之路</a>
- <a href="/agent-handbook/cases/chapter-25/agentic-soc-organization.html">组织协作：Agentic SOC 安全产品⾃进化背后的组织重构</a>
- <a href="/agent-handbook/cases/chapter-25/polardb-x.html">组织协作：数据库领域，从报警到自动修复的端到端实践</a>
- <a href="/agent-handbook/cases/chapter-25/cloud-communications.html">组织协作：云通信领域，研发端到端的交付实践</a>
- <a href="/agent-handbook/cases/chapter-25/engineering-team.html">组织协作：多 Agent 组成研发小队，提升交付效率</a>
- <a href="/agent-handbook/cases/chapter-25/autowonder.html">组织协作：AutoWonder 如何围绕工作项组织研发交付</a>

## 第 26 章 设计工程

- <a href="/agent-handbook/cases/chapter-26/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/chapter-26/genui.html">GenUI：让 Agent 从给出答案走向交付结果</a>
- <a href="/agent-handbook/cases/chapter-26/vibe-designing.html">Vibe Designing：意图驱动的AI设计范式进化</a>

## 第 27 章 运维、安全与企业 IT

- <a href="/agent-handbook/cases/chapter-27/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/chapter-27/geely.html">吉利汽车智能运维的落地实践</a>
- <a href="/agent-handbook/cases/chapter-27/tastien.html">塔斯汀万店连锁的智能运维闭环实践</a>
- <a href="/agent-handbook/cases/chapter-27/chanjet.html">畅捷通的可观测与智能运维实践</a>

## 第 28 章 客户、销售与运营

- <a href="/agent-handbook/cases/chapter-28/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/chapter-28/minimax.html">MiniMax 构建海量长周期记忆数据底座的实践</a>
- <a href="/agent-handbook/cases/chapter-28/shinewing.html">会计师事务所信永中和的办公提效探索</a>
- <a href="/agent-handbook/cases/chapter-28/bilibili.html">哔哩哔哩构建全域内容洞察的实践</a>
- <a href="/agent-handbook/cases/chapter-28/topsports.html">从单点探索到规模化运营：滔搏体育的企业级智能体实践</a>
- <a href="/agent-handbook/cases/chapter-29.html">第 29 章 GOAI Agent Infra 赛道：多 Agent 协同的前沿实践探索</a>

## 决策模型专题：结构化决策的实践

- <a href="/agent-handbook/cases/jev/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/jev/deep-dive.html">综述：深度解析 Jev 模型，如何快速做结构化决策</a>
- <a href="/agent-handbook/cases/jev/harness-decisions.html">决策模型接入高代码框架：开发框架：AgentScope + Jev</a>
- <a href="/agent-handbook/cases/jev/agentcore-ticket-triage.html">基于Jev 范式决策模型，构建智能工单分诊助手</a>
- <a href="/agent-handbook/cases/jev/hiroute.html">Jev 模型智能路由实践</a>
- <a href="/agent-handbook/cases/jev/hiroute-local-d3.html">日常留在本地，难了再上云：本地 Qwen3.8-27B + d3 决策模型 + 云端 Qwen4-Max</a>
- <a href="/agent-handbook/cases/jev/decision-model-evals.html">决策模型实践：自动化评测</a>
- <a href="/agent-handbook/cases/jev/agenticops-decision-models.html">AgenticOps 决策模型的能力实测</a>

## Personal Agent 专题

- <a href="/agent-handbook/cases/personal-agent/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/personal-agent/observations.html">Personal Agent 产品技术与商业观察</a>
- <a href="/agent-handbook/cases/personal-agent/agentscope-aaas.html">从 Personal Agent 到企业智能体：AgentScope 的 Agent as a Service 架构</a>
- <a href="/agent-handbook/cases/personal-agent/deepseek-superagent.html">关于DeepSeek的SuperAgent，以及我们的实践</a>

## FDE 专题

- <a href="/agent-handbook/cases/fde/index.html">本篇导读</a>
- <a href="/agent-handbook/cases/fde/ai-coding-lifecycle.html">AI Coding 全生命周期的企业级FDE工程实践</a>

## 总结与展望

- <a href="/agent-handbook/outlook/index.html">本篇导读</a>
- <a href="/agent-handbook/outlook/chapter-30.html">第 30 章 从 Agentic Application 到 Agentic OS</a>

## 配套活动

[代码实战](https://aliyun.github.io/ai-agent-handbook/challenges/) · [游戏闯关](https://aliyun.github.io/ai-agent-handbook/games/)（在官方站点运行）。

## 贡献者与版本

感谢所有参与架构设计、章节写作、案例整理与内容审校的贡献者。

| 贡献领域 | 贡献者                                                 |
| --- |-----------------------------------------------------|
| 前言 | 麻芃                                                  |
| 开发者调查报告 | 任娟、王晨                                               |
| 架构篇 | 王晨、刘军、沈林                                            |
| 构建篇 | 刘军、泮圣伟、王晨                                           |
| 运行篇 | 赵庆杰、李诗波、林清山、黄晓萌、张添翼、赵源筱、孙校、宋震、胡庆达、柳遵飞、朱桐、余华峰、罗鑫、孔可青 |
| 治理篇 | 肖长军、周洋、张磊、王方、张海彬、程书意、刘子明、饶子昊、任懿、杨永、王硕、马昕、刘宇轩、杨翊     |
| 调优篇 | 张寒萌、李盛荣、王亚宁、孙坚运、马云雷、王桢、郑前祎、刘航、陈新、高凯升                    |
| 实践篇 | 杨涛、朱颜、余艾琳、胡峻、姜剑、张添翼、赵彬、周远航、郑天、任懿、周春刚、闫洪磊                                       |
| 总结与展望篇 | 林演                                                  |

本站依据[官方目录](https://aliyun.github.io/ai-agent-handbook/contents.html)重排静态阅读页，保留原文、配图与署名。贡献者与许可据[上游版本 fd2028b](https://github.com/aliyun/ai-agent-handbook/tree/fd2028b2e5472dce641f62b8a571330b9ccdab9c)。
