document.addEventListener("DOMContentLoaded", () => {
    // ==============================
    // Menú circular (lo que ya tenías)
    // ==============================
    const toggle = document.getElementById("navToggle");
    const container = document.getElementById("circleNav");

    if (toggle && container) {
        toggle.addEventListener("click", () => {
            container.classList.toggle("open");
        });

        container.querySelectorAll(".nav-item-circle").forEach((item) => {
            item.addEventListener("click", () => {
                container.classList.remove("open");
            });
        });
    }

    // ==============================
    // Animación flechas Italia ↔ Mendoza al hacer scroll
    // ==============================
    const arrowsBlock = document.querySelector(".maps-connector-curved");

    if (arrowsBlock && "IntersectionObserver" in window) {
        const arrowsObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        arrowsBlock.classList.add("arrows-visible");
                        arrowsObserver.unobserve(arrowsBlock); // solo una vez
                    }
                });
            },
            {
                threshold: 0.4, // se dispara cuando ~40% del bloque es visible
            }
        );

        arrowsObserver.observe(arrowsBlock);
    }

    // ==============================
    // Animación de cards en abanico (Quiénes somos)
    // ==============================
    const cardsSection = document.querySelector("#quienes-somos .cards-3");

    if (cardsSection && "IntersectionObserver" in window) {
        const cardsObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        cardsSection.classList.add("animate-cards");
                        cardsObserver.unobserve(cardsSection); // solo una vez
                    }
                });
            },
            {
                threshold: 0.3, // se activa cuando se ve el 30%
            }
        );

        cardsObserver.observe(cardsSection);
    }

    // ==============================
    // Oportunidades: cards de derecha a izquierda
    // ==============================
    const marketGrid = document.querySelector(".market-grid");

    if (marketGrid && "IntersectionObserver" in window) {
        const marketObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        marketGrid.classList.add("animate-market");
                        marketObserver.unobserve(marketGrid); // solo una vez
                    }
                });
            },
            { threshold: 0.3 } // cuando se ve ~30% del bloque
        );

        marketObserver.observe(marketGrid);
    }

    // ==============================
    // Revista: card grande entra primero, luego la derecha
    // ==============================
    const magGrid = document.querySelector(".mag-grid");

    if (magGrid && "IntersectionObserver" in window) {
        const magObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        magGrid.classList.add("mag-animate");
                        magObserver.unobserve(magGrid); // solo una vez
                    }
                });
            },
            { threshold: 0.3 }
        );

        magObserver.observe(magGrid);
    }

    // ==============================
    // HERO: activar animación al cargar
    // ==============================
    const heroInner = document.querySelector(".hero-inner");
    if (heroInner) {
        heroInner.classList.add("hero-animate");
    }
});
