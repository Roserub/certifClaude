import MarkdownIt from 'markdown-it';
import container from 'markdown-it-container';
import hljs from 'highlight.js';
import * as yaml from 'js-yaml';
import { renderDiagram, KINDS, esc } from './diagrams.mjs';
import { nb, apos } from './typo.mjs';

export const BOXES = { key: 'À retenir', trap: 'Piège', example: 'Exemple', note: 'Note', deep: 'Pour aller plus loin', case: 'Cas guidé' };
export const LABS = ['agent-loop', 'cache', 'cost', 'retry', 'trials', 'kappa', 'surface', 'context', 'injection', 'ratelimit'];

/* Chaque ligne de code devient un bloc, avec son retrait (--i) : la page peut la replier proprement. Une couleur ouverte sur plusieurs lignes est refermée puis rouverte. */
const lignes = (html) => { const ouverts = []; return html.replace(/\n$/, '').split('\n').map((l) => { const avant = ouverts.join(''); for (const [b] of l.matchAll(/<span[^>]*>|<\/span>/g)) b === '</span>' ? ouverts.pop() : ouverts.push(b); const i = l.replace(/<[^>]*>/g, '').match(/^ */)[0].length; return `<span class="l"${i ? ` style="--i:${i}"` : ''}>${avant}${l}${'</span>'.repeat(ouverts.length)}\n</span>`; }).join(''); };

function make() {
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false,
    highlight: (s, lang) => {
      const l = lang && hljs.getLanguage(lang) ? lang : null;
      return `<pre class="code${/[├└│─]/.test(s) ? ' trace' : ''}"><code>${lignes(l ? hljs.highlight(s, { language: l }).value : esc(s))}</code></pre>`;
    } });
  for (const [k, label] of Object.entries(BOXES)) {
    md.use(container, k, {
      validate: (p) => new RegExp(`^${k}(\\s|$)`).test(p.trim()),
      render: (tok, i) => {
        const t = tok[i].info.trim().slice(k.length).trim();
        if (k === 'deep') return tok[i].nesting === 1 ? `<details class="box deep"><summary>${md.renderInline(t || label)}</summary><div>\n` : '</div></details>\n';
        return tok[i].nesting === 1 ? `<aside class="box ${k}"><p class="box-t"><span>${label}</span>${t ? ` ${md.renderInline(t)}` : ''}</p>\n` : '</aside>\n';
      } });
  }
  md.use(container, 'lab', {
    validate: (p) => /^lab\s+[\w-]+$/.test(p.trim()),
    render: (tok, i) => tok[i].nesting === 1 ? `<div class="lab" data-lab="${tok[i].info.trim().split(/\s+/)[1]}"><noscript>Simulateur interactif : active JavaScript.</noscript>` : '</div>\n' });
  const r = md.renderer.rules;
  r.table_open = () => '<div class="tw"><table>\n'; r.table_close = () => '</table></div>\n';
  r.link_open = (tok, i, o, e, self) => { const h = tok[i].attrGet('href') || ''; if (/^https?:/.test(h)) { tok[i].attrSet('target', '_blank'); tok[i].attrSet('rel', 'noopener'); } return self.renderToken(tok, i, o); };
  /* Une apostrophe collée à du code ou à un mot en gras (« l'`agent` ») finit le morceau de texte. */
  r.text = (tok, i) => md.utils.escapeHtml(apos(nb(tok[i].content)).replace(/(?<=\p{L})'$/u, (x) => (tok[i + 1] ? '’' : x)));
  return md;
}
export const md = make();
export const inline = (s) => md.renderInline(String(s ?? ''));

/* Sous Windows, Git peut rendre les fichiers avec des fins de ligne CRLF. */
export function parseModule(text) {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('front matter manquant');
  return { meta: yaml.load(m[1]), body: m[2] };
}
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function renderBody(body, warn, prefix = '') {
  const slots = [];
  const re = new RegExp('^```(' + Object.keys(KINDS).join('|') + ')\\n([\\s\\S]*?)^```\\s*$', 'gm');
  const jobs = []; let count = 0;
  const src = body.replace(re, (_, kind, code) => { const i = jobs.length; count++; jobs.push(renderDiagram(kind, code, warn)); return `\n<div data-slot="${i}"></div>\n`; });
  for (const j of jobs) slots.push((await j).html);
  const toc = [];
  const env = {};
  const tokens = md.parse(src, env);
  tokens.forEach((t, i) => {
    if (t.type === 'heading_open') {
      const text = tokens[i + 1].children.filter((c) => c.type === 'text' || c.type === 'code_inline').map((c) => c.content).join('');
      const id = `${prefix}${slug(text)}`; t.attrSet('id', id); if (t.tag === 'h2') toc.push({ id, text });
    }
  });
  const html = md.renderer.render(tokens, md.options, env).replace(/<div data-slot="(\d+)"><\/div>/g, (_, i) => slots[+i]);
  return { html, toc, diagrams: count };
}
