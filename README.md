# Đồ Án Môn Thực Hành Thiết Kế Web — MindFlow

Ứng dụng web SaaS giới thiệu và quản lý tri thức, ghi chú tập trung (MindFlow). Dự án được xây dựng từ thiết kế Figma, triển khai bằng HTML5 Semantic, Tailwind CSS và JavaScript Vanilla ES Modules theo tiêu chuẩn tiếp cận Web Accessibility[cite: 2, 3, 6].

---

## 1. Thông Tin Chung & Liên Kết Nộp Bài
- **Họ và tên:** Phạm Hồ Khánh Hưng
- **Mã số sinh viên:** 2551050093
- **Lớp học phần:** INTE03010 — Thực Hành Thiết Kế Web
- **Giảng viên hướng dẫn:** ThS. Võ Việt Khoa
- **Link Live Demo (GitHub Pages):** https://phamhokhanhhung16-dotcom.github.io/tkw_2551050093_Hung/[cite: 1, 5]
- **Link File Figma:** https://www.figma.com/

---

## 2. Hệ Thống Design Tokens & Quy Chuẩn Bố Cục

### Hệ Thống Tokens Khai Báo Trong `@theme`
- **Màu thương hiệu & Chữ:** `--color-brand-600` (`#14705a`), `--color-ink` (`#12211d`), `--color-muted` (`#5c736a`), `--color-surface` (`#ffffff`), `--color-line` (`#dfe6e2`)[cite: 5, 6].
- **Cặp màu Dark Mode:** `--color-ink-invert` (`#eaf2ee`), `--color-line-invert` (`#24403a`), `--color-surface-dark` (`#0e1c19`).
- **Typography & Radius:** Phông chữ tiêu đề `--font-display`, phông nội dung `--font-body`, bo góc `--radius-card: 0.875rem`[cite: 6].
- **Quy tắc khoảng cách:** Khung chứa chuẩn `mx-auto w-full max-w-6xl px-5`, khoảng cách phân đoạn đồng nhất trong tập `{py-20, py-24, py-28}`[cite: 2]. Mọi khoảng cách giữa các phần tử con dùng `gap`, không đặt margin lên từng phần tử con[cite: 2].

### Giải Pháp Bố Cục Flexbox & Grid
- **Flexbox:** Dùng cho thanh điều hướng Navbar, hàng nút bấm và dải logo khách hàng (`flex flex-wrap items-center justify-center gap-x-12 gap-y-6`)[cite: 2].
- **Grid:** Dùng cho lưới tính năng (`sm:grid-cols-2 lg:grid-cols-3`), khối số liệu `<dl>` và phần FAQ 2 cột không đều (`lg:grid-cols-[1fr_1.4fr]`)[cite: 2].
- **Bảng giá 3 thẻ cao bằng nhau:** Sử dụng công thức 4 phần gồm `grid items-stretch lg:grid-cols-3`, `card flex h-full flex-col` và `mt-auto` để kéo dãn đều thẻ và đẩy nút hành động thẳng hàng dưới đáy[cite: 2].
- **Phần mở rộng tự thêm:** Section quy trình hoạt động 3 bước (01 Phân tích tri thức $\rightarrow$ 02 Đồng bộ đám mây $\rightarrow$ 03 Liên kết thông minh qua Backlinks) kế thừa nhất quán hệ token màu sắc và nhịp spacing[cite: 2].

---

## 3. Responsive, Component Hóa & Dark Mode

### Chiến Lược Responsive Mobile-First
- Xây dựng theo lộ trình kích thước chuẩn: $360\text{px} \rightarrow 768\text{px} \rightarrow 1024\text{px} \rightarrow 1440\text{px}$.
- **Xử lý bảng dữ liệu/so sánh trên mobile:** Bọc khối `overflow-x-auto min-w-[720px]` kèm chỉ dẫn *"Vuốt ngang để xem hết bảng"* nhằm bảo toàn khả năng đối chiếu dữ liệu theo hàng mà không làm vỡ giao diện trên màn hình 360px[cite: 5].

### Dark Mode Không Nháy Trắng (No FOUC)
- Khai báo biến qua `@custom-variant dark (&:where(.dark, dark))`[cite: 5, 6].
- Sử dụng script inline đồng bộ trong `<head>` để đọc `localStorage` và `prefers-color-scheme` trước khi DOM dựng hình, ngăn ngừa hiện tượng chớp trắng màn hình[cite: 3, 5].

### Trích Xuất Component (@layer components)
Gom các mẫu lặp lại từ 3 lần trở lên thành 8–10 components tái sử dụng cho 3 trang: `.section`, `.btn`, `.btn-primary`, `.btn-ghost`, `.card`, `.badge`, `.field-label`, `.field-input`, `.eyebrow`[cite: 5, 6].

---

## 4. Kiến Trúc JavaScript & Chuẩn Accessibility (a11y)

### 7 Tính Năng Tương Tác Cốt Lõi (Module Hóa)
1. **Nút Back to top:** Hiển thị tự động khi cuộn trang qua 400px[cite: 3].
2. **Menu Mobile đa phương thức:** Điều khiển qua `aria-expanded`, tự động đóng khi nhấn phím `ESC` (kèm hoàn trả focus), click ngoài vùng hoặc phóng to màn hình lên desktop[cite: 3].
3. **Header phản ứng khi cuộn:** Tối ưu hóa hiệu năng bằng `IntersectionObserver` theo dõi `#nav-sentinel` thay cho sự kiện `scroll` liên tục[cite: 3].
4. **Accordion FAQ:** Đóng mở độc quyền một mục tại một thời điểm, áp dụng kỹ thuật *Event Delegation* với `e.target.closest()`[cite: 3].
5. **Công tắc bảng giá Tháng / Năm:** Sử dụng `role="switch"` kết hợp `aria-checked`, định dạng tiền tệ Việt Nam bằng `Intl.NumberFormat('vi-VN')`[cite: 3].
6. **Slider cảm nhận khách hàng:** Viết tay thuật toán xoay vòng `(next + length) % length`, gán thuộc tính `inert` cho các slide ẩn để chống bẫy bàn phím, tự động dừng khi hover (`mouseenter`) hoặc nhận focus (`focusin`)[cite: 3].
7. **Hiệu ứng Reveal:** Tự động phát hiện và tôn trọng cài đặt hệ điều hành `prefers-reduced-motion: reduce`[cite: 3].

### Quản Lý Dữ Liệu State-Driven (`records.html`)
- Tách biệt module lưu trữ (`store.js`) với cơ chế bộ nhớ đệm Cache-First qua `localStorage` và hỗ trợ nút khôi phục dữ liệu mẫu từ `data/records.json`.
- Mô hình **State $\rightarrow$ Render**: Mọi thao tác người dùng (lọc theo danh mục, trạng thái, sắp xếp) chỉ thay đổi State rồi gọi hàm `render()` thuần túy.
- Ô tìm kiếm tích hợp hàm `debounce(fn, 300)` để ngăn khựng giao diện khi gõ phím.
- Xử lý đủ 4 trạng thái giao diện: *Loading (Skeleton loader)*, *Có dữ liệu*, *Rỗng (Empty)* và *Báo lỗi (Error)*[cite: 1].
- Render an toàn tuyệt đối chống tấn công XSS bằng `<template id="row-template">` kết hợp `.textContent`[cite: 1].

### Kiểm Tra Dữ Liệu Form (`contact.html`)
- Form sử dụng `novalidate` để tắt bong bóng mặc định của trình duyệt, kiểm tra hợp lệ bằng Constraint Validation API (`validity`)[cite: 1].
- Báo lỗi chi tiết bằng tiếng Việt nêu rõ hướng dẫn cách sửa[cite: 1].
- Khi gửi không thành công: Đánh dấu `aria-invalid="true"`, tự động đưa tiêu điểm (`focus()`) về ô lỗi đầu tiên và hiển thị thông báo Toast khi hoàn tất[cite: 1].

---

## 5. Hướng Dẫn Cài Đặt & Chạy Môi Trường

1. Clone mã nguồn về máy:
   ```bash
   git clone [https://github.com/phamhokhanhhung16-dotcom/tkw_2551050093_Hung.git](https://github.com/phamhokhanhhung16-dotcom/tkw_2551050093_Hung.git)
   cd tkw_2551050093_Hung