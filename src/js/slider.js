export function initSlider() {
    const slider = document.querySelector("[data-slider]");
  
    if (!slider) return;
  
    // Lấy các phần tử bên trong slider
    const track = slider.querySelector("[data-slider-track]");
    const slides = Array.from(slider.querySelectorAll("[data-slide]"));
    const prevBtn = slider.querySelector("[data-slider-prev]") || document.getElementById("prev");
    const nextBtn = slider.querySelector("[data-slider-next]") || document.getElementById("next");
  
    if (!track || slides.length === 0) return;
  
    let currentIndex = 0;
  
    // Cập nhật vị trí và thuộc tính hỗ trợ đọc màn hình (a11y)
    const updateSlider = () => {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
  
      slides.forEach((slide, idx) => {
        if (idx === currentIndex) {
          slide.removeAttribute("inert");
          slide.setAttribute("aria-hidden", "false");
        } else {
          slide.setAttribute("inert", "");
          slide.setAttribute("aria-hidden", "true");
        }
      });
    };
  
    // Nút Prev
    prevBtn?.addEventListener("click", () => {
      currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
      updateSlider();
    });
  
    // Nút Next
    nextBtn?.addEventListener("click", () => {
      currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
      updateSlider();
    });
  
    // Khởi tạo trạng thái ban đầu
    updateSlider();
  }