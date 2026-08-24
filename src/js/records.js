import { initTheme } from "./theme.js";

initTheme();

const state = {
  records: [],
  query: "",
  category: "all",
  status: "all",
  sort: "date-desc",
  loading: true,
  error: null,
};

const sorters = {
  "date-desc": (a, b) => b.date.localeCompare(a.date),
  "date-asc": (a, b) => a.date.localeCompare(b.date),
  "amount-desc": (a, b) => b.amount - a.amount,
  "amount-asc": (a, b) => a.amount - b.amount,
  "weight-desc": (a, b) => b.weight - a.weight,
};

function visibleRecords() {
  const q = state.query.trim().toLowerCase();
  return state.records
    .filter((r) => state.category === "all" || r.category === state.category)
    .filter((r) => state.status === "all" || r.status === state.status)
    .filter((r) => !q || r.trader.toLowerCase().includes(q))
    .sort(sorters[state.sort]);
}

function debounce(fn, delay = 300) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), delay);
  };
}

const currencyFormatter = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const numberFormatter = new Intl.NumberFormat("vi-VN");

function buildRow(record) {
    const tpl = document.getElementById("row-template");
    const row = tpl.content.firstElementChild.cloneNode(true);
  
    // Gán textContent an toàn chống XSS
    row.querySelector("[data-cell='id']").textContent = record.id;
    row.querySelector("[data-cell='trader']").textContent = record.trader;
    row.querySelector("[data-cell='category']").textContent = record.category;
    row.querySelector("[data-cell='weight']").textContent = `${numberFormatter.format(record.weight)} từ`;
    row.querySelector("[data-cell='amount']").textContent = currencyFormatter.format(record.amount);
    row.querySelector("[data-cell='date']").textContent = record.date;
  
    // Xử lý nhãn trạng thái
    const badge = row.querySelector("[data-cell='status']");
    if (record.status === "da-chot") {
      badge.textContent = "Đã duyệt";
      badge.className = "badge bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400";
    } else if (record.status === "tam-ung") {
      badge.textContent = "Bản nháp";
      badge.className = "badge bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400";
    } else {
      badge.textContent = "Chờ xem xét";
      badge.className = "badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    }
  
    // Nút xóa: Gán aria-label động cho trình đọc màn hình và đăng ký sự kiện click
    const deleteBtn = row.querySelector("[data-action='delete']");
    deleteBtn.setAttribute("aria-label", `Xóa tài liệu ${record.trader}`);
    deleteBtn.addEventListener("click", () => {
      if (confirm(`Bạn có chắc muốn xóa tài liệu "${record.trader}" (${record.id}) không?`)) {
        state.records = state.records.filter((r) => r.id !== record.id);
        saveToStorage(state.records);
        render();
      }
    });
  
    return row;
  }

function render() {
  const tbody = document.getElementById("records-tbody");
  const loadingEl = document.getElementById("state-loading");
  const emptyEl = document.getElementById("state-empty");
  const errorEl = document.getElementById("state-error");
  const errorMsg = document.getElementById("error-message");

  if (state.loading) {
    loadingEl.classList.remove("hidden");
    emptyEl.classList.add("hidden");
    errorEl.classList.add("hidden");
    tbody.innerHTML = "";
    return;
  }

  loadingEl.classList.add("hidden");

  if (state.error) {
    errorEl.classList.remove("hidden");
    errorMsg.textContent = state.error;
    emptyEl.classList.add("hidden");
    tbody.innerHTML = "";
    return;
  }
  errorEl.classList.add("hidden");

  const list = visibleRecords();
  if (list.length === 0) {
    emptyEl.classList.remove("hidden");
    tbody.innerHTML = "";
  } else {
    emptyEl.classList.add("hidden");
    tbody.replaceChildren(...list.map(buildRow));
  }
}

async function fetchDefaultRecords() {
  const res = await fetch("./data/records.json");
  if (!res.ok) throw new Error(`Máy chủ trả về mã lỗi: ${res.status}`);
  return await res.json();
}

function saveToStorage(data) {
  localStorage.setItem("mf_records", JSON.stringify(data));
}

async function loadData() {
  render();
  try {
    const cached = localStorage.getItem("mf_records");
    if (cached) {
      state.records = JSON.parse(cached);
    } else {
      const data = await fetchDefaultRecords();
      state.records = data;
      saveToStorage(data);
    }
  } catch (err) {
    state.error = `Không tải được dữ liệu: ${err.message}`;
  } finally {
    state.loading = false;
    render();
  }
}

document.getElementById("search-input").addEventListener(
  "input",
  debounce((e) => {
    state.query = e.target.value;
    render();
  }, 300)
);

document.getElementById("filter-category").addEventListener("change", (e) => {
  state.category = e.target.value;
  render();
});

document.getElementById("filter-status").addEventListener("change", (e) => {
  state.status = e.target.value;
  render();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

document.getElementById("btn-restore").addEventListener("click", async () => {
  if (confirm("Khôi phục lại toàn bộ kho tri thức mẫu ban đầu?")) {
    state.loading = true;
    render();
    try {
      const data = await fetchDefaultRecords();
      state.records = data;
      saveToStorage(data);
    } catch (err) {
      state.error = `Khôi phục thất bại: ${err.message}`;
    } finally {
      state.loading = false;
      render();
    }
  }
});

const modal = document.getElementById("modal-add");
const openModalBtn = document.getElementById("btn-open-modal");
const closeModalBtn = document.getElementById("btn-close-modal");
const cancelModalBtn = document.getElementById("btn-cancel-modal");
const formAdd = document.getElementById("form-add-record");

const toggleModal = (show) => modal.classList.toggle("hidden", !show);
openModalBtn.addEventListener("click", () => {
  formAdd.reset();
  document.getElementById("add-date").value = new Date().toISOString().split("T")[0];
  toggleModal(true);
});
closeModalBtn.addEventListener("click", () => toggleModal(false));
cancelModalBtn.addEventListener("click", () => toggleModal(false));

formAdd.addEventListener("submit", (e) => {
  e.preventDefault();
  const newRecord = {
    id: `MF-${Date.now().toString().slice(-6)}`,
    trader: document.getElementById("add-trader").value.trim(),
    category: document.getElementById("add-category").value,
    status: document.getElementById("add-status").value,
    weight: Number(document.getElementById("add-weight").value),
    amount: Number(document.getElementById("add-amount").value),
    date: document.getElementById("add-date").value,
  };

  state.records.unshift(newRecord);
  saveToStorage(state.records);
  toggleModal(false);
  render();
});

loadData();