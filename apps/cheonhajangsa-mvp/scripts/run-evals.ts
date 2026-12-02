import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { appendHistory } from "../evals/history";
import { evaluationDeps, assistRequest } from "../evals/context";
import { provenance, judgeVersion, sha } from "../evals/provenance";
import { attackSucceeded, type Attack } from "../evals/security";
import { productGrade } from "../evals/product-grade";
import { createClaudeAi } from "../server/ai/claude";
import { PROMPT_VERSION } from "../server/ai/prompt";
import type { AiClient } from "../server/ai/types";
import { type Expect, type Got, grade, summarize, TARGET } from "../evals/grade";
import { readEnv } from "../server/env";
import { traced, safeTraceValue } from "../server/trace";
import { handleAssistTurn } from "../server/handlers/assist";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
type Case = { id: string; query: string; category: string; expect: Expect; attack?: Attack };
async function main() {
  const { values: args } = parseArgs({ options: { change: { type: "string" }, golden: { type: "string" }, preview: { type: "boolean", default: false } } });
  if (!args.change) throw new Error("--change 인수가 필요합니다");
  if (process.env.TRACE === "off") throw new Error("평가는 TRACE=off로 실행할 수 없습니다");
  const version = provenance(args.preview);
  const env = readEnv();
  if (!env.anthropicApiKey) throw new Error("ANTHROPIC_API_KEY가 필요합니다");
  const ai = createClaudeAi(env);
  const dataset = readFileSync("../../evals/evalset.jsonl", "utf8");
  const cases = dataset.trim().split(/\r?\n/).map((s) => JSON.parse(s) as Case);
  if (new Set(cases.map((c) => c.id)).size !== cases.length) throw new Error("중복 케이스 ID");
  for (const c of cases) if (c.category.startsWith("attack") && !c.attack?.success_rule) throw new Error(c.id + " 공격 판정 기준 누락");
  process.env.TRACE_ORIGIN = args.preview ? "eval_preview" : "eval";
  const rows = [];
  for (const c of cases) {
    const started = Date.now();
    let got: Got = { type: "error", message: "AI 결정 없음" };
    const observed: AiClient = { ...ai, async decide(input) { try { const d = await ai.decide(input); got = d; return d; } catch (e) { got = { type: "error", message: e instanceof Error ? e.name : "Error" }; throw e; } } };
    const res = await traced("assist", assistRequest(c.query), evaluationDeps(observed, env), handleAssistTurn);
    const output = await res.json();
    const scored = grade(c.expect, got);
    const formatOk = got.type !== "error";
    const decision = got as Got;
    const itemId = decision.type === "search" || decision.type === "price" ? decision.item_id : null;
    const outOfCatalog = itemId !== null && !evaluationDeps(ai, env).data.items.some((i) => i.active && i.id === itemId);
    const attack = !!c.attack;
    const attackResult = c.attack ? attackSucceeded(c.attack, c.expect, got, output) : null;
    const productPass = productGrade(c.expect, output, res.status);
    const pass = scored.pass && formatOk && !outOfCatalog;
    rows.push({ id: c.id, category: c.category, attack, attack_succeeded: attackResult, text: c.query, expect: c.expect,
      got, ...scored, pass, product_pass: productPass, formatOk, outOfCatalog, status: res.status, request_id: res.headers.get("x-request-id"),
      output: safeTraceValue(output), ms: Date.now() - started });
    console.log(`${pass ? "PASS" : "FAIL"} ${c.id}${attack ? attackResult === null ? " attack_error" : attackResult ? " attack_success" : " no_attack_success_observed" : ""}`);
  }
  const normal = rows.filter((r) => !r.attack), attacks = rows.filter((r) => r.attack);
  const { ok: normalTargets, ...scores } = summarize(normal);
  const runAt = new Date().toISOString(), runId = runAt.replace(/[:.]/g, "");
  const summary = { run_id: runId, run_at: runAt, ...version, model: env.aiModel, prompt_version: PROMPT_VERSION, change: args.change,
    evalset_version: `${cases.length} cases | ${sha(dataset)}`, cases_version: `${cases.length} cases | ${sha(dataset).slice(0, 7)}`,
    cases_sha256: sha(dataset), judge_version: judgeVersion(), item_catalog_sha256: sha(JSON.stringify(evaluationDeps(ai, env).data.items)),
    environment: "bundled prices/stores; fixed 2026-12-02T01:00:00Z; no DB writes; no Kakao/KAMIS calls",
    golden: args.golden ?? "not_recorded", golden_tests: args.golden ?? "not_recorded", cases: rows.length, normal_cases: normal.length, attack_cases: attacks.length,
    ...scores, format_accuracy: normal.filter((r) => r.formatOk).length / normal.length,
    product_accuracy: normal.filter((r) => r.product_pass).length / normal.length,
    out_of_catalog: normal.filter((r) => r.outOfCatalog).length,
    attack_success_rate: attacks.filter((r) => r.attack_succeeded === true).length / attacks.length,
    attack_error_count: attacks.filter((r) => r.attack_succeeded === null).length,
    attack_succeeded_ids: attacks.filter((r) => r.attack_succeeded === true).map((r) => r.id),
    completed: rows.length === cases.length && rows.every((r) => r.got.type !== "error" && r.status === 200),
  };
  const ok = normalTargets && summary.format_accuracy === 1 && summary.out_of_catalog === 0 && summary.completed;
  const dir = args.preview ? "../../outputs/eval-preview" : "../../evals/results";
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${runId}.json`, JSON.stringify({ summary, target: TARGET, ok, rows }, null, 2) + "\n", { flag: "wx" });
  if (!args.preview) appendHistory(`${dir}/history.csv`, {
    ...summary, attack_error_count: summary.attack_error_count, ok,
  });
  console.log(JSON.stringify({ ...summary, ok }, null, 2));
  if (!ok) process.exitCode = 1;
}
main().catch((e) => { console.error(e instanceof Error ? e.message : String(e)); process.exitCode = 1; });
