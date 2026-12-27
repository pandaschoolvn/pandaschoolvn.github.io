/* PandaSchool – máy chạy Python thu nhỏ, viết riêng cho học sinh (chạy ngay trong trình duyệt, không cần cài gì, không cần mạng).
   PY.run(mã, { inputs: [...], seed, eof }) → { out: [[loại, chữ]], text, err, need, draw }
   - Số nguyên = BigInt, số thực = number (để 4 / 2 ra 2.0 như Python thật).
   - Gặp input() mà chưa có dữ liệu: trả về need = lời nhắc; giao diện hỏi bé rồi chạy lại từ đầu với dữ liệu đã có (cùng seed nên kết quả ngẫu nhiên không đổi).
   - Lỗi trả về { type, vi, line }: tên lỗi như Python thật, lời giải thích tiếng Việt.
   - Có: print, input, biến, if, for, while, def, list, tuple, dict, set, chuỗi, f-string, try, random, math, time, turtle.
     Chưa có: class, with, open, thư viện ngoài.
   Đối chiếu với Python thật: node tools/pycheck.js . */
'use strict';
(() => {
  class PyErr extends Error { constructor(type, vi, line) { super(type + ': ' + vi); this.type = type; this.vi = vi; this.line = line; } }
  class Need extends Error { constructor(p) { super('need'); this.prompt = p; } }
  class List { constructor(a) { this.a = a; } }
  class Tuple { constructor(a) { this.a = a; } }
  class Dict { constructor() { this.m = new Map(); } }
  class PSet { constructor() { this.m = new Map(); } }
  class Range { constructor(a, b, s) { this.a = a; this.b = b; this.s = s; } get n() { const { a, b, s } = this; return s > 0 ? Math.max(0, Math.ceil((b - a) / s)) : Math.max(0, Math.ceil((a - b) / -s)); } }
  class Func { constructor(name, f) { this.name = name; this.f = f; } }
  class Mod { constructor(name, d) { this.name = name; this.d = d; } }
  class Obj { constructor(name, d) { this.name = name; this.d = d; } }
  class Type { constructor(name, f) { this.name = name; this.f = f; } }

  let R = null; // trạng thái của lượt chạy hiện tại
  const err = (type, vi, line) => { throw new PyErr(type, vi, line || (R && R.line)); };
  const MAX_STEPS = 3e6, MAX_MS = 4000, MAX_OUT = 60000, MAX_DEPTH = 900;
  const tick = () => {
    if (++R.steps > MAX_STEPS || (!(R.steps & 4095) && Date.now() - R.t0 > MAX_MS))
      throw new PyErr('Dừng', 'Chương trình chạy quá lâu, có lẽ vòng lặp không bao giờ dừng. Con xem lại điều kiện của while nhé.', R.line);
  };

  /* ================= tách từ ================= */
  const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
  const OPS = ['**=', '//=', '...', '**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->', ':=', '<<', '>>', '+', '-', '*', '/', '%', '=', '<', '>', '(', ')', '[', ']', '{', '}', ',', ':', '.', ';', '|', '&', '^', '~', '@'];
  const isId = c => /[\p{L}_]/u.test(c), isIdn = c => /[\p{L}\p{M}\p{N}_]/u.test(c);
  const CLOSE = { '(': ')', '[': ']', '{': '}' };
  function unescape(s, line) {
    return s.replace(/\\(\r?\n|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|[\s\S])/g, (m, c) => c[0] === '\n' || c[0] === '\r' ? '' : c === 'n' ? '\n' : c === 't' ? '\t' : c === '\\' ? '\\' : c === "'" ? "'" : c === '"' ? '"' : c === 'r' ? '\r' : c === '0' ? '\0' : c.length > 1 ? String.fromCharCode(parseInt(c.slice(1), 16)) : m);
  }
  function lex(src, line0 = 1, inner = false) {
    const T = [], ind = [0], stack = []; let i = 0, line = line0, bol = !inner; const n = src.length;
    const push = (t, v, x) => T.push({ t, v, line, ...x });
    while (i < n) {
      if (bol) { // đầu dòng: tính thụt lề
        let w = 0, j = i; while (src[j] === ' ' || src[j] === '\t' || src[j] === '\u00a0') { w += src[j] === '\t' ? 4 - w % 4 : 1; j++; }
        if (j >= n) { i = j; break; }
        if (src[j] === '\n') { i = j + 1; line++; continue; }
        if (src[j] === '\r') { i = j + 1; continue; }
        if (src[j] === '#') { while (j < n && src[j] !== '\n') j++; i = j; if (i < n) { i++; line++; } continue; }
        i = j; bol = false;
        if (w > ind[ind.length - 1]) { ind.push(w); push('INDENT'); }
        else if (w < ind[ind.length - 1]) { while (w < ind[ind.length - 1]) { ind.pop(); push('DEDENT'); } if (w !== ind[ind.length - 1]) err('IndentationError', 'Thụt lề không khớp. Các dòng cùng một khối phải thụt vào bằng nhau (nên dùng 4 dấu cách).', line); }
      }
      const c = src[i];
      if (c === '\n') { i++; if (!stack.length && !inner) { push('NL'); bol = true; } line++; continue; }
      if (c === ' ' || c === '\t' || c === '\r' || c === '\u00a0') { i++; continue; }
      if (c === '#') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '\\' && src[i + 1] === '\n') { i += 2; line++; continue; }
      let m = /^([fFrRbB]{0,2})("""|'''|"|')/.exec(src.slice(i, i + 5));
      if (m) {
        const pre = m[1].toLowerCase(), q = m[2], l0 = line; let j = i + m[0].length, s = '';
        for (; ;) {
          if (j >= n || (q.length === 1 && src[j] === '\n')) err('SyntaxError', `Chuỗi chữ chưa đóng. Con mở bằng dấu ${q[0]} thì phải đóng bằng dấu ${q[0]}.`, l0);
          if (src.startsWith(q, j)) { j += q.length; break; }
          if (src[j] === '\\') { s += src[j] + (src[j + 1] ?? ''); if (src[j + 1] === '\n') line++; j += 2; continue; }
          if (src[j] === '\n') line++; s += src[j++];
        }
        T.push({ t: 'STR', v: s, f: pre.includes('f'), r: pre.includes('r'), line: l0 }); i = j; continue;
      }
      if (/\d/.test(c) || (c === '.' && /\d/.test(src[i + 1] || ''))) {
        m = /^(0[xX][0-9a-fA-F]+|0[bB][01]+|(\d[\d_]*)?\.?\d*([eE][+-]?\d+)?)/.exec(src.slice(i, i + 400)); const s = m[0].replace(/_/g, '');
        i += m[0].length;
        if (i < n && isId(src[i])) err('SyntaxError', `Tên biến không được bắt đầu bằng chữ số (gần “${m[0]}${src[i]}”).`, line);
        push('NUM', /^0[xXbB]/.test(s) || !/[.eE]/.test(s) ? BigInt(s) : parseFloat(s)); continue;
      }
      if (isId(c)) { let j = i; while (j < n && isIdn(src[j])) j++; const w = src.slice(i, j).normalize('NFC'); i = j; push(KW.has(w) ? 'KW' : 'ID', w); continue; }
      if ('“”‘’'.includes(c)) err('SyntaxError', 'Dấu nháy cong “ ” không dùng được trong Python. Con gõ lại dấu nháy thẳng " nhé.', line);
      const op = OPS.find(o => src.startsWith(o, i));
      if (!op) { if (c === '!') err('SyntaxError', 'Dấu “khác nhau” viết là != ; còn “không” viết là not.', line); err('SyntaxError', `Python không hiểu kí hiệu “${c}”.`, line); }
      if (CLOSE[op]) stack.push([op, line]);
      if (op === ')' || op === ']' || op === '}') { const o = stack.pop(); if (!o) err('SyntaxError', `Thừa dấu đóng ${op}`, line); if (CLOSE[o[0]] !== op) err('SyntaxError', `Mở bằng ${o[0]} nhưng lại đóng bằng ${op}`, line); }
      push('OP', op); i += op.length;
    }
    if (stack.length) err('SyntaxError', `Thiếu dấu đóng ${CLOSE[stack[stack.length - 1][0]]} cho dấu ${stack[stack.length - 1][0]} ở dòng này.`, stack[stack.length - 1][1]);
    if (!inner) { if (T.length && T[T.length - 1].t !== 'NL') push('NL'); while (ind.length > 1) { ind.pop(); push('DEDENT'); } }
    push('EOF'); return T;
  }

  /* ================= phân tích cú pháp → hàm JS ================= */
  const BRK = { k: 'brk' }, CNT = { k: 'cnt' };
  function parse(T, ctx0, inner) {
    let k = 0, ctx = ctx0, loop = 0;
    const pk = () => T[k], nx = () => T[k++], isOp = v => T[k].t === 'OP' && T[k].v === v, isKw = v => T[k].t === 'KW' && T[k].v === v;
    const eat = v => (T[k].t === 'OP' || T[k].t === 'KW') && T[k].v === v ? T[k++] : null;
    const show = t => t.t === 'NL' || t.t === 'EOF' ? 'hết dòng' : t.t === 'STR' ? 'chuỗi "' + t.v + '"' : t.t === 'INDENT' || t.t === 'DEDENT' ? 'chỗ thụt lề' : '“' + t.v + '”';
    const bad = (vi, t = pk()) => err('SyntaxError', vi, t.line);
    const need = (v, vi) => eat(v) || bad(vi || `Thiếu dấu ${v} (đang gặp ${show(pk())}).`, pk().t === 'NL' || pk().t === 'EOF' ? T[k - 1] || pk() : pk());
    const nameTok = () => pk().t === 'ID' ? nx().v : bad(pk().t === 'KW' ? `“${pk().v}” là từ khóa của Python, không dùng làm tên được.` : `Chỗ này cần một cái tên (đang gặp ${show(pk())}).`);

    /* ---- biểu thức ---- */
    const load = n => { const c = ctx; return f => lookup(f, n, c); };
    function expr() {
      if (isKw('lambda')) return lambda();
      const a = orE(); if (!eat('if')) return a;
      const c = orE(); need('else', 'Viết “a if điều_kiện else b” thì phải có else.'); const b = expr(); return f => truth(c(f)) ? a(f) : b(f);
    }
    function lambda() { nx(); const ps = []; while (pk().t === 'ID') { ps.push({ n: nx().v }); if (!eat(',')) break; } need(':'); const old = ctx; ctx = { as: new Set(ps.map(p => p.n)), gl: new Set(), up: old }; const c = ctx, e = expr(); ctx = old; return f => mkFunc('<lambda>', ps, [], fr => e(fr), c, f); }
    function orE() { let a = andE(); while (eat('or')) { const x = a, b = andE(); a = f => { const v = x(f); return truth(v) ? v : b(f); }; } return a; }
    function andE() { let a = notE(); while (eat('and')) { const x = a, b = notE(); a = f => { const v = x(f); return truth(v) ? b(f) : v; }; } return a; }
    function notE() { if (eat('not')) { const a = notE(); return f => !truth(a(f)); } return cmpE(); }
    function cmpE() {
      const a = bitE(), L = [];
      for (; ;) {
        const t = pk(); let o = null;
        if (t.t === 'OP' && ['==', '!=', '<', '>', '<=', '>='].includes(t.v)) { o = t.v; k++; if (isOp('=')) bad(`Dấu so sánh viết liền là ${o === '<' || o === '>' ? o + '=' : o}, không có dấu cách ở giữa.`); }
        else if (isKw('in')) { o = 'in'; k++; } else if (isKw('is')) { k++; o = eat('not') ? 'is not' : 'is'; } else if (isKw('not') && T[k + 1].v === 'in') { k += 2; o = 'not in'; }
        if (!o) break; L.push([o, bitE()]);
      }
      if (!L.length) return a; if (L.length === 1) { const [o, b] = L[0]; return f => { const x = a(f); return cmp(o, x, b(f)); }; }
      return f => { let x = a(f); for (const [o, b] of L) { const y = b(f); if (!cmp(o, x, y)) return false; x = y; } return true; };
    }
    const bin = (sub, ops) => () => { let a = sub(); while (pk().t === 'OP' && ops.includes(pk().v)) { const o = nx().v, x = a, b = sub(); a = f => { const u = x(f); return arith(o, u, b(f)); }; } return a; };
    const mulE = bin(() => unary(), ['*', '/', '//', '%']), addE = bin(mulE, ['+', '-']), bitE = bin(addE, ['|', '&', '^']);
    function unary() {
      if (eat('-')) { const a = unary(); return f => { const v = num(a(f)); if (v === undefined) err('TypeError', 'Dấu trừ đứng trước chỉ dùng cho số.'); return -v; }; }
      if (eat('+')) return unary();
      const a = postfix(); if (eat('**')) { const b = unary(); return f => { const u = a(f); return arith('**', u, b(f)); }; } return a;
    }
    function callArgs() {
      const pos = [], kws = [];
      while (!isOp(')')) {
        if (eat('*')) { const e = expr(); pos.push([1, e]); }
        else if (pk().t === 'ID' && T[k + 1].t === 'OP' && T[k + 1].v === '=') { const n = nx().v; k++; kws.push([n, expr()]); }
        else { const e = expr(); if (isKw('for')) { pos.push([0, comp(e, 'list')]); } else { if (kws.length) bad('Giá trị không có tên phải đứng trước giá trị có tên (như end=…).'); pos.push([0, e]); } }
        if (!eat(',')) break;
      }
      if (!isOp(')')) bad(['STR', 'NUM', 'ID'].includes(pk().t) ? `Giữa các phần trong ngoặc phải có dấu phẩy (trước ${show(pk())}).` : isOp('=') ? 'Trong ngoặc của lời gọi, không gán bằng dấu = như thế này được.' : 'Thiếu dấu đóng ngoặc ).');
      nx(); return [pos, kws];
    }
    function postfix() {
      let a = atom();
      for (; ;) {
        if (isOp('(')) { const ln = nx().line, x = a, [pos, kws] = callArgs(); a = f => { const fn = x(f), as = []; for (const [st, e] of pos) st ? as.push(...iter(e(f))) : as.push(e(f)); const kw = {}; for (const [n, e] of kws) kw[n] = e(f); R.line = ln; return call(fn, as, kw); }; a.isCall = 1; }
        else if (isOp('[')) {
          nx(); const x = a; let lo = null, hi = null, st = null, sl = false;
          if (!isOp(':')) lo = exprList(); if (eat(':')) { sl = true; if (!isOp(']') && !isOp(':')) hi = expr(); if (eat(':') && !isOp(']')) st = expr(); } need(']');
          if (sl) a = f => slice(x(f), lo && lo(f), hi && hi(f), st && st(f)); else { a = f => { const o = x(f); return getItem(o, lo(f)); }; a.set = (f, v) => setItem(x(f), lo(f), v); a.del = f => delItem(x(f), lo(f)); }
        }
        else if (isOp('.')) { nx(); const n = pk().t === 'KW' ? nx().v : nameTok(), x = a; a = f => getAttr(x(f), n); }
        else break;
      }
      return a;
    }
    function comp(e, kind, e2) { // [e for x in y if c]
      const L = []; // chuỗi for / if
      while (isKw('for') || isKw('if')) {
        if (eat('for')) { const names = target(); need('in'); const it = orE(); L.push({ names, it }); } else { nx(); L.push({ c: orE() }); }
      }
      return f => {
        const ns = L.flatMap(x => x.names ? x.names.all : []), keep = ns.map(n => [n, f.v.has(n), f.v.get(n)]), a = [], d = kind === 'dict' ? new Dict() : new PSet();
        const run = i => { tick(); if (i === L.length) { const v = e(f); kind === 'dict' ? d.m.set(key(v), [v, e2(f)]) : kind === 'set' ? d.m.set(key(v), v) : a.push(v); return; } const x = L[i]; if (x.c) { if (truth(x.c(f))) run(i + 1); return; } for (const v of iter(x.it(f))) { x.names.set(f, v, 1); run(i + 1); } };
        run(0); keep.forEach(([n, h, v]) => h ? f.v.set(n, v) : f.v.delete(n)); return kind === 'list' ? new List(a) : d;
      };
    }
    function atom() {
      const t = nx();
      if (t.t === 'NUM') { const v = t.v; return () => v; }
      if (t.t === 'STR') { const ps = [strPart(t)]; while (pk().t === 'STR') ps.push(strPart(nx())); return ps.length === 1 ? ps[0] : f => ps.map(p => p(f)).join(''); }
      if (t.t === 'ID') { const g = load(t.v), n = t.v, c = ctx; const a = f => g(f); a.id = n; a.set = (f, v, own) => store(f, n, v, c, own); a.del = f => { if (!f.v.delete(n)) err('NameError', `Chưa có biến “${n}”.`); }; return a; }
      if (t.t === 'KW') { if (t.v === 'True') return () => true; if (t.v === 'False') return () => false; if (t.v === 'None') return () => null; bad(`Từ khóa “${t.v}” đặt sai chỗ.`, t); }
      if (t.t === 'OP') {
        if (t.v === '(') { if (eat(')')) return () => new Tuple([]); const e = expr(); if (isKw('for')) { const c = comp(e, 'list'); need(')'); return c; } if (!isOp(',')) { need(')'); return e; } const L = [e]; while (eat(',')) { if (isOp(')')) break; L.push(expr()); } need(')'); return tup(L); }
        if (t.v === '[') { if (eat(']')) return () => new List([]); const e = expr(); if (isKw('for')) { const c = comp(e, 'list'); need(']'); return c; } const L = [e]; while (eat(',')) { if (isOp(']')) break; L.push(expr()); } if (!isOp(']')) bad(`Giữa các phần tử của danh sách phải có dấu phẩy (đang gặp ${show(pk())}).`); nx(); const a = f => new List(L.map(x => x(f))); a.items = L; return a; }
        if (t.v === '{') {
          if (eat('}')) return () => new Dict(); const e = expr();
          if (eat(':')) { const v = expr(); if (isKw('for')) { const c = comp(e, 'dict', v); need('}'); return c; } const L = [[e, v]]; while (eat(',')) { if (isOp('}')) break; const a = expr(); need(':', 'Trong từ điển, giữa khóa và giá trị phải có dấu hai chấm.'); L.push([a, expr()]); } need('}'); return f => { const d = new Dict(); for (const [a, b] of L) { const x = a(f); d.m.set(key(x), [x, b(f)]); } return d; }; }
          if (isKw('for')) { const c = comp(e, 'set'); need('}'); return c; } const L = [e]; while (eat(',')) { if (isOp('}')) break; L.push(expr()); } need('}'); return f => mkSet(L.map(x => x(f)));
        }
      }
      if (t.t === 'NL' || t.t === 'EOF') bad('Dòng này viết chưa xong, còn thiếu gì đó ở cuối.', T[k - 2] || t);
      if (t.v === '=') bad('Dấu = đặt sai chỗ. So sánh bằng nhau thì dùng hai dấu ==.', t);
      bad(`Gặp ${show(t)} ở chỗ không mong đợi.`, t);
    }
    const tup = L => { const a = f => new Tuple(L.map(x => x(f))); a.items = L; return a; };
    function exprList() { const e = expr(); if (!isOp(',')) return e; const L = [e]; while (eat(',')) { if (['NL', 'EOF'].includes(pk().t) || isOp('=') || isOp(')') || isOp(']') || isOp(':')) break; L.push(expr()); } return tup(L); }
    function strPart(t) {
      if (!t.f) { const v = t.r ? t.v : unescape(t.v); return () => v; }
      const P = []; let s = t.v, i = 0, buf = ''; const flush = () => { if (buf) { const v = t.r ? buf : unescape(buf); P.push(() => v); buf = ''; } };
      while (i < s.length) {
        const c = s[i];
        if (c === '{' && s[i + 1] === '{') { buf += '{'; i += 2; continue; } if (c === '}') { if (s[i + 1] !== '}') bad('Trong f-string thừa dấu }.', t); buf += '}'; i += 2; continue; }
        if (c !== '{') { buf += c === '\\' ? c + (s[++i] ?? '') : c; i++; continue; }
        flush(); let j = i + 1, d = 0, q = ''; for (; j < s.length; j++) { const x = s[j]; if (q) { if (x === q) q = ''; continue; } if (x === '"' || x === "'") q = x; else if ('([{'.includes(x)) d++; else if (d && ')]}'.includes(x)) d--; else if (!d && (x === '}' || x === ':' || (x === '!' && s[j + 1] !== '='))) break; }
        if (j >= s.length) bad('Trong f-string, mở dấu { thì phải đóng bằng dấu }.', t);
        const src = s.slice(i + 1, j); if (!src.trim()) bad('Trong f-string, giữa { } phải có tên biến hoặc phép tính.', t);
        let conv = ''; if (s[j] === '!') { conv = s[j + 1]; j += 2; } let spec = ''; if (s[j] === ':') { const e = s.indexOf('}', j); if (e < 0) bad('Trong f-string thiếu dấu }.', t); spec = s.slice(j + 1, e); j = e; }
        const e = parse(lex(src, t.line, true), ctx, true); P.push(f => { let v = e(f); if (conv === 'r') v = repr(v); return format(v, spec); }); i = j + 1;
      }
      flush(); return f => P.map(p => p(f)).join('');
    }
    if (inner) { const e = exprList(); if (pk().t !== 'EOF') bad('Biểu thức trong f-string viết chưa đúng.'); return e; }

    /* ---- câu lệnh ---- */
    function setter(a) {
      if (a.items) { const S = a.items.map(setter), all = S.flatMap(s => s.all); return { all, set: (f, v, own) => { const L = [...iter(v)]; if (L.length !== S.length) err('ValueError', `Vế trái có ${S.length} tên nhưng vế phải có ${L.length} giá trị.`); S.forEach((s, i) => s.set(f, L[i], own)); } }; }
      if (a.id) return { all: [a.id], set: a.set }; if (a.set) return { all: [], set: a.set };
      bad('Vế trái của dấu = phải là tên biến. Ví dụ: tuoi = 10', T[k - 1]);
    }
    const mark = s => { s.all.forEach(n => { if (!ctx.gl.has(n)) ctx.as.add(n); }); return s; };
    function target() { const L = [postfix()]; let c = false; while (eat(',')) { c = true; if (isKw('in')) break; L.push(postfix()); } return setter(c ? { items: L } : L[0]); }
    function block(what) {
      if (!eat(':')) bad(isOp('=') ? 'Trong điều kiện, so sánh bằng nhau phải viết hai dấu ==.' : `Cuối dòng ${what} phải có dấu hai chấm “:”.`, ['NL', 'EOF'].includes(pk().t) ? T[k - 1] : pk());
      if (pk().t !== 'NL') return seq(simpleLine());
      nx(); if (pk().t !== 'INDENT') err('IndentationError', `Các dòng nằm trong ${what} phải thụt vào 4 dấu cách.`, pk().t === 'EOF' ? T[k - 1].line : pk().line);
      nx(); const L = []; while (pk().t !== 'DEDENT' && pk().t !== 'EOF') L.push(...stmt()); if (pk().t === 'DEDENT') nx(); return seq(L);
    }
    const seq = L => { const n = L.length; return f => { for (let i = 0; i < n; i++) { const r = L[i](f); if (r) return r; } }; };
    const at = (line, fn) => f => { R.line = line; tick(); return fn(f); };
    function simpleLine() { const L = [simple()]; while (eat(';')) { if (pk().t === 'NL') break; L.push(simple()); } if (pk().t !== 'NL' && pk().t !== 'EOF') tail(); if (pk().t === 'NL') nx(); return L; }
    function tail() {
      const t = pk(), p = T[k - 1];
      if (p && p.t === 'ID' && (p.v === 'print' || p.v === 'input') && ['STR', 'NUM', 'ID'].includes(t.t)) bad(`Lệnh ${p.v} phải có ngoặc tròn: ${p.v}(…)`);
      if (p && p.t === 'ID' && /^(else|elif|if|for|while|def|import|return)$/i.test(p.v)) bad(`Lệnh “${p.v}” phải viết thường: ${p.v.toLowerCase()}`);
      if (isOp(':')) bad('Dấu “:” chỉ đặt ở cuối dòng if, elif, else, for, while, def.'); bad(`Dòng này viết chưa đúng ở chỗ ${show(t)}.`);
    }
    function simple() {
      const t = pk(), ln = t.line;
      if (t.t === 'KW') {
        if (eat('pass')) return at(ln, () => { });
        if (eat('break')) { if (!loop) bad('break chỉ dùng được bên trong vòng lặp.', t); return at(ln, () => BRK); }
        if (eat('continue')) { if (!loop) bad('continue chỉ dùng được bên trong vòng lặp.', t); return at(ln, () => CNT); }
        if (eat('return')) { if (!ctx.up) bad('return chỉ dùng được bên trong hàm (def).', t); if (['NL', 'EOF'].includes(pk().t) || isOp(';')) return at(ln, () => ({ r: null })); const e = exprList(); return at(ln, f => ({ r: e(f) })); }
        if (eat('global')) { do { ctx.gl.add(nameTok()); } while (eat(',')); return at(ln, () => { }); }
        if (eat('del')) { const e = postfix(); if (!e.del) bad('Chỉ xóa được biến hoặc phần tử.'); return at(ln, f => { e.del(f); }); }
        if (eat('import')) { const L = []; do { const n = nameTok(); let as = n; if (eat('as')) as = nameTok(); L.push([n, as]); ctx.as.add(as); } while (eat(',')); const c = ctx; return at(ln, f => { L.forEach(([n, as]) => store(f, as, mod(n), c)); }); }
        if (eat('from')) { const n = nameTok(); need('import'); const c = ctx; if (eat('*')) return at(ln, f => { const m = mod(n); for (const x in m.d) { c.as.add(x); store(f, x, m.d[x], c); } }); const L = []; do { const x = nameTok(); let as = x; if (eat('as')) as = nameTok(); L.push([x, as]); ctx.as.add(as); } while (eat(',')); return at(ln, f => { const m = mod(n); L.forEach(([x, as]) => { if (!(x in m.d)) err('ImportError', `Trong ${n} không có “${x}”.`); store(f, as, m.d[x], c); }); }); }
        if (eat('raise')) { const e = ['NL', 'EOF'].includes(pk().t) ? null : expr(); return at(ln, f => { const v = e ? e(f) : null; if (v instanceof PyErr) throw new PyErr(v.type, v.vi, ln); if (v instanceof Type) throw new PyErr(v.name, '', ln); err('RuntimeError', 'raise cần một lỗi.'); }); }
        if (eat('assert')) { const e = expr(); let m = null; if (eat(',')) m = expr(); return at(ln, f => { if (!truth(e(f))) err('AssertionError', m ? str(m(f)) : 'Điều kiện không đúng.'); }); }
        if (['class', 'with', 'yield', 'async', 'await', 'nonlocal'].includes(t.v)) bad(`Máy chạy Python của PandaSchool chưa hỗ trợ “${t.v}”. Con cài Python trên máy tính để dùng nhé.`, t);
        if (['else', 'elif'].includes(t.v)) bad(`“${t.v}” phải đi sau if và thụt lề bằng với if.`, t);
      }
      const e = exprList();
      if (isOp('=')) {
        if (e.isCall) bad('Vế trái của dấu = phải là tên biến, không phải lời gọi hàm.');
        const S = [mark(setter(e))]; let v = null; while (eat('=')) { v = exprList(); if (isOp('=')) S.push(mark(setter(v))); } return at(ln, f => { const x = v(f); S.forEach(s => s.set(f, x)); });
      }
      const o = pk(); if (o.t === 'OP' && /^(\+|-|\*|\/|\/\/|%|\*\*)=$/.test(o.v)) { nx(); const op = o.v.slice(0, -1), s = mark(setter(e)), v = exprList(); return at(ln, f => { const u = e(f), w = v(f); if (op === '+' && u instanceof List) { u.a.push(...iter(w)); s.set(f, u); } else s.set(f, arith(op, u, w)); }); }
      if (isOp('+') || isOp('-')) bad('Python không có ++ hay --. Con viết x += 1 nhé.');
      return at(ln, f => { e(f); });
    }
    const inLoop = fn => { loop++; const r = fn(); loop--; return r; };
    function stmt() {
      const t = pk(), ln = t.line;
      if (t.t === 'INDENT') err('IndentationError', 'Dòng này thụt vào không đúng chỗ. Chỉ thụt lề sau dòng kết thúc bằng dấu “:”.', ln);
      if (t.t === 'KW') {
        if (eat('if')) {
          const B = [[expr(), block('if')]]; let els = null; while (eat('elif')) B.push([expr(), block('elif')]); if (eat('else')) { if (!isOp(':') && !['NL', 'EOF'].includes(pk().t)) bad('else không có điều kiện. Muốn thêm điều kiện thì dùng elif.'); els = block('else'); }
          return [at(ln, f => { for (const [c, b] of B) if (truth(c(f))) return b(f); if (els) return els(f); })];
        }
        if (eat('while')) { const c = expr(), b = inLoop(() => block('while')); let els = null; if (eat('else')) els = block('else'); return [at(ln, f => { for (; ;) { R.line = ln; if (!truth(c(f))) break; tick(); const r = b(f); if (r === BRK) return; if (r && r !== CNT) return r; } if (els) return els(f); })]; }
        if (eat('for')) { const s = mark(target()); need('in', 'Vòng for viết là: for i in range(5):'); const it = exprList(), b = inLoop(() => block('for')); let els = null; if (eat('else')) els = block('else'); return [at(ln, f => { for (const v of iter(it(f))) { tick(); s.set(f, v); const r = b(f); if (r === BRK) return; if (r && r !== CNT) return r; } if (els) return els(f); })]; }
        if (eat('def')) {
          const n = nameTok(); ctx.as.add(n); need('(', `Sau tên hàm phải có ngoặc tròn: def ${n}():`); const ps = [];
          while (!isOp(')')) { const star = !!eat('*'), p = nameTok(); let d = null; if (eat('=')) d = expr(); else if (!star && ps.some(x => x.d)) bad('Tham số có giá trị mặc định phải đứng sau.'); ps.push({ n: p, d, star }); if (!eat(',')) break; }
          need(')'); const old = ctx, ol = loop; loop = 0; ctx = { as: new Set(ps.map(p => p.n)), gl: new Set(), up: old }; const c = ctx, b = block('hàm'); ctx = old; loop = ol;
          return [at(ln, f => { store(f, n, mkFunc(n, ps, ps.map(p => p.d ? p.d(f) : undefined), fr => { const r = b(fr); return r ? r.r : null; }, c, f), old); })];
        }
        if (eat('try')) {
          const b = block('try'), H = []; let els = null, fin = null;
          while (eat('except')) { let ty = null, as = null; if (!isOp(':')) { ty = expr(); if (eat('as')) { as = nameTok(); ctx.as.add(as); } } H.push([ty, as, block('except'), ctx]); } if (eat('else')) els = block('else'); if (eat('finally')) fin = block('finally'); if (!H.length && !fin) bad('Sau try phải có except.');
          return [at(ln, f => {
            let r; try { r = b(f); if (!r && els) r = els(f); }
            catch (e) { if (e instanceof RangeError) e = new PyErr('RecursionError', 'Hàm gọi chính nó quá nhiều lần.', R.line); if (!(e instanceof PyErr) || e.type === 'Dừng') throw e; const h = H.find(([ty]) => { if (!ty) return true; const v = ty(f), L = v instanceof Tuple ? v.a : [v]; return L.some(x => x.name === e.type || x.name === 'Exception' || (x.name === 'ArithmeticError' && e.type === 'ZeroDivisionError') || (x.name === 'LookupError' && /^(Index|Key)Error$/.test(e.type))); }); if (!h) throw e; if (h[1]) store(f, h[1], e, h[3]); r = h[2](f); }
            finally { if (fin) { const q = fin(f); if (q) r = q; } } return r;
          })];
        }
      }
      return simpleLine();
    }
    const L = []; while (pk().t !== 'EOF') { if (pk().t === 'NL') { nx(); continue; } L.push(...stmt()); } return seq(L);
  }

  /* ================= biến, hàm ================= */
  const near = (n, L) => { const lo = n.toLowerCase(), ds = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }; let best = null, bd = 9; for (const x of L) { const d = x.toLowerCase() === lo ? 0 : ds(lo, x.toLowerCase()); if (d < bd) { bd = d; best = x; } } return bd <= (n.length > 3 ? 2 : n.length > 1 ? 1 : 0) ? best : null; };
  function lookup(f, n, c) {
    if (c.gl.has(n)) { if (R.g.v.has(n)) return R.g.v.get(n); }
    else { if (f.v.has(n)) return f.v.get(n); if (c.up && c.as.has(n)) err('UnboundLocalError', `Trong hàm này biến “${n}” chưa có giá trị trước khi dùng.`); for (let u = f.up; u; u = u.up) if (u.v.has(n)) return u.v.get(n); }
    if (Object.hasOwn(BI, n)) return BI[n];
    const all = [...f.v.keys(), ...R.g.v.keys(), ...Object.keys(BI)], g = near(n, all);
    err('NameError', `Python không biết “${n}” là gì.` + (g ? ` Có phải con muốn viết “${g}”?` : ['random', 'math', 'turtle', 'time'].includes(n) ? ` Con thêm dòng “import ${n}” ở đầu chương trình nhé.` : ' Nếu là chữ thì đặt trong dấu nháy; nếu là biến thì phải gán giá trị trước.'));
  }
  function store(f, n, v, c, own) { if (!own && c.gl.has(n)) R.g.v.set(n, v); else f.v.set(n, v); }
  function mkFunc(name, ps, defs, body, c, up) {
    const star = ps.findIndex(p => p.star);
    return new Func(name, (as, kw) => {
      const v = new Map(), np = star >= 0 ? star : ps.length;
      if (as.length > np && star < 0) err('TypeError', `Hàm ${name}() cần ${ps.length} giá trị nhưng con đưa vào ${as.length}.`);
      ps.forEach((p, i) => { if (p.star) { v.set(p.n, new Tuple(as.slice(np))); return; } if (i < as.length && i < np) v.set(p.n, as[i]); else if (p.n in kw) v.set(p.n, kw[p.n]); else if (defs[i] !== undefined) v.set(p.n, defs[i]); else err('TypeError', `Gọi hàm ${name}() còn thiếu giá trị cho “${p.n}”.`); });
      for (const n in kw) if (!ps.some(p => p.n === n)) err('TypeError', `Hàm ${name}() không có tham số “${n}”.`);
      if (++R.depth > MAX_DEPTH) err('RecursionError', 'Hàm gọi chính nó quá nhiều lần mà không dừng.');
      const ln = R.line; const r = body({ v, up }); R.depth--; R.line = ln; return r === undefined ? null : r;
    });
  }
  function call(fn, as, kw) { tick(); if (fn instanceof Func || fn instanceof Type) return fn.f(as, kw); err('TypeError', `${tn(fn) === 'str' ? 'Một chuỗi chữ' : tn(fn) === 'int' || tn(fn) === 'float' ? 'Một con số' : 'Giá trị kiểu ' + tn(fn)} không phải là hàm nên không đặt ngoặc ( ) ngay sau được. Muốn nhân thì phải viết dấu *.`); }

  /* ================= giá trị ================= */
  const tn = v => v === null ? 'NoneType' : typeof v === 'bigint' ? 'int' : typeof v === 'number' ? 'float' : typeof v === 'string' ? 'str' : typeof v === 'boolean' ? 'bool' : v instanceof List ? 'list' : v instanceof Tuple ? 'tuple' : v instanceof Dict ? 'dict' : v instanceof PSet ? 'set' : v instanceof Range ? 'range' : v instanceof Func ? 'function' : v instanceof Type ? 'type' : v instanceof Mod ? 'module' : v instanceof PyErr ? v.type : v.name || 'object';
  const VN = { str: 'chữ (str)', int: 'số nguyên (int)', float: 'số thực (float)', list: 'danh sách (list)', tuple: 'bộ (tuple)', dict: 'từ điển (dict)', NoneType: 'None (không có giá trị)', bool: 'đúng/sai (bool)', range: 'range', function: 'hàm' };
  const vt = v => VN[tn(v)] || tn(v);
  const num = v => typeof v === 'boolean' ? BigInt(v) : typeof v === 'bigint' || typeof v === 'number' ? v : undefined;
  const int = (v, vi) => { const n = num(v); if (typeof n !== 'bigint') err('TypeError', vi || `Chỗ này cần số nguyên, không phải ${vt(v)}.`); return Number(n); };
  const flt = v => { const n = num(v); if (n === undefined) err('TypeError', `Chỗ này cần một số, không phải ${vt(v)}.`); return Number(n); };
  const truth = v => v === null ? false : typeof v === 'boolean' ? v : typeof v === 'bigint' ? v !== 0n : typeof v === 'number' ? v !== 0 : typeof v === 'string' ? v !== '' : v instanceof List || v instanceof Tuple ? v.a.length > 0 : v instanceof Dict || v instanceof PSet ? v.m.size > 0 : v instanceof Range ? v.n > 0 : true;
  const chars = s => /[\ud800-\udfff]/.test(s) ? Array.from(s) : s;
  function key(v) { const n = num(v); if (typeof n === 'bigint') return 'n' + n; if (typeof n === 'number') return 'n' + (Number.isInteger(n) ? BigInt(n) : n); if (typeof v === 'string') return 's' + v; if (v === null) return 'N'; if (v instanceof Tuple) return 't(' + v.a.map(x => { const k = key(x); return k.length + ':' + k; }).join('') + ')'; if (v instanceof List || v instanceof Dict || v instanceof PSet) err('TypeError', `Không dùng ${vt(v)} làm khóa được.`); return v; }
  const mkSet = L => { const s = new PSet(); for (const x of L) { const k = key(x); if (!s.m.has(k)) s.m.set(k, x); } return s; };
  function* iter(v) {
    if (typeof v === 'string') { yield* chars(v); return; } if (v instanceof List) { for (let i = 0; i < v.a.length; i++) yield v.a[i]; return; } if (v instanceof Tuple) { yield* v.a; return; }
    if (v instanceof Range) { const n = v.n; for (let i = 0; i < n; i++) yield BigInt(v.a + i * v.s); return; }
    if (v instanceof Dict) { const n = v.m.size; for (const [k] of v.m.values()) { yield k; if (v.m.size !== n) err('RuntimeError', 'Không được thêm, xóa khóa của từ điển khi đang duyệt nó.'); } return; } if (v instanceof PSet) { yield* v.m.values(); return; }
    err('TypeError', typeof v === 'bigint' ? 'Không lặp qua một con số được. Con có quên range() không? Ví dụ: for i in range(5):' : `Không lặp qua ${vt(v)} được.`);
  }
  const fstr = x => { if (!isFinite(x)) return isNaN(x) ? 'nan' : x > 0 ? 'inf' : '-inf'; if (Object.is(x, -0)) return '-0.0'; const a = Math.abs(x); if (a && (a >= 1e16 || a < 1e-4)) { let [m, e] = x.toExponential().split('e'); return m + 'e' + e[0] + e.slice(1).padStart(2, '0'); } const s = String(x); return /[.e]/.test(s) ? s : s + '.0'; };
  const srepr = s => { const q = s.includes("'") && !s.includes('"') ? '"' : "'"; return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/\r/g, '\\r').replace(q === "'" ? /'/g : /(?!)/g, "\\'") + q; };
  function repr(v, d = 0) {
    if (d > 60) return '...'; const r = x => repr(x, d + 1);
    if (v === null) return 'None'; if (typeof v === 'boolean') return v ? 'True' : 'False'; if (typeof v === 'bigint') return v.toString(); if (typeof v === 'number') return fstr(v); if (typeof v === 'string') return srepr(v);
    if (v instanceof List) return '[' + v.a.map(r).join(', ') + ']'; if (v instanceof Tuple) return '(' + v.a.map(r).join(', ') + (v.a.length === 1 ? ',)' : ')'); if (v instanceof Dict) return '{' + [...v.m.values()].map(([k, x]) => r(k) + ': ' + r(x)).join(', ') + '}'; if (v instanceof PSet) return v.m.size ? '{' + [...v.m.values()].map(r).join(', ') + '}' : 'set()';
    if (v instanceof Range) return `range(${v.a}, ${v.b}${v.s !== 1 ? ', ' + v.s : ''})`; if (v instanceof Type) return `<class '${v.name}'>`; if (v instanceof Func) return `<function ${v.name}>`; if (v instanceof Mod) return `<module '${v.name}'>`; if (v instanceof PyErr) return `${v.type}(${srepr(v.vi)})`; return `<${v.name}>`;
  }
  const str = v => typeof v === 'string' ? v : v instanceof PyErr ? v.vi : repr(v);
  /** làm tròn đúng như Python (nửa thì về số chẵn) */
  function fixed(x, n) { let s = Math.abs(x).toFixed(n); if (Math.abs(x) < 1e21) { const t = Math.abs(x).toFixed(Math.min(100, n + 40)), cut = t.length - Math.min(100, n + 40) + n, rest = t.slice(n ? cut : cut).replace('.', ''); if (/^50*$/.test(rest)) { const head = t.slice(0, cut).replace(/\.$/, ''), last = +head[head.length - 1]; if (last % 2 === 0) s = head; } } return (x < 0 || Object.is(x, -0) ? '-' : '') + s; }
  function format(v, spec) {
    if (!spec) return str(v); const m = /^(?:(.)?([<>^=]))?([+ -])?(0)?(\d+)?(,)?(?:\.(\d+))?([a-zA-Z%])?$/u.exec(spec); if (!m) err('ValueError', `Cách định dạng “${spec}” chưa đúng.`);
    let [, fill, al, sg, z, w, comma, pr, ty] = m, n = num(v), s, isN = n !== undefined && typeof v !== 'boolean';
    if (isN && ty !== 's') {
      if (ty === 'd' && typeof n === 'number') err('ValueError', 'Định dạng d chỉ dùng cho số nguyên.');
      if (ty === 'f' || ty === 'F') s = fixed(Number(n), pr === undefined ? 6 : +pr); else if (ty === '%') s = fixed(Number(n) * 100, pr === undefined ? 6 : +pr) + '%'; else if (ty === 'b') s = n.toString(2); else if (ty === 'x') s = n.toString(16); else if (ty === 'X') s = n.toString(16).toUpperCase(); else if (ty === 'e') { const [a, e] = Number(n).toExponential(pr === undefined ? 6 : +pr).split('e'); s = a + 'e' + e[0] + e.slice(1).padStart(2, '0'); } else if (pr !== undefined && typeof n === 'number') { s = String(+n.toPrecision(+pr || 1)); if (!ty && !/[.e]/.test(s)) s += '.0'; } else s = repr(n);
      if (comma) s = s.replace(/^(-?)(\d+)/, (_, a, b) => a + b.replace(/\B(?=(\d{3})+(?!\d))/g, ',')); if (sg && sg !== '-' && s[0] !== '-') s = sg + s;
    } else { if (ty && ty !== 's') err('ValueError', `Định dạng “${ty}” chỉ dùng cho số, không dùng cho ${vt(v)}.`); s = str(v); if (pr !== undefined) s = [...s].slice(0, +pr).join(''); }
    if (w) { const L = [...s].length, g = +w - L; if (g > 0) { if (z && !al && isN) { const sn = /^[+-]/.test(s) ? s[0] : ''; s = sn + '0'.repeat(g) + s.slice(sn.length); } else { al = al || (isN ? '>' : '<'); fill = fill || ' '; const l = al === '<' ? 0 : al === '>' ? g : Math.floor(g / 2); s = fill.repeat(l) + s + fill.repeat(g - l); } } } return s;
  }
  function eq(a, b) {
    if (a === b) return true; const x = num(a), y = num(b); if (x !== undefined && y !== undefined) return x == y; // eslint-disable-line eqeqeq
    if ((a instanceof List && b instanceof List) || (a instanceof Tuple && b instanceof Tuple)) return a.a.length === b.a.length && a.a.every((v, i) => eq(v, b.a[i]));
    if (a instanceof Dict && b instanceof Dict) return a.m.size === b.m.size && [...a.m].every(([k, [, v]]) => b.m.has(k) && eq(v, b.m.get(k)[1])); if (a instanceof PSet && b instanceof PSet) return a.m.size === b.m.size && [...a.m.keys()].every(k => b.m.has(k));
    if (a instanceof Range && b instanceof Range) return a.n === b.n && (!a.n || (a.a === b.a && (a.n === 1 || a.s === b.s))); return false;
  }
  function lt(a, b, op = '<') {
    const x = num(a), y = num(b); if (x !== undefined && y !== undefined) return x < y; if (typeof a === 'string' && typeof b === 'string') return a < b;
    if ((a instanceof List && b instanceof List) || (a instanceof Tuple && b instanceof Tuple)) { for (let i = 0; i < Math.min(a.a.length, b.a.length); i++) if (!eq(a.a[i], b.a[i])) return lt(a.a[i], b.a[i], op); return a.a.length < b.a.length; }
    err('TypeError', `Không so sánh lớn bé giữa ${vt(a)} và ${vt(b)} được.` + (typeof a === 'string' || typeof b === 'string' ? ' Có phải con quên int() khi dùng input()?' : ''));
  }
  function has(c, x) { if (typeof c === 'string') { if (typeof x !== 'string') err('TypeError', 'Tìm trong chuỗi chữ thì thứ cần tìm cũng phải là chữ.'); return c.includes(x); } if (c instanceof Dict || c instanceof PSet) return c.m.has(key(x)); for (const v of iter(c)) if (eq(v, x)) return true; return false; }
  function cmp(o, a, b) { switch (o) { case '==': return eq(a, b); case '!=': return !eq(a, b); case '<': return lt(a, b, o); case '>': return lt(b, a, o); case '<=': return !lt(b, a, o) || (typeof a === 'number' && isNaN(a) && false); case '>=': return !lt(a, b, o); case 'in': return has(b, a); case 'not in': return !has(b, a); case 'is': return a === b; case 'is not': return a !== b; } }
  const zero = () => err('ZeroDivisionError', 'Không chia cho 0 được.');
  function arith(o, a, b) {
    const x = num(a), y = num(b);
    if (x !== undefined && y !== undefined) {
      if (typeof x === 'bigint' && typeof y === 'bigint') switch (o) {
        case '+': return x + y; case '-': return x - y; case '*': return x * y; case '/': if (!y) zero(); return Number(x) / Number(y);
        case '//': { if (!y) zero(); const q = x / y; return x % y !== 0n && (x < 0n) !== (y < 0n) ? q - 1n : q; } case '%': { if (!y) zero(); const r = x % y; return r !== 0n && (r < 0n) !== (y < 0n) ? r + y : r; }
        case '**': if (y < 0n) { if (!x) zero(); return Number(x) ** Number(y); } if (y > 1n && x.toString(2).length * Number(y) > 200000) err('OverflowError', 'Kết quả lớn quá, máy không tính nổi.'); return x ** y; case '|': return x | y; case '&': return x & y; case '^': return x ^ y;
      }
      const u = Number(x), v = Number(y);
      switch (o) { case '+': return u + v; case '-': return u - v; case '*': return u * v; case '/': if (!v) zero(); return u / v; case '//': if (!v) zero(); return Math.floor(u / v); case '%': { if (!v) zero(); const r = u % v; return r && (r < 0) !== (v < 0) ? r + v : r; } case '**': return u ** v; }
    }
    if (o === '+') { if (typeof a === 'string' && typeof b === 'string') { if (a.length + b.length > 1e6) err('MemoryError', 'Chuỗi dài quá.'); return a + b; } if (a instanceof List && b instanceof List) return new List(a.a.concat(b.a)); if (a instanceof Tuple && b instanceof Tuple) return new Tuple(a.a.concat(b.a)); if (typeof a === 'string' || typeof b === 'string') err('TypeError', `Không cộng ${vt(a)} với ${vt(b)} được. Muốn ghép chữ thì đổi số thành chữ bằng str(…) hoặc dùng f-string; muốn tính toán thì đổi chữ thành số bằng int(…).`); }
    if (o === '*') { const [s, n] = typeof x === 'bigint' ? [b, x] : [a, y]; if (typeof n === 'bigint') { const c = Math.max(0, Number(n)); const size = typeof s === 'string' ? s.length : s && s.a ? s.a.length : 0; if (size * c > 1e6) err('MemoryError', 'Kết quả dài quá.'); if (typeof s === 'string') return s.repeat(c); if (s instanceof List || s instanceof Tuple) { const L = []; for (let i = 0; i < c; i++) L.push(...s.a); return new s.constructor(L); } } }
    if (o === '%' && typeof a === 'string') { const L = b instanceof Tuple ? [...b.a] : [b]; return a.replace(/%(?:%|([-0]?\d*)(\.\d+)?([dsf]))/g, (m, w, p, t) => m === '%%' ? '%' : format(t === 'd' ? BigInt(Math.trunc(flt(L[0]))) && BigInt(Math.trunc(flt(L.shift()))) : t === 's' ? str(L.shift()) : L.shift(), (w ? (w[0] === '-' ? '<' + w.slice(1) : t === 's' ? '>' + w : w) : '') + (p || '') + (t === 'f' ? 'f' : ''))); }
    if (a instanceof PSet && b instanceof PSet) { const A = [...a.m.values()], B = [...b.m.values()]; if (o === '|') return mkSet([...A, ...B]); if (o === '&') return mkSet(A.filter(v => has(b, v))); if (o === '-') return mkSet(A.filter(v => !has(b, v))); if (o === '^') return mkSet([...A.filter(v => !has(b, v)), ...B.filter(v => !has(a, v))]); }
    err('TypeError', `Không thực hiện phép ${o} giữa ${vt(a)} và ${vt(b)} được.` + (typeof a === 'string' || typeof b === 'string' ? ' Dữ liệu từ input() là chữ, con đổi sang số bằng int(…) nhé.' : a === null || b === null ? ' Có phải hàm của con quên return?' : ''));
  }

  /* ---- lấy phần tử ---- */
  const seqOf = o => typeof o === 'string' ? chars(o) : o.a;
  function idx(o, i, n) { let k = int(i, `Vị trí phải là số nguyên, không phải ${vt(i)}.`); if (k < 0) k += n; if (k < 0 || k >= n) err('IndexError', n ? `Không có vị trí ${i}. Ở đây có ${n} phần tử, đánh số từ 0 đến ${n - 1}.` : 'Ở đây chưa có phần tử nào.'); return k; }
  function getItem(o, i) {
    if (typeof o === 'string' || o instanceof List || o instanceof Tuple) { const s = seqOf(o); return s[idx(o, i, s.length)]; } if (o instanceof Range) return BigInt(o.a + idx(o, i, o.n) * o.s);
    if (o instanceof Dict) { const e = o.m.get(key(i)); if (!e) err('KeyError', `Trong từ điển không có khóa ${repr(i)}.`); return e[1]; } err('TypeError', `Không lấy phần tử [ ] từ ${vt(o)} được.`);
  }
  function setItem(o, i, v) { if (o instanceof List) o.a[idx(o, i, o.a.length)] = v; else if (o instanceof Dict) { const k = key(i), e = o.m.get(k); if (e) e[1] = v; else o.m.set(k, [i, v]); } else err('TypeError', typeof o === 'string' ? 'Không sửa từng chữ cái trong chuỗi được. Con tạo chuỗi mới nhé.' : `Không gán phần tử cho ${vt(o)} được.`); }
  function delItem(o, i) { if (o instanceof List) o.a.splice(idx(o, i, o.a.length), 1); else if (o instanceof Dict) { if (!o.m.delete(key(i))) err('KeyError', `Không có khóa ${repr(i)}.`); } else err('TypeError', 'Không xóa được phần tử này.'); }
  function slice(o, lo, hi, st) {
    const isR = o instanceof Range; if (!(typeof o === 'string' || o instanceof List || o instanceof Tuple || isR)) err('TypeError', `Không cắt ${vt(o)} được.`);
    const s = isR ? [...iter(o)] : seqOf(o), n = s.length, d = st === null ? 1 : int(st); if (!d) err('ValueError', 'Bước nhảy không được bằng 0.'); const c = (v, a, lo0, hi0) => v === null ? a : (v = int(v), v < 0 && (v += n), Math.min(hi0, Math.max(lo0, v)));
    const a = d > 0 ? c(lo, 0, 0, n) : c(lo, n - 1, -1, n - 1), b = d > 0 ? c(hi, n, 0, n) : c(hi, -1, -1, n - 1), L = []; for (let i = a; d > 0 ? i < b : i > b; i += d) L.push(s[i]); return typeof o === 'string' ? L.join('') : new (isR ? List : o.constructor)(L);
  }

  /* ================= phương thức ================= */
  const big = n => BigInt(n), S = v => typeof v === 'string' ? v : err('TypeError', `Chỗ này cần chữ (str), không phải ${vt(v)}.`);
  const isAll = re => s => s !== '' && [...s].every(c => re.test(c));
  const cap = s => { const c = [...s]; return c.length ? c[0].toUpperCase() + c.slice(1).join('').toLowerCase() : ''; };
  const strip = (s, cs, l, r) => { const c = [...s], t = x => cs == null ? /\s/.test(x) : cs.includes(x); let i = 0, j = c.length; if (l) while (i < j && t(c[i])) i++; if (r) while (j > i && t(c[j - 1])) j--; return c.slice(i, j).join(''); };
  const pad = (s, w, a, f = ' ') => format(s, `${f}${a}${int(w)}`);
  const fmtCall = (s, as, kw) => { let n = 0; return s.replace(/\{\{|\}\}|\{([^{}:]*)(?::([^{}]*))?\}/g, (m, k, sp) => { if (m === '{{') return '{'; if (m === '}}') return '}'; const v = k === '' ? as[n++] : /^\d+$/.test(k) ? as[+k] : kw[k]; if (v === undefined) err('IndexError', 'format() thiếu giá trị để điền.'); return format(v, sp || ''); }); };
  const sortL = (L, kw) => { const f = kw.key, ks = L.map(v => [f && f !== null ? call(f, [v], {}) : v, v]), r = kw.reverse !== undefined && truth(kw.reverse); if (r) ks.reverse(); ks.sort((a, b) => lt(a[0], b[0]) ? -1 : lt(b[0], a[0]) ? 1 : 0); if (r) ks.reverse(); return ks.map(x => x[1]); };
  const find = (s, x, a, r) => { S(x); const i = r ? s.lastIndexOf(x) : s.indexOf(x, a === undefined ? 0 : int(a)); return i < 0 ? -1 : [...s.slice(0, i)].length; };
  const count = (s, x) => x === '' ? s.length + 1 : s.split(x).length - 1;
  const M = {
    str: {
      upper: s => s.toUpperCase(), lower: s => s.toLowerCase(), title: s => s.replace(/\p{L}[\p{L}\p{M}]*/gu, cap), capitalize: cap, strip: (s, [c]) => strip(s, c, 1, 1), lstrip: (s, [c]) => strip(s, c, 1, 0), rstrip: (s, [c]) => strip(s, c, 0, 1), swapcase: s => [...s].map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(''),
      split: (s, [d, m], kw) => { d = d ?? kw.sep ?? null; if (d === '') err('ValueError', 'Dấu phân cách không được rỗng.'); if (d === null) return new List(s.trim() ? s.trim().split(/\s+/) : []); let L = s.split(S(d)); if (m !== undefined) { const k = int(m); if (k >= 0 && L.length > k + 1) L = [...L.slice(0, k), L.slice(k).join(d)]; } return new List(L); },
      splitlines: s => new List(s.split('\n')), join: (s, [L]) => [...iter(L)].map(x => typeof x === 'string' ? x : err('TypeError', 'join() chỉ ghép các chuỗi chữ. Con đổi số thành chữ bằng str(…) trước nhé.')).join(s), replace: (s, [a, b, c]) => { S(a); S(b); if (c === undefined) return s.split(a).join(b); let n = int(c); return s.replace(new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), m => n-- > 0 ? b : m); },
      find: (s, [x, a]) => big(find(s, x, a)), rfind: (s, [x]) => big(find(s, x, 0, 1)), index: (s, [x]) => { const i = find(s, x); if (i < 0) err('ValueError', `Không tìm thấy ${repr(x)} trong chuỗi.`); return big(i); }, count: (s, [x]) => big(count(s, S(x))),
      startswith: (s, [x]) => s.startsWith(S(x)), endswith: (s, [x]) => s.endsWith(S(x)), isdigit: isAll(/\p{Nd}/u), isnumeric: isAll(/\p{N}/u), isdecimal: isAll(/\p{Nd}/u), isalpha: isAll(/\p{L}/u), isalnum: isAll(/[\p{L}\p{N}]/u), isspace: isAll(/\s/), isupper: s => /\p{Lu}/u.test(s) && !/\p{Ll}/u.test(s), islower: s => /\p{Ll}/u.test(s) && !/\p{Lu}/u.test(s),
      center: (s, [w, f]) => { const g = int(w) - [...s].length; if (g <= 0) return s; const l = Math.floor(g / 2) + (g & int(w) & 1); return (f || ' ').repeat(l) + s + (f || ' ').repeat(g - l); }, ljust: (s, [w, f]) => pad(s, w, '<', f), rjust: (s, [w, f]) => pad(s, w, '>', f), zfill: (s, [w]) => { const g = int(w) - s.length, n = /^[+-]/.test(s) ? 1 : 0; return g > 0 ? s.slice(0, n) + '0'.repeat(g) + s.slice(n) : s; }, format: fmtCall,
    },
    list: {
      append: (o, [x]) => { if (x === undefined) err('TypeError', 'append() cần một giá trị để thêm vào.'); if (o.a.length > 5e5) err('MemoryError', 'Danh sách dài quá.'); o.a.push(x); return null; }, pop: (o, [i]) => { const k = i === undefined ? idx(o, -1n, o.a.length) : idx(o, i, o.a.length); return o.a.splice(k, 1)[0]; }, insert: (o, [i, x]) => { let k = int(i); if (k < 0) k = Math.max(0, k + o.a.length); o.a.splice(k, 0, x); return null; },
      remove: (o, [x]) => { const i = o.a.findIndex(v => eq(v, x)); if (i < 0) err('ValueError', `Trong danh sách không có ${repr(x)} để xóa.`); o.a.splice(i, 1); return null; }, sort: (o, _, kw) => { o.a = sortL(o.a, kw); return null; }, reverse: o => { o.a.reverse(); return null; }, index: (o, [x]) => { const i = o.a.findIndex(v => eq(v, x)); if (i < 0) err('ValueError', `Trong danh sách không có ${repr(x)}.`); return big(i); },
      count: (o, [x]) => big(o.a.filter(v => eq(v, x)).length), extend: (o, [L]) => { o.a.push(...[...iter(L)]); return null; }, clear: o => { o.a.length = 0; return null; }, copy: o => new List([...o.a]),
    },
    tuple: { index: (o, [x]) => M.list.index(o, [x]), count: (o, [x]) => M.list.count(o, [x]) },
    dict: {
      keys: o => new List([...o.m.values()].map(e => e[0])), values: o => new List([...o.m.values()].map(e => e[1])), items: o => new List([...o.m.values()].map(e => new Tuple([e[0], e[1]]))), get: (o, [k, d]) => { const e = o.m.get(key(k)); return e ? e[1] : d === undefined ? null : d; },
      pop: (o, [k, d]) => { const x = key(k), e = o.m.get(x); if (!e) { if (d !== undefined) return d; err('KeyError', `Không có khóa ${repr(k)}.`); } o.m.delete(x); return e[1]; }, update: (o, [d]) => { d.m.forEach(([k, v]) => setItem(o, k, v)); return null; }, setdefault: (o, [k, d]) => { const x = key(k); if (!o.m.has(x)) o.m.set(x, [k, d ?? null]); return o.m.get(x)[1]; }, clear: o => { o.m.clear(); return null; }, copy: o => { const d = new Dict(); o.m.forEach(([k, v], x) => d.m.set(x, [k, v])); return d; },
    },
    set: { add: (o, [x]) => { const k = key(x); if (!o.m.has(k)) o.m.set(k, x); return null; }, remove: (o, [x]) => { if (!o.m.delete(key(x))) err('KeyError', `Không có ${repr(x)}.`); return null; }, discard: (o, [x]) => { o.m.delete(key(x)); return null; }, union: (o, [b]) => mkSet([...iter(o), ...iter(b)]), intersection: (o, [b]) => mkSet([...iter(o)].filter(v => has(b, v))), difference: (o, [b]) => mkSet([...iter(o)].filter(v => !has(b, v))), clear: o => { o.m.clear(); return null; }, copy: o => mkSet([...iter(o)]) },
  };
  function getAttr(o, n) {
    if (o instanceof Mod || o instanceof Obj) { if (Object.hasOwn(o.d, n)) return o.d[n]; const g = near(n, Object.keys(o.d)); err('AttributeError', `${o.name} không có lệnh “${n}”.` + (g ? ` Có phải con muốn viết “${g}”?` : '')); }
    const t = tn(o), m = M[t]; if (m && Object.hasOwn(m, n)) return new Func(n, (as, kw) => m[n](o, as, kw)); const g = m && near(n, Object.keys(m));
    err('AttributeError', `${o === null ? 'None' : 'Giá trị kiểu ' + vt(o)} không có lệnh “.${n}”.` + (g ? ` Có phải con muốn viết “.${g}”?` : ''));
  }

  /* ================= hàm có sẵn ================= */
  const fn = (n, f) => new Func(n, f);
  const out = (s, k = 'out') => { R.len += s.length; if (R.len > MAX_OUT) throw new PyErr('Dừng', 'Chương trình in ra quá nhiều chữ, có lẽ vòng lặp không dừng.', R.line); const l = R.out[R.out.length - 1]; if (l && l[0] === k) l[1] += s; else R.out.push([k, s]); };
  const toInt = ([v, b]) => {
    if (v === undefined) return 0n; if (typeof v === 'string') { const s = v.trim().replace(/(\d)_(?=\d)/g, '$1'); if (b !== undefined) { const x = parseInt(s, int(b)); if (isNaN(x)) err('ValueError', `Không đổi ${repr(v)} thành số được.`); return big(x); } if (/^[+-]?\d+$/.test(s)) return big(s.replace(/^\+/, '')); err('ValueError', s === '' ? 'Con chưa nhập gì nên không đổi thành số được.' : /^[+-]?\d*[.,]\d+$/.test(s) ? `“${v}” là số có phần thập phân. Dùng float(…) và viết dấu chấm, ví dụ 3.5.` : /\s/.test(s) ? `“${v}” có nhiều phần. Con tách ra bằng split() trước rồi mới đổi từng phần.` : `Không đổi “${v}” thành số nguyên được.`); }
    const n = num(v); if (typeof n === 'bigint') return n; if (typeof n === 'number') { if (!isFinite(n)) err('OverflowError', 'Số lớn quá.'); return big(Math.trunc(n)); } err('TypeError', `Không đổi ${vt(v)} thành số được.`);
  };
  const toFlt = ([v]) => { if (v === undefined) return 0; if (typeof v === 'string') { const s = v.trim(); if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) return parseFloat(s); err('ValueError', s.includes(',') ? `“${v}”: Python dùng dấu chấm, không dùng dấu phẩy. Ví dụ 3.5.` : `Không đổi “${v}” thành số được.`); } return flt(v); };
  const best = (name, up) => (as, kw) => { let L = as.length === 1 ? [...iter(as[0])] : as; if (!L.length) { if (kw.default !== undefined) return kw.default; err('ValueError', `${name}() không dùng được với danh sách rỗng.`); } const k = kw.key ? v => call(kw.key, [v], {}) : v => v; let b = L[0], bk = k(b); for (let i = 1; i < L.length; i++) { const x = k(L[i]); if (up ? lt(bk, x) : lt(x, bk)) { b = L[i]; bk = x; } } return b; };
  const BI = {
    print: fn('print', (as, kw) => { for (const k in kw) if (!['end', 'sep', 'flush'].includes(k)) err('TypeError', `print() không có “${k}”.`); out(as.map(str).join(kw.sep ?? ' ') + (kw.end ?? '\n')); return null; }),
    input: fn('input', ([p]) => { const q = p === undefined ? '' : str(p); if (R.ip >= R.inputs.length) { if (R.eof) err('EOFError', 'Chương trình hỏi thêm dữ liệu nhưng bài không cho nữa. Con xem lại số lần dùng input().'); if (q) out(q, 'ask'); throw new Need(q); } const v = String(R.inputs[R.ip++]); if (q) out(q, 'ask'); out(v + '\n', 'in'); return v; }),
    int: new Type('int', toInt), float: new Type('float', toFlt), str: new Type('str', ([v]) => v === undefined ? '' : str(v)), bool: new Type('bool', ([v]) => v === undefined ? false : truth(v)), list: new Type('list', ([v]) => new List(v === undefined ? [] : [...iter(v)])), tuple: new Type('tuple', ([v]) => new Tuple(v === undefined ? [] : [...iter(v)])), set: new Type('set', ([v]) => mkSet(v === undefined ? [] : iter(v))),
    dict: new Type('dict', ([v], kw) => { const d = new Dict(); if (v instanceof Dict) return M.dict.copy(v); if (v !== undefined) for (const e of iter(v)) { const [a, b] = [...iter(e)]; setItem(d, a, b); } for (const k in kw) setItem(d, k, kw[k]); return d; }),
    range: fn('range', as => { const v = as.map(x => int(x, `range() cần số nguyên, không phải ${vt(x)}.` + (typeof x === 'string' ? ' Con đổi bằng int(…) nhé.' : ''))); if (!v.length || v.length > 3) err('TypeError', 'range() cần từ 1 đến 3 số.'); if (v[2] === 0) err('ValueError', 'Bước nhảy của range() không được bằng 0.'); return v.length === 1 ? new Range(0, v[0], 1) : new Range(v[0], v[1], v[2] ?? 1); }),
    len: fn('len', ([v]) => { if (typeof v === 'string' || v instanceof List || v instanceof Tuple) return big(seqOf(v).length); if (v instanceof Dict || v instanceof PSet) return big(v.m.size); if (v instanceof Range) return big(v.n); err('TypeError', `len() không dùng cho ${vt(v === undefined ? null : v)}.` + (typeof v === 'bigint' ? ' Muốn đếm chữ số thì dùng len(str(…)).' : '')); }),
    abs: fn('abs', ([v]) => { const n = num(v); if (n === undefined) err('TypeError', 'abs() cần một số.'); return n < 0 ? -n : n; }), max: fn('max', best('max', 1)), min: fn('min', best('min', 0)), sum: fn('sum', ([L, s]) => { let t = s === undefined ? 0n : s; for (const v of iter(L)) t = arith('+', t, v); return t; }),
    round: fn('round', ([v, n]) => { const x = num(v); if (x === undefined) err('TypeError', 'round() cần một số.'); if (typeof x === 'bigint') return x; if (n === undefined || n === null) return big(fixed(x, 0)); const k = int(n); return k < 0 ? Math.round(x / 10 ** -k) * 10 ** -k : parseFloat(fixed(x, k)); }),
    sorted: fn('sorted', ([L], kw) => new List(sortL([...iter(L)], kw))), reversed: fn('reversed', ([L]) => new List([...iter(L)].reverse())), enumerate: fn('enumerate', ([L, s], kw) => { let i = int(s ?? kw.start ?? 0n); return new List([...iter(L)].map(v => new Tuple([big(i++), v]))); }), zip: fn('zip', as => { const A = as.map(x => [...iter(x)]), n = A.length ? Math.min(...A.map(x => x.length)) : 0; return new List(Array.from({ length: n }, (_, i) => new Tuple(A.map(x => x[i])))); }),
    map: fn('map', ([f, L]) => new List([...iter(L)].map(v => call(f, [v], {})))), filter: fn('filter', ([f, L]) => new List([...iter(L)].filter(v => truth(f === null ? v : call(f, [v], {}))))), any: fn('any', ([L]) => [...iter(L)].some(truth)), all: fn('all', ([L]) => [...iter(L)].every(truth)),
    ord: fn('ord', ([c]) => { if (typeof c !== 'string' || [...c].length !== 1) err('TypeError', 'ord() cần đúng 1 kí tự.'); return big(c.codePointAt(0)); }), chr: fn('chr', ([n]) => String.fromCodePoint(int(n))), divmod: fn('divmod', ([a, b]) => new Tuple([arith('//', a, b), arith('%', a, b)])), pow: fn('pow', ([a, b, c]) => c === undefined ? arith('**', a, b) : arith('%', arith('**', a, b), c)), bin: fn('bin', ([n]) => (int(n) < 0 ? '-' : '') + '0b' + Math.abs(int(n)).toString(2)), hex: fn('hex', ([n]) => '0x' + int(n).toString(16)), repr: fn('repr', ([v]) => repr(v)), next: fn('next', () => err('NameError', 'PandaSchool chưa hỗ trợ next().')),
    type: fn('type', ([v]) => BI[tn(v)] instanceof Type ? BI[tn(v)] : new Type(tn(v), () => null)), isinstance: fn('isinstance', ([v, t]) => (t instanceof Tuple ? t.a : [t]).some(x => x.name === tn(v) || (x.name === 'int' && typeof v === 'boolean'))),
  };
  ['Exception', 'ValueError', 'TypeError', 'ZeroDivisionError', 'IndexError', 'KeyError', 'NameError', 'RuntimeError', 'ArithmeticError', 'LookupError', 'AttributeError', 'EOFError'].forEach(n => BI[n] = new Type(n, ([m]) => new PyErr(n, m === undefined ? '' : str(m))));

  /* ================= thư viện ================= */
  const rnd = () => { let t = R.seed = (R.seed + 0x6D2B79F5) | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rint = (a, b) => a + Math.floor(rnd() * (b - a + 1)), mk = o => { const d = {}; for (const k in o) d[k] = typeof o[k] === 'function' ? fn(k, o[k]) : o[k]; return d; };
  const LIB = {
    random: () => mk({
      randint: ([a, b]) => { if (b === undefined) err('TypeError', 'randint cần 2 số: randint(1, 6).'); const x = int(a), y = int(b); if (x > y) err('ValueError', 'randint(a, b): số a phải nhỏ hơn hoặc bằng số b.'); return big(rint(x, y)); }, randrange: as => { const r = BI.range.f(as); if (!r.n) err('ValueError', 'Khoảng số rỗng.'); return big(r.a + rint(0, r.n - 1) * r.s); }, random: () => rnd(), uniform: ([a, b]) => flt(a) + rnd() * (flt(b) - flt(a)),
      choice: ([L]) => { const a = [...iter(L)]; if (!a.length) err('IndexError', 'Danh sách rỗng, không chọn được.'); return a[rint(0, a.length - 1)]; }, shuffle: ([L]) => { for (let i = L.a.length - 1; i > 0; i--) { const j = rint(0, i);[L.a[i], L.a[j]] = [L.a[j], L.a[i]]; } return null; }, sample: ([L, k]) => { const a = [...iter(L)], n = int(k); if (n > a.length) err('ValueError', 'Không đủ phần tử để chọn.'); const o = []; for (let i = 0; i < n; i++) o.push(a.splice(rint(0, a.length - 1), 1)[0]); return new List(o); }, seed: ([n]) => { R.seed = n === undefined ? 1 : int(n); return null; },
    }),
    math: () => mk({ pi: Math.PI, e: Math.E, sqrt: ([x]) => { const v = flt(x); if (v < 0) err('ValueError', 'Không lấy căn bậc hai của số âm được.'); return Math.sqrt(v); }, floor: ([x]) => typeof num(x) === 'bigint' ? num(x) : big(Math.floor(flt(x))), ceil: ([x]) => typeof num(x) === 'bigint' ? num(x) : big(Math.ceil(flt(x))), trunc: ([x]) => big(Math.trunc(flt(x))), fabs: ([x]) => Math.abs(flt(x)), pow: ([a, b]) => flt(a) ** flt(b), sin: ([x]) => Math.sin(flt(x)), cos: ([x]) => Math.cos(flt(x)), tan: ([x]) => Math.tan(flt(x)), radians: ([x]) => flt(x) * (Math.PI / 180), degrees: ([x]) => flt(x) * (180 / Math.PI), gcd: ([a, b]) => { let x = BigInt(Math.abs(int(a))), y = BigInt(Math.abs(int(b))); while (y) [x, y] = [y, x % y]; return x; }, lcm: ([a, b]) => { let x = int(a), y = int(b), p = Math.abs(x * y); while (y) [x, y] = [y, x % y]; return big(x ? p / Math.abs(x) : 0); }, factorial: ([n]) => { const k = int(n); if (k < 0) err('ValueError', 'Giai thừa chỉ dùng cho số không âm.'); if (k > 2000) err('OverflowError', 'Số lớn quá.'); let r = 1n; for (let i = 2n; i <= k; i++) r *= i; return r; }, isqrt: ([n]) => big(Math.floor(Math.sqrt(int(n)))), hypot: ([a, b]) => Math.hypot(flt(a), flt(b)) }),
    time: () => mk({ sleep: () => null, time: () => R.t0 / 1000 }),
    turtle: () => turtleMod(),
  };
  function mod(n) { if (!Object.hasOwn(LIB, n)) { const g = near(n, Object.keys(LIB)); err('ModuleNotFoundError', `Ở đây chưa có thư viện “${n}”.` + (g ? ` Có phải con muốn viết “${g}”?` : ' PandaSchool có random, math, time, turtle.')); } return R.mods[n] || (R.mods[n] = new Mod(n, LIB[n]())); }

  /* ---- rùa vẽ: ghi lại từng nét, giao diện vẽ sau ---- */
  const COL = /^(#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?|[a-zA-Z]+[ a-zA-Z]*\d{0,3})$/, CSS = new Set('red green blue yellow orange purple pink brown black white gray grey cyan magenta gold silver lime navy teal maroon olive violet indigo turquoise tomato salmon coral crimson chocolate tan khaki orchid plum lavender beige ivory aqua skyblue lightblue darkblue lightgreen darkgreen limegreen springgreen seagreen forestgreen deepskyblue dodgerblue royalblue steelblue hotpink deeppink lightpink darkred firebrick darkorange lightyellow lightgray lightgrey darkgray darkgrey slateblue sienna peru wheat mintcream snow azure aquamarine mediumpurple blueviolet darkviolet darkmagenta fuchsia midnightblue cornflowerblue cadetblue darkcyan lightcyan palegreen yellowgreen olivedrab goldenrod sandybrown rosybrown indianred lightcoral mistyrose peachpuff moccasin lemonchiffon honeydew linen oldlace'.split(' '));
  function colorOf(as) { if (as.length === 3 || as[0] instanceof Tuple) { const [r, g, b] = (as.length === 3 ? as : as[0].a).map(flt), k = Math.max(r, g, b) > 1 ? 1 : 255; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; } const c = S(as[0]).toLowerCase().replace(/\s/g, ''); if (!COL.test(c) || (c[0] !== '#' && !CSS.has(c))) { const g = near(c, CSS); err('TurtleGraphicsError', `Rùa không biết màu “${as[0]}”. Tên màu viết bằng tiếng Anh, ví dụ "red", "blue", "green".` + (g ? ` Có phải con muốn viết “${g}”?` : '')); } return c; }
  function turtleObj() {
    const id = R.tn++, s = { x: 0, y: 0, h: 0, pen: true, c: 'black', f: 'black', w: 1, on: true, fill: null }, D = R.draw, st = () => ({ id, x: s.x, y: s.y, h: s.h, on: s.on, c: s.c });
    const add = (k, o) => { if (D.length > 20000) throw new PyErr('Dừng', 'Rùa vẽ nhiều nét quá, có lẽ vòng lặp không dừng.', R.line); D.push({ k, ...o, ...{ t: st() } }); };
    const to = (x, y) => { const a = s.x, b = s.y; s.x = x; s.y = y; if (s.fill) s.fill.p.push([x, y]); s.pen ? add('line', { a, b, x, y, c: s.c, w: s.w }) : add('move', {}); };
    const fd = d => to(s.x + d * Math.cos(s.h * Math.PI / 180), s.y + d * Math.sin(s.h * Math.PI / 180)), turn = d => { s.h = ((s.h + d) % 360 + 360) % 360; add('turn', {}); };
    const m = {
      forward: ([d]) => (fd(flt(d)), null), backward: ([d]) => (fd(-flt(d)), null), left: ([d]) => (turn(flt(d)), null), right: ([d]) => (turn(-flt(d)), null), goto: ([x, y]) => { if (x instanceof Tuple) [x, y] = x.a; to(flt(x), flt(y)); return null; }, setx: ([x]) => (to(flt(x), s.y), null), sety: ([y]) => (to(s.x, flt(y)), null), setheading: ([h]) => (turn(flt(h) - s.h), null), home: () => (to(0, 0), turn(-s.h), null),
      penup: () => (s.pen = false, null), pendown: () => (s.pen = true, null), pensize: ([w]) => (s.w = Math.max(.5, flt(w)), null), speed: ([v]) => { if (v !== undefined && num(v) == 0) D.fast = true; return null; }, // eslint-disable-line eqeqeq
      color: as => { if (as.length === 2) { s.c = colorOf([as[0]]); s.f = colorOf([as[1]]); } else s.c = s.f = colorOf(as); add('turn', {}); return null; }, pencolor: as => (s.c = colorOf(as), null), fillcolor: as => (s.f = colorOf(as), null), begin_fill: () => { s.fill = { p: [[s.x, s.y]], from: D.length }; return null; }, end_fill: () => { if (s.fill) { const { p, from } = s.fill; s.fill = null; if (p.length > 2) add('fill', { p, c: s.f, from }); } return null; },
      circle: ([r, e, n]) => { const R0 = flt(r), ex = e === undefined || e === null ? 360 : flt(e), k = n === undefined ? 1 + Math.floor(Math.min(11 + Math.abs(R0) / 6, 59) * Math.abs(ex) / 360) : int(n), w = ex / k, w2 = w / 2, l = 2 * R0 * Math.sin(w2 * Math.PI / 180), sg = R0 < 0 ? -1 : 1; s.h += sg * w2; for (let i = 0; i < k; i++) { fd(Math.abs(l) * (ex < 0 ? -1 : 1)); s.h += sg * w; } s.h = ((s.h - sg * w2) % 360 + 360) % 360; add('turn', {}); return null; },
      dot: ([d, ...c]) => (add('dot', { x: s.x, y: s.y, d: d === undefined ? Math.max(s.w + 4, s.w * 2) : flt(d), c: c.length ? colorOf(c) : s.c }), null), write: ([v], kw) => { const F = kw.font instanceof Tuple ? kw.font.a : []; add('text', { x: s.x, y: s.y, s: str(v), c: s.c, al: kw.align || 'left', z: F[1] ? int(F[1]) : 10 }); return null; }, hideturtle: () => (s.on = false, add('turn', {}), null), showturtle: () => (s.on = true, add('turn', {}), null), shape: () => null, shapesize: () => null, stamp: () => (add('stamp', { x: s.x, y: s.y, h: s.h, c: s.c }), null), clear: () => (add('clear', {}), null), xcor: () => s.x, ycor: () => s.y, heading: () => s.h, position: () => new Tuple([s.x, s.y]), isdown: () => s.pen, distance: ([x, y]) => Math.hypot(flt(x) - s.x, flt(y) - s.y), reset: () => { Object.assign(s, { x: 0, y: 0, h: 0, pen: true, c: 'black', f: 'black', w: 1, fill: null }); add('clear', {}); return null; },
    };
    const AL = { fd: 'forward', bk: 'backward', back: 'backward', lt: 'left', rt: 'right', setpos: 'goto', setposition: 'goto', seth: 'setheading', pu: 'penup', up: 'penup', pd: 'pendown', down: 'pendown', width: 'pensize', ht: 'hideturtle', st: 'showturtle', turtlesize: 'shapesize', pos: 'position' }; for (const a in AL) m[a] = m[AL[a]];
    ['forward', 'fd', 'backward', 'bk', 'back', 'left', 'lt', 'right', 'rt', 'circle', 'pensize', 'width', 'setheading', 'seth'].forEach(n => { const f = m[n]; m[n] = (as, kw) => { if (!as.length) err('TypeError', `Lệnh ${n}() cần một số ở trong ngoặc, ví dụ ${n}(100).`); return f(as, kw); }; });
    return mk(m);
  }
  const scr = () => mk({ bgcolor: as => (R.draw.push({ k: 'bg', c: colorOf(as) }), null), title: () => null, setup: () => null, screensize: () => null, tracer: () => { R.draw.fast = true; return null; }, update: () => null, exitonclick: () => null, mainloop: () => null, colormode: () => null });
  function turtleMod() { const d = { ...scr(), ...turtleObj(), done: fn('done', () => null) }; d.Turtle = d.Pen = fn('Turtle', () => new Obj('Rùa', turtleObj())); d.Screen = fn('Screen', () => new Obj('Màn hình', scr())); return d; }

  /* ================= chạy ================= */
  function run(src, opt = {}) {
    const old = R, ctx = { as: new Set(), gl: new Set(), up: null }; src = String(src).replace(/\r\n?/g, '\n').replace(/^\ufeff/, '');
    R = { line: 1, steps: 0, t0: Date.now(), out: [], len: 0, depth: 0, inputs: opt.inputs || [], ip: 0, eof: !!opt.eof, seed: opt.seed ?? 12345, mods: {}, draw: [], tn: 0, g: { v: new Map([['__name__', '__main__']]), up: null } };
    const res = { err: null, need: null };
    try { parse(lex(src), ctx)(R.g); }
    catch (e) { if (e instanceof Need) res.need = e.prompt; else if (e instanceof PyErr) res.err = { type: e.type, vi: e.vi, line: e.line }; else if (e instanceof RangeError) res.err = { type: 'RecursionError', vi: 'Hàm gọi chính nó quá nhiều lần mà không dừng.', line: R.line }; else { console.error(e); res.err = { type: 'Lỗi', vi: 'Máy chạy Python của PandaSchool gặp trục trặc với đoạn này.', line: R.line }; } }
    res.out = R.out; res.text = R.out.filter(x => x[0] === 'out').map(x => x[1]).join(''); res.draw = R.draw; res.steps = R.steps; R = old; return res;
  }
  window.PY = { run, KW, BI: Object.keys(BI) };
})();
