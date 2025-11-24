// --- 1. CONTADOR REGRESIVO (CUENTA ATRÁS) ---

// **FECHA DE CUMPLEAÑOS:** Martes 25 de noviembre de 2025
const fechaCumpleanos = new Date("Nov 25, 2025 00:00:00").getTime(); 

const contadorElemento = document.getElementById('contador');

// MEJORA 4: Función de Lanzar Confeti
function launchConfetti() {
    confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.6 }
    });
}

const actualizarContador = setInterval(function() {
    const ahora = new Date().getTime();
    const distancia = fechaCumpleanos - ahora; 
    
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    if (distancia > 0) {
        contadorElemento.innerHTML = dias + "d " + horas + "h " + minutos + "m " + segundos + "s para el GRAN DÍA";
    } else {
        clearInterval(actualizarContador);
        contadorElemento.innerHTML = "🎉 ¡HOY ES EL DÍA! ¡FELIZ CUMPLEAÑOS! 🎉";
        launchConfetti(); // Lanza confeti cuando el contador llega a cero
    }
}, 1000);


// --- 2. EFECTO DE SORPRESA OCULTA ---

const botonSorpresa = document.getElementById('show-surprise-btn');
const carta = document.querySelector('.card p'); 

const mensajeSorpresa = `
    <span style="font-size: 24px;">🐶</span>
    Ademas de esta pagina supermegaduper especial que hice para ti, hay dos cosas mas: como ya sabes, lacomida que ya teniamos preparada para celebrar tu cumple jijij y...
    <br><br>
    ¡Una sorpresa EXTRA especial! 🎁✨ que se revelara en el transcurso del dia. 🙈🤭❤️
    <br><br>
    Te amo con todo mi corazón.
    <br>
    Omarcito 🐢❤️
`;

botonSorpresa.addEventListener('click', function() {
    // Nota: El HTML ya tiene la carta, este código *añade* el mensaje de sorpresa debajo.
    carta.innerHTML += `<div class="surprise-message" style="margin-top: 20px; padding: 15px; background-color: #fffacd; border: 1px dashed #e57373; border-radius: 8px;">${mensajeSorpresa}</div>`;
    botonSorpresa.style.display = 'none';
    launchConfetti(); // Lanza confeti al revelar la sorpresa
});


// --- 3. FUNCIONALIDAD DE VENTANAS EMERGENTES (MODALES) y LIGHTBOX ---

const navBtns = document.querySelectorAll('.nav-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');

// Función auxiliar para quitar la clase activa de todos los botones
function removeActiveStates() {
    navBtns.forEach(btn => btn.classList.remove('active'));
}

// A. Apertura de Modales
navBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const modalId = this.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        
        if (modal) {
            // Lógica de Estado Activo
            removeActiveStates(); // 1. Quita la clase de todos
            this.classList.add('active'); // 2. Añade la clase al botón clicado
            
            modal.style.display = 'block';
        }
    });
});

// B. Funcionalidad de LIGHTBOX y Cierre
document.addEventListener('click', function(event) {
    const target = event.target;
    
    // 1. Abrir Lightbox al hacer clic en una foto
    if (target.classList.contains('clickable-photo')) {
        // Solo abrimos Lightbox para imágenes, no para videos
        if (target.tagName === 'IMG') {
            lightbox.style.display = 'block';
            lightboxImage.src = target.src;
            return; 
        }
    }
    
    // Función para cerrar el modal, pausar videos y resetear el botón activo
    const closeModalAndPauseVideos = (modalElement) => {
        // MEJORA: Animación de salida (opacidad y escala)
        const modalContent = modalElement.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'scale(0.8)';
            modalContent.style.opacity = '0';
        }

        setTimeout(() => {
            modalElement.style.display = 'none';
        }, 300); // Coincide con la duración de la transición en el CSS

        // Resetear el estado activo del botón
        const modalId = modalElement.id;
        const button = document.querySelector(`.nav-btn[data-modal="${modalId}"]`);
        if (button) {
            button.classList.remove('active');
        }
        
        // Pausar videos
        modalElement.querySelectorAll('.video-media').forEach(video => {
            video.pause();
            video.currentTime = 0; 
        });
    };

    // 2. Cerrar Modal al hacer clic en 'x' o el fondo
    if (target.classList.contains('close-btn')) {
        closeModalAndPauseVideos(target.closest('.modal'));
    } else if (target.classList.contains('modal')) {
        closeModalAndPauseVideos(target);
    }
    
    // 3. Cerrar Lightbox
    if (target.classList.contains('lightbox-close') || target.classList.contains('lightbox')) {
        lightbox.style.display = 'none';
        lightboxImage.src = '';
    }
});