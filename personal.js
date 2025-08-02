// Navegación móvil
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Animación de icono hamburguesa a X
        const spans = this.querySelectorAll('span');
        if (this.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'rotate(0) translate(0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0)';
        }
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'rotate(0) translate(0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0)';
        });
    });
    
    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Cambio de pestañas en habilidades
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remover clase active de todos los botones y paneles
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Agregar clase active al botón y panel correspondiente
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Efecto de máquina de escribir en la terminal
    const terminalLines = [
        "> Inicializando sistema de seguridad...",
        "> Verificando credenciales...",
        "> Nivel de acceso: ADMINISTRADOR",
        "> Cargando protocolos de cifrado...",
        "> Firewall: ACTIVO",
        "> Todos los sistemas operativos",
        "> Escribe 'help' para ver los comandos disponibles"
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
    
    // Iniciar animación de la terminal después de 1 segundo
    setTimeout(typeTerminal, 1000);
    
    // Animación al hacer scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.skill-card, .project-card, .timeline-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Configurar elementos para animación
    document.querySelectorAll('.skill-card, .project-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
    });
    
    document.querySelectorAll('.timeline-item').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-20px)';
        el.style.transition = `all 0.6s ease ${index * 0.2}s`;
    });
    
    // Ejecutar al cargar y al hacer scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí iría la lógica para enviar el formulario
            const formData = new FormData(this);
            
            // Simulación de envío exitoso
            setTimeout(() => {
                alert('Mensaje enviado con éxito. ¡Gracias por contactarme!');
                this.reset();
            }, 1000);
        });
    }
    
    // Efecto de cursor en los botones
    const buttons = document.querySelectorAll('.cyber-btn');
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            button.style.setProperty('--mouse-x', `${x}px`);
            button.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});