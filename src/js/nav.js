const menuToggleBtn = document.getElementById('menu-toggle');
const navMobile = document.getElementById('nav-mobile');


// ============================================================
// MOBILE MENU
// ============================================================

if (menuToggleBtn && navMobile) {
  menuToggleBtn.addEventListener('click', () => {
    const isExpanded =
      menuToggleBtn.getAttribute('aria-expanded') === 'true';

    menuToggleBtn.setAttribute('aria-expanded', !isExpanded);
    navMobile.classList.toggle('hidden');
  });
}


// ============================================================
// DARK / LIGHT MODE
// ============================================================

const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

if (themeToggleBtn && darkIcon && lightIcon) {

  function updateThemeIcon() {
    const isDark = document.documentElement.classList.contains('dark');

    if (isDark) {
      darkIcon.classList.remove('hidden');
      lightIcon.classList.add('hidden');
    } else {
      darkIcon.classList.add('hidden');
      lightIcon.classList.remove('hidden');
    }
  }

  // Hiển thị icon đúng ngay khi load trang
  updateThemeIcon();

  themeToggleBtn.addEventListener('click', () => {
    const isDark =
      document.documentElement.classList.contains('dark');

    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    }

    updateThemeIcon();
  });
}


// ============================================================
// TO TOP
// ============================================================

const toTopBtn = document.getElementById('to-top');

if (toTopBtn) {

  // Hiện / ẩn nút khi cuộn
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      toTopBtn.classList.remove('hidden');
    } else {
      toTopBtn.classList.add('hidden');
    }
  });

  // Bấm nút -> lên đầu trang
  toTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}