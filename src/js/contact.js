import { initTheme } from "./theme.js";

initTheme();

const form = document.getElementById("contact-form");
const toast = document.getElementById("toast");

function messageFor(field) {
  const v = field.validity;
  if (v.valueMissing) return "Vui lòng điền mục này.";
  if (v.typeMismatch && field.type === "email") return "Email chưa đúng dạng, ví dụ: chuvua@gmail.com";
  if (v.patternMismatch && field.name === "phone") return "Nhập 10 chữ số, bắt đầu bằng 0. Ví dụ: 0912345678";
  if (v.tooShort) return `Vui lòng nhập tối thiểu ${field.minLength} ký tự (hiện có ${field.value.length} ký tự).`;
  return "Dữ liệu chưa hợp lệ.";
}

function showFieldError(field, message) {
  field.setAttribute("aria-invalid", "true");
  field.classList.add("!border-red-500", "focus:!ring-red-500/20");
  const errorBox = field.parentElement.querySelector(".error-msg");
  if (errorBox) {
    errorBox.textContent = message;
    errorBox.classList.remove("hidden");
  }
}

function clearFieldError(field) {
  field.removeAttribute("aria-invalid");
  field.classList.remove("!border-red-500", "focus:!ring-red-500/20");
  const errorBox = field.parentElement.querySelector(".error-msg");
  if (errorBox) {
    errorBox.textContent = "";
    errorBox.classList.add("hidden");
  }
}

function showToast() {
  toast.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
  setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
  }, 3500);
}

form.querySelectorAll(".field-input").forEach((input) => {
  input.addEventListener("input", () => {
    if (input.checkValidity()) {
      clearFieldError(input);
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let firstInvalid = null;
  const fields = form.querySelectorAll(".field-input");

  fields.forEach((field) => {
    if (!field.checkValidity()) {
      const msg = messageFor(field);
      showFieldError(field, msg);
      if (!firstInvalid) firstInvalid = field;
    } else {
      clearFieldError(field);
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
  } else {
    showToast();
    form.reset();
  }
});