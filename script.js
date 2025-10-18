document.addEventListener("DOMContentLoaded", function () {
    // --------------------
    // Hero Slideshow
    // --------------------
    let currentHeroSlide = 0;
    const heroSlides = document.querySelectorAll('.hero-slide');

    function showHeroSlide(index) {
        if (index >= heroSlides.length) currentHeroSlide = 0;
        else if (index < 0) currentHeroSlide = heroSlides.length - 1;
        else currentHeroSlide = index;

        heroSlides.forEach(slide => slide.classList.remove('active'));
        heroSlides[currentHeroSlide].classList.add('active');
    }

    // Initial display
    if (heroSlides.length > 0) {
        showHeroSlide(currentHeroSlide);
        setInterval(() => showHeroSlide(currentHeroSlide + 1), 5000);
    }

    // --------------------
    // Visit Us Slideshow
    // --------------------
    let currentVisitSlide = 0;
    const visitSlides = document.querySelectorAll('.visit .slide');

    function showVisitSlide(index) {
        if (index >= visitSlides.length) currentVisitSlide = 0;
        else if (index < 0) currentVisitSlide = visitSlides.length - 1;
        else currentVisitSlide = index;

        visitSlides.forEach(slide => slide.classList.remove('active'));
        visitSlides[currentVisitSlide].classList.add('active');
    }

    // Initial display
    if (visitSlides.length > 0) {
        showVisitSlide(currentVisitSlide);
        setInterval(() => showVisitSlide(currentVisitSlide + 1), 3000);
    }

    // --------------------
    // Location button
    // --------------------
    window.getLocation = function () {
        const mapUrl = "https://www.google.com/maps/place/BookNest";
        window.open(mapUrl, "_blank");
    };
});
