/**
 * Homepage trace: a synthetic record of Earth's free oscillations.
 * Each spheroidal mode is a decaying cosine, exp(-pi f t / Q) cos(2 pi f t + phase).
 * f (mHz) and Q are approximate PREM values. Amplitudes are equal and phases
 * arbitrary, so the trace is illustrative rather than a source simulation.
 */
document.addEventListener("DOMContentLoaded", function () {
  const MODES = [
    { n: 0, l: 2, f: 0.3093, q: 510 },
    { n: 0, l: 3, f: 0.4682, q: 417 },
    { n: 0, l: 4, f: 0.6468, q: 373 },
    { n: 0, l: 0, f: 0.8147, q: 5327 },
    { n: 0, l: 5, f: 0.8401, q: 356 },
    { n: 0, l: 6, f: 1.0376, q: 347 },
  ];
  const HOURS = window.matchMedia("(max-width: 767px)").matches ? 12 : 36; // fewer cycles on phones
  const WIDTH = 960;
  const HEIGHT = 120;
  const STEP = 0.75;

  const figure = document.getElementById("free-oscillations");
  if (!figure) return;
  const path = figure.querySelector("path");
  figure.querySelectorAll(".modes-axis span").forEach(function (label, i) {
    label.textContent = (HOURS / 3) * i + " h";
  });
  const keys = figure.querySelector(".modes-keys");
  const samples = Math.floor(WIDTH / STEP) + 1;

  const traces = MODES.map(function (mode, i) {
    const f = mode.f / 1000;
    return Array.from({ length: samples }, function (_, k) {
      const t = ((k * STEP) / WIDTH) * HOURS * 3600;
      return Math.exp((-Math.PI * f * t) / mode.q) * Math.cos(2 * Math.PI * f * t + i * 0.7);
    });
  });
  const active = MODES.map(() => true);
  let current = new Array(samples).fill(0);

  function target() {
    const sum = current.map((_, k) => traces.reduce((acc, trace, i) => acc + (active[i] ? trace[k] : 0), 0));
    const peak = sum.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
    return sum.map((v) => v / peak);
  }

  function draw(values) {
    const mid = HEIGHT / 2;
    path.setAttribute("d", "M" + values.map((v, k) => (k * STEP).toFixed(2) + " " + (mid - v * (mid - 4)).toFixed(2)).join("L"));
  }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame;
  function update() {
    const from = current;
    const to = target();
    cancelAnimationFrame(frame);
    if (still) {
      current = to;
      draw(current);
      return;
    }
    const start = performance.now();
    (function tick(now) {
      const p = Math.min(Math.max((now - start) / 350, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      current = to.map((v, k) => from[k] + (v - from[k]) * eased);
      draw(current);
      if (p < 1) frame = requestAnimationFrame(tick);
    })(start);
  }

  MODES.forEach(function (mode, i) {
    const button = document.createElement("button");
    const minutes = (1000 / mode.f / 60).toFixed(1);
    button.type = "button";
    button.className = "mode-key";
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", mode.n + " S " + mode.l + ", period " + minutes + " minutes");
    button.innerHTML = "<sub>" + mode.n + "</sub>S<sub>" + mode.l + "</sub><small>" + minutes + " min</small>";
    button.addEventListener("click", function () {
      active[i] = !active[i];
      button.setAttribute("aria-pressed", String(active[i]));
      update();
    });
    keys.appendChild(button);
  });

  current = target();
  draw(current);
  figure.hidden = false;
});
