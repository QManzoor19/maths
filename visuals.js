// Interactive SVG visualizations. Colors are read from CSS vars at render time
// so the widgets pick up whichever theme is active.
function getPalette() {
  const cs = getComputedStyle(document.body);
  const v = (name, fallback) => (cs.getPropertyValue(name).trim() || fallback);
  return {
    primary: v('--accent', '#22d3ee'),
    secondary: v('--accent-warm', '#f59e0b'),
    ok: v('--accent-2', '#a3e635'),
    text: v('--text', '#e2e8f0'),
    muted: v('--muted', '#94a3b8'),
    line: v('--border', '#24314f'),
    panel: v('--panel', '#121b30'),
    panel2: v('--panel-2', '#1a2542'),
    bg: v('--bg', '#0b1220')
  };
}

window.Visuals = {
  fractionPie(container) {
    const P = getPalette();
    container.innerHTML = `
      <div class="widget">
        <svg viewBox="0 0 320 220" width="320" height="220" aria-label="Fraction pie">
          <g id="pie-slices"></g>
          <circle cx="160" cy="110" r="80" fill="none" stroke="${P.text}" stroke-width="2" />
        </svg>
        <div class="widget-controls">
          <label class="widget-label">Numerator
            <input type="range" id="pie-num" min="0" max="8" value="3" style="width:120px" />
            <span class="widget-readout" id="pie-num-v">3</span>
          </label>
          <label class="widget-label">Denominator
            <input type="range" id="pie-den" min="1" max="12" value="4" style="width:120px" />
            <span class="widget-readout" id="pie-den-v">4</span>
          </label>
        </div>
        <div class="widget-footer">
          <span class="widget-footer-label">Fraction:</span>
          <span class="widget-footer-expr" id="pie-label"></span>
          <span class="widget-footer-sep">=</span>
          <span class="widget-footer-num" id="pie-dec"></span>
        </div>
      </div>`;
    const num = container.querySelector('#pie-num');
    const den = container.querySelector('#pie-den');
    const nv = container.querySelector('#pie-num-v');
    const dv = container.querySelector('#pie-den-v');
    const slicesG = container.querySelector('#pie-slices');
    const label = container.querySelector('#pie-label');
    const dec = container.querySelector('#pie-dec');

    function redraw() {
      let n = +num.value, d = +den.value;
      if (n > d) { n = d; num.value = n; }
      num.max = d;
      nv.textContent = n; dv.textContent = d;
      label.textContent = `${n}/${d}`;
      dec.textContent = d === 0 ? '—' : (n / d).toFixed(3);
      const cx = 160, cy = 110, r = 80;
      let html = '';
      for (let i = 0; i < d; i++) {
        const a0 = (i / d) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / d) * Math.PI * 2 - Math.PI / 2;
        const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const large = (a1 - a0) > Math.PI ? 1 : 0;
        const fill = i < n ? P.primary : P.panel2;
        html += `<path d="M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z" fill="${fill}" stroke="${P.line}" stroke-width="1"/>`;
      }
      slicesG.innerHTML = html;
    }
    num.addEventListener('input', redraw);
    den.addEventListener('input', redraw);
    redraw();
  },

  percentBar(container) {
    const P = getPalette();
    container.innerHTML = `
      <div class="widget">
        <svg viewBox="0 0 420 140" width="420" height="140">
          <rect x="20" y="60" width="380" height="40" fill="${P.panel2}" stroke="${P.text}" stroke-width="2" rx="4"/>
          <rect id="pct-fill" x="20" y="60" width="0" height="40" fill="${P.primary}" rx="4"/>
          <g id="pct-ticks"></g>
          <text id="pct-badge" x="0" y="52" fill="${P.primary}" font-family="'JetBrains Mono',monospace" font-size="13" text-anchor="middle">0%</text>
        </svg>
        <div class="widget-controls">
          <label class="widget-label">Percent
            <input type="range" id="pct-p" min="0" max="200" value="25" style="width:140px" />
            <span class="widget-readout" id="pct-p-v">25%</span>
          </label>
          <label class="widget-label">of
            <input type="number" id="pct-of" value="80" min="1" style="width:70px" class="widget-num-input"/>
          </label>
        </div>
        <div class="widget-footer" style="justify-content:center">
          <span class="widget-footer-expr" id="pct-expr"></span>
        </div>
      </div>`;
    const p = container.querySelector('#pct-p');
    const of = container.querySelector('#pct-of');
    const pv = container.querySelector('#pct-p-v');
    const fill = container.querySelector('#pct-fill');
    const badge = container.querySelector('#pct-badge');
    const ticks = container.querySelector('#pct-ticks');
    const expr = container.querySelector('#pct-expr');
    let tickHtml = '';
    for (let i = 0; i <= 4; i++) {
      const x = 20 + (i / 4) * 380;
      tickHtml += `<line x1="${x}" y1="100" x2="${x}" y2="108" stroke="${P.text}" stroke-width="1"/>
        <text x="${x}" y="122" font-size="11" text-anchor="middle" fill="${P.muted}">${i * 50}%</text>`;
    }
    ticks.innerHTML = tickHtml;
    function redraw() {
      const pv_n = +p.value;
      const of_n = +of.value || 1;
      pv.textContent = pv_n + '%';
      const w = Math.min(pv_n / 200, 1) * 380;
      fill.setAttribute('width', w);
      const bx = 20 + w;
      badge.setAttribute('x', Math.max(30, Math.min(400, bx)));
      badge.textContent = pv_n + '%';
      const result = (pv_n / 100) * of_n;
      expr.innerHTML = `${pv_n}% of ${of_n} = <strong>${(+result.toFixed(3))}</strong>`;
    }
    p.addEventListener('input', redraw);
    of.addEventListener('input', redraw);
    redraw();
  },

  numberLine(container) {
    const P = getPalette();
    container.innerHTML = `
      <div class="widget">
        <svg viewBox="0 0 440 130" width="440" height="130" id="nl-svg" style="cursor:grab">
          <line x1="20" y1="80" x2="420" y2="80" stroke="${P.text}" stroke-width="2"/>
          <g id="nl-ticks"></g>
          <line id="nl-arrow" x1="220" y1="80" x2="220" y2="80" stroke="${P.secondary}" stroke-width="3" marker-end="url(#arrowhead)"/>
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <path d="M0,0 L0,6 L9,3 z" fill="${P.secondary}"/>
            </marker>
          </defs>
          <circle id="nl-dot" cx="220" cy="80" r="10" fill="${P.primary}" stroke="${P.bg}" stroke-width="2"/>
          <text id="nl-label" x="220" y="50" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="16" fill="${P.primary}" font-weight="600">0</text>
        </svg>
        <div class="widget-caption">Drag the dot. The arrow shows distance from zero.</div>
      </div>`;
    const svg = container.querySelector('#nl-svg');
    const dot = container.querySelector('#nl-dot');
    const label = container.querySelector('#nl-label');
    const arrow = container.querySelector('#nl-arrow');
    const ticksG = container.querySelector('#nl-ticks');

    const min = -10, max = 10;
    const x0 = 20, x1 = 420, y = 80;
    let th = '';
    for (let v = min; v <= max; v++) {
      const x = x0 + ((v - min) / (max - min)) * (x1 - x0);
      const isZero = v === 0;
      th += `<line x1="${x}" y1="${y - (isZero ? 8 : 5)}" x2="${x}" y2="${y + (isZero ? 8 : 5)}" stroke="${P.text}" stroke-width="${isZero ? 2 : 1}"/>`;
      if (v % 2 === 0) th += `<text x="${x}" y="${y + 22}" text-anchor="middle" font-size="11" fill="${P.muted}">${v}</text>`;
    }
    ticksG.innerHTML = th;

    const zeroX = x0 + ((0 - min) / (max - min)) * (x1 - x0);
    let dragging = false;
    function pxToVal(px) {
      const v = min + ((px - x0) / (x1 - x0)) * (max - min);
      return Math.max(min, Math.min(max, Math.round(v)));
    }
    function valToPx(v) { return x0 + ((v - min) / (max - min)) * (x1 - x0); }
    function set(v) {
      const px = valToPx(v);
      dot.setAttribute('cx', px);
      label.setAttribute('x', px);
      label.textContent = v;
      arrow.setAttribute('x1', zeroX);
      arrow.setAttribute('y1', y);
      if (v === 0) { arrow.setAttribute('x2', zeroX); arrow.setAttribute('y2', y); }
      else { arrow.setAttribute('x2', px + (v > 0 ? -10 : 10)); arrow.setAttribute('y2', y); }
    }
    set(3);
    function clientX(e) { return e.touches ? e.touches[0].clientX : e.clientX; }
    function onMove(e) {
      if (!dragging) return;
      const rect = svg.getBoundingClientRect();
      const svgX = ((clientX(e) - rect.left) / rect.width) * 440;
      set(pxToVal(svgX));
    }
    svg.addEventListener('mousedown', (e) => { dragging = true; onMove(e); svg.style.cursor = 'grabbing'; });
    window.addEventListener('mouseup', () => { dragging = false; svg.style.cursor = 'grab'; });
    window.addEventListener('mousemove', onMove);
    svg.addEventListener('touchstart', (e) => { dragging = true; onMove(e); e.preventDefault(); }, { passive: false });
    window.addEventListener('touchmove', (e) => { if (dragging) { onMove(e); e.preventDefault(); } }, { passive: false });
    window.addEventListener('touchend', () => { dragging = false; });
  },

  balance(container) {
    const P = getPalette();
    container.innerHTML = `
      <div class="widget">
        <svg viewBox="0 0 440 240" width="440" height="240">
          <line x1="220" y1="40" x2="220" y2="200" stroke="${P.text}" stroke-width="3"/>
          <polygon points="210,200 230,200 220,220" fill="${P.text}"/>
          <g id="balance-beam">
            <line id="beam" x1="60" y1="100" x2="380" y2="100" stroke="${P.primary}" stroke-width="4" stroke-linecap="round"/>
            <g id="pan-left">
              <line x1="100" y1="100" x2="100" y2="140" stroke="${P.text}" stroke-width="1"/>
              <rect x="60" y="140" width="80" height="8" fill="${P.text}" rx="2"/>
              <g id="left-items"></g>
            </g>
            <g id="pan-right">
              <line x1="340" y1="100" x2="340" y2="140" stroke="${P.text}" stroke-width="1"/>
              <rect x="300" y="140" width="80" height="8" fill="${P.text}" rx="2"/>
              <g id="right-items"></g>
            </g>
          </g>
          <text x="100" y="180" text-anchor="middle" font-size="13" fill="${P.muted}">left</text>
          <text x="340" y="180" text-anchor="middle" font-size="13" fill="${P.muted}">right</text>
        </svg>
        <div class="widget-controls">
          <label class="widget-label">Value of <em style="color:${P.secondary};font-style:normal;font-weight:600">x</em>
            <input type="range" id="bal-x" min="-5" max="10" value="3" style="width:160px"/>
            <span class="widget-readout" id="bal-x-v">x = 3</span>
          </label>
        </div>
        <div class="widget-caption">
          Equation: <span style="color:${P.primary};font-weight:600">2x + 3 = 11</span>. Slide until the beam balances.
        </div>
        <div id="bal-msg" class="widget-caption" style="min-height:20px"></div>
      </div>`;
    const xIn = container.querySelector('#bal-x');
    const xv = container.querySelector('#bal-x-v');
    const beam = container.querySelector('#beam');
    const leftItems = container.querySelector('#left-items');
    const rightItems = container.querySelector('#right-items');
    const msg = container.querySelector('#bal-msg');
    function blocks(g, n, cx, fill) {
      const count = Math.max(0, Math.min(11, Math.round(n)));
      let h = '';
      for (let i = 0; i < count; i++) {
        h += `<rect x="${cx - 12}" y="${128 - i * 10}" width="24" height="9" fill="${fill}" stroke="${P.bg}" stroke-width="0.5" rx="1"/>`;
      }
      if (n < 0) h += `<text x="${cx}" y="138" text-anchor="middle" font-size="11" fill="${P.secondary}">(${n})</text>`;
      else h += `<text x="${cx}" y="138" text-anchor="middle" font-size="11" fill="${P.muted}">${n}</text>`;
      g.innerHTML = h;
    }
    function update() {
      const x = +xIn.value;
      xv.textContent = 'x = ' + x;
      const left = 2 * x + 3;
      const right = 11;
      blocks(leftItems, left, 100, P.primary);
      blocks(rightItems, right, 340, P.secondary);
      const diff = left - right;
      const tilt = Math.max(-10, Math.min(10, diff * 1.8));
      beam.setAttribute('transform', `rotate(${tilt} 220 100)`);
      container.querySelector('#pan-left').setAttribute('transform', `translate(0 ${tilt * 2.8})`);
      container.querySelector('#pan-right').setAttribute('transform', `translate(0 ${-tilt * 2.8})`);
      if (diff === 0) msg.innerHTML = `<span style="color:${P.ok};font-weight:600">✓ Balanced! x = ${x} is the solution.</span>`;
      else if (diff > 0) msg.innerHTML = `<span style="color:${P.muted}">Left is heavier by ${diff}. Try smaller x.</span>`;
      else msg.innerHTML = `<span style="color:${P.muted}">Right is heavier by ${-diff}. Try larger x.</span>`;
    }
    xIn.addEventListener('input', update);
    update();
  },

  lineGraph(container) {
    const P = getPalette();
    container.innerHTML = `
      <div class="widget">
        <svg viewBox="0 0 340 300" width="340" height="300" id="lg-svg">
          <defs>
            <pattern id="lg-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="${P.line}" stroke-width="0.5"/>
            </pattern>
          </defs>
          <rect x="20" y="20" width="300" height="260" fill="url(#lg-grid)" stroke="${P.line}" stroke-width="1"/>
          <line x1="20" y1="150" x2="320" y2="150" stroke="${P.muted}" stroke-width="1.5"/>
          <line x1="170" y1="20" x2="170" y2="280" stroke="${P.muted}" stroke-width="1.5"/>
          <text x="315" y="145" font-size="10" fill="${P.muted}">x</text>
          <text x="175" y="28" font-size="10" fill="${P.muted}">y</text>
          <line id="lg-line1" stroke="${P.primary}" stroke-width="2.5"/>
          <line id="lg-line2" stroke="${P.secondary}" stroke-width="2.5"/>
          <circle id="lg-isect" r="6" fill="${P.ok}" stroke="${P.bg}" stroke-width="2"/>
          <text id="lg-isect-label" font-family="'JetBrains Mono',monospace" font-size="12" fill="${P.ok}" font-weight="600"/>
        </svg>
        <div class="widget-controls">
          <label class="widget-label" style="color:${P.primary}">Line 1 slope
            <input type="range" id="lg-m1" min="-3" max="3" value="1" step="0.5" style="width:100px"/>
            <span class="widget-readout" id="lg-m1-v">1</span>
          </label>
          <label class="widget-label" style="color:${P.primary}">intercept
            <input type="range" id="lg-b1" min="-5" max="5" value="1" step="1" style="width:100px"/>
            <span class="widget-readout" id="lg-b1-v">1</span>
          </label>
        </div>
        <div class="widget-controls" style="margin-top:6px">
          <label class="widget-label" style="color:${P.secondary}">Line 2 slope
            <input type="range" id="lg-m2" min="-3" max="3" value="-1" step="0.5" style="width:100px"/>
            <span class="widget-readout" id="lg-m2-v">-1</span>
          </label>
          <label class="widget-label" style="color:${P.secondary}">intercept
            <input type="range" id="lg-b2" min="-5" max="5" value="5" step="1" style="width:100px"/>
            <span class="widget-readout" id="lg-b2-v">5</span>
          </label>
        </div>
        <div class="widget-caption">
          <span style="color:${P.primary}">y = <span id="eq1"></span></span>
          &nbsp;·&nbsp;
          <span style="color:${P.secondary}">y = <span id="eq2"></span></span>
        </div>
      </div>`;
    const m1 = container.querySelector('#lg-m1');
    const b1 = container.querySelector('#lg-b1');
    const m2 = container.querySelector('#lg-m2');
    const b2 = container.querySelector('#lg-b2');
    const line1 = container.querySelector('#lg-line1');
    const line2 = container.querySelector('#lg-line2');
    const isect = container.querySelector('#lg-isect');
    const isectLabel = container.querySelector('#lg-isect-label');
    const eq1 = container.querySelector('#eq1');
    const eq2 = container.querySelector('#eq2');
    const ox = 170, oy = 150, scale = 30;
    function xToPx(x) { return ox + x * scale; }
    function yToPx(y) { return oy - y * scale; }
    function formatEq(m, b) { return `${m}x${b >= 0 ? ' + ' + b : ' − ' + (-b)}`; }
    function lineEndpoints(m, b) {
      return [-5, 5].map(x => ({ x: xToPx(x), y: yToPx(m * x + b) }));
    }
    function update() {
      const vm1 = +m1.value, vb1 = +b1.value, vm2 = +m2.value, vb2 = +b2.value;
      container.querySelector('#lg-m1-v').textContent = vm1;
      container.querySelector('#lg-b1-v').textContent = vb1;
      container.querySelector('#lg-m2-v').textContent = vm2;
      container.querySelector('#lg-b2-v').textContent = vb2;
      eq1.textContent = formatEq(vm1, vb1);
      eq2.textContent = formatEq(vm2, vb2);
      const p1 = lineEndpoints(vm1, vb1);
      line1.setAttribute('x1', p1[0].x); line1.setAttribute('y1', p1[0].y);
      line1.setAttribute('x2', p1[1].x); line1.setAttribute('y2', p1[1].y);
      const p2 = lineEndpoints(vm2, vb2);
      line2.setAttribute('x1', p2[0].x); line2.setAttribute('y1', p2[0].y);
      line2.setAttribute('x2', p2[1].x); line2.setAttribute('y2', p2[1].y);
      if (vm1 === vm2) {
        isect.setAttribute('r', 0);
        isectLabel.textContent = '';
      } else {
        const xi = (vb2 - vb1) / (vm1 - vm2);
        const yi = vm1 * xi + vb1;
        isect.setAttribute('r', 6);
        isect.setAttribute('cx', xToPx(xi));
        isect.setAttribute('cy', yToPx(yi));
        isectLabel.setAttribute('x', xToPx(xi) + 10);
        isectLabel.setAttribute('y', yToPx(yi) - 10);
        isectLabel.textContent = `(${+xi.toFixed(2)}, ${+yi.toFixed(2)})`;
      }
    }
    [m1, b1, m2, b2].forEach(el => el.addEventListener('input', update));
    update();
  },

  parabola(container) {
    const P = getPalette();
    container.innerHTML = `
      <div class="widget">
        <svg viewBox="0 0 340 300" width="340" height="300">
          <defs>
            <pattern id="par-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="${P.line}" stroke-width="0.5"/>
            </pattern>
          </defs>
          <rect x="20" y="20" width="300" height="260" fill="url(#par-grid)" stroke="${P.line}" stroke-width="1"/>
          <line x1="20" y1="220" x2="320" y2="220" stroke="${P.muted}" stroke-width="1.5"/>
          <line x1="170" y1="20" x2="170" y2="280" stroke="${P.muted}" stroke-width="1.5"/>
          <path id="par-path" fill="none" stroke="${P.primary}" stroke-width="2.5"/>
          <g id="par-roots"></g>
        </svg>
        <div class="widget-controls">
          <label class="widget-label">a
            <input type="range" id="par-a" min="-2" max="2" value="1" step="0.5" style="width:100px"/>
            <span class="widget-readout" id="par-a-v">1</span>
          </label>
          <label class="widget-label">b
            <input type="range" id="par-b" min="-6" max="6" value="0" step="1" style="width:100px"/>
            <span class="widget-readout" id="par-b-v">0</span>
          </label>
          <label class="widget-label">c
            <input type="range" id="par-c" min="-6" max="6" value="-4" step="1" style="width:100px"/>
            <span class="widget-readout" id="par-c-v">-4</span>
          </label>
        </div>
        <div class="widget-caption" style="color:${P.primary}">
          y = <span id="par-eq"></span>
        </div>
        <div id="par-roots-text" class="widget-caption"></div>
      </div>`;
    const a = container.querySelector('#par-a');
    const b = container.querySelector('#par-b');
    const c = container.querySelector('#par-c');
    const path = container.querySelector('#par-path');
    const eq = container.querySelector('#par-eq');
    const rootsG = container.querySelector('#par-roots');
    const rootsText = container.querySelector('#par-roots-text');
    const ox = 170, oy = 220, scale = 30;
    function update() {
      const va = +a.value || 0.001;
      const vb = +b.value;
      const vc = +c.value;
      container.querySelector('#par-a-v').textContent = va;
      container.querySelector('#par-b-v').textContent = vb;
      container.querySelector('#par-c-v').textContent = vc;
      let termB = vb === 0 ? '' : (vb > 0 ? ` + ${vb}x` : ` − ${-vb}x`);
      let termC = vc === 0 ? '' : (vc > 0 ? ` + ${vc}` : ` − ${-vc}`);
      eq.innerHTML = `${va === 1 ? '' : (va === -1 ? '−' : va)}x²${termB}${termC}`;
      let d = '';
      for (let x = -6; x <= 6; x += 0.1) {
        const y = va * x * x + vb * x + vc;
        const px = ox + x * scale;
        const py = oy - y * scale;
        d += (d ? ' L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1);
      }
      path.setAttribute('d', d);
      const disc = vb * vb - 4 * va * vc;
      let rh = '';
      if (disc >= 0) {
        const sq = Math.sqrt(disc);
        const r1 = (-vb - sq) / (2 * va);
        const r2 = (-vb + sq) / (2 * va);
        [r1, r2].forEach(r => {
          const px = ox + r * scale;
          if (px > 20 && px < 320) rh += `<circle cx="${px}" cy="${oy}" r="5" fill="${P.secondary}" stroke="${P.bg}" stroke-width="1.5"/>`;
        });
        if (Math.abs(r1 - r2) < 0.01) rootsText.textContent = `One root: x = ${(+r1.toFixed(2))}`;
        else rootsText.textContent = `Roots: x = ${(+r1.toFixed(2))} and x = ${(+r2.toFixed(2))}`;
      } else {
        rootsText.textContent = 'No real roots (parabola doesn\'t cross x-axis).';
      }
      rootsG.innerHTML = rh;
    }
    [a, b, c].forEach(el => el.addEventListener('input', update));
    update();
  }
};
