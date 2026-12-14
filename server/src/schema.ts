import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const deals = sqliteTable("deals", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  vendor: text("vendor").notNull(),
  summary: text("summary").notNull(),
  quota: text("quota").notNull(),
  conditions: text("conditions").notNull(),
  region: text("region").notNull(),
  cost: text("cost").notNull(),
  risk: text("risk").notNull(),
  category: text("category", {
    enum: ["大模型 API", "AI 应用试用", "云服务", "开发工具", "免费算力", "待分类"],
  }).notNull(),
  expiresAt: text("expires_at"), // YYYY-MM-DD or null
  expiryLabel: text("expiry_label").notNull(),
  verificationStatus: text("verification_status", {
    enum: ["已核实", "未核实", "部分核实"],
  }).notNull(),
  lifecycleStatus: text("lifecycle_status", {
    enum: ["在架", "已结束"],
  })
    .notNull()
    .default("在架"),
  quotaHeadline: text("quota_headline").notNull().default(""),
  sourceName: text("source_name").notNull(),
  sourceUrl: text("source_url").notNull(),
  officialUrl: text("official_url").notNull(),
  firstSeen: text("first_seen").notNull(), // YYYY-MM-DD board收录日
  lastVerified: text("last_verified"), // YYYY-MM-DD or null
  lastChecked: text("last_checked").notNull(), // YYYY-MM-DD
  scoreQuota: integer("score_quota"),
  scoreTrust: integer("score_trust"),
  scoreDifficulty: integer("score_difficulty"),
  scoreUtility: integer("score_utility"),
  scoreAudience: integer("score_audience"),
  scoreUrgency: integer("score_urgency"),
  scoreRisk: integer("score_risk"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const sweepSeen = sqliteTable("sweep_seen", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  sourceKey: text("source_key").notNull(), // lanmao | jidan | baipiaoji | aihot
  externalId: text("external_id").notNull(), // 来源内稳定标识（详情 slug / 工具 slug / 标题哈希）
  title: text("title").notNull(),
  sourceUrl: text("source_url").notNull(),
  disposition: text("disposition", { enum: ["added", "matched"] }).notNull(),
  matchedSlug: text("matched_slug"), // disposition=added 时为新卡 slug；matched 时为命中的既有卡 slug
  firstSeen: text("first_seen").notNull(), // YYYY-MM-DD 首次扫描发现日
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const checks = sqliteTable("checks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  dealSlug: text("deal_slug"),
  sourceName: text("source_name").notNull(),
  sourceUrl: text("source_url").notNull(),
  status: text("status").notNull(),
  note: text("note").notNull(),
  checkedAt: integer("checked_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
