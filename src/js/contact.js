// ============================================================
// CONTACT FORM MODULE (Quản lý và kiểm tra biểu mẫu liên hệ chuẩn a11y)
// ============================================================

// Hàm khởi tạo biểu mẫu liên hệ
export function initContactForm() {
  // Lấy thẻ form liên hệ từ DOM
  const form = document.getElementById("contact-form");

  // Nếu không có form thì thoát
  if (!form) return;

  // Lấy các trường nhập liệu trong form
  const hoTenInput = document.getElementById("ho-ten");
  const emailInput = document.getElementById("email");
  const dienThoaiInput = document.getElementById("dien-thoai");
  const chuDeSelect = document.getElementById("chu-de");
  const noiDungTextarea = document.getElementById("noi-dung");
  const dongYCheckbox = document.getElementById("dong-y");
  const successAlert = document.getElementById("form-success-alert");

  // Hàm hiển thị lỗi cho một ô nhập liệu
  function showError(inputElement, errorElementId, message) {
    const errorElem = document.getElementById(errorElementId);
    if (errorElem) {
      errorElem.textContent = message;
    }
    if (inputElement) {
      inputElement.setAttribute("aria-invalid", "true");
      inputElement.classList.add("border-red-500", "dark:border-red-500");
    }
  }

  // Hàm xóa thông báo lỗi khi dữ liệu hợp lệ
  function clearError(inputElement, errorElementId) {
    const errorElem = document.getElementById(errorElementId);
    if (errorElem) {
      errorElem.textContent = "";
    }
    if (inputElement) {
      inputElement.removeAttribute("aria-invalid");
      inputElement.classList.remove("border-red-500", "dark:border-red-500");
    }
  }

  // Hàm kiểm tra hợp lệ của Họ và tên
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

  // Hàm kiểm tra hợp lệ của Email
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

  // Hàm kiểm tra hợp lệ của Số điện thoại (chuẩn 10 số bắt đầu bằng 0)
  function validateDienThoai() {
    if (!dienThoaiInput) return true;
    const val = dienThoaiInput.value.trim();
    const phoneRegex = /^0[0-9]{9}$/;
    if (!val) {
      showError(dienThoaiInput, "dien-thoai-error", "Vui lòng nhập số điện thoại.");
      return false;
    }
    if (!phoneRegex.test(val)) {
      showError(dienThoaiInput, "dien-thoai-error", "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.");
      return false;
    }
    clearError(dienThoaiInput, "dien-thoai-error");
    return true;
  }

  // Hàm kiểm tra lựa chọn chủ đề
  function validateChuDe() {
    if (!chuDeSelect) return true;
    if (!chuDeSelect.value) {
      showError(chuDeSelect, "chu-de-error", "Vui lòng chọn chủ đề bạn cần hỗ trợ.");
      return false;
    }
    clearError(chuDeSelect, "chu-de-error");
    return true;
  }

  // Hàm kiểm tra nội dung tin nhắn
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

  // Hàm kiểm tra checkbox đồng ý điều khoản
  function validateDongY() {
    if (!dongYCheckbox) return true;
    if (!dongYCheckbox.checked) {
      showError(dongYCheckbox, "dong-y-error", "Bạn cần đồng ý với chính sách bảo mật trước khi gửi.");
      return false;
    }
    clearError(dongYCheckbox, "dong-y-error");
    return true;
  }

  // Gắn sự kiện kiểm tra dữ liệu khi người dùng rời khỏi ô nhập (blur)
  hoTenInput?.addEventListener("blur", validateHoTen);
  hoTenInput?.addEventListener("input", () => { if (hoTenInput.value.trim()) clearError(hoTenInput, "ho-ten-error"); });

  emailInput?.addEventListener("blur", validateEmail);
  emailInput?.addEventListener("input", () => { if (emailInput.value.trim()) clearError(emailInput, "email-error"); });

  dienThoaiInput?.addEventListener("blur", validateDienThoai);
  dienThoaiInput?.addEventListener("input", () => { if (dienThoaiInput.value.trim()) clearError(dienThoaiInput, "dien-thoai-error"); });

  chuDeSelect?.addEventListener("change", validateChuDe);

  noiDungTextarea?.addEventListener("blur", validateNoiDung);
  noiDungTextarea?.addEventListener("input", () => { if (noiDungTextarea.value.trim().length >= 10) clearError(noiDungTextarea, "noi-dung-error"); });

  dongYCheckbox?.addEventListener("change", validateDongY);

  // Xử lý sự kiện submit form
  form.addEventListener("submit", (e) => {
    // Ngăn chặn hành vi gửi form mặc định của trình duyệt để xử lý bằng JS
    e.preventDefault();

    // Kiểm tra toàn bộ các trường
    const isHoTenValid = validateHoTen();
    const isEmailValid = validateEmail();
    const isDienThoaiValid = validateDienThoai();
    const isChuDeValid = validateChuDe();
    const isNoiDungValid = validateNoiDung();
    const isDongYValid = validateDongY();

    const isAllValid = isHoTenValid && isEmailValid && isDienThoaiValid && isChuDeValid && isNoiDungValid && isDongYValid;

    // Nếu có trường lỗi, focus vào trường lỗi đầu tiên để hỗ trợ bàn phím
    if (!isAllValid) {
      const firstInvalidField = form.querySelector("[aria-invalid='true']");
      firstInvalidField?.focus();
      return;
    }

    // Khi tất cả đều hợp lệ: hiển thị thông báo thành công
    if (successAlert) {
      successAlert.classList.remove("hidden");
      successAlert.focus();
    }

    // Reset form về trạng thái ban đầu
    form.reset();

    // Tự động ẩn thông báo sau 6 giây
    setTimeout(() => {
      if (successAlert) successAlert.classList.add("hidden");
    }, 6000);
  });
}
