// ============================================================
// FAQ ACCORDION MODULE (Quản lý mở / đóng câu hỏi thường gặp)
// ============================================================

export function initFaq() {
  const faqContainers = document.querySelectorAll("[data-faq]");
  if (faqContainers.length === 0) return;

  faqContainers.forEach((container) => {
    const triggers = container.querySelectorAll("[data-faq-trigger]");

    triggers.forEach((trigger) => {
      const itemWrapper = trigger.closest(".faq-item") || trigger.parentElement;
      const content = itemWrapper?.querySelector("[data-faq-content]");
      const icon = trigger.querySelector("[data-faq-icon]") || trigger.querySelector("span:last-child");

      if (!content) return;

      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        const nextState = !isExpanded;

        trigger.setAttribute("aria-expanded", String(nextState));

        if (nextState) {
          content.classList.remove("hidden");
          content.classList.add("animate-fade-in");
          if (icon) icon.textContent = "−";
        } else {
          content.classList.add("hidden");
          content.classList.remove("animate-fade-in");
          if (icon) icon.textContent = "+";
        }
      });
    });
  });
}
