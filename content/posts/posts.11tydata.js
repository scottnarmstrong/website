// A post in posts/2026-10-04-some-title.md is published at /2026/10/some-title/
export default {
  layout: "post.njk",
  permalink: ({ page }) => `/${page.date.getUTCFullYear()}/${String(page.date.getUTCMonth() + 1).padStart(2, "0")}/${page.fileSlug}/`,
};
