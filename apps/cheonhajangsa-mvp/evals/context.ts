import { loadDataset, loadMarketHistory, loadMarketPrices } from "../core/data";
import publicStores from "../data/public_stores.json";
import supplyVendors from "../data/supply_vendors.json";
import { validatePublicStores } from "../core/public-stores";
import { validateSupplyVendors } from "../core/supply-vendors";
import type { AiClient } from "../server/ai/types";
import type { ServerEnv } from "../server/env";
import type { AssistDeps } from "../server/handlers/assist";
import { noopLogger } from "../server/log/noop";

// 실제 핸들러·데이터를 사용하되 외부 시세·장소 조회와 운영 DB 쓰기는 고정/차단한다.
export function evaluationDeps(ai: AiClient, env: ServerEnv): AssistDeps {
  const stores = validatePublicStores(publicStores), supply = validateSupplyVendors(supplyVendors);
  if (!stores.ok || !supply.ok) throw new Error("평가용 업체 데이터 검증 실패");
  return { data: loadDataset(), prices: loadMarketPrices(), history: loadMarketHistory(),
    publicStores: stores.data, supplyVendors: supply.data, env, ai, log: noopLogger,
    dataVersion: "bundled-snapshot", clock: () => new Date("2026-12-02T01:00:00Z") };
}

export function assistRequest(text: string): Request {
  return new Request("http://localhost/api/v1/assist/turns", { method: "POST",
    headers: { "content-type": "application/json", "x-device-id": "11111111-1111-4111-8111-111111111111" },
    body: JSON.stringify({ session_id: null, input: { type: "text", text } }) });
}
