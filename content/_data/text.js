// Makes text/home.md available to templates as text.home, and so on.
import fs from "node:fs";
export default Object.fromEntries(
  fs.readdirSync("text").map((f) => [f.replace(/\.md$/, ""), fs.readFileSync(`text/${f}`, "utf8")]),
);
