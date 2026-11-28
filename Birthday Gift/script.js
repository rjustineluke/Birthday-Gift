const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#ffc0cb', '#ffb6c1'];

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = Math.random() * 10 + 5 + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    
    confetti.animate(
        [
            { transform: translate(0, 0) rotate(0deg), opacity: 1 },
            { transform: translate(${(Math.random() - 0.5) * 100}px, 100vh) rotate(${Math.random() * 720}deg), opacity: 0 }
        ],
        {
            duration: 3000 + Math.random() * 2000,
            easing: 'linear'
        }
    );
    
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
}

setInterval(createConfetti, 150);

function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-30px';
    heart.style.fontSize = Math.random() * 20 + 15 + 'px';
    heart.style.opacity = Math.random() * 0.2 + 0.05;
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '0';
    heart.style.animation = floatUp ${10 + Math.random() * 10}s linear forwards;
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 20000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); opacity: 0; }
        10% { opacity: 0.2; }
        90% { opacity: 0.2; }
        100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

setInterval(createHeart, 2000);

// Typewriter Effect
const text = "Happy birthday ulit, my love!! 🥳🥰";
const speed = 150;
let i = 0;

function typeWriter() {
    const el = document.getElementById("typewriter");
    if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    } else {
        el.classList.add("finished");
    }
}

window.onload = function() {
    setTimeout(typeWriter, 800);
};

// Surprise Button
document.getElementById("myBtn").addEventListener("click", function() {
    alert("I LOVE YOU SO MUCH! ❤️🥳💕 You make my world brighter every day. Thank you for being you! ✨");
});