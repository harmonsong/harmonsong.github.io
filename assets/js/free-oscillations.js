/**
 * Homepage figure: Earth ringing after an earthquake.
 *
 * The globe and the trace share one model. Each spheroidal mode moves the
 * surface radially by P_l(cos d) exp(-pi f t / Q) cos(2 pi f t + phase), where d
 * is the angular distance from a station in New Haven. The trace is that motion
 * at the station itself. f (mHz) and Q are approximate PREM values; amplitudes
 * are equal and phases arbitrary, so this is an illustration, not a simulation.
 */
document.addEventListener("DOMContentLoaded", function () {
  // Land (1) or ocean (0) at 1600 evenly spread points, from Natural Earth 110m
  const LAND =
    "042120a009c6dee7f775fda9adcf4e4a767233f3959dbcece567272b3159d988ce5672723393909c8cc465662b21315948ca4e525272b294949ca4a56525292819484a4a025250d08094840428a12101090a084052428210141080a4950500282045402a0a0050028a88541460a02505102808c1400a0a2050108280141400a2850510288801440a222051400a88144042a2051010288084440a002010008008040000000102000000408000000000008000000020000000000000000000000109498a5a5bf3d7bf";
  const MODES = [
    { l: 2, f: 0.3093, q: 510 },
    { l: 3, f: 0.4682, q: 417 },
    { l: 4, f: 0.6468, q: 373 },
    { l: 0, f: 0.8147, q: 5327 },
    { l: 5, f: 0.8401, q: 356 },
    { l: 6, f: 1.0376, q: 347 },
  ];
  const STATION = { lat: 41.3, lon: -72.9 };
  const HOURS = window.matchMedia("(max-width: 767px)").matches ? 12 : 36; // fewer cycles on phones
  const HOURS_PER_SECOND = 0.24;
  const STRETCH = 0.17; // displacement drawn as a fraction of the radius
  const WIDTH = 960;
  const HEIGHT = 120;
  const STEP = 0.75;
  const RAD = Math.PI / 180;

  const figure = document.getElementById("free-oscillations");
  if (!figure) return;
  const canvas = figure.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const path = figure.querySelector("path");
  const playhead = figure.querySelector(".modes-playhead");
  const keys = figure.querySelector(".modes-keys");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Model -------------------------------------------------------------

  function motion(i, hours) {
    const f = MODES[i].f / 1000;
    const t = hours * 3600;
    return Math.exp((-Math.PI * f * t) / MODES[i].q) * Math.cos(2 * Math.PI * f * t + i * 0.7);
  }

  function legendre(l, x) {
    let previous = 1;
    let value = x;
    if (l === 0) return 1;
    for (let n = 1; n < l; n++) {
      const next = ((2 * n + 1) * x * value - n * previous) / (n + 1);
      previous = value;
      value = next;
    }
    return value;
  }

  function toVector(lat, lon) {
    return [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
  }

  const station = toVector(STATION.lat, STATION.lon);
  const count = LAND.length * 4;
  const points = Array.from({ length: count }, function (_, i) {
    const z = 1 - (2 * (i + 0.5)) / count;
    const lon = i * Math.PI * (3 - Math.sqrt(5));
    const r = Math.sqrt(1 - z * z);
    const v = [r * Math.cos(lon), r * Math.sin(lon), z];
    const cosine = v[0] * station[0] + v[1] * station[1] + v[2] * station[2];
    return { v: v, land: (parseInt(LAND[i >> 2], 16) >> (3 - (i & 3))) & 1, shape: MODES.map((m) => legendre(m.l, cosine)) };
  });

  const samples = Math.floor(WIDTH / STEP) + 1;
  const traces = MODES.map((_, i) => Array.from({ length: samples }, (_, k) => motion(i, ((k * STEP) / WIDTH) * HOURS)));
  const active = MODES.map(() => true);
  const weights = MODES.map(() => 1);
  let peak = 1;

  // --- Trace -------------------------------------------------------------

  function drawTrace() {
    const sum = new Array(samples);
    let highest = 0;
    for (let k = 0; k < samples; k++) {
      sum[k] = traces.reduce((acc, trace, i) => acc + weights[i] * trace[k], 0);
      highest = Math.max(highest, Math.abs(sum[k]));
    }
    peak = Math.max(highest, 0.6);
    const mid = HEIGHT / 2;
    path.setAttribute("d", "M" + sum.map((v, k) => (k * STEP).toFixed(2) + " " + (mid - (v / peak) * (mid - 4)).toFixed(2)).join("L"));
  }

  // --- Globe -------------------------------------------------------------

  let colors;
  function readColors() {
    const style = getComputedStyle(document.documentElement);
    const rgb = (name) =>
      style
        .getPropertyValue(name)
        .trim()
        .match(/[0-9a-f]{2}/gi)
        .map((h) => parseInt(h, 16));
    const inward = rgb("--global-theme-color");
    const outward = rgb("--global-trace-color");
    const rest = rgb("--global-text-color-light");
    // 0 = pushed in, 6 = at rest, 12 = pushed out
    const ramp = Array.from({ length: 13 }, function (_, i) {
      const end = i < 6 ? inward : outward;
      const share = Math.abs(i - 6) / 6;
      return "rgb(" + rest.map((c, j) => Math.round(c + (end[j] - c) * share)).join(",") + ")";
    });
    colors = { ramp: ramp, trace: "rgb(" + outward.join(",") + ")" };
  }

  let size = 0;
  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  let hours = 0;
  let kick = 0; // extra amplitude just after an earthquake
  let spin = 62; // longitude shift that starts with the Atlantic in view
  let tilt = 22;

  function drawGlobe() {
    const radius = size / 2 / (1 + STRETCH * 1.25);
    const cosSpin = Math.cos(spin * RAD);
    const sinSpin = Math.sin(spin * RAD);
    const cosTilt = Math.cos(tilt * RAD);
    const sinTilt = Math.sin(tilt * RAD);
    const now = MODES.map((_, i) => (weights[i] * motion(i, hours)) / peak);
    const project = function (v, stretch) {
      const x = v[0] * cosSpin - v[1] * sinSpin;
      const y = v[0] * sinSpin + v[1] * cosSpin;
      return [size / 2 + radius * stretch * y, size / 2 - radius * stretch * (v[2] * cosTilt - x * sinTilt), x * cosTilt + v[2] * sinTilt];
    };

    ctx.clearRect(0, 0, size, size);
    points.forEach(function (p) {
      const u = now.reduce((acc, a, i) => acc + a * p.shape[i], 0);
      const at = project(p.v, 1 + STRETCH * (1 + kick) * Math.max(-1, Math.min(1, u)) * (1 / (1 + kick * 0.6)));
      const front = at[2] > 0;
      if (!front && !p.land) return;
      ctx.globalAlpha = front ? (p.land ? 0.95 : 0.5) : 0.1;
      ctx.fillStyle = colors.ramp[Math.max(0, Math.min(12, Math.round(6 + u * 11)))];
      const dot = (p.land ? 1.55 : 0.85) * (size / 260);
      ctx.beginPath();
      ctx.arc(at[0], at[1], dot, 0, 7);
      ctx.fill();
    });

    // The station: an inverted triangle, as on a seismic network map
    const lift = now.reduce((acc, a) => acc + a, 0);
    const at = project(station, 1 + STRETCH * Math.max(-1, Math.min(1, lift)));
    ctx.globalAlpha = at[2] > 0 ? 1 : 0.2;
    ctx.fillStyle = colors.trace;
    ctx.beginPath();
    ctx.moveTo(at[0], at[1]);
    ctx.lineTo(at[0] - 6, at[1] - 11);
    ctx.lineTo(at[0] + 6, at[1] - 11);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // --- Animation ---------------------------------------------------------

  let visible = false;
  let frame = 0;
  let last = 0;
  let dragging = null;

  function placePlayhead() {
    playhead.style.left = (hours / HOURS) * 100 + "%";
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    hours = (hours + dt * HOURS_PER_SECOND) % HOURS;
    kick *= Math.exp(-dt / 1.4);
    if (!dragging) spin = (spin + dt * 7) % 360;

    let changing = false;
    weights.forEach(function (w, i) {
      const goal = active[i] ? 1 : 0;
      if (w === goal) return;
      changing = true;
      weights[i] = Math.abs(goal - w) < 0.01 ? goal : w + (goal - w) * Math.min(1, dt * 9);
    });
    if (changing) drawTrace();
    placePlayhead();
    drawGlobe();
    frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  }

  function start() {
    if (still || frame || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function redrawStill() {
    if (!still) return;
    active.forEach((on, i) => (weights[i] = on ? 1 : 0));
    drawTrace();
    drawGlobe();
  }

  function excite() {
    hours = 0;
    kick = 1;
    const box = canvas.getBoundingClientRect();
    document.dispatchEvent(new CustomEvent("quake", { detail: { x: box.left + box.width / 2, y: box.top + box.height / 2 } }));
    redrawStill();
  }

  // --- Controls ----------------------------------------------------------

  canvas.addEventListener("pointerdown", function (event) {
    dragging = { x: event.clientX, y: event.clientY, spin: spin, tilt: tilt };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", function (event) {
    if (!dragging) return;
    spin = dragging.spin + (event.clientX - dragging.x) * 0.5;
    tilt = Math.max(-70, Math.min(70, dragging.tilt + (event.clientY - dragging.y) * 0.4));
    if (still) drawGlobe();
  });
  ["pointerup", "pointercancel"].forEach((type) => canvas.addEventListener(type, () => (dragging = null)));

  figure.querySelector(".modes-quake").addEventListener("click", excite);
  figure.querySelectorAll(".modes-axis span").forEach(function (label, i) {
    label.textContent = (HOURS / 3) * i + " h";
  });

  MODES.forEach(function (mode, i) {
    const button = document.createElement("button");
    const minutes = (1000 / mode.f / 60).toFixed(1);
    button.type = "button";
    button.className = "mode-key";
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", "0 S " + mode.l + ", period " + minutes + " minutes");
    button.innerHTML = "<sub>0</sub>S<sub>" + mode.l + "</sub><small>" + minutes + " min</small>";
    button.addEventListener("click", function () {
      active[i] = !active[i];
      button.setAttribute("aria-pressed", String(active[i]));
      redrawStill();
    });
    keys.appendChild(button);
  });

  // --- Start -------------------------------------------------------------

  figure.hidden = false;
  readColors();
  resize();
  drawTrace();
  drawGlobe();
  new MutationObserver(function () {
    readColors();
    drawGlobe();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("resize", function () {
    resize();
    drawGlobe();
  });
  document.addEventListener("visibilitychange", start);
  new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting;
    start();
  }).observe(figure);
});
