// Folds the daily start-command results into one file the tool pages read, and a note for the issue.
//   node trading/_src/smoke-report.mjs <folder of result json files> <start-commands.json> <issue.md>
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TOOLS } from "./tools.mjs";

const [dir, out, note] = process.argv.slice(2);
const results = [];
const walk = (d) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) walk(join(d, e.name));
    else if (e.name.endsWith(".json")) results.push(JSON.parse(readFileSync(join(d, e.name), "utf8")));
  }
};
walk(dir);

const run = process.env.RUN_URL || "";
const status = { at: new Date().toISOString(), run, tools: {} };
for (const t of TOOLS.filter((x) => x.smoke)) {
  const mine = results.filter((r) => r.slug === t.slug);
  const os = {};
  for (const r of mine) os[r.os] = { ok: r.ok, reason: r.reason, seconds: r.seconds };
  status.tools[t.slug] = { ok: mine.length > 0 && mine.every((r) => r.ok), os };
}
writeFileSync(out, JSON.stringify(status, null, 2) + "\n");

const failed = results.filter((r) => !r.ok);
const lines = failed.length
  ? [
      `The daily check ran every start command on the tool pages in an empty folder, the way a visitor would. ${failed.length} of ${results.length} did not work.`,
      "",
      ...failed.flatMap((r) => {
        const t = TOOLS.find((x) => x.slug === r.slug);
        return [
          `### ${t.name} on ${r.os}`,
          `It failed because ${r.reason}.`,
          "",
          "```",
          t.cmd,
          "```",
          "",
          "<details><summary>Last lines it printed</summary>",
          "",
          "```",
          r.tail,
          "```",
          "</details>",
          "",
        ];
      }),
      run ? `[The check](${run})` : "",
      "",
      "The tool page says so beside the command until the next check passes. This issue closes itself then.",
    ]
  : [`Every start command worked on ${[...new Set(results.map((r) => r.os))].join(", ")}.`, run ? `[The check](${run})` : ""];
writeFileSync(note, lines.join("\n") + "\n");
console.log(failed.length ? `${failed.length} of ${results.length} failed` : `all ${results.length} passed`);
