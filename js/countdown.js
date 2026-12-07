document.addEventListener('DOMContentLoaded', () => {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;
    const endTime = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);
    setInterval(() => {
        const distance = endTime - new Date().getTime();
        if (distance < 0) { countdownEl.innerHTML = "<h2>🔥 Flash Sale Đã Kết Thúc</h2>"; return; }
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);
        document.getElementById('days').innerText = d < 10 ? '0'+d : d;
        document.getElementById('hours').innerText = h < 10 ? '0'+h : h;
        document.getElementById('minutes').innerText = m < 10 ? '0'+m : m;
        document.getElementById('seconds').innerText = s < 10 ? '0'+s : s;
    }, 1000);
});