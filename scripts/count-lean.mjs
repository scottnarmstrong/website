// npm run count-lean: counts the lines of Lean in the repositories listed in content/_data/repositories.yaml
// (default branch, every .lean file) and writes the total to content/_data/lean.json, which that page prints at the bottom.
// Identical files count once. For a fork, files which are identical in the original (fork_of) do not count.
// Each archive is streamed from GitHub; nothing else is written to disk. Any failure leaves the old total in place.
import fs from "node:fs";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import * as yaml from "js-yaml";

const OUT = "content/_data/lean.json";
const repos = yaml.load(fs.readFileSync("content/_data/repositories.yaml", "utf8")).flatMap((s) => s.repos);
const slug = (url) => url.replace("https://github.com/", "").replace(/\/$/, "");

// Calls onFile(path, buffer) for each .lean file of a .tar stream.
async function readTar(stream, onFile) {
  let chunks = [], have = 0, longName = null;
  const it = stream[Symbol.asyncIterator]();
  const take = async (n) => {
    while (have < n) { const { value, done } = await it.next(); if (done) return null; chunks.push(value); have += value.length; }
    const all = chunks.length === 1 ? chunks[0] : Buffer.concat(chunks);
    chunks = [all.subarray(n)]; have = all.length - n;
    return all.subarray(0, n);
  };
  const skip = async (n) => { while (n > 0) { const c = Math.min(n, 1 << 20); if (!(await take(c))) return; n -= c; } };
  const str = (b) => b.toString("utf8").replace(/\0.*$/s, "");
  for (;;) {
    const h = await take(512);
    if (!h) return;
    if (h[0] === 0) continue; // padding at the end of the archive
    const size = parseInt(str(h.subarray(124, 136)).trim() || "0", 8), type = String.fromCharCode(h[156]), padded = Math.ceil(size / 512) * 512;
    const prefix = str(h.subarray(345, 500)), name = longName ?? (prefix ? `${prefix}/` : "") + str(h.subarray(0, 100));
    if (type === "x") { longName = (await take(padded)).subarray(0, size).toString("utf8").match(/\d+ path=([^\n]*)\n/)?.[1] ?? null; continue; }
    if (type === "g") { await skip(padded); continue; }
    longName = null;
    if ((type === "0" || type === "\0") && name.endsWith(".lean")) onFile(name.slice(name.indexOf("/") + 1), (await take(padded)).subarray(0, size));
    else await skip(padded);
  }
}

// Hash -> number of lines, for the .lean files of one repository.
async function leanFiles(repo) {
  const res = await fetch(`https://codeload.github.com/${repo}/tar.gz/HEAD`);
  if (!res.ok) throw new Error(`${repo}: HTTP ${res.status}`);
  const files = new Map();
  await pipeline(Readable.fromWeb(res.body), zlib.createGunzip(), (tar) => readTar(tar, (path, buf) => {
    let lines = 0;
    for (let i = buf.indexOf(10); i !== -1; i = buf.indexOf(10, i + 1)) lines++;
    files.set(crypto.createHash("sha1").update(buf).digest("hex"), lines);
  }));
  return files;
}

const originals = [...new Set(repos.map((r) => r.fork_of).filter(Boolean))];
const queue = [...originals, ...repos.map((r) => slug(r.url))], found = new Map();
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) { const repo = queue.shift(); found.set(repo, await leanFiles(repo)); } }));

const all = new Map();
for (const r of repos) {
  const own = [...found.get(slug(r.url))].filter(([hash]) => !found.get(r.fork_of)?.has(hash));
  for (const [hash, lines] of own) all.set(hash, lines);
  console.log(String(own.reduce((n, [, lines]) => n + lines, 0)).padStart(10), slug(r.url));
}
const lines = [...all.values()].reduce((a, b) => a + b, 0);
if (!lines) throw new Error("no Lean found");
fs.writeFileSync(OUT, JSON.stringify({ lines, date: new Date().toISOString().slice(0, 10) }) + "\n");
console.log(String(lines).padStart(10), "total");
