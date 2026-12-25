
/* ==========================================
   MARIE CURIE - GALLERY SLIDESHOW
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".gallery-slide");
    const indicators = document.querySelectorAll(
        ".gallery-slide-indicators span"
    );

    if (slides.length === 0) return;

    let currentSlide = 0;

    function showSlide(index) {

        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        indicators.forEach(function (indicator) {
            indicator.classList.remove("active");
        });

        slides[index].classList.add("active");

        if (indicators[index]) {
            indicators[index].classList.add("active");
        }
    }

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }

    showSlide(currentSlide);

    setInterval(nextSlide, 4500);

});

/* ==========================================
   GALLERY LIGHTBOX FUNCTIONALITY
========================================== */

const galleryImages = document.querySelectorAll(".gallery-card img");

const lightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");

const closeLightbox = document.getElementById("lightboxClose");
const previousImage = document.getElementById("lightboxPrev");
const nextImage = document.getElementById("lightboxNext");

let currentImageIndex = 0;

function showLightboxImage(index) {

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    const card = selectedImage.closest(".gallery-card");
    const heading = card.querySelector(".gallery-overlay h4");

    lightboxCaption.textContent = heading
        ? heading.textContent
        : selectedImage.alt;

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;
}

const galleryCards = document.querySelectorAll(".gallery-card");

galleryCards.forEach(function (card, index) {

    card.addEventListener("click", function () {

        showLightboxImage(index);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

function closeGalleryLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", closeGalleryLightbox);

previousImage.addEventListener("click", function () {
    showLightboxImage(currentImageIndex - 1);
});

nextImage.addEventListener("click", function () {
    showLightboxImage(currentImageIndex + 1);
});

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeGalleryLightbox();
    }
});

document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeGalleryLightbox();
    }

    if (event.key === "ArrowRight") {
        showLightboxImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showLightboxImage(currentImageIndex - 1);
    }

});
