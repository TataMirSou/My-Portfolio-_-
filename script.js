
const typeText = "Apaixonada por tecnologia <3";
const typedTextElement = document.getElementById("typed-text");
let typeIndex = 0;

function typeWriter() {
    if (typeIndex < typeText.length) {
        typedTextElement.textContent += typeText.charAt(typeIndex);
        typeIndex++;
        setTimeout(typeWriter, 120); 
    }
}


const numButterflies = 6; 
const colors = ['#ff0000', '#ff7300', '#fffb00', '#48ff00', '#00ffd5', '#002bff', '#7a00ff', '#ff00c8']; 

const butterflySVG = `
<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
    <path class="bf-wing bf-wing-left" d="M50,30 C40,10 10,10 5,30 C0,50 20,70 50,60 Z M50,30 C45,40 30,50 20,45" />
    <path class="bf-wing bf-wing-right" d="M50,30 C60,10 90,10 95,30 C100,50 80,70 50,60 Z M50,30 C55,40 70,50 80,45" />
    <path class="bf-body" d="M48,25 A2,2 0 0,1 52,25 L51,65 A1,1 0 0,1 49,65 Z" />
    <path class="bf-antena" d="M49,25 Q45,15 42,18 M51,25 Q55,15 58,18" stroke="black" stroke-width="1" fill="none"/>
</svg>
`;

const enclosure = document.getElementById('butterfly-enclosure');

function createButterflies() {
    for (let i = 0; i < numButterflies; i++) {
        const bDiv = document.createElement('div');
        bDiv.classList.add('butterfly-graphic');
        bDiv.innerHTML = butterflySVG;
        enclosure.appendChild(bDiv);

        startAnimate(bDiv);
        cycleColor(bDiv);
    }
}

function startAnimate(el) {
    const width = window.innerWidth - 100;
    const height = window.innerHeight - 100;

    const nextX = Math.random() * width;
    const nextY = Math.random() * height;

    const currentX = parseFloat(el.style.left) || Math.random() * width;
    const currentY = parseFloat(el.style.top) || Math.random() * height;
    const angle = Math.atan2(nextY - currentY, nextX - currentX) * (180 / Math.PI) + 90;

    const duration = (Math.random() * 3 + 3) * 1000;

    el.style.transition = `all ${duration}ms ease-in-out`;
    el.style.left = nextX + 'px';
    el.style.top = nextY + 'px';
    el.style.transform = `rotate(${angle}deg)`;

    setTimeout(() => startAnimate(el), duration);
}

function cycleColor(el) {
    const wings = el.querySelectorAll('.bf-wing');
    let colorIndex = Math.floor(Math.random() * colors.length);

    setInterval(() => {
        colorIndex = (colorIndex + 1) % colors.length;
        const newColor = colors[colorIndex];
        
        wings.forEach(wing => {
            wing.style.fill = newColor; 
        });
        el.style.filter = `drop-shadow(0 0 10px ${newColor})`;
    }, 2000); 
}

window.onload = () => {
    setTimeout(() => {
        typeWriter();        
        createButterflies();  
    }, 500);
};