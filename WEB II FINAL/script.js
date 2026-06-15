const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

const slides = document.querySelectorAll('.carrusel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carruselDots');

let currentIndex = 0;
let autoSlideInterval;

function updateCarrusel() {
    const slidesContainer = document.getElementById('carruselSlides');
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

function createDots() {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === currentIndex) dot.classList.add('active');
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateCarrusel();
            resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarrusel();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarrusel();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

if (prevBtn) prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

if (nextBtn) nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

createDots();
startAutoSlide();

const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modalTitulo');
const modalTexto = document.getElementById('modalTexto');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.btn[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
        const marca = btn.getAttribute('data-modal');
        modalTitulo.textContent = marca;
        
        const textos = {
            'Hot Wheels Basic': 'Los Hot Wheels Basicos son los más accesibles. Ideales para empezar una colección o para cazar en tiendas, aunque no tienen mucho detalle por lo mismo .',
            'Hot Wheels Premium': 'Llantas de goma y más detalles. Estos son un paso mas en el coleccionismo y tambien llegan a tener un precio mas alto que los hot wheels basicos.',
            'Mini GT': 'Detalles increibles faros visibles y retrovisores asegurados estos aumentan de precio pero llegan a ofrecer mucho mas que incluso los hot wheels premium claramente con sus llantas de goma y buena pintura',
            'Pop Race': 'Estos tienen un precio casi similar al los mmimi gt o incluso mas elevado a veces pero ofrecen tambien muchisimos detalles siendo aqui los unicos que tienen partes movibles y una gran visibilidad de la figura como ver su motor a detalle.'
        };
        
        modalTexto.textContent = textos[marca] || 'Información no disponible.';
        modal.style.display = 'flex';
    });
});

if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});