// ============================================================
// PRICING MODULE (Quản lý chuyển đổi chu kỳ thanh toán Tháng / Năm)
// ============================================================

function formatCurrencyVND(amount) {
  if (amount === 0 || amount === "0") return "0 ₫";
  const num = Number(amount);
  return `${num.toLocaleString("vi-VN")} ₫`;
}

export function initPricing() {
  const pricingToggle = document.getElementById("pricing-toggle") || document.querySelector("[data-pricing-toggle]");
  const knob = pricingToggle?.querySelector("[data-pricing-knob]");
  const pricingCards = document.querySelectorAll("[data-pricing-card]");

  if (!pricingToggle || pricingCards.length === 0) return;

  let isYearly = pricingToggle.getAttribute("aria-checked") === "true";

  const updatePricingUI = () => {
    pricingToggle.setAttribute("aria-checked", String(isYearly));

    if (knob) {
      if (isYearly) {
        knob.classList.add("translate-x-5");
        knob.classList.remove("translate-x-0");
      } else {
        knob.classList.remove("translate-x-5");
        knob.classList.add("translate-x-0");
      }
    }

    pricingCards.forEach((card) => {
      const priceElem = card.querySelector("[data-price]");
      const discountBadge = card.querySelector("[data-discount-note]");

      const monthlyPrice = card.getAttribute("data-monthly") || "0";
      const yearlyPrice = card.getAttribute("data-yearly") || "0";

      if (priceElem) {
        if (monthlyPrice === "0") {
          priceElem.innerHTML = `0 ₫ <span class="text-sm font-normal text-muted dark:text-slate-400" data-period>/${isYearly ? "năm" : "tháng"}</span>`;
        } else {
          // Khi chọn Năm: hiển thị giá tháng ưu đãi hoặc giá tổng năm
          const targetAmount = isYearly ? yearlyPrice : monthlyPrice;
          const formattedPrice = formatCurrencyVND(targetAmount);
          const periodText = isYearly ? "/tháng (đóng theo năm)" : "/tháng";

          priceElem.innerHTML = `${formattedPrice} <span class="text-sm font-normal text-muted dark:text-slate-400" data-period>${periodText}</span>`;
        }
      }

      if (discountBadge) {
        discountBadge.classList.toggle("hidden", !isYearly);
      }
    });
  };

  updatePricingUI();

  // Sự kiện click chuột
  pricingToggle.addEventListener("click", () => {
    isYearly = !isYearly;
    updatePricingUI();
  });

  // Hỗ trợ bấm phím Space hoặc Enter trên nút chuyển đổi
  pricingToggle.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      isYearly = !isYearly;
      updatePricingUI();
    }
  });
}
