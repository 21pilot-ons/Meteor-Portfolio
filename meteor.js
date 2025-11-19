// ========================
// METEOR BACKGROUND
// ========================
const canvas = document.getElementById("meteorCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let meteors = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 1,
    speedX: Math.random() * 0.4 - 0.2,
    speedY: Math.random() * 0.4 - 0.2,
    glow: Math.random() * 20 + 20
}));

function animateMeteors() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    meteors.forEach(m => {
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.shadowBlur = m.glow;
        ctx.shadowColor = "#4faaff";
        ctx.fillStyle = "#a0d4ff";
        ctx.fill();

        m.x += m.speedX;
        m.y += m.speedY;

        // wrap around edges
        if (m.x < 0) m.x = canvas.width;
        if (m.x > canvas.width) m.x = 0;
        if (m.y < 0) m.y = canvas.height;
        if (m.y > canvas.height) m.y = 0;
    });

    requestAnimationFrame(animateMeteors);
}

animateMeteors();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ========================
// CARD JUMP-SPIN ANIMATION
// ========================
function animateCards(selector, interval = 300, duration = 1000) {
    const cards = document.querySelectorAll(selector);
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add("jump-spin");
            setTimeout(() => card.classList.remove("jump-spin"), duration);
        }, index * interval);
    });
}

window.addEventListener("load", () => {
    animateCards(".card-inner", 300);
    animateCards(".game-card", 300);
    animateCards(".food-inner", 250);
});
