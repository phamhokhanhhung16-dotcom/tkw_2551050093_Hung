# Dự Án MindFlow — Bài Thực Hành Buổi 3
> **Môn học:** Thực Hành Thiết Kế Web  
> **Chủ đề Buổi 3:** Responsive, dark mode, component hóa và form  
> **GVHD:** ThS Võ Việt Khoa  
> **Sinh viên thực hiện:** Phạm Hồ Khánh Hùng (MSSV: 2551050093)

---

## 1. Giới Thiệu Dự Án
**MindFlow** là giải pháp phần mềm ghi chú và quản lý kiến thức cá nhân & đội ngũ (Personal & Team Knowledge Management). Dự án được thiết kế hiện đại, tuân thủ nguyên tắc **Mobile-First Responsive**, hỗ trợ **Dark Mode qua hệ thống Design Token**, trích xuất **Component tái sử dụng** và xây dựng **Biểu mẫu tiếp cận chuẩn Accessibility (a11y)**.

- **URL Công Khai (GitHub Pages):** `https://phamhokhanhhung16-dotcom.github.io/tkw_2551050093_Hung/`

---

## 2. Cấu Trúc Dự Án
```text
tkw_2551050093_Hung/
├── index.html            # Trang chủ: Hero, tính năng, cách hoạt động, slider đánh giá, FAQ
├── pricing.html          # Trang bảng giá: 3 gói chi tiết, bảng so sánh tính năng cuộn ngang, FAQ thanh toán
├── contact.html          # Trang liên hệ: Form 6 trường chuẩn a11y, quy trình sau khi gửi
├── package.json          # Cấu hình scripts build và dependencies Tailwind CSS v4
├── .gitignore            # Bỏ qua node_modules, lưu trữ dist/output.css
├── dist/
│   └── output.css        # File CSS đã biên dịch từ Tailwind CSS
└── src/
    ├── input.css         # CSS gốc: Tokens, Dark variant, Base Layer, Reusable Components
    └── js/
        ├── main.js       # Entry point khởi chạy các modules
        ├── theme.js      # Xử lý Dark / Light mode (localStorage, media query, toggle icon)
        ├── nav.js        # Xử lý Mobile menu hamburger & Nút cuộn lên đầu trang (to-top)
        ├── faq.js        # Xử lý Accordion câu hỏi thường gặp
        ├── pricing.js    # Xử lý Switch chuyển đổi giá Tháng / Năm
        ├── slider.js     # Xử lý Slider đánh giá khách hàng (a11y inert & aria-hidden)
        ├── contact.js    # Xử lý Kiểm tra biểu mẫu liên hệ chuẩn a11y
        └── reveal.js     # Hiệu ứng xuất hiện mượt mà khi cuộn trang
```

---

## 3. Danh Sách Các Component Đã Trích Xuất (`@layer components`)
1. `.section`: Thiết lập độ rộng tối đa `max-w-6xl` và khoảng cách đệm chuẩn `py-14 sm:py-20 lg:py-24`.
2. `.eyebrow`: Nhãn tiêu đề phụ in hoa, tracking rộng, màu sắc nhận diện thương hiệu.
3. `.btn`: Nút bấm cơ sở bo góc pill với hiệu ứng chuyển động và focus outline rõ ràng.
4. `.btn-primary`: Nút hành động chính nổi bật với màu brand.
5. `.btn-ghost`: Nút viền phụ trợ tương thích cả nền sáng và nền tối.
6. `.btn-lg`: Biến thể nút kích thước lớn cho Hero và Form submit.
7. `.card`: Thẻ nội dung tự động đổi nền và thay bóng đổ bằng viền trên nền tối.
8. `.badge`: Huy hiệu phân loại trạng thái nhỏ gọn.
9. `.field-label`: Nhãn form chuẩn liên kết với `for ↔ id`.
10. `.field-input`: Ô nhập liệu chuẩn hóa kích thước, bo góc, trạng thái focus-visible.
11. `.field-hint`: Dòng chú thích phụ trợ cho người dùng.
12. `.field-error`: Dòng thông báo lỗi tiếp cận chuẩn `role="alert"`.
13. `.table-scroll`: Khung bọc bảng cuộn ngang cho thiết bị di động.

---

## 4. Trả Lời 4 Câu Hỏi Vấn Đáp Cuối Buổi 3

### Câu 1: `md:text-lg` áp dụng ở những kích thước màn hình nào?
- **Trả lời:** Trong Tailwind CSS theo triết lý Mobile-First, tiền tố `md:` đại diện cho media query `@media (min-width: 768px)`. Do đó, `md:text-lg` có nghĩa là *"áp dụng kích thước chữ text-lg từ breakpoint md (768px) trở lên cho đến các kích thước màn hình lớn hơn như lg (1024px), xl (1280px), 2xl (1536px)"*, chứ **không phải** chỉ áp dụng riêng tại kích thước 768px.

### Câu 2: Vì sao dark mode nên khai báo bằng cặp token thay vì thêm `dark:` ở từng chỗ?
- **Trả lời:** 
  1. **Dễ bảo trì và đồng bộ:** Khai báo bằng cặp token ngữ nghĩa (Design Tokens như `--color-ink`, `--color-surface`, `--color-line`) giúp toàn bộ hệ thống giao diện thay đổi đồng nhất theo một bảng màu đã quy định, tránh tình trạng rải rác class thủ công (`dark:bg-gray-800`, `dark:bg-slate-900` lẫn lộn) khắp mã HTML.
  2. **Tránh lỗi phân cấp thị giác:** Dark mode không đơn thuần là "đảo màu" (inverting) mà cần giữ nguyên độ tương phản và hệ thống thị giác (nền tối cùng tông thương hiệu dịu mắt, chữ sáng dịu thay vì trắng chói `#fff`, thay bóng đổ bằng viền nét). Token tập trung giúp kiểm soát chặt chẽ các nguyên tắc này.

### Câu 3: Bạn xử lý bảng so sánh trên mobile theo cách nào, và vì sao không chọn cách còn lại?
- **Trả lời:** 
  - **Cách xử lý:** Bọc toàn bộ bảng trong một khung cuộn ngang (`overflow-x-auto` + `min-w-[720px]`) và thêm dòng hướng dẫn rõ ràng cho người dùng di động: `<p class="mt-2 text-sm text-muted lg:hidden">👉 Vuốt ngang để xem hết bảng.</p>`.
  - **Lý do không chọn ép xuống 4 cột trên 360px:** Nếu ép bảng 4 cột vào màn hình điện thoại 360px, văn bản và các ô tiêu chí sẽ bị co ép vỡ vụn, các từ bị bẻ dòng liên tục khiến người dùng hoàn toàn không thể đọc được. Việc giữ nguyên cấu trúc ngang và cho phép cuộn giúp người dùng đối chiếu, so sánh trực quan từng tính năng giữa các gói theo hàng ngang dễ dàng.

### Câu 4: Tại sao không được dùng placeholder thay cho nhãn (label)?
- **Trả lời:** 
  1. **Mất thông tin khi gõ:** Placeholder sẽ biến mất ngay khi người dùng bắt đầu nhập ký tự, khiến họ mất đi ngữ cảnh không biết ô này đang yêu cầu nhập thông tin gì (đặc biệt khi kiểm tra lại form dài).
  2. **Accessibility (Trợ năng):** Nhiều trình đọc màn hình (Screen Readers) không coi placeholder là nhãn định danh chính thức, gây rào cản lớn cho người khiếm thị.
  3. **Độ tương phản thấp:** Màu mặc định của placeholder thường nhạt, khó đọc dưới ánh sáng mạnh hoặc với người thị lực kém.
  4. **Khu vực bấm nhỏ:** Không dùng thẻ `<label for="...">` sẽ làm mất đi khả năng nhấp chuột vào chữ để tự động focus vào ô nhập liệu (hit target bị thu hẹp trên điện thoại).

---

## 5. Mục: Sẽ Làm Lại Nếu Có Thêm Thời Gian
> **Nhận xét quan trọng:**
> Trong quá trình xây dựng 3 trang (`index.html`, `pricing.html`, `contact.html`), các thành phần cốt lõi như **Header/Navbar** và **Footer** đang phải sao chép thủ công qua cả 3 tệp HTML tĩnh. Đây là giới hạn tự nhiên của mô hình HTML tĩnh (Vanilla HTML) khi chưa có hệ thống template động hoặc Server-Side Rendering.
>
> **Giải pháp hướng tới tương lai:**
> Khi nâng cấp dự án sang các framework hiện đại (như React/Next.js, Vue, Astro, hoặc Blade/EJS templating), chúng ta sẽ đóng gói Navbar và Footer thành các **Reusable Layout Components** duy nhất. Khi đó, mỗi khi cần chỉnh sửa menu hoặc thông tin footer, chỉ cần sửa tại 1 component duy nhất và mọi trang sẽ tự động đồng bộ tức thì.

---

## 6. Hướng Dẫn Cài Đặt & Chạy Dự Án

### Cài đặt thư viện:
```bash
npm install
```

### Chạy chế độ phát triển (Watch CSS):
```bash
npm run dev
```

### Biên dịch CSS phục vụ Deploy:
```bash
npm run build
```
*(Lưu ý: Luôn chạy `npm run build` trước khi commit để đảm bảo tệp `dist/output.css` chứa đầy đủ class mới nhất).*
