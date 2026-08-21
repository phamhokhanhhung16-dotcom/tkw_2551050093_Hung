// ============================================================
// SLIDER MODULE (Quản lý chuyển slide đánh giá của khách hàng)
// ============================================================

// Hàm khởi tạo Slider đánh giá khách hàng hỗ trợ đầy đủ Accessibility (a11y)
export function initSlider() {
  // Lấy container chính của slider
  const slider = document.querySelector("[data-slider]");

  // Nếu không có slider thì thoát
  if (!slider) return;

  // Lấy các phần tử bên trong slider
  const track = slider.querySelector("[data-slider-track]");
  const slides = Array.from(slider.querySelectorAll("[data-slide]"));
  const prevBtn = slider.querySelector("[data-slider-prev]") || document.getElementById("prev");
  const nextBtn = slider.querySelector("[data-slider-next]") || document.getElementById("next");

  // Kiểm tra nếu không đủ phần tử thì dừng
  if (!track || slides.length === 0) return;

  // Chỉ số slide hiện tại
  let currentIndex = 0;

  // Hàm cập nhật vị trí thanh trượt và các thuộc tính hỗ trợ đọc màn hình (a11y)
  const updateSlider = () => {
    // Dịch chuyển thanh trượt theo vị trí slide hiện tại
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Cập nhật trạng thái hiển thị và cấm tương tác các slide ẩn
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        // Slide đang hiển thị: cho phép tương tác và đọc nội dung
        slide.removeAttribute("inert");
        slide.setAttribute("aria-hidden", "false");
      } else {
        // Slide bị ẩn: vô hiệu hóa tương tác phím tab và ẩn với trình đọc màn hình
        slide.setAttribute("inert", "");
        slide.setAttribute("aria-hidden", "true");
      }
    });
  };

  // Hàm chuyển tới slide trước đó
  const goToPrevSlide = () => {
    currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    updateSlider();
  };

  // Hàm chuyển tới slide kế tiếp
  const goToNextSlide = () => {
    currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
    updateSlider();
  };

  // Gắn sự kiện click cho nút Prev
  if (prevBtn) {
    prevBtn.addEventListener("click", goToPrevSlide);
  }

  // Gắn sự kiện click cho nút Next
  if (nextBtn) {
    nextBtn.addEventListener("click", goToNextSlide);
  }

  // Hỗ trợ điều khiển slider bằng phím mũi tên trái/phải trên bàn phím
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      goToPrevSlide();
    } else if (e.key === "ArrowRight") {
      goToNextSlide();
    }
  });

  // Khởi tạo trạng thái ban đầu của slider
  updateSlider();
}