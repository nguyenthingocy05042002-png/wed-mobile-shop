// ===== KIỂM TRA MÃ GIẢM GIÁ (TRANG KHUYẾN MÃI) =====

const couponInput = document.getElementById("coupon-input");
const orderTotalInput = document.getElementById("order-total");
const couponButton = document.getElementById("btn-coupon");
const couponResult = document.getElementById("coupon-result");

if (couponButton && couponInput && orderTotalInput && couponResult) {
    couponButton.addEventListener("click", function () {

        // Bỏ dấu cách thừa và đổi sang chữ in hoa: " mobile2026 " -> "MOBILE2026"
        const code = couponInput.value.trim().toUpperCase();
        const orderTotal = Number(orderTotalInput.value);

        let discount = 0;
        let message = "";

        if (orderTotalInput.value.trim() === "" || isNaN(orderTotal) || orderTotal <= 0) {
            message = "Vui lòng nhập giá trị đơn hàng lớn hơn 0.";
        } else {
            switch (code) {
                case "MOBILE2026":
                    if (orderTotal >= 3000000) {
                        discount = 200000;
                    } else {
                        message = "Mã MOBILE2026 chỉ áp dụng cho đơn hàng từ 3.000.000 đ.";
                    }
                    break;
                case "SINHVIEN":
                    discount = orderTotal * 0.05;
                    break;
                case "FREESHIP":
                case "SHIP0":
                    discount = 30000;
                    break;
                case "":
                    message = "Bạn chưa nhập mã giảm giá.";
                    break;
                default:
                    message = "Mã " + code + " không tồn tại hoặc đã hết hạn.";
            }
        }

        if (discount > 0) {
            // Số tiền giảm không được lớn hơn giá trị đơn hàng
            discount = discount > orderTotal ? orderTotal : discount;
            const payment = orderTotal - discount;
            couponResult.innerHTML =
                "Áp dụng mã <strong>" + code + "</strong> thành công!<br>" +
                "Bạn được giảm " + discount.toLocaleString("vi-VN") + " đ.<br>" +
                "Số tiền cần thanh toán: <strong>" + payment.toLocaleString("vi-VN") + " đ</strong>";
            couponResult.className = "coupon-result success";
        } else {
            couponResult.textContent = message;
            couponResult.className = "coupon-result error";
        }
    });
}