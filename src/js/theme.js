// ============================================================
// THEME MODULE (Quản lý giao diện Sáng / Tối)
// ============================================================

// Hàm khởi tạo và quản lý Dark Mode / Light Mode
export function initTheme() {
  // Lấy các phần tử icon và nút chuyển đổi giao diện từ DOM
  const darkIcon = document.getElementById("theme-toggle-dark-icon");
  const lightIcon = document.getElementById("theme-toggle-light-icon");
  const themeToggleBtn = document.getElementById("theme-toggle");

  // Hàm cập nhật trạng thái hiển thị của các icon Sáng / Tối
  function updateIcons() {
    // Kiểm tra xem thẻ html hiện tại có chứa class "dark" hay không
    const isDark = document.documentElement.classList.contains("dark");

    // Nếu đang ở chế độ Dark Mode: hiện icon Mặt Trời (để chuyển về Sáng), ẩn icon Mặt Trăng
    if (isDark) {
      if (lightIcon) lightIcon.classList.remove("hidden");
      if (darkIcon) darkIcon.classList.add("hidden");
    } else {
      // Nếu đang ở chế độ Light Mode: hiện icon Mặt Trăng (để chuyển sang Tối), ẩn icon Mặt Trời
      if (darkIcon) darkIcon.classList.remove("hidden");
      if (lightIcon) lightIcon.classList.add("hidden");
    }
  }

  // Hàm áp dụng theme đã lưu hoặc theo cấu hình hệ thống người dùng
  function applyInitialTheme() {
    // Kiểm tra cấu hình đã lưu trong localStorage
    const savedTheme = localStorage.getItem("theme");
    // Kiểm tra cấu hình giao diện mặc định của hệ điều hành / trình duyệt
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Ưu tiên lựa chọn trong localStorage, nếu chưa có thì dùng theo hệ thống
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Cập nhật lại icon tương ứng
    updateIcons();
  }

  // Chạy thiết lập ban đầu ngay khi gọi hàm
  applyInitialTheme();

  // Lắng nghe sự kiện click trên nút bấm chuyển đổi theme
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      // Kiểm tra trạng thái hiện tại
      const isDark = document.documentElement.classList.contains("dark");

      // Đảo ngược trạng thái theme và lưu lại vào localStorage
      if (isDark) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      }

      // Cập nhật lại icon sau khi chuyển đổi
      updateIcons();
    });
  }

  // Lắng nghe thay đổi theme từ hệ thống khi người dùng chưa chọn thủ công
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("theme")) {
      if (e.matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      updateIcons();
    }
  });
}