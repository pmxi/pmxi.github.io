const canvas = document.getElementById("lorenz-canvas");

if (canvas) {
  const ctx = canvas.getContext("2d");

  let W, H;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const sigma = 10, rho = 28, beta = 8 / 3, dt = 0.003;
  const MAX_POINTS = 4000;
  const trailX = [], trailY = [], trailZ = [];
  let lx = 0.1, ly = 0, lz = 0, angle = 0;

  function project(px, py, pz) {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const rx = px * cos - py * sin;
    const ry = px * sin + py * cos;
    const scale = Math.min(W, H) / 55;
    return [W / 2 + rx * scale, H / 2 + (pz - 25) * -scale * 0.85 + ry * scale * 0.12];
  }

  function stepLorenz(steps) {
    for (let i = 0; i < steps; i++) {
      const dx = sigma * (ly - lx) * dt;
      const dy = (lx * (rho - lz) - ly) * dt;
      const dz = (lx * ly - beta * lz) * dt;
      lx += dx; ly += dy; lz += dz;
      trailX.push(lx); trailY.push(ly); trailZ.push(lz);
      if (trailX.length > MAX_POINTS) { trailX.shift(); trailY.shift(); trailZ.shift(); }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const len = trailX.length;
    if (len < 2) return;
    for (let i = 1; i < len; i++) {
      const alpha = i / len;
      const gray = Math.round(210 - alpha * 160);
      ctx.strokeStyle = `rgba(${gray}, ${gray}, ${gray}, ${alpha * 0.8 + 0.1})`;
      ctx.lineWidth = 0.6 + alpha * 1.4;
      const [x1, y1] = project(trailX[i - 1], trailY[i - 1], trailZ[i - 1]);
      const [x2, y2] = project(trailX[i], trailY[i], trailZ[i]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    const [hx, hy] = project(trailX[len - 1], trailY[len - 1], trailZ[len - 1]);
    ctx.fillStyle = "#171717";
    ctx.beginPath(); ctx.arc(hx, hy, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(() => { canvas.style.opacity = "1"; });

  let frameId;
  function loop() { angle += 0.0003; stepLorenz(4); draw(); frameId = requestAnimationFrame(loop); }
  document.addEventListener("visibilitychange", () => {
    document.visibilityState === "visible" ? loop() : cancelAnimationFrame(frameId);
  });
  loop();
}
