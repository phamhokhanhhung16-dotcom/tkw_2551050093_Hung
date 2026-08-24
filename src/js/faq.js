export function initFaq() {
    const root = document.getElementById("faq");
    if (!root) return;
  
    const triggers = root.querySelectorAll("[data-faq-trigger]");
  
    function setOpen(trigger, open) {
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector('[aria-hidden="true"]');
      trigger.setAttribute("aria-expanded", String(open));
      if (content) content.classList.toggle("hidden", !open);
      if (icon) icon.textContent = open ? "−" : "+";
    }
  
    root.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-faq-trigger]");
      if (!trigger) return;
  
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";
      triggers.forEach((t) => setOpen(t, false)); // Đóng hết
  
      if (willOpen) setOpen(trigger, true); // Mở đúng item vừa bấm
    });
  }