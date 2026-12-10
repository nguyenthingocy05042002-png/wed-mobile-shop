// ===== JAVASCRIPT RIÊNG CHO TRANG SẢN PHẨM =====

// 1. Hằng số: các con số cố định của cửa hàng 
const SHIPPING_FEE = 30000;   // phí giao hàng: 30.000 đ
const FREE_SHIP_MIN = 5000000;  // miễn phí giao hàng cho đơn từ 5 triệu 
const STUDENT_DISCOUNT = 0.05;   // giảm 5% cho học sinh, sinh viên
const MAX_QUANTITY = 5;          // mỗi đơn mua tối đa 5 chiếc 

// 2. Lấy các phần tử trên trang
const productSelect = document.getElementById("product-select");
const quantityInput = document.getElementById("quantity");
const studentCheckbox = document.getElementById("student");
const calcButton = document.getElementById("btn-calc");
const orderResult = document.getElementById("order-result");

// 3. Bấm nút "Tính tiền"
if (calcButton && productSelect && quantityInput && studentCheckbox && orderResult) {
    calcButton.addEventListener("click", function () {
        const price = Number(productSelect.value);
        const quantity = Number(quantityInput.value);
        // 3a. Kiểm tra số lượng hợp lệ
        const isEmpty = quantityInput.value.trim() === "";
        const isWholeNumber = Number.isInteger(quantity);
        const isInRange = quantity >= 1 && quantity <= MAX_QUANTITY;

        if (isEmpty || !isWholeNumber || !isInRange) {
            orderResult.textContent = "Số lượng phải là số nguyên từ 1 đến " + MAX_QUANTITY + ".";
            orderResult.className = "order-result error";
        } else {
            // 3b. Tính tiền
            const subtotal = price * quantity;

            let discount = 0;
            if (studentCheckbox.checked) {
                discount = subtotal * STUDENT_DISCOUNT;
            }
            const shipping = subtotal >= FREE_SHIP_MIN ? 0 : SHIPPING_FEE;
            const total = subtotal - discount + shipping;
            // 3c. Hiển thị kết quả
            orderResult.innerHTML =
                "Tạm tính: " + subtotal.toLocaleString("vi-VN") + " đ<br>" +
                "Giảm giá: " + discount.toLocaleString("vi-VN") + " đ<br>" +
                "Phí giao hàng: " + (shipping === 0 ? "Miễn phí" : shipping.toLocaleString("vi-VN") + " đ") + "<br>" +
                "<strong>Tổng thanh toán: " + total.toLocaleString("vi-VN") + " đ</strong>";
            orderResult.className = "order-result success";
        }
    });
}