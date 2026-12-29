// npm run check: builds the site, then verifies every page. Exits with an error if anything is wrong.
import fs from "node:fs";
import path from "node:path";
const OUT = "_site", problems = [];
const files = fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith(".html") && f !== path.join("feed", "index.html"));
const html = Object.fromEntries(files.map((f) => ["/" + f.replace(/(^|\/)index\.html$/, "$1"), fs.readFileSync(path.join(OUT, f), "utf8")]));
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"');
const ids = Object.fromEntries(Object.entries(html).map(([u, h]) => [u, new Set([...h.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]))]));
const exists = (p) => fs.existsSync(path.join(OUT, p)) && (!fs.statSync(path.join(OUT, p)).isDirectory() || fs.existsSync(path.join(OUT, p, "index.html")));
let links = 0;

for (const [url, h] of Object.entries(html)) {
  const bad = (msg) => problems.push(`${url}: ${msg}`);
  for (const [, , raw] of h.matchAll(/\s(href|src)="([^"]*)"/g)) {
    links++;
    const link = decode(raw);
    if (/^(https?:|mailto:|data:)/.test(link)) {
      if (/^https?:\/\/(www\.)?scottnarmstrong\.com/.test(link) && !h.includes(`rel="canonical" href="${raw}"`)) bad(`write internal links without the domain: ${link}`);
      continue;
    }
    const [p, hash] = link.split("#");
    const target = p === "" ? url : decodeURI(p.split("?")[0]);
    if (!target.startsWith("/")) { bad(`relative link ${link}`); continue; }
    if (!exists(target)) { bad(`broken link ${link}`); continue; }
    if (hash && ids[target] && !ids[target].has(hash)) bad(`no #${hash} on ${target}`);
  }
  if (/<a[^>]*>\s*<\/a>/.test(h)) bad("empty link");
  if (/<img(?![^>]*\salt="[^"]+")[^>]*>/.test(h.replace(/<figure>[^]*?<figcaption>/g, ""))) bad("image without alt text");
  const text = h.replace(/<(script|style|annotation)[^]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  for (const m of text.matchAll(/undefined|\[object Object\]|\\eqref|\\label|:::|\{\{|\{%/g)) bad(`stray "${m[0]}" in the text`);
  if (!/<title>[^<]+<\/title>/.test(h)) bad("no title");
}
// Addresses that existed on the WordPress site must keep working.
for (const u of fs.readFileSync("scripts/old-addresses.txt", "utf8").trim().split("\n")) if (!exists(u)) problems.push(`old address is gone: ${u}`);
if (!html["/"].includes("G-CP9BYS9YK9")) problems.push("Google Analytics is missing from the home page");

if (problems.length) { console.error(problems.join("\n")); console.error(`\n${problems.length} problem(s)`); process.exit(1); }
console.log(`OK: ${files.length} pages, ${links} links`);
