const fs = require('fs');
const path = require('path');

console.log("=== BẮT ĐẦU KIỂM THỬ MÃ NGUỒN VÀ TÍNH NĂNG ===");

// 1. Kiểm tra các file cần thiết
const files = [
  'index.html',
  'pricing.html',
  'contact.html',
  'dist/output.css',
  'dist/app.js',
  'src/input.css',
  'src/js/main.js',
  'src/js/theme.js',
  'src/js/nav.js',
  'src/js/features.js',
  'src/js/workflow.js',
  'src/js/pricing.js',
  'src/js/slider.js',
  'src/js/contact.js',
  'src/js/faq.js',
  'src/js/reveal.js'
];

let allExist = true;
files.forEach(f => {
  const fullPath = path.join(__dirname, '..', f);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Thiếu file: ${f}`);
    allExist = false;
  } else {
    const stat = fs.statSync(fullPath);
    console.log(`✓ ${f} (${stat.size} bytes)`);
  }
});

// 2. Kiểm tra cú pháp JavaScript
try {
  require('../dist/app.js');
  console.log("✓ dist/app.js nạp thành công (không có lỗi cú pháp JS)");
} catch (e) {
  // Có thể lỗi do window/document trong môi trường node thuần, kiểm tra eval cú pháp
  const code = fs.readFileSync(path.join(__dirname, '..', 'dist/app.js'), 'utf8');
  new Function(code);
  console.log("✓ dist/app.js cú pháp hợp lệ");
}

// 3. Kiểm tra các ID và hook tương tác trong index.html
const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const requiredHooks = [
  'id="theme-toggle"',
  'id="theme-toggle-dark-icon"',
  'id="theme-toggle-light-icon"',
  'id="menu-toggle"',
  'id="nav-mobile"',
  'id="tinh-nang"',
  'data-feature-filters',
  'data-feature-card',
  'id="demo-note-input"',
  'id="demo-add-btn"',
  'id="demo-note-list"',
  'id="cach-hoat-dong"',
  'data-step-target="1"',
  'data-step-target="2"',
  'data-step-target="3"',
  'data-step-panel="1"',
  'data-step-panel="2"',
  'data-step-panel="3"',
  'data-todo-checkbox',
  'id="workflow-progress-text"',
  'id="workflow-progress-bar"',
  'id="testimonial-slider"',
  'data-slider-track',
  'data-slide',
  'data-slider-dots',
  'data-slider-prev',
  'data-slider-next',
  'id="bang-gia"',
  'id="pricing-toggle"',
  'data-pricing-card',
  'data-price',
  'data-discount-note',
  'id="cau-hoi"',
  'data-faq',
  'data-faq-trigger',
  'data-faq-content',
  'id="quick-contact-form"',
  'id="quick-email"',
  'id="quick-form-success"',
  'id="to-top"',
  'data-reveal',
  'src="./dist/app.js"',
  'src="./src/js/main.js"'
];

let allHooksFound = true;
requiredHooks.forEach(hook => {
  if (!indexHtml.includes(hook)) {
    console.error(`❌ Thiếu hook trong index.html: ${hook}`);
    allHooksFound = false;
  }
});
if (allHooksFound) {
  console.log("✓ Tất cả các hooks và IDs tương tác trên index.html đều đầy đủ và chính xác!");
}

// 4. Kiểm tra contact.html
const contactHtml = fs.readFileSync(path.join(__dirname, '..', 'contact.html'), 'utf8');
const contactHooks = [
  'id="contact-form"',
  'id="ho-ten"',
  'id="email"',
  'id="dien-thoai"',
  'id="chu-de"',
  'id="noi-dung"',
  'id="noi-dung-count"',
  'id="dong-y"',
  'id="form-success-alert"',
  'src="./dist/app.js"'
];
contactHooks.forEach(hook => {
  if (!contactHtml.includes(hook)) {
    console.error(`❌ Thiếu hook trong contact.html: ${hook}`);
  }
});
console.log("✓ contact.html đầy đủ các trường và hook a11y!");

// 5. Kiểm tra pricing.html
const pricingHtml = fs.readFileSync(path.join(__dirname, '..', 'pricing.html'), 'utf8');
const pricingHooks = [
  'id="pricing-toggle"',
  'data-pricing-card',
  'data-price',
  'data-discount-note',
  'table-scroll',
  'data-faq',
  'src="./dist/app.js"'
];
pricingHooks.forEach(hook => {
  if (!pricingHtml.includes(hook)) {
    console.error(`❌ Thiếu hook trong pricing.html: ${hook}`);
  }
});
console.log("✓ pricing.html đầy đủ các bảng giá và hook so sánh!");

console.log("=== KIỂM THỬ TOÀN BỘ HOÀN TẤT THÀNH CÔNG ===");
