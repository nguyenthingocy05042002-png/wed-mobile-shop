// ===== JAVASCRIPT RIÊNG CHO TRANG CHỦ =====

// 1. Chọn lời chào theo buổi trong ngày (if bậc thang)
const greetingHour = new Date().getHours();
let sessionGreeting;

if (greetingHour < 11) {
    sessionGreeting = "Chào buổi sáng";
} else if (greetingHour < 14) {
    sessionGreeting = "Chào buổi trưa";
} else if (greetingHour < 18) {
    sessionGreeting = "Chào buổi chiều";
} else {
    sessionGreeting = "Chào buổi tối";
}

// 2. Hiển thị lời chào lên thẻ h2 có id="greeting"
const greetingElement = document.getElementById("greeting");
if (greetingElement) {
    greetingElement.textContent = sessionGreeting + "! Chào mừng bạn đến với Mobile Shop";
}

// 3. Bấm nút thì hỏi tên và chào theo tên
const nameButton = document.getElementById("btn-name");

if (nameButton && greetingElement) {
    nameButton.addEventListener("click", function () {
        let userName = prompt("Bạn tên là gì?", "");

        if (userName === null) {
            // Người dùng bấm Cancel
            console.log("Người dùng đã bấm Cancel");
        } else if (userName.trim() === "") {
            // Người dùng bấm OK nhưng không gõ gì (hoặc chỉ gõ dấu cách)
            alert("Bạn chưa nhập tên. Hãy thử lại nhé!");
        } else {
            userName = userName.trim();
            greetingElement.textContent = sessionGreeting + ", " + userName + "! Chào mừng bạn đến với Mobile Shop";
            nameButton.textContent = "Đổi tên";
            console.log("Đã chào: " + userName);
        }
    });
}