document.querySelectorAll(".product-detail").forEach(section => {

    const images = JSON.parse(section.dataset.images);
    let index = 0;
    let interval;

    const mainImage = section.querySelector(".current-image");
    const thumbs = section.querySelectorAll(".thumbnails img");
    const nextBtn = section.querySelector(".next");
    const prevBtn = section.querySelector(".prev");

    function showImage(i) {
        index = i;
        mainImage.src = images[index];
        thumbs.forEach((t, n) => t.classList.toggle("active", n === index));
    }

    function next() {
        showImage((index + 1) % images.length);
    }

    function prev() {
        showImage((index - 1 + images.length) % images.length);
    }

    function startAuto() {
        stopAuto();
        interval = setInterval(next, 4000);
    }

    function stopAuto() {
        clearInterval(interval);
    }

    nextBtn.onclick = () => { next(); startAuto(); };
    prevBtn.onclick = () => { prev(); startAuto(); };

    thumbs.forEach((t, i) => {
        t.onclick = () => { showImage(i); startAuto(); };
    });

    mainImage.onclick = () => {
        modalImage.src = mainImage.src;
        imageModal.classList.add("active");
        stopAuto();
    };

    showImage(0);
    startAuto();
});

/* ===== MODAL ===== */
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

closeModal.onclick = () => imageModal.classList.remove("active");

imageModal.onclick = e => {
    if (e.target === imageModal) imageModal.classList.remove("active");
};