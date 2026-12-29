// Markdown with LaTeX math, rendered to HTML when the site is built.
//
//   $...$                       inline math
//   $$ ... $$ (own lines)       displayed equation, numbered automatically
//     \label{eq:name}           inside a display: name it
//     \nonumber                 inside a display: no number
//   \eqref{eq:name}             link to it, printed as (3)
//   ::: theorem / prompt / poem ... :::    styled blocks
//
// Bad LaTeX, or a reference to a missing label, stops the build with an error.
import MarkdownIt from "markdown-it";
import container from "markdown-it-container";
import katex from "katex";

const macros = {
  "\\1": "\\mathbf{1}",
  "\\mathds": "\\mathbf{#1}",
  "\\mbox": "\\text{#1}",
  "\\eps": "\\varepsilon",
  "\\cstar": "c_*",
};
const tex = (src, displayMode) =>
  katex.renderToString(src, { displayMode, throwOnError: true, strict: false, macros: { ...macros } });

const md = new MarkdownIt({ html: true, typographer: false });
for (const name of ["theorem", "prompt", "poem"]) md.use(container, name);

md.core.ruler.before("block", "eq_reset", (state) => {
  state.env.eq = { count: 0, labels: {} };
});

md.block.ruler.before("fence", "math_block", (state, startLine, endLine, silent) => {
  const line = (n) => state.src.slice(state.bMarks[n] + state.tShift[n], state.eMarks[n]).trim();
  if (line(startLine) !== "$$") return false;
  let next = startLine + 1;
  while (next < endLine && line(next) !== "$$") next++;
  if (next >= endLine) throw new Error(`Displayed equation is never closed:\n${line(startLine + 1)}`);
  if (silent) return true;
  let src = state.getLines(startLine + 1, next, 0, false);
  const label = src.match(/\\label\{([^}]*)\}/)?.[1];
  const numbered = !/\\nonumber/.test(src);
  src = src.replace(/\\label\{[^}]*\}|\\nonumber/g, "").trim();
  const token = state.push("math_block", "", 0);
  token.block = true;
  token.content = src;
  token.map = [startLine, next + 1];
  const eq = state.env.eq;
  token.meta = { label, number: numbered ? ++eq.count : null };
  if (label) eq.labels[label] = eq.count;
  state.line = next + 1;
  return true;
}, { alt: ["paragraph", "blockquote", "list"] });

md.inline.ruler.before("escape", "eqref", (state, silent) => {
  const m = state.src.slice(state.pos).match(/^\\eqref\{([^}]*)\}/);
  if (!m) return false;
  if (!silent) state.push("eqref", "", 0).content = m[1];
  state.pos += m[0].length;
  return true;
});

md.inline.ruler.after("escape", "math_inline", (state, silent) => {
  const { src, pos } = state;
  if (src[pos] !== "$" || /\s|\$/.test(src[pos + 1] ?? " ")) return false;
  let end = pos + 1;
  while ((end = src.indexOf("$", end)) !== -1 && src[end - 1] === "\\") end++;
  if (end === -1 || /\s/.test(src[end - 1]) || /\d/.test(src[end + 1] ?? "")) return false;
  if (!silent) state.push("math_inline", "", 0).content = src.slice(pos + 1, end);
  state.pos = end + 1;
  return true;
});

md.renderer.rules.math_inline = (tokens, i) => tex(tokens[i].content, false);
md.renderer.rules.math_block = (tokens, i) => {
  const { label, number } = tokens[i].meta;
  const id = label ? ` id="${label.replace(":", "-")}"` : "";
  return `<div class="eq"${id}><div class="eq-body">${tex(tokens[i].content, true)}</div>${number ? `<span class="eq-no">(${number})</span>` : ""}</div>\n`;
};
md.renderer.rules.eqref = (tokens, i, _opts, env) => {
  const label = tokens[i].content;
  const n = env.eq?.labels[label];
  if (!n) throw new Error(`\\eqref{${label}}: no equation has that label`);
  return `(<a href="#${label.replace(":", "-")}">${n}</a>)`;
};

export default md;
export const inline = (s) => md.renderInline(String(s ?? ""), {});
export const block = (s) => md.render(String(s ?? ""), {});
