-- 核实状态新增第三档「部分核实」：verification_status 为无 CHECK 约束的 TEXT 列，
-- 仅扩展应用层枚举（schema.ts），存量行状态值由 verifyAihotDeals 动作按
-- AIHOT_PARTIAL_VERIFIED 清单幂等改写；此处仅补一个按核实状态筛选的索引。
CREATE INDEX IF NOT EXISTS idx_deals_verification_status ON deals (verification_status);
