
document.addEventListener('DOMContentLoaded', function () {

    const track = document.getElementById('destinationsTrack');
    const prevButton = document.getElementById('destinationsPrev');
    const nextButton = document.getElementById('destinationsNext');

    if (!track || !prevButton || !nextButton) return;

    let currentIndex = 0;

    const cards = track.querySelectorAll('.destination-card');

    function getVisibleCards() {

        if (window.innerWidth <= 575) return 1;

        if (window.innerWidth <= 991) return 2;

        return 3;

    }

    function updateCarousel() {

        const visibleCards = getVisibleCards();

        const maxIndex = Math.max(0, cards.length - visibleCards);

        currentIndex = Math.min(currentIndex, maxIndex);

        const cardWidth = cards[0].getBoundingClientRect().width;

        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;

        prevButton.disabled = currentIndex === 0;

        nextButton.disabled = currentIndex >= maxIndex;

        prevButton.style.opacity = prevButton.disabled ? '0.5' : '1';

        nextButton.style.opacity = nextButton.disabled ? '0.5' : '1';

    }

    nextButton.addEventListener('click', function () {

        const maxIndex = cards.length - getVisibleCards();

        if (currentIndex < maxIndex) {

            currentIndex++;

            updateCarousel();

        }

    });

    prevButton.addEventListener('click', function () {

        if (currentIndex > 0) {

            currentIndex--;

            updateCarousel();

        }

    });

    window.addEventListener('resize', updateCarousel);

    updateCarousel();

});


document.addEventListener('DOMContentLoaded', function () {

    const track = document.getElementById('destinationsTrack');
    const prevButton = document.getElementById('destinationsPrev');
    const nextButton = document.getElementById('destinationsNext');

    if (!track || !prevButton || !nextButton) return;

    const cards = track.querySelectorAll('.destination-card');

    let currentIndex = 0;

    function getVisibleCards() {

        if (window.innerWidth <= 575) return 1;

        if (window.innerWidth <= 991) return 2;

        return 3;

    }

    function updateCarousel() {

        const visibleCards = getVisibleCards();

        const maxIndex = Math.max(
            0,
            cards.length - visibleCards
        );

        currentIndex = Math.min(currentIndex, maxIndex);

        const cardWidth = cards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;

        // Update arrows

        prevButton.disabled = currentIndex === 0;

        nextButton.disabled = currentIndex >= maxIndex;

        prevButton.style.opacity =
            prevButton.disabled ? '0.5' : '1';

        nextButton.style.opacity =
            nextButton.disabled ? '0.5' : '1';

    }

    // Next button

    nextButton.addEventListener('click', function () {

        const maxIndex = cards.length - getVisibleCards();

        if (currentIndex < maxIndex) {

            currentIndex++;

            updateCarousel();

        }

    });

    // Previous button

    prevButton.addEventListener('click', function () {

        if (currentIndex > 0) {

            currentIndex--;

            updateCarousel();

        }

    });

    // Responsive adjustment

    window.addEventListener('resize', updateCarousel);

    updateCarousel();

});
