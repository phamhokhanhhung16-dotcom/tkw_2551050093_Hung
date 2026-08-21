// ============================================================
// PRICING MODULE (Quản lý chuyển đổi chu kỳ thanh toán Tháng / Năm)
// ============================================================

// Hàm định dạng số tiền thành chuỗi tiền tệ VND (Ví dụ: 99000 -> 99.000 ₫)
function formatCurrencyVND(amount) {
  if (amount === 0 || amount === "0") return "0 ₫";
  const num = Number(amount);
  return `${num.toLocaleString("vi-VN")} ₫`;
}

// Hàm khởi tạo tính năng chuyển đổi bảng giá
export function initPricing() {
  // Lấy nút toggle chuyển đổi chu kỳ thanh toán
  const pricingToggle = document.getElementById("pricing-toggle") || document.querySelector("[data-pricing-toggle]");
  // Lấy con trượt bên trong nút toggle
  const knob = pricingToggle?.querySelector("[data-pricing-knob]");
  // Lấy tất cả các thẻ bảng giá trên trang
  const pricingCards = document.querySelectorAll("[data-pricing-card]");

  // Nếu không có nút toggle hoặc không có thẻ giá thì dừng hàm
  if (!pricingToggle || pricingCards.length === 0) return;

  // Biến lưu trạng thái chu kỳ hiện tại (false: Tháng, true: Năm)
  let isYearly = pricingToggle.getAttribute("aria-checked") === "true";

  // Hàm cập nhật toàn bộ mức giá và chu kỳ hiển thị trên giao diện
  const updatePricingUI = () => {
    // Cập nhật thuộc tính aria-checked trên nút toggle
    pricingToggle.setAttribute("aria-checked", String(isYearly));

    // Cập nhật vị trí con trượt chuyển động
    if (knob) {
      if (isYearly) {
        knob.classList.add("translate-x-5");
        knob.classList.remove("translate-x-0");
      } else {
        knob.classList.remove("translate-x-5");
        knob.classList.add("translate-x-0");
      }
    }

    // Lặp qua từng thẻ bảng giá và cập nhật giá tương ứng
    pricingCards.forEach((card) => {
      const priceElem = card.querySelector("[data-price]");
      const periodElem = card.querySelector("[data-period]");
      const discountBadge = card.querySelector("[data-discount-note]");

      const monthlyPrice = card.getAttribute("data-monthly") || "0";
      const yearlyPrice = card.getAttribute("data-yearly") || "0";

      if (priceElem) {
        const targetAmount = isYearly ? yearlyPrice : monthlyPrice;
        const formattedPrice = formatCurrencyVND(targetAmount);

        // Cập nhật nội dung giá và chu kỳ
        priceElem.innerHTML = `${formattedPrice} <span class="text-sm font-normal text-muted dark:text-slate-400" data-period>/${isYearly ? "năm" : "tháng"}</span>`;
      }

      // Hiển thị hoặc ẩn ghi chú giảm giá khi chọn gói năm
      if (discountBadge) {
        discountBadge.classList.toggle("hidden", !isYearly);
      }
    });
  };

  // Khởi tạo trạng thái giao diện ban đầu
  updatePricingUI();

  // Lắng nghe sự kiện click trên nút toggle
  pricingToggle.addEventListener("click", () => {
    // Đảo ngược trạng thái chu kỳ
    isYearly = !isYearly;
    // Cập nhật lại giao diện
    updatePricingUI();
  });
}
