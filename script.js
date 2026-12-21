document.querySelectorAll("#trip section").forEach((s) => {
  const sec = +s.dataset.sec,
    label = s.dataset.label;
  const b = s.querySelector("button"),
    bar = s.querySelector("i"),
    o = s.querySelector("output");
  b.onclick = () => {
    b.disabled = true;
    const real = Math.max(sec, 0.6),
      dur = Math.min(real, 8),
      t0 = performance.now();
    (function step(t) {
      const p = Math.min(Math.max(t - t0, 0) / 1000 / dur, 1);
      bar.style.width = p * 100 + "%";
      o.textContent =
        p < 1
          ? "Signal in flight…"
          : `Arrived. ${real > 8 ? "Sped up for you: the real trip takes " + label + "." : sec < 0.6 ? "Slowed down for you: the real trip takes " + label + "." : "That was real time."}`;
      if (p < 1) requestAnimationFrame(step);
      else b.disabled = false;
    })(t0);
  };
});

const cv = document.getElementById("sky"),
  x = cv.getContext("2d"),
  still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stars = Array.from({ length: 120 }, () => [
  Math.random(),
  Math.random(),
  Math.random(),
]);
let speed = 0,
  last = scrollY,
  shift = 0;
function size() {
  cv.width = innerWidth;
  cv.height = innerHeight;
  draw();
}
function draw() {
  x.clearRect(0, 0, cv.width, cv.height);
  x.fillStyle = "#dfe4ff";
  for (const [a, b, d] of stars) {
    const y =
      (((b * cv.height - shift * d) % cv.height) + cv.height) % cv.height;
    x.globalAlpha = 0.25 + d * 0.6;
    x.fillRect(
      a * cv.width,
      y,
      1 + d,
      1 + d + (still ? 0 : Math.min(Math.abs(speed) * d, 90)),
    );
  }
}
function loop() {
  speed += (scrollY - last - speed) * 0.15;
  last = scrollY;
  shift = scrollY * 0.35;
  draw();
  requestAnimationFrame(loop);
}
addEventListener("resize", size);
size();
if (!still) loop();

const progress = document.querySelector(".progress i");
const glow = document.querySelector(".cursor-glow");
let glowX = innerWidth / 2;
let glowY = innerHeight / 2;

function updatePageChrome() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
}
addEventListener("scroll", updatePageChrome, { passive: true });
updatePageChrome();

let glowFrame = 0;
addEventListener("pointermove", (event) => {
  if (glowFrame) return;
  glowFrame = requestAnimationFrame(() => {
    glowFrame = 0;
    glowX = event.clientX;
    glowY = event.clientY;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    glow.style.opacity = "1";
    const interactive = event.target.closest(
      "a, button, input, select, canvas, figure, .info-card, .target-grid article",
    );
    glow.classList.toggle("is-hovering", Boolean(interactive));
  });
});
document.documentElement.addEventListener("mouseleave", () => {
  glow.style.opacity = "0";
  glow.classList.remove("is-hovering");
});

document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(24px)";
  section.style.transition = "opacity .8s ease, transform .8s cubic-bezier(.2,.75,.2,1)";
});
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      reveal.unobserve(entry.target);
    }),
  { threshold: 0.12 },
);
document.querySelectorAll("section").forEach((section) => reveal.observe(section));

const fmt = (k) =>
  k >= 1e12
    ? (k / 9.461e12).toFixed(2) + " light-years"
    : k >= 1e9
      ? (k / 1e9).toFixed(1) + " billion km"
      : k >= 1e6
        ? Math.round(k / 1e6) + " million km"
        : Math.round(k).toLocaleString("en-US") + " km";
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const d = e.target.dataset;
      document.body.style.background = d.bg;
      where.textContent = d.name;
      dist.textContent =
        d.name === "Your weight"
          ? "Journey complete"
          : fmt(+d.km) + " from home";
    }),
  { rootMargin: "-50% 0px -50% 0px" },
);
document.querySelectorAll("section").forEach((s) => io.observe(s));
function weigh() {
  const v = parseFloat(kg.value);
  big.textContent = v > 0 ? (v * world.value).toFixed(1) + " kg" : "–";
}
kg.oninput = world.onchange = weigh;
weigh();
