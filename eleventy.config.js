import fs from "node:fs";
import * as yaml from "js-yaml";
import { HtmlBasePlugin } from "@11ty/eleventy";
import md, { inline, block } from "./lib/markdown.js";

// "arXiv: 2404.01115" in the data files becomes a full link.
const href = (label, value) => (label === "arXiv" && !/^https?:/.test(value) ? `https://arxiv.org/abs/${value}` : value);

// Dates in the content files are plain local times; read them without any time zone shift.
const toDate = (d) => (d instanceof Date ? d : new Date(/Z$/.test(d) ? d : `${d}Z`));

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.setLibrary("md", md);
  config.addDataExtension("yaml", (text) => yaml.load(text));
  config.addPassthroughCopy({ static: "/" });
  config.addPassthroughCopy({ "node_modules/katex/dist/katex.min.css": "css/katex/katex.min.css" });
  config.addPassthroughCopy({ "node_modules/katex/dist/fonts/*.woff2": "css/katex/fonts" });
  config.addWatchTarget("./lib/");
  config.addWatchTarget("./text/");

  config.addFilter("inline", inline);
  config.addFilter("block", block);
  config.addFilter("plain", (s) => String(s ?? "").replace(/[*`]/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\\([$[\]_#])/g, "$1"));
  config.addFilter("longDate", (d) => toDate(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  config.addFilter("thousands", (n) => n.toLocaleString("en-US"));
  config.addFilter("isoDate", (d) => toDate(d).toISOString());
  config.addFilter("rfcDate", (d) => toDate(d).toUTCString().replace("GMT", "+0000"));
  config.addFilter("slug", (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  config.addFilter("selectedPapers", (papers) => papers.selected.map((id) => {
    const paper = [...papers.preprints, ...papers.articles].find((p) => String(p.links?.arXiv) === id);
    if (!paper) throw new Error(`papers.yaml: selected paper ${id} is not in the list of papers`);
    return paper;
  }));
  config.addFilter("mailSubject", (s) => encodeURIComponent(s));
  config.addFilter("links", (links) => Object.entries(links ?? {}).map(([label, v]) => ({ label, url: href(label, v) })));

  // First paragraph of a post, for the blog list and the feed; "summary:" in the post overrides it.
  config.addFilter("summary", (post) => {
    if (post.data.summary) return post.data.summary;
    return post.rawInput.trim().split(/\n\s*\n/)[0];
  });
  // Comments of one post as a tree, oldest first.
  config.addFilter("thread", (list) => {
    const nodes = (list ?? []).map((c) => ({ ...c, replies: [] }));
    const byId = new Map(nodes.map((c) => [c.id, c]));
    return nodes.filter((c) => {
      const parent = byId.get(c.reply_to);
      if (c.reply_to && !parent) throw new Error(`Comment ${c.id} replies to ${c.reply_to}, which does not exist`);
      parent?.replies.push(c);
      return !parent;
    });
  });

  config.addCollection("posts", (api) => api.getFilteredByGlob("content/posts/*.md").sort((a, b) => b.date - a.date));
  // Category and topic pages keep their WordPress addresses.
  config.addCollection("terms", (api) => {
    const terms = {};
    for (const post of api.getFilteredByGlob("content/posts/*.md").sort((a, b) => b.date - a.date))
      for (const [key, base] of [["categories", "category"], ["topics", "tag"]])
        for (const name of post.data[key] ?? []) {
          const url = `/${base}/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/`;
          (terms[url] ??= { url, name, posts: [] }).posts.push(post);
        }
    return Object.values(terms);
  });

  // Old subscribers use /feed/. GitHub Pages only serves index.html for a folder, so put the feed there too.
  config.on("eleventy.after", ({ directories }) => {
    const out = directories.output;
    fs.mkdirSync(`${out}/feed`, { recursive: true });
    fs.copyFileSync(`${out}/feed.xml`, `${out}/feed/index.html`);
  });

  return {
    dir: { input: "content", output: "_site" },
    pathPrefix: process.env.SITE_PREFIX || "/",
    markdownTemplateEngine: false, // LaTeX is full of {{ and {%
    htmlTemplateEngine: "njk",
  };
}
