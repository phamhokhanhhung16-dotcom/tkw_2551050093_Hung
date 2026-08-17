export function initTheme() {
    const darkIcon = document.getElementById('theme-toggle-dark-icon');
    const lightIcon = document.getElementById('theme-toggle-light-icon');
    const themeToggleBtn = document.getElementById('theme-toggle');
  
    function updateIcons() {
      const isDark = document.documentElement.classList.contains('dark');
  
      if (isDark) {
        lightIcon?.classList.remove('hidden');
        darkIcon?.classList.add('hidden');
      } else {
        darkIcon?.classList.remove('hidden');
        lightIcon?.classList.add('hidden');
      }
    }
  
    // Kiểm tra theme đã lưu
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.remove('dark');
    }
  
    updateIcons();
  
    // Nút chuyển Dark / Light
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const isDark =
          document.documentElement.classList.contains('dark');
  
        if (isDark) {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('theme', 'light');
        } else {
          document.documentElement.classList.add('dark');
          localStorage.setItem('theme', 'dark');
        }
  
        updateIcons();
      });
    }
  }