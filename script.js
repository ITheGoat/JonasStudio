
const elementos = document.querySelectorAll(
    '.hero, section, .card, .project, footer'
);

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
        }
    });
}, {
    threshold: 0.12
});

elementos.forEach((elemento) => {
    elemento.classList.add('revelar');
    observador.observe(elemento);
});
