import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api, type ApiResponse } from "./api";

type Deal = ApiResponse<typeof api, "listDeals">["deals"][number];

const CATEGORIES = ["全部", "大模型 API", "AI 应用试用", "云服务", "开发工具", "免费算力", "待分类"] as const;

const SCORE_DEFS: Array<{ key: keyof Deal; label: string; invert?: boolean }> = [
  { key: "score_quota", label: "额度" },
  { key: "score_trust", label: "可信度" },
  { key: "score_difficulty", label: "领取难度", invert: true },
  { key: "score_utility", label: "实用性" },
  { key: "score_audience", label: "适用人群" },
  { key: "score_urgency", label: "紧迫性" },
  { key: "score_risk", label: "风险", invert: true },
];

const VENDOR_COLORS: Record<string, string> = {
  "qiniu-conatus-free": "#ea580c",
  "zcode-new-user-trial": "#dc2626",
  "openrouter-crouton-alpha": "#db2777",
};
const FALLBACK_COLORS = ["#0d9488", "#7c3aed", "#2563eb", "#b45309", "#15803d"];

function vendorColor(deal: Deal): string {
  const known = VENDOR_COLORS[deal.slug];
  if (known) return known;
  let h = 0;
  for (let i = 0; i < deal.slug.length; i++) h = (h * 31 + deal.slug.charCodeAt(i)) % 997;
  return FALLBACK_COLORS[h % FALLBACK_COLORS.length] ?? "#0d9488";
}

function vendorInitial(deal: Deal): string {
  const v = deal.vendor.replace(/^OpenRouter · /, "").trim();
  return (v.charAt(0) || deal.title.charAt(0) || "?").toUpperCase();
}

function daysUntil(dateStr: string, today: string): number {
  const a = new Date(`${dateStr}T00:00:00`);
  const b = new Date(`${today}T00:00:00`);
  return Math.round((a.getTime() - b.getTime()) / 86400000);
}

function isEnded(deal: Deal, today: string): boolean {
  if (deal.lifecycle_status === "已结束") return true;
  if (deal.expires_at && daysUntil(deal.expires_at, today) < 0) return true;
  return false;
}

/** 综合分 /100：由既有七维派生。正向维度取原值，难度/风险反向（6−原值）；可用维度少于 4 项返回 null。 */
function totalScore(deal: Deal): number | null {
  const parts: Array<number | null> = SCORE_DEFS.map((s) => {
    const v = deal[s.key] as number | null;
    if (v == null) return null;
    return s.invert ? 6 - v : v;
  });
  const avail = parts.filter((p): p is number => p != null);
  if (avail.length < 4) return null;
  const sum = avail.reduce((a, b) => a + b, 0);
  return Math.round((sum / (avail.length * 5)) * 100);
}

function shortRegion(region: string): string {
  if (region.includes("中国大陆") || region.includes("国内")) return "国内直连";
  if (region.startsWith("全球")) return "全球";
  if (region.includes("海外")) return "海外";
  return region.length > 6 ? region.slice(0, 6) : region;
}

type RegionGroup = "国内" | "国外" | "全球" | "待核实";

/** 按卡片已有的适用地区字段归类：含国内/中国大陆 → 国内；含海外/境外 → 国外；全球 → 全球；其余（如存根的「待核实」）→ 待核实。 */
function regionGroup(deal: Deal): RegionGroup {
  const r = deal.region;
  if (r.includes("国内") || r.includes("中国大陆") || r.includes("大陆")) return "国内";
  if (r.includes("海外") || r.includes("境外")) return "国外";
  if (r.includes("全球")) return "全球";
  return "待核实";
}

const REGION_GROUPS: Array<{ key: RegionGroup; label: string; hint: string }> = [
  { key: "国内", label: "国内", hint: "国内直连 · 大陆可用" },
  { key: "国外", label: "国外", hint: "海外服务 · 可能需海外网络" },
  { key: "全球", label: "全球", hint: "全球可用 · 不分地区" },
  { key: "待核实", label: "待核实", hint: "地区未确认 · 多为扫新存根" },
];

function costTag(deal: Deal): string {
  if (deal.lifecycle_status === "已结束") return "已结束";
  if (deal.cost.startsWith("免费")) return "真正免费";
  if (deal.title.includes("试用") || deal.title.includes("体验")) return "免费试用";
  return "免费额度";
}

function thresholdTag(deal: Deal): string {
  // 扫新存根（仍未核实）才显示「待核实」；扫新来源但已转正核实的卡按真实领取条件派生。
  if (deal.slug.startsWith("sweep-") && deal.verification_status === "未核实") return "门槛：待核实";
  const c = deal.conditions;
  if (c.includes("未提实名") || c.includes("未见实名") || c.includes("未写实名")) return "门槛：官方未提实名";
  if (c.includes("实名")) return "门槛：需实名认证";
  if (c.includes("新用户")) return "门槛：新用户";
  if (c.includes("手机验证")) return "门槛：手机验证";
  if (c.includes("免绑卡") || c.includes("无需信用卡")) return "门槛：免绑卡";
  if (c.includes("不可领取")) return "门槛：已不可领取";
  if (c.includes("注册")) return "门槛：邮箱注册";
  return "门槛：见详情";
}

function ScoreDots({ value, invert }: { value: number | null; invert?: boolean }) {
  if (value == null) return <span className="mono text-xs text-[var(--dim2)]">—</span>;
  return (
    <span className="inline-flex items-center gap-[3px]" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="inline-block h-[7px] w-[7px] rounded-full"
          style={{
            background:
              i <= value
                ? invert
                  ? value >= 4
                    ? "var(--danger)"
                    : "var(--warn)"
                  : "var(--accent)"
                : "var(--border)",
          }}
        />
      ))}
      <span className="mono ml-1 text-xs text-[var(--dim)]">{value}</span>
    </span>
  );
}

function DealCard({ deal, today, newestDate }: { deal: Deal; today: string; newestDate: string }) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [recheckMsg, setRecheckMsg] = useState<string | null>(null);
  const recheck = useMutation({
    mutationFn: async () => await api.recheckDeal({ slug: deal.slug }),
    onSuccess: (res) => {
      setRecheckMsg(
        res.matched
          ? res.note
          : `${res.note}${res.preserved_last_verified ? `（最后核实时间保留：${res.last_verified}）` : ""}`,
      );
      void queryClient.invalidateQueries({ queryKey: ["deals"] });
      void queryClient.invalidateQueries({ queryKey: ["checks"] });
    },
    onError: () => setRecheckMsg("复查请求失败，卡片数据未改动，最后核实时间保留。"),
  });
  const ended = isEnded(deal, today);
  const verified = deal.verification_status === "已核实";
  const partial = deal.verification_status === "部分核实";
  const days = deal.expires_at ? daysUntil(deal.expires_at, today) : null;
  const total = totalScore(deal);
  const isNew = deal.first_seen === newestDate && !ended;

  let expiryLine: string;
  let expiryColor = "var(--dim)";
  if (ended) {
    expiryLine = `已结束 · ${deal.expiry_label.replace(/^已结束 · /, "")}`;
    expiryColor = "var(--danger)";
  } else if (days != null) {
    expiryLine = days === 0 ? `今天到期 · ${deal.expires_at}` : `${days} 天后到期 · ${deal.expires_at}`;
    expiryColor = days <= 30 ? "var(--warn)" : "var(--dim)";
  } else if (deal.slug === "zcode-new-user-trial") {
    expiryLine = "限时 5 天 · 自首次使用起算";
    expiryColor = "var(--warn)";
  } else if (deal.slug === "xiaomi-mimo-tts-free") {
    expiryLine = "限时免费 · 截止日期未公布";
    expiryColor = "var(--warn)";
  } else if (deal.slug.startsWith("sweep-") && deal.verification_status === "未核实") {
    expiryLine = "自动扫新发现 · 待核实（到期未确认）";
    expiryColor = "var(--warn)";
  } else {
    expiryLine = "常驻免费 · 到期未公布";
  }

  return (
    <article
      className="flex flex-col rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4"
      style={ended ? { opacity: 0.82 } : undefined}
      aria-label={deal.title}
    >
      {/* 头：图标 + 标题 + 状态 */}
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg font-bold text-white"
          style={{ background: vendorColor(deal) }}
        >
          {vendorInitial(deal)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="clamp-2 text-[15px] font-bold leading-snug text-[var(--text)]">{deal.title}</h3>
          <p className="mt-0.5 truncate text-xs text-[var(--dim)]">
            {deal.vendor} · {deal.category}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          {ended ? (
            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ color: "var(--danger)", border: "1px solid var(--danger)" }}>
              已结束
            </span>
          ) : isNew ? (
            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ color: "var(--accent)", background: "var(--accent-dim)" }}>
              今日新上
            </span>
          ) : null}
          <span className="text-[11px] font-medium" style={{ color: verified ? "var(--accent)" : "var(--warn)" }}>
            {verified ? "✓ 已核实" : partial ? "◐ 部分核实" : "⚠ 未核实"}
          </span>
        </div>
      </div>

      {/* 大字额度 */}
      <p className="mt-3 text-[22px] font-extrabold leading-tight tracking-tight text-[var(--text)]">
        {deal.quota_headline || deal.quota}
      </p>
      <p className="clamp-3 mt-1.5 text-[13px] leading-relaxed text-[var(--dim)]">{deal.summary}</p>

      {/* 标签 */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span
          className="rounded-md px-2 py-1 text-[11px] font-semibold"
          style={
            regionGroup(deal) === "国内"
              ? { color: "var(--accent)", background: "var(--accent-dim)" }
              : regionGroup(deal) === "国外"
                ? { color: "var(--warn)", border: "1px solid var(--warn)" }
                : { color: "var(--dim)", background: "var(--surface2)" }
          }
        >
          {regionGroup(deal) === "国内" ? "国内" : regionGroup(deal) === "国外" ? "国外" : shortRegion(deal.region)}
        </span>
        {[deal.category, costTag(deal), thresholdTag(deal)].map((t) => (
          <span key={t} className="rounded-md bg-[var(--surface2)] px-2 py-1 text-[11px] text-[var(--dim)]">
            {t}
          </span>
        ))}
      </div>

      {/* 展开详情 */}
      {open && (
        <div className="mt-3 border-t border-[var(--border)] pt-3">
          <dl className="grid grid-cols-1 gap-2.5 text-[13px] leading-relaxed">
            <div>
              <dt className="text-[11px] font-medium text-[var(--dim2)]">免费额度（全文）</dt>
              <dd className="mt-0.5 text-[var(--text)]">{deal.quota}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-[var(--dim2)]">领取条件</dt>
              <dd className="mt-0.5 text-[var(--text)]">{deal.conditions}</dd>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <dt className="text-[11px] font-medium text-[var(--dim2)]">适用地区</dt>
                <dd className="mt-0.5 text-[var(--text)]">{deal.region}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[var(--dim2)]">到期时间</dt>
                <dd className="mono mt-0.5 text-[var(--text)]">{deal.expiry_label}</dd>
              </div>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-[var(--dim2)]">成本</dt>
              <dd className="mt-0.5 text-[var(--text)]">{deal.cost}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-[var(--dim2)]">风险提示</dt>
              <dd className="mt-0.5 text-[var(--text)]">{deal.risk}</dd>
            </div>
          </dl>
          <div className="mt-3">
            <span className="text-[11px] font-medium text-[var(--dim2)]">
              七项评分（1–5，编辑评估；综合分由七维派生，难度/风险反向计分）
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {SCORE_DEFS.map((s) => (
                <div key={s.key} className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--dim)]">{s.label}</span>
                  <ScoreDots value={deal[s.key] as number | null} invert={s.invert} />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
            来源：
            <a href={deal.source_url} target="_blank" rel="noopener noreferrer" className="font-medium underline decoration-dotted underline-offset-2" style={{ color: "var(--accent)" }}>
              {deal.source_name}
            </a>
            <span className="mono"> · 最后核实 {deal.last_verified ?? "尚未核实"} · 最近复查 {deal.last_checked}</span>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => recheck.mutate()}
              disabled={recheck.isPending}
              className="min-h-9 rounded-full px-3.5 text-[13px] font-bold disabled:opacity-60"
              style={{ background: "var(--accent)", color: "var(--on-accent)" }}
              aria-label={`复查此卡（按四源与官方页）：${deal.title}`}
            >
              ⟳ {recheck.isPending ? "复查中…" : "复查此卡"}
            </button>
            <span className="text-xs text-[var(--dim2)]">对不上时保留最后核实时间，不覆盖</span>
          </div>
          {recheckMsg && (
            <p className="mt-2 text-xs leading-relaxed" role="status" style={{ color: "var(--accent)" }}>
              {recheckMsg}
            </p>
          )}
        </div>
      )}

      {/* 底部：到期 + 评分 + 按钮 */}
      <div className="mt-auto pt-3">
        <div className="border-t border-[var(--border)] pt-2.5">
          <p className="mono text-xs font-semibold" style={{ color: expiryColor }}>
            ⏰ {expiryLine}
          </p>
          <p className="mono mt-1 text-[11px] text-[var(--dim2)]">
            上架 {deal.first_seen} · 评分 {total != null ? `${total}/100` : "—（维度不足）"}
          </p>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={`${open ? "收起" : "展开"}详情：${deal.title}`}
            className="min-h-10 rounded-full px-3 text-[13px] font-medium text-[var(--dim)]"
          >
            详情 {open ? "▴" : "▾"} · 七项评分
          </button>
          {ended ? (
            <a
              href={deal.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex min-h-10 items-center rounded-full border px-4 text-[13px] font-semibold"
              style={{ borderColor: "var(--border)", color: "var(--dim)" }}
              aria-label={`查看官方说明（已结束）：${deal.title}`}
            >
              查看官方说明 →
            </a>
          ) : verified || partial ? (
            <a
              href={deal.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex min-h-10 items-center rounded-full bg-white px-4 text-[13px] font-bold text-black"
              aria-label={`去领取（官方页${partial ? "，本卡为部分核实，未确认细节见风险提示" : ""}）：${deal.title}`}
            >
              去领取 →
            </a>
          ) : (
            <span
              className="ml-auto inline-flex min-h-10 items-center rounded-full border px-4 text-[13px] font-medium"
              style={{ borderColor: "var(--border)", color: "var(--dim2)" }}
              aria-label={`官方领取入口待核实：${deal.title}`}
            >
              官方入口待核实
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

type ViewTab = "全部在架" | "今日新上" | "即将到期" | "已结束归档";
const VIEW_TABS: ViewTab[] = ["全部在架", "今日新上", "即将到期", "已结束归档"];

export function App() {
  const queryClient = useQueryClient();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("全部");
  const [view, setView] = useState<ViewTab>("全部在架");
  const [verifyFilter, setVerifyFilter] = useState<string>("全部核实状态");
  const [regionFilter, setRegionFilter] = useState<string>("全部地区");
  const [sortMode, setSortMode] = useState<string>("expiry");
  const [refreshMsg, setRefreshMsg] = useState<string | null>(null);

  const board = useQuery({ queryKey: ["deals"], queryFn: () => api.listDeals({}) });
  const checks = useQuery({ queryKey: ["checks"], queryFn: () => api.listChecks({ limit: 14 }) });

  const refresh = useMutation({
    mutationFn: async () => await api.refreshDeals({}),
    onSuccess: (res) => {
      const bad = res.probes.filter((p) => p.status !== "可达").length;
      setRefreshMsg(
        bad === 0
          ? `复查完成（${res.checked_at.slice(0, 10)}）：全部来源可达，结论已写入日志。`
          : `复查完成：${bad} 个来源异常，详见下方复查日志；异常来源未更新核实日期。`,
      );
      void queryClient.invalidateQueries({ queryKey: ["deals"] });
      void queryClient.invalidateQueries({ queryKey: ["checks"] });
    },
    onError: () => setRefreshMsg("复查请求失败，请稍后再试；看板数据未改动。"),
  });

  const [sweepMsg, setSweepMsg] = useState<string | null>(null);
  const sweep = useMutation({
    mutationFn: async () => await api.sweepNewDeals({}),
    onSuccess: (res) => {
      setSweepMsg(
        `扫新完成：本轮新上架未核实存根 ${res.added} 条，判为与既有卡重复 ${res.matched} 条，已登记跳过 ${res.skipped_seen} 条；看板共 ${res.total} 条。`,
      );
      void queryClient.invalidateQueries({ queryKey: ["deals"] });
      void queryClient.invalidateQueries({ queryKey: ["checks"] });
    },
    onError: () => setSweepMsg("扫新请求失败，请稍后再试；看板数据未改动。"),
  });

  const deals = board.data?.deals ?? [];
  const today = board.data?.today ?? "2026-11-12";

  const active = useMemo(() => deals.filter((d) => !isEnded(d, today)), [deals, today]);
  const endedList = useMemo(() => deals.filter((d) => isEnded(d, today)), [deals, today]);
  const newestDate = useMemo(
    () => deals.reduce<string>((acc, d) => (d.first_seen > acc ? d.first_seen : acc), ""),
    [deals],
  );
  const todayNew = useMemo(() => active.filter((d) => d.first_seen === today), [active, today]);
  const freshByNewest = useMemo(() => active.filter((d) => d.first_seen === newestDate), [active, newestDate]);
  const expiring = useMemo(
    () =>
      active.filter((d) => {
        if (!d.expires_at) return false;
        const days = daysUntil(d.expires_at, today);
        return days >= 0 && days <= 30;
      }),
    [active, today],
  );
  const nextExpiry = useMemo(() => {
    const dated = active
      .filter((d) => d.expires_at && daysUntil(d.expires_at as string, today) >= 0)
      .sort((a, b) => (a.expires_at as string).localeCompare(b.expires_at as string));
    return dated[0] ?? null;
  }, [active, today]);
  const verifiedCount = deals.filter((d) => d.verification_status === "已核实").length;
  const partialCount = deals.filter((d) => d.verification_status === "部分核实").length;

  const sortDeals = (list: Deal[]): Deal[] => {
    const copy = [...list];
    if (sortMode === "score") {
      copy.sort((a, b) => (totalScore(b) ?? -1) - (totalScore(a) ?? -1));
      return copy;
    }
    copy.sort((a, b) => {
      if (a.expires_at && b.expires_at) return a.expires_at.localeCompare(b.expires_at);
      if (a.expires_at) return -1;
      if (b.expires_at) return 1;
      return a.id - b.id;
    });
    return copy;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let base: Deal[];
    if (q) base = deals;
    else if (view === "已结束归档") base = endedList;
    else if (view === "今日新上") base = todayNew;
    else if (view === "即将到期") base = expiring;
    else base = active;
    const out = base.filter((d) => {
      if (category !== "全部" && d.category !== category) return false;
      if (verifyFilter === "已核实" && d.verification_status !== "已核实") return false;
      if (verifyFilter === "部分核实" && d.verification_status !== "部分核实") return false;
      if (verifyFilter === "未核实" && d.verification_status !== "未核实") return false;
      if (regionFilter !== "全部地区" && regionGroup(d) !== regionFilter) return false;
      if (!q) return true;
      const hay = [d.title, d.vendor, d.summary, d.quota, d.quota_headline, d.conditions, d.category, d.region]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    });
    return sortDeals(out);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deals, active, endedList, todayNew, expiring, query, category, view, verifyFilter, regionFilter, sortMode, today]);

  const searching = query.trim() !== "" || category !== "全部" || verifyFilter !== "全部核实状态" || regionFilter !== "全部地区" || view !== "全部在架";
  const catCount = (c: string) => (c === "全部" ? active.length : active.filter((d) => d.category === c).length);
  const regionCounts = useMemo(() => {
    const counts: Record<RegionGroup, { total: number; verified: number }> = {
      国内: { total: 0, verified: 0 },
      国外: { total: 0, verified: 0 },
      全球: { total: 0, verified: 0 },
      待核实: { total: 0, verified: 0 },
    };
    for (const d of active) {
      const g = regionGroup(d);
      counts[g].total += 1;
      if (d.verification_status === "已核实" || d.verification_status === "部分核实") counts[g].verified += 1;
    }
    return counts;
  }, [active]);

  const stats: Array<{ value: string; label: string; sub: string; accent?: boolean }> = [
    { value: String(active.length), label: "当前在架额度", sub: "过期自动下架" },
    { value: String(todayNew.length), label: "今日新上", sub: `${today} 收录` },
    { value: String(expiring.length), label: "30 天内到期", sub: expiring.length === 0 ? "暂无临期额度" : "按到期排序优先处理" },
    {
      value: nextExpiry?.expires_at ? `${daysUntil(nextExpiry.expires_at, today)} 天` : "—",
      label: "下一到期倒计时",
      sub: nextExpiry ? `${nextExpiry.title} · ${nextExpiry.expires_at}` : "暂无已公布到期日",
      accent: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      {/* 顶栏 */}
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
          <span className="inline-flex items-center gap-2 text-sm font-bold">
            <span aria-hidden className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[13px] text-black" style={{ background: "var(--accent)" }}>
              ◎
            </span>
            免费额度雷达
          </span>
          <span className="ml-auto hidden text-xs text-[var(--dim)] sm:block">只认四源 + 厂商官方页 · 每天核实一次</span>
          <button
            type="button"
            onClick={() => refresh.mutate()}
            disabled={refresh.isPending}
            className="min-h-9 rounded-full px-3.5 text-[13px] font-bold disabled:opacity-60"
            style={{ background: "var(--accent)", color: "var(--on-accent)" }}
            aria-label="立即更新：复查全部来源"
          >
            ⟳ {refresh.isPending ? "更新中…" : "立即更新"}
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-12">
        {/* Hero */}
        <div className="flex flex-col gap-4 pt-6 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-widest" style={{ color: "var(--accent)" }}>
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
              RADAR · 每日刷新
            </p>
            <h1 className="mt-2 text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
              免费额度<span style={{ color: "var(--accent)" }}>雷达</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--dim)]">
              只盯一件事：哪里有免费额度、什么时候过期。今日新上、即将到期、常驻免费分开看，点进去就能领，不用自己到处翻。查不到官方依据的标「未核实」，到期没公布的写「未公布」，已结束的直接归档、不再冒充可领。
            </p>
            <p className="mono mt-2 text-xs text-[var(--dim2)]">
              在册 {deals.length} 条 · 在架 {active.length} 条 · 已核实 {verifiedCount} 条{partialCount > 0 ? ` · 部分核实 ${partialCount} 条` : ""}
              {board.data?.last_check_at ? ` · 最近复查 ${board.data.last_check_at.slice(0, 10)}` : ""}
            </p>
          </div>
          <aside aria-label="快照" className="shrink-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 md:w-72">
            <p className="mono text-xs font-bold tracking-wide text-[var(--dim)]">
              快照 · {today}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--dim)]">
              懒猫 AI、AIHot、赛博鸡蛋、白嫖计四源 + 厂商官方页对齐后上架；过期自动下架，领取前以官方页为准。
            </p>
            {nextExpiry?.expires_at && (
              <p className="mono mt-2 text-xs" style={{ color: "var(--warn)" }}>
                ⏰ 最近到期：{nextExpiry.title}（{daysUntil(nextExpiry.expires_at, today)} 天后 · {nextExpiry.expires_at}）
              </p>
            )}
          </aside>
        </div>

        {/* 统计行 */}
        <section aria-label="总览统计" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5">
              <div className="mono text-[28px] font-bold leading-none" style={s.accent ? { color: "var(--warn)" } : undefined}>
                {s.value}
              </div>
              <div className="mt-1.5 text-[13px] font-medium text-[var(--text)]">{s.label}</div>
              <div className="truncate text-xs" style={{ color: "var(--accent)" }} title={s.sub}>
                {s.sub}
              </div>
            </div>
          ))}
        </section>

        {/* 国内 / 国外 */}
        <section aria-label="按地区区分" className="mt-6">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold">国内 / 国外</h2>
            <span className="mono text-xs text-[var(--dim)]">按适用地区分开看 · 点任意一块筛选下方列表</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-5" role="group" aria-label="地区筛选">
            <button
              type="button"
              onClick={() => setRegionFilter("全部地区")}
              aria-pressed={regionFilter === "全部地区"}
              className="rounded-[var(--radius)] border px-4 py-3.5 text-left"
              style={
                regionFilter === "全部地区"
                  ? { borderColor: "var(--accent)", background: "var(--accent-dim)" }
                  : { borderColor: "var(--border)", background: "var(--surface)" }
              }
            >
              <div className="mono text-[28px] font-bold leading-none">{active.length}</div>
              <div className="mt-1.5 text-[13px] font-medium">全部地区</div>
              <div className="truncate text-xs text-[var(--dim)]">在架额度合计</div>
            </button>
            {REGION_GROUPS.map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => setRegionFilter(regionFilter === g.key ? "全部地区" : g.key)}
                aria-pressed={regionFilter === g.key}
                aria-label={`只看${g.label}额度`}
                className="rounded-[var(--radius)] border px-4 py-3.5 text-left"
                style={
                  regionFilter === g.key
                    ? { borderColor: "var(--accent)", background: "var(--accent-dim)" }
                    : { borderColor: "var(--border)", background: "var(--surface)" }
                }
              >
                <div className="mono text-[28px] font-bold leading-none" style={g.key === "国外" ? { color: "var(--warn)" } : g.key === "国内" ? { color: "var(--accent)" } : undefined}>
                  {regionCounts[g.key].total}
                </div>
                <div className="mt-1.5 text-[13px] font-medium">{g.label}</div>
                <div className="truncate text-xs text-[var(--dim)]" title={g.hint}>
                  {g.hint} · 已核实 {regionCounts[g.key].verified}
                </div>
              </button>
            ))}
          </div>
          {regionFilter !== "全部地区" && (
            <p className="mt-2 text-xs text-[var(--dim)]" role="status">
              正在只看「{regionFilter}」额度（在架 {regionCounts[regionFilter as RegionGroup].total} 条）；再点一次该块或点「全部地区」恢复。
              {regionFilter === "待核实" ? "这类多为每日扫新上架的存根，地区字段尚未逐条核实，核实后会归入国内 / 国外 / 全球。" : ""}
            </p>
          )}
        </section>

        {/* 搜索 + 排序 */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="deal-search" className="sr-only">
            按关键词搜索情报
          </label>
          <input
            id="deal-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜平台、额度、用途… 比如 Conatus、GLM、实名"
            className="min-h-11 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-sm text-[var(--text)] outline-none placeholder:text-[var(--dim2)] focus:border-[var(--accent)]"
          />
          <label htmlFor="deal-sort" className="sr-only">
            排序方式
          </label>
          <select
            id="deal-sort"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value)}
            className="min-h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]"
            aria-label="排序方式"
          >
            <option value="expiry">按到期：近 → 远</option>
            <option value="score">按综合评分：高 → 低</option>
          </select>
        </div>

        {/* 分类 pills */}
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="分类筛选">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className="min-h-9 rounded-full px-3.5 text-[13px] font-medium"
              style={
                category === c
                  ? { background: "var(--text)", color: "var(--bg)" }
                  : { background: "var(--surface)", color: "var(--dim)", border: "1px solid var(--border)" }
              }
            >
              {c === "全部" ? "全部" : `${c} ${catCount(c)}`}
            </button>
          ))}
        </div>

        {/* 视图 tabs + 核实筛选 */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="视图筛选">
            {VIEW_TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setView(t)}
                aria-pressed={view === t}
                className="min-h-9 rounded-full px-3 text-[13px] font-medium"
                style={
                  view === t
                    ? { color: "var(--accent)", border: "1px solid var(--accent)", background: "var(--accent-dim)" }
                    : { color: "var(--dim)", border: "1px solid var(--border)", background: "transparent" }
                }
              >
                {t}
                {t === "已结束归档" && endedList.length > 0 ? ` (${endedList.length})` : ""}
                {t === "今日新上" ? ` (${todayNew.length})` : ""}
              </button>
            ))}
          </div>
          <label htmlFor="verify-filter" className="sr-only">
            核实状态筛选
          </label>
          <select
            id="verify-filter"
            value={verifyFilter}
            onChange={(e) => setVerifyFilter(e.target.value)}
            className="ml-auto min-h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-[13px] text-[var(--dim)]"
            aria-label="核实状态筛选"
          >
            <option>全部核实状态</option>
            <option>已核实</option>
            <option>部分核实</option>
            <option>未核实</option>
          </select>
        </div>

        {board.isPending && <p className="mt-10 text-sm text-[var(--dim)]">正在加载情报…</p>}
        {board.error && (
          <p className="mt-10 text-sm" style={{ color: "var(--danger)" }}>
            情报加载失败，请稍后再打开。
          </p>
        )}
        {refreshMsg && (
          <p className="mt-4 text-sm" role="status" style={{ color: "var(--accent)" }}>
            {refreshMsg}
          </p>
        )}

        {/* 筛选结果模式 */}
        {board.data && searching && (
          <section aria-label="筛选结果" className="mt-7">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-bold">
                {view === "已结束归档" ? "已结束归档" : regionFilter !== "全部地区" ? `${regionFilter}额度` : "筛选结果"}
              </h2>
              <span className="mono text-xs text-[var(--dim)]">共 {filtered.length} 条 · {sortMode === "score" ? "按综合评分排序" : "按到期排序"}</span>
            </div>
            {filtered.length === 0 ? (
              <p className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--dim)]">
                没有符合当前条件的情报。换个关键词，或切回「全部在架」/「全部地区」试试。
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((d) => (
                  <DealCard key={d.id} deal={d} today={today} newestDate={newestDate} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* 默认三段式 */}
        {board.data && !searching && (
          <>
            <section aria-label="今日新上" className="mt-7">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-bold">今日新上</h2>
                <span className="mono text-xs text-[var(--dim)]">{todayNew.length > 0 ? `${today} 收录 · ${todayNew.length} 条` : `最近收录 ${newestDate} · ${freshByNewest.length} 条`}</span>
              </div>
              {freshByNewest.length === 0 ? (
                <p className="mt-3 text-sm text-[var(--dim)]">暂无新收录。</p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {(todayNew.length > 0 ? todayNew : freshByNewest).map((d) => (
                    <DealCard key={d.id} deal={d} today={today} newestDate={newestDate} />
                  ))}
                </div>
              )}
              {todayNew.length === 0 && freshByNewest.length > 0 && (
                <p className="mt-2 text-xs text-[var(--dim2)]">今天暂无新上架；上方为最近一次收录（{newestDate}）的在架条目。</p>
              )}
            </section>

            <section aria-label="即将到期" className="mt-9">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-bold">即将到期</h2>
                <span className="mono text-xs text-[var(--dim)]">30 天内 · 按到期时间排序</span>
              </div>
              {expiring.length === 0 ? (
                <p className="mt-3 text-sm text-[var(--dim)]">30 天内没有到期的在架情报；无固定到期日的条目见下方分类情报。</p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {sortDeals(expiring).map((d) => (
                    <DealCard key={d.id} deal={d} today={today} newestDate={newestDate} />
                  ))}
                </div>
              )}
            </section>

            <section aria-label="分类情报" className="mt-9">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-bold">分类情报 · 全部在架额度</h2>
                <span className="mono text-xs text-[var(--dim)]">共 {active.length} 条 · {sortMode === "score" ? "按综合评分排序" : "按到期排序"}</span>
              </div>
              {CATEGORIES.slice(1).map((c) => {
                const inCat = sortDeals(active.filter((d) => d.category === c));
                if (inCat.length === 0) return null;
                return (
                  <div key={c} className="mt-5">
                    <h3 className="text-sm font-semibold text-[var(--dim)]">
                      {c} · {inCat.length} 条
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {inCat.map((d) => (
                        <DealCard key={d.id} deal={d} today={today} newestDate={newestDate} />
                      ))}
                    </div>
                  </div>
                );
              })}
              {active.length === 0 && <p className="mt-3 text-sm text-[var(--dim)]">当前没有在架额度。</p>}
            </section>

            {endedList.length > 0 && (
              <section aria-label="已结束归档" className="mt-9">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-lg font-bold text-[var(--dim)]">已结束归档</h2>
                  <span className="mono text-xs text-[var(--dim)]">{endedList.length} 条 · 不可再领取，仅保留官方依据</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {endedList.map((d) => (
                    <DealCard key={d.id} deal={d} today={today} newestDate={newestDate} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* 自动复查 */}
        <section aria-label="自动复查" className="mt-12 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
          <h2 className="text-base font-bold">自动复查</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">
            目前支持：每天自动重抓四个指定来源（懒猫 AI 全量表、AIHot 羊毛页、赛博鸡蛋条目页、白嫖计
            limits.json）与厂商官方页（七牛云活动页、ZCode 官方文档、OpenRouter 官方隐身页、小米 MiMo 官方定价页），比对关键额度字样与页面存活状态。只有内容仍对得上时才更新「最后核实日期」；抓取失败只记日志、不改核实日期。每张卡展开详情也可点「复查此卡」单独复查该条，规则相同：对不上时保留最后一次核实时间。复查暂不支持自动改写额度数字——发现变化会在日志里标注「需人工复核」；新条目的自动发现由下方每日扫新负责。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            2026-11-12 已把 AIHot 羊毛页的完整卡册（56 张：每天都能领 15 / 每月都能领 11 / 其他福利
            30）逐卡读出并补录：其中 ZCode 与原有条目重复不新增，其余 55 条已上架，且 55
            条已全部逐条打开厂商官方页核查完毕：35 条核实通过标「已核实」（含 Cloudflare、ElevenLabs、魔搭、LiveKit、Rime、Zed
            两条、OpenCode、硅基流动免费模型、百炼新人、腾讯云 ADP、EdgeOne Makers、SoMark、AutoClaw、华为码道、Hy4、百灵三条、ERNIE、超算 1000 万、TokenHub、TRAE 国内版月赠、果办、秒悟两条、小浣熊、ACE
            Music、讯飞 AStudio 两条、Qoder 两条、WorkBuddy 体验版、Drex
            两条），另有 3 条官方只证实了一部分、标「部分核实」（硅基流动 ¥16 赠金——官方未写实名券口径与截止日；StepAudio
            3——官方定价页未逐一点名「四款」预览模型；MiniMax Code 每日积分——官方 FAQ 只说新用户每天获 400 积分、未提「签到」），未确认点都写在各卡风险提示里；其余 17 条查过官方页未获确认、保持「未核实」，结论已写进各卡摘要与风险提示。核实时按官方口径纠正了多处：AutoClaw／华为码道／Hy4
            官方到期均为 2026-11-15、StepAudio 3 免费实际到 2026-11-23 12:00（2026-12-06 复核更正）；TokenHub 与超算互联网的额度有效期是「自领取起
            1 年／30 天」而非到 12-31；百炼官方已移除 209 个模型的新用户免费额度；魔搭 200
            魔粒是每日登录奖励、绑阿里云另得 50；秒悟 5000 是注册赠送而非首月分期；硅基流动 16
            元赠金官方未载明实名口径与截止日，到期已改回「未公布」。未获确认的 17 条主要是：官方口径不同或冲突（千帆
            20 元券、火山方舟「4 款」、百炼学生 300 元、超算 1 亿、腾讯 ima 50 算力、TRAE
            两条）、只有用户帖或媒体说法（WPS 灵犀签到、DeepSeek Harness 6 元、MiniCPM-OCR），或活动只在客户端内、无公开官方页（豆包两条、WorkBuddy
            每日与 Buddy One、MiniMax 免费 10 张、书生·端砚）。点「复查此卡」也不会仅凭来源页存活就转已核实。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            2026-12-06 全量官方复核（42 张已核实/部分核实卡逐一打开厂商官方页）：七牛云 Conatus 官方延期，到期改至
            2026-12-31 23:59；华为果办免费版更正为每日登录 50 积分（100 是畅享版/优享版）；ACE Music 免费档更正为每天
            4 首歌；MiniMax Code 改为「新用户每天自动获 400 积分」；Qoder 加注自 2026-11-19 10:00 起仅 Pro
            试用或付费个人版可领、免费用户不可领；华为码道、AutoClaw、Hy4、StepAudio 3 与蚂蚁百灵 Ling-3.2-flash
            的免费均已结束并归档（百灵现价 ¥2.00/1M 输入、¥6.00/1M 输出）；OpenCode 重写为 DeepSeek V4.1 Flash Free
            等限时免费模型（MiniMax 已收费、LongCat-2.0 已于 2026-11-22 下线）；小米 MiMo TTS 官方入口换为仍能打开的官方静态定价文档，TTS
            三款仍限时免费、到期仍未公布；另补记 Drex 注册金 3 个月、百灵 20 元券 60 天、百炼各模型额度 90
            天三处有效期。其余已核实/部分核实卡与官方页一致，未改动。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            每日自动扫新（约 09:30，在 09:49 复查之前）：把四个来源的全量清单（懒猫 AI 全量表、AIHot
            羊毛页、赛博鸡蛋免费额度分类、白嫖计 limits.json）与看板逐条比对，新出现的条目先以「未核实」存根上架——只写标题、来源链接和首次发现日期，不预填额度、到期和评分，也不挂领取按钮，等逐条核实后再转正；判为与既有卡重复的只登记、不重复上架。如实说明两点：短命活动可能在两次每日扫描之间开始并结束，扫新不保证时效；四个来源都没有收录的优惠仍然抓不到，本看板不承诺零漏网。
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => refresh.mutate()}
              disabled={refresh.isPending}
              className="min-h-11 rounded-lg px-4 text-sm font-bold disabled:opacity-60"
              style={{ background: "var(--accent)", color: "var(--on-accent)" }}
              aria-label="立即复查全部来源"
            >
              {refresh.isPending ? "复查中…" : "立即复查"}
            </button>
            <button
              type="button"
              onClick={() => sweep.mutate()}
              disabled={sweep.isPending}
              className="min-h-11 rounded-lg px-4 text-sm font-bold disabled:opacity-60"
              style={{ background: "var(--accent)", color: "var(--on-accent)" }}
              aria-label="立即扫新：比对四源全量清单并上架新条目"
            >
              {sweep.isPending ? "扫新中…" : "立即扫新"}
            </button>
          </div>
          {sweepMsg && (
            <p className="mt-2 text-sm" role="status" style={{ color: "var(--accent)" }}>
              {sweepMsg}
            </p>
          )}
          {checks.data && checks.data.checks.length > 0 && (
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <h3 className="text-sm font-semibold text-[var(--dim)]">最近复查日志</h3>
              <ul className="mt-2 flex flex-col gap-2">
                {checks.data.checks.map((c) => (
                  <li key={c.id} className="text-sm leading-relaxed">
                    <span className="mono text-xs text-[var(--dim)]">{c.checked_at.slice(0, 10)} </span>
                    <span className="font-medium">{c.source_name}</span>
                    <span className="mono text-xs" style={{ color: c.status === "可达" ? "var(--accent)" : "var(--danger)" }}>
                      {" "}[{c.status}]
                    </span>
                    <span className="text-[var(--dim)]"> — {c.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <footer className="mono mt-8 text-center text-xs leading-relaxed text-[var(--dim2)]">
          来源仅限：懒猫 AI · AIHot · 赛博鸡蛋 · 白嫖计 · 厂商官方页
          <br />
          额度随时可能调整，领取前请以官方页面为准。
        </footer>
      </main>
    </div>
  );
}
