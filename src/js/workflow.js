// ============================================================
// WORKFLOW MODULE (Quản lý Walkthrough Tương tác 3 Bước Cách Hoạt Động)
// ============================================================

export function initWorkflow() {
  const stepButtons = document.querySelectorAll("[data-step-target]");
  const stepPanels = document.querySelectorAll("[data-step-panel]");

  if (stepButtons.length === 0 || stepPanels.length === 0) return;

  // Hàm chuyển đổi bước hiện tại
  const switchStep = (stepIndex) => {
    // 1. Cập nhật nút bấm
    stepButtons.forEach((btn) => {
      const idx = btn.getAttribute("data-step-target");
      const isActive = idx === String(stepIndex);

      btn.setAttribute("aria-selected", String(isActive));
      if (isActive) {
        btn.classList.add("step-btn-active");
        btn.classList.remove("step-btn-inactive");
      } else {
        btn.classList.remove("step-btn-active");
        btn.classList.add("step-btn-inactive");
      }
    });

    // 2. Cập nhật khung hiển thị mô phỏng tương ứng
    stepPanels.forEach((panel) => {
      const idx = panel.getAttribute("data-step-panel");
      if (idx === String(stepIndex)) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    });
  };

  // Lắng nghe sự kiện click trên từng nút bước
  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetStep = btn.getAttribute("data-step-target");
      switchStep(targetStep);
    });
  });

  // Tương tác riêng cho Bước 3: Checklist công việc tương tác cập nhật % tiến độ
  const todoCheckboxes = document.querySelectorAll("[data-todo-checkbox]");
  const progressText = document.getElementById("workflow-progress-text");
  const progressBar = document.getElementById("workflow-progress-bar");

  if (todoCheckboxes.length > 0 && progressText && progressBar) {
    const updateProgress = () => {
      const total = todoCheckboxes.length;
      let checked = 0;
      todoCheckboxes.forEach((cb) => {
        if (cb.checked) checked++;
      });

      const percent = Math.round((checked / total) * 100);
      progressText.textContent = `${percent}%`;
      progressBar.style.width = `${percent}%`;
    };

    todoCheckboxes.forEach((cb) => {
      cb.addEventListener("change", updateProgress);
    });

    updateProgress();
  }
}
