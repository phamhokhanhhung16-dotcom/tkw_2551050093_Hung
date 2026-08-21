// ============================================================
// REVEAL ANIMATION MODULE (Hiệu ứng xuất hiện mượt mà khi cuộn trang)
// ============================================================

// Hàm khởi tạo hiệu ứng Intersection Observer cho các phần tử khi cuộn
export function initReveal() {
  // Lấy danh sách các phần tử có thuộc tính [data-reveal]
  const revealElements = document.querySelectorAll("[data-reveal]");

  // Nếu không có phần tử nào hoặc trình duyệt không hỗ trợ IntersectionObserver thì thoát
  if (revealElements.length === 0 || !("IntersectionObserver" in window)) return;

  // Cấu hình Intersection Observer
  const observerOptions = {
    root: null, // Sử dụng viewport làm khung nhìn
    rootMargin: "0px",
    threshold: 0.15 // Kích hoạt khi phần tử hiển thị ít nhất 15%
  };

  // Khởi tạo Observer
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      // Khi phần tử đi vào tầm nhìn
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-6");
        // Ngừng theo dõi phần tử đã kích hoạt hiệu ứng
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Quan sát từng phần tử
  revealElements.forEach((el) => {
    // Thiết lập trạng thái ban đầu
    el.classList.add("transition-all", "duration-700", "ease-out", "opacity-0", "translate-y-6");
    observer.observe(el);
  });
}
