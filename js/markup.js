// Tiny text formatter and Python syntax colouring.

export const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// `code`, **bold**, blank-line paragraphs, single newlines -> <br>
export function md(text) {
  return String(text ?? '').split(/\n{2,}/).map(par => {
    const parts = par.split(/(`[^`]+`)/g).map(seg => {
      if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 1) return `<code>${esc(seg.slice(1, -1))}</code>`;
      return esc(seg).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    });
    return `<p>${parts.join('')}</p>`;
  }).join('');
}

const KW = new Set(['False', 'None', 'True', 'and', 'as', 'break', 'class', 'continue', 'def', 'elif', 'else', 'for', 'from', 'if', 'import', 'in', 'is', 'not', 'or', 'pass', 'return', 'while', 'with', 'lambda', 'try', 'except', 'finally', 'raise', 'global', 'yield']);
const BUILTIN = new Set(['print', 'input', 'len', 'int', 'float', 'str', 'range', 'type', 'round', 'sum', 'min', 'max', 'list', 'abs', 'sorted', 'bool', 'dict', 'enumerate', 'open']);

const TOKEN = /(#[^\n]*)|([fFrRbB]?(?:"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?))|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;

export function highlight(code) {
  let out = '';
  let m;
  let prevDot = false;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(code)) !== null) {
    const [tok, com, str, num, word] = m;
    if (com) out += `<span class="t-com">${esc(com)}</span>`;
    else if (str) out += `<span class="t-str">${esc(str)}</span>`;
    else if (num) out += `<span class="t-num">${esc(num)}</span>`;
    else if (word) {
      if (word === 'pet' && !prevDot) out += `<span class="t-pet">${word}</span>`;
      else if (prevDot) out += `<span class="t-fn">${word}</span>`;
      else if (KW.has(word)) out += `<span class="t-kw">${word}</span>`;
      else if (BUILTIN.has(word)) out += `<span class="t-fn">${word}</span>`;
      else out += esc(word);
    } else out += esc(tok);
    if (!/^\s+$/.test(tok)) prevDot = tok === '.';
  }
  return out;
}

export function codeBlock(code) {
  return `<pre class="code-block"><code>${highlight(code)}</code></pre>`;
}
