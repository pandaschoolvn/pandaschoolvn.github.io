/* Máy tự chạy Vượt chướng ngại 3D, dùng khi chạy thử trong trình duyệt (không nạp vào web). Dán vào console ở localhost:8765:
   (0,eval)(await (await fetch('tools/obbybot.js')).text()); DB.freePlay = true; await runBot(8)   // 0–15, 'w' đường tuần, 'e' vô tận
   runBot(đường, số lần rơi tối đa, số giây tối đa, số cổng tối đa). Máy không thạo đường 1–8 (đường 4 bị kẹt là do máy, không phải do đường). */
window.runBot = async (ci, maxFalls = 150, maxT = 900, maxG = 1e9) => {
  let tries = 0; go('obrun', { ci, next: () => null }); OBBY3D.dbg = null; while (!OBBY3D.dbg && tries++ < 100) await new Promise(r => setTimeout(r, 50));
  const D = OBBY3D.dbg, { S, C, pos, vel, K, step } = D, dt = 1 / 60; let sol, hz, len = -1; const scan = () => { sol = C.P.filter(q => !['gate', 'lava', 'ball', 'spin', 'laser', 'coin'].includes(q.type)); hz = C.P.filter(q => ['lava', 'ball', 'spin', 'laser'].includes(q.type)); len = S.gate; }; scan();
  const deaths = {}; let last = 0, wait = 0, cur = sol[0], side = 1, f0 = 0, stuck = 0, lastZ = 0;
  const reset = () => { S.hearts = 3; };
  while (!S.done && S.t < maxT && S.falls < maxFalls) {
    reset(); if (len !== S.gate) { scan(); if (S.gate >= maxG) break; } const g = D.ground(); if (S.falls !== f0) { f0 = S.falls; const i = sol.indexOf(cur); deaths[i + ':' + cur.type + '>' + (sol[i + 1] || {}).type] = (deaths[i + ':' + cur.type + '>' + (sol[i + 1] || {}).type] || 0) + 1; cur = null; side = Math.random() < .5 ? 1 : -1; wait = Math.random() * 1.5; }
    if (g && sol.includes(g)) { if (cur !== g) { cur = g; side = Math.random() < .5 ? 1 : -1; } } if (vel.y > 13) { const q = sol.find(q => q.type === 'pad' && Math.abs(q.cz - pos.z) < 2.2); if (q) cur = q; } if (!cur) { cur = sol.find(q => Math.abs(q.cz - pos.z) < q.d / 2 + .5) || sol[0]; }
    const i = sol.indexOf(cur), t = sol[i + 1]; if (!t) { K.up = 1; step(dt); continue; }
    const near = hz.filter(h => Math.abs(h.cz - pos.z) < 3.6), spin = near.find(h => h.type === 'spin' && Math.abs(h.cz - cur.cz) < .1);
    let tx = Math.max(t.cx - t.w / 2 + .2, Math.min(t.cx + t.w / 2 - .2, pos.x)), gz = -1, jump = 0; const edge = pos.z - (cur.cz - cur.d / 2);
    if (t.type === 'm') { const T = .6; tx = t.ax === 'x' ? t.bx + Math.sin((S.t + T) * t.spd + t.ph) * t.amp : t.cx; }
    if (t.type === 'c') tx = t.cx - Math.sign(t.push) * .8;
    if (hz.some(h => h.type === 'spin' && Math.abs(h.cz - t.cz) < .1)) tx = t.cx + side * 2.1;
    if (g) {
      wait = Math.max(0, wait - dt); let x = tx; const cl = cur.w / 2 - .1; x = Math.max(cur.cx - cl, Math.min(cur.cx + cl, x));
      if (spin && edge > 1.6) x = cur.cx + side * 2.2; else if (cur.type === 'k') x = cur.cx;
      const dx = x - pos.x, lead = cur.type === 'i' ? vel.x * .45 : 0; K.left = dx - lead < -.12 ? 1 : 0; K.right = dx - lead > .12 ? 1 : 0;
      let ready = Math.abs(dx) < .5 || cur.type === 'k' || cur.type === 'c' || cur.type === 'i';
      if (t.type === 'b') { const u = (S.t + t.ph + .55) % 3.6; ready = ready && u > .1 && u < 1.6; }
      if (t.lift) ready = ready && Math.sin((S.t + .5) * t.spd + t.ph) < -.3; if (cur.lift) ready = Math.sin((S.t + .2) * cur.spd + cur.ph) > .7; if (t.type === 'm' && t.ax === 'y' && !t.lift) { ready = ready && Math.sin((S.t + .5) * t.spd + t.ph) < .4; }
      if (cur.type === 'b') { const u = (S.t + cur.ph) % 3.6; if (u > 2.2) ready = true; } if (cur.type === 'f' || wait <= 0 && stuck > 5) ready = true;
      const hazAhead = near.find(h => h.type === 'lava' && pos.z - h.cz > 0 && pos.z - h.cz < 1.9);
      const ball = near.find(h => h.type === 'ball' && pos.z - h.cz > -.4 && pos.z - h.cz < 3.2);
      gz = edge > .35 ? 1 : ready ? 1 : 0; if (edge < .35 && edge < .22 && ready) jump = 1; if (cur.type === 'i' && !ready && edge < 1.4) gz = vel.z < -1 ? -1 : 0;
      if (hazAhead) { jump = 1; gz = 1; }
      if (ball) { const nx = ball.bx + Math.sin((S.t + (pos.z - ball.cz) / 6.2) * ball.spd + ball.ph) * ball.amp, gapz = pos.z - ball.cz; if (gapz > 1.8 && gapz < 2.5) jump = 1; gz = gapz < 1.8 && gapz > .86 && Math.abs(nx - pos.x) < 1.5 ? -1 : 1; }
      if (spin) { const a = spin.ang || 0, b = Math.atan2(pos.x - spin.cx, pos.z - spin.cz); for (const o of spin.arms > 1 ? [0, Math.PI] : [0]) { let d = (b - a - o) * Math.sign(spin.spd); d = Math.atan2(Math.sin(d), Math.cos(d)); if (d > 0 && d / Math.abs(spin.spd) < .32 && Math.hypot(pos.x - spin.cx, pos.z - spin.cz) < 3.2) jump = 1; } }
      const las = hz.find(h => h.type === 'laser' && pos.z - h.cz > .3 && pos.z - h.cz < 1.3); if (las) { const u = (S.t + las.ph) % 3.2; if (!(u > 1.62 && u < 2.8) && pos.z - las.cz > .62) gz = 0; } if (wait > 0) { gz = 0; }
      stuck = Math.abs(pos.z - lastZ) < .02 ? stuck + dt : 0; lastZ = pos.z;
    } else { const T = cur, dx = tx - pos.x; K.left = dx < -.15 ? 1 : 0; K.right = dx > .15 ? 1 : 0; const over = pos.z < t.cz + t.d / 2 - .1; gz = spin && edge > .6 ? 1 : over && t.type !== 'k' && t.type !== 'l' && pos.z < t.cz + t.d / 2 - .7 ? 0 : 1; }
    if (!g) { const ah = hz.filter(h => !['spin','laser'].includes(h.type) && Math.abs(h.cz - cur.cz) < cur.d / 2).map(h => [pos.z - h.cz, h]).filter(x => x[0] > 0).sort((a, b) => a[0] - b[0])[0], bh = hz.some(h => !['spin','laser'].includes(h.type) && h.cz - pos.z > .9 && h.cz - pos.z < 3); if (ah && bh && ah[0] < 2.4) gz = 0; } K.up = gz > 0 ? 1 : 0; K.down = gz < 0 ? 1 : 0; if (jump && g) D.jump(); step(dt);
  }
  return { ci: ci + 1, done: S.done, falls: S.falls, t: Math.round(S.t), xu: S.xu, far: S.far, gate: S.gate + '/' + C.gates.length, at: sol.indexOf(cur) + '/' + sol.length, deaths };
};
