# Next Prompt & Tab Completion · PromptWake

Next Prompt & Tab Completion: see follow-up suggestions as ghost text after a DeepSeek Harness reply. Match unfinished tasks locally or use model-based input prediction. Check the source and press Tab to edit. Nothing sends automatically.

![Next prompt filled with Tab in the Harness composer](assets/demo-promptwake-en.gif)

[Try input prediction](https://www.zhiyuanv.com/en/promptwake.html?utm_source=github#try) · [中文用法](#中文用法) · [Product directory](https://www.zhiyuanv.com/software.html?lang=en) · [English guide](packages/harness/README.md)

## Install

For DeepSeek Harness 0.4.0-rc.1 / 0.4.0-rc.2. Download the [package](https://github.com/gifts1912/next-prompt-prediction-tab-completion-promptwake/releases/download/v0.5.5/dsh-next-prompt-prediction-tab-completion-promptwake-0.5.5.tgz) into the current folder. Launch Desktop once and quit it completely before installing.

```bash
dsh plugin --profile desktop add ./dsh-next-prompt-prediction-tab-completion-promptwake-0.5.5.tgz
```

For local Web use the Web profile instead.

```bash
dsh plugin --profile web add ./dsh-next-prompt-prediction-tab-completion-promptwake-0.5.5.tgz
```

Reopen the corresponding profile and find **Next prompt** above the composer. No command is added to the model. This third-party plugin is independent of DeepSeek.

## Trial and lifetime membership

Open **+** in the right sidebar and select **PromptWake** to try a sample, see the balance, unlock Pro or restore access. Both modes share 20 free accepts on this device. Only a successful draft insertion counts. Previews, dismissals, errors and examples are free. The membership window opens after the 20th insertion. Your draft stays editable and you can still send messages normally.

Lifetime membership costs **¥9.9** once. It includes unlimited accepts with no renewal. Model usage is billed separately. Choose Restore and sign in with the original purchase account to recover access. Counts stay on the device. Purchase and restore use Zhiyuan Vision’s account service without sharing chat or draft text.

[Sidebar demo](assets/guide-promptwake-en.gif) · [Product website](https://www.zhiyuanv.com/en/promptwake.html?utm_source=github)

## Features

- Local matching compares a direct request with the assistant’s final text. A suggestion must appear in both. The matching line stays visible above the draft.
- Model prediction considers corrections, ordered tasks and unresolved findings. A suggestion needs a verbatim supporting excerpt. Model prediction sends clipped conversation text to the provider used for that turn. It can cost extra. Select this mode explicitly for each open chat.
- Tab accepts one suggestion into a blank editor. Edit the draft and send it yourself. Escape or typing dismisses it. A late response cannot replace your edits.
- Click Try demo to see a sample without making a model call. Opening More tools requests a list from ZhiyuanV as needed, using the plugin name, version, language, host, OS and display settings. Chat and draft text stay out of this request. The list and preferences are cached locally. Links include a referral tag.

[Usage and privacy](packages/harness/README.md)

## Example

Ask the agent to fix login and run tests. If it replies “Fixed login. Remaining: run tests.”, Local offers “run tests”. Edit this to “run tests for password reset too” before sending. If the agent finished both tasks or lists two ambiguous pending actions, the input stays empty.

## Configuration and privacy

The switch starts off. Click once to open the choices, choose Local only or Smart prediction, and reopen to switch modes or turn off. Local makes no extra model request. Model can make one extra call per eligible turn with up to seven shortened user and assistant texts, each capped at 900 UTF-16 units. Plain text may contain private data. Avoid sensitive chats. Tool output blocks, reasoning blocks and file binaries are not forwarded by the plugin. Your host and provider's policies still apply.

No suggestion? Check that the input and attachment queue are empty. Plan mode, a cancelled turn and a subagent conversation are skipped. The prediction may also be empty. Disable other composer placeholder extensions if they conflict.

## 中文用法

### 提示词预测与Tab补全 · PromptWake

提示词预测与Tab补全：DeepSeek Harness 回复后，AI输入助手在空输入框补全下一步建议。本地提示词补全识别未完成任务，智能补全用模型做下一句预测。核对灰字提示和原文，按Tab采纳追问建议，不自动发送。

[体验输入框补全](https://www.zhiyuanv.com/promptwake.html?utm_source=github#try) · [右侧入口动图](assets/guide-promptwake-zh.gif) · [产品官网](https://www.zhiyuanv.com/promptwake.html?utm_source=github)

### 免费次数与终身会员

在 DeepSeek Harness 右侧点「＋」，打开 **PromptWake**，即可练习 Tab 补全、查看剩余次数、开通终身会员或恢复购买。也可从输入框上方「提示词补全」进入会员中心。

本机免费采纳 20 次，两种模式共用。按 Tab 或点击「填入草稿」成功后才计一次。预览、忽略、失败和示例均不计次。第 20 次填入的草稿会保留，随后显示会员窗口。关闭窗口后仍可正常输入和发送消息。

终身会员一次性支付 **¥9.9**，不限采纳次数，不自动续费。智能预测涉及的模型费用另计。换设备后选择「恢复购买」，用原购买账号登录。计数保存在本机，购买和恢复通过智元视界会员服务完成，不向会员服务发送对话和草稿。

![在输入框中按 Tab 接受下一条建议](assets/demo-promptwake-zh.gif)

[安装步骤](#install) · [中文指南](packages/harness/README.zh.md)

打开输入框上方的「提示词补全」，点击「体验示例」即可查看匹配过程。选择「仅本地匹配」只比对当前请求和回答。推荐「智能预测」处理多轮追问，建议旁会展示核对过的原文摘录。仅在需要时将截短的对话文本交给当前模型服务商，每个符合条件的回合最多多调用一次，可能计费。请勿在敏感会话中启用。按 Esc 或直接输入可忽略，采纳后仍需自行发送。

## Uninstall

Quit Desktop and remove the package from the profile you used. Replace desktop with web for the Web profile.

```bash
dsh plugin --profile desktop remove dsh-next-prompt-prediction-tab-completion-promptwake
```

<!-- related-plugins:start (generated by scripts/sync-related-plugins.mjs; edit scripts/related-plugins.json instead) -->
## More plugins from Zhiyuan Vision · 同作者的其他插件

Free and paid DeepSeek Harness / VS Code / Cursor / Claude Code plugins from the same team. If this one helps, a ⭐ on its repository helps others find it. 同一团队的其他插件，觉得有用欢迎到仓库点个 ⭐。

- **[AI Notes & To-Do for Focus · NoteHandoff](https://github.com/gifts1912/ai-notes-memo-todo-agent-task-manager-notehandoff)** — AI笔记·待办·任务交接 · NoteHandoff
- **[Markdown Mindmap · Inkmap](https://github.com/gifts1912/markdown-mindmap-inkmap)** — Markdown 思维导图 · Inkmap
- **[AI Humanizer & Chinese Rewrite · PlainTone](https://github.com/gifts1912/ai-humanizer-chinese-rewrite-plaintone)** — 去AI味改写与文章润色 · PlainTone
- **[AI Slop UI Linter & WCAG Contrast · DomCraft](https://github.com/gifts1912/frontend-ui-design-linter-domcraft)** — 前端去AI味与UI规范检查 · DomCraft
- **[Git Diff Review & Split Commit · ClaimDiff](https://github.com/gifts1912/ClaimDiff)** — AI代码审查与Git拆分提交 · ClaimDiff
- **[AI Chat History & Session Handoff · WarmPass](https://github.com/gifts1912/ai-chat-history-resume-session-handoff-claude-code-codex-cursor-warmpass)** — AI 对话历史续聊与会话迁移 · WarmPass

<details>
<summary>All 64 plugins · 全部 64 个插件</summary>

- **[i18n Missing Keys & Locale Sync · GlotGrid](https://github.com/gifts1912/GlotGrid)** — 国际化漏翻检查与硬编码扫描 · GlotGrid
- **[Visual Regression & E2E Testing · ProofStage](https://github.com/gifts1912/ProofStage)** — 视觉回归测试与截图对比 · ProofStage
- **[Visual Data Pipeline & DAG Workflow · WireDag](https://github.com/gifts1912/WireDag)** — 可视化工作流与数据管道增量重跑 · WireDag
- **[Token Cost Estimate & Budget Limit · TokenLid](https://github.com/gifts1912/token-cost-budget-limit-tokenlid)** — Token费用预估与预算止损 · TokenLid
- **[Undo Delete & File Snapshot · UndoVault](https://github.com/gifts1912/undo-delete-file-snapshot-undovault)** — AI误删恢复与文件快照回滚 · UndoVault
- **[Secret Scan & SBOM License Check · ShipShield](https://github.com/gifts1912/ShipShield)** — 密钥泄露检查与代码安全扫描 · ShipShield
- **[Codebase Graph & Blast Radius · ArchLens](https://github.com/gifts1912/codebase-architecture-code-graph-dependency-impact-analysis-archlens)** — 代码依赖图与改动影响分析 · ArchLens
- **[ER Diagram & SQL Migration Risk · SchemaDock](https://github.com/gifts1912/SchemaDock)** — 数据库ER图与SQL迁移风险检查 · SchemaDock
- **[Citation & Reference Checker · CiteProof](https://github.com/gifts1912/citation-reference-checker-citeproof)** — 参考文献核查与虚假引用检查 · CiteProof
- **[Duplicate Invoice & Expense Report · InvoSift](https://github.com/gifts1912/invoice-duplicate-expense-report-invosift)** — 电子发票查重与报销表 · InvoSift
- **[Thesis Defense PPT & Slides · DefenseDeck](https://github.com/gifts1912/thesis-defense-ppt-defensedeck)** — 论文答辩PPT与开题报告PPT · DefenseDeck
- **[Research Paper & PDF Translator · PaperLucid](https://github.com/gifts1912/pdf-translator-research-paper-translation-bilingual-paperlucid)** — 英文论文翻译与PDF文献翻译 · PaperLucid
- **[Journal Figure & Three-Line Table · PaperPlot](https://github.com/gifts1912/scientific-figure-three-line-table-paperplot)** — 论文作图与三线表 · PaperPlot
- **[Thesis Format & Word Template · ThesisFit](https://github.com/gifts1912/thesis-format-word-template-thesisfit)** — 毕业论文排版与论文格式调整 · ThesisFit
- **[Resume Optimizer & JD Match · CVTailor](https://github.com/gifts1912/resume-optimizer-jd-match-cvtailor)** — 简历优化与JD岗位匹配 · CVTailor
- **[Payslip Generator & Payroll Split · PaySlice](https://github.com/gifts1912/payslip-payroll-split-payslice)** — 工资条拆分与工资表加密 · PaySlice
- **[Exam Paper Maker & Quiz Builder · ExamPress](https://github.com/gifts1912/exam-paper-quiz-builder-exampress)** — 试卷排版与题库组卷 · ExamPress
- **[Official Document Format & Gongwen · RedMast](https://github.com/gifts1912/gongwen-official-document-format-redmast)** — 公文排版与公文格式检查 · RedMast
- **[Tender Compliance & Bid Checker · BidMatch](https://github.com/gifts1912/tender-bid-checker-bidmatch)** — 标书检查与投标文件响应核对 · BidMatch
- **[Grade Analysis & Student Comments · GradeNote](https://github.com/gifts1912/grade-analysis-student-comments-gradenote)** — 成绩分析与学生评语生成 · GradeNote
- **[Shenlun Essay Grading & Feedback · ScoreLens](https://github.com/gifts1912/shenlun-essay-grading-scorelens)** — 申论批改与采分点分析 · ScoreLens
- **[WeChat Markdown & Article Format · WeLayout](https://github.com/gifts1912/wechat-markdown-article-format-welayout)** — 公众号排版与Markdown转公众号 · WeLayout
- **[Content Repurpose & Cross-Post · CrossPost](https://github.com/gifts1912/multi-platform-content-repurpose-crosspost)** — 一稿多发与公众号转小红书 · CrossPost
- **[Banned Words & Ad Compliance · PostGuard](https://github.com/gifts1912/banned-words-ad-compliance-postguard)** — 违禁词检测与广告法极限词 · PostGuard
- **[Writing Style & Content Analytics · PenPrint](https://github.com/gifts1912/writing-style-content-analytics-penprint)** — 写作风格学习与账号复盘 · PenPrint
- **[Sponsored Script & Brief Checker · BriefCheck](https://github.com/gifts1912/sponsored-script-brief-checker-briefcheck)** — 商单脚本检查与Brief核对 · BriefCheck
- **[Video to Notes & Lecture Notes · LectureTrace](https://github.com/gifts1912/video-to-notes-lecture-notes-course-summary-lecturetrace)** — 网课笔记与视频转讲义 · LectureTrace
- **[PDF, Word, Excel & PPT Viewer · DocPeek](https://github.com/gifts1912/pdf-word-excel-ppt-docx-wps-office-document-viewer-preview-docpeek)** — Office文档预览与PDF预览 · DocPeek
- **[Image Viewer & GIF Player · PixPeek](https://github.com/gifts1912/image-photo-viewer-gif-player-psd-raw-pixpeek)** — 图片查看器与动图播放 · PixPeek
- **[Video Player & Audio Player · PlayPeek](https://github.com/gifts1912/video-audio-music-media-player-preview-playpeek)** — 视频播放器与音乐播放器 · PlayPeek
- **[Excel Data Cleaning & Pivot · SheetForge](https://github.com/gifts1912/SheetForge)** — Excel表格数据清洗与数据透视表 · SheetForge
- **[API Contract Drift & OpenAPI Mock · PactPulse](https://github.com/gifts1912/PactPulse)** — 接口调试与前后端联调 · PactPulse
- **[AI Refactor & Regression Guard · KeepFix](https://github.com/gifts1912/code-refactoring-regression-guardrail-git-bug-fix-keepfix)** — AI代码重构防回归与Bug修复保护 · KeepFix
- **[Software Copyright & Source Code · CopyReg](https://github.com/gifts1912/software-copyright-ruanzhu-copyreg)** — 软著申请材料与软著源代码整理 · CopyReg
- **[Figma to Code & Design QA · MockMend](https://github.com/gifts1912/figma-to-code-design-qa-mockmend)** — 设计稿还原度检查与Figma转代码 · MockMend
- **[PDF Binder & Bookmarks · DossierKit](https://github.com/gifts1912/pdf-binder-bookmarks-dossierkit)** — 职称评审材料组卷与PDF合并 · DossierKit
- **[Grant Proposal & Checklist · GrantProof](https://github.com/gifts1912/grant-proposal-review-grantproof)** — 基金申请书检查与形式审查 · GrantProof
- **[Research Flowchart & PPTX · ResearchMap](https://github.com/gifts1912/research-flowchart-pptx-researchmap)** — 科研技术路线图与可编辑PPT · ResearchMap
- **[Manuscript Data & Excel Check · DataProof](https://github.com/gifts1912/manuscript-data-check-dataproof)** — 论文数据核对与表文一致性检查 · DataProof
- **[Grant Budget & Justification · GrantBudget](https://github.com/gifts1912/grant-budget-calculator-grantbudget)** — 科研经费预算与预算说明 · GrantBudget
- **[Grant Number & Funding Check · GrantTrack](https://github.com/gifts1912/grant-number-funding-check-granttrack)** — 基金号核对与科研成果核验 · GrantTrack
- **[Statistics Check & P-value Review · StatProof](https://github.com/gifts1912/p-value-statistics-check-statproof)** — 论文统计复核与p值复算 · StatProof
- **[Scheduled Task Monitor · RunWatch](https://github.com/gifts1912/runwatch)** — 定时任务巡检 · RunWatch
- **[Word Mail Merge · BatchDoc](https://github.com/gifts1912/batchdoc)** — Word 批量套打 · BatchDoc
- **[Disk Space Monitor · DiskRadar](https://github.com/gifts1912/diskradar)** — 磁盘空间监控 · DiskRadar
- **[Assignment Submission Tracker · CollectCheck](https://github.com/gifts1912/collectcheck)** — 作业收交统计 · CollectCheck
- **[Manuscript Revision Review · RevisionCheck](https://github.com/gifts1912/revisioncheck)** — 论文返修核查 · RevisionCheck
- **[MCP Configuration Audit · ToolScope](https://github.com/gifts1912/toolscope)** — MCP 工具配置诊断 · ToolScope
- **[Agent Approval Inbox · ActionInbox](https://github.com/gifts1912/actioninbox)** — 智能体审批收件箱 · ActionInbox
- **[Demo Video Maker & Screen Recorder · DemoRedo](https://github.com/gifts1912/product-demo-video-maker-screen-recorder-demoredo)** — 产品演示视频制作与自动录屏 · DemoRedo
- **[Citation Impact Report · CiteFolio](https://github.com/gifts1912/citation-impact-report-citefolio)** — 论文查引与引用报告 · 引证簿 CiteFolio
- **[Lab Reports & Word Templates · LabReport](https://github.com/gifts1912/labreport)** — 实验报告整理与Word模板回填 · LabReport
- **[Equation Numbers & References · FormulaCheck](https://github.com/gifts1912/formulacheck)** — 公式编号与交叉引用检查 · FormulaCheck
- **[Thesis Consistency & Abstracts · ThesisSync](https://github.com/gifts1912/thesissync)** — 论文一致性检查与中英文摘要核对 · ThesisSync
- **[Mermaid to PPT & SVG · FigureBridge](https://github.com/gifts1912/figurebridge)** — Mermaid转PPT与流程图 · FigureBridge
- **[Project Defense & Code Map · ProjectDefense](https://github.com/gifts1912/projectdefense)** — 毕业设计答辩与源码核对 · ProjectDefense
- **[Reviewer Replies & Revisions · TutorReply](https://github.com/gifts1912/tutorreply)** — 盲审意见回复与论文修改说明 · TutorReply
- **[Research Code Packaging · ReproPack](https://github.com/gifts1912/repropack)** — 数学建模提交与科研代码打包 · ReproPack

</details>
<!-- related-plugins:end -->
