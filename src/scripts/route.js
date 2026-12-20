// Orthographic projection of a 3D route. Geometry units are schematic.
export function routeEditor(change) {
  const canvas = document.querySelector('#route');
  const ctx = canvas.getContext('2d');
  const root = document.querySelector('#route-editor');
  const info = document.querySelector('#stage-info');
  let stages = [],
    selected = 0,
    angle = -0.63,
    targets = [];
  const palette = { Gentle: '#d7ff72', Steady: '#9bd9ff', Focused: '#ff8d76' };
  const width = () => canvas.getBoundingClientRect().width;
  const height = () => canvas.getBoundingClientRect().height;
  function draw() {
    const w = width(),
      h = height(),
      d = Math.min(2, devicePixelRatio);
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.scale(d, d);
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#24264a');
    sky.addColorStop(1, '#0a1420');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const project = ([x, y, z]) => [
      c * x - s * z,
      0.48 * (s * x + c * z) - 0.88 * y,
      0.88 * (s * x + c * z) + 0.48 * y,
    ];
    const centers = stages.map((st, i) => [
      i * 4,
      { Gentle: 0, Steady: 1, Focused: 2 }[st.pressure] + st.lift,
      (i % 2) * 1.5 + st.lane,
    ]);
    const projected = centers.map(project);
    const bounds = (axis) => [
      Math.min(...projected.map((pt) => pt[axis])),
      Math.max(...projected.map((pt) => pt[axis])),
    ];
    const [left, right] = bounds(0),
      [top, bottom] = bounds(1);
    const zoom = Math.min(56, w / (right - left + 6), h / (bottom - top + 7));
    const screen = (pt) => {
      const [x, y] = project(pt);
      return [w / 2 + zoom * (x - (left + right) / 2), h / 2 + zoom * (y - (top + bottom) / 2 + 0.6)];
    };
    function shape(points, color, line = 0) {
      ctx.beginPath();
      points.forEach((pt, i) => (i ? ctx.lineTo(...pt) : ctx.moveTo(...pt)));
      if (line) {
        ctx.strokeStyle = color;
        ctx.lineWidth = line;
        ctx.stroke();
      } else {
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
    targets = centers.map(screen);
    if (!centers.length) {
      ctx.fillStyle = '#fff';
      ctx.font = '16px system-ui';
      ctx.fillText('Add a stage below to start.', 15, h / 2);
      return;
    }
    ctx.setLineDash([5, 5]);
    shape(targets, '#c8d8f2', 2);
    ctx.setLineDash([]);
    centers
      .map((_, i) => i)
      .sort((a, b) => projected[a][2] - projected[b][2])
      .forEach((i) => {
        const [x, y, z] = centers[i],
          stage = stages[i];
        const radius = stage.pressure === 'Focused' ? 1.03 : 1.35;
        const face = (v) =>
          [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ].map(([u, t]) => screen([x + u * radius, v, z + t * radius]));
        const a = face(y),
          b = face(y - 0.78);
        for (let j = 0; j < 4; j++) {
          const k = (j + 1) % 4;
          shape([a[j], a[k], b[k], b[j]], j % 2 ? '#53578c' : '#393e69');
        }
        shape(a, palette[stage.pressure]);
        if (i === selected) shape([...a, a[0]], '#ffffff', 3);
        if (zoom > 9) {
          ctx.fillStyle = '#0c1521';
          ctx.textAlign = 'center';
          ctx.font = 'bold ' + Math.min(20, zoom * 0.78) + 'px system-ui';
          ctx.fillText(String(i + 1), targets[i][0], targets[i][1] + Math.min(6, zoom * 0.24));
        }
        if (stage.checkpoint) {
          const pole = (v) => screen([x + 0.6, y + v, z - 0.72]);
          shape([pole(0), pole(2.35)], '#fff', 2);
          const [fx, fy] = pole(2.35);
          shape(
            [
              [fx, fy],
              [fx + zoom, fy + zoom * 0.4],
              [fx, fy + zoom * 0.8],
            ],
            '#f9d859',
          );
        }
      });
  }
  function refresh() {
    const st = stages[selected];
    info.textContent = st
      ? `Stage ${selected + 1} · ${st.purpose} · ${st.pressure} · Side ${st.lane} · Height offset ${st.lift}${st.checkpoint ? ' · Checkpoint' : ''}`
      : 'No stage selected';
    root.querySelectorAll('[data-edit]').forEach((btn) => (btn.disabled = !st));
    if (st) document.querySelector('#flag').setAttribute('aria-pressed', String(st.checkpoint));
    draw();
  }
  canvas.addEventListener('click', (event) => {
    if (!targets.length) return;
    const dist = ([x, y]) => Math.hypot(x - event.offsetX, y - event.offsetY);
    selected = targets.reduce((best, pt, i) => (dist(pt) < dist(targets[best]) ? i : best), 0);
    refresh();
  });
  root.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const { rotate, step, edit, delta } = button.dataset;
    if (rotate) angle += (Number(rotate) * Math.PI) / 8;
    if (step && stages.length) selected = (selected + Number(step) + stages.length) % stages.length;
    if (edit && stages[selected]) {
      const st = stages[selected];
      st[edit] = edit === 'checkpoint' ? !st[edit] : Math.max(-4, Math.min(4, st[edit] + Number(delta)));
      change();
    }
    refresh();
  });
  new ResizeObserver(draw).observe(canvas);
  return (items) => {
    stages = items;
    for (const st of items) {
      st.lane ??= 0;
      st.lift ??= 0;
    }
    selected = Math.max(0, Math.min(selected, items.length - 1));
    refresh();
  };
}
