// AIHot 卡册补录数据（2026-11-12）
// 来源：AIHot Token 羊毛页 https://aihot.news/free-tokens 经渲染浏览器逐卡读出，
// 共 56 张（每天都能领 15 / 每月都能领 11 / 其他福利 30），与页面自述「56 张」一致。
// 其中 ZCode 一条已在架（seedDeals），此处不重复；其余 55 条按本元组补录。
// 核实口径：仅 Cloudflare Workers AI 与 ElevenLabs 两条在本轮打开厂商官方页并
// 命中额度原文，标「已核实」；其余各条只有 AIHot 单源（部分能在懒猫/赛博鸡蛋/
// 白嫖计找到同厂商条目交叉印证，但未逐条打开厂商官方页），一律标「未核实」，
// last_verified 留空，领取前以厂商官方页为准——不把 AIHot 的核实标注冒充本看板核实。
// 字段顺序：slug, 分组, 标题, 厂商, 分类, 额度大字, 额度全文, 条件(卡面标签),
// 地区, expires_at(YYYY-MM-DD 或 null), 到期文案, 补充说明(可空)
export type AihotTuple = [
  string, string, string, string, string, string, string, string, string,
  string | null, string, string,
];

export const AIHOT_SOURCE_URL = "https://aihot.news/free-tokens";

export const AIHOT_DEALS: AihotTuple[] = [
  // —— 每天都能领（15，张，张 #51 ZCode 在其他组） ——
  ["aihot-doubao-daily-checkin", "每天都能领", "豆包电脑版每天签到领 200 额度", "豆包（字节跳动）", "AI 应用试用", "每天 200 额度", "每天签到领 200 额度（AIHot 注：未有适用的额度单独售价，不折钱）", "部分模型 · 限产品内使用 · 仅电脑端 · 不含 Pro · 不含视频生成", "国内直连（中国大陆）", null, "未公布（每日签到可领）", "AIHot 标注 11月8日核实"],
  ["aihot-officeace-daily", "每天都能领", "华为果办 OfficeAce 免费版每日登录送 50 积分", "华为果办 OfficeAce", "AI 应用试用", "每天 50 积分", "免费版（个人体验版 ¥0）每日登录赠送 50 积分，当日有效", "部分模型 · 限产品内使用 · 客户端或微信小程序 · 限时活动", "国内直连（中国大陆）", null, "未公布（限时活动，每日登录可领）", "AIHot 标注 11月10日核实；2026-12-06 官方复核更正：免费版为每日 50 积分，100 积分是畅享版/优享版口径"],
  ["aihot-meoo-daily", "每天都能领", "秒悟每天登录领 2000 积分", "秒悟 Meoo", "AI 应用试用", "每天 2000 积分", "每天登录领 2000 积分", "所有模型 · 限产品内使用", "国内直连（中国大陆）", null, "未公布（每日登录可领）", "AIHot 标注 11月11日核实；赛博鸡蛋有同名条目（秒悟 Meoo 每天登录送 2000 积分）交叉印证"],
  ["aihot-modelscope-daily", "每天都能领", "魔搭社区每天送 200 魔粒调模型 API", "魔搭社区（阿里）", "大模型 API", "每天 200 魔粒", "每天送 200 魔粒，可调模型 API", "所有模型 · 要实名 · 要绑阿里云账号 · 需验证邮箱", "国内直连（中国大陆）", null, "未公布（每日可领）", "AIHot 标注 11月11日核实"],
  ["aihot-sensetime-raccoon-daily", "每天都能领", "商汤小浣熊免费版每天送 300 积分", "商汤小浣熊", "AI 应用试用", "每天 300 积分", "免费版每天送 300 积分", "部分模型 · 限产品内使用", "国内直连（中国大陆）", null, "未公布（每日可领）", "AIHot 标注 11月11日核实"],
  ["aihot-tencent-ima-daily", "每天都能领", "腾讯 ima 每日签到领 50 算力", "腾讯 ima", "AI 应用试用", "每天 50 算力", "每日签到领 50 算力", "部分模型 · 限产品内使用 · 客户端签到", "国内直连（中国大陆）", null, "未公布（每日签到可领）", "AIHot 标注 11月9日核实；赛博鸡蛋有同名条目（腾讯 ima 每天签到领 50 算力）交叉印证"],
  ["aihot-ace-music-daily", "每天都能领", "ACE Music 免费档每天可生成 4 首歌", "ACE Music", "AI 应用试用", "每天 4 首歌", "免费档每天可生成 4 首歌（每次生成 2 首、耗 4 积分）", "所有模型 · 限产品内使用 · v1 系列不可下载 · v1 系列限非商用", "地区以官方为准", null, "未公布（每日可领）", "AIHot 标注 11月11日核实；2026-12-06 官方复核更正：免费档现为每天 4 首歌，官方已无「20 积分」表述"],
  ["aihot-astudio-daily", "每天都能领", "AStudio 体验版每天登录领 100 积分", "AStudio", "AI 应用试用", "每天 100 积分", "体验版每天登录领 100 积分", "所有模型 · 限产品内使用 · 仅电脑端 · Mac 需苹果芯片", "地区以官方为准", null, "未公布（每日登录可领）", "AIHot 标注 11月11日核实"],
  ["aihot-cloudflare-workers-ai-daily", "每天都能领", "Cloudflare Workers AI 每天免费 1 万 Neurons", "Cloudflare", "云服务", "每天 1 万 Neurons", "每天免费 10,000 Neurons（Cloudflare 官方定价文档原文：10,000 Neurons per day at no charge）", "部分模型 · 免费计划超额即停", "全球", null, "未公布（常驻免费层，每日重置）", "已打开 Cloudflare 官方定价文档核对，额度原文命中"],
  ["aihot-ernie-flash-openrouter", "每天都能领", "ERNIE 5.5 Flash Preview 限免（经 OpenRouter）", "百度文心 · OpenRouter", "大模型 API", "每天共享 50 次", "限免调用，共享每日 50 次、每分钟 20 次", "部分模型 · 共享每日 50 次 · 每分钟 20 次", "全球", null, "未公布（限免，额度和白嫖计 OpenRouter 通用免费层口径一致）", "AIHot 标注 11月11日核实；白嫖计 OpenRouter 条目载明 :free 模型每天 50 次、每分钟 20 次，可交叉印证"],
  ["aihot-minimax-code-daily", "每天都能领", "MiniMax Code 新用户每天自动获 400 积分", "MiniMax", "开发工具", "每天 400 积分", "新用户每天自动获 400 积分", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（新用户每日自动发放）", "AIHot 标注 11月11日核实；2026-12-06 官方复核更正：官方 FAQ 只说新用户每天获 400 积分、未提「签到」，已按官方口径改写"],
  ["aihot-qoder-daily", "每天都能领", "Qoder 每天 10 点领 100 Credits（限 Pro 试用/付费个人版）", "Qoder（阿里）", "开发工具", "每天 100 Credits", "每天 10 点可领 100 Credits（自 2026-11-19 10:00 起仅 Pro 试用或付费个人版用户可领，免费用户不可领）", "所有模型 · 限产品内使用 · 仅电脑端 · 仅个人账号 · 2026-11-19 起免费用户不可领", "国内直连（中国大陆）", null, "未公布（每日可领）", "AIHot 标注 11月11日核实；2026-12-06 官方复核加注领取资格收紧（2026-11-19 10:00 起）"],
  ["aihot-trae-daily", "每天都能领", "TRAE 每天签到领 100 积分", "TRAE（字节跳动）", "开发工具", "每天 100 积分", "每天签到领 100 积分", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（每日签到可领）", "AIHot 标注 11月11日核实"],
  ["aihot-workbuddy-daily", "每天都能领", "WorkBuddy 每天领 100 积分", "WorkBuddy（腾讯）", "开发工具", "每天 100 积分", "每天领 100 积分", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（每日可领）", "AIHot 标注 11月8日核实；赛博鸡蛋有同名条目（WorkBuddy 每天领 100 积分）交叉印证"],
  ["aihot-wps-lingxi-daily", "每天都能领", "WPS 灵犀签到领 100 智点，第 7 天起每天 200", "WPS 灵犀（金山办公）", "AI 应用试用", "每天 100–200 智点", "签到领 100 智点，第 7 天起每天 200 智点", "部分模型 · 限产品内使用", "国内直连（中国大陆）", null, "未公布（每日签到可领）", "AIHot 标注 11月11日核实；赛博鸡蛋有同名条目（WPS 灵犀每天签到领智点）交叉印证"],
  // —— 每月都能领（11） ——
  ["aihot-rime-monthly", "每月都能领", "Rime 每月 50 美元语音模型额度", "Rime", "大模型 API", "每月 $50 额度", "每月 50 美元语音模型额度（AIHot 折算约 ¥334）", "所有模型 · 无需绑卡 · 限商业用途 · 限评估和开发 · 年满 18 岁", "海外", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-drex-monthly", "每月都能领", "Drex 每月 5 美元模型调用额度", "Drex（Nace AI）", "大模型 API", "每月 $5 额度", "每月 5 美元模型调用额度（AIHot 折算约 ¥33）", "所有模型 · 注册满一个月 · 真人账号认证 · 可免绑卡 · 免费发放有限额", "海外", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-livekit-monthly", "每月都能领", "LiveKit 每月送 2.50 美元模型推理额度", "LiveKit", "大模型 API", "每月 $2.50 额度", "每月送 2.50 美元模型推理额度（AIHot 折算约 ¥17）", "部分模型 · 无需绑卡 · 需开发接入", "海外", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-ling-monthly-coupon", "每月都能领", "蚂蚁百灵每月 1 日送 10 元抵扣券", "蚂蚁百灵", "大模型 API", "每月 ¥10 抵扣券", "每月 1 日送 10 元抵扣券（面值）", "所有模型 · 新计费平台 · 月中升级不补发", "国内直连（中国大陆）", null, "未公布（每月 1 日发放）", "AIHot 标注 11月11日核实"],
  ["aihot-edgeone-makers-monthly", "每月都能领", "EdgeOne Makers 每月 50 万 Token", "腾讯云 EdgeOne Makers", "云服务", "每月 50 万 Token", "每月 50 万 Token（AIHot 折算约 ¥0.3）", "部分模型 · 仅限技术验证 · 账号共享额度 · 自接密钥另收费", "国内直连（中国大陆）", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-intern-dianyan-monthly", "每月都能领", "书生·端砚测试期每月送免费墨点", "书生·端砚（上海 AI 实验室）", "大模型 API", "每月免费墨点", "测试期每月送免费墨点（数量以账户为准）", "所有模型 · 测试期福利 · 额度以账户为准", "国内直连（中国大陆）", null, "未公布（测试期每月发放）", "AIHot 标注 11月9日核实"],
  ["aihot-tencent-adp-monthly", "每月都能领", "腾讯云 ADP 体验版每月送 15,000 PU", "腾讯云 ADP", "云服务", "每月 15,000 PU", "体验版每月送 15,000 PU", "部分模型 · 要实名 · 限产品内使用 · 腾讯云主账号", "国内直连（中国大陆）", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-elevenlabs-monthly", "每月都能领", "ElevenLabs 免费档每月 1 万积分", "ElevenLabs", "大模型 API", "每月 10,000 积分", "免费档每月 10,000 积分（官方定价页 Free 档载明 10,000 credits）", "部分模型 · 不可商用 · 公开发布须署名 · 不含视频生成", "海外", null, "未公布（常驻免费档，每月重置）", "已打开 ElevenLabs 官方定价页核对，Free 档 10,000 credits 命中"],
  ["aihot-trae-cn-monthly", "每月都能领", "TRAE 国内版每月 500 积分", "TRAE 国内版（字节跳动）", "开发工具", "每月 500 积分", "国内版每月 500 积分", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-workbuddy-monthly", "每月都能领", "WorkBuddy 体验版每月 500 积分", "WorkBuddy（腾讯）", "开发工具", "每月 500 积分", "体验版每月 500 积分", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（每月发放）", "AIHot 标注 11月11日核实"],
  ["aihot-zed-student-monthly", "每月都能领", "Zed 在读大学生每月 10 美元 AI 额度，持续一年", "Zed", "开发工具", "每月 $10 额度 × 12 个月", "在读大学生每月 10 美元 AI 额度，持续一年（AIHot 折算约 ¥67/月）", "部分模型 · 仅在读学生 · 限产品内使用 · 仅电脑端 · 学校邮箱验证 · GitHub 账号 30 天以上", "海外", null, "未公布（学生权益，持续一年）", "AIHot 标注 11月11日核实"],
  // —— 其他福利（30，含已在架的 ZCode 不在此列，实际 29 条新卡 + 见文件头说明） ——
  ["aihot-huawei-madao-invite", "其他福利", "华为码道受邀注册额外领 1000 积分", "华为云码道", "开发工具", "1000 积分", "受邀注册额外领 1000 积分", "所有模型 · 限产品内使用 · 需好友邀请 · 首次使用码道 · 积分制套餐", "国内直连（中国大陆）", null, "未公布（限时，AIHot 标注还剩约 3 天，2026-11-11 核实）", "赛博鸡蛋有同名条目（华为云码道邀请好友注册，双方各得 1000 积分）交叉印证"],
  ["aihot-autoclaw-double11", "其他福利", "智谱 AutoClaw 国内版双十一登录领 5000 万 Tokens", "智谱 AutoClaw", "AI 应用试用", "5000 万 Token", "双十一期间登录国内版领 5000 万 Tokens", "所有模型 · 要实名 · 限产品内使用 · 仅电脑端 · 国内版账号 · 每账号一次", "国内直连（中国大陆）", null, "未公布（限时，AIHot 标注还剩约 3 天，2026-11-11 核实）", "AIHot 标注 11月11日核实"],
  ["aihot-ling-flash-free", "其他福利", "蚂蚁百灵 Ling-3.2-flash 限时免费调用（已结束，现收费）", "蚂蚁百灵", "大模型 API", "限时免费已结束", "限时免费已结束（免费期约 2026-11-05 至 11-19）；现按 ¥2.00/1M 输入、¥6.00/1M 输出收费", "部分模型 · 需绑定支付宝 · 免费期已结束，现收费", "国内直连（中国大陆）", "2026-11-19", "免费期已结束（约 2026-11-05 至 11-19）；现价 ¥2.00/1M 输入、¥6.00/1M 输出", "AIHot 标注 11月11日核实；2026-12-06 官方复核：限时免费已结束、现按官方现价收费，已归档"],
  ["aihot-minimax-h3-image", "其他福利", "MiniMax Code 限时免费生成 10 张 H3 Image 图片", "MiniMax", "开发工具", "免费生成 10 张图", "限时免费生成 10 张 H3 Image 图片", "部分模型 · 限产品内使用 · 用完后消耗额度", "国内直连（中国大陆）", null, "未公布（限时，AIHot 标注还剩约 5 天，2026-11-11 核实）", "AIHot 标注 11月11日核实"],
  ["aihot-stepaudio3-free", "其他福利", "StepAudio 3 四款预览模型限时免费调用", "阶跃星辰 StepAudio", "大模型 API", "限时免费调用", "StepAudio 3 四款预览模型限时免费调用", "部分模型 · 要实名 · TTS、ASR 收费 · 音色服务另收费", "国内直连（中国大陆）", null, "未公布（限时，AIHot 标注还剩约 5 天，2026-11-11 核实）", "AIHot 标注 11月11日核实"],
  ["aihot-workbuddy-hy4-free", "其他福利", "WorkBuddy／CodeBuddy Hy4 限时免费额度", "WorkBuddy／CodeBuddy（腾讯）", "开发工具", "限时免费额度", "Hy4 模型限时免费额度", "部分模型 · 限产品内使用 · 仅电脑端 · 免费额度有限 · 超额留意积分", "国内直连（中国大陆）", null, "未公布（限时，AIHot 标注还剩约 3 天，2026-11-11 核实）", "AIHot 标注 11月11日核实"],
  ["aihot-scnet-100m", "其他福利", "超算互联网新用户领 1 亿 Token", "超算互联网（国家超算互联网）", "免费算力", "1 亿 Token", "新用户领 1 亿 Token（AIHot 折算约 ¥60）", "部分模型 · 要实名 · 客户端领取 · 每日限量 · 用完扣现金余额", "国内直连（中国大陆）", "2026-12-31", "2026-12-31 截止（AIHot 标注）", "AIHot 标注 11月11日核实；注意额度用完会扣现金余额"],
  ["aihot-drex-newuser", "其他福利", "Drex 新人 5 美元模型调用额度", "Drex（Nace AI）", "大模型 API", "$5 新人额度", "新人 5 美元模型调用额度（AIHot 折算约 ¥33）", "所有模型 · 新人专享 · 真人账号认证 · 可免绑卡 · 免费发放有限额", "海外", null, "未公布（新人一次性）", "AIHot 标注 11月11日核实"],
  ["aihot-zed-trial", "其他福利", "Zed 14 天试用领 5 美元模型额度", "Zed", "开发工具", "14 天试用 · $5 额度", "14 天试用领 5 美元模型额度（AIHot 折算约 ¥33）", "部分模型 · 限产品内使用 · 仅电脑端", "海外", null, "未公布（14 天试用，自领取起算）", "AIHot 标注 11月11日核实"],
  ["aihot-qianfan-coupon", "其他福利", "百度千帆新用户送 20 元代金券", "百度千帆", "大模型 API", "¥20 代金券", "新用户送 20 元代金券", "所有模型 · 要实名", "国内直连（中国大陆）", "2026-11-30", "2026-11-30 截止（AIHot 标注）", "AIHot 标注 11月11日核实"],
  ["aihot-ling-newuser-20", "其他福利", "蚂蚁百灵新用户或升级账户送 20 元", "蚂蚁百灵", "大模型 API", "¥20", "新用户或升级账户送 20 元", "AIHot 注：新人券官方没单独写范围，以控制台为准", "国内直连（中国大陆）", null, "未公布（新人/升级账户）", "AIHot 标注 11月11日核实"],
  ["aihot-siliconflow-16", "其他福利", "硅基流动实名认证送 16 元代金券", "硅基流动 SiliconFlow", "大模型 API", "¥16 代金券", "完成实名认证送 16 元代金券", "所有模型 · 要实名", "国内直连（中国大陆）", "2026-12-31", "2026-12-31 截止（AIHot 标注）", "AIHot 标注 11月11日核实"],
  ["aihot-bailian-newuser", "其他福利", "阿里云百炼新人各模型通常送 100 万 Token", "阿里云百炼", "大模型 API", "每模型 100 万 Token", "首次开通百炼的新用户，平台主流模型每款通常送 100 万 Token 免费额度（AIHot 折算约 ¥7.1 起）", "部分模型 · 要实名 · 只限北京地域 · 需通用 API Key · 用完自动转付费", "国内直连（中国大陆）", null, "未公布（新人额度，有效期以百炼控制台为准）", "AIHot 标注 11月12日核实；注意用完自动转付费"],
  ["aihot-scnet-10m", "其他福利", "超算互联网新用户领 1000 万 Token", "超算互联网（国家超算互联网）", "免费算力", "1000 万 Token", "新用户领 1000 万 Token（AIHot 折算约 ¥6）", "部分模型 · 要实名 · 限量先到先得 · 用完扣现金余额 · 型号可能调整", "国内直连（中国大陆）", "2026-12-31", "2026-12-31 截止（AIHot 标注）", "AIHot 标注 11月11日核实；注意额度用完会扣现金余额"],
  ["aihot-deepseek-harness-6", "其他福利", "DeepSeek Harness 登录送 6 元", "DeepSeek Harness", "大模型 API", "¥6", "登录送 6 元", "所有模型 · 仅电脑端 · +86 手机号 · 限量", "国内直连（中国大陆）", null, "未公布（限量）", "AIHot 标注 11月8日核实"],
  ["aihot-tokenhub-newuser", "其他福利", "TokenHub 新人语言与多模态模型送 100 万 Token", "TokenHub", "大模型 API", "100 万 Token", "新人语言与多模态模型送 100 万 Token（AIHot 折算约 ¥2.4）", "部分模型 · 要实名 · 额度以控制台为准", "国内直连（中国大陆）", "2026-12-31", "2026-12-31 截止（AIHot 标注）", "AIHot 标注 11月11日核实"],
  ["aihot-doubao-newuser-30d", "其他福利", "豆包电脑版新用户领 30 天免费体验", "豆包（字节跳动）", "AI 应用试用", "30 天免费体验", "新用户领 30 天免费体验套餐", "部分模型 · 限产品内使用 · 仅电脑端 · 不含 Pro · 不含视频生成", "国内直连（中国大陆）", null, "未公布（新用户 30 天体验）", "AIHot 标注 11月8日核实"],
  ["aihot-volcano-newuser", "其他福利", "火山方舟新用户 4 款豆包模型各送 50 万 Token", "火山方舟（火山引擎）", "大模型 API", "每模型 50 万 Token", "新用户 4 款豆包模型各送 50 万 Token（每个模型各一份）", "部分模型 · 仅在线推理 · 不含插件和存储", "国内直连（中国大陆）", null, "未公布（新用户额度）", "AIHot 标注 11月12日核实"],
  ["aihot-meoo-newuser", "其他福利", "秒悟新用户首月 5000 积分", "秒悟 Meoo", "AI 应用试用", "首月 5000 积分", "新用户首月 5000 积分", "所有模型 · 限产品内使用", "国内直连（中国大陆）", null, "未公布（新用户首月）", "AIHot 标注 11月11日核实"],
  ["aihot-wx-miniprogram-cloud", "其他福利", "微信小程序送 10 亿 Token 与 10 万张生图", "腾讯云开发（微信小程序）", "云服务", "10 亿 Token + 10 万张生图", "送 10 亿 Token 与 10 万张生图（文生图、图生图）", "部分模型 · 要实名 · 限产品内使用 · 需微信小程序账号 · 仅限云开发内使用 · Token 用完扣套餐", "国内直连（中国大陆）", "2026-12-31", "2026-12-31 截止（AIHot 标注）", "AIHot 标注 11月11日核实"],
  ["aihot-astudio-newuser", "其他福利", "AStudio 新用户下载登录领 1000 积分", "AStudio", "AI 应用试用", "1000 积分", "新用户下载登录领 1000 积分", "所有模型 · 限产品内使用 · 仅电脑端 · Mac 需苹果芯片", "地区以官方为准", null, "未公布（新用户一次性）", "AIHot 标注 11月11日核实"],
  ["aihot-qoder-newuser", "其他福利", "Qoder 新人 300 Credits 加两周 Pro", "Qoder（阿里）", "开发工具", "300 Credits + 两周 Pro", "新人 300 Credits 加两周 Pro", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（新人一次性）", "AIHot 标注 11月11日核实"],
  ["aihot-trae-cn-newuser", "其他福利", "TRAE 国内版新用户注册送 2000 积分", "TRAE 国内版（字节跳动）", "开发工具", "2000 积分", "新用户注册送 2000 积分", "所有模型 · 限产品内使用 · 仅电脑端", "国内直连（中国大陆）", null, "未公布（新用户一次性）", "AIHot 标注 11月11日核实"],
  ["aihot-workbuddy-buddyone", "其他福利", "WorkBuddy 关联 Buddy One 送 100 积分", "WorkBuddy（腾讯）", "开发工具", "100 积分", "关联 Buddy One 送 100 积分", "所有模型 · 限产品内使用 · 仅电脑端 · 暂不支持解绑", "国内直连（中国大陆）", null, "未公布（关联赠送）", "AIHot 标注 11月11日核实"],
  ["aihot-bailian-student", "其他福利", "阿里云在读学生领 300 元模型抵扣金", "阿里云百炼", "大模型 API", "¥300 抵扣金", "在读学生领 300 元模型抵扣金", "部分模型 · 仅在读学生 · 要实名 · 超额按量收费 · 每日限量 · 优惠账单不可抵扣", "国内直连（中国大陆）", "2027-03-31", "2027-03-31 截止（AIHot 标注）", "AIHot 标注 11月11日核实"],
  ["aihot-opencode-free", "其他福利", "OpenCode 限时免费模型（DeepSeek V4.1 Flash Free 等）", "OpenCode", "开发工具", "限时免费模型", "限时免费模型为 DeepSeek V4.1 Flash Free 等（以官方模型页为准）；MiniMax 为付费模型（M3 $0.30、M2.7 $1.20、M2.5 $0.06，非免费）；LongCat-2.0 已于 2026-11-22 下线", "部分模型 · 限产品内使用 · 部分数据用于训练 · Beam 限海外", "地区以官方为准", null, "未公布（限时免费）", "AIHot 标注 11月11日核实；2026-12-06 官方复核重写：删除「限时免费用 MiniMax、LongCat」旧说法（MiniMax 已收费、LongCat-2.0 已下线）"],
  ["aihot-minicpm-ocr-free", "其他福利", "面壁 MiniCPM-OCR 免费 API", "面壁智能 MiniCPM", "大模型 API", "免费 API", "MiniCPM-OCR 免费 API", "部分模型 · 手机号验证", "国内直连（中国大陆）", null, "未公布（常驻免费）", "AIHot 标注 11月11日核实"],
  ["aihot-siliconflow-free-models", "其他福利", "硅基流动 OCR、语音、向量与生图模型免费调用", "硅基流动 SiliconFlow", "大模型 API", "指定模型免费调用", "OCR、语音、向量与生图等指定模型免费调用（按模型限速）", "部分模型 · 要实名 · 按模型限速 · 文生图", "国内直连（中国大陆）", null, "未公布（常驻免费）", "AIHot 标注 11月11日核实"],
  ["aihot-somark-oxr-free", "其他福利", "SoMark OXR 免费解析文档 API", "SoMark", "大模型 API", "免费文档解析 API", "OXR 免费解析文档 API（次数以官方为准）", "部分模型 · 无需注册 · 请求排队 · 不建议生产使用", "地区以官方为准", null, "未公布（常驻免费）", "AIHot 标注 11月11日核实"],
];

// 已打开厂商官方页并命中额度原文的条目（首批 2 条 + 2026-11-12 第二批逐条核实 23 条）。
// 其余条目一律未核实；查过官方页但对不上/官方未载明的见 AIHOT_OFFICIAL_NOT_FOUND。
// URL 均逐字取自两批核实报告实际打开的官方页（见 DATA-PLAN.md）。
export const AIHOT_OFFICIAL_VERIFIED: Record<string, { officialUrl: string; note: string }> = {
  "aihot-cloudflare-workers-ai-daily": {
    officialUrl: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    note: "Cloudflare 官方定价文档原文载明每天 10,000 Neurons 免费",
  },
  "aihot-elevenlabs-monthly": {
    officialUrl: "https://elevenlabs.io/pricing",
    note: "ElevenLabs 官方定价页 Free 档载明每月 10,000 credits",
  },
  // —— 第二批（2026-11-12）：国际/文档型官方页 ——
  "aihot-modelscope-daily": {
    officialUrl: "https://modelscope.cn/docs/magicube/intro",
    note: "魔搭官方文档：每日登录奖励 200 魔粒/天（当日有效）；绑定阿里云账号是另一项奖励 50 魔粒/天，与 AIHot 卡面把两者混在一起的写法不同；官方文档未见「要实名」原文",
  },
  "aihot-livekit-monthly": {
    officialUrl: "https://livekit.io/pricing",
    note: "LiveKit 官方定价页（及其官方 markdown 版）：Build 档 $0/月、无需绑卡，含 LiveKit Inference credits $2.50（约 50 分钟）",
  },
  "aihot-rime-monthly": {
    officialUrl: "https://www.rime.ai/pricing",
    note: "Rime 官方定价页：免费档 $0/月、无需绑卡，每月 $50 用量、按月续发；FAQ 同义复述",
  },
  "aihot-zed-student-monthly": {
    officialUrl: "https://zed.dev/education",
    note: "Zed 官方教育页与文档：学生计划含 $10/月 token credits、免费一年，对象为 verified university students；官方未用「学校邮箱验证」原话",
  },
  "aihot-zed-trial": {
    officialUrl: "https://zed.dev/pricing",
    note: "Zed 官方定价页：14 天 Pro 免费试用含 $5 用量、无需绑卡，用完 $5 或满 14 天先到者结束",
  },
  "aihot-opencode-free": {
    officialUrl: "https://opencode.ai/docs/console/models/",
    note: "2026-12-06 官方复核（OpenCode 官方模型页）：限时免费模型为 DeepSeek V4.1 Flash Free 等；MiniMax 是付费模型（M3 $0.30、M2.7 $1.20、M2.5 $0.06），不是免费；LongCat-2.0 已于 2026-11-22 下线。旧卡面「限时免费用 MiniMax、LongCat」说法已删除；官方未给免费结束日期",
  },
  "aihot-siliconflow-free-models": {
    officialUrl: "https://www.siliconflow.cn/pricing",
    note: "硅基流动官方定价页标「免费」：PaddleOCR-VL-1.5（OCR）、bge 系列（向量/重排）、Kwai-Kolors（生图）、XingChenASR/SenseVoiceSmall（语音）；注意并非全部语音模型免费（如 Qwen3-ASR、CosyVoice2 收费）",
  },
  "aihot-siliconflow-16": {
    officialUrl: "https://www.siliconflow.cn/news/yj02gsluu233nit05mtf8m9m",
    note: "部分核实：硅基流动官方新闻（2026-11-04）确认新用户可获 16 元赠金；但官方页未写「实名认证券」口径、也未写 2026-12-31 截止日——本卡到期日仍只是 AIHot 标注，未获官方确认",
  },
  "aihot-bailian-newuser": {
    officialUrl: "https://help.aliyun.com/en/model-studio/new-free-quota",
    note: "阿里云百炼官方文档：仅北京地域模型有免费额度、每模型独立（通常 100 万 Token）、有效期 90 天、用完自动转按量付费（可开启「仅免费额度」防扣费）；注意官方 2026-10-29 已移除 209 个模型的新用户免费额度（含 qwen-max/plus、deepseek-v3.2 等），已发放的仍可用，新发布模型仍有额度",
  },
  "aihot-tencent-adp-monthly": {
    officialUrl: "https://main.qcloudimg.com/raw/document/product/pdf/1759_104196_cn.pdf",
    note: "腾讯云 ADP 官方购买指南（2026-10-30 版）：已实名主账号首次开通可领体验版，长期有效、每月赠送 15,000 PU；开通前需完成腾讯云实名认证",
  },
  "aihot-edgeone-makers-monthly": {
    officialUrl: "https://cloud.tencent.com/document/product/1552/132789",
    note: "腾讯云官方配额文档：EdgeOne Makers 免费版内置模型免费额度 50 万 token/月；文档注明商用后配额可能调整",
  },
  "aihot-somark-oxr-free": {
    officialUrl: "https://www.somark.ai/blogs/somark-api-update-free-monthly-pages-and-configurable-parsing-output",
    note: "SoMark 官方博客原文：No signup or API key needed，请求排队、稳定性不保证、不建议生产使用，免费持续到服务器扛不住为止（无固定截止日）",
  },
  // —— 第二批（2026-11-12）：紧迫到期项与国内官方页 ——
  "aihot-autoclaw-double11": {
    officialUrl: "https://autoclaw.zhipuai.cn/blog/news/M11W2/",
    note: "智谱 AutoClaw 官方活动页原文：11 月 9–15 日登录即得 50M Tokens、每账号限领一次、积分有效期至 11 月 15 日 23:59；官方页未提实名与仅电脑端，与 AIHot 卡面标签不一致，以官方页为准。2026-12-06 复核：活动已结束、无延期，本卡已归档为已结束",
  },
  "aihot-huawei-madao-invite": {
    officialUrl: "https://activity.huaweicloud.com/codearts_invite.html",
    note: "华为云官方活动页：邀请人得 1000 积分，被邀请人当天领 5000（注册 4000 + 受邀 1000）；活动至 2026-11-15 23:59，积分有效期 1 个月，单人累计上限 50,000。2026-12-06 复核：活动已结束、无延期，本卡已归档为已结束",
  },
  "aihot-workbuddy-hy4-free": {
    officialUrl: "https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/",
    note: "腾讯官方新闻稿确认 11 月 4–15 日 WorkBuddy 与 CodeBuddy 免费；但官方未公布免费额度数字，本卡不写具体额度，以产品内显示为准。2026-12-06 复核：免费期（11 月 4–15 日）已结束，本卡已归档为已结束；TokenHub 五折至 12 月 31 日是付费折扣、不是免费，勿混淆",
  },
  "aihot-stepaudio3-free": {
    officialUrl: "https://platform.stepfun.ai/docs/en/guides/pricing/details",
    note: "部分核实：阶跃官方定价页通知——免费实际到 2026-11-23 12:00 结束（2026-12-06 复核更正，原记录的 2026-11-17 不准），本卡已归档为已结束；个人账号需先完成实名；TTS/ASR 为收费项。「四款」之数官方定价页未逐一点名，此点为部分核实",
  },
  "aihot-ling-flash-free": {
    officialUrl: "https://developer.ant-ling.com/en/docs/models/price/",
    note: "蚂蚁百灵官方文档原文：Ling-3.2-flash 上线后前两周免费；首次调用前需绑定支付宝（仅个人支付宝）。2026-12-06 复核：限时免费已结束（免费期约 2026-11-05 至 11-19），现按 ¥2.00/1M 输入、¥6.00/1M 输出收费，本卡已归档为已结束、不再免费",
  },
  "aihot-ling-monthly-coupon": {
    officialUrl: "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",
    note: "蚂蚁百灵官方计费升级文档：每月 1 日向新计费平台账户发放 1 张 10 元 Token 抵扣券，仅当月有效",
  },
  "aihot-ling-newuser-20": {
    officialUrl: "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",
    note: "蚂蚁百灵官方计费升级文档 FAQ：新用户注册后立即获得 20 元 Token 消费券；历史账户完成升级同样得 20 元，自到账起 60 天内有效",
  },
  "aihot-ernie-flash-openrouter": {
    officialUrl: "https://openrouter.ai/baidu/ernie-5.5-flash-preview:free",
    note: "OpenRouter 官方模型页：ERNIE-5.5-Flash-Preview (free) 价格为零、免费端点有限流；官方 limits 文档确认 :free 变体按账户共享限额（未购额度档为每天 50 次、每分钟 20 次，与白嫖计 OpenRouter 条目一致），50 次为全 :free 模型共享、非单模型独享",
  },
  "aihot-scnet-10m": {
    officialUrl: "https://www.scnet.cn/home/subject/maas/index.html",
    note: "超算互联网官方活动页：1000 万 Token 量包（GLM-5.3-Flash）仅新用户、活动至 2026-12-31 23:59；量包到账后有效期 30 天（不是到 12-31），用完自动扣现金余额",
  },
  "aihot-tokenhub-newuser": {
    officialUrl: "https://cloud.tencent.com/document/product/1823/130053",
    note: "腾讯云 TokenHub 官方文档：语言模型与多模态理解模型每模型各 100 万 Token 免费体验包、每主账号每模型限领一次、有效期 1 年；活动截至 2026-12-31（是活动窗口，不是额度到期日）；该页未写实名要求",
  },
  "aihot-trae-cn-monthly": {
    officialUrl: "https://forum.trae.cn/t/topic/326467/2",
    note: "TRAE 官方社区引用官方文档《套餐与计费》：每月登录赠送 500 积分（当月有效）；同表另载免费用户每日签到 100 积分。直连文档页本轮未能打开，此条以官方社区引文核实",
  },
  // —— 第三批（2026-11-12）：App/产品内积分型官方页 ——
  "aihot-officeace-daily": {
    officialUrl: "https://activity.huaweicloud.com/officeace.html",
    note: "华为云果办官方活动页（2026-12-06 复核更正）：免费版（个人体验版 ¥0）每日登录赠送 50 积分、当日有效；100 积分是畅享版/优享版的口径，不是免费版——旧卡面「每日登录送 100 积分」已按免费版更正为 50",
  },
  "aihot-meoo-daily": {
    officialUrl: "https://www.aliyun.com/benefit/scene/meoo",
    note: "阿里云官方秒悟权益页原文：每日登录再送 2,000 积分（厂商为阿里云）",
  },
  "aihot-meoo-newuser": {
    officialUrl: "https://www.aliyun.com/benefit/scene/meoo",
    note: "阿里云官方秒悟权益页原文：个人版新用户注册送 5000 积分——是注册赠送，不是 AIHot 卡面所写的「首月 5000」分期口径",
  },
  "aihot-sensetime-raccoon-daily": {
    officialUrl: "https://xiaohuanxiong.com/pricing",
    note: "商汤小浣熊官方定价页：免费版 300 积分/日，每日 0 点重置、不累计、仅限标准模型（是每日发放，不是签到机制）",
  },
  "aihot-ace-music-daily": {
    officialUrl: "https://acemusic.ai/",
    note: "ACE Music 官方站（acemusic.ai）定价（2026-12-06 复核更正）：免费档现为每天 4 首歌（每次生成 2 首、耗 4 积分），官方已无「20 积分」表述——旧卡面「每天 20 积分，最多生成 10 首歌」已更正",
  },
  "aihot-astudio-daily": {
    officialUrl: "https://agent.xfyun.cn/studio-price/",
    note: "科大讯飞 AStudio 官方定价页：体验版每日登录赠送 100 积分，标注为限时福利（厂商为科大讯飞，官方门户 agent.xfyun.cn）",
  },
  "aihot-astudio-newuser": {
    officialUrl: "https://agent.xfyun.cn/overview/",
    note: "科大讯飞 AStudio 官方总览页：新用户赠送 1,000 积分（在下载客户端入口旁标注）；官方定价页体验版亦载「限时赠送 1,000 积分」",
  },
  "aihot-minimax-code-daily": {
    officialUrl: "https://code.minimax.io/tools/ai-website-builder",
    note: "部分核实：MiniMax Code 官方 FAQ 只说新用户每天获 400 积分、未提「签到」（2026-12-06 复核）——本卡已按官方口径改为「新用户每天自动获 400 积分」；发放细节官方未逐一载明，数额以产品内为准",
  },
  "aihot-qoder-daily": {
    officialUrl: "https://docs.qoder.com/events/100credits",
    note: "Qoder 官方活动文档：个人用户每天 10 点起可在桌面端领 100 Credits，Teams/企业版除外，每份有效期 30 天。2026-12-06 复核加注：自 2026-11-19 10:00 起，仅 Pro 试用或付费个人版用户可领每日 100 Credits，免费用户不可领",
  },
  "aihot-qoder-newuser": {
    officialUrl: "https://docs.qoder.com/account/pricing",
    note: "Qoder 官方定价文档：新用户首次登录得 14 天 Pro 试用，含 300 Credits（需最新版客户端、虚拟机不可用、每人限一账号）",
  },
  "aihot-workbuddy-monthly": {
    officialUrl: "https://www.workbuddy.cn/pricing/",
    note: "WorkBuddy 官方定价页：体验版每月 500 积分、限时免费，有效期 1 个月",
  },
  "aihot-drex-monthly": {
    officialUrl: "https://console.nace.ai/docs/drex/reference/pricing",
    note: "Drex（Nace AI）官方定价文档：每月 allowance $5，首笔在注册满一个月后到账、按月同日发放、未用不结转；资格需真人校验（Google 登录 / GitHub 满 30 天 / 已验证的卡）；官方未写「免费发放有限额」，限制为每邮箱一次、每网络 24 小时同域最多 3 账号",
  },
  "aihot-drex-newuser": {
    officialUrl: "https://console.nace.ai/docs/drex/reference/pricing",
    note: "Drex（Nace AI）官方定价文档：Signup balance $5.00，注册金自注册起 3 个月过期（2026-12-06 复核补记），资格校验同月度额度",
  },
  // —— 2026-12-10：豆包两条改判「部分核实」（官方入口为豆包官方活动规则文档） ——
  "aihot-doubao-daily-checkin": {
    officialUrl:
      "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html",
    note: "部分核实：豆包官方活动规则文档原文确认——活动在豆包电脑版与豆包工作电脑版（PC 双端）开展，双端签到、任务进度打通、奖励不重复发放；每日签到每天可领 1 次、次日刷新；活动赠送额度自发放起 30 天有效、优先消耗。但「每天 200 额度、周一翻倍、累计 500/2000/5000 另送 200/500/1300、30 天合计 8800」等具体数字规则文档未印，系 IT之家 2026-10-30 官方活动报道与 GitHub awesome-free-token 清单（引官方规则与官方公众号）多方一致的口径，未获官方规则文档原文确认，故只标部分核实；活动开始与结束时间以活动页面展示为准，到期未公布。历史：2026-11-12 已查豆包官网 doubao.com，无公开页面载明每日签到 200 额度，活动只在电脑版客户端内",
  },
  "aihot-doubao-newuser-30d": {
    officialUrl:
      "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html",
    note: "部分核实：IT之家 2026-10-30 官方活动报道与 GitHub awesome-free-token 清单（引官方规则与官方公众号）载明——首次登录豆包电脑版或豆包工作电脑版的新用户可领 30 天免费体验套餐，覆盖除生视频、Pro 模型以外的能力，领取后 30 天有效；但豆包官方活动规则文档本身未提及该 30 天体验，未获官方文档原文确认，故只标部分核实；到期未公布。历史：2026-11-12 已查豆包官网 doubao.com，无公开页面载明新用户 30 天免费体验，活动只在电脑版客户端内",
  },
};

// 「部分核实」清单：官方页只证实了核心额度、但个别细节未获官方逐一确认的条目。
// 前三条曾标「已核实」，但严格说属部分核实——官方依据的缺口已写在各自的核实
// 说明（note）里，卡片状态与风险提示须如实标「部分核实」，不得冒充全核实：
// - 硅基流动 ¥16：官方新闻确认赠金金额，但未写实名券口径与 2026-12-31 截止日
// - StepAudio 3：官方定价页未逐一点名「四款」预览模型
// - MiniMax Code 每日：官方 FAQ 只说新用户每天获 400 积分、未提「签到」，
//   发放细节未逐一载明（2026-12-06 已按官方口径改为「每天自动获 400」）
// 后两条（豆包）2026-12-10 由「未核实」改判部分核实：
// - 豆包每日签到：官方活动规则文档只证实活动框架（PC 双端、每日签到 1 次、
//   赠送额度 30 天有效、优先消耗），200/天等具体数字只见 IT之家官方活动报道
//   与 GitHub 清单多方一致口径，未印在规则文档原文里
// - 豆包新用户 30 天体验：依据同为 IT之家报道与 GitHub 清单，官方规则文档
//   本身未提及该体验
export const AIHOT_PARTIAL_VERIFIED: ReadonlySet<string> = new Set([
  "aihot-siliconflow-16",
  "aihot-stepaudio3-free",
  "aihot-minimax-code-daily",
  "aihot-doubao-daily-checkin",
  "aihot-doubao-newuser-30d",
]);

// 第二批核实带来的字段纠正（官方口径优先于 AIHot 卡面）：到期日/到期文案/条件/额度
export const AIHOT_VERIFY_FIXES: Record<
  string,
  { expiresAt?: string | null; expiryLabel?: string; conditions?: string; vendor?: string }
> = {
  "aihot-autoclaw-double11": {
    expiresAt: "2026-11-15",
    expiryLabel: "2026-11-15 23:59 截止（官方活动页）",
    conditions:
      "活动期间登录 AutoClaw 即得，每个账号限领一次，积分有效期至 11 月 15 日 23:59（官方活动页未提实名与仅电脑端，AIHot 卡面标签与官方页不一致，以官方页为准）",
  },
  "aihot-huawei-madao-invite": {
    expiresAt: "2026-11-15",
    expiryLabel: "2026-11-15 23:59 截止（官方活动页；积分有效期 1 个月）",
  },
  "aihot-workbuddy-hy4-free": {
    expiresAt: "2026-11-15",
    expiryLabel: "2026-11-15 截止（腾讯官方稿：11 月 4–15 日免费，官方未公布额度数字）",
  },
  "aihot-stepaudio3-free": {
    expiresAt: "2026-11-23",
    expiryLabel: "2026-11-23 12:00 结束（官方定价页通知，2026-12-06 复核更正）",
  },
  "aihot-ling-flash-free": {
    expiresAt: "2026-11-19",
    expiryLabel: "免费期已结束（约 2026-11-05 至 11-19）；现价 ¥2.00/1M 输入、¥6.00/1M 输出",
    conditions:
      "部分模型 · 需绑定支付宝 · 免费期已结束，现按 ¥2.00/1M 输入、¥6.00/1M 输出收费（官方现价）",
  },
  "aihot-ling-newuser-20": {
    expiryLabel: "未公布（新人/升级账户；20 元券自到账起 60 天内有效，官方原文）",
  },
  "aihot-bailian-newuser": {
    expiryLabel: "未公布（新人额度；各模型免费额度有效期 90 天，官方原文）",
  },
  "aihot-tokenhub-newuser": {
    expiryLabel: "活动截至 2026-12-31；体验包自领取起有效期 1 年（官方文档）",
    conditions:
      "部分模型 · 每主账号每模型限领一次 · 额度以控制台为准（腾讯云官方文档该页未写实名要求，AIHot 卡面「要实名」未获该页确认）",
  },
  "aihot-scnet-10m": {
    expiryLabel: "活动至 2026-12-31 23:59；量包到账后有效期 30 天（官方活动页）",
  },
  "aihot-modelscope-daily": {
    conditions:
      "每日登录奖励 200 魔粒/天（当日有效）；绑定阿里云账号另得 50 魔粒/天（官方文档分列两项）；AIHot 卡面另标要实名、需验证邮箱，官方文档未见实名原文",
  },
  "aihot-siliconflow-16": {
    expiresAt: null,
    expiryLabel: "未公布（官方新闻未载明截止日；2026-12-31 仅为 AIHot 标注，未获官方确认）",
    conditions:
      "新用户赠金（硅基流动官方新闻口径）；AIHot 卡面称完成实名认证送，官方页未写实名认证券口径，以官方页与产品内为准",
  },
  "aihot-meoo-daily": { vendor: "秒悟 Meoo（阿里云）" },
  "aihot-meoo-newuser": {
    vendor: "秒悟 Meoo（阿里云）",
    expiryLabel: "未公布（新用户注册赠送，非首月分期）",
  },
  "aihot-astudio-daily": { vendor: "AStudio（科大讯飞）" },
  "aihot-astudio-newuser": { vendor: "AStudio（科大讯飞）" },
  "aihot-qoder-daily": {
    conditions:
      "每天 10 点起领取 100 Credits，仅个人用户（Teams/企业版除外），需桌面端领取，每份有效期 30 天（Qoder 官方活动文档）；自 2026-11-19 10:00 起仅 Pro 试用或付费个人版用户可领，免费用户不可领（2026-12-06 官方复核加注）",
  },
  "aihot-drex-monthly": {
    conditions:
      "每月 $5，首笔于注册满一个月后到账；资格需真人校验：Google 登录 / GitHub 账号满 30 天 / 已验证的卡（官方文档口径）；官方未写「免费发放有限额」",
  },
  "aihot-drex-newuser": {
    expiryLabel: "未公布（新人一次性；注册金自注册起 3 个月过期，官方原文）",
  },
};

// 本轮已打开/尝试打开厂商官方页、但结论是「对不上或官方未载明」的条目：
// 保持未核实，仅把核查结论如实追加进风险提示，不改核实状态。
export const AIHOT_OFFICIAL_NOT_FOUND: Record<string, string> = {
  "aihot-qianfan-coupon":
    "2026-11-12 已查百度千帆官方文档《新用户免费额度》（2026-11-11 更新）：官方写的是 17 个服务各 100 万 Token、有效期 3 个月，未见 20 元代金券与 11-30 截止；聚合站所指的控制台总览页需登录，未能核对，代金券口径保持未核实。",
  "aihot-volcano-newuser":
    "2026-11-12 已尝试打开火山方舟官方《免费推理额度》文档但未能读出正文；且任何来源都未找到「4 款豆包模型」的官方说法（官方口径更接近每模型单独计 50 万的示例），本卡「4 款」说法保持未核实。",
  "aihot-bailian-student":
    "2026-11-12 已查阿里云官方学生页（云工开物首页）：未见「百炼 300 元抵扣金、2027-03-31 截止」的官方原文，该口径只见于非官方站点，保持未核实。",
  "aihot-minicpm-ocr-free":
    "2026-11-12 已查面壁智能官网 modelbest.cn 首页：未见 MiniCPM-OCR 免费 API 与手机号验证的说法（免费 API 只见于 Hugging Face/PyPI 的模型卡），保持未核实。",
  "aihot-minimax-h3-image":
    "2026-11-12 已查 MiniMax 官方 H3 Image 博客与 MiniMax Code 工具页：官方只写发布周 4K 以上生图 5 折，未见「免费 10 张」与 11-17 日期；如存在应在产品内（需登录），保持未核实。",
  "aihot-scnet-100m":
    "2026-11-12 已查超算互联网官网：未找到 1 亿 Token 的公开官方页（仅见官方公众号引文与媒体报道）；且报道口径为客户端活动至 2026-11-30，与本卡 AIHot 标注的 12-31（那是 1000 万 MaaS 活动的日期）冲突，1 亿条保持未核实、到期日存疑。",
  // 豆包两条已于 2026-12-10 改判「部分核实」（见 AIHOT_OFFICIAL_VERIFIED 与
  // AIHOT_PARTIAL_VERIFIED），2026-11-12 的旧注作为历史保留在各自核实说明里。
  "aihot-trae-daily":
    "2026-11-12 已查 TRAE 国际版官方页：国际版用 Dollar Usage 计费，未见每日签到 100 积分；每天签到 100 积分是 TRAE 国内版的口径，本卡疑似版本混淆，保持未核实。",
  "aihot-trae-cn-newuser":
    "2026-11-12 核查：已打开的官方页未见「注册送 2000 积分」；有聚合站引用 TRAE 国内版官方入口页称注册送 2500 积分，与本卡数字冲突，保持未核实。",
  "aihot-wx-miniprogram-cloud":
    "2026-11-12 核查：腾讯云开发官方文档索引显示成长计划二期（至 2026-12-31）为 10 亿 Token（即 1 billion）+ 10 万张生图、资源包有效期 6 个月，与本卡数字一致；但官方文档页本轮直连打开失败、仅有索引文本，未标已核实，待直连复核。注意：额度用完扣套餐。",
  "aihot-tencent-ima-daily":
    "2026-11-12 已查腾讯 ima 官网 ima.qq.com：首页无任何算力数额与签到规则；非官方来源甚至称每日登录送 100 算力（与本卡 50 不符），另有说法称 ima 并无每日签到。本卡 50 算力未获官方确认，保持未核实。",
  "aihot-workbuddy-daily":
    "2026-11-12 已查 WorkBuddy 官网首页与定价页：未见每天领 100 积分的公开官方说明，该活动似只在客户端内（Buddy 加油站），保持未核实。",
  "aihot-workbuddy-buddyone":
    "2026-11-12 已查 WorkBuddy 官方 Buddy One 页：只写关联免费、积分共享与 VIP 每月 50,000 积分，未见关联送 100 积分，保持未核实。",
  "aihot-wps-lingxi-daily":
    "2026-11-12 已查 WPS 灵犀官方定价页：只有体验版每月 800 智点等套餐口径，无签到规则；100/第 7 天 200 的说法只见于 WPS 官方论坛的用户帖，且两帖互相矛盾（7 天周期第 7 天 200 vs 第 7 天起每天 200），非厂商官方口径，保持未核实。",
  "aihot-intern-dianyan-monthly":
    "2026-11-12 已查书生·端砚官方平台页：页面为 JS 应用、无可读额度文本，上海 AI 实验室官网亦无此口径；「测试期每月免费」只见聚合站转述官方公告，未能在官方页复现，且数额以账户为准，保持未核实。",
  "aihot-deepseek-harness-6":
    "2026-11-12 已通读 DeepSeek 官方 Harness 页（deepseek.com/harness）：全文无 6 元、赠金、登录赠送、手机号或限量字样，该口径只见于聚合站与媒体报道，保持未核实。",
};
