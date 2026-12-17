
// Animação simples ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 150 * index);
    });
});

// Mensagem de demonstração dos links ainda não configurados
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Este link será configurado quando o projeto tiver seus links oficiais.");
    });
});
