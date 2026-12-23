/**
 * Site-wide interaction:
 * - a seismic array behind the page, shaken by clicks and nudged by the pointer
 * - a highlight that follows the pointer across glass rows
 * - a marker that slides between navigation links
 */
document.addEventListener("DOMContentLoaded", function () {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // --- Seismic array -----------------------------------------------------

  const canvas = document.getElementById("seismic-array");
  const ctx = canvas.getContext("2d");
  const ambient = document.body.classList.contains("has-ambient-quakes") && window.innerWidth >= 1100;
  const SPACING = 36;
  const P_SPEED = 620; // px per second; P waves arrive first and push along the ray
  const S_SPEED = 340; // S waves follow and shake across it
  const LIFE = 5;

  let stations = [];
  let quakes = [];
  let pointer = null;
  let color = "#000"; // at rest
  let shaken = "#000";
  let frame = 0;

  function layout() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Keep the array out of the way of the text: full strength only in the margins
    const half = Math.min(width, 1000) / 2;
    stations = [];
    for (let row = 0, y = SPACING / 2; y < height + SPACING; row++, y += SPACING * 0.87) {
      for (let x = row % 2 ? SPACING / 2 : 0; x < width + SPACING; x += SPACING) {
        const outside = Math.min(1, Math.max(0, (Math.abs(x - width / 2) - half + 30) / 90));
        stations.push({ x: x, y: y, rest: 0.07 + 0.3 * outside, gain: 0.35 + 0.65 * outside });
      }
    }
  }

  function wavelet(s) {
    const a = s * s;
    return a > 9 ? 0 : (1 - 2 * a) * Math.exp(-a);
  }

  function draw(now) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stations.forEach(function (station) {
      let dx = 0;
      let dy = 0;
      let energy = 0;
      let nudge = 0;
      quakes.forEach(function (quake) {
        const t = (now - quake.start) / 1000;
        const rx = station.x - quake.x;
        const ry = station.y - quake.y;
        const distance = Math.hypot(rx, ry) || 1;
        const reach = quake.size / (1 + distance / 420);
        const p = wavelet((distance - P_SPEED * t) / 34) * 4 * reach;
        const s = wavelet((distance - S_SPEED * t) / 42) * 9 * reach;
        dx += (rx * p - ry * s) / distance;
        dy += (ry * p + rx * s) / distance;
        energy += Math.abs(p) / 9 + Math.abs(s) / 9;
      });
      if (pointer) {
        const rx = station.x - pointer.x;
        const ry = station.y - pointer.y;
        const distance = Math.hypot(rx, ry) || 1;
        const near = Math.max(0, 1 - distance / 130);
        dx += (rx / distance) * near * near * 12;
        dy += (ry / distance) * near * near * 12;
        nudge = near * 0.6;
      }
      const lift = Math.min(1, energy + nudge);
      const half = 1.9 + lift * 1.5;
      const x = station.x + dx;
      const y = station.y + dy;
      ctx.globalAlpha = Math.min(0.85, station.rest + lift * 0.6 * station.gain);
      ctx.fillStyle = energy > 0.12 ? shaken : color;
      ctx.beginPath();
      ctx.moveTo(x, y + half);
      ctx.lineTo(x - half, y - half * 0.8);
      ctx.lineTo(x + half, y - half * 0.8);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  // Runs only while something is moving
  function tick(now) {
    quakes = quakes.filter((quake) => now - quake.start < LIFE * 1000);
    draw(now);
    frame = quakes.length && !document.hidden ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function quake(x, y, size) {
    if (still) return;
    quakes.push({ x: x, y: y, size: size, start: performance.now() });
    if (quakes.length > 6) quakes.shift();
    wake();
  }

  function readColor() {
    const style = getComputedStyle(document.documentElement);
    color = style.getPropertyValue("--global-theme-color").trim();
    shaken = style.getPropertyValue("--global-trace-color").trim();
    wake();
  }

  layout();
  readColor();
  window.addEventListener("resize", function () {
    layout();
    wake();
  });
  new MutationObserver(readColor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.addEventListener("click", function (event) {
    if (event.clientX || event.clientY) quake(event.clientX, event.clientY, 1);
  });
  document.addEventListener("quake", (event) => quake(event.detail.x, event.detail.y, 1.5));

  if (ambient && !still) {
    setInterval(function () {
      if (document.hidden) return;
      const margin = (window.innerWidth - 1000) / 2;
      const x = Math.random() * Math.max(margin, 60);
      quake(Math.random() < 0.5 ? x : window.innerWidth - x, Math.random() * window.innerHeight, 0.7);
    }, 6500);
  }

  // --- Pointer -----------------------------------------------------------

  if (fine) {
    document.addEventListener(
      "pointermove",
      function (event) {
        if (!still) {
          pointer = { x: event.clientX, y: event.clientY };
          wake();
        }
        const glass = event.target.closest && event.target.closest(".work-row, .paper, .dated-list li, .glass");
        if (!glass) return;
        const box = glass.getBoundingClientRect();
        glass.style.setProperty("--mx", event.clientX - box.left + "px");
        glass.style.setProperty("--my", event.clientY - box.top + "px");
      },
      { passive: true }
    );
    document.documentElement.addEventListener("pointerleave", function () {
      pointer = null;
      wake();
    });
  }

  // --- Navigation marker -------------------------------------------------

  const nav = document.querySelector(".navbar-nav");
  const marker = document.createElement("li");
  marker.className = "nav-marker";
  marker.setAttribute("aria-hidden", "true");
  nav.prepend(marker);
  const home = nav.querySelector(".nav-item.active");

  function moveTo(item) {
    const shown = item && item.offsetWidth;
    marker.style.opacity = shown ? 1 : 0;
    if (!shown) return;
    marker.style.width = item.offsetWidth + "px";
    marker.style.transform = "translateX(" + item.offsetLeft + "px)";
  }
  marker.style.transition = "none"; // appear in place on load, slide afterwards
  moveTo(home);
  setTimeout(() => (marker.style.transition = ""), 400);
  if (document.fonts) document.fonts.ready.then(() => moveTo(home));
  window.addEventListener("resize", () => moveTo(home));
  if (fine) {
    nav.querySelectorAll(".nav-item").forEach((item) => item.addEventListener("pointerenter", () => moveTo(item)));
    nav.addEventListener("pointerleave", () => moveTo(home));
  }
});
