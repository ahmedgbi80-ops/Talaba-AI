document.addEventListener("DOMContentLoaded", () => {
    // تأثير النقر والتفاعل على البطاقات والأزرار
    const cards = document.querySelectorAll(".glow-card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            card.style.animation = "pulse 0.4s ease";
            setTimeout(() => {
                card.style.animation = "";
            }, 400);
        });
    });

    // التنقل والتفعيل في القائمة الجانبية
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
        });
    });
});

// إضافة كود الأنيمايشن ديناميكياً للضغط
const style = document.createElement('style');
style.innerHTML = `
@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(0.97); }
    100% { transform: scale(1); }
}
`;
document.head.appendChild(style);