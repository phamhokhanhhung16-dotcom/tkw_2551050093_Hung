// ============================================================
// FAQ ACCORDION MODULE (Quản lý mở / đóng câu hỏi thường gặp)
// ============================================================

// Hàm khởi tạo tính năng mở/đóng danh sách câu hỏi FAQ
export function initFaq() {
  // Lấy tất cả các container chứa danh sách câu hỏi FAQ
  const faqContainers = document.querySelectorAll("[data-faq]");

  // Nếu không có phần tử FAQ nào trên trang thì dừng hàm
  if (faqContainers.length === 0) return;

  // Lặp qua từng container FAQ trên trang
  faqContainers.forEach((container) => {
    // Lấy tất cả các nút trigger bên trong container
    const triggers = container.querySelectorAll("[data-faq-trigger]");

    triggers.forEach((trigger) => {
      // Tìm phần tử nội dung câu trả lời tương ứng
      const itemWrapper = trigger.closest(".faq-item") || trigger.parentElement;
      const content = itemWrapper?.querySelector("[data-faq-content]");
      const icon = trigger.querySelector("[data-faq-icon]") || trigger.querySelector("span:last-child");

      if (!content) return;

      // Lắng nghe sự kiện click trên nút câu hỏi
      trigger.addEventListener("click", () => {
        // Kiểm tra trạng thái mở hiện tại qua aria-expanded
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";
        const nextState = !isExpanded;

        // Cập nhật thuộc tính aria-expanded cho Accessibility
        trigger.setAttribute("aria-expanded", String(nextState));

        // Bật/tắt hiển thị nội dung câu trả lời
        if (nextState) {
          content.classList.remove("hidden");
          // Đổi icon sang dấu trừ khi mở
          if (icon) icon.textContent = "−";
        } else {
          content.classList.add("hidden");
          // Đổi icon sang dấu cộng khi đóng
          if (icon) icon.textContent = "+";
        }
      });
    });
  });
}
