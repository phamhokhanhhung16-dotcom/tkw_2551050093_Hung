// ============================================================
// REVEAL ANIMATION MODULE (Hiệu ứng xuất hiện mượt mà khi cuộn trang)
// ============================================================

export function initReveal() {
  const revealElements = document.querySelectorAll("[data-reveal]");
  if (revealElements.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => {
      el.classList.remove("opacity-0", "translate-y-6");
      el.classList.add("opacity-100", "translate-y-0");
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-6");
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => {
    el.classList.add("transition-all", "duration-700", "ease-out", "opacity-0", "translate-y-6");
    observer.observe(el);
  });
}
