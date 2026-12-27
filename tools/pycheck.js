// Kiểm tra khu Python: máy chạy (js/pyrun.js) so với Python thật trên máy, bài học, câu hỏi, bài tập (js/pydata.js, js/pybai.js).
// Chạy: node tools/pycheck.js .   (cần lệnh python để đối chiếu; không có thì bỏ qua phần đó)
const fs = require('fs'), vm = require('vm'), path = require('path'), cp = require('child_process'), os = require('os');
const root = process.argv[2] || '.', ctx = { console, Date, Math, BigInt, Map, Set }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/pyrun.js', 'js/pydata.js', 'js/pybai.js']) if (fs.existsSync(path.join(root, f))) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const { PY, PYD } = ctx, bad = []; let ok = 0; const T = (n, c, i) => c ? ok++ : bad.push(n + (i !== undefined ? '\n    ' + String(typeof i === 'string' ? i : JSON.stringify(i)).slice(0, 500) : ''));
const jobs = []; // [tên, mã, inputs, kết quả của mình]
const mine = (name, code, inputs = [], real = true) => { const r = PY.run(code, { inputs, eof: true }); if (real && !/\b(random|turtle|time)\b/.test(code)) jobs.push([name, code, inputs, r]); return r; };

/* ---- đoạn thử ngôn ngữ: kết quả (hoặc tên lỗi) phải giống Python thật ---- */
fs.readFileSync(path.join(root, 'tools/pytests.data'), 'utf8').split(/^=== ?/m).slice(1).forEach(b => { const i = b.indexOf('\n'); mine('thử: ' + b.slice(0, i).trim(), b.slice(i + 1), ['7', 'An', '3 4 5']); });

if (PYD) {
  const ids = new Set(), clean = s => PYD.norm(s);
  const task = (w, t) => {
    T(w + ' có đề, gợi ý, lời giải', t.d && t.h && t.s); const c = PYD.check(t, t.s); T(w + ' lời giải đạt', c.ok, c); T(w + ' bài trống không đạt', !PYD.check(t, t.c || '').ok);
    if (t.t) t.t.forEach(([inp, exp], i) => { const r = mine(w + ' test ' + i, t.s, inp); T(w + ' test ' + i, !r.err && clean(r.text) === clean(exp), r); }); else if (!t.f) T(w + ' bài vẽ', PY.run(t.s).draw.some(d => d.k === 'line'));
  };
  PYD.STAGES.forEach(S => S.l.forEach(L => {
    const w = L.id; T(w + ' trùng mã', !ids.has(w)); ids.add(w); T(w + ' đủ phần', L.t && L.r.length >= 2 && L.k && L.q.length >= 3 && L.b.length >= 2);
    const r = mine(w + ' mẫu', L.c, L.i || []); T(w + ' mẫu chạy được', L.bug ? !!r.err : !r.err, r.err); T(w + ' câu đoán', L.p && L.p.w.length >= 2 && !L.p.w.includes(L.p.a)); if (L.p.out) T(w + ' đoán đúng kết quả', clean(r.text) === clean(L.p.a), r.text);
    L.q.forEach((q, i) => { T(w + ' câu ' + i + ' đáp án', q.a && q.w.length >= 2 && new Set([q.a, ...q.w]).size === q.w.length + 1 && q.e, q); if (q.c && !q.no) { const r = mine(w + ' câu ' + i, q.c, q.i || []); T(w + ' câu ' + i + ' kết quả', q.a === 'Báo lỗi' ? !!r.err : !r.err && clean(r.text) === clean(q.a), [r.text, r.err]); } });
    L.b.forEach((t, i) => task(w + ' bài ' + (i + 1), t));
  }));
  PYD.CH.forEach(c => { T(c.id + ' trùng mã', !ids.has(c.id)); ids.add(c.id); T(c.id + ' ≥ 3 test', c.t.length >= 3); task('thử thách ' + c.id, c); });
  PYD.PLAY.forEach(p => { const r = PY.run(p.c, { inputs: ['5', '5', '5', '5', '5', '5', '5', '5', '5', '5'] }); T('mẫu ' + p.n, !r.err, r.err); });
  console.log('bài học', PYD.STAGES.reduce((s, S) => s + S.l.length, 0), '· thử thách', PYD.CH.length);
}

/* ---- đối chiếu với Python thật ---- */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pyck')), jf = path.join(dir, 'jobs.json'), pf = path.join(dir, 'run.py');
fs.writeFileSync(jf, JSON.stringify(jobs.map(([n, c, i]) => [c, i])));
fs.writeFileSync(pf, `import json,sys,io,contextlib
jobs=json.load(open(sys.argv[1],encoding='utf-8'))
res=[]
for c,i in jobs:
    it=iter(i); o=io.StringIO(); e=None
    def inp(p='',it=it):
        try: return next(it)
        except StopIteration: raise EOFError()
    try:
        with contextlib.redirect_stdout(o): exec(compile(c,'x','exec'),{'input':inp,'__name__':'__main__'})
    except BaseException as x: e=type(x).__name__
    res.append([o.getvalue(),e])
sys.stdout.buffer.write(json.dumps(res).encode())
`);
const r = cp.spawnSync('python', ['-I', pf, jf], { maxBuffer: 1e8 });
if (r.status !== 0) console.log('BỎ QUA đối chiếu Python thật:', String(r.stderr || r.error).slice(-400));
else { JSON.parse(r.stdout.toString()).forEach(([o, e], i) => { const [n, c, , m] = jobs[i], me = m.err ? m.err.type : null; T('khác Python thật: ' + n, o === m.text && e === me, `Python: ${JSON.stringify(o)} ${e}\n    Mình:   ${JSON.stringify(m.text)} ${me} ${m.err ? m.err.vi + ' dòng ' + m.err.line : ''}`); }); console.log('đối chiếu Python thật', jobs.length, 'đoạn'); }
fs.rmSync(dir, { recursive: true });
bad.slice(0, 40).forEach(b => console.log('SAI', b)); console.log('đạt', ok, 'sai', bad.length); process.exit(bad.length ? 1 : 0);
