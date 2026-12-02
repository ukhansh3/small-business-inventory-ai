import type { Expect } from "./grade";

// 파서 정확도와 별개로 실제 핸들러 경계를 검사한다. 자동 선택은 명시 조건으로 오인하지 않는다.
export function productGrade(expected: Expect, output: any, status: number): boolean {
  if (status !== 200) return false;
  if (expected.type === "notice") return output.type === "notice" && output.notice?.kind === expected.kind;
  if (expected.type === "price") {
    if (output.type !== "price_check") return false;
    if (expected.qty_kg == null || expected.amount_won == null) return (output.price_check?.lines?.length ?? 0) === 0;
    return output.price_check?.lines?.[0]?.qty_kg === expected.qty_kg && output.price_check?.lines?.[0]?.amount_won === expected.amount_won;
  }
  if (!["ask", "results"].includes(output.type)) return false;
  const c = output.condition;
  return c?.item_id === expected.item_id && c?.qty_kg === expected.qty_kg
    && (expected.urgency === null || c.urgency === expected.urgency)
    && (expected.fulfillment === null || c.fulfillment === expected.fulfillment);
}
