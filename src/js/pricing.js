export function initPricing() {
    const toggle = document.getElementById("pricing-toggle");
    const cards = document.querySelectorAll("[data-pricing-card]");
    const knob = document.querySelector("[data-pricing-knob]");
  
    if (!toggle || cards.length === 0) return;
  
    const dong = new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0
    });
  
    function updatePrices(isYearly) {
      cards.forEach((card) => {
        const priceEl = card.querySelector("[data-price]");
        if (!priceEl) return;
  
        const monthlyVal = Number(card.dataset.monthly || 0);
        const yearlyVal = Number(card.dataset.yearly || 0);
        const val = isYearly ? yearlyVal : monthlyVal;
        const unit = isYearly ? "/năm" : "/tháng";
  
        priceEl.innerHTML = `${dong.format(val)} <span class="text-sm font-normal text-muted">${unit}</span>`;
      });
    }
  
    toggle.addEventListener("click", () => {
      const isYearly = toggle.getAttribute("aria-checked") === "true";
      const nextState = !isYearly;
  
      toggle.setAttribute("aria-checked", String(nextState));
      if (knob) {
        knob.classList.toggle("translate-x-5", nextState);
      }
      updatePrices(nextState);
    });
  }