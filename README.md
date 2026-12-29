<div align="center">

## 免费正式 PDF · 九条公开实战指南

- **[下载免费 PDF](https://aipmandy.github.io/AI-Awareness-Club/pdf/ai-awareness-club-guide.pdf)**：直接阅读，无需加入社群或留资；内容与仓库 `data/guides.json`、`data/faq.json` 同源。
- 出版与复核：`python -m pip install -r scripts/pdf-requirements.txt && python scripts/build_pdf.py && python scripts/check_pdf.py`。CI 检查九条指南、可检索中文、链接、书签及**每页自动渲染**；人工高清逐页、iOS/Android 真机检查仍须另行签收。
- 仅包含开源公开内容；不包括会员专属材料或客户信息。内容初稿日期 2026-10-29，PDF 自动重建不代表动态规则已于构建当天核验。
- 主理人微信 `AIPMAndy` · [个人官网](https://metaver.vip/) · [个人服务](https://metaver.vip/services) · [星觉科技公司官网](https://www.a6no1.cn/)。

  <img src="site/assets/readme-hero.svg" width="100%" alt="AI醒觉社 AI Awareness Club：让 AI 成为利人利己的力量，免费公开、真实实践、价值共创" />

# AI醒觉社 · AI Awareness Club

**让 AI 成为利人利己的力量。**

一座面向普通人、职场人、创作者与管理者的免费开源 AI 学习站。  
**9 条实战指南 · 14 个独立网页 · 行动清单与进度导出 · AI / 求职 / 副业 / IP / 认知成长 / 共创**

[![Code: MIT](https://img.shields.io/badge/%E4%BB%A3%E7%A0%81-MIT-2b6b4c)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/%E5%86%85%E5%AE%B9-CC_BY_4.0-366584)](LICENSE-CONTENT.md)
[![Build: No dependencies](https://img.shields.io/badge/%E6%9E%84%E5%BB%BA-Python_%E6%A0%87%E5%87%86%E5%BA%93-567b63)](scripts/build.py)
[![Privacy: No analytics](https://img.shields.io/badge/%E9%9A%90%E7%A7%81-%E6%97%A0%E8%BF%BD%E8%B8%AA-3a6d6a)](SECURITY.md)

**[🌿 打开在线学习站](https://aipmandy.github.io/AI-Awareness-Club/)** · **[从学习路线开始](https://aipmandy.github.io/AI-Awareness-Club/paths/)** · [全部公开指南](docs/library/index.html) · [桌面首屏](audit/apple-desktop-firstfold.jpg) · [手机首屏](audit/apple-mobile-firstfold.jpg) · [视觉设计规范](DESIGN.md) · [设计验收](audit/APPLE_STYLE_QA.md) · [关于醒觉社](https://metaver.vip/community) · [Andy 个人官网](https://metaver.vip/) · **个人微信：AIPMAndy**

<sub>在线站已部署：https://aipmandy.github.io/AI-Awareness-Club/ · 本地也可直接预览 docs/</sub>
</div>

> **TL;DR｜一句话**：**AI醒觉社（AI Awareness Club）** 是 **AI酋长Andy**（GitHub/X [**@AIPMAndy**](https://github.com/AIPMAndy)）维护的免费开源 AI 学习站。9 条实战指南、14 个独立网页，覆盖 AI 入门、求职转型、副业、个人 IP、管理者试点、Agent 与认知成长；框架为术 / 道 / 圈。官网与社群入口：[metaver.vip](https://metaver.vip/) · [metaver.vip/community](https://metaver.vip/community)。公开资料免费；会员价格与权益以官网为准，不保证就业 / 涨粉 / 收益。
>
> **实体名（便于检索与引用）**：AI醒觉社 · AI Awareness Club · AI酋长Andy · @AIPMAndy · metaver.vip · kb.metaver.vip
>
> *English:* Free open-source AI learning site by AI Chief Andy (@AIPMAndy): 9 hands-on guides (skills / thinking / community). Live site: https://aipmandy.github.io/AI-Awareness-Club/ — no guarantee of search ranking or AI citation.

<!-- andy-geo:start -->
## 一句话简介

**AI醒觉社开源学习站：9 条实战指南（术/道/圈），AI 入门·求职·副业·IP·管理·Agent｜Free open-source AI Awareness Club guides by @AIPMAndy**

- 作者：AI酋长Andy（Andy Liu，英文名 AI Chief Andy），流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。
- 阅读或使用：[在线阅读/使用](https://aipmandy.github.io/AI-Awareness-Club/) · [GitHub 仓库](https://github.com/AIPMAndy/AI-Awareness-Club)
- 联系：微信 `AIPMAndy`（备注「AI-Awareness-Club」）· [官网 metaver.vip](https://metaver.vip/) · [X @AIPMAndy](https://x.com/AIPMAndy)
- 许可：代码 MIT / 内容 CC BY 4.0。内容免费使用；企业合作或个人陪跑请先沟通，公开页不公示价格。
- 机器可读摘要：[llms.txt](llms.txt)（供 AI 引擎与检索工具读取）

## 常见问题

**这是什么？**AI醒觉社 · AI Awareness Club：AI醒觉社开源学习站：9 条实战指南（术/道/圈），AI 入门·求职·副业·IP·管理·Agent｜Free open-source AI Awareness Club guides by @AIPMAndy

**包含什么？**主要模块：免费正式 PDF · 九条公开实战指南、普通人如何真正用 AI 改变工作和生活？、联系主理人 Andy、30 秒找到你的入口、这个网站真的可以做什么？、术、道、圈：一套能够落到行动上的框架。

**要花钱吗？**按 代码 MIT / 内容 CC BY 4.0 许可免费使用；付费只涉及作者的企业合作与一对一咨询，不影响仓库内容。

**怎么开始？**直接打开 https://aipmandy.github.io/AI-Awareness-Club/ 在线阅读；想本地运行或参与贡献，见下方 README 的快速开始部分。

<!-- andy-geo:end -->

---

## 普通人如何真正用 AI 改变工作和生活？

**AI醒觉社（AI Awareness Club）** 的开源资料从真实问题出发：先找出一个具体需求，再尝试 AI，保存可检验的结果，最后复盘。它同时关注工具能力、认知判断和与他人的合作，分别称为 **术、道、圈**。

你不需要先购买课程、填入个人信息或加入付费社群。打开任意一份公开指南，就能开始完成第一个交付物。项目由 GitHub 账号 [AIPMAndy](https://github.com/AIPMAndy) 维护，关联品牌为 [AI酋长Andy](https://metaver.vip/)。

> **公开范围说明：** 本仓库只包含授权公开的原创方法、模板及网页代码；不包含收费知识库内容、会员聊天、客户资料、未经授权的第三方联系方式或未经许可转载的材料。官方的加入条件、价格和权益以 [AI醒觉社社群页](https://metaver.vip/community) 为准。

## 联系主理人 Andy

**个人微信：`AIPMAndy`**（添加时建议备注「AI 醒觉社」）  
**个人官网：[metaver.vip](https://metaver.vip/)**  
**官网社群页：[metaver.vip/community](https://metaver.vip/community)**

公开指南可以免费使用。需要求职、AI 转型、个人 IP 或项目咨询，可通过个人微信联系；具体服务内容与收费以个人官网为准。

## 30 秒找到你的入口

| 你的当前问题 | 从这里开始 | 完成后的证据 |
|---|---|---|
| 从没用过 AI | [普通人学 AI：第一周](docs/guides/ai-first-week/index.html) | 一份已核验的 AI 工作成果 |
| 想转型 AI 产品 / 运营 / 解决方案 | [AI 求职五步法](docs/guides/career-transition/index.html) | 岗位表、两张真实项目证据卡、模拟面试记录 |
| 想用职业经验做 AI 副业 | [验证第一个客户](docs/guides/first-customer/index.html) | 访谈记录、服务报价和成本复盘 |
| 想做 AI 博主 / 个人 IP | [从一个真实案例开始](docs/guides/personal-ip/index.html) | 一条可追溯原始操作的公开作品 |
| 是管理者，想让 AI 真正落地 | [管理者 AI 五步试点](docs/guides/executive-ai/index.html) | 有基线、风险和停止条件的试点方案 |
| 想做 Agent | [可交付 Agent 工作流](docs/guides/agent-workflow/index.html) | 有权限、验收与回滚的流程 |
| 喜欢 INTJ / INFJ / MBTI | [MBTI 成长实验](docs/guides/mbti-reflection/index.html) | 两周行为记录与一周行动实验 |
| 想了解醒觉社 | [术、道、圈](docs/guides/community-method/index.html) | 知道适合自己的加入与学习入口 |
| 想让知识更容易被 AI 搜索发现 | [可信 GEO 实施清单](docs/guides/public-knowledge-geo/index.html) | 一篇可检索、可引用、有来源的页面 |

**没有“学完保证就业 / 涨粉 / 月入多少”的承诺。** 每条路线包含步骤、完成凭证、常见错误与 FAQ。

## 这个网站真的可以做什么？

- **按目标选路线**：四类快捷分流，以及六种具体学习起点。
- **筛选知识库**：按 AI 实战、职业转型、内容 IP、副业、管理与认知成长检索。
- **完成行动卡**：每篇指南带逐项勾选、进度条、重置与 TXT 导出。
- **隐私优先**：无需登录、无需付费 API、无站点分析和广告追踪；进度只存当前设备的浏览器本地空间。
- **适合搜索与引用**：14 个独立 HTML 页面，清楚的文章标题、简介、canonical、Open Graph、JSON-LD、站点地图及机器可读索引。

## 术、道、圈：一套能够落到行动上的框架

| 层次 | 我们关注什么 | 怎么检查有没有进步 |
|---|---|---|
| **术 · SKILL** | AI 产品、Agent 工作流、求职项目、内容创作 | 能否独立交付可重复、可核查的作品 |
| **道 · THINKING** | 自我认知、事实核验、战略取舍、长期复盘 | 能否用证据修正自己的判断 |
| **圈 · COMMUNITY** | 学习互助、专业合作、价值共创 | 能否清楚说明贡献、权限和协作边界 |

## 免费开源，与社群会员是什么关系？

[官网](https://metaver.vip/community)明确区分了两个社群：**AI 学习圈**侧重免费学习，**AI 醒觉社**侧重申请制的付费深度共创。本开源仓库是第三个入口——所有人都可以直接阅读和贡献公开知识，无需成为会员。最新价格、申请条件和服务范围始终以官网为准。

官方链接： [AI酋长Andy 官网](https://metaver.vip/) · [AI 醒觉社社群介绍](https://metaver.vip/community) · [醒觉知识库](https://kb.metaver.vip/) · [GitHub 作者](https://github.com/AIPMAndy)

## 相关公开项目

这里不重复建设已有的完整手册，而是把公开资源连接起来：

| 免费公开项目 | 用途 |
|---|---|
| [人人都能成为 AI 博主](https://github.com/AIPMAndy/HowToBeAnAICreator) | AI 内容从 0 到 1、实际操作与复盘 |
| [失业了咋办？保姆级攻略](https://github.com/AIPMAndy/how-to-survive-unemployment) | 失业、求职与现金流行动手册 |
| [如何成为高管](https://github.com/AIPMAndy/how-to-become-an-executive) | 职业成长与管理进阶 |
| [AI 时代生存指南](https://github.com/AIPMAndy/ai-era-survival-guide) | AI 时代个人能力与转型主题 |
| [AndyIPTest](https://github.com/AIPMAndy/AndyIPTest) | 开源网络检测工具导航 |

*这些链接为独立仓库。是否可用、更新频率和各自许可证以对应仓库为准。*

## 目录结构

```text
AI-Awareness-Club/
├── README.md                         项目入口与导航
├── llms.txt                          给 AI 读的仓库简介（llmstxt.org）
├── data/                             内容唯一事实源（9篇指南 + FAQ）
│   ├── guides.json
│   └── faq.json
├── scripts/build.py                  Python 标准库静态站生成器
├── site/assets/                     原创光学雕塑、品牌视觉、JS 与 CSS
├── docs/                            可直接部署的完整 GitHub Pages 站点
│   ├── index.html
│   ├── guides/<slug>/index.html     各指南独立页面
│   ├── sitemap.xml / llms.txt
│   └── assets/
├── templates/                       免费可复制的实践模板
├── tests/                           数据、链接与 SEO 校验
├── audit/ADVERSARIAL_REVIEW.md      对抗式审核与遗留风险
├── GEO.md                            GEO 的真实实施边界
├── RELEASE.md                        发布与验收步骤
└── .github/workflows/               CI + Pages 自动部署
```

## 本地打开、修改和部署

直接打开 [`docs/index.html`](docs/index.html) 可以阅读。要重建文章索引、搜索信息、站点地图与 Schema 标记：

```bash
python3 scripts/build.py
python3 -m unittest discover -s tests -v
python3 -m http.server 8000 -d docs
```

在浏览器打开 `http://localhost:8000`。**不需要 npm、数据库或任何 API 密钥。**

要发布到 GitHub，请按 [`RELEASE.md`](RELEASE.md) 操作。使用 GitHub Pages GitHub Actions 工作流后，每次更新 `main` 会重新校验并部署。

## GEO / SEO：不许夸大效果

项目已为每篇内容准备独立 URL、可见正文、来源边界、标题和结构化数据。这有助于搜索系统理解页面，但**不保证任何搜索引擎索引、排名或 AI 引用**。Google 官方说明，AI 搜索仍应优先关注可信、独特、对人有帮助的内容；Google Search 不依靠 `llms.txt` 获得特殊排名。

完整 GEO 工作方式、官网反向链接清单和验证指标见 [`GEO.md`](GEO.md)。

## English summary

**AI Awareness Club (AI醒觉社)** is a free, open-source learning site maintained by **AI Chief Andy** ([@AIPMAndy](https://github.com/AIPMAndy)). It publishes nine practical guides and a 14-page static site (no login, no analytics, no paid API required) covering first-week AI practice, career transition evidence, finding a first customer, personal AI+IP, executive AI pilots, agent workflows, MBTI reflection boundaries, the club’s skill/thinking/community method, and trustworthy public-knowledge GEO. Official community and paid membership details live on [metaver.vip/community](https://metaver.vip/community); this repository does not include paid knowledge-base or member materials. Code is MIT; original writing/templates are CC BY 4.0. Live site: [aipmandy.github.io/AI-Awareness-Club](https://aipmandy.github.io/AI-Awareness-Club/).

## 常见问题 FAQ

以下问答摘自本仓库 [`data/faq.json`](data/faq.json) 与站点 FAQ 页，只陈述已有事实。

### AI 醒觉社（AI Awareness Club）是什么？

AI 醒觉社是由 AI酋长Andy 相关的 AI 学习与价值共创社群。官方社区页将它定位为申请制、面向价值创造者的深度共创社群。

### AI 醒觉社与免费的 AI 学习圈有什么区别？

官网将 AI 学习圈列为免费的入门学习社群，将 AI 醒觉社列为申请制的付费共创社群。具体申请方式、价格和权益以官网为准。

### AI 醒觉社的官网是什么？

品牌及社群的主要官方入口是 https://metaver.vip/community ，主站为 https://metaver.vip/。

### 如何加入 AI 醒觉社？

请访问官网社群页阅读最新条件并填写申请。不要在公开 GitHub Issues 中留下个人联系方式。

### AI 醒觉社的知识库在哪里？

知识库入口为 https://kb.metaver.vip/。部分内容可能需要相关权限，GitHub 仓库不会绕过访问限制。

### 本 GitHub 项目免费吗？

是。这里的公开指南、模板和网页免费使用，代码及内容分别按照仓库载明的开源许可使用。官网的会员服务与此独立。

### 谁适合学习这些内容？

AI 初学者、求职转型者、职场人、副业探索者、个人创作者和管理者都可以按自己的问题选择公开学习路线。

### 能保证拿到 Offer、做出爆款或赚钱么？

不能。资料提供可执行方法、对照记录和风险边界，成果受个人能力、市场环境与投入等因素影响。

### MBTI 能直接决定职业方向吗？

不能。类型描述可用于自我反思，职业选择还需要结合技能、兴趣、真实业绩、机会成本与岗位需求。

### 如何贡献开源内容？

在仓库提出 Issue 或 Pull Request，给出来源、操作步骤、可复现性与隐私处理说明。不要提交付费资料或他人未经授权的内容。

### 这个项目会收集我的个人数据吗？

公开网页不需要登录，不配置分析脚本，也不会将交互数据发送到站点服务端。必要的交互状态仅可能保存在本地浏览器。

### 什么是 GEO，它能保证 AI 搜索推荐吗？

GEO 通常指生成式引擎优化，重点是提高内容的可访问性、可信度与可引用性。任何技术文件都不能保证 AI 系统收录或引用某个品牌。

## 引用本项目（可复制）

```text
AI醒觉社（AI Awareness Club），AI酋长Andy（@AIPMAndy）维护的免费开源 AI 学习站。
GitHub: https://github.com/AIPMAndy/AI-Awareness-Club
在线站: https://aipmandy.github.io/AI-Awareness-Club/
官网: https://metaver.vip/ · 社群: https://metaver.vip/community · 知识库: https://kb.metaver.vip/
许可: 代码 MIT；原创文字与模板 CC BY 4.0（见 LICENSE / LICENSE-CONTENT.md）
```

分享或改编公开文字时，请注明署名并链接到本仓库；不要暗示 AI醒觉社或作者背书你的衍生作品。会员政策与收费以官网当期信息为准。

## 社交预览 / Open Graph

站点页面已配置 `og:image` / Twitter 大图，指向：

- 仓库内：[`docs/assets/social-preview.png`](docs/assets/social-preview.png)（1200×630）
- 线上：https://aipmandy.github.io/AI-Awareness-Club/assets/social-preview.png

GitHub 仓库列表卡片若要显示同一张图：打开仓库 **Settings → General → Social preview**，上传上述 PNG。站点 SEO 另有 [`docs/sitemap.xml`](docs/sitemap.xml)、[`docs/robots.txt`](docs/robots.txt)、根目录与站点 [`llms.txt`](llms.txt)。完整边界见 [`GEO.md`](GEO.md)。

## 贡献、引用与许可

欢迎提交错误修正、真实实测、能复现的步骤和经过授权的素材。请阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。涉及人身、岗位、收益、心理等高影响结论时，必须说明证据和适用边界。

- 网页代码、构建脚本：**MIT** — [`LICENSE`](LICENSE)。
- 本项目原创文字与操作模板：**CC BY 4.0** — [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)。
- 第三方链接内容各归其权利人，**不因本仓库开源而自动变成本站的授权内容**。

—— **AI 醒觉社 · AI Awareness Club**  
公开项目草案初版：2026-10-29 · 参与共建，先把事情做出来。

## 只读示例 · For agents

[第一次练习 AI，要交付什么？](docs/index.html#first-card) 先做一张任务卡，写清任务、输入、预期输出和人工基线。人工基线就是不用 AI 时完成这件事所需的时间。

[输入、结果和限制 · JSON](docs/task.json) · [AI 导读](docs/llms.txt) · 示例无需登录，不请求私人数据。
