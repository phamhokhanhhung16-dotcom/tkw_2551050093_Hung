export function initSlider() {
  const root = document.getElementById("testimonial-slider");
  if (!root) return;

  const track = root.querySelector("[data-slider-track]");
  const slides = root.querySelectorAll("[data-slide]");
  const prevBtn = root.querySelector("[data-slider-prev]");
  const nextBtn = root.querySelector("[data-slider-next]");

  if (!track || slides.length === 0) return;

  let index = 0;
  let timer = null;

  function go(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((s, i) => s.toggleAttribute("inert", i !== index));
  }

  function start() {
    stop();
    timer = setInterval(() => go(index + 1), 4000);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  if (nextBtn) nextBtn.addEventListener("click", () => { go(index + 1); start(); });
  if (prevBtn) prevBtn.addEventListener("click", () => { go(index - 1); start(); });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());

  go(0);
  start();
}