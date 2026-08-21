/**
 * MindFlow — Universal Standalone Script Bundle
 * Tự động chạy trong cả môi trường Web Server lẫn mở trực tiếp file cục bộ (file://)
 */
(function () {
  "use strict";

  // ============================================================
  // 1. THEME MODULE
  // ============================================================
  function initTheme() {
    var darkIcon = document.getElementById("theme-toggle-dark-icon");
    var lightIcon = document.getElementById("theme-toggle-light-icon");
    var themeToggleBtn = document.getElementById("theme-toggle");

    function updateIcons() {
      var isDark = document.documentElement.classList.contains("dark");
      if (isDark) {
        if (lightIcon) lightIcon.classList.remove("hidden");
        if (darkIcon) darkIcon.classList.add("hidden");
      } else {
        if (darkIcon) darkIcon.classList.remove("hidden");
        if (lightIcon) lightIcon.classList.add("hidden");
      }
    }

    function applyInitialTheme() {
      var savedTheme = localStorage.getItem("theme");
      var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      updateIcons();
    }

    applyInitialTheme();

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        var isDark = document.documentElement.classList.contains("dark");
        if (isDark) {
          document.documentElement.classList.remove("dark");
          localStorage.setItem("theme", "light");
        } else {
          document.documentElement.classList.add("dark");
          localStorage.setItem("theme", "dark");
        }
        updateIcons();
      });
    }

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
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
  }

  // ============================================================
  // 2. NAV & SCROLLSPY MODULE
  // ============================================================
  function initNav() {
    var menuToggleBtn = document.getElementById("menu-toggle");
    var navMobile = document.getElementById("nav-mobile");

    if (menuToggleBtn && navMobile) {
      menuToggleBtn.addEventListener("click", function () {
        var isExpanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
        var nextState = !isExpanded;
        menuToggleBtn.setAttribute("aria-expanded", String(nextState));
        menuToggleBtn.setAttribute("aria-label", nextState ? "Đóng menu" : "Mở menu");
        navMobile.classList.toggle("hidden", !nextState);
      });

      var mobileLinks = navMobile.querySelectorAll("a");
      mobileLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          menuToggleBtn.setAttribute("aria-expanded", "false");
          menuToggleBtn.setAttribute("aria-label", "Mở menu");
          navMobile.classList.add("hidden");
        });
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth >= 1024) {
          menuToggleBtn.setAttribute("aria-expanded", "false");
          menuToggleBtn.setAttribute("aria-label", "Mở menu");
          navMobile.classList.add("hidden");
        }
      });
    }

    var toTopBtn = document.getElementById("to-top");
    if (toTopBtn) {
      window.addEventListener(
        "scroll",
        function () {
          if (window.scrollY > 300) {
            toTopBtn.classList.remove("hidden");
            toTopBtn.classList.add("grid");
          } else {
            toTopBtn.classList.add("hidden");
            toTopBtn.classList.remove("grid");
          }
        },
        { passive: true }
      );

      toTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Scrollspy
    var sections = document.querySelectorAll("main section[id]");
    var navLinks = document.querySelectorAll("header nav a[href*='#']");
    if (sections.length > 0 && navLinks.length > 0) {
      window.addEventListener(
        "scroll",
        function () {
          var scrollY = window.scrollY;
          sections.forEach(function (section) {
            var sectionTop = section.offsetTop - 120;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
              navLinks.forEach(function (link) {
                var href = link.getAttribute("href");
                if (href && href.indexOf("#" + sectionId) !== -1) {
                  link.classList.add("text-brand-600", "dark:text-brand-400", "font-bold");
                } else {
                  link.classList.remove("text-brand-600", "dark:text-brand-400", "font-bold");
                }
              });
            }
          });
        },
        { passive: true }
      );
    }

    // Smooth Anchor Scroll
    var internalAnchors = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    internalAnchors.forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var targetId = anchor.getAttribute("href").slice(1);
        var targetElem = document.getElementById(targetId);
        if (targetElem) {
          e.preventDefault();
          targetElem.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  // ============================================================
  // 3. FEATURES & DEMO PLAYGROUND MODULE
  // ============================================================
  function initFeatures() {
    var filterContainer = document.querySelector("[data-feature-filters]");
    var featureCards = document.querySelectorAll("[data-feature-card]");
    var noteInput = document.getElementById("demo-note-input");
    var noteTagSelect = document.getElementById("demo-tag-select");
    var previewTitle = document.getElementById("demo-preview-title");
    var previewTag = document.getElementById("demo-preview-tag");
    var previewTime = document.getElementById("demo-preview-time");
    var addNoteBtn = document.getElementById("demo-add-btn");
    var noteList = document.getElementById("demo-note-list");

    if (filterContainer && featureCards.length > 0) {
      var filterButtons = filterContainer.querySelectorAll("[data-filter]");
      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var category = btn.getAttribute("data-filter");
          filterButtons.forEach(function (b) {
            b.classList.remove("tab-btn-active");
            b.classList.add("tab-btn-inactive");
            b.setAttribute("aria-selected", "false");
          });

          btn.classList.add("tab-btn-active");
          btn.classList.remove("tab-btn-inactive");
          btn.setAttribute("aria-selected", "true");

          featureCards.forEach(function (card) {
            var cardCategory = card.getAttribute("data-category");
            var shouldShow = category === "all" || cardCategory === category;
            if (shouldShow) {
              card.classList.remove("hidden");
            } else {
              card.classList.add("hidden");
            }
          });
        });
      });
    }

    if (noteInput && previewTitle) {
      noteInput.addEventListener("input", function () {
        var text = noteInput.value.trim();
        previewTitle.textContent = text || "Kế hoạch phát triển dự án Q3/2026";
        if (previewTime) {
          var now = new Date();
          previewTime.textContent =
            "Vừa cập nhật (" +
            now.getHours().toString().padStart(2, "0") +
            ":" +
            now.getMinutes().toString().padStart(2, "0") +
            ")";
        }
      });

      if (noteTagSelect && previewTag) {
        noteTagSelect.addEventListener("change", function () {
          previewTag.textContent = noteTagSelect.value || "#DuAn";
        });
      }

      if (addNoteBtn && noteList) {
        addNoteBtn.addEventListener("click", function () {
          var title = noteInput.value.trim() || "Ghi chú mới";
          var tag = noteTagSelect ? noteTagSelect.value : "#Chung";
          var now = new Date();
          var timeStr =
            now.getHours().toString().padStart(2, "0") +
            ":" +
            now.getMinutes().toString().padStart(2, "0");

          var item = document.createElement("li");
          item.className =
            "flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-line dark:border-slate-700/60 text-xs sm:text-sm";
          item.innerHTML =
            '<div class="flex items-center gap-2 overflow-hidden">' +
            '<span class="h-2 w-2 rounded-full bg-brand-500 shrink-0"></span>' +
            '<span class="font-medium text-ink dark:text-white truncate">' +
            title +
            "</span>" +
            '<span class="badge bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 text-[10px]">' +
            tag +
            "</span>" +
            "</div>" +
            '<span class="text-muted dark:text-slate-400 text-[11px] shrink-0 ml-2">' +
            timeStr +
            "</span>";

          noteList.prepend(item);
          if (noteList.children.length > 4) {
            noteList.removeChild(noteList.lastElementChild);
          }

          noteInput.value = "";
          previewTitle.textContent = "Kế hoạch phát triển dự án Q3/2026";
        });
      }
    }
  }

  // ============================================================
  // 4. WORKFLOW MODULE
  // ============================================================
  function initWorkflow() {
    var stepButtons = document.querySelectorAll("[data-step-target]");
    var stepPanels = document.querySelectorAll("[data-step-panel]");

    if (stepButtons.length === 0 || stepPanels.length === 0) return;

    function switchStep(stepIndex) {
      stepButtons.forEach(function (btn) {
        var idx = btn.getAttribute("data-step-target");
        var isActive = idx === String(stepIndex);
        btn.setAttribute("aria-selected", String(isActive));
        if (isActive) {
          btn.classList.add("step-btn-active");
          btn.classList.remove("step-btn-inactive");
        } else {
          btn.classList.remove("step-btn-active");
          btn.classList.add("step-btn-inactive");
        }
      });

      stepPanels.forEach(function (panel) {
        var idx = panel.getAttribute("data-step-panel");
        if (idx === String(stepIndex)) {
          panel.classList.remove("hidden");
        } else {
          panel.classList.add("hidden");
        }
      });
    }

    stepButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-step-target");
        switchStep(target);
      });
    });

    var todoCheckboxes = document.querySelectorAll("[data-todo-checkbox]");
    var progressText = document.getElementById("workflow-progress-text");
    var progressBar = document.getElementById("workflow-progress-bar");

    if (todoCheckboxes.length > 0 && progressText && progressBar) {
      function updateProgress() {
        var total = todoCheckboxes.length;
        var checked = 0;
        todoCheckboxes.forEach(function (cb) {
          if (cb.checked) checked++;
        });
        var percent = Math.round((checked / total) * 100);
        progressText.textContent = percent + "%";
        progressBar.style.width = percent + "%";
      }

      todoCheckboxes.forEach(function (cb) {
        cb.addEventListener("change", updateProgress);
      });
      updateProgress();
    }
  }

  // ============================================================
  // 5. PRICING MODULE
  // ============================================================
  function formatCurrencyVND(amount) {
    if (amount === 0 || amount === "0") return "0 ₫";
    var num = Number(amount);
    return num.toLocaleString("vi-VN") + " ₫";
  }

  function initPricing() {
    var pricingToggle =
      document.getElementById("pricing-toggle") ||
      document.querySelector("[data-pricing-toggle]");
    var knob = pricingToggle
      ? pricingToggle.querySelector("[data-pricing-knob]")
      : null;
    var pricingCards = document.querySelectorAll("[data-pricing-card]");

    if (!pricingToggle || pricingCards.length === 0) return;

    var isYearly = pricingToggle.getAttribute("aria-checked") === "true";

    function updatePricingUI() {
      pricingToggle.setAttribute("aria-checked", String(isYearly));
      if (knob) {
        if (isYearly) {
          knob.classList.add("translate-x-5");
          knob.classList.remove("translate-x-0");
        } else {
          knob.classList.remove("translate-x-5");
          knob.classList.add("translate-x-0");
        }
      }

      pricingCards.forEach(function (card) {
        var priceElem = card.querySelector("[data-price]");
        var discountBadge = card.querySelector("[data-discount-note]");
        var monthlyPrice = card.getAttribute("data-monthly") || "0";
        var yearlyPrice = card.getAttribute("data-yearly") || "0";

        if (priceElem) {
          if (monthlyPrice === "0") {
            priceElem.innerHTML =
              '0 ₫ <span class="text-sm font-normal text-muted dark:text-slate-400" data-period>/' +
              (isYearly ? "năm" : "tháng") +
              "</span>";
          } else {
            var targetAmount = isYearly ? yearlyPrice : monthlyPrice;
            var formattedPrice = formatCurrencyVND(targetAmount);
            var periodText = isYearly ? "/tháng (đóng theo năm)" : "/tháng";
            priceElem.innerHTML =
              formattedPrice +
              ' <span class="text-sm font-normal text-muted dark:text-slate-400" data-period>' +
              periodText +
              "</span>";
          }
        }

        if (discountBadge) {
          discountBadge.classList.toggle("hidden", !isYearly);
        }
      });
    }

    updatePricingUI();

    pricingToggle.addEventListener("click", function () {
      isYearly = !isYearly;
      updatePricingUI();
    });

    pricingToggle.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        isYearly = !isYearly;
        updatePricingUI();
      }
    });
  }

  // ============================================================
  // 6. SLIDER MODULE
  // ============================================================
  function initSlider() {
    var slider = document.querySelector("[data-slider]");
    if (!slider) return;

    var track = slider.querySelector("[data-slider-track]");
    var slides = Array.from(slider.querySelectorAll("[data-slide]"));
    var prevBtn = slider.querySelector("[data-slider-prev]") || document.getElementById("prev");
    var nextBtn = slider.querySelector("[data-slider-next]") || document.getElementById("next");
    var dotsContainer = slider.querySelector("[data-slider-dots]");

    if (!track || slides.length === 0) return;

    var currentIndex = 0;
    var autoPlayTimer = null;
    var touchStartX = 0;
    var touchEndX = 0;
    var dots = [];

    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      slides.forEach(function (_, idx) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className =
          "h-2.5 rounded-full transition-all duration-200 cursor-pointer " +
          (idx === 0
            ? "w-8 bg-brand-600 dark:bg-brand-500"
            : "w-2.5 bg-slate-300 dark:bg-slate-700");
        dot.setAttribute("aria-label", "Chuyển tới đánh giá " + (idx + 1));
        dot.addEventListener("click", function () {
          currentIndex = idx;
          updateSlider();
          restartAutoPlay();
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateSlider() {
      track.style.transform = "translateX(-" + currentIndex * 100 + "%)";

      slides.forEach(function (slide, idx) {
        if (idx === currentIndex) {
          slide.removeAttribute("inert");
          slide.setAttribute("aria-hidden", "false");
        } else {
          slide.setAttribute("inert", "");
          slide.setAttribute("aria-hidden", "true");
        }
      });

      dots.forEach(function (dot, idx) {
        if (idx === currentIndex) {
          dot.className =
            "h-2.5 w-8 rounded-full bg-brand-600 dark:bg-brand-500 transition-all duration-200 cursor-pointer";
          dot.setAttribute("aria-current", "true");
        } else {
          dot.className =
            "h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600 transition-all duration-200 cursor-pointer";
          dot.removeAttribute("aria-current");
        }
      });
    }

    function goToPrevSlide() {
      currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
      updateSlider();
    }

    function goToNextSlide() {
      currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
      updateSlider();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToPrevSlide();
        restartAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToNextSlide();
        restartAutoPlay();
      });
    }

    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        goToPrevSlide();
        restartAutoPlay();
      } else if (e.key === "ArrowRight") {
        goToNextSlide();
        restartAutoPlay();
      }
    });

    slider.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    slider.addEventListener(
      "touchend",
      function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (diff > 40) {
          goToNextSlide();
          restartAutoPlay();
        } else if (diff < -40) {
          goToPrevSlide();
          restartAutoPlay();
        }
      },
      { passive: true }
    );

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayTimer = setInterval(goToNextSlide, 6000);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function restartAutoPlay() {
      startAutoPlay();
    }

    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);
    slider.addEventListener("focusin", stopAutoPlay);
    slider.addEventListener("focusout", startAutoPlay);

    updateSlider();
    startAutoPlay();
  }

  // ============================================================
  // 7. CONTACT FORM MODULE
  // ============================================================
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (form) {
      var hoTenInput = document.getElementById("ho-ten");
      var emailInput = document.getElementById("email");
      var dienThoaiInput = document.getElementById("dien-thoai");
      var chuDeSelect = document.getElementById("chu-de");
      var noiDungTextarea = document.getElementById("noi-dung");
      var dongYCheckbox = document.getElementById("dong-y");
      var successAlert = document.getElementById("form-success-alert");
      var charCountElem = document.getElementById("noi-dung-count");

      var urlParams = new URLSearchParams(window.location.search);
      var selectedPlan = urlParams.get("plan");
      if (selectedPlan && chuDeSelect) {
        chuDeSelect.value = "tu-van-goi";
        if (noiDungTextarea && !noiDungTextarea.value) {
          var planName =
            selectedPlan === "pro"
              ? "Chuyên nghiệp (Pro)"
              : selectedPlan === "team"
              ? "Đội nhóm (Team)"
              : "Cá nhân";
          noiDungTextarea.value = "Tôi muốn tìm hiểu và đăng ký tư vấn gói " + planName + ".";
        }
      }

      function showError(inputElement, errorElementId, message) {
        var errorElem = document.getElementById(errorElementId);
        if (errorElem) errorElem.textContent = message;
        if (inputElement) {
          inputElement.setAttribute("aria-invalid", "true");
          inputElement.classList.add("border-red-500", "dark:border-red-500");
        }
      }

      function clearError(inputElement, errorElementId) {
        var errorElem = document.getElementById(errorElementId);
        if (errorElem) errorElem.textContent = "";
        if (inputElement) {
          inputElement.removeAttribute("aria-invalid");
          inputElement.classList.remove("border-red-500", "dark:border-red-500");
        }
      }

      function validateHoTen() {
        if (!hoTenInput) return true;
        var val = hoTenInput.value.trim();
        if (!val) {
          showError(hoTenInput, "ho-ten-error", "Vui lòng nhập họ và tên của bạn.");
          return false;
        }
        if (val.length < 2) {
          showError(hoTenInput, "ho-ten-error", "Họ và tên phải có ít nhất 2 ký tự.");
          return false;
        }
        clearError(hoTenInput, "ho-ten-error");
        return true;
      }

      function validateEmail() {
        if (!emailInput) return true;
        var val = emailInput.value.trim();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!val) {
          showError(emailInput, "email-error", "Vui lòng nhập địa chỉ email.");
          return false;
        }
        if (!emailRegex.test(val)) {
          showError(
            emailInput,
            "email-error",
            "Định dạng email không hợp lệ (Ví dụ: ten@domain.com)."
          );
          return false;
        }
        clearError(emailInput, "email-error");
        return true;
      }

      function validateDienThoai() {
        if (!dienThoaiInput) return true;
        var rawVal = dienThoaiInput.value.trim();
        var sanitized = rawVal.replace(/[\s.-]/g, "");
        var phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$|^0[0-9]{9}$/;

        if (!rawVal) {
          showError(dienThoaiInput, "dien-thoai-error", "Vui lòng nhập số điện thoại.");
          return false;
        }
        if (!phoneRegex.test(sanitized)) {
          showError(
            dienThoaiInput,
            "dien-thoai-error",
            "Số điện thoại không hợp lệ (Gồm 10 số, bắt đầu bằng số 0 hoặc +84)."
          );
          return false;
        }
        clearError(dienThoaiInput, "dien-thoai-error");
        return true;
      }

      function validateChuDe() {
        if (!chuDeSelect) return true;
        if (!chuDeSelect.value) {
          showError(chuDeSelect, "chu-de-error", "Vui lòng chọn chủ đề bạn cần hỗ trợ.");
          return false;
        }
        clearError(chuDeSelect, "chu-de-error");
        return true;
      }

      function validateNoiDung() {
        if (!noiDungTextarea) return true;
        var val = noiDungTextarea.value.trim();
        if (!val) {
          showError(noiDungTextarea, "noi-dung-error", "Vui lòng nhập nội dung tin nhắn.");
          return false;
        }
        if (val.length < 10) {
          showError(
            noiDungTextarea,
            "noi-dung-error",
            "Nội dung tin nhắn cần chi tiết hơn (tối thiểu 10 ký tự)."
          );
          return false;
        }
        clearError(noiDungTextarea, "noi-dung-error");
        return true;
      }

      function validateDongY() {
        if (!dongYCheckbox) return true;
        if (!dongYCheckbox.checked) {
          showError(
            dongYCheckbox,
            "dong-y-error",
            "Bạn cần đồng ý với chính sách bảo mật trước khi gửi."
          );
          return false;
        }
        clearError(dongYCheckbox, "dong-y-error");
        return true;
      }

      if (noiDungTextarea && charCountElem) {
        noiDungTextarea.addEventListener("input", function () {
          charCountElem.textContent = noiDungTextarea.value.length + " ký tự";
        });
      }

      hoTenInput && hoTenInput.addEventListener("blur", validateHoTen);
      hoTenInput &&
        hoTenInput.addEventListener("input", function () {
          if (hoTenInput.value.trim().length >= 2) clearError(hoTenInput, "ho-ten-error");
        });

      emailInput && emailInput.addEventListener("blur", validateEmail);
      emailInput &&
        emailInput.addEventListener("input", function () {
          if (emailInput.value.trim()) clearError(emailInput, "email-error");
        });

      dienThoaiInput && dienThoaiInput.addEventListener("blur", validateDienThoai);
      dienThoaiInput &&
        dienThoaiInput.addEventListener("input", function () {
          if (dienThoaiInput.value.trim()) clearError(dienThoaiInput, "dien-thoai-error");
        });

      chuDeSelect && chuDeSelect.addEventListener("change", validateChuDe);

      noiDungTextarea && noiDungTextarea.addEventListener("blur", validateNoiDung);
      noiDungTextarea &&
        noiDungTextarea.addEventListener("input", function () {
          if (noiDungTextarea.value.trim().length >= 10) clearError(noiDungTextarea, "noi-dung-error");
        });

      dongYCheckbox && dongYCheckbox.addEventListener("change", validateDongY);

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        var isHoTenValid = validateHoTen();
        var isEmailValid = validateEmail();
        var isDienThoaiValid = validateDienThoai();
        var isChuDeValid = validateChuDe();
        var isNoiDungValid = validateNoiDung();
        var isDongYValid = validateDongY();

        var isAllValid =
          isHoTenValid &&
          isEmailValid &&
          isDienThoaiValid &&
          isChuDeValid &&
          isNoiDungValid &&
          isDongYValid;

        if (!isAllValid) {
          var firstInvalid = form.querySelector("[aria-invalid='true']");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        if (successAlert) {
          successAlert.classList.remove("hidden");
          successAlert.focus();
        }

        form.reset();
        if (charCountElem) charCountElem.textContent = "0 ký tự";

        setTimeout(function () {
          if (successAlert) successAlert.classList.add("hidden");
        }, 7000);
      });
    }

    var quickForm = document.getElementById("quick-contact-form");
    if (quickForm) {
      var quickEmail = document.getElementById("quick-email");
      var quickSuccess = document.getElementById("quick-form-success");

      quickForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = quickEmail ? quickEmail.value.trim() : "";
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || !emailRegex.test(email)) {
          if (quickEmail) {
            quickEmail.classList.add("border-red-500");
            quickEmail.focus();
          }
          return;
        }

        if (quickEmail) quickEmail.classList.remove("border-red-500");
        if (quickSuccess) quickSuccess.classList.remove("hidden");
        quickForm.reset();

        setTimeout(function () {
          if (quickSuccess) quickSuccess.classList.add("hidden");
        }, 6000);
      });
    }
  }

  // ============================================================
  // 8. FAQ ACCORDION MODULE
  // ============================================================
  function initFaq() {
    var faqContainers = document.querySelectorAll("[data-faq]");
    if (faqContainers.length === 0) return;

    faqContainers.forEach(function (container) {
      var triggers = container.querySelectorAll("[data-faq-trigger]");
      triggers.forEach(function (trigger) {
        var itemWrapper = trigger.closest(".faq-item") || trigger.parentElement;
        var content = itemWrapper ? itemWrapper.querySelector("[data-faq-content]") : null;
        var icon =
          trigger.querySelector("[data-faq-icon]") || trigger.querySelector("span:last-child");

        if (!content) return;

        trigger.addEventListener("click", function () {
          var isExpanded = trigger.getAttribute("aria-expanded") === "true";
          var nextState = !isExpanded;
          trigger.setAttribute("aria-expanded", String(nextState));

          if (nextState) {
            content.classList.remove("hidden");
            if (icon) icon.textContent = "−";
          } else {
            content.classList.add("hidden");
            if (icon) icon.textContent = "+";
          }
        });
      });
    });
  }

  // ============================================================
  // 9. REVEAL MODULE
  // ============================================================
  function initReveal() {
    var revealElements = document.querySelectorAll("[data-reveal]");
    if (revealElements.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach(function (el) {
        el.classList.remove("opacity-0", "translate-y-6");
        el.classList.add("opacity-100", "translate-y-0");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-6");
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px", threshold: 0.1 }
    );

    revealElements.forEach(function (el) {
      el.classList.add(
        "transition-all",
        "duration-700",
        "ease-out",
        "opacity-0",
        "translate-y-6"
      );
      observer.observe(el);
    });
  }

  // ============================================================
  // Khởi chạy toàn bộ
  // ============================================================
  function initAll() {
    try {
      initTheme();
      initNav();
      initFeatures();
      initWorkflow();
      initPricing();
      initSlider();
      initContactForm();
      initFaq();
      initReveal();
    } catch (e) {
      console.error("[MindFlow App Error]", e);
    }
  }

  window.MindFlow = {
    initApp: initAll,
    initTheme: initTheme,
    initNav: initNav,
    initFeatures: initFeatures,
    initWorkflow: initWorkflow,
    initPricing: initPricing,
    initSlider: initSlider,
    initContactForm: initContactForm,
    initFaq: initFaq,
    initReveal: initReveal
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
