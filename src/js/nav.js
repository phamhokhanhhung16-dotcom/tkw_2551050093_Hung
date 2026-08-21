// ============================================================
// NAVIGATION MODULE (Điều hướng & Mobile Menu & Scrollspy & Lên Đầu Trang)
// ============================================================

export function initNav() {
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navMobile = document.getElementById("nav-mobile");

  // 1. XỬ LÝ MENU MOBILE RESPONSIVE
  if (menuToggleBtn && navMobile) {
    const toggleMobileMenu = () => {
      const isExpanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;

      menuToggleBtn.setAttribute("aria-expanded", String(nextState));
      menuToggleBtn.setAttribute("aria-label", nextState ? "Đóng menu" : "Mở menu");
      navMobile.classList.toggle("hidden", !nextState);
    };

    menuToggleBtn.addEventListener("click", toggleMobileMenu);

    const mobileLinks = navMobile.querySelectorAll("a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        menuToggleBtn.setAttribute("aria-label", "Mở menu");
        navMobile.classList.add("hidden");
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        menuToggleBtn.setAttribute("aria-label", "Mở menu");
        navMobile.classList.add("hidden");
      }
    });
  }

  // 2. XỬ LÝ NÚT LÊN ĐẦU TRANG (TO TOP BUTTON)
  const toTopBtn = document.getElementById("to-top");
  if (toTopBtn) {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        toTopBtn.classList.remove("hidden");
        toTopBtn.classList.add("grid");
      } else {
        toTopBtn.classList.add("hidden");
        toTopBtn.classList.remove("grid");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    toTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 3. XỬ LÝ SCROLLSPY (Tự động highlight menu theo vị trí cuộn trên trang chủ)
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll("header nav a[href*='#']");

  if (sections.length > 0 && navLinks.length > 0) {
    const handleScrollspy = () => {
      const scrollY = window.scrollY;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href.endsWith(`#${sectionId}`)) {
              link.classList.add("text-brand-600", "dark:text-brand-400", "font-bold");
            } else {
              link.classList.remove("text-brand-600", "dark:text-brand-400", "font-bold");
            }
          });
        }
      });
    };

    window.addEventListener("scroll", handleScrollspy, { passive: true });
  }

  // 4. XỬ LÝ CUỘN MƯỢT CHO ANCHOR LINKS NỘI BỘ
  const internalAnchors = document.querySelectorAll('a[href^="#"]:not([href="#"])');
  internalAnchors.forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href").slice(1);
      const targetElem = document.getElementById(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}