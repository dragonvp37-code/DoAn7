let cartCount = 0;

const cartNumber = document.querySelector(".cart-icon span span");

const addButtons = document.querySelectorAll(".btn-add-cart");

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        cartNumber.textContent = cartCount;
    });
});
document.querySelectorAll('.footer-title').forEach(item => {
    item.addEventListener('click', () => {
        const content = item.nextElementSibling;
        const btn = item.querySelector('.toggle-btn');
        
        // Toggle ẩn/hiện
        if (content.style.display === "block") {
            content.style.display = "none";
            btn.textContent = "+";
        } else {
            content.style.display = "block";
            btn.textContent = "-"; // Đổi dấu cộng thành trừ
        }
    });
});
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    // Thêm hoặc gỡ class 'active' mỗi khi click
    menu.classList.toggle('active');
});