document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const categories = document.querySelectorAll(".category");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let index = 0;
    let interval;

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        categories.forEach(cat => cat.classList.remove("active"));

        slides[i].classList.add("active");
        categories[i].classList.add("active");
    }

    function nextSlide() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    function startAutoplay() {
        interval = setInterval(nextSlide, 5000); // ⏱ 5 segundos
    }

    function resetAutoplay() {
        clearInterval(interval);
        startAutoplay();
    }

    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoplay();
    });

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
        resetAutoplay();
    });

    categories.forEach((cat, i) => {
        cat.addEventListener("click", () => {
            index = i;
            showSlide(index);
            resetAutoplay();
        });
    });

    // ▶ Inicia automáticamente
    startAutoplay();
});

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

