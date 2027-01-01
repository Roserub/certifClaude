// Typographie française, posée à la construction : les sources s'écrivent au clavier, sans y penser.
import vm from 'node:vm';

/* Espaces insécables : nombres, ponctuation double, guillemets, pourcentages. */
export const nb = (t) => t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/ (?=[:;!?%»])/g, '\u00a0').replace(/« /g, '«\u00a0');
/* Apostrophe courbe entre deux lettres, ou devant un chiffre ou un guillemet. */
export const apos = (t) => t.replace(/(?<=\p{L})'(?=[\p{L}\d«])/gu, '’');
/* Un texte court, sans Markdown. Ce qui est entre accents graves est du code : on n'y touche pas. */
export const typo = (s) => s.split(/(`[^`]*`|<code>.*?<\/code>)/).map((x, k) => (k % 2 ? x : apos(nb(x)))).join('');
/* Toutes les phrases d'une donnée. « ecran » est du code ou un relevé, aligné au signe près. */
const TEL_QUEL = new Set(['ecran', 'audio', 'html', 'id']);
export const typoTout = (o, cle) => (typeof o === 'string' ? (TEL_QUEL.has(cle) ? o : typo(o)) : Array.isArray(o) ? o.map((x) => typoTout(x, cle)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typoTout(v, k)])) : o);

/* Les phrases écrites dans le code de la page. Seul l'intérieur des chaînes change ; une ponctuation n'y compte que si elle suit un mot et finit un groupe, pour laisser les sélecteurs CSS tranquilles. */
const phrase = (s) => s.replace(/(?<=[\p{L}\d»)}>]) (?=(?:[;!?:](?=\s|$|<|…)|%(?=\D|$)|»))/gu, '\u00a0').replace(/« /g, '«\u00a0').replace(/(?<=\p{L})\\?'(?=[\p{L}\d«])/gu, '’');
export function typoJS(src) {
  let o = '', i = 0, avant = ''; const pile = [];
  const gabarit = () => { /* depuis l'intérieur d'un `…` jusqu'à sa fin ou jusqu'à « ${ » */ let d = i; while (src[i] !== '`' && !(src[i] === '$' && src[i + 1] === '{')) i += src[i] === '\\' ? 2 : 1; o += phrase(src.slice(d, i)); if (src[i] === '`') { o += '`'; i++; avant = '`'; } else { o += '${'; i += 2; pile.push(0); avant = '{'; } };
  while (i < src.length) {
    const c = src[i], deux = src.slice(i, i + 2);
    if (deux === '/*' || deux === '//') { const f = deux === '/*' ? src.indexOf('*/', i) + 2 : (src.indexOf('\n', i) + 1 || src.length); o += src.slice(i, f); i = f; continue; }
    if (c === '"' || c === "'") { let f = i + 1; while (src[f] !== c) f += src[f] === '\\' ? 2 : 1; o += c + phrase(src.slice(i + 1, f)) + c; i = f + 1; avant = c; continue; }
    if (c === '`') { o += c; i++; gabarit(); continue; }
    if (c === '/' && (/[(,=:[!&|?{};+\n]/.test(avant) || /(?:return|typeof|=>)\s*$/.test(o.slice(-8)))) { let f = i + 1, cl = false; while (cl || src[f] !== '/') { if (src[f] === '\\') f++; else if (src[f] === '[') cl = true; else if (src[f] === ']') cl = false; f++; } o += src.slice(i, f + 1); i = f + 1; avant = '/'; continue; }
    if (pile.length) { if (c === '{') pile[pile.length - 1]++; else if (c === '}' && !pile[pile.length - 1]--) { pile.pop(); o += c; i++; gabarit(); continue; } }
    o += c; i++; if (!/\s/.test(c)) avant = c;
  }
  new vm.Script(o);
  return o;
}
