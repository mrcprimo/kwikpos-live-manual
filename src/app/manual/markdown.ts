// Tiny renderer for the Markdown subset used in content.ts.
// Supports: paragraphs, "### " headings, "> " notes, "- " and "1. " lists
// (nested by indentation), **bold**, `code`, and \* escapes.

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function inline(text: string): string {
  const codes: string[] = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(`<code>${escapeHtml(c)}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = escapeHtml(s).replace(/\\\*/g, '\u0001');
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\u0001/g, '*');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
}

interface ListItem { indent: number; ordered: boolean; text: string }

function renderList(items: ListItem[]): string {
  let i = 0;
  const walk = (indent: number): string => {
    const tag = items[i].ordered ? 'ol' : 'ul';
    let out = `<${tag}>`;
    while (i < items.length && items[i].indent >= indent) {
      if (items[i].indent > indent) { out += walk(items[i].indent); continue; }
      out += `<li>${inline(items[i].text)}`;
      i++;
      if (i < items.length && items[i].indent > indent) out += walk(items[i].indent);
      out += '</li>';
    }
    return out + `</${tag}>`;
  };
  let html = '';
  while (i < items.length) html += walk(items[i].indent);
  return html;
}

export function renderMarkdown(src: string): string {
  const lines = src.replace(/\r/g, '').trim().split('\n');
  const out: string[] = [];
  let para: string[] = [];
  let list: ListItem[] = [];
  let quote: string[] = [];

  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    if (list.length) out.push(renderList(list));
    if (quote.length) out.push(`<div class="note"><span class="note-icon" aria-hidden="true">i</span><p>${inline(quote.join(' '))}</p></div>`);
    para = []; list = []; quote = [];
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const listMatch = line.match(/^(\s*)(-|\d+\.)\s+(.*)$/);
    if (!line.trim()) { flush(); continue; }
    if (line.startsWith('### ')) { flush(); out.push(`<h3>${inline(line.slice(4))}</h3>`); continue; }
    if (line.startsWith('> ')) { if (para.length || list.length) flush(); quote.push(line.slice(2)); continue; }
    if (listMatch) {
      if (para.length || quote.length) { const l = list; list = []; flush(); list = l; }
      list.push({ indent: listMatch[1].length, ordered: listMatch[2] !== '-', text: listMatch[3] });
      continue;
    }
    if (list.length && /^\s+/.test(line)) { list[list.length - 1].text += ' ' + line.trim(); continue; }
    if (list.length || quote.length) flush();
    para.push(line.trim());
  }
  flush();
  return out.join('\n');
}

/** Plain text used for search. */
export function plainText(src: string): string {
  return src.replace(/[*`#>]/g, '').replace(/\s+/g, ' ').toLowerCase();
}
