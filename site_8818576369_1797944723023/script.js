// التحكم في القائمة عند فتح الموقع من الموبايل (Burger Menu)
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// إغلاق القائمة عند الضغط على أي رابط (للموبايل)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// تأثير بسيط عند إرسال الفورم
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('شكراً لتواصلك! تم استلام رسالتك بنجاح (هذا مجرد نموذج تجريبي).');
        contactForm.reset();
    });
}

// تغيير خلفية الـ Navbar عند التمرير (Scroll)
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 10%';
        navbar.style.background = '#fff';
    } else {
        navbar.style.padding = '20px 10%';
    }
});