// npm run links: checks every link to another site. Needs a build first (npm run build).
// Many publishers refuse automated requests; those are listed as "cannot check", not as broken.
import fs from "node:fs";
import path from "node:path";
const urls = new Map();
for (const f of fs.readdirSync("_site", { recursive: true }).filter((f) => f.endsWith(".html")))
  for (const [, u] of fs.readFileSync(path.join("_site", f), "utf8").matchAll(/<a [^>]*href="(https?:[^"]*)"/g))
    urls.set(u.replace(/&amp;/g, "&"), f);
const queue = [...urls], broken = [], unsure = [];
async function worker() {
  for (let item; (item = queue.shift()); ) {
    const [url, page] = item;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { "user-agent": "Mozilla/5.0 (link check)" } });
      r.body?.cancel();
      if (r.status === 404 || r.status === 410) broken.push(`${r.status} ${url}  (${page})`);
      else if (!r.ok) unsure.push(`${r.status} ${url}`);
    } catch (e) { unsure.push(`${e.cause?.code ?? e.name} ${url}`); }
  }
}
await Promise.all(Array.from({ length: 24 }, worker));
console.log(`${urls.size} links\n\nBroken: ${broken.length}\n${broken.join("\n")}\n\nCannot check (look by hand if in doubt): ${unsure.length}\n${unsure.sort().join("\n")}`);
process.exit(broken.length ? 1 : 0);
