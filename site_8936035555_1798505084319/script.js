// إضافة تأثير حركة بسيطة عند تحريك الماوس (Parallax Effect)
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    document.querySelector('.container').style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// تأثير عند الضغط على الزر لإعطاء شعور بالاستجابة
const btn = document.querySelector('.download-btn');
btn.addEventListener('click', () => {
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>جاري التحضير...</span>';
});