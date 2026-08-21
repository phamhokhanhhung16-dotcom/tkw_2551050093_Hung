// ============================================================
// MAIN APPLICATION ENTRY POINT (Điểm khởi động ứng dụng chính)
// ============================================================

// Nhập khẩu các hàm khởi tạo từ từng module chức năng riêng biệt
import { initNav } from "./nav.js";
import { initTheme } from "./theme.js";
import { initFaq } from "./faq.js";
import { initPricing } from "./pricing.js";
import { initSlider } from "./slider.js";
import { initContactForm } from "./contact.js";
import { initReveal } from "./reveal.js";

// Lắng nghe sự kiện DOMContentLoaded để đảm bảo DOM đã sẵn sàng trước khi chạy JS
document.addEventListener("DOMContentLoaded", () => {
  // 1. Khởi tạo chức năng Dark / Light mode (đổi theme, lưu trữ localStorage)
  initTheme();

  // 2. Khởi tạo thanh điều hướng Navbar (hamburger menu mobile, nút cuộn lên đầu trang)
  initNav();

  // 3. Khởi tạo Accordion câu hỏi thường gặp FAQ
  initFaq();

  // 4. Khởi tạo chức năng chuyển đổi gói bảng giá Tháng / Năm
  initPricing();

  // 5. Khởi tạo Slider cảm nhận của khách hàng (a11y chuẩn)
  initSlider();

  // 6. Khởi tạo form liên hệ tiếp cận chuẩn Accessibility
  initContactForm();

  // 7. Khởi tạo hiệu ứng xuất hiện khi cuộn trang
  initReveal();
});