// Runs one tool's start command exactly as its page prints it, in an empty folder, the way a visitor would.
//   node trading/_src/smoke.mjs <slug> [result.json]
// A command that keeps running (a server) passes once its page answers. A command that ends passes when it
// exits cleanly and prints what the page promises. The result goes to result.json for the daily check.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { TOOLS } from "./tools.mjs";

const [slug, out = "result.json"] = process.argv.slice(2);
const t = TOOLS.find((x) => x.slug === slug);
if (!t || !t.smoke) {
  console.error(`usage: node trading/_src/smoke.mjs <${TOOLS.filter((x) => x.smoke).map((x) => x.slug).join("|")}> [out]`);
  process.exit(2);
}

const win = process.platform === "win32";
// The page tells Windows users to type py in place of python3, so the check does the same.
const cmd = win ? t.cmd.replace(/\bpython3\b/g, "py") : t.cmd;
const os = { linux: "Linux", darwin: "macOS", win32: "Windows" }[process.platform] || process.platform;
const limit = (t.smoke.timeout || 300) * 1000;
const dir = mkdtempSync(join(tmpdir(), `start-${slug}-`));
const started = Date.now();
let log = "";

console.log(`${t.name} on ${os}, in an empty folder:\n${cmd}\n`);
// On Windows a bare "bash" can resolve to WSL. Visitors there use Git Bash, so the check does too.
const gitBash = "C:\\Program Files\\Git\\bin\\bash.exe";
const shell = win && existsSync(gitBash) ? gitBash : "bash";
const child = spawn(shell, ["-c", cmd], {
  cwd: dir,
  detached: !win,
  env: { ...process.env, CI: "1", NO_COLOR: "1" },
  stdio: ["ignore", "pipe", "pipe"],
});
for (const s of [child.stdout, child.stderr])
  s.on("data", (d) => {
    log += d;
    process.stdout.write(d);
  });

const stop = () => {
  if (child.exitCode !== null) return;
  if (win) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else
    try {
      process.kill(-child.pid, "SIGKILL");
    } catch (_) {
      /* already gone */
    }
};

const exited = new Promise((res) => child.on("exit", (code) => res(code)));
const timeUp = new Promise((res) => setTimeout(() => res("timeout"), limit));

async function answers(port, path = "/") {
  while (Date.now() - started < limit) {
    if (child.exitCode !== null) return false;
    try {
      const r = await fetch(`http://127.0.0.1:${port}${path}`, { signal: AbortSignal.timeout(5000) });
      if (r.ok) return true;
    } catch (_) {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
  return false;
}

let ok = false,
  reason = "";
if (t.smoke.serves) {
  const up = await Promise.race([answers(t.smoke.serves, t.smoke.path), exited.then(() => false)]);
  ok = up;
  reason = up
    ? `its page answered on port ${t.smoke.serves}`
    : child.exitCode !== null
      ? `it stopped with code ${child.exitCode} before its page answered`
      : `its page did not answer within ${limit / 1000}s`;
} else {
  const code = await Promise.race([exited, timeUp]);
  const missing = (t.smoke.expect || []).filter((s) => !log.includes(s));
  ok = code === 0 && missing.length === 0;
  reason =
    code === "timeout"
      ? `it was still running after ${limit / 1000}s`
      : code !== 0
        ? `it stopped with code ${code}`
        : missing.length
          ? `its output no longer shows: ${missing.join(" | ")}`
          : "it finished and printed what the page shows";
}
stop();

const result = {
  slug,
  os,
  ok,
  reason,
  seconds: Math.round((Date.now() - started) / 1000),
  node: process.version,
  at: new Date().toISOString(),
  tail: log.split(/\r?\n/).slice(-25).join("\n"),
};
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(`\n${ok ? "PASS" : "FAIL"}: ${t.name} on ${os}, ${reason} (${result.seconds}s)`);
process.exit(ok ? 0 : 1);
