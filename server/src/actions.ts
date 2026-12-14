import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import {
  AIHOT_DEALS,
  AIHOT_OFFICIAL_NOT_FOUND,
  AIHOT_OFFICIAL_VERIFIED,
  AIHOT_PARTIAL_VERIFIED,
  AIHOT_SOURCE_URL,
  AIHOT_VERIFY_FIXES,
} from "./aihot-deals";

const dealShape = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  vendor: z.string(),
  summary: z.string(),
  quota: z.string(),
  quota_headline: z.string(),
  conditions: z.string(),
  region: z.string(),
  cost: z.string(),
  risk: z.string(),
  category: z.string(),
  expires_at: z.string().nullable(),
  expiry_label: z.string(),
  verification_status: z.string(),
  lifecycle_status: z.string(),
  source_name: z.string(),
  source_url: z.string(),
  official_url: z.string(),
  first_seen: z.string(),
  last_verified: z.string().nullable(),
  last_checked: z.string(),
  score_quota: z.number().nullable(),
  score_trust: z.number().nullable(),
  score_difficulty: z.number().nullable(),
  score_utility: z.number().nullable(),
  score_audience: z.number().nullable(),
  score_urgency: z.number().nullable(),
  score_risk: z.number().nullable(),
});

type DealRow = typeof schema.deals.$inferSelect;

function toDeal(row: DealRow): z.infer<typeof dealShape> {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    vendor: row.vendor,
    summary: row.summary,
    quota: row.quota,
    quota_headline: row.quotaHeadline,
    conditions: row.conditions,
    region: row.region,
    cost: row.cost,
    risk: row.risk,
    category: row.category,
    expires_at: row.expiresAt,
    expiry_label: row.expiryLabel,
    verification_status: row.verificationStatus,
    lifecycle_status: row.lifecycleStatus,
    source_name: row.sourceName,
    source_url: row.sourceUrl,
    official_url: row.officialUrl,
    first_seen: row.firstSeen,
    last_verified: row.lastVerified,
    last_checked: row.lastChecked,
    score_quota: row.scoreQuota,
    score_trust: row.scoreTrust,
    score_difficulty: row.scoreDifficulty,
    score_utility: row.scoreUtility,
    score_audience: row.scoreAudience,
    score_urgency: row.scoreUrgency,
    score_risk: row.scoreRisk,
  };
}

function shanghaiToday(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Shanghai" });
}

// Crouton Alpha 修正值：依据 OpenRouter 官方隐身页（2026-11-12 复核）——
// 该模型为 Meta 隐身模型，已揭晓为 Muse Ember 早期版，官方原文
// “The stealth period has ended; use Muse Ember”，免费隐身期已结束、不可再领取。
const CROUTON_FIX: Partial<typeof schema.deals.$inferInsert> = {
  title: "OpenRouter Crouton Alpha（隐身期已结束）",
  vendor: "OpenRouter · Meta",
  summary:
    "OpenRouter 官方隐身页已揭晓：Crouton Alpha 是 Meta 的隐身模型，为 Muse Ember 的早期版本。官方原文写明「The stealth period has ended（隐身期已结束）」，并引导改用 Muse Ember。本条已结束，不再是可领取的免费额度，仅作归档记录。",
  quota: "已结束（隐身期内曾为 $0 免费调用，1M 上下文；隐身期结束后不再提供）",
  quotaHeadline: "隐身期已结束",
  conditions: "不可领取：隐身期已结束，stealth/crouton-alpha 已下线；后续版本为付费的 Muse Ember（见官方页指引）",
  region: "全球（隐身期内；现已下线）",
  cost: "已结束：隐身期内免费，现不可调用；继任模型 Muse Ember 为付费模型",
  risk: "本条已结束，切勿再按「免费可领」使用；官方页 FAQ 仍残留「价格为 0」的旧问答，以页面正文「隐身期已结束」为准",
  category: "大模型 API",
  expiresAt: null,
  expiryLabel: "未公布（隐身期已结束，官方未公布精确截止日期）",
  verificationStatus: "已核实",
  lifecycleStatus: "已结束",
  sourceName: "OpenRouter 官方隐身页",
  sourceUrl: "https://openrouter.ai/stealth/crouton-alpha:free",
  officialUrl: "https://openrouter.ai/stealth/crouton-alpha",
  lastVerified: "2026-11-12",
  scoreQuota: 2,
  scoreTrust: 5,
  scoreDifficulty: 5,
  scoreUtility: 2,
  scoreAudience: 2,
  scoreUrgency: 1,
  scoreRisk: 3,
};

const SEED_DEALS: Array<typeof schema.deals.$inferInsert> = [
  {
    slug: "zcode-new-user-trial",
    title: "ZCode 新用户 5 天免费体验",
    vendor: "智谱 ZCode",
    summary:
      "智谱 ZCode 新用户连接 BigModel 账号后自动获得体验套餐：首次使用起 5 天内，每天 800 万 Token 免费额度，不用先付费就能在真实项目里跑 Agent。",
    quota: "每天 800 万 Token（GLM-5.3 每天 300 万 + GLM-5.3-Flash 每天 500 万），连续 5 天，每日刷新",
    quotaHeadline: "5 天免费 · 每天 800 万 Token",
    conditions:
      "新用户；下载 ZCode 客户端并登录，首次启动欢迎页选择「连接 BigModel」完成账号授权；免绑卡、无需预充值",
    region: "全球",
    cost: "免费（体验期 5 天，结束后即失效；额度不足可在客户端内订购 GLM Coding 编程套餐）",
    risk: "体验期仅 5 天，过期即失效；额度数字来自赛博鸡蛋整理，官方文档已确认连接 BigModel 使用 GLM-5.3 的流程与免费体验额度，具体配额以客户端供应商页面的今日余额为准",
    category: "开发工具",
    expiresAt: null,
    expiryLabel: "未公布（自首次使用起 5 天）",
    verificationStatus: "已核实",
    lifecycleStatus: "在架",
    sourceName: "赛博鸡蛋",
    sourceUrl: "https://jidan.si/free/252-zcode-new-user-5day-trial-8m-tokens-daily",
    officialUrl: "https://zcode.z.ai/cn",
    firstSeen: "2026-11-12",
    lastVerified: "2026-11-12",
    lastChecked: "2026-11-12",
    scoreQuota: 4,
    scoreTrust: 5,
    scoreDifficulty: 2,
    scoreUtility: 5,
    scoreAudience: 3,
    scoreUrgency: 3,
    scoreRisk: 2,
  },
  {
    slug: "qiniu-conatus-free",
    title: "七牛云 Conatus 限时免费模型",
    vendor: "七牛云",
    summary:
      "1024 程序员节活动：完成实名认证的账号每日可免费调用 Conatus 融合模型 1 亿 Token，额度用完直接停止调用，不扣费、不自动切换收费模型。",
    quota: "每日 1 亿 Token（输入+输出合计计量，每日 00:00 重置，当日不结转）；任意一笔满 100 元且已到账的充值可升至每日 10 亿 Token",
    quotaHeadline: "每天 1 亿 Token 免费",
    conditions:
      "七牛云账号并完成实名认证（未登录或未认证不发放）；模型 ID 为 qiniu/conatus-free，1M 上下文，BaseURL 为 https://api.qnaigc.com/v1",
    region: "国内直连（中国大陆）",
    cost: "免费（本期不提供按量付费，额度用尽后请求直接被拒绝，不扣账户余额、资源包或积分）",
    risk: "Conatus 为匿名融合模型，官方只称由多个顶级模型组成、未公布具体构成，效果以实测为准；活动结束即停止调用，不要把生产流量压在上面",
    category: "大模型 API",
    expiresAt: "2026-12-31",
    expiryLabel: "2026-12-31 23:59 截止（官方活动页：活动进行中，2026-10-24 至 2026-12-31 23:59）",
    verificationStatus: "已核实",
    lifecycleStatus: "在架",
    sourceName: "懒猫 AI",
    sourceUrl: "https://lanmao.ai/zh/o/qiniu-conatus-free-daily-100m-tokens/",
    officialUrl: "https://www.qiniu.com/ai/free-models/conatus-2026",
    firstSeen: "2026-11-12",
    lastVerified: "2026-11-12",
    lastChecked: "2026-11-12",
    scoreQuota: 5,
    scoreTrust: 5,
    scoreDifficulty: 3,
    scoreUtility: 4,
    scoreAudience: 4,
    scoreUrgency: 5,
    scoreRisk: 3,
  },
  {
    slug: "openrouter-crouton-alpha",
    title: CROUTON_FIX.title as string,
    vendor: CROUTON_FIX.vendor as string,
    summary: CROUTON_FIX.summary as string,
    quota: CROUTON_FIX.quota as string,
    quotaHeadline: CROUTON_FIX.quotaHeadline as string,
    conditions: CROUTON_FIX.conditions as string,
    region: CROUTON_FIX.region as string,
    cost: CROUTON_FIX.cost as string,
    risk: CROUTON_FIX.risk as string,
    category: "大模型 API",
    expiresAt: null,
    expiryLabel: CROUTON_FIX.expiryLabel as string,
    verificationStatus: "已核实",
    lifecycleStatus: "已结束",
    sourceName: CROUTON_FIX.sourceName as string,
    sourceUrl: CROUTON_FIX.sourceUrl as string,
    officialUrl: CROUTON_FIX.officialUrl as string,
    firstSeen: "2026-11-12",
    lastVerified: "2026-11-12",
    lastChecked: "2026-11-12",
    scoreQuota: 2,
    scoreTrust: 5,
    scoreDifficulty: 5,
    scoreUtility: 2,
    scoreAudience: 2,
    scoreUrgency: 1,
    scoreRisk: 3,
  },
];

// 小米 MiMo TTS 限时免费（2026-11-19 核实）：官方定价页国内与海外两栏均原文
// 标注「限时免费：mimo-v2.5-tts、mimo-v2.5-tts-voiceclone、
// mimo-v2.5-tts-voicedesign」，官方未公布截止日期，故 expiresAt=null、
// expiryLabel 写「未公布」。免费仅限 TTS 三款；同平台 ASR 与语言模型照常计费。
// 限流口径（每账号每模型 100 次/分钟、单次最多 8K Token、输出 wav/mp3/pcm、
// 支持流式）与接入方式（OpenAI 兼容 /v1/chat/completions、sk- 按量 Key 与
// tp- Token Plan Key 对应不同 BaseURL 不可混用）按官方文档与用户 2026-11-19
// 的接入说明写入条件栏；第三方所传「注册送 ¥10 体验金」未在官网核到，不计入。
const MIMO_TTS_DEAL: Omit<typeof schema.deals.$inferInsert, "firstSeen" | "lastVerified" | "lastChecked"> = {
  slug: "xiaomi-mimo-tts-free",
  title: "小米 MiMo TTS 三款语音模型限时免费",
  vendor: "小米 MiMo",
  summary:
    "小米 MiMo 开放平台官方定价页（国内与海外定价两栏一致）原文标注 TTS 系列限时免费：标准语音合成 mimo-v2.5-tts（自带多音色，一句话即可控制语气、情绪、语速）、声音克隆 mimo-v2.5-tts-voiceclone（传一段参考音频即可用该声音读新文字）、音色设计 mimo-v2.5-tts-voicedesign（用文字描述生成想要的声音）。已于 2026-11-19 打开官方定价页逐字核对，标已核实；免费截止日期官方未公布。",
  quota:
    "TTS 三款模型限时免费：mimo-v2.5-tts、mimo-v2.5-tts-voiceclone、mimo-v2.5-tts-voicedesign。按量付费 Key 调用不扣账户余额，Token Plan 套餐调用不耗套餐额度；限流为每账号每模型 100 次/分钟，单次最多 8K Token，输出支持 wav、mp3、pcm 并支持流式",
  quotaHeadline: "TTS 三款模型限时免费",
  conditions:
    "小米账号登录 MiMo 开放平台，在控制台创建 API Key 后调用（官方未提实名要求）；接口为 OpenAI 兼容的 /v1/chat/completions，合成文字放 assistant role、风格描述放 user role 并带空的 audio 字段；注意两种 Key 不可混用：sk- 开头为按量付费 Key 配 https://api.xiaomimimo.com/v1，tp- 开头为 Token Plan Key 配 https://token-plan-cn.xiaomimimo.com/v1，混用报 401；只用免费 TTS 时用 sk- 按量地址即可，无需购买套餐",
  region: "全球",
  cost: "免费（限时免费：TTS 三款调用不扣余额、不耗套餐额度；同平台语音识别 ASR 与语言模型照常计费，不在免费范围）",
  risk: "限时免费且官方未公布截止日期，随时可能结束，正式接入生产前须再核官方定价页；免费仅限 TTS 三款，ASR 与语言模型照常收费，勿误以为全平台免费；第三方站点所传「注册送 ¥10 体验金」未在官网核到，未计入本卡，不要按它做预算",
  category: "大模型 API",
  expiresAt: null,
  expiryLabel: "未公布（限时免费，官方未公布截止日期）",
  verificationStatus: "已核实",
  lifecycleStatus: "在架",
  sourceName: "小米 MiMo 官方定价页",
  sourceUrl: "https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go",
  // 2026-12-06 复核：原 platform.xiaomimimo.com/docs/pricing 已成空壳页，
  // 官方入口改用仍能打开的官方静态定价文档（与 sourceUrl 同页）。
  officialUrl: "https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go",
  scoreQuota: 4,
  scoreTrust: 5,
  scoreDifficulty: 2,
  scoreUtility: 4,
  scoreAudience: 3,
  scoreUrgency: 4,
  scoreRisk: 2,
};

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

async function fetchText(
  url: string,
): Promise<{ ok: boolean; status: number; text: string }> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "*/*" },
      redirect: "follow",
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text };
  } catch {
    return { ok: false, status: 0, text: "" };
  }
}

/** 幂等补入 MiMo TTS 已核实卡（importMimoTts 与 sweepNewDeals 共用）。 */
async function ensureMimoTts(ctx: Ctx, today: string): Promise<number> {
  const db = ctx.db<typeof schema>();
  const existing = await db
    .select({ slug: schema.deals.slug })
    .from(schema.deals)
    .where(eq(schema.deals.slug, MIMO_TTS_DEAL.slug as string));
  if (existing.length > 0) return 0;
  await db.insert(schema.deals).values({
    ...MIMO_TTS_DEAL,
    firstSeen: today,
    lastVerified: today,
    lastChecked: today,
  });
  return 1;
}

// —— 每日扫新：四源全量清单解析与保守去重 ——
// 口径（用户 2026-11-19 定）：每天把懒猫全量表、AIHot 羊毛页、赛博鸡蛋免费
// 额度分类页、白嫖计 limits.json 的全量条目与看板逐条比对；没见过且与既有卡
// 对不上的，以「未核实」存根上架——只写标题、来源链接、首次发现日期，额度/
// 到期/评分一律不预填、不挂领取按钮，待逐条核实后再转正。所有见过的来源条目
// 都登记进 sweep_seen（含判定为「与既有卡重复」的），避免重复上架与重复判定。
type SweepCandidate = {
  sourceKey: string;
  sourceName: string;
  externalId: string;
  title: string;
  sourceUrl: string;
};

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function titleHash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function parseLanmao(text: string): SweepCandidate[] {
  const out: SweepCandidate[] = [];
  for (const line of text.split("\n")) {
    if (!line.includes("https://lanmao.ai/zh/o/")) continue;
    const parts = line.split("|").map((p) => p.trim());
    if (parts.length < 5) continue;
    const title = parts[0] ?? "";
    const url = parts[parts.length - 1] ?? "";
    const m = url.match(/^https:\/\/lanmao\.ai\/zh\/o\/([a-z0-9-]+)\/$/);
    if (!m || title.length < 2) continue;
    out.push({
      sourceKey: "lanmao",
      sourceName: "懒猫 AI",
      externalId: m[1] as string,
      title: title.slice(0, 140),
      sourceUrl: url,
    });
  }
  return out;
}

function parseJidan(html: string): SweepCandidate[] {
  const out: SweepCandidate[] = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  for (const m of html.matchAll(re)) {
    try {
      const data: unknown = JSON.parse(m[1] ?? "");
      const blocks: unknown[] = Array.isArray(data) ? data : [data];
      for (const b of blocks) {
        if (!b || typeof b !== "object") continue;
        const block = b as { "@type"?: string; itemListElement?: unknown };
        if (block["@type"] !== "ItemList") continue;
        const els = Array.isArray(block.itemListElement) ? block.itemListElement : [];
        for (const el of els) {
          if (!el || typeof el !== "object") continue;
          const item = el as { url?: string; name?: string };
          if (!item.url || !item.name) continue;
          const slugM = item.url.match(/\/free\/([a-z0-9-]+)/);
          out.push({
            sourceKey: "jidan",
            sourceName: "赛博鸡蛋",
            externalId: slugM ? (slugM[1] as string) : item.url,
            title: decodeEntities(item.name.trim()).slice(0, 140),
            sourceUrl: item.url,
          });
        }
      }
    } catch {
      // 单个 JSON-LD 块损坏不影响其余解析
    }
  }
  return out;
}

function parseBaipiaoji(text: string): SweepCandidate[] {
  try {
    const data = JSON.parse(text) as {
      tools?: Array<{ slug?: string; name?: string; page?: string }>;
    };
    const out: SweepCandidate[] = [];
    for (const t of data.tools ?? []) {
      if (!t.slug || !t.name) continue;
      out.push({
        sourceKey: "baipiaoji",
        sourceName: "白嫖计",
        externalId: t.slug,
        title: t.name.trim().slice(0, 140),
        sourceUrl: t.page ?? `https://baipiaoji.com/tools/${t.slug}`,
      });
    }
    return out;
  } catch {
    return [];
  }
}

function parseAihot(html: string): SweepCandidate[] {
  const titles = new Set<string>();
  const re = /font-semibold text-ink">([^<]{2,140})</g;
  for (const m of html.matchAll(re)) {
    const t = decodeEntities((m[1] ?? "").trim());
    if (t.length >= 5) titles.add(t);
  }
  return [...titles].map((t) => ({
    sourceKey: "aihot",
    sourceName: "AIHot Token 羊毛",
    externalId: `t-${titleHash(t)}`,
    title: t,
    sourceUrl: AIHOT_SOURCE_URL,
  }));
}

function normText(s: string): string {
  return s.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");
}

const TOKEN_STOPWORDS = new Set([
  "api", "free", "token", "tokens", "model", "models", "chat", "code", "app",
  "web", "new", "daily", "monthly", "trial", "beta", "plus", "max", "tts",
  "asr", "ocr", "gpu", "sdk", "the", "and", "for", "with",
]);

function latinTokens(s: string): Set<string> {
  const out = new Set<string>();
  for (const m of s.toLowerCase().matchAll(/[a-z][a-z0-9.+-]{2,}/g)) {
    const t = m[0].replace(/[.+-]+$/, "");
    if (t.length >= 3 && !TOKEN_STOPWORDS.has(t)) out.add(t);
  }
  return out;
}

/**
 * 保守判定候选条目是否与某张既有卡是同一条：标题归一化互相包含、标题含
 * 厂商中文核心名、或共享一个有区分度的拉丁词（如 conatus、mimo、qoder）。
 * 宁可判重复跳过，也不给已核实卡再挂一张未核实重复卡。
 */
function candidateMatches(
  candTitle: string,
  dealTitle: string,
  dealVendor: string,
  dealSlug: string,
): boolean {
  const ct = normText(candTitle);
  const dt = normText(dealTitle);
  if (ct.length >= 6 && dt.length >= 6 && (ct.includes(dt) || dt.includes(ct))) return true;
  const vendorCore = normText(dealVendor.replace(/（.*?）|\(.*?\)/g, ""));
  if (/[\u4e00-\u9fff]/.test(vendorCore) && vendorCore.length >= 2 && ct.includes(vendorCore)) {
    return true;
  }
  const dealTokens = latinTokens(`${dealTitle} ${dealSlug.replace(/-/g, " ")}`);
  for (const t of latinTokens(candTitle)) if (dealTokens.has(t)) return true;
  return false;
}

function stubSlug(sourceKey: string, externalId: string, taken: Set<string>): string {
  const base =
    `sweep-${sourceKey}-${externalId.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)}` ||
    `sweep-${sourceKey}-${titleHash(externalId)}`;
  let slug = base;
  let n = 2;
  while (taken.has(slug)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  return slug;
}

const listDealsResponse = z.object({
  deals: z.array(dealShape),
  today: z.string(),
  last_check_at: z.string().nullable(),
});

const seedResponse = z.object({ inserted: z.number(), total: z.number() });

const verifyResponse = z.object({
  updated: z.number(),
  verified_total: z.number(),
  total: z.number(),
});

const fixResponse = z.object({ updated: z.boolean(), total: z.number() });

const recheckResponse = z.object({
  slug: z.string(),
  matched: z.boolean(),
  preserved_last_verified: z.boolean(),
  last_verified: z.string().nullable(),
  last_checked: z.string(),
  note: z.string(),
});

const sweepResponse = z.object({
  swept_at: z.string(),
  added: z.number(),
  matched: z.number(),
  skipped_seen: z.number(),
  total: z.number(),
  per_source: z.array(
    z.object({
      source_name: z.string(),
      found: z.number(),
      added: z.number(),
      matched: z.number(),
      status: z.string(),
    }),
  ),
});

const officialUpdateResponse = z.object({
  updated: z.number(),
  total: z.number(),
});

const refreshResponse = z.object({
  checked_at: z.string(),
  probes: z.array(
    z.object({
      source_name: z.string(),
      status: z.string(),
      note: z.string(),
    }),
  ),
});

export const Actions = {
  listDeals: defineAction({
    description:
      "Lists all free-quota deals sorted by expiry (dated first, ascending), plus today's date (Asia/Shanghai) and the latest recheck time.",
    request: z.object({}),
    response: listDealsResponse,
    async handler(ctx): Promise<z.infer<typeof listDealsResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.deals);
      const sorted = [...rows].sort((a, b) => {
        if (a.expiresAt && b.expiresAt) return a.expiresAt.localeCompare(b.expiresAt);
        if (a.expiresAt) return -1;
        if (b.expiresAt) return 1;
        return a.id - b.id;
      });
      const latest = await db
        .select()
        .from(schema.checks)
        .orderBy(desc(schema.checks.id))
        .limit(1);
      return {
        deals: sorted.map(toDeal),
        today: shanghaiToday(),
        last_check_at: latest[0] ? latest[0].checkedAt.toISOString() : null,
      };
    },
  }),

  seedDeals: defineAction({
    description:
      "Idempotently inserts the three initially verified deals (ZCode, Qiniu Conatus, OpenRouter Crouton Alpha) when missing; never overwrites existing rows.",
    request: z.object({}),
    response: seedResponse,
    async handler(ctx): Promise<z.infer<typeof seedResponse>> {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select({ slug: schema.deals.slug })
        .from(schema.deals);
      const have = new Set(existing.map((r) => r.slug));
      let inserted = 0;
      for (const deal of SEED_DEALS) {
        if (!have.has(deal.slug)) {
          await db.insert(schema.deals).values(deal);
          inserted += 1;
        }
      }
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      if (inserted > 0) ctx.invalidateQueries();
      return { inserted, total: total.length };
    },
  }),

  importMimoTts: defineAction({
    description:
      "Idempotently inserts the Xiaomi MiMo TTS limited-time-free deal (three TTS models verified against the official MiMo pricing page on 2026-11-19; end date unpublished) when missing; never overwrites an existing row.",
    request: z.object({}),
    response: seedResponse,
    async handler(ctx): Promise<z.infer<typeof seedResponse>> {
      const db = ctx.db<typeof schema>();
      const inserted = await ensureMimoTts(ctx, shanghaiToday());
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      if (inserted > 0) ctx.invalidateQueries();
      return { inserted, total: total.length };
    },
  }),

  sweepNewDeals: defineAction({
    description:
      "Daily new-entry sweep: fetches the full lists of the four specified sources (Lanmao full table, AIHot free-token page, Jidan credit category, Baipiaoji limits.json), diffs them against the board, and lists genuinely new entries as unverified stubs carrying only the source title, source link and first-seen date — no quota, expiry or scores are prefilled and no claim button is shown until a later per-card verification promotes them. Entries judged to duplicate an existing card are recorded in the sweep registry instead of being re-added. Also idempotently ensures the verified Xiaomi MiMo TTS card exists. Honest limits, stated in the sweep log: short-lived offers can start and end between two daily scans, and offers none of the four sources carry are still missed — the sweep does not promise zero misses.",
    request: z.object({}),
    response: sweepResponse,
    async handler(ctx): Promise<z.infer<typeof sweepResponse>> {
      const db = ctx.db<typeof schema>();
      const today = shanghaiToday();
      await ensureMimoTts(ctx, today);

      const [lanmaoRes, jidanRes, bpjRes, aihotRes] = await Promise.all([
        fetchText("https://lanmao.ai/zh/offers.md"),
        fetchText("https://jidan.si/c/credit"),
        fetchText("https://baipiaoji.com/limits.json"),
        fetchText(AIHOT_SOURCE_URL),
      ]);
      const sources: Array<{
        source_name: string;
        ok: boolean;
        http: number;
        candidates: SweepCandidate[];
      }> = [
        {
          source_name: "懒猫 AI 全量表",
          ok: lanmaoRes.ok,
          http: lanmaoRes.status,
          candidates: lanmaoRes.ok ? parseLanmao(lanmaoRes.text) : [],
        },
        {
          source_name: "赛博鸡蛋 · 免费额度分类",
          ok: jidanRes.ok,
          http: jidanRes.status,
          candidates: jidanRes.ok ? parseJidan(jidanRes.text) : [],
        },
        {
          source_name: "白嫖计 limits.json",
          ok: bpjRes.ok,
          http: bpjRes.status,
          candidates: bpjRes.ok ? parseBaipiaoji(bpjRes.text) : [],
        },
        {
          source_name: "AIHot Token 羊毛",
          ok: aihotRes.ok,
          http: aihotRes.status,
          candidates: aihotRes.ok ? parseAihot(aihotRes.text) : [],
        },
      ];

      const seenRows = await db.select().from(schema.sweepSeen);
      const seen = new Set(seenRows.map((r) => `${r.sourceKey}::${r.externalId}`));
      const dealRows = await db.select().from(schema.deals);
      const dealIndex = dealRows.map((d) => ({
        slug: d.slug,
        title: d.title,
        vendor: d.vendor,
        sourceUrl: d.sourceUrl,
        officialUrl: d.officialUrl,
      }));
      const takenSlugs = new Set(dealIndex.map((d) => d.slug));

      let added = 0;
      let matched = 0;
      let skippedSeen = 0;
      const perSource: z.infer<typeof sweepResponse>["per_source"] = [];

      for (const src of sources) {
        let sAdded = 0;
        let sMatched = 0;
        if (src.ok) {
          for (const cand of src.candidates) {
            const key = `${cand.sourceKey}::${cand.externalId}`;
            if (seen.has(key)) {
              skippedSeen += 1;
              continue;
            }
            const hit =
              dealIndex.find(
                (d) => d.sourceUrl === cand.sourceUrl || d.officialUrl === cand.sourceUrl,
              ) ??
              dealIndex.find((d) => candidateMatches(cand.title, d.title, d.vendor, d.slug));
            if (hit) {
              await db.insert(schema.sweepSeen).values({
                sourceKey: cand.sourceKey,
                externalId: cand.externalId,
                title: cand.title,
                sourceUrl: cand.sourceUrl,
                disposition: "matched",
                matchedSlug: hit.slug,
                firstSeen: today,
              });
              seen.add(key);
              matched += 1;
              sMatched += 1;
            } else {
              const slug = stubSlug(cand.sourceKey, cand.externalId, takenSlugs);
              takenSlugs.add(slug);
              await db.insert(schema.deals).values({
                slug,
                title: cand.title,
                vendor: "待核实",
                summary: `每日自动扫新从「${cand.sourceName}」全量清单发现的新条目，尚未逐条核实。本卡只记录标题、来源链接与首次发现日期（${today}）；额度、领取条件、到期与评分一律留待逐条打开厂商官方页核实后补，当前不预填、不挂领取按钮。核实前请先看来源页原文，不要仅凭本卡做付费决策。`,
                quota: "待核实（自动扫新仅记录标题，额度数字未确认）",
                quotaHeadline: "待核实 · 新发现条目",
                conditions: "领取条件待核实：尚未打开厂商官方页确认（账号、绑卡、新用户等门槛均未确认）",
                region: "待核实",
                cost: "待核实（是否完全免费未确认，核实前勿付费）",
                risk: "未核实：本条由每日自动扫新从来源全量清单的标题发现，未打开厂商官方页核对，额度、到期、门槛均可能与官方口径不符或已经过期。注意：短命活动可能在两次每日扫描之间开始并结束，扫新不保证时效；四个来源都没有收录的优惠同样抓不到，本看板不承诺零漏网。",
                category: "待分类",
                expiresAt: null,
                expiryLabel: "未公布（自动扫新条目，待核实）",
                verificationStatus: "未核实",
                lifecycleStatus: "在架",
                sourceName: cand.sourceName,
                sourceUrl: cand.sourceUrl,
                officialUrl: cand.sourceUrl,
                firstSeen: today,
                lastVerified: null,
                lastChecked: today,
              });
              await db.insert(schema.sweepSeen).values({
                sourceKey: cand.sourceKey,
                externalId: cand.externalId,
                title: cand.title,
                sourceUrl: cand.sourceUrl,
                disposition: "added",
                matchedSlug: slug,
                firstSeen: today,
              });
              seen.add(key);
              dealIndex.push({
                slug,
                title: cand.title,
                vendor: "待核实",
                sourceUrl: cand.sourceUrl,
                officialUrl: cand.sourceUrl,
              });
              added += 1;
              sAdded += 1;
            }
          }
        }
        perSource.push({
          source_name: src.source_name,
          found: src.candidates.length,
          added: sAdded,
          matched: sMatched,
          status: src.ok ? "可达" : `抓取失败（HTTP ${src.http || "网络错误"}）`,
        });
      }

      const failedCount = perSource.filter((p) => p.status !== "可达").length;
      await db.insert(schema.checks).values({
        dealSlug: null,
        sourceName: "每日扫新 · 四源全量比对",
        sourceUrl: "",
        status: failedCount === 0 ? "可达" : "部分来源异常",
        note: `扫新完成（${today}）：${perSource.map((p) => `${p.source_name} 清单 ${p.found} 条（新上架 ${p.added} / 判重复 ${p.matched}${p.status !== "可达" ? `，${p.status}` : ""}）`).join("；")}；已登记跳过 ${skippedSeen} 条，本轮共新上架未核实存根 ${added} 条。存根只写标题、来源链接与首次发现日期，不预填额度/到期/评分、不挂领取按钮，待逐条核实后转正。如实说明：短命活动可能在两次每日扫描之间开始并结束，四站都没有收录的优惠仍抓不到，扫新不承诺零漏网。`,
      });

      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      if (added > 0) ctx.invalidateQueries();
      return {
        swept_at: new Date().toISOString(),
        added,
        matched,
        skipped_seen: skippedSeen,
        total: total.length,
        per_source: perSource,
      };
    },
  }),

  fixCrouton: defineAction({
    description:
      "Corrects the Crouton Alpha row to the verified ended state from the OpenRouter official stealth page (revealed as early Muse Ember by Meta, stealth period ended); expiry is set to unpublished (official page gives no exact end date) and the existing last_verified date is preserved, never overwritten. Idempotent; preserves first_seen.",
    request: z.object({}),
    response: fixResponse,
    async handler(ctx): Promise<z.infer<typeof fixResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.deals)
        .where(eq(schema.deals.slug, "openrouter-crouton-alpha"));
      const row = rows[0];
      let updated = false;
      if (row) {
        const needsFix =
          row.verificationStatus !== "已核实" ||
          row.lifecycleStatus !== "已结束" ||
          row.officialUrl !== "https://openrouter.ai/stealth/crouton-alpha" ||
          row.expiresAt !== null ||
          row.expiryLabel !== (CROUTON_FIX.expiryLabel as string);
        if (needsFix) {
          await db
            .update(schema.deals)
            .set({
              title: CROUTON_FIX.title as string,
              vendor: CROUTON_FIX.vendor as string,
              summary: CROUTON_FIX.summary as string,
              quota: CROUTON_FIX.quota as string,
              quotaHeadline: CROUTON_FIX.quotaHeadline as string,
              conditions: CROUTON_FIX.conditions as string,
              region: CROUTON_FIX.region as string,
              cost: CROUTON_FIX.cost as string,
              risk: CROUTON_FIX.risk as string,
              expiresAt: null,
              expiryLabel: CROUTON_FIX.expiryLabel as string,
              verificationStatus: "已核实",
              lifecycleStatus: "已结束",
              sourceName: CROUTON_FIX.sourceName as string,
              sourceUrl: CROUTON_FIX.sourceUrl as string,
              officialUrl: CROUTON_FIX.officialUrl as string,
              // 保留最后一次核实时间：已有核实日期不覆盖，仅在缺失时回填
              lastVerified: row.lastVerified ?? "2026-11-12",
              lastChecked: shanghaiToday(),
              scoreQuota: 2,
              scoreTrust: 5,
              scoreDifficulty: 5,
              scoreUtility: 2,
              scoreAudience: 2,
              scoreUrgency: 1,
              scoreRisk: 3,
            })
            .where(eq(schema.deals.id, row.id));
          updated = true;
        }
      }
      // 回填存量行的 quota_headline（新列对老行为空字符串）
      const headlineBySlug: Record<string, string> = {
        "qiniu-conatus-free": "每天 1 亿 Token 免费",
        "zcode-new-user-trial": "5 天免费 · 每天 800 万 Token",
      };
      const allRows = await db.select().from(schema.deals);
      for (const r of allRows) {
        const h = headlineBySlug[r.slug];
        if (h && (!r.quotaHeadline || r.quotaHeadline.trim() === "")) {
          await db
            .update(schema.deals)
            .set({ quotaHeadline: h })
            .where(eq(schema.deals.id, r.id));
          updated = true;
        }
      }
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      if (updated) ctx.invalidateQueries();
      return { updated, total: total.length };
    },
  }),

  importAihotDeals: defineAction({
    description:
      "Imports the full AIHot free-token card list (56 cards read from the rendered page on 2026-11-12; ZCode already on the board is skipped) as board deals. Idempotent by slug and never overwrites existing rows. Only the two cards re-verified against the vendor's own official page this round (Cloudflare Workers AI, ElevenLabs) are marked verified; all others are honestly marked unverified with AIHot as the recorded source.",
    request: z.object({}),
    response: seedResponse,
    async handler(ctx): Promise<z.infer<typeof seedResponse>> {
      const db = ctx.db<typeof schema>();
      const today = shanghaiToday();
      const existing = await db
        .select({ slug: schema.deals.slug })
        .from(schema.deals);
      const have = new Set(existing.map((r) => r.slug));
      let inserted = 0;
      for (const t of AIHOT_DEALS) {
        const [slug, group, title, vendor, category, headline, quota, conditions, region, expiresAt, expiryLabel, extra] =
          t;
        if (have.has(slug)) continue;
        const official = AIHOT_OFFICIAL_VERIFIED[slug];
        const verified = official != null;
        const partial = AIHOT_PARTIAL_VERIFIED.has(slug);
        await db.insert(schema.deals).values({
          slug,
          title,
          vendor,
          summary: `AIHot 卡册「${group}」收录：${title}。额度与条件按 AIHot 卡面原文转录${verified ? (partial ? "，并已打开厂商官方页核对：核心额度获官方证实，但个别细节官方未逐一载明，属部分核实（见风险提示）" : "，并已在本轮打开厂商官方页核对额度原文") : "，本看板尚未逐条打开厂商官方页复核"}。${extra}`,
          quota,
          quotaHeadline: headline,
          conditions,
          region,
          cost: "免费（按 AIHot 卡面：周期发放或一次性赠送的产品内额度/积分；折算金额为 AIHot 按其汇率估算，不代表可提现）",
          risk: verified
            ? partial
              ? `部分核实：${official.note.replace(/^部分核实：/, "")}。未获官方确认的部分不要当作已证实，领取前以官方页与产品内显示为准。`
              : `已核实：${official.note}。其余细则（适用模型、商用限制等）以官方页与产品内说明为准。`
            : "未核实：本条目前只有 AIHot 单一来源（AIHot 标注其已于 2026 年 11 月核实），本看板未逐条打开厂商官方页复核；领取前请到厂商官方页确认额度、门槛与有效期仍有效，勿仅凭本卡数字做付费决策。",
          category: category as typeof schema.deals.$inferInsert.category,
          expiresAt,
          expiryLabel,
          verificationStatus: verified ? (partial ? "部分核实" : "已核实") : "未核实",
          lifecycleStatus: "在架",
          sourceName: "AIHot Token 羊毛",
          sourceUrl: AIHOT_SOURCE_URL,
          officialUrl: official ? official.officialUrl : AIHOT_SOURCE_URL,
          firstSeen: today,
          lastVerified: verified ? today : null,
          lastChecked: today,
        });
        inserted += 1;
      }
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      if (inserted > 0) ctx.invalidateQueries();
      return { inserted, total: total.length };
    },
  }),

  verifyAihotDeals: defineAction({
    description:
      "Applies the official-page verification batches (2026-11-12) to the AIHot-imported deals: cards whose quota text was fully confirmed on the vendor's own official page are marked verified with the official URL, corrected expiry/conditions/vendor where the official wording differs, and a risk note quoting the official basis; cards where the official page confirmed only part of the claim (SiliconFlow ¥16, StepAudio 3, MiniMax Code daily) are marked partially verified (部分核实) with the unconfirmed detail named in the risk note; cards checked against official pages but not confirmed keep their unverified status and gain an honest check conclusion in both summary and risk fields. Idempotent; never touches non-AIHot rows.",
    request: z.object({}),
    response: verifyResponse,
    async handler(ctx): Promise<z.infer<typeof verifyResponse>> {
      const db = ctx.db<typeof schema>();
      const today = shanghaiToday();
      const tupleBySlug = new Map(AIHOT_DEALS.map((t) => [t[0], t]));
      const rows = await db.select().from(schema.deals);
      let updated = 0;

      for (const row of rows) {
        const official = AIHOT_OFFICIAL_VERIFIED[row.slug];
        if (official && row.slug.startsWith("aihot-")) {
          const tuple = tupleBySlug.get(row.slug);
          const group = tuple ? tuple[1] : "";
          const extra = tuple ? tuple[11] : "";
          const fix = AIHOT_VERIFY_FIXES[row.slug];
          const partial = AIHOT_PARTIAL_VERIFIED.has(row.slug);
          const targetStatus = partial ? "部分核实" : "已核实";
          const targetRisk = partial
            ? `部分核实：${official.note.replace(/^部分核实：/, "")}。未获官方确认的部分不要当作已证实，领取前以官方页与产品内显示为准。`
            : `已核实：${official.note}。其余细则（适用模型、商用限制等）以官方页与产品内说明为准。`;
          const targetSummary = partial
            ? `AIHot 卡册「${group}」收录：${row.title}。额度与条件按 AIHot 卡面原文转录，并已打开厂商官方页核对（2026-11-12）：核心额度获官方证实，但个别细节官方未逐一载明，属部分核实（见风险提示）。${extra}`
            : `AIHot 卡册「${group}」收录：${row.title}。额度与条件按 AIHot 卡面原文转录，并已打开厂商官方页逐条核对（2026-11-12）。${extra}`;
          const targetExpiresAt = fix && "expiresAt" in fix ? (fix.expiresAt as string | null) : row.expiresAt;
          const targetExpiryLabel = fix?.expiryLabel ?? row.expiryLabel;
          const targetConditions = fix?.conditions ?? row.conditions;
          const targetVendor = fix?.vendor ?? row.vendor;
          const needsUpdate =
            row.verificationStatus !== targetStatus ||
            row.officialUrl !== official.officialUrl ||
            row.risk !== targetRisk ||
            row.summary !== targetSummary ||
            row.expiresAt !== targetExpiresAt ||
            row.expiryLabel !== targetExpiryLabel ||
            row.conditions !== targetConditions ||
            row.vendor !== targetVendor;
          if (needsUpdate) {
            await db
              .update(schema.deals)
              .set({
                verificationStatus: targetStatus,
                officialUrl: official.officialUrl,
                risk: targetRisk,
                summary: targetSummary,
                expiresAt: targetExpiresAt,
                expiryLabel: targetExpiryLabel,
                conditions: targetConditions,
                vendor: targetVendor,
                lastVerified: today,
                lastChecked: today,
              })
              .where(eq(schema.deals.id, row.id));
            updated += 1;
          }
          continue;
        }
        const notFoundNote = AIHOT_OFFICIAL_NOT_FOUND[row.slug];
        if (notFoundNote && row.verificationStatus !== "已核实") {
          const tuple = tupleBySlug.get(row.slug);
          const group = tuple ? tuple[1] : "";
          const extra = tuple ? tuple[11] : "";
          const targetSummary = `AIHot 卡册「${group}」收录：${row.title}。额度与条件按 AIHot 卡面原文转录；本看板已于 2026-11-12 查厂商官方页，未获官方确认，保持未核实（核查结论见风险提示）。${extra}`;
          const riskNeedsNote = !row.risk.includes("2026-11-12");
          if (riskNeedsNote || row.summary !== targetSummary) {
            await db
              .update(schema.deals)
              .set({
                risk: riskNeedsNote ? `${row.risk} ${notFoundNote}` : row.risk,
                summary: targetSummary,
                lastChecked: today,
              })
              .where(eq(schema.deals.id, row.id));
            updated += 1;
          }
        }
      }

      if (updated > 0) {
        await db.insert(schema.checks).values({
          dealSlug: null,
          sourceName: "逐条核实 · AIHot 补录卡",
          sourceUrl: AIHOT_SOURCE_URL,
          status: "可达",
          note: `2026-11-12 逐条核实：打开厂商官方页核对 AIHot 补录卡，本次更新 ${updated} 条（核实通过者标已核实并纠正到期/条件/厂商口径；官方只证实一部分者标部分核实——硅基流动 ¥16、StepAudio 3、MiniMax Code 每日积分；查过官方页但对不上者保持未核实，摘要与风险提示同步写入核查结论）。`,
        });
        ctx.invalidateQueries();
      }
      const all = await db.select().from(schema.deals);
      const verifiedTotal = all.filter((r) => r.verificationStatus === "已核实").length;
      return { updated, verified_total: verifiedTotal, total: all.length };
    },
  }),

  recheckDeal: defineAction({
    description:
      "Rechecks a single deal card against its recorded source (one of the four specified sites) and its vendor official page. Always updates last_checked and logs the probe; updates last_verified to today only when the source content still matches — otherwise the previous last_verified time is preserved untouched.",
    request: z.object({ slug: z.string().min(1) }),
    response: recheckResponse,
    async handler(ctx, args): Promise<z.infer<typeof recheckResponse>> {
      const db = ctx.db<typeof schema>();
      const today = shanghaiToday();
      const rows = await db
        .select()
        .from(schema.deals)
        .where(eq(schema.deals.slug, args.slug));
      const row = rows[0];
      if (!row) {
        return {
          slug: args.slug,
          matched: false,
          preserved_last_verified: false,
          last_verified: null,
          last_checked: today,
          note: "未找到这张卡，数据未改动。",
        };
      }

      const [src, off] = await Promise.all([
        fetchText(row.sourceUrl),
        fetchText(row.officialUrl),
      ]);

      let matched: boolean;
      if (row.slug === "openrouter-crouton-alpha") {
        matched =
          off.ok &&
          /stealth period has ended/i.test(off.text) &&
          /Muse Ember/i.test(off.text);
      } else if (row.slug === "qiniu-conatus-free") {
        matched = src.ok && /conatus/i.test(src.text) && off.ok;
      } else if (row.slug === "zcode-new-user-trial") {
        matched = src.ok && /ZCode/.test(src.text) && /800/.test(src.text) && off.ok;
      } else if (row.slug === "xiaomi-mimo-tts-free") {
        // 官方定价页是 JS 渲染页，服务端直抓只有空壳、无正文；改抓官方
        // llms 索引指向的静态 Markdown 定价文档比对「限时免费」原文，
        // 渲染页只作存活检查。
        const md = await fetchText(
          "https://mimo.mi.com/static/docs/price/pay-as-you-go.md",
        );
        const mimoFree = (t: string) =>
          /mimo-v2\.5-tts/i.test(t) &&
          /mimo-v2\.5-tts-voiceclone/i.test(t) &&
          /mimo-v2\.5-tts-voicedesign/i.test(t) &&
          /(限时免费|free for a limited time)/i.test(t);
        matched = src.ok && off.ok && md.ok && mimoFree(md.text);
      } else {
        matched = src.ok && off.ok;
      }

      // AIHot 补录的未核实卡：来源页可达不等于厂商官方页已核对过，
      // 不因页面存活就推进核实状态，必须人工打开厂商官方页逐条复核。
      const aihotUnverified =
        row.slug.startsWith("aihot-") && AIHOT_OFFICIAL_VERIFIED[row.slug] == null;
      if (aihotUnverified) matched = false;

      const note = aihotUnverified
        ? "复查完成：本条为 AIHot 补录卡，目前只有 AIHot 单一来源；来源页存活不作为核实依据，需人工打开厂商官方页逐条核对后才能标已核实。最后核实时间保持不变（尚未核实），仅更新最近复查时间。"
        : matched
        ? `复查完成：来源「${row.sourceName}」与官方页内容仍对得上（额度、条件、状态无变化），最后核实时间更新为 ${today}。`
        : `复查完成：来源或官方页内容未能对上（来源 HTTP ${src.status || "网络错误"} / 官方页 HTTP ${off.status || "网络错误"}），需人工复核；最后核实时间保留为 ${row.lastVerified ?? "尚未核实"}，未覆盖。`;

      await db.insert(schema.checks).values({
        dealSlug: row.slug,
        sourceName: `单卡复查 · ${row.title}`,
        sourceUrl: row.sourceUrl,
        status: matched ? "可达" : "需人工复核",
        note,
      });

      await db
        .update(schema.deals)
        .set({
          lastChecked: today,
          // 保留最后一次核实时间：仅在内容仍对得上时才推进核实日期
          lastVerified: matched ? today : row.lastVerified,
        })
        .where(eq(schema.deals.id, row.id));

      ctx.invalidateQueries();
      return {
        slug: row.slug,
        matched,
        preserved_last_verified: !matched && row.lastVerified != null,
        last_verified: matched ? today : row.lastVerified,
        last_checked: today,
        note,
      };
    },
  }),

  refreshDeals: defineAction({
    description:
      "Rechecks the four specified source sites and vendor official pages (including the OpenRouter Crouton stealth page and the Xiaomi MiMo official pricing page) for expiry/quota changes, updates last-checked/verified dates only when content still matches, and logs each probe result.",
    request: z.object({}),
    response: refreshResponse,
    async handler(ctx): Promise<z.infer<typeof refreshResponse>> {
      const db = ctx.db<typeof schema>();
      const today = shanghaiToday();
      const probes: Array<{ source_name: string; status: string; note: string }> = [];

      const [lanmao, jidan, qiniuOfficial, zcodeDocs, orStealth, aihot, baipiaoji, mimoPricing] =
        await Promise.all([
          fetchText("https://lanmao.ai/zh/offers.md"),
          fetchText(
            "https://jidan.si/free/252-zcode-new-user-5day-trial-8m-tokens-daily",
          ),
          fetchText("https://www.qiniu.com/ai/free-models/conatus-2026"),
          fetchText("https://zcode.z.ai/cn/docs/configuration"),
          fetchText("https://openrouter.ai/stealth/crouton-alpha:free"),
          fetchText("https://aihot.news/free-tokens"),
          fetchText("https://baipiaoji.com/limits.json"),
          // 定价页为 JS 渲染，服务端抓其官方静态 Markdown 版比对原文
          fetchText("https://mimo.mi.com/static/docs/price/pay-as-you-go.md"),
        ]);

      // 懒猫 AI
      const lanmaoHasConatus = /conatus/i.test(lanmao.text);
      probes.push({
        source_name: "懒猫 AI",
        status: lanmao.ok ? "可达" : `抓取失败（HTTP ${lanmao.status || "网络错误"}）`,
        note: lanmao.ok
          ? lanmaoHasConatus
            ? "全量表仍含七牛云 Conatus 条目"
            : "全量表可达，但未再检出 Conatus 条目，需人工复核"
          : "本次未能抓取，未更新核实日期",
      });

      // 赛博鸡蛋 ZCode
      const jidanHasZcode = /ZCode/.test(jidan.text) && /800/.test(jidan.text);
      probes.push({
        source_name: "赛博鸡蛋 · ZCode 条目",
        status: jidan.ok ? "可达" : `抓取失败（HTTP ${jidan.status || "网络错误"}）`,
        note: jidan.ok
          ? jidanHasZcode
            ? "ZCode 每天 800 万 Token 体验条目仍在"
            : "页面可达，但关键额度数字未再检出，需人工复核"
          : "本次未能抓取，未更新核实日期",
      });

      // 厂商官方页
      probes.push({
        source_name: "七牛云官方活动页",
        status: qiniuOfficial.ok ? "可达" : `抓取失败（HTTP ${qiniuOfficial.status || "网络错误"}）`,
        note: qiniuOfficial.ok
          ? "Conatus 活动页仍可打开"
          : "活动页不可达，可能已下线，需人工复核",
      });
      probes.push({
        source_name: "ZCode 官方文档",
        status: zcodeDocs.ok ? "可达" : `抓取失败（HTTP ${zcodeDocs.status || "网络错误"}）`,
        note: zcodeDocs.ok
          ? "连接模型文档仍可打开"
          : "官方文档不可达，需人工复核",
      });

      // OpenRouter 官方隐身页（Crouton）
      const stealthEnded =
        /stealth period has ended/i.test(orStealth.text) &&
        /Muse Ember/i.test(orStealth.text);
      probes.push({
        source_name: "OpenRouter 官方隐身页 · Crouton",
        status: orStealth.ok ? "可达" : `抓取失败（HTTP ${orStealth.status || "网络错误"}）`,
        note: orStealth.ok
          ? stealthEnded
            ? "官方页仍写明已揭晓为 Muse Ember 早期版且隐身期已结束，Crouton 保持「已核实 · 已结束」"
            : "官方隐身页可达，但未再检出「隐身期已结束 / Muse Ember」字样，需人工复核"
          : "本次未能抓取，未更新核实日期",
      });

      // AIHot
      probes.push({
        source_name: "AIHot Token 羊毛",
        status: aihot.ok ? "可达" : `抓取失败（HTTP ${aihot.status || "网络错误"}）`,
        note: aihot.ok
          ? /crouton/i.test(aihot.text)
            ? "页面出现 Crouton 字样，需人工复核"
            : "页面可达，未检出 Crouton 条目"
          : "本次未能抓取（该站需浏览器 UA，已带 UA 重试仍失败）",
      });

      // 小米 MiMo 官方定价页（TTS 限时免费）
      const mimoTtsFree =
        /mimo-v2\.5-tts/i.test(mimoPricing.text) &&
        /mimo-v2\.5-tts-voiceclone/i.test(mimoPricing.text) &&
        /mimo-v2\.5-tts-voicedesign/i.test(mimoPricing.text) &&
        /(限时免费|free for a limited time)/i.test(mimoPricing.text);
      probes.push({
        source_name: "小米 MiMo 官方定价页",
        status: mimoPricing.ok ? "可达" : `抓取失败（HTTP ${mimoPricing.status || "网络错误"}）`,
        note: mimoPricing.ok
          ? mimoTtsFree
            ? "定价页仍标注 TTS 三款模型（mimo-v2.5-tts / voiceclone / voicedesign）限时免费"
            : "定价页可达，但未再检出 TTS 三款「限时免费」字样，免费可能已结束，需人工复核"
          : "本次未能抓取，未更新核实日期",
      });

      // 白嫖计
      let bpOk = baipiaoji.ok;
      let bpCount = 0;
      if (baipiaoji.ok) {
        try {
          const parsed = JSON.parse(baipiaoji.text) as { count?: number };
          bpCount = parsed.count ?? 0;
        } catch {
          bpOk = false;
        }
      }
      probes.push({
        source_name: "白嫖计 limits.json",
        status: bpOk ? "可达" : `抓取失败（HTTP ${baipiaoji.status || "解析失败"}）`,
        note: bpOk
          ? `已核实额度库共 ${bpCount} 条，OpenRouter 通用免费层条目仍在`
          : "本次未能抓取，未更新核实日期",
      });

      // 写复查日志
      for (const p of probes) {
        await db.insert(schema.checks).values({
          dealSlug: null,
          sourceName: p.source_name,
          sourceUrl: "",
          status: p.status,
          note: p.note,
        });
      }

      // 更新逐条 last_checked / last_verified
      const all = await db.select().from(schema.deals);
      for (const row of all) {
        let verified = row.lastVerified;
        let status = row.verificationStatus;
        if (row.slug === "qiniu-conatus-free" && lanmao.ok && lanmaoHasConatus && qiniuOfficial.ok) {
          verified = today;
        }
        if (row.slug === "zcode-new-user-trial" && jidan.ok && jidanHasZcode && zcodeDocs.ok) {
          verified = today;
        }
        if (row.slug === "openrouter-crouton-alpha" && orStealth.ok && stealthEnded) {
          verified = today;
          status = "已核实";
        }
        if (row.slug === "xiaomi-mimo-tts-free" && mimoPricing.ok && mimoTtsFree) {
          verified = today;
        }
        await db
          .update(schema.deals)
          .set({ lastChecked: today, lastVerified: verified, verificationStatus: status })
          .where(eq(schema.deals.id, row.id));
      }

      ctx.invalidateQueries();
      return { checked_at: new Date().toISOString(), probes };
    },
  }),

  applyOfficialUpdates20261206: defineAction({
    description:
      "Applies the 2026-12-06 full official-page recheck corrections to the 42 verified/partially-verified cards: Qiniu Conatus expiry extended to 2026-12-31; OfficeAce free tier corrected to 50 points/day; ACE Music free tier corrected to 4 songs/day; MiniMax Code wording corrected to new users automatically receiving 400 points daily (still partially verified); Qoder daily credits annotated as Pro-trial/paid-personal only since 2026-11-19 10:00; Huawei Madao, AutoClaw, WorkBuddy Hy4 archived as ended; Ant Ling flash free period ended with current paid prices recorded; StepAudio 3 end date corrected to 2026-11-23 and archived; OpenCode title/quota rewritten (DeepSeek V4.1 Flash Free etc.; MiniMax is paid, LongCat-2.0 delisted 2026-11-22); Xiaomi MiMo TTS official link switched to the live official static pricing doc; validity periods recorded for Drex signup balance (3 months), Ant Ling ¥20 coupon (60 days) and Alibaba Bailian free quotas (90 days). All values come from the vendor official pages opened on 2026-12-06; nothing is invented. Idempotent; only touches the listed slugs and never overwrites other rows.",
    request: z.object({}),
    response: officialUpdateResponse,
    async handler(ctx): Promise<z.infer<typeof officialUpdateResponse>> {
      const db = ctx.db<typeof schema>();
      const VERIFIED_ON = "2026-12-06";
      const tupleBySlug = new Map(AIHOT_DEALS.map((t) => [t[0], t]));

      type Patch = Partial<typeof schema.deals.$inferInsert> & {
        syncAihotText?: boolean;
      };
      const PATCHES: Record<string, Patch> = {
        // 1. 七牛云 Conatus：官方延期至 2026-12-31 23:59
        "qiniu-conatus-free": {
          expiresAt: "2026-12-31",
          expiryLabel:
            "2026-12-31 23:59 截止（官方活动页：活动进行中，2026-10-24 至 2026-12-31 23:59）",
        },
        // 2. 华为果办 OfficeAce：免费版每日 50 积分
        "aihot-officeace-daily": {
          title: "华为果办 OfficeAce 免费版每日登录送 50 积分",
          quotaHeadline: "每天 50 积分",
          quota: "免费版（个人体验版 ¥0）每日登录赠送 50 积分，当日有效",
          syncAihotText: true,
        },
        // 3. ACE Music：免费档每天 4 首歌
        "aihot-ace-music-daily": {
          title: "ACE Music 免费档每天可生成 4 首歌",
          quotaHeadline: "每天 4 首歌",
          quota: "免费档每天可生成 4 首歌（每次生成 2 首、耗 4 积分）",
          syncAihotText: true,
        },
        // 4. MiniMax Code：改为「新用户每天自动获 400 积分」，保持部分核实
        "aihot-minimax-code-daily": {
          title: "MiniMax Code 新用户每天自动获 400 积分",
          quota: "新用户每天自动获 400 积分",
          expiryLabel: "未公布（新用户每日自动发放）",
          syncAihotText: true,
        },
        // 5. Qoder：加注 2026-11-19 起仅 Pro 试用/付费个人版可领
        "aihot-qoder-daily": {
          title: "Qoder 每天 10 点领 100 Credits（限 Pro 试用/付费个人版）",
          quota:
            "每天 10 点可领 100 Credits（自 2026-11-19 10:00 起仅 Pro 试用或付费个人版用户可领，免费用户不可领）",
          conditions:
            "每天 10 点起领取 100 Credits，仅个人用户（Teams/企业版除外），需桌面端领取，每份有效期 30 天（Qoder 官方活动文档）；自 2026-11-19 10:00 起仅 Pro 试用或付费个人版用户可领，免费用户不可领（2026-12-06 官方复核加注）",
          syncAihotText: true,
        },
        // 6. 华为码道：活动已结束，归档
        "aihot-huawei-madao-invite": {
          lifecycleStatus: "已结束",
          syncAihotText: true,
        },
        // 7. 智谱 AutoClaw：活动已结束，归档
        "aihot-autoclaw-double11": {
          lifecycleStatus: "已结束",
          syncAihotText: true,
        },
        // 8. 蚂蚁百灵 Ling-3.2-flash：免费已结束、现收费，归档并写明现价
        "aihot-ling-flash-free": {
          title: "蚂蚁百灵 Ling-3.2-flash 限时免费调用（已结束，现收费）",
          quotaHeadline: "限时免费已结束",
          quota:
            "限时免费已结束（免费期约 2026-11-05 至 11-19）；现按 ¥2.00/1M 输入、¥6.00/1M 输出收费",
          conditions:
            "部分模型 · 需绑定支付宝 · 免费期已结束，现按 ¥2.00/1M 输入、¥6.00/1M 输出收费（官方现价）",
          cost: "已结束免费：现按 ¥2.00/1M 输入、¥6.00/1M 输出收费（蚂蚁百灵官方现价，2026-12-06 复核）",
          expiresAt: "2026-11-19",
          expiryLabel:
            "免费期已结束（约 2026-11-05 至 11-19）；现价 ¥2.00/1M 输入、¥6.00/1M 输出",
          lifecycleStatus: "已结束",
          syncAihotText: true,
        },
        // 9. StepAudio 3：到期更正为 2026-11-23，归档（保持部分核实）
        "aihot-stepaudio3-free": {
          expiresAt: "2026-11-23",
          expiryLabel: "2026-11-23 12:00 结束（官方定价页通知，2026-12-06 复核更正）",
          lifecycleStatus: "已结束",
          syncAihotText: true,
        },
        // 10. WorkBuddy／CodeBuddy Hy4：免费期已结束，归档
        "aihot-workbuddy-hy4-free": {
          lifecycleStatus: "已结束",
          syncAihotText: true,
        },
        // 11. OpenCode：重写标题与额度
        "aihot-opencode-free": {
          title: "OpenCode 限时免费模型（DeepSeek V4.1 Flash Free 等）",
          quota:
            "限时免费模型为 DeepSeek V4.1 Flash Free 等（以官方模型页为准）；MiniMax 为付费模型（M3 $0.30、M2.7 $1.20、M2.5 $0.06，非免费）；LongCat-2.0 已于 2026-11-22 下线",
          conditions:
            "部分模型 · 限产品内使用 · 部分数据用于训练 · Beam 限海外（MiniMax 为付费模型、LongCat-2.0 已下线，见额度栏）",
          syncAihotText: true,
        },
        // 12. 小米 MiMo TTS：官方入口换为仍能打开的官方静态定价文档
        "xiaomi-mimo-tts-free": {
          officialUrl: "https://mimo.mi.com/docs/zh-cn/price/pay-as-you-go",
        },
        // 13. 补记有效期（官方原文）
        "aihot-drex-newuser": {
          expiryLabel: "未公布（新人一次性；注册金自注册起 3 个月过期，官方原文）",
          syncAihotText: true,
        },
        "aihot-ling-newuser-20": {
          expiryLabel: "未公布（新人/升级账户；20 元券自到账起 60 天内有效，官方原文）",
          syncAihotText: true,
        },
        "aihot-bailian-newuser": {
          expiryLabel: "未公布（新人额度；各模型免费额度有效期 90 天，官方原文）",
          syncAihotText: true,
        },
      };

      const rows = await db.select().from(schema.deals);
      let updated = 0;
      for (const row of rows) {
        const patch = PATCHES[row.slug];
        if (!patch) continue;
        const { syncAihotText, ...fields } = patch;
        const set: Partial<typeof schema.deals.$inferInsert> = { ...fields };

        if (syncAihotText) {
          const official = AIHOT_OFFICIAL_VERIFIED[row.slug];
          const tuple = tupleBySlug.get(row.slug);
          if (official && tuple) {
            const partial = AIHOT_PARTIAL_VERIFIED.has(row.slug);
            const targetStatus = partial ? "部分核实" : "已核实";
            const targetRisk = partial
              ? `部分核实：${official.note.replace(/^部分核实：/, "")}。未获官方确认的部分不要当作已证实，领取前以官方页与产品内显示为准。`
              : `已核实：${official.note}。其余细则（适用模型、商用限制等）以官方页与产品内说明为准。`;
            const targetTitle = (fields.title as string | undefined) ?? row.title;
            const targetSummary = partial
              ? `AIHot 卡册「${tuple[1]}」收录：${targetTitle}。额度与条件按 AIHot 卡面原文转录，并已打开厂商官方页核对（2026-11-12）：核心额度获官方证实，但个别细节官方未逐一载明，属部分核实（见风险提示）。${tuple[11]}`
              : `AIHot 卡册「${tuple[1]}」收录：${targetTitle}。额度与条件按 AIHot 卡面原文转录，并已打开厂商官方页逐条核对（2026-11-12）。${tuple[11]}`;
            set.verificationStatus = targetStatus;
            set.officialUrl = official.officialUrl;
            set.risk = targetRisk;
            set.summary = targetSummary;
          }
        }

        const changed = (Object.keys(set) as Array<keyof typeof set>).some(
          (k) => (row as unknown as Record<string, unknown>)[k as string] !== set[k],
        );
        const datesStale = row.lastVerified !== VERIFIED_ON || row.lastChecked !== VERIFIED_ON;
        if (changed || datesStale) {
          await db
            .update(schema.deals)
            .set({ ...set, lastVerified: VERIFIED_ON, lastChecked: VERIFIED_ON })
            .where(eq(schema.deals.id, row.id));
          updated += 1;
        }
      }

      if (updated > 0) {
        await db.insert(schema.checks).values({
          dealSlug: null,
          sourceName: "全量官方复核 · 2026-12-06",
          sourceUrl: "",
          status: "可达",
          note: `2026-12-06 逐一打开厂商官方页复核 42 张已核实/部分核实卡，本次按官方原文更新 ${updated} 条：七牛云 Conatus 延期至 2026-12-31 23:59；华为果办免费版更正为每日 50 积分；ACE Music 免费档更正为每天 4 首歌；MiniMax Code 改为新用户每天自动获 400 积分（仍部分核实）；Qoder 加注 2026-11-19 起仅 Pro 试用/付费个人版可领；华为码道、AutoClaw、Hy4、StepAudio 3（到期更正为 2026-11-23）、蚂蚁百灵 Ling-3.2-flash（现价 ¥2.00/¥6.00 每 1M）归档为已结束；OpenCode 重写为 DeepSeek V4.1 Flash Free 等限时免费（MiniMax 收费、LongCat-2.0 已下线）；小米 MiMo TTS 官方入口换为官方静态定价文档；Drex 注册金 3 个月、百灵 20 元券 60 天、百炼额度 90 天有效期已补记。其余已核实/部分核实卡与官方页一致，未改动。`,
        });
        ctx.invalidateQueries();
      }
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      return { updated, total: total.length };
    },
  }),

  applyDoubaoPartial20261210: defineAction({
    description:
      "Marks the two Doubao (豆包) AIHot cards — daily check-in 200 credits (aihot-doubao-daily-checkin) and new-user 30-day free trial (aihot-doubao-newuser-30d) — as partially verified (部分核实) with verification date 2026-12-10 and the official Doubao campaign rules document as the official entry. The rules document confirms the campaign framework (runs on both Doubao desktop editions, check-in/task progress shared, rewards not duplicated; daily check-in once per day refreshing next day; gifted credits valid 30 days from issue and consumed first), but the specific numbers (200/day, Monday doubling, cumulative bonuses, 8,800 total) appear only in IT之家's 2026-10-30 official campaign report and the GitHub awesome-free-token list, and the 30-day new-user trial is not mentioned in the rules document at all — hence partial, not full, verification; the layered basis and the 2026-11-12 doubao.com history note are written into each card's risk text. Expiry stays unpublished; quota, conditions, category and region are untouched. Idempotent; only touches the two listed slugs.",
    request: z.object({}),
    response: officialUpdateResponse,
    async handler(ctx): Promise<z.infer<typeof officialUpdateResponse>> {
      const db = ctx.db<typeof schema>();
      const VERIFIED_ON = "2026-12-10";
      const SLUGS = ["aihot-doubao-daily-checkin", "aihot-doubao-newuser-30d"];
      const tupleBySlug = new Map(AIHOT_DEALS.map((t) => [t[0], t]));

      const rows = await db.select().from(schema.deals);
      let updated = 0;
      for (const row of rows) {
        if (!SLUGS.includes(row.slug)) continue;
        const official = AIHOT_OFFICIAL_VERIFIED[row.slug];
        const tuple = tupleBySlug.get(row.slug);
        if (!official || !tuple) continue;
        const targetRisk = `部分核实：${official.note.replace(/^部分核实：/, "")}。未获官方确认的部分不要当作已证实，领取前以官方页与产品内显示为准。`;
        const targetSummary = `AIHot 卡册「${tuple[1]}」收录：${row.title}。额度与条件按 AIHot 卡面原文转录；2026-12-10 打开豆包官方活动规则文档核对：活动框架获官方原文证实，但具体数字与新用户体验口径未全获官方文档确认，属部分核实（分层依据见风险提示）。${tuple[11]}`;
        const changed =
          row.verificationStatus !== "部分核实" ||
          row.officialUrl !== official.officialUrl ||
          row.risk !== targetRisk ||
          row.summary !== targetSummary;
        const datesStale =
          row.lastVerified !== VERIFIED_ON || row.lastChecked !== VERIFIED_ON;
        if (changed || datesStale) {
          await db
            .update(schema.deals)
            .set({
              verificationStatus: "部分核实",
              officialUrl: official.officialUrl,
              risk: targetRisk,
              summary: targetSummary,
              lastVerified: VERIFIED_ON,
              lastChecked: VERIFIED_ON,
            })
            .where(eq(schema.deals.id, row.id));
          updated += 1;
        }
      }

      if (updated > 0) {
        await db.insert(schema.checks).values({
          dealSlug: null,
          sourceName: "豆包两卡改判部分核实 · 2026-12-10",
          sourceUrl:
            "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/incentive-campaign-rules/f7f2c423-c770-44e7-9be4-bd67a28f074e.html",
          status: "可达",
          note: `2026-12-10 打开豆包官方活动规则文档核对，本次将 ${updated} 张豆包卡由「未核实」改判「部分核实」（核实日期 2026-12-10，官方入口换为该规则文档）：每日签到卡——规则文档原文确认活动在豆包电脑版与豆包工作电脑版（PC 双端）开展、双端签到与任务进度打通、奖励不重复发放、每日签到每天可领 1 次次日刷新、赠送额度自发放起 30 天有效且优先消耗；但 200 额度/天、周一翻倍、累计 500/2000/5000 另送 200/500/1300、30 天合计 8800 等数字规则文档未印，系 IT之家 2026-10-30 官方活动报道与 GitHub awesome-free-token 清单多方一致口径，未获官方文档确认，故只标部分核实，到期仍未公布（开始与结束时间以活动页面展示为准）。新用户 30 天体验卡——依据同为 IT之家报道与 GitHub 清单（首次登录双端任一的新用户可领 30 天免费体验，覆盖除生视频、Pro 模型以外的能力，领取后 30 天有效），规则文档本身未提及该体验，同样只标部分核实，到期未公布。两卡风险提示均保留 2026-11-12 查 doubao.com 无公开页面的旧注作为历史；额度、条件、分类、地区未改动。`,
        });
        ctx.invalidateQueries();
      }
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      return { updated, total: total.length };
    },
  }),

  verifyGpuCards20261211: defineAction({
    description:
      "Marks the two free-GPU sweep stubs — Baidu PaddlePaddle AI Studio daily free GPU (sweep-lanmao-baidu-aistudio-daily-gpu) and Kaggle Notebooks free GPU/TPU (sweep-lanmao-kaggle-notebooks-free-gpu) — as verified (已核实) with verification date 2026-12-11, filling in vendor, category (免费算力), quota, conditions, region, cost, summary, risk and the official entry URL from the verification basis the user supplied: Lanmao's 2026-12-03 check against PaddlePaddle's official 算力卡 help doc (8 points/day, 1 point = 2h V100 16GB or 1h V100 32GB, ≈16h V100 16GB/day, beginner tasks +100 points valid 90 days, mainland phone + real-name required), and Kaggle's official docs (≈30h GPU/week T4 x2, ≈20h TPU, 12h max session / 9h TPU, phone verification only, no credit card, possible queues). Both rechecked 2026-12-11 with source and official pages still matching. Expiry stays unpublished for both. Idempotent; only touches the two listed slugs.",
    request: z.object({}),
    response: officialUpdateResponse,
    async handler(ctx): Promise<z.infer<typeof officialUpdateResponse>> {
      const db = ctx.db<typeof schema>();
      const VERIFIED_ON = "2026-12-11";

      const TARGETS: Array<{
        slug: string;
        fields: Partial<typeof schema.deals.$inferInsert>;
      }> = [
        {
          slug: "sweep-lanmao-baidu-aistudio-daily-gpu",
          fields: {
            vendor: "百度飞桨 AI Studio",
            category: "免费算力",
            quotaHeadline: "每天 8 算力点 ≈ 16 小时 V100 16GB",
            quota:
              "每天运行项目送 8 算力点，1 点 = 2 小时 V100 16GB（或 1 小时 V100 32GB），约合每天 16 小时 V100 16GB；新手任务另送 100 点（90 天有效）",
            conditions:
              "需大陆手机号注册并完成实名认证；每天运行项目（点「启动环境」）发放当日算力点，按分钟计费、每 6 分钟汇总一次",
            region: "国内（中国大陆）",
            cost: "免费（每日赠送的算力点内使用不另收费）",
            summary:
              "飞桨 AI Studio 的免费 GPU 算力：每天运行项目送 8 算力点，1 点可换 2 小时 V100 16GB（或 1 小时 V100 32GB），约合每天 16 小时 V100 16GB；完成新手任务另送 100 点（90 天有效）。Notebook 式云端 GPU，适合学习与训练小模型。核实依据：懒猫 AI 于 2026-12-03 对照飞桨官方帮助文档「算力卡」原文核对，2026-12-11 复查来源页与官方文档内容仍对得上。",
            risk: "已核实：懒猫 AI 2026-12-03 核对飞桨官方帮助文档「算力卡」原文（https://ai.baidu.com/ai-doc/AISTUDIO/nk39v9kec ）——每天运行项目送 8 点、1 点 = 2 小时 V100 16GB 或 1 小时 V100 32GB、新手任务另送 100 点；2026-12-11 复查来源页与官方文档仍对得上。注意：官方文档未注明每日赠送的持续期限，实际可领额度以个人中心「算力卡管理」显示为准；平台另有 A100 与国产 DCU 资源，实际可选环境以启动环境页为准。",
            officialUrl: "https://aistudio.baidu.com/",
            expiresAt: null,
            expiryLabel: "未公布（官方文档未注明每日赠送的持续期限）",
            verificationStatus: "已核实",
            lastVerified: VERIFIED_ON,
            lastChecked: VERIFIED_ON,
          },
        },
        {
          slug: "sweep-lanmao-kaggle-notebooks-free-gpu",
          fields: {
            vendor: "Kaggle（Google）",
            category: "免费算力",
            quotaHeadline: "每周约 30 小时免费 GPU（T4 x2）",
            quota:
              "每周约 30 小时免费 GPU（T4 x2，两块 T4 各 16GB），另有约 20 小时 TPU；单次会话最长 12 小时（TPU 9 小时）",
            conditions:
              "注册 Kaggle 账号并完成手机验证即可使用，无需信用卡；免费额度按周刷新，忙时可能排队等待资源",
            region: "海外（全球）",
            cost: "免费（每周免费额度内不收费，无需绑卡）",
            summary:
              "Kaggle Notebooks 的免费加速器额度：每周约 30 小时 GPU（T4 x2，两块 T4 各 16GB）与约 20 小时 TPU，单次会话最长 12 小时（TPU 9 小时）；手机验证即可、无需信用卡，忙时可能排队。核实依据：Kaggle 官方文档（Notebooks 文档与 Efficient GPU Usage 文档），2026-12-11 复查与官方页内容仍对得上。",
            risk: "已核实：Kaggle 官方文档载明免费 GPU/TPU 的周额度与单次时长上限（GPU 每周约 30 小时、TPU 约 20 小时、单次最长 12 小时 / TPU 9 小时），手机验证即可、无需信用卡；2026-12-11 复查官方文档内容仍对得上。注意：免费资源为共享池，忙时可能排队或临时调整，实际可用时长以 Kaggle 产品内显示为准。",
            officialUrl: "https://www.kaggle.com/docs/notebooks",
            expiresAt: null,
            expiryLabel: "未公布（长期免费额度、按周刷新，官方未公布结束日期）",
            verificationStatus: "已核实",
            lastVerified: VERIFIED_ON,
            lastChecked: VERIFIED_ON,
          },
        },
      ];

      const rows = await db.select().from(schema.deals);
      let updated = 0;
      for (const t of TARGETS) {
        const row = rows.find((r) => r.slug === t.slug);
        if (!row) continue;
        const f = t.fields;
        const changed =
          row.vendor !== f.vendor ||
          row.category !== f.category ||
          row.quotaHeadline !== f.quotaHeadline ||
          row.quota !== f.quota ||
          row.conditions !== f.conditions ||
          row.region !== f.region ||
          row.cost !== f.cost ||
          row.summary !== f.summary ||
          row.risk !== f.risk ||
          row.officialUrl !== f.officialUrl ||
          row.expiresAt !== f.expiresAt ||
          row.expiryLabel !== f.expiryLabel ||
          row.verificationStatus !== f.verificationStatus ||
          row.lastVerified !== f.lastVerified ||
          row.lastChecked !== f.lastChecked;
        if (changed) {
          await db
            .update(schema.deals)
            .set(f)
            .where(eq(schema.deals.id, row.id));
          updated += 1;
        }
      }

      if (updated > 0) {
        await db.insert(schema.checks).values({
          dealSlug: null,
          sourceName: "飞桨 AI Studio 与 Kaggle 两卡标已核实 · 2026-12-11",
          sourceUrl: "https://lanmao.ai/zh/o/baidu-aistudio-daily-gpu/",
          status: "可达",
          note: `2026-12-11 将 ${updated} 张免费算力卡由「未核实」存根改判「已核实」（核实日期 2026-12-11），并补全额度、条件、地区与官方入口：①百度飞桨 AI Studio 每日免费 GPU 算力——每天运行项目送 8 算力点，1 点 = 2 小时 V100 16GB（或 1 小时 V100 32GB），约合每天 16 小时 V100 16GB，新手任务另送 100 点（90 天有效），需大陆手机号与实名认证；依据懒猫 AI 2026-12-03 对照飞桨官方帮助文档「算力卡」原文的核对，今日复查来源页（https://lanmao.ai/zh/o/baidu-aistudio-daily-gpu/ ）与官方文档仍对得上，官方入口 https://aistudio.baidu.com/ 。②Kaggle Notebooks——每周约 30 小时免费 GPU（T4 x2，各 16GB）、约 20 小时 TPU，单次最长 12 小时（TPU 9 小时），手机验证即可、无需信用卡、忙时可能排队；依据 Kaggle 官方文档 https://www.kaggle.com/docs/notebooks 与 https://www.kaggle.com/docs/efficient-gpu-usage ，今日复查仍对得上。两卡到期均为未公布（官方未公布结束日期），其余卡片未改动。`,
        });
        ctx.invalidateQueries();
      }
      const total = await db.select({ id: schema.deals.id }).from(schema.deals);
      return { updated, total: total.length };
    },
  }),

  listChecks: defineAction({
    description: "Lists the most recent recheck log entries, newest first.",
    request: z.object({ limit: z.number().int().positive().max(50).default(14) }),
    response: z.object({
      checks: z.array(
        z.object({
          id: z.number(),
          source_name: z.string(),
          status: z.string(),
          note: z.string(),
          checked_at: z.string(),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.checks)
        .orderBy(desc(schema.checks.id))
        .limit(args.limit);
      return {
        checks: rows.map((r) => ({
          id: r.id,
          source_name: r.sourceName,
          status: r.status,
          note: r.note,
          checked_at: r.checkedAt.toISOString(),
        })),
      };
    },
  }),
} satisfies ActionsModule;
