import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const sha = (s: string | Buffer) => createHash("sha256").update(s).digest("hex");
export const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).trim();
export const artifactPath = (p: string) => p === "logs/trace.jsonl" || p.startsWith("evals/results/");

export function provenance(preview = false) {
  const root = git("rev-parse", "--show-toplevel");
  const changed = execFileSync("git", ["diff", "--name-only", "HEAD"], { cwd: root, encoding: "utf8" }).trim().split(/\r?\n/).filter(Boolean);
  const untracked = execFileSync("git", ["ls-files", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" }).trim().split(/\r?\n/).filter(Boolean);
  const sourceDirty = [...changed, ...untracked].filter((p) => !artifactPath(p));
  if (sourceDirty.length && !preview) throw new Error("코드·정답·문서를 먼저 로컬 커밋하세요: " + sourceDirty.join(", "));
  const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).split("\0").filter((p) => p && !artifactPath(p));
  const hash = createHash("sha256");
  for (const p of tracked.sort()) { hash.update(p + "\0"); hash.update(readFileSync(root + "/" + p)); }
  return { commit: git("rev-parse", "HEAD"), source_sha256: hash.digest("hex"), source_clean: !sourceDirty.length,
    run_kind: preview ? "preview" : "formal", runtime: process.version };
}

export function judgeVersion(): string {
  return sha(["evals/grade.ts", "evals/security.ts", "evals/product-grade.ts"].map((p) => readFileSync(p, "utf8")).join("\n"));
}
