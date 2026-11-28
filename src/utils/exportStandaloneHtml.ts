import { HALOGENS, QUIZ_QUESTIONS } from '../data/halogensData';

export function downloadStandaloneHtml(): void {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Group VII Halogens Lab — IGCSE 0620 Chemistry</title>
  <style>
    :root {
      --bg: #f8fafc;
      --card: #ffffff;
      --border: #e2e8f0;
      --ink: #0f172a;
      --muted: #475569;
      --accent: #0369a1;
      --accent-soft: #e0f2fe;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
    }
    header {
      background: var(--card);
      border-bottom: 1px solid var(--border);
      padding: 16px 24px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand { font-weight: 700; font-size: 18px; color: var(--ink); text-decoration: none; }
    nav { display: flex; gap: 20px; flex-wrap: wrap; }
    nav a { color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 600; }
    nav a:hover { color: var(--ink); text-decoration: underline; }
    main { max-width: 1120px; margin: 0 auto; padding: 28px 20px 64px; }
    h1 { font-size: 28px; margin: 0 0 8px; }
    h2 { font-size: 22px; margin: 0 0 12px; }
    section { padding: 28px 0; border-bottom: 1px solid var(--border); }
    section:last-child { border-bottom: 0; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 20px; }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
    }
    .tabs { display: flex; gap: 6px; background: #f1f5f9; padding: 4px; border-radius: 8px; margin-bottom: 14px; }
    .tab-btn {
      flex: 1; border: 0; background: transparent; padding: 8px 10px;
      font-size: 13px; font-weight: 600; border-radius: 6px; cursor: pointer; color: var(--muted);
    }
    .tab-btn.active { background: #ffffff; color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    canvas { width: 100%; max-width: 420px; height: auto; border: 2px solid #cbd5e1; border-radius: 14px; display: block; margin: 0 auto; background: #fff; }
    .btn {
      border: 1px solid var(--border); background: #fff; color: var(--ink);
      padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .btn-primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    .explain { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 14px; font-size: 14px; margin-top: 14px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }
    .tube-box { display: flex; flex-direction: column; align-items: center; padding: 20px; background: #f8fafc; border: 1px solid var(--border); border-radius: 10px; }
    .tube { width: 76px; height: 150px; border: 3px solid #64748b; border-top: 0; border-radius: 0 0 38px 38px; overflow: hidden; display: flex; align-items: flex-end; background: #fff; }
    .tube-liquid { width: 100%; height: 68%; transition: background-color 0.4s ease; }
    .quiz-opt {
      display: block; width: 100%; text-align: left; padding: 10px 14px; margin-bottom: 8px;
      border: 1px solid var(--border); background: #f8fafc; border-radius: 8px; font-size: 14px; cursor: pointer;
    }
    .quiz-opt.correct { background: #ecfdf5; border-color: #6ee7b7; font-weight: 600; }
    .quiz-opt.wrong { background: #fff1f2; border-color: #fda4af; }
  </style>
</head>
<body>
  <header>
    <a href="#bench" class="brand">HalogenLab</a>
    <nav>
      <a href="#bench">States at r.t.p.</a>
      <a href="#displacement">Displacement Lab</a>
      <a href="#quiz">Mystery Quiz</a>
    </nav>
    <span class="mono" style="font-size:12px;color:#475569;">IGCSE 0620 · Group VII</span>
  </header>

  <main>
    <div style="margin-bottom:16px;">
      <p style="font-size:13px;color:#475569;margin:0 0 4px;">Grade 8 IGCSE 0620 Chemistry · Group VII Halogens</p>
      <h1>Diatomic Halogens Interactive Simulation</h1>
    </div>

    <section id="bench">
      <h2>01. Halogen Specimen Bench at r.t.p.</h2>
      <div class="grid">
        <div class="card">
          <div class="tabs" id="spec-tabs">
            <button class="tab-btn active" onclick="selectSpec('Cl')">Chlorine (Cl₂)</button>
            <button class="tab-btn" onclick="selectSpec('Br')">Bromine (Br₂)</button>
            <button class="tab-btn" onclick="selectSpec('I')">Iodine (I₂)</button>
          </div>
          <canvas id="chamber" width="400" height="280"></canvas>
          <p id="spec-caption" style="text-align:center;font-size:13px;color:#475569;margin-top:10px;"></p>
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <label for="temp-range" style="font-weight:600;font-size:14px;">Temperature</label>
            <span id="temp-val" class="mono" style="font-weight:700;color:#0369a1;">25 °C (r.t.p.)</span>
          </div>
          <input id="temp-range" type="range" min="-150" max="220" value="25" style="width:100%;" oninput="setTemp(this.value)" />
          <div style="margin-top:10px;display:flex;gap:8px;">
            <button class="btn" onclick="setTemp(25)">Reset r.t.p. (25 °C)</button>
          </div>
          <div id="spec-stats" class="mono" style="margin-top:16px;font-size:13px;"></div>
          <div id="spec-explain" class="explain"></div>
        </div>
      </div>
    </section>

    <section id="displacement">
      <h2>02. Halogen Displacement Test Tube Lab</h2>
      <div class="grid">
        <div class="card">
          <div class="tube-box">
            <div class="tube"><div id="tube-liquid" class="tube-liquid" style="background:rgba(226,232,240,0.4);"></div></div>
            <p id="tube-status" style="font-size:13px;font-weight:600;margin:12px 0 0;"></p>
          </div>
        </div>
        <div class="card">
          <label style="font-size:12px;font-weight:600;color:#475569;">Add Halogen Water</label>
          <div class="tabs" id="hal-tabs">
            <button class="tab-btn active" onclick="pickHal('Cl')">Cl₂(aq)</button>
            <button class="tab-btn" onclick="pickHal('Br')">Br₂(aq)</button>
            <button class="tab-btn" onclick="pickHal('I')">I₂(aq)</button>
          </div>
          <label style="font-size:12px;font-weight:600;color:#475569;">Aqueous Halide Salt</label>
          <div class="tabs" id="salt-tabs">
            <button class="tab-btn" onclick="pickSalt('KCl')">KCl(aq)</button>
            <button class="tab-btn active" onclick="pickSalt('KBr')">KBr(aq)</button>
            <button class="tab-btn" onclick="pickSalt('KI')">KI(aq)</button>
          </div>
          <button class="btn btn-primary" onclick="runDisp()">Pour &amp; Test</button>
          <div id="disp-explain" class="explain">Click Pour &amp; Test to mix the solutions.</div>
        </div>
      </div>
    </section>

    <section id="quiz">
      <h2>03. Predict the Mystery Element Quiz</h2>
      <div class="card">
        <p id="quiz-progress" class="mono" style="font-size:12px;color:#475569;margin:0 0 6px;"></p>
        <p id="quiz-prompt" style="font-weight:600;font-size:16px;margin:0 0 12px;"></p>
        <div id="quiz-clues" style="font-size:13px;color:#334155;margin-bottom:14px;"></div>
        <div id="quiz-options"></div>
        <div id="quiz-feedback" style="margin-top:12px;"></div>
      </div>
    </section>
  </main>

  <script>
    const DATA = {
      Cl: { name: 'Chlorine', formula: 'Cl₂', mp: ${HALOGENS.Cl.meltingPointC}, bp: ${HALOGENS.Cl.boilingPointC}, config: '${HALOGENS.Cl.electronConfig}', rtp: '${HALOGENS.Cl.appearanceRtp}', gasBg: 'rgba(217,249,157,0.55)', liqBg: '#bef264', atom: '#a3e635', stroke: '#4d7c0f', why: ${JSON.stringify(HALOGENS.Cl.rtpExplanation)} },
      Br: { name: 'Bromine', formula: 'Br₂', mp: ${HALOGENS.Br.meltingPointC}, bp: ${HALOGENS.Br.boilingPointC}, config: '${HALOGENS.Br.electronConfig}', rtp: '${HALOGENS.Br.appearanceRtp}', gasBg: 'rgba(194,65,12,0.36)', liqBg: '#9a3412', atom: '#c2410c', stroke: '#7c2d12', why: ${JSON.stringify(HALOGENS.Br.rtpExplanation)} },
      I:  { name: 'Iodine', formula: 'I₂', mp: ${HALOGENS.I.meltingPointC}, bp: ${HALOGENS.I.boilingPointC}, config: '${HALOGENS.I.electronConfig}', rtp: '${HALOGENS.I.appearanceRtp}', gasBg: 'rgba(126,34,206,0.42)', liqBg: '#4c1d95', atom: '#475569', stroke: '#0f172a', why: ${JSON.stringify(HALOGENS.I.rtpExplanation)} }
    };
    let curSpec = 'Cl', curTemp = 25, curHal = 'Cl', curSalt = 'KBr';
    const particles = Array.from({length: 20}, (_, i) => ({ x: 60 + (i % 5) * 65, y: 185 + Math.floor(i/5)*20, vx: (Math.random()-0.5)*2.5, vy: (Math.random()-0.5)*2.5, a: Math.random()*6.28, col: i%5, row: Math.floor(i/5) }));

    function getState(t, d) { return t < d.mp ? 'Solid' : t < d.bp ? 'Liquid' : 'Gas'; }
    function selectSpec(id) {
      curSpec = id;
      document.querySelectorAll('#spec-tabs .tab-btn').forEach((b, i) => b.classList.toggle('active', ['Cl','Br','I'][i] === id));
      updateSpecUI();
    }
    function setTemp(v) {
      curTemp = Number(v);
      document.getElementById('temp-range').value = curTemp;
      updateSpecUI();
    }
    function updateSpecUI() {
      const d = DATA[curSpec];
      const st = getState(curTemp, d);
      document.getElementById('temp-val').textContent = curTemp + ' °C' + (curTemp === 25 ? ' (r.t.p.)' : '');
      document.getElementById('spec-caption').textContent = d.name + ' (' + d.formula + ') · State: ' + st + (curTemp === 25 ? ' · ' + d.rtp : '');
      document.getElementById('spec-stats').innerHTML = 'Melting point: ' + d.mp + ' °C &nbsp;|&nbsp; Boiling point: ' + d.bp + ' °C &nbsp;|&nbsp; Config: ' + d.config;
      document.getElementById('spec-explain').textContent = d.why;
    }

    const canvas = document.getElementById('chamber');
    const ctx = canvas.getContext('2d');
    let tick = 0;
    function drawChamber() {
      tick++;
      const d = DATA[curSpec], st = getState(curTemp, d);
      ctx.clearRect(0, 0, 400, 280);
      if (st === 'Gas') { ctx.fillStyle = d.gasBg; ctx.fillRect(0,0,400,280); }
      else if (st === 'Liquid') { ctx.fillStyle = d.liqBg; ctx.fillRect(0,170,400,110); }
      particles.forEach((p, idx) => {
        if (st === 'Gas') {
          p.x += p.vx; p.y += p.vy; p.a += 0.04;
          if (p.x < 25 || p.x > 375) p.vx *= -1;
          if (p.y < 25 || p.y > 255) p.vy *= -1;
        } else if (st === 'Liquid') {
          p.x += p.vx * 0.5; p.y += p.vy * 0.35; p.a += 0.02;
          if (p.x < 25 || p.x > 375) p.vx *= -1;
          if (p.y < 185 || p.y > 260) p.vy *= -1;
          p.y = Math.max(185, Math.min(260, p.y));
        } else {
          p.x = 90 + p.col * 52 + Math.sin(tick*0.12 + idx)*1.5;
          p.y = 190 + p.row * 22 + Math.cos(tick*0.14 + idx)*1.5;
          p.a = 0.25;
        }
        const dx = Math.cos(p.a)*7, dy = Math.sin(p.a)*7;
        [[-dx,-dy],[dx,dy]].forEach(([ox,oy]) => {
          ctx.beginPath(); ctx.arc(p.x+ox, p.y+oy, 8, 0, 6.28);
          ctx.fillStyle = d.atom; ctx.fill();
          ctx.strokeStyle = d.stroke; ctx.lineWidth = 1.5; ctx.stroke();
        });
      });
      requestAnimationFrame(drawChamber);
    }

    function pickHal(h) {
      curHal = h;
      document.querySelectorAll('#hal-tabs .tab-btn').forEach((b,i) => b.classList.toggle('active', ['Cl','Br','I'][i]===h));
    }
    function pickSalt(s) {
      curSalt = s;
      document.querySelectorAll('#salt-tabs .tab-btn').forEach((b,i) => b.classList.toggle('active', ['KCl','KBr','KI'][i]===s));
    }
    function runDisp() {
      const rank = { Cl: 3, Br: 2, I: 1, KCl: 3, KBr: 2, KI: 1 };
      const liq = document.getElementById('tube-liquid');
      const st = document.getElementById('tube-status');
      const ex = document.getElementById('disp-explain');
      if (rank[curHal] > rank[curSalt]) {
        if (curSalt === 'KBr') {
          liq.style.background = 'rgba(234,88,12,0.75)';
          st.textContent = 'Displacement: turns orange / red-brown';
          ex.innerHTML = '<strong>Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq)</strong><br/>Chlorine is more reactive than bromine and displaces bromide ions to form orange aqueous bromine.';
        } else {
          liq.style.background = 'rgba(113,63,18,0.86)';
          st.textContent = 'Displacement: turns brown';
          ex.innerHTML = '<strong>' + DATA[curHal].formula + '(aq) + 2KI(aq) → 2K' + curHal + '(aq) + I₂(aq)</strong><br/>' + DATA[curHal].name + ' is more reactive than iodine and displaces iodide ions to form brown aqueous iodine.';
        }
      } else {
        liq.style.background = 'rgba(226,232,240,0.5)';
        st.textContent = 'No displacement reaction';
        ex.textContent = DATA[curHal].name + ' is not more reactive than the halide in ' + curSalt + ', so no displacement occurs.';
      }
    }

    const QUIZ = ${JSON.stringify(QUIZ_QUESTIONS)};
    let qi = 0, qScore = 0, qAnswered = false;
    function renderQuiz() {
      const q = QUIZ[qi];
      qAnswered = false;
      document.getElementById('quiz-progress').textContent = 'Question ' + (qi+1) + ' of ' + QUIZ.length + ' · Score: ' + qScore + '/' + QUIZ.length;
      document.getElementById('quiz-prompt').textContent = q.prompt;
      document.getElementById('quiz-clues').innerHTML = q.clues.map(c => '<strong>' + c.label + ':</strong> ' + c.value).join(' &nbsp;·&nbsp; ');
      document.getElementById('quiz-feedback').innerHTML = '';
      const box = document.getElementById('quiz-options');
      box.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt';
        btn.textContent = opt;
        btn.onclick = () => answerQuiz(idx);
        box.appendChild(btn);
      });
    }
    function answerQuiz(idx) {
      if (qAnswered) return;
      qAnswered = true;
      const q = QUIZ[qi];
      if (idx === q.correctIndex) qScore++;
      const btns = document.querySelectorAll('.quiz-opt');
      btns.forEach((b, i) => {
        if (i === q.correctIndex) b.classList.add('correct');
        else if (i === idx) b.classList.add('wrong');
      });
      document.getElementById('quiz-feedback').innerHTML = '<div class="explain">' + q.explanation + '</div><div style="margin-top:10px;"><button class="btn btn-primary" onclick="nextQuiz()">' + (qi < QUIZ.length - 1 ? 'Next Question' : 'Restart Quiz') + '</button></div>';
    }
    function nextQuiz() {
      if (qi < QUIZ.length - 1) { qi++; } else { qi = 0; qScore = 0; }
      renderQuiz();
    }

    updateSpecUI();
    drawChamber();
    renderQuiz();
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'group-vii-halogens-igcse-0620.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
