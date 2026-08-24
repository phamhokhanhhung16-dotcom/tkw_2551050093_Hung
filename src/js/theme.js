export function initTheme() {
  const toggle = document.getElementById("theme-toggle");
  const darkIcon = document.getElementById("theme-toggle-dark-icon");
  const lightIcon = document.getElementById("theme-toggle-light-icon");

  if (!toggle) return;

  function updateIcons(isDark) {
    if (darkIcon && lightIcon) {
      darkIcon.classList.toggle("hidden", !isDark);
      lightIcon.classList.toggle("hidden", isDark);
    }
  }

  // Khởi tạo icon ban đầu
  updateIcons(document.documentElement.classList.contains("dark"));

  toggle.addEventListener("click", () => {
    const isNowDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isNowDark ? "dark" : "light");
    updateIcons(isNowDark);
  });
}