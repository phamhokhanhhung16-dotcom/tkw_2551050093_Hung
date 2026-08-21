// ============================================================
// MAIN APPLICATION ENTRY POINT (Điểm khởi động ứng dụng chính)
// ============================================================

import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { initFeatures } from "./features.js";
import { initWorkflow } from "./workflow.js";
import { initPricing } from "./pricing.js";
import { initSlider } from "./slider.js";
import { initContactForm } from "./contact.js";
import { initFaq } from "./faq.js";
import { initReveal } from "./reveal.js";

// Khởi tạo toàn bộ ứng dụng
export function initApp() {
  try {
    initTheme();
    initNav();
    initFeatures();
    initWorkflow();
    initPricing();
    initSlider();
    initContactForm();
    initFaq();
    initReveal();
  } catch (error) {
    console.error("[MindFlow] Lỗi khi khởi tạo ứng dụng:", error);
  }
}

// Gắn vào window để có thể gọi từ bên ngoài
if (typeof window !== "undefined") {
  window.MindFlow = {
    initApp,
    initTheme,
    initNav,
    initFeatures,
    initWorkflow,
    initPricing,
    initSlider,
    initContactForm,
    initFaq,
    initReveal
  };
}

// Khởi chạy khi DOM sẵn sàng
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}