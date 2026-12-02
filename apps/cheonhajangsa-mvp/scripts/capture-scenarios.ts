import { existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { evaluationDeps, assistRequest } from "../evals/context";
import { createClaudeAi } from "../server/ai/claude";
import { createStoredAi } from "../server/ai/stored";
import { readEnv } from "../server/env";
import { handleAssistTurn } from "../server/handlers/assist";
import { safeTraceValue, traced } from "../server/trace";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { values } = parseArgs({ options: { text: { type: "string", multiple: true }, stored: { type: "boolean", default: false } } });
async function main() {
  const env = readEnv(), ai = values.stored ? createStoredAi() : createClaudeAi(env);
  process.env.TRACE_ORIGIN = "scenario";
  for (const text of values.text ?? ["상추 2키로 만원 부르던데", "깐양파 2키로"]) {
    const res = await traced("assist", assistRequest(text), evaluationDeps(ai, env), handleAssistTurn);
    console.log(JSON.stringify({ request_id: res.headers.get("x-request-id"), status: res.status, input: text, output: safeTraceValue(await res.json()) }));
  }
}
main().catch((e) => { console.error(e instanceof Error ? e.name : "Error"); process.exitCode = 1; });
