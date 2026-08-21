// ============================================================
// CONTACT FORM MODULE (Quản lý và kiểm tra biểu mẫu liên hệ chuẩn a11y)
// ============================================================

export function initContactForm() {
  // 1. XỬ LÝ FORM LIÊN HỆ ĐẦY ĐỦ TRÊN TRANG CONTACT (contact.html)
  const form = document.getElementById("contact-form");

  if (form) {
    const hoTenInput = document.getElementById("ho-ten");
    const emailInput = document.getElementById("email");
    const dienThoaiInput = document.getElementById("dien-thoai");
    const chuDeSelect = document.getElementById("chu-de");
    const noiDungTextarea = document.getElementById("noi-dung");
    const dongYCheckbox = document.getElementById("dong-y");
    const successAlert = document.getElementById("form-success-alert");
    const charCountElem = document.getElementById("noi-dung-count");

    // Tự động nhận diện gói dịch vụ từ URL query (Ví dụ: contact.html?plan=pro)
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPlan = urlParams.get("plan");
    if (selectedPlan && chuDeSelect) {
      chuDeSelect.value = "tu-van-goi";
      if (noiDungTextarea && !noiDungTextarea.value) {
        const planName = selectedPlan === "pro" ? "Chuyên nghiệp (Pro)" : selectedPlan === "team" ? "Đội nhóm (Team)" : "Cá nhân";
        noiDungTextarea.value = `Tôi muốn tìm hiểu và đăng ký tư vấn gói ${planName}.`;
      }
    }

    // Hiển thị lỗi
    function showError(inputElement, errorElementId, message) {
      const errorElem = document.getElementById(errorElementId);
      if (errorElem) errorElem.textContent = message;
      if (inputElement) {
        inputElement.setAttribute("aria-invalid", "true");
        inputElement.classList.add("border-red-500", "dark:border-red-500");
      }
    }

    // Xóa lỗi
    function clearError(inputElement, errorElementId) {
      const errorElem = document.getElementById(errorElementId);
      if (errorElem) errorElem.textContent = "";
      if (inputElement) {
        inputElement.removeAttribute("aria-invalid");
        inputElement.classList.remove("border-red-500", "dark:border-red-500");
      }
    }

    // Validate Họ tên
    function validateHoTen() {
      if (!hoTenInput) return true;
      const val = hoTenInput.value.trim();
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

    // Validate Email
    function validateEmail() {
      if (!emailInput) return true;
      const val = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val) {
        showError(emailInput, "email-error", "Vui lòng nhập địa chỉ email.");
        return false;
      }
      if (!emailRegex.test(val)) {
        showError(emailInput, "email-error", "Định dạng email không hợp lệ (Ví dụ: ten@domain.com).");
        return false;
      }
      clearError(emailInput, "email-error");
      return true;
    }

    // Validate Số điện thoại (Chấp nhận cả định dạng có khoảng cách hoặc dấu gạch nối)
    function validateDienThoai() {
      if (!dienThoaiInput) return true;
      const rawVal = dienThoaiInput.value.trim();
      const sanitized = rawVal.replace(/[\s.-]/g, "");
      const phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$|^0[0-9]{9}$/;

      if (!rawVal) {
        showError(dienThoaiInput, "dien-thoai-error", "Vui lòng nhập số điện thoại.");
        return false;
      }
      if (!phoneRegex.test(sanitized)) {
        showError(dienThoaiInput, "dien-thoai-error", "Số điện thoại không hợp lệ (Gồm 10 số, bắt đầu bằng số 0 hoặc +84).");
        return false;
      }
      clearError(dienThoaiInput, "dien-thoai-error");
      return true;
    }

    // Validate Chủ đề
    function validateChuDe() {
      if (!chuDeSelect) return true;
      if (!chuDeSelect.value) {
        showError(chuDeSelect, "chu-de-error", "Vui lòng chọn chủ đề bạn cần hỗ trợ.");
        return false;
      }
      clearError(chuDeSelect, "chu-de-error");
      return true;
    }

    // Validate Nội dung
    function validateNoiDung() {
      if (!noiDungTextarea) return true;
      const val = noiDungTextarea.value.trim();
      if (!val) {
        showError(noiDungTextarea, "noi-dung-error", "Vui lòng nhập nội dung tin nhắn.");
        return false;
      }
      if (val.length < 10) {
        showError(noiDungTextarea, "noi-dung-error", "Nội dung tin nhắn cần chi tiết hơn (tối thiểu 10 ký tự).");
        return false;
      }
      clearError(noiDungTextarea, "noi-dung-error");
      return true;
    }

    // Validate Điều khoản
    function validateDongY() {
      if (!dongYCheckbox) return true;
      if (!dongYCheckbox.checked) {
        showError(dongYCheckbox, "dong-y-error", "Bạn cần đồng ý với chính sách bảo mật trước khi gửi.");
        return false;
      }
      clearError(dongYCheckbox, "dong-y-error");
      return true;
    }

    // Cập nhật bộ đếm ký tự
    if (noiDungTextarea && charCountElem) {
      noiDungTextarea.addEventListener("input", () => {
        const len = noiDungTextarea.value.length;
        charCountElem.textContent = `${len} ký tự`;
      });
    }

    // Gắn sự kiện kiểm tra dữ liệu theo thời gian thực (realtime)
    hoTenInput?.addEventListener("blur", validateHoTen);
    hoTenInput?.addEventListener("input", () => { if (hoTenInput.value.trim().length >= 2) clearError(hoTenInput, "ho-ten-error"); });

    emailInput?.addEventListener("blur", validateEmail);
    emailInput?.addEventListener("input", () => { if (emailInput.value.trim()) clearError(emailInput, "email-error"); });

    dienThoaiInput?.addEventListener("blur", validateDienThoai);
    dienThoaiInput?.addEventListener("input", () => { if (dienThoaiInput.value.trim()) clearError(dienThoaiInput, "dien-thoai-error"); });

    chuDeSelect?.addEventListener("change", validateChuDe);

    noiDungTextarea?.addEventListener("blur", validateNoiDung);
    noiDungTextarea?.addEventListener("input", () => { if (noiDungTextarea.value.trim().length >= 10) clearError(noiDungTextarea, "noi-dung-error"); });

    dongYCheckbox?.addEventListener("change", validateDongY);

    // Submit form
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const isHoTenValid = validateHoTen();
      const isEmailValid = validateEmail();
      const isDienThoaiValid = validateDienThoai();
      const isChuDeValid = validateChuDe();
      const isNoiDungValid = validateNoiDung();
      const isDongYValid = validateDongY();

      const isAllValid = isHoTenValid && isEmailValid && isDienThoaiValid && isChuDeValid && isNoiDungValid && isDongYValid;

      if (!isAllValid) {
        const firstInvalid = form.querySelector("[aria-invalid='true']");
        firstInvalid?.focus();
        return;
      }

      // Thành công
      if (successAlert) {
        successAlert.classList.remove("hidden");
        successAlert.focus();
      }

      form.reset();
      if (charCountElem) charCountElem.textContent = "0 ký tự";

      setTimeout(() => {
        if (successAlert) successAlert.classList.add("hidden");
      }, 7000);
    });
  }

  // 2. XỬ LÝ FORM ĐĂNG KÝ NHẬN TƯ VẤN NHANH TRÊN HOME (index.html)
  const quickForm = document.getElementById("quick-contact-form");
  if (quickForm) {
    const quickEmail = document.getElementById("quick-email");
    const quickSuccess = document.getElementById("quick-form-success");

    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = quickEmail?.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

      setTimeout(() => {
        if (quickSuccess) quickSuccess.classList.add("hidden");
      }, 6000);
    });
  }
}
