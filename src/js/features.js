// ============================================================
// FEATURES MODULE (Quản lý Bộ lọc & Demo tương tác Tính năng)
// ============================================================

export function initFeatures() {
  const filterContainer = document.querySelector("[data-feature-filters]");
  const featureCards = document.querySelectorAll("[data-feature-card]");
  const noteInput = document.getElementById("demo-note-input");
  const noteTagSelect = document.getElementById("demo-tag-select");
  const previewTitle = document.getElementById("demo-preview-title");
  const previewTag = document.getElementById("demo-preview-tag");
  const previewTime = document.getElementById("demo-preview-time");
  const addNoteBtn = document.getElementById("demo-add-btn");
  const noteList = document.getElementById("demo-note-list");

  // 1. Xử lý Bộ lọc phân loại tính năng (Tabs filter)
  if (filterContainer && featureCards.length > 0) {
    const filterButtons = filterContainer.querySelectorAll("[data-filter]");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");

        // Cập nhật trạng thái active của các tab buttons
        filterButtons.forEach((b) => {
          b.classList.remove("tab-btn-active");
          b.classList.add("tab-btn-inactive");
          b.setAttribute("aria-selected", "false");
        });

        btn.classList.add("tab-btn-active");
        btn.classList.remove("tab-btn-inactive");
        btn.setAttribute("aria-selected", "true");

        // Ẩn/Hiện thẻ tính năng theo danh mục
        featureCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow = category === "all" || cardCategory === category;

          if (shouldShow) {
            card.classList.remove("hidden");
            card.classList.add("opacity-100", "scale-100");
          } else {
            card.classList.add("hidden");
            card.classList.remove("opacity-100", "scale-100");
          }
        });
      });
    });
  }

  // 2. Xử lý Demo tương tác Thử nghiệm ghi chú nhanh (Interactive Playground)
  if (noteInput && previewTitle) {
    const updatePreview = () => {
      const text = noteInput.value.trim();
      previewTitle.textContent = text || "Kế hoạch phát triển dự án Q3/2026";

      if (previewTime) {
        const now = new Date();
        previewTime.textContent = `Vừa cập nhật (${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")})`;
      }
    };

    noteInput.addEventListener("input", updatePreview);

    if (noteTagSelect && previewTag) {
      noteTagSelect.addEventListener("change", () => {
        previewTag.textContent = noteTagSelect.value || "#DuAn";
      });
    }

    if (addNoteBtn && noteList) {
      addNoteBtn.addEventListener("click", () => {
        const title = noteInput.value.trim() || "Ghi chú mới";
        const tag = noteTagSelect ? noteTagSelect.value : "#Chung";
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

        const item = document.createElement("li");
        item.className = "flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-line dark:border-slate-700/60 text-xs sm:text-sm animate-fade-in";
        item.innerHTML = `
          <div class="flex items-center gap-2 overflow-hidden">
            <span class="h-2 w-2 rounded-full bg-brand-500 shrink-0"></span>
            <span class="font-medium text-ink dark:text-white truncate">${title}</span>
            <span class="badge bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 text-[10px]">${tag}</span>
          </div>
          <span class="text-muted dark:text-slate-400 text-[11px] shrink-0 ml-2">${timeStr}</span>
        `;

        // Chèn lên đầu danh sách
        noteList.prepend(item);

        // Giới hạn hiển thị 4 ghi chú gần nhất
        if (noteList.children.length > 4) {
          noteList.removeChild(noteList.lastElementChild);
        }

        // Reset ô nhập
        noteInput.value = "";
        previewTitle.textContent = "Kế hoạch phát triển dự án Q3/2026";
      });
    }
  }
}
