// دالة بسيطة تظهر رسالة عند الضغط على الزر
function showAlert() {
    alert("شكراً لاهتمامك! سيتم إضافة وسيلة التواصل قريباً. ✨");
}

// إضافة تأثير بسيط عند تحريك الماوس (اختياري)
document.addEventListener('mousemove', (e) => {
    const card = document.querySelector('.glass-card');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});