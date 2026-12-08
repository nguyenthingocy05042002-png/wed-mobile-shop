// ===== JAVASCRIPT DÙNG CHUNG CHO TẤT CẢ CÁC TRANG =====

// 1. Kiểm tra file đã được nhúng đúng: mở Console (F12) để xem
console.log("Mobile Shop: common.js đã chạy");

// 2. Cập nhập năm bản quyền ở footer
const now = new Date();
const currentYear = now.getFullYear();
const yearElement = document.getElementById("year");
yearElement.textContent = currentYear;

// 3. Hiển thị trạng thái mở cửa (cửa hàng mở từ 8:00 đến trước 21:00)
const OPEN_HOUR = 8;
const CLOSE_HOUR = 21;
const currentHour = now.getHours();
const statusElement = document.getElementById("shop-status");

if (currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR) {
    statusElement.textContent = "Cửa hàng đang mở cửa (8:00 - 21:00)";
    statusElement.className = "status-open";
} else {
    statusElement.textContent = "Cửa hàng đã đóng cửa, mở lại lúc 8:00 sáng mai";
    statusElement.className = "status-closed";
}
console.log("Năm hiện tại: " + currentYear + ", giờ hiện tại: " + currentHour);