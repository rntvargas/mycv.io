// Intersection Observer para animaciones al scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todos los cards
document.querySelectorAll('.card, .skill-category, .project-card').forEach(el => {
    observer.observe(el);
});

// Efecto hover en contact links
document.querySelectorAll('.contact-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Detección de tema oscuro/claro del sistema
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    console.log('Sistema en modo claro');
}

// Analytics opcional (descomenta si usas Google Analytics)
// document.addEventListener('DOMContentLoaded', () => {
//     console.log('CV cargado exitosamente');
// });
