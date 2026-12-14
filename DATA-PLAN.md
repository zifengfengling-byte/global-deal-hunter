# Data Plan

## Context provenance
- `先从 ZCode、OpenRouter Crouton Alpha、七牛云 Conatus 中核实并收录三条` (prior user statement; v1 seeds exactly these three deals after verification against the four named sources + vendor official pages)
- `只使用以下四个站和厂商官方页` (prior user statement; all deal facts trace to lanmao.ai, aihot.news, jidan.si, baipiaoji.com or the vendor's own official page — no other aggregators)
- `到期时间没有公布就写「未公布」，找不到官方依据就标「未核实」` (prior user statement; verification_status + expiry_label fields enforce this verbatim in the UI)
- `首页有「今日新上」「即将到期」「分类情报」，能按关键词搜索` (prior user statement; three home sections + keyword search are the primary workflow)
- `后面可加按额度、可信度、领取难度、实用性、适用人群、紧迫性和风险七项评分，并按到期时间排序` (prior user statement; seven editorial score fields ship in v1 and the board sorts by expiry)

## Tested sources
### 懒猫 AI offers 全量表
**Used by**: seed verification (Qiniu Conatus), refreshDeals recheck
**Test command**: `curl -sL https://lanmao.ai/zh/offers.md | head -300` → HTTP 200
**Sample output**: 341 条逐条核实表；含「七牛云 Conatus 限时免费模型（实名用户每日 1 亿 Token，至 11 月 30 日）| 国内手机号 / 实名认证 | 国内直连 | 2026-11-02 | https://lanmao.ai/zh/o/qiniu-conatus-free-daily-100m-tokens/」与「OpenRouter（:free 免费模型）… 18 个 :free 模型 | 2026-11-07」
**Processing**: detail page https://lanmao.ai/zh/o/qiniu-conatus-free-daily-100m-tokens/ fetched (200): quotes official activity page qiniu.com/ai/free-models/conatus-2026 — 实名用户每日 1 亿 Token、00:00 重置、用完直接拒绝不扣费、活动 2026-10-24 至 2026-11-30 23:59、模型 ID qiniu/conatus-free。全文 grep `Crouton` = 0 命中。

### AIHot Token 羊毛
**Used by**: seed verification cross-check, refreshDeals recheck
**Test command**: `curl -sL -A "Mozilla/5.0" https://aihot.news/free-tokens` → HTTP 200 (bare curl without UA returns 403 nginx — UA header required, recorded for the refresh action)
**Sample output**: 页面标题「大模型免费额度与免费 API：Token 羊毛」，含 ERNIE 5.5 Flash Preview 经 OpenRouter 免费调用等条目；全文 grep `Crouton` = 0 命中、`OpenRouter` = 8 命中（均为通用免费模型说明，无 Crouton Alpha 条目）
**Processing**: used as negative evidence for Crouton Alpha + general OpenRouter free-tier context only.

### 赛博鸡蛋 免费额度分类页 + ZCode 详情页
**Used by**: seed verification (ZCode), refreshDeals recheck
**Test command**: `curl -sL https://jidan.si/c/credit` → 200；`curl -sL https://jidan.si/free/252-zcode-new-user-5day-trial-8m-tokens-daily` → 200
**Sample output**: ItemList 第 4 条「ZCode 新用户 5 天免费体验，GLM-5.3 每天 300 万 Token」；详情页结构化数据：新用户连接 BigModel 账号后，首次使用起 5 天内每天 800 万 Token（GLM-5.3 每天 300 万 + GLM-5.3-Flash 每天 500 万），免绑卡、无需预充值、地区全球，发布 2026-11-09，citation 指向官方文档 https://zcode.z.ai/cn/docs/configuration
**Processing**: ZCode 卡片额度/条件取自此页，官方领取入口用 https://zcode.z.ai/cn 。

### 白嫖计 limits.json
**Used by**: seed verification cross-check (OpenRouter 通用免费层), refreshDeals recheck
**Test command**: `curl -sL https://baipiaoji.com/limits.json` → HTTP 200，JSON，count=131（generated 2026-11-11，CC BY 4.0）
**Sample output**: openrouter 条目：免费账户 20+ 个 :free 模型，每天 50 次请求、每分钟 20 次；一次性充值 $10 后免费模型上限升至每天 1,000 次；source 为 OpenRouter 官方文档 limits 页，checked 2026-08-03。全文件 grep `crouton` = 0 命中。
**Processing**: 支撑 OpenRouter 免费层通用规则；Crouton Alpha 无条目这一事实与其它三站一致。

### 厂商官方页（核实通道）
**Used by**: official claim URL + verification status for all three deals
**Test command**: `curl -sL -A "Mozilla/5.0" https://zcode.z.ai/cn/docs/configuration` → 200（确认连接 BigModel/Z.ai 账号使用 GLM-5.3 的官方流程，Z.ai 侧标注「免费体验额度」）；`curl -sL https://www.qiniu.com/ai/free-models/conatus-2026` → 200（活动页存活，与懒猫引文一致）；`curl -sL https://openrouter.ai/api/v1/models` → 200，468 个模型，`:free` 模型 13+ 个，**id/name 中 `crouton` 命中 0**
**Sample output**: OpenRouter 官方模型 API 无任何 Crouton / Crouton Alpha 条目（stealth 模型亦不在公开列表）。
**Processing**: 结论——OpenRouter Crouton Alpha 在四个指定来源与 OpenRouter 官方公开模型列表中均无依据，按用户规则收录但标「未核实」、到期「未公布」，卡片明示核查范围与日期，不编造额度数字。

### OpenRouter 官方隐身页（2026-11-12 修正 Crouton）
**Used by**: Crouton Alpha 状态修正（fixCrouton 动作 + post-submit 执行）、refreshDeals 复查
**Test command**: 浏览器打开 https://openrouter.ai/stealth/crouton-alpha 与 https://openrouter.ai/stealth/crouton-alpha:free → 均 200
**Sample output**: 官方页正文：「Crouton Alpha was a stealth model, revealed to be an early version of Muse Ember by Meta. … The stealth period has ended; use Muse Ember at https://openrouter.ai/meta/muse-ember.」；模型 2026-11-03 发布、1,048,576 上下文、轻量 coding/agentic/多模态。同页 FAQ 仍残留「价格为 0」旧问答，与正文冲突，以正文「隐身期已结束」为准。
**Processing**: v1 只查公开模型列表（stealth 模型不在公开列表）故误标「未核实」；本次改查官方隐身页后修正为「已核实 · 已结束」：lifecycle_status=已结束、official_url=https://openrouter.ai/stealth/crouton-alpha 、source_url=https://openrouter.ai/stealth/crouton-alpha:free 、expires_at=2026-11-09（下线日近似，官方未公布精确时刻，expiry_label 已注明）、last_verified=2026-11-12。卡片去掉「去领取」，改为「查看官方说明」，并移入「已结束归档」区，不计入在架统计与即将到期。新增列 lifecycle_status / quota_headline（迁移 0003）；综合分 /100 仅由既有七维派生（难度/风险反向 6−原值，可用维度 <4 不显示），不另设分数。统计卡只用真实计数（在架数、今日新上数、30 天内到期数、下一到期倒计时），不采用参考图的 $300 体验金总额与 21 条口径。

### 2026-11-12 单卡复查（Crouton 到期口径修正 + 保留核实时间）
**Used by**: fixCrouton 修正（post-submit 执行）、新增 recheckDeal 单卡复查动作
**Test command**: 四源重抓——`curl -sL -A UA https://lanmao.ai/zh/offers.md`（200，`crouton` 0 命中、`conatus` 仍在）、`https://aihot.news/free-tokens`（200，0 命中）、`https://jidan.si/c/credit`（200，0 命中）、`https://baipiaoji.com/limits.json`（200，0 命中）；官方隐身页 `https://openrouter.ai/stealth/crouton-alpha` 与 `:free` 变体均 200，正文仍含「stealth period has ended」「Muse Ember」「1,048,576」「released on November 3, 2026」，**全文无精确截止日期**。
**Processing**: 按用户规则「到期没公布就写未公布」，Crouton 的 expires_at 由近似估算 2026-11-09 改为 null、expiry_label 改为「未公布（隐身期已结束，官方未公布精确截止日期）」；额度/条件/核实状态（已核实·已结束）/来源（官方隐身页）经复查无变化。更新时**保留最后一次核实时间**：fixCrouton 不再覆盖已有 last_verified（仅缺失时回填 2026-11-12）；新增 recheckDeal 动作供卡片「复查此卡」按钮调用——重抓该条来源页 + 官方页比对关键短语，写复查日志，仅内容仍对得上时才推进 last_verified，对不上或抓取失败时原样保留最后核实时间、只更新 last_checked。

### 2026-11-12 AIHot 完整清单读出与补录（importAihotDeals，post-submit 执行）
**Used by**: AIHot 56 张卡补录（新增 55 条，ZCode 已在架跳过）
**Test command**: 渲染浏览器打开 https://aihot.news/free-tokens 并滚动加载，逐卡枚举 → 实际读出 56 张（每天都能领 15 / 每月都能领 11 / 其他福利 30），与页面自述「我的卡册 56 张」一致，读到末尾（末卡 SoMark 后仅剩规则区），无登录墙；研究报告存 ~/workspace/research_notes/aihot-free-tokens-full-list-20261112-0707/report.md。卡片本身不印 URL（仅「去领/去用」按钮），故新卡 source_url 与领取入口统一用 AIHot 页本身 https://aihot.news/free-tokens ，不猜测厂商链接。
**Cross-check**: 同日重抓懒猫 offers.md（341 条）、赛博鸡蛋 /c/credit 列表、白嫖计 limits.json（131 条）做关键词交叉：秒悟 Meoo、腾讯 ima、MiniMax Code、Qoder、WorkBuddy 每日、WPS 灵犀、华为云码道等在赛博鸡蛋有同名条目；ERNIE/OpenRouter :free 的 50 次/日口径与白嫖计 OpenRouter 条目一致。
**Official verification this round**: 仅两条打开厂商官方页命中额度原文——Cloudflare 官方定价文档 https://developers.cloudflare.com/workers-ai/platform/pricing/ （curl 200，含「10,000 Neurons per day at no charge」）与 ElevenLabs 官方定价页 https://elevenlabs.io/pricing （curl 200，Free 档 10,000 credits）。这两条标「已核实」、official_url 用官方页、last_verified=2026-11-12；其余 53 条标「未核实」、last_verified 留空、risk 明示只有 AIHot 单源待官方页逐条复核。到期：AIHot 明示截止日的（超算互联网/硅基流动 ¥16/TokenHub/微信小程序云开发 2026-12-31、百度千帆 2026-11-30、阿里云学生 2027-03-31）写入 expires_at 并注明「AIHot 标注」；「还剩 X 天」类只写进 expiry_label 不换算成日期；其余一律「未公布」。
**Processing**: 数据固化在 server/src/aihot-deals.ts（元组含 AIHot 卡面原文额度/标签），importAihotDeals 按 slug 幂等插入、永不覆盖既有行；recheckDeal 对这批未核实卡特判：来源页存活不推进核实状态，必须人工核对官方页。

### 2026-11-12 AIHot 补录卡第二批逐条核实（verifyAihotDeals，post-submit 执行）
**Used by**: 55 条 AIHot 补录卡的逐条官方核实（新增 23 条已核实，累计 25/55；另 11 条查过官方页但对不上，仅追加核查结论保持未核实）
**Test command**: 两轮深度研究用实时浏览器逐个打开厂商官方页（研究报告存 ~/workspace/research_notes/aihot-official-verify-batch2-20261112-0715/report.md 与 ~/workspace/research_notes/aihot-official-verify-batch3-urgent-20261112-0722/report.md），只认官方域原文，聚合站仅作线索。
**Verified (official URL opened → key quote)**:
- 魔搭 https://modelscope.cn/docs/magicube/intro —「200 Magicubes/day 每日登录奖励（当日有效）」，绑阿里云另得 50/天（纠正 AIHot 混写；实名原文未找到）
- LiveKit https://livekit.io/pricing （及官方 markdown https://livekit.com/pricing.md ）— Build $0/月、No credit card required、Inference credits $2.50
- Rime https://www.rime.ai/pricing — $50 of usage every month, renews monthly，No card required
- Zed 学生 https://zed.dev/education + 文档 https://zed.dev/docs/account/plans-and-pricing — $10/month in token credits、12 个月、verified university students；Zed 试用 https://zed.dev/pricing — 14-day trial with $5、无需绑卡
- OpenCode https://opencode.ai/docs/console/models/ — MiniMax/DeepSeek/LongCat 2.5 标 Free（限时），LongCat 2.5 每天 100 次
- 硅基流动 https://www.siliconflow.cn/pricing — PaddleOCR-VL-1.5、bge 系列、Kwai-Kolors、XingChenASR/SenseVoiceSmall 标免费（非全部语音免费）；¥16 赠金由官方新闻 https://www.siliconflow.cn/news/yj02gsluu233nit05mtf8m9m 确认金额，但实名券口径与 2026-12-31 日期官方未载明（部分核实）
- 阿里云百炼 https://help.aliyun.com/en/model-studio/new-free-quota — 仅北京地域、每模型通常 100 万 Token、90 天有效、用完自动转付费；同页载明 2026-10-29 已移除 209 个模型的新用户额度
- 腾讯云 ADP https://main.qcloudimg.com/raw/document/product/pdf/1759_104196_cn.pdf — 已实名主账号领体验版，长期有效、每月 15,000 PU
- EdgeOne Makers https://cloud.tencent.com/document/product/1552/132789 — 内置模型免费额度 50 万 token/月
- SoMark https://www.somark.ai/blogs/somark-api-update-free-monthly-pages-and-configurable-parsing-output — No signup or API key needed，排队、不保证稳定、免费至服务器扛不住
- AutoClaw https://autoclaw.zhipuai.cn/blog/news/M11W2/ — 11 月 9–15 日登录得 50M Tokens、每账号一次、有效期至 11-15 23:59（官方未提实名/电脑端，已纠正 expires_at=2026-11-15）
- 华为码道 https://activity.huaweicloud.com/codearts_invite.html — 邀请人 1000、被邀请人 5000（4000+1000），活动至 2026-11-15 23:59，积分有效期 1 个月（已补 expires_at）
- WorkBuddy Hy4 https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ — 11 月 4–15 日免费（官方未公布额度数字，已补 expires_at=2026-11-15）
- StepAudio 3 https://platform.stepfun.ai/docs/en/guides/pricing/details — 限时免费至 2026-11-17 11:59:59 UTC+8、个人需实名、TTS/ASR 收费（已补 expires_at=2026-11-17；「四款」未逐一点名属部分核实）
- 蚂蚁百灵 https://developer.ant-ling.com/en/docs/models/price/ — Ling-3.2-flash 前两周免费、需绑个人支付宝、官方无硬截止日（已改 expiry_label 为未公布）；https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/ — 每月 1 日 10 元抵扣券（当月有效）、新用户/升级账户 20 元券（60 天有效）
- ERNIE 经 OpenRouter https://openrouter.ai/baidu/ernie-5.5-flash-preview:free — 价格为零、免费端点限流；限额结构见 https://openrouter.ai/docs/api-reference/limits （50 次/日为全 :free 共享）
- 超算互联网 1000 万 https://www.scnet.cn/home/subject/maas/index.html — 活动至 2026-12-31 23:59，量包到账后 30 天有效、用完扣现金余额（已纠正 expiry_label）
- TokenHub（腾讯云） https://cloud.tencent.com/document/product/1823/130053 — 语言/多模态每模型各 100 万 Token、有效期 1 年、活动截至 2026-12-31、该页未写实名（已纠正 expiry_label）
- TRAE 国内版月赠 https://forum.trae.cn/t/topic/326467/2 — 官方社区引官方文档《套餐与计费》：每月登录赠 500 积分（当月有效）
**Checked but NOT verified（保持未核实，结论已写入各卡 risk）**: 千帆 20 元券（官方文档 https://cloud.baidu.com/doc/qianfan/s/Imi2rpirg 只载 17 服务各 100 万 Token/3 个月，券在需登录的控制台页）；火山方舟（官方文档 https://docs.volcengine.com/docs/ark/free-inference-quota 与 https://www.volcengine.com/docs/82379/1399514 未能读出，「4 款」无任何来源）；百炼学生 300 元（https://university.aliyun.com/ 未载明）；MiniCPM-OCR（https://www.modelbest.cn/ 未载明）；MiniMax 免费 10 张（https://www.minimax.io/blog/minimax-h3-image 与 https://code.minimax.io/tools/minimax-h3-image 只写发布周 5 折）；超算 1 亿（官网无公开页，报道口径至 2026-11-30 与卡面 12-31 冲突）；豆包两条（doubao.com 无公开页，仅客户端内）；TRAE 国际版签到（国际版为 Dollar Usage，签到 100 是国内版口径）与 TRAE 国内版新人（官方页未见 2000，聚合引官方入口称 2500，冲突）；微信小程序成长计划（官方文档 https://docs.cloudbase.net/en/ai/ai-inspire-plan 索引显示 10 亿 Token+10 万生图、至 2026-12-31、包有效期 6 个月，与卡面一致，但直连打开失败，仅索引证据，未标已核实）。
**Processing**: verifyAihotDeals 按 AIHOT_OFFICIAL_VERIFIED / AIHOT_VERIFY_FIXES / AIHOT_OFFICIAL_NOT_FOUND 三表幂等更新存量行（核实状态、official_url、risk、summary、expires_at/expiry_label/conditions 纠正、last_verified=2026-11-12），不新增行、不动非 AIHot 行；recheckDeal 对已转官方 URL 的卡走通用「来源+官方页可达」复查，未核实卡仍被特判拦截。

### 2026-11-12 第四批核实（App/产品内积分型，verifyAihotDeals 同动作应用）
**Used by**: 补齐剩余 19 条 AIHot 卡的官方页核查——至此 55 条全部有核查结论：38 已核实 / 17 未获确认
**Test command**: 深度研究逐个打开厂商官方页（报告存 ~/workspace/research_notes/aihot-official-verify-batch4-apps-20261112-0729/report.md）。
**Verified**: 果办 https://activity.huaweicloud.com/officeace.html （个人体验版每日登录 100 积分、当日有效；200/天为付费档上限）；秒悟 https://www.aliyun.com/benefit/scene/meoo （每日登录 2,000、注册送 5000——纠正「首月」口径，厂商补为阿里云）；小浣熊 https://xiaohuanxiong.com/pricing （免费版 300/日、0 点重置不累计、仅标准模型）；ACE Music https://acemusic.ai/ （Free 20 credits/day、up to 10 songs）；讯飞 AStudio https://agent.xfyun.cn/studio-price/ （体验版每日登录 100、限时福利）与 https://agent.xfyun.cn/overview/ （新用户赠 1,000；厂商补为科大讯飞）；MiniMax Code https://code.minimax.io/tools/ai-website-builder （新用户每天 400 free credits；签到机制见 https://code.minimax.io/docs/community/webui 但无数字——部分核实）；Qoder https://docs.qoder.com/events/100credits （每天 10 点领 100、仅个人、桌面端、30 天有效）与 https://docs.qoder.com/account/pricing （两周 Pro 含 300 Credits）；WorkBuddy 体验版 https://www.workbuddy.cn/pricing/ （每月 500、限时免费）；Drex https://console.nace.ai/docs/drex/reference/pricing （Signup $5、3 个月过期；月 $5 首笔满月后到账；「有限额」非官方措辞，已纠正 conditions）。
**Checked but NOT verified**: 腾讯 ima（https://ima.qq.com/ 无数额，非官方说法为登录 100、与卡面 50 冲突）；WorkBuddy 每日 100 与 Buddy One 100（https://www.workbuddy.cn/buddyone/ 只写关联免费/VIP 50,000/月，活动在客户端内）；WPS 灵犀（官方定价 https://lingxi.kdocs.cn/cashier?utm_source=official 只有每月 800 智点等套餐口径，签到说法仅用户帖且互斥）；书生·端砚（https://discovery.intern-ai.org.cn/ 为 JS 应用无可读文本）；DeepSeek Harness（https://www.deepseek.com/harness 全文无 ¥6 字样）。
**Fixes from audit critique**: 硅基流动 ¥16 的 expires_at 改回 null、expiry_label 改「未公布」（官方未载明截止日）；TokenHub/魔搭 conditions 纠正后客户端门槛标签先判「官方未提实名」；未核实卡的 summary 同步改为「已查官方页、未获确认、保持未核实」，不再与 risk 结论打架。

### 2026-11-12 「部分核实」第三档状态（verifyAihotDeals 同动作应用，迁移 0004）
**Used by**: 纠正三条「官方只证实一部分却挂已核实」的卡——审计复核指出 StepAudio 3 与 MiniMax Code 每日属部分核实，硅基流动 ¥16 的核实说明本身亦自述「部分核实」，三条一并处理
**Basis**: 三条的官方依据与缺口均已在 AIHOT_OFFICIAL_VERIFIED 的 note 中载明（见上文第二/三批记录）：硅基流动 ¥16 官方新闻确认赠金金额，但未写实名券口径与 2026-12-31 截止日；StepAudio 3 官方定价页未逐一点名「四款」预览模型；MiniMax Code 官方工具页写新用户每天 400 credits，但「签到＝400」未在同一官方页并列写明。
**Processing**: verification_status 枚举新增「部分核实」（迁移 0004：TEXT 列无 CHECK 约束，无 DDL 变更）；aihot-deals.ts 新增 AIHOT_PARTIAL_VERIFIED 清单（三条 slug）；verifyAihotDeals 对清单内条目写 verificationStatus=部分核实，风险提示改「部分核实：…未获官方确认的部分不要当作已证实」，摘要同步标注；importAihotDeals 新插入路径同样处理。客户端：卡片头三档标识（✓ 已核实 / ◐ 部分核实 / ⚠ 未核实）、核实状态筛选新增「部分核实」、hero 在册行显示部分核实计数、部分核实卡保留真实官方页「去领取」按钮（aria-label 注明部分核实）。全板计数变为：已核实 38、部分核实 3、未核实 17（总数 58 不变）。

### 2026-11-19 小米 MiMo TTS 限时免费（importMimoTts，post-submit 执行）
**Used by**: 新增单条「小米 MiMo TTS 三款语音模型限时免费」（slug xiaomi-mimo-tts-free，分类 大模型 API）
**Test command**: 2026-11-19 实时打开官方定价页核对——https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go （中文版）与 https://platform.xiaomimimo.com/docs/pricing （开放平台英文版）均 200，两页国内与海外定价两栏的 TTS 系列均原文标注「限时免费 / Free for a limited time：`mimo-v2.5-tts`、`mimo-v2.5-tts-voiceclone`、`mimo-v2.5-tts-voicedesign`」；官方 TTS 系列页 https://mimo.xiaomi.com/mimo-v2-5-tts 亦写明三款「free of charge for a limited time」。三页全文均未公布免费截止日期。
**Processing**: 按用户规则标「已核实」（厂商官方页原文命中）、expires_at=null、expiry_label=「未公布（限时免费，官方未公布截止日期）」；额度栏写明按量 Key 不扣余额、Token Plan 不耗套餐额度，限流每账号每模型 100 次/分钟、单次最多 8K Token、输出 wav/mp3/pcm 支持流式，接入条件写明 OpenAI 兼容 /v1/chat/completions 与 sk-/tp- 两种 Key 对应不同 BaseURL 不可混用（据官方文档口径与用户 2026-11-19 接入说明）；风险栏明示免费仅限 TTS 三款、ASR 与语言模型照常计费，且第三方所传「注册送 ¥10 体验金」未在官网核到、不计入。来源记官方定价页（source_url=https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go ），领取入口用开放平台定价页 https://platform.xiaomimimo.com/docs/pricing 。recheckDeal 对该 slug 特判：定价渲染页为 JS 空壳、服务端直抓无正文，故改抓官方 llms 索引（https://mimo.mi.com/llms.txt ）指向的静态 Markdown 定价文档 https://mimo.mi.com/static/docs/price/pay-as-you-go.md （curl 200，正文含「Free for a limited time: mimo-v2.5-tts, mimo-v2.5-tts-voiceclone, mimo-v2.5-tts-voicedesign」）比对三款模型名与「限时免费」字样，渲染页只作存活检查，对得上才推进核实日期；refreshDeals 每日复查新增同一 Markdown 探针，同规则更新。importMimoTts 按 slug 幂等插入、永不覆盖既有行，first_seen/last_verified/last_checked 取执行当日（Asia/Shanghai）。

### 2026-11-19 每日自动扫新（sweepNewDeals，定时 09:30 + post-submit 首扫）
**Used by**: 每天把四源全量清单与看板逐条比对，新条目以未核实存根上架（用户 2026-11-19 批准的设计，补上「看板没有新条目扫描」的覆盖缺口）
**Test command**: 2026-11-19 实测四源均可服务端全量枚举——懒猫 https://lanmao.ai/zh/offers.md （200，355 行，格式「名字 | 免费额度 | 门槛 | 地区 | 核实日期 | 详情 URL」）；赛博鸡蛋 https://jidan.si/c/credit （200，JSON-LD ItemList 24 条含 name+url）；白嫖计 https://baipiaoji.com/limits.json （200，tools 131 条含 slug/name/page）；AIHot https://aihot.news/free-tokens （带 UA 200，卡片标题以 font-semibold text-ink span 出现在服务端 HTML 中，可枚举）。
**Processing**: sweepNewDeals 抓四源全量条目，与看板全部卡片保守去重（来源 URL 相同、标题归一化互相包含、标题含厂商中文核心名、或共享有区分度的拉丁词如 conatus/mimo/qoder，任一命中即判重复）；见过的每条来源条目都登记 sweep_seen 表（迁移 0005，含 disposition added/matched 与命中 slug），后续运行按登记跳过，不重复上架、不重复判定。新条目存根只写标题（来源原文）、来源链接、首次发现日期：vendor/region/cost 一律「待核实」，quota 写「待核实（仅记录标题，额度未确认）」，expires_at=null、expiry_label「未公布」，评分为空，分类新增「待分类」（category 为无 CHECK 的 TEXT 列，仅扩应用层枚举），official_url 暂填来源链接且因 verification_status=未核实，客户端只显示「官方入口待核实」标记、不挂领取按钮；待逐条核实（走既有 verify/人工流程）后才补真实官方入口转正。既有卡不受扫新影响，仍走每日 09:49 refreshDeals 复查。每次扫新写一条复查日志汇总各源清单数/新上架/判重复/抓取失败，并如实注明两点局限：短命活动可能在两次每日扫描之间开始并结束、四站都没有收录的优惠仍抓不到，不承诺零漏网。定时：cron global-deal-hunter-daily-sweep 每日 09:30（space_action 静默执行，早于 09:49 复查）；页面「自动复查」区另有「立即扫新」按钮手动触发。sweepNewDeals 同时幂等确保 MiMo TTS 已核实卡存在（与 importMimoTts 共用 ensureMimoTts），故 post-submit 只需声明 sweepNewDeals 一个动作。

### 2026-11-23 国内 / 国外区分模块（纯客户端，无新数据源）
**Used by**: 首页新增「国内 / 国外」模块——按每张卡已有的 region 字段归类展示与筛选
**Processing**: 归类规则（客户端 regionGroup）：region 含「国内/中国大陆/大陆」→ 国内；含「海外/境外」→ 国外；含「全球」→ 全球；其余（扫新存根的「待核实」）→ 待核实。模块以五块计数砖呈现（全部地区 + 国内/国外/全球/待核实，各含在架数与已核实数），点击即筛选下方列表、再点取消；卡片标签行新增高亮地区徽标（国内=强调色底、国外=警示色描边）。不改 schema、不改服务端数据：region 字段本就是核实/扫新时写入的既有字段，存根的「待核实」如实单列，不猜测归属。

### 2026-12-06 全量官方复核更新（applyOfficialUpdates20261206，post-submit 执行）
**Used by**: 按用户 2026-12-06 提供的逐卡官方核对清单，更新 42 张已核实/部分核实卡中的 15 张（按看板 id：2、5、10、14、15、30、31、32、34、35、37、40、42、55、59）；其余 27 张与官方页一致、不动。数值全部取自该清单所载官方页原文，本轮不另编造。
**Changes**:
- id 2 七牛云 Conatus（qiniu-conatus-free）：expires_at 2026-11-30 → 2026-12-31，expiry_label 注明官方页「活动进行中，2026-10-24 至 2026-12-31 23:59」；SEED_DEALS 同步。
- id 5 果办（aihot-officeace-daily）：免费版（个人体验版 ¥0）每日登录 50 积分、当日有效（100 为畅享版/优享版）；标题/额度/核实说明同步更正。
- id 10 ACE Music（aihot-ace-music-daily）：免费档每天 4 首歌（每次生成 2 首耗 4 积分），删除「20 积分/10 首歌」。
- id 14 MiniMax Code（aihot-minimax-code-daily）：「每天签到领 400」→「新用户每天自动获 400 积分」（官方 FAQ 未提签到），保持部分核实。
- id 15 Qoder（aihot-qoder-daily）：加注自 2026-11-19 10:00 起仅 Pro 试用或付费个人版可领每日 100 Credits，免费用户不可领（标题/额度/条件/核实说明四处）。
- id 30 华为码道、id 31 AutoClaw、id 35 Hy4：lifecycle_status=已结束（官方到期 2026-11-15，无延期；Hy4 卡另注 TokenHub 五折是付费折扣非免费）。
- id 32 蚂蚁百灵 Ling-3.2-flash（aihot-ling-flash-free）：已结束归档；免费期约 2026-11-05 至 11-19（expires_at=2026-11-19），现价 ¥2.00/1M 输入、¥6.00/1M 输出写入额度/条件/成本/到期文案。
- id 34 StepAudio 3（aihot-stepaudio3-free）：expires_at 2026-11-17 → 2026-11-23（官方定价页通知，12:00 结束），已结束归档，保持部分核实。
- id 55 OpenCode（aihot-opencode-free）：标题/额度重写——限时免费为 DeepSeek V4.1 Flash Free 等；MiniMax 付费（M3 $0.30、M2.7 $1.20、M2.5 $0.06）；LongCat-2.0 已于 2026-11-22 下线。
- id 59 小米 MiMo TTS（xiaomi-mimo-tts-free）：official_url 由 https://platform.xiaomimimo.com/docs/pricing （已成空壳页）换为 https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go （用户 2026-12-06 指定，仍能打开的官方静态定价文档）；内容与到期（未公布）不变；MIMO_TTS_DEAL 同步。
- id 37 Drex 新人（aihot-drex-newuser）：expiry_label 补记注册金自注册起 3 个月过期；id 40 百灵 20 元券（aihot-ling-newuser-20）：补记自到账起 60 天内有效；id 42 百炼新人（aihot-bailian-newuser）：补记各模型免费额度有效期 90 天（三条原本已在核实说明中，本次写入到期文案便于一眼看到）。
**Processing**: applyOfficialUpdates20261206 按 slug 幂等更新存量行，last_verified/last_checked 推进至 2026-12-06，并写一条复查日志汇总；AIHot 卡的 summary/risk 按更新后的 AIHOT_OFFICIAL_VERIFIED 说明以 verifyAihotDeals 同口径重建，aihot-deals.ts 的元组/核实说明/AIHOT_VERIFY_FIXES 同步改毕，后续 verifyAihotDeals 不会把本次更正打回。注意 recheckDeal/refreshDeals 的通用探针只验存活与关键短语，这类「页面还在但数字变了」的变更靠本次这类逐卡官方复核发现——2026-12-04 复查曾把 Conatus 的 last_verified 刷成当日却没发现延期，正是此例。

### 2026-12-10 豆包两卡改判「部分核实」（applyDoubaoPartial20261210，post-submit 执行）
**Used by**: id4 豆包电脑版每天签到领 200 额度（aihot-doubao-daily-checkin）与 id46 豆包电脑版新用户领 30 天免费体验（aihot-doubao-newuser-30d）由「未核实」改判「部分核实」，核实日期 2026-12-10，官方入口统一换为豆包官方活动规则文档 https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html
**Test command**: 2026-12-10 实抓该规则文档（curl 200，正文可读）：原文确认——活动在豆包电脑版与豆包工作电脑版（PC 双端）开展，双端签到、日常任务等进度打通、奖励不重复发放；每日签到每天可领取 1 次、次日刷新；每一笔活动赠送额度自发放之日起 30 天有效、消耗顺序为优先消耗活动赠送额度；活动具体开始与结束时间以活动页面展示为准。全文无「200」「8800」「周一」等数字（grep 0 命中）。
**Processing**: 分层依据——签到卡的具体数字（200 额度/天、周一翻倍、累计 500/2000/5000 另送 200/500/1300、30 天合计 8800）规则文档未印，系 IT之家 2026-10-30 官方活动报道与 GitHub awesome-free-token 清单（引官方规则与官方公众号）多方一致口径；新用户 30 天体验（首次登录双端任一可领、覆盖除生视频与 Pro 模型以外的能力、领取后 30 天有效）依据同为 IT之家报道与 GitHub 清单，规则文档本身未提及。故两卡只标「部分核实」不标「已核实」，到期仍为未公布；风险提示写清分层依据并保留 2026-11-12 查 doubao.com 无公开页面的旧注作为历史。aihot-deals.ts：两 slug 加入 AIHOT_OFFICIAL_VERIFIED（officialUrl=规则文档、note 含分层依据与历史旧注）与 AIHOT_PARTIAL_VERIFIED，并从 AIHOT_OFFICIAL_NOT_FOUND 移除（旧注已并入 note）；applyDoubaoPartial20261210 按 verifyAihotDeals 同模板幂等写入存量行（状态、official_url、risk、summary、last_verified/last_checked=2026-12-10）并写复查日志。额度、条件、分类、地区字段未改动；其余卡不动。全板「部分核实」由 3 张增至 5 张，总数不变。

### 2026-12-11 飞桨 AI Studio 与 Kaggle 两卡标已核实（verifyGpuCards20261211，post-submit 执行）
**Used by**: 两张扫新存根（sweep-lanmao-baidu-aistudio-daily-gpu、sweep-lanmao-kaggle-notebooks-free-gpu）由「未核实」改判「已核实」，核实日期 2026-12-11，并补全厂商、分类（免费算力）、额度、条件、地区、官方入口；其余卡不动。
**Test command**: 2026-12-11 打开懒猫详情页 https://lanmao.ai/o/baidu-aistudio-daily-gpu/ （200）：页首「Verified by Lanmao on 2026-12-03」并引飞桨官方帮助文档「算力卡」原文——每天运行项目送 8 点、1 点 = 2 小时 V100 16GB 或 1 小时 V100 32GB（约 16 小时/天）、新手任务另送 100 点、需大陆手机号；该页所链官方文档为 https://ai.baidu.com/ai-doc/AISTUDIO/nk39v9kec 、平台入口 https://aistudio.baidu.com/ 。懒猫 Kaggle 详情页所链官方文档为 https://www.kaggle.com/docs/notebooks （与用户给定的 Kaggle 官方文档 https://www.kaggle.com/docs/notebooks 、https://www.kaggle.com/docs/efficient-gpu-usage 一致）。
**Processing**: 飞桨卡额度/条件按用户 2026-12-11 给定口径写入（8 点/天、1 点 = 2 小时 V100 16GB 或 1 小时 V100 32GB、新手 100 点 90 天有效、大陆手机号 + 实名），official_url=https://aistudio.baidu.com/ ，官方文档链接写入 risk；Kaggle 卡按用户给定口径写入（每周约 30 小时 GPU T4 x2 各 16GB、约 20 小时 TPU、单次最长 12 小时 / TPU 9 小时、手机验证、无需信用卡、忙时可能排队），official_url=https://www.kaggle.com/docs/notebooks 。两卡到期均为未公布（官方未公布结束日期/持续期限）。verifyGpuCards20261211 按 slug 幂等更新存量行并写一条复查日志；recheckDeal 对这两卡走通用探针（来源页 + 官方页可达即对得上），不会打回状态。
**Display fix（同日）**: 数据转正后卡面仍残留两处存根文案——根因在客户端：thresholdTag 与到期行按 slug 前缀 `sweep-` 无条件套用存根口径，不看核实状态。已改为仅当卡片仍为「未核实」时才显示「门槛：待核实」与「自动扫新发现 · 待核实（到期未确认）」；已核实的扫新来源卡按真实 conditions 派生门槛标签（飞桨→需实名认证、Kaggle→手机验证；thresholdTag 新增「手机验证」「无需信用卡」两条派生规则），到期行回落到「常驻免费 · 到期未公布」。未核实存根的显示不变。

## Long-term data behavior
- **Refresh policy**: 每日 cron 调用 refreshDeals：重新抓取四个来源（AIHot 带浏览器 UA）与厂商官方页（七牛云活动页、ZCode 官方文档、OpenRouter 官方隐身页 https://openrouter.ai/stealth/crouton-alpha:free ），逐条比对关键短语与存活状态，写入复查日志（checked_at、source_status、note），仅在内容仍命中时更新 last_verified；Crouton 隐身页仍含「stealth period has ended + Muse Ember」时保持「已核实 · 已结束」。页面提供「立即更新 / 立即复查」手动按钮与自动复查能力说明区。
- **Growth**: v1 种子仅三条指定线索（seedDeals 幂等、表为空才写入）；后续新线索经同一核实规则人工/复查补充，不自动编造新条目。
- **Ordering**: 默认按到期时间升序（有到期日优先、未公布垫后），「即将到期」区取 30 天内到期者。
- **Time semantics**: expires_at 存日期（Asia/Shanghai 语义展示）；last_verified / first_seen 为收录与核实日期；倒计时按用户本地日期计算。

## Rejected approaches
- **Tried**: 裸 curl 抓 aihot.news/free-tokens
  **Why rejected**: 返回 403 nginx；改用浏览器 UA 后 200，refresh 动作固定带 UA。
- **Tried**: 在 OpenRouter 官方站内/模型 API 查找 Crouton Alpha 专属免费额度
  **Why rejected**: 468 个官方模型中无此条目，四站亦无；不虚构额度，按用户规则标「未核实」收录。
- **Imagery**: not needed — 这是文字情报看板，卡片核心是额度/条件/到期等结构化字段，无视觉主体；设计以排版与信号色承载，不配图、不占位图。
