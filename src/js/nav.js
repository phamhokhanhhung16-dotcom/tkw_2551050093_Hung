// ============================================================
// NAVIGATION MODULE (Điều hướng & Mobile Menu & Nút Lên Đầu Trang)
// ============================================================

// Hàm khởi tạo các tính năng liên quan đến thanh điều hướng và menu
export function initNav() {
  // Lấy phần tử nút toggle menu mobile và vùng chứa menu
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navMobile = document.getElementById("nav-mobile");

  // ============================================================
  // XỬ LÝ MENU MOBILE RESPONSIVE
  // ============================================================
  if (menuToggleBtn && navMobile) {
    // Hàm bật/tắt hiển thị menu mobile
    const toggleMobileMenu = () => {
      // Đọc trạng thái mở hiện tại qua thuộc tính aria-expanded
      const isExpanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;

      // Cập nhật thuộc tính hỗ trợ đọc màn hình (Accessibility)
      menuToggleBtn.setAttribute("aria-expanded", String(nextState));
      menuToggleBtn.setAttribute("aria-label", nextState ? "Đóng menu" : "Mở menu");

      // Bật/tắt class hidden để hiển thị menu
      navMobile.classList.toggle("hidden", !nextState);
    };

    // Gắn sự kiện click vào nút mở menu mobile
    menuToggleBtn.addEventListener("click", toggleMobileMenu);

    // Tự động đóng menu khi người dùng click vào một link bên trong menu mobile
    const mobileLinks = navMobile.querySelectorAll("a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        menuToggleBtn.setAttribute("aria-label", "Mở menu");
        navMobile.classList.add("hidden");
      });
    });

    // Tự động đóng menu nếu người dùng thay đổi kích thước màn hình lớn hơn lg (1024px)
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        menuToggleBtn.setAttribute("aria-label", "Mở menu");
        navMobile.classList.add("hidden");
      }
    });
  }

  // ============================================================
  // XỬ LÝ NÚT LÊN ĐẦU TRANG (TO TOP BUTTON)
  // ============================================================
  const toTopBtn = document.getElementById("to-top");

  if (toTopBtn) {
    // Hàm kiểm tra vị trí cuộn trang để hiện hoặc ẩn nút
    const handleScroll = () => {
      // Nếu vị trí cuộn cách đầu trang lớn hơn 300px thì hiển thị nút
      if (window.scrollY > 300) {
        toTopBtn.classList.remove("hidden");
        toTopBtn.classList.add("grid");
      } else {
        // Ngược lại ẩn nút đi
        toTopBtn.classList.add("hidden");
        toTopBtn.classList.remove("grid");
      }
    };

    // Lắng nghe sự kiện cuộn chuột trên cửa sổ trình duyệt
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Lắng nghe sự kiện click vào nút để cuộn mượt về đầu trang
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
}