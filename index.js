// Audio de fondo
const audio = new Audio("https://rautemusik-de-hz-fal-stream15.radiohost.de/techhouse?ref=rm5beta");
let isPlaying = false;

// Efecto de teclado en la terminal
const terminalLines = [
    "> Welcome to AFG security console",
    "> Initializing RED team protocols...",
    "> Access level: ADMIN",
    "> Encryption: AES-256 enabled",
    "> Firewall: Active",
    "> All systems secure",
    "> Type 'help' for commands"
];

const terminalBody = document.querySelector('.cyber-terminal-body');
let currentLine = 0;

function typeTerminal() {
    if (currentLine < terminalLines.length) {
        const line = document.createElement('p');
        terminalBody.insertBefore(line, document.querySelector('.blinking-cursor'));
        
        let i = 0;
        const typing = setInterval(() => {
            if (i < terminalLines[currentLine].length) {
                line.textContent += terminalLines[currentLine].charAt(i);
                i++;
            } else {
                clearInterval(typing);
                currentLine++;
                setTimeout(typeTerminal, 500);
            }
        }, 50);
    }
}

// Efecto de glitch aleatorio en el título
function randomGlitch() {
    const title = document.querySelector('.cyber-title');
    title.classList.add('glitch-active');
    setTimeout(() => {
        title.classList.remove('glitch-active');
    }, 200);
    
    // Tiempo aleatorio para el próximo glitch (entre 5 y 15 segundos)
    setTimeout(randomGlitch, Math.random() * 10000 + 5000);
}

// Botón de audio
document.getElementById('audio-btn').addEventListener('click', function() {
    const btn = this;
    
    if (isPlaying) {
        audio.pause();
        btn.querySelector('.cyber-button-content').textContent = 'ACTIVATE';
    } else {
        audio.play();
        btn.querySelector('.cyber-button-content').textContent = 'DEACTIVATE';
    }
    
    isPlaying = !isPlaying;
    btn.classList.toggle('active');
    
    // Efecto de pulsación
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
});

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Iniciar animación de la terminal
    setTimeout(typeTerminal, 1000);
    
    // Iniciar glitches aleatorios
    setTimeout(randomGlitch, 5000);
    
    // Efecto de carga inicial
    document.body.style.opacity = '1';
});

// Efecto de cursor en los botones
const buttons = document.querySelectorAll('.cyber-button');
buttons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        button.style.setProperty('--mouse-x', `${x}px`);
        button.style.setProperty('--mouse-y', `${y}px`);
    });
});