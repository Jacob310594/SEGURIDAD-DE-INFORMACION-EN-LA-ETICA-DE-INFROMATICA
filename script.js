// Aquí puedes añadir tu código JavaScript para interactividad

document.addEventListener('DOMContentLoaded', function() {
    // --- Lógica para el volteo de tarjetas ---
    const cardElements = document.querySelectorAll('.infographic-card');

    cardElements.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
        });
    });

    // --- Lógica para el carrusel 3D ---
    const carousel = document.querySelector('.carousel');
    const cards = document.querySelectorAll('.infographic-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    const numCards = cards.length;
    const theta = 360 / numCards; // Ángulo entre cada tarjeta
    const cardWidth = cards[0].offsetWidth; // Obtenemos el ancho de la tarjeta desde el CSS
    const radius = Math.round((cardWidth / 2) / Math.tan(Math.PI / numCards)); // Radio del carrusel
    let currentAngle = 0;
    let autoRotateInterval;

    // Posicionar cada tarjeta en el círculo 3D
    cards.forEach((card, i) => {
        const angle = theta * i;
        card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
    });

    // Función para iniciar/reiniciar la rotación automática
    const startAutoRotate = () => {
        clearInterval(autoRotateInterval); // Limpia cualquier intervalo anterior
        autoRotateInterval = setInterval(() => {
            currentAngle -= theta;
            carousel.style.transform = `rotateY(${currentAngle}deg)`;
        }, 5000); // Rota cada 5 segundos
    };

    // Evento para el botón "siguiente"
    nextBtn.addEventListener('click', () => {
        currentAngle -= theta;
        carousel.style.transform = `rotateY(${currentAngle}deg)`;
        startAutoRotate(); // Reinicia el temporizador
    });

    // Evento para el botón "anterior"
    prevBtn.addEventListener('click', () => {
        currentAngle += theta;
        carousel.style.transform = `rotateY(${currentAngle}deg)`;
        startAutoRotate(); // Reinicia el temporizador
    });

    // Inicia la rotación automática cuando la página carga
    startAutoRotate();

    // --- Lógica para animar elementos al hacer scroll ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1 // El elemento se considera visible cuando el 10% está en pantalla
    });

    // Observar todas las tarjetas de la nueva sección
    const newCards = document.querySelectorAll('.info-card-new');
    newCards.forEach(card => {
        observer.observe(card);
    });
});