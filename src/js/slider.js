// ============================================================
// SLIDER MODULE (Quản lý chuyển slide đánh giá của khách hàng chuẩn a11y)
// ============================================================

export function initSlider() {
  const slider = document.querySelector("[data-slider]");
  if (!slider) return;

  const track = slider.querySelector("[data-slider-track]");
  const slides = Array.from(slider.querySelectorAll("[data-slide]"));
  const prevBtn = slider.querySelector("[data-slider-prev]") || document.getElementById("prev");
  const nextBtn = slider.querySelector("[data-slider-next]") || document.getElementById("next");
  const dotsContainer = slider.querySelector("[data-slider-dots]");

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoPlayTimer = null;
  let touchStartX = 0;
  let touchEndX = 0;

  // Tạo các chấm tròn điều hướng (Dot Indicators) nếu có container
  let dots = [];
  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
        idx === 0 ? "w-8 bg-brand-600 dark:bg-brand-500" : "w-2.5 bg-slate-300 dark:bg-slate-700"
      }`;
      dot.setAttribute("aria-label", `Chuyển tới đánh giá ${idx + 1}`);
      dot.addEventListener("click", () => {
        currentIndex = idx;
        updateSlider();
        restartAutoPlay();
      });
      dotsContainer.appendChild(dot);
      dots.push(dot);
    });
  }

  // Hàm cập nhật trạng thái slider
  const updateSlider = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Cập nhật thuộc tính a11y trên từng slide
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.removeAttribute("inert");
        slide.setAttribute("aria-hidden", "false");
      } else {
        slide.setAttribute("inert", "");
        slide.setAttribute("aria-hidden", "true");
      }
    });

    // Cập nhật dots
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.className = "h-2.5 w-8 rounded-full bg-brand-600 dark:bg-brand-500 transition-all duration-200 cursor-pointer";
        dot.setAttribute("aria-current", "true");
      } else {
        dot.className = "h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600 transition-all duration-200 cursor-pointer";
        dot.removeAttribute("aria-current");
      }
    });
  };

  const goToPrevSlide = () => {
    currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    updateSlider();
  };

  const goToNextSlide = () => {
    currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
    updateSlider();
  };

  // Gắn sự kiện Prev / Next
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToPrevSlide();
      restartAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToNextSlide();
      restartAutoPlay();
    });
  }

  // Điều khiển bằng phím mũi tên
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      goToPrevSlide();
      restartAutoPlay();
    } else if (e.key === "ArrowRight") {
      goToNextSlide();
      restartAutoPlay();
    }
  });

  // Hỗ trợ cử chỉ vuốt chạm (Touch Swipe) trên di động
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  slider.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchStartX - touchEndX;
      if (swipeDistance > 40) {
        goToNextSlide();
        restartAutoPlay();
      } else if (swipeDistance < -40) {
        goToPrevSlide();
        restartAutoPlay();
      }
    },
    { passive: true }
  );

  // Tự động chuyển slide (Auto-play) mỗi 6 giây, tạm dừng khi hover
  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimer = setInterval(goToNextSlide, 6000);
  };

  const stopAutoPlay = () => {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  };

  const restartAutoPlay = () => {
    startAutoPlay();
  };

  slider.addEventListener("mouseenter", stopAutoPlay);
  slider.addEventListener("mouseleave", startAutoPlay);
  slider.addEventListener("focusin", stopAutoPlay);
  slider.addEventListener("focusout", startAutoPlay);

  // Khởi tạo ban đầu
  updateSlider();
  startAutoPlay();
}