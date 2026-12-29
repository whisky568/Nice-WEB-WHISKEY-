// إضافة تأثير بسيط عند تحريك الماوس لزيادة التفاعل
document.addEventListener('mousemove', (e) => {
    const container = document.querySelector('.container');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    container.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// إعادة ضبط الوضع عند خروج الماوس
document.addEventListener('mouseleave', () => {
    const container = document.querySelector('.container');
    container.style.transform = `rotateY(0deg) rotateX(0deg)`;
});