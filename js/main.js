// Script principale per il corso
document.addEventListener('DOMContentLoaded', function() {
    // Animazione delle card al caricamento
    const cards = document.querySelectorAll('.module-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Smooth scroll per i link interni
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Salvataggio progresso (localStorage)
    const moduleLinks = document.querySelectorAll('a[href*="moduli/"]');
    moduleLinks.forEach(link => {
        link.addEventListener('click', function() {
            const moduleName = this.getAttribute('href').split('/').pop().replace('.html', '');
            localStorage.setItem('lastVisitedModule', moduleName);
        });
    });

    // Mostra ultimo modulo visitato
    const lastModule = localStorage.getItem('lastVisitedModule');
    if (lastModule) {
        const lastCard = document.querySelector(`[data-module="${lastModule}"]`);
        if (lastCard) {
            lastCard.classList.add('border', 'border-primary', 'border-3');
        }
    }
});
